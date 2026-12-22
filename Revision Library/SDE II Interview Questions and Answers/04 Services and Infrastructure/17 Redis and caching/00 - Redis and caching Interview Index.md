# Redis and caching interview index

[Master question index](<../../00.01 - Master Question Index.md>) · [All interview routes](<../../00.00 - Start Here.md>)

Assume Redis is a disposable cache in front of an authoritative database unless the question changes that role. State the topology and freshness budget. Try the question before opening the answer. Ranks reflect study priority.

## Ranks 1 to 10

**1.** [REDIS-001](<01 - Redis and caching Cache strategies.md#redis-001>) · Walk me through a cache-aside read. What happens on a hit, a miss and a failed fill?

**2.** [REDIS-008](<02 - Redis and caching Freshness and concurrency.md#redis-008>) · A popular key expires as 50,000 requests arrive. How many database reads happen with one application instance and with twenty?

**3.** [REDIS-009](<02 - Redis and caching Freshness and concurrency.md#redis-009>) · A reader repopulates stale data just after a successful update and invalidation. How can that happen and how would you fix it?

**4.** [REDIS-016](<03 - Redis and caching Data structures.md#redis-016>) · When would you use a Redis string, hash, list, set or sorted set? Give an access pattern for each.

**5.** [REDIS-023](<04 - Redis and caching Capacity and latency.md#redis-023>) · How do TTL expiration and memory eviction differ? What happens when Redis reaches maxmemory?

**6.** [REDIS-002](<01 - Redis and caching Cache strategies.md#redis-002>) · Compare cache-aside, read-through, write-through and write-behind. Which would you use for a product catalogue?

**7.** [REDIS-030](<05 - Redis and caching Atomic operations.md#redis-030>) · Design a Redis rate limiter for 100 requests per user per minute. What breaks at a window boundary?

**8.** [REDIS-024](<04 - Redis and caching Capacity and latency.md#redis-024>) · One key overwhelms a shard despite a high cache hit rate. How would you detect and relieve it?

**9.** [REDIS-003](<01 - Redis and caching Cache strategies.md#redis-003>) · Redis goes down during peak traffic. Should every request fall back to the database?

**10.** [REDIS-031](<05 - Redis and caching Atomic operations.md#redis-031>) · Can a Redis lock guarantee that only one worker updates a resource? Walk through acquisition, expiry and release.

## Ranks 11 to 25

**11.** [REDIS-010](<02 - Redis and caching Freshness and concurrency.md#redis-010>) · How would you choose a TTL for prices, inventory and product descriptions?

**12.** [REDIS-025](<04 - Redis and caching Capacity and latency.md#redis-025>) · Why is Redis fast, and how can one command delay unrelated clients?

**13.** [REDIS-038](<06 - Redis and caching Replication and recovery.md#redis-038>) · Compare RDB snapshots and AOF persistence. What data could be lost in a crash?

**14.** [REDIS-044](<07 - Redis and caching Clustering and operations.md#redis-044>) · How does Redis Cluster place keys and route requests when slots move?

**15.** [REDIS-032](<05 - Redis and caching Atomic operations.md#redis-032>) · When would you use pipelining, MULTI/EXEC or a Lua script?

**16.** [REDIS-011](<02 - Redis and caching Freshness and concurrency.md#redis-011>) · How would you stop repeated lookups for nonexistent products from overwhelming the database?

**17.** [REDIS-004](<01 - Redis and caching Cache strategies.md#redis-004>) · A cache has a 99% hit rate but users still see slow requests. What would you measure next?

**18.** [REDIS-039](<06 - Redis and caching Replication and recovery.md#redis-039>) · A primary acknowledges a write and fails. Can the promoted replica lose it?

**19.** [REDIS-017](<03 - Redis and caching Data structures.md#redis-017>) · How would you build a leaderboard with top ten, individual rank and score updates?

**20.** [REDIS-026](<04 - Redis and caching Capacity and latency.md#redis-026>) · How would you choose between LRU, LFU, volatile policies and noeviction?

**21.** [REDIS-012](<02 - Redis and caching Freshness and concurrency.md#redis-012>) · How would you serve stale data during refresh while bounding its age?

**22.** [REDIS-045](<07 - Redis and caching Clustering and operations.md#redis-045>) · When would you use Sentinel instead of Redis Cluster?

**23.** [REDIS-033](<05 - Redis and caching Atomic operations.md#redis-033>) · Two clients update the same cart. How does WATCH prevent a lost update?

**24.** [REDIS-018](<03 - Redis and caching Data structures.md#redis-018>) · Would you use Redis Pub/Sub, Streams or a list for background jobs?

**25.** [REDIS-005](<01 - Redis and caching Cache strategies.md#redis-005>) · How would you design cache keys for a multi-tenant API with filters and pagination?

## Ranks 26 to 50

**26.** [REDIS-027](<04 - Redis and caching Capacity and latency.md#redis-027>) · How do you find and safely remove a very large Redis key without stalling other requests?

**27.** [REDIS-013](<02 - Redis and caching Freshness and concurrency.md#redis-013>) · What changes when thousands of different keys expire together instead of one popular key?

**28.** [REDIS-019](<03 - Redis and caching Data structures.md#redis-019>) · Should a user profile be a JSON string or a Redis hash?

**29.** [REDIS-040](<06 - Redis and caching Replication and recovery.md#redis-040>) · A user reads an old value from a replica immediately after saving. What guarantees can you offer?

**30.** [REDIS-034](<05 - Redis and caching Atomic operations.md#redis-034>) · How would you implement a rolling request limit instead of a fixed window?

**31.** [REDIS-046](<07 - Redis and caching Clustering and operations.md#redis-046>) · A multi-key command works locally but returns CROSSSLOT in production. What would you change?

**32.** [REDIS-006](<01 - Redis and caching Cache strategies.md#redis-006>) · Would you add an in-process cache in front of Redis? How would you keep instances consistent?

**33.** [REDIS-028](<04 - Redis and caching Capacity and latency.md#redis-028>) · Estimate the memory needed for ten million cached records. Why is payload size insufficient?

**34.** [REDIS-020](<03 - Redis and caching Data structures.md#redis-020>) · A Streams consumer crashes after processing a job but before acknowledging it. How do you recover?

**35.** [REDIS-035](<05 - Redis and caching Atomic operations.md#redis-035>) · A Redis transaction encounters an error halfway through. Which changes survive?

**36.** [REDIS-047](<07 - Redis and caching Clustering and operations.md#redis-047>) · Why is KEYS risky on a busy server? How would you inspect a changing keyspace with SCAN?

**37.** [REDIS-014](<02 - Redis and caching Freshness and concurrency.md#redis-014>) · A database commit succeeds but cache invalidation fails. How would you recover reliably?

**38.** [REDIS-029](<04 - Redis and caching Capacity and latency.md#redis-029>) · Redis latency spikes while the slow log is empty. How do you isolate the delay?

**39.** [REDIS-021](<03 - Redis and caching Data structures.md#redis-021>) · When would you use a bitmap or HyperLogLog for daily active users?

**40.** [REDIS-041](<06 - Redis and caching Replication and recovery.md#redis-041>) · Can Redis be the only store for shopping carts or sessions?

**41.** [REDIS-036](<05 - Redis and caching Atomic operations.md#redis-036>) · What happens to a key’s TTL after SET, INCR or a hash field update?

**42.** [REDIS-048](<07 - Redis and caching Clustering and operations.md#redis-048>) · How do you roll out a new cache value schema while old and new application versions coexist?

**43.** [REDIS-007](<01 - Redis and caching Cache strategies.md#redis-007>) · When would caching make an endpoint slower or more expensive?

**44.** [REDIS-042](<06 - Redis and caching Replication and recovery.md#redis-042>) · Why might a background snapshot increase memory use and latency under heavy writes?

**45.** [REDIS-015](<02 - Redis and caching Freshness and concurrency.md#redis-015>) · Can keyspace notifications reliably drive cache invalidation or scheduled jobs?

**46.** [REDIS-049](<07 - Redis and caching Clustering and operations.md#redis-049>) · After failover, clients keep timing out and reconnecting. How would you stabilize recovery?

**47.** [REDIS-022](<03 - Redis and caching Data structures.md#redis-022>) · How would you support exact unique visitors and intersections across campaigns at scale?

**48.** [REDIS-037](<05 - Redis and caching Atomic operations.md#redis-037>) · Can SET NX with an expiry safely deduplicate payment requests?

**49.** [REDIS-043](<06 - Redis and caching Replication and recovery.md#redis-043>) · How would you test a Redis backup and recovery plan before an incident?

**50.** [REDIS-050](<07 - Redis and caching Clustering and operations.md#redis-050>) · Design the caching layer for a flash sale. How would you keep the site responsive without overselling?

## By topic

**Cache strategies** · [REDIS-001](<01 - Redis and caching Cache strategies.md#redis-001>) · [REDIS-002](<01 - Redis and caching Cache strategies.md#redis-002>) · [REDIS-003](<01 - Redis and caching Cache strategies.md#redis-003>) · [REDIS-004](<01 - Redis and caching Cache strategies.md#redis-004>) · [REDIS-005](<01 - Redis and caching Cache strategies.md#redis-005>) · [REDIS-006](<01 - Redis and caching Cache strategies.md#redis-006>) · [REDIS-007](<01 - Redis and caching Cache strategies.md#redis-007>)

**Freshness and concurrency** · [REDIS-008](<02 - Redis and caching Freshness and concurrency.md#redis-008>) · [REDIS-009](<02 - Redis and caching Freshness and concurrency.md#redis-009>) · [REDIS-010](<02 - Redis and caching Freshness and concurrency.md#redis-010>) · [REDIS-011](<02 - Redis and caching Freshness and concurrency.md#redis-011>) · [REDIS-012](<02 - Redis and caching Freshness and concurrency.md#redis-012>) · [REDIS-013](<02 - Redis and caching Freshness and concurrency.md#redis-013>) · [REDIS-014](<02 - Redis and caching Freshness and concurrency.md#redis-014>) · [REDIS-015](<02 - Redis and caching Freshness and concurrency.md#redis-015>)

**Data structures** · [REDIS-016](<03 - Redis and caching Data structures.md#redis-016>) · [REDIS-017](<03 - Redis and caching Data structures.md#redis-017>) · [REDIS-018](<03 - Redis and caching Data structures.md#redis-018>) · [REDIS-019](<03 - Redis and caching Data structures.md#redis-019>) · [REDIS-020](<03 - Redis and caching Data structures.md#redis-020>) · [REDIS-021](<03 - Redis and caching Data structures.md#redis-021>) · [REDIS-022](<03 - Redis and caching Data structures.md#redis-022>)

**Capacity and latency** · [REDIS-023](<04 - Redis and caching Capacity and latency.md#redis-023>) · [REDIS-024](<04 - Redis and caching Capacity and latency.md#redis-024>) · [REDIS-025](<04 - Redis and caching Capacity and latency.md#redis-025>) · [REDIS-026](<04 - Redis and caching Capacity and latency.md#redis-026>) · [REDIS-027](<04 - Redis and caching Capacity and latency.md#redis-027>) · [REDIS-028](<04 - Redis and caching Capacity and latency.md#redis-028>) · [REDIS-029](<04 - Redis and caching Capacity and latency.md#redis-029>)

**Atomic operations** · [REDIS-030](<05 - Redis and caching Atomic operations.md#redis-030>) · [REDIS-031](<05 - Redis and caching Atomic operations.md#redis-031>) · [REDIS-032](<05 - Redis and caching Atomic operations.md#redis-032>) · [REDIS-033](<05 - Redis and caching Atomic operations.md#redis-033>) · [REDIS-034](<05 - Redis and caching Atomic operations.md#redis-034>) · [REDIS-035](<05 - Redis and caching Atomic operations.md#redis-035>) · [REDIS-036](<05 - Redis and caching Atomic operations.md#redis-036>) · [REDIS-037](<05 - Redis and caching Atomic operations.md#redis-037>)

**Replication and recovery** · [REDIS-038](<06 - Redis and caching Replication and recovery.md#redis-038>) · [REDIS-039](<06 - Redis and caching Replication and recovery.md#redis-039>) · [REDIS-040](<06 - Redis and caching Replication and recovery.md#redis-040>) · [REDIS-041](<06 - Redis and caching Replication and recovery.md#redis-041>) · [REDIS-042](<06 - Redis and caching Replication and recovery.md#redis-042>) · [REDIS-043](<06 - Redis and caching Replication and recovery.md#redis-043>)

**Clustering and operations** · [REDIS-044](<07 - Redis and caching Clustering and operations.md#redis-044>) · [REDIS-045](<07 - Redis and caching Clustering and operations.md#redis-045>) · [REDIS-046](<07 - Redis and caching Clustering and operations.md#redis-046>) · [REDIS-047](<07 - Redis and caching Clustering and operations.md#redis-047>) · [REDIS-048](<07 - Redis and caching Clustering and operations.md#redis-048>) · [REDIS-049](<07 - Redis and caching Clustering and operations.md#redis-049>) · [REDIS-050](<07 - Redis and caching Clustering and operations.md#redis-050>)

## By exercise

**Trace** · [REDIS-001](<01 - Redis and caching Cache strategies.md#redis-001>) · [REDIS-009](<02 - Redis and caching Freshness and concurrency.md#redis-009>) · [REDIS-039](<06 - Redis and caching Replication and recovery.md#redis-039>) · [REDIS-033](<05 - Redis and caching Atomic operations.md#redis-033>) · [REDIS-020](<03 - Redis and caching Data structures.md#redis-020>) · [REDIS-036](<05 - Redis and caching Atomic operations.md#redis-036>)

**Diagnose** · [REDIS-008](<02 - Redis and caching Freshness and concurrency.md#redis-008>) · [REDIS-024](<04 - Redis and caching Capacity and latency.md#redis-024>) · [REDIS-011](<02 - Redis and caching Freshness and concurrency.md#redis-011>) · [REDIS-027](<04 - Redis and caching Capacity and latency.md#redis-027>) · [REDIS-040](<06 - Redis and caching Replication and recovery.md#redis-040>) · [REDIS-046](<07 - Redis and caching Clustering and operations.md#redis-046>) · [REDIS-035](<05 - Redis and caching Atomic operations.md#redis-035>) · [REDIS-047](<07 - Redis and caching Clustering and operations.md#redis-047>) · [REDIS-029](<04 - Redis and caching Capacity and latency.md#redis-029>) · [REDIS-042](<06 - Redis and caching Replication and recovery.md#redis-042>) · [REDIS-049](<07 - Redis and caching Clustering and operations.md#redis-049>)

**Choose** · [REDIS-016](<03 - Redis and caching Data structures.md#redis-016>) · [REDIS-010](<02 - Redis and caching Freshness and concurrency.md#redis-010>) · [REDIS-026](<04 - Redis and caching Capacity and latency.md#redis-026>) · [REDIS-019](<03 - Redis and caching Data structures.md#redis-019>) · [REDIS-021](<03 - Redis and caching Data structures.md#redis-021>)

**Compare** · [REDIS-023](<04 - Redis and caching Capacity and latency.md#redis-023>) · [REDIS-002](<01 - Redis and caching Cache strategies.md#redis-002>) · [REDIS-038](<06 - Redis and caching Replication and recovery.md#redis-038>) · [REDIS-032](<05 - Redis and caching Atomic operations.md#redis-032>) · [REDIS-045](<07 - Redis and caching Clustering and operations.md#redis-045>) · [REDIS-018](<03 - Redis and caching Data structures.md#redis-018>) · [REDIS-013](<02 - Redis and caching Freshness and concurrency.md#redis-013>) · [REDIS-006](<01 - Redis and caching Cache strategies.md#redis-006>)

**Design** · [REDIS-030](<05 - Redis and caching Atomic operations.md#redis-030>) · [REDIS-017](<03 - Redis and caching Data structures.md#redis-017>) · [REDIS-012](<02 - Redis and caching Freshness and concurrency.md#redis-012>) · [REDIS-005](<01 - Redis and caching Cache strategies.md#redis-005>) · [REDIS-034](<05 - Redis and caching Atomic operations.md#redis-034>) · [REDIS-014](<02 - Redis and caching Freshness and concurrency.md#redis-014>) · [REDIS-048](<07 - Redis and caching Clustering and operations.md#redis-048>) · [REDIS-022](<03 - Redis and caching Data structures.md#redis-022>) · [REDIS-043](<06 - Redis and caching Replication and recovery.md#redis-043>) · [REDIS-050](<07 - Redis and caching Clustering and operations.md#redis-050>)

**Evaluate** · [REDIS-003](<01 - Redis and caching Cache strategies.md#redis-003>) · [REDIS-031](<05 - Redis and caching Atomic operations.md#redis-031>) · [REDIS-004](<01 - Redis and caching Cache strategies.md#redis-004>) · [REDIS-028](<04 - Redis and caching Capacity and latency.md#redis-028>) · [REDIS-041](<06 - Redis and caching Replication and recovery.md#redis-041>) · [REDIS-007](<01 - Redis and caching Cache strategies.md#redis-007>) · [REDIS-015](<02 - Redis and caching Freshness and concurrency.md#redis-015>) · [REDIS-037](<05 - Redis and caching Atomic operations.md#redis-037>)

**Explain** · [REDIS-025](<04 - Redis and caching Capacity and latency.md#redis-025>) · [REDIS-044](<07 - Redis and caching Clustering and operations.md#redis-044>)
