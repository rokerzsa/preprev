# Clocks, locks and shared memory

[Return to the foundations review](<Distributed Systems - Foundations and Algorithm Review.md>) · [Course index](<../Revision Library/Distributed Systems/00.00 - Distributed Systems - Reading Index.md>)

**A timestamp can tell you something about order. A lock can give a process permission. A memory protocol determines what that process can read.** To see why we need all three, let two workers each try to claim the last available slot.

These worked examples illustrate the proposed depth for [01.02](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.02 - Distributed Systems - Logical Time and Causal Order.md>), [01.03](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.03 - Distributed Systems - Mutual Exclusion, Tokens and Leases.md>) and [04.03](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.03 - Distributed Systems - Shared Memory and Consistency Models.md>). The numbers are invented. Each stop gives you a change to make on paper before you read the answer.

For a short revision pass, use the event table in section 1, the competing requests in section 3 and the page states in section 4. The final exercise combines all three. If printing, cover each answer until you have drawn the next state.

## Start with one slot

A project has one free slot. The rule is that at most one new allocation may succeed. Each worker runs three steps. Read the number of free slots. If it is positive, create an allocation and reduce the count.

| Step | A | B | What happened to the rule? |
| --- | --- | --- | --- |
| 1 | Reads 1 | | One slot free |
| 2 | | Reads 1 | Both believe they may proceed |
| 3 | Creates VM-A and writes 0 | | One allocation |
| 4 | | Creates VM-B and writes 0 | Two allocations, although the counter still looks valid |

This is a **race**. The outcome depends on how the steps interleave. Even a perfect clock and a single register where every read and write takes effect instantaneously permit this exact order. The operation we need to protect spans the check and the change. An **atomic** reservation makes that whole decision take effect as one indivisible step.

**Try the smallest repair.** If a single authoritative store can conditionally debit the slot and create a reservation together, use it. One caller wins. Repeating an uncertain request also needs an operation ID. The actual VM start is a separate effect. See [the conditional reservation](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.01 - Distributed Systems - Transactions and Concurrent Writes.md>) and [the lost reply](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.02 - Distributed Systems - Timeouts and Safe Retries.md>). The next examples isolate what each mechanism can contribute when there are several participants.

## 1 · Which question are we asking about time?

| Question | Tool | What it tells us |
| --- | --- | --- |
| How long did this attempt wait? | A monotonic clock on one machine | Elapsed time within that clock's domain. It does not jump backward when civil time is corrected. |
| Roughly when did this happen? | A synchronized physical clock | A time estimate. Use an uncertainty bound only when a system supplies one. |
| Could a message or a chain of local steps have carried information from X to Y? | Happened-before and logical clocks | Which orders are possible under the modeled communications. |
| Who wins a tie among known requests? | A deterministic ordering rule | A choice all participants can reproduce given the same inputs. They may still lack some inputs. |

### Why synchronizing clocks helps only part of the way

**Offset** is the difference between clock readings at the same instant. **Drift** describes how rates depart from a reference. A clock that gains 20 microseconds each second gains 72 ms in one hour. Even after two machines agree once, their readings can diverge.

