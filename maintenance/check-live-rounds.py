"""Check portable interview notes, examples and optional local Docusaurus output.

Run with Python 3.10+ and Java 21 from any directory. This only executes the
named, repository-authored examples. No candidate inputs or network calls.
"""
import argparse
from html import escape, unescape
from html.parser import HTMLParser
import json
import os
from pathlib import Path
import re
import sqlite3
import subprocess
import tempfile
import sys
from urllib.parse import unquote, urljoin, urlsplit

ROOT = Path(__file__).resolve().parents[1]
HUB = ROOT / "Revision Library" / "Interview Preparation"
SKILL = ROOT / "skills" / "practice-interview"
MIRROR = ROOT / ".agents" / "skills" / "practice-interview"


def read(path):
    return path.read_text(encoding="utf-8-sig")


def note(number):
    matches = list(HUB.glob(f"{number} - *.md"))
    if len(matches) != 1:
        raise ValueError(f"Expected one note for {number}, found {matches}")
    return matches[0]


def check_links():
    q_destination(read(note('12.03')))
    paths = sorted(HUB.glob("*.md")) + sorted((ROOT / "maintenance").glob("Revision Library - *.md"))
    count = 0
    for path in paths:
        text = read(path)
        for url in re.findall(r"\]\(<([^>]+)>\)", text):
            target, _, anchor = url.partition("#")
            dest = (path.parent / unquote(target)).resolve()
            if os.name == "nt" and not str(dest).startswith("\\\\?\\"):
                dest = Path("\\\\?\\" + str(dest))
            if not dest.is_file():
                raise ValueError(f"{path.name} links to missing {url}")
            if re.fullmatch(r"[a-z]+-\d{3}", anchor):
                if not re.search(rf"^## {anchor.upper()}\s*$", read(dest), re.M):
                    raise ValueError(f"{path.name} has an unresolved question ID in {url}")
            count += 1
    print(f"Checked {count} local Markdown links across {len(paths)} files")


def check_packages():
    def snapshot(folder):
        return {p.relative_to(folder): p.read_bytes() for p in folder.rglob("*") if p.is_file()}

    files = snapshot(SKILL)
    mirror = snapshot(MIRROR)
    mismatch = [k for k in files.keys() | mirror.keys() if files.get(k) != mirror.get(k)]
    if not files or mismatch:
        raise ValueError(f"Shared and installed skill differ: {mismatch}")
    print(f"Skill copies agree on {len(files)} files")


def check_regressions():
    # Use temporary copies and require the intended runtime failure, never a compile error.
    variants = [
        ("07.02", "RaceChecks", "queuedWait(queued)));",
         "(job, left) -> { queued.countDown(); return job.get(left, TimeUnit.SECONDS); }));",
         "wrong integrated wait"),
        ("07.02", "RaceChecks", "queuedWait(queued)));",
         "(job, left) -> queuedWait(queued).read(job, TimeUnit.SECONDS.toNanos(5))));",
         "wrong integrated wait"),
        ("09.04", "LendingLab", "return fields.size() == 1",
         "if (fields.isEmpty()) desk.waiting.clear(); return fields.size() == 1",
         "rejection changed queue"),
        ("07.02", "RaceChecks", "return job.get(left, TimeUnit.NANOSECONDS);",
         "return job.get(left, TimeUnit.SECONDS);", "wrong queued wait"),
        ("07.02", "RaceChecks", "return job.get(left, TimeUnit.NANOSECONDS);",
         "return job.get(10, TimeUnit.NANOSECONDS);", "wrong queued wait"),
        ("09.04", "LendingLab", "return fields.size() == 1",
         "if (fields.size()!=1 && desk.waiting.size()>1) desk.waiting.add(desk.waiting.removeFirst()); "
         "return fields.size() == 1", "rejection changed queue"),
        ("09.04", "LendingLab", "return fields.size() == 1",
         "if (fields.size() != 1) desk.waiting.clear(); return fields.size() == 1",
         "rejection changed queue"),
        ("07.02", "RaceChecks", "job.get(left, TimeUnit.NANOSECONDS));",
         "job.get(budgetNanos, TimeUnit.NANOSECONDS));", "wrong terminal nanos"),
        ("07.03", "FailureLab", "task.get(remainingMillis,", "task.get(10,", "wrong terminal millis"),
        ("07.02", "RaceChecks", "deadline.left();\n                pending.add", "pending.add", "expired admission"),
        ("07.02", "RaceChecks", "budgetNanos - (clock.getAsLong() - start)", "budgetNanos", "budget reset"),
        ("07.03", "FailureLab", "timedRead(slow, left)", "timedRead(slow, 10)", "wrong slow wait"),
        ("07.03", "FailureLab", "return pending.remove(name)",
         'if (name.equals("B") && pending.contains("A")) return false; return pending.remove(name)',
         "lost prerequisite"),
        ("09.04", "LendingLab", "waiting.removeFirst()", "waiting.removeLast()", "FIFO assignment"),
        ("09.04", "LendingLab", "waiting.removeFirst()",
         "waiting.size() >= 3 ? waiting.removeLast() : waiting.removeFirst()", "FIFO assignment"),
    ]
    with tempfile.TemporaryDirectory(prefix="round-negative-") as directory:
        for number, name, old, new, expected in variants:
            code = java_blocks(number)[0]
            if code.count(old) != 1:
                raise ValueError(f"Expected one edit point for {expected}")
            path = Path(directory, name + ".java")
            path.write_text(code.replace(old, new), encoding="utf-8")
            result = subprocess.run(["java", path.name], cwd=directory, capture_output=True,
                                    text=True, timeout=45)
            if result.returncode == 0 or "AssertionError: " + expected not in result.stderr:
                raise ValueError(f"Missed {expected}: {result.stderr}")
            print(f"Detected deliberate failure: {expected}")


def java_blocks(number):
    text = re.sub(r"^> ?", "", read(note(number)), flags=re.M)
    return re.findall(r"^~~~java\n(.*?)^~~~$", text, re.M | re.S)


def check_java():
    with tempfile.TemporaryDirectory(prefix="live-rounds-") as directory:
        for number, name, message in [
            ("06.02", "CodingChecks", "Three contracts checked"),
            ("07.02", "RaceChecks", "Lost update reproduced"),
            ("07.03", "FailureLab", "bounded admission and deadline checks passed"),
            ("09.04", "LendingLab", "Lending, replay and permit checks passed"),
            ("09.02", "InterviewChecks", "Seat and tenant checks passed"),
        ]:
            code, *_ = java_blocks(number)
            path = Path(directory) / f"{name}.java"
            path.write_text(code, encoding="utf-8")

            def run(*args):
                return subprocess.run(["java", path.name, *args], cwd=directory, text=True,
                                      capture_output=True, timeout=45, check=False)

            if name in ("InterviewChecks", "LendingLab"):
                failure = "permit leaked" if name == "LendingLab" else "second tenant was suppressed"
                result = run("before")
                if result.returncode == 0 or failure not in result.stderr:
                    raise RuntimeError(f"Original failure was not reproduced: {result.stderr}")
            result = run()
            if result.returncode or message not in result.stdout:
                raise RuntimeError(f"{name} failed: {result.stderr} {result.stdout}")
            print(result.stdout.strip())


def check_coding():
    mapping = read(note("06.03"))
    groups = re.findall(r"^\| \[(\d\d)\.00 ", mapping, re.M)
    keys = re.findall(r"\[(C\d\d)\]", mapping)
    if groups != [f"{i:02}" for i in range(1, 37)] or len(re.findall(r"^\| \[90\.0[123]", mapping, re.M)) != 3:
        raise ValueError("Missing guided group or transfer row")
    sources = json.loads(read(SKILL / "references" / "sources.json"))
    if sorted(keys) != sorted(k for k in sources if re.fullmatch("C[0-9]{2}", k)):
        raise ValueError("Coding key inventory has drifted")
    for k in keys:
        if f"[{k}](<../{sources[k]}>)" not in mapping:
            raise ValueError(f"Wrong source path for {k}")
    print("36 groups, three transfer notes and all named coding sources matched")
    with tempfile.TemporaryDirectory(prefix="reference-") as directory:
        java, = re.findall(r"^~~~java\n(.*?)^~~~$", read(note("06.02")), re.M | re.S)
        Path(directory, "CodingChecks.java").write_text(java, encoding="utf-8")
        subprocess.run(["javac", "-d", directory, "CodingChecks.java",
                        str(ROOT / "maintenance" / "CodingComparison.java")],
                       cwd=directory, check=True, timeout=45)
        subprocess.run(["java", "-cp", directory, "CodingComparison"], cwd=directory,
                       check=True, timeout=45)
        python, = re.findall(r"^~~~python\n(.*?)^~~~$", re.sub(r"^> ?", "", read(note("06.04")), flags=re.M), re.M | re.S)
        subprocess.run([sys.executable, "-I", "-c", python], cwd=directory, check=True, timeout=15)


def check_fortnight(route):
    # Days 1–2 establish the target, 8–12 introduce changes, 13–14 rehearse and recall.
    if set(route[:2]) != {"Q", "P"} or not set("TCSED") <= set(route[2:7]):
        raise ValueError("Fortnight needs an early format and role check, then practice")
    if route[7:12].count("X") < 2 or route[12:] != "MR":
        raise ValueError("Fortnight needs two changes, rehearsal and recall")


