"""Check the AI Engineering coverage ledger against the original audit and plan.

    python maintenance/check-ai-engineering.py
    python maintenance/check-ai-engineering.py --phase 1
    python maintenance/check-ai-engineering.py --record 1 --review "Reviewed ... "
    python maintenance/check-ai-engineering.py --record-all --review "Reviewed ... "
    python maintenance/check-ai-engineering.py --final

Recording is an explicit content-review attestation. It does not certify a model,
GPU, database, or deployment run. Keep those observations in the closure report.
"""
import argparse
from collections import Counter
from copy import deepcopy
from decimal import Decimal
from functools import lru_cache
from hashlib import sha256
import json
from pathlib import Path
import re

HERE = Path(__file__).resolve().parent
VAULT = HERE.parent / "Revision Library"
COURSE = VAULT / "AI Engineering"
LEDGER = HERE / "ai-engineering-coverage.json"
AUDIT = HERE / "Revision Library - AI Engineer Topic Gap Review.md"
PLAN = HERE / "Revision Library - AI Engineer Gap Closure Plan.md"
IDS = {f"{i}.{j:02}" for i in range(1, 9) for j in range(1, 21)}
COUNTS = [(6, 5), (5, 0), (4, 2), (3, 4), (6, 1), (2, 1), (4, 2), (0, 3)]


def require(ok, reason):
    if not ok:
        raise ValueError(reason)


@lru_cache(None)
def read(path):
    return path.read_text(encoding="utf-8-sig")


def section(text, heading):
    parts = re.split(r"^## " + re.escape(heading) + r"[ \t]*$", text, flags=re.M)
    require(len(parts) == 2, f"Missing or duplicate heading {heading}")
    return re.split(r"^## ", parts[1], maxsplit=1, flags=re.M)[0].strip()


def solution(text):
    """Read only the body of the first collapsed answer, never a later hint."""
    match = re.search(r"^> \[!success\]-[^\n]*\n((?:>[^\n]*(?:\n|$))*)", text, re.M)
    require(match, "Missing collapsed solution")
    answer = re.sub(r"^> ?", "", match[1], flags=re.M).strip()
    require(answer and text[:match.start()].strip(), "Empty exercise or answer")
    return answer


def baseline():
    audit = {}
    for line in read(AUDIT).splitlines():
        if not re.match(r"^\| \d\.\d\d \|", line):
            continue
        key, name, rating, refs, _ = line.strip("| ").split(" | ")
        require(key not in audit, f"Duplicate audit row {key}")
        audit[key] = dict(id=key, name=name, original_rating=rating.strip("*"),
                          existing_evidence=re.findall(r"\]\(<\.\./Revision Library/([^>]+)>\)", refs),
                          phase=0, lesson=None)
    require(set(audit) == IDS, "Audit must have 20 topics per area")
    require(Counter(r["original_rating"] for r in audit.values()) ==
            dict(Covered=112, Partial=30, Missing=18), "Unexpected baseline totals")
    for phase, expected in enumerate(COUNTS, 1):
        counts = Counter()
        for line in section(read(PLAN), f"Phase {phase}").splitlines():
            if not re.match(r"^\| \d\.\d\d ", line):
                continue
            item, target, _, _ = line.strip("| ").split(" | ")
            key, label = item.split(" ", 1)
            row = audit[key]
            require(not row["phase"] and label == f"{row['name']} · {row['original_rating']}",
                    f"{key} duplicated or mislabeled in plan")
            code = target.split()[0]
            require(code.startswith(f"{phase:02}."), f"Wrong chapter for {key}")
            # The plan preserves the original lab assignments. Current exercises
            # and answers come from the reader's actual practice section.
            row.update(phase=phase, lesson=code)
            counts[row["original_rating"]] += 1
        require((counts["Partial"], counts["Missing"]) == expected, f"Phase {phase} totals")
    require(all(bool(r["phase"]) == (r["original_rating"] != "Covered") for r in audit.values()),
            "Assignments do not match audit gaps")
    return audit


