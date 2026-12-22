# Distributed Systems — Course intent review

> **Follow-up on the completion assessment.** The [foundations and algorithm review](<Distributed Systems - Foundations and Algorithm Review.md>) reopens several items in the implementation report below, including RPC timing, the three-reader consistency exercise and the two-replica file history. The [implementation plan](<Distributed Systems - Foundations Implementation Plan.md>) and [resolution report](<Distributed Systems - Foundations Resolution Report.md>) track the subsequent fixes. The status tables below describe the earlier pass.

**Recommendation. Keep the six modules and 18 core units. Revise how the learner moves from a worked example to an independent diagnosis.** The notes already teach many individual mechanisms well. The greatest risk is that someone can follow the explanation after seeing the cause, yet still be unable to choose the next measurement or intervention when a service slows down.

Reviewed the [supplied syllabus](<../Revision Library/Distributed Systems/syllabus.md>) and all 35 numbered notes, including six overviews, 18 core lessons, five applied examples and six course pages. I used the agreed goal of explaining, predicting and diagnosing cloud systems on paper. These are findings about the material. Learner performance has not been measured.

**Implementation status · 17 December 2026:** The fixes and course changes below have been applied in six phases. This report's diagnosis describes the reviewed draft before those edits; the issue-resolution report at the end maps every module, unit and course page to its completed change. The supplied syllabus file and six-module order remain intact.

## Original priority order

| Order | Work | Why it matters |
| --- | --- | --- |
| 1 | Clarify the broken election in 02.03 and the snapshot assumption in 04.01. | A reader could memorize a voting count or a lock as a complete safety argument. Each requires more conditions. |
| 2 | Bring one small example each from 01.04, 03.04, 05.04 and 06.05 into the core route. | A reader can follow every core Continue link while skipping the best examples of misleading metrics, fan-out, skew and retry amplification. |
| 3 | Strengthen 04.02 and 05.01–05.03 with one write followed through a crash, a move and a stale read. | The present lessons distribute the evidence across several different systems. A shared trace tests whether the learner can put it back together. |
| 4 | Turn the six existing checkpoints into decisions with evidence revealed in stages. Finish with the mixed exercise below. | This tests diagnosis, a safe first intervention and proof of recovery in the presence of uncertainty. |

**Preserve and strengthen** the worked arithmetic, lost-reply histories, stale-owner trace, phantom deadlock, write skew, impossible read order and the Kinesis pause. Existing diagrams and answer callouts were retained, revised and extended; their count does not establish independent recall.

**Make room** by reusing a shared file example in Module 5, moving the hot-key and retry examples into the core route, shortening repeated RPC and DNS introductions, and reducing the CORBA service catalog to a short responsibility map. Keep RMI and CORBA as conceptual walkthroughs, all four scheduling policies, and two-phase commit as a short extension. No programming labs, formal proofs or compulsory incident per unit were added.

## How to read the findings

Each heading links to the reviewed note. L numbers locate the relevant section in the pre-edit copy. **Clarify** addresses a risk of misleading reasoning. **Deepen** fills a missing step. **Promote** moves a small example into the core path. **Refine** preserves the main explanation and improves the test. The resolution section at the end records what changed. All invented workloads remain illustrative.

## 01 · System Characterization & Mutual Exclusion

The quota and delayed-owner examples give a strong foundation. Make the cost of coordination visible before adding more algorithms.

### [01.00 · System Characterization and Mutual Exclusion](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.00 - Distributed Systems - System Characterization and Mutual Exclusion.md>)

**Refine · L21.** The host checkpoint asks about clocks and grants. Its answer jumps straight to an authority.

Draw two managers and one host. Mark the invariant, who grants access and who actually rejects a stale launch. Keep the answer covered until the learner marks all three.

### [01.01 · System Models and Partial Failure](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.01 - Distributed Systems - System Models and Partial Failure.md>)

**Deepen · L43.** The ten-permit example makes local versus global state concrete. Its two equal allocations hide the cost of uneven demand.

