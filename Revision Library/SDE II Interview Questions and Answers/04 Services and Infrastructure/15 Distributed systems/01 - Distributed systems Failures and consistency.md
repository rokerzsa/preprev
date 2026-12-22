# Distributed systems · Failures and consistency

[Distributed systems interview index](<00 - Distributed systems Interview Index.md>) · [Distributed systems course](<../../../Distributed Systems/00.01 - Distributed Systems - Start Here.md>)

[Rank 1 · DIST-001](#dist-001) · [Rank 3 · DIST-002](#dist-002) · [Rank 7 · DIST-003](#dist-003) · [Rank 18 · DIST-004](#dist-004) · [Rank 22 · DIST-005](#dist-005) · [Rank 29 · DIST-006](#dist-006) · [Rank 35 · DIST-007](#dist-007) · [Rank 41 · DIST-008](#dist-008) · [Rank 48 · DIST-009](#dist-009)

## DIST-001

What does CAP actually say? Two regions lose contact and both receive requests for the last seat. What can you promise?

*Rank 1 · Failures and consistency · Explain · Medium*

> [!success]- Interview answer
>
> CAP says that if messages can be lost indefinitely between parts of a system, we cannot guarantee both linearizability and availability for every request. Linearizability requires a single legal order that respects completed operations. Availability here means each request to a nonfailed node eventually gets a valid result. For the last seat, I’d let only the side with allocation authority confirm a reservation. A side without that authority must wait or return an unavailable status.

> [!example]- Reasoning and worked example
>
> The seat starts free in both regions. East confirms Alice and finishes before Bob asks West. West cannot distinguish that execution from one where Alice never booked. Confirming Bob based on the local copy oversells the seat. Always replying sold out would also be wrong in the history where the seat stayed free. A pending request is useful only if the product clearly distinguishes it from a confirmed booking.

> [!question]- Interviewer follow-ups
>
> **Does an immediate error satisfy CAP availability?** An unavailable error is not a valid completion of the requested reservation operation.
>
> **Is every design permanently forced to pick two letters?** The incompatibility concerns what is guaranteed while communication is partitioned.
>
> **Can both regions still sell other seats?** Yes, if each has exclusive authority over a different set of seats.

> [!hint]- Quick revision
>
> Name the operation, split the network and show two histories the isolated node cannot distinguish.
>
> **Search terms** · CAP theorem, linearizability, partition tolerance, availability
>
> [Reference](https://www.comp.nus.edu.sg/~gilbert/pubs/BrewersConjecture-SigAct.pdf)
>
> [Related question DIST-002](<01 - Distributed systems Failures and consistency.md#dist-002>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-002

How do linearizability, eventual consistency and read-your-writes differ after a profile update?

*Rank 3 · Failures and consistency · Trace · Easy*

> [!success]- Interview answer
>
> Linearizability makes each operation appear to take effect at one instant between invocation and response, respecting real-time precedence. Read-your-writes is narrower. Within a session, later reads must reflect that session’s completed writes or a subsequent version. Eventual consistency allows stale reads during propagation and promises convergence when updates stop and replicas can synchronize. It gives no specific freshness deadline by itself.

> [!example]- Reasoning and worked example
>
> Alice changes her name from Ana to Anna and gets success. No further updates occur. Alice immediately sees Anna, but Bob starts a read afterward and sees Ana. Alice’s session satisfies read-your-writes, yet Bob’s result rules out linearizability. If Bob later sees Anna and replicas converge, the history is consistent with eventual convergence.

> [!question]- Interviewer follow-ups
>
> **What if Bob started reading before Alice’s write finished?** The operations overlap, so the old value can be valid under linearizability.
>
> **How can I provide read-your-writes cheaply?** Carry the acknowledged version and wait for a sufficiently current replica or route to an authoritative reader.
>
> **Would one fresh read prove linearizability?** No. It is one compatible observation. A violating history can disprove the guarantee.

> [!hint]- Quick revision
>
> Compare invocation and response times, identify the reader and check the required minimum version.
>
> **Search terms** · linearizability, session guarantee, eventual consistency
>
> [Reference](https://jepsen.io/consistency/models/linearizable)
>
> [Related question DIST-001](<01 - Distributed systems Failures and consistency.md#dist-001>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-003

A remote call times out. What can the caller infer about the server, and how should it handle an uncertain write?

*Rank 7 · Failures and consistency · Diagnose · Easy*

> [!success]- Interview answer
>
> A timeout says the caller did not receive a usable answer before its deadline. The request might never have arrived, the server might be slow, or it might have committed and lost the reply. I’d give the operation a stable intent ID before dispatch. After a timeout, look up that intent and retry only under a duplicate-safe contract with the same parameters. Otherwise keep the outcome pending until reconciliation.

> [!example]- Reasoning and worked example
>
> A client requests a credit of 25 under ID C7. The server commits a balance of 125, then the reply is delayed. A new ID could credit another 25. With one durable record for C7, the server returns the prior result on an identical retry. It rejects a different amount submitted under C7.

> [!question]- Interviewer follow-ups
>
> **Does cancelling the request undo the write?** Cancellation can arrive after commit. Check the authoritative outcome.
>
> **What if a follower reports no record?** Replication lag can hide C7. Use a sufficiently current read before interpreting absence.
>
> **How do you keep an outage from producing a retry storm?** Bound attempts by a deadline and retry budget, and spread retries with jitter.

> [!hint]- Quick revision
>
> No reply leaves several possible histories. Resolve the intent before repeating the effect.
>
> **Search terms** · partial failure, uncertain outcome, retry safety
>
> [Reference](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
>
> [Related question DIST-028](<04 - Distributed systems Consensus and coordination.md#dist-028>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-004

Can a database be serializable but still return a stale value? How does strict serializability change the answer?

*Rank 18 · Failures and consistency · Compare · Hard*

> [!success]- Interview answer
>
> Yes, under the definition of serializability alone. The committed transactions must be explainable by some serial execution. That serial order need not respect the real-time order of separate clients. Strict serializability adds a real-time constraint. If one transaction finishes before another begins, the first must precede the second in the equivalent serial execution. A particular database may offer guarantees beyond the basic definition.

> [!example]- Reasoning and worked example
>
> Initially x is zero. Client A completes a transaction setting x to one. Client B then starts a read-only transaction and sees zero. With no other dependencies, the serial order B then A explains those values. It violates strict serializability because the recorded completion of A preceded the start of B.

> [!question]- Interviewer follow-ups
>
> **What if B began while A was still running?** The transactions overlap, so B before A may satisfy even the strict model.
>
> **How does this relate to linearizability?** Strict serializability applies the real-time requirement to transactions that can span multiple objects.
>
> **Would an execution timestamp prove the guarantee?** Check invocation and completion order and the returned data. An internal timestamp alone cannot show the full history.

> [!hint]- Quick revision
>
> Find a legal serial order, then test it against real-time precedence.
>
> **Search terms** · serializability, strict serializability, stale read
>
> [Reference](https://jepsen.io/consistency/models/strong-serializable)
>
> [Related question DIST-002](<01 - Distributed systems Failures and consistency.md#dist-002>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-005

What is the difference between safety and liveness? Show a lock service that preserves one while losing the other.

*Rank 22 · Failures and consistency · Design · Easy*

> [!success]- Interview answer
>
> Safety says an invalid outcome never occurs. Liveness says a desired outcome eventually occurs under specified assumptions. For a lock protecting a file, safety could mean two conflicting owners cannot both commit as current. Liveness could mean an eligible waiting writer eventually acquires authority after the old owner stops. A service that refuses every new grant can preserve safety while doing no useful work.

> [!example]- Reasoning and worked example
>
> A lock coordinator loses contact with the protected store and cannot establish a new fence. It withholds a second grant, so no new writer can conflict with the previous owner. If connectivity never returns, the waiting writer never progresses. A useful recovery design states when quorum communication, storage access and scheduling must resume.

> [!question]- Interviewer follow-ups
>
> **Is a ten-second delay automatically a liveness violation?** It can break a deadline, but eventual progress alone has no fixed time bound.
>
> **Can safety fail even if every request finishes?** Yes. Both writers could receive successful replies for incompatible exclusive operations.
>
> **How would you test the distinction?** Track conflicting accepted writes during faults, then restore connectivity and verify the waiting operation completes.

> [!hint]- Quick revision
>
> State what must never happen and what must eventually happen, including recovery assumptions.
>
> **Search terms** · safety, liveness, progress, mutual exclusion
>
> [Reference](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html)
>
> [Related question DIST-028](<04 - Distributed systems Consensus and coordination.md#dist-028>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-006

Can a user see their own write and still observe time going backwards? Compare session guarantees.

*Rank 29 · Failures and consistency · Trace · Medium*

> [!success]- Interview answer
>
> Yes. Read-your-writes ensures later reads in a session include that session’s completed writes or a subsequent version. Monotonic reads ensure later observations do not go backward relative to earlier reads. A user can observe another person’s newer change, switch replicas and then see an older version that still includes the user’s own last write. Neither session guarantee alone ensures every client sees the latest state.

> [!example]- Reasoning and worked example
>
> I save a project at revision 5. A teammate adds a comment in revision 6. I read 6 from one replica, then refresh against a lagging replica and see 5. My own update remains visible, but the comment disappears. Carry the highest revision I have read as well as the revision I wrote, and require a snapshot at least that current.

> [!question]- Interviewer follow-ups
>
> **Can monotonic reads alone miss my own recent write?** Yes. If my last read was 4, writing 5 and then reading 4 does not regress from the previous read.
>
> **Does a new browser inherit the guarantee?** Only if the required session context is transferred or retained server-side.
>
> **Can I compare unrelated document counters?** Track each independent history separately or use a defined shared progress token.

> [!hint]- Quick revision
>
> Remember both what the session wrote and what it already observed.
>
> **Search terms** · session consistency, monotonic reads, read-your-writes
>
> [Reference](https://jepsen.io/consistency/models/linearizable)
>
> [Related question DIST-012](<02 - Distributed systems Replication and quorums.md#dist-012>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-007

How does PACELC extend the discussion beyond CAP? Give a normal-operation latency trade-off.

*Rank 35 · Failures and consistency · Explain · Medium*

> [!success]- Interview answer
>
> PACELC asks two questions. During a partition, how does the system trade availability against consistency? Else, when communication is healthy, what latency does it spend for stronger consistency? I’d answer per operation because one application can use different read and write paths. A network that works still takes time to reach another region.

> [!example]- Reasoning and worked example
>
> A local catalog replica answers in 5 ms but might miss a recent price change. Checking with a remote authority could add a 70 ms round trip even on a healthy day. Browsing can tolerate an indicative price. Checkout revalidates the quote before accepting payment. During a partition the product can keep browsing while withholding an unverified purchase commitment.

> [!question]- Interviewer follow-ups
>
> **Does every strongly consistent read cross regions?** No. Placement and a valid local authority can avoid that trip for some operations.
>
> **Does low latency imply weak consistency?** No. A local protocol can provide strong guarantees for a local scope. State the actual assumptions.
>
> **How would you measure the choice?** Compare latency percentiles and stale-result rates under normal traffic, then test partition behavior separately.

> [!hint]- Quick revision
>
> Describe the partition decision and the healthy-path latency cost separately.
>
> **Search terms** · PACELC, consistency latency trade-off, regional reads
>
> [Reference](https://www.cs.umd.edu/~abadi/papers/abadi-pacelc.pdf)
>
> [Related question DIST-001](<01 - Distributed systems Failures and consistency.md#dist-001>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-008

How do heartbeat timeouts and failure detectors behave during a long pause? What should trigger failover?

*Rank 41 · Failures and consistency · Diagnose · Medium*

> [!success]- Interview answer
>
> A missed heartbeat means the observer has not received a recent signal. A crash, network delay, overloaded event loop and long runtime pause can all look identical. I’d use a timeout to trigger suspicion and a coordinated election. Before the replacement acts, establish its authority through the required quorum and protect external effects with an enforced ownership generation. Tune timeouts from observed delay distributions and recovery targets.

> [!example]- Reasoning and worked example
>
> A worker pauses for 20 seconds while the failure detector expects a heartbeat every second and suspects failure after five missed intervals. A replacement gains generation 12. When the old worker resumes with generation 11, the protected store must reject that old generation after installing 12. Adjusting the timeout alone cannot prevent delayed writes.

> [!question]- Interviewer follow-ups
>
> **Why avoid a very short timeout?** Normal pauses can trigger needless elections and extra load.
>
> **Why avoid a very long timeout?** Genuine failures leave the service unavailable longer.
>
> **What evidence would distinguish a pause afterward?** Correlate runtime pause logs, network observations and heartbeat gaps from multiple observers.

> [!hint]- Quick revision
>
> Treat timeout as suspicion. Require independent evidence of authority before takeover.
>
> **Search terms** · failure detector, heartbeat, pause, false suspicion
>
> [Reference](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html)
>
> [Related question DIST-028](<04 - Distributed systems Consensus and coordination.md#dist-028>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-009

How would you test a store’s linearizability claim under retries and partitions?

*Rank 48 · Failures and consistency · Evaluate · Hard*

> [!success]- Interview answer
>
> I’d define a small sequential model, such as a register with reads and writes. Record each operation’s invocation, completion, result and identity at the harness. Run concurrent clients while injecting partitions, pauses and retries in an isolated test deployment. A checker searches for an ordering that satisfies both the model and every known real-time precedence constraint. Timed-out writes may have taken effect, so keep them as uncertain operations.

> [!example]- Reasoning and worked example
>
> The register starts at zero. A write of one times out. A later read returns one. After that read completes, another returns zero with no intervening writes. Omitting the write cannot explain the first read. Including it before the first read cannot explain the second. That history violates linearizability even though the original write outcome was uncertain.

> [!question]- Interviewer follow-ups
>
> **What if the two reads overlap?** A legal order may place the zero read first. Preserve intervals before declaring a violation.
>
> **Why use one harness clock where possible?** Clock skew between clients can invent false ordering constraints.
>
> **Do a thousand passing runs prove correctness?** They provide evidence for those executions. Save failing histories and minimize them for diagnosis.

> [!hint]- Quick revision
>
> Record intervals, preserve uncertain effects and search for a legal sequential explanation.
>
> **Search terms** · linearizability testing, operation history, fault injection
>
> [Reference](https://jepsen.io/consistency/models/linearizable)
>
> [Related question DIST-011](<02 - Distributed systems Replication and quorums.md#dist-011>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)
