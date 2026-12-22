# Redis and caching coverage and prompt review

[Ranked questions](<SDE II Redis and caching - Ranked Questions.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

## Selection decisions

Start with cache-aside and the twenty-instance stampede exercise. Separate stale fills from lost invalidations, hot keys from large values, and cache durability from correctness of an external payment. Cover data modelling, expiration, eviction, rate limiting, lock expiry, persistence, replication, partitioning and incident response. Reserve Kafka broker mechanics and general consensus theory for their own banks.

## Verification strategy

Check timing and capacity assumptions with deterministic examples. Distinguish model results from live Redis behavior. Check the source index and practice prompts as answers land. Defer website verification until the documentation is complete.

| ID | Rank | Topic | Required demonstration |
| --- | ---: | --- | --- |
| [REDIS-001](<SDE II Redis and caching - Ranked Questions.md#redis-001>) | 1 | Cache strategies | Trace the source of truth and the client response. |
| [REDIS-008](<SDE II Redis and caching - Ranked Questions.md#redis-008>) | 2 | Freshness and concurrency | Bound duplicate work under explicit timing assumptions. |
| [REDIS-009](<SDE II Redis and caching - Ranked Questions.md#redis-009>) | 3 | Freshness and concurrency | Interleave two operations and guard publication. |
| [REDIS-016](<SDE II Redis and caching - Ranked Questions.md#redis-016>) | 4 | Data structures | Choose commands by required operations. |
| [REDIS-023](<SDE II Redis and caching - Ranked Questions.md#redis-023>) | 5 | Capacity and latency | Separate invalidation by time from memory pressure. |
| [REDIS-002](<SDE II Redis and caching - Ranked Questions.md#redis-002>) | 6 | Cache strategies | Identify who loads and who acknowledges a write. |
| [REDIS-030](<SDE II Redis and caching - Ranked Questions.md#redis-030>) | 7 | Atomic operations | Trace increments, expiry and burst behavior. |
| [REDIS-024](<SDE II Redis and caching - Ranked Questions.md#redis-024>) | 8 | Capacity and latency | Distinguish a hot key from a large key. |
| [REDIS-003](<SDE II Redis and caching - Ranked Questions.md#redis-003>) | 9 | Cache strategies | Calculate origin capacity and selective degradation. |
| [REDIS-031](<SDE II Redis and caching - Ranked Questions.md#redis-031>) | 10 | Atomic operations | Test token ownership and paused writers. |
| [REDIS-010](<SDE II Redis and caching - Ranked Questions.md#redis-010>) | 11 | Freshness and concurrency | Tie staleness budgets to business decisions. |
| [REDIS-025](<SDE II Redis and caching - Ranked Questions.md#redis-025>) | 12 | Capacity and latency | Separate command execution from network and background work. |
| [REDIS-038](<SDE II Redis and caching - Ranked Questions.md#redis-038>) | 13 | Replication and recovery | State persistence and recovery assumptions. |
| [REDIS-044](<SDE II Redis and caching - Ranked Questions.md#redis-044>) | 14 | Clustering and operations | Trace hash slots and client redirection. |
| [REDIS-032](<SDE II Redis and caching - Ranked Questions.md#redis-032>) | 15 | Atomic operations | Separate latency savings from isolation and branching. |
| [REDIS-011](<SDE II Redis and caching - Ranked Questions.md#redis-011>) | 16 | Freshness and concurrency | Bound negative caching and handle later creation. |
| [REDIS-004](<SDE II Redis and caching - Ranked Questions.md#redis-004>) | 17 | Cache strategies | Connect tail latency to misses and hit cost. |
| [REDIS-039](<SDE II Redis and caching - Ranked Questions.md#redis-039>) | 18 | Replication and recovery | Trace asynchronous replication and WAIT limits. |
| [REDIS-017](<SDE II Redis and caching - Ranked Questions.md#redis-017>) | 19 | Data structures | Apply sorted set ordering and ties. |
| [REDIS-026](<SDE II Redis and caching - Ranked Questions.md#redis-026>) | 20 | Capacity and latency | Match workload and key eligibility to policy. |
| [REDIS-012](<SDE II Redis and caching - Ranked Questions.md#redis-012>) | 21 | Freshness and concurrency | Define soft and hard expiry with recovery. |
| [REDIS-045](<SDE II Redis and caching - Ranked Questions.md#redis-045>) | 22 | Clustering and operations | Separate automatic failover from sharding. |
| [REDIS-033](<SDE II Redis and caching - Ranked Questions.md#redis-033>) | 23 | Atomic operations | Trace conflicts and bounded retries. |
| [REDIS-018](<SDE II Redis and caching - Ranked Questions.md#redis-018>) | 24 | Data structures | Compare delivery, acknowledgement and replay. |
| [REDIS-005](<SDE II Redis and caching - Ranked Questions.md#redis-005>) | 25 | Cache strategies | Preserve identity, authorization and canonical inputs. |
| [REDIS-027](<SDE II Redis and caching - Ranked Questions.md#redis-027>) | 26 | Capacity and latency | Inspect size and bound deletion work. |
| [REDIS-013](<SDE II Redis and caching - Ranked Questions.md#redis-013>) | 27 | Freshness and concurrency | Contrast jitter with single-key coalescing. |
| [REDIS-019](<SDE II Redis and caching - Ranked Questions.md#redis-019>) | 28 | Data structures | Compare partial updates, serialization and consistency. |
| [REDIS-040](<SDE II Redis and caching - Ranked Questions.md#redis-040>) | 29 | Replication and recovery | Route reads according to freshness. |
| [REDIS-034](<SDE II Redis and caching - Ranked Questions.md#redis-034>) | 30 | Atomic operations | Bound sorted set history and make checks atomic. |
| [REDIS-046](<SDE II Redis and caching - Ranked Questions.md#redis-046>) | 31 | Clustering and operations | Use hash tags while avoiding skew. |
| [REDIS-006](<SDE II Redis and caching - Ranked Questions.md#redis-006>) | 32 | Cache strategies | Account for local copies and missed invalidations. |
| [REDIS-028](<SDE II Redis and caching - Ranked Questions.md#redis-028>) | 33 | Capacity and latency | Estimate overhead, replicas and headroom. |
| [REDIS-020](<SDE II Redis and caching - Ranked Questions.md#redis-020>) | 34 | Data structures | Recover pending entries and deduplicate effects. |
| [REDIS-035](<SDE II Redis and caching - Ranked Questions.md#redis-035>) | 35 | Atomic operations | Distinguish queue errors from execution errors. |
| [REDIS-047](<SDE II Redis and caching - Ranked Questions.md#redis-047>) | 36 | Clustering and operations | Trace cursor completion and duplicates. |
| [REDIS-014](<SDE II Redis and caching - Ranked Questions.md#redis-014>) | 37 | Freshness and concurrency | Use durable change delivery and safe replay. |
| [REDIS-029](<SDE II Redis and caching - Ranked Questions.md#redis-029>) | 38 | Capacity and latency | Separate pool, network, queue and execution time. |
| [REDIS-021](<SDE II Redis and caching - Ranked Questions.md#redis-021>) | 39 | Data structures | Compare exact membership and approximate cardinality. |
| [REDIS-041](<SDE II Redis and caching - Ranked Questions.md#redis-041>) | 40 | Replication and recovery | Define durability, recovery and eviction requirements. |
| [REDIS-036](<SDE II Redis and caching - Ranked Questions.md#redis-036>) | 41 | Atomic operations | Predict TTL preservation and replacement. |
| [REDIS-048](<SDE II Redis and caching - Ranked Questions.md#redis-048>) | 42 | Clustering and operations | Plan compatibility, rollback and cleanup. |
| [REDIS-007](<SDE II Redis and caching - Ranked Questions.md#redis-007>) | 43 | Cache strategies | Compute the hit rate needed to break even. |
| [REDIS-042](<SDE II Redis and caching - Ranked Questions.md#redis-042>) | 44 | Replication and recovery | Trace fork and copy-on-write pressure. |
| [REDIS-015](<SDE II Redis and caching - Ranked Questions.md#redis-015>) | 45 | Freshness and concurrency | Account for disconnects and expiry timing. |
| [REDIS-049](<SDE II Redis and caching - Ranked Questions.md#redis-049>) | 46 | Clustering and operations | Check topology refresh, retry budgets and reconnect storms. |
| [REDIS-022](<SDE II Redis and caching - Ranked Questions.md#redis-022>) | 47 | Data structures | Bound set operations and result cardinality. |
| [REDIS-037](<SDE II Redis and caching - Ranked Questions.md#redis-037>) | 48 | Atomic operations | Trace lost responses and compare durable outcomes. |
| [REDIS-043](<SDE II Redis and caching - Ranked Questions.md#redis-043>) | 49 | Replication and recovery | Measure recovery point and recovery time in isolation. |
| [REDIS-050](<SDE II Redis and caching - Ranked Questions.md#redis-050>) | 50 | Clustering and operations | Integrate hot reads, admission, authoritative reservations and recovery. |
