# The shared purpose of the Revision Library

[Review overview](README.md) · [System Design](system-design.md) · [AI Engineering](ai-engineering.md)

Given an unfamiliar problem, explain the mechanism, choose the simplest design that meets measurable constraints and show what happens to one real request. Predict the result before seeing the answer. When a constraint changes or something fails, revise the design, protect people and data, and defend the decision using evidence.

## What the learner should be able to demonstrate

| Decision | System Design | AI Engineering |
|---|---|---|
| What counts as success? | State scope, an invariant and a user-facing objective. | Add a quality target, permitted actions and a way to abstain. |
| How does it work? | Trace a read and a write through APIs, storage, caches and asynchronous work. | Trace evidence, context, model output, a tool proposal and any authorized effect. |
| Where is the limit? | Estimate peak demand, concurrency, storage, bandwidth and failure capacity. | Include tokens, memory, queue time, first token, completion and cost per resolved case. |
| What could go wrong? | Distinguish a lost reply from a failed write. Handle concurrency, replay, access, degradation and recovery. | Separate missing evidence from generation error, revoked access, unsafe actions, interrupted output and uncertain tool effects. |
| What justifies shipping? | Compare a baseline, failure domains, rollout, rollback and operating cost. | Add representative evaluation cases, slice regressions, release gates, trace evidence and model or provider rollback. |
| Can the learner defend it? | Explain one choice aloud, handle an interruption and summarize residual risk. | Justify quality, risk, latency and cost together. Identify what evidence would change the decision. |

Keep the two numbering systems. The 200 System Design topics and 160 AI topics give 360 outcomes to check. Several can share an explanation. For example, one idempotency mechanism supports an HTTP retry, a queue redelivery and an agent proposing a second refund. Each exercise should test a different failure boundary. The eight AI topic groups organize lookup. The baseline and nine improvement phases organize delivery.

## Quality test for one revision path

1. **Start with the problem.** Name prerequisites, define unfamiliar terms, give a concrete input and explain why the simpler approach falls short.
2. **Show the mechanism.** Walk through state or data flow with ownership and assumptions. Use a diagram, timeline, table or calculation when it saves the reader work. Include units, intermediate steps, an output and its implication.
3. **Make a decision.** Compare a credible alternative, change a constraint, isolate a failure and state the recovery signal. Adapt security, operations, cost and performance to the subject.
4. **Ask before revealing.** A direct link should land where the reader can see the necessary facts. Provide a concise spoken answer, worked reasoning, a common mistake and a follow-up. Fold solutions or put them behind a clear second link.
5. **Connect and return.** Link the teaching page, focused exercise and next application. Preserve chapter numbers, bank IDs and established paths. Give public readers an independent alternative to private material.

A lesson, a companion question and a case can share these responsibilities. AI revision must work on paper without installation, simulations, mandatory programming or downloads. Keep implementation practice in the courses that teach it and supply a paper route at the point where a revision reader enters.

## How to adapt the standard

- **Foundations** need a trace, boundary and counterexample. Change an algorithm input, derive a numerical result or predict a Java outcome before opening the explanation.
- **Cases and interview banks** need an unspoiled attempt, accessible debrief and follow-up that changes the reasoning. Check the question at its anchor even when the surrounding file is excellent.
- **Behavioral and business courses** need decisions, evidence, alternatives and consequences. Separate fictional examples from the learner’s own evidence. A practice record should work without a facilitator.
- **Indexes and guides** need accurate routes, prerequisites and a way back. **Authoring records** need clear scope and dates. Exclude them from learner coverage.

## Rehearsal standard

| Time | Evidence to collect |
|---|---|
| 5 minutes | A spoken mechanism, one boundary and a mistake to avoid. |
| 15 minutes | Two options compared against the same workload, risk and recovery requirement. |
| 30 minutes | A traced example with inputs, intermediate states and a checked result. |
| 45 minutes | Scope → numbers → contracts → ownership → picture → flows → stress → recovery → operating decision. Introduce one changed constraint before the summary. |
| 45–60 minute mock | Use a fresh prompt. Score assumptions, decisions, calculations, safety and communication independently. |
| 60–90 minutes or several weeks | Trace a dependency into the underlying course. Return to the failed decision in a different problem after a delay. |

For SDE I, expect a correct baseline and clear explanation. For SDE II, expect independent scoping, capacity reasoning and recovery. For a senior candidate, add competing priorities, ownership, migration, cost sensitivity and reversal criteria. For AI roles, vary the emphasis across model behavior, evidence quality, tool safety, evaluation and inference operations. File coverage cannot establish learner performance.

## Editing rule

Improve the link where the explanation exists. Extend the current teaching location when one step is absent. Add a lesson only if a distinct mechanism has no suitable home. Give each reused exercise a different visible decision or input. Recheck both directories, their answer boundaries, the course sequence and the rendered site after changes.
