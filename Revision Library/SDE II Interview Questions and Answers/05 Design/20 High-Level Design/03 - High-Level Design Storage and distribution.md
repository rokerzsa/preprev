# High-Level Design · Storage and distribution

[High-Level Design interview index](<00 - High-Level Design Interview Index.md>)

[Rank 2 · HLD-015](#hld-015) · [Rank 4 · HLD-016](#hld-016) · [Rank 10 · HLD-017](#hld-017) · [Rank 15 · HLD-018](#hld-018) · [Rank 28 · HLD-019](#hld-019) · [Rank 35 · HLD-020](#hld-020) · [Rank 39 · HLD-021](#hld-021) · [Rank 46 · HLD-022](#hld-022)

## HLD-015

Design a URL shortener for a billion redirects a day. How do you handle hot links and collisions?

*Rank 2 · Storage and distribution · Design · Medium*

> [!success]- Interview answer
>
> I’d make short code the primary key of a mapping containing target, owner, version, status and optional expiry. On creation, generate a code and use insert-if-absent, retrying collisions for generated codes. On redirect, resolve through edge and regional caches before the store. Keep click analytics off the critical path. Ask how quickly revocation must take effect before selecting cache policy.

> [!example]- Reasoning and worked example
>
> ~~~text
> POST /links → unique code insert → mapping store
> GET /{code} → edge → cache → store
>                    ↘ click stream → analytics
> ~~~
>
> One billion redirects per day averages about 11,574 per second. A tenfold peak is about 115,741 per second. With a 99% effective hit rate, roughly 1,157 peak lookups per second reach storage. Ten million creations per day average only 116 per second. If a regional cache already meets latency and storage safely handles 2,000 reads/s, that 99% result fits. At 95% hits about 5,787 reads/s reach storage. Try coalescing concurrent misses for a viral code and pilot edge mapping caches where network latency or regional load still exceeds budget. Preserve the original expiry across layers and bound refills even when the edge is bypassed. This workload is larger than the URL case study. Test a cold edge against its own measured origin cap. For a five-second tolerance, cache mapping data with the earlier of absolute expiry and conservative source start plus five seconds. At that boundary revalidate or return 503 without Location if no decision is available. Send redirects with `Cache-Control: no-store`. Limit generated-code retries to five attempts here, then report temporary failure without overwriting another mapping.

> [!question]- Interviewer follow-ups
>
> **What if a custom alias collides?** Return a conflict instead of silently selecting another alias.
>
> **Why avoid permanent redirects for editable links?** Client reuse can bypass later changes. Pick explicit freshness and purge behavior.
>
> **What if revocation must be immediate?** Consult an authoritative deny decision on the serving path or decline that guarantee for cached redirects.

> [!hint]- Quick revision
>
> Size redirects separately from creation. Enforce uniqueness at storage and bound revocation lag.
>
> **Search terms** · URL shortener redirect collision hot link CDN
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9111.html) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-008](<02 - High-Level Design Commerce and booking.md#hld-008>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-016

How would you enforce per-customer API limits across a fleet of gateways?

*Rank 4 · Storage and distribution · Design · Medium*

> [!success]- Interview answer
>
> I’d define the quota identity, time window, burst allowance and whether exceeding it is ever acceptable. For strict shared limits, route a tenant to an atomic authority that counts admissions. For a high-volume tenant, the authority can grant bounded permit batches to gateways. Each permit must be spent once and unused grants must not be reassigned while an old gateway can still spend them.

> [!example]- Reasoning and worked example
>
> ~~~text
> Caller → gateway → local grant → application
>               ↘ quota owner by tenant → grant ledger
> ~~~
>
> A customer buys 1,000 requests per fixed minute across ten gateways. Giving every gateway 1,000 allows 10,000. Giving each 100 prevents overshoot but strands capacity under skew. Leasing batches of 20 from the shared window uses at most 50 full grants. A busy gateway can replenish while quiet gateways retain only a small share.

> [!question]- Interviewer follow-ups
>
> **What if the authority is unavailable?** Spend only valid outstanding grants for a hard cap. For softer limits use a documented local fallback.
>
> **What should clients receive?** Return 429 for a known quota rejection with useful retry timing. Distinguish an unavailable limiter.
>
> **Does this enforce a rolling minute?** No. Fixed-window boundaries allow bursts. A rolling requirement changes the accounting algorithm.
>
> **Can two isolated gateways each reuse the last permit of a grant after a lost reply?** Bind it to one spender and window. Persist consumption before forwarding, or abandon the remaining grant after a restart. Stop spending when the window cannot be proven current. The other gateway must recover the decision or decline. Test that the last permit is spent at most once. For one job across retries using different valid permits, also enforce a unique scoped request ID at job admission.

> [!hint]- Quick revision
>
> Name the quota unit, coordinate all spenders and price the cost of unused grants.
>
> **Search terms** · distributed rate limiter quota gateway permit leasing
>
> [Reference](https://www.rfc-editor.org/rfc/rfc6585.html) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> **After your attempt** · [Replay one burst under four policies](<../../../Design Pattern and System Design/04 System Design Basics/04.10 - Design Pattern and System Design - Partial Failure and Resilience.md#four-policies-for-the-same-burst>) · [AI 1.08](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#backend>)
>
> [Related question HLD-008](<02 - High-Level Design Commerce and booking.md#hld-008>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-017

Design a distributed cache for a read-heavy product catalogue. How would it survive a shard failure?

*Rank 10 · Storage and distribution · Design · Medium*

> [!success]- Interview answer
>
> I’d partition cache keys across nodes using a stable routing scheme and keep the product database authoritative. On a miss, coalesce concurrent loads and cache a versioned value with bounded freshness. Use expiry jitter, replica reads where appropriate and local copies for hot items. A lost shard should trigger a controlled refill within the origin budget.

> [!example]- Reasoning and worked example
>
> ~~~text
> Read → local hot entries → cache shard → coalesced loader → database
> Update → database and change record → versioned invalidation
> ~~~
>
> At 100,000 reads per second with 99% hits, the origin normally handles 1,000. Lose one of ten equally loaded shards with no warm replacement. Its 10,000 reads plus 900 misses elsewhere could generate 10,900 database reads per second. If the safe budget is 3,000, absorb or shed at least 7,900 per second before retries.
>
> If most misses repeat one key, first measure coalescing under shard loss. Distinct misses cannot share a load. If shedding 7,900/s violates the browse target, warm a replica in another failure domain and test it before routing traffic. Serving 90% of the lost shard’s requests there leaves 1,900/s at the origin including other misses. If freshness checks fail, stop using that replica and keep the origin cap.

> [!question]- Interviewer follow-ups
>
> **Why not just add nodes?** A single very hot key still needs replication or local reuse.
>
> **What if an old loader returns after invalidation?** Guard publication against the current generation or version.
>
> **Can we serve stale prices?** Only within the display contract. Revalidate the binding price during checkout.

> [!hint]- Quick revision
>
> Estimate the cold-shard load and cap fallback before the database saturates.
>
> **Search terms** · distributed cache shard loss hot key invalidation stampede
>
> [Reference](https://aws.amazon.com/builders-library/caching-challenges-and-strategies/) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-002](<01 - High-Level Design Requirements and capacity.md#hld-002>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-018

How would you choose a partition key and handle a tenant that outgrows one shard?

*Rank 15 · Storage and distribution · Choose · Hard*

> [!success]- Interview answer
>
> I’d start with the most common request and the records that must change together. A tenant key makes tenant-local transactions simple but a dominant tenant can saturate one shard. Measure write skew and split large tenants using a secondary key that preserves smaller transaction groups. Keep routing metadata versioned so a migration has a clear owner.

> [!example]- Reasoning and worked example
>
> ~~~text
> Request → tenant directory → normal shard
>                          ↘ large tenant → bucket by account
> ~~~
>
> One tenant contributes 40,000 of 100,000 writes per second. Each shard safely handles 8,000. Five dedicated shards would leave no headroom under perfect balance. Eight evenly loaded buckets average 5,000 each. A single account producing 12,000 writes per second still breaks this arrangement. If two independent subaccounts each own half its writes, route them to distinct shards with 6,000/s of demand each. Reserve two of the eight shards for them and balance the other 28,000/s across six, about 4,667/s each. Adding 6,000/s to a shard already handling 5,000/s would exceed its limit. Verify the busiest combined load before moving traffic. For one indivisible balance, keep a single ordering point and cap or queue the 4,000/s excess only within a bounded burst budget. Sustained demand requires higher measured capacity or fewer writes.

> [!question]- Interviewer follow-ups
>
> **Why not use time alone as the shard key?** Current writes may all land on the newest shard.
>
> **What happens to a tenant-wide report?** It may require aggregation across buckets or a separate read model.
>
> **How do you move a bucket safely?** Backfill and replay, then fence the old writer and record the final commit position. Catch up through that position including deletes, compare state and switch the directory version. Test a write just before the fence and reject a stale route after it.

> [!hint]- Quick revision
>
> Preserve locality until skew forces a split. Size for the hottest indivisible unit.
>
> **Search terms** · partition key sharding hotspot tenant routing migration
>
> [Reference](https://www.postgresql.org/docs/current/ddl-partitioning.html) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-003](<01 - High-Level Design Requirements and capacity.md#hld-003>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-019

How do you provide read-your-writes when routing reads to replicas?

*Rank 28 · Storage and distribution · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d return a committed version with the write and let subsequent reads specify a minimum acceptable version for that object or session. Bind the token to the original committed history and entry. Serve from a fresh snapshot only after the replica has applied that entry or a successor on the same history. Receiving log bytes alone is insufficient. Otherwise wait briefly, route to a suitable authoritative node or tell the client the update is still propagating. The cache must honor the same minimum.

> [!example]- Reasoning and worked example
>
> ~~~text
> Write → primary → committed version 42
> Read(min 42) → replica at 40 → bounded wait → authority
> ~~~
>
> A profile save returns version 42. The nearest replica has 40 and the page has 150 ms remaining. Spend at most 20 ms waiting if that leaves enough budget for fallback. A cached version 41 cannot satisfy the request either. Other users who accept eventual consistency can continue to read locally.

> [!question]- Interviewer follow-ups
>
> **Can I compare unrelated shard offsets?** No. Track versions in their authority’s scope or use a causal scheme that covers the touched shards.
>
> **Is sticking to the primary for a fixed time enough?** A fixed delay cannot guarantee that replicas have caught up afterward.
>
> **What if failover loses the acknowledged write?** A new owner may reuse 42 for a different edit. Reject that history even when the number matches. If no copy can prove coverage, report unavailable and reconcile the lost write. Strengthen the write guarantee.

> [!hint]- Quick revision
>
> Carry a minimum version through replicas and caches. Bound waiting and specify fallback.
>
> **Search terms** · read your writes replica lag session consistency token
>
> [Reference](https://www.postgresql.org/docs/current/warm-standby.html) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-045](<07 - High-Level Design Reliability and evolution.md#hld-045>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-020

How would you allocate globally unique IDs without a central call for every write?

*Rank 35 · Storage and distribution · Design · Medium*

> [!success]- Interview answer
>
> I’d first ask whether IDs need uniqueness, time locality, global ordering or gaplessness. For high-throughput internal numeric IDs, allocate disjoint ranges from a durable authority and issue locally. For independent creation, standardized UUIDs can avoid allocator calls. Neither choice automatically gives exact commit order. Enforce uniqueness where collisions would violate a business invariant.

> [!example]- Reasoning and worked example
>
> ~~~text
> Durable range allocator → block A → local issuer A
>                         → block B → local issuer B
> ~~~
>
> At 200,000 IDs per second with blocks of 10,000, the fleet needs about 20 allocation calls per second at steady utilization. If a process fails halfway through a block, abandon the unused range. Reassigning it to save gaps risks duplicates if the old issuer resumes.

> [!question]- Interviewer follow-ups
>
> **What if IDs must be gapless?** That is a separate serialized business numbering requirement with availability and rollback costs.
>
> **What about time-based IDs under clock rollback?** Define monotonic behavior and sequence exhaustion, or use a vetted generator with the needed guarantees.
>
> **Can clients sort by ID to infer payment order?** Use an authoritative ledger sequence when order matters.
>
> **What happens if a VM image containing an unused ID block is cloned?** Do not resume a copied block. Obtain a fresh durable allocation for each incarnation before serving. Start two clones from one snapshot and check their emitted ID sets are disjoint.

> [!hint]- Quick revision
>
> Separate uniqueness from ordering and gaplessness. Never accidentally reuse an issued range.
>
> **Search terms** · distributed ID generation ranges UUID ordering clock
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9562.html) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-018](<03 - High-Level Design Storage and distribution.md#hld-018>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-021

How would you migrate a large live table to a new partitioning scheme without losing writes?

*Rank 39 · Storage and distribution · Design · Hard*

> [!success]- Interview answer
>
> I’d keep the old table authoritative during backfill. Capture changes from a position consistent with the snapshot, copy rows into the new layout and apply versioned changes including deletes. Compare row identities, versions and representative queries at the same watermark. Fence the old writer, resolve transactions still in flight and apply changes through its final committed position before switching the routing epoch. Before cutover, test reverse replay. After a write on the new layout, fence that writer, replay through its last commit into the old layout and verify the write and all deletes before switching back under a fresh epoch. If reverse replay is unsafe, keep the new owner and repair forward.

> [!example]- Reasoning and worked example
>
> ~~~text
> Old writer → source snapshot → new partitions
>            ↘ ordered changes → version checks
> Fence old writes → catch up → switch routing epoch
> ~~~
>
> A snapshot contains customer 4 at version 7. Change capture has already delivered version 9 deleting that row. A late version 7 backfill must not resurrect it. Retain a deletion marker until older writes cannot arrive. With 500 million rows and 25,000 copies per second, the baseline copy takes 20,000 seconds before catch-up.

> [!question]- Interviewer follow-ups
>
> **Why not write independently to both stores?** A failure between writes can leave no reliable account of what diverged.
>
> **What if the change rate beats replay throughput?** At 600 changes/s and 500 applied/s, lag grows by 100/s. Free enough replay capacity to exceed arrivals, reduce incoming writes by agreement or halt the cutover and preserve the log. Slowing backfill helps only if replay gains capacity.
>
> **How do old clients behave after cutover?** Reject obsolete routing epochs and refresh their mapping before retrying eligible requests.

> [!hint]- Quick revision
>
> Maintain one writer, include deletes and plan rollback after the first new write.
>
> **Search terms** · online migration repartition backfill change capture fencing
>
> [Reference](https://www.postgresql.org/docs/current/ddl-partitioning.html) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-032](<05 - High-Level Design Media and discovery.md#hld-032>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-022

How would you decide whether to precompute a dashboard or calculate it on demand?

*Rank 46 · Storage and distribution · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d compare how often users repeat the same aggregation with how quickly its inputs change. Precompute common dimensions when repeated reads justify maintenance and the freshness budget allows it. Keep a slower path for rare combinations. Include the cost of backfills, corrections and the number of possible dimension combinations before choosing the materialized view.

> [!example]- Reasoning and worked example
>
> ~~~text
> Events → incremental aggregates → common dashboard queries
>       ↘ retained facts → uncommon filters and rebuilds
> ~~~
>
> At 600 dashboard requests per minute and two million scanned rows per request, direct queries examine 1.2 billion rows per minute before caching. A shared full refresh once a minute scans two million rows plus small view reads, about 600 times less source scanning if every request shares the same aggregate. Highly personalized filters weaken that assumption.

> [!question]- Interviewer follow-ups
>
> **What if users need five-second freshness?** With current snapshots every four seconds and at most one second to publish, worst-case age reaches five seconds if no run slips. That costs 15 scans or 30 million source rows per minute. At two seconds to publish the bound fails. Try incremental updates or fall back to a current query and check the actual watermark before serving.
>
> **How do late corrections appear?** Recompute affected buckets from retained facts and expose the freshness watermark.
>
> **Can I precompute every filter?** Independent dimensions multiply the number of combinations. Materialize popular ones first.

> [!hint]- Quick revision
>
> Compare repeated scan cost against maintenance, cardinality and freshness.
>
> **Search terms** · materialized view dashboard precompute query cost
>
> [Reference](https://beam.apache.org/documentation/programming-guide/) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-038](<06 - High-Level Design Platforms and processing.md#hld-038>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)