Keep the split. Give A eight requests and B two. Calculate seven admissions, three refusals and three stranded permits. Reassign one permit during a partition and require proof that the old owner can no longer use it.

### [01.02 · Logical Time and Causal Order](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.02 - Distributed Systems - Logical Time and Causal Order.md>)

**Deepen · L52.** The logical counter trace works well. Snapshot and termination get one picture, while the assessed question tests only vector comparisons.

Reuse one send and receipt. Draw three cuts showing a message in transit, a completed transfer and an impossible receipt without a send. Ask which cut proves termination given no outside arrivals. Skip the full snapshot algorithm.

### [01.03 · Mutual Exclusion, Tokens and Leases](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.03 - Distributed Systems - Mutual Exclusion, Tokens and Leases.md>)

**Deepen · L15.** The token and permission comparison counts messages, but the table mixes per-entry cost and waiting distance. The lease section correctly puts enforcement at storage.

For 3 and 101 peers, calculate 4 and 200 permission messages per entry. Then delay one reply. Distinguish total messages from elapsed time and explain why recreating a missing token from a timeout is dangerous. Keep the fencing trace.

### [01.04 · Measuring What Users Experience](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.04 - Distributed Systems - Measuring What Users Experience.md>)

**Promote · L49.** The tenant with 0% success behind 99.94% overall success is an excellent counterexample. The main path bypasses it.

Move this question and the definition of a user operation into 01.01. Leave percentile arithmetic here. Ask which of client probes, gateway counts and worker traces could expose a failure before arrival.

**Module exit test.** A coordinator pauses during reassignment. Draw the late message, show who rejects it and explain the utilization lost by the safer design.

## 02 · Deadlocks & Agreement

The detector coverage is sufficient. The harder skill is deciding whether work has stopped because it is blocked or because continuing would be unsafe.

### [02.00 · Deadlocks and Agreement](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.00 - Distributed Systems - Deadlocks and Agreement.md>)

**Refine · L18.** The five-voter split checks that a lost majority differs from a lock cycle. It supplies the diagnosis through the setup.

Give the same symptom twice, zero commits. Reveal a connected voting graph in one case and a wait graph in the other. Require the learner to request evidence before recommending an abort or reconnection.

### [02.01 · Resource and Communication Deadlocks](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.01 - Distributed Systems - Resource and Communication Deadlocks.md>)

**Deepen · L21.** The AND versus OR distinction is correct but the diagram only shows the simple two-lock cycle. The exhausted worker pool is worth keeping.

Draw A waiting for either B or C, B waiting for A and C running independently. Change only the word “either” to “both.” Have the learner trace which event releases the wait. Keep avoidance to one permit example.

### [02.02 · Distributed Deadlock Detection](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.02 - Distributed Systems - Distributed Deadlock Detection.md>)

**Refine · L40.** One graph supports all three detectors and the phantom cycle. The final drill switches to victim choice before testing the stale-edge diagnosis.

Replace one detector recap with a table of event time, report arrival and attempt ID. Deliver the deletion late. Require a check that the same blocking attempts still exist before abort. Avoid more detector variants.

### [02.03 · Agreement, Elections and Quorums](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.03 - Distributed Systems - Agreement, Elections and Quorums.md>)

**Clarify · L28.** The safe Raft trace is strong. The broken-rule example jumps from electing stale C to erasing X without showing the conflicting append. Linearizability first gets a full definition in 04.03. The drill title says two copies agree while B and C disagree.

Add a one-sentence read promise here. Under the deliberately broken voting rule let C win, then propose a different entry at position 8 with a matching prefix through 7. Mark the conflict and why the real vote rule prevents it. Rename the drill “Intersecting sets, different values” and define N, R and W. Keep Byzantine behavior to a boundary note.

**Module exit test.** Given no commits and low CPU, request the smallest evidence that separates a wait cycle from loss of quorum. State one unsafe intervention in each case.

## 03 · Objects & Remote Invocation

The remote failure material is strong. A reader still needs to connect a call graph to occupied slots, downstream demand and the chance of missing a deadline.

