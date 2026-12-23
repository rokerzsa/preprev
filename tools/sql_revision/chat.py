"""Replay the Relay story, cross-domain comparisons and independent removal incident."""

from collections import Counter
from contextlib import contextmanager
from queue import Queue, Empty
import re
import subprocess
from threading import Thread
from time import monotonic, sleep


class _Session:
    """One psql connection. Delimit empty results independently of command tags."""

    def __init__(self, proc):
        self.proc = proc
        self.lines = Queue()
        self.reader = Thread(target=self._consume, daemon=True)
        self.reader.start()

    def _consume(self):
        for line in self.proc.stdout:
            self.lines.put(line.rstrip("\r\n"))
        self.lines.put(None)

    def send(self, sql):
        self.proc.stdin.write(sql + "\n\\echo __end_result__\n")
        self.proc.stdin.flush()

    def receive(self):
        rows = []
        while True:
            try:
                line = self.lines.get(timeout=25)
            except Empty as exc:
                raise TimeoutError("No response from psql") from exc
            if line is None:
                raise RuntimeError("psql exited early: " + "\n".join(rows[-8:]))
            if line == "__end_result__":
                return rows
            rows.append(line)

    def query(self, sql):
        self.send(sql)
        return self.receive()


@contextmanager
def session(ctx):
    """Bound waits, avoid inherited credentials and close open transactions on failure."""
    args = [str(ctx.bin / "psql"), "-X", "-qAtw", "-v", "ON_ERROR_STOP=1",
            "-h", "127.0.0.1", "-p", str(ctx.port), "-U", ctx.user, "-d", ctx.db]
    env = dict(ctx.env(), PGOPTIONS="-c statement_timeout=20000 -c client_min_messages=error")
    with subprocess.Popen(args, stdin=subprocess.PIPE, stdout=subprocess.PIPE,
                          stderr=subprocess.STDOUT, text=True, encoding="utf-8",
                          env=env) as proc:
        client = _Session(proc)
        try:
            yield client
        finally:
            if proc.poll() is None:
                proc.stdin.close()
                try:
                    proc.wait(timeout=2)
                except subprocess.TimeoutExpired:
                    proc.kill()
                    proc.wait()
            client.reader.join(timeout=2)


def wait_for_lock(ctx, holder, waiter, label):
    """Require a real blocking edge before releasing the holder."""
    deadline = monotonic() + 10
    sql = f"SELECT {int(holder)} = ANY(pg_blocking_pids({int(waiter)}));"
    while monotonic() < deadline:
        if ctx.query(sql).strip() == "t":
            ctx.check(True, label)
            return
        sleep(0.05)
    ctx.check(False, label)


def _identity_gap(ctx):
    # The timeline uses a postgresql fence to keep it out of single-session replays.
    script, = ctx.blocks("12.02", "postgresql")
    setup, first, second, commit, reads = re.split(r"^-- [AB].*$", script, flags=re.M)
    after, all_ids = reads.strip().splitlines()
    ctx.query(setup)
    with session(ctx) as a, session(ctx) as b:
        ctx.check(a.query(first) == ["1"], "12.02 A obtains first ID")
        ctx.check(b.query(second) == ["2", "2"], "12.02 B observes only its higher ID")
        a.query(commit)
        ctx.check(not b.query(after) and b.query(all_ids) == ["1", "2"],
                  "12.02 bookmark skips lower committed ID")


def _open_race(ctx, blocks):
    # Replay the chapter's prepared operation separately from delivery.
    prepare = "PREPARE " + blocks[1].split("PREPARE ", 1)[1]
    removal = blocks[2].split("EXECUTE ", 1)[0]
    opened = "BEGIN;" + blocks[2].rsplit("BEGIN;", 1)[1].split("DEALLOCATE", 1)[0]
    with session(ctx) as a, session(ctx) as b:
        holder, = a.query("SELECT pg_backend_pid();")
        waiter, = b.query("SELECT pg_backend_pid();")
        b.query(prepare)
        for outcome, expected in [("COMMIT", ["7"]), ("ROLLBACK", ["7", "72|2"])]:
            ctx.query("""
                UPDATE chat.read_marker SET through_pos=1 WHERE mid=72;
                UPDATE chat.membership SET access_period=tstzrange(lower(access_period),NULL,'[)')
                WHERE mid=72;
            """)
            a.query(removal)
            b.send(opened)
            wait_for_lock(ctx, holder, waiter, f"12.04 open waits for removal {outcome}")
            a.query(outcome + ";")
            result = b.receive()
            pair = ctx.query("""
                SELECT covered,through_pos FROM chat.checkpoint JOIN chat.read_marker USING(mid)
                WHERE mid=72 AND device='laptop';
            """).strip()
            ctx.check(result == expected and pair == ("2|1" if outcome == "COMMIT" else "2|2"),
                      f"12.04 fresh stay after {outcome}: {result}, {pair}")


