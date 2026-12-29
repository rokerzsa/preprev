# Redis and caching · Freshness and concurrency

[Redis and caching interview index](<00 - Redis and caching Interview Index.md>)

[Rank 2 · REDIS-008](#redis-008) · [Rank 3 · REDIS-009](#redis-009) · [Rank 11 · REDIS-010](#redis-010) · [Rank 16 · REDIS-011](#redis-011) · [Rank 21 · REDIS-012](#redis-012) · [Rank 27 · REDIS-013](#redis-013) · [Rank 37 · REDIS-014](#redis-014) · [Rank 45 · REDIS-015](#redis-015)

## REDIS-008

A popular key expires as 50,000 requests arrive. How many database reads happen with one application instance and with twenty?

*Rank 2 · Freshness and concurrency · Diagnose · Hard*

> [!success]- Interview answer
>
> The count depends on how many callers see the miss before a fill becomes visible. Without coordination all 50,000 could hit the database. With one in-flight load per key per process, concurrent callers join a shared result. That gives one read in a single process and up to twenty across twenty processes for one overlapping wave, assuming successful loads and no retries.

> [!example]- Reasoning and worked example
>
> Spread 50,000 simultaneous misses evenly across twenty processes. Each elects one loader and 2,499 waiters. To approach one origin load across the fleet, have loaders compete for a short shared lease, recheck the cache after acquiring it and let others wait briefly or serve allowed stale data. Bound the waiter count as well as the database work.

> [!question]- Interviewer follow-ups
>
> **What if the loader dies?** Expire the lease and retry with jitter inside a deadline.
>
> **Why doesn’t random TTL solve this case?** One entry still has one expiry shared by its readers.
>
> **Can two loaders still run?** A stalled owner may outlive its lease. Guard publication against stale results.

> [!hint]- Quick revision
>
> Count concurrent misses per coordination scope. State the assumptions behind each bound.
>
> **Search terms** · cache stampede singleflight coalescing hot key lease
>
> [Reference](https://redis.io/docs/latest/develop/use-cases/cache-aside/)
>
> [Related question REDIS-009](<02 - Redis and caching Freshness and concurrency.md#redis-009>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-009

A reader repopulates stale data just after a successful update and invalidation. How can that happen and how would you fix it?

*Rank 3 · Freshness and concurrency · Trace · Hard*

> [!success]- Interview answer
>
> Deleting after commit handles ordinary updates but leaves a race with reads already in flight. I’d give each load a generation and publish only if the generation is still current and the source read is fresh enough. Read the primary from a fresh snapshot after capturing the generation, or enforce a committed revision watermark. In Redis the comparison and fill must be atomic with respect to invalidation. For stronger correctness I’d read the authority because the database commit and the cache update still have a gap.

> [!example]- Reasoning and worked example
>
> Reader A misses and captures generation 7, then reads version 7. Writer B commits version 8, advances the cache generation and deletes the old value together. A now tries to publish version 7. A short script compares 7 with 8 and refuses the fill. A can retry against the primary if its caller needs the latest value.
>
> Now C captures generation 8 after invalidation but reads version 7 from a lagging replica. The generation comparison alone passes. Store the minimum committed revision alongside the generation and advance it only when an invalidation carries a newer revision. At publication atomically check the generation and require the new value to be at least as recent as both that minimum and any value already cached. Reject 7, reload from the primary and admit 8.

> [!question]- Interviewer follow-ups
>
> **Why not compare only with the cached value?** Deletion removes the evidence of the newer version.
>
> **What if the generation disappears?** Reject uncertain fills and re-establish state from the authority. Never reuse a default that could match an old reader.
>
> **What if the writer crashes after commit?** Deliver invalidation from a durable change record and bound residual staleness with expiry.

> [!hint]- Quick revision
>
> Draw read 7, commit 8, delete, late fill 7. Check both generation and source revision after deletion.
>
> **Search terms** · invalidation race stale fill generation version compare publish
>
> [Reference](https://redis.io/docs/latest/develop/using-commands/transactions/)
>
> [Related question REDIS-001](<01 - Redis and caching Cache strategies.md#redis-001>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-010

How would you choose a TTL for prices, inventory and product descriptions?

*Rank 11 · Freshness and concurrency · Choose · Medium*

> [!success]- Interview answer
>
> I’d ask how old each field may be at the moment it is used, then budget for source lag, cache age and downstream copies. Descriptions often tolerate minutes. A display price may tolerate seconds. Inventory shown on a page can be approximate, but the reservation must be checked against the authoritative stock record. Separate keys help when these budgets differ.

> [!example]- Reasoning and worked example
>
> Suppose a displayed price must be at most 30 seconds old. A source can lag by five seconds and the browser may retain it another five. That leaves at most twenty seconds for Redis if other delays are negligible. Carry a source timestamp and reject over-age data if those assumptions fail.

> [!question]- Interviewer follow-ups
>
> **Can I add jitter?** Randomize below the maximum permitted lifetime.
>
> **Why not extend TTL on every read?** A popular value could remain stale indefinitely.
>
> **What if a price changes during checkout?** Recalculate server-side and request confirmation for a changed total.

> [!hint]- Quick revision
>
> Budget age across all layers and recheck the binding decision.
>
> **Search terms** · TTL freshness price stock inventory source lag
>
> [Reference](https://redis.io/docs/latest/develop/use-cases/cache-aside/)
>
> [Related question REDIS-009](<02 - Redis and caching Freshness and concurrency.md#redis-009>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-011

How would you stop repeated lookups for nonexistent products from overwhelming the database?

*Rank 16 · Freshness and concurrency · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d distinguish confirmed absence from a failed lookup. Cache a specific missing marker briefly after an authoritative not-found result. Validate identifiers before looking them up and limit requests for distinct unknown keys, because caching one negative result cannot help the next random ID. Invalidate the marker when the product is created.

> [!example]- Reasoning and worked example
>
> Product 81 is missing at second zero. Cache a missing marker for 15 seconds. Repeated requests for 81 can return quickly. If creation commits at second four and invalidation fails, a reader could see a false absence for about eleven more seconds. A creator who needs immediate visibility can bypass the cache.

> [!question]- Interviewer follow-ups
>
> **Why avoid caching null directly?** The client must distinguish a cached absence from a cache miss.
>
> **Would you cache a database timeout?** No, it provides no evidence of absence.
>
> **Could a Bloom filter help?** It can reject many absent IDs cheaply if kept current. New IDs missing from an outdated filter need special handling.

> [!hint]- Quick revision
>
> Cache confirmed absence briefly. Protect against distinct misses too.
>
> **Search terms** · negative caching penetration nonexistent keys Bloom filter
>
> [Reference](https://redis.io/docs/latest/develop/use-cases/cache-aside/)
>
> [Related question REDIS-008](<02 - Redis and caching Freshness and concurrency.md#redis-008>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-012

How would you serve stale data during refresh while bounding its age?

*Rank 21 · Freshness and concurrency · Design · Medium*

> [!success]- Interview answer
>
> I’d store the value with a freshness timestamp and two deadlines. Before soft expiry return it normally. Between soft and hard expiry serve it only if the business permits stale reads and start one background refresh. After hard expiry stop serving the old value even if refresh fails. Bound the blocking path so a slow origin cannot exhaust workers.

> [!example]- Reasoning and worked example
>
> A product description is fresh for 60 seconds and usable for at most 300 seconds from its source timestamp. At age 85, one loader refreshes and others get the old description. A failed refresh at age 299 must not reset the clock. At 301, use a bounded origin read or show an unavailable description.

> [!question]- Interviewer follow-ups
>
> **How do you stop repeated refresh failures from causing a storm?** Back off with jitter and cap concurrent refreshes.
>
> **What if Redis evicts it early?** Treat that as a cold miss and coalesce loads.
>
> **Can I apply this to authorization revocation?** Only if the security requirements explicitly tolerate that delay. Otherwise check current authority.

> [!hint]- Quick revision
>
> Soft expiry starts refresh. Hard expiry ends permission to serve.
>
> **Search terms** · stale while revalidate soft TTL hard TTL refresh
>
> [Reference](https://redis.io/docs/latest/develop/use-cases/cache-aside/)
>
> [Related question REDIS-010](<02 - Redis and caching Freshness and concurrency.md#redis-010>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-013

What changes when thousands of different keys expire together instead of one popular key?

*Rank 27 · Freshness and concurrency · Compare · Medium*

> [!success]- Interview answer
>
> A single popular key creates competing loads for one value. Coalescing helps there. When many distinct keys expire together, one loader per key can still overwhelm the database. I’d spread refresh times with bounded jitter, cap aggregate origin concurrency and prewarm the hottest entries gradually. I’d also check whether a deployment aligned all creation times.

> [!example]- Reasoning and worked example
>
> A bulk load gives 60,000 keys a ten-minute TTL. If every key is requested immediately at expiry, the origin could see 60,000 fills together. Uniformly distributing expirations between 540 and 600 seconds gives about 1,000 expirations per second on average while honoring a ten-minute ceiling.

> [!question]- Interviewer follow-ups
>
> **Is that a hard rate limit?** No, random variation and synchronized reads can still produce bursts.
>
> **Does eviction respect the schedule?** Eviction can remove entries earlier under pressure.
>
> **Why avoid adding positive jitter above ten minutes?** That would exceed the stated maximum age.

> [!hint]- Quick revision
>
> Coalesce per key and budget across keys. Spread expirations below the age limit.
>
> **Search terms** · cache avalanche TTL jitter prewarming stampede
>
> [Reference](https://redis.io/docs/latest/commands/expire/)
>
> [Related question REDIS-008](<02 - Redis and caching Freshness and concurrency.md#redis-008>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-014

A database commit succeeds but cache invalidation fails. How would you recover reliably?

*Rank 37 · Freshness and concurrency · Design · Hard*

> [!success]- Interview answer
>
> I’d put the database change and an outbox record in one database transaction. A relay retries delivery of the committed change. The invalidator removes the relevant cached representation or advances a generation, then acknowledges processing. I’d track oldest pending event age, use expiry as a fallback and define which reads must bypass the cache while delivery is delayed.

> [!example]- Reasoning and worked example
>
> Product 42 advances to version 9 and the application dies before deleting the cached version 8. A relay later finds the committed event and invalidates it. If the worker dies after deletion, a replay of version 9 observes the same revision watermark. When version 8 arrives afterward, it cannot move the watermark backward or invalidate a newer value. Update the watermark and delete any older value atomically.

> [!question]- Interviewer follow-ups
>
> **Why not publish before commit?** A reader could refill from the old database state, or the transaction could roll back.
>
> **Does a durable event close the read gap?** No. Until delivery, a stale hit remains possible.
>
> **What if an earlier reader fills after deletion?** Combine delivery with a generation check at publication.

> [!hint]- Quick revision
>
> Commit change and delivery intent together. Retry the invalidation and guard late fills.
>
> **Search terms** · transactional outbox cache invalidation replay generation
>
> [Reference](https://redis.io/docs/latest/develop/use-cases/cache-aside/)
>
> [Related question REDIS-009](<02 - Redis and caching Freshness and concurrency.md#redis-009>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-015

Can keyspace notifications reliably drive cache invalidation or scheduled jobs?

*Rank 45 · Freshness and concurrency · Evaluate · Medium*

> [!success]- Interview answer
>
> Keyspace notifications are useful for hints, monitoring and best-effort reactions. They use Pub/Sub, so a disconnected subscriber can miss events. Expiry notifications happen when Redis actually removes an expired key, which can be later than its logical deadline. I would keep business deadlines and required work in recoverable storage.

> [!example]- Reasoning and worked example
>
> A booking hold ends at noon. The worker disconnects at 11:59 and reconnects at 12:02. If it relied on one expiry notification it might never release the hold. Store the deadline with the reservation, enforce it when reserving and have a worker reconcile overdue records with a conditional state transition.

> [!question]- Interviewer follow-ups
>
> **Could notifications still help?** They can wake a worker earlier while reconciliation covers gaps.
>
> **Does enabling notifications provide replay?** No. A separate retained log is needed for replay.
>
> **What about Cluster?** Notifications are node-specific. Monitor the relevant nodes and topology changes.

> [!hint]- Quick revision
>
> An expiry event is a hint. Keep deadlines and required work recoverable.
>
> **Search terms** · keyspace notifications Pub/Sub expiry scheduling recovery
>
> [Reference](https://redis.io/docs/latest/develop/pubsub/keyspace-notifications/)
>
> [Related question REDIS-014](<02 - Redis and caching Freshness and concurrency.md#redis-014>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)
