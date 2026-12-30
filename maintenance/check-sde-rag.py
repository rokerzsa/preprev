"""Exercise the ranked exact-search snippet on a tiny synthetic corpus."""
from pathlib import Path
from unittest import TestCase, main
import re


bank = (Path(__file__).resolve().parents[1] / "Revision Library" /
        "SDE II Interview Questions and Answers" / "03 AI" / "11 RAG and vector databases")
source = next(bank.glob("*Vector search and indexes.md")).read_text(encoding="utf-8")
snippet = re.search(r"> ~~~python\n(> def search\(.*?)(?=\n> ~~~)", source, re.S)[1]
printed = []
namespace = {}
exec("\n".join(("" if line == ">" else line.removeprefix("> ")) for line in snippet.splitlines()),
     {"__builtins__": {"sum": sum, "zip": zip, "sorted": sorted, "print": printed.append}}, namespace)
search = namespace["search"]


class ExactSearch(TestCase):
    rows = [("C", [1, 0]), ("B", [0, 1]), ("A", [.8, .6])]

    def test_printed_example(self):
        self.assertEqual(printed, [["A", "B"]])

    def test_scope_before_limit(self):
        hits = search([1, 0], self.rows, {"A", "B"}, 2)
        self.assertEqual([key for key, _ in hits], ["A", "B"])
        self.assertEqual(search([1, 0], self.rows, set(), 2), [])

    def test_ties_and_dimensions(self):
        rows = [("B", [1, 0]), ("A", [1, 0])]
        self.assertEqual(search([1, 0], rows, {"A", "B"}, 1), [rows[1]])
        with self.assertRaises(ValueError):
            search([1], rows, {"A"}, 1)


class RetrievalExamples(TestCase):
    def test_storage(self):
        raw = 768 * 4
        self.assertEqual(raw * 1_000_000 * 2 * 2, 12_288_000_000)
        self.assertEqual(raw / (768 // 8), 32)

    def test_token_budget(self):
        self.assertGreater(700 + 500 + 60, 1200)
        self.assertEqual(1200 - (620 + 500 + 60), 20)

    def test_shard_pruning(self):
        from heapq import merge
        shards = [[99, 98, 97], [90, 89]]
        def top(groups):
            return list(merge(*(g[:2] for g in groups), reverse=True))[:2]
        self.assertEqual(top(shards), [99, 98])
        self.assertEqual(top([[x for x in g if x < 98] for g in shards]), [97, 90])
        self.assertEqual(top([[x for x in g[:2] if x < 98] for g in shards]), [90, 89])

    def test_backfill(self):
        initial = {"A": (100, "A1"), "B": (100, "B1")}
        state = initial.copy()
        for key, seq, value in [("A", 101, "A2"), ("B", 102, None),
                                ("C", 103, "C1"), ("B", 100, "B1")]:
            if seq > state.get(key, (-1, None))[0]:
                state[key] = seq, value
        live = {key: value for key, (_, value) in state.items() if value}
        self.assertEqual(len(initial), len(live))
        self.assertEqual(live, {"A": "A2", "C": "C1"})

    def test_parallel_search(self):
        for lexical in (80, 20):
            self.assertEqual(40 + max(lexical, 420) + 90 + 600, 1150)

    def test_retry_and_late_publication(self):
        staged, published = {}, 0
        for revision, count in [(12, 2), (13, 3), (12, 3), (12, 3)]:
            for i in range(count):
                staged[revision, i] = f"chunk-{i}"
            if all((revision, i) in staged for i in range(3)) and revision > published:
                published = revision
            if count == 2:
                self.assertEqual(published, 0)
        self.assertEqual((len(staged), published), (6, 13))

    def test_region_filter(self):
        rows = [(i, [1 / i, 0]) for i in range(1, 1001)]
        region = set(range(5, 1001, 5))
        global_hits = search([1, 0], rows, set(range(1, 1001)), 10)
        self.assertEqual([i for i, _ in global_hits if i in region], [5, 10])
        self.assertEqual([i for i, _ in search([1, 0], rows, region, 10)], list(range(5, 51, 5)))

    def test_overlap(self):
        def windows(overlap):
            start, chunks = 0, []
            while True:
                chunks.append(range(start, min(start + 500, 2000)))
                if chunks[-1].stop == 2000:
                    return chunks
                start += 500 - overlap
        for overlap, count, tokens in [(0, 4, 2000), (100, 5, 2400)]:
            chunks = windows(overlap)
            self.assertEqual(len(chunks), count)
            self.assertEqual(sum(map(len, chunks)), tokens)
            self.assertEqual(any(480 in c and 520 in c for c in chunks), overlap > 0)

    def test_distances(self):
        from math import dist
        for row in [(.8, .6), (0, 1)]:
            self.assertAlmostEqual(dist((1, 0), row)**2, 2 - 2*row[0])

    def test_metrics(self):
        self.assertEqual(len(set("ABCDE") & set("ACDEF")) / 5, .8)
        for order, expected in [("ABCD", (.5, 2/3, .5)), ("BACD", (.5, 2/3, 1)),
                                ("ABCE", (.75, 1, .5))]:
            hits = [i for i, key in enumerate(order, 1) if key in "BCE"]
            self.assertEqual((len(hits)/4, len(hits)/3, 1/hits[0]), expected)

    def test_fusion(self):
        scores = {}
        for result in ["AB", "BC"]:
            for rank, key in enumerate(result, 1):
                scores[key] = scores.get(key, 0) + 1/(60 + rank)
        self.assertEqual(sorted(scores, key=scores.get, reverse=True), list("BAC"))
        self.assertEqual([round(scores[k], 5) for k in "ABC"], [.01639, .03252, .01613])

    def test_deleted_revision(self):
        latest, visible = 0, None
        for revision, value in [(7, "F"), (8, None), (7, "F")]:
            if revision > latest:
                latest, visible = revision, value
        self.assertEqual((latest, visible), (8, None))


if __name__ == "__main__":
    main()