Try one [NTP timestamp exchange, RFC 5905 §8](https://www.rfc-editor.org/rfc/rfc5905.html#section-8). A sends at 100 ms on A's clock. B receives at 114 and replies at 116 on B's clock. A receives at 122. Assume negligible rate change during this exchange.

~~~text
A clock     100  send ────────► B receives 114     B clock
            122  recv ◄──────── B replies  116
~~~

- The elapsed time on A is 22 ms. B spent 2 ms processing. Together the two network paths took 20 ms.
- Assuming equal delay each way, B is ahead by `((114 − 100) + (116 − 122)) / 2 = 4 ms`.
- **Change one assumption.** The same readings fit a 14 ms outward path, a 6 ms return path and zero offset. The four readings alone cannot tell these histories apart. This is one measurement in a larger synchronization protocol.

If two events have trustworthy time intervals [100, 106] and [104, 110] ms, those intervals overlap. They cannot settle which came first. A send followed by its receipt still establishes an order. For a real use of bounded time, [Google's Spanner paper, §§3–4](https://www.usenix.org/system/files/conference/osdi12/osdi12-final-16.pdf) describes TrueTime and commit wait. If the chosen timestamp is 106, an earliest possible current time of 104 is too early. Once that lower bound passes 106, the time condition holds. Replication and transaction rules do the rest.

### Replay exactly the same events with two logical clocks

A creates a **post P**. B receives it and writes **reply R**. C independently renames a file before hearing from B. Each row is one event. The row order is a way to draw this execution. Only local order, send-to-receive arrows and their transitive consequences establish **happened-before**. Two events are **concurrent** when neither happened before the other.

~~~text
time ↓        A                       B                       C
              create P                                        rename F
              send P ───────────────► receive P
                                      write R
                                      send R ───────────────► receive R
~~~

Start every clock at zero. For a **Lamport clock**, increment before each local event or send. On receive, take the larger of local and incoming counters and add one. For an **event vector clock**, keep one component per process in the order [A, B, C]. On receive, take componentwise maxima first. Increment the local component once for every event, including a send and a receive. Attach the updated timestamp on send. [Lamport's clock condition](https://lamport.azurewebsites.net/pubs/time-clocks.pdf) and [Cambridge's worked vector algorithm](https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/dist-sys-notes.pdf#page=38) give the rules.

| Event | Scalar after event | Vector after event | New information |
| --- | ---: | --- | --- |
| A creates P | 1 | [1,0,0] | Only A knows P |
| C renames F | 1 | [0,0,1] | No communication with A or B |
| A sends P | 2 | [2,0,0] | Attach these values |
| B receives P | 3 | [2,1,0] | B has seen A through event 2 |
| B writes R | 4 | [2,2,0] | R depends on P |
| B sends R | 5 | [2,3,0] | Attach B's history |
| C receives R | 6 | [2,3,2] | Merge [0,0,1] with [2,3,0], then increment C |

**Why take the maximum?** B's local counter was 0. Incrementing it alone would stamp the receipt 1, earlier than the send at 2. Taking the maximum first preserves the incoming order. Adding one distinguishes the receipt from the send. The same rule also works when B is already ahead.

**Read the clocks in the correct direction.** If X happened before Y then L(X) < L(Y). With full event vectors in this model the stronger rule works both ways. X happened before Y exactly when every component of V(X) is at most its counterpart in V(Y) and at least one is smaller. The two timestamps are incomparable if each is ahead somewhere.

**Stop.** C's rename has scalar 1 and B's reply has scalar 4. Did the rename influence the reply? Can we tell whether the send of P preceded C's receipt of R?

> [!success]- Compare the two answers
> The rename and reply are concurrent. [0,0,1] is ahead in C's component and behind in A's and B's. A smaller scalar is compatible with causality, but cannot prove it. In contrast, [2,0,0] is no greater than [2,3,2] in every component and smaller in at least one. The send of P happened before the receipt of R. Trace the path through B.
>
> A tie-break such as (scalar, process ID) can order concurrent events for a queue. It creates no new causal path. A full vector carries more information. With 1,000 fixed participants and eight bytes per component it needs 8,000 bytes per timestamp before encoding overhead, versus eight bytes for a single counter.

**One subtle change in the existing lesson.** If A and B independently edit to [1,0] and [0,1], then A performs a separate send, the message carries [2,0]. B's receive becomes [2,2]. The current [1,2] is possible when the message carries the original version [1,0], or when edit and send are one event. Declare that convention. [Amazon's 2007 Dynamo paper, §4.4](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf#page=6) tracks ancestry of object versions. Its use of vectors does not require stamping every transport event.

### From detecting a dependency to enforcing it

Suppose C gets the reply bytes before the post bytes. Recording that B knew P does not give C the text of P. **Causal delivery** holds R until the application can observe P. With explicit dependency IDs, store R in a pending list, retrieve missing P, deliver P and only then release R. If P never arrives, repair the gap or report incomplete history. A timeout does not satisfy the dependency.

**A different question needs a different rule.** Two independent writers may each believe they won the slot. Causal delivery permits either order of concurrent requests. Choosing a single winner also needs a decision protocol.

## 2 · How can we know the work is finished?

A **cut** picks a prefix of each participant's history. A cut is consistent when every included receipt also includes its send. A **snapshot** records the local states at that cut plus the messages sent before it that will be received after it. This matters when a controller is deciding whether every worker is idle and safe to shut down.

**Draw the markers.** Assume reliable channels that preserve send order in each direction, two live processes, no external arrivals and a job J as the only work. A marker is a control message delimiting a recording. In the [Chandy–Lamport snapshot algorithm, §3.2](https://lamport.azurewebsites.net/pubs/chandy.pdf#page=8), a process records its local state once. It sends markers out before sending more ordinary work. Until a marker arrives on each incoming channel it records ordinary arrivals there. If the first incoming marker makes it record its state, that particular incoming channel is recorded empty.

| Step | A | B | What belongs in the snapshot? |
| --- | --- | --- | --- |
| 1 | Sends job J to B, becomes idle | Idle | J is traveling slowly |
| 2 | | Starts the snapshot, records idle and sends a marker to A | B starts recording its incoming channel |
| 3 | Receives the marker, records idle and sends its own marker to B | | A records the incoming B→A channel empty |
| 4 | | Receives J before A's marker | B records J on channel A→B, even if it starts processing now |
| 5 | | Receives A's marker and closes that channel's recording | Both recorded local states are idle. The recorded channel contains J. |

**Stop.** Can B record A's marker before J? Can the controller shut the workers down?

> [!success]- Follow the two arrows separately
> A sent J before its marker on the same ordered channel. The marker going the other way can overtake J, but A's marker cannot. The snapshot contains work. If the channel allowed reordering, this marker rule could miss J. Restore order or use a protocol that accounts for it.

**Termination** in this closed model requires every process to be passive and no in-flight message able to reactivate one. Detecting it is a separate task from taking a snapshot. For a simple tree of delegated work, A assigns B, B assigns C, and each parent counts unanswered assignments. B cannot return its completion signal merely because it handed J to C. C finishes and acknowledges B. Once B is passive and has received every child acknowledgement, B acknowledges A. A can finish once it is passive and all its assignments are accounted for. Delay C's acknowledgement and A must wait. This is a restricted tree example of the accounting idea in [Dijkstra–Scholten termination detection](https://www.cs.utexas.edu/~EWD/transcriptions/EWD06xx/EWD687a.html). General graphs require additional rules.

## 3 · Why are there several lock algorithms?

A **critical section** is the work that must execute without conflicting access. **Mutual exclusion** requires at most one eligible process inside it at a time for that resource. **Progress** asks whether someone gets in. **Starvation freedom** asks whether each waiting participant eventually gets a turn. Assume finite critical sections and eventual message delivery for the comparisons below.

### First decide where the authority lives

| Design | How the next owner is chosen | Failure to draw |
| --- | --- | --- |
| One local mutex | Threads using the same lock object take turns. | A and B each lock a different in-memory object. Both enter. |
| Coordinator | One authority queues requests, grants one and waits for release. | It restarts with an empty owner record while A still acts. Who remembers the grant? |
| Permission from peers | Each contender must obtain evidence from the other processes. | One peer is unreachable. Does a timeout give permission? |
| Unique circulating token | The single token carries the right to enter. | A delayed token reappears after someone manufactures a replacement. |

A coordinator is a logical role. A service can replicate its state to survive a crash. That creates a separate agreement problem. A token ring is an alternative to gathering permissions. It does not follow from changing a clock counter.

### Lamport's queue and Ricart–Agrawala on the same requests

Three peers share one publication pointer. A and B request it concurrently with priorities (5,A) and (5,B). Lower pair wins, with A before B. C is idle. Keep process membership fixed, assume reliable FIFO channels, no crashes and at most one outstanding request per process. For each request the process stamps it once and sends that same priority to every peer. Count every point-to-point message in a complete acquire and release. The queue algorithm here sends explicit acknowledgements.

| Stage | [Lamport's distributed queue](https://lamport.azurewebsites.net/pubs/time-clocks.pdf#page=4) | [Ricart–Agrawala](https://www.cs.ucf.edu/courses/cop6614/fall2005/Ricart-Agrawala.pdf) |
| --- | --- | --- |
| Request | A and B each queue their own request and send it to both peers. | Each keeps its own priority and sends a request to both peers. |
| Contention | A and B enqueue the other's request and acknowledge it. C queues and acknowledges both. All three queues eventually show [A, B]. | C replies to both. B gives A priority and replies. A defers its reply to B because A has priority. A process inside the critical section also defers competing replies. |
| Entry | A must be first in its queue and have a message timestamped later than its request from every other peer. B has acknowledgements but is behind A. | A has replies from B and C, so enters. B only has C's reply. |
| Exit | A removes itself and broadcasts RELEASE. After B removes A, B can enter if it has the required later messages. | A sends its deferred reply to B. B now has both replies and may enter. No separate release broadcast is needed. |

**Why the later messages matter.** B may see itself first while A's earlier request is still in transit. With FIFO delivery, a later acknowledgement from A cannot pass a request A already sent on that channel. The local queue alone is insufficient. In Ricart–Agrawala, holding back a reply is how a contender communicates priority.

| Per completed entry | 3 participants | 101 participants | Main waiting cost |
| --- | ---: | ---: | --- |
| Remote coordinator, request + grant + release | 3 | 3 | Queue at the coordinator and holder time |
| Lamport, `3 × (N − 1)` | 6 | 300 | Evidence from every peer plus earlier requests clearing |
| Ricart–Agrawala, `2 × (N − 1)` | 4 | 200 | Slowest required reply, including deferred replies |
| Ring, counting token passes until it reaches a waiting node | 0–2 | 0–100 | Distance from token plus intervening critical sections |

For the ring assume a healthy fixed ring, one pass per hop and a request already pending when counting starts. Its column measures **distance to acquisition**. The ring may keep circulating while idle. For the two simultaneous requests above there are 12 queue messages or 8 permission messages if both complete. Message count and elapsed time have different units.

**Remove one rule.** A teammate wants each Ricart–Agrawala requester to count itself and accept just one other reply in this three-node group. Which process could let both enter?

> [!success]- Check what a reply means
> C is idle and legitimately replies to both A and B. Each now counts two including itself. If the requesters can enter on that evidence alone, both enter before hearing from one another. An ordinary permission reply makes no promise to refuse all other requests. A voting protocol needs different rules for granting and retaining a vote. A majority count alone cannot supply them.

### A lease expires while the old worker is paused

A **lease** is authority limited in time under specified clock and renewal rules. A **fencing token** is an increasing grant number checked where the protected change takes effect. A timeout is an observation of silence. It cannot cancel a packet already sent.

~~~text
Grant service          Worker A          Worker B          Store
issue 41 ────────────► pauses
expire 41
issue 42 ──────────────────────────────► install 42 ─────► remember 42 durably
                                         write(42) ──────► accept
                       resumes, write(41) ───────────────► reject
~~~

The grant authority must preserve increasing generations across failover. The store must check the generation atomically with every mutation. If it has only seen 41, issuance of 42 elsewhere is invisible to it. Install the new guard before the handoff is considered effective, or consult an authority as part of the write. A duplicate write with token 42 still needs operation identity. If a previous VM is already running, fencing future requests alone does not release its slot.

[Google's Chubby paper, §2.4](https://storage.googleapis.com/gweb-research2023-media/pubtools/4444.pdf#page=5) describes a sequencer a client can pass to a service for validation. Where an authority is replicated, revisit [the Raft election](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.03 - Distributed Systems - Agreement, Elections and Quorums.md>) and mark which grant has been committed before a replacement leader acts. Chubby itself used Paxos.

**Under load**, a serialized operation that holds a resource for 5 ms has an ideal ceiling of 200 entries/s, ignoring handoff delay. Add a 45 ms remote call inside and the ceiling drops to 20/s. Building a candidate index outside the lock and publishing a validated pointer inside reduces time spent holding the lock. Revalidate the base version to avoid publishing stale work.

## 4 · Where does the latest value live?

On one machine, two threads can address the same variable in a shared address space. On separate machines, using the same variable name or virtual address creates no connection by itself. The missing connection can be supplied in several ways.

| Mechanism | What the programmer sees | What actually moves |
| --- | --- | --- |
| Message passing or RPC | Send a value or ask another process to run an operation | An encoded request and possibly a reply |
| Replicated service | A key or object accessed through an API | Commands, log entries or data versions exchanged by the service |
| Distributed shared memory (DSM) | A shared address space accessed through ordinary loads and stores | The runtime transfers data and coordinates permissions, often in pages |

**Distributed shared memory** lets programs address shared data while the physical memory remains distributed. A **page** is a block managed together. In a page-based design a **fault** is a trap when a process accesses a missing or protected page. The runtime can fetch data or negotiate permission and retry the instruction. A fault here is an expected part of execution.

### From one owner to several readers

Start with a single copy. Every remote reader has to communicate with its owner. Cache copies on A and B to make repeated reads local. Now let A change the value. If B can continue reading its old copy indefinitely, a promise of immediate visibility has failed. A **coherence protocol** specifies how copies of a single location stay compatible with a common order of writes.

A **directory** records who can read a page and who owns its current data. A **write-invalidate** policy revokes other copies before a write proceeds. A **write-update** policy propagates changes to other copies. Invalidation saves repeated update traffic when one worker writes many times. Readers pay for later misses. Updates can help active readers but spend traffic on every propagated change. Either policy needs an ordering and completion rule. [Li and Hudak's study of shared virtual memory](https://www.cs.rice.edu/~alc/comp520/papers/Li_Hudak.pdf) develops these choices.

### Hand trace a write fault, a delayed reply and a read fault

Use one teaching protocol with a reliable directory, one outstanding ownership transition per page and no failures except delay. S means shared read access, X means exclusive write access, I means no valid local access. Both machines initially have page P containing `limit = 7`.

| Moment | Directory or message | A | B |
| --- | --- | --- | --- |
| Start | Readers {A, B} | S, 7 | S, 7 |
| A tries to store 8 | Write fault. Directory begins A's request and sends an invalidation to B. | Waiting, still 7 | S, 7 until invalidation arrives |
| B invalidates, acknowledgement delayed | Directory still lacks confirmation. It queues conflicting requests. | Cannot store yet | I. A later load must fault. |
| A's grant arrives | Directory has confirmed revocation. A is sole writer. | X, writes 8 | I |
| B tries to read | Read fault. Directory asks A to stop writing and supply the current page. | Downgrades, sends 8 | Waiting |
| Handoff completes | Readers {A, B}. Subsequent writes require a new grant. | S, 8 | S, 8 |

**Remove one rule.** The directory grants A permission as soon as it sends the invalidation. Delay that message itself until after A has written 8. B can still read 7 locally after A's write completes. That violates this protocol's promise that a completed write is visible to a subsequent read. If only the acknowledgement is delayed, B might already be invalid, but the directory cannot safely infer that. Waiting protects safety and hurts progress. If the sole owner crashes with the only updated page, recovering the bytes requires a separate durability mechanism.

### Three distinct problems a lock alone cannot settle

1. **Lost update.** A and B each load 7. Each independently computes 8. They obtain exclusive permission to store in turn, both writing 8. The two increments should have produced 9. Protect the entire read–modify–write or supply an atomic increment.
2. **False sharing.** A and B write unrelated eight-byte counters in the same 4 KiB page. If each handoff moves the full page, 1,000 handoffs/s transfer 4,096,000 bytes/s, about 3.91 MiB/s for 8,000 bytes/s of updates. That is 512 times the changed payload. Put the counters on different pages. If both workers actually increment one counter, separating unrelated variables cannot help that contention.
3. **Visibility after handoff.** A acquires lock L, writes 8 and releases L. B acquires L next. A general-purpose remote lock service can serialize the clients while B still reads an independent stale cache. The synchronization contract must also make A's write visible, or B must fetch a sufficiently recent version.

**How a different DSM design connects locks and clocks.** With **release consistency**, synchronization operations govern when prior writes must become visible. A release publishes ordering obligations and a corresponding acquire must respect them. [TreadMarks](https://www.cs.rice.edu/~alc/comp520/papers/Amza_et_al.pdf) uses a lazy approach. It tracks intervals of work using vector timestamps. At acquire a process learns which earlier writes matter and can invalidate affected pages. When it next accesses a page, it may fetch changes called *diffs*. This lets independent writers modify different words of one page without transferring the full page on each store. Conflicting edits to the same word still need synchronization.

## 5 · Which observations are allowed?

**Coherence** concerns a single memory location. **Consistency** constrains the observations a program may make across operations. **Isolation** concerns the behavior of concurrent transactions. To tell them apart, vary just one observation.

### Use two separate writes and three readers

Start with no post P or reply R. Alice publishes P and receives success. Ben reads P, publishes R referring to P and receives success. Both writes have completed before the three observations below. Assume no deletions, no further updates and successful reads.

| Reader | Observation | Which promise would this break? |
| --- | --- | --- |
| Alice, in her original session | P is missing | **Read-your-writes** requires her later read to include her own write. |
| Cara, a fresh independent session | Neither P nor R has arrived | This can satisfy **eventual consistency** if the replicas eventually converge once updates stop and communication recovers. A **linearizable** read of P would have to see the completed write. |
| Dev, one continuous session | Reads R and then finds P missing | **Causal consistency** requires Dev to observe the dependency of R on P. Seeing neither yet and seeing a reply with its cause missing are different observations. |

For the third case draw `write P → read P → write R → read R → read P`. If Dev reads P first, before it is created, and R much later, separate reads may legitimately span the change. A single read snapshot would be a different contract. [Causal consistency](https://jepsen.io/consistency/models/causal) and [linearizability](https://jepsen.io/consistency/models/linearizable) answer different questions.

### Change from one location to two

A writes `data = 8`, then `ready = true`. B reads `ready = true`, then `data = 7`. Initially data was 7 and ready was false. There are no other writers. **Sequential consistency** requires a single order that preserves each process's program order. The successful flag read forces A's data write before B's data read. Returning 7 is impossible in such an order. Independent per-location histories alone miss this four-step constraint.

**Where real time enters.** On a single register, A finishes writing 8 before an unrelated B starts its only read. With no further writes, sequential consistency could place B's read first and return 7. Linearizability must respect that completed-before-started order, so B gets 8.

### Change the unit from one operation to a transaction

Initially X and Y are both 0. A transfer transaction changes them together to (1,1). A reader reads X before the transfer and Y after it. Two separately linearizable reads can return (0,1). If both reads belong to **one serializable transaction**, the result must fit a serial order of whole transactions. Only (0,0) and (1,1) fit. **Strict serializability** additionally respects real-time precedence between transactions. Snapshot isolation can offer a consistent read view and still allow the two-writer anomaly in [the on-duty example](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.01 - Distributed Systems - Transactions and Concurrent Writes.md>). [Comparison of transactional guarantees](https://jepsen.io/consistency/models/strict-serializable)

### Replay the last slot with database locks

Return to the opening race. The authoritative quota row Q contains `free = 1, version = 7`. A and B now run transactions. A shared lock (S) lets several transactions read Q. An exclusive lock (X) lets one transaction change it and conflicts with every other holder on Q. Here the lock protects a **logical row**. The memory protocol in section 4 protected a **page**.

Under [two-phase locking](https://15445.courses.cs.cmu.edu/spring2025/notes/17-twophaselocking.pdf), a transaction may acquire locks until it starts releasing them. After its first release it cannot acquire more. Use a variant that holds all locks through commit or abort. Assume a waiting reader keeps its S lock while asking to upgrade to X, and the manager allows both upgrades to wait.

| Step | A | B | Who must wait? |
| --- | --- | --- | --- |
| 1 | Takes S, reads 1 | Takes S, reads 1 | Neither. Shared locks are compatible. |
| 2 | Asks for X | Still holds S | A → B |
| 3 | Still holds S | Asks for X | A → B → A. Neither upgrade can finish. |
| 4 | Receives X after B releases S | Chosen as victim, aborts and releases S | The cycle is gone. |
| 5 | Debits Q, records the reservation and commits version 8 | Retries as a new transaction after A commits | B reads zero and declines the allocation. |

**Stop.** Can we avoid this cycle on one row? Can both workers still read 1 safely?

> [!success]- Compare two ways to choose the winner
> **Ask for X before reading.** A gets X first. B waits without holding S. After A commits, B acquires X and reads zero. This prevents the upgrade cycle at the price of serializing even the initial reads. Two rows locked in opposite orders can still deadlock.
>
> **Validate at the write.** Let both read 1 at version 7. Each may debit Q only if the store atomically confirms version 7 and positive capacity. A wins and commits the debit and reservation together. B's condition now fails, so it creates no reservation. This permits overlapping reads but repeated conflicts waste work.

**Change only the reader.** An observer reads version 7 before A commits and reads again after the commit in the same transaction. Multiversion concurrency control (MVCC) retains old versions. With ordinary reads in [PostgreSQL](https://www.postgresql.org/docs/current/transaction-iso.html), Read Committed takes a fresh snapshot for the second statement and sees 8. Repeatable Read keeps the earlier snapshot and sees 7. Both results can be correct. Neither reading gives the observer permission to spend the slot.

## 6 · A final change of conditions

Worker A has grant 41, reads free slot version 7, then pauses. B gets grant 42, reserves the last slot and writes version 8. B's response is lost. A resumes. A third process sees a cached version 7. All wall clocks differ by less than 1 ms.

**On paper**, identify the fact that would let you reject A, what B can safely do, and what the third process can infer. Change the design so B has only obtained 42 and has yet to contact storage. Which answer changes?

> [!success]- Separate authority, visibility and uncertainty
> If storage installed 42 and checks it atomically, it rejects 41. An atomic condition requiring version 7 would also fail after the version 8 commit. B looks up its original operation ID or retries under the same durable deduplication contract. An independent stale read alone cannot show whether the write was lost. For a current read, check authority and applied version.
>
> Before the store has seen 42 or version 8, a local guard at 41 cannot distinguish A's write from an earlier authorized one. The handoff protocol must close that gap. Better wall-clock precision supplies none of the missing storage state.

## How the ideas developed

The teaching sequence follows the problems each algorithm solves. These selected publication dates show where the ideas actually developed in parallel.

| Publication | Contribution to this walkthrough |
| --- | --- |
| [Lamport, 1978](https://www.microsoft.com/en-us/research/publication/time-clocks-ordering-events-distributed-system/) | Happened-before, scalar clocks, a total order and an application to mutual exclusion |
| [Ricart and Agrawala, 1981](https://www.cs.ucf.edu/courses/cop6614/fall2005/Ricart-Agrawala.pdf) | Deferred permission removes the separate release broadcast in the peer algorithm |
| [Chandy and Lamport, 1985](https://lamport.azurewebsites.net/pubs/chandy.pdf) | Markers record local and channel state during an execution |
| [Fidge, 1988, and Mattern, 1989](https://www.cds.caltech.edu/~murray/courses/cs142/fa19/sivilotti-distributed_systems.pdf#page=65) | Independent vector timestamp work makes concurrent histories distinguishable |
| [Li and Hudak, 1989 journal article](https://www.cs.rice.edu/~alc/comp520/papers/Li_Hudak.pdf) and [TreadMarks, 1996 article](https://www.cs.rice.edu/~alc/comp520/papers/Amza_et_al.pdf) | Compare page ownership and invalidation with a system that delays propagation until synchronization and can transfer differences |
| [Chubby, 2006](https://research.google/pubs/the-chubby-lock-service-for-loosely-coupled-distributed-systems/), [Dynamo, 2007](https://www.amazon.science/publications/dynamo-amazons-highly-available-key-value-store), [Spanner, 2012](https://www.usenix.org/conference/osdi12/technical-sessions/presentation/corbett) | Separate applications of lock validation, version ancestry and bounded time uncertainty |