def check_blocks(label, route):
    technical = set("CTDS")
    if label == "90 days":
        for start in range(0, 28, 7):
            if not set("KCBE") <= set(route[start:start + 7]):
                raise ValueError("Each opening week needs foundation, coding, repair and experience")
        # Check the weekly purpose separately from whole-route rotation totals.
        for start in range(28, 56, 7):
            week = set(route[start:start + 7])
            if "C" not in week or not week.intersection("SD") or not week.intersection("KB"):
                raise ValueError("Each application week needs coding, design and foundation or repair")
        for start in range(56, 84, 7):
            week = set(route[start:start + 7])
            if not {"M", "E"} <= week or not technical.intersection(week):
                raise ValueError("Each mixed week needs rehearsal, experience and a technical round")
    elif label == "14 days":
        check_fortnight(route)
    elif label == "30 days":
        if set(route[:3]) != set("CTE"):
            raise ValueError("Sample coding, technical and experience in the first three days")
        for block in (route[3:10], route[10:17], route[17:23]):
            if "E" not in block or len(technical.intersection(block)) < 2:
                raise ValueError("Each monthly cycle needs experience and different technical rounds")
            if sum(key in "CTDSEM" for key in block) < 4:
                raise ValueError("Keep four interview practice slots in each monthly cycle")
    elif label == "45 days":
        if route[0] != "Q" or "E" not in route[:5] or not technical.intersection(route[:5]):
            raise ValueError("45-day diagnosis missing")
        for start in range(5, 20, 5):
            block = route[start:start + 5]
            if "B" not in block or not technical.intersection(block):
                raise ValueError("Pair each repair block with a technical retry")
        for start in (35, 40):
            block = route[start:start + 5]
            if "M" not in block or sum(key in "CTDSEM" for key in block) < 2:
                raise ValueError("Keep a rehearsal and another practice slot in each closing block")
        # Vary the technical format freely, keeping an experience turn between screens.
        for i, key in enumerate(route[20:35]):
            if (i % 2 == 0 and key not in technical) or (i % 2 == 1 and key != "E"):
                raise ValueError("Days 21–35 must alternate technical and experience interviews")


def check_block_controls(label, route):
    broken, valid = [], []
    if label == "90 days":
        broken = ["QCRCRRR" * 4 + route[28:]]
        for key in "KBE":
            broken.append(route[:7] + route[7:14].replace(key, "R") + route[14:])
        broken.extend([
            route[:28] + "R" * 7 + "SC" * 4 + "R" * 13 + route[56:],
            route[:56] + "R" * 7 + "MTCS" * 4 + "R" * 5 + route[84:],
            route[:28] + "SDCRERR" * 4 + route[56:],
            route[:56] + "MTRCDSR" * 4 + route[84:],
        ])
        valid = ["QEBCKCR" * 4 + route[28:],
                 route[:28] + "BCKDERS" * 4 + route[56:],
                 route[:56] + "ECSTMRD" * 4 + route[84:]]
    elif label == "14 days":
        broken = ["R" * 14, "C" * 14, route.replace("X", "B"),
                  route[:7] + "RRRRX" + route[12:], route[:-2] + "RR", route[:-1] + "M"]
        valid = [route[:7] + "EBXBX" + route[12:]]
    elif label == "30 days":
        broken = ["R" * 23 + route[23:], route[:10] + "R" * 7 + route[17:],
                  route[:3] + "CTRRRRE" * 2 + route[17:]]
        valid = ["ETC" + route[3:], route[:3] + "ETSDRCB" * 2 + route[17:]]
    elif label == "45 days":
        broken = ["Q" + "B" * 19 + "E" * 15 + "M" * 10,
                  route[:20] + "E" * 15 + route[35:],
                  route[:20] + "T" * 8 + "E" * 7 + route[35:],
                  route[:5] + "BBRRR" * 3 + route[20:],
                  route[:35] + "M" + "R" * 9, route[:40] + "MRRRR"]
        valid = [route[:20] + "DETESECEDETESEC" + route[35:],
                 route[:5] + "BTDER" * 3 + route[20:35] + "MTERB" * 2]
    for candidate in valid + broken:
        if len(candidate) != len(route):
            raise ValueError(f"Invalid test length for {label}")
    for candidate in valid:
        check_blocks(label, candidate)
    for candidate in broken:
        try:
            check_blocks(label, candidate)
        except ValueError:
            continue
        raise ValueError(f"Accepted invalid {label} sequence {candidate}")
    return len(broken), len(valid)


def check_diagnostic_clock(plan):
    # Read only the Q instructions. A correct duration elsewhere cannot mask a bad split.
    # In rendered articles each table cell starts on a new line.
    rows = re.findall(r"^\| Q \| (\d+) min ", plan, re.M)
    short = [line for line in plan.splitlines() if line.startswith("**Q ·")]
    rotation = [line for line in plan.splitlines() if line.startswith("| Four Q sessions |")]
    if not rows:
        rows = re.findall(r"^Q\s+(\d+) min\b", plan, re.M)
        short = re.findall(r"^Q · Choose the length first\..*", plan, re.M)
        rotation = re.findall(r"^Four Q sessions\s+(.+)", plan, re.M)
    if any(len(group) != 1 for group in (rows, short, rotation)):
        raise ValueError("Expected one Q budget, split and rotation")
    sample = re.search(r"(\d+)-minute sample take (\w+) minutes", short[0])
    close = re.search(r"Spend (\w+) minutes confirming", short[0])
    full = re.search(r"full diagnostic, follow its (\d+)-minute script including the change and debrief", short[0])
    repeated = re.search(r"Spend (\w+) minutes on one opening and one probe, then (\w+) confirming", rotation[0])
    if not all((sample, close, full, repeated)):
        raise ValueError("Check the Q sample, full diagnostic and rotation instructions")

    def duration(word):
        return int(word) if word.isdecimal() else {"ten": 10, "five": 5}.get(word)

    split = duration(sample[2]), duration(close[1])
    if (split != (10, 5) or split != tuple(map(duration, repeated.groups()))
            or not (int(rows[0]) == int(sample[1]) == sum(split) == int(full[1]))
            or "Stop before the change, so minute 11 stays unobserved." not in short[0]
            or "Confirm the format separately outside that session." not in short[0]):
        raise ValueError("The short Q must stop before minute 11 and both versions take 15 minutes")
    return split[0], int(full[1])


# The scenario alone is insufficient. Keep the actual questions on the
# correct side of the ten-minute cutoff, before any comparison guidance.
DIAGNOSTIC_PROMPTS = (
    ("Show two possible final values.", "Could either value tell you how many jobs committed?"),
    ("What do you tell the caller?", "What changes if a durable lookup is available?"),
    ("Explain your response and one test.",),
)
COMPARISON_CLAUSES = (
    "Receipts, committed jobs and completed files measure different events",
    "Two reads of zero followed by two writes of one leave one",
    "Sequential reads and writes can leave two",
    "Neither resolves the job count",
    "a same-object call bypasses interception",
    "Check committed state by authorized request identity",
    "On uncertainty report that status is being checked",
    "If a matching job exists, return its identity",
    "Do not infer a failed save from a lost reply",
    "Reject a reused key with different parameters",
    "confirm the original job remains unchanged",
    "A legitimate new request can use a new key",
)


def contains_clause(text, clause):
    # Ignore sentence endings, never strip words such as "not".
    return re.search(r"(?<!\w)" + re.escape(clause) + r"(?!\w)", text, re.I)


def check_comparison(body):
    # The leak detector looks for fragments. The answer itself must preserve
    # complete instructions, including qualifiers, polarity and their order.
    clauses = COMPARISON_CLAUSES
    sentences = [*clauses[:4], "In ordinary Spring proxy mode " + clauses[4],
                 *clauses[5:9], clauses[9] + " and " + clauses[10], clauses[11]]
    expected = r"[.!]?\s+".join(map(re.escape, sentences)) + r"[.!]?"
    if not re.fullmatch(expected, body, re.I):
        raise ValueError("Diagnostic comparison changed a reviewed instruction")


def check_prompt_placement(visible, bodies):
    for index, prompts in enumerate(DIAGNOSTIC_PROMPTS):
        for question in prompts:
            if (question in visible or bodies[index].count(question) != 1
                    or any(question in body for i, body in enumerate(bodies) if i != index)):
                raise ValueError(f"Diagnostic question must occur once in panel {index + 1}: {question}")
    check_comparison(bodies[3])
    for advice in COMPARISON_CLAUSES:
        if any(contains_clause(text, advice) for text in [visible, *bodies[:3]]):
            raise ValueError("Diagnostic comparison disclosed before the answer")
        if not contains_clause(bodies[3], advice):
            raise ValueError("Missing reviewed guidance in the diagnostic comparison")


def check_prompt_controls(visible, bodies):
    def reject(changed, reason, opening=visible):
        if changed == bodies and opening == visible:
            raise ValueError("Prompt control made no edit")
        try:
            check_prompt_placement(opening, changed)
        except ValueError as exc:
            if reason not in str(exc):
                raise
        else:
            raise ValueError(f"Expected rejection for {reason}")

    for i, questions in enumerate(DIAGNOSTIC_PROMPTS):
        for question in questions:
            missing = bodies.copy()
            missing[i] = edit_once(missing[i], question, "")
            reject(missing, "Diagnostic question")
            for original in (missing, bodies):
                moved = original.copy()
                moved[(i + 1) % 3] += " " + question
                reject(moved, "Diagnostic question")
    for advice in COMPARISON_CLAUSES:
        for ending in ("", ".", "!"):
            leak = advice + ending
            reject(bodies, "comparison disclosed", visible + " " + leak)
            for i in range(3):
                early = bodies.copy()
                early[i] += " " + leak
                reject(early, "comparison disclosed")


