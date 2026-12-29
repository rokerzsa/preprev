# Production Engineering and Troubleshooting · Data and queues

[Production Engineering and Troubleshooting interview index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

[Rank 4 · PROD-030](#prod-030) · [Rank 10 · PROD-031](#prod-031) · [Rank 12 · PROD-032](#prod-032) · [Rank 16 · PROD-033](#prod-033) · [Rank 23 · PROD-034](#prod-034) · [Rank 30 · PROD-035](#prod-035) · [Rank 36 · PROD-036](#prod-036) · [Rank 42 · PROD-037](#prod-037) · [Rank 47 · PROD-038](#prod-038)

## PROD-030

The database pool is exhausted and adding API replicas makes it worse. What next?

*Rank 4 · Data and queues · Diagnose · Hard*

> [!success]- Interview answer · first response
>
> I’d compare pool acquisition time, active and idle connections, holding duration and database wait events. Check whether the current and terminating replicas together exceed the database budget. A full pool can mean a leak, a blocked transaction or simply more concurrency than the store can handle. Bound new work before adding clients.

> [!example]- Evidence and worked resolution · predict the result first
>
> ~~~text
> replicas 8 → 20   max pool per replica 20
> acquisition p99 18 ms → 2400 ms
> database sessions waiting on lock 164   oldest blocker 11 min
> ~~~
>
> Twenty replicas with pools of 20 allow 400 connections against a budget of 240. The slow samples are waiting on a shared row lock held by a batch job. Pause competing work through the approved procedure, resolve the blocker safely and reduce aggregate borrowing pressure. Check acquisition latency, completed transactions and backlog age. Include deployment overlap in future pool sizing.

> [!question]- Interviewer follow-ups
>
> **How would you distinguish a leak?** Compare checkout and return histories. Borrowed connections that remain held after requests finish suggest a lifecycle issue.
>
> **Should you raise the database limit?** Only after measuring CPU, memory, locks and useful throughput. More sessions can increase contention.
>
> **What if the pool is full but the database appears idle?** Inspect whether application threads hold open transactions while waiting on remote services.

> [!hint]- Quick revision
>
> Count all borrowers, then find what holds each connection and why.
>
> **Search terms** · database pool HikariCP connection exhaustion lock wait autoscaling
>
> [Reference](https://www.postgresql.org/docs/current/monitoring-stats.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-002](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-002>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-031

Kafka consumer lag is growing. Would you immediately add consumers?

*Rank 10 · Data and queues · Diagnose · Hard*

> [!success]- Interview answer · first response
>
> I’d compare arrival rate, successful processing and committed progress per partition. Look for a hot key, stalled consumer, repeated rebalance, failed record or a slow destination. More consumers help only if partitions can be reassigned and the next dependency has capacity. Check the age of delayed business work as well as offset lag.

> [!example]- Evidence and worked resolution · predict the result first
>
> A topic has twelve partitions and twelve active consumers. Eleven partitions keep up while one receives 4,000 records per second and completes 2,500. Its backlog grows by 1,500 per second or 90,000 per minute. A thirteenth ordinary group consumer cannot split that partition. Identify the skewed key and address its processing cost or repartition with an explicit ordering plan.

> [!question]- Interviewer follow-ups
>
> **What if the consumer processed messages but commits are delayed?** Compare applied business events with committed offsets. Offset lag alone can overstate unfinished work.
>
> **What if one record always fails?** Preserve its identity and evidence. Quarantine only if skipping it respects ordering and business rules.
>
> **How do you verify recovery?** Watch the worst partition’s lag and oldest event age fall while checking downstream errors and duplicate effects.

> [!hint]- Quick revision
>
> Compare per-partition arrivals, effects and commits. Scale only where parallelism exists.
>
> **Search terms** · Kafka consumer lag partition skew rebalance offsets
>
> [Reference](https://kafka.apache.org/41/operations/monitoring/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-030](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-030>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-032

Redis fails during peak traffic. How do you protect the database and preserve checkout?

*Rank 12 · Data and queues · Diagnose · Hard*

> [!success]- Interview answer · first response
>
> I’d check whether Redis is a disposable acceleration layer or owns essential state. Quantify the load that would reach the database with the cache unavailable, reserve capacity for checkout and cap fallback work. Serve permitted stale descriptions and shed optional recommendations. Never treat missing authorization or reservation state as approval.

> [!example]- Evidence and worked resolution · predict the result first
>
> At 20,000 reads per second and 98% hits the origin normally sees 400 reads per second. A complete outage could send all 20,000. If the safe budget is 1,000, absorb or reject 19,000 reads per second before retries. Coalesce hot requests and gradually warm frequently used keys within that budget as Redis recovers.

> [!question]- Interviewer follow-ups
>
> **What if Redis itself is healthy?** Compare server latency with pool acquisition and network failures from the affected clients. A client pool stall can mimic a cache outage.
>
> **Why not immediately warm every key?** Rehydration can create a second overload. Prioritize hot entries and observe origin saturation.
>
> **What proves checkout recovered?** Verify fresh price and reservation checks, order completion and database headroom while restoring optional traffic.

> [!hint]- Quick revision
>
> Price the cold path and protect authoritative decisions before allowing fallback.
>
> **Search terms** · Redis outage cache loss database overload fallback admission
>
> [Reference](https://aws.amazon.com/builders-library/caching-challenges-and-strategies/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-030](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-030>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-033

A database migration coincides with write timeouts. How would you restore service safely?

*Rank 16 · Data and queues · Diagnose · Hard*

> [!success]- Interview answer · first response
>
> I’d pause the migration rollout and check affected write operations, lock waits, long transactions and replication lag. Separate work waiting for a lock from a query actively consuming resources. Verify the schema version already committed before considering cancellation or application rollback. Engage the database owner to choose the least disruptive safe recovery.

> [!example]- Evidence and worked resolution · predict the result first
>
> A long reporting transaction holds an ACCESS SHARE lock on the table. An ALTER TABLE needing ACCESS EXCLUSIVE queues behind it. Later writes can queue behind that waiting DDL even though their lock would be compatible with the report. Follow pg_blocking_pids from the writes to the migration, then to the report. Check whether the migration has committed any earlier steps before withdrawing the waiting statement or resolving the blocker. Confirm writes and replication recover.

> [!question]- Interviewer follow-ups
>
> **What if there is no lock chain?** Compare query plans, I/O, write amplification and backfill pressure instead.
>
> **Why not roll back the binary first?** The schema or new records may no longer be readable by the old binary. Test compatibility first.
>
> **What would you check after cancellation?** Transaction state, schema version, partial progress and consistency of records submitted during the timeout.

> [!hint]- Quick revision
>
> Trace the blocker chain, preserve committed changes and verify write recovery.
>
> **Search terms** · database lock DDL migration timeout backfill schema rollback
>
> **After your attempt** · [Inspect the PostgreSQL lock chain](<../../../SQL and PostgreSQL Engineering/06 PostgreSQL Reference/06.07 - SQL and PostgreSQL Engineering - Session and Lock Diagnostics.md>)
>
> [Reference](https://www.postgresql.org/docs/current/explicit-locking.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-030](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-030>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-034

Database CPU is low but query latency is high. What evidence would you seek?

*Rank 23 · Data and queues · Diagnose · Medium*

> [!success]- Interview answer · first response
>
> I’d split elapsed time into getting a connection, sending the query, database execution or waiting and receiving results. Compare a slow request with database session state, wait events, blocker relationships, storage latency and normalized query statistics. Low CPU is compatible with heavy waiting. A client timer labeled SQL may also include time outside the server.

> [!example]- Evidence and worked resolution · predict the result first
>
> The client reports 2.4 seconds for a lookup. Its pool records 2.2 seconds of acquisition wait and database execution is 60 ms. Investigate which work holds the connections. If instead database sessions show active lock waits, identify the blocking transaction. A new index cannot solve time spent waiting for an application connection.

> [!question]- Interviewer follow-ups
>
> **Would you run EXPLAIN ANALYZE immediately?** It executes the statement. Start with existing statistics and safe plan inspection, then reproduce expensive or mutating statements in an appropriate environment.
>
> **What if only large results are slow?** Measure transferred bytes, network time and client decoding separately.
>
> **What would validate the fix?** Reduced phase-specific waits and improved end-to-end tail latency at comparable traffic.

> [!hint]- Quick revision
>
> Locate where the time is charged before optimizing the query.
>
> **Search terms** · SQL latency pool acquisition locks database wait events I/O
>
> [Reference](https://www.postgresql.org/docs/current/monitoring-stats.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-030](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-030>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-035

A payment timed out and the reconciliation job failed. How do you recover the actual outcomes?

*Rank 30 · Data and queues · Trace · Hard*

> [!success]- Interview answer · first response
>
> I’d freeze blind retries and enumerate unresolved payment attempts by stable order and provider identity. Compare internal records with verified provider status and settlement evidence. Separate confirmed captures, confirmed non-captures and unresolved attempts. Repair each through an idempotent transition, then restore the reconciler with bounded concurrency. Never infer a failed charge solely from a timeout.

> [!example]- Evidence and worked resolution · predict the result first
>
> The failed job left 90 attempts. The provider confirms 60 captures and 20 definitive declines. Ten remain unknown. For each captured attempt, verify entitlement before fulfilling or issuing a single compensation obligation. Record declines, preserve the ten unknowns for review and monitor the oldest unresolved age. Replaying the same input must leave balances and shipment counts unchanged.

> [!question]- Interviewer follow-ups
>
> **What if the original seat was reassigned?** Preserve the new booking and reverse or refund the original payment under its existing reference.
>
> **Could reported totals alone prove recovery?** No. Missing and duplicated amounts can offset each other. Match each operation and currency.
>
> **What would you communicate?** Counts confirmed and pending, the affected time window, guidance against duplicate submission and the next status update.

> [!hint]- Quick revision
>
> Resolve by operation identity, preserve uncertainty and reconcile effects before declaring recovery.
>
> **Search terms** · payment reconciliation timeout ledger duplicate refund idempotency
>
> [Reference](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-045](<06 - Production Engineering and Troubleshooting Recovery and ownership.md#prod-045>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-036

How do you drain a large queue without causing a second incident?

*Rank 36 · Data and queues · Design · Hard*

> [!success]- Interview answer · first response
>
> I’d measure current arrivals, useful completions, retries and the age distribution of queued jobs. Protect the downstream system’s safe rate and reserve capacity for new time-sensitive work. Quarantine persistent failures, make replays idempotent and increase recovery traffic in steps. Stop increasing it if queue age for fresh work or downstream errors rise.

> [!example]- Evidence and worked resolution · predict the result first
>
> A backlog contains 180,000 items. The destination safely handles 500 successful operations per second and new work uses 400. Full spare throughput would clear the backlog in 1,800 seconds. Starting at 50 extra operations per second gives a one-hour estimate if arrivals and success stay steady. Validate the estimate against oldest age and completed effects.

> [!question]- Interviewer follow-ups
>
> **Why not divide by 500?** Most of that throughput is already needed for current arrivals.
>
> **What if new arrivals exceed safe capacity?** The backlog cannot drain until you reduce intake, remove superseded work under policy or increase safe throughput.
>
> **How do you handle expired work?** Confirm the business expiry rule. Obsolete refreshes may be discarded while financial obligations still need reconciliation.

> [!hint]- Quick revision
>
> Use net useful throughput and protect the destination during replay.
>
> **Search terms** · backlog drain rate queue recovery retry storm capacity
>
> [Reference](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-031](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-031>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-037

Customers see stale data after a successful update. How do you find the stale layer?

*Rank 42 · Data and queues · Diagnose · Medium*

> [!success]- Interview answer · first response
>
> I’d follow one record and its version from committed write through primary, replica, cache, search projection and client response. Compare timestamps and identifiers from the same logical operation. The first boundary that returns an older version tells me where to investigate. Apply a bounded authoritative fallback for affected reads if capacity allows.

> [!example]- Evidence and worked resolution · predict the result first
>
> The primary and replica report version 12. A direct API instance returns 12 but the edge returns 11. Compare the exact cache key and response headers, including variant inputs and age. Correct the caching rule and invalidate affected versions. Verify the updated result for two different users and check that shared caching has not exposed private content.

> [!question]- Interviewer follow-ups
>
> **What if the replica is at 11?** Measure replication lag and route read-your-writes requests to an owner that can satisfy the minimum version.
>
> **What if search alone is stale?** Check source change delivery and indexing checkpoints rather than flushing unrelated caches.
>
> **How would you prevent stale repopulation?** Check the generation and the minimum committed source revision atomically when publishing a fill. Test a read that overlaps invalidation and one that starts afterward but reaches a lagging replica.

> [!hint]- Quick revision
>
> Trace one version hop by hop. Repair the first stale boundary and retest visibility.
>
> **Search terms** · stale data cache invalidation replica lag projection version
>
> [Reference](https://aws.amazon.com/builders-library/caching-challenges-and-strategies/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-032](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-032>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-038

How would you detect and repair duplicate events after a consumer restart?

*Rank 47 · Data and queues · Diagnose · Hard*

> [!success]- Interview answer · first response
>
> I’d compare event IDs, consumer attempts, committed positions and actual business records. A consumer may have committed its effect but restarted before acknowledging progress. Separate duplicate delivery from duplicate effects. Stop unsafe replay, quantify distinct affected operations and reconcile verified duplicates through approved corrective actions. Then enforce uniqueness where the effect is committed.

> [!example]- Evidence and worked resolution · predict the result first
>
> A billing worker commits invoice I7 for event E7, then restarts before saving its position. The next attempt sees E7 again. If the invoice and consumed-event marker share a transaction, the second attempt can return the existing invoice. If two invoices already exist, verify external state before correcting either. Replay a controlled duplicate and confirm the same outcome.

> [!question]- Interviewer follow-ups
>
> **Why not commit the offset first?** A crash before the effect would then lose work.
>
> **What if two events have different IDs for the same order?** Protect the business invariant with the correct order or payment operation identity as well.
>
> **Can an external email be rolled back?** No. Use destination deduplication where supported and track uncertain submissions for reconciliation.

> [!hint]- Quick revision
>
> Compare delivery, acknowledgement and durable effect independently. Repair only demonstrated duplicates.
>
> **Search terms** · duplicate event consumer restart Kafka offset invoice deduplication
>
> [Reference](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-031](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-031>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)
