# Distributed systems · Replication and quorums

[Distributed systems interview index](<00 - Distributed systems Interview Index.md>) · [Distributed systems course](<../../../Distributed Systems/00.01 - Distributed Systems - Start Here.md>)

[Rank 2 · DIST-010](#dist-010) · [Rank 5 · DIST-011](#dist-011) · [Rank 11 · DIST-012](#dist-012) · [Rank 16 · DIST-013](#dist-013) · [Rank 21 · DIST-014](#dist-014) · [Rank 27 · DIST-015](#dist-015) · [Rank 31 · DIST-016](#dist-016) · [Rank 37 · DIST-017](#dist-017) · [Rank 43 · DIST-018](#dist-018) · [Rank 49 · DIST-019](#dist-019)

## DIST-010

Why replicate data? Compare synchronous and asynchronous replication when the primary fails immediately after acknowledging a write.

*Rank 2 · Replication and quorums · Compare · Easy*

> [!success]- Interview answer
>
> Replication keeps copies of the same logical data on several nodes for failure recovery, local reads or read capacity. With asynchronous replication a primary can acknowledge before followers have the write. Failover can then lose an acknowledged update. Synchronous replication waits for a defined acknowledgement condition. I’d ask how many replicas respond, whether they persist the data and which replicas can become primary. Stronger acknowledgement requirements can increase latency or block writes during outages.

> [!example]- Reasoning and worked example
>
> Primary A persists order O8 and responds while B and C still lack it. If A is permanently lost and B takes over, O8 disappears. In a second run A waits for B to persist O8 too. Promoting B preserves O8. Promoting stale C without first catching it up could still lose the order, so election policy matters.

> [!question]- Interviewer follow-ups
>
> **Does synchronous mean all copies?** It depends on the contract. Some systems wait for one designated standby or a majority.
>
> **Can B have durable data but still serve a stale read?** Yes. Its durable log can be ahead of its applied state.
>
> **Does replication replace backups?** An accidental deletion can replicate to every copy. Recovery may require independent historical backups.

> [!hint]- Quick revision
>
> Ask who persisted the write before success and who can safely take over.
>
> **Search terms** · replication, durable acknowledgement, failover, apply lag
>
> [Reference](https://raft.github.io/raft.pdf)
>
> [Related question DIST-002](<01 - Distributed systems Failures and consistency.md#dist-002>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-011

With five replicas, three write acknowledgements and three read responses, what does quorum overlap guarantee? Is that enough for linearizability?

*Rank 5 · Replication and quorums · Trace · Hard*

> [!success]- Interview answer
>
> With a fixed set of five replicas, any three write acknowledgements and any three read responses share at least one replica because three plus three exceeds five by one. That gives an opportunity to observe a completed write if replicas retain its version. Overlap alone does not define version selection, ordering of concurrent writers or how partially propagated updates are handled. A simple read of the highest observed version can still go backward.

> [!example]- Reasoning and worked example
>
> All five replicas hold zero. A write of one reaches A only and remains pending. A read of A, B and C returns one under a highest-version rule. After that read finishes, a read of C, D and E returns zero. No other write exists. The first read forces the pending write to precede it in any legal history, so the later read cannot return zero. Both reads collected three replies.

> [!question]- Interviewer follow-ups
>
> **What could prevent that regression?** A suitable atomic-register protocol can propagate the chosen tagged value to a quorum before returning a read.
>
> **What if substitutes acknowledge outside the fixed five?** The set-intersection calculation no longer applies without checking the actual membership.
>
> **Do two write quorums also intersect here?** Yes, but the shared replica still needs protocol rules to order or reject conflicting writes.

> [!hint]- Quick revision
>
> Compute intersection, then challenge the protocol with an incomplete write and two ordered reads.
>
> **Search terms** · quorum intersection, partial write, atomic register
>
> [Reference](https://jepsen.io/consistency/models/linearizable)
>
> [Related question DIST-002](<01 - Distributed systems Failures and consistency.md#dist-002>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-012

A read replica shows yesterday’s balance after a successful transfer. How would you provide a fresh read without routing every query to the primary?

*Rank 11 · Replication and quorums · Diagnose · Easy*

> [!success]- Interview answer
>
> I’d first clarify whether fresh means seeing my own transfer or seeing every write completed before the read. For read-your-writes, return a commit position with the transfer receipt. Route the next balance request to a replica that has applied at least that position, using a new enough read snapshot. If it is behind, wait briefly or route that request to an authoritative reader. Other traffic can continue using replicas.

> [!example]- Reasoning and worked example
>
> A transfer commits at position 840. Replica A has received through 845 but applied only 832. Replica B has applied 843. A fresh snapshot on B meets the receipt’s minimum. If a separate deposit committed at 844 before the read, B may still miss it. A linearizable balance read needs a protocol that also establishes a current read boundary.

> [!question]- Interviewer follow-ups
>
> **Why not sleep for a fixed second?** Lag varies and a stalled replica may never catch up within that delay.
>
> **Can I compare positions across unrelated shards?** Only within the source history they describe. Track a position for each required source.
>
> **What if a failover loses the acknowledged write?** Detect that the original history cannot be satisfied and reconcile the transfer instead of accepting an unrelated larger counter.

> [!hint]- Quick revision
>
> Specify freshness, carry the commit position and check applied state in the correct history.
>
> **Search terms** · read-your-writes, replica lag, commit position, read barrier
>
> [Reference](https://jepsen.io/consistency/models/linearizable)
>
> [Related question DIST-002](<01 - Distributed systems Failures and consistency.md#dist-002>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-013

When would you choose single-leader, multi-leader or leaderless replication?

*Rank 16 · Replication and quorums · Compare · Medium*

> [!success]- Interview answer
>
> I’d choose a single leader when writes benefit from a clear serialization point and writers can tolerate reaching it. Multiple leaders can accept local changes in different regions, but concurrent edits need conflict rules. In a leaderless design a coordinator can contact several replicas directly and reconcile versions using the store’s protocol. I’d choose based on the operation’s invariant, the cost of remote coordination and whether concurrent values can be merged.

> [!example]- Reasoning and worked example
>
> A unique seat assignment needs one authoritative decision. A shared notebook could accept regional edits if users can merge concurrent changes. A shopping cart can use a leaderless replicated store if its add and remove semantics are defined. Simply taking the union can resurrect an item that a shopper deliberately removed.

> [!question]- Interviewer follow-ups
>
> **Does single leader mean one machine for all data?** Different shards can have different leaders.
>
> **Does leaderless mean no coordination?** Reads, writes and repair can still require communication among replicas.
>
> **Which case is hardest to merge?** Two irrevocable promises for one remaining resource require prevention or explicit business remediation.

> [!hint]- Quick revision
>
> Choose write authority by the conflict you can tolerate and the coordination you can afford.
>
> **Search terms** · single leader, multi-leader, leaderless, conflict resolution
>
> [Reference](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf)
>
> [Related question DIST-010](<02 - Distributed systems Replication and quorums.md#dist-010>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-014

With three replicas, compare R=1 W=3, R=2 W=2 and R=3 W=1 during a node outage.

*Rank 21 · Replication and quorums · Trace · Medium*

> [!success]- Interview answer
>
> With three fixed replicas and one unavailable, at most two can answer. A read requiring one response can finish, while a write requiring all three cannot. With two reads and two writes required, both operations can gather enough replies. With three reads and one write required, writes can finish but reads cannot. This describes response thresholds under the stated model. Additional protocol requirements can still block an operation.

> [!example]- Reasoning and worked example
>
> A and B are reachable and C is down. For R=2 and W=2, a write must reach A and B and a read must hear from both. With W=1 the writer can acknowledge after A alone. If A also fails before propagation, B lacks that update. Count surviving copies separately from successful responses.

> [!question]- Interviewer follow-ups
>
> **Does each option have read-write overlap when healthy?** Yes. Each pair sums to four, which exceeds three, assuming fixed membership.
>
> **Which option tolerates one failure for both reads and writes?** Two responses for each, assuming both survivors can participate.
>
> **Does overlap settle concurrent values?** No. The protocol still needs a version and conflict-resolution rule.

> [!hint]- Quick revision
>
> Count reachable replicas for each operation before discussing freshness or durability.
>
> **Search terms** · quorum availability, R W N, replica failure
>
> [Reference](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf)
>
> [Related question DIST-011](<02 - Distributed systems Replication and quorums.md#dist-011>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-015

A former primary returns after failover with extra writes. Can it simply rejoin as a follower?

*Rank 27 · Replication and quorums · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d keep the former primary fenced and out of the read pool until I know which history is authoritative. Compare log positions and terms to find the shared prefix. Preserve divergent entries for reconciliation before truncating or rebuilding according to the replication protocol. In an asynchronous system some of those entries may have been acknowledged to clients, so investigate their business effects separately.

> [!example]- Reasoning and worked example
>
> A and B agree through entry 80. A recorded payment P at 81 before isolation. B was promoted and its accepted history contains Q at 81. Equal index numbers do not imply equal entries. Preserve P’s operation ID, verify whether the provider actually charged it and submit any needed correction through the current owner. Rebuild A from the authoritative history.

> [!question]- Interviewer follow-ups
>
> **Can this happen to a committed Raft entry under normal assumptions?** A valid election preserves committed entries. Conflicting committed prefixes would indicate a serious invariant violation.
>
> **Why not append both suffixes?** They may contain conflicting allocations or duplicate external operations.
>
> **When can A serve reads again?** After validating its history, catching up to the required read boundary and confirming its current role.

> [!hint]- Quick revision
>
> Fence the old owner, identify the common prefix, reconcile outside effects and rebuild safely.
>
> **Search terms** · failover, divergent log, rejoin, reconciliation
>
> [Reference](https://raft.github.io/raft.pdf)
>
> [Related question DIST-031](<04 - Distributed systems Consensus and coordination.md#dist-031>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-016

How do read repair, hinted handoff and background anti-entropy address replica divergence?

*Rank 31 · Replication and quorums · Explain · Medium*

> [!success]- Interview answer
>
> Hinted handoff records a missed write for later delivery to an unavailable replica. Read repair discovers differences among replicas consulted by a read and propagates the reconciled version. Background anti-entropy periodically compares replica contents and repairs differences even for cold data. They cover different failure windows. All need a version and conflict policy to decide which state should survive.

> [!example]- Reasoning and worked example
>
> A and B accept revision 8 while C is down at 7. A stored hint can deliver 8 when C returns. If the hint expired, a read involving B and C could repair C. If nobody reads that key, scheduled range comparison can still find it. A read that touches only A and B cannot diagnose C’s stale copy.

> [!question]- Interviewer follow-ups
>
> **Is every repair synchronous with the user read?** That depends on the store. Some wait for repair and others schedule it asynchronously.
>
> **Why schedule background repair if handoff exists?** Hints are retained for a limited time and can themselves be lost.
>
> **What if the versions are concurrent?** Apply a defined merge or surface the conflict. Picking the highest local counter can discard an independent edit.

> [!hint]- Quick revision
>
> Handoff remembers missed work, reads expose some differences and anti-entropy covers cold ranges.
>
> **Search terms** · hinted handoff, read repair, anti-entropy
>
> [Reference](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf)
>
> [Related question DIST-013](<02 - Distributed systems Replication and quorums.md#dist-013>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-017

A sloppy quorum accepts writes on substitute nodes. Does R plus W greater than N still give the same guarantee?

*Rank 37 · Replication and quorums · Diagnose · Hard*

> [!success]- Interview answer
>
> The familiar overlap proof assumes both sets come from the same fixed population of N replicas. A sloppy quorum may accept responses from substitute nodes when preferred owners are unreachable. A write and a read can each collect enough responses while using disjoint physical nodes. I’d inspect the actual preference list and fallback rules before promising that the read observes a completed write.

> [!example]- Reasoning and worked example
>
> A key’s preferred replicas are A, B and C. During a partition, A and substitute D accept a write of 8. Another client reaches B and C, both still at 7. R and W are both two, so their sum exceeds the nominal three. Yet the actual responding sets A,D and B,C share no node. Repair may later propagate 8.

> [!question]- Interviewer follow-ups
>
> **Can a fixed quorum return the same result here?** With only A reachable among preferred replicas, this write could not obtain two preferred acknowledgements.
>
> **Does hinted handoff make the immediate read current?** It schedules eventual delivery and does not retroactively change that read.
>
> **What does the substitution buy?** More opportunities to accept requests during failures at the cost of weaker immediate visibility.

> [!hint]- Quick revision
>
> Write down the actual responding nodes before applying a quorum formula.
>
> **Search terms** · sloppy quorum, substitute replica, hinted handoff
>
> [Reference](https://www.allthingsdistributed.com/files/amazon-dynamo-sosp2007.pdf)
>
> [Related question DIST-011](<02 - Distributed systems Replication and quorums.md#dist-011>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-018

A region is lost. How would you estimate and test recovery point and recovery time objectives?

*Rank 43 · Replication and quorums · Design · Medium*

> [!success]- Interview answer
>
> The recovery point objective limits the acceptable loss of recent data, measured in time. The recovery time objective limits how long the service can remain disrupted before restoring the agreed functionality. I’d define the service boundary, capture acknowledged operation IDs and run a controlled region-loss exercise. Measure the latest complete recoverable history and the time until real user operations meet the recovery criteria.

> [!example]- Reasoning and worked example
>
> An outage starts at 14:00. The last verified consistent recovery point is 13:57, and validated read and write service returns at 14:22. The observed gap is three minutes and restoration takes 22 minutes. That meets a five-minute recovery point target but misses a 15-minute recovery time target by seven minutes.

> [!question]- Interviewer follow-ups
>
> **Does a three-minute gap prove exactly three minutes of writes were lost?** No. Reconcile actual acknowledged operations against the restored set.
>
> **When should the recovery timer stop?** At the agreed usable service level, including required dependencies and validation.
>
> **Why exercise return to the original region?** Failback can create conflicting writers or lose changes accepted during recovery.

> [!hint]- Quick revision
>
> Measure recoverable history and elapsed restoration time separately. Validate actual operations.
>
> **Search terms** · RPO, RTO, disaster recovery, failback
>
> [Reference](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_planning_for_recovery_objective_defined_recovery.html)
>
> [Related question DIST-015](<02 - Distributed systems Replication and quorums.md#dist-015>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)

## DIST-019

How do you prevent deleted data from reappearing when an offline replica rejoins?

*Rank 49 · Replication and quorums · Trace · Medium*

> [!success]- Interview answer
>
> I’d represent deletion with a versioned tombstone so replicas can distinguish a newer removal from an older value. Retain deletion information until the system can establish that stale copies cannot reintroduce the data. That may require repair acknowledgements, a bounded offline interval and a mandatory rebuild for older replicas. Backups and delayed replay paths must respect the same deletion history.

> [!example]- Reasoning and worked example
>
> A and B record deletion at revision 9 while C is offline with revision 7. If A and B discard all deletion evidence before C returns, a naive merge may interpret C’s value as missing data to copy back. With tombstone 9, repair removes C’s old value. If the deletion history is already gone, quarantine C and rebuild from an authoritative snapshot.

> [!question]- Interviewer follow-ups
>
> **Is a fixed retention period always enough?** Only when every possible stale source is repaired or excluded before that period expires.
>
> **What if the same key is intentionally recreated?** Give the new value a valid later generation and reject updates from the prior incarnation.
>
> **What should a restore drill include?** Restore an older snapshot, replay the deletion boundary and verify the removed value cannot be served.

> [!hint]- Quick revision
>
> A deletion needs durable evidence until every stale source is repaired or barred from rejoining.
>
> **Search terms** · tombstone, anti-entropy, replica resurrection
>
> [Reference](https://cassandra.apache.org/doc/latest/cassandra/managing/operating/compaction/tombstones.html)
>
> [Related question DIST-016](<02 - Distributed systems Replication and quorums.md#dist-016>) · [Return to ranked index](<00 - Distributed systems Interview Index.md>)
