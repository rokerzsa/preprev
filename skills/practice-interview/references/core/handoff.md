# Completed interview handoff · v2

This is a minimal exchange format for a future reporting skill. Keep the ordinary close conversational. Use this only for a completed or stopped round when the candidate explicitly requests a handoff. Produce the data in chat for them to review. No automatic file, remote storage, report, score or tool invocation is part of the handoff. Do not assume access to a different conversation.

Build it from visible session facts. Include only requirements already presented. Summarize evidence in chronological order, including what changed after a hint. A candidate's account of a result is a claim, even when persuasive. Label code inspection and hand traces accurately. Leave unknown values null and unanswered stages in `unobserved`. If several attempts are visible, use the most recently closed round unless the candidate specifies another.

## Shape

Return one JSON object matching the [v2 handoff](../contracts/records.md). A canceled setup with no presented task has no attempt to export. This fictitious partial example illustrates the format.

```json
{
  "schema": "practice-interview.handoff.v2",
  "context": {
    "companyId": "google",
    "role": "software-engineer",
    "levelId": "sde-2",
    "format": "coding"
  },
  "company": "Google",
  "level": "SDE 2",
  "round": "coding",
  "focus": null,
  "language": "Python",
  "plannedMinutes": 30,
  "elapsedMinutes": null,
  "endedBy": "candidate",
  "exposure": "unknown",
  "task": "Rank a set of scores, counting repeated scores.",
  "changesPresented": ["Return a participant ID and resolve equal scores by ID."],
  "observations": [
    {
      "stage": "implementation",
      "basis": "code_inspection",
      "evidence": "The submitted method sorted a copy and returned the requested score.",
      "help": null
    },
    {
      "stage": "adaptation",
      "basis": "candidate_trace",
      "evidence": "After a cue, the candidate traced two equal scores and corrected the order verbally.",
      "help": "Interviewer supplied a tied example."
    }
  ],
  "unobserved": ["Adapted implementation", "Space analysis"]
}
```

- Use the catalog name for `company` and the selected profile label for `level`. Use the profile's round ID for `round` and the chosen focus ID for `focus`, or null when absent. Never substitute a shared guide key for a company round ID.
- `endedBy` is `evidence`, `time` or `candidate`. Record actual minutes only if reliably known. `exposure` is `fresh`, `review`, `unknown` or `not_applicable`. Do not infer novelty from confident delivery.
- Select stage and basis from the format. Use candidate_statement for self-reported results. Use null for no observed help. Add competency IDs only when supported by evidence.
- For question sets include only presentedQuestions and match each observation to its questionId as specified in the records guide. Never include the private plan or unused questions.
- For an explicitly requested legacy export, use the [v1 handoff](../contracts/handoff.schema.json) with schema practice-interview.v1. Omit context and competency IDs. If a new basis, question attribution or role distinction would be lost, explain the incompatibility and offer v2.
- Omit names, employer details, identifiers, file paths, raw code, verbatim transcripts, confidential stories, private reasoning, unseen challenges, answer keys and source links. Use broad descriptions where needed. Do not add a readiness verdict or propose a reporting rubric.