def check_linked_clock(plan, script, pairs, *, rendered=False):
    cutoff, full = check_diagnostic_clock(plan)
    script = plain_words(script, rendered=rendered)
    expected = [
        ("Minute 3 · Trace", ("Two threads each read", "shared count")),
        ("Minute 7 · Decision", ("A handler calls", "transactional", "connection to the caller then drops")),
        (f"Minute {cutoff + 1} · Change", ("A new request uses", "same request key", "different report period")),
        ("Compare your reasoning", ("Reject a reused key", "original job remains unchanged")),
        ("Debrief and choose a retry after answering", ("Count the conflict decision once",)),
    ]
    if len(pairs) != len(expected):
        raise ValueError("Diagnostic pairing requires five closed panels")
    for i, ((title, body), (label, markers)) in enumerate(zip(pairs, expected), 1):
        words = plain_words(body, rendered=rendered)
        if plain_words(title, rendered=rendered) != label or any(marker not in words for marker in markers):
            raise ValueError(f"Diagnostic pairing at panel {i}: expected {label} and its own prompt")

    check_prompt_placement(script, [plain_words(body, rendered=rendered) for _, body in pairs])
    durations = set(re.findall(r"· (\d+) minutes · Speak or sketch", script))
    stops = set(re.findall(r"Stop at minute (\d+) and check", script))
    windows = set(re.findall(r"Minutes (\d+)[–-](\d+) · Choose one next step", script))
    if durations != {str(full)} or stops != {"13"} or windows != {("13", str(full))}:
        raise ValueError("Diagnostic timing disagrees with Q cutoff, duration or debrief")
    # Match the headings between the actual summaries, ignoring navigation copies.
    sequence = [expected[2][0], "Stop at minute 13 and check", expected[3][0],
                f"Minutes 13–{full} · Choose one next step", expected[4][0]]
    rest = script.replace("13-15", "13–15")
    for marker in sequence:
        _, matched, rest = rest.partition(marker)
        if not matched:
            raise ValueError("Diagnostic timing disagrees with comparison or debrief placement")


def check_linked_controls(plan, script, pairs, *, rendered=False):
    check_linked_clock(plan, script, pairs, rendered=rendered)
    script = plain_words(script, rendered=rendered)
    check_prompt_controls(script, [plain_words(body, rendered=rendered) for _, body in pairs])
    answer = plain_words(pairs[3][1], rendered=rendered)
    lookup = COMPARISON_CLAUSES[5]
    for replacement in ("Never " + lookup.lower(), "", lookup + ". Ignore committed state"):
        altered = edit_once(answer, lookup, replacement)
        try:
            check_comparison(altered)
        except ValueError as error:
            if "changed a reviewed instruction" not in str(error):
                raise
        else:
            raise ValueError("Accepted a changed comparison instruction")
    check_comparison(answer.rstrip(".!") + "!")
    # Parse a changed summary rather than appending text to the article.
    title = plain_words(pairs[0][0], rendered=rendered) + " " + lookup
    if rendered:
        reader = Panels()
        reader.feed(f"<article><details><summary>{escape(title)}</summary>Body</details></article>")
        opening, altered = reader.reading()
    else:
        opening, altered = source_reading(f"> [!question]- {title}\n> Body")
    if lookup not in opening or lookup not in altered[0][0]:
        raise ValueError("Reader lost a disclosure in a summary")
    try:
        check_prompt_placement(opening, [plain_words(body, rendered=rendered) for _, body in pairs])
    except ValueError as error:
        if "comparison disclosed" not in str(error):
            raise
    else:
        raise ValueError("Accepted a comparison in a summary")
    for pattern, replacement in [
        (r"\d+ minutes\s*·\s*Speak or sketch", "20 minutes · Speak or sketch"),
        (r"Minutes \d+[–-]\d+\s*·", "Minutes 13–16 ·"),
        (r"Stop at minute \d+ and check", "Stop at minute 10 and check"),
    ]:
        altered, count = re.subn(pattern, replacement, script)
        if not count or altered == script:
            raise ValueError(f"Update linked diagnostic control for {pattern}")
        try:
            check_linked_clock(plan, altered, pairs, rendered=rendered)
        except ValueError as exc:
            if "Diagnostic timing disagrees" not in str(exc):
                raise
        else:
            raise ValueError(f"Accepted inconsistent diagnostic timing with {replacement}")

    trace, (decision, second), (change, third), compare, debrief = pairs
    for middle in [
        [(change, second), (decision, third)],  # titles only
        [(decision, third), (change, second)],  # bodies only
        [(change, third), (decision, second)],  # entire panels
        [(decision, second), (decision, third)],
        [(decision, second), ("", third)],
        [(decision, second), ("Minute 9 · Change", third)],
        [(decision, second), ("Minute 10 · Change", third)],
    ]:
        altered = [trace, *middle, compare, debrief]
        if altered == pairs:
            raise ValueError("Diagnostic pairing test made no change")
        try:
            check_linked_clock(plan, script, altered, rendered=rendered)
        except ValueError as exc:
            if "Diagnostic pairing" not in str(exc):
                raise
        else:
            raise ValueError("Accepted a mislabeled diagnostic prompt")
    print("Linked Q timing and five title/body pairs checked with ten invalid timing or pairing edits and 15 question and 144 disclosure controls")


class VisibleContent(HTMLParser):
    hidden_depth = 0
    # Required text and controls must be available in both channels.
    channel = "both"

    # Skip entire hidden subtrees, including any diagnostic label inside an
    # otherwise visible anchor. Void elements have no closing tag to count.
    VOID = set("area base br col embed hr img input link meta param source track wbr".split())

    def handle_starttag(self, tag, attrs):
        flags = dict(attrs)
        style = flags.get("style") or ""
        unavailable = (tag in {"template", "script", "style"} or "hidden" in flags or
                       re.search(r"(?:^|;)\s*(?:display\s*:\s*none|(?:content-)?visibility\s*:\s*hidden)\b",
                                 style, re.I))
        inaccessible = "inert" in flags or (flags.get("aria-hidden") or "").casefold() == "true"
        transparent = re.search(r"(?:^|;)\s*opacity\s*:\s*(?:0+(?:\.0*)?|\.0+)%?\s*(?:!important\s*)?(?:;|$)",
                                style, re.I)
        hidden = (unavailable or (self.channel != "visual" and inaccessible)
                  or (self.channel != "accessible" and transparent))
        if self.hidden_depth or hidden:
            if tag not in self.VOID:
                self.hidden_depth += 1
            return
        self.visible_start(tag, attrs)

    def handle_data(self, text):
        if not self.hidden_depth:
            self.visible_data(text)

    def handle_endtag(self, tag):
        if self.hidden_depth:
            if tag not in self.VOID:
                self.hidden_depth -= 1
            return
        self.visible_end(tag)


class ActivityTable(VisibleContent):
    """Read the activity cells inside the article, excluding navigation links."""
    def __init__(self):
        super().__init__()
        self.article = False
        self.rows = []
        self.row = self.cell = self.anchor = None

    def visible_start(self, tag, attrs):
        if tag == "article":
            self.article = True
        if not self.article:
            return
        if tag == "tr":
            self.row = []
        elif tag == "td" and self.row is not None:
            self.cell = []
            self.links = []
        elif tag == "a" and self.cell is not None:
            self.anchor = []
            self.href = dict(attrs).get("href")
            self.download = "download" in dict(attrs)

    def visible_data(self, text):
        if self.cell is not None:
            self.cell.append(text)
        if self.anchor is not None:
            self.anchor.append(text)

    def visible_end(self, tag):
        if tag == "article":
            self.article = False
        if not self.article:
            return
        if tag == "a" and self.anchor is not None:
            if self.href is not None and not self.download and "".join(self.anchor).strip() == "diagnostic":
                self.links.append(self.href)
            self.anchor = None
        elif tag == "td" and self.cell is not None:
            self.row.append(("".join(self.cell).strip(), self.links))
            self.cell = None
        elif tag == "tr" and self.row is not None:
            if self.row and self.row[0][0] == "Q":
                self.rows.append(self.row[1] if len(self.row) > 1 else ("", []))
            self.row = None


def markdown_diagnostics(cell):
    # Quoted syntax and image alt text are not links. Match backtick runs of
    # equal length so a literal backtick can occur inside a longer code span.
    cell = re.sub(r"\\[\\!\[`]", " ", cell)
    cell = re.sub(r"(?<!`)(`+)(?!`).*?(?<!`)\1(?!`)", " ", cell)
    cell = re.sub(r"<!--.*?(?:-->|$)", " ", cell)
    for label in re.finditer(r"(?<!!)\[([^\[\]]+)\]", cell):
        if plain_words(label[1]) != "diagnostic":
            continue
        href = re.match(r"\((?:<([^>]*)>|([^\s()<>]*))\)", cell[label.end():])
        if href:
            yield href[1] or href[2]


