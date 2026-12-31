# High-Level Design · Platforms and processing

[High-Level Design interview index](<00 - High-Level Design Interview Index.md>)

[Rank 18 · HLD-036](#hld-036) · [Rank 19 · HLD-037](#hld-037) · [Rank 23 · HLD-038](#hld-038) · [Rank 29 · HLD-039](#hld-039) · [Rank 32 · HLD-040](#hld-040) · [Rank 33 · HLD-041](#hld-041) · [Rank 34 · HLD-042](#hld-042) · [Rank 43 · HLD-043](#hld-043)

## HLD-036

Design centralized logging for thousands of services. How do you control ingestion and query costs?

*Rank 18 · Platforms and processing · Design · Medium*

> [!success]- Interview answer
>
> I’d send structured events through local bounded buffers to collectors, then a durable ingestion stream. Route a small searchable subset into fast storage and compressed raw data into cheaper retention tiers. Redact sensitive fields before transport. Keep application requests independent of ordinary diagnostic logging and specify a separate guarantee for mandatory audit records.

> [!example]- Reasoning and worked example
>
> How much can you learn from `ref=Q7 route=checkout revision=R7 attempt=2 elapsed_ms=340 outcome=recovered`? This redacted example records a successful retry. A restricted reference connects the attempts without recording the order body.
>
> ~~~text
> Services → local buffers → collectors → durable stream
>                                       ├→ indexed hot logs
>                                       └→ compressed archive
> ~~~
>
> At 2,000 instances emitting 50 records per second at 500 bytes each, ingestion is 50 MB/s or 4.32 TB/day before compression. Thirty days would be 129.6 TB before indexes and replicas. Limit searchable dimensions and measure the cost per retained gigabyte and per query. Partition by tenant and time. Give interactive queries a byte limit and a deadline, and cap concurrent scans per tenant. With an illustrative 5 GB limit, reject a 60 GB estimate before scanning or offer a separately budgeted archive job. Stop an underestimated scan at the limit and mark the result incomplete.
>
> For disposable diagnostics with one sink, send from bounded collectors directly if measured loss meets the agreed limit. A requirement to survive five minutes of sink downtime at 50 MB/s needs at least 15 GB of buffering before overhead. Add durable replay if local buffers cannot cover that outage. At 75 MB/s downstream, the 25 MB/s spare drains it in ten minutes. Test mandatory audit delivery separately.

> [!question]- Interviewer follow-ups
>
> **What happens when collectors stall?** Buffer within a limit and sample or drop low-priority diagnostics with visible loss counters.
>
> **Why avoid request ID as a metric label?** Its high cardinality can overwhelm the metrics backend. Keep it as a searchable log or trace field.
>
> **What if one tenant floods logs?** Apply tenant quotas and preserve reserved capacity for critical signals.

> [!hint]- Quick revision
>
> Budget ingress, indexed fields and retention separately. Make deliberate loss observable.
>
> **Search terms** · logging collectors ingestion retention cardinality observability
>
> [Reference](https://opentelemetry.io/docs/collector/) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> **After your attempt** · [Follow one request across service boundaries](<../../../Cloud Infrastructure and Platform Engineering/12 Production Reliability/12.01 - Cloud Infrastructure and Platform Engineering - Metrics Traces and Coverage.md#trace-one-logical-read>) · [AI 1.18](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#backend>)
>
> [Related question HLD-002](<01 - High-Level Design Requirements and capacity.md#hld-002>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-037

Design a distributed job scheduler for millions of reminders with retries and cancellation.

*Rank 19 · Platforms and processing · Design · Medium*

> [!success]- Interview answer
>
> I’d persist schedules separately from execution attempts. Partition due work by time bucket and a secondary shard. Dispatchers claim due occurrences with expiring leases, then queue them for bounded workers. Use a stable occurrence ID across attempts. Workers verify schedule generation before acting and make the destination effect safe to retry.

> [!example]- Reasoning and worked example
>
> ~~~text
> Schedule API → durable due index → dispatcher → work queue
> Cancellation → generation change               ↓
>                               worker → result and next occurrence
> ~~~
>
> Twelve million reminders per day average about 139 per second. If 600,000 fall in the same minute, the minute averages 10,000 per second, or 100 per balanced shard across 100 shards. If all fall in one second, test 6,000 per shard in that second. Spread work only within the promised delivery window. A worker dying after delivery leaves an ambiguous effect even though the lease can expire. Reconcile the original occurrence with the provider. Without proven non-acceptance or valid provider deduplication coverage, keep it under review. Bound transient retries by attempt count and reminder expiry, rechecking cancellation at every dispatch.
>
> Begin with one indexed due table and bounded claim batches. If it sustains 2,000 claims/s, the daily mean fits but a 600,000-job minute takes at least five minutes. Partition when the window cannot stretch. Copy pending occurrences with unchanged IDs. Fence the old dispatcher and schedule writers, replay changes including cancellations through the fence and reconcile in-flight claims before enabling new owners. Verify worker and provider throughput separately.

> [!question]- Interviewer follow-ups
>
> **How do you prevent a lost job between claim and publish?** Record a recoverable dispatch intent or reclaim abandoned uncompleted claims.
>
> **What if cancellation races delivery?** Define a cutoff at dispatch authorization and report already-started work separately.
>
> **Why not one timer per job in memory?** Restarts and rebalancing need a durable due index and replayable ownership.

> [!hint]- Quick revision
>
> Size for the busiest minute, separate schedule from attempt and deduplicate the external effect.
>
> **Search terms** · distributed scheduler lease reminder cancellation shard
>
> [Reference](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-024](<04 - High-Level Design Messaging and collaboration.md#hld-024>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-038

Design real-time analytics for a dashboard showing the last five minutes.

*Rank 23 · Platforms and processing · Design · Medium*

> [!success]- Interview answer
>
> I’d define what the dashboard counts and whether the last five minutes refer to event time or arrival time. Ingest events into a partitioned log, aggregate short event-time buckets per dimension and serve a rolling view from materialized state. Watermarks guide when to publish. Keep a correction path for late events and deduplicate replays within the stated horizon.

> [!example]- Reasoning and worked example
>
> ~~~text
> Producers → event log → windowed aggregation → serving table
>              ↘ retained events → replay or corrections
> ~~~
>
> At 50,000 events per second, five minutes contain 15 million events. A count grouped into 30 ten-second buckets per active key can answer a ten-second-aligned window without scanning those events. For an occasional report, keep an indexed range query while it meets latency and load targets. When repeated scans compete with ingestion, compare bucket totals against that query at the same input position before switching. A sale timestamped 12:03 arriving at 12:05 updates the 12:03 sales bucket if lateness permits. A dashboard measuring collector arrivals counts it at 12:05 instead.

> [!question]- Interviewer follow-ups
>
> **Is this exact at arbitrary millisecond boundaries?** No. Use finer buckets or compute the partial edges when the contract demands it.
>
> **Can you sum distinct-user counts?** A returning user crosses buckets. Merge sets or suitable sketches instead.
>
> **What if a worker restarts?** Restore state with its input position and make published results versioned or idempotent.
>
> **At 12:05:03 can you count the last five minutes exactly using only ten-second totals?** For a start-inclusive interval ending just before 12:05:03, inspect the final seven seconds of the first bucket and first three of the last. A record at 12:00:02 is out and one at 12:00:03 is in. Retain finer data or agree to aligned answers.

> [!hint]- Quick revision
>
> Agree on event time, window granularity, replay and late corrections.
>
> **Search terms** · real time analytics event time watermark sliding window
>
> [Reference](https://beam.apache.org/documentation/programming-guide/) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-036](<06 - High-Level Design Platforms and processing.md#hld-036>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-039

Design an online assessment platform for a synchronized exam start and submission deadline.

*Rank 29 · Platforms and processing · Design · Hard*

> [!success]- Interview answer
>
> I’d separate exam admission, content delivery, answer persistence, final submission and grading. Authorize each attempt and assign a server-controlled deadline with documented accommodations. Preload permitted static assets, stagger autosaves and version answers per attempt. Final submission freezes a specific answer set atomically. Grade that immutable snapshot asynchronously in isolated workers.

> [!example]- Reasoning and worked example
>
> ~~~text
> Candidate → admission → timed attempt → versioned autosaves
> Submit → frozen answer snapshot → grading queue → isolated runner
> ~~~
>
> With 100,000 candidates saving every 30 seconds, uniformly spread traffic averages about 3,333 saves per second. Synchronized timers could instead create 100,000 requests in one second. Opening 100,000 attempts over ten seconds averages 10,000 starts/s. Load-test the final second with 100,000 submissions competing with saves and reserve separate submission capacity. Use jitter, local unsent indicators and acknowledgements carrying saved revisions. Include the final answer delta or its expected version in the submit transaction so a delayed autosave cannot overwrite it.
>
> Ask whether a candidate must be protected from processing delays after receipt. The lock-time rule is simpler. For a receipt-time guarantee, durably sequence authorized saves and the final payload at a trusted intake before the cutoff. Make that intake the owner of admission and reject later edits once the final command is recorded. Delay grading and processing past the cutoff in a test. The accepted snapshot must still match the receipt.

> [!question]- Interviewer follow-ups
>
> **What if the submit response is lost?** A repeated submission with the same identity returns the recorded receipt and snapshot version.
>
> **Whose clock decides the deadline?** For this example lock the attempt and sample server time. Accept new changes only from the assigned start through strictly before the individual deadline. At equality reject a fresh submission, even one delayed in a queue. An authorized matching replay of an earlier commit still returns its receipt. Audit connectivity incidents under the published accommodation policy.
>
> **How do you protect submissions if grading stalls?** Reserve write capacity and isolate grading queues, resource pools and execution environments.

> [!hint]- Quick revision
>
> Protect the deadline and immutable submission before optimizing grading throughput.
>
> **Search terms** · assessment platform autosave exam submission grading queue
>
> [Reference](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-004](<01 - High-Level Design Requirements and capacity.md#hld-004>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-040

Design an AI chatbot that streams replies under a latency and cost budget.

*Rank 32 · Platforms and processing · Design · Medium*

> [!success]- Interview answer
>
> I’d persist each user turn with a request identity and create one generation attempt. Build context from authorized history within a token budget, route to a model under concurrency limits and stream output events with sequence numbers. Persist completion or interruption explicitly. Measure time to first token, full response time, cancellations and cost per useful answer.

> [!example]- Reasoning and worked example
>
> ~~~text
> Client → conversation API → context builder → model gateway
> Client ← event stream ← generation worker → turn store
> ~~~
>
> At 50 requests per second averaging 2,000 input and 400 output tokens, plan for 100,000 input and 20,000 output tokens per second. If generation lasts eight seconds on average, about 400 requests remain active. Bound admission by model throughput as well as HTTP connection capacity.

> [!question]- Interviewer follow-ups
>
> **What if a stream disconnects?** Reattach to the existing attempt and replay retained events where possible. Otherwise mark interrupted before offering regeneration.
>
> **How do you reduce cost without silently degrading answers?** Compare shorter context or model routing on a representative evaluation set and monitor answer quality.
>
> **Should partial output be treated as final?** No. Record finish status and guard any downstream actions separately.
>
> **Does the example fit a USD 0.005 cap and a one-second first-token target?** At illustrative prices of USD 1 and 10 per million input and output tokens, 2,000 in and 400 out cost USD 0.006. With fixed input and no other fees, cap output at 300 or change routing. If queue and setup consume 650 ms, measure whether first generation fits the remaining 350 ms. Check quality after truncation.

> [!hint]- Quick revision
>
> Track the turn and generation separately. Budget tokens, active streams and recovery.
>
> **Search terms** · AI chatbot model gateway streaming token budget cancellation
>
> [Reference](https://platform.openai.com/docs/guides/streaming-responses) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-004](<01 - High-Level Design Requirements and capacity.md#hld-004>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-041

Design a document question-answering system that respects access changes and cites its sources.

*Rank 33 · Platforms and processing · Design · Hard*

> [!success]- Interview answer
>
> I’d ingest versioned documents, split them into traceable passages and build searchable text and vector indexes with tenant and permission metadata. At query time, retrieve authorized candidates, recheck access against current policy before sending evidence to the model and require citations to exact source versions. Decline unsupported claims when evidence is insufficient.

> [!example]- Reasoning and worked example
>
> ~~~text
> Documents → versioned passages → text and vector indexes
> Query → access filter → retrieval → current permission check → answer + citations
> ~~~
>
> One million documents averaging 12 chunks produce 12 million vectors. At 768 float32 components each, raw vectors need 36.864 GB in decimal units before indexes, metadata and replicas. If access is revoked while the index lags, filter affected passages before model context assembly. For a strict release check, buffer the answer and reauthorize every passage used in context at the disclosure decision. Revoke one during generation and verify no derived text or cache entry is released. If D4 version 3 paragraph 2 says “closes Friday”, cite that passage for Friday and reject a claim that a Monday extension exists without separate evidence. Recheck the sources behind a cached answer before reuse and check authorization whenever a citation is opened.
>
> Start with text search for exact policy numbers. If paraphrases such as “last day to apply” miss the passage about applications closing Friday, compare hybrid retrieval on the same authorized questions. Measure relevant passages in the first five, latency and unsupported answers. Keep the text path if vectors add cost without improving recall. Apply the same release checks to both.

> [!question]- Interviewer follow-ups
>
> **What if access cannot be checked?** Withhold protected content until authorization is available.
>
> **How do you tell retrieval failure from generation failure?** Measure whether relevant passages appear in the candidates, then check each answer claim against supplied evidence.
>
> **How do you update embeddings safely?** Build a separately versioned index, evaluate retrieval and switch query and document encoders together.

> [!hint]- Quick revision
>
> Preserve provenance and enforce access again at use time. Evaluate retrieval and grounding separately.
>
> **Search terms** · document RAG vector retrieval citations permission freshness
>
> [Reference](https://arxiv.org/abs/2005.11401) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-032](<05 - High-Level Design Media and discovery.md#hld-032>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-042

Design a web crawler that stays within per-site budgets and avoids repeated work.

*Rank 34 · Platforms and processing · Design · Medium*

> [!success]- Interview answer
>
> I’d keep a durable frontier grouped by host, an eligibility time for each host and a seen-URL index. Workers take eligible URLs subject to crawl rules, per-host pacing and global capacity. Persist results and extracted links with recoverable progress. Use conservative URL normalization, conditional requests on revisits and explicit limits on traversal scope.

> [!example]- Reasoning and worked example
>
> ~~~text
> Seeds → normalized frontier → host scheduler → fetch workers
>                  ↑ discovered links ← parser ← retained response
> ~~~
>
> With 2,000 eligible hosts allowing one request every two seconds each, the sustained ceiling is 1,000 fetches/s. All 2,000 could start in the same second, so enforce a separate global dispatch cap. At the shared outbound gate serialize each host’s actual starts. Race two workers at second 0 and retry at second 1. Only one start is allowed before second 2. Recheck scope, policy and the destination host budget for every redirect. At 100 KB per response that is 100 MB/s before overhead. A single host containing most pending URLs cannot use another host’s allowance.
>
> Confirm what the site owner groups together. A host timer suffices for independent limits. If two approved hosts share one site allowance of a request every two seconds, independent timers could spend it twice at zero. Enforce both site and host eligibility together at dispatch. After one starts at zero, the other must wait until at least two even if its own timer is clear.

> [!question]- Interviewer follow-ups
>
> **How do you handle a worker crash?** Lease work and reclaim expired leases. Deduplicate stored results by fetch identity.
>
> **Why not remove all query parameters?** Some determine the actual document. Normalize only known equivalents.
>
> **What if a site asks you to slow down?** Honor applicable crawl policies, back off and update host eligibility without pausing unrelated hosts.

> [!hint]- Quick revision
>
> Schedule by host readiness, bound traversal and separate seen URLs from stored content.
>
> **Search terms** · web crawler frontier robots pacing deduplication
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9309.html) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-037](<06 - High-Level Design Platforms and processing.md#hld-037>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-043

Design a webhook delivery platform for slow or unavailable customer endpoints.

*Rank 43 · Platforms and processing · Design · Medium*

> [!success]- Interview answer
>
> I’d create one durable delivery per event and subscribed endpoint. Workers draw from a fair scheduler with per-destination concurrency limits, timeouts and a capped retry horizon. Record attempt history, keep event identity stable across redeliveries and expose replay for unresolved failures. Receivers need to recognize duplicates because an acknowledgement can be lost.

> [!example]- Reasoning and worked example
>
> ~~~text
> Committed event → subscription expansion → destination queues
> Worker → endpoint → success, delayed retry or review
> ~~~
>
> At 5,000 events per second with four subscribed endpoints each, initial demand is 20,000 deliveries per second. If 10% need exactly one extra attempt, demand rises to 22,000 attempts per second. A destination taking ten seconds per call with ten allowed in flight completes only about one per second. Isolate its backlog. At five new deliveries/s and one completion/s, 240 empty waiting slots fill in 60 seconds. At the cap, pause that destination’s expansion at a durable cursor and alert before retained history expires. Route exhausted attempts to durable review with the original event ID. Test that a healthy destination still progresses and that replay after a lost acknowledgement produces one receiver effect.
>
> Pausing expansion moves work into retained history. Count that work too. If the endpoint recovers to five completions/s, five new arrivals/s still leave no room for replay. At eight completions/s, 240 total outstanding deliveries take at least 80 seconds to drain. Resume gradually within the agreed rate and pause again if throttling returns.

> [!question]- Interviewer follow-ups
>
> **What if an endpoint returns 429?** Respect retry guidance within the delivery deadline and reduce destination traffic.
>
> **How do you preserve ordering?** Serialize by the required entity key or include a version and define how consumers resolve gaps.
>
> **Should replay create a new event?** Preserve the original event ID and create a distinct delivery attempt for tracking.

> [!hint]- Quick revision
>
> Separate event from attempt and keep a failing destination from owning every worker.
>
> **Search terms** · webhooks delivery isolation retries replay fairness
>
> [Reference](https://docs.stripe.com/webhooks) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> **After your attempt** · [Webhook receiver · process the same event twice](<../../../Design Pattern and System Design/04 System Design Basics/04.03 - Design Pattern and System Design - APIs and Access Control.md#receive-an-event-twice>) · [AI 1.11](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#backend>)
>
> [Related question HLD-024](<04 - High-Level Design Messaging and collaboration.md#hld-024>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)
