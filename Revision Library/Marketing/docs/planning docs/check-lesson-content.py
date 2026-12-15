"""Check lesson links, index coverage and basic curriculum alignment."""

from __future__ import annotations

import json
import re
import unicodedata
from pathlib import Path
from urllib.parse import unquote

ROOT = Path(__file__).resolve().parent
curriculum = json.loads((ROOT / "curriculum.json").read_text(encoding="utf-8-sig"))
index = json.loads((ROOT / "lesson-content-index.json").read_text(encoding="utf-8"))
outline = (ROOT / "curriculum-outline.md").read_text(encoding="utf-8-sig")
guide = (ROOT / "learning-objectives-and-assessment.md").read_text(encoding="utf-8-sig")
topic_ids = {item["id"] for item in curriculum["topics"]}
objective_ids = {item["id"] for item in curriculum["objectives"]}
errors = []
subject_by_id = {item["id"]: item for item in curriculum["subjects"]}
hierarchy_topics: set[str] = set()
for selection in curriculum["curriculum"]["subjectSelections"]:
    subject = subject_by_id[selection["subjectId"]]
    chosen_modules = set(selection["selectedModuleIds"])
    for module in subject["modules"]:
        if module["moduleId"] in chosen_modules:
            hierarchy_topics.update(module["selectedTopicIds"])
if hierarchy_topics != topic_ids:
    errors.append(f"Selected hierarchy mismatch: missing {sorted(topic_ids-hierarchy_topics)}, extra {sorted(hierarchy_topics-topic_ids)}")


def anchors(content: str) -> set[str]:
    """Generate GitHub-style anchors for headings, including duplicates."""
    counts: dict[str, int] = {}
    result = set()
    for title in re.findall(r"^#{1,6}\s+(.+?)\s*#*\s*$", content, re.MULTILINE):
        title = re.sub(r"\[([^]]+)\]\([^)]+\)", r"\1", title).lower()
        title = "".join(c for c in title if c in "-_ " or unicodedata.category(c)[0] in "LN")
        base = title.replace(" ", "-")
        number = counts.get(base, 0)
        counts[base] = number + 1
        result.add(base if number == 0 else f"{base}-{number}")
    return result


seen_topics: set[str] = set()
seen_objectives: set[str] = set()
for entry in index["lessons"]:
    path = ROOT / entry["contentPath"]
    if not path.is_file():
        errors.append(f"Missing lesson: {path.name}")
        continue
    text = path.read_text(encoding="utf-8-sig")
    if entry["topicId"] in seen_topics:
        errors.append(f"Duplicate topic: {entry['topicId']}")
    seen_topics.add(entry["topicId"])
    seen_objectives.update(entry["objectiveIds"])
    for label in ("feedback", "project", "60 minutes"):
        if label not in text.lower():
            errors.append(f"Missing {label} in {path.name}")
    if path.name not in outline or path.name not in guide:
        errors.append(f"Missing outline or guide link: {path.name}")
    for target in re.findall(r"\]\((\./[^)]+)\)", text):
        file_name, _, fragment = target.partition("#")
        destination = (path.parent / unquote(file_name)).resolve()
        if not destination.is_file():
            errors.append(f"{path.name}: missing file {target}")
        elif fragment and unquote(fragment) not in anchors(destination.read_text(encoding="utf-8-sig")):
            errors.append(f"{path.name}: missing anchor {target}")

if seen_topics != topic_ids:
    errors.append(f"Topic mismatch: missing {sorted(topic_ids-seen_topics)}, extra {sorted(seen_topics-topic_ids)}")
if seen_objectives != objective_ids:
    errors.append(f"Objective mismatch: missing {sorted(objective_ids-seen_objectives)}, extra {sorted(seen_objectives-objective_ids)}")
if errors:
    print("\n".join(errors))
    raise SystemExit(1)
print(f"Checked {len(index['lessons'])} lessons, {len(seen_topics)} topics and {len(seen_objectives)} objectives; local lesson links and anchors resolve")