def q_destination(calendar, folder=None):
    """Resolve only the Q activity's diagnostic link. Never follow network URLs."""
    label = "Markdown" if folder is None else "HTML"

    def fail(reason):
        raise ValueError(f"{label} Q row: {reason} diagnostic link")

    if folder is None:
        rows = re.findall(r"^\|\s*Q\s*\|([^|\n]*)\|", calendar, re.M)
        if len(rows) != 1:
            fail("missing or duplicate activity for")
        activity = rows[0].strip()
        links = list(markdown_diagnostics(activity))
    else:
        table = ActivityTable()
        table.feed(calendar)
        if len(table.rows) != 1:
            fail("missing or duplicate activity for")
        activity, links = table.rows[0]
    # The duration belongs to the same activity cell as the candidate links.
    # Examples before the link must not become part of the time expression.
    if not re.match(r"15 min\b", activity):
        fail("expected 15 minutes before")
    if len(links) != 1:
        fail("duplicate" if links else "missing")
    href = links[0]
    if not href or re.search(r"\\|%(?![0-9A-Fa-f]{2})", href):
        fail("malformed")
    # Browsers treat ///host as an authority. urlsplit can reduce it to /host.
    if href.lstrip().startswith("//"):
        fail("external")
    if href != href.strip() or re.search(r"[\x00-\x1f]", href):
        fail("malformed")
    try:
        url = urlsplit(href)
        parts = url.path.split("/")
        decoded = [unquote(part, errors="strict") for part in parts]
    except ValueError:
        fail("malformed")
    if url.scheme or url.netloc or url.path.startswith("//"):
        fail("external")
    # urljoin and filesystem resolution can erase an empty segment that
    # a browser preserves. Check the raw path before either operation.
    if "//" in url.path:
        fail("empty path segment in")
    # Preserve URL boundaries. A second decoder must never turn a filename
    # into a directory, parent reference or another escape sequence.
    if any("/" in value or "\\" in value or "%" in value or
           (value in {".", ".."} and value != raw)
           for raw, value in zip(parts, decoded)):
        fail("ambiguous path in")
    path = "/".join(decoded)
    if url.fragment or url.query:
        fail("must start at the exercise, check")
    if not path or any(c in path for c in "\\:\0?#"):
        fail("malformed")
    if folder is None:
        if path.startswith("/"):
            fail("expected relative Markdown")
        root = note("12.03").parent
        target = (root / path).resolve()
        expected = note("03.03")
    else:
        config = read(ROOT / "website/docusaurus.config.js")
        base, = re.findall(r"""^\s*baseUrl:\s*['"]([^'"]+)['"]""", config, re.M)
        prefix = f"{base}docs/{HUB.name}/"
        route = urljoin(prefix + note("12.03").stem, path)
        if not route.startswith(prefix) or "/" in route[len(prefix):]:
            fail("wrong exercise or site base in")
        root = folder
        target = (root / (route[len(prefix):] + ".html")).resolve()
        expected = root / (note("03.03").stem + ".html")
    if target.parent != root.resolve():
        fail("wrong exercise directory for")
    if not target.is_file():
        fail("nonexistent target for")
    if target != expected.resolve() or target.name != expected.name:
        fail(f"wrong exercise {target.name} for")
    return target


def check_q_controls(folder=None, calendar=None):
    # Run the same deliberate misroutes through both table readers. A correct
    # link in a different row must never repair an incorrect Q activity.
    rendered = folder is not None
    right = note("03.03").stem if rendered else note("03.03").name
    wrong = note("03.01").stem if rendered else note("03.01").name

    def fixture(targets, other=right):
        if rendered:
            def link(href):
                return f'<a href="{href}">diagnostic</a>'
            return ("<article><table><tr><td>T</td><td>" + link(other) + "</td></tr>"
                    "<tr><td>Q</td><td>15 min " + " ".join(map(link, targets)) +
                    "</td></tr></table></article>")

        def link(href):
            return f"[diagnostic](<{href}>)"
        return f"| T | {link(other)} |\n| Q | 15 min {' '.join(map(link, targets))} |"

    original = fixture([right])
    expected = q_destination(original, folder)
    for valid in [fixture([right.replace(" ", "%20")]), fixture([right], wrong)]:
        if valid == original or q_destination(valid, folder) != expected:
            raise ValueError("Q route changed under encoding or an unrelated edit")
    def reject(changed, reason):
        if changed == original:
            raise ValueError("Q link fixture unchanged")
        try:
            q_destination(changed, folder)
        except ValueError as error:
            if reason not in str(error):
                raise
        else:
            raise ValueError(f"Accepted {reason} Q link")

    # Leave a real link in row T. Only a usable link in row Q counts.
    config = read(ROOT / "website/docusaurus.config.js")
    base, = re.findall(r"""^\s*baseUrl:\s*['"]([^'"]+)['"]""", config, re.M)
    site_path = f"{base}docs/{HUB.name}/{right}".replace(" ", "%20")
    if rendered and q_destination(fixture([site_path]), folder) != expected:
        raise ValueError("Expected the single-slash site path to resolve locally")
    for prefix in ("/", "//", "///", "  //", "\t//"):
        reject(fixture([prefix + site_path]), "external")
    for prefix in (".//", f"../{HUB.name}//", f"../{HUB.name}///"):
        reject(fixture([prefix + right]), "empty path segment")
    if rendered:
        origin, = re.findall(r"""^\s*url:\s*['"]([^'"]+)['"]""", config, re.M)
        # Check the accepted references against browser URL semantics offline.
        references = [right, "./" + right, right.replace(" ", "%20"), site_path]
        for ref in references:
            if q_destination(fixture([ref]), folder) != expected:
                raise ValueError("Unexpected Q target for " + ref)
        if calendar is not None:
            # q_destination has already validated the single Q activity.
            table = ActivityTable()
            table.feed(calendar)
            (_, (actual_href,)), = table.rows
            references.append(actual_href)
        subprocess.run(["node", "-e", """
            const [origin, path, ...refs] = process.argv.slice(1);
            const expected = new URL(path, origin);
            const calendar = new URL('calendar', expected);
            for (const ref of refs) {
                const actual = new URL(ref, calendar);
                if (actual.origin !== origin || actual.href !== expected.href)
                    throw new Error('Q route mismatch for ' + ref);
            }
        """, origin, site_path, *references], check=True)
    if rendered:
        ref = f'<a href="{right}">diagnostic</a>'
        inert = [ref.replace("<a ", "<a download "), f"<template>{ref}</template>",
                 ref.replace("<a ", "<a hidden "), f"<span hidden>{ref}</span>",
                 f"<span inert>{ref}</span>", f'<div style="display: none">{ref}</div>',
                 f'<span aria-hidden="true">{ref}</span>', ref.replace("diagnostic", "<b hidden>diagnostic</b>")]
    else:
        ref = f"[diagnostic](<{right}>)"
        inert = ["<!-- " + ref + " -->", "!" + ref, "\\" + ref, "`" + ref + "`", "``a ` " + ref + "``"]
    for emphasis in (["<strong>diagnostic</strong>", "<em>diagnostic</em>"] if rendered
                     else ["**diagnostic**", "*diagnostic*", "_diagnostic_", "***diagnostic***",
                           "diag*nos*tic", "**diag*nos*tic**"]):
        emphasized = edit_once(original, "15 min " + ref, "15 min " + ref.replace("diagnostic", emphasis))
        if q_destination(emphasized, folder) != expected:
            raise ValueError("Emphasis changed the Q destination")
    if rendered:
        hidden = f"<span hidden>{ref}</span>"
        for gap in ("", " "):
            for pair in (hidden + gap + ref, ref + gap + hidden):
                edited = edit_once(original, "15 min " + ref, "15 min " + pair)
                reader = Panels()
                reader.feed(edited)
                if q_destination(edited, folder) != expected or not plain_words(reader.reading()[0], rendered=True).endswith("15 min diagnostic"):
                    raise ValueError("Hidden anchor changed the visible Q activity")
    if rendered:
        inert.extend(["<a>diagnostic</a>", "<code>[diagnostic](example)</code>"])
    else:
        inert.append("[diagnostic]")
    reject(edit_once(original, "15 min ", "16 min "), "expected 15 minutes")
    for decoy in inert:
        reject(edit_once(fixture([]), "15 min ", "15 min " + decoy), "missing")
        for gap in ("", " "):
            for first in (True, False):
                def beside(link):
                    pair = decoy + gap + link if first else link + gap + decoy
                    return edit_once(original, "15 min " + ref, "15 min " + pair)
                if q_destination(beside(ref), folder) != expected:
                    raise ValueError("Inert reference obscured the real Q link")
                reject(beside(ref.replace(right, wrong)), "wrong exercise")

    for targets, reason in [
        ([], "missing"), ([right, right], "duplicate"), ([""], "malformed"),
        ([wrong], "wrong exercise"), (["missing-" + right], "nonexistent"),
        ([right + "#answer"], "start"), (["https://example.invalid/" + right], "external"),
        ([right + "?preview=1"], "start"),
        *[([HUB.name + separator + right], "ambiguous path")
          for separator in ("%2F", "%2f", "%5C", "%5c", "%252F", "%255c")],
        *[([prefix + "/" + right], "ambiguous path")
          for prefix in ("%2e", "%2e%2E", ".%2e", "%252e%252e")],
    ]:
        reject(fixture(targets), reason)


