# Redis and caching · Cache strategies

[Redis and caching interview index](<00 - Redis and caching Interview Index.md>)

[Rank 1 · REDIS-001](#redis-001) · [Rank 6 · REDIS-002](#redis-002) · [Rank 9 · REDIS-003](#redis-003) · [Rank 17 · REDIS-004](#redis-004) · [Rank 25 · REDIS-005](#redis-005) · [Rank 32 · REDIS-006](#redis-006) · [Rank 43 · REDIS-007](#redis-007)

## REDIS-001

Walk me through a cache-aside read. What happens on a hit, a miss and a failed fill?

*Rank 1 · Cache strategies · Trace · Easy*

> [!success]- Interview answer
>
> The application owns the read path. I’d derive a key from the request, read Redis and return a valid hit. On a miss I’d fetch from the authoritative database, cache the result with an expiry and return it. If the database succeeds but Redis rejects the fill, the user can still get the result. I’d record that failure because the next request may hit the database again.

> [!example]- Reasoning and worked example
>
> GET product:42 returns nil. A database read returns version 7 at ₹500. SET product:42 with the serialized record and EX 60 succeeds, so a second read can skip the database. If SET times out, the same ₹500 response is valid even though I cannot tell whether the fill landed.

> [!question]- Interviewer follow-ups
>
> **Is a Redis timeout a miss?** It is an infrastructure failure. Track it separately and limit fallback traffic.
>
> **What if the database times out?** Avoid caching the error as product absence.
>
> **Does the TTL guarantee current prices?** A write can occur immediately after the fill. Revalidate during checkout.

> [!hint]- Quick revision
>
> Name the authority, then trace hit, miss and failed publication.
>
> **Search terms** · cache-aside lazy loading hit miss TTL
>
> [Reference](https://redis.io/docs/latest/develop/use-cases/cache-aside/)
>
> **After your attempt** · [Choose a different response for each miss](<../../../Design Pattern and System Design/04 System Design Basics/04.07 - Design Pattern and System Design - Caching and Freshness.md#three-ways-to-miss>) · [AI 1.07](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#backend>)
>
> [Related question REDIS-009](<02 - Redis and caching Freshness and concurrency.md#redis-009>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-002

Compare cache-aside, read-through, write-through and write-behind. Which would you use for a product catalogue?

*Rank 6 · Cache strategies · Compare · Medium*

> [!success]- Interview answer
>
> With cache-aside the application loads missing data. With read-through a cache abstraction loads it for the caller. Write-through waits for the backing store before acknowledging a write through that abstraction. Write-behind acknowledges earlier and persists later, creating a recovery obligation. For a read-heavy catalogue I’d start with cache-aside, database-first updates and invalidation.

> [!example]- Reasoning and worked example
>
> An editor updates the title of product 42. Commit the new title, record an invalidation event in the same transaction and evict the old entry. The next miss loads the new title. If many services need identical load logic, a read-through layer can centralize that policy.

> [!question]- Interviewer follow-ups
>
> **Does Redis GET automatically query my SQL database?** No. A loader or integration must provide that behavior.
>
> **Does write-through eliminate partial failures?** A store commit and failed cache update still require repair.
>
> **When is write-behind attractive?** Coalescing frequent writes can help when the business accepts the delay and pending changes can be recovered.

> [!hint]- Quick revision
>
> Ask who loads, who writes and what has persisted at acknowledgement.
>
> **Search terms** · cache-aside read-through write-through write-behind
>
> [Reference](https://redis.io/docs/latest/develop/use-cases/cache-aside/)
>
> [Related question REDIS-001](<01 - Redis and caching Cache strategies.md#redis-001>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-003

Redis goes down during peak traffic. Should every request fall back to the database?

*Rank 9 · Cache strategies · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d treat cache loss as a capacity event. Estimate the uncached arrival rate and compare it with measured safe database throughput after reserving capacity for critical writes. Bound fallback concurrency and rate, coalesce duplicate reads, serve eligible stale copies and shed optional traffic. A fast cache failure should not trigger an uncontrolled database queue.

> [!example]- Reasoning and worked example
>
> At 10,000 reads per second and a 98% hit rate, normal misses contribute 200 reads per second. A complete outage could send 10,000, fifty times normal. With a safe read allowance of 800 per second, absorb or reject at least 9,200 per second until Redis recovers.

> [!question]- Interviewer follow-ups
>
> **Can I serve stale inventory?** A display estimate may be acceptable. Confirm stock at reservation.
>
> **What stops slow cache attempts tying up workers?** Short timeouts, a circuit breaker and bounded pools.
>
> **How would you restore traffic?** Probe gradually, warm popular keys within the origin budget and monitor database queue depth.

> [!hint]- Quick revision
>
> Calculate the miss multiplier before enabling fallback.
>
> **Search terms** · cache outage fallback admission control circuit breaker
>
> [Reference](https://redis.io/docs/latest/develop/use-cases/cache-aside/)
>
> [Related question REDIS-008](<02 - Redis and caching Freshness and concurrency.md#redis-008>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-004

A cache has a 99% hit rate but users still see slow requests. What would you measure next?

*Rank 17 · Cache strategies · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d define the denominator first. A cache hit rate often counts lookups while users experience whole requests. I’d trace hits and misses separately, including pool wait, network, decoding and origin time. Then I’d inspect how many lookups each request makes and whether one slow dependency controls its completion.

> [!example]- Reasoning and worked example
>
> If each page needs 100 independent lookups with a 99% hit probability, the chance all hit is 0.99 to the power of 100, about 36.6%. About 63.4% of pages see at least one miss. Whether that miss dominates depends on where it sits on the critical path.

> [!question]- Interviewer follow-ups
>
> **What if misses are correlated?** Measure the request distribution directly instead of multiplying independent probabilities.
>
> **What if every lookup hits?** Sequential round trips or large payloads can still be slow.
>
> **Which metric would you optimize?** User-visible tail latency alongside database load and error rate.

> [!hint]- Quick revision
>
> Translate lookup hit rate into request outcomes before optimizing.
>
> **Search terms** · cache hit ratio fan-out tail latency critical path
>
> [Reference](https://redis.io/docs/latest/operate/oss_and_stack/management/optimization/latency/)
>
> [Related question REDIS-025](<04 - Redis and caching Capacity and latency.md#redis-025>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-005

How would you design cache keys for a multi-tenant API with filters and pagination?

*Rank 25 · Cache strategies · Design · Medium*

> [!success]- Interview answer
>
> I’d derive tenant and visibility scope from authenticated context, authorize the request and include every input that changes the response. Canonicalize equivalent filters, sort order, page or cursor, page size, language and schema version. Use unambiguous encoding and a bounded key size. If I cannot safely describe sharing, I’d avoid caching that response across users.

> [!example]- Reasoning and worked example
>
> For tenant 7, a public catalogue sorted by price with blue items on page two might use catalog:v3:t7:public:blue:price:page2:size20. An employee discount view needs a different scope and may need a user-specific key. Tenant 8 must never hit either entry.

> [!question]- Interviewer follow-ups
>
> **Should I preserve the order of filters?** Normalize unordered filters only. Sort priority can change results.
>
> **Does including a tenant ID enforce authorization?** No. Verify access independently before returning cached data.
>
> **What if permission changes?** Invalidate affected entries or advance a checked permissions version and avoid stale grants.

> [!hint]- Quick revision
>
> If two requests share a key, prove they may share the response.
>
> **Search terms** · cache key tenancy authorization pagination canonicalization
>
> [Reference](https://redis.io/docs/latest/develop/use-cases/cache-aside/)
>
> [Related question REDIS-002](<01 - Redis and caching Cache strategies.md#redis-002>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-006

Would you add an in-process cache in front of Redis? How would you keep instances consistent?

*Rank 32 · Cache strategies · Compare · Medium*

> [!success]- Interview answer
>
> I’d add a bounded in-process cache when remote work dominates a hot read path and short divergence is acceptable. On a local miss I’d look in Redis, then the origin. I’d carry the original freshness deadline, invalidate local entries on updates and clear uncertain state after a tracking disconnect. Memory and freshness now depend on every process.

> [!example]- Reasoning and worked example
>
> Twenty processes cache the same 5 MiB lookup table. That costs roughly 100 MiB before object overhead. If a Redis value has only two seconds of freshness left, copying it locally for a new minute would violate that budget. Limit the local copy to the remaining two seconds.

> [!question]- Interviewer follow-ups
>
> **What happens on reconnect?** Flush entries whose invalidations may have been missed before trusting local hits.
>
> **What if a delayed response arrives after invalidation?** Track in-flight reads and discard responses made obsolete by the invalidation.
>
> **When would you skip this layer?** When traffic rarely reuses keys or every read must see authoritative state.

> [!hint]- Quick revision
>
> A near cache multiplies memory and inherits the original deadline.
>
> **Search terms** · L1 L2 client-side caching tracking invalidation
>
> [Reference](https://redis.io/docs/latest/develop/reference/client-side-caching/)
>
> [Related question REDIS-024](<04 - Redis and caching Capacity and latency.md#redis-024>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-007

When would caching make an endpoint slower or more expensive?

*Rank 43 · Cache strategies · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d compare the cost paid by every request with the work saved on hits. A remote lookup, serialization and a miss fill can exceed a cheap indexed database read. Low reuse, high churn or expensive invalidation make the trade worse. I’d measure latency and resource costs separately because reducing database load can still be valuable.

> [!example]- Reasoning and worked example
>
> Assume a direct read costs 4 ms, Redis lookup costs 1 ms and a miss adds 4 ms of database work plus 1 ms to fill. Average time is 1 + 5 × (1 − hit rate) ms. It beats 4 ms only above 40% hits. At 20% it takes 5 ms, at 80% it takes 2 ms.

> [!question]- Interviewer follow-ups
>
> **Does this predict p99?** No. Model the distribution and measure queueing separately.
>
> **What if fills run asynchronously?** Remove the synchronous fill delay but count background work and failed fills.
>
> **What would you measure before rollout?** Compare a controlled cohort on request latency, origin load, stale reads and cost.

> [!hint]- Quick revision
>
> Price every lookup and every miss. Solve for the hit rate that saves work.
>
> **Search terms** · cache break-even hit rate miss cost overhead
>
> [Reference](https://redis.io/docs/latest/develop/use-cases/cache-aside/)
>
> [Related question REDIS-004](<01 - Redis and caching Cache strategies.md#redis-004>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)