### [03.00 · Objects and Remote Invocation](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.00 - Distributed Systems - Objects and Remote Invocation.md>)

**Refine · L13.** The upload checkpoint combines storage, search and billing well. Its answer compresses three distinct outcomes.

Show a four-row ledger for upload acknowledgement, search visibility, thumbnail availability and charge. Ask which events may repeat and where a unique identity must be enforced. Reuse this ledger in 03.03.

### [03.01 · Remote Objects and RPC](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.01 - Distributed Systems - Remote Objects and RPC.md>)

**Deepen · L39.** The 650, 62 and 13 ms comparison makes network cost tangible. The parallel case assumes 50 free execution slots.

Keep the short RMI trace. Repeat with ten workers, simultaneous arrival, one shared 12 ms network round trip and five serial 1 ms execution waves. The ideal last reply is 17 ms. Ask how the answer changes if ten client connections each hold one call for the entire 13 ms. Five waves then take 65 ms.

### [03.02 · Timeouts and Safe Retries](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.02 - Distributed Systems - Timeouts and Safe Retries.md>)

**Deepen · L48.** The lost-reply histories and operation identity are among the best explanations. A remaining 120 ms is calculated but the reader never has to decide whether to retry.

Give the dependency a minimum useful duration of 150 ms. Decline the retry and look up the original operation when possible. Add a second attempt while the first still occupies a slot. Ask when cancellation actually frees capacity.

### [03.03 · Messages, Events and Group Communication](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.03 - Distributed Systems - Messages, Events and Group Communication.md>)

**Deepen · L7.** The worker crash and outbox are clear. Group membership, ordering and replay are compressed into definitions. The queue versus log distinction arrives after several new terms.

Draw two independent subscribers, one with two competing workers. Stop one subscriber, publish three versions and restore it. Compare replay from a retained offset with an expired event requiring a fresh snapshot. Remove repeated definitions of idempotency and point to 03.02.

### [03.04 · Queues and Tail Latency](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.04 - Distributed Systems - Queues and Tail Latency.md>)

**Promote · L37.** The 100-way fan-out and correlated slowdown counterexample teach one of the course’s most important scale effects. The core RPC path can skip both.

Move a ten-call example to 03.01. Keep the 100-call variant and hedge budget here. Ask for the change in downstream attempts and the evidence needed to assume independence. Move the pagination puzzle to 05.04 if space is tight.

**Module exit test.** One user action becomes 20 parallel calls and a retry. Count attempts, estimate tail risk under explicit assumptions and protect the effect from duplication.

## 04 · Transactions, Shared Memory & CORBA

Concurrency and recovery are both covered. The missing bridge is a single history showing what each participant can know at the same moment.

### [04.00 · Transactions, Shared Memory and CORBA](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.00 - Distributed Systems - Transactions, Shared Memory and CORBA.md>)

**Refine · L11.** The printer checkpoint exposes an irreversible side effect. CORBA receives a service catalog but little explanation of which services participate in one call.

Use the proxy diagram in 03.01 as the starting point. Trace name lookup, authorization, reservation and printing once. Reduce the remaining service list to a margin reference. Ask which result a rollback can actually undo.

### [04.01 · Transactions and Concurrent Writes](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.01 - Distributed Systems - Transactions and Concurrent Writes.md>)

**Clarify · L45.** The on-duty example exposes write skew. The answer says to lock a guard and recheck current state, but does not show how the losing transaction obtains a fresh view.

Draw two transactions that both took old snapshots. A lock alone may serialize access while a later read still uses an old snapshot. Give a concrete safe alternative, serializable execution with full retry on serialization failure. For a guard solution specify a shared write conflict with restart or a guaranteed fresh read after the guard. Keep nested transactions brief.

### [04.02 · Commit and Crash Recovery](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.02 - Distributed Systems - Commit and Crash Recovery.md>)

**Deepen · L33.** The acknowledgement table and 3/11/58 ms example are valuable. The key distinction between persistence, commit knowledge and application is spread across separate examples.