def source_diagnostic(plan):
    return source_reading(read(q_destination(plan)))


def check_diagnostic_controls(plan):
    controls = [
        (r"sample take \w+ minutes", "sample take twenty minutes"),
        (r"Spend \w+ minutes confirming", "Spend six minutes confirming"),
        (r"then \w+ confirming the format", "then seven confirming the format"),
        (r"minute 11 stays unobserved", "minute 11 is scored"),
        (r"follow its \d+-minute script", "follow its 20-minute script"),
        (r"including the change and debrief", "skipping the change and debrief"),
        (r"separately outside that session", "inside that session"),
    ]
    for pattern, replacement in controls:
        altered, count = re.subn(pattern, replacement, plan)
        if count != 1:
            raise ValueError(f"Update the Q timing control for {pattern}")
        try:
            check_diagnostic_clock(altered)
        except ValueError:
            continue
        raise ValueError(f"Accepted inconsistent Q instructions with {replacement}")
    print(f"Short Q, full diagnostic and rotation checked with {len(controls)} timing controls")


def check_example_budgets(plan):
    # Each starting decision stays inside its original slot, including substitutions.
    def minutes(start, end):
        section = plan.partition(start)[2].partition(end)
        if not section[1]:
            raise ValueError(f"Missing time allocation for {start}")
        return [int(n) for n in re.findall(r"\b(\d+) min\b", section[0])]

    design = minutes("120 min design", "Ledger reconciliation")
    baseline = minutes("Replace day 1 Q with a ", "Save the full whiteboard for day 6")
    monthly = minutes("Ask which round comes next. Split the ", "If a recruiter screen is announced for tomorrow")
    recruiter = minutes("replace the coding portion with ", "Continue with day 2 T")
    if design != [15, 45, 45, 15] or sum(design) != 120:
        raise ValueError("Design week must fit the 120-minute slot")
    if baseline != [15, 5, 5, 5] or sum(baseline[1:]) != baseline[0]:
        raise ValueError("Dispatch must fit day 1 Q")
    if monthly != [40, 15, 25] or sum(monthly[1:]) != monthly[0]:
        raise ValueError("Monthly diagnostic and coding must fit day 1 C")
    if recruiter != [5, 10, 5, 5] or sum(recruiter) != monthly[2]:
        raise ValueError("Recruiter substitution must fit the coding portion")


def check_example_controls(plan):
    check_example_budgets(plan)
    for phrase in ("15 min comparing failure paths", "5 min tracing a late acceptance",
                   "25 min tracing a coding boundary", "10 min verifying a resume claim"):
        changed = edit_once(plan, phrase, "60 " + phrase.split(" ", 1)[1])
        try:
            check_example_budgets(changed)
        except ValueError:
            continue
        raise ValueError(f"Accepted an overlong session in {phrase}")


def check_sessions():
    plan = read(note("12.03"))
    check_example_controls(plan)
    check_linked_controls(plan, *source_diagnostic(plan))
    check_q_controls()
    check_diagnostic_controls(plan)
    keys = set(re.findall(r"^\| ([A-Z]) \| [^|\n]+ \| [^|\n]+ \| [^|\n]+ \|$", plan, re.M))
    schedules = re.findall(r"^\| (\d+ (?:days|hours)) \| ([\d–A-Z /]+) \|$", plan, re.M)
    if [k for k, _ in schedules] != ["90 days", "45 days", "30 days", "14 days", "7 days", "24 hours"]:
        raise ValueError("Missing schedule")
    clocks = {k: [int(x) for x in parts.split(" + ")] for k, parts, declared in
              re.findall(r"^\| ([CSMA]) \| ([0-9 +]+) = (\d+) \|", plan, re.M)
              if sum(int(x) for x in parts.split(" + ")) == int(declared)}
    expected = {"C": [20, 10, 10], "S": [5, 7, 15, 6, 7], "M": [20, 5, 15, 5, 15], "A": [5, 30, 10, 5]}
    if clocks != expected or "5 minutes to clarify the contract, 12 for one implementation or design path, 8 for one changed condition and 5" not in plan:
        raise ValueError("Check the compressed C/S/M/A clocks")
    for k, parts in clocks.items():
        line = next(row for row in plan.splitlines() if row.startswith(f"| {k} |"))
        core = line.split("|")[2]
        if sum(map(int, re.findall(r"(\d+) min", core))) != sum(parts):
            raise ValueError(f"{k}: calendar budget differs from split")
    invalid_count = valid_count = 0
    for label, sequence in schedules:
        days = {}
        for block in sequence.split(" / "):
            bounds, letters = block.split()
            start, end = map(int, bounds.split("–"))
            if start != len(days) + 1 or end < start or not set(letters) <= keys:
                raise ValueError((label, block))
            for day in range(start, end + 1):
                days[day] = letters[(day - start) % len(letters)]
        if len(days) != (1 if label == "24 hours" else int(label.split()[0])):
            raise ValueError(label)
        route = "".join(days.values())
        check_blocks(label, route)
        invalid, valid = check_block_controls(label, route)
        invalid_count += invalid
        valid_count += valid
        if label == "24 hours" and route != "A":
            raise ValueError("Missing compressed rehearsal")
        if label == "90 days" and (tuple(route.count(k) for k in "QCSTM") != (4, 17, 8, 5, 5)
                                   or route[-6:] != "BCTEMR"):
            raise ValueError("90-day rotation or closing sequence changed")
        if label in {"30 days", "7 days"} and not route.endswith("QBCTEMR"):
            raise ValueError("Final week changed")
        if label == "30 days" and not route.startswith("CT"):
            raise ValueError("Monthly example requires coding followed by a technical screen")
    print(f"Six schedules, rotations and compressed clocks checked with {invalid_count} invalid "
          f"and {valid_count} valid block variations")


def check_junit():
    import shutil
    with tempfile.TemporaryDirectory(prefix="round-junit-") as directory:
        folder = Path(directory) / "src/test/java"
        folder.mkdir(parents=True)
        for number, name, pos in [("09.02", "InterviewChecks", 0), ("09.04", "SeatBoundaryTest", 1)]:
            snippet = java_blocks(number)[pos]
            (folder / f"{name}.java").write_text(snippet, encoding="utf-8")
        shutil.copy(ROOT / "maintenance" / "live-round-tests.xml", Path(directory) / "pom.xml")
        settings = Path(directory) / "settings.xml"
        settings.write_text("<settings/>", encoding="utf-8")
        subprocess.run([shutil.which("mvn") or "mvn", "-o", "-s", str(settings), "-q", "test"],
                       cwd=directory, check=True, timeout=120)
        import xml.etree.ElementTree as ET
        report = Path(directory) / "target/surefire-reports/TEST-SeatBoundaryTest.xml"
        suite = ET.parse(report).getroot()
        if any(suite.get(k) != v for k, v in dict(tests="3", failures="0", errors="0", skipped="0").items()):
            raise ValueError(suite.attrib)
        print("Three JUnit and Mockito boundary checks passed")


def check_sql():
    db = sqlite3.connect(":memory:")
    try:
        observations = []
        for block in re.findall(r"^~~~sql\n(.*?)^~~~$", read(note("08.03")), re.M | re.S):
            statement = ""
            for line in block.splitlines(keepends=True):
                statement += line
                if sqlite3.complete_statement(statement):
                    cursor = db.execute(statement)
                    if cursor.description:
                        observations.append(cursor.fetchall())
                    elif statement.strip().upper().startswith("UPDATE"):
                        observations.append(cursor.rowcount)
                    statement = ""
            if statement.strip():
                raise ValueError(f"Incomplete SQL: {statement}")
        if observations != [[(2,), (1,)], [(3,), (2,)], [(1,), (4,)], [(4,)],
                            [(3,), (2,), (1,), (4,)], 1, 0, [(0,)]]:
            raise ValueError(f"Unexpected SQL output: {observations}")
        if observations[1] + observations[2] != observations[4]:
            raise ValueError("The pages differ from the full order")
        print(f"SQLite {sqlite3.sqlite_version}: ordering and stock checks passed")
    finally:
        db.close()


# Each phrase belongs to a different reveal. Include summaries in the initial
# view so a spoiler in a panel title also fails.
REVEALS = {
    "03.01": ["Each service process", "An unannotated checkout", "For order O7", "minute 11 only when ready"],
    "05.02": ["I owned submission", "The worker claims", "At minute 15", "file publication after a worker restart"],
    "03.03": ["Two threads each read", "A handler calls", "A new request uses", "Receipts, committed jobs", "Commit boundary"],
    "03.04": ["Show up to 20 distinct", "Fetching 20 orders", "The original endpoint", "Tenant 2 has IDs"],
    "04.02": ["The two singletons", "Try three zeroes", "earlier matching prefix counts",
              "In PostgreSQL Read Committed", "Draw a price of 20, two reads", "Draw a price of 20 at the first read",
              "Reading and writing are separate", "Compare one shared map", "Compare a single shared map",
              "A delivery signal alone", "Item 71 becomes private", "If item 71 became private",
              "I noticed duplicate support tickets", "Contrast a passing duplicate test", "Compare a passing regression test"],
    "06.01": ["A service receives login events", "Each task has a duration", "A reader wants the first k records",
              "Each event has an integer account", "Events now arrive in order",
              "Tasks are numbered from zero", "Return one critical chain",
              "Each feed is a finite array", "A feed can now pause", "map each key to a TreeMap", "store a list of",
              "Choose a uniform random index", "For exclusive bookings"],
    "07.01": ["One injected instance", "The self-call does not", "REQUIRED joins", "LazyInitializationException", "Twenty joined rows", "With no free slot", "Read the durable scoped key",
              "17 active waiters", "After queues drain", "Output grew tenfold"],
    "06.04": ["def crossings(times", "The retained counts before inserting", "Two workers match eight"],
    "07.02": ["class RaceChecks", "Decrement remaining prerequisites", "Share one executor across parents"],
    "07.03": ["class FailureLab", "The single-worker question rejects", "A set of pending prerequisites"],
    "08.03": ["paid IDs 1 and 2 and pending ID 3", "A B-tree orders by the entire key"],
    "09.04": ["class LendingLab", "The first six force a return", "Pass the decoded object", "The second confirmation is a replay", "class SeatBoundaryTest", "Race the two current returns"],
    "11.02": ["A download stops halfway", "The first four bytes saved", "Never publish ABCD5678", "The late courier offer"],
    "13.01": ["physical purchases", "The tenant join", "A page needs up to 20 distinct", "Accept each delivery once per tenant", "missed edge case"],
}


