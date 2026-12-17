# Microservices Architecture · Interview gap review

[Course intent](<../Revision Library/Microservices Architecture/00.02 - Microservices Architecture - Course Intent.md>) · [Syllabus](<../Revision Library/Microservices Architecture/00.04 - Microservices Architecture - Syllabus.md>) · [Interview practice](<../Revision Library/Microservices Architecture/00.05 - Microservices Architecture - Interview Practice.md>)

## What the learner needs to do

Given an unfamiliar backend problem, ask which guarantee matters, choose a boundary, size the critical path, write the Java operation that enforces the guarantee and defend it when a worker pauses or traffic changes. The strongest answer connects all five steps to one request. Naming a saga or drawing a queue earns little evidence of that skill on its own.

The [earlier coverage review](<Microservices and Distributed Systems - Google SWE Coverage Review.md>) predates the new track. The eight modules now provide a coherent first pass. The final pass checks the transition from a named pattern to an unfamiliar prompt and from one successful call to a verified business effect. This is a review of the material. Learner readiness requires a fresh attempt.

## Final interview review

The [roadmap](<../Revision Library/Microservices Architecture/00.03 - Microservices Architecture - Overall Roadmap.md>) now connects each claim in a mock answer to a lab that can expose a mistaken assumption. The first four prompts cover ordering, rate limiting, asynchronous processing and indexing. Two additional accounts motivated different decisions.

