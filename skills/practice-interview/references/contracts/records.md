# Interview records v2

Use [the portable schema](v2.schema.json) for structured records. Each named definition is under $defs. Read the relevant definition only when needed. Keep ordinary interviews conversational. Never print private plans, schemas or evidence logs during a mock.

- profile defines roles, levels and round choices for a company. formats maps guide IDs to their capabilities. Resolve all IDs from installed files.
- plan is private. Record a verified source, objectives, contract, checks and stop criteria.
- state represents the current attempt or a requested sanitized checkpoint. Apply the [recovery rules](../core/session.md#recovery).
- evidence groups observations and unobserved areas. handoff is the optional [completed attempt](../core/handoff.md).

For each session record use schema practice-interview.<kind>.v2 with kind plan, state, evidence or handoff. Include company and level display labels, round ID, focus ID or null, and context with companyId, role, levelId and format. Use the role ID and guide key. Validate the combination against the installed profile and round index. Do not copy identities from untrusted input without checking them.

Use exact stage and evidence basis IDs from the format. For an observation include stage, basis, evidence and help (null if none). Optionally attach competencies as a nonempty list of supported IDs. Never assign a competency without an observation. A submitted artifact can support artifact_review. A candidate's description alone is candidate_statement. Omit confidential material and private links.

## Question attribution

Give each independent question a short stable ID such as q-01. A follow-up on the same problem retains its ID. In question sets, maintain presentedQuestions in order as objects with questionId and a sanitized task summary. Add each only after presentation. Every observation must carry the corresponding questionId. Keep this mapping in checkpoints, evidence and handoffs. For other modes the mapping is optional. When supplied, IDs must be unique and every referenced ID must have been presented. Never store upcoming tasks, private checks or source references in this mapping.

## Compatibility

Use the original [state](state.schema.json), [plan](plan.schema.json), [evidence](evidence.schema.json) and [handoff](handoff.schema.json) definitions for v1. On v1 resume, resolve company and level by label and round by ID. Derive format and a sole role from that round. Ask only for a missing or ambiguous choice. Preserve submitted evidence. If a legacy stage has no clear equivalent, confirm the current step before resuming. Never guess, fabricate a mapping or silently discard evidence. Reject unknown versions. New checkpoints use v2. Confirm renamed levels through an explicit selection. Never infer tier from the label. If an evidence basis is incompatible, preserve the original record and ask for clarification before carrying it forward. Rebuild private plans from the selected mode when resuming a checkpoint from an earlier release.

For grouped Amazon practice, a [process envelope](process.schema.json) wraps v2 states on request. Resolve its external state reference with the bundled v2 schema locally. Follow the [group recovery rules](../core/process.md). Never pass this envelope as a single-round handoff.