# Review summaries, navigation and prose after the last panel too. Keep these
# checks targeted. A partner still needs to read for unexpected paraphrases.
CUES = {
    "03.01": ("counter", "transaction", "lost reply", "changed request", "incident A",
              "order count", "capture", "payment intent", "provider timed out",
              "two request logs cannot prove that money moved", "same key arrives with a different amount"),
    "05.02": ("lease", "crash recovery", "worker restart", "file publication",
              "missing-report", "version-specific", "stale completion",
              "a file left behind by a crashed worker", "a changed period under that key conflicts"),
    "13.01": ("missed edge case", "tracing a failed request", "scale-out incident",
              "shared database budget", "tenant join", "cache read",
              "a bug that reached users changed the tests you owned", "other customer also has order 7",
              "other customer also have order 7"),
}


def check_opening(number, visible, panels):
    if number not in CUES:
        return
    # Opening the short project example must still leave the later challenge hidden.
    prompts = {"03.01": ["Each service process"], "05.02": ["I owned submission"],
               "13.01": ["A page needs up to 20 distinct", "Accept each delivery once per tenant"]}
    views = [visible]
    for marker in prompts[number]:
        opening, = [panel for panel in panels if marker in panel]
        views.append(visible + "\n" + opening)
    for view in views:
        normalized = " ".join(view.casefold().split())
        for cue in CUES[number]:
            if re.search(r"\b" + re.escape(cue.casefold()) + r"\b", normalized):
                raise ValueError(f"{number}: premature cue {cue!r}")


def source_reading(text):
    pairs = []

    def fold(match):
        pairs.append((match["title"], match["body"]))
        return match["heading"]

    visible = re.sub(r"^(?P<heading>> \[!\w+\]-(?P<title>[^\n]*)\n)"
                     r"(?P<body>(?:>[^\n]*(?:\n|$))+)", fold, text, flags=re.M)
    return visible, pairs


def source_views(number):
    visible, pairs = source_reading(read(note(number)))
    return visible, [body for _, body in pairs]


# This short credit rule must be reviewed as a whole. A required sentence can
# otherwise coexist with an instruction that reverses it a few words later.
PARTNER_POLICY = (
    "Check three histories privately. "
    "First, the learner read the ten-minute export answer about a changed period. "
    "Second, the learner already handled the same request key with a different amount at checkout. "
    "Third, neither decision is familiar. "
    "Only the third history qualifies for a fresh conflict decision. "
    "For either earlier exposure, ask for a new test without coaching. "
    "Give separate credit if the learner independently checks that the original job remains intact. "
    "If incident A is familiar too, choose another unseen incident or offer review or stop."
)


def plain_words(text, *, rendered=False):
    # HTMLParser has already removed inline tags. In a rendered text node,
    # even paired asterisks are literal. In source, unwrap balanced emphasis
    # at word boundaries without erasing characters inside words.
    if not rendered:
        text = re.sub(r"^> ?", "", text, flags=re.M)
        text = re.sub(r"(?<!\\)\\\r?\n", "\n", text)
        text = re.sub(r"<br\s*/?>", " ", text, flags=re.I)
        emphasis = r"(?<![\w\\*_])(\*{1,3}|_{1,3})(?=\S)(.+?)(?<=\S)\1(?![\w*_])"
        # CommonMark permits paired asterisks inside a word. Intraword
        # underscores and escaped marks remain literal. Unwrap inner runs
        # before the surrounding whole-word emphasis.
        text = re.sub(r"(?<=[^\W_])(\*{1,3})([^\W_]+)\1(?=[^\W_])", r"\2", text)
        for _ in range(3):
            text, count = re.subn(emphasis, r"\2", text)
            if not count:
                break
    return " ".join(text.split())


def partner_policy(panels, *, rendered=False):
    partners = [plain_words(body, rendered=rendered) for body in panels if "The tenant join" in body]
    if len(partners) != 1:
        raise ValueError("Expected one partner eligibility panel")
    start, end = "Before the diagnostic change.", "Review and debugging."
    before, _, rest = partners[0].partition(start)
    policy, marker, after = rest.partition(end)
    if not marker or start in rest or end in before or end in after:
        raise ValueError("Missing or ambiguous partner eligibility paragraph")
    return policy.strip()


def check_policy(policy):
    if policy != PARTNER_POLICY:
        raise ValueError("Check partner eligibility against all three histories and test credit")


def edit_once(text, target, replacement):
    if text.count(target) != 1 or target == replacement:
        raise ValueError(f"Invalid test fixture: expected one change to {target!r}")
    return text.replace(target, replacement, 1)


def check_policy_controls(policy):
    check_policy(policy)
    rule = "Only the third history qualifies for a fresh conflict decision."
    for edit in [rule.replace("qualifies", "never qualifies"),
                 rule + " Give fresh conflict credit to the first two histories too."]:
        altered = edit_once(policy, rule, edit)
        try:
            check_policy(altered)
        except ValueError as exc:
            if "partner eligibility" not in str(exc):
                raise
        else:
            raise ValueError("Accepted contradictory partner credit")


def check_partner_formats():
    def read_policy(phrase, rendered):
        policy = PARTNER_POLICY if phrase == "third history" else edit_once(PARTNER_POLICY, "third history", phrase)
        if not rendered:
            panel = f"> **Before the diagnostic change.** {policy}\n> **Review and debugging.** The tenant join"
            return partner_policy([panel])
        parser = Panels()
        parser.feed("<article><details><summary>Partner</summary><p>Before the diagnostic change. "
                    + policy + "</p><p>Review and debugging. The tenant join</p></details></article>")
        return partner_policy([body for _, body in parser.reading()[1]], rendered=True)

    for rendered in (False, True):
        valid = ["third history", "  third   history", "third<br>history", "third<br/>history"]
        literal = [r"th\ird history", "th_ird history", "th*ird history", "third_ history", "third* history",
                   r"th\*ir\*d history", "th_ir_d history"]
        if rendered:
            valid += ["th<em>ir</em>d history", "<strong><em>third</em></strong> history"]
            literal += ["**third** history", "_third_ history"]
        else:
            valid += ["third\n> history", "third  \n> history", "third" + chr(92) + "\n> history", "**third** history", "*third* history",
                      "_third_ history", "***third*** history", "**_third_** history",
                      "th*ir*d history", "th**ir**d history", "**th*ir*d** history"]
        for phrase in valid:
            check_policy_controls(read_policy(phrase, rendered))
        for phrase in literal:
            policy = read_policy(phrase, rendered)
            try:
                check_policy(policy)
            except ValueError as exc:
                if "partner eligibility" not in str(exc):
                    raise
            else:
                raise ValueError(f"Literal policy edit accepted: {phrase!r}")


def check_retry(number, visible, panels, *, rendered=False):
    # The same reader views are checked in Markdown and generated articles.
    if number == "13.01":
        check_policy(partner_policy(panels, rendered=rendered))
        return
    if number not in {"03.01", "03.03"}:
        return
    if number == "03.03":
        visible = plain_words(visible, rendered=rendered)
        panels = [plain_words(body, rendered=rendered) for body in panels]
    # The learner can know the change at minute 11 but must supply both answers.
    answer = re.compile(r"\b(?:reject a reused key|changed period under (?:that|the same) key conflicts|"
                        r"original job remains (?:unchanged|intact))\b", re.I)
    if number == "03.01":
        # Everything through the checkout retry precedes the diagnostic.
        last, = [i for i, body in enumerate(panels) if "minute 11 only when ready" in body]
        early = panels[:last + 1]
    else:
        change, = [i for i, body in enumerate(panels) if "A new request uses" in body]
        if change != 2 or "Two threads each read" not in panels[0] or "A handler calls" not in panels[1]:
            raise ValueError("Keep the diagnostic change after the trace and decision")
        early = panels[:change]
        if answer.search(" ".join(panels[change].split())):
            raise ValueError("Minute 11 discloses the decision or regression test")
    for view in [visible, *early]:
        words = " ".join(view.casefold().split())
        if answer.search(words) or re.search(
                r"\b(?:changed request parameters|same (?:request )?key|different amount|"
                r"different report period)\b", words):
            raise ValueError(f"{number}: early diagnostic disclosure")


