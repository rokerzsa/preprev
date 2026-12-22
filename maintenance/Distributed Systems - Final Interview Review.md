# Distributed Systems · Final interview review

[Course index](<../Revision Library/Distributed Systems/00.00 - Distributed Systems - Reading Index.md>) · [Four integrated practice cases](<../Revision Library/Distributed Systems/00.06 - Distributed Systems - Interview Practice.md>) · [Earlier interview review](<Distributed Systems - Interview Gap Review.md>)

## What the notes now test

The original lessons usually explained the first decision. The harder question was what survives when a second failure changes the evidence, authority or capacity behind that decision. Each of the 18 core units, five applied units and six module overviews now ends with an interview follow-up and a concealed answer. The titles below link to the revised notes. These are original practice questions, not a prediction of interview frequency.

For a blind attempt, open the lesson and go straight to **Interview follow-up**. Write the guarantee, draw the smallest failing execution, change one assumption, and state a safe action. Include units where a workload is given. Cover the last column below until after answering.

**Suggested assessment.** A strong answer includes a counterexample and a reason the repair works. A correct numerical result without the limiting assumption needs another attempt. An answer that permits an unsafe operation, such as discarding an acknowledged write, needs a fresh trace. No learner has been scored.

## 01 · System Characterization & Mutual Exclusion

| Lesson | Changed condition | What a defensible answer shows |
| --- | --- | --- |
| [01.00 · Checkpoint](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.00 - Distributed Systems - System Characterization and Mutual Exclusion.md>) | Launch after a lost reply | The new manager needs both host occupancy and durable job identity. |
| [01.01 · System Models and Partial Failure](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.01 - Distributed Systems - System Models and Partial Failure.md>) | Reassigning permits | Fencing prevents future launches while already-running exports still consume capacity. |
| [01.02 · Logical Time and Causal Order](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.02 - Distributed Systems - Logical Time and Causal Order.md>) | Restarted vector clock | A reset can fabricate causal history. Preserve the counter or identify a new incarnation. |
| [01.03 · Mutual Exclusion, Tokens and Leases](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.03 - Distributed Systems - Mutual Exclusion, Tokens and Leases.md>) | Same-owner reordering | Fencing, content version and retry identity address different failures. |
| [01.04 · Measuring What Users Experience](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.04 - Distributed Systems - Measuring What Users Experience.md>) | Attempt versus operation latency | Compute the customer’s p99 across the whole retry chain. |

## 02 · Deadlocks & Agreement

| Lesson | Changed condition | What a defensible answer shows |
| --- | --- | --- |
| [02.00 · Checkpoint](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.00 - Distributed Systems - Deadlocks and Agreement.md>) | A wait caused by an unavailable quorum | A waiting transaction need not be a deadlock victim. Identify who owns the decision. |
| [02.01 · Resource and Communication Deadlocks](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.01 - Distributed Systems - Resource and Communication Deadlocks.md>) | A synchronous call under a lock | Include the reply edge. Revalidate the decision when moving a call outside the lock. |
| [02.02 · Distributed Deadlock Detection](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.02 - Distributed Systems - Distributed Deadlock Detection.md>) | A delayed victim command | Validate the attempt again when executing the abort. |
| [02.03 · Agreement, Elections and Quorums](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.03 - Distributed Systems - Agreement, Elections and Quorums.md>) | An older Raft entry on three of five nodes | Trace the later election that could still replace the entry. |

## 03 · Objects & Remote Invocation

| Lesson | Changed condition | What a defensible answer shows |
| --- | --- | --- |
| [03.00 · Checkpoint](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.00 - Distributed Systems - Objects and Remote Invocation.md>) | Duplicate notifications | Distinguish duplicate business operations from relay and subscriber replay. |
| [03.01 · Remote Objects and RPC](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.01 - Distributed Systems - Remote Objects and RPC.md>) | A partly committed batch | Preserve each item’s identity even when two items use the same key. |
| [03.02 · Timeouts and Safe Retries](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.02 - Distributed Systems - Timeouts and Safe Retries.md>) | A payment claim expires | Local recovery ownership and knowledge of the external outcome are independent. |
| [03.03 · Messages, Events and Group Communication](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.03 - Distributed Systems - Messages, Events and Group Communication.md>) | Concurrent completions | Advance only across a durable contiguous prefix. |
| [03.04 · Queues and Tail Latency](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.04 - Distributed Systems - Queues and Tail Latency.md>) | A slow read triggers a second copy | Calculate when hedging overloads the same pool. |

## 04 · Transactions, Shared Memory & CORBA

