# Distributed systems · Consensus and coordination

[Distributed systems interview index](<00 - Distributed systems Interview Index.md>) · [Distributed systems course](<../../../Distributed Systems/00.01 - Distributed Systems - Start Here.md>)

[Rank 6 · DIST-028](#dist-028) · [Rank 8 · DIST-029](#dist-029) · [Rank 10 · DIST-030](#dist-030) · [Rank 15 · DIST-031](#dist-031) · [Rank 23 · DIST-032](#dist-032) · [Rank 28 · DIST-033](#dist-033) · [Rank 33 · DIST-034](#dist-034) · [Rank 39 · DIST-035](#dist-035) · [Rank 45 · DIST-036](#dist-036)

## DIST-028

A paused worker resumes after its lease expires and a replacement takes over. Which component can reject its stale write?

*Rank 6 · Consensus and coordination · Diagnose · Medium*

> [!success]- Interview answer
>
> The protected store must enforce the decision. A lease limits how long a coordinator recognizes an owner, but a paused process can resume with a stale belief or an old packet can arrive late. Issue a strictly increasing fencing token for each new grant on the resource. The destination atomically compares the token with its highest accepted generation and rejects older writes. The comparison and mutation must be one operation.

> [!example]- Reasoning and worked example
>
> Worker A gets token 41 and pauses. B acquires token 42 and writes the new report pointer. The store persists generation 42 with that pointer. A’s delayed write carrying 41 now affects zero rows. If B has only obtained its grant and the store still knows 41, this comparison alone cannot detect expiry. Install the new fence before relying on exclusive access, or validate authority atomically with the write.

> [!question]- Interviewer follow-ups
>
> **Why not check the lease immediately before sending?** A pause or delay can occur after the check.
>
> **Can two writes with token 42 arrive out of order?** Yes. Fencing separates owners. Use a per-write version or conditional update within one ownership period.
>
> **What if the destination accepts blind writes only?** Introduce an enforcing owner for every write path or change the storage contract. A token ignored at the destination cannot protect it.

> [!hint]- Quick revision
>
> A lease expires at the coordinator. The destination must see and enforce the newer generation.
>
> **Search terms** · lease expiry, fencing token, stale writer, conditional update
>
> [Reference](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html)
>
> [Related question DIST-011](<02 - Distributed systems Replication and quorums.md#dist-011>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-029

What problem does consensus solve? Why does electing a leader alone not make a replicated service safe?

*Rank 8 · Consensus and coordination · Explain · Medium*

> [!success]- Interview answer
>
> Consensus allows participants to agree on a proposed value despite specified failures. In a replicated log, the decision concerns which command occupies a position. A leader can propose an order, but another node may take over before the first leader learns it has lost authority. Safety requires rules for accepting, committing and preserving decisions across elections. Progress requires enough participants to communicate under the protocol’s timing assumptions.

> [!example]- Reasoning and worked example
>
> A leader accepts a booking locally and becomes isolated before replication. If it promises success immediately, the remaining replicas might elect a successor and allocate the same seat differently. With a majority-based commitment rule and an election restriction that preserves committed entries, the isolated node cannot finalize that new command alone.

> [!question]- Interviewer follow-ups
>
> **Must every replica agree before a client receives success?** A majority-based protocol can commit while some replicas lag, subject to its commit rules.
>
> **Why must applying the log be deterministic?** Replicas starting from the same state must reach the same result. Record chosen inputs such as timestamps in the command.
>
> **Does consensus make an email send exactly once?** Agreement on an instruction still requires duplicate-safe handling at the external destination.

> [!hint]- Quick revision
>
> Election chooses a proposer. Commitment and recovery rules preserve the chosen history.
>
> **Search terms** · consensus, replicated state machine, committed log
>
> [Reference](https://raft.github.io/raft.pdf)
>
> [Related question DIST-011](<02 - Distributed systems Replication and quorums.md#dist-011>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-030

Walk through a Raft leader election and the commitment of a new log entry in a five-node cluster.

*Rank 10 · Consensus and coordination · Trace · Hard*

> [!success]- Interview answer
>
> After an election timeout a Raft follower becomes a candidate, increments its term, votes for itself and requests votes. A voter grants at most one vote per term and checks the candidate’s log freshness. Three votes elect a leader among five voters. The leader appends a new command in its current term, replicates it and advances its commit index when a majority stores it. It applies committed entries in order and returns the result.

> [!example]- Reasoning and worked example
>
> In term 8, C earns votes from C, D and E. It appends command X at index 17. C and D store it, but two copies are insufficient. E persists it and acknowledges. C can now commit index 17, apply X after prior entries and communicate the commit index to followers. A and B can catch up later.

> [!question]- Interviewer follow-ups
>
> **How is log freshness compared?** Compare the last log term first, then the last log index if those terms match.
>
> **Can a leader commit an old-term entry solely by counting replicas?** Raft uses the majority rule directly for current-term entries. Committing one also commits its preceding log prefix.
>
> **What if the leader dies after commit but before replying?** The decision survives under Raft’s assumptions. The client still needs a stable request identity to avoid applying the command twice.

> [!hint]- Quick revision
>
> Count votes and replicated entries separately. Check the term before advancing commitment.
>
> **Search terms** · Raft election, quorum, log freshness, commit index
>
> [Reference](https://raft.github.io/raft.pdf)
>
> [Related question DIST-029](<04 - Distributed systems Consensus and coordination.md#dist-029>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-031

A cluster splits into three nodes and two nodes. Can both sides have a leader, and which side can commit?

*Rank 15 · Consensus and coordination · Diagnose · Medium*

> [!success]- Interview answer
>
> Assuming five fixed Raft voters, a majority is three. The old leader on the two-node side may still believe it is leader while the other three elect a leader in a newer term. Those beliefs can overlap. Only the side able to gather a valid majority can commit a fresh entry under the protocol. If the three cannot elect an eligible leader, progress can still stall.

> [!example]- Reasoning and worked example
>
> A and B are isolated from C, D and E. Leader A appends X locally and B copies it. Two copies cannot commit X. C wins term 9 with three votes and commits Y at the conflicting position with D and E. On reconnection A observes the higher term, steps down and replaces its conflicting uncommitted suffix.

> [!question]- Interviewer follow-ups
>
> **Can the minority answer a linearizable read from local memory?** It cannot assume it is current. It needs valid read authority under the protocol.
>
> **What protects a previously committed command?** Majority intersection and Raft’s log freshness voting rule preserve the committed prefix.
>
> **Could an isolated leader still affect an external service?** Yes if the destination accepts unchecked writes. Use an enforced generation or an equivalent authority check.

> [!hint]- Quick revision
>
> Separate belief from authority. Count eligible votes and committed copies for each side.
>
> **Search terms** · split brain, minority partition, Raft term, quorum
>
> [Reference](https://raft.github.io/raft.pdf)
>
> [Related question DIST-030](<04 - Distributed systems Consensus and coordination.md#dist-030>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-032

What is the difference between a distributed lock, a lease and a fencing token? Is a random owner ID enough?

*Rank 23 · Consensus and coordination · Compare · Medium*

> [!success]- Interview answer
>
> A distributed lock coordinates exclusive access across processes. A lease is a grant with a time limit so another owner can eventually take over after a failure. A random owner ID helps a client release only its own lock through an atomic comparison. A fencing token adds an ordered generation. The protected resource can reject a delayed operation carrying an older generation after it has accepted a newer fence.

> [!example]- Reasoning and worked example
>
> A gets random ID blue with generation 8. After expiry B gets green with generation 9. A’s compare-and-delete for blue cannot remove green. That protects the lock record. To protect the file too, the file service must atomically reject generation 8 after installing 9. Comparing blue with green alone provides no generation order.

> [!question]- Interviewer follow-ups
>
> **Is a lease always required for fencing?** No. A new authority generation can be issued by another coordinated ownership transition.
>
> **What if the resource checks the current owner directly?** An atomic check bound to the actual mutation can enforce authority. A separate preflight check leaves a race.
>
> **Can a client invent a larger token?** The destination must trust the issuer and verify the grant. An arbitrary caller-supplied integer is insufficient.

> [!hint]- Quick revision
>
> Unique IDs distinguish owners. Expiry enables takeover. Ordered grants let the resource reject older writers.
>
> **Search terms** · lock ownership, lease, fencing, compare and delete
>
> [Reference](https://martin.kleppmann.com/2016/02/08/how-to-do-distributed-locking.html)
>
> [Related question DIST-028](<04 - Distributed systems Consensus and coordination.md#dist-028>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-033

Why does a crash-tolerant consensus group usually need five voting members to tolerate two unavailable members?

*Rank 28 · Consensus and coordination · Explain · Medium*

> [!success]- Interview answer
>
> A majority protocol needs any two decision quorums to overlap and must still form a quorum after the allowed failures. For five voters a majority is three. Losing two leaves exactly three, and any two sets of three share at least one voter. Four voters also need three votes, so losing two stops progress. For this majority design, tolerating f unavailable voters requires at least 2f plus 1 voters.

> [!example]- Reasoning and worked example
>
> Place voters A and B in one zone, C and D in another and E in a third. Any one zone failure leaves at least three voters. Putting A, B and C together lets one outage remove the majority. The voter count is identical, but the physical failures the cluster tolerates differ.

> [!question]- Interviewer follow-ups
>
> **Does adding a sixth voter improve this failure count?** Six require four, still tolerating two unavailable voters.
>
> **Does overlap alone guarantee safety?** Voters also need durable protocol rules that preserve prior decisions.
>
> **What if three nodes survive but cannot communicate?** Progress needs a communicating quorum, not just powered-on machines.

> [!hint]- Quick revision
>
> Calculate the majority after failure and map voters to shared failure domains.
>
> **Search terms** · majority quorum, crash tolerance, voter placement
>
> [Reference](https://raft.github.io/raft.pdf)
>
> [Related question DIST-030](<04 - Distributed systems Consensus and coordination.md#dist-030>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-034

Why can an isolated former leader return stale data even if it refuses writes? How do you make leader reads safe?

*Rank 33 · Consensus and coordination · Trace · Hard*

> [!success]- Interview answer
>
> An isolated leader can have a perfectly consistent local log that lacks a newer decision committed by a majority elsewhere. Refusing writes alone does not make local reads current. In Raft I’d establish a committed entry in the current term, confirm leadership with a quorum for the read, obtain a safe read index and wait for the local state machine to apply through it before responding.

> [!example]- Reasoning and worked example
>
> A is isolated with the old value at index 40. B, C and D elect B and commit a change at 41. A cannot confirm current authority with a majority, so it must withhold the strong read. Even B must wait if its applied index is only 40 and the read requires 41. Returning the cached state immediately would be stale.

> [!question]- Interviewer follow-ups
>
> **Can a follower serve a strong read?** It can use a valid read boundary from the leader and wait until it has applied through that boundary, under the protocol’s rules.
>
> **Why commit an entry in the new term?** It lets a newly elected leader establish which preceding entries are committed.
>
> **Could a lease avoid a round trip?** Only with a protocol that enforces the required timing and non-overlap assumptions.

> [!hint]- Quick revision
>
> Confirm authority, establish the read boundary and check application progress.
>
> **Search terms** · Raft read index, linearizable read, applied index
>
> [Reference](https://raft.github.io/raft.pdf)
>
> [Related question DIST-031](<04 - Distributed systems Consensus and coordination.md#dist-031>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-035

How do you safely replace voting members of a live consensus cluster?

*Rank 39 · Consensus and coordination · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d use the consensus implementation’s membership-change protocol. A direct switch can let different nodes use different voter sets and form independent majorities. In Raft joint consensus, a transitional configuration requires a majority of the old voters and a majority of the new voters for decisions. Catch up new members, commit the transition and finalize the new membership through the protocol before retiring old voters.

> [!example]- Reasoning and worked example
>
> Old voters are A, B and C. New voters are C, D and E. A and B form an old majority while D and E form a new majority, even though the configurations share C. During the joint phase neither pair alone is sufficient. A, C and D together satisfy both majority conditions.

> [!question]- Interviewer follow-ups
>
> **Why catch up new nodes first?** Promoting lagging voters prematurely can make the new majority difficult to reach.
>
> **Is a majority of the union enough?** No. A, B and D form three of five but have only one new voter.
>
> **What if I cannot reach the required old quorum?** Ordinary reconfiguration may be unavailable. Use the implementation’s documented disaster recovery process with explicit protection against competing clusters.

> [!hint]- Quick revision
>
> Overlap between configurations alone is insufficient. Enforce both majorities during the joint phase.
>
> **Search terms** · joint consensus, membership change, quorum intersection
>
> [Reference](https://raft.github.io/raft.pdf)
>
> [Related question DIST-033](<04 - Distributed systems Consensus and coordination.md#dist-033>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-036

Why can a fully asynchronous consensus algorithm stall even with one crash? What practical assumptions allow progress?

*Rank 45 · Consensus and coordination · Explain · Hard*

> [!success]- Interview answer
>
> The Fischer, Lynch and Paterson result says a deterministic consensus protocol cannot guarantee termination in every admissible execution of a fully asynchronous system where even one process may crash. There is no known upper bound on message delay or process speed. A protocol cannot reliably distinguish silence caused by delay from a crash. The theorem leaves room for safe protocols that make progress under additional assumptions.

> [!example]- Reasoning and worked example
>
> An election begins, but the messages needed to settle it arrive too late for that round. A delayed candidate starts another round. This illustrates why elapsed time alone cannot establish a decision. Practical protocols use mechanisms such as randomized election timeouts and rely on sufficiently stable communication among a quorum for progress. This illustration is not the impossibility proof.

> [!question]- Interviewer follow-ups
>
> **Does FLP say consensus always fails?** No. It rules out guaranteed deterministic termination for every allowed execution in that model.
>
> **Can a timeout prove a process crashed?** No. It can justify starting a new election while safety still comes from protocol rules.
>
> **What does partial synchrony buy?** Eventually sufficiently bounded communication and processing allow a stable leader to gather responses.

> [!hint]- Quick revision
>
> State the model, the termination guarantee it rules out and the assumptions used in practice.
>
> **Search terms** · FLP, partial synchrony, consensus termination
>
> [Reference](https://www.cs.cornell.edu/courses/cs614/2003sp/papers/FLP85.pdf)
>
> [Related question DIST-008](<01 - Distributed systems Failures and consistency.md#dist-008>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)
