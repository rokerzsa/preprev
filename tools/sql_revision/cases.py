"""Run the five independent domain cases against a disposable PostgreSQL database."""

import re

from chat import query_with_plans, session, wait_for_lock


def _run(ctx, key, expected):
    blocks = ctx.blocks(key)
    sql = "SET TIME ZONE 'UTC'; SET DateStyle='ISO, YMD';\n" + "\n".join(blocks)
    rows = ctx.query(sql).splitlines()
    reference = expected.splitlines()
    ctx.check(rows == reference, f"{key} replay" if rows == reference else
              f"{key}: expected {reference!r}, got {rows!r}")
    return blocks


def _rooms(ctx):
    _run(ctx, "24.01", """2025-09-01|{102}
2025-09-02|{101}
2025-09-03|{101}
P1|101|2025-09-01|2025-09-02|confirmed
A|101|2025-09-02|2025-09-04|held
1|2|3
calendar incomplete
unavailable
{1,0,1,1}
0
booked
already booked
unavailable
{0,0,0,1}
G1|2025-10-05|2025-10-08""")
    with session(ctx) as a, session(ctx) as b:
        holder, = a.query("SELECT pg_backend_pid();")
        waiter, = b.query("SELECT pg_backend_pid();")
        for day, action, result, inventory in [
            (10, "COMMIT", "unavailable", "{0,0,0,1}"),
            (20, "ROLLBACK", "booked", "{1,0,0,0}"),
        ]:
            start = f"date '2025-11-{day}'"
            ctx.query(f"""
                INSERT INTO travel24.capacity SELECT 2,'studio',{start}+i,1
                FROM generate_series(0,3) g(i);
            """)
            winner = a.query(f"BEGIN; SELECT travel24.reserve_studio('A{day}',{start},{start}+3);")
            ctx.check(winner == ["booked"], "24.01 first booking covers all three nights")
            b.send(f"SELECT travel24.reserve_studio('B{day}',{start}+1,{start}+4);")
            wait_for_lock(ctx, holder, waiter, f"24.01 overlapping booking waits for {action}")
            a.query(action + ";")
            observed = b.receive()
            stock = ctx.query(f"""
                SELECT array_agg(available ORDER BY night) FROM travel24.capacity
                WHERE property_id=2 AND category='studio' AND night>={start} AND night<{start}+4;
            """).strip()
            ctx.check(observed == [result] and stock == inventory,
                      f"24.01 {action} second booking {observed}, remaining {stock}")


def _dispatch(ctx):
    blocks = ctx.blocks("24.02")
    sql = re.sub(r"^EXECUTE (near_car|bounded)\(", r"SELECT '__\1__';\nEXECUTE \1(",
                 "\n".join(blocks), flags=re.M)
    rows = query_with_plans(ctx, "24.02", sql, 5)
    near = rows.index("__near_car__")
    bounded = rows.index("__bounded__")
    ctx.check(rows[:near] == ["11|10", "12|20", "13|30", "14|7|100", "15|3|100"],
              "24.02 prefiltering loses both eligible drivers")
    # The two distance ties can arrive in either order within each result.
    ties = ["14|100", "15|100"]
    ctx.check(sorted(rows[near+1:bounded]) == ties, "24.02 distance-only result")
    ctx.check(sorted(rows[bounded+1:-9]) == ties, "24.02 bounded result")
    ctx.check(rows[-9:] == ["", "15", "", "15|801", "", "", "14", "14|802", "15|801"],
              "24.02 expiry, occupied driver, stale revision and duplicate job")
    # Place the same temporary fixture and function in a shared schema for two clients.
    setup = blocks[0].replace("CREATE TEMP TABLE", "CREATE TABLE").replace("ON COMMIT DROP", "")
    function = blocks[3].split("SELECT pg_temp.try_pick", 1)[0].replace("pg_temp.", "dispatch_test.")
    ctx.query("CREATE SCHEMA dispatch_test; SET search_path=dispatch_test;\n" + setup + "\n" + function + "\nCOMMIT;")
    with session(ctx) as a, session(ctx) as b:
        holder, = a.query("SET search_path=dispatch_test; SELECT pg_backend_pid();")
        waiter, = b.query("SET search_path=dispatch_test; SELECT pg_backend_pid();")
        # Force waiting behind an unchanged row. The chapter's server clock is
        # simulated to test the exact 15-second boundary without a wall-clock sleep.
        a.query("BEGIN; SELECT driver FROM fleet WHERE driver=14 FOR UPDATE;")
        b.send("SELECT try_pick(801,14,7,'2026-03-01 12:00:01+00') IS NULL;")
        wait_for_lock(ctx, holder, waiter, "24.02 driver decision waits for row lock")
        a.query("ROLLBACK;")
        ctx.check(b.receive() == ["t"] and b.query("SELECT count(assigned) FROM fleet;") == ["0"],
                  "24.02 expired after lock, no assignment")
        fresh = b.query("""
            UPDATE fleet SET seen=clock_timestamp(),revision=8 WHERE driver=14;
            SELECT try_pick(801,14,8);
        """)
        ctx.check(fresh == ["14"], "24.02 fresh sample and server clock allow assignment")