| Lesson | Changed condition | What a defensible answer shows |
| --- | --- | --- |
| [04.00 · Checkpoint](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.00 - Distributed Systems - Transactions, Shared Memory and CORBA.md>) | The dashboard is stale | Locate the actual read path and compare invocation time against commit. |
| [04.01 · Transactions and Concurrent Writes](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.01 - Distributed Systems - Transactions and Concurrent Writes.md>) | A serialized lock with an old snapshot | Force a write conflict on the shared invariant and retry the full decision. |
| [04.02 · Commit and Crash Recovery](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.02 - Distributed Systems - Commit and Crash Recovery.md>) | A snapshot loses retry history | Recover effect identities and results at the same boundary as the business state. |
| [04.03 · Shared Memory and Consistency Models](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.03 - Distributed Systems - Shared Memory and Consistency Models.md>) | An acknowledgement disappears | Distinguish lost revocation from lost evidence of revocation. |

## 05 · File & Name Services

| Lesson | Changed condition | What a defensible answer shows |
| --- | --- | --- |
| [05.00 · Checkpoint](<../Revision Library/Distributed Systems/05 File and Name Services/05.00 - Distributed Systems - File and Name Services.md>) | Correct routing, obsolete bytes | Identify the separate content cache and enforce the minimum version. |
| [05.01 · File Services and Metadata](<../Revision Library/Distributed Systems/05 File and Name Services/05.01 - Distributed Systems - File Services and Metadata.md>) | NFS restarts between writes | Decide which dirty ranges must survive a verifier change. |
| [05.02 · Caching, Replication and Disconnected Work](<../Revision Library/Distributed Systems/05 File and Name Services/05.02 - Distributed Systems - Caching, Replication and Disconnected Work.md>) | Simultaneous cache expiry | Compare call counts and failure exposure under local and shared coalescing. |
| [05.03 · Name Services and Stale Routes](<../Revision Library/Distributed Systems/05 File and Name Services/05.03 - Distributed Systems - Name Services and Stale Routes.md>) | A stale referral, stale answer or unbound name | Choose the right layer to refresh or repair. |
| [05.04 · Shard Placement and Handoff](<../Revision Library/Distributed Systems/05 File and Name Services/05.04 - Distributed Systems - Shard Placement and Handoff.md>) | Rollback after a new write | Preserve the acknowledged suffix and move forward to a new epoch. |

## 06 · Scheduling & Load Balancing

| Lesson | Changed condition | What a defensible answer shows |
| --- | --- | --- |
| [06.00 · Checkpoint](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.00 - Distributed Systems - Scheduling and Load Balancing.md>) | Recovery traffic consumes capacity | Charge retries and probes to the same resource and inspect the oldest cohort. |
| [06.01 · Scheduling and Placement Policies](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.01 - Distributed Systems - Scheduling and Placement Policies.md>) | Concurrent migrations share a link | Derive the collective limit from per-transfer bandwidth. |
| [06.02 · Finding the Bottleneck](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.02 - Distributed Systems - Finding the Bottleneck.md>) | Growing queue | Reconcile conservation of work with mean active occupancy. |
| [06.03 · Routing and Scaling Workers](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.03 - Distributed Systems - Routing and Scaling Workers.md>) | Scale-out exhausts connections | Budget for old and new processes during overlap. |
| [06.04 · When Adding Servers Reduces Capacity](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.04 - Distributed Systems - When Adding Servers Reduces Capacity.md>) | A restart both costs and removes capacity | Recalculate batch size when retries appear. |
| [06.05 · Protecting an Overloaded Service](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.05 - Distributed Systems - Protecting an Overloaded Service.md>) | Three layers retry | Bound the product of attempts with one retry owner and a shared cap. |

## Verification notes

The isolated production build passed. The generated HTML contained all 36 pages, 302 internal documentation links, six checkpoint anchors and 104 expandable sections. Each of the 29 revised pages contained one new follow-up with a collapsed answer. All 32 local links in this report resolved.

- Re-read the saved pages and matched all 29 new prompts to their answer blocks. The worked examples include both a changed assumption and its consequence.
- Recomputed 29 numerical results. Examples include identical 65 ms RPC totals under different schedules, 3,576 waiting jobs with 24 active, and a recovery budget that drops from two concurrent restarts to one.
- Enumerated all ten three-voter majorities in a five-member group. Each intersects A, B and C. The old-term counterexample shows why log freshness still matters. See [Raft §5.4.2](https://raft.github.io/raft.pdf#page=8).
- Checked transaction retries against [PostgreSQL isolation rules](https://www.postgresql.org/docs/current/transaction-iso.html) and outstanding unstable writes against [NFSv3 COMMIT](https://www.rfc-editor.org/rfc/rfc1813#section-3.3.21).