def source(ref):
    path, _, slug = ref.partition("#")
    text = read(VAULT / path)
    return section(text, slug.upper()) if slug else text


def retained_item(ref, number=None):
    """Read a bank answer or one specific numbered exercise in a course lesson."""
    body = source(ref)
    if "#" not in ref:
        heading = re.search(r"^## (Practice .+)$", body, re.M)[1]
        body = section(body, heading)
        ref += "#" + heading.lower().replace(" ", "-")
    answer = solution(body)
    if number is None:
        prompt, answer = body.splitlines()[0], answer.splitlines()[0]
    else:
        def item(text):
            matches = re.findall(rf"^{number}\. \S.*$", text, re.M)
            require(len(matches) == 1, f"Expected one item {number} at {ref}")
            return matches[0]
        prompt, answer = item(body.split("> [!success]-")[0]), item(answer)
    return dict(destination=ref, exercise=prompt, expected_result=answer)


def retained(key, refs):
    """Some topics need two sources or a specific question within a practice set."""
    if key == "5.09":
        # Retain RAG-045 and RAG-042 as secondary sources for the original topic.
        return practice_record(key, "02.02")
    # Pairs are (index in existing_evidence, optional practice question number).
    selections = {
        "1.01": [(0, None), (1, None)],  # HTTP semantics and REST design
        "5.04": [(1, None), (0, 3)],     # Blind comparisons and ties
        "6.08": [(0, 1), (0, 2)],        # Token latency and aggregate throughput
        "8.03": [(0, 1)],                # Admission comparison follows the input assumptions
        "8.12": [(0, 2)],                # Parallel verification of draft tokens
    }
    if key not in selections:
        return retained_item(next((s for s in refs if "#" in s), refs[0]))
    items = [retained_item(refs[index], number) for index, number in selections[key]]
    return dict(destination=items[0]["destination"],
                exercise="\n".join(i["exercise"] for i in items),
                expected_result="\n".join(i["expected_result"] for i in items))


def check_ids(rows):
    require(len(rows) == len(IDS) and {r["id"] for r in rows} == IDS,
            "Duplicate, missing or unexpected topic ID")


def unique(pattern):
    paths = list(COURSE.glob(pattern))
    require(len(paths) == 1, f"Expected exactly one {pattern}, found {len(paths)}")
    return paths[0]


def lesson_check(code):
    path = unique(f"{code[:2]} */{code} - *.md")
    text = read(path)
    require(re.search(r"\[\[|\]\(<?(?:\.\.?/|[^):]+\.md)", text), f"No local navigation in {path}")
    require(section(text, "Interview answer"), f"Missing interview answer in {path}")
    practice = section(text, "Practice")
    solution(practice)
    for number in (1, 2):
        require(re.search(rf"^{number}\. .+\?", practice, re.M) and
                re.search(rf"^> {number}\. \S", practice, re.M),
                f"Missing question or answer {number} in {path}")
    return path.relative_to(VAULT).as_posix() + "#practice", sha256(practice.encode()).hexdigest()


def practice_record(key, code):
    target, _ = lesson_check(code)
    practice = section(read(VAULT / target.split("#")[0]), "Practice")
    questions = re.findall(r"^(\d+)\. (.+)$", practice, re.M)
    # A worked example can have its own folded answer before question 1.
    first = re.search(r"^1\. ", practice, re.M)
    require(first, f"Missing first numbered prompt at {target}")
    answers = re.findall(r"^(\d+)\. (.+)$", solution(practice[first.start():]), re.M)
    ids = [str(i + 1) for i in range(len(questions))]
    require([n for n, _ in questions] == [n for n, _ in answers] == ids,
            f"Mismatched practice questions and answers at {target}")
    # Capture the numbered prompts that exercise each skill. For recall include
    # both a single fact and two facts packed into one passage.
    focus = {
        "2.07": "1", "7.01": "2", "7.05": "1", "7.07": "2",
        "7.03": "2", "7.17": "1", "5.20": "1", "7.20": "2",
        "5.05": "1", "5.07": "2", "5.08": "1",
        "2.12": "2", "6.04": "1", "8.01": "2", "8.08": "1",
        "8.09": "1", "8.11": "2",
    }.get(key)
    def collect(items):
        return "\n".join(f"{n}. {value}" for n, value in items if not focus or n == focus)
    return dict(destination=target, exercise=collect(questions), expected_result=collect(answers))


