"""Numerical controls for the GenAI bank. No model, network or GPU required."""
from math import exp, isclose, log, sqrt
from unittest import TestCase, main


def dot(left, right):
    return sum(x * y for x, y in zip(left, right, strict=True))


def cosine(left, right):
    denominator = sqrt(dot(left, left) * dot(right, right))
    if not denominator:
        raise ValueError("A zero vector has no direction")
    return dot(left, right) / denominator


def softmax(scores):
    peak = max(scores)
    weights = [exp(score - peak) for score in scores]
    total = sum(weights)
    return [weight / total for weight in weights]


def head(query, keys, values, last_visible):
    if len(keys) != len(values) or not 0 <= last_visible < len(keys):
        raise ValueError("Expected aligned keys and values with a visible prefix")
    scores = [dot(query, key) / sqrt(len(query)) if i <= last_visible else -float("inf")
              for i, key in enumerate(keys)]
    weights = softmax(scores)
    return weights, [dot(weights, column) for column in zip(*values, strict=True)]


class NumericalControls(TestCase):
    def test_calibration_and_fraud(self):
        self.assertAlmostEqual(.95 - 160/200, .15)
        for misses, false_alarms in [(100, 0), (50, 50)]:
            self.assertEqual((10000 - misses - false_alarms)/10000, .99)
        tp, fp, fn, tn = 80, 120, 20, 9780
        self.assertEqual((tp+tn)/10000, .986)
        self.assertEqual(tp/(tp+fp), .4)
        self.assertEqual(tp/(tp+fn), .8)
        self.assertEqual(tp + fp + 30*fn, 800)

    def test_pairs_paths_and_batches(self):
        self.assertEqual([n*(n+1)//2 for n in (100, 200)], [5050, 20100])
        self.assertGreater(.4*.9, .6*.5)
        self.assertEqual(1299*2 - 300 + 250, 2548)
        self.assertEqual(divmod(1000, 64), (15, 40))
        self.assertEqual(((1000+63)//64)//4, 4)

    def test_decoding_and_prices(self):
        self.assertEqual([round(softmax([2 / t, 0])[0], 3) for t in (1, 2)], [.881, .731])
        cost = (2000 * 2 + 500 * 8) / 1_000_000
        self.assertEqual([cost * n for n in (10000, 10500)], [80, 84])
        self.assertEqual(80 + (20 + 10) * 5, 230)

    def test_gradient_and_f1(self):
        x, w, target = 2, 1, 6
        grad = (w*x - target)*x
        for rate, expected in [(0, 8), (.1, 2.88), (1, 72)]:
            self.assertAlmostEqual(((w - rate*grad)*x - target)**2 / 2, expected)
        p, r = 3/4, 3/5
        self.assertAlmostEqual(2*p*r/(p+r), 6/9)

    def test_cache_and_adapter_sizes(self):
        per_token = 12 * 4 * 64 * 2 * 2
        self.assertEqual(per_token, 12288)
        self.assertEqual(per_token * 2048, 24 * 1024**2)
        trained = 100 * 4 + 4 * 100
        self.assertEqual(trained, 800)
        self.assertAlmostEqual(1 - trained / 100**2, .92)

    def test_ranking_reversal(self):
        q, a, b = [1, 0], [4, 3], [1, 0]
        self.assertGreater(dot(q, a), dot(q, b))
        self.assertLess(cosine(q, a), cosine(q, b))

    def test_context(self):
        remaining = 8192 - sum([600, 3500, 3000, 1500])
        self.assertEqual(remaining, -408)
        self.assertEqual(remaining + 600 - 250, -58)

    def test_spam(self):
        for tp, fp, fn, precision, recall in [(40, 10, 10, 80, 80), (45, 25, 5, 64, 90)]:
            self.assertEqual(round(100 * tp / (tp + fp)), precision)
            self.assertEqual(round(100 * tp / (tp + fn)), recall)

    def test_loss(self):
        self.assertEqual(round(-(log(.5) + log(.25)) / 2, 3), 1.040)
        self.assertEqual(round(-log(.5), 3), .693)

    def test_cosine(self):
        self.assertAlmostEqual(cosine([1, 0], [4, 3]), 0.8)
        self.assertAlmostEqual(cosine([1, 0], [0, 5]), 0)
        self.assertAlmostEqual(cosine([1, 0], [40, 30]), 0.8)
        with self.assertRaises(ValueError):
            cosine([1, 0], [0, 0])

    def test_causal_attention(self):
        # First two scaled scores are ln(3) and 0. The future key is masked.
        keys = [[log(3), 0], [0, 0], [100, 0]]
        values = [[2, 0], [0, 4], [999, 999]]
        weights, output = head([sqrt(2), 0], keys, values, 1)
        self.assertTrue(all(isclose(x, y) for x, y in zip(weights, [0.75, 0.25, 0], strict=True)))
        self.assertAlmostEqual(output[0], 1.5)
        self.assertAlmostEqual(output[1], 1)
        self.assertEqual(head([sqrt(2), 0], keys, values, 0)[1], [2, 0])

    def test_softmax_stability(self):
        self.assertEqual(softmax([1001, 1000]), softmax([1, 0]))
        self.assertGreater(softmax([2, 0])[0], softmax([1, 0])[0])


if __name__ == "__main__":
    main()