Carry entry 89 through one table with columns for durable position, known commit, applied position and reply received. Crash A before and after the reply. Ask which node can safely serve which read. Include one case where replication copies a mistaken delete and only an independent backup helps. Keep two-phase commit as a short extension.

### [04.03 · Shared Memory and Consistency Models](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.03 - Distributed Systems - Shared Memory and Consistency Models.md>)

**Deepen · L36.** The impossible overlapping read is excellent. The consistency table changes from one profile key to a dependent reply without drawing the dependency. DSM and replica histories compete for attention.

Keep one page-invalidation trace. Add a two-key post and reply timeline with three readers. Mark a permissible stale read, a violation of read-your-writes and a reply without its cause. Contrast one serializable transaction history with one linearizable key read.

**Module exit test.** A client times out after a remote flush. Mark durable, committed, applied and observed state separately. Choose a safe read and a safe retry.

## 05 · File & Name Services

The name, handle and data distinction works well. Keep following one file through an update, a disconnected edit and a change of owner.

### [05.00 · File and Name Services](<../Revision Library/Distributed Systems/05 File and Name Services/05.00 - Distributed Systems - File and Name Services.md>)

**Refine · L21.** The renamed-file checkpoint distinguishes an open handle from a reused name. The directory and service lookup boundaries deserve the same test.

Draw service name → endpoint separately from path → handle → data location. Change only the endpoint and then only the directory entry. Have the learner predict which existing clients need a fresh lookup.

### [05.01 · File Services and Metadata](<../Revision Library/Distributed Systems/05 File and Name Services/05.01 - Distributed Systems - File Services and Metadata.md>)

**Deepen · L60.** The NFS read and S3 recovery order are well chosen. Upload placement is introduced through a dependency table without tracing a partial upload.

Add a teaching diagram showing bytes written, metadata published and client reply. Crash between each pair. Identify orphaned bytes, an unknown outcome and the evidence for safe cleanup. Keep this model explicitly separate from the documented S3 incident. Trim repeated RPC and DNS definitions.

### [05.02 · Caching, Replication and Disconnected Work](<../Revision Library/Distributed Systems/05 File and Name Services/05.02 - Distributed Systems - Caching, Replication and Disconnected Work.md>)

**Deepen · L25.** AFS callbacks and Coda conflict handling give a useful comparison. Halfway through, a product catalog and checkout displace the file-service example. Replication is described mostly as a benefit.

Keep the numerical miss-rate and stale-refill exercises but use the same popular file. Draw two server replicas and one disconnected client. Show a missed callback, an offline edit and a conflicting server version. Require a decision about revalidation, merging or preserving both edits. Cut the unrelated checkout detour.

### [05.03 · Name Services and Stale Routes](<../Revision Library/Distributed Systems/05 File and Name Services/05.03 - Distributed Systems - Name Services and Stale Routes.md>)

**Deepen · L38.** The regional DNS race has a clear timeline. The lesson gives away the root cause before the three clues and ends at DNS repair. The SNS table is a generic model.

Move the clues before the reveal. Ask for an authoritative lookup, cached lookup and existing connection result. Then show one downstream effect from the AWS report, expired EC2 management leases and recovery work that timed out. Label the SNS table as a simplified exercise and source any SNS-specific claims.

### [05.04 · Shard Placement and Handoff](<../Revision Library/Distributed Systems/05 File and Name Services/05.04 - Distributed Systems - Shard Placement and Handoff.md>)

**Promote · L34.** Live migration correctly treats a late writer as dangerous. The trace assumes B can catch up. The opening asks about the global five newest readings but never works the merge.

Move hot key versus hot shard into 05.01. Here, give A 120 new writes/s and B 100 replayed writes/s. Lag grows by 20/s. Ask whether to pause, throttle or increase replay capacity before cutover. Finish the top-five query on two shards with a tie and a missing response.

**Module exit test.** A listing is current but the download fails for one region. Separate name resolution, metadata, stale cache and missing bytes with a discriminating observation for each.

## 06 · Scheduling & Load Balancing

This module comes closest to the intended level. The main remaining challenge is deciding what to do during an unfolding incident with limited evidence.

