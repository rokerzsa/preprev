"""Build a provisional content index and check lesson-to-objective coverage."""

from __future__ import annotations

import json
import re
from collections import Counter
from pathlib import Path


ROOT = Path(__file__).resolve().parent
curriculum = json.loads((ROOT / "curriculum.json").read_text(encoding="utf-8-sig"))
topics = curriculum["topics"]
objectives = {item["id"] for item in curriculum["objectives"]}
topic_for_objective = {}
for topic in topics:
    for objective_id in topic["objectiveIds"]:
        if objective_id in topic_for_objective:
            raise ValueError(f"Objective appears in multiple topics: {objective_id}")
        topic_for_objective[objective_id] = topic["id"]

entries = []
for path in sorted(ROOT.glob("lesson-*.md")):
    content = path.read_text(encoding="utf-8-sig")
    title = re.search(r"^# (.+)$", content, re.MULTILINE)
    ids = sorted(set(re.findall(r"`(objective-[a-z0-9-]+)`", content)) & objectives)
    if not title or not ids:
        raise ValueError(f"Missing title or recognised objective ID: {path.name}")
    topic_ids = {topic_for_objective[item] for item in ids}
    if len(topic_ids) != 1:
        raise ValueError(f"Ambiguous topic: {path.name}, {topic_ids}")
    entries.append({"topicId": topic_ids.pop(), "objectiveIds": ids,
                    "title": title.group(1), "contentPath": path.name})

counts = Counter(item for entry in entries for item in entry["objectiveIds"])
missing = objectives - counts.keys()
duplicate = {key: value for key, value in counts.items() if value != 1}
missing_topics = {topic["id"] for topic in topics} - {entry["topicId"] for entry in entries}
if missing or duplicate or missing_topics:
    raise ValueError(f"Missing objectives: {sorted(missing)}; duplicates: {duplicate}; missing topics: {sorted(missing_topics)}")

index = {"status": "draft", "note": "Content index only; Lesson types and executable assessment are not defined here.",
         "curriculumId": curriculum["curriculum"]["id"], "lessons": entries}
(ROOT / "lesson-content-index.json").write_text(json.dumps(index, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
print(f"Indexed {len(entries)} lessons, {len(counts)} objectives, {len(topics)} topics")
