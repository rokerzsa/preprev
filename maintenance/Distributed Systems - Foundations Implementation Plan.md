# Distributed Systems · Foundations implementation plan

[Foundations and algorithm review](<Distributed Systems - Foundations and Algorithm Review.md>) · [Worked examples](<Distributed Systems - Clocks, Locks and Shared Memory.md>) · [Resolution report](<Distributed Systems - Foundations Resolution Report.md>) · [Original six modules](<../Revision Library/Distributed Systems/syllabus.md>) · [Earlier course review](<Distributed Systems - Course Intent Review.md>)

**Status — complete.** All 35 page tasks and the Phase 8 checks are complete. The linked resolution report records the changes, verification results, and remaining SNS source clarification.

**Start with 01.01.** Draw two workers trying to take the last slot. Use that failure to motivate clocks and locks in Module 1. Return to it in Module 4 to separate who can act, what they can see and whether the whole reservation is atomic.

| Order | Work | Evidence to retain |
| --- | --- | --- |
| 1 | [Models, clocks and mutual exclusion](#phase-1-system-characterization-and-mutual-exclusion) | One event history with two clocks, two peer algorithms on the same requests and a delayed write |
| 2 | [Deadlocks and agreement](#phase-2-deadlocks-and-agreement) | Corrected wait graphs and an election that protects a committed decision |
| 3 | [Remote calls and group delivery](#phase-3-objects-and-remote-invocation) | Six timed call schedules and a retry with one business effect |
| 4 | [Transactions, recovery and shared memory](#phase-4-transactions-shared-memory-and-corba) | A lock schedule, a failover timeline, a page ownership trace and three readers |
| 5 | [Files and names](#phase-5-file-and-name-services) | One file history across caches, two replicas, an offline edit and a change of owner |
| 6 | [Scheduling and load balancing](#phase-6-scheduling-and-load-balancing) | A resource budget and two different outcomes for excess demand |
| 7 | [Course pages and navigation](#phase-7-course-pages-assessment-and-navigation) | A complete reading path and a diagnosis exercise that withholds the cause |
| 8 | [Verification and resolution report](#phase-8-verification-and-issue-resolution-report) | Evidence for all 35 pages and an explicit list of any open findings |

Phases 1–6 follow the syllabus. In each phase, revise the three core lessons first, then the applied material and the overview checkpoint. The overview remains first in the reading order. Phases 7–8 are editorial work. Keep the supplied syllabus, filenames, six overviews, 18 core lessons and five optional lessons in place.

At the end of each phase, record the revised headings, the result of the paper check and any open questions using the report format in Phase 8. Fix incorrect answers before building on them. An unresolved source question such as SNS can stay open while unrelated work proceeds.

## How to revise an algorithm

1. **Name the problem and the promise.** Define the terms before the diagram. State what the service must protect, what can fail and what each participant knows.
2. **Make the simplest rule fail.** Use two or three participants. Draw the state just before the wrong result. Ask the reader to predict the next step.
3. **Derive the repair.** Identify the missing information or permission. Add the smallest necessary state and messages. Replay the same inputs, changing one assumption at a time.
4. **Count the cost.** Label the interval and units. Show how extra participants, delay, copies or retries affect latency, throughput or safety. Show which designs are alternatives. Use the companion’s dated publications for historical order and the failing example for teaching order.
5. **Test transfer.** Remove one rule or change one failure. Leave a difficult question before the answer. The answer should name the broken guarantee, show the decisive step and explain the cost of the repair.

Use the [worked companion](<Distributed Systems - Clocks, Locks and Shared Memory.md>) as source material. Move the relevant example, assumptions, diagrams and supporting references into each lesson so readers can study entirely on paper. Replace the weaker passage where the new trace teaches the same point. Keep diagrams legible in print and answers coverable. Keep proof details, framework setup and algorithm catalogs outside the core. Use networking, storage and scheduling details when they explain observed behavior.

## Phase 1. System characterization and mutual exclusion

**Build from one machine to three.** Use the companion's opening race and sections 1–3. Keep the clock and lock histories distinct so each algorithm comparison uses a fixed set of events.

- [x] [01.01 · System models and partial failure](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.01 - Distributed Systems - System Models and Partial Failure.md>) — Define tenant, invariant, atomic reservation and local mutex. Draw one shared lock, then two independent locks. Retain the 7-of-10 permit example. Contrast known timing bounds, no known bound and eventual bounds. Show delay, isolation and crash producing the same missing heartbeat. Identify which state survives restart.
- [x] [01.02 · Logical time and causal order](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.02 - Distributed Systems - Logical Time and Causal Order.md>) — Divide the existing unit into three short exercises. Retain the four cuts and add the steps that construct a snapshot.
  1. **Physical time.** Separate elapsed time, offset, drift and uncertainty. Use the four readings 100, 114, 116 and 122 ms. Add one bounded-uncertainty example from Spanner. Show how symmetric paths suggest +4 ms and a 14/6 ms split permits zero offset.
  2. **Event order.** Draw arrows first. Break local counters, derive maximum-plus-one and fill scalar and vector columns for the same seven events. End at scalar 6 and vector [2,3,2]. Find a smaller scalar on a concurrent branch. Explain [2,2] for a separate send versus [1,2] for an unchanged object stamp. Hold a reply until its missing post is delivered. Count vector bytes as membership grows.
  3. **Global state.** Define a consistent cut. Exclude a receipt with no send. Follow both Chandy–Lamport markers on ordered channels and locate job J in flight. Follow a three-worker completion acknowledgement back to the root. Delay the last acknowledgement and ask who can declare termination.
- [x] [01.03 · Mutual exclusion, tokens and leases](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.03 - Distributed Systems - Mutual Exclusion, Tokens and Leases.md>) — Compare a coordinator, Lamport's ordered queues and Ricart–Agrawala using concurrent A and B and idle C. Trace request, reply, entry and release. Show the missing peer and the unsafe shortcut of counting oneself plus C. Delay a unique token, show why replacing it can create two owners, then contrast it with a timed lease. Delay grant 41 until after 42, then vary whether storage has installed 42. Explain safety, progress and starvation separately.
  - Count six versus four messages per completed peer entry with three participants. Report token hops, acquisition time, handoff delay and throughput separately. Show how extending a critical section from 5 to 50 ms changes the ideal limit from 200 to 20 entries/s.
- [x] [01.04 · Applied measurement](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.04 - Distributed Systems - Measuring What Users Experience.md>) — Keep percentile, error-budget and critical-path calculations here. Move prerequisite vocabulary to 01.01. Show how aggregate success can hide a tenant whose calls never reach the server.
- [x] [01.00 · Overview and checkpoint](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.00 - Distributed Systems - System Characterization and Mutual Exclusion.md>) — Ask the reader to distinguish crash from delay, draw the grant service and enforcing host separately, and request missing client-side evidence. Add the idle-C shortcut as a second challenge.

**Check before moving on.** Cover the answers. A reader should be able to identify a pair of concurrent events, the channel containing J, why C can reply to both contenders and precisely when storage rejects 41. For each answer, require the message or stored state that proves it.

## Phase 2. Deadlocks and agreement

**Build on the waits and permissions in Phase 1.** Distinguish a task waiting for another task from a replica waiting for enough votes.

- [x] [02.01 · Resource and communication deadlocks](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.01 - Distributed Systems - Resource and Communication Deadlocks.md>) — Draw A waiting for B and C, B waiting for A. Erase A→C in both graphs when C replies. Under OR, A can proceed. Under AND, A still needs B. Retain the worker pool and contrast prevention, avoidance, detection and recovery. Add two readers upgrading one shared lock to exclusive access.
- [x] [02.02 · Distributed deadlock detection](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.02 - Distributed Systems - Distributed Deadlock Detection.md>) — Run the central detector, path-pushing and edge-chasing on the same live cycle. Then show two false alarms separately. T1#4→T2#8 and T2#9→T1#5 are disconnected until attempt IDs are dropped. With stable IDs, end A→B at time 2, start B→A at 3 and deliver the deletion at 6 after the new report at 5. Require evidence that both waits coexist before selecting a victim.
- [x] [02.03 · Agreement, elections and quorums](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.03 - Distributed Systems - Agreement, Elections and Quorums.md>) — Apply two reservations in opposite orders and compare winners. Derive the need for deterministic replicas and an agreed command order. Define votes, terms, commit and application. Keep the stale-candidate trace. Add a 2–2 split, a later election, and logs ending at (term 5, index 7) versus (term 4, index 9). Challenge a read on an isolated former leader. Keep contradictory senders as a short fault-model boundary.
- [x] [02.00 · Overview and checkpoint](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.00 - Distributed Systems - Deadlocks and Agreement.md>) — Give two services low CPU and zero commits. Request predictions before revealing a wait graph or the full five-voter split {A,B}, {C,D}, {E}. Ask what observing only {A,B} leaves unknown.

**Check before moving on.** The answer must distinguish a real cycle, both false alarms and the absence of a majority. It must rank log freshness by last term before index and explain why aborting a transaction cannot restore a voting majority.

## Phase 3. Objects and remote invocation

**Follow one action through many calls.** Reuse Phase 1 for causal delivery and Phase 2 for sequencer failure. Label user actions, logical calls, attempts, messages and durable effects separately.

- [x] [03.01 · Remote objects and RPC](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.01 - Distributed Systems - Remote Objects and RPC.md>) — Retain the proxy, copy versus reference and Java RMI walkthrough. Define fan-out, fan-in and waiting before the first timeline. Draw when a client releases an outstanding-call slot and when a server releases a worker. Replace the ambiguous 50-call comparison with the six rows below.
- [x] [03.02 · Timeouts and safe retries](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.02 - Distributed Systems - Timeouts and Safe Retries.md>) — Keep the three indistinguishable timeout histories. With 120 ms remaining, neither a 150 ms retry nor a 130 ms lookup fits. Give a pending outcome and reconcile by original operation ID. Contrast a retry with an identical new purchase. Require the destination to couple the deduplication record and effect.
- [x] [03.03 · Messages, events and groups](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.03 - Distributed Systems - Messages, Events and Group Communication.md>) — Define producer, consumer, queue, log, partition and offset. Identify membership and delivery promises before ordering. Buffer 9 until 8, hold a reply for its post, then follow two receivers through a sequencer failure after only one sees position 8. Delay business version 8 until after 9 on one partition. Retain the version guard, outbox, acknowledgement, replay and backlog cases.
- [x] [03.04 · Applied queues and tail latency](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.04 - Distributed Systems - Queues and Tail Latency.md>) — Keep the 100-way example, correlated delays and hedge budget optional. Check that the core ten-call calculation requires no definitions from here.
- [x] [03.00 · Overview and checkpoint](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.00 - Distributed Systems - Objects and Remote Invocation.md>) — Cover the completed upload ledger columns. Ask for attempts, initial deadline risk and duplicate prevention when ten parallel calls are required and exactly one call is retried once. Require a measurement that distinguishes a client limit from a server queue.

**Timing check.** Assume 6 ms each way, 1 ms execution per item, 50 items, no payload costs and full overlap where permitted. Measure launch to last reply.

| Schedule | Expected time |
| --- | --- |
| One outstanding call at a time | 50 × 13 = 650 ms |
| All 50 launched together, 50 workers | 6 + 1 + 6 = 13 ms |
| All 50 launched together, 10 workers | 6 + 5 + 6 = 17 ms |
| Ten calls outstanding at most, plenty of workers | 5 × 13 = 65 ms |
| One batch, serial execution | 12 + 50 = 62 ms |
| One batch, 10 workers | 12 + 5 = 17 ms |

**Check before moving on.** Both 17 ms cases need different call counts. Five waves of client launches explain 65 ms. The ten-call exercise must yield 11 attempts and about 9.56% probability of an initial miss under independent 99% on-time calls. The chance of success after retry needs more information.

## Phase 4. Transactions, shared memory and CORBA

**Revisit the last slot.** Connect the waits in 02.01, the election in 02.03 and the lost reply in 03.02. Use sections 4–6 of the companion. Keep the CORBA service map as the opening context.

- [x] [04.01 · Transactions and concurrent writes](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.01 - Distributed Systems - Transactions and Concurrent Writes.md>) — Compare a version-checked debit with shared and exclusive row locks. Draw the upgrade deadlock, abort one attempt and retry from fresh state. Repeat with exclusive access from the start. Show the two phases of locking and a two-row deadlock despite them. Use multiversion concurrency control to compare a second ordinary read under statement and transaction snapshots. Keep the on-duty write skew and test both serial orders. Keep nested transactions short.
- [x] [04.02 · Commit and crash recovery](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.02 - Distributed Systems - Commit and Crash Recovery.md>) — Retain the log, checkpoint and five-event vocabulary. Add B's own commit knowledge to the entry-89 table. Fail A before B learns the commit. Run a delivered reply and a lost reply with identical replica state. Distinguish election freshness from log matching. Trace a current-term commit, quorum confirmation for the read, safe read position and local application. End with one brief two-phase commit fork, durable COMMIT after prepare versus abort before all yes votes.
- [x] [04.03 · Shared memory and consistency](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.03 - Distributed Systems - Shared Memory and Consistency Models.md>) — Put page ownership before reader guarantees. Give each of the following a separate diagram or table.
  1. **Who has the bytes?** Compare message passing, a replicated API and a shared address space. Track directory, faults and shared, exclusive and invalid page states. Delay the invalidation, then delay just its acknowledgement. After A writes 8, show B fetching 8 on a read fault. Contrast update and invalidation. Use Li and Hudak for the ownership example.
  2. **What did exclusivity buy?** Let A and B read 7, then store 8 in turn. Ask why the second increment was lost. Contrast true contention and false sharing. Calculate traffic for 4 KiB pages carrying eight-byte changes. Connect vector timestamps, release, acquire and delayed transfer of changes in TreadMarks.
  3. **What does each reader observe?** Use separate post and reply writes. Give Alice, Cara and Dev different sessions or observations. Test read-your-writes, eventual, causal and linearizable behavior. Restore the initial 7 before the single-register write of 8. Keep the data/flag puzzle, impossible overlapping reads and a separate two-key transaction to compare sequential consistency, linearizability and serializability.
- [x] [04.00 · Overview and checkpoint](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.00 - Distributed Systems - Transactions, Shared Memory and CORBA.md>) — Keep printing as a short irreversible-effect example. Make the main problem a write followed by leadership loss and a stale read. Ask which state survives, who may serve, which caller can retry and which guard prevents a duplicate.

**Check before moving on.** B can have durable 89, known committed 88 and applied 88. The answer must identify what changes for the caller when the reply is lost. It must also explain why two exclusive stores can leave 8 instead of 9, and how row locking, page ownership, two-phase commit and consensus protect different decisions.

## Phase 5. File and name services

**Follow one manifest.** Carry its identity, version, location and owner through the module. Use Phase 4 for freshness and Phase 1 for fencing. Label the combined history as a teaching example.

- [x] [05.01 · File services and metadata](<../Revision Library/Distributed Systems/05 File and Name Services/05.01 - Distributed Systems - File Services and Metadata.md>) — Define partition, replica and owner before comparing hot keys and partitions. Pair the NFSv3 handle read with an unstable write, restart and changed verifier at COMMIT. Show why the client retains bytes for a rewrite. For the object upload, interleave cleanup with delayed publication. Allow one atomic transition from STAGED to PUBLISHED or ABANDONED. Reclaim only unreferenced abandoned bytes. Keep this exercise separate from the S3 incident.
- [x] [05.02 · Caching, replication and disconnected work](<../Revision Library/Distributed Systems/05 File and Name Services/05.02 - Distributed Systems - Caching, Replication and Disconnected Work.md>) — Draw server A, server B and laptop columns together. Begin at v7. A publishes v8 while B lags. The laptop misses invalidation and edits the same line offline. Reconnect through B, revalidate against the authority, reject the stale conditional write and preserve both edits. Keep the hit-rate calculation and contrast AFS callbacks with Coda reintegration.
- [x] [05.03 · Names and stale routes](<../Revision Library/Distributed Systems/05 File and Name Services/05.03 - Distributed Systems - Name Services and Stale Routes.md>) — Compare iterative and recursive resolution, an authoritative Y, a cached X and a live connection to X. Restore the direct DynamoDB report in the lesson. Trace where a delayed plan must be checked. Verify the SNS model against a source that specifies its rules. If unavailable, label the existing exercise generic, qualify the corresponding 00.04 entry and leave exact SNS coverage open in the report.
- [x] [05.04 · Applied shard placement and handoff](<../Revision Library/Distributed Systems/05 File and Name Services/05.04 - Distributed Systems - Shard Placement and Handoff.md>) — Move the manifest through an epoch change before switching to devices. Require replay of updates and deletes through the final accepted position, then reject the former owner's writes. Keep the catch-up calculation. Correct the global query so B's candidates belong to IDs 50–99 under the illustrated ranges.
- [x] [05.00 · Overview and checkpoint](<../Revision Library/Distributed Systems/05 File and Name Services/05.00 - Distributed Systems - File and Name Services.md>) — Draw service → endpoint beside path → identity → version → bytes. Rotate an endpoint, then rename a file with an open handle. For a working listing and failed downloads, ask for evidence at each layer. Include the minimal catch-up condition here so the optional shard exercise can stay optional.

**Check before moving on.** A laptop matching B at v7 cannot safely overwrite A's v8. The learner must identify the missing evidence of freshness, protect the only offline copy and explain why a fresh name lookup alone cannot authorize a write.

## Phase 6. Scheduling and load balancing

**Track what actually consumes capacity.** Reuse the attempts from Phase 3 and the distinction between a current owner and a stale route from Phase 5.

- [x] [06.01 · Scheduling and placement](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.01 - Distributed Systems - Scheduling and Placement Policies.md>) — Keep the placement break-even calculation. Label transfer, selection, location and information policies on two versions of one burst. Ten senders each send two jobs to B's two available slots, leaving 18 waiting there. Compare B pulling two jobs, possible idle time and ownership after a lost response. State where the other jobs wait.
- [x] [06.02 · Finding the bottleneck](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.02 - Distributed Systems - Finding the Bottleneck.md>) — Separate waiting time, worker occupancy and total buffer lifetime. At 480/s with 150 ms waiting and 50 ms active, a stable system would average 72 waiting and 24 executing. At 2 MB each, the required 192 MB exceeds 120 MB. Label this workload infeasible under that budget. Show the holding-time or population assumption needed to derive 300/s. Keep the separate network example.
- [x] [06.03 · Routing and scaling](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.03 - Distributed Systems - Routing and Scaling Workers.md>) — Move from equal costs to weights to active requests. Sample two eligible peers with eight and two active requests, then make the apparently idle one fail fast. Compare health and useful completions. Add 24 ready but only 18 serving. Check registration, routing and downstream queues before scaling again. Retain retry arithmetic and Slack's case.
- [x] [06.04 · Applied Kinesis case](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.04 - Distributed Systems - When Adding Servers Reduces Capacity.md>) — Present observed symptoms and ask for two competing explanations before introducing the illustrative thread limit. Keep the restart margin. Distinguish published evidence from invented numbers.
- [x] [06.05 · Applied overload controls](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.05 - Distributed Systems - Protecting an Overloaded Service.md>) — Keep the six controls and Google Cloud recovery case. With 600/s capacity, 550/s admitted including retries and 25/s reserved, allow at most 25 probes/s. Require a stop condition when queues grow or useful completions fall.
- [x] [06.00 · Overview and checkpoint](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.00 - Distributed Systems - Scheduling and Load Balancing.md>) — Route 1,200/s to survivors with limits of 300/s and 500/s. Compare refusing 400 interactive reads/s with deferring 400 durable jobs/s for 120 seconds. Add a retry change, a bounded first action, its cost and the evidence required to resume.

**Check before moving on.** Only the deferred branch accumulates 48,000 jobs. At 100/s spare capacity it takes 480 seconds to drain. Require a reason to stop scaling when six additional ready workers leave customer successes flat while downstream queues grow.

## Phase 7. Course pages, assessment and navigation

**Walk the course without optional lessons.** Use the six checkpoint questions from the review as variations on the existing module outcomes. Keep the original order and the public course free of maintenance links.

- [x] [00.00 · Reading index](<../Revision Library/Distributed Systems/00.00 - Distributed Systems - Reading Index.md>) — Reconcile titles, order and the 18 core plus five applied routes. In each final core lesson add a link to its own overview checkpoint alongside the existing onward route. Check both links after editing headings.
- [x] [00.01 · Start here](<../Revision Library/Distributed Systems/00.01 - Distributed Systems - Start Here.md>) — Pause the opening question while the manager is still silent. Reveal its return only after the prediction. Add a compact comparison of time, permission, visibility and durability.
- [x] [00.02 · Course intent](<../Revision Library/Distributed Systems/00.02 - Distributed Systems - Course Intent.md>) — Make the existing challenge skill assessable. Ask which specific rule was removed, what execution becomes possible and what the repair costs. Use the review's comparison table to distinguish clock and version, lease and operation ID, three kinds of snapshot, and locking, atomic commit and consensus.
- [x] [00.03 · Roadmap](<../Revision Library/Distributed Systems/00.03 - Distributed Systems - Overall Roadmap.md>) — Stage 1 shows only caller → application → database. Stage 2 introduces the retry and the queue before database execution. Give the 30-second interval in the question. In stage 3 compare retry limits and preserve uncertain writes. Prevent headings and diagrams from revealing later evidence too early.
- [x] [00.04 · Teaching syllabus](<../Revision Library/Distributed Systems/00.04 - Distributed Systems - Syllabus.md>) — Match each of the 18 demonstrations to a real exercise and each module exit to its overview. Reconcile the SNS wording with Phase 5. Leave the supplied syllabus untouched.
- [x] [00.05 · Incident review](<../Revision Library/Distributed Systems/00.05 - Distributed Systems - Incident Review.md>) — Ask how to distinguish delay in distributing a rollback from inability to apply it. Reveal Azure's loop after the question. Keep GitHub's management election distinct from copied data. Check the DynamoDB link here and in 05.03.

**Check before moving on.** Redo the roadmap from the prompts alone. At 1.2 million original operations/s and 25% with one retry, 1.5 million attempts/s arrive. At 1.3 million/s service, the queue grows by six million in 30 seconds. Holding these assumptions fixed, a 5% retry cap drains it in 150 seconds and suspending retries takes 60 seconds. The arithmetic explains sustained overload. The original trigger still needs evidence.

## Phase 8. Verification and issue-resolution report

Use the page number and heading to identify each change. Keep partial work visible. The following five findings were previously marked complete too early.

| Reopened finding | Evidence required to close it |
| --- | --- |
| 03.01 timing | Six actual schedules, the two slot lifetimes and a prompt distinguishing 17 ms from 65 ms |
| 04.03 reader guarantees | Two causally related writes, three named observers, a separate transaction history and an initialized register |
| 05.02 and 05.04 file history | Two server columns plus the laptop, missed invalidation, guarded reconciliation and the same manifest crossing an epoch |
| 03.00 and 04.00 assessments | Unanswered ten-call and replica-failover prompts, worked solutions and matching 00.04 outcomes |
| 00.01, 00.03, 00.05 and 06.04 diagnosis | Opening evidence that permits competing hypotheses, followed by a separate reveal and recovery check |

### Final checks

- [x] **Content.** Compare every finding in the foundations review with the corresponding learner section. Read each diagram in event order. Check initial states, assumptions, units, arrows, changed conditions, expected answers and examples identified for retention in the review.
- [x] **Assessment.** Cover the solutions and solve the six exits and the roadmap with only the facts given. If the facts allow two answers, require two possible histories and the missing observation. Record editorial verification separately from any future learner feedback.
- [x] **Evidence.** Check technical claims against the references in the review and companion. For incidents, link the first-party report near the claim and distinguish symptom, trigger, amplification, diagnosis, mitigation, recovery and announced follow-up. Mark gaps in the public record. Keep invented exercises clearly labeled.
- [x] **Navigation and rendering.** Check filenames, wiki links, headings, diagrams, answer callouts and core-only navigation in the vault. Follow the [website build instructions](<../website/README.md>) and run `npm run build` from `website` after the note edits. Inspect the rendered course route, checkpoint links, tables and answer visibility. Record any unavailable checks and their impact.
- [x] **Report.** Write `maintenance/Distributed Systems - Foundations Resolution Report.md`. Use one row per finding, splitting multi-part units where outcomes differ. Include the five reopened findings above, the six exit results, all 35 numbered pages, source uncertainties and build results. Link the report from this plan and the foundations review.

| Finding and page | Revised section | Evidence checked | Result | Remaining work |
| --- | --- | --- | --- | --- |
| 03.01 RPC timing | Client and server concurrency schedules | Recalculated all six results as 650, 13, 17, 65, 62 and 17 ms | Verified | None under the stated assumptions |

**Completion rule.** Mark a finding verified only when the promised example can be solved from the revised note and the answer has been checked. Use partial or open for unresolved items. Report exact totals and limitations, including any unverified SNS correspondence. A successful site build checks publication separately from the accuracy of the lessons.
