# High-Level Design · Requirements and capacity

[High-Level Design interview index](<00 - High-Level Design Interview Index.md>)

[Rank 3 · HLD-001](#hld-001) · [Rank 6 · HLD-002](#hld-002) · [Rank 12 · HLD-003](#hld-003) · [Rank 21 · HLD-004](#hld-004) · [Rank 25 · HLD-005](#hld-005) · [Rank 37 · HLD-006](#hld-006) · [Rank 44 · HLD-007](#hld-007)

## HLD-001

How do you turn a vague system design prompt into a defensible architecture in 45 minutes?

*Rank 3 · Requirements and capacity · Explain · Easy*

> [!success]- Interview answer
>
> I’d pin down the main user action, its success condition and one failure the system must tolerate. Agree on scale, peak shape, latency and acceptable staleness. Sketch a minimal API and data owner, trace one read and one write, then spend the rest of the interview testing the busiest path. Finish with the alternative I rejected and the signal that would change my mind.

> [!example]- Reasoning and worked example
>
> ~~~text
> User action → API → authority → durable outcome
>                          ↘ derived view → reads
> ~~~
>
> For a 45-minute ticketing round, spend five minutes defining scope, five estimating demand, ten drawing the contract and ownership, fifteen testing holds and payment failure, and ten discussing recovery and trade-offs. I’d explicitly exclude resale unless the interviewer says transfers matter, because they change entitlement ownership. Suppose browsing permits five-second-old maps and the protected source handles 200 reads/s. At 100 reads/s start with direct reads. At 1,000/s a cache needs at least 80% hits with one read per miss. Test a cold start, cap misses and shed excess browse requests. Keep confirmation on the authoritative seat guard.

> [!question]- Interviewer follow-ups
>
> **What if the interviewer gives no numbers?** State plausible assumptions and show how a tenfold change affects one decision.
>
> **Should you always draw microservices?** Draw boundaries of responsibility first. A single deployment can implement several boxes.
>
> **How do you know you are done?** Walk a successful action, a duplicate and a failed dependency to visible outcomes.

> [!hint]- Quick revision
>
> Start with user-visible success. Make one quantified decision and revisit it under failure.
>
> **Search terms** · system design interview scope requirements trade-offs
>
> [Reference](https://sre.google/workbook/implementing-slos/) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-008](<02 - High-Level Design Commerce and booking.md#hld-008>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-002

How do you estimate peak QPS, bandwidth, storage and concurrent work from daily usage?

*Rank 6 · Requirements and capacity · Evaluate · Easy*

> [!success]- Interview answer
>
> I’d convert active users into requests by operation, divide by the active time window and model peaks separately. Multiply response rate by payload size for egress and durable writes by record size and retention for storage. For a stable interval, mean in-flight work is arrival rate times mean time in the system. I’d check the assumptions against the busiest minute and largest tenant.

> [!example]- Reasoning and worked example
>
> ~~~text
> Users × actions → requests/s × bytes → egress
> Writes × record size × retention → logical storage
> ~~~
>
> Assume 8.64 million daily users making ten requests each. That averages 1,000 requests per second. A fivefold peak at 20 KB per reply means 100 MB/s or 800 Mb/s before overhead. At 200 ms average latency, about 1,000 requests are in flight at peak. One million daily writes of 2 KB retained 30 days use 60 GB before replicas and indexes. Units are decimal.
>
> Give the origin 1 Gb/s of usable payload capacity. The fivefold estimate fits at 800 Mb/s. Now put all 86.4 million requests evenly into two hours. That is 12,000/s and 1.92 Gb/s without another peak multiplier. Offloading half the bytes at the edge leaves 960 Mb/s with little margin. Test cold misses before rollout. For private, unshareable replies, reduce payloads or add origin bandwidth instead.

> [!question]- Interviewer follow-ups
>
> **Can I use p99 latency in the concurrency formula?** Use mean residence time for average concurrency and measure tail headroom separately.
>
> **What if most activity is in two hours?** Recalculate from the actual busy interval and avoid applying the same peak twice.
>
> **Which estimate changes the design?** High egress may justify edge caching even if storage fits a single database.

> [!hint]- Quick revision
>
> Show the denominator, units and peak assumption. Separate average concurrency from tail latency.
>
> **Search terms** · capacity estimation QPS Little law bandwidth retention
>
> [Reference](https://sre.google/sre-book/handling-overload/) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-001](<01 - High-Level Design Requirements and capacity.md#hld-001>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-003

How do you choose between a relational database, a key-value store and a search index for one product?

*Rank 12 · Requirements and capacity · Choose · Easy*

> [!success]- Interview answer
>
> I’d list the reads and writes and circle the invariants. A relational store suits transactions and uniqueness across related records. A key-value store fits predictable lookups by key with a clear atomicity boundary. A search index supports text ranking and filters. Start with the fewest stores that meet the measured workload and assign each fact one authority.

> [!example]- Reasoning and worked example
>
> ~~~text
> Catalogue database → change stream → search index
> Product lookup → cache by ID → catalogue database
> ~~~
>
> Suppose a shop serves 12,000 product lookups and 300 text searches per second but only 50 price changes. Cache repeated ID lookups if they dominate load. Add a search projection when ranking or filtering requirements exceed the database’s practical limits. If a result still shows yesterday’s price, checkout reads the authoritative quote.

> [!question]- Interviewer follow-ups
>
> **Could one relational database handle all three?** Yes. Measure query plans and latency before paying for another store.
>
> **What if indexing falls behind?** Track source-to-index lag and expose recent writes directly to their owner when needed.
>
> **Why avoid two independent application writes?** A crash between them leaves divergent views. Use recoverable change delivery.

> [!hint]- Quick revision
>
> Choose by access pattern and invariant. Identify the authoritative record and rebuildable views.
>
> **Search terms** · SQL key value search index projection source of truth
>
> [Reference](https://www.postgresql.org/docs/current/ddl-constraints.html) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-017](<03 - High-Level Design Storage and distribution.md#hld-017>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-004

When should an API return synchronously and when should it return an operation ID?

*Rank 21 · Requirements and capacity · Compare · Easy*

> [!success]- Interview answer
>
> I’d return a synchronous result when work reliably fits the caller’s deadline and the caller needs it immediately. For variable or lengthy work, durably accept the request, return an operation ID and expose a status endpoint. Document whether the operation is queued, running, completed, failed or cancelled. Acknowledgement must mean the system can find the request after a restart.

> [!example]- Reasoning and worked example
>
> ~~~text
> POST /exports → job record and dispatch intent → worker
> 202 + operation URL → GET /operations/{id} → status or result
> ~~~
>
> A report takes 90 seconds while the gateway allows 15. Commit the job and dispatch intent together under a customer-scoped request ID bound to the export filters and fields. Return 202 with a status URL after commit. Recheck current access on replay, status and download. With 30,000 active clients polling every five seconds, status traffic alone averages 6,000 requests per second. Add backoff, jitter and a completion notification for interested clients.

> [!question]- Interviewer follow-ups
>
> **What if the first 202 is lost?** During retention an authorized matching retry returns the same receipt. Reject changed filters under that key. Verify a revoked caller cannot recover the export through its URL.
>
> **What if work is too backed up?** Reject before promising acceptance when the queue cannot meet the service contract.
>
> **Does cancellation always succeed?** Define which phases are cancellable and retain outcomes for effects already committed.

> [!hint]- Quick revision
>
> Make accepted work durable and account for the cost of observing progress.
>
> **Search terms** · HTTP 202 asynchronous API request identity polling
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9110.html) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-037](<06 - High-Level Design Platforms and processing.md#hld-037>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-005

How would you design cursor pagination for a changing feed without skipping tied entries?

*Rank 25 · Requirements and capacity · Trace · Medium*

> [!success]- Interview answer
>
> I’d define a deterministic total order and a matching index. For newest first, order by creation time descending, then unique ID descending. Return a cursor carrying the final pair and the query scope. The next page uses a strict lexicographic boundary. Decide separately whether this is a live feed or an exact snapshot.

> [!example]- Reasoning and worked example
>
> ~~~text
> Feed query → index on (owner, created time, ID)
> Last returned pair → next query for strictly older pairs
> ~~~
>
> Three items share timestamp 10 with IDs 9, 8 and 7. Page one returns 9 and 8. Filtering on time alone would skip 7. Request pairs less than (10,8) in descending traversal, starting at 7. Inserting a newer post no longer shifts the next page as it would with offsets.

> [!question]- Interviewer follow-ups
>
> **What if ranking scores change?** Freeze the ranking version or use a stable snapshot for a consistent session.
>
> **Can a cursor grant access?** No. Validate query scope and enforce current authorization on every page.
>
> **What if the last item is deleted?** The encoded boundary still works without looking up that item again.

> [!hint]- Quick revision
>
> Use a unique tie-breaker, a strict boundary and an explicit snapshot promise.
>
> **Search terms** · cursor pagination keyset feed stable ordering
>
> **After your attempt** · [Compare offset, keyset and snapshot pagination](<../../../SQL and PostgreSQL Engineering/15 Decision Handbook/15.11 - SQL and PostgreSQL Engineering - Offset, keyset and snapshot pagination.md>)
>
> [Reference](https://www.postgresql.org/docs/current/indexes-ordering.html) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-029](<05 - High-Level Design Media and discovery.md#hld-029>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-006

How do you define availability and latency objectives that reflect real user actions?

*Rank 37 · Requirements and capacity · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d define a good event in user terms. For checkout that might be a valid submission receiving a durable order result within two seconds. Divide good events by eligible submissions over a declared window. Distinguish expected business declines from system failures, monitor latency separately by outcome and track correctness violations such as duplicate charges independently.

> [!example]- Reasoning and worked example
>
> ~~~text
> Eligible submission → durable result within target → good event
> Missing result or timeout → bad event → budget burn
> ~~~
>
> With two million eligible submissions in 30 days and a 99.9% objective, the budget is 2,000 bad events. A release causing 600 failures spends 30% of the budget. An immediate 200 response that later loses the order must not count as successful just because the server responded quickly.
>
> Assume these are the only failures. Global success is 99.97%, but if all 600 occur among 1,000 submissions in one region, that region succeeds only 40% of the time. Pause expansion. Compare the new and previous versions in that region and roll back a confirmed regression if safe. If both versions fail together, investigate their shared dependency. Add a regional gate before resuming.

> [!question]- Interviewer follow-ups
>
> **How do retries affect measurement?** Track one logical submission by stable ID alongside attempt-level diagnostics.
>
> **Can rare regions disappear in a global objective?** Yes. Add regional and critical-cohort checks with appropriate sample sizes.
>
> **What prompts action?** Alert on rapid and sustained budget consumption and maintain separate urgent alarms for invariant violations.

> [!hint]- Quick revision
>
> Define eligibility, good outcome, time window and the decision when budget burns.
>
> **Search terms** · SLO SLI error budget checkout availability latency
>
> [Reference](https://sre.google/workbook/implementing-slos/) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-001](<01 - High-Level Design Requirements and capacity.md#hld-001>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-007

Would you start with a modular monolith or microservices for a new product?

*Rank 44 · Requirements and capacity · Choose · Easy*

> [!success]- Interview answer
>
> I’d start from the business boundaries, expected deployment cadence and operational ownership. A small team with a shared transaction and uncertain requirements often benefits from one deployment with explicit module APIs. Extract a service when independent scaling, failure isolation or ownership justifies the network boundary. Include release, observability and data migration costs in that decision.

> [!example]- Reasoning and worked example
>
> ~~~text
> Single deployment → orders module → inventory module
>                   ↘ durable events → optional worker
> ~~~
>
> Orders and inventory share a transaction at 200 writes per second. Image conversion consumes 80% of CPU during imports and can tolerate delay. Move conversion behind a queue to independently scaled workers while keeping the transaction local. Splitting orders and inventory first would introduce a new consistency problem without relieving that CPU load. Replay the same import at 200 order writes/s with a small cohort routed to the worker. Compare checkout p95, order failures and oldest conversion age against the agreed limits. Stop expanding if latency regresses or the queue grows without draining. Route new work back while draining already accepted jobs once by ID.

> [!question]- Interviewer follow-ups
>
> **What makes the monolith modular?** Enforced interfaces, owned data access and tests that prevent arbitrary cross-module writes.
>
> **Would team size alone decide it?** No. Check actual coordination delays, scaling patterns and fault boundaries.
>
> **How do you extract safely?** Establish a contract, move one responsibility and transfer data ownership through a controlled migration.

> [!hint]- Quick revision
>
> Choose deployment boundaries from measured pressure and transaction ownership.
>
> **Search terms** · modular monolith microservices boundaries independent scaling
>
> [Reference](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-010](<02 - High-Level Design Commerce and booking.md#hld-010>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)
