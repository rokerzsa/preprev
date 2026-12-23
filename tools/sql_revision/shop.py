"""Regression controls for the ordered ShopKart notes on a fresh local cluster."""

from contextlib import contextmanager
import os
import re
import subprocess
import time


# Stable semantic rows only. Planner choices, disk sizes and wall-clock timings vary.
EXPECTED = {
    "01.01": ("3|4|6", "3|1450.00"),
    "01.02": ("7001|07001|t", "9.0450|18.10|18.09", "103|promise missing"),
    "01.03": ("2|3|4|6", "101|Arif|07999", "102|Meera|07001"),
    "01.04": ("1|2|3|1850.00",),
    "01.05": ("101|INR|50000.00|12 Lake Road, Bengaluru", "102|||", "103|||"),
    "01.06": ("6|invalid amount", "104|1850.00"),
    "01.07": ("9|mira@example.test",),
    "01.08": ("106|1450.00|pending", "1|106|return prior outcome",
              "2|106|conflicting reuse", "3|106|conflicting reuse", "4|106|conflicting reuse"),
    "01.09": ("106|3|1|held", "submitted|held|0", "3|1|0|1"),
    "01.10": ("104|2|Blue Tee L|1", "49507", "45007"),
    "01.11": ("60|Backpack", "50|Desk Lamp", "40|Blue Tee", "30|Keyboard B"),
    "01.12": ("3700.00|2500.00", "53300.00|51850.00|600.00|51250.00",
              "9|Mira|0|0", "3|104|-600.00|51250.00|1250.00",
              "106|1450.00|0|pending|pending confirmation"),
    "02.04": ("0|1|1",),
    "02.05": ("1|2", "2|4"),
    "02.06": ("sk-106-a1|t|f", "evt-91|ch-740|t", "106|confirmed|confirmed|ch-740",
              "evt-92", "evt-93|ch-741", "ch-unmatched|provider only"),
    "02.08": ("ship|5", "t"),
    "02.10": ("3|3|53300.00|51850.00|600.00|51250.00",
              "5|2|53300.00", "53300.00|53300.00|600.00|52700.00"),
    "02.11": ("f|106|verified|confirmed",),
    "02.12": ("102|2", "1|ready", "5|2|53300.00"),
    "03.01": ("90|300|300", "17700", "101|50000.00"),
    "03.02": ("11|501|Blue Tee", "shop_demo_11|11|Laptop", "0"),
    "03.03": ("combined|2400|9.600|60.0|14", "separate inbox|3000|12.000|75.0|18"),
    "03.04": ("2|2|2|55650.00",),
    "03.05": ("12|8", "1|changed value or revision", "2|extra on target", "3|missing on target"),
    "03.08": ("3|53300.00|0", "101|12 Lake Road|50000.00|5", "104|7 Park Road|1850.00|3"),
    "03.09": ("104|1|2|2|1", "f", "t", "104|1|9||t"),
    "03.10": ("1|16|west lookup", "2|0|east fresh snapshot", "4||cannot confirm"),
    "03.11": ("99994|2025-01-01 02:46:39", "99992|2025-01-01 02:46:39"),
    "03.12": ("5|3|2|53300.00", "t|t|f", "50000.00|0.00", "0.00|50000.00"),
}


def _sellers(ctx):
    """03.06 deliberately uses two databases and one session per prepared replay."""
    schema, reserve, release, bad_retry, fixed = ctx.blocks("03.06", "postgresql")
    for name, stock in (("seller_c", 1), ("seller_b", 0)):
        ctx.query(f"CREATE DATABASE {name}")
        ctx.query(schema + f"\nINSERT INTO stock VALUES (1,{stock});", db=name)
        result = ctx.query(reserve, db=name).strip()
        ctx.check(result == ("held-7001" if stock else ""), f"03.06 {name} first reserve")
    first = ctx.query(release, db="seller_c").strip()
    again = ctx.query(release, db="seller_c").strip()
    final = ctx.query("SELECT available,(SELECT count(*) FROM outbox) FROM stock;", db="seller_c")
    ctx.check(first == "released-7001" and not again and final.strip() == "1|2",
              "03.06 duplicate release cannot credit stock twice")
    ctx.check(ctx.query(bad_retry, db="seller_b").strip() == "held-7001",
              "03.06 reproduce unstable rejection before rolling back")
    rows = ctx.query(fixed, db="seller_b").splitlines()
    ctx.check("7001|rejected|1" in rows and "7002|held|held|0" in rows,
              "03.06 old rejection survives restock, fresh command wins")
    state = ctx.query("""
        SELECT (SELECT string_agg(event,',' ORDER BY event) FROM outbox),
               (SELECT string_agg(basket::text,',') FROM holds),available FROM stock;
    """, db="seller_b")
    ctx.check(state.strip() == "held-7002,rejected-7001|7002|0",
              "03.06 exact outbox and winning hold")