### [06.00 · Scheduling and Load Balancing](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.00 - Distributed Systems - Scheduling and Load Balancing.md>)

**Deepen · L17.** The zone-loss exercise gets the 200/s shortfall and 80 s drain right. It assumes perfectly interchangeable capacity and immediate recovery.

Give one survivor a cold cache and only 300/s usable capacity. With the other at 500/s, shed or defer 400/s. Ask when to admit work again using queue age, successful completions and error rate by zone.

### [06.01 · Scheduling and Placement Policies](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.01 - Distributed Systems - Scheduling and Placement Policies.md>)

**Refine · L34.** The 65 MB break-even point explicitly assumes serial transfer and waiting. The four scheduling policies and stale report drill are strong.

Change just one assumption. Dispatch takes 50 ms, then the 100 ms wait overlaps transfer, then execution takes 200 ms. The tie shifts to 75 MB. Ask which timestamps establish overlap. Keep sender versus receiver initiation short.

### [06.02 · Finding the Bottleneck](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.02 - Distributed Systems - Finding the Bottleneck.md>)

**Deepen · L27.** The CPU, disk and network ceilings and Little’s law are sound for the stated model. The slow-dependency example stops before overload causes memory pressure.

Give each in-flight request 2 MB of retained state. Moving from 24 to 96 requests would require 48 to 192 MB. With a 120 MB buffer budget, only 60 fit. Separate queued memory from active slots and require a measurable sign that would disprove CPU saturation.

### [06.03 · Routing and Scaling Workers](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.03 - Distributed Systems - Routing and Scaling Workers.md>)

**Deepen · L42.** The Slack case explains falling CPU and rising busy threads. The scaling drill assumes every added worker is immediately useful after startup. It lacks a decision about when to stop scaling.

Use a before/during/after chart of desired, started, ready and serving nodes. Compare blocked workers with a genuine CPU shortfall. Require a safe first action, one risk of that action and the metric needed to resume scaling. Remove the second generic scheduling definition.

### [06.04 · When Adding Servers Reduces Capacity](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.04 - Distributed Systems - When Adding Servers Reduces Capacity.md>)

**Refine · L46.** Kinesis is the best model for learning diagnosis. It pauses at a plausible but wrong memory hypothesis and separates invented thread limits from company observations.

Keep this structure and make the reason for a controlled restart testable. With 1,000 units/s capacity, 800 live and 25 per simultaneous warm-up, eight warm-ups leave no room. Ask what safety margin to reserve. Trim the second thread-ceiling exercise if needed.

### [06.05 · Protecting an Overloaded Service](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.05 - Distributed Systems - Protecting an Overloaded Service.md>)

**Promote · L38.** The retry loop, original traffic calculation and Google restart case connect directly to the stated goal. The control table gives names and limits but little practice choosing among them.

Move the 800 → 1,067 attempts/s example into 06.03. Keep the full controls here. Give a dependency 600/s of usable capacity and repeated timeouts. Ask which traffic to preserve, how to budget retries and how to ramp restart traffic. Replace one definition recap with a second overload caused by synchronized recovery.

**Module exit test.** Given changing arrival rates and ready capacity, compute the queue slope, choose the first control, state its cost and define when to relax it.

## 00 · Course pages and incident review

### [00.00 · Reading Index](<../Revision Library/Distributed Systems/00.00 - Distributed Systems - Reading Index.md>)

**Refine · L7.** The index distinguishes core from applied material clearly. Its shortest route misses four essential scale decisions.

Mark where the main route covers client measurement, fan-out, hot keys and retry amplification. Keep the longer applications optional.

### [00.01 · Start Here](<../Revision Library/Distributed Systems/00.01 - Distributed Systems - Start Here.md>)

**Refine · L20.** The one-sheet method is practical. Its opening lock scenario supplies the answer immediately.

Withhold the last event. Ask learners to draw the two possible outcomes before reading 01.03. Return to the same case at the end.

### [00.02 · Course Intent](<../Revision Library/Distributed Systems/00.02 - Distributed Systems - Course Intent.md>)

