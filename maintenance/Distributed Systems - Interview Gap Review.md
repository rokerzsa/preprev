# Distributed Systems · Interview gap review

The [final unit-by-unit review](<Distributed Systems - Final Interview Review.md>) records the subsequent follow-up questions and checks across all six modules.

17 December 2026 · [Course intent](<../Revision Library/Distributed Systems/00.02 - Distributed Systems - Course Intent.md>) · [Original syllabus](<../Revision Library/Distributed Systems/syllabus.md>) · [Previous resolution report](<Distributed Systems - Foundations Resolution Report.md>)

## Resolution after the final review

The [interview practice page](<../Revision Library/Distributed Systems/00.06 - Distributed Systems - Interview Practice.md>) now gives four unfamiliar problems with concealed follow-ups and worked answers. Use it after the six modules. The earlier findings below describe the draft before these changes. Line numbers refer to that draft.

| Module | Change in the learner notes | Check to repeat |
| --- | --- | --- |
| 1 | [Local locks](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.01 - Distributed Systems - System Models and Partial Failure.md>), [clock and marker trace](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.02 - Distributed Systems - Logical Time and Causal Order.md>), [permission costs](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.03 - Distributed Systems - Mutual Exclusion, Tokens and Leases.md>) | Follow B's marker to A. J reaches B before A's marker. Count two coordinator messages to enter and three through release. |
| 2 | [Wait graph](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.01 - Distributed Systems - Resource and Communication Deadlocks.md>), [attempt lifetimes](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.02 - Distributed Systems - Distributed Deadlock Detection.md>), [election conditions](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.03 - Distributed Systems - Agreement, Elections and Quorums.md>) | After C replies, only the AND cycle remains. Test two durable copies with three voters, then five. |
| 3 | [Client and server slots](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.01 - Distributed Systems - Remote Objects and RPC.md>), [deadline](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.02 - Distributed Systems - Timeouts and Safe Retries.md>), [deletion replay](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.03 - Distributed Systems - Messages, Events and Group Communication.md>) | Derive 17 versus 65 ms. Refuse a 130 ms lookup with 120 ms remaining. Replay v8 after delete v9. |
| 4 | [Lock upgrade](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.01 - Distributed Systems - Transactions and Concurrent Writes.md>), [read barrier and commit](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.02 - Distributed Systems - Commit and Crash Recovery.md>), [page ownership](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.03 - Distributed Systems - Shared Memory and Consistency Models.md>) | B releases on abort before A commits. Hold the read at applied 89 for index 90. Split independent counters and trace the transfers again. |
| 5 | [Cleanup guard](<../Revision Library/Distributed Systems/05 File and Name Services/05.01 - Distributed Systems - File Services and Metadata.md>), [freshness](<../Revision Library/Distributed Systems/05 File and Name Services/05.02 - Distributed Systems - Caching, Replication and Disconnected Work.md>), [resolution](<../Revision Library/Distributed Systems/05 File and Name Services/05.03 - Distributed Systems - Name Services and Stale Routes.md>), [handoff](<../Revision Library/Distributed Systems/05 File and Name Services/05.04 - Distributed Systems - Shard Placement and Handoff.md>) | Distinguish a content version from an owner epoch. Reject a delayed refill or stale owner even after routing changes. |
| 6 | [Zone failure](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.00 - Distributed Systems - Scheduling and Load Balancing.md>), [migration](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.01 - Distributed Systems - Scheduling and Placement Policies.md>), [inference load](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.02 - Distributed Systems - Finding the Bottleneck.md>), [routing](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.03 - Distributed Systems - Routing and Scaling Workers.md>), [Kinesis](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.04 - Distributed Systems - When Adding Servers Reduces Capacity.md>), [probe budget](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.05 - Distributed Systems - Protecting an Overloaded Service.md>) | Recalculate with 400/s returning instead of 500/s. Compare serial and overlapping transfer. Explain why 24 ready workers can mean only 18 serving. |

The eight answer-key findings below have corresponding changes. The six-module order is unchanged. The course now contains seven introductory and practice pages, six overviews, 18 core units and five applied units. The original syllabus remains separate.

