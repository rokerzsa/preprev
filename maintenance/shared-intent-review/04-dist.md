# 04 · Distributed systems

**Before the edits** · Evidence, line numbers and recommendations describe the original files. The links open today’s notes. See [changes and manual checks](manual-checks.md).

[Overview](README.md#file-review) · [Findings](findings.md) · [Previous course](03-design.md) · [Next course](05-ms.md)

38 files reviewed · 37 site articles · 1 vault only · 15 used directly in the two directories

**Decision.** Keep the six modules and the separate original syllabus. The wait-for graph, election trace, failure detector, lost RPC reply, replay, consistency and placement exercises ask the learner to predict an observable outcome. The course index reaches all 37 site notes, and the syllabus is intentionally private.

**Extend through one shared history.** After 01.02 and 02.04, ask whether a read is still justified after a renewal reply is lost. Point directly to Design 04.25. Reuse 03.02’s ambiguous outcome in the provider-switch case. A timeout, loss of authority and permission to retry need different evidence. For 04.02, add the missing backup-chain decision to the existing commit and crash explanation.

## Ordered file review

The first column gives review order. File numbers in the links remain unchanged. Each row shows a source line or question to inspect and the result of the applicable checks. A partial route can need another reference even when this file works well. See the [review method](verification.md) for scope.

### Course pages

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 001 | [00.01 - Start Here](<../../Revision Library/Distributed Systems/00.01 - Distributed Systems - Start Here.md>)<br>Index or route | L7 · Draw a crash, a pause and a broken network path. Give each the same last heartbeat. When the old manager's delayed write… | 11 linked notes | Retain the entry path. |
| 002 | [00.00 - Reading Index](<../../Revision Library/Distributed Systems/00.00 - Distributed Systems - Reading Index.md>)<br>Index or route | L63 · After the six modules | 37 linked notes | Retain the entry path. |
| 003 | [00.02 - Course Intent](<../../Revision Library/Distributed Systems/00.02 - Distributed Systems - Course Intent.md>)<br>Index or route | L7 · What a strong answer contains | 3 linked notes | Retain the entry path. |
| 004 | [00.03 - Overall Roadmap](<../../Revision Library/Distributed Systems/00.03 - Distributed Systems - Overall Roadmap.md>)<br>Index or route | L40 · Stage 1 · Do we have enough evidence? | 26 linked notes | Retain the entry path. |
| 005 | [00.04 - Syllabus](<../../Revision Library/Distributed Systems/00.04 - Distributed Systems - Syllabus.md>)<br>Index or route | L7 · System Characterization &amp; Mutual Exclusion | 28 linked notes | Retain the entry path. |
| 006 | [00.05 - Incident Review](<../../Revision Library/Distributed Systems/00.05 - Distributed Systems - Incident Review.md>)<br>Incident | L71 · Cloudflare · Did the repair hold? | 6 folded · 3 tables · diagram | Retain |
| 007 | [00.06 - Interview Practice](<../../Revision Library/Distributed Systems/00.06 - Distributed Systems - Interview Practice.md>)<br>Rehearsal | L7 · When is a frame safe to release? | 9 folded | Retain |

### 01 System Characterization and Mutual Exclusion

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 008 | [01.00 - System Characterization and Mutual Exclusion](<../../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.00 - Distributed Systems - System Characterization and Mutual Exclusion.md>)<br>Module | L5 · What makes coordination difficult? | 3 folded · diagram | Retain |
| 009 | [01.01 - System Models and Partial Failure](<../../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.01 - Distributed Systems - System Models and Partial Failure.md>)<br>Lesson | L13 · Can two locks spend one permit? | 2 folded · 5 tables · diagram | Retain for [SD03.01](system-design.md#group-3) |
| 010 | [01.02 - Logical Time and Causal Order](<../../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.02 - Distributed Systems - Logical Time and Causal Order.md>)<br>Lesson | L139 · Two concurrent publishers can agree on a tie-break rule. Who makes each wait until the other has yielded access? | 2 folded · 4 tables · diagram | Connect the clock comparison to the leader-read cutoff in Design 04.25. |
| 011 | [01.03 - Mutual Exclusion, Tokens and Leases](<../../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.03 - Distributed Systems - Mutual Exclusion, Tokens and Leases.md>)<br>Lesson | L78 · Paper drill · Lost or delayed? | 2 folded · 3 tables · diagram | Follow the token rejection with AI 07.05. Compare stale authority with duplicate delivery. |
| 012 | [01.04 - Measuring What Users Experience](<../../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.04 - Distributed Systems - Measuring What Users Experience.md>)<br>Lesson | L53 · Which customer disappeared? | 2 folded · 1 table | Retain for [SD01.05](system-design.md#group-1), [SD07.02](system-design.md#group-7) |

### 02 Deadlocks and Agreement

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 013 | [02.00 - Deadlocks and Agreement](<../../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.00 - Distributed Systems - Deadlocks and Agreement.md>)<br>Module | L34 · A database transaction holds X while waiting for a replicated decision. Other transactions wait for X. Only two of five voters… | 2 folded · 1 table | Retain |
| 014 | [02.01 - Resource and Communication Deadlocks](<../../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.01 - Distributed Systems - Resource and Communication Deadlocks.md>)<br>Lesson | L25 · Change one word: either or both? | 2 folded · 2 tables · diagram | Retain |
| 015 | [02.02 - Distributed Deadlock Detection](<../../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.02 - Distributed Systems - Distributed Deadlock Detection.md>)<br>Lesson | L67 · Paper drill · Who should abort? | 3 folded · 4 tables · diagram | Retain |
| 016 | [02.03 - Agreement, Elections and Quorums](<../../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.03 - Distributed Systems - Agreement, Elections and Quorums.md>)<br>Lesson | L11 · Why agree on the command order? | 3 folded · 2 tables · diagram | Retain for [SD03.06](system-design.md#group-3), [SD03.07](system-design.md#group-3), [SD03.20](system-design.md#group-3) |
| 017 | [02.04 - Paxos and Raft](<../../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.04 - Distributed Systems - Paxos and Raft.md>)<br>Lesson | L52 · Only B accepted 4,X. Q prepares 7 at A and C. Neither has accepted anything. Can Q select Y? | 1 folded · 2 tables | Link to the successor test in Design 04.25 after the lost announcement. |

### 03 Objects and Remote Invocation

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 018 | [03.00 - Objects and Remote Invocation](<../../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.00 - Distributed Systems - Objects and Remote Invocation.md>)<br>Module | L41 · Upload U commits and the relay publishes twice. Search is correct, two notification emails arrive and billing records one… | 4 folded · 1 table | Retain |
| 019 | [03.01 - Remote Objects and RPC](<../../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.01 - Distributed Systems - Remote Objects and RPC.md>)<br>Lesson | L75 · Paper drill · Did the call run? | 3 folded · 2 tables · diagram | Retain |
| 020 | [03.02 - Timeouts and Safe Retries](<../../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.02 - Distributed Systems - Timeouts and Safe Retries.md>)<br>Lesson | L5 · A client asks a cloud service to create one virtual machine. After 300 ms the client gives up. The engineer presses Retry. How… | 4 folded · 1 table · diagram | Transfer the ambiguous outcome to AI 03.03 after a partial reply.<br>Strengthen · [SD03.02](system-design.md#group-3) |
| 021 | [03.03 - Messages, Events and Group Communication](<../../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.03 - Distributed Systems - Messages, Events and Group Communication.md>)<br>Lesson | L7 · Who should receive a message? | 3 folded · 2 tables · diagram | Retain |
| 022 | [03.04 - Queues and Tail Latency](<../../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.04 - Distributed Systems - Queues and Tail Latency.md>)<br>Lesson | L79 · Can a benchmark hide the queue? | 5 folded · 1 table · diagram | Retain |

### 04 Transactions, Shared Memory and CORBA

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 023 | [04.00 - Transactions, Shared Memory and CORBA](<../../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.00 - Distributed Systems - Transactions, Shared Memory and CORBA.md>)<br>Module | L39 · The caller times out and accounting aborts. Draw one history where the print request never arrived and another where only the… | 3 folded · diagram | Retain |
| 024 | [04.01 - Transactions and Concurrent Writes](<../../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.01 - Distributed Systems - Transactions and Concurrent Writes.md>)<br>Lesson | L53 · What does MVCC let a reader see? | 2 folded · 4 tables | Retain for [SD02.07](system-design.md#group-2) |
| 025 | [04.02 - Commit and Crash Recovery](<../../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.02 - Distributed Systems - Commit and Crash Recovery.md>)<br>Lesson | L21 · Why keep a write-ahead log? | 2 folded · 3 tables · diagram | Partial route · [SD07.09](system-design.md#group-7) |
| 026 | [04.03 - Shared Memory and Consistency Models](<../../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.03 - Distributed Systems - Shared Memory and Consistency Models.md>)<br>Lesson | L61 · What order is visible? | 3 folded · 3 tables · diagram | Retain for [SD03.04](system-design.md#group-3), [SD10.06](system-design.md#group-10) |

### 05 File and Name Services

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 027 | [05.00 - File and Name Services](<../../Revision Library/Distributed Systems/05 File and Name Services/05.00 - Distributed Systems - File and Name Services.md>)<br>Module | L23 · A reader opens report and gets handle H1. Another user renames that file to old and creates a new report with handle H2. Can an… | 3 folded · 1 table | Retain |
| 028 | [05.01 - File Services and Metadata](<../../Revision Library/Distributed Systems/05 File and Name Services/05.01 - Distributed Systems - File Services and Metadata.md>)<br>Lesson | L71 · What happens when an upload stops halfway? | 3 folded · 4 tables · diagram | Retain |
| 029 | [05.02 - Caching, Replication and Disconnected Work](<../../Revision Library/Distributed Systems/05 File and Name Services/05.02 - Distributed Systems - Caching, Replication and Disconnected Work.md>)<br>Lesson | L61 · What changes when a key is hot? | 3 folded · 3 tables · diagram | Retain |
| 030 | [05.03 - Name Services and Stale Routes](<../../Revision Library/Distributed Systems/05 File and Name Services/05.03 - Distributed Systems - Name Services and Stale Routes.md>)<br>Lesson | L83 · If naming works but EC2 management has fallen behind, which should be healthy: existing instances or new launches? | 4 folded · 3 tables · diagram | Retain |
| 031 | [05.04 - Shard Placement and Handoff](<../../Revision Library/Distributed Systems/05 File and Name Services/05.04 - Distributed Systems - Shard Placement and Handoff.md>)<br>Lesson | L50 · Can the new owner catch up? | 3 folded · 3 tables · diagram | Retain for [SD02.17](system-design.md#group-2), [SD02.18](system-design.md#group-2), [SD10.07](system-design.md#group-10) |

### 06 Scheduling and Load Balancing

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 032 | [06.00 - Scheduling and Load Balancing](<../../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.00 - Distributed Systems - Scheduling and Load Balancing.md>)<br>Module | L17 · Checkpoint · Rebalance after a zone failure | 3 folded | Retain |
| 033 | [06.01 - Scheduling and Placement Policies](<../../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.01 - Distributed Systems - Scheduling and Placement Policies.md>)<br>Lesson | L45 · Remove overlap. At 70 MB should the job move if transfer begins only after waiting? | 3 folded · 3 tables · diagram | Retain |
| 034 | [06.02 - Finding the Bottleneck](<../../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.02 - Distributed Systems - Finding the Bottleneck.md>)<br>Lesson | L27 · How much is in flight? | 4 folded · 1 table | Strengthen · [SD01.06](system-design.md#group-1) |
| 035 | [06.03 - Routing and Scaling Workers](<../../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.03 - Distributed Systems - Routing and Scaling Workers.md>)<br>Lesson | L90 · A database permits 240 connections. Reserve 24 for recovery. Each worker opens 12 connections at boot. There are 18 serving… | 3 folded · 2 tables · diagram | Partial route · [AI1.20](ai-engineering.md#group-1) |
| 036 | [06.04 - When Adding Servers Reduces Capacity](<../../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.04 - Distributed Systems - When Adding Servers Reduces Capacity.md>)<br>Lesson | L77 · A teammate proposes raising the thread limit to 512. What does this buy, and what must you test before relying on it? | 5 folded · 3 tables · diagram | Retain for [SD01.07](system-design.md#group-1) |
| 037 | [06.05 - Protecting an Overloaded Service](<../../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.05 - Distributed Systems - Protecting an Overloaded Service.md>)<br>Lesson | L39 · What can recovery spend? | 5 folded · 1 table · diagram | Retain for [SD03.17](system-design.md#group-3), [SD07.14](system-design.md#group-7), [SD08.18](system-design.md#group-8) |

### Vault only · Course pages

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 038 | [syllabus](<../../Revision Library/Distributed Systems/syllabus.md>)<br>Local syllabus | L7 · Transactions, Shared Memory &amp; CORBA — Examines flat and nested transactions, atomic commit protocols, concurrency control… | No link out | Preserve as the original syllabus. Use the numbered reading index for current routes. |
