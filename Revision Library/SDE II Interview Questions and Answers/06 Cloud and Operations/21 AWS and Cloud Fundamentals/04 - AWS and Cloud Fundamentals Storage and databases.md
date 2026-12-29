# AWS and Cloud Fundamentals · Storage and databases

[AWS and Cloud Fundamentals interview index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

[Rank 5 · AWS-024](#aws-024) · [Rank 12 · AWS-025](#aws-025) · [Rank 19 · AWS-026](#aws-026) · [Rank 22 · AWS-027](#aws-027) · [Rank 28 · AWS-028](#aws-028) · [Rank 34 · AWS-029](#aws-029) · [Rank 37 · AWS-030](#aws-030) · [Rank 45 · AWS-031](#aws-031)

## AWS-024

When would you use S3, EBS, EFS or a database? What survives replacing a container?

*Rank 5 · Storage and databases · Compare · Easy*

> [!success]- Interview answer
>
> I’d choose from the access contract. S3 stores objects addressed by key. EBS provides block volumes for workloads such as an EC2 filesystem. EFS offers shared network files for clients that need filesystem operations. For related orders with transactional updates I’d use a database such as RDS. Container-local files are disposable unless a persistent store has been attached deliberately.

> [!example]- Reasoning and worked example
>
> A task receives half of a large upload and is replaced. Local temporary bytes vanish with the task. Instead, let the browser upload parts to S3 and keep upload metadata in a durable store. Multiple workers needing shared directory semantics could mount EFS. A scratch file that is easy to recompute can stay local.

> [!question]- Interviewer follow-ups
>
> **Is an EBS volume independent of task replacement?** Its persistence depends on attachment and deletion settings. A normal volume is zonal and needs a compatible attachment path.
>
> **Why not store orders as individual S3 files?** Coordinated updates and indexed transactional queries are easier with a database.
>
> **When would shared files be unnecessary?** Workers exchanging complete immutable artifacts by key can usually use S3 directly.

> [!hint]- Quick revision
>
> Choose object, block, shared file or transaction semantics and identify what owns the lifetime.
>
> **Search terms** · S3 EBS EFS RDS storage persistence ephemeral
>
> [Reference](https://docs.aws.amazon.com/whitepapers/latest/aws-overview/storage-services.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-009](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-009>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-025

Would you store orders in RDS or DynamoDB? What access patterns change the answer?

*Rank 12 · Storage and databases · Choose · Medium*

> [!success]- Interview answer
>
> I’d list the writes that must commit together and the queries that need predictable latency. RDS fits relational constraints, joins and evolving reporting needs. DynamoDB fits deliberate key-based access with known partitioning and scale requirements. It supports conditional writes and transactions, but the access model and capacity costs still matter. I’d choose the simpler model that meets the workload.

> [!example]- Reasoning and worked example
>
> An order service needs to atomically insert order lines, allocate stock and support finance queries across products. A relational schema is a natural starting point. For a high-volume order-status projection, use an order ID lookup and a customer-and-time access path if required. Treat that copy as a projection with a freshness budget.

> [!question]- Interviewer follow-ups
>
> **Does DynamoDB require a table scan for every new query?** A suitable key or index can serve it. An unplanned access path may require redesign or another projection.
>
> **What if a customer owns most orders?** Measure hot partitions before making customer ID the sole distribution key.
>
> **Can I use a global secondary index for strongly consistent reads?** No. Read the authoritative item on a supported path for immediate consistency.

> [!hint]- Quick revision
>
> List transaction boundaries and access paths before naming the database.
>
> **Search terms** · RDS DynamoDB partition key secondary index transactions
>
> [Reference](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/bp-modeling-nosql.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-038](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-038>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-026

Design direct browser uploads to S3 that survive an application restart.

*Rank 19 · Storage and databases · Design · Medium*

> [!success]- Interview answer
>
> I’d have the API authorize the upload and allocate a unique object key under the caller’s scope. For large files initiate multipart upload and issue short-lived presigned requests for the required parts. Persist the upload ID and ownership outside the container. Verify expected size and integrity before making the object available to other users.

> [!example]- Reasoning and worked example
>
> ~~~text
> Browser → upload API → durable session
> Browser → presigned part requests → S3
> API → verify parts → complete upload → publish metadata
> ~~~
>
> For a 100 MiB file split into 10 MiB parts, a failure after eight completed parts leaves two parts to upload if the first eight are verified. Keep the part numbers and ETags returned by each successful upload in the session. A replacement API instance can use ListParts to verify that record. Submit the ordered list from the session to CompleteMultipartUpload and publish only after the SDK confirms completion and the expected object is verified.

> [!question]- Interviewer follow-ups
>
> **Does a presigned URL guarantee single use?** It can generally be reused within its validity. Restrict key, method and expiry and guard application completion.
>
> **Is a multipart ETag always a whole-object MD5?** No. Use an appropriate supported checksum and validate the expected content.
>
> **What happens to abandoned parts?** Configure lifecycle cleanup for incomplete multipart uploads after a suitable recovery interval.

> [!hint]- Quick revision
>
> Authorize the key, persist the session and publish only after verified completion.
>
> **Search terms** · S3 multipart upload presigned URL recovery checksum
>
> [Reference](https://docs.aws.amazon.com/AmazonS3/latest/userguide/mpuoverview.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-024](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-024>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-027

A DynamoDB table is throttling despite spare aggregate capacity. What do you check?

*Rank 22 · Storage and databases · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d inspect the throttling reason and affected resource ARN, then compare table and secondary-index consumption with per-key traffic. Aggregate capacity can hide a hot partition or a constrained index. A table with one dominant logical key may need a different distribution strategy. Confirm whether the limit involves key ranges, configured throughput or an account ceiling before raising capacity.

> [!example]- Reasoning and worked example
>
> Suppose one sale receives 8,000 independent writes per second under a single event key. Adding eight balanced write suffixes gives about 1,000 writes per logical suffix per second, assuming uniform distribution. Physical placement and item size still matter. An aggregate report now needs to read multiple keys or use a separate projection.

> [!question]- Interviewer follow-ups
>
> **What if all writes update the same stock counter?** Randomly sharding it changes the invariant. Define bounded allocations or retain a single authority for strict availability.
>
> **Can an index affect base-table writes?** A constrained global secondary index can apply backpressure to table writes.
>
> **How would you validate the change?** Replay the skew and compare throttling reasons, tail latency and read amplification.

> [!hint]- Quick revision
>
> Find the constrained resource and key range before adding capacity.
>
> **Search terms** · DynamoDB throttling hot partition GSI Contributor Insights
>
> [Reference](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/throttling-diagnosing-workflow.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-025](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-025>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-028

What consistency can you expect after writing an S3 object? Why might users still see the old version?

*Rank 28 · Storage and databases · Evaluate · Medium*

> [!success]- Interview answer
>
> For ordinary S3 object operations in the same Region, a successful write is strongly visible to subsequent reads and listings, including overwrites. That does not make a CDN, browser cache, asynchronous replica or application index current. I’d identify the exact bucket, key, object version and serving layer before attributing stale data to storage.

> [!example]- Reasoning and worked example
>
> An origin GET of banner.png returns the new bytes while a viewer still sees the old content through CloudFront. Check cache age and policy. Publish immutable banner.v8.png first, then update the referencing document with an appropriate freshness policy. For a multi-file release, publish a versioned manifest after all objects are available.

> [!question]- Interviewer follow-ups
>
> **Are multiple object writes one transaction?** No. Readers can observe an intermediate release unless publication is coordinated.
>
> **Does versioning invalidate clients?** It preserves versions at the origin. A cached URL can still serve previous bytes.
>
> **What if writers race on the same key?** Use conditional writes or version-aware coordination to prevent unintended replacement.

> [!hint]- Quick revision
>
> Distinguish origin visibility, cache lifetime, replication and atomic publication.
>
> **Search terms** · S3 strong consistency overwrite listing CDN cache version
>
> [Reference](https://docs.aws.amazon.com/AmazonS3/latest/userguide/Welcome.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-005](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-005>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-029

How do you keep database connections under control when Lambda concurrency spikes?

*Rank 34 · Storage and databases · Design · Hard*

> [!success]- Interview answer
>
> I’d estimate simultaneous database users before setting Lambda concurrency. Use bounded function concurrency, small client pools and short transactions. RDS Proxy can reuse underlying database connections across compatible clients, but long transactions or session state can reduce multiplexing. It cannot increase the database’s execution capacity. For asynchronous work, let a queue absorb bursts within a latency budget.

> [!example]- Reasoning and worked example
>
> Suppose 800 invocations each need one simultaneous connection and only 200 database connections are available to this workload. Direct peak demand is four times the budget. If every request holds a connection for 250 ms, an ideal upper bound is 800 transactions per second before other bottlenecks. Measure borrow latency, pinning and query time before increasing concurrency.

> [!question]- Interviewer follow-ups
>
> **Why not set every SDK pool to twenty?** Many independent environments can multiply the pool ceiling even when average use is low.
>
> **What if the proxy shows rising borrow latency?** Inspect occupied connections, long transactions and database saturation. Bound waiting before callers time out.
>
> **What if work must finish synchronously?** Admit only sustainable requests and return a clear overload signal rather than hiding unbounded waits.

> [!hint]- Quick revision
>
> Count concurrent borrowers and connection hold time. Check proxy reuse against actual transaction behavior.
>
> **Search terms** · Lambda RDS Proxy pool multiplexing pinning concurrency
>
> **After your attempt** · [Trace application and database connection pools](<../../../SQL and PostgreSQL Engineering/22 Spring Persistence Engineering/22.03 - SQL and PostgreSQL Engineering - HikariCP and transaction pooling.md>)
>
> [Reference](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/rds-proxy.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-011](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-011>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-030

How would you choose S3 storage classes and lifecycle rules for rarely accessed files?

*Rank 37 · Storage and databases · Choose · Medium*

> [!success]- Interview answer
>
> I’d classify objects by expected access, retrieval deadline, size and retention period. Use frequent-access storage for active data, consider infrequent-access classes for predictable cold data that still needs quick retrieval, and evaluate archive tiers for longer restoration windows. Include request, retrieval, transition and minimum-duration costs. Test actual restores before relying on an archive class.

> [!example]- Reasoning and worked example
>
> A support attachment must be readable during a live call. A tier that requires an asynchronous restore may violate that contract even at a lower storage price. An annual export retained for years with a next-day response target can tolerate a slower archive path. For unpredictable access I’d compare Intelligent-Tiering fees and retrieval behavior.

> [!question]- Interviewer follow-ups
>
> **Can I transition every tiny file aggressively?** Per-object costs, minimum sizes and lifecycle defaults can outweigh savings. Model the size distribution.
>
> **What if versioning is enabled?** Include noncurrent versions and delete markers in lifecycle planning.
>
> **What would change your decision?** A higher restore frequency or tighter recovery deadline may justify a warmer tier.

> [!hint]- Quick revision
>
> Choose by time to retrieve and total lifecycle cost, including old versions.
>
> **Search terms** · S3 storage classes Glacier Intelligent-Tiering lifecycle cost
>
> [Reference](https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-045](<07 - AWS and Cloud Fundamentals Operations and cost.md#aws-045>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-031

When would you use ElastiCache instead of another database replica or CloudFront?

*Rank 45 · Storage and databases · Compare · Medium*

> [!success]- Interview answer
>
> CloudFront is a good fit for safely reusable HTTP responses close to viewers. A read replica serves database queries and can lag. ElastiCache fits shared application-level data or expensive derived results when repeated keys justify managing freshness and misses. I’d first measure where the time is spent and whether users can safely share the result.

> [!example]- Reasoning and worked example
>
> A product page has a static image, a popular public description and a customer-specific discount. Cache the image at the edge. Cache a versioned description by product and locale if repeated assembly is expensive. Compute the discount from current customer entitlements. A read replica can take broad catalogue reports that would have poor cache reuse.

> [!question]- Interviewer follow-ups
>
> **How do you handle a cold cache?** Coalesce loads and limit fallback so cache loss cannot saturate the origin.
>
> **Why not cache the whole page?** It mixes data with different audiences and invalidation requirements.
>
> **What if a fresh write must appear immediately?** Bypass stale paths or enforce a minimum version against the authority.

> [!hint]- Quick revision
>
> Locate reusable work, define audience and age, then design the cold path.
>
> **Search terms** · ElastiCache CloudFront read replica cache aside freshness
>
> [Reference](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/Strategies.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-005](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-005>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)
