"""Synthetic service-boundary controls using only the Python standard library."""
import sqlite3
from concurrent.futures import ThreadPoolExecutor
from contextlib import closing
from pathlib import Path
from tempfile import TemporaryDirectory
from threading import Barrier
from itertools import permutations
from unittest import TestCase, main


class Checkout(TestCase):
    def test_dispatch_race(self):
        self.db.execute("CREATE TABLE shipment(state TEXT, version INTEGER)")
        for order in permutations(["cancelled", "dispatching"]):
            self.db.execute("DELETE FROM shipment")
            self.db.execute("INSERT INTO shipment VALUES ('ready',4)")
            results = [self.db.execute(
                "UPDATE shipment SET state=?,version=5 WHERE state='ready' AND version=4",
                (target,)).rowcount for target in order]
            self.assertEqual(results, [1, 0])
            self.assertEqual(self.db.execute("SELECT state FROM shipment").fetchone(), (order[0],))

    def test_late_payment(self):
        db = self.db
        db.executescript("""
            CREATE TABLE seat(id INTEGER PRIMARY KEY, hold TEXT, expiry INTEGER, state TEXT);
            INSERT INTO seat VALUES (7,'H1',605,'held');
            CREATE TABLE refund(capture TEXT PRIMARY KEY);
        """)
        def confirm(hold, now):
            return db.execute("""UPDATE seat SET state='confirmed'
                WHERE id=7 AND hold=? AND state='held' AND expiry>?""", (hold, now)).rowcount
        self.assertEqual(confirm("H1", 605), 0)
        self.assertEqual(db.execute("""UPDATE seat SET hold='H2', expiry=611
            WHERE id=7 AND state='held' AND expiry<=606""").rowcount, 1)
        for _ in range(2):
            with db:
                self.assertEqual(confirm("H1", 607), 0)
                db.execute("INSERT OR IGNORE INTO refund VALUES ('C9')")
        self.assertEqual(confirm("H2", 608), 1)
        self.assertEqual(confirm("H1", 609), 0)
        self.assertEqual(db.execute("SELECT hold,state FROM seat").fetchone(), ("H2", "confirmed"))
        self.assertEqual(db.execute("SELECT * FROM refund").fetchall(), [("C9",)])

    def test_deadlines_and_recovery(self):
        self.assertEqual(800 - 100 - max(120,180) - 200 - 40 - 200, 80)
        self.assertEqual(36000 / (120 - 100), 1800)
        self.assertEqual(36000 / 10, 3600)
        self.assertEqual(1200 * .05, 60)
        self.assertEqual((6*15, 8*15), (90, 120))

    def test_budget_and_canary(self):
        self.assertEqual((40/2000) / (20/10000), 10)
        slow = set(range(70))
        wrong = set(range(50,90))
        self.assertEqual(100 - len(slow | wrong), 10)

    def test_concurrent_order_claim(self):
        with TemporaryDirectory() as folder:
            path = Path(folder) / "orders.db"
            with closing(sqlite3.connect(path)) as db:
                db.executescript("""
                    CREATE TABLE orders(id INTEGER PRIMARY KEY, account TEXT, intent TEXT,
                        basket TEXT, UNIQUE(account, intent));
                    CREATE TABLE events(order_id INTEGER);
                """)
            gate = Barrier(2, timeout=10)

            def create(basket, synchronize=False):
                with closing(sqlite3.connect(path, timeout=10)) as db:
                    if synchronize:
                        gate.wait()
                    with db:
                        insert = db.execute("INSERT INTO orders(account,intent,basket) VALUES ('A','K7',?) ON CONFLICT(account,intent) DO NOTHING", (basket,))
                        if insert.rowcount:
                            db.execute("INSERT INTO events VALUES (?)", (insert.lastrowid,))
                        order, prior = db.execute("SELECT id,basket FROM orders WHERE account='A' AND intent='K7'").fetchone()
                        if prior != basket:
                            raise ValueError("Intent reused with different basket")
                        return order

            with ThreadPoolExecutor(max_workers=2) as pool:
                requests = [pool.submit(create, "B", True) for _ in range(2)]
                self.assertEqual([r.result() for r in requests], [1, 1])
            with self.assertRaises(ValueError):
                create("C")
            with closing(sqlite3.connect(path)) as db:
                self.assertEqual(db.execute("SELECT * FROM events").fetchall(), [(1,)])

    def test_rollout_and_pool(self):
        self.assertEqual(100/10000, .01)
        self.assertEqual(100/500, .20)
        self.assertEqual([rate * ms / 1000 for rate, ms in
                          [(100, 50), (1000, 50), (1000, 200)]], [5, 50, 200])
        self.assertEqual(20 * 20, 400)

    def setUp(self):
        self.db = sqlite3.connect(":memory:")
        self.addCleanup(self.db.close)
        self.db.executescript("""
            CREATE TABLE payment(id TEXT PRIMARY KEY, state TEXT);
            INSERT INTO payment VALUES ('P7', 'submitted');
            CREATE TABLE outbox(id TEXT PRIMARY KEY);
            CREATE TABLE inbox(id TEXT PRIMARY KEY);
            CREATE TABLE jobs(event TEXT);
        """)

    def apply(self, event):
        with self.db as db:
            if event == "timeout":
                db.execute("UPDATE payment SET state='unknown' WHERE id='P7' AND state='submitted'")
            elif db.execute("UPDATE payment SET state='captured' WHERE id='P7' AND state IN ('submitted','unknown')").rowcount:
                db.execute("INSERT INTO outbox VALUES ('E7')")

    def test_payment_race(self):
        for order in set(permutations(["capture", "timeout", "capture"])):
            with self.subTest(order=order):
                self.db.executescript("UPDATE payment SET state='submitted'; DELETE FROM outbox;")
                for event in order:
                    self.apply(event)
                self.assertEqual(self.db.execute("SELECT state FROM payment").fetchall(), [("captured",)])
                self.assertEqual(self.db.execute("SELECT id FROM outbox").fetchall(), [("E7",)])

    def test_rollback(self):
        self.apply("timeout")
        with self.assertRaises(RuntimeError):
            with self.db as db:
                db.execute("UPDATE payment SET state='captured'")
                db.execute("INSERT INTO outbox VALUES ('E7')")
                raise RuntimeError("before commit")
        self.assertEqual(self.db.execute("SELECT state FROM payment").fetchone(), ("unknown",))
        self.assertEqual(self.db.execute("SELECT * FROM outbox").fetchall(), [])

    def test_duplicate_delivery(self):
        for _ in range(2):
            with self.db as db:
                if db.execute("INSERT OR IGNORE INTO inbox VALUES ('E7')").rowcount:
                    db.execute("INSERT INTO jobs VALUES ('E7')")
        self.assertEqual(self.db.execute("SELECT * FROM jobs").fetchall(), [("E7",)])

    def test_attempts(self):
        def calls(layers):
            return sum(calls(layers[1:]) for _ in range(layers[0])) if layers else 1
        self.assertEqual(calls([3, 3, 3]) * 100, 2700)
        self.assertEqual(calls([1, 1, 3]) * 100, 300)
        self.assertEqual(calls([4, 4, 4]), 64)


if __name__ == "__main__":
    main()