def chapter_check(rows, number):
    index = unique("00.00 - *.md")
    overview = unique(f"{number:02} */{number:02}.00 - *.md")
    practice = unique(f"{number:02} */{number:02}.99 - *.md")
    require(overview.relative_to(COURSE).as_posix() in read(index), f"Unlisted chapter {overview}")
    require(practice.name in read(overview), f"Unlisted practice {practice}")
    solution(read(practice))
    codes = {row["lesson"] for row in rows if row["phase"] == number}
    for code in codes:
        path = unique(f"{number:02} */{code} - *.md")
        require(path.name in read(overview), f"Unlisted lesson {path}")
    for path in overview.parent.glob("*.md"):
        for href in re.findall(r"\]\(<([^>]+\.md)(?:#[^>]*)?>\)", read(path)):
            target = (path.parent / href).resolve()
            require(target.is_relative_to(VAULT) and target.is_file(),
                    f"Unresolved reading link from {path} to {href}")


def reject(fn, reason):
    try:
        fn()
    except (ValueError, AssertionError):
        return
    raise ValueError(f"Negative control passed unexpectedly: {reason}")


def routes(rows):
    index = unique("00.00 - *.md")
    directory = unique("00.01 - *.md")
    rehearsal = unique("09.00 - *.md")
    local_lab = unique("09.01 - AI Engineering - Local policy assistant.md")
    for path in (directory, rehearsal, local_lab):
        require(path.name in read(index), f"Unlisted {path}")
    require(not list(COURSE.rglob("*.zip")), "Keep old downloads outside the reading vault")
    for note in COURSE.rglob("*.md"):
        body = read(note)
        require(not re.search(r"maintenance/ai-engineering|\.zip\b", body), f"Retired lab material in {note}")
        if note != local_lab:
            require(not re.search(r"^(?:> *)* *(?:~~~|`{3})", body, re.M), f"Code fence in reading note {note}")
    links = re.findall(r"^- \[(\d\.\d\d) · (.+?)\]\(<([^>]+)>\)", read(directory), re.M)
    require(len(links) == len(rows), "Expected one primary link per topic")
    shared = Counter(href for _, _, href in links)
    cues = dict(re.findall(r"^- \[(\d\.\d\d) · .+ — (.+)$", read(directory), re.M))
    seen = set()
    for row, (key, name, href) in zip(rows, links):
        dest = row["destination"]
        expected = dest.removeprefix("AI Engineering/") if dest.startswith("AI Engineering/") else "../" + dest
        require((key, name, href) == (row["id"], row["name"], expected), f"Wrong route for {key}")
        if shared[href] > 1:
            cue = cues.get(key, "").strip()
            require(cue and (href, cue) not in seen, f"Missing or repeated study cue for {key}")
            seen.add((href, cue))
    for path in (index, directory, rehearsal, local_lab):
        for href in re.findall(r"\]\(<([^>]+\.md)(?:#[^>]*)?>\)", read(path)):
            target = (path.parent / href).resolve()
            require(target.is_relative_to(VAULT) and target.is_file(), f"Broken link in {path}: {href}")
    for path in (VAULT / "Interview Preparation/00.00 - Interview Preparation Index.md",
                 VAULT / "Perceptrons to LLMs/00.00 - Perceptrons to LLMs - Reading Index.md",
                 VAULT / "SDE II Interview Questions and Answers/00.02 - Role Based Preparation.md"):
        require(f"(<../AI Engineering/{index.name}>)" in read(path), f"Missing course link in {path}")
    text = read(rehearsal)
    turns = text.split("> [!success]-")
    require(len(turns) == 10, "Expected nine folded release decisions")
    for before, after in zip(turns, turns[1:]):
        prompt = before.rstrip().split("\n\n")[-1]
        require(prompt and not prompt.startswith(">"), "Missing rehearsal prompt")
        solution(prompt + "\n\n> [!success]-" + after)
    incident = []
    for line in text.splitlines():
        if line.startswith("| R") and re.match(r"^\| R\d+ \|", line):
            request, first, end, charges = line.strip("| ").split(" | ")
            def millis(value):
                return int(value.replace(",", "")) if value[0].isdigit() else None
            incident.append((request, millis(first), millis(end),
                             [Decimal(part) for part in charges.split(" + ")]))
    require([r[0] for r in incident] == ["R1", "R3", "R4", "R5", "R6"], "Check admitted requests")
    require([r[0] for r in incident if r[1] is not None and r[1] <= 500] == ["R1", "R4", "R5"],
            "Check first text objective")
    require([r[0] for r in incident if r[2] is not None and r[2] <= 21000] == ["R1", "R3", "R5"],
            "Check completion objective")
    charges = [cost for row in incident for cost in row[3]]
    require(len(charges) == 6 and sum(charges) == Decimal("0.03355"), "Check the six receipt charges")
    # A correct total can hide charges attributed to the wrong request.
    dashboard = read(unique("05 */05.06 - *.md"))
    attempts = {}
    for request, provider, tokens, cost in re.findall(
            r"^\| (R\d+)(?: first| second)? \| [AB] \| (P[12]) m\d+ \| ([\d /]+) \| ([\d.]+) \|$",
            dashboard, re.M):
        rates = (2, Decimal("0.50"), 8) if provider == "P1" else (3, 0, 10)
        counts = [int(n) for n in tokens.split(" / ")]
        bill = sum(n * rate for n, rate in zip(counts, rates, strict=True)) / Decimal(1000000)
        require(bill == Decimal(cost), f"Incorrect token bill for {request}")
        attempts.setdefault(request, []).append(bill)
    require(attempts == {key: costs for key, _, _, costs in incident},
            "Dashboard and rehearsal disagree on per-request charges")
    for key, costs in attempts.items():
        row = re.search(rf"^\| {key} \| .*? \| ([\d.]+) ·", read(index), re.M)
        require(row and Decimal(row[1]) == sum(costs), f"Incorrect incident reference for {key}")
    for run, lesson in (("R1-warm", "03.99"), ("R1-failover", "03.03")):
        require(run in read(index) and run in read(unique(f"03 */{lesson} - *.md")),
                f"Name the separate gateway replay {run}")

    safety = read(unique("01 */01.07 - *.md"))
    release = read(unique("02 */02.04 - *.md"))
    effects = re.findall(r"^\| [^|]+ (V\d) \| 12 \| [^|]+ \| (\d+) \|", safety, re.M)
    complete = re.findall(r"^\| (V\d) · [^|]+ \| \d+/200 \| \d+ \| 12/12 \| (\d+) \|", release, re.M)
    require(effects == complete == [("V1", "0"), ("V2", "2"), ("V3", "2"), ("V4", "0")],
            "Reconcile the wording and dispatch repairs across the complete safety runs")
    question, _, answer = section(text, "3 · Defend a release decision").partition("> [!success]-")
    require("R1, R3 and R5 were resolved" in question and "R3 delivered a complete but incorrect answer" in question,
            "Show the initial resolution labels and the correction before the answer")
    for count, places in [(3, 5), (2, 6)]:
        value = sum(charges) / count
        require(f"USD {value:.{places}f}" in answer, f"Check cost per resolution for {count} resolutions")


