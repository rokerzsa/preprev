"""Measure client-side streaming on a local vLLM 0.10.2 server."""
import argparse
from concurrent.futures import ThreadPoolExecutor
import csv
from http.client import HTTPException
from itertools import groupby
import json
import math
from pathlib import Path
from threading import Barrier
from time import perf_counter
from urllib.error import URLError
from urllib.request import ProxyHandler, Request, build_opener

MODEL = "Qwen/Qwen2.5-0.5B-Instruct"
REVISION = "7ae557604adf67be50417f59c2c2f167def9a775"
PREFIX = "Returns within 14 days. Engraved items require a defect. Day 5, engraved mug, no defect."
QUESTION = "Eligible? Answer YES or NO."
PROMPTS = {
    "short": f"{PREFIX} {QUESTION}",
    "long": PREFIX + " Shipping labels are printed at noon." * 32 + " " + QUESTION,
}


def stream(port, prompt, ready):
    payload = json.dumps({
        "model": MODEL, "messages": [{"role": "user", "content": prompt}],
        "temperature": 0, "max_tokens": 8, "stream": True,
        "stream_options": {"include_usage": True},
    }).encode("utf-8")
    request = Request(
        f"http://127.0.0.1:{port}/v1/chat/completions",
        data=payload, headers={"Content-Type": "application/json"},
    )
    opener = build_opener(ProxyHandler({}))
    first = None
    tokens = None
    text = []
    pending = []
    done = False
    error = ""
    ready.wait()
    sent = perf_counter()
    try:
        with opener.open(request, timeout=15) as response:
            for raw in response:
                line = raw.decode("utf-8").rstrip("\r\n")
                if line.startswith("data:"):
                    value = line[5:]
                    pending.append(value.removeprefix(" "))
                if line or not pending:
                    continue
                message = "\n".join(pending)
                pending.clear()
                if message == "[DONE]":
                    done = True
                    break
                chunk = json.loads(message)
                if not isinstance(chunk, dict):
                    raise ValueError("Expected a streaming event object")
                if chunk.get("error"):
                    error = "server_error"
                    break
                usage = chunk.get("usage")
                if usage is not None:
                    if not isinstance(usage, dict):
                        raise ValueError("Invalid usage event")
                    tokens = usage.get("completion_tokens")
                choices = chunk.get("choices", [])
                if not isinstance(choices, list):
                    raise ValueError("Expected a list of choices")
                for choice in choices:
                    if not isinstance(choice, dict) or not isinstance(choice.get("delta"), dict):
                        raise ValueError("Invalid choice delta")
                    content = choice["delta"].get("content")
                    if content is not None and not isinstance(content, str):
                        raise ValueError("Expected a text delta")
                    if content:
                        if first is None and content.strip():
                            first = perf_counter()
                        text.append(content)
    except (HTTPException, URLError, OSError, ValueError) as exc:
        error = type(exc).__name__
    ended = perf_counter()
    verdict = "".join(text).strip()
    if error:
        status = error
    elif not done:
        status = "interrupted"
    elif type(tokens) is not int or tokens < 0:
        status = "missing_usage"
    elif verdict.upper() != "NO":
        status = "wrong_answer"
    else:
        status = "ok"

    verdict_label = verdict.upper() if verdict.upper() in {"YES", "NO"} else ("other" if verdict else "")
    return {
        "sent": sent, "first": first, "ended": ended, "output_tokens": tokens,
        "answer": verdict_label, "status": status,
    }


def run_group(port, prompt, concurrency):
    ready = Barrier(concurrency)
    with ThreadPoolExecutor(max_workers=concurrency) as pool:
        futures = [pool.submit(stream, port, prompt, ready) for _ in range(concurrency)]
        return [future.result() for future in futures]


def sample_groups(args):
    if run_group(args.port, PROMPTS["short"], 1)[0]["status"] != "ok":
        raise SystemExit("Short warm-up failed. Confirm model, answer and usage before running the trial.")
    warmup = run_group(args.port, PROMPTS["long"], 1)[0]["status"]
    if warmup not in ("ok", "wrong_answer"):
        raise SystemExit(f"Long warm-up failed ({warmup}). Check streaming and usage before measuring.")
    if warmup == "wrong_answer":
        print("Long warm-up answered incorrectly. Continuing the diagnostic trial only.")
    for prompt_name, prompt in PROMPTS.items():
        for concurrent in (1, 2, 4):
            for repeat in range(1, args.repeats + 1):
                group = run_group(args.port, prompt, concurrent)
                start = min(r["sent"] for r in group)
                for index, r in enumerate(group, 1):
                    ttft = None if r["first"] is None else 1000 * (r["first"] - r["sent"])
                    yield {
                        "model": MODEL, "expected_revision": REVISION, "device": args.device,
                        "prompt": prompt_name, "concurrency": concurrent, "repeat": repeat, "client": index,
                        "send_ms": 1000 * (r["sent"] - start),
                        "first_text_ms": None if r["first"] is None else 1000 * (r["first"] - start),
                        "end_ms": 1000 * (r["ended"] - start),
                        "time_to_first_text_ms": ttft, "output_tokens": r["output_tokens"],
                        "answer": r["answer"], "status": r["status"],
                    }


def summarize(rows):
    for (prompt, concurrency), group in groupby(rows, lambda r: (r["prompt"], r["concurrency"])):
        group = list(group)
        first = sorted(r["time_to_first_text_ms"] for r in group if r["time_to_first_text_ms"] is not None)
        p95 = f"{first[math.ceil(len(first) * .95) - 1]:.2f} ms" if first else "no text"
        completed = [r for r in group if r["status"] in ("ok", "wrong_answer")]
        tokens = sum(r["output_tokens"] for r in completed)
        elapsed = sum(max(r["end_ms"] for r in run) for _, run in groupby(group, lambda r: r["repeat"])) / 1000
        correct = sum(r["status"] == "ok" for r in completed)
        print(f"{prompt}, concurrency {concurrency}: {correct}/{len(group)} correct; "
              f"{len(completed)}/{len(group)} completed with usage; {len(first)}/{len(group)} saw text; "
              f"p95 first text {p95}; {tokens / elapsed:.1f} completed output tokens/s")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8000)
    parser.add_argument("--device", required=True, help="Device label for the run record")
    parser.add_argument("--repeats", type=int, default=10, help="Synchronized groups per prompt and concurrency")
    parser.add_argument("--csv", type=Path, default=Path("vllm-timing.csv"))
    args = parser.parse_args()
    if not 1 <= args.port <= 65535 or args.repeats < 1:
        parser.error("the port must be in 1..65535 and repeats must be positive")
    rows = list(sample_groups(args))
    with args.csv.open("x", newline="", encoding="utf-8") as file:
        writer = csv.DictWriter(file, fieldnames=list(rows[0]), lineterminator="\n")
        writer.writeheader()
        writer.writerows(rows)
    summarize(rows)


if __name__ == "__main__":
    main()