def check_retry_controls(views=source_views, *, rendered=False):
    # Work on copies so the original views remain available to all other checks.
    project_answer = "A changed period under that key conflicts."
    for number, index, leak in [
        ("03.01", -1, project_answer),
        ("03.03", 0, project_answer),
        ("03.03", 2, project_answer),
        ("03.03", 2, "Confirm the original job remains unchanged."),
        ("03.01", -1, "The next case reuses a request key for a different report period."),
        ("03.03", None, "A changed request uses the same key."),
        ("03.03", 0, "Reject a reused key with different parameters and confirm the original job remains unchanged."),
        ("03.03", 1, "The user wants a different report period."),
    ]:
        visible, original = views(number)
        panels = list(original)
        if index is None:
            visible += "\n" + leak
        else:
            panels[index] += "\n" + leak
        try:
            check_retry(number, visible, panels, rendered=rendered)
        except ValueError as exc:
            expected = "Minute 11 discloses" if index == 2 else "early diagnostic disclosure"
            if expected not in str(exc):
                raise
        else:
            raise ValueError(f"Leaked change accepted on {number}")
    visible, original = views("03.01")
    panels = list(original)
    panels[-1] += "\nUse the same keyboard for a retry."
    check_retry("03.01", visible, panels)
    check_policy_controls(partner_policy(views("13.01")[1], rendered=rendered))
    check_partner_formats()


def check_reveals(number, visible, panels, *, rendered=False):
    check_opening(number, visible, panels)
    check_retry(number, visible, panels, rendered=rendered)
    if number == "03.03":
        visible = plain_words(visible, rendered=rendered)
        panels = [plain_words(body, rendered=rendered) for body in panels]
    # The overlap guidance belongs in the existing debrief or partner panel.
    paired = {
        "03.03": ("Commit boundary", "Count the conflict decision once"),
        "05.02": ("file publication after a worker restart", "minute 11 in the short diagnostic"),
        "13.01": ("The tenant join", "same request key with a different amount"),
    }
    if number in paired:
        anchor, advice = paired[number]
        if advice in visible or [anchor in p for p in panels if advice in p] != [True]:
            raise ValueError(f"{number}: retry guidance must remain with {anchor}")
    selected = set()
    # Highlighted Java can insert spans but its text is still one continuous string.
    for phrase in REVEALS.get(number, []):
        matches = [i for i, panel in enumerate(panels) if phrase in panel]
        if phrase in visible or len(matches) != 1 or matches[0] in selected:
            raise ValueError(f"{number}: expected a separate hidden panel containing {phrase!r}")
        selected.add(matches[0])


def check_routes():
    plan = read(note("12.03"))
    check_linked_clock(plan, *source_diagnostic(plan))
    # Check local entry points, not just the partner-only exposure list.
    expected = {
        "03.01": ["For related review", "minute 11 only when ready", "incident A"],
        "03.02": ["Alternative minutes 0–30", "Before the opening"],
        "03.03": ["Changing the increment alone is a repeat", "incident A"],
        "05.02": ["file publication after a worker restart", "missing-report discussion is then review", "minute 11 in the short diagnostic"],
        "06.04": ["Two workers match eight", "Ten is both attainable and necessary"],
        "07.02": ["two active workers, one pending slot, two provider permits and immediate rejection"],
        "07.01": ["ten percentage points", "last safe bounded setting"],
        "08.03": ["all have time 8", "losing ID 1"],
        "10.02": ["late courier acceptance as the same decision"],
        "11.02": ["Require either one intact authorized version", "same decision"],
        "12.03": ["Treat the related courier case as review", "17 C sessions", "Four Q sessions", "Five T sessions",
                  "Reserve five unused groups", "Stop after five minutes", "minute 11 stays unobserved"],
        "13.01": ["The worked project in 05.02", "Share just the review opening",
                  "Share just the repair opening", "open one candidate prompt"],
    }
    for number, checks in expected.items():
        content = read(note(number))
        for phrase in checks:
            if phrase not in content:
                raise ValueError(f"Review route {number} for missing guidance: {phrase}")
    for number in ("03.01", "03.03", "13.01"):
        check_retry(number, *source_views(number))
    print("Retry placement and partner eligibility wording checked. Review all three histories manually.")
    technical = read(SKILL / "references/rounds/technical-screen/guide.md")
    if "file publication overlaps the missing report" not in technical:
        raise ValueError("Check prior exposure before selecting the report prompt")
    print("Direct retry, interview handoff and exposure guidance checked")


def check_diagnostic_markup():
    # Exercise the readers themselves as well as the paired views they produce.
    example = "> [!question]- Minute **7** · Decision\n> A *handler* calls a helper."
    visible, pairs = source_reading(example)
    if (len(pairs) != 1 or "Decision" not in visible or "handler" in visible
            or plain_words(pairs[0][0]) != "Minute 7 · Decision"
            or plain_words(pairs[0][1]) != "A handler calls a helper."):
        raise ValueError("Markdown changed an emphasized diagnostic prompt")
    summary = "<summary>Minute <em>7</em> · Decision</summary>"
    for start, heading, reason in [
        ("<details>", summary, None),
        ("<details>", "", "Missing or incomplete"),
        ("<details>", summary * 2, "duplicate summary"),
        ("<details open>", summary, "open on first render"),
    ]:
        reader = Panels()
        try:
            reader.feed(f"<article>{start}{heading}<p>A handler calls a helper.</p></details></article>")
            visible, parsed = reader.reading()
        except ValueError as error:
            if not reason or reason not in str(error):
                raise
        else:
            if (reason or "Decision" not in visible or "handler" in visible
                    or parsed != [("Minute 7 · Decision", "A handler calls a helper.")]):
                raise ValueError(f"Unexpected HTML diagnostic summary result for {heading!r}")


def check_markdown():
    check_diagnostic_markup()
    plan = read(note("12.03"))
    check_linked_clock(plan, *source_diagnostic(plan))
    for number in REVEALS:
        check_reveals(number, *source_views(number))
    check_retry_controls()
    # Simulate accidental leakage in a footer, summary and first opening.
    for number, leak, in_prompt in [
        ("03.01", "An order count cannot establish capture.", False),
        ("05.02", "Check the worker lease", False),
        ("13.01", "Explain a missed edge case.", False),
        ("03.01", "The provider timed out.", True),
        ("03.01", "Two request logs cannot prove that money moved.", False),
        ("13.01", "Explain how a bug that reached users changed the tests you owned.", False),
        ("05.02", "A file left behind by a crashed worker should stay private.", False),
        ("13.01", "Does the other customer also have order 7?", True),
    ]:
        panels = REVEALS[number].copy()
        if in_prompt:
            index = panels.index("A page needs up to 20 distinct") if number == "13.01" else 0
            panels[index] += " " + leak
        try:
            check_reveals(number, "" if in_prompt else leak, panels)
        except ValueError as error:
            if "premature cue" not in str(error):
                raise
        else:
            raise ValueError(f"Accepted a visible answer on {number}")
    print("Checked separate candidate, follow-up and debrief blocks in Markdown")


class Panels(VisibleContent):
    def __init__(self):
        super().__init__()
        self.count = 0
        self.article = self.summary = self.folded = False
        self.visible = []
        self.panels = []
        self.titles = []

    def reading(self):
        if self.folded or self.summary:
            raise ValueError('Unclosed practice panel')
        pairs = [(''.join(title), ''.join(body)) for title, body in zip(self.titles, self.panels, strict=True)]
        return ''.join(self.visible), pairs

    def visible_start(self, tag, attrs):
        if tag == 'article':
            self.article = True
        if not self.article:
            return
        if tag == "img" and self.channel == "accessible":
            # VisibleContent has already filtered hidden images and ancestors.
            # Keep decorative images silent and separate spoken words.
            alt = (dict(attrs).get("alt") or "").strip()
            if alt:
                self.visible_data(" " + alt + " ")
        if tag == "br" or (self.folded and self.panels[-1] and tag in {"p", "li", "td"}):
            self.handle_data(" ")
        if not self.folded and tag in {"p", "li", "td", "h1", "h2", "h3", "details"}:
            self.visible.append("\n")
        if tag == 'summary':
            if not self.folded or self.titles[-1] is not None:
                raise ValueError('Missing panel or duplicate summary')
            self.titles[-1] = []
            self.summary = True
        if tag == "details":
            if self.folded:
                raise ValueError("Ambiguous nested practice panel")
            self.titles.append(None)
            self.folded = True
            self.panels.append([])
            if "open" in dict(attrs):
                raise ValueError("A practice panel was open on first render")
            self.count += 1


    def visible_end(self, tag):
        if not self.article:
            return
        if tag == 'article':
            self.article = False
        elif tag == 'details':
            if not self.folded or not self.titles[-1] or self.summary:
                raise ValueError('Missing or incomplete practice summary')
            self.folded = False
        elif tag == 'summary':
            self.summary = False

    def visible_data(self, text):
        if self.article:
            if self.summary:
                self.titles[-1].append(text)
            dest = self.panels[-1] if self.folded and not self.summary else self.visible
            dest.append(text)