def controls(rows):
    broken = deepcopy(rows)
    broken[-1]["id"] = broken[0]["id"]
    reject(lambda: check_ids(broken), "duplicate ID")
    example = "## Practice\nWhich rule?\n\n> [!success]- Check your answers\n> 14 days"
    solution(section(example, "Practice"))
    reject(lambda: section(example.replace("## Practice", "## Other"), "Practice"), "missing heading")
    reject(lambda: solution(section(example.replace("14 days", ""), "Practice")), "empty answer")
    reject(lambda: check_result("30 days", solution(section(example, "Practice"))),
           "changed expected policy")


def check_result(recorded, visible):
    require(recorded == visible, "Expected result disagrees with the worked answer")


def check(rows, phase=None, record=None, review=None, final=False, record_all=False):
    check_ids(rows)
    audit = baseline()
    for row in rows:
        key = row["id"]
        expected = audit[key]
        for name, value in expected.items():
            require(row[name] == value, f"{key}: changed {name}")
        refs = row["existing_evidence"]
        for ref in refs:
            source(ref)
        if row["phase"] == 0:
            if key == "5.09" and (record_all or record == 2):
                row.update(**retained(key, refs), verification=dict(review=review))
            for name, value in retained(key, refs).items():
                require(row[name] == value, f"{key}: retained {name} changed, re-review source")
            require(row["state"] == "verified" and row["verification"], f"{key}: retained review")
            continue
        require(row["expected_result"].strip(), f"{key}: empty expected result")
        require(row["state"] in {"open", "drafted", "reviewed", "verified"}, f"{key}: invalid state")
        if final or record_all or row["state"] == "verified" or row["phase"] in (phase, record):
            target, digest = lesson_check(row["lesson"])
            visible = practice_record(key, row["lesson"])
            if record_all or row["phase"] == record:
                row.update(**visible, state="verified",
                           verification=dict(review=review, practice_sha256=digest))
            if final or row["state"] == "verified":
                require(row["exercise"] == visible["exercise"], f"{key}: stale question")
                check_result(row["expected_result"], visible["expected_result"])
                require(row["state"] == "verified" and row["destination"] == target and
                        row["verification"]["review"].strip() and
                        row["verification"]["practice_sha256"] == digest,
                        f"{key}: unreviewed or changed practice at {target}")
    for i in range(1, 9):
        if final or i in (phase, record) or any(r["phase"] == i and r["state"] == "verified" for r in rows):
            chapter_check(rows, i)
    if final or record_all:
        routes(rows)
    controls(rows)


def main():
    if not __debug__:
        raise SystemExit("Run without -O so all checks are enabled.")
    parser = argparse.ArgumentParser(description=__doc__)
    group = parser.add_mutually_exclusive_group()
    group.add_argument("--phase", type=int, choices=range(1, 9), help="Check one draft chapter")
    group.add_argument("--record", type=int, choices=range(1, 9), help="Record a completed content review")
    group.add_argument("--record-all", action="store_true", help="Record a review of all companion lessons")
    group.add_argument("--final", action="store_true", help="Require all 160 verified rows")
    parser.add_argument("--review", help="Review evidence for --record")
    args = parser.parse_args()
    if bool(args.record or args.record_all) != bool((args.review or "").strip()):
        parser.error("Recording requires a nonempty --review")
    rows = json.loads(read(LEDGER))
    try:
        check(rows, **vars(args))
    except (ValueError, OSError) as exc:
        raise SystemExit(str(exc)) from exc
    if args.record or args.record_all:
        LEDGER.write_text(json.dumps(rows, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print("160 topics, 112 retained, 48 assigned. Current states:", dict(Counter(r["state"] for r in rows)))
    print("Passed negative controls for duplicate ID, heading, answer and expected result.")


if __name__ == "__main__":
    main()
