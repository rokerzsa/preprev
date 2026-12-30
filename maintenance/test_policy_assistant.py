"""Replay policy decisions without starting the HTTP server."""
from dataclasses import replace
from pathlib import Path
import sys
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "Revision Library" / "AI Engineering"))
from policy_assistant import CASES, decide, retrieve


class PolicyReplay(unittest.TestCase):
    def test_inherited_exception(self):
        day_two = replace(CASES["R1"], purchase="2026-06-13")
        for defect, expected in [(False, "ineligible"), (True, "eligible"), (None, "clarify")]:
            with self.subTest(defect=defect):
                case = replace(day_two, defect=defect)
                _, packed, _ = retrieve(case, "updated", 128)
                status, _, citations = decide(case, packed)
                self.assertEqual(status, expected)
                self.assertEqual(citations, ["A-v8-rule", "A-v7-exception"])

    def test_day_five(self):
        case = CASES["R1"]
        for profile, budget, expected, sources in [
            ("baseline", 128, "ineligible", ["A-v7-rule", "A-v7-exception"]),
            ("updated", 128, "ineligible", ["A-v8-rule"]),
            ("revoked", 128, "insufficient_evidence", ["A-v7-rule"]),
            ("missing-exception", 128, "insufficient_evidence", ["A-v7-rule"]),
            ("baseline", 16, "insufficient_evidence", ["A-v7-rule"]),
        ]:
            with self.subTest(profile=profile, budget=budget):
                _, packed, _ = retrieve(case, profile, budget)
                status, _, citations = decide(case, packed)
                self.assertEqual((status, citations), (expected, sources))


if __name__ == "__main__":
    unittest.main()