def _repair(ctx, blocks):
    setup, repair = blocks
    # Catch only the chapter's explicit error in an outer subtransaction. A
    # partial commit, an unrelated SQL error or a missing guard must fail.
    guard = re.search(r"DO \$repair\$.*?\$repair\$;", repair, flags=re.S).group()
    result = ctx.query(setup + """
        UPDATE live_receipts SET revision=3,destination='Verified amendment' WHERE id=104;
        DO $test$
        BEGIN
            BEGIN
    """ + guard + """
            EXCEPTION WHEN raise_exception THEN
                PERFORM set_config('test.repair_error',SQLERRM,false);
            END;
        END $test$;
        SELECT current_setting('test.repair_error',true);
        SELECT id,revision,destination FROM live_receipts ORDER BY id;
    """)
    ctx.check(result.splitlines()[-4:] == [
        "changed {101}, expected {101,104}", "101|4|BAD IMPORT",
        "104|3|Verified amendment", "106|1|7 Park Road"],
        "03.08 stale approval preserves the edit and rolls back the other receipt")


def _special_values(ctx):
    for table, column in (("products", "current_price"), ("order_items", "unit_price_at_sale"),
                          ("payment_requests", "amount"), ("payment_inbox", "amount"),
                          ("rollup_source", "total"), ("rollup_rows", "total")):
        # Updating an empty table also fails the test.
        result = ctx.query(f"""
            DO $test$
            BEGIN
                UPDATE shop.{table} SET {column}='NaN';
                RAISE EXCEPTION 'expected NaN rejection';
            EXCEPTION WHEN check_violation THEN NULL;
            END $test$;
            SELECT 'rejected';
        """)
        ctx.check(result.strip() == 'rejected', f"NaN rejected by shop.{table}.{column}")


def _report_and_retry(ctx):
    extra = """
        BEGIN;
        INSERT INTO shop.order_items(order_id,line_no,product_id,quantity,
                                     unit_price_at_sale,item_description)
        VALUES(106,2,3,1,1450,'extra');
    """
    rows = ctx.query(extra + ctx.blocks("01.08")[-1] + "\nROLLBACK;").splitlines()
    ctx.check(rows == [f"{i}|106|conflicting reuse" for i in range(1,5)],
              "01.08 one matching line cannot conceal an extra accepted line")
    rows = ctx.query("""
        SELECT count(*),count(*) FILTER (WHERE total IS NULL),sum(total)
        FROM shop.rollup_rows WHERE run_id=1;
        SELECT p.state,a.outcome,r.state,i.available,
               (SELECT count(*) FROM shop.payment_inbox WHERE processed)
        FROM shop.payment_requests p JOIN shop.payment_attempts a USING(order_id)
        JOIN shop.reservations r USING(order_id) JOIN shop.inventory i USING(product_id)
        WHERE p.order_id=106;
    """).splitlines()
    ctx.check(rows == ["5|2|53300.00", "confirmed|confirmed|held|0|1"],
              "published report and confirmed payment remain distinct")
    wrong = """
        BEGIN;
        UPDATE shop.rollup_runs SET status='building' WHERE run_id=1;
        UPDATE shop.rollup_rows SET total=total+CASE order_id WHEN 101 THEN 1 ELSE -1 END
        WHERE run_id=1 AND order_id IN (101,104);
    """
    result = ctx.query(wrong + ctx.blocks("02.12")[-1] + """
        SELECT status FROM shop.rollup_runs WHERE run_id=1;
        ROLLBACK;
    """)
    ctx.check(result.splitlines()[-1] == "building",
              "02.12 equal counts and sums cannot publish mismatched receipts")


@contextmanager
def _session(ctx, name, db=None):
    """Drive an independent psql with an open transaction until the test releases it."""
    psql = ctx.bin / ("psql.exe" if os.name == "nt" else "psql")
    args = [str(psql), "-X", "-qAtw", "-h", "127.0.0.1", "-p", str(ctx.port),
            "-U", ctx.user, "-d", db or ctx.db, "-v", "ON_ERROR_STOP=1",
            "-v", "VERBOSITY=verbose"]
    base = {k: v for k, v in os.environ.items() if not k.startswith("PG")}
    env = dict(base, PGPASSWORD=ctx.password, PGAPPNAME=name, PGCONNECT_TIMEOUT="5",
               PGCLIENTENCODING="UTF8", PGOPTIONS="-c statement_timeout=20000 -c lock_timeout=15000")
    proc = subprocess.Popen(args, stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                            stderr=subprocess.PIPE, text=True, encoding="utf-8", env=env)
    try:
        yield proc
    finally:
        if proc.poll() is None:
            proc.kill()
        proc.communicate(timeout=8)


def _send(proc, sql):
    proc.stdin.write(sql + "\n")
    proc.stdin.flush()


def _await(ctx, condition, label):
    deadline = time.monotonic() + 10
    while time.monotonic() < deadline:
        if ctx.query(f"SELECT ({condition});").strip() == "t":
            return
        time.sleep(0.05)
    raise AssertionError("Timed out waiting for " + label)


def _idle(ctx, name):
    _await(ctx, f"""EXISTS (SELECT FROM pg_stat_activity
        WHERE application_name='{name}' AND state='idle in transaction')""", name)