**SNS resolved.** Unit 05.03 now covers Simple Name Service. The [second-edition contents](https://external.dandelon.com/download/attachments/dandelon/ids/DE0042235ADCCC6E9840BC1257A0A00350088.pdf#page=4) establish the section. Bennett Setzer's paper in the [1998 proceedings, pp. 65–70](https://www.academia.edu/52542298/Some_Pros_and_Cons_of_Using_WebCT_to_Teach_American_Material_Culture_and_Historical_Archaeology_) connects the full name to Coulouris et al. (1994). The lesson cites teaching materials for operations and iterative navigation. The example name, server layout and latency assumptions are original exercises. The [fifth-edition guide](https://www.cdk5.net/instructors-guide/presentation-points/presentation-points-chapter-13) covers the broader naming principles. This verification uses corroborating sources, without claiming a verbatim comparison against the second-edition chapter.

### Verification

The isolated Docusaurus production build generated 36 articles. The HTML scan checked 302 internal documentation links including six checkpoint anchors, and 74 expandable sections. The practice page has eight reveals. All 69 local report links resolved. The earlier 22 arithmetic checks covered permission counts, timings, capacity, retry budgets and the four cases.

Browser inspection covered all 29 Mermaid diagrams, including the new SNS sequence, and eight text blocks at 1,440 and 390 CSS pixels. The review used scaled views of diagrams rendered by the production pages, plus full-size spot checks. The course now centers charts, fits wide diagrams to the desktop column, and keeps necessary phone scrolling inside each diagram. The DNS paths converge on a resolved address, retry labels are shorter, and the fleet example explicitly orders Before and After. Sequence messages have a background-colored outline where lifelines cross text.

## What we want to achieve

Given an unfamiliar cloud service, explain **what must remain true, who can enforce it, how it breaks, and what it costs under load**. Be able to change the answer when the interviewer removes one assumption. Keep the original six modules in order. Work on paper with two or three actors, a message diagram, concrete state and one calculation. Stop before formal proofs. Bring in networking, scheduling and disk behavior when they change a prediction.

The strongest existing work is the distinction between commit, application and reply, the stale-owner example, the cache refill race and the recovery arithmetic. The main weakness is that a heading often names the solution before the learner has to choose it. There are also errors in worked examples. **Reopen the earlier completion assessment for content quality.** A successful build checks presentation and links. It cannot establish that a trace is possible or that a question is answerable from the supplied facts.

I reviewed the 18 core lessons, six checkpoints, five applied lessons and course navigation against the paper-based goals. No personal interview transcript was supplied. The comparison below uses public first-person accounts and the library's own practice material. It measures available practice, not your performance.

## Evidence from interviews

These are individual reports at different levels. The Google L5 prompts stretch the library's Google SWE II target. They provide no estimate of frequency or expected rounds. Only the middle column describes reported questions. The final column is my proposed practice.

| Candidate account | Reported question | What to ask next on paper |
|---|---|---|
| [Google L5 India](https://leetcode.com/discuss/post/5885342/Google-L5-Interview-Experience-India-Offer/) | Receive out-of-order video frames and forward by timestamp under concurrency. A separate design round covered indexing a third-party feed. | What evidence rules out an earlier unseen frame? What happens if a producer disappears? On replay, can an old edit undo a deletion? |
| [Google L5 image hosting](https://leetcode.com/discuss/post/5601424/Google-L5-Interview-Experience/) | Design image hosting, then add AI processing. | What does upload success promise? Calculate inference backlog. Which worker may publish if the user replaces the image? |
| [Amazon SDE II](https://leetcode.com/discuss/post/8512004/amazon-sde2-interview-experience-oa-phon-jhvj/) | Compare rate-limiting algorithms, concurrency, multiple instances and consistency. | Can both regions spend the last permit during a split? Quantify the cost of refusing versus granting locally. |
| [Microsoft L61](https://leetcode.com/discuss/post/7356816/) | Implement an LRU photo cache and discuss single-machine and distributed caches. | Which copy may serve after an overwrite? Distinguish eviction, invalidation, ownership and a refill racing a write. |

Use [Microservices interview practice](<../Revision Library/Microservices Architecture/00.05 - Microservices Architecture - Interview Practice.md>) for API and implementation drills and the [System Design cases](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>) for complete architectures. The new work here is to defend one distributed decision inside those designs. [Google SRE's design exercise](https://sre.google/workbook/non-abstract-design/) is a useful reference for working from demand to resource limits.

## First repair the answer keys

| Location in current draft | What could go wrong in an interview | Correction and verification |
|---|---|---|
| [01.02](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.02 - Distributed Systems - Logical Time and Causal Order.md>) line 112 | B supposedly receives a reverse marker before J. B sent the reverse marker. | Draw two lanes. B records idle and sends B→A. A receives it and sends A→B after J. FIFO forces B to receive J before A's marker. Record J in transit exactly once. [Marker rules](https://lamport.azurewebsites.net/pubs/chandy.pdf#page=8) |
| [01.03](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.03 - Distributed Systems - Mutual Exclusion, Tokens and Leases.md>) lines 17–22 | The question counts through permission but the coordinator row includes release. | For a remote requester show two messages to enter, three through release. Compare the same interval for each algorithm. Count messages separately from elapsed rounds. |
| [02.01](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.01 - Distributed Systems - Resource and Communication Deadlocks.md>) lines 31–38 | The table retains A→C after C replied. The explanation below removes it. | Start both graphs with A waiting on B and C, B waiting on A. After C replies, OR frees A, AND retains A→B and B→A. Remove the duplicate explanation once the table agrees. |
| [02.03](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.03 - Distributed Systems - Agreement, Elections and Quorums.md>) line 91 and [04.02](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.02 - Distributed Systems - Commit and Crash Recovery.md>) line 85 | Two copies are treated as sufficient without restating membership and term. ReadIndex sounds like an alternative to authority confirmation. | Specify three fixed voters and a current-term entry for direct majority commit. Distinguish candidate log freshness from log matching. For the quorum-based read, establish a current-term commit, confirm leadership with a majority and wait for application through the safe index. Replay with five voters and only two copies. [Raft §§5.4, 8](https://raft.github.io/raft.pdf) |
| [03.02](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.02 - Distributed Systems - Timeouts and Safe Retries.md>) lines 50–61 | The first instruction starts a lookup the next example shows cannot finish. | Make the lookup conditional. With 120 ms left, neither a 150 ms retry nor a 130 ms lookup fits. Return unknown with the same ID. Change lookup to 80 ms and require an authoritative result. |
| [03.03](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.03 - Distributed Systems - Messages, Events and Group Communication.md>) line 35 | A common key is presented as sufficient for business order. | Append version 9 then delayed 8 to one partition. Reading 9 then 8 respects append order. Reject stale replacement at the destination. For dependent deltas, recover the missing predecessor instead. [Kafka ordering](https://kafka.apache.org/41/getting-started/introduction/) |
| [04.01](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.01 - Distributed Systems - Transactions and Concurrent Writes.md>) step 5 | The database's abort of B appears under A and B retries before the commit row. | Put abort and release under B, grant and commit under A, then restart B with a fresh read. Ask which actor owns each lock after each step. |
| [06.00](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.00 - Distributed Systems - Scheduling and Load Balancing.md>) lines 19–24 | The returning zone's 500/s appears only in the solution. | Ask first for the deficit. Reveal 500/s in a second prompt. With 800/s surviving and 1,200/s arriving, 48,000 durable jobs drain in 480 s. At 400/s returning, no spare capacity exists. |

## Unit-by-unit changes in syllabus order

**First** means repair or practise before the next mock. **Next** means improve transfer after the core drills. **Brief** means retain for syllabus coverage and avoid expanding further. Priorities reflect consequences of a wrong answer and reuse across questions.

### 01 · System characterization and mutual exclusion

| Unit | Existing foundation | Missing interview test and revision |
|---|---|---|
| [01.01](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.01 - Distributed Systems - System Models and Partial Failure.md>) · First | Quota and partial failure | Define a tenant before using it. Draw two local locks guarding copies of one remaining permit. Both can grant. Ask which single atomic decision or disjoint budgets prevent overspend. Give a crash, pause and partition the same missing heartbeat. |
| [01.02](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.02 - Distributed Systems - Logical Time and Causal Order.md>) · First | Scalar and vector clocks, causal delivery, snapshots | Derive max-plus-one by breaking independent counters. Use one event convention throughout. Separate event timestamps, version ancestry and completeness of a frame stream. An unseen producer can still send an earlier timestamp. |
| [01.03](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.03 - Distributed Systems - Mutual Exclusion, Tokens and Leases.md>) · First | Peer permissions and fenced writes | Teach coordinator → replicated request queues → deferred replies on the same tie. Compare token passing separately. Delay writer 41 until after 42 is issued, then until after 42 is installed. Ask what the destination can actually reject in each case. |
| [01.04](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.04 - Distributed Systems - Measuring What Users Experience.md>) · Next | Percentiles and missing timeouts | Combine 990 fast successes and ten timeouts from one small tenant. Under nearest rank the fleet p99 can look fast even if that tenant has zero successes. Require both denominators. |

### 02 · Deadlocks and agreement

| Unit | Existing foundation | Missing interview test and revision |
|---|---|---|
| [02.01](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.01 - Distributed Systems - Resource and Communication Deadlocks.md>) · First | Resource and communication waits | After repairing the graph, ask whether adding a worker breaks the wait. Contrast an exhausted executor with a true lock cycle where new workers cannot release either lock. |
| [02.02](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.02 - Distributed Systems - Distributed Deadlock Detection.md>) · Next | Path propagation, probes and phantom cycles | Give three time-stamped edge lifetimes. Require a common interval and matching attempts before diagnosing this fixed AND cycle. Change one edge to a new attempt and ask why aborting the old victim is unsafe. |
| [02.03](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.03 - Distributed Systems - Agreement, Elections and Quorums.md>) · First | Elections, quorum overlap and CAP | Ask what an isolated old leader may acknowledge after a replacement wins. Require three separate answers for a stale read, a current read and a new write. Keep Byzantine models at recognition depth. |

### 03 · Objects and remote invocation

| Unit | Existing foundation | Missing interview test and revision |
|---|---|---|
| [03.01](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.01 - Distributed Systems - Remote Objects and RPC.md>) · First | 17 ms and 65 ms RPC examples | Hide the table. Ask when the first server worker is free at 7 ms versus a client slot at 13 ms. Derive five execution waves versus five round trips. Keep RMI as a short translation of a remote call. |
| [03.02](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.02 - Distributed Systems - Timeouts and Safe Retries.md>) · First | Stable operation identity and deadlines | Reuse a key with different input, then replay after the deduplication record expires. Require a payload check, retention assumption and reconciliation for an uncertain external effect. |
| [03.03](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.03 - Distributed Systems - Messages, Events and Group Communication.md>) · First | Delivery, offsets and replay | Crash a feed consumer after applying a delete but before saving its offset. Replay an older edit. Ask what version or deletion record must survive and for how long. |
| [03.04](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.04 - Distributed Systems - Queues and Tail Latency.md>) · Next | Independent fan-out and tail latency | Compare ten independent 99% calls with ten perfectly correlated calls sharing one failure. All succeed with about 90.44% versus 99%. Ask which observations support either model. |

### 04 · Transactions, shared memory and CORBA

| Unit | Existing foundation | Missing interview test and revision |
|---|---|---|
| [04.01](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.01 - Distributed Systems - Transactions and Concurrent Writes.md>) · First | Quota contention, locking and write skew | Trace both serial orders before the concurrent attempt. Compare lock-before-read with conditional update on the same row. A version change and a remaining count serve different purposes. Ask how many successful operations/s a single 5 ms critical section allows, then increase it to 50 ms. |
| [04.02](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.02 - Distributed Systems - Commit and Crash Recovery.md>) · First | Durable log, replication and recovery | Give a read index of 90 and applied index of 89. Ask whether a quorum alone permits the reply. Keep two-phase commit short. Contrast losing a decision message after durable COMMIT with a participant voting NO before a decision. |
| [04.03](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.03 - Distributed Systems - Shared Memory and Consistency Models.md>) · First | Directory, invalidation and consistency histories | Define directory and page fault. Contrast an explicit RPC, a shared page and a replicated API. Draw two independent counters on one page, count ownership transfers, then split pages. Ask why acquiring a lock requires a visibility rule for the protected data. Initialize the register to v7 before the read exercise. |

Keep the [CORBA printer example](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.00 - Distributed Systems - Transactions, Shared Memory and CORBA.md>) as one lost-response question. A second catalogue of middleware services would displace time better spent tracing the irreversible print effect.

### 05 · File and name services

| Unit | Existing foundation | Missing interview test and revision |
|---|---|---|
| [05.01](<../Revision Library/Distributed Systems/05 File and Name Services/05.01 - Distributed Systems - File Services and Metadata.md>) · First | Bytes, metadata and cleanup race | Apply the existing guarded publication example to an image. What if a cleaner scans first and the publisher resumes later? Put the atomic abandonment condition in the first recovery table too. Ask how a restart changes evidence of a stable write. |
| [05.02](<../Revision Library/Distributed Systems/05 File and Name Services/05.02 - Distributed Systems - Caching, Replication and Disconnected Work.md>) · First | Offline edits, callbacks and stale refill | Start with one LRU cache. Add a second copy and a delayed refill. Eviction chooses what leaves memory. It does not validate a stale response. Ask whether a client who just wrote v8 may see v7 and who pays for validation. |
| [05.03](<../Revision Library/Distributed Systems/05 File and Name Services/05.03 - Distributed Systems - Name Services and Stale Routes.md>) · Brief | Name binding and stale endpoints | Draw iterative and recursive lookups with a stale cached result. Ask whether a still-open connection changes on expiry. Correct the edition statement. The syllabus lists the fifth edition, while the linked contents describe the second. Keep exact SNS rules explicitly unverified. |
| [05.04](<../Revision Library/Distributed Systems/05 File and Name Services/05.04 - Distributed Systems - Shard Placement and Handoff.md>) · First | Shard placement, handoff and catch-up | Carry the same image manifest through an owner change. Separate content version from owner epoch. Ask whether the target caught up through the cutover position and whether the old writer can still commit. Keep the device top-five calculation optional. |

### 06 · Scheduling and load balancing

| Unit | Existing foundation | Missing interview test and revision |
|---|---|---|
| [06.01](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.01 - Distributed Systems - Scheduling and Placement Policies.md>) · Next | Placement and 75 MB break-even point | Remove the transfer/wait overlap assumption. Dispatch 50 ms + wait 100 ms + compute 200 ms leaves 650 ms for transfer, so the tie moves to 65 MB at 100 MB/s. At 70 MB the decision reverses. |
| [06.02](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.02 - Distributed Systems - Finding the Bottleneck.md>) · First | Resource ceilings and queue growth | Start with uploads, then add inference to a fraction of images. Identify which demand is per upload and which is per model run. Recompute with replay and verify that the bottleneck actually moves. |
| [06.03](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.03 - Distributed Systems - Routing and Scaling Workers.md>) · First | Readiness, routing and retry amplification | Give 24 ready, 18 serving and flat completions. Ask for a discriminating observation before scaling. Compare a registration gap with a saturated downstream service. State when to stop adding workers. |
| [06.04](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.04 - Distributed Systems - When Adding Servers Reduces Capacity.md>) · Next | Kinesis reconstruction and capacity model | Put the reported symptoms before the invented two-server arithmetic. Require two hypotheses and a falsifier before revealing the mechanism. Keep calculated limits separate from AWS measurements. |
| [06.05](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.05 - Distributed Systems - Protecting an Overloaded Service.md>) · First | Admission control and recovery | Make the 25 probes/s allowance a question. If a probe costs two normal attempts, at most 12 whole probes fit in a one-second budget of 25 attempt-equivalents. Ask what would stop the ramp. |

## Make all six checkpoints usable without hints

| Checkpoint | What to hide or change | Evidence to demand before revealing the answer |
|---|---|---|
| [01](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.00 - Distributed Systems - System Characterization and Mutual Exclusion.md>) | Withhold whether the first manager died | Separate grant authority from the host that executes a delayed launch. |
| [02](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.00 - Distributed Systems - Deadlocks and Agreement.md>) | Show only A↔B initially. Reveal the 2–2–1 split later. | A and B alone cannot rule out a majority elsewhere. After the reveal, no component has three votes. |
| [03](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.00 - Distributed Systems - Objects and Remote Invocation.md>) | Move the filled upload ledger behind the reveal | Give separate guarantees for bytes, search, thumbnail and billing. Separate the probability of a miss from the observed retry count. |
| [04](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.00 - Distributed Systems - Transactions, Shared Memory and CORBA.md>) | Ask for two histories before naming a remedy | Same timeout after a lost request or a lost reply. Identify where an atomic guard is possible and where physical output needs reconciliation. |
| [05](<../Revision Library/Distributed Systems/05 File and Name Services/05.00 - Distributed Systems - File and Name Services.md>) | Add the old route and one unreplicated edit | A refreshed name alone proves neither catch-up nor exclusive authority. |
| [06](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.00 - Distributed Systems - Scheduling and Load Balancing.md>) | Reveal returning capacity only after the deficit | Compare expiring reads with durable jobs. Then add retries and recompute useful spare capacity. |

In the [roadmap](<../Revision Library/Distributed Systems/00.03 - Distributed Systems - Overall Roadmap.md>), move the retry diagram below the second reveal and state that the queue starts empty. In the [incident review](<../Revision Library/Distributed Systems/00.05 - Distributed Systems - Incident Review.md>), ask for the first signal that distinguishes a rollback being issued from it taking effect. Use a reported timeline only where it explains the mechanism. Label proposed measurements separately.

## One complete paper mock

Adapted from the image-hosting theme above. All numbers, failures and grading criteria below are original practice material. Cover the answer while attempting each stage.

1. **Define success.** Users upload 1,000 images/s. Search and model processing may lag. Draw the acknowledgement boundary. The response is lost. Can the caller submit again?
2. **Change the workload.** 20% of uploads need exactly one inference job. Twelve workers complete 15 jobs/s each. Start empty, with no retries. After one minute, four more workers become productive. How long until the queue is empty?
3. **Change the order.** A job for image v7 pauses. The user uploads v8. A replacement publishes v8's result. The first worker resumes with a valid-looking result. Which write must be rejected? What if the original v7 worker was replaced while v7 was still current?
4. **Challenge the diagnosis.** All 16 workers report ready. The backlog still grows. Give two explanations and one measurement that distinguishes them.

### Answer check

```text
client --same upload ID--> durable bytes --> atomic manifest + pending work
                                                |             |
                                  success <-----+             v
                                                        queue --> worker
                                                                    |
                                    current manifest <-- guarded publish
```

- One defensible contract acknowledges after bytes are durable and a metadata transaction records the version, operation outcome and pending work. Retry the same ID with the same input. A publisher can replay pending work. Duplicate deliveries must be safe at the destination.
- Arrivals are 200 jobs/s. Capacity starts at 180/s. After 60 seconds there are 1,200 waiting jobs in the steady-rate model. New capacity is 240/s, leaving 40/s for catch-up. Drain takes 30 more seconds, 90 seconds from the start. Dividing by 240 ignores continuing arrivals.
- Atomically compare the current image version with the job input before publishing. Where only the current worker may publish, check the installed owner generation too. A version match alone cannot detect a replaced worker processing the same version. If equivalent duplicate results are acceptable, explain why an idempotent conditional publication suffices.
- Measure active consumers and partition assignments alongside attempts per unique job and useful completions. Twelve active workers suggest a routing or assignment limit. Sixteen busy workers processing duplicates suggest amplification. Check completion time per job before assuming the original 15/s still holds.

## Recommended order and exit criteria

1. **Correct the eight answer-key findings first.** Redraw the histories without the prose. Each arrow needs a sender, receiver and legal order. Every numerical result must follow from visible inputs.
2. **Reuse four question families.** Trace frame ordering and feed replay, global quota, cache ownership, then upload plus inference. Reuse existing prompts across courses. Add only the distributed follow-up and a concealed answer in this course.
3. **Run a fresh attempt.** For each family give one point each for defining the guarantee, tracing state, breaking a simpler rule, calculating cost, distinguishing two causes and specifying safe recovery. Suggested pass is five of six with no unsafe action. A stale writer being accepted, double allocation or an unjustified success reply requires another attempt regardless of score.

The revised lessons and practice page are linked in the resolution table above. A fresh learner attempt remains the test of interview readiness.

