# Distributed systems — 50 ranked SDE II interview questions

[Coverage review](<SDE II Distributed systems - Coverage Review.md>) · [Ranking notes](#ranking-notes) · [Distributed systems course](<../Revision Library/Distributed Systems/00.01 - Distributed Systems - Start Here.md>)

Assume crash and network faults unless stated otherwise. Name the invariant, the operation that can stop making progress and the assumptions needed for recovery. IDs stay fixed across rank changes.

## Ranks 1 to 10

### DIST-001

**1.** What does CAP actually say? Two regions lose contact and both receive requests for the last seat. What can you promise?

*Failures and consistency · Explain · Medium*

### DIST-010

**2.** Why replicate data? Compare synchronous and asynchronous replication when the primary fails immediately after acknowledging a write.

*Replication and quorums · Compare · Easy*

### DIST-002

**3.** How do linearizability, eventual consistency and read-your-writes differ after a profile update?

*Failures and consistency · Trace · Easy*

### DIST-020

**4.** How is sharding different from replication? Choose a shard key for a multi-tenant order system.

*Sharding and placement · Design · Easy*

### DIST-011

**5.** With five replicas, three write acknowledgements and three read responses, what does quorum overlap guarantee? Is that enough for linearizability?

*Replication and quorums · Trace · Hard*

### DIST-028

**6.** A paused worker resumes after its lease expires and a replacement takes over. Which component can reject its stale write?

*Consensus and coordination · Diagnose · Medium*

### DIST-003

**7.** A remote call times out. What can the caller infer about the server, and how should it handle an uncertain write?

*Failures and consistency · Diagnose · Easy*

### DIST-029

**8.** What problem does consensus solve? Why does electing a leader alone not make a replicated service safe?

*Consensus and coordination · Explain · Medium*

### DIST-021

**9.** How does consistent hashing reduce key movement when adding a node? Walk through a small ring.

*Sharding and placement · Trace · Medium*

### DIST-030

**10.** Walk through a Raft leader election and the commitment of a new log entry in a five-node cluster.

*Consensus and coordination · Trace · Hard*

## Ranks 11 to 20

### DIST-012

**11.** A read replica shows yesterday’s balance after a successful transfer. How would you provide a fresh read without routing every query to the primary?

*Replication and quorums · Diagnose · Easy*

### DIST-022

**12.** One tenant owns half the traffic. Why might adding shards fail to help, and what would you change?

*Sharding and placement · Diagnose · Medium*

### DIST-037

**13.** Why can two servers disagree about which update happened first? Compare wall clocks, monotonic clocks and logical clocks.

*Time and ordering · Explain · Easy*

### DIST-043

**14.** How do two-phase commit and consensus differ? What happens if the coordinator fails after prepare?

*Transactions and recovery · Compare · Hard*

### DIST-031

**15.** A cluster splits into three nodes and two nodes. Can both sides have a leader, and which side can commit?

*Consensus and coordination · Diagnose · Medium*

### DIST-013

**16.** When would you choose single-leader, multi-leader or leaderless replication?

*Replication and quorums · Compare · Medium*

### DIST-044

**17.** How do you make a retried money transfer safe when the result of the first request is unknown?

*Transactions and recovery · Design · Medium*

### DIST-004

**18.** Can a database be serializable but still return a stale value? How does strict serializability change the answer?

*Failures and consistency · Compare · Hard*

### DIST-023

**19.** How would you move a live shard to another node without losing writes or serving two primaries?

*Sharding and placement · Design · Hard*

### DIST-038

**20.** Given two processes exchanging messages, how do Lamport clocks advance? Can a smaller timestamp prove causation?

*Time and ordering · Trace · Medium*

## Ranks 21 to 30

### DIST-014

**21.** With three replicas, compare R=1 W=3, R=2 W=2 and R=3 W=1 during a node outage.

*Replication and quorums · Trace · Medium*

### DIST-005

**22.** What is the difference between safety and liveness? Show a lock service that preserves one while losing the other.

*Failures and consistency · Design · Easy*

### DIST-032

**23.** What is the difference between a distributed lock, a lease and a fencing token? Is a random owner ID enough?

*Consensus and coordination · Compare · Medium*

### DIST-039

**24.** How do vector clocks distinguish an older update from a concurrent one? Show a merge.

*Time and ordering · Trace · Medium*

### DIST-045

**25.** Two doctors independently go off call under snapshot isolation. Why can both transactions commit and how do you prevent it?

*Transactions and recovery · Diagnose · Hard*

### DIST-024

**26.** When would you use range, hash or directory-based partitioning for a growing data set?

*Sharding and placement · Compare · Easy*

### DIST-015

**27.** A former primary returns after failover with extra writes. Can it simply rejoin as a follower?

*Replication and quorums · Diagnose · Medium*

### DIST-033

**28.** Why does a crash-tolerant consensus group usually need five voting members to tolerate two unavailable members?

*Consensus and coordination · Explain · Medium*

### DIST-006

**29.** Can a user see their own write and still observe time going backwards? Compare session guarantees.

*Failures and consistency · Trace · Medium*

### DIST-046

**30.** Can a distributed system guarantee exactly-once execution when replies can be lost? What guarantee would you offer instead?

*Transactions and recovery · Design · Medium*

## Ranks 31 to 40

### DIST-016

**31.** How do read repair, hinted handoff and background anti-entropy address replica divergence?

*Replication and quorums · Explain · Medium*

### DIST-025

**32.** How do you paginate a globally ordered feed across shards while new posts arrive?

*Sharding and placement · Design · Medium*

### DIST-034

**33.** Why can an isolated former leader return stale data even if it refuses writes? How do you make leader reads safe?

*Consensus and coordination · Trace · Hard*

### DIST-040

**34.** Last-write-wins loses a customer edit after a clock jump. What alternatives would you consider?

*Time and ordering · Diagnose · Medium*

### DIST-007

**35.** How does PACELC extend the discussion beyond CAP? Give a normal-operation latency trade-off.

*Failures and consistency · Explain · Medium*

### DIST-047

**36.** How would you reserve the last unit across two regions without overselling? Can both keep selling during a partition?

*Transactions and recovery · Trace · Medium*

### DIST-017

**37.** A sloppy quorum accepts writes on substitute nodes. Does R plus W greater than N still give the same guarantee?

*Replication and quorums · Diagnose · Hard*

### DIST-026

**38.** A query fans out to 100 shards. Why does its tail latency rise even when individual shards look healthy?

*Sharding and placement · Design · Medium*

### DIST-035

**39.** How do you safely replace voting members of a live consensus cluster?

*Consensus and coordination · Diagnose · Hard*

### DIST-041

**40.** How would you generate globally unique IDs across regions? Does sorting them prove causal order?

*Time and ordering · Design · Medium*

## Ranks 41 to 50

### DIST-008

**41.** How do heartbeat timeouts and failure detectors behave during a long pause? What should trigger failover?

*Failures and consistency · Diagnose · Medium*

### DIST-048

**42.** When can a CRDT converge without coordination? Can a convergent counter enforce a stock limit?

*Transactions and recovery · Explain · Medium*

### DIST-018

**43.** A region is lost. How would you estimate and test recovery point and recovery time objectives?

*Replication and quorums · Design · Medium*

### DIST-027

**44.** How do you enforce unique usernames when account records are sharded by user ID?

*Sharding and placement · Trace · Medium*

### DIST-036

**45.** Why can a fully asynchronous consensus algorithm stall even with one crash? What practical assumptions allow progress?

*Consensus and coordination · Explain · Hard*

### DIST-042

**46.** Can a hybrid logical clock replace a consensus protocol? What does it preserve when physical time moves backward?

*Time and ordering · Diagnose · Medium*

### DIST-049

**47.** How would you recover a consistent snapshot when services keep processing messages during backup?

*Transactions and recovery · Design · Hard*

### DIST-009

**48.** How would you test a store’s linearizability claim under retries and partitions?

*Failures and consistency · Evaluate · Hard*

### DIST-019

**49.** How do you prevent deleted data from reappearing when an offline replica rejoins?

*Replication and quorums · Trace · Medium*

### DIST-050

**50.** Design a multi-region booking service. Which guarantees survive a network split, leader failure and delayed payment confirmation?

*Transactions and recovery · Design · Hard*

## Ranking notes

Start with failure scenarios that expose the guarantees behind common SDE II design decisions. Later ranks isolate narrower counterexamples and protocol assumptions. An [Amazon SDE II candidate account](https://leetcode.com/discuss/post/6841317/amazon-sde-2-interview-experience-by-cla-9dxb/) mentions consistent hashing and database choices. It is a qualitative signal. The ordering reflects editorial judgment rather than measured frequency.