def _blocked(ctx, name):
    _await(ctx, f"""EXISTS (SELECT FROM pg_stat_activity
        WHERE application_name='{name}' AND cardinality(pg_blocking_pids(pid))>0)""",
           name + " to block")


def _lock_checks(ctx):
    # A cloned database has an unrelated shop.orders with the very same OID.
    # The real chapter diagnostic must show the local lock and omit the clone's.
    db = '"' + ctx.db.replace('"', '""') + '"'
    ctx.query(f"CREATE DATABASE shop_lock_clone TEMPLATE {db}")
    with _session(ctx, "shop_clone", "shop_lock_clone") as clone, _session(ctx, "shop_local") as local:
        for session in (clone, local):
            _send(session, "BEGIN; LOCK TABLE shop.orders IN ACCESS SHARE MODE;")
        _idle(ctx, "shop_clone")
        _idle(ctx, "shop_local")
        owners = ctx.query("""
            SELECT pid FROM pg_stat_activity WHERE application_name='shop_local';
        """).strip()
        locks = ctx.query(ctx.blocks("02.08")[0]).splitlines()
        ctx.check(len(locks) == 1 and locks[0].startswith(owners + "|AccessShareLock|t|"),
                  "02.08 diagnostic excludes a matching OID in another database")
        for session in (clone, local):
            session.communicate("ROLLBACK;\n", timeout=8)

    # Both clients contend for the same last two available units. Observe
    # blocking directly rather than guessing the schedule with a sleep.
    claim = """BEGIN;
        UPDATE shop.inventory SET available=available-2
        WHERE product_id=1 AND available>=2 RETURNING available;"""
    for finish, expected in (("COMMIT", ""), ("ROLLBACK", "0")):
        with _session(ctx, "sku_a") as a, _session(ctx, "sku_b") as b:
            _send(a, claim)
            _idle(ctx, "sku_a")
            _send(b, claim)
            _blocked(ctx, "sku_b")
            graph = ctx.query(ctx.blocks("02.05")[0])
            ctx.check("|Lock|" in graph and "|idle in transaction|" in graph,
                      "02.05 live blocking edge before " + finish)
            first, _ = a.communicate(finish + ";\n", timeout=8)
            second, _ = b.communicate("ROLLBACK;\n", timeout=8)
            ctx.check(a.returncode == b.returncode == 0 and first.strip() == "0"
                      and second.strip() == expected,
                      "01.09 guarded stock recheck after " + finish)
        ctx.query("UPDATE shop.inventory SET available=2 WHERE product_id=1;")

    # Let PostgreSQL choose the deadlock victim. Both clients ask for rollback
    # after the second lock, so neither path changes durable inventory.
    def lock(product):
        return f"SELECT product_id FROM shop.inventory WHERE product_id={product} FOR UPDATE;"

    with _session(ctx, "cycle_a") as a, _session(ctx, "cycle_b") as b:
        for session, product in ((a, 1), (b, 2)):
            _send(session, "BEGIN; SET LOCAL deadlock_timeout='500ms'; " + lock(product))
        _idle(ctx, "cycle_a")
        _idle(ctx, "cycle_b")
        _send(a, lock(2) + " ROLLBACK;")
        _blocked(ctx, "cycle_a")
        _send(b, lock(1) + " ROLLBACK;")
        results = [p.communicate(timeout=12) for p in (a, b)]
        ctx.check(sum("40P01" in err for _, err in results) == 1
                  and sum(p.returncode == 0 for p in (a, b)) == 1
                  and any(sorted(out.splitlines()) == ["1", "2"] for out, _ in results),
                  "02.05 real deadlock produces one 40P01 and a surviving transaction")


def run(ctx):
    for part in range(1, 4):
        for number in range(1, 13):
            key = f"{part:02d}.{number:02d}"
            if key == "03.06":
                _sellers(ctx)
                continue
            blocks = ctx.blocks(key, "postgresql") if key == "03.02" else ctx.blocks(key)
            if not blocks:
                raise AssertionError(f"No executable chapter content for {key}")
            sql = "\n".join(blocks)
            if key == "03.01":
                sql = "SET TIME ZONE 'America/New_York';\n" + sql
                old = sql.replace("SET LOCAL TIME ZONE 'Asia/Kolkata';", "")
                ctx.check("89|300|600" in ctx.query(old).splitlines(),
                          "03.01 reproduce uneven Indian dates without local zone")
            elif key == "03.08":
                _repair(ctx, blocks)
            rows = ctx.query(sql).splitlines()
            missing = [row for row in EXPECTED.get(key, ()) if row not in rows]
            ctx.check(not missing, f"{key} ordered SQL" + (f" missing {missing}" if missing else ""))
            if key == "01.10":
                ids = [line.split("|")[0] for line in rows[:3]]
                ctx.check(ids == ["106", "104", "102"], "01.10 history order and placement")
            elif key == "03.11":
                ids = [line.split("|")[0] for line in rows if re.match(r"^\d+\|2025-", line)]
                ctx.check(ids == [str(i) for i in range(100000, 99984, -2)],
                          "03.11 cursor tie does not skip or repeat messages")
    _special_values(ctx)
    _report_and_retry(ctx)
    _lock_checks(ctx)
