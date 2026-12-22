"""Local interview controls. Group progress is simulated, business effects use SQLite."""
import sqlite3
from unittest import TestCase, main


class KafkaExamples(TestCase):
    def test_drain_and_capacity(self):
        seconds = 90000 / (550 - 400)
        self.assertEqual(seconds, 600)
        self.assertEqual(550 * seconds, 90000 + 400 * seconds)
        self.assertEqual(1000 * 1000 * 86400 * 7 * 3, 1_814_400_000_000)
        self.assertEqual(1_814_400_000_000 / 2 / 1e9, 907.2)

    def test_partition_bounds(self):
        def minimum(rate):
            return [(rate + capacity - 1) // capacity for capacity in (3000, 1500, 4000)]
        self.assertEqual(minimum(12000), [4, 8, 3])
        self.assertEqual(max(minimum(15000)), 10)
        self.assertEqual(max(minimum(15001)), 11)

    def test_commit_frontier(self):
        def frontier(delivered, finished, next_position):
            return next((offset for offset in delivered if offset not in finished), next_position)

        offsets = [41, 42, 43]
        self.assertEqual(frontier(offsets, {43}, 44), 41)
        self.assertEqual(frontier(offsets, {41, 43}, 44), 42)
        self.assertEqual(frontier(offsets, set(offsets), 44), 44)
        self.assertEqual(frontier([41, 45, 49], {41, 49}, 51), 45)
        self.assertEqual(frontier([41, 45, 49], {41, 45, 49}, 51), 51)

    def test_modulo_expansion(self):
        self.assertEqual([17 % n for n in (6, 12)], [5, 5])
        self.assertEqual([11 % n for n in (6, 12)], [5, 11])

    def test_reset_policy(self):
        def start(commit, policy):
            if commit is not None and 100 <= commit <= 150:
                return commit
            if policy == "none":
                raise ValueError("Missing valid position")
            return {"earliest": 100, "latest": 150}[policy]

        self.assertEqual(start(120, "latest"), 120)
        self.assertEqual(start(80, "earliest"), 100)
        self.assertEqual(start(80, "latest"), 150)
        with self.assertRaises(ValueError):
            start(80, "none")

    def test_credit_replay(self):
        db = sqlite3.connect(":memory:")
        self.addCleanup(db.close)
        db.executescript("""
            CREATE TABLE balance(account TEXT PRIMARY KEY, amount INTEGER);
            INSERT INTO balance VALUES ('A',100);
            CREATE TABLE credits(id TEXT PRIMARY KEY, account TEXT, amount INTEGER);
        """)
        committed = {"Billing": 42, "Analytics": 42}

        def apply_credit(account, amount):
            with db:
                inserted = db.execute("INSERT OR IGNORE INTO credits VALUES ('C7',?,?)",
                                      (account, amount)).rowcount
                if inserted:
                    db.execute("UPDATE balance SET amount=amount+? WHERE account=?", (amount, account))
                elif db.execute("SELECT account,amount FROM credits WHERE id='C7'").fetchone() != (account, amount):
                    raise ValueError("Conflicting credit")

        apply_credit("A", 25)
        # Failure after the local commit but before the simulated group commit.
        self.assertEqual(committed["Billing"], 42)
        apply_credit("A", 25)
        committed["Billing"] = 43
        self.assertEqual(committed["Analytics"], 42)
        with self.assertRaises(ValueError):
            apply_credit("A", 30)
        self.assertEqual(db.execute("SELECT amount FROM balance").fetchone(), (125,))

    def test_balanced_assignment(self):
        for size, expected in [(8, [1]*6 + [0,0]), (7, [1]*6 + [0]),
                               (3, [2,2,2]), (4, [2,2,1,1])]:
            counts = [0] * size
            for partition in range(6):
                counts[partition % size] += 1
            self.assertEqual(counts, expected)

    def test_rates(self):
        self.assertEqual((600 - 450) * 60, 9000)
        self.assertEqual([n * .8 for n in (500, 100)], [400, 80])


if __name__ == "__main__":
    main()
