# Distributed Systems · Foundations and algorithm review

[Implementation plan](<Distributed Systems - Foundations Implementation Plan.md>) · [Resolution report](<Distributed Systems - Foundations Resolution Report.md>) · [Worked examples for clocks, locks and shared memory](<Distributed Systems - Clocks, Locks and Shared Memory.md>) · [Supplied syllabus](<../Revision Library/Distributed Systems/syllabus.md>) · [Teaching syllabus](<../Revision Library/Distributed Systems/00.04 - Distributed Systems - Syllabus.md>) · [Previous review](<Distributed Systems - Course Intent Review.md>)

**The largest gap is the step between naming an algorithm and being able to derive its rules.** A learner can calculate how many messages a lock takes and still be unable to explain which message makes entry safe. A learner can identify idle processes in a completed snapshot and still be unable to collect that snapshot.

I compared all 18 core lessons, their six overviews, the five applied lessons and the six course pages with the six original syllabus modules. Line references point to the reviewed files. This assesses what the notes teach. Learner performance has not been measured.

## What should change first?

| Priority | Where the explanation breaks | What a learner should be able to do |
| --- | --- | --- |
| 1 | [01.01](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.01 - Distributed Systems - System Models and Partial Failure.md>) assumes a lock and shared state before showing the smallest race. | Interleave two reservations, identify the indivisible decision and draw the boundary of a local mutex. |
| 2 | [01.02](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.02 - Distributed Systems - Logical Time and Causal Order.md>) goes from clock skew to a scalar counter, switches histories for vectors and gives the result of a snapshot. | Distinguish elapsed time, approximate physical time and causality. Run both logical clocks on one trace, then collect a consistent cut with messages in flight. |
| 3 | [01.03](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.03 - Distributed Systems - Mutual Exclusion, Tokens and Leases.md>) jumps from a coordinator to a permission optimization. | Derive Lamport's queue, replace explicit release with deferred replies, then break an unsafe majority shortcut. Treat token circulation and timed leases as separate choices. |
| 4 | [04.01](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.01 - Distributed Systems - Transactions and Concurrent Writes.md>) and [04.03](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.03 - Distributed Systems - Shared Memory and Consistency Models.md>) move among database locks, snapshots, page ownership and reader guarantees. | Identify which layer arbitrates conflicting operations, which supplies fresh bytes and which guarantees a whole transaction's outcome. |
| 5 | [02.03](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.03 - Distributed Systems - Agreement, Elections and Quorums.md>), [03.03](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.03 - Distributed Systems - Messages, Events and Group Communication.md>) and [04.02](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.02 - Distributed Systems - Commit and Crash Recovery.md>) each handle part of an ordered update. | Trace how a proposed command becomes a committed entry, an applied value and a safe read. Explain what can repeat after a lost reply. |
| 6 | Modules 5 and 6 teach good cost examples but sometimes leave the critical policy implicit. | Decide what can be cached or moved, which party can still write, which queue grows and when a recovery is safe. |

Keep the six modules in order. The table prioritizes revisions. In particular, the first module only needs the fact that private memory on two machines is independent. Implementing distributed shared memory belongs in Module 4.

## Where the previous review overstated completion

The [earlier review](<Distributed Systems - Course Intent Review.md>) closed several items after related material appeared. Comparing the requested exercise with the actual exercise shows that some were only partly delivered.

| Earlier goal | What the reader still encounters |
| --- | --- |
| Change one RPC resource limit at a time | [03.01, L41–49](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.01 - Distributed Systems - Remote Objects and RPC.md>) labels 50 calls simultaneous and charges network latency for five sequential waves. The example needs separate client and server limits. |
| Distinguish concurrent and causally dependent reads | [04.03, L36–50](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.03 - Distributed Systems - Shared Memory and Consistency Models.md>) commits a post and reply together and uses one reader. A later sentence reintroduces v7 without the original v7→v8 setup. The three independent reader cases are missing. |
| Trace a file across two replicas, disconnection and handoff | [05.02, L13–23](<../Revision Library/Distributed Systems/05 File and Name Services/05.02 - Distributed Systems - Caching, Replication and Disconnected Work.md>) has one server column. The missed callback and the stale second replica are never in the same history. [05.04](<../Revision Library/Distributed Systems/05 File and Name Services/05.04 - Distributed Systems - Shard Placement and Handoff.md>) switches to device readings. |
| Make the assessed problem match the lesson | [03.00, L13–27](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.00 - Distributed Systems - Objects and Remote Invocation.md>) presents an already completed upload ledger. [04.00, L36–43](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.00 - Distributed Systems - Transactions, Shared Memory and CORBA.md>) tests printer rollback. Their [syllabus outcomes, L41 and L53](<../Revision Library/Distributed Systems/00.04 - Distributed Systems - Syllabus.md>) also require fan-out arithmetic and a replica failover. |
| Diagnose from evidence before seeing the cause | [00.05, L9–11](<../Revision Library/Distributed Systems/00.05 - Distributed Systems - Incident Review.md>) names the Azure infinite loop in the pre-reveal prompt. [00.03, L34–45](<../Revision Library/Distributed Systems/00.03 - Distributed Systems - Overall Roadmap.md>) draws a retry before the first diagnosis and puts the queue downstream of the database whose input demand is being counted. |