# Exact result multisets catch extra rows, duplicate effects and unintended disclosures.
# Check ordered pages independently. Never freeze execution times or buffer counts.
EXPECTED = {
    "12.01": """2025-04-02|73|f
2025-04-03|73|f
2025-04-04|73|t
72
82""",
    "12.02": "1\n7|1|1\n8|0|0\n2\n1",
    "12.03": "42\n42\ndraft-a9|42|2|2|1\n2|1",
    "12.04": """laptop|1|1
phone|1|1
7
laptop|2
7
2|1
7
72|2
laptop|2|2|0
phone|1|2|1""",
    "12.05": "43\n44\n45\n46\n7|2|5\n46\n72|1|7",
    "12.06": """43|43|
44|43|43
45|45|
46|45|45
45|0|[deleted]
46|1|Check the board
thanks|1""",
    "12.07": "7\n8|42|2\n9\n10\n8|edit|42|2\n9|remove||\n10|delete|42|3",
    "12.08": """71|1|replace snapshot
71|8|replay
71|12|replace snapshot
72|1|clear stay
10
43|1|Lunch options
44|1|Tea too
46|1|Check the board
42|2|1
43|1|1
44|1|2
46|1|2
ana-web|1|{}|{42,43}
laptop|2|{42}|
phone|1|{}|{42,43}
9|remove|
10|delete|42
ana-web|replace|{43,44,46}|10|t
laptop|clear stay|{}||t
phone|clear stay|{}||t
73|0""",
    "12.09": """2025-04-01 10:00:03+00|2|t
2025-04-01 10:00:06+00|2|f
2025-04-01 10:00:40+00|1|f
2025-04-01 10:03:00+00|0|f
10""",
    "12.10": "f|f|f\n47\n47|82|suppressed\n501|2|47|1",
    "12.11": """1|91|240000
92|objects/92/v1
91|linked
92|deleting
ana-laptop|available|t|t
ana-missing-object|object missing|f|f
ana-replacement|recovery incomplete|f|f
ana-unverified|recovery incomplete|f|f
dev-old-copy|deny and clear|f|f""",
    "12.12": """42|1
46|1
1|46|Check the board
0
100
98
96
94
92
43
44
46
live first|7|42|3|t
removed first|7|42|3|t
live first|7|42|4|3
removed first|7|42|4|3""",
    "12.13": """10000000|166667|800000|20000|900000
48
92|2|suppress
93|3|eligible
92|1|0
93|1|1""",
    "12.14": """92|1|f
93|2|t
92|suppressed
93|queued
9|48|93|alert|unknown
93|sent
12|broadcast|1|0|2|12|0
12|named|1|0|2|12|2
26|broadcast|2|0|1|26|1
26|named|2|1|0||0
B1|accepted|4
B2|accepted|18
B3|unknown|
N1|accepted|2
N2|accepted|9
N3|expired|
1|1""",
    "12.15": """2025-04-06 12:00:00+00|2025-04-07 12:00:00+00
2025-04-07 11:59:59+00|t|t
2025-04-07 12:00:00+00|t|f
2025-04-07 12:03:00+00|t|f
2
48|2|t|deleting""",
    "12.16": """7|7|45
7|9|72|71||
7|10|||42|46
71|{42,43,44,46}
72|{42,43,44,46}
71|3
72|0""",
    "12.17": "7|3|4|2|t|f\n10|8|f\nlaptop|2|clear stay\nphone|1|clear stay",
    "12.18": """Ana|3|{43,44,46}
Dev|0|
Ira|0|
7|10|5
8|1|0
9|2|0
4|f
3|t
0
7|42|4|t
42|1
42|2
45|1
7|42|3|t
7|45|2|t
9|48|2|t""",
    "13.01": """catalogue hint|hint only
read M42|check current access
receipt caught up|fresh snapshot on checked copy
receipt for 106|authority or pending
receipt token lost|authority or pending
replace remainder|serialize decision
unread badge|hint only
withdraw 600|serialize decision""",
    "13.02": "broker|3|2|60\nchat|2|1|1\ncheckout|2|1|1\npayment|3|2|2000",
    "13.03": """catalogue control|50|500|10.0|0
clearing row|1200|1000|120.0|6000
flash sale|900|500|180.0|12000
room append|400|250|160.0|4500
symbol counter|2000|1250|160.0|22500""",
    "13.04": """buy-1|1|1|1|1
buy-2|1|1|1|1
buy-3|1|1|1|1
buy-4|2|1|2|2
history|3|1|3|3
receipt|1|1|1|1
33""",
    "13.05": """broker|T1|40 shares|40 shares|agree
broker|T2||20 shares|new only
chat|42|edited|removed|check lineage
fin|R1|paid|pending|same revision conflict
shop|101|50000|50000|agree
shop|106|confirmed||old only""",
    "13.06": """broker|300000|0||cannot drain
chat|300000|400|750|within target
fintech|300000|250|1200|too slow
shop|300000|600|500|within target""",
    "16.05": "51|7|6|f\n52|3|4|t",
}


