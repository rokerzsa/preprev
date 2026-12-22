"""Small histories and arithmetic controls for the distributed systems bank."""
from itertools import combinations, product
import sqlite3
from unittest import TestCase, main


class DistributedExamples(TestCase):
    def test_schedule_recheck(self):
        from concurrent.futures import ThreadPoolExecutor
        from threading import Event, Lock

        on_call = {"A", "B"}
        schedule, waiting = Lock(), Event()

        def leave_b():
            # A holds the lock. Signal contention before waiting to read.
            if schedule.acquire(blocking=False):
                schedule.release()
                self.fail("B entered before A committed")
            waiting.set()
            self.assertTrue(schedule.acquire(timeout=3))
            try:
                if len(on_call) > 1:
                    on_call.remove("B")
            finally:
                schedule.release()

        with ThreadPoolExecutor(max_workers=1) as pool:
            with schedule:
                other = pool.submit(leave_b)
                self.assertTrue(waiting.wait(2))
                on_call.remove("A")
            other.result(timeout=4)
        self.assertEqual(on_call, {"B"})

    def test_quorum_changes(self):
        self.assertTrue(set("AD").isdisjoint("BC"))
        old, new = set("ABC"), set("CDE")
        def joint(nodes):
            return len(old.intersection(nodes)) >= 2 and len(new.intersection(nodes)) >= 2
        self.assertTrue(joint("ACD"))
        for nodes in ("AB", "DE", "ABD"):
            self.assertFalse(joint(nodes))

    def test_fanout(self):
        self.assertEqual(round(100*(1-.99**100), 1), 63.4)
        self.assertEqual(round(100*(1-.99**10), 1), 9.6)

    def test_counter_merge(self):
        a, b = (2, 0), (0, 3)
        merged = tuple(map(max, a, b))
        self.assertEqual(tuple(map(max, merged, a)), merged)
        self.assertEqual(sum(merged), 5)
        self.assertGreater(sum(merged), 4)

    def test_consistent_cut(self):
        for sent, received in product((0, 1), repeat=2):
            local = 100 - 20*sent + 50 + 20*received
            in_flight = 20 if sent and not received else 0
            self.assertEqual(local + in_flight == 150, received <= sent)

    def test_pending_write(self):
        # Insert the sole possible write before, between or after the ordered reads.
        # Omitting it also gives (0, 0).
        histories = {(int(i <= 0), int(i <= 1)) for i in range(3)}
        self.assertEqual(histories, {(0, 0), (0, 1), (1, 1)})
        self.assertNotIn((1, 0), histories)

    def test_feed_cursor(self):
        rows = sorted([(10,9),(8,4),(10,7),(9,6)], reverse=True)
        first = rows[:2]
        self.assertEqual(first, [(10,9),(10,7)])
        self.assertEqual([r for r in rows if r < first[-1]], [(9,6),(8,4)])

    def test_response_thresholds(self):
        for live in combinations("ABC", 2):
            self.assertEqual([(r <= len(live), w <= len(live))
                              for r, w in [(1, 3), (2, 2), (3, 1)]],
                             [(True, False), (True, True), (False, True)])

    def test_clock_trace(self):
        def receive(local, remote):
            return max(local, remote) + 1
        a_send, b_local = 2, 1
        b_receive = receive(b_local, a_send)
        b_reply = b_receive + 1
        self.assertEqual((b_receive, b_reply, receive(a_send, b_reply)), (3, 4, 5))
        self.assertEqual(receive(9, 2), 10)

    def test_vector_order(self):
        def before(a, b):
            return a != b and all(x <= y for x, y in zip(a, b, strict=True))
        a, b = [2, 1, 0], [1, 3, 0]
        self.assertFalse(before(a, b) or before(b, a))
        merged = list(map(max, a, b))
        merged[2] += 1
        self.assertEqual(merged, [2, 3, 1])
        self.assertTrue(before(a, merged) and before(b, merged))

    def test_write_skew_model(self):
        initial = {"A", "B"}
        decisions = [doctor for doctor in initial if len(initial) > 1]
        self.assertEqual(initial.difference(decisions), set())
        for order in ["AB", "BA"]:
            live = initial.copy()
            for doctor in order:
                if len(live) > 1:
                    live.remove(doctor)
            self.assertEqual(live, {order[1]})

    def test_fixed_quorums(self):
        quorums = [set(nodes) for nodes in combinations("ABCDE", 3)]
        self.assertEqual(len(quorums), 10)
        self.assertEqual(min(len(a & b) for a, b in product(quorums, repeat=2)), 1)
        replicas = dict.fromkeys("ABCDE", 0)
        replicas["A"] = 1
        reads = [max(replicas[n] for n in group) for group in ("ABC", "CDE")]
        self.assertEqual(reads, [1, 0])

    def test_fencing(self):
        db = sqlite3.connect(":memory:")
        self.addCleanup(db.close)
        db.executescript("CREATE TABLE report(epoch INTEGER, pointer TEXT); INSERT INTO report VALUES(41,'old');")

        def publish(epoch, pointer):
            with db:
                return db.execute("UPDATE report SET epoch=?,pointer=? WHERE epoch<=?",
                                  (epoch, pointer, epoch)).rowcount

        self.assertEqual(publish(41, "before fence"), 1)
        self.assertEqual(publish(42, "new"), 1)
        self.assertEqual(publish(41, "late"), 0)
        self.assertEqual(db.execute("SELECT * FROM report").fetchone(), (42, "new"))

    def test_ring(self):
        def owner(key, ring):
            return min((token for token in ring if token >= key), default=min(ring))
        old, new = [10, 50, 90], [10, 30, 50, 90]
        self.assertEqual([k for k in range(100) if owner(k, old) != owner(k, new)],
                         list(range(11, 31)))
        self.assertEqual([owner(k, new) for k in (20, 35, 45, 95)], [30, 50, 50, 10])

    def test_raft_direct_commit(self):
        def eligible(entry_term, copies):
            return entry_term == 8 and copies >= 3
        self.assertFalse(eligible(8, 2))
        self.assertTrue(eligible(8, 3))
        self.assertFalse(eligible(7, 3))


if __name__ == "__main__":
    main()
