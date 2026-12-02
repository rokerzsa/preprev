# Google Software Engineer II Preparation Audit

The revision library has **299 active notes across four courses** and enough material to begin substantive Java coding practice. The clearest missing track is **behavioral and project interview preparation**. The largest improvement for coding is to put the existing notes through timed practice with unseen prompts. System design has a usable foundation, but several lessons need the failure traces and guarantees that make a design defensible in an interview.

## Interview target and scope

The working target is Google's published **Software Engineer II** role, with Java as the coding language. The Bengaluru examples label SWE II **Early** and SWE III **Mid**. Use the exact requisition and recruiter instructions to decide how much time to give system design, domain knowledge, and project discussion. Google's public preparation materials cover coding, communication, nontechnical questions, and systems design. The practice examples in this report are proposed exercises for the library. [SWE II posting](https://www.google.com/about/careers/applications/jobs/results/121182603511243462-software-engineer-ii-google-cloud) · [SWE III posting](https://www.google.com/about/careers/applications/jobs/results/76723548046926534-software-engineer-iii-core-systems?location=India&page=5&sort_by=date) · [Google's coding guidance](https://www.youtube.com/watch?v=6ZZX9iIgFoo) · [Nontechnical guidance](https://www.youtube.com/watch?v=TPilhhzHTnU) · [Systems design guidance](https://www.youtube.com/watch?v=Gg318hR5JY0)

The inventory counts active Markdown notes, including indexes and guides. The course audit checked the topic inventories and representative exercises. The design audit reviewed all 13 system design lessons and the five worked cases. Personal readiness requires independent practice evidence.

## Course inventory

| Course | What is already available | What to improve |
|---|---|---|
| **DSA · 170 notes** | 55 standalone prompts, 17 connected practice paths, three transfer collections, and a cold attempt directory. Coverage includes arrays and hashing, binary search, windows and intervals, stacks and queues, trees, heaps, graphs, backtracking, greedy methods, and dynamic programming. | Use the existing readiness guide and attempt log in repeatable mocks. Add a few follow-ups that change the state or objective of a known problem. [DSA coverage](<Revision Library/Data Structures and Algorithm/Topic Coverage and Outcomes.md>) · [Problem Solving index](<Revision Library/Data Structures and Algorithm/03 Problem Solving/00.00 - Problem Solving.md>) |
| **Core Java · 32 notes** | Language and object contracts, collections and HashMap, generics, exceptions, streams, concurrency, virtual threads, JVM diagnostics, and five synthesis cases. | Log Java mistakes from coding practice and use the matching note to repair them. Use synthesis cases for role-relevant debugging and code review. [Core Java index](<Revision Library/Core Java - Syntax and Basic Coding/00.00 - Core Java - Reading Index.md>) · [Interview synthesis](<Revision Library/Core Java - Syntax and Basic Coding/08 Interview Synthesis/08.00 - Core Java - Interview Synthesis.md>) |
| **Design Patterns and System Design · 67 notes** | Java traces for all 23 GoF patterns, three low-level design lessons, 13 high-level lessons, and five independent prompts with separate worked designs. | Correct two case contracts. Deepen database concurrency, caching and messaging with concrete guarantees, then add more depth to the broader system design lessons. [Design syllabus](<Revision Library/Design Pattern and System Design/00.04 - Design Pattern and System Design - Syllabus.md>) · [Design case index](<Revision Library/Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>) |
| **Graph Theory · 30 notes** | Seven modules cover graph models, trees, connectivity, coloring, matching, and deeper mathematical topics. | Use direction, weights, connectivity, and edge semantics to articulate the problem model. Practise graph implementations and follow-ups in DSA. [Graph Theory index](<Revision Library/Graph Theory/00.00 - Graph Theory - Reading Index.md>) |

## Preparation gaps across courses

### Behavioral and project discussion

The active library has no dedicated behavioral track, story bank, or project walkthrough exercise. Build a small set of real examples covering ownership, ambiguity, disagreement, feedback, and failure recovery. In each, make your personal decision and contribution clear, explain the alternatives you considered, and give the outcome with evidence where available.

Prepare one or two project walkthroughs that can be explained at two levels. Begin with the user problem, your role, and the result. Then walk through the architecture, a technical trade-off, a failure or limitation, and what you would change. Use the role description to choose examples that show relevant work. [Google's nontechnical interview guidance](https://www.youtube.com/watch?v=TPilhhzHTnU)

### Repeatable coding mocks

The existing readiness guide already covers clarification, approach selection, Java implementation, edge cases, complexity, and follow-ups. It distinguishes an unseen attempt from review and tracks hints. The missing piece is a repeatable session that exercises these skills together. Have a partner share an unseen prompt and neutral examples, agree on a practice timebox, and introduce one changed constraint after the initial solution. Record where help entered, then retry the weak stage or choose a fresh problem that tests the same skill. [Google SWE Interview Readiness](<Revision Library/Data Structures and Algorithm/03 Problem Solving/99.01 - Google SWE Interview Readiness.md>) · [Practice Quick Capture](<Revision Library/Data Structures and Algorithm/03 Problem Solving/99.02 - Practice Quick Capture.md>)

| Practice gap | Existing foundation | Useful follow-up |
|---|---|---|
| **Graph search with additional state** | Grid shortest path and graph traversal. | Find a shortest route with one obstacle removal available. Explain why the visited state needs both position and remaining budget. |
| **Intervals and concurrent demand** | Merge closed intervals and select compatible intervals. | Find the minimum resources required for overlapping jobs. State what happens when an end and a start share a timestamp. |
| **Dynamic programming with a different objective** | One-dimensional DP, LCS, knapsack, and weighted intervals. | Derive edit distance with insertion, deletion, and replacement. Justify the state, base cases, and result. |

Use coding practice to choose the next Java revision topic. Common points to inspect in the attempt are collection choice, comparator and tie behavior, equality, and numeric overflow. Consider other transfer prompts, such as a streaming median or trie search with backtracking, when the first mocks show a need. [DSA practice map](<Revision Library/Data Structures and Algorithm/03 Problem Solving/00.01 - Topic Practice Map.md>)

## System design depth

The course gives candidates a coherent route from requirements to APIs, data, scaling, and failure. The main depth gap is explaining where a guarantee is enforced and what happens if the process crashes, a write races, or a dependency becomes slow. The [System Design Depth Audit Report](<System Design Depth Audit Report.md>) gives the supporting notes, primary sources, and a practice follow-up for each lesson.

### Three priority areas

- **Database concurrency and locking.** The current notes show the atomic conditional claim that prevents two buyers from taking the last seat. Add a version check, a worked PostgreSQL row lock with `SELECT ... FOR UPDATE`, lock ordering and deadlock recovery, and a multi-row invariant that can fail under weaker isolation. For distributed work, trace a worker that resumes after its lease expires. Explain how a destination that enforces a monotonically increasing fencing token can reject a delayed write after accepting a newer token. The database remains the best place to enforce a booking rule it can express directly. [PostgreSQL locking](https://www.postgresql.org/docs/18/explicit-locking.html) · [Transaction isolation](https://www.postgresql.org/docs/18/transaction-iso.html) · [Fencing example](https://docs.hazelcast.com/hazelcast/5.7/data-structures/fencedlock)
- **Caching and Redis.** Cache-aside and TTL are covered. Redis is absent. Add the stale refill race where a reader fetches v1, a writer commits v2 and invalidates the key, and the reader puts v1 back. Also cover expiration versus eviction, hot keys, request coalescing during mass misses, atomic rate limiting, persistence and failover. Show what remains available when the cache fails. Include ElastiCache as a managed option and keep the same application-level freshness and outage decisions. [Redis cache-aside](https://redis.io/docs/latest/develop/use-cases/cache-aside/java-jedis/) · [Redis Cluster specification](https://redis.io/docs/latest/operate/oss_and_stack/reference/cluster-spec/) · [Amazon ElastiCache](https://docs.aws.amazon.com/AmazonElastiCache/latest/dg/WhatIs.html)
- **Messaging and Kafka.** The existing notes cover queues, redelivery, and the transactional outbox. Kafka is absent. Teach partition keys and ordering, consumer groups, offsets, retention and replay, and broker acknowledgements. Trace a worker that commits a database effect and crashes before committing its next offset. Show how the destination can handle the repeat and where Kafka's own transactional guarantees apply. Compare SQS for a work queue, SNS plus SQS for fan-out, Kafka or MSK for a retained log, and Kinesis as a managed stream with different partition and retention contracts. [Apache Kafka design](https://kafka.apache.org/41/design/design/) · [SQS visibility timeout](https://docs.aws.amazon.com/AWSSimpleQueueService/latest/SQSDeveloperGuide/sqs-visibility-timeout.html) · [SNS to SQS fan-out](https://docs.aws.amazon.com/sns/latest/dg/sns-sqs-as-subscriber.html) · [Amazon MSK](https://docs.aws.amazon.com/msk/latest/developerguide/what-is-msk.html) · [Kinesis concepts](https://docs.aws.amazon.com/streams/latest/dev/key-concepts.html)

### Depth gaps by design lesson

| Lesson | Depth to add |
|---|---|
| **04.01 Requirements and quality goals** | Translate an ambiguous requirement into a measurable latency, availability, or freshness target. Keep the business invariant separate from a service objective. |
| **04.02 Request lifecycle and HTTP** | Give the CDN, load balancer and gateway distinct roles. Trace transport versus HTTP routing, health checks, draining, and traffic after a zone failure. |
| **04.03 APIs and access control** | Work through cursor versus offset pagination under inserts, version preconditions for edits, and tenant authorization across caches and asynchronous work. |
| **04.04 Capacity estimates** | Carry a numerical estimate into the database, queue, or origin decision. Show peak duration, cache cold starts, and the capacity left after failure. |
| **04.05 Data models and access patterns** | Compare the same query and write constraint in PostgreSQL and DynamoDB. Explain the choice of keys and indexes, hot partitions, and a derived search index. |
| **04.06 Transactions and concurrent writes** | Work through an atomic claim, optimistic check, pessimistic lock, multi-row isolation, and stale lease. State the transaction and rollback boundary. |
| **04.07 Caching and freshness** | Trace stale refill and revocation, memory eviction, stampedes, and a Redis outage. Define the freshness contract for each read path. |
| **04.08 Replication, partitioning, and consistency** | Trace an acknowledged write through replica lag and promotion. Compare synchronous and asynchronous replication, read-your-writes, shard skew, and resharding. |
| **04.09 Queues and reliable delivery** | Compare a work queue with a retained log. Show the commit or acknowledgement point, duplicate handling, replay, and the effect of retries on per-key order. |
| **04.10 Partial failure and resilience** | Trace deadline propagation and retry amplification. Work through bounded queues, load shedding, and an atomic rate limit with a burst and outage policy. |
| **04.11 Security and production operations** | Diagnose an incident using latency, traffic, errors, saturation and traces. Work through a compatible schema rollout, tested restore, and recovery time and data-loss targets. |
| **04.12 Architecture boundaries** | Show a boundary change from module to service. Use booking and payment to explain a saga, compensation, reconciliation, and the transactional outbox. |
| **04.13 Idempotency and safe retries** | Distinguish a duplicate waiting on a single transaction from a durable in-progress workflow. Specify abandoned work recovery, late retries, and provider deduplication limits. |

Build depth around components the cases already need. Compare a relational authority with a key-value store, an origin with an edge cache, and object storage with transactional metadata. S3 and CloudFront fit the file synchronization and redirect examples. Introduce search, live updates, consensus, or active writes in more than one region when a requirement makes the trade-off relevant. [DynamoDB conditional writes](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Expressions.ConditionExpressions.html) · [Amazon S3 presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/using-presigned-url.html) · [Amazon CloudFront](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Introduction.html)

### Worked case corrections and extensions

| Case | Finding |
|---|---|
| **URL Redirection** | **Correct the contract.** Owner-scoped aliases conflict with a global `GET /{code}` and globally unique code. Choose a global namespace or include the namespace in both the public route and storage key. Specify cache controls and revocation behavior. [Worked design](<Revision Library/Design Pattern and System Design/05 Case Studies/05.06 - Design Pattern and System Design - URL Redirection Worked Design.md>) |
| **File Synchronization** | **Clarify retention.** The losing upload must remain available to resolve a conflict. Have a durable conflict record retain the blob until resolution, then make it eligible for cleanup. Extend the example with download authorization and expiry of a change cursor. [Worked design](<Revision Library/Design Pattern and System Design/05 Case Studies/05.08 - Design Pattern and System Design - File Synchronization Worked Design.md>) |
| **Seat Reservation** | Add a delayed confirm or release after an expired hold is replaced, then a two-seat purchase that requires lock ordering and rollback. [Worked design](<Revision Library/Design Pattern and System Design/05 Case Studies/05.05 - Design Pattern and System Design - Seat Reservation Worked Design.md>) |
| **Notification Delivery** | Trace two workers receiving the same logical job, recovery after an expired claim, and what an operator does with an uncertain provider outcome or a dead-lettered job. [Worked design](<Revision Library/Design Pattern and System Design/05 Case Studies/05.07 - Design Pattern and System Design - Notification Delivery Worked Design.md>) |
| **Undoable Document Editing** | Trace a compound edit that fails halfway, then explain the state and history changes on failure. Use it to practice local atomicity. [Worked design](<Revision Library/Design Pattern and System Design/05 Case Studies/05.10 - Design Pattern and System Design - Undoable Document Editing Worked Design.md>) |

## Priorities

1. **Start with behavioral and coding practice.** Prepare real stories and project walkthroughs, then establish a timed Java baseline with unseen prompts and follow-ups. Use the results to choose which DSA and Java topics need more revision.
2. **Correct the design cases and deepen locking.** Fix the alias namespace and conflict retention contracts. Use reservation and file sync to practise where a concurrent write succeeds, waits, fails, or must be retried.
3. **Add applied Redis and Kafka coverage.** Use URL Redirection for cache freshness and failure, Notification Delivery for a work queue, and click analytics for a retained stream. Use the same cases to compare the AWS options.
4. **Extend the design fundamentals with numerical and failure traces.** Focus on routing, replicas and partitions, overload, recovery, and cross-service transactions. The exact interview format should determine how much of this design practice to prioritize for the role.

A useful readiness signal is whether you can solve an unseen coding problem aloud, explain your own decisions on a real project, and, when design is in scope, defend a system under one changed requirement or failure.
