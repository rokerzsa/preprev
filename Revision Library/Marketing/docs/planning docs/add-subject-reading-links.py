"""Add subject-specific reading prompts to lesson drafts without changing types."""

import json
from pathlib import Path

root = Path(__file__).resolve().parent
curriculum = json.loads((root / "curriculum.json").read_text(encoding="utf-8-sig"))
index = json.loads((root / "lesson-content-index.json").read_text(encoding="utf-8"))
prompts = [
    "What customer need, alternative and business choice does the reading identify?",
    "Which research method and limitation matter for this decision?",
    "Which buyer or participant can affect the decision, and what evidence identifies that role?",
    "How does the reading distinguish a group, a target and a position?",
    "What customer benefit and delivery constraint should the offer address?",
    "Which customer association or communication claim requires evidence?",
    "Which cost, competitor reference and customer benefit affect the price decision?",
    "Who performs the channel task and what incentive supports it?",
    "Which customer action and handoff can the channel actually measure?",
    "Which measure or comparison could change the decision?",
    "Which consumer need and service constraint affect the recommendation?",
    "Which organisational role, need and adoption barrier affect the choice?",
    "Which claim needs verification before it can support the integrated plan?",
]
subjects = {subject["id"]: subject for subject in curriculum["subjects"]}
topic_prompt = {}
for selection, prompt in zip(curriculum["curriculum"]["subjectSelections"], prompts, strict=True):
    subject = subjects[selection["subjectId"]]
    chosen = set(selection["selectedModuleIds"])
    for module in subject["modules"]:
        if module["moduleId"] in chosen:
            for topic in module["selectedTopicIds"]:
                topic_prompt[topic] = (subject["name"], prompt)

for lesson in index["lessons"]:
    path = root / lesson["contentPath"]
    content = path.read_text(encoding="utf-8-sig")
    marker = "## Reading and evidence"
    if marker not in content:
        subject, prompt = topic_prompt[lesson["topicId"]]
        content = content.rstrip() + (
            f"\n\n{marker}\n\nUse the **{subject}** row of the "
            f"[reading and case guide](./reading-and-case-guide.md). {prompt} "
            "Record the source's date, perspective and limits. Apply the answer "
            "to the lesson decision. Count reading already used in a case once.\n"
        )
        path.write_text(content, encoding="utf-8")
print(f"Checked reading prompts in {len(index['lessons'])} lessons.")
