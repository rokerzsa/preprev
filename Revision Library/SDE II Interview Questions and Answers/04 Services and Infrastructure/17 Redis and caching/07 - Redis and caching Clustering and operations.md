# Redis and caching · Clustering and operations

[Redis and caching interview index](<00 - Redis and caching Interview Index.md>)

[Rank 14 · REDIS-044](#redis-044) · [Rank 22 · REDIS-045](#redis-045) · [Rank 31 · REDIS-046](#redis-046) · [Rank 36 · REDIS-047](#redis-047) · [Rank 42 · REDIS-048](#redis-048) · [Rank 46 · REDIS-049](#redis-049) · [Rank 50 · REDIS-050](#redis-050)

## REDIS-044

How does Redis Cluster place keys and route requests when slots move?

*Rank 14 · Clustering and operations · Explain · Hard*

> [!success]- Interview answer
>
> Redis Cluster maps keys into 16,384 hash slots using CRC16 modulo the slot count, with a special rule for hash tags. Each served slot has a primary owner. A cluster-aware client caches the slot map and routes directly. During migration it must distinguish a lasting routing correction from a temporary instruction for one command.

> [!example]- Reasoning and worked example
>
> A client sends GET to A. MOVED points to B, so the client retries there and updates its routing information. During a migration A may instead return ASK for a key already transferred. Send ASKING and the retried command on the same connection to B while retaining the normal map.

> [!question]- Interviewer follow-ups
>
> **Can one hot key span slots?** No, it maps to one slot.
>
> **Why use a hash tag?** Keys such as cart:{7}:items and cart:{7}:total can share a slot for atomic work.
>
> **What if redirects loop?** Bound retries, refresh topology and inspect migration state and advertised addresses.

> [!hint]- Quick revision
>
> MOVED updates routing. ASK applies to the immediate retry.
>
> **Search terms** · Redis Cluster hash slots MOVED ASK ASKING CRC16
>
> [Reference](https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/)
>
> [Related question REDIS-024](<04 - Redis and caching Capacity and latency.md#redis-024>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-045

When would you use Sentinel instead of Redis Cluster?

*Rank 22 · Clustering and operations · Compare · Medium*

> [!success]- Interview answer
>
> Sentinel monitors a non-clustered primary and replicas, coordinates promotion and helps clients discover the current primary. The dataset still belongs to one primary group. Redis Cluster distributes slots among multiple primaries and supports failover within that topology. I’d choose based on whether the workload needs sharding and whether the client and data model can handle it.

> [!example]- Reasoning and worked example
>
> A dataset fits one primary and the write load is comfortable, but an operator currently handles every failure. Deploy replicas and independent Sentinel voters with Sentinel-aware clients. If growth instead exceeds one primary’s memory, plan slot distribution and review every multi-key operation before choosing Cluster.

> [!question]- Interviewer follow-ups
>
> **Does adding Sentinel processes add write throughput?** They monitor and coordinate. They do not serve application writes.
>
> **Is detecting failure enough to promote?** The configured quorum establishes objective down and failover authorization also needs a voter majority.
>
> **Can either topology lose recent writes?** Yes, asynchronous replication leaves a failure window.

> [!hint]- Quick revision
>
> Sentinel manages failover of a primary group. Cluster also partitions data.
>
> **Search terms** · Sentinel quorum failover Redis Cluster sharding
>
> [Reference](https://redis.io/docs/latest/operate/oss_and_stack/management/sentinel/)
>
> [Related question REDIS-044](<07 - Redis and caching Clustering and operations.md#redis-044>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-046

A multi-key command works locally but returns CROSSSLOT in production. What would you change?

*Rank 31 · Clustering and operations · Diagnose · Medium*

> [!success]- Interview answer
>
> On a standalone server all keys are local. In Redis Cluster a multi-key operation such as an atomic transaction must operate on keys in one slot. I’d inspect CLUSTER KEYSLOT for each key. If the keys belong to a small consistency unit, give them a common hash tag. Otherwise split independent work or change where the invariant is enforced.

> [!example]- Reasoning and worked example
>
> cart:7:items and cart:7:total can hash to different slots. Renaming them cart:{7}:items and cart:{7}:total makes the hash input identical. A different cart uses its own tag. Putting every cart under {all} would concentrate the whole workload.

> [!question]- Interviewer follow-ups
>
> **What if both slots currently belong to one node?** The same-slot requirement still applies because slots can move.
>
> **Can a client split a read?** It may scatter independent reads and merge results without a single atomic snapshot.
>
> **Can a script bypass this rule?** Keep its declared keys in one slot for portable cluster execution.

> [!hint]- Quick revision
>
> Group by the smallest unit that needs atomic access.
>
> **Search terms** · CROSSSLOT hash tag CLUSTER KEYSLOT transaction
>
> [Reference](https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/)
>
> [Related question REDIS-044](<07 - Redis and caching Clustering and operations.md#redis-044>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-047

Why is KEYS risky on a busy server? How would you inspect a changing keyspace with SCAN?

*Rank 36 · Clustering and operations · Diagnose · Medium*

> [!success]- Interview answer
>
> KEYS walks the keyspace in one command and can delay other traffic. For an online inspection I’d use SCAN in paced batches starting at cursor zero. Pass the returned cursor into the next call and finish only when it returns zero. COUNT is a work hint. A changing keyspace does not give me a consistent snapshot.

> [!example]- Reasoning and worked example
>
> A scan for product keys returns cursor 17 and no matches. Continue at 17. The next page returns product:7 and cursor 3. A final page can include product:7 again and cursor zero. Deduplicate before counting unique entries and make any maintenance action safe to repeat.

> [!question]- Interviewer follow-ups
>
> **Does MATCH make this an indexed lookup?** It filters results while scanning, so total traversal can still be expensive.
>
> **Which keys are guaranteed?** A full iteration returns keys continuously present throughout. Changes during traversal have weaker guarantees.
>
> **How about Cluster?** Cover each primary and account for slot migration or use a cluster-aware iterator.

> [!hint]- Quick revision
>
> Stop on cursor zero, tolerate duplicates and pace every primary.
>
> **Search terms** · KEYS SCAN cursor MATCH COUNT
>
> [Reference](https://redis.io/docs/latest/commands/scan/)
>
> [Related question REDIS-027](<04 - Redis and caching Capacity and latency.md#redis-027>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-048

How do you roll out a new cache value schema while old and new application versions coexist?

*Rank 42 · Clustering and operations · Design · Medium*

> [!success]- Interview answer
>
> I’d make the value format explicit and decide whether old readers can safely consume new writes. For incompatible changes use separate versioned keys, deploy readers gradually and fill the new format from an authoritative source. Invalidate both generations on updates while either is served. Keep the old path recoverable until the rollback window closes.

> [!example]- Reasoning and worked example
>
> Version one stores a price in rupees and version two stores paise. Reading 49900 as rupees would be serious. Give product:v2:42 an explicit currency and amount unit. Canary readers compare decoded values with the source before expanding. During coexistence invalidate product:v1:42 and product:v2:42 together at the application level.

> [!question]- Interviewer follow-ups
>
> **What if the old writer knows only v1?** Upgrade invalidation delivery before enabling v2 reads.
>
> **Why not flush everything?** Synchronized misses can overload the origin.
>
> **How do you finish migration?** Confirm old readers and writers are gone, stop old fills and let old entries expire or clean them incrementally.

> [!hint]- Quick revision
>
> Version the representation, coordinate invalidation and preserve rollback.
>
> **Search terms** · schema evolution cache key version canary rollback
>
> [Reference](https://redis.io/docs/latest/develop/use-cases/cache-aside/)
>
> [Related question REDIS-005](<01 - Redis and caching Cache strategies.md#redis-005>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-049

After failover, clients keep timing out and reconnecting. How would you stabilize recovery?

*Rank 46 · Clustering and operations · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d first establish which node is primary and whether clients discover it through Sentinel, Cluster or a managed endpoint. Compare server health with client connection attempts, stale pools and topology refreshes. Bound concurrent reconnects, use jittered backoff and shed low-priority work so replacement capacity can recover. Treat uncertain writes separately from safe read retries.

> [!example]- Reasoning and worked example
>
> Five hundred processes each try to open twenty connections immediately after promotion. That is 10,000 attempts before retries. Start with a small number of connections per process, spread reconnects over time, retire stale connections and grow pools only as success rates and server headroom recover.

> [!question]- Interviewer follow-ups
>
> **Why might the new primary look healthy but unreachable?** Check the addresses advertised to clients and connectivity from affected subnets.
>
> **Can I replay every timed-out command?** An increment may already have executed. Check operation semantics first.
>
> **What shows recovery?** Stable topology, declining connection churn, normal pool waits and restored request success.

> [!hint]- Quick revision
>
> Verify the new owner, refresh clients and cap reconnect pressure.
>
> **Search terms** · Redis failover reconnect storm topology Sentinel retries
>
> [Reference](https://redis.io/docs/latest/operate/oss_and_stack/management/sentinel/)
>
> [Related question REDIS-045](<07 - Redis and caching Clustering and operations.md#redis-045>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)

## REDIS-050

Design the caching layer for a flash sale. How would you keep the site responsive without overselling?

*Rank 50 · Clustering and operations · Design · Hard*

> [!success]- Interview answer
>
> I’d separate scalable browsing from the binding stock decision. Cache stable product information, coalesce fills and use short-lived local copies for popular reads. Control admission before checkout. Reserve stock with a conditional update and a unique operation record in the authoritative store. Treat Redis inventory counts as estimates and reconcile pending payment attempts before finalizing reservations.

> [!example]- Reasoning and worked example
>
> There are 100 units and 50,000 viewers. Serve the product page from warm copies and limit concurrent reservation attempts to database capacity. In one transaction claim the request ID and decrement stock only if sufficient quantity remains. With one unit per distinct request and no releases, at most 100 reservations succeed. Retries read the recorded outcome. An expired reservation releases stock through one guarded transition.

> [!question]- Interviewer follow-ups
>
> **What if Redis fails at launch?** Keep serving allowed stale descriptions, shed excess traffic and preserve the reservation limit.
>
> **What if payment succeeds after expiry?** Reconcile the payment against reservation state and compensate according to policy without allocating unavailable stock.
>
> **How would you test this?** Race duplicate and distinct requests, delay payment replies and verify stock never goes negative and each operation has one final outcome.

> [!hint]- Quick revision
>
> Scale reads separately from reservations. Prove the stock invariant under retries and expiry.
>
> **Search terms** · flash sale hot key inventory reservation oversell idempotency
>
> **After your attempt** · [Walk through the guarded SQL reservation for the last unit](<../../../SQL and PostgreSQL Engineering/01 Building Correct Databases/01.09 - SQL and PostgreSQL Engineering - Reserving the Last Unit.md>)
>
> [Reference](https://redis.io/docs/latest/develop/use-cases/cache-aside/)
>
> [Related question REDIS-037](<05 - Redis and caching Atomic operations.md#redis-037>) · [Return to ranked index](<00 - Redis and caching Interview Index.md>)
