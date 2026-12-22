"""Deterministic interview scenarios. These models do not run a Redis server."""
from collections import Counter
from unittest import TestCase, main


class CacheExamples(TestCase):
    def test_one_overlapping_wave(self):
        for workers in (1, 20):
            groups = Counter(i % workers for i in range(50000))
            self.assertEqual(len(groups), workers)
            self.assertEqual(set(groups.values()), {50000 // workers})
            self.assertEqual(sum(n - 1 for n in groups.values()), 50000 - workers)

    def test_stale_publication(self):
        generation = captured = 7
        generation += 1
        cache = {}
        if captured == generation:
            cache["price"] = 500
        self.assertNotIn("price", cache)
        # A new loader can have the right generation and stale replica data.
        minimum_revision = 8
        def publish(token, revision):
            if token == generation and revision >= minimum_revision:
                cache["price"] = revision
        publish(7, 8)
        publish(8, 7)
        self.assertNotIn("price", cache)
        publish(8, 8)
        self.assertEqual(cache["price"], 8)

    def test_fixed_window(self):
        buckets = Counter()
        accepted = 0
        for ms in [59900] * 101 + [60100] * 101:
            buckets[ms // 60000] += 1
            accepted += buckets[ms // 60000] <= 100
        self.assertEqual(accepted, 200)

    def test_origin_budget(self):
        misses = 10000 * 2 // 100
        self.assertEqual((misses, 10000 // misses, 10000 - 800), (200, 50, 9200))

    def test_timings(self):
        self.assertEqual(30 - 5 - 5, 20)
        self.assertEqual(80 - 10, 70)
        self.assertEqual(100 * 2, 200)

    def test_page_misses(self):
        self.assertEqual(round(100 * (1 - 0.99 ** 100), 1), 63.4)

    def test_rolling_window(self):
        active, outcomes = [], []
        for now in (1, 20, 59, 60.5, 61):
            active = [t for t in active if t > now - 60]
            outcomes.append(len(active) < 3)
            if outcomes[-1]:
                active.append(now)
        self.assertEqual(outcomes, [True, True, True, False, True])
        self.assertEqual(active, [20, 59, 61])

    def test_capacity(self):
        self.assertEqual(60000 / (600 - 540), 1000)
        self.assertEqual(20 * 5, 100)
        self.assertEqual(10000000 * 700 / 0.7 * 2 / 10**9, 20)

    def test_break_even(self):
        for hit_percent, average in ((20, 5), (40, 4), (80, 2)):
            self.assertEqual(1 + 5 * (100 - hit_percent) / 100, average)

    def test_campaign_buckets(self):
        a, b = {1, 2, 3}, {2, 3, 4}
        buckets = [{u for u in a | b if u % 2 == i} for i in range(2)]
        self.assertEqual(sum(len(a & b & bucket) for bucket in buckets), 2)

    def test_atomic_reservation_model(self):
        stock, results = 100, {}
        for request in list(range(50000)) + list(range(50000)):
            if request in results:
                continue
            results[request] = stock > 0
            if results[request]:
                stock -= 1
        self.assertEqual((stock, sum(results.values()), len(results)), (0, 100, 50000))


if __name__ == "__main__":
    main()