Keep the 7-of-10 permit allocation, the lost-reply histories, the stale Raft candidate, the write-skew case, the impossible overlapping reads and the placement break-even calculation. Each makes one assumption visible enough to challenge.

## How the algorithms should develop

The sequence below is a teaching order. The [worked companion](<Distributed Systems - Clocks, Locks and Shared Memory.md>) also gives selected publication dates. Some techniques solve different problems and can be used together.

~~~text
Two local copies disagree
  ├─ Which event could have influenced another?
  │    send / receive → happened-before → Lamport counters
  │       ├─ recognize concurrency → event vectors
  │       └─ rank known contenders → counter + process ID
  ├─ Who may enter the critical section?
  │    local mutex fails across machines → choose an authority
  │       ├─ coordinator → durable grants → replicated grant state
  │       ├─ peer queues → Lamport mutual exclusion → Ricart–Agrawala
  │       └─ unique token → handoff → safe recovery after suspected loss
  ├─ Which work still exists?
  │    idle polls miss messages → consistent cut or work accounting
  └─ Which value may a reader see?
       single owner → cached readers → invalidate or update
           → ownership transfer → visibility at synchronization
~~~

**Keep these distinctions on the first revision sheet.**

| Similar-looking terms | The question each answers | Counterexample |
| --- | --- | --- |
| Logical timestamp, total order, consensus | What constraints follow from causality? How do we rank known events? Which proposal is decided? | Two isolated workers can sort their own requests perfectly and both choose themselves. |
| Event vector, object version vector | Which process events are in the causal past? Which saved versions descend from which others? | Sending an old document again is a new send event. It need not create a new document version. |
| Mutex, lease, fencing token, idempotency key | Who enters? When does permission expire? Which generation is accepted? Has this business action already run? | Two retries using a valid generation can still charge twice. |
| Process snapshot, database snapshot, recovery checkpoint | Which process and channel states coexist? Which versions can this transaction read? Where can recovery begin? | A consistent database read tells us nothing about a job still on a network link. |
| Coherence, consistency, isolation, durability | How do copies of one location agree on writes? Which observations are allowed? Which transaction interleavings are legal? What survives failure? | A machine can durably store version 8 and still answer a local read from applied version 7. |
| Two-phase locking, two-phase commit, consensus | Which conflicting accesses can overlap? Do all participants commit? Which decision or log entry do replicas agree on? | A prepared participant can keep a lock while its own replicas are healthy. |

## Module 1 · System Characterization and Mutual Exclusion

**Separate memories require communication. Communication creates some ordering evidence. Ordering contenders is only one part of granting safe access.**

### [01.01 · System models and partial failure](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.01 - Distributed Systems - System Models and Partial Failure.md>) · L9–13, 35–53

**Add the local baseline.** An invariant is a rule true in every permitted state. Show two threads reading one available slot, both allocating, both leaving the counter at zero. A shared mutex can serialize the check and reservation. Move the threads to two machines, draw the two lock objects and repeat. A lock is effective only where all contenders follow the same authority.