def check_disclosure_channels(html):
    # A visually readable answer can be absent from the accessibility tree,
    # while transparent text can still be announced. Keep ancestors per view.
    for channel in ("visual", "accessible"):
        reader = Panels()
        reader.channel = channel
        reader.feed(html)
        opening, pairs = reader.reading()
        if len(pairs) != 5:
            raise ValueError("Unexpected diagnostic panels in " + channel + " reading")
        for text in [opening, *(body for _, body in pairs[:3])]:
            words = plain_words(text, rendered=True)
            if any(contains_clause(words, clause) for clause in COMPARISON_CLAUSES):
                raise ValueError("Diagnostic comparison disclosed in " + channel + " reading")
        try:
            check_comparison(plain_words(pairs[3][1], rendered=True))
        except ValueError as error:
            raise ValueError(f"Changed comparison in {channel} reading") from error


def check_visible_route(calendar, diagnostic):
    def parse(html):
        reader = Panels()
        reader.feed(html)
        return reader.reading()

    # Use the actual parsed prompts. An equivalent inline span or an existing
    # hidden decoy must not break a control's search for literal HTML.
    plan = parse(calendar)[0]
    visible, pairs = parse(diagnostic)
    check_linked_clock(plan, visible, pairs, rendered=True)
    check_disclosure_channels(diagnostic)
    comparison = escape(plain_words(pairs[3][1], rendered=True))
    blank = "<details><summary>Next</summary></details>"
    for image, rejected in [
        ('<img alt="Never " src="note.svg">', True),
        ('<img alt="N&#101;ver" style="opacity:0" />', True),
        ('<img alt="">', False),
        ('<img hidden alt="Never">', False),
        ('<span hidden><img alt="Never"></span>', False),
        ('<img aria-hidden="true" alt="Never">', False),
    ]:
        lookup = COMPARISON_CLAUSES[5]
        body = edit_once(comparison, lookup, image + lookup)
        panel = "<details><summary>Compare</summary>" + body + "</details>"
        try:
            check_disclosure_channels("<article>" + blank * 3 + panel + blank + "</article>")
        except ValueError as error:
            if not rejected or "Changed comparison in accessible reading" not in str(error):
                raise
        else:
            if rejected:
                raise ValueError("Image alternative changed the comparison without detection")
    for tag, channel in [('span aria-hidden="true"', "visual"), ("div inert", "visual"),
                         ('span style="opacity: 0"', "accessible"), ("span hidden", None),
                         ("template", None), ('span style="content-visibility:hidden"', None)]:
        def wrap(text):
            return f"<{tag}>{text}</{tag.split()[0]}>"

        lookup = COMPARISON_CLAUSES[5]
        for opening, body, reason in [
            (wrap(f"<em>{COMPARISON_CLAUSES[1]}</em>"), comparison, "disclosed"),
            ("", edit_once(comparison, lookup, wrap("Never ") + lookup), "Changed comparison"),
            ("", comparison + wrap(" Ignore committed state."), "Changed comparison"),
        ]:
            panels = "<details><summary>Question</summary>" + opening + "</details>" + blank * 2
            panels += "<details><summary>Compare</summary>" + body + "</details>" + blank
            try:
                check_disclosure_channels("<article>" + panels + "</article>")
            except ValueError as error:
                if not channel or f"{reason} in {channel} reading" not in str(error):
                    raise
            else:
                if channel:
                    raise ValueError(f"Missed {reason} in {channel} reading")
    for index in (1, 2):
        title, body = pairs[index]
        for prompt in DIAGNOSTIC_PROMPTS[index]:
            for tag in ("span hidden", "span inert", "template", 'span aria-hidden="true"',
                        'span style="opacity:0"', 'span style="content-visibility:hidden"', "strong"):
                wrapped = f"<{tag}>{prompt}</{tag.split()[0]}>"
                edited = edit_once(escape(plain_words(body, rendered=True)), prompt, wrapped)
                fragment = f"<article><details><summary>Test</summary>{edited}</details></article>"
                changed = pairs.copy()
                changed[index] = title, parse(fragment)[1][0][1]
                try:
                    check_linked_clock(plan, visible, changed, rendered=True)
                except ValueError as error:
                    if tag == "strong" or "Diagnostic question" not in str(error):
                        raise
                else:
                    if tag != "strong":
                        raise ValueError("A hidden diagnostic question counted as readable")


def check_render(build, expected_revision=None):
    folder = build / "docs" / HUB.name
    calendar = read(folder / (note("12.03").stem + ".html"))
    target = q_destination(calendar, folder)
    source = q_destination(read(note("12.03")))
    if target.stem != source.stem:
        raise ValueError("HTML Q row and Markdown destinations disagree")
    check_q_controls(folder, calendar)
    check_visible_route(calendar, read(target))
    diagnostic = None
    retry_views = {}
    checked = 0
    panel_count = 0
    registered = {c["directory"] for c in json.loads(read(ROOT / "website/src/courses.json"))}
    draft = "SQL and PostgreSQL Engineering"
    if draft not in registered and (build / "docs" / draft).exists():
        raise ValueError("An unregistered draft has a published course route")
    for p in sorted(HUB.glob("*.md")):
        page = build / "docs" / HUB.name / (p.stem + ".html")
        if p.name.startswith("02.02 - "):
            if page.exists():
                raise ValueError("Private facilitator guide was included in public pages")
            continue
        if p.name[:5] < "03.00":
            if "<article" not in read(page):
                raise ValueError(f"Missing rendered article for {p.name}")
            continue
        parser = Panels()
        parser.feed(read(page))
        expected = len(re.findall(r"^> \[!\w+\]-", read(p), re.M))
        if not parser.visible or parser.count != expected:
            raise ValueError(f"{p.name}: expected {expected} closed panels, saw {parser.count}")
        visible, pairs = parser.reading()
        panels = [body for _, body in pairs]
        if page.resolve() == target:
            diagnostic = visible, pairs
        check_reveals(p.name[:5], visible, panels, rendered=True)
        if p.name[:5] in {"03.01", "03.03", "12.03", "13.01"}:
            retry_views[p.name[:5]] = visible, panels
        if p.name[:5] in {"06.04", "07.02", "07.03", "09.04"}:
            # Syntax highlighting changes whitespace. Check complete program text in one reveal.
            source = re.sub(r"^> ?", "", read(p), flags=re.M)
            blocks = re.findall(r"^~~~(?:java|python)\n(.*?)^~~~$", source, re.M | re.S)
            if len(blocks) != (2 if p.name.startswith("09.04") else 1):
                raise ValueError(f"Wrong reference program count in {p.name}")
            for block in blocks:
                compact = "".join(block.split())
                if (compact in "".join(visible.split()) or
                        sum(compact in "".join(panel.split()) for panel in panels) != 1):
                    raise ValueError(f"Missing, truncated or exposed program in {p.name}")
        panel_count += parser.count
        checked += 1
    check_retry_controls(retry_views.__getitem__, rendered=True)
    if diagnostic is None:
        raise ValueError("HTML Q row destination was not read as a rehearsal article")
    check_example_controls(retry_views['12.03'][0])
    check_linked_controls(retry_views['12.03'][0], *diagnostic, rendered=True)
    print(f"Checked {panel_count} closed panels and {sum(map(len, REVEALS.values()))} separate reveals")
    # Check every file and part against a fresh source render before the independent
    # comparison of the twelve short prompts to their exact authored paragraphs.
    command = ["node", str(ROOT / "website/src/interview-pages.js"), "--check", str(build / "interview")]
    if expected_revision is not None:
        command.append(expected_revision)
    subprocess.run(command, check=True)
    production = (os.getenv("GITHUB_REPOSITORY") == "rokerzsa/preprev"
                  and os.getenv("GITHUB_REF") == "refs/heads/master")
    revision = os.environ["GITHUB_SHA"] if production else expected_revision or "preview"
    sources = json.loads(read(SKILL / "references" / "sources.json"))
    general = [k for k in sources if re.fullmatch(r"[RTVUFH]\d{2}", k)]
    if len(general) != 12:
        raise ValueError("Expected 12 general prompts")
    for k in general:
        source = read(ROOT / "Revision Library" / sources[k])
        expected, = re.findall(rf"^## {k}\n\n([^\n]+)\n\n(?=## )", source, re.M)
        html = read(build / "interview" / f"{k}.html")
        if not re.search(rf"<p>PREPREV BEGIN {k} master {re.escape(revision)} PART 1/1</p>\s*"
                         rf"<pre[^>]*>[^<]+</pre>\s*<p>PREPREV END {k} PART 1/1</p>", html):
            raise ValueError(f"Unexpected public prompt envelope for {k}")
        bodies = re.findall(r"<pre[^>]*>(.*?)</pre>", html, re.S)
        if len(bodies) != 1 or unescape(bodies[0]).strip() != expected:
            raise ValueError(f"Expected only the source paragraph for {k}")
    print(f"Rendered {checked} rehearsal notes and {len(general)} general prompt envelopes checked")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--build", type=Path, help="Optional Docusaurus build directory")
    parser.add_argument("--expected-revision", help="Full commit for a production export checked outside Pages CI")
    parser.add_argument("--junit", action="store_true", help="Run the optional Maven examples offline")
    args = parser.parse_args()
    if args.expected_revision is not None and not args.build:
        parser.error("--expected-revision requires --build")
    check_links()
    check_markdown()
    check_routes()
    check_packages()
    check_java()
    check_regressions()
    check_coding()
    check_sql()
    check_sessions()
    if args.junit:
        check_junit()
    if args.build:
        check_render(args.build.resolve(), args.expected_revision)
