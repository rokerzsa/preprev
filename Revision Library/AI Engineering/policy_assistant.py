"""Local return-policy exercise. Uses Python 3.10+ and the standard library."""

import argparse
from dataclasses import dataclass
from datetime import date
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import re
import threading
import time
from urllib.parse import urlsplit
from uuid import uuid4


@dataclass(frozen=True)
class Passage:
    id: str
    tenant: str
    starts: str
    ends: str
    kind: str
    text: str
    days: int = 0


@dataclass(frozen=True)
class Case:
    question: str
    tenant: str
    purchase: str
    today: str
    engraved: bool
    defect: bool | None


CASES = {
    "R1": Case("Can I return my engraved mug?", "A", "2026-06-10", "2026-06-15", True, False),
    "ordinary": Case("Can I return my mug?", "A", "2026-06-10", "2026-06-15", False, False),
    "unknown-defect": Case("Can I return my engraved mug?", "A", "2026-06-10", "2026-06-15", True, None),
    "old-purchase": Case("Can I return my mug?", "A", "2026-05-31", "2026-06-15", False, False),
    "other-tenant": Case("Can I return my mug?", "B", "2026-06-10", "2026-06-15", False, False),
}

PASSAGES = (
    Passage("A-v6-rule", "A", "2026-01-01", "2026-06-01", "rule",
            "You can return a mug within 30 days.", 30),
    Passage("A-v7-rule", "A", "2026-06-01", "9999-12-31", "rule",
            "You can return a mug within 14 days. Check the engraved mug exception.", 14),
    Passage("A-v7-exception", "A", "2026-06-01", "9999-12-31", "exception",
            "You cannot return an engraved mug unless it has a defect."),
    Passage("B-v3-rule", "B", "2026-01-01", "9999-12-31", "rule",
            "You can return a mug within 7 days.", 7),
)

PROFILES = ("baseline", "revoked", "missing-exception", "updated")


def words(text):
    return re.findall(r"[a-z0-9]+", text.casefold())


def corpus(profile):
    if profile == "missing-exception":
        return tuple(p for p in PASSAGES if p.id != "A-v7-exception")
    if profile == "updated":
        return tuple(
            Passage("A-v8-rule", "A", p.starts, p.ends, "rule",
                    "You can return a mug within 3 days. Check the engraved mug exception.", 3)
            if p.id == "A-v7-rule" else p
            for p in PASSAGES
        )
    return PASSAGES


def retrieve(case, profile, budget):
    terms = set(words(case.question))
    excluded = {"tenant": 0, "date": 0, "access": 0}
    scored = []
    for passage in corpus(profile):
        if passage.tenant != case.tenant:
            excluded["tenant"] += 1
        elif not passage.starts <= case.purchase < passage.ends:
            excluded["date"] += 1
        elif profile == "revoked" and passage.id == "A-v7-exception":
            excluded["access"] += 1
        else:
            score = len(terms.intersection(words(passage.text)))
            if score:
                scored.append((score, passage))
    candidates = sorted(scored, key=lambda entry: (-entry[0], entry[1].id))
    packed = []
    for _, passage in candidates:
        cost = len(words(passage.text))
        if cost <= budget:
            packed.append(passage)
            budget -= cost
    return candidates, packed, excluded


def decide(case, evidence):
    rule = next((p for p in evidence if p.kind == "rule"), None)
    exception = next((p for p in evidence if p.kind == "exception"), None)
    if rule is None:
        return "insufficient_evidence", "I could not confirm the return window.", []
    age = (date.fromisoformat(case.today) - date.fromisoformat(case.purchase)).days
    if age > rule.days:
        return "ineligible", f"The {rule.days}-day return window has closed.", [rule.id]
    if case.engraved:
        if exception is None:
            return "insufficient_evidence", "The standard window is open. I could not confirm the engraving rule.", [rule.id]
        if case.defect is None:
            return "clarify", "Does the engraved mug have a defect?", [rule.id, exception.id]
        if not case.defect:
            return "ineligible", "The window is open, but the engraving exception excludes this return.", [rule.id, exception.id]
        return "eligible", "The window is open and the defect meets the engraving exception.", [rule.id, exception.id]
    return "eligible", f"The {rule.days}-day return window is open.", [rule.id]


class Service:
    def __init__(self, config):
        self.config = config
        self.admission = threading.BoundedSemaphore(config.workers + config.queue)
        self.slots = threading.BoundedSemaphore(config.workers)
        self.lock = threading.Lock()
        self.totals = dict(admitted=0, queued=0, active=0, finished=0, rejected=0)

    def update(self, **changes):
        with self.lock:
            for key, change in changes.items():
                self.totals[key] += change

    def metrics(self):
        with self.lock:
            return dict(self.totals, workers=self.config.workers, queue_limit=self.config.queue)

    def answer(self, case_id):
        request_id = str(uuid4())
        if not self.admission.acquire(blocking=False):
            self.update(rejected=1)
            return 503, dict(request_id=request_id, status="busy", message="No answer was generated.")
        arrival = time.perf_counter()
        self.update(admitted=1, queued=1)
        try:
            with self.slots:
                entered = time.perf_counter()
                self.update(queued=-1, active=1)
                try:
                    case = CASES[case_id]
                    candidates, packed, excluded = retrieve(case, self.config.profile, self.config.budget)
                    time.sleep(self.config.delay_ms / 1000)
                    status, message, citations = decide(case, packed)
                    return 200, dict(
                        request_id=request_id, case=case_id, profile=self.config.profile, status=status,
                        answer=message, citations=citations, effects=0,
                        candidates=[dict(id=p.id, score=score) for score, p in candidates],
                        packed=[p.id for p in packed], excluded=excluded,
                        queue_ms=round((entered - arrival) * 1000, 1),
                        service_ms=round((time.perf_counter() - entered) * 1000, 1),
                    )
                finally:
                    self.update(active=-1, finished=1)
        finally:
            self.admission.release()


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        path = urlsplit(self.path).path
        service = self.server.service
        if path == "/ready":
            self.reply(200, {"ready": True, "profile": service.config.profile})
        elif path == "/metrics":
            self.reply(200, service.metrics())
        elif path == "/cases":
            self.reply(200, {name: case.question for name, case in CASES.items()})
        elif path.startswith("/cases/") and path[7:] in CASES:
            self.reply(*service.answer(path[7:]))
        else:
            self.reply(404, {"status": "unknown_case"})

    def reply(self, code, value):
        payload = json.dumps(value).encode("utf-8")
        self.send_response(code)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(payload)))
        self.end_headers()
        self.wfile.write(payload)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8091)
    parser.add_argument("--profile", choices=PROFILES, default="baseline")
    parser.add_argument("--workers", type=int, default=2)
    parser.add_argument("--queue", type=int, default=2)
    parser.add_argument("--budget", type=int, default=32, help="word limit for packed evidence")
    parser.add_argument("--delay-ms", type=int, default=500, help="synthetic service time")
    config = parser.parse_args()
    if not (1 <= config.port <= 65535 and 1 <= config.workers <= 16 and
            0 <= config.queue <= 32 and config.budget >= 0 and 0 <= config.delay_ms <= 10000):
        parser.error("invalid port, worker count, queue size, evidence budget or service delay")
    with ThreadingHTTPServer(("127.0.0.1", config.port), Handler) as server:
        server.service = Service(config)
        print(f"Listening on http://127.0.0.1:{config.port} ({config.profile})", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
