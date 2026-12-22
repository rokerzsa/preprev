# Distributed systems interview index

[Master question index](<../../00.01 - Master Question Index.md>) · [All interview routes](<../../00.00 - Start Here.md>)

Assume crash and network faults unless stated otherwise. Name the invariant, the operation that can stop making progress and the assumptions needed for recovery. Try the question before opening the answer. Ranks reflect study priority.

## Ranks 1 to 10

**1.** [DIST-001](<01 - Distributed systems Failures and consistency.md#dist-001>) · What does CAP actually say? Two regions lose contact and both receive requests for the last seat. What can you promise?

**2.** [DIST-010](<02 - Distributed systems Replication and quorums.md#dist-010>) · Why replicate data? Compare synchronous and asynchronous replication when the primary fails immediately after acknowledging a write.

**3.** [DIST-002](<01 - Distributed systems Failures and consistency.md#dist-002>) · How do linearizability, eventual consistency and read-your-writes differ after a profile update?

**4.** [DIST-020](<03 - Distributed systems Sharding and placement.md#dist-020>) · How is sharding different from replication? Choose a shard key for a multi-tenant order system.

**5.** [DIST-011](<02 - Distributed systems Replication and quorums.md#dist-011>) · With five replicas, three write acknowledgements and three read responses, what does quorum overlap guarantee? Is that enough for linearizability?

**6.** [DIST-028](<04 - Distributed systems Consensus and coordination.md#dist-028>) · A paused worker resumes after its lease expires and a replacement takes over. Which component can reject its stale write?

**7.** [DIST-003](<01 - Distributed systems Failures and consistency.md#dist-003>) · A remote call times out. What can the caller infer about the server, and how should it handle an uncertain write?

**8.** [DIST-029](<04 - Distributed systems Consensus and coordination.md#dist-029>) · What problem does consensus solve? Why does electing a leader alone not make a replicated service safe?

**9.** [DIST-021](<03 - Distributed systems Sharding and placement.md#dist-021>) · How does consistent hashing reduce key movement when adding a node? Walk through a small ring.

**10.** [DIST-030](<04 - Distributed systems Consensus and coordination.md#dist-030>) · Walk through a Raft leader election and the commitment of a new log entry in a five-node cluster.

## Ranks 11 to 25

**11.** [DIST-012](<02 - Distributed systems Replication and quorums.md#dist-012>) · A read replica shows yesterday’s balance after a successful transfer. How would you provide a fresh read without routing every query to the primary?

**12.** [DIST-022](<03 - Distributed systems Sharding and placement.md#dist-022>) · One tenant owns half the traffic. Why might adding shards fail to help, and what would you change?

**13.** [DIST-037](<05 - Distributed systems Time and ordering.md#dist-037>) · Why can two servers disagree about which update happened first? Compare wall clocks, monotonic clocks and logical clocks.

**14.** [DIST-043](<06 - Distributed systems Transactions and recovery.md#dist-043>) · How do two-phase commit and consensus differ? What happens if the coordinator fails after prepare?

**15.** [DIST-031](<04 - Distributed systems Consensus and coordination.md#dist-031>) · A cluster splits into three nodes and two nodes. Can both sides have a leader, and which side can commit?

**16.** [DIST-013](<02 - Distributed systems Replication and quorums.md#dist-013>) · When would you choose single-leader, multi-leader or leaderless replication?

**17.** [DIST-044](<06 - Distributed systems Transactions and recovery.md#dist-044>) · How do you make a retried money transfer safe when the result of the first request is unknown?

**18.** [DIST-004](<01 - Distributed systems Failures and consistency.md#dist-004>) · Can a database be serializable but still return a stale value? How does strict serializability change the answer?

**19.** [DIST-023](<03 - Distributed systems Sharding and placement.md#dist-023>) · How would you move a live shard to another node without losing writes or serving two primaries?

**20.** [DIST-038](<05 - Distributed systems Time and ordering.md#dist-038>) · Given two processes exchanging messages, how do Lamport clocks advance? Can a smaller timestamp prove causation?

**21.** [DIST-014](<02 - Distributed systems Replication and quorums.md#dist-014>) · With three replicas, compare R=1 W=3, R=2 W=2 and R=3 W=1 during a node outage.

**22.** [DIST-005](<01 - Distributed systems Failures and consistency.md#dist-005>) · What is the difference between safety and liveness? Show a lock service that preserves one while losing the other.

**23.** [DIST-032](<04 - Distributed systems Consensus and coordination.md#dist-032>) · What is the difference between a distributed lock, a lease and a fencing token? Is a random owner ID enough?

**24.** [DIST-039](<05 - Distributed systems Time and ordering.md#dist-039>) · How do vector clocks distinguish an older update from a concurrent one? Show a merge.

**25.** [DIST-045](<06 - Distributed systems Transactions and recovery.md#dist-045>) · Two doctors independently go off call under snapshot isolation. Why can both transactions commit and how do you prevent it?

## Ranks 26 to 50

**26.** [DIST-024](<03 - Distributed systems Sharding and placement.md#dist-024>) · When would you use range, hash or directory-based partitioning for a growing data set?

**27.** [DIST-015](<02 - Distributed systems Replication and quorums.md#dist-015>) · A former primary returns after failover with extra writes. Can it simply rejoin as a follower?

**28.** [DIST-033](<04 - Distributed systems Consensus and coordination.md#dist-033>) · Why does a crash-tolerant consensus group usually need five voting members to tolerate two unavailable members?

**29.** [DIST-006](<01 - Distributed systems Failures and consistency.md#dist-006>) · Can a user see their own write and still observe time going backwards? Compare session guarantees.

**30.** [DIST-046](<06 - Distributed systems Transactions and recovery.md#dist-046>) · Can a distributed system guarantee exactly-once execution when replies can be lost? What guarantee would you offer instead?

**31.** [DIST-016](<02 - Distributed systems Replication and quorums.md#dist-016>) · How do read repair, hinted handoff and background anti-entropy address replica divergence?

**32.** [DIST-025](<03 - Distributed systems Sharding and placement.md#dist-025>) · How do you paginate a globally ordered feed across shards while new posts arrive?

**33.** [DIST-034](<04 - Distributed systems Consensus and coordination.md#dist-034>) · Why can an isolated former leader return stale data even if it refuses writes? How do you make leader reads safe?

**34.** [DIST-040](<05 - Distributed systems Time and ordering.md#dist-040>) · Last-write-wins loses a customer edit after a clock jump. What alternatives would you consider?

**35.** [DIST-007](<01 - Distributed systems Failures and consistency.md#dist-007>) · How does PACELC extend the discussion beyond CAP? Give a normal-operation latency trade-off.

**36.** [DIST-047](<06 - Distributed systems Transactions and recovery.md#dist-047>) · How would you reserve the last unit across two regions without overselling? Can both keep selling during a partition?

**37.** [DIST-017](<02 - Distributed systems Replication and quorums.md#dist-017>) · A sloppy quorum accepts writes on substitute nodes. Does R plus W greater than N still give the same guarantee?

**38.** [DIST-026](<03 - Distributed systems Sharding and placement.md#dist-026>) · A query fans out to 100 shards. Why does its tail latency rise even when individual shards look healthy?

**39.** [DIST-035](<04 - Distributed systems Consensus and coordination.md#dist-035>) · How do you safely replace voting members of a live consensus cluster?

**40.** [DIST-041](<05 - Distributed systems Time and ordering.md#dist-041>) · How would you generate globally unique IDs across regions? Does sorting them prove causal order?

**41.** [DIST-008](<01 - Distributed systems Failures and consistency.md#dist-008>) · How do heartbeat timeouts and failure detectors behave during a long pause? What should trigger failover?

**42.** [DIST-048](<06 - Distributed systems Transactions and recovery.md#dist-048>) · When can a CRDT converge without coordination? Can a convergent counter enforce a stock limit?

**43.** [DIST-018](<02 - Distributed systems Replication and quorums.md#dist-018>) · A region is lost. How would you estimate and test recovery point and recovery time objectives?

**44.** [DIST-027](<03 - Distributed systems Sharding and placement.md#dist-027>) · How do you enforce unique usernames when account records are sharded by user ID?

**45.** [DIST-036](<04 - Distributed systems Consensus and coordination.md#dist-036>) · Why can a fully asynchronous consensus algorithm stall even with one crash? What practical assumptions allow progress?

**46.** [DIST-042](<05 - Distributed systems Time and ordering.md#dist-042>) · Can a hybrid logical clock replace a consensus protocol? What does it preserve when physical time moves backward?

**47.** [DIST-049](<06 - Distributed systems Transactions and recovery.md#dist-049>) · How would you recover a consistent snapshot when services keep processing messages during backup?

**48.** [DIST-009](<01 - Distributed systems Failures and consistency.md#dist-009>) · How would you test a store’s linearizability claim under retries and partitions?

**49.** [DIST-019](<02 - Distributed systems Replication and quorums.md#dist-019>) · How do you prevent deleted data from reappearing when an offline replica rejoins?

**50.** [DIST-050](<06 - Distributed systems Transactions and recovery.md#dist-050>) · Design a multi-region booking service. Which guarantees survive a network split, leader failure and delayed payment confirmation?

## By topic

**Failures and consistency** · [DIST-001](<01 - Distributed systems Failures and consistency.md#dist-001>) · [DIST-002](<01 - Distributed systems Failures and consistency.md#dist-002>) · [DIST-003](<01 - Distributed systems Failures and consistency.md#dist-003>) · [DIST-004](<01 - Distributed systems Failures and consistency.md#dist-004>) · [DIST-005](<01 - Distributed systems Failures and consistency.md#dist-005>) · [DIST-006](<01 - Distributed systems Failures and consistency.md#dist-006>) · [DIST-007](<01 - Distributed systems Failures and consistency.md#dist-007>) · [DIST-008](<01 - Distributed systems Failures and consistency.md#dist-008>) · [DIST-009](<01 - Distributed systems Failures and consistency.md#dist-009>)

**Replication and quorums** · [DIST-010](<02 - Distributed systems Replication and quorums.md#dist-010>) · [DIST-011](<02 - Distributed systems Replication and quorums.md#dist-011>) · [DIST-012](<02 - Distributed systems Replication and quorums.md#dist-012>) · [DIST-013](<02 - Distributed systems Replication and quorums.md#dist-013>) · [DIST-014](<02 - Distributed systems Replication and quorums.md#dist-014>) · [DIST-015](<02 - Distributed systems Replication and quorums.md#dist-015>) · [DIST-016](<02 - Distributed systems Replication and quorums.md#dist-016>) · [DIST-017](<02 - Distributed systems Replication and quorums.md#dist-017>) · [DIST-018](<02 - Distributed systems Replication and quorums.md#dist-018>) · [DIST-019](<02 - Distributed systems Replication and quorums.md#dist-019>)

**Sharding and placement** · [DIST-020](<03 - Distributed systems Sharding and placement.md#dist-020>) · [DIST-021](<03 - Distributed systems Sharding and placement.md#dist-021>) · [DIST-022](<03 - Distributed systems Sharding and placement.md#dist-022>) · [DIST-023](<03 - Distributed systems Sharding and placement.md#dist-023>) · [DIST-024](<03 - Distributed systems Sharding and placement.md#dist-024>) · [DIST-025](<03 - Distributed systems Sharding and placement.md#dist-025>) · [DIST-026](<03 - Distributed systems Sharding and placement.md#dist-026>) · [DIST-027](<03 - Distributed systems Sharding and placement.md#dist-027>)

**Consensus and coordination** · [DIST-028](<04 - Distributed systems Consensus and coordination.md#dist-028>) · [DIST-029](<04 - Distributed systems Consensus and coordination.md#dist-029>) · [DIST-030](<04 - Distributed systems Consensus and coordination.md#dist-030>) · [DIST-031](<04 - Distributed systems Consensus and coordination.md#dist-031>) · [DIST-032](<04 - Distributed systems Consensus and coordination.md#dist-032>) · [DIST-033](<04 - Distributed systems Consensus and coordination.md#dist-033>) · [DIST-034](<04 - Distributed systems Consensus and coordination.md#dist-034>) · [DIST-035](<04 - Distributed systems Consensus and coordination.md#dist-035>) · [DIST-036](<04 - Distributed systems Consensus and coordination.md#dist-036>)

**Time and ordering** · [DIST-037](<05 - Distributed systems Time and ordering.md#dist-037>) · [DIST-038](<05 - Distributed systems Time and ordering.md#dist-038>) · [DIST-039](<05 - Distributed systems Time and ordering.md#dist-039>) · [DIST-040](<05 - Distributed systems Time and ordering.md#dist-040>) · [DIST-041](<05 - Distributed systems Time and ordering.md#dist-041>) · [DIST-042](<05 - Distributed systems Time and ordering.md#dist-042>)

**Transactions and recovery** · [DIST-043](<06 - Distributed systems Transactions and recovery.md#dist-043>) · [DIST-044](<06 - Distributed systems Transactions and recovery.md#dist-044>) · [DIST-045](<06 - Distributed systems Transactions and recovery.md#dist-045>) · [DIST-046](<06 - Distributed systems Transactions and recovery.md#dist-046>) · [DIST-047](<06 - Distributed systems Transactions and recovery.md#dist-047>) · [DIST-048](<06 - Distributed systems Transactions and recovery.md#dist-048>) · [DIST-049](<06 - Distributed systems Transactions and recovery.md#dist-049>) · [DIST-050](<06 - Distributed systems Transactions and recovery.md#dist-050>)

## By exercise

**Explain** · [DIST-001](<01 - Distributed systems Failures and consistency.md#dist-001>) · [DIST-029](<04 - Distributed systems Consensus and coordination.md#dist-029>) · [DIST-037](<05 - Distributed systems Time and ordering.md#dist-037>) · [DIST-033](<04 - Distributed systems Consensus and coordination.md#dist-033>) · [DIST-016](<02 - Distributed systems Replication and quorums.md#dist-016>) · [DIST-007](<01 - Distributed systems Failures and consistency.md#dist-007>) · [DIST-048](<06 - Distributed systems Transactions and recovery.md#dist-048>) · [DIST-036](<04 - Distributed systems Consensus and coordination.md#dist-036>)

**Compare** · [DIST-010](<02 - Distributed systems Replication and quorums.md#dist-010>) · [DIST-043](<06 - Distributed systems Transactions and recovery.md#dist-043>) · [DIST-013](<02 - Distributed systems Replication and quorums.md#dist-013>) · [DIST-004](<01 - Distributed systems Failures and consistency.md#dist-004>) · [DIST-032](<04 - Distributed systems Consensus and coordination.md#dist-032>) · [DIST-024](<03 - Distributed systems Sharding and placement.md#dist-024>)

**Trace** · [DIST-002](<01 - Distributed systems Failures and consistency.md#dist-002>) · [DIST-011](<02 - Distributed systems Replication and quorums.md#dist-011>) · [DIST-021](<03 - Distributed systems Sharding and placement.md#dist-021>) · [DIST-030](<04 - Distributed systems Consensus and coordination.md#dist-030>) · [DIST-038](<05 - Distributed systems Time and ordering.md#dist-038>) · [DIST-014](<02 - Distributed systems Replication and quorums.md#dist-014>) · [DIST-039](<05 - Distributed systems Time and ordering.md#dist-039>) · [DIST-006](<01 - Distributed systems Failures and consistency.md#dist-006>) · [DIST-034](<04 - Distributed systems Consensus and coordination.md#dist-034>) · [DIST-047](<06 - Distributed systems Transactions and recovery.md#dist-047>) · [DIST-027](<03 - Distributed systems Sharding and placement.md#dist-027>) · [DIST-019](<02 - Distributed systems Replication and quorums.md#dist-019>)

**Design** · [DIST-020](<03 - Distributed systems Sharding and placement.md#dist-020>) · [DIST-044](<06 - Distributed systems Transactions and recovery.md#dist-044>) · [DIST-023](<03 - Distributed systems Sharding and placement.md#dist-023>) · [DIST-005](<01 - Distributed systems Failures and consistency.md#dist-005>) · [DIST-046](<06 - Distributed systems Transactions and recovery.md#dist-046>) · [DIST-025](<03 - Distributed systems Sharding and placement.md#dist-025>) · [DIST-026](<03 - Distributed systems Sharding and placement.md#dist-026>) · [DIST-041](<05 - Distributed systems Time and ordering.md#dist-041>) · [DIST-018](<02 - Distributed systems Replication and quorums.md#dist-018>) · [DIST-049](<06 - Distributed systems Transactions and recovery.md#dist-049>) · [DIST-050](<06 - Distributed systems Transactions and recovery.md#dist-050>)

**Diagnose** · [DIST-028](<04 - Distributed systems Consensus and coordination.md#dist-028>) · [DIST-003](<01 - Distributed systems Failures and consistency.md#dist-003>) · [DIST-012](<02 - Distributed systems Replication and quorums.md#dist-012>) · [DIST-022](<03 - Distributed systems Sharding and placement.md#dist-022>) · [DIST-031](<04 - Distributed systems Consensus and coordination.md#dist-031>) · [DIST-045](<06 - Distributed systems Transactions and recovery.md#dist-045>) · [DIST-015](<02 - Distributed systems Replication and quorums.md#dist-015>) · [DIST-040](<05 - Distributed systems Time and ordering.md#dist-040>) · [DIST-017](<02 - Distributed systems Replication and quorums.md#dist-017>) · [DIST-035](<04 - Distributed systems Consensus and coordination.md#dist-035>) · [DIST-008](<01 - Distributed systems Failures and consistency.md#dist-008>) · [DIST-042](<05 - Distributed systems Time and ordering.md#dist-042>)

**Evaluate** · [DIST-009](<01 - Distributed systems Failures and consistency.md#dist-009>)