**Deepen · L7.** Define, trace, challenge, calculate and recover are excellent goals. Diagnosing from competing explanations deserves its own test.

Add a requirement to predict a signal for each of two hypotheses and state which observation would rule one out. Use that standard in every module checkpoint.

### [00.03 · Overall Roadmap](<../Revision Library/Distributed Systems/00.03 - Distributed Systems - Overall Roadmap.md>)

**Deepen · L29.** The symptom routes support revision. The export exercise combines duplicates and bytes but lacks evolving evidence and a recovery threshold.

Add the staged final exercise below. Hide later evidence and the answer. Let the learner change the diagnosis after each reveal.

### [00.04 · Syllabus](<../Revision Library/Distributed Systems/00.04 - Distributed Systems - Syllabus.md>)

**Refine · L7.** All six reference headings are in order and the practical cuts are reasonable. The listed demonstrations vary in difficulty.

Preserve all six modules. Add one observable outcome per module from the exit tests below. Link the CORBA map explicitly in the study order since it lives in the overview.

### [00.05 · Incident Review](<../Revision Library/Distributed Systems/00.05 - Distributed Systems - Incident Review.md>)

**Deepen · L77.** Azure and GitHub connect several mechanisms. The five other cases have retrieval links, but readers can see the cause before attempting a diagnosis.

Use the Kinesis pause for each case where evidence permits. Ask what happened first, what amplified it, what changed the diagnosis, what restored service and what remained unfinished. Separate proposed checks, reported actions and future work.

## Incident evidence and technical checks

These are targeted checks of material decisions. The review did not independently reproduce every incident or validate every external reference.

