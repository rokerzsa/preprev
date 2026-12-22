# Redis and caching · Capacity and latency

[Redis and caching interview index](<00 - Redis and caching Interview Index.md>)

[Rank 5 · REDIS-023](#redis-023) · [Rank 8 · REDIS-024](#redis-024) · [Rank 12 · REDIS-025](#redis-025) · [Rank 20 · REDIS-026](#redis-026) · [Rank 26 · REDIS-027](#redis-027) · [Rank 33 · REDIS-028](#redis-028) · [Rank 38 · REDIS-029](#redis-029)

## REDIS-023

How do TTL expiration and memory eviction differ? What happens when Redis reaches maxmemory?

*Rank 5 · Capacity and latency · Compare · Easy*

> [!success]- Interview answer
>
> Expiration makes a key unavailable once its time limit passes. Redis discovers expired keys on access and through background sampling. Eviction reclaims memory under pressure according to maxmemory-policy, even when a key has time left. With noeviction, commands that need more memory can fail while reads of existing data can continue.

> [!example]- Reasoning and worked example
>
> A product cached for ten minutes may disappear after thirty seconds under allkeys-lru if colder than other candidates. With volatile-lru, only keys carrying an expiry qualify. If there are no eligible keys, a new fill can fail, so the application must tolerate that outcome.

> [!question]- Interviewer follow-ups
>
> **Does a TTL reserve memory?** It sets a lifetime limit without guaranteeing residency.
>
> **Is the process memory ceiling exactly maxmemory?** Allocator overhead and some buffers can push process memory higher.
>
> **How would you distinguish the causes?** Compare changes in expired_keys and evicted_keys alongside memory and write errors.

> [!hint]- Quick revision
>
> Expiry follows time. Eviction follows pressure and eligibility.
>
> **Search terms** · TTL maxmemory eviction volatile-lru expired_keys evicted_keys
>
> [Reference](https://redis.io/docs/latest/develop/reference/eviction/)
>
> [Related question REDIS-001](<01 - Redis and caching Cache strategies.md#redis-001>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-024

One key overwhelms a shard despite a high cache hit rate. How would you detect and relieve it?

*Rank 8 · Capacity and latency · Diagnose · Medium*

> [!success]- Interview answer
>
> A high hit rate only tells me requests find cached values. I’d compare per-shard operations, CPU and network output, then sample key frequencies and response sizes. A hot key attracts many operations. A large key costs a lot per access. For a popular read-only value I’d consider short-lived local copies with coalesced refresh and a clear staleness budget.

> [!example]- Reasoning and worked example
>
> One banner attracts 80,000 reads per second across twenty application instances. If each process refreshes one local copy once per second under steady load, Redis sees about twenty refresh reads per second for that banner. Stagger refreshes and check that a one-second delay is acceptable.

> [!question]- Interviewer follow-ups
>
> **Would adding shards fix it?** A single key still maps to one slot and one primary at a time.
>
> **Could replicas help?** Reads can spread if the application tolerates replication lag.
>
> **What if the hot key is a counter?** Partition increments only if combining partial counts meets the required accuracy and latency.

> [!hint]- Quick revision
>
> Measure frequency and bytes independently. Reduce requests to the hot owner.
>
> **Search terms** · hot key skew shard near cache read replicas
>
> [Reference](https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/)
>
> [Related question REDIS-008](<02 - Redis and caching Freshness and concurrency.md#redis-008>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-025

Why is Redis fast, and how can one command delay unrelated clients?

*Rank 12 · Capacity and latency · Explain · Easy*

> [!success]- Interview answer
>
> Redis keeps its working data in memory and offers specialized operations that often touch little data. In a typical Redis server, ordinary command execution on a shard is largely serialized. Networking and background work can involve other threads or processes. An expensive command still occupies the execution path and queues unrelated requests behind it.

> [!example]- Reasoning and worked example
>
> A client requests every member of a huge set. If execution occupies the shard for 80 ms, a tiny GET arriving 10 ms after it starts can wait roughly 70 ms before running. Prefer a membership check when the business only needs a yes or no.

> [!question]- Interviewer follow-ups
>
> **Does constant time guarantee a fast request?** Queueing, payload size and network transfer still matter.
>
> **Can pipelining fix this?** It saves round trips but does not shrink the expensive operation.
>
> **How would you prove it?** Correlate slow commands, shard CPU and other clients’ latency on the same timeline.

> [!hint]- Quick revision
>
> Separate command cost from time waiting to execute.
>
> **Search terms** · Redis event loop serialization latency blocking commands
>
> [Reference](https://redis.io/docs/latest/operate/oss_and_stack/management/optimization/latency/)
>
> [Related question REDIS-024](<04 - Redis and caching Capacity and latency.md#redis-024>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-026

How would you choose between LRU, LFU, volatile policies and noeviction?

*Rank 20 · Capacity and latency · Choose · Medium*

> [!success]- Interview answer
>
> I’d start with whether keys may be evicted at all. For disposable entries, allkeys-lru favors recent use and allkeys-lfu favors frequently accessed entries with aging. Redis approximates these choices. Volatile policies restrict candidates to keys with expiration. Noeviction keeps existing keys under memory pressure but leaves callers responsible for rejected writes.

> [!example]- Reasoning and worked example
>
> A small popular catalogue sits alongside one-off search results from a nightly scan. LRU may displace frequently reused items during that scan. Compare LFU with LRU by replaying that traffic and measuring misses, origin load and tail latency after the scan.

> [!question]- Interviewer follow-ups
>
> **Can I protect critical records with volatile-lru?** Non-expiring keys are excluded, but can crowd out everything else. Separate workloads when guarantees differ.
>
> **What if all keys lack expiry?** A volatile policy has no candidates and can reject memory-growing writes.
>
> **Is noeviction a durability setting?** It controls memory pressure. Persistence and failover are separate.

> [!hint]- Quick revision
>
> Decide eligibility before choosing recency or frequency.
>
> **Search terms** · eviction allkeys-lru allkeys-lfu volatile noeviction
>
> [Reference](https://redis.io/docs/latest/develop/reference/eviction/)
>
> [Related question REDIS-023](<04 - Redis and caching Capacity and latency.md#redis-023>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-027

How do you find and safely remove a very large Redis key without stalling other requests?

*Rank 26 · Capacity and latency · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d locate candidates with paced scans or existing key-size metrics, inspect type and cardinality, then estimate memory with MEMORY USAGE and bounded sampling. Avoid reading the whole value. Once I’ve confirmed ownership and that deletion is safe, I’d use UNLINK to remove the name and allow expensive reclamation to happen asynchronously. I’d monitor backlog and memory before deleting more.

> [!example]- Reasoning and worked example
>
> A historical set has eight million members. SCARD gives the count without returning eight million IDs. After confirming the generation is retired and writers have moved on, unlink that exact generation. The name disappears immediately, but process memory may decline later.

> [!question]- Interviewer follow-ups
>
> **Why not DEL?** Reclaiming a large aggregate synchronously can delay other commands.
>
> **What if the name can be reused?** Switch to immutable generation names or guard removal with an ownership check.
>
> **How do you prevent recurrence?** Partition by time or owner, cap growth and alert on cardinality.

> [!hint]- Quick revision
>
> Inspect without materializing, verify ownership, detach and monitor reclamation.
>
> **Search terms** · big key MEMORY USAGE SCARD UNLINK lazy freeing
>
> [Reference](https://redis.io/docs/latest/commands/unlink/)
>
> [Related question REDIS-024](<04 - Redis and caching Capacity and latency.md#redis-024>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-028

Estimate the memory needed for ten million cached records. Why is payload size insufficient?

*Rank 33 · Capacity and latency · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d start with actual serialized values and key lengths, then measure representative Redis allocations including metadata and expiration overhead. Estimate the complete dataset, add headroom for fragmentation, buffers, persistence and growth, then account for each replica. I’d compare the estimate against process memory during a realistic load test and size the busiest shard.

> [!example]- Reasoning and worked example
>
> Ten million values of 500 bytes total 5 GB in decimal units. Suppose representative total allocation averages 700 bytes per record. That gives 7 GB per copy. At a target of 70% occupancy I’d budget 10 GB per copy, or 20 GB with one replica, before any separately reserved resources.

> [!question]- Interviewer follow-ups
>
> **Why divide by 0.7?** The dataset should occupy seven tenths of the provisioned capacity.
>
> **Is MEMORY USAGE the whole process cost?** No. Also inspect allocator, process and replication metrics.
>
> **What if keys are skewed?** A hot or unusually full shard may hit limits even if the cluster average looks safe.

> [!hint]- Quick revision
>
> Use measured bytes per record, divide by target utilization and multiply by copies.
>
> **Search terms** · capacity planning MEMORY USAGE maxmemory fragmentation replicas
>
> [Reference](https://redis.io/docs/latest/commands/memory-usage/)
>
> [Related question REDIS-023](<04 - Redis and caching Capacity and latency.md#redis-023>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-029

Redis latency spikes while the slow log is empty. How do you isolate the delay?

*Rank 38 · Capacity and latency · Diagnose · Medium*

> [!success]- Interview answer
>
> The slow log records command execution beyond a configured threshold. It excludes client communication, and a command can wait before execution. I’d verify threshold and retention, then compare client pool wait, connect time, network delay, response size, server CPU and latency events. Break down the trace per shard and client host.

> [!example]- Reasoning and worked example
>
> The API reports 120 ms for GET. Instrumentation shows 95 ms acquiring a connection, 20 ms receiving and decoding data and five milliseconds for the remaining path. Increasing server capacity without addressing pool occupancy could leave most of the delay intact. Check for connections held during unrelated work.

> [!question]- Interviewer follow-ups
>
> **Would you increase pool size first?** Only after checking server capacity, connection leaks and the reason for long holds.
>
> **What if every client pauses together?** Correlate fork events, host scheduling and persistence activity.
>
> **Could many cheap commands cause a spike?** Yes. A queue can grow even when no individual command crosses the threshold.

> [!hint]- Quick revision
>
> Decompose client time before interpreting an empty slow log.
>
> **Search terms** · SLOWLOG latency pool saturation network queueing
>
> [Reference](https://redis.io/docs/latest/commands/slowlog-get/)
>
> [Related question REDIS-025](<04 - Redis and caching Capacity and latency.md#redis-025>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)