**Define the timing and failure assumptions before using timeouts.** A synchronous model supplies known bounds. An asynchronous model supplies no fixed known bound. In one partial synchrony model, useful bounds eventually hold after an unknown unstable period. A crashed node may stop permanently or recover with only its durable state. A network outage can isolate a running process. Show the same missing heartbeat in all three histories. A timeout can trigger investigation or an election. Safety still needs an enforceable rule. [Cambridge on system models](https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/dist-sys-notes.pdf#page=19)

Keep the split quota and tenant example. Define *tenant*, *invariant* and *atomic reservation* here, before the optional metrics lesson. For the [01.00 checkpoint](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.00 - Distributed Systems - System Characterization and Mutual Exclusion.md>), have the learner draw the grant authority separately from the host that rejects an old launch. Require a case in which observation alone cannot distinguish a crash from delay.

### [01.02 · Logical time and causal order](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.02 - Distributed Systems - Logical Time and Causal Order.md>) · L7–15, 31–50, 52–79

**Separate three questions within this unit.**

1. **How close are our clocks?** Work one four-timestamp exchange and change only the path asymmetry. Explain why 2 ms of apparent precedence may be inconclusive. Keep physical synchronization to one exchange and one uncertainty example.
2. **Could X have influenced Y?** First draw arrows without numbers. Try local counters and see a receive timestamped before its send. Derive the maximum-plus-one rule. Find a smaller scalar on a concurrent branch. Now introduce a vector, compare each coordinate and explain the cost. Then distinguish receiving the bytes from allowing the application to use them.
3. **Is the whole computation finished?** Define a cut before drawing one. Mark an impossible receipt with no send. Trace one marker in each direction and then use a three-node tree of outstanding work to decide termination. The existing four cuts teach recognition. The marker and acknowledgement traces teach construction.

**Clarify the counting convention.** The current table counts creation and send separately. Its vector paragraph later treats an edit stamp as the transmitted version. Under the first convention, A's edit [1,0] followed by a send produces [2,0]. B starting at [0,1] receives it as [2,2]. The printed [1,2] works if the object stamp [1,0] was transmitted unchanged. The [worked clock trace](<Distributed Systems - Clocks, Locks and Shared Memory.md>) makes both interpretations explicit. See [event vectors](https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/dist-sys-notes.pdf#page=38) and [Dynamo §4.4](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf#page=6).

### [01.03 · Mutual exclusion, tokens and leases](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.03 - Distributed Systems - Mutual Exclusion, Tokens and Leases.md>) · L15–31, 33–58

**Introduce the algorithm that explains the optimization.** Use two concurrent requests and one idle peer. A coordinator remembers the owner centrally. [Lamport's queue algorithm](https://lamport.azurewebsites.net/pubs/time-clocks.pdf#page=4) keeps a local ordered queue per peer. A requester needs both first place and evidence from every peer that an earlier request is no longer hidden. [Ricart–Agrawala](https://www.cs.ucf.edu/courses/cop6614/fall2005/Ricart-Agrawala.pdf) defers permission to encode priority. An explicit release broadcast disappears. For three peers, six messages become four per entry in the illustrated versions. Both schemes can stall on one missing peer.

Keep safety, progress, starvation and the generation-41/42 example. Charge the same interval for each comparison. L17 counts up to grant, L21 includes release, and the ring row counts distance. Give acquisition latency, synchronization delay, full-cycle messages and throughput separate units. Then ask why a lease does not interrupt paused code and why a new generation cannot fence a write at a store that has never learned it. [Chubby §2.4](https://storage.googleapis.com/gweb-research2023-media/pubtools/4444.pdf#page=5)

## Module 2 · Deadlocks and Agreement

**A blocked process needs an event. A replica may have every resource it needs and still lack permission to decide.** Preserve that distinction in the [overview](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.00 - Distributed Systems - Deadlocks and Agreement.md>). Give both services zero commits and ask for one prediction before revealing either graph. For a five-voter system, draw components {A,B}, {C,D} and {E}. Seeing only A and B from one site would leave open the possibility that C, D and E form a majority elsewhere.

### [02.01 · Resource and communication deadlocks](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.01 - Distributed Systems - Resource and Communication Deadlocks.md>) · L17–34, 43–58

**Repair the graph before adding more detectors.** A wait edge represents a dependency that is still outstanding. The row on L32 retains A→C after C has replied. Start both versions with A waiting on B and C, B waiting on A, and C able to finish. Deliver C's reply and erase A→C in both. In the OR case A's condition is satisfied and it can release B. In the AND case A still needs B and the A↔B cycle remains. That one change explains why a detector must know the wait rule.

Keep the exhausted worker pool. Add a short link to transaction locking. With two readers holding shared locks, each requesting exclusive access can block the other even on **one** object. Taking objects in the same order is insufficient for that upgrade case. Request exclusive access early when the intent to write is known, or abort and retry one transaction.

### [02.02 · Distributed deadlock detection](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.02 - Distributed Systems - Distributed Deadlock Detection.md>) · L24–50

**Keep the existing central, path-pushing and edge-chasing traces. Correct the phantom cycle.** At t=5 the detector has T1#4→T2#8 and T2#9→T1#5. These are four different vertices if attempts are part of the identity. A detector that strips the suffixes sees a false cycle. One that retains them sees two disconnected edges.

Show a second, independent failure. In one pair of long-running tasks, A waits for B's reply at t=1. The reply arrives and releases A at t=2. At t=3 B begins waiting for A. The first edge's deletion arrives at the detector at t=6, after B's report at t=5. The detector can now see a false cycle even with stable task identities. Distinguish **identity reuse** from **stale edge reports**. Ask for the same live waits at one consistent cut before acting.

### [02.03 · Agreement, elections and quorums](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.03 - Distributed Systems - Agreement, Elections and Quorums.md>) · L7–30, 48–67

**Build a replicated state machine before the election.** It consists of replicas starting from the same state and applying the same deterministic commands in the same committed order. With one slot left, A applying *reserve Alice* first and B applying *reserve Ben* first gives two winners even if both counters end at zero. That motivates agreement on an ordered log. Then introduce leader, term, majority, durable vote, committed prefix and applied position. [Cambridge on state machine replication](https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/dist-sys-notes.pdf#page=54)

Use the existing lost-entry example. Add two short variations from [Raft §§5.2–5.4 and 8](https://raft.github.io/raft.pdf).

- Two candidates split a four-member vote 2–2. Neither can commit. A later randomized election can restore progress when messages arrive in time.
- Compare logs ending at (term 5, index 7) and (term 4, index 9). The first ranks higher on the log freshness check, despite being shorter. A vote still depends on election term and votes already cast. The rule compares last log term first.

Close with one read on the isolated old leader. Ask why the winner needs a current committed prefix, authority for that read and local application. Keep interactive consistency as the boundary case of contradictory senders. A second full consensus protocol adds little at this depth.

## Module 3 · Objects and Remote Invocation

**Separate the units being counted.** One user action can cause many calls, each call can have several attempts, and a completed attempt can still leave a duplicate external effect. Make the [overview's upload ledger](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.00 - Distributed Systems - Objects and Remote Invocation.md>) a question by covering its two answer columns.

### [03.01 · Remote objects and RPC](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.01 - Distributed Systems - Remote Objects and RPC.md>) · L28–49, 51–60

**Keep the proxy, copy versus reference and Java RMI walkthrough. Correct the timing model.** The server's execution slot and the client's outstanding-call slot have different lifetimes. Assume 6 ms each way, 1 ms execution per item, no payload cost and full overlap where allowed.

| Workload for 50 items | What is scarce? | Last reply |
| --- | --- | ---: |
| One request after the previous reply | One client slot | 50 × 13 = 650 ms |
| All 50 launched together, 50 idle server workers | Nothing queues | 6 + 1 + 6 = 13 ms |
| All 50 launched together, 10 server workers | Five 1 ms execution waves after simultaneous arrival | 6 + 5 + 6 = 17 ms |
| 10 client slots, each held until reply, enough server workers | Five sequential waves of 10 calls | 5 × 13 = 65 ms |
| One batch processed serially by a worker | One round trip, 50 item operations | 12 + 50 = 62 ms |
| One batch with 10 server workers | One round trip, five execution waves | 12 + 5 = 17 ms |

The 65 ms and 17 ms values can both be right. The explanatory variable is **where the concurrency limit applies**. The two 17 ms cases also have different RPC counts and overheads. Ask which timestamps at the client and server distinguish them.

### [03.02 · Timeouts and safe retries](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.02 - Distributed Systems - Timeouts and Safe Retries.md>) · L7–17, 35–64

**Strong core. Add one boundary case.** Keep the three timeout histories and destination-enforced operation identity. A 120 ms remaining budget cannot accommodate a 150 ms attempt. A status lookup also needs time. If it needs 130 ms, return a pending or unknown outcome with the original operation ID and reconcile later. Explicitly distinguish retrying the *same* intention from submitting a second identical purchase.

To meet the module exit goal, combine this with the ten-call example. Ten required parallel calls plus one extra attempt make eleven attempts. The probability at least one **initial** call misses its deadline is about 9.56% under independent 99% on-time calls. Overall success after the retry is unknown without the remaining deadline and the chance of recovery conditional on the first failure.

### [03.03 · Messages, events and group communication](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.03 - Distributed Systems - Messages, Events and Group Communication.md>) · L11–35, 53–78

**Go from delivery definitions to a protocol.** Introduce producer, consumer, queue, log, partition and offset before they appear in the diagram. Ask three questions in sequence. Who belongs to the receiving group? Which messages must reach them? In what order may they act on those messages?

| Requirement | Smallest mechanism worth tracing | Failure or cost |
| --- | --- | --- |
| Preserve a sender's order | Attach sequence numbers. When 9 arrives before 8, buffer 9 and retrieve the gap. | A missing 8 can hold up later messages. |
| Preserve a cross-sender dependency | Hold a reply until its referenced post is delivered. | Per-sender numbering cannot express this dependency alone. |
| Agree on the order of independent proposals | A sequencer assigns positions. Two receivers buffer gaps and deliver positions in order. | If the sequencer fails after showing position 8 to only one recipient, the replacement must preserve decisions already made. Return to Module 2. |

Ordering and reliable delivery are separate guarantees. Partitioning by key can route related records to one partition. It cannot force two concurrent publishers to submit versions in business order. Publish v9 before delayed v8 and show why a version guard still matters. Keep the existing crash, outbox, replay and backlog examples. [Cambridge on ordered broadcast](https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/dist-sys-notes.pdf#page=41)

## Module 4 · Transactions, Shared Memory and CORBA

**This is the largest conceptual jump after clocks.** The [overview](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.00 - Distributed Systems - Transactions, Shared Memory and CORBA.md>) correctly shows why paper leaving a printer cannot be rolled back. Keep the broker and service map short. Move the main checkpoint to a failed write and stale read so transaction isolation, replication and memory visibility each get tested.

### [04.01 · Transactions and concurrent writes](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.01 - Distributed Systems - Transactions and Concurrent Writes.md>) · L20–50

**Teach the difference between a mechanism and a guarantee.** A learner meets a guarded update and then a snapshot anomaly without first tracing which versions a transaction reads. Use one changing quota row, then two on-duty rows.

| Approach | What it does and why | What to draw by hand |
| --- | --- | --- |
| Conditional update | Changes the row only if its expected state still holds. An optimistic approach validates before accepting the decision. | A and B read version 7. A installs 8. B's condition fails and B must recompute. |
| Shared and exclusive locks | Shared holders can read together. An exclusive writer conflicts with other readers and writers of the same protected item. | Two readers hold S. Both request X. Draw the wait cycle. |
| Two-phase locking (2PL) | Acquire locks during a growing phase. Once releases begin, acquire no new locks. This constrains the order of conflicting operations. | In a simple rigorous variant, hold all relevant locks through commit or abort. Let A lock X, B lock Y, then have each request the other. The schedule can still deadlock. |
| Multiversion concurrency control (MVCC) | Retains several versions so a reader can select the version visible under its isolation level. | T1 starts with 7, T2 commits 8. Compare T1's second ordinary read under a fresh statement snapshot and a fixed transaction snapshot. |
| Snapshot isolation and serializability | A fixed snapshot with write conflict checks can still miss a rule spanning rows. Serializable outcomes must fit some one-at-a-time execution. | In the existing on-duty example, prove neither serial order could end with both workers off. Retry the whole failed transaction from fresh state. |

These mechanisms can be combined. A database can keep versions and also acquire locks. For the examples, use [CMU's locking notes](https://15445.courses.cs.cmu.edu/spring2025/notes/17-twophaselocking.pdf) and the concrete distinction between ordinary reads at [PostgreSQL Read Committed and Repeatable Read](https://www.postgresql.org/docs/current/transaction-iso.html). Keep nested transactions brief.

### [04.02 · Commit and crash recovery](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.02 - Distributed Systems - Commit and Crash Recovery.md>) · L11–31, 50–90

**Keep the five events and make the recovery decision executable on paper.** In the entry-89 table, add what B knows. Suppose A got B's acknowledgement but the commit update never reached B. At failure B has durable 89, known committed 88 and applied 88. Now run two branches. In one the caller received success. In the other the reply was lost. B's log is identical. Only the caller's evidence changes.

In the [Raft quorum read path](https://raft.github.io/raft.pdf#page=13), distinguish the voting freshness test from the log matching property. After election, B establishes the committed prefix with a current-term entry. For the read it confirms leadership with a quorum, obtains a safe read position and waits for local application through it. In this variant the quorum confirmation is part of the read procedure. Treating a ReadIndex check as a substitute for fresh evidence of authority obscures the key safety step.

**Keep cross-shard commit short.** Debit and credit participants both prepare. The coordinator records COMMIT, informs the debit side, then crashes. The credit participant cannot infer ABORT from silence. Recover the durable decision before resolving the prepared work. Now compare an abort decided before all participants voted yes. That single fork explains both the point of prepare and the blocking cost. [Gray and Lamport on transaction commit](https://www.microsoft.com/en-us/research/publication/consensus-on-transaction-commit/)

### [04.03 · Shared memory and consistency models](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.03 - Distributed Systems - Shared Memory and Consistency Models.md>) · L7–34, 36–64

**Give page ownership its own explanation before the reader guarantees.** Draw a page, a directory of readers, access permissions and a fault handler. Let A and B read 7. When A asks to write, distinguish an invalidation that has yet to arrive from an acknowledgement that has yet to return. In both cases, a directory requiring confirmation must wait. Transfer the updated 8 back on B's next fault. Then break a two-step increment even though each individual store has exclusive page permission.

The current single-writer example links to TreadMarks. Use [Li and Hudak](https://www.cs.rice.edu/~alc/comp520/papers/Li_Hudak.pdf) for ownership and invalidation. Introduce [TreadMarks](https://www.cs.rice.edu/~alc/comp520/papers/Amza_et_al.pdf) afterwards to show why multiple writers, change tracking and lazy release consistency were useful when disjoint words shared one page. This connects clock metadata to lock handoff and visibility.

**Use separate histories for separate guarantees.** Keep the impossible overlapping reads and the data/flag puzzle. For a causal dependency, let Alice publish a post, Ben read it and then publish a reply. Vary the observer. For an atomic snapshot, keep the present pair of keys written in one transaction. For sequential consistency versus linearizability, explicitly start one register at 7 and complete a write of 8 before an unrelated reader starts. The [worked companion, sections 4–5](<Distributed Systems - Clocks, Locks and Shared Memory.md>) supplies all three histories and the expected results.

## Module 5 · File and Name Services

**Use one file to connect the earlier mechanisms.** In the [overview](<../Revision Library/Distributed Systems/05 File and Name Services/05.00 - Distributed Systems - File and Name Services.md>), draw two paths side by side. A service name resolves to an endpoint. A pathname resolves to an object identity, then a version and a byte location. Rotate the endpoint and leave the file unchanged. Then rename the file while holding its original handle. Ask which cached fact each operation invalidates.

### [05.01 · File services and metadata](<../Revision Library/Distributed Systems/05 File and Name Services/05.01 - Distributed Systems - File Services and Metadata.md>) · L13–19, 60–90

**Teach what a write acknowledgement covers.** Keep the NFSv3 handle and offset read. Add the shortest write counterpart. With no competing writers, a server accepts an unstable write and restarts before the client confirms stable storage. A changed verifier during COMMIT means previous unstable data may have been lost. The client needs its buffered data to rewrite it. [NFSv3 WRITE and COMMIT, RFC 1813 §§3.3.7 and 3.3.21](https://www.rfc-editor.org/rfc/rfc1813.html#section-3.3.21)

In the illustrative object upload, require cleanup to **prevent future publication** as well as check current references. A cleaner sees no pointer, a delayed publisher commits the pointer, then the cleaner deletes the bytes. Protect the decision with an atomic state change from STAGED to either PUBLISHED or ABANDONED. In this model only ABANDONED data with no remaining references can be reclaimed. This is a proposed exercise separate from the S3 incident.

### [05.02 · Caching, replication and disconnected work](<../Revision Library/Distributed Systems/05 File and Name Services/05.02 - Distributed Systems - Caching, Replication and Disconnected Work.md>) · L9–23, 44–76

**Distinguish a disposable cache from a replica and from an unmerged edit.** A cache can usually be rebuilt from another source. A service replica participates in the service's storage protocol. An offline edit may be the only copy of a user's work. Keep the hit-rate calculation, then use one history with all three roles.

| Stage in the teaching example | Server A | Server B | Laptop and safe choice |
| --- | --- | --- | --- |
| Open | v7 | v7 | Cache v7 and its base identity. |
| Laptop disconnects | Publishes v8 | Replication delayed at v7 | Misses invalidation and edits line 2 of v7. Keep the local edit. |
| Reconnect through B | v8 also changed line 2 | Still v7 | Matching an old replica does not establish that v7 is current. Revalidate with an authority. |
| Reconcile | Proves current version is v8 | Catches up to v8 | A conditional publish against v7 fails. Preserve both edits. Merge only if their meaning permits it and publish against the validated version. |

Compare [AFS callbacks](https://www.cs.cmu.edu/~satya/docdir/howard-tocs-afs-1988.pdf#page=9) with [Coda's disconnected operation](https://www.cs.cmu.edu/~coda/docdir/jjk-thesis.pdf). The table deliberately combines a missed invalidation, replication lag and a conditional write in a teaching design. It does not specify either system's exact protocol.

### [05.03 · Name services and stale routes](<../Revision Library/Distributed Systems/05 File and Name Services/05.03 - Distributed Systems - Name Services and Stale Routes.md>) · L7–24, 38–69

**Show the resolver's choices.** In iterative resolution a caller follows referrals. In recursive resolution the requested resolver completes the lookup on the caller's behalf. Let the authority return Y, a cached resolver still give X and an open connection to X continue to work. Ask which new connections need a fresh lookup and why a fresh answer alone cannot repair an old connection. [DNS concepts, RFC 1034 §§4–5](https://www.rfc-editor.org/rfc/rfc1034.html)

The generic context table is useful. The [second-edition chapter listing](https://www.cs.ioc.ee/yik/lib/10/Couloris1.html) identifies SNS as a distinct model, but does not establish its detailed rules. Label the table as a generic binding exercise and keep exact SNS correspondence open until the model's description is available. The supplied outline only names it.

Restore the direct [AWS DynamoDB incident report](https://aws.amazon.com/message/101925/) in 05.03 as well as in the incident index. Use the delayed plan to ask where a generation check must execute. Reuse the same reasoning for file cleanup and the [shard handoff](<../Revision Library/Distributed Systems/05 File and Name Services/05.04 - Distributed Systems - Shard Placement and Handoff.md>). A successful lookup can still send someone to an obsolete owner.

## Module 6 · Scheduling and Load Balancing

**Tie each decision to a measurable resource.** The [cold-zone arithmetic](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.00 - Distributed Systems - Scheduling and Load Balancing.md>) is sound under its assumptions. Ask the learner to choose a split of 300/s and 500/s and explain separately what happens to 400/s of refused interactive reads versus 400/s of durable deferred jobs. Only the latter create the hypothetical 48,000-job backlog in two minutes.

### [06.01 · Scheduling and placement policies](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.01 - Distributed Systems - Scheduling and Placement Policies.md>) · L13–22, 34–58

**Keep all four policies and replay the same burst twice.** In a sender-initiated search, ten overloaded senders each learn that B has two slots. Each sends two jobs and 18 wait. In a receiver-initiated variant, B requests only two jobs and issues no more requests until a slot frees. Draw the information source, the transfer threshold, the selected job and the location choice for both. A slow response may leave B idle. Discuss who still owns a job if a pull response is lost. This also motivates stable job IDs from Module 3.

### [06.02 · Finding the bottleneck](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.02 - Distributed Systems - Finding the Bottleneck.md>) · L27–41

**Separate requests in the system from active slots.** A request can occupy a buffer throughout queueing and execution while holding a worker slot only during execution. A mean of 200 ms at 480/s would require 96 requests present. At 2 MB each that needs 192 MB. A 120 MB budget allows only 60. With that limit, 480/s at a 200 ms mean is an infeasible steady state.

Change just one fact. If the 200 ms comprises 150 ms waiting for a worker and 50 ms occupying one, a hypothetical stable 480/s needs an average of 72 waiting and 24 active. The 60 slots alone would suffice in the idealized model. Memory would still fail the stated budget. Recalculate the 300/s ceiling only under an explicit 200 ms resource holding time or a 60-request population limit with the same mean residence time.

### [06.03 · Routing and scaling workers](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.03 - Distributed Systems - Routing and Scaling Workers.md>) · L25–55, 68–79

**Develop the routing rule through failures.** Equal counts work for equal costs. Weighting helps unequal capacities. Active request counts help when service times vary, but a backend returning immediate errors may look idle. Check health and useful completions as well as active work. [Google SRE on least-loaded routing](https://sre.google/sre-book/load-balancing-datacenter/)

For a short extension, compare two sampled eligible backends with 8 and 2 active requests. Pick the second under equal weights and comparable costs. Change the second to a failing host and repeat. Sampling avoids polling the whole fleet on each choice. [Envoy's least-request example](https://www.envoyproxy.io/docs/envoy/latest/intro/arch_overview/upstream/load_balancing/load_balancers.html) illustrates the rule.

The current table always makes ready equal to serving. Add a row with 24 ready and 18 receiving traffic. Under steady representative load, check registration and routing before buying more instances. Keep the retry arithmetic and the Slack case.

## What to trim and where to put the remaining practice

A prerequisite needed to solve a core problem should appear before the first use. Keep the longer workloads optional. The following are small changes to the route through the notes.

| Page | Keep or change |
| --- | --- |
| [01.04 · Measurement](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.04 - Distributed Systems - Measuring What Users Experience.md>) | Keep the percentile, error budget and critical path calculations. Introduce the invariant and who a tenant is in 01.01. |
| [03.04 · Queues and tail latency](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.04 - Distributed Systems - Queues and Tail Latency.md>) | Move the definitions of fan-out, fan-in and waiting time to the first RPC timeline. Keep the 100-way correlation and hedge budget here. |
| [05.04 · Shard handoff](<../Revision Library/Distributed Systems/05 File and Name Services/05.04 - Distributed Systems - Shard Placement and Handoff.md>) | Define partition, replica and owner before the first hot-partition comparison. Carry the manifest through one epoch change before switching to the global device query. If B owns devices 50–99, its candidates cannot be devices 2 and 9. Declare a new partition rule or change the example IDs. |
| [06.04 · Kinesis](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.04 - Distributed Systems - When Adding Servers Reduces Capacity.md>) | Keep the restart margin. For a blind diagnosis, place the opening incident evidence ahead of the illustrative thread-ceiling calculation. |
| [06.05 · Overload controls](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.05 - Distributed Systems - Protecting an Overloaded Service.md>) | Keep the six controls. Finish the 600/s example. At 550/s admitted including retries, only 50/s remains. If 25/s must stay spare, recovery probes may use at most 25/s. Stop the ramp if the queue grows or useful completions fall. |
| [00.00 · Reading index](<../Revision Library/Distributed Systems/00.00 - Distributed Systems - Reading Index.md>) and [00.01 · Start here](<../Revision Library/Distributed Systems/00.01 - Distributed Systems - Start Here.md>) | Keep the six modules. Link each overview from its last core lesson so learners revisit the checkpoint. Begin the opening exercise before the paused manager wakes up. The current opening reveals that it wakes, then asks whether it stopped. |
| [00.02 · Course intent](<../Revision Library/Distributed Systems/00.02 - Distributed Systems - Course Intent.md>) and [00.04 · Syllabus](<../Revision Library/Distributed Systems/00.04 - Distributed Systems - Syllabus.md>) | Add one requirement to the existing definition, trace and diagnosis skills. A learner must explain what breaks when a rule is removed. Align each exit question with the listed demonstration. |
| [00.03 · Roadmap](<../Revision Library/Distributed Systems/00.03 - Distributed Systems - Overall Roadmap.md>) | Show only client → application → database in stage 1. Draw the retry and the queue of incoming attempts at stage 2. Add the 30-second accumulation interval to the question. The answer currently introduces it. |
| [00.05 · Incident review](<../Revision Library/Distributed Systems/00.05 - Distributed Systems - Incident Review.md>) | Ask what would distinguish a rollback waiting for distribution from a process unable to apply it. Reveal the Azure loop only afterwards. Keep the distinction between GitHub's management election and the data actually copied. |

## Six questions that would demonstrate understanding

Use the prompts after the corresponding modules. Ask for a drawing, a prediction, the one fact that could overturn it and a cost of the proposed fix. Cover the last column when revising.

| Module | Change one condition | What a complete answer establishes |
| --- | --- | --- |
| 1 | A and B each have two of three apparent permissions. C sent replies to both. Can both enter? | Identify the protocol first. Idle C can reply to both contenders. The ordinary Ricart–Agrawala protocol waits for both peers. The shortcut can admit both. |
| 2 | The log with the highest index is missing the highest last term. Is its owner automatically the best candidate? | Compare last terms before indices. Check the election term, votes and availability of a majority. Show why a timeout alone cannot promote a leader. |
| 3 | Fifty calls take 65 ms. Server execution is 1 ms per item. Which observation would weaken the theory that server workers are scarce? | Client launch timestamps in five waves while server queues stay empty indicate a caller limit. Simultaneous arrival and server queueing would support a different explanation. |
| 4 | A and B alternate exclusive page writes, yet two increments change 7 to 8. Did page coherence necessarily fail? | Both may have read 7 before either write. Serialize the entire operation or use an atomic increment. A correct page protocol can admit the faulty application history. |
| 5 | A laptop based on v7 reconnects and B reports v7. May it overwrite the server copy? | Establish B's authority and freshness. A may have v8. Preserve local work and make any publication conditional on the verified base. |
| 6 | The fleet adds six ready workers. The downstream queue grows faster and customer successes stay flat. Should scaling continue? | Check actual serving count, attempt rate, resource occupancy and useful completions. Stop increasing pressure on the limiting dependency. Resume in steps only after the queue drains and service targets recover. |

## Recommended depth

Use this pattern for the next revision of each mechanism. Give a plain definition and the guarantee it makes. Explain what someone loses without it. Draw the smallest failing history. Introduce just enough local state and messages to repair it. Run the same history again, count the cost and remove one rule. Finish with a new paper question.

The highest-value additions are the **clock comparison, peer lock progression, page ownership trace and transaction schedules**. The [worked examples](<Distributed Systems - Clocks, Locks and Shared Memory.md>) cover all four and compare read guarantees. For the rest, use the individual repairs above. Keep cross-shard commit brief, the middleware examples on paper, and incident reconstructions where a public report exposes the mechanism. Detailed clock filtering, proofs of consensus, a catalog of lock variants and production middleware setup can wait.
