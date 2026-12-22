# Distributed systems coverage and prompt review

[Ranked questions](<SDE II Distributed systems - Ranked Questions.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

## Selection decisions

Use the [existing course](<../Revision Library/Distributed Systems/00.01 - Distributed Systems - Start Here.md>) for deeper study. These interview prompts ask candidates to predict an observable result, defend a trade-off and explain a counterexample. Keep product-specific Kafka, Redis and HTTP behavior in the dedicated banks.

## Verification strategy

Enumerate small quorum sets, check histories against real-time constraints and simulate late writes at the protected store. Test placement, clocks and recovery examples against explicit initial state. Distinguish illustrative traces from implementation or protocol proofs.

| ID | Rank | Topic | Required demonstration |
| --- | ---: | --- | --- |
| [DIST-001](<SDE II Distributed systems - Ranked Questions.md#dist-001>) | 1 | Failures and consistency | Define availability and linearizability during a partition using a conditional reservation. |
| [DIST-010](<SDE II Distributed systems - Ranked Questions.md#dist-010>) | 2 | Replication and quorums | Follow a write through acknowledgement, durable replicas and promotion. |
| [DIST-002](<SDE II Distributed systems - Ranked Questions.md#dist-002>) | 3 | Failures and consistency | Evaluate a concrete real-time history for two users. |
| [DIST-020](<SDE II Distributed systems - Ranked Questions.md#dist-020>) | 4 | Sharding and placement | Separate distribution from redundancy and account for skew and query locality. |
| [DIST-011](<SDE II Distributed systems - Ranked Questions.md#dist-011>) | 5 | Replication and quorums | Compute minimum intersection and expose a partial-write counterexample. |
| [DIST-028](<SDE II Distributed systems - Ranked Questions.md#dist-028>) | 6 | Consensus and coordination | Trace increasing fencing generations and atomic enforcement at the protected store. |
| [DIST-003](<SDE II Distributed systems - Ranked Questions.md#dist-003>) | 7 | Failures and consistency | Compare crash, delay and response loss with safe intent recovery. |
| [DIST-029](<SDE II Distributed systems - Ranked Questions.md#dist-029>) | 8 | Consensus and coordination | Distinguish a leader claim from a committed decision. |
| [DIST-021](<SDE II Distributed systems - Ranked Questions.md#dist-021>) | 9 | Sharding and placement | Compute ownership changes and explain virtual nodes. |
| [DIST-030](<SDE II Distributed systems - Ranked Questions.md#dist-030>) | 10 | Consensus and coordination | Trace terms, votes, log freshness and majority replication. |
| [DIST-012](<SDE II Distributed systems - Ranked Questions.md#dist-012>) | 11 | Replication and quorums | Use commit positions, bounded waits and safe fallback. |
| [DIST-022](<SDE II Distributed systems - Ranked Questions.md#dist-022>) | 12 | Sharding and placement | Identify an indivisible hot key and a safe secondary distribution dimension. |
| [DIST-037](<SDE II Distributed systems - Ranked Questions.md#dist-037>) | 13 | Time and ordering | Separate elapsed time, real-world timestamps and causality. |
| [DIST-043](<SDE II Distributed systems - Ranked Questions.md#dist-043>) | 14 | Transactions and recovery | Contrast atomic commitment with agreement and explain blocking. |
| [DIST-031](<SDE II Distributed systems - Ranked Questions.md#dist-031>) | 15 | Consensus and coordination | Distinguish local leadership beliefs from majority authority. |
| [DIST-013](<SDE II Distributed systems - Ranked Questions.md#dist-013>) | 16 | Replication and quorums | Compare latency, conflict handling and authority under network loss. |
| [DIST-044](<SDE II Distributed systems - Ranked Questions.md#dist-044>) | 17 | Transactions and recovery | Bind an operation key to parameters and commit the result with ledger effects. |
| [DIST-004](<SDE II Distributed systems - Ranked Questions.md#dist-004>) | 18 | Failures and consistency | Compare transaction ordering with real-time precedence. |
| [DIST-023](<SDE II Distributed systems - Ranked Questions.md#dist-023>) | 19 | Sharding and placement | Copy a snapshot, catch up changes, fence writers and migrate routing. |
| [DIST-038](<SDE II Distributed systems - Ranked Questions.md#dist-038>) | 20 | Time and ordering | Calculate local and receive events and show the missing converse. |
| [DIST-014](<SDE II Distributed systems - Ranked Questions.md#dist-014>) | 21 | Replication and quorums | Calculate which operations can collect enough responses. |
| [DIST-005](<SDE II Distributed systems - Ranked Questions.md#dist-005>) | 22 | Failures and consistency | Name an invariant, a progress property and assumptions for recovery. |
| [DIST-032](<SDE II Distributed systems - Ranked Questions.md#dist-032>) | 23 | Consensus and coordination | Separate safe release, expiry and stale writer rejection. |
| [DIST-039](<SDE II Distributed systems - Ranked Questions.md#dist-039>) | 24 | Time and ordering | Apply componentwise comparison and merge metadata separately from values. |
| [DIST-045](<SDE II Distributed systems - Ranked Questions.md#dist-045>) | 25 | Transactions and recovery | Demonstrate write skew and protect a cross-row invariant. |
| [DIST-024](<SDE II Distributed systems - Ranked Questions.md#dist-024>) | 26 | Sharding and placement | Compare ordered scans, redistribution, hot ranges and routing metadata. |
| [DIST-015](<SDE II Distributed systems - Ranked Questions.md#dist-015>) | 27 | Replication and quorums | Reconcile divergent history and fence stale leadership. |
| [DIST-033](<SDE II Distributed systems - Ranked Questions.md#dist-033>) | 28 | Consensus and coordination | Derive majority intersection and explain failure domains. |
| [DIST-006](<SDE II Distributed systems - Ranked Questions.md#dist-006>) | 29 | Failures and consistency | Separate monotonic reads, read-your-writes and cross-client visibility. |
| [DIST-046](<SDE II Distributed systems - Ranked Questions.md#dist-046>) | 30 | Transactions and recovery | Show ambiguity and scope duplicate-safe effects. |
| [DIST-016](<SDE II Distributed systems - Ranked Questions.md#dist-016>) | 31 | Replication and quorums | Trace a missed write and compare repair coverage. |
| [DIST-025](<SDE II Distributed systems - Ranked Questions.md#dist-025>) | 32 | Sharding and placement | Use stable tie-breaking, cursor boundaries and snapshot assumptions. |
| [DIST-034](<SDE II Distributed systems - Ranked Questions.md#dist-034>) | 33 | Consensus and coordination | Confirm leadership and wait for the state machine to apply the read boundary. |
| [DIST-040](<SDE II Distributed systems - Ranked Questions.md#dist-040>) | 34 | Time and ordering | Contrast timestamp resolution, conditional writes and domain merges. |
| [DIST-007](<SDE II Distributed systems - Ranked Questions.md#dist-007>) | 35 | Failures and consistency | Analyze the healthy path separately from the partition path. |
| [DIST-047](<SDE II Distributed systems - Ranked Questions.md#dist-047>) | 36 | Transactions and recovery | Compare coordination with escrow and preallocated rights. |
| [DIST-017](<SDE II Distributed systems - Ranked Questions.md#dist-017>) | 37 | Replication and quorums | Construct disjoint responding sets and explain reconciliation. |
| [DIST-026](<SDE II Distributed systems - Ranked Questions.md#dist-026>) | 38 | Sharding and placement | Compute an all-shard probability and identify correlated delays. |
| [DIST-035](<SDE II Distributed systems - Ranked Questions.md#dist-035>) | 39 | Consensus and coordination | Demonstrate unsafe disjoint majorities and staged membership overlap. |
| [DIST-041](<SDE II Distributed systems - Ranked Questions.md#dist-041>) | 40 | Time and ordering | Compare random IDs, ranges and time-based IDs under clock rollback. |
| [DIST-008](<SDE II Distributed systems - Ranked Questions.md#dist-008>) | 41 | Failures and consistency | Treat suspicion as evidence and separate election from authority. |
| [DIST-048](<SDE II Distributed systems - Ranked Questions.md#dist-048>) | 42 | Transactions and recovery | Trace a merge and separate convergence from business invariants. |
| [DIST-018](<SDE II Distributed systems - Ranked Questions.md#dist-018>) | 43 | Replication and quorums | Define measurement boundaries and validate restore and failover with evidence. |
| [DIST-027](<SDE II Distributed systems - Ranked Questions.md#dist-027>) | 44 | Sharding and placement | Introduce a single name owner and recover incomplete claims. |
| [DIST-036](<SDE II Distributed systems - Ranked Questions.md#dist-036>) | 45 | Consensus and coordination | Explain the FLP boundary and eventual timing assumptions. |
| [DIST-042](<SDE II Distributed systems - Ranked Questions.md#dist-042>) | 46 | Time and ordering | Separate timestamp assignment from agreement and visibility. |
| [DIST-049](<SDE II Distributed systems - Ranked Questions.md#dist-049>) | 47 | Transactions and recovery | Define a consistent cut and account for in-flight messages. |
| [DIST-009](<SDE II Distributed systems - Ranked Questions.md#dist-009>) | 48 | Failures and consistency | Record invocation and response intervals, model uncertain outcomes and test histories. |
| [DIST-019](<SDE II Distributed systems - Ranked Questions.md#dist-019>) | 49 | Replication and quorums | Coordinate tombstone retention, replica repair and safe rebuild. |
| [DIST-050](<SDE II Distributed systems - Ranked Questions.md#dist-050>) | 50 | Transactions and recovery | Integrate a single allocation authority, safe failover and payment recovery. |