def _lending(ctx):
    blocks = _run(ctx, "24.03", """P11|1|2025-01-11|
P21|2|2025-01-21|10
L06|3|2025-01-06|-15
2|P11|20000|1000|19000|81000|t
2|P21|20000|810|19190|61810|t
3|L06|10000|500|9500|90500|t
3|P11|20000|453|19547|70953|t
3|P21|20000|710|19290|51663|t
2|1810|38190|{20000,18190,0,0,0}|1810
3|1663|48337|{20000,20000,8337,0,0}|0
2|2|t
3|1|f
2
71|3""")
    # Preserve the candidate in the publisher's session. A new payment is
    # effective after the statement cut but still invalidates its revision.
    setup = "\n".join(blocks).split("SAVEPOINT moved;", 1)[0]
    publish = blocks[-1].split("ROLLBACK TO moved;", 1)[1].split("ROLLBACK;", 1)[0]
    with session(ctx) as publisher, session(ctx) as importer:
        publisher.query(setup + "\nCOMMIT; SET search_path=alder,pg_catalog;")
        holder, = importer.query("SELECT pg_backend_pid();")
        waiter, = publisher.query("SELECT pg_backend_pid();")
        importer.query("""
            BEGIN;
            UPDATE alder.loan SET accepted_rev=4 WHERE id=71;
            INSERT INTO alder.receipt VALUES (71,'P24',4,'2025-01-24','2025-01-24',5000);
        """)
        publisher.send(publish)
        wait_for_lock(ctx, holder, waiter, "24.03 publication waits for concurrent receipt")
        importer.query("COMMIT;")
        ctx.check(not publisher.receive() and
                  publisher.query("SELECT shown_rev,accepted_rev FROM loan WHERE id=71;") == ["2|4"],
                  "24.03 concurrent acceptance blocks stale publication")


def _tenant(ctx):
    _run(ctx, "24.04", """11|501|42
11|502|43
22|501|95
22|502|96
11|2|3|3
22|1|2|0
11|2|2|76
review required
501|2|8
502|2|7
504|2|1
0
restored
11|501|urgent|1|42|9
11|502|urgent|1|43|7
11|504|routine|2|44|1
22|501|routine||95|4
22|502|urgent||96|9
11|8|2|0
22|3|0|1""")
    with session(ctx) as a, session(ctx) as b:
        holder, = a.query("SELECT pg_backend_pid();")
        waiter, = b.query("SELECT pg_backend_pid();")
        a.query("BEGIN; UPDATE saas24.workspace SET epoch=9 WHERE tenant_id=11;")
        other = b.query("""
            BEGIN;
            SELECT epoch FROM saas24.workspace WHERE tenant_id=22 AND epoch=3 FOR SHARE NOWAIT;
            UPDATE saas24.ticket SET priority='urgent', priority_code=1,
                revision=revision+1, last_change='agent'
            WHERE tenant_id=22 AND ticket_id=501 AND revision=4 RETURNING revision;
            COMMIT;
        """)
        observed = ctx.query("""
            SELECT tenant_id,priority,revision FROM saas24.ticket
            WHERE ticket_id=501 ORDER BY tenant_id;
        """).splitlines()
        ctx.check(other == ["3", "5"] and observed == ["11|urgent|9", "22|urgent|5"],
                  "24.04 independent reader sees tenant 22 commit while 11 stays locked")
        b.send("SELECT epoch FROM saas24.workspace WHERE tenant_id=11 FOR SHARE;")
        wait_for_lock(ctx, holder, waiter, "24.04 own tenant waits for repair")
        a.query("COMMIT;")
        ctx.check(b.receive() == ["9"], "24.04 writer observes new ownership epoch")


def _feed(ctx):
    blocks = _run(ctx, "24.05", """101|100
102|90
103|80
101|65
1|101
2|102
3|103
4|104
5|105
6|107
7|106
8|108
3|103|f|f|1|1
4|104|t|t|1|1
5|105|f|t|1|2
2|4|{}|t
4|6|{"post 107"}|t
6|8|{"post 106","post 108"}|f
8||{}|f
|{}|f
|{}|f""")
    # Rebuild the same ranking with the view function committed before revocation.
    definition = blocks[3].split("SELECT a.cursor_in", 1)[0]
    ctx.query("\n".join([*blocks[:2], definition, "COMMIT;"]))
    page = "SELECT * FROM orchard.page_for(7,61,2);"
    with session(ctx) as reader:
        first = reader.query("BEGIN ISOLATION LEVEL REPEATABLE READ; " + page)
        ctx.query("BEGIN; SET LOCAL search_path=orchard,pg_catalog;\n" + blocks[2] + "\nCOMMIT;")
        stale = reader.query(page)
        fresh = reader.query("COMMIT;\n" + page)
        ctx.check(first == stale == ['4|{"post 103","post 104"}|t'] and fresh == ["4|{}|t"],
                  "24.05 same cursor exposes stale authorization only in old snapshot")


def run(ctx):
    _rooms(ctx)
    _dispatch(ctx)
    _lending(ctx)
    _tenant(ctx)
    _feed(ctx)