def _recovery_controls(ctx, first):
    # Recreate the chapter's temporary views after the canonical M45 backfill.
    setup = first.split("INSERT INTO chat.withdrawal")[0]
    setup += "CREATE TEMP TABLE recovery_feed" + first.split("CREATE TEMP TABLE recovery_feed")[1].split("BEGIN;")[0]
    out = ctx.query(setup + """
        DELETE FROM recovery_feed WHERE rid=7 AND pos=10;
        INSERT INTO recovery_feed VALUES (7,101,NULL,46,now());
        UPDATE recovery_expected SET mid=NULL WHERE rid=7 AND pos=9;
        UPDATE recovery_feed SET mid=NULL WHERE rid=7 AND pos=9;
        SELECT rid,pos FROM recovery_mismatch ORDER BY rid,pos;
    """).splitlines()
    ctx.check(out[-3:] == ["7|9", "7|10", "7|101"], "12.16 absent identity, missing and extra feed entries")


def query_with_plans(ctx, chapter, sql, count):
    """Run EXPLAIN too, omitting only the explicitly delimited plans from row checks."""
    start, end = "__plan_start__", "__plan_end__"
    marked, found = re.subn(
        r"^EXPLAIN [^;]+;",
        lambda m: f"SELECT '{start}';\n{m.group()}\nSELECT '{end}';",
        sql, flags=re.M)
    ctx.check(found == count, f"{chapter} expected {count} EXPLAIN statements")
    output = ctx.query(marked).splitlines()
    for _ in range(count):
        first = output.index(start)
        last = output.index(end, first + 1)
        ctx.check(last > first + 1, f"{chapter} EXPLAIN produced a plan")
        del output[first:last + 1]
    return output


def run(ctx):
    for chapter, reference in EXPECTED.items():
        blocks = ctx.blocks(chapter)
        if chapter == "12.02":
            _identity_gap(ctx)
        sql = "SET TIME ZONE 'UTC'; SET DateStyle='ISO, YMD';\n" + "\n".join(blocks)
        if chapter == "12.12":
            rows = query_with_plans(ctx, chapter, sql, 2)
            ctx.check(rows[4:9] == ["100", "98", "96", "94", "92"], "12.12 scoped newest page")
        else:
            rows = ctx.query(sql).splitlines()
        expected = reference.splitlines()
        if chapter in {"12.08", "12.11", "12.12", "12.14", "12.18", "13.01", "13.05"}:
            # Unordered RETURNING and localized text collation may change row order.
            ok = Counter(rows) == Counter(expected)
        else:
            ok = rows == expected
        ctx.check(ok, f"{chapter} replay" if ok else f"{chapter}: expected {expected!r}, got {rows!r}")
        if chapter == "12.04":
            _open_race(ctx, blocks)
        if chapter == "12.13":
            ctx.check(ctx.query("SELECT to_regprocedure('chat.unread(integer,timestamptz)') IS NULL;").strip() == "t",
                      "12.13 obsolete badge function retired")
        if chapter == "12.16":
            _recovery_controls(ctx, blocks[0])
        if chapter == "12.18":
            state = ctx.query("""
                SELECT rid,msg FROM chat.removed_message ORDER BY rid,msg;
                SELECT count(*) FROM chat.revision JOIN chat.removed_message USING(rid,msg) WHERE NOT gone;
                SELECT count(*) FROM chat.search_doc JOIN chat.removed_message USING(rid,msg);
                SELECT count(*) FROM chat.work WHERE state='sent';
            """).splitlines()
            ctx.check(state == ["7|42", "7|45", "9|48", "0", "0", "1"],
                      "12.18 no retired payload or search copy survives")
