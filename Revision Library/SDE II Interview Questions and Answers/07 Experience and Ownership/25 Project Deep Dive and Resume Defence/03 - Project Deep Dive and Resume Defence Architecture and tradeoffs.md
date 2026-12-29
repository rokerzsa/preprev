# Project Deep Dive and Resume Defence · Architecture and tradeoffs

[Project Deep Dive and Resume Defence interview index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

[Rank 5 · PROJECT-018](#project-018) · [Rank 9 · PROJECT-019](#project-019) · [Rank 16 · PROJECT-020](#project-020) · [Rank 21 · PROJECT-021](#project-021) · [Rank 26 · PROJECT-022](#project-022) · [Rank 32 · PROJECT-023](#project-023) · [Rank 38 · PROJECT-024](#project-024) · [Rank 44 · PROJECT-025](#project-025)

## PROJECT-018

Why did you choose this architecture over the simplest alternative?

*Rank 5 · Architecture and tradeoffs · Choose · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I first considered extending the gateway timeout. It was cheap, but analysts needed to recover work after disconnecting. A durable job and status endpoint let them leave and return. I accepted the cost of job recovery because reconnecting was part of the requirement.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Start with the smallest change, test it against a concrete requirement and name the new operating burden.
>
> **Worked example** · A browser disconnects at second 12 and the file finishes at second 40. A 60-second gateway timeout cannot reconnect that browser. A persisted job visible in account history gives the user a second path.

> [!question]- Interviewer follow-ups
>
> **Why keep synchronous work at all?** A bounded preview can still finish inside the request budget.
>
> **What new failure appears?** A crashed worker can leave a claimed job stuck until recovery.
>
> **When reconsider?** If exports become small and disposable, I would retest the simpler path.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “async is always faster” with the specific recovery guarantee.
>
> **Private recall** · Simpler option ___, counterexample ___, extra responsibility ___.
>
> **Search terms** · architecture, alternatives, disconnects
>
> [Reference](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-003](<01 - Project Deep Dive and Resume Defence Story and scope.md#project-003>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-019

Why use a database job table instead of Kafka or an in-process queue?

*Rank 9 · Architecture and tradeoffs · Compare · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · We already needed a durable status row and one worker group. I proposed claiming from that table so acceptance required one commit. An in-memory queue could disappear on restart. We had no independent replay consumers to justify publishing to a broker yet.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Compare durability, number of readers and operating cost using the same failure case.
>
> **Worked example** · Kill the API after commit and before a local enqueue. A database poller can still find pending rows. Adding a broker would require a reliable handoff such as an outbox if the database remained authoritative.

> [!question]- Interviewer follow-ups
>
> **Can workers run concurrently?** Claim a small batch atomically and process outside the claim transaction.
>
> **What would change your mind?** Independent consumers needing history would make a retained stream attractive.
>
> **What cost did you accept?** Polling and state updates compete with normal database traffic.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “Kafka was too slow” with the missing replay requirement and extra handoff.
>
> **Private recall** · Existing store ___, consumers ___, recovery path ___.
>
> **Search terms** · Kafka, job table, durable work
>
> [Reference](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-018](<03 - Project Deep Dive and Resume Defence Architecture and tradeoffs.md#project-018>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-020

Sketch your data model and defend one index against a real query.

*Rank 16 · Architecture and tradeoffs · Design · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I stored one job row per export with tenant, job ID, creation time, state and an optional object reference. Our busiest list view asked for the newest 20 jobs for one tenant. I indexed tenant first, then creation time and ID descending for deterministic ordering.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Start from a query and show how equality, ordering and a tie breaker shape the index.
>
> **Worked example** · Two jobs share a timestamp. Ordering by timestamp alone can repeat a row across pages. Use the last timestamp and ID pair as a cursor and compare plans and rows visited on a large tenant.

> [!question]- Interviewer follow-ups
>
> **Why exclude state?** This view lists every state and workers change it frequently.
>
> **Does this serve global cleanup?** No. Cleanup by age has a different leading condition.
>
> **How prove the benefit?** Compare actual plans and write latency on representative data.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “indexed every column” with a query-specific access path.
>
> **Private recall** · Predicate ___, order ___, tie breaker ___, write penalty ___.
>
> **Search terms** · data model, composite index, cursor
>
> [Reference](https://www.postgresql.org/docs/current/indexes-multicolumn.html) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-003](<01 - Project Deep Dive and Resume Defence Story and scope.md#project-003>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-021

Which technology did you inherit and which choice did you challenge?

*Rank 21 · Architecture and tradeoffs · Compare · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · The team already ran PostgreSQL and a common scheduler. I challenged the proposed new broker for one nightly reconciliation task. I prototyped a durable task table and showed recovery after restart. The lead agreed to pilot it with explicit limits on polling.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Distinguish inherited tools, your recommendation and the deciding evidence.
>
> **Worked example** · We terminated the scheduler after inserting ten tasks. On restart it discovered all ten. We also watched ordinary query latency under polling because a recovery demonstration alone says little about shared database cost.

> [!question]- Interviewer follow-ups
>
> **Did you benchmark Kafka?** No. I argued from the current consumer needs and operational work.
>
> **What did the lead change?** They required an upper bound on polling frequency.
>
> **What would justify a broker?** Additional independent consumers with replay needs.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “selected the whole stack” with the decision you actually influenced.
>
> **Private recall** · Inherited tool ___, challenged assumption ___, evidence ___, approval ___.
>
> **Search terms** · technology selection, prototype, inherited stack
>
> [Reference](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-019](<03 - Project Deep Dive and Resume Defence Architecture and tradeoffs.md#project-019>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-022

What did you deliberately leave out of the first version?

*Rank 26 · Architecture and tradeoffs · Explain · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I deferred scheduled delivery. Analysts needed reliable on-demand retrieval before month end. Scheduling would add recurring permissions, timezone choices and missed-run recovery. We kept a manual start and agreed to revisit when repeat use became the main complaint.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Explain the smallest useful release, the cost avoided and a concrete way to revisit the decision.
>
> **Worked example** · One analyst repeats a report each Monday. Saving filters solves part of the friction while preserving a fresh access check. Automatic delivery to a mailing list would add a second authorization problem.

> [!question]- Interviewer follow-ups
>
> **Who agreed?** Product accepted the manual step during the pilot.
>
> **What stayed mandatory?** Access checks, recovery and a visible failure state.
>
> **What would trigger a review?** Repeated weekly manual runs across several pilot teams.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “MVP meant skipping edge cases” with an explicitly deferred capability.
>
> **Private recall** · Deferred feature ___, protected requirement ___, revisit signal ___.
>
> **Search terms** · scope, MVP, product tradeoff
>
> [Reference](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-004](<01 - Project Deep Dive and Resume Defence Story and scope.md#project-004>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-023

If you rebuilt this project today, what would you change first?

*Rank 32 · Architecture and tradeoffs · Design · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I would isolate large reports first. Our original single queue was reasonable with similarly sized jobs. Later a few multi-hour jobs occupied every worker and delayed small reports. I would reserve some capacity for short jobs and compare wait times by size.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Show what changed, identify a measurable consequence and propose a reversible first step.
>
> **Worked example** · With four shared workers, four long jobs can block a one-minute job. Route a small cohort to a reserved slot while the other three keep draining large work. Monitor both classes for starvation.

> [!question]- Interviewer follow-ups
>
> **Why not rewrite everything?** The trace points to scheduling and the job contract still works.
>
> **What if estimates are wrong?** Track actual duration against predicted size and revise classification.
>
> **When undo it?** If large-job deadlines deteriorate without sufficient small-job gains.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “the original design was bad” with the workload change that exposed its limit.
>
> **Private recall** · Original assumption ___, changed distribution ___, reversible experiment ___.
>
> **Search terms** · redesign, fairness, queue isolation
>
> [Reference](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-019](<03 - Project Deep Dive and Resume Defence Architecture and tradeoffs.md#project-019>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-024

Why did you build this component instead of buying a managed service?

*Rank 38 · Architecture and tradeoffs · Choose · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · We bought delivery infrastructure and built a small policy evaluator. The vendor could send messages reliably, but our approval rules changed by account and had to be explainable to support. I prototyped the hardest rule against both options before recommending the split.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Compare a concrete requirement, full operating cost and exit path. Keep the decision at component level.
>
> **Worked example** · A suspended account must suppress reminders even when a schedule was created earlier. We could check current policy just before dispatch and record a reason code. The integration prototype showed where that decision belonged.

> [!question]- Interviewer follow-ups
>
> **What did building cost?** Our team owns rule tests, rollout and on-call for evaluation errors.
>
> **How could you switch vendors?** Keep provider identifiers behind an adapter and exercise a second implementation with fixtures.
>
> **When buy more?** If a service passes the same decision examples and has lower total ownership cost.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “managed products cannot do this” with the tested limitation of the evaluated option.
>
> **Private recall** · Hard requirement ___, prototype ___, operating burden ___, exit path ___.
>
> **Search terms** · build versus buy, vendor, policy
>
> [Reference](https://docs.pact.io/getting_started/what_is_pact_good_for) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-021](<03 - Project Deep Dive and Resume Defence Architecture and tradeoffs.md#project-021>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-025

How did you evolve an API without coordinating every client release?

*Rank 44 · Architecture and tradeoffs · Design · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I added a detail field for clients that negotiated the new response version. An older decoder rejected unknown fields, so I kept its original response shape. I migrated clients gradually and monitored old-version traffic before discussing removal.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Describe the mixed-version interval, compatibility evidence and retirement criteria.
>
> **Worked example** · The old field shows a coarse status. A new detail field distinguishes queued from processing while both map to the old in-progress state. An older strict decoder rejected extra keys in testing, so we gated the new shape by negotiated version.

> [!question]- Interviewer follow-ups
>
> **Why avoid adding an enum value directly?** Older exhaustive switches might fail.
>
> **How detect dormant clients?** Check the client inventory and infrequent batch schedules alongside traffic.
>
> **When remove the old shape?** After the support window, owner confirmation and a full observation cycle with no old calls.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “additive changes are safe” with the decoder behavior actually verified.
>
> **Private recall** · Old assumption ___, new representation ___, retirement evidence ___.
>
> **Search terms** · versioning, compatibility, API evolution
>
> [Reference](https://martinfowler.com/bliki/ParallelChange.html) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-037](<05 - Project Deep Dive and Resume Defence Delivery and operations.md#project-037>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)
