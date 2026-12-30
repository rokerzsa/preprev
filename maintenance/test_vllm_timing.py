"""Exercise the published timing runner with synthetic local event streams."""
import csv
from http.client import IncompleteRead
from io import BytesIO, StringIO
from pathlib import Path
import sys
from threading import Barrier
import unittest
from unittest.mock import patch

ASSETS = Path(__file__).resolve().parents[1] / "Revision Library" / "AI Engineering" / "04 Serving Models"
sys.path.insert(0, str(ASSETS))
import vllm_timing as timing


class TimingTest(unittest.TestCase):
    def replay(self, *events):
        body = "".join(f"data: {event}\r\n\r\n" for event in events)
        with patch.object(timing, "build_opener") as opener:
            opener.return_value.open.return_value = BytesIO(body.encode())
            return timing.stream(8000, "test", Barrier(1))

    def test_completion(self):
        text = '{"choices":[{"delta":{"content":"NO"}}]}'
        usage = '{"choices":[],"usage":{"completion_tokens":2}}'
        row = self.replay('{"choices":[{"delta":{"role":"assistant"}}]}', text, usage, "[DONE]")
        self.assertEqual((row["status"], row["output_tokens"]), ("ok", 2))
        self.assertLessEqual(row["sent"], row["first"])
        self.assertLessEqual(row["first"], row["ended"])
        self.assertEqual(self.replay(text, usage)["status"], "interrupted")
        self.assertEqual(self.replay(text, "[DONE]")["status"], "missing_usage")

    def test_bad_stream_does_not_abort_its_group(self):
        for event in ('null', '{"choices":null}', '{"usage":1}', '{"choices":[{"delta":null}]}',
                      '{"choices":[{"delta":{"content":123}}]}'):
            with self.subTest(event=event):
                self.assertEqual(self.replay(event)["status"], "ValueError")
        with patch.object(timing, "build_opener") as opener:
            opener.return_value.open.side_effect = IncompleteRead(b"")
            self.assertEqual(timing.stream(8000, "test", Barrier(1))["status"], "IncompleteRead")

    def test_published_fixture(self):
        with (ASSETS / "vllm-timing-fixture.csv").open(encoding="utf-8", newline="") as source:
            rows = list(csv.DictReader(source))
        self.assertEqual(len(rows), 14)
        for row in rows:
            self.assertEqual(row["expected_revision"], timing.REVISION)
            for key in ("end_ms", "time_to_first_text_ms"):
                row[key] = float(row[key])
            row["output_tokens"] = int(row["output_tokens"])
        with patch("sys.stdout", new_callable=StringIO) as out:
            timing.summarize(rows)
        for n in (1, 2, 4):
            self.assertIn(f"short, concurrency {n}: {n}/{n} correct", out.getvalue())
            self.assertIn(f"long, concurrency {n}: 0/{n} correct", out.getvalue())


if __name__ == "__main__":
    unittest.main()