| Candidate account | Reported theme | Original extension and assessment |
| --- | --- | --- |
| [L5 Bangalore](https://leetcode.com/discuss/post/6349651/Google-or-L5-or-Bangalore-or-Selected-or-Interview-Experience/) | Design a distributed cache for a particular workload | Practice 5 asks the candidate to count in-flight fills across instances and handle permission revocation during a shared fetch. Existing cache notes cover invalidation and eviction. |
| [L5 Bay Area](https://leetcode.com/discuss/post/2559774/Google-or-L5or-Bay-Area-or-Phone-Screen-and-Onsite/) | Extend a connectivity algorithm to distributed execution | Practice 6 asks for a proof that each worker can discard redundant edges, a bound on transferred records and a policy for incomplete inputs. Reuse the disjoint set and Kruskal notes for local code. |

The latest local verification ran the seven Java models and labs 1–4. Lab 2 now checks a committed database effect after broker redelivery. Lab 4 reads back the value and version after a rejected stale write. The unchanged PayU example compiled again. Its remote result below comes from the previous sandbox run. None of these checks measures a candidate's performance on a fresh prompt.

## What candidates reported

These first-person accounts are a small, self-selected sample. The L5 examples provide design practice for a Google backend or infrastructure target. They cannot establish question frequency, level requirements or a guaranteed round. The L4 account is a reason to keep coding practice in the route. The priorities below reflect how many course objectives a drill exercises.

| Public account | Reported task or feedback | Closest material | What a fresh attempt must add |
|---|---|---|---|
| [L5 India, 2024](https://leetcode.com/discuss/post/5885342/Google-L5-Interview-Experience-India-Offer/) | Order incoming video frames under concurrency. Separately, index a third-party feed. | 05.02 and 09.06, existing Search and Reindexing and Real-Time Feed designs | Establish when an earlier timestamp can no longer arrive. Bound buffering. For indexing, survive replay, corrections and a missing source interval. |
| [L5 image hosting](https://leetcode.com/discuss/post/5601424/Google-L5-Interview-Experience/) | Extend an image hosting design with inference. | 01.01 resizing exercise, 06.01 capacity and the existing File Synchronization design | Separate upload latency from inference throughput. Reprocess after a model change without publishing stale results. |
| [L5 Bangalore, 2025 onsite](https://leetcode.com/discuss/post/7610148/google-l5-interview-experience-onsite-ba-mk1z/) | Time-window logging and a news summary service with duplicate coverage across publishers. | 06.03 and 09.03 quota, 04.03 inbox and 05.02 projections | Clarify immediate versus delayed output. Distinguish redelivery from two distinct records about one story. |
| [L4 India, 2025 post](https://leetcode.com/discuss/post/7164554/) | Candidate reports feedback about missed test cases. | Java coding mock and roadmap review | State boundary cases and a counterexample before coding. Trace them after changing a constraint. |

Use [Google SRE’s design exercise](https://sre.google/workbook/non-abstract-design/) for the method of quantifying trade-offs. It is an engineering reference. The specific numbers, follow-ups and scoring suggestions in the practice page are original exercises.

## Evidence from the generated notes

I reviewed the five opening pages, eight overviews, 24 units and seven syllabus briefs. Counts describe the baseline before adding the practice page. The roadmap's staged export exercise is the closest model for future cases. It withholds a comparison, changes a constraint and ties the failure to capacity. Keep it.

| Priority | Finding | Change and evidence of completion |
|---|---|---|
| First | All seven cases stop at briefs and folded checks. The two Java blocks are the upload policy in Start Here and the state display in 01.02. Neither implements a case's requested method end to end. | Work 09.02, 09.03 and 09.01 first. Each needs a labeled request path, sizing, guarded Java operation, normal and interrupted histories, replay result, and a statement of what the model cannot prove. |
| First | Units often supply the mechanism in the title and the same Booking example supplies the owner. This makes recall easier than choosing a design from a vague prompt. | Start with the linked practice page. Require two clarifications, a simpler option and one condition for changing it before opening the comparison. |
| First | 02.01 offers short and durable contracts. The 02.02 cancellation answer leaves the replay response ambiguous. 02.03 lists mixed versions without filling the syllabus matrix. | For durable admission, replay the saved 202 even after completion. Read the final state through GET. Fill all four caller/server cells for a new field and replay an unknown enum after rollback. |
| Next | 03.02 leaves retry multiplication implicit. 04.02 describes both saga styles without tracing both. 04.03 omits the polling versus change data capture decision. | Show that one retry each at two layers can produce four downstream attempts. Draw both cancellation races. Compare polling lag and locking with change-stream checkpoint recovery. |
| Next | 05.01 links CQRS without explaining independent read and write models. 05.02 lacks a way to distinguish quiet sources from stalled consumers. 06.01 estimates steady concurrency using offered load above surviving capacity. | Explain CQRS with one store first. Add a source heartbeat and applied watermark. At 200 ms mean residence, 840 is the demand estimate at 4,200/s. At 4,000/s sustained completions the equivalent is 800 with the same residence assumption. An indefinitely growing queue has no steady state. |
| Next | 06.03 suggests waiting for grant expiry. Expiry alone cannot reveal how much was already spent. 07.02 leaves a race between comparison and fencing. | Reassign only proven unspent rights after fencing. After fencing the old writer capture the final committed position and verify catch-up before opening the new writer. Account for provider requests already sent. |
| Later | 07.03 names a canary without a worked stop rule or blue-green comparison. 08.02–08.03 lack worked burn rate, regional evacuation and recovery objectives. | For 99.9% success and 1% bad operations the burn rate is 10×. Specify sample size and duration. Compare traffic reversal with state reversal. State how much data loss and downtime are tolerable before moving traffic. |

## Changes made during review

The reading index opens a six-question practice route. Units 02.02, 06.01, 06.03 and 07.02 clarify receipt replay, steady-state capacity, prior quota spending and the final write before cutover. The second pass adds the mixed-version matrix (02.03), retry multiplication (03.02), both saga histories and relay choices (04.02–03), CQRS and freshness evidence (05.01), rollout gates (07.03), burn rate and evacuation (08.02–03).

The [worked designs](<../Revision Library/Microservices Architecture/09 Worked Designs/09.00 - Microservices Architecture - Worked Designs.md>) now cover all seven briefs. Run [Invoke-MicroservicesExample.ps1](Invoke-MicroservicesExample.ps1) with PowerShell and Java 21. Pass -Case 2 for the scheduler or omit the parameter for all seven. It runs the exact Java blocks from the notes. Compare the output with each trace. The models exercise local transitions and simulated interruptions. Real storage durability, cross-process contention and provider behavior still require integration evidence.

## Final review of the worked examples

The second review exercised each Java block through the runner. The following observations distinguish a successful demonstration from a program that merely exits cleanly.

| Case | Evidence in the revised example |
| --- | --- |
| Paid booking | A stale dispatcher cannot reserve the release. A simulated provider accepts it once. A lookup resolves UNKNOWN to RELEASED while Booking remains FAILED. |
| Scheduler | A second worker cannot take over early. Expiry rejects completion even before reassignment. The destination retains one acceptance after takeover. |
| Quota | Both worker exceptions propagate to the caller. One winner spends the final unit. A stale request and a retained receipt leave the next window at 600 units. |
| Configuration | Restart after staging still serves 44. A separate backup restored under minimum 45 is blocked. Recovery activates 47. |
| Key-value store | A changed payload under a saved ID fails. The original retry returns version 8 while current state remains at 9. |
| Delivery | The same event can apply independently in two subscriptions. The replacement worker repairs the blocked account in sequence. |
| Observability | A changed outcome conflicts. A completion at second 60 belongs to the next window. Late delivery leaves the closed report unchanged. |

The seven models assume trusted inputs at the illustrated boundary. Follow them with the [Java integration labs](<../Revision Library/Microservices Architecture/10 Java Integration Labs/10.00 - Microservices Architecture - Java Integration Labs.md>). The [runner](microservices-labs/Run.ps1) compiles each lab directly from its note. Java 21 and Maven runs with dependency resolution enabled and offline both produced these observations.

| Worked design | Integration evidence | Remaining limit |
| --- | --- | --- |
| 09.03 quota | Two H2 JDBC sessions contend for one unit. After a lock timeout, the retry updates zero rows after commit and one after rollback. Each reopened database contains one receipt. | One database engine and isolation level, with both sessions in one JVM. |
| 09.06 message delivery | ActiveMQ Classic recovers a persistent send after an abrupt JVM halt. A rolled-back receive delivers the same message again. The first receive commits a JDBC credit before JMS rollback. After redelivery the third JVM sees one credit of ten units and one inbox row, with no message during the bounded wait. | Single KahaDB journal on surviving storage. No replicated failover or power-loss claim. |
| 09.01 booking | A loopback HTTP provider accepts a release and truncates the receipt. The client recovers the outcome by lookup. Replay returns the original receipt, a changed authorization returns 409 and one effect remains. | The provider contract is simulated. Its in-memory record lives only for the run. |
| 09.05 conditional writes | [Replicated failover](<../Revision Library/Microservices Architecture/10 Java Integration Labs/10.04 - Microservices Architecture - Replicated Failover.md>) stopped the elected ZooKeeper process. Another peer recovered A at version 0, committed B at version 1 and rejected a stale write. | Three processes on one machine. The client explicitly opens a new session. |
| 09.01 payment boundary | [Payment sandbox](<../Revision Library/Microservices Architecture/10 Java Integration Labs/10.05 - Microservices Architecture - Payment Sandbox.md>) matched a PayU test order to the local reference, POS, amount and currency. The provider returned NEW and then CANCELED after cancellation. | An unpaid sandbox checkout. Authorization, settlement, refunds and live credentials remain outside this exercise. |

The default runner executes labs 1–4 locally. Lab 5 requires an explicit online run with -Lab 5. The remote exercise verifies provider-owned state while lab 3 retains deterministic control over failure timing.

## Evidence to look for when reviewing an attempt

| Brief | Reuse | Decision to demonstrate |
|---|---|---|
| 09.01 paid booking | Architecture Boundaries and Seat Reservation in Java | Replay through the retired writer after expiry. Show one release intent and unresolved provider status after a lost reply. |
| 09.02 scheduler | Distributed Systems leases and recovery | Two workers, a controllable clock and a fake recipient. Reject stale completion and show one accepted launch. |
| 09.03 quota | 06.03 and local rate limiting | Two sessions compete for the last unit. Route the lost reply through another region without a second spend. |
| 09.04 configuration | Start Here | Restore an older disk image. Identify the trusted minimum revision outside that image and the readiness decision. |
| 09.05 key-value | Shard Placement and Handoff | Transfer retained results with the range. Return saved version 8 while the live value is at 9. |
| 09.06 delivery | Kafka and Messaging Choices | Recover 41 before 42, keep another account live and explain the durable checkpoint when history expires. |
| 09.07 observability | Measuring What Users Experience | Close a bounded window, account for late reports and expose missing coverage independently of sampled traces. |

For a coding-focused loop, start with ordered frames and logging alongside the existing Java mock. For a design-focused loop, start with the image and indexing prompts, then scheduler and quota. Revisit only the units where an answer needed a hint. A second independent solution to a changed prompt is stronger evidence than a reread.