- **02.03** · Compare the log comparison and term rules with [Raft, sections 5.3 and 5.4](https://raft.github.io/raft.pdf). The existing successful trace is sound. The proposed conflicting append explains why the deliberately weakened rule fails.
- **04.01** · [PostgreSQL isolation](https://www.postgresql.org/docs/current/transaction-iso.html) and [row locking](https://www.postgresql.org/docs/current/explicit-locking.html) distinguish snapshot visibility from conflict handling. The existing phrase “recheck the current duty state” is essential. Show how the database can actually deliver that current view.
- **05.03** · [AWS's October 2025 report](https://aws.amazon.com/message/101925/) connects the DNS failure to expired management leases, overloaded recovery and delayed network configuration. Ask why running instances could remain healthy while new launches failed. This is a natural bridge to 01.03 and 06.05.
- **06.04** · [The Kinesis report](https://aws.amazon.com/message/11201/) records the initial memory hypothesis, the thread-limit finding and the cost of restarting too quickly. Preserve the pause before the finding.
- **06.05** · [Google Cloud's June 2025 report](https://status.cloud.google.com/incidents/ow5i3PPK96RduMcb1SsW) distinguishes isolating the bad code path from managing restart pressure. Use two recovery checks, fewer process crashes and restored successful customer requests. Label any candidate dashboard as a teaching proposal.
- **Other cases** · In 05.01 keep the S3 recovery order and ask which operation should return next. In 06.03 hide the Slack gateway diagnosis until the learner has explained falling CPU. In 00.05 ask why the Azure rollback did not reach looping processes and why GitHub could not discard either database history. Leave diagnostic details open wherever the reports stop.

## Final exercise specification · implemented in 00.03

The staged exercise now lives in [[../Revision Library/Distributed Systems/00.03 - Distributed Systems - Overall Roadmap.md|Overall Roadmap]]. It uses this invented workload after Module 6. Cover later stages with paper. A learner earns credit for changing a hypothesis when new evidence arrives.

### Stage 1 · Do we have enough evidence?

A service handles one million user operations/s. Demand grows 20%. The application fleet doubles. Latency and database timeouts rise while average application CPU falls.

**Ask** for two explanations and one observation that would weaken each. Draw the request path before choosing a fix.

**Answer guide.** A saturated database could leave application threads waiting. A network fault could also delay calls while database work stays low. Compare client-side wait, connection acquisition, database arrivals and execution time, network errors and completions by zone. More application servers can lower mean CPU simply by enlarging the denominator. CPU alone settles none of these hypotheses.

### Stage 2 · Reveal the load

Every operation makes one initial database request. One quarter add exactly one retry. Assume all attempts reach the same database, cost the same and keep consuming capacity after client timeout. It can complete 1.3 million attempts/s at most. There is no shedding or expiration in this arithmetic model.

**Ask** how fast unfinished work grows, whether retries alone explain the first slowdown, and whether expanding the application tier again would help.

**Answer guide.** The initial rate is 1.2 million/s. Retries add 300,000/s. The shortfall is 200,000/s at full capacity, so 30 seconds adds six million unfinished attempts. The figures explain sustained overload. They do not identify the initial trigger. Another application tier expansion cannot raise the fixed database ceiling.

### Stage 3 · Choose a recovery action

Suppose retries are limited to 5% of original operations while all original traffic continues. The database still finishes 1.3 million attempts/s. Assume every queued item remains useful for the calculation.

**Answer guide.** Demand becomes 1.26 million/s. Only 40,000/s remain for recovery. Six million queued attempts need 150 seconds to drain. With retries suspended, spare capacity becomes 100,000/s and drain time falls to 60 seconds. Suspending retries also costs some users successful recoveries from transient faults. In a real incident separate expired reads, uncertain writes and durable jobs before cancelling or replaying anything. Preserve operation IDs, reserve critical capacity and bound new work.

**Recovery gate.** Restore traffic in steps only after useful completions recover, the oldest useful item gets younger, error and tail latency targets hold across affected tenants and zones, and uncertain writes have a reconciliation path. Pause the ramp if queue growth returns. Revisit the original cause after stabilization.

## Acceptance criteria

Keep the six module boundaries. A learner should be able to draw each module's exit case from memory, predict the consequence of one changed assumption, name evidence against their first diagnosis, and explain what action is safe and how to verify it. The notes now state these outcomes and include staged worked cases. Learner performance on an unseen variant has not been measured.

## Issue-resolution report · all phases complete

**Scope:** all 35 numbered notes were checked against the original syllabus: six module overviews, 18 core lessons, five applied lessons and six course pages. Every actionable finding is closed, with updates in the affected notes and all six course pages. The original six-module order and boundaries are preserved. The supplied syllabus file was not edited.

### Phase completion

| Phase | Status | Resolution |
| --- | --- | --- |
| 1 · Clarify technical reasoning | Complete | Repaired the Raft lost-entry counterexample, write-skew snapshot explanation, stale deadlock evidence and no-commit diagnostic. Added the replicated-entry recovery boundary. |
| 2 · Deepen mechanisms and scale reasoning | Complete | Added asymmetric quota pressure, message-versus-wait cost, snapshot cuts, in-flight memory, RPC workers, queue recovery, commit/apply states, metadata publication, cache refill, shard lag, workload overlap and restart headroom. |
| 3 · Promote core examples | Complete | User-impact blind spots moved into 01.01; ten-call fan-out into 03.01; hot-key and hot-partition reasoning into 05.01; retry amplification into 06.03. The Reading Index and symptom routes now point there. |
| 4 · Reconstruct relevant incidents | Complete | S3, DynamoDB DNS, Slack, Kinesis, Google Cloud, Azure and GitHub cases now ask for predictions or diagnostic evidence before opening the reported sequence where appropriate. The DynamoDB case follows DNS failure into expired EC2 leases, recovery queue collapse and delayed network configuration. |
| 5 · Strengthen assessments and route | Complete | All six module overviews have evidence-led exit checks. The syllabus states a module outcome for each, Course Intent requires a falsifiable hypothesis, and the roadmap ends with a staged load and recovery exercise. |
| 6 · Report issue closure | Complete | This section maps the reviewed findings to their implemented resolution. |

### Resolution by module and unit

| Syllabus module | Overview and units | Applied lesson |
| --- | --- | --- |
| 01 · System Characterization & Mutual Exclusion | 01.00 now asks for evidence distinguishing a stopped manager from a broken link. 01.01 contrasts safe quota allocation with stranded capacity and promotes the 99.94% aggregate / 0% tenant example. 01.02 traces four snapshot cuts and termination. 01.03 separates total messages from elapsed wait and retains destination fencing. | 01.04 now concentrates on percentile, SLO and sample arithmetic; its user-impact blind spot is in 01.01. |
| 02 · Deadlocks & Agreement | 02.00 starts from the same no-commit symptom and asks for the communication and wait graphs. 02.01 works through either-versus-both waits. 02.02 identifies report time, arrival time and attempt identity before aborting. 02.03 shows how a stale candidate can erase acknowledged entry 8 and why Raft rejects its vote. | None in the reference route. |
| 03 · Objects & Remote Invocation | 03.00 separates upload acknowledgement, search visibility, thumbnail completion and billing. 03.01 compares batching and ten worker slots, then calculates ten-call tail probability. 03.02 uses the remaining deadline to skip a useless retry and query the original operation ID. 03.03 traces consumer groups, offsets, version ordering and the snapshot boundary after retention expires. | 03.04 retains the 100-call tail, hedge budget, correlated-delay warning and missing-shard pagination example. |
| 04 · Transactions, Shared Memory & CORBA | 04.00 now traces printer lookup, authorization, reservation and the irreversible print call. 04.01 explains why a lock does not refresh an old snapshot and requires a serializable retry or shared conflict with a fresh view. 04.02 follows entry 89 on a three-replica group through durable, commit, apply and lost-reply states. 04.03 distinguishes per-key linearizability, causal dependencies and one multi-key snapshot. | Cross-shard commit stays a short 2PC extension, as agreed. |
| 05 · File & Name Services | 05.00 adds a download diagnosis and safe version check. 05.01 stages upload bytes before metadata publication, explains orphan cleanup, and calculates hot-key versus hot-partition limits; the S3 timeline is answer-revealed. 05.02 uses one shared-file scenario for cache misses, stale refill and disconnected edits. 05.03 labels the SNS table as simplified and stages the DynamoDB endpoint and recovery sequence. | 05.04 calculates a growing replay lag and merges a tied top-five query; a missing shard prevents a complete result. |
| 06 · Scheduling & Load Balancing | 06.00 uses 300/s and 500/s surviving capacity, queue growth and a recovery gate. 06.01 makes wait/transfer overlap explicit and compares 65 MB with 75 MB under different assumptions. 06.02 calculates 192 MB versus a 120 MB in-flight budget and names evidence against CPU saturation. 06.03 separates desired, started, ready and serving, hides Slack's cause until diagnosis and carries the 800→1,067 retry example. | 06.04 retains the staged Kinesis finding and adds restart headroom. 06.05 focuses on controls, bounded useful work and Google's synchronized recovery overload. |

### Course pages and navigation

| Page | Resolution |
| --- | --- |
| 00.00 · Reading Index | Core routes identify where the user-operation, fan-out, hot-key and retry calculations now live. Applied notes remain clearly labeled. |
| 00.01 · Start Here | The stale-owner question asks for competing histories first and returns at course end. |
| 00.02 · Course Intent | Diagnosis now requires competing hypotheses, predicted signals and an observation that can falsify the first explanation. |
| 00.03 · Overall Roadmap | Symptom routes include hot keys and retries; the final exercise reveals evidence, load and recovery stages separately. |
| 00.04 · Syllabus | The six original module headings and unit order remain; each module has an observable exit outcome, and the CORBA map is in the study route. |
| 00.05 · Incident Review | Azure and GitHub timelines are covered until a learner makes a prediction. The comparison table is symptom-first and preserves reported actions separately from proposed checks. |

### Remaining limits

The course remains a paper revision set, not a formal protocol text or incident archive. Consensus is hand-traced without proofs; the 2PC topic remains an extension. Incident reports describe specific historical events, while diagnostic checks not in a report are labeled as proposed. The new exercises make the intended reasoning explicit, but they do not measure whether a learner can yet perform it independently.
