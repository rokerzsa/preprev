# System Design Depth Audit

The course has a usable high-level design sequence and five worked cases. Its main depth gap is the step from naming a mechanism to explaining what it guarantees when two operations race, a process crashes, or a dependency becomes slow. Database locking, cache correctness, and durable messaging need the most attention. Kafka and Redis currently have no coverage in the course. Load balancing, storage choices, rate limiting, and disaster recovery also need concrete examples.

This audit covers all 13 lessons in System Design Basics, the related concurrency material in Low-Level Design and Core Java, and the five worked cases. The practice questions below are original follow-ups for revision. The benchmark is the ability to explain a concrete design, quantify a decision, and defend a trade-off under a changed requirement. [System Design Basics index](<Revision Library/Design Pattern and System Design/04 System Design Basics/04.00 - Design Pattern and System Design - System Design Basics Index.md>) · [Google systems design guidance](https://www.youtube.com/watch?v=Gg318hR5JY0) · [Microsoft technical interview guidance](https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing.html)

## Review of the 13 lessons

### 04.01 Requirements and quality goals

**Covered.** The seat example distinguishes browse freshness from the invariant that a seat can only be confirmed once. The note also separates required behavior from extensions. [Current lesson](<Revision Library/Design Pattern and System Design/04 System Design Basics/04.01 - Design Pattern and System Design - Requirements and Quality Goals.md>)

**Needs depth.** Carry one example from a vague requirement to measurable service goals. For browsing, specify a latency percentile, an availability target and tolerated staleness. For confirmation, define which requests count toward the reliability target and keep the correctness invariant explicit. Pair the target with a measurement window and the user-visible consequence of missing it. [Google SRE guidance on setting SLOs](https://sre.google/workbook/implementing-slos/)

**Practice follow-up.** The browse view can be three seconds stale, but two customers may never confirm the same seat. What do you measure separately, and which operation may refuse service when its authority is unreachable?

### 04.02 Request lifecycle and HTTP

**Covered.** The lesson traces DNS, TCP and TLS or QUIC, connection reuse, edge routing, health checks, and downstream deadlines. It recognizes that making every optional dependency a readiness condition can remove healthy capacity. [Current lesson](<Revision Library/Design Pattern and System Design/04 System Design Basics/04.02 - Design Pattern and System Design - Request Lifecycle and HTTP.md>)

**Needs depth.** Give the CDN, load balancer, API gateway, and application distinct jobs. Explain when transport-level routing is enough and when host or path routing needs an application-level balancer. Show readiness versus liveness, draining during a rollout, and what happens when one zone is removed and its traffic lands on the others. An additional comparison of polling, server-sent events, and WebSockets belongs with a feature that actually needs live updates. [Google Cloud load balancing overview](https://cloud.google.com/load-balancing/docs/load-balancing-overview)

**Practice follow-up.** One zone starts responding slowly while health checks still pass. Which signal reveals it, how do you drain it, and can the remaining capacity absorb the traffic?

### 04.03 APIs and access control

**Covered.** The note gives a reservation API, common success and conflict outcomes, pagination and compatibility cues, and a strong distinction between authentication and resource authorization. [Current lesson](<Revision Library/Design Pattern and System Design/04 System Design Basics/04.03 - Design Pattern and System Design - APIs and Access Control.md>)

**Needs depth.** Give an offset versus cursor example under concurrent inserts, using a stable sort such as `(created_at, id)` and spelling out any snapshot promise. Show a version precondition for an edit, a conflict response, and an additive API change that can roll out while old clients still run. Carry the same tenant boundary into cache keys and asynchronous resource access checks. Use one internal RPC or streaming example to explain why the caller's deadline and cancellation need to cross an API boundary.

**Practice follow-up.** A new booking arrives after a customer fetches page one. What can page two repeat or skip? How would an opaque cursor change the result, and which consistency guarantee would still require a snapshot?

### 04.04 Capacity estimates

**Covered.** The daily volume to average and peak requests-per-second example is clear. Storage, bandwidth, retention and tail latency are introduced. [Current lesson](<Revision Library/Design Pattern and System Design/04 System Design Basics/04.04 - Design Pattern and System Design - Capacity Estimates.md>)

**Needs depth.** Close the loop between the estimate and a component choice. At 10,000 reads/s and a 95% cache hit rate, one backend read per miss yields about 500 backend reads/s before retries and other traffic. A cold cache can raise that load to 10,000 reads/s. Add one sizing trace for a queue or a database pool, including peak duration, headroom, and what happens on a dependency failure. [Google SRE worked large system design](https://sre.google/workbook/non-abstract-design/)

**Practice follow-up.** A cache normally leaves the database at 500 reads/s. Can the origin survive a restart that sends it 20 times that traffic? Which load do you admit, and for how long?

### 04.05 Data models and access patterns

**Covered.** The SQL seat example ties a composite index to the filter and sort order, and it separates seat identity from atomic claims. The course introduces relational, key-value, document and object storage choices. [Current lesson](<Revision Library/Design Pattern and System Design/04 System Design Basics/04.05 - Design Pattern and System Design - Data Models and Access Patterns.md>)

**Needs depth.** Make one design choice from actual queries and invariants. Compare a PostgreSQL row with a uniqueness rule and composite index to a DynamoDB item keyed by the access pattern and updated conditionally. Show what happens with a hot event, a new customer history query, and a write-heavy secondary index. Distinguish a transactional source of truth from a derived search index or analytics store. [DynamoDB conditional writes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html)

**Practice follow-up.** The first version queries seats by event. The next version lists each customer's bookings by time. What index or access path do you add, and which copy owns the booking?

### 04.06 Transactions and concurrent writes

**Covered.** A guarded decrement prevents two buyers from both winning the last item. The note distinguishes a competing request from a repeated request and introduces Read Committed and Serializable. [Current lesson](<Revision Library/Design Pattern and System Design/04 System Design Basics/04.06 - Design Pattern and System Design - Transactions and Concurrent Writes.md>)

**Needs depth.** Show the decrement and booking insert in the same transaction, assuming a unique SKU, with an explicit rollback if the insert fails. Then compare a version check, a row lock using `SELECT ... FOR UPDATE`, and a serializable transaction that checks a rule across several rows. Include lock duration, contention, deterministic lock ordering for multi-row updates, and whole-transaction retries after an abort. The current note names a row lock but has no worked example. [PostgreSQL explicit locking](https://www.postgresql.org/docs/18/explicit-locking.html) · [PostgreSQL transaction isolation](https://www.postgresql.org/docs/18/transaction-iso.html)

**Practice follow-up.** Two requests each need the same two seats and acquire them in opposite order. Trace the wait, the aborted transaction, and the retry. What changes if the rule is about the total across several seats?

### 04.07 Caching and freshness

**Covered.** Cache-aside, source of truth, TTL, and the distinction between stale browsing and authoritative booking are present. The note correctly flags that TTL and invalidation do different work. [Current lesson](<Revision Library/Design Pattern and System Design/04 System Design Basics/04.07 - Design Pattern and System Design - Caching and Freshness.md>)

**Needs depth.** Trace how a reader can load v1, a writer can commit v2 and invalidate the key, and the delayed reader can refill v1 with a fresh TTL. Discuss how to enforce a freshness contract with version-aware publication or an authoritative read where freshness is mandatory. Add expiration versus eviction, hot keys, request coalescing when many readers miss the same key, and origin protection during a cache outage. Compare cache-aside to write-through or write-behind only with an explicit owner and durability boundary. [Redis cache-aside example](https://redis.io/docs/latest/develop/use-cases/cache-aside/java-jedis/) · [Redis key eviction](https://redis.io/docs/latest/develop/reference/eviction/)

**Practice follow-up.** You revoke a popular link while a cache refill is running. Can any reader still receive the old destination? Which freshness promise can the design actually meet?

### 04.08 Replication, partitioning and consistency

**Covered.** The note explains copies versus shards, replica lag, read-your-writes, hot keys, and choices during a network partition. It already gives a practical reason a seat confirmation might have to refuse a write. [Current lesson](<Revision Library/Design Pattern and System Design/04 System Design Basics/04.08 - Design Pattern and System Design - Replication, Partitioning, and Consistency.md>)

**Needs depth.** Draw a primary write from acknowledgement through replica catch-up and failover. Compare synchronous and asynchronous replication and say which acknowledged writes can be lost. Give a concrete read-your-writes route and define a strong read by the guarantee it exposes, such as linearizability, instead of implying that waiting alone provides it. Add one shard-key example with skew, resharding, and cross-shard queries. Treat leader election, quorum assumptions and consistent hashing as useful follow-ups once these traces are clear. [Microsoft data partitioning guide](https://learn.microsoft.com/en-us/azure/well-architected/design-guides/partition-data)

**Practice follow-up.** A primary acknowledges a seat confirmation and fails before the standby receives it. What can the promoted node safely serve or accept with the replication protocol you chose?

### 04.09 Queues and reliable delivery

**Covered.** Work queues, pub/sub and retained logs are distinguished. The course already explains redelivery, ordering scope, backlog, transactional outbox, and why a remote provider effect remains uncertain after a timeout. [Current lesson](<Revision Library/Design Pattern and System Design/04 System Design Basics/04.09 - Design Pattern and System Design - Queues and Reliable Delivery.md>)

**Needs depth.** Add a concrete broker choice and a consumer failure trace. For a work queue, show receive, visibility timeout, retry and dead-letter handling. For Kafka, show topic, partition key, consumer group, committed offset and replay. Teach how delayed retries or a dead-letter path can break per-key order, and how event IDs, schema compatibility, and replay protect reprocessing. Replace the repeated acknowledgement example in the lesson with a timeline that contrasts committing progress before and after the durable effect. [Apache Kafka design](https://kafka.apache.org/41/design/design/) · [Amazon SQS visibility timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html)

**Practice follow-up.** A worker commits its database write and crashes before recording broker progress. What is seen again, what prevents a repeated effect, and what would an early acknowledgement risk?

### 04.10 Partial failure and resilience

**Covered.** Deadlines, bounded retries, jitter, circuit breakers, bulkheads, rate limits and graceful degradation are named and tied to a notification provider timeout. [Current lesson](<Revision Library/Design Pattern and System Design/04 System Design Basics/04.10 - Design Pattern and System Design - Partial Failure and Resilience.md>)

**Needs depth.** Trace a shared deadline through a dependency chain and choose where retries happen. Three attempts at each of two layers can mean up to nine calls to the lowest dependency for one original request. Add bounded queues, backpressure, and load shedding before saturation. Work a rate limiting example that compares fixed-window boundary bursts with token-bucket refill, updates the state atomically, and defines behavior during a limiter outage. Distinguish accepted requests per second from the number already in flight. [Google SRE on cascading failures](https://sre.google/sre-book/addressing-cascading-failures/) · [AWS on timeouts and retries](https://builder.aws.com/content/3EumjoZascWd1oZiEgL8ORlv3qE/timeouts-retries-and-backoff-with-jitter)

**Practice follow-up.** Both your gateway and worker retry a timed-out provider. How do you keep retries within one time budget while preserving enough worker capacity for new requests?

### 04.11 Security and production operations

**Covered.** The lesson introduces resource authorization, least privilege, encryption in transit, retention, logs, metrics, traces, SLOs, gradual rollout and tested restores. [Current lesson](<Revision Library/Design Pattern and System Design/04 System Design Basics/04.11 - Design Pattern and System Design - Security and Production Operations.md>)

**Needs depth.** Follow a concrete incident with latency, traffic, errors and saturation, then use a trace to isolate a connection-pool or queue wait. Give one deployment sequence where old and new code can safely coexist during a schema change. Add recovery time objective (RTO), which sets how long recovery may take, and recovery point objective (RPO), which sets how much recent data can be lost. Apply them to a region failure rather than just naming backups. Trace tenant authorization across an edge cache or an object download. [Google SRE monitoring guidance](https://sre.google/sre-book/monitoring-distributed-systems/) · [AWS disaster recovery options](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html)

**Practice follow-up.** Host CPU stays low while p99 and connection-pool wait time jump. Which signals distinguish an overloaded database from too little pool capacity? What will users see while operators recover the service?

### 04.12 Architecture boundaries

**Covered.** The course explains why a modular monolith may be a good starting point, when a service boundary is justified, and which work can leave the synchronous request path. [Current lesson](<Revision Library/Design Pattern and System Design/04 System Design Basics/04.12 - Design Pattern and System Design - Architecture Boundaries.md>)

**Needs depth.** Take one feature through a boundary change. Move notification delivery out of the booking deployable while keeping a clear owner for each fact and a system-visible pending state. Add a booking-and-payment example that spans services, showing a saga with local transactions, compensation, retries and reconciliation. Connect it to the existing outbox lesson so the two patterns solve distinct problems. [AWS transactional outbox](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) · [AWS saga orchestration](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/saga-orchestration.html)

**Practice follow-up.** Payment authorization succeeds, but seat confirmation fails. Which service owns each state, how does the customer find the final outcome, and what happens if compensation also times out?

### 04.13 Idempotency and safe retries

**Covered.** This is one of the strongest lessons. It teaches caller and operation scope, payload binding, saved outcomes, concurrent duplicates, the retention window, and the boundary with external effects. [Current lesson](<Revision Library/Design Pattern and System Design/04 System Design Basics/04.13 - Design Pattern and System Design - Idempotency and Safe Retries.md>)

**Needs depth.** Give separate timelines for a one-transaction claim and a long-running workflow. With a single uncommitted database transaction, a duplicate may wait on the unique insert. An externally visible `PROCESSING` response requires committed state and a way to recover abandoned work. Add what happens when a replay arrives after expiry or a provider retains deduplication keys for a shorter window. Show how the same operation ID can travel through the outbox to the provider and still have a defined result when a reply is lost. [PostgreSQL Read Committed behavior](https://www.postgresql.org/docs/18/transaction-iso.html#XACT-READ-COMMITTED) · [AWS idempotent API guidance](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)

**Practice follow-up.** A caller times out after a payment provider accepts the request. Your worker restarts and the caller retries. What do you return, what can you retry, and what state lets you reconcile the outcome?

## Technology choices and failure traces

### Database locking and leases

The LLD material already explains why a Java monitor protects one process. The missing link is choosing the mechanism that enforces a shared invariant across service instances. Teach it at the storage boundary. [LLD concurrency note](<Revision Library/Design Pattern and System Design/03 Low-Level Design/03.03 - Design Pattern and System Design - Concurrency, Persistence Boundaries, and Tests.md>) · [Core Java concurrency note](<Revision Library/Core Java - Syntax and Basic Coding/05 Threads and Shared State/05.01 - Core Java - Memory Visibility, Locks, and Atomics.md>)

| Mechanism | Use and interview trade-off |
|---|---|
| Unique constraint or guarded write | Use when the data store can express the rule directly. The last-seat update checks availability at the write. The booking and inventory change belong in the same transaction. |
| Optimistic version check | Use for stale edits that should fail cleanly. If A changes generation 7 to 8, B's update requiring generation 7 affects zero rows. Re-read, merge or return a conflict according to the product contract. |
| Pessimistic row lock | Use when a short transaction must read existing rows before choosing how to update them. In PostgreSQL, `SELECT ... FOR UPDATE` makes conflicting writers or lockers wait until the transaction ends. Ordinary snapshot reads can still proceed. Acquire multiple locks in a consistent order and keep remote calls outside the transaction. |
| Serializable transaction | Use when the rule depends on a predicate or several rows and concurrent changes must behave as some serial execution. For example, two transactions can each see two on-duty operators and independently take a different operator off duty under snapshot isolation. PostgreSQL Serializable can abort a conflicting transaction. The caller retries the entire transaction. |
| Distributed lease with fencing | Use when several processes must coordinate work and the resource needs to reject a stale owner. The resource must remember and enforce a monotonically increasing token as part of the write. |

For a lease trace, worker A receives token 41 and pauses. Its lease expires. Worker B acquires token 42 and updates the resource. A then resumes and submits its delayed write with token 41. The resource rejects it because it has already accepted token 42. A random Redis lock value helps the owner release its own key safely. The monotonically increasing token and the check at the destination provide the stale-write protection. A Redis primary that fails before replicating a lock can also allow the promoted replica to grant a second lock. For a booking invariant the database can enforce directly, keep that protection in the database. [PostgreSQL locking](https://www.postgresql.org/docs/18/explicit-locking.html) · [PostgreSQL isolation](https://www.postgresql.org/docs/18/transaction-iso.html) · [Redis distributed locking guidance](https://redis.io/docs/latest/develop/clients/patterns/distributed-locks/) · [Hazelcast fencing example](https://docs.hazelcast.com/hazelcast/5.7/data-structures/fencedlock)

### Redis beyond a cache box

A Redis lesson should use one cache path, one atomic update, and one failure example. Amazon ElastiCache is a managed option for Redis OSS or Valkey. The application still needs an explicit freshness, memory and outage policy. [Amazon ElastiCache](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html)

- **Cache-aside.** Use the URL case to show a cache key, TTL, cache hits and misses, and the race between a refill and revocation. Coalesce simultaneous misses for one key and stagger expirations to limit the reload surge. Place the strict revocation check at a boundary that can enforce its freshness promise. [Redis Java cache-aside example](https://redis.io/docs/latest/develop/use-cases/cache-aside/java-jedis/)
- **Rate limits, sessions and rankings.** Teach a scoped counter or token bucket with an atomic state update. For a fixed window, show why separate increment and expiry calls can leave incorrect state after a failure. Use a TTL and an explicit eviction policy for short-lived sessions. A sorted set gives a leaderboard a concrete use for score updates and rank queries. Ask what happens to the product when that key becomes hot or Redis is unavailable. [Redis counter patterns](https://redis.io/docs/latest/commands/incr/) · [Redis sorted sets](https://redis.io/docs/latest/develop/data-types/sorted-sets/)
- **Memory, persistence and failover.** Expiration is driven by the key's lifetime. Eviction is driven by memory policy. When data must survive a crash, compare snapshot recovery with an append-only file and its sync policy. Redis Cluster replicates asynchronously, so acknowledged writes can be lost during some failovers. Multi-key operations need compatible hash slots. Treat these as design constraints for the session, limit, or queue that depends on Redis. [Key eviction](https://redis.io/docs/latest/develop/reference/eviction/) · [Redis persistence](https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/) · [Redis Cluster specification](https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/)
- **Messaging.** Redis Pub/Sub delivers to connected subscribers with at-most-once semantics. Redis Streams provide retained entries, consumer groups and acknowledgement mechanics. Choose the retention, persistence and recovery behavior required by the workload before using either. [Redis Pub/Sub](https://redis.io/docs/latest/develop/pubsub/) · [Redis Streams](https://redis.io/docs/latest/develop/data-types/streams/)

**Practice follow-up.** Redis normally handles 95% of redirect reads. It fails during a traffic spike. Which requests get a limited fallback to the database, which can be shed, and which cached values can safely be served while recovering?

### Kafka and AWS messaging choices

Kafka fits the URL analytics case when analytics, fraud detection and another independent consumer each need their own progress and retained replay. A traditional consumer group assigns a partition to one group member at a time. A key such as link ID can keep related events on the same partition under a stable partition mapping. Ordering is within that partition. A hot key can saturate it while others are idle. Explain what a group rebalance changes, what consumer lag measures, and how retention or compaction limits what a replay can reconstruct. [Apache Kafka design](https://kafka.apache.org/41/design/design/) · [Kafka topic configuration](https://kafka.apache.org/41/configuration/topic-configs/)

**Work through offset 42.** The worker commits a database effect for offset 42, then crashes before committing its next offset, 43. The record can be processed again. Keep a unique event ID and the effect in the same destination database transaction, so a repeat can be recognized safely. If the worker commits offset 43 first and then crashes, the group can move past an unapplied effect. Kafka transactions can atomically commit Kafka output records and consumed offsets for Kafka-to-Kafka processing with appropriate consumer isolation. A database or external provider still needs a contract for its own effects. [Apache Kafka delivery semantics](https://kafka.apache.org/41/design/design/)

**Work through a broker loss.** In the usual in-sync replica setup with replication factor three, `acks=all` and `min.insync.replicas=2` require all current in-sync replicas to acknowledge, with at least two in the set. A drop below the minimum can make writes fail. Explain this availability trade-off alongside producer idempotence, which addresses broker writes during producer retries. Separately address consumer retries, poison events, schema compatibility and safe replay. Sending a failed event to a retry topic can let later events for the same key overtake it. [Kafka producer configuration](https://kafka.apache.org/41/configuration/producer-configs/) · [Kafka topic configuration](https://kafka.apache.org/41/configuration/topic-configs/)

| Workload | Candidate and decision |
|---|---|
| One notification job should reach a worker, with retry after failure | Amazon SQS. Explain the visibility timeout, message deletion after durable progress, duplicate handling and dead-letter recovery. |
| Several services each need a copy for their own background work | Amazon SNS with one SQS queue per subscriber. Each subscriber can consume and recover at its own pace. |
| Independent consumers need retained replay and per-key order | Apache Kafka or Amazon MSK for managed Kafka. Amazon Kinesis Data Streams is a managed alternative with its own partition-key, shard and retention model. |

[Amazon SQS visibility timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html) · [Amazon SNS to SQS fan-out](https://docs.aws.amazon.com/sns/latest/dg/sns-sqs-as-subscriber.html) · [Amazon MSK](https://docs.aws.amazon.com/msk/latest/developerguide/what-is-msk.html) · [Amazon Kinesis concepts](https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html)

**Practice follow-up.** The analytics consumer is an hour behind and one hot partition accounts for most of it. Do you add consumers, change the key, increase per-partition throughput, or relax ordering? What would each option change?

### Other components to teach through cases

| Component choice | Interview-level depth to add |
|---|---|
| Load balancer, API gateway and CDN | Trace edge caching, host or path routing, authentication placement, draining, origin protection and capacity after a zone failure. Compare AWS Application Load Balancer and Network Load Balancer using a routing requirement. |
| Relational database and key-value store | Compare a PostgreSQL constraint and transaction with a DynamoDB conditional write. Include query patterns, keys, indexes, skew and the cost of changing access patterns. |
| Object storage and CDN | Use S3 and CloudFront as examples for large bytes and edge delivery. Put searchable metadata and permissions in their owner, explain how a scoped upload or download URL expires, and trace finalization, checksum, cache invalidation and cleanup separately. |
| Search and real-time updates | Add as case extensions when these requirements arise. A derived search index needs an update path, freshness target and a way to rebuild. A live client needs reconnect behavior, a cursor or resume strategy, and a bound on slow subscribers. |
| Region recovery and failover | Use a worked outage to compare warm standby with serving in multiple regions. State the tolerated data loss, target recovery time, source of truth after promotion and expected behavior during the transition. |

[AWS Elastic Load Balancing](https://docs.aws.amazon.com/elasticloadbalancing/latest/userguide/what-is-load-balancing.html) · [DynamoDB condition expressions](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html) · [Amazon S3 presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html) · [Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html) · [AWS disaster recovery options](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html)

## Review of the five worked cases

- **Seat Reservation.** Keep the separation between browsing, the atomic claim, and request idempotency. Extend the case with an old hold H1 expiring, a new H2 being created, and a delayed confirm or release for H1. Both confirm and release should identify the current hold and the authorized owner in the write condition. Add a two-seat purchase to exercise lock ordering and rollback. [Seat Reservation worked design](<Revision Library/Design Pattern and System Design/05 Case Studies/05.05 - Design Pattern and System Design - Seat Reservation Worked Design.md>)
- **URL Redirection.** Resolve a concrete contract mismatch. Owner-scoped aliases can collide across owners, while `GET /{code}` and a primary key on code identify one global mapping. Either declare public aliases globally unique or put the namespace in both the public URL and the key. Specify the cache controls for the temporary redirect and the revocation target across edge and application caches. Add the stale refill trace and explain how click events are handled after broker failure. [URL Redirection worked design](<Revision Library/Design Pattern and System Design/05 Case Studies/05.06 - Design Pattern and System Design - URL Redirection Worked Design.md>) · [RFC 9111 HTTP caching](https://www.rfc-editor.org/rfc/rfc9111.html)
- **Notification Delivery.** The worked design handles uncertain provider responses and acknowledges work after persisting progress. Add a trace of two workers receiving the same logical job. Show how an atomic claim and provider operation ID interact, and how an expired claim is recovered. Fill in the operator's dead-letter, replay and reconciliation decisions. Compare SQS for the job with a retained booking-event stream for independent subscribers. [Notification Delivery worked design](<Revision Library/Design Pattern and System Design/05 Case Studies/05.07 - Design Pattern and System Design - Notification Delivery Worked Design.md>)
- **File Synchronization.** The version check and tombstone give this case a good concurrency foundation. Resolve the conflict retention ambiguity. The worked design describes the losing blob as unreferenced and eligible for cleanup while also promising the user can recover both edits. The persisted conflict record should reference and retain that blob until resolution. Add the promised download or sharing path, including when access is decided and how revocation interacts with an already issued URL. Trace change cursor expiry and rescan. [File Synchronization worked design](<Revision Library/Design Pattern and System Design/05 Case Studies/05.08 - Design Pattern and System Design - File Synchronization Worked Design.md>)
- **Undoable Document Editing.** The single-process case already covers command history, invalid ranges, redo invalidation and snapshots. Add a compound edit that fails halfway and specify whether effects roll back and when history moves. Use the case as a local atomicity example linked to the concurrency lesson. [Undoable Document Editing worked design](<Revision Library/Design Pattern and System Design/05 Case Studies/05.10 - Design Pattern and System Design - Undoable Document Editing Worked Design.md>)

The existing case index already has a useful debrief. Keep it as the common rubric and add questions that probe the new material. A strong worked answer should show the owning store, the operation that enforces the guarantee, one failure timeline, and a metric or user-visible outcome that reveals the design's limits. [Existing case debrief](<Revision Library/Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)

## Priority for improving the course

1. **Correct the case contracts and teach database concurrency.** Resolve the alias namespace and conflict retention issues. Add the row-lock, version-check, multi-row invariant, and stale-lease traces to the reservation and file cases.
2. **Teach Redis and Kafka from failures.** Add worked cache invalidation and cache outage examples. Add broker selection, offset/acknowledgement timelines, producer durability, and downstream idempotency. Link the AWS alternatives to the workloads they fit.
3. **Deepen the high-level design basics.** Add traffic routing and load balancer behavior, end-to-end sizing, key/index selection, replica failover, retry amplification, and a rate limiting example. Work a recovery exercise with SLOs, RTO and RPO.
4. **Add deeper branches when a case calls for them.** Use a booking/payment saga for multi-service consistency. Teach search, real-time updates, consensus, or active writes in several regions when a changed requirement creates that need.

