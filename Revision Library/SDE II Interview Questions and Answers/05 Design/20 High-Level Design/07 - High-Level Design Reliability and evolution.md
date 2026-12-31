# High-Level Design · Reliability and evolution

[High-Level Design interview index](<00 - High-Level Design Interview Index.md>)

[Rank 17 · HLD-044](#hld-044) · [Rank 22 · HLD-045](#hld-045) · [Rank 31 · HLD-046](#hld-046) · [Rank 36 · HLD-047](#hld-047) · [Rank 40 · HLD-048](#hld-048) · [Rank 47 · HLD-049](#hld-049) · [Rank 49 · HLD-050](#hld-050)

## HLD-044

A dependency gets slow and retries take down the entire API. How would you contain the failure?

*Rank 17 · Reliability and evolution · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d put a deadline on the whole request and pass a smaller remaining budget downstream. Bound concurrency per dependency so slow work cannot consume every worker. Retry only safe transient failures at one layer with backoff, jitter and an aggregate budget. When saturation starts, reject excess work early or omit optional data, then probe recovery gradually.

> [!example]- Reasoning and worked example
>
> ~~~text
> Request → deadline and admission → isolated dependency pool
>                                ↘ optional fallback or fast failure
> ~~~
>
> Three layers each making up to three attempts can turn one request into 27 downstream calls. At 1,000 original requests per second that is up to 27,000 attempts per second in sustained worst-case traffic. A 600 ms deadline cannot fit two 300 ms attempts plus backoff and response time. Skip the second when the budget is gone.

> [!question]- Interviewer follow-ups
>
> **Is every timeout retryable?** A write may already have committed. Use operation identity and outcome recovery.
>
> **What if the fallback calls the same database?** It may worsen overload. Budget fallback work independently.
>
> **How do you know when to reopen traffic?** Use limited probes, queue wait, successful latency and error rate under increasing load.

> [!hint]- Quick revision
>
> Bound time, concurrency and attempts together. Remove optional load first.
>
> **Search terms** · retry storm overload deadline bulkhead circuit breaker
>
> [Reference](https://sre.google/sre-book/addressing-cascading-failures/) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-016](<03 - High-Level Design Storage and distribution.md#hld-016>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-045

How would you keep a service available across regions without losing acknowledged writes?

*Rank 22 · Reliability and evolution · Design · Hard*

> [!success]- Interview answer
>
> I’d specify the failure model first. For zero acknowledged-write loss after one region fails, synchronously commit through a consensus group whose voting replicas span independent regions. Route writes through the elected leader and serve authoritative reads under the protocol’s freshness rules. A partition without a quorum cannot accept conflicting writes. Keep less critical views available from replicas with explicit freshness limits.

> [!example]- Reasoning and worked example
>
> ~~~text
> Clients → regional router → leader A
>                          ↙          ↘
>                      voter B       voter C
>                   commit on a majority
> ~~~
>
> With three voters, one per region, a majority needs two. If remote round trips from A are 45 ms and 90 ms, a healthy steady-state replication round can take roughly the faster 45 ms plus processing and durability costs. Losing B leaves the slower path. In a separate Raft example, A and B durably store current-term entry X and A acknowledges it before C receives it. Lose A. C has an older log and cannot win B’s vote. Elect B with C, replicate and commit a current-term entry, confirm leadership for a new read and wait for application through its read position. Verify the acknowledged X survives even if B had yet to learn the old commit position. An isolated A cannot safely keep acknowledging on its own.

> [!question]- Interviewer follow-ups
>
> **Could asynchronous replication meet the same guarantee?** It can acknowledge before another region has the write, leaving a loss window.
>
> **What prevents an old leader from writing externally?** Fence external effects by accepted ownership epoch or durable committed intent.
>
> **Why not use this for everything?** Cross-region coordination adds latency and availability costs that derived views may not need.

> [!hint]- Quick revision
>
> State the tolerated failure, acknowledgement quorum and partition behavior together.
>
> **Search terms** · multi region consensus synchronous replication quorum latency
>
> [Raft elections and reads](https://raft.github.io/raft.pdf) · [Standby replication](https://www.postgresql.org/docs/current/warm-standby.html) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-009](<02 - High-Level Design Commerce and booking.md#hld-009>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-046

What happens when a queue grows faster than workers can drain it?

*Rank 31 · Reliability and evolution · Evaluate · Medium*

> [!success]- Interview answer
>
> A queue buys time during a burst. If arrival rate stays above successful completion rate, backlog and waiting time grow. I’d measure the oldest queued item, arrival rate, useful completions and retry traffic. Increase workers only if the downstream dependency can accept more work. Otherwise prioritize essential jobs, slow producers or reject excess intake.

> [!example]- Reasoning and worked example
>
> ~~~text
> Producers → queue → worker pool → constrained destination
>                ↑ retries subject to one budget
> ~~~
>
> For ten minutes, 1,500 jobs arrive per second and 1,000 finish. The backlog grows by 300,000 jobs. When arrivals drop to 800, only 200 completions per second reduce the backlog, requiring 1,500 seconds or 25 minutes. Dividing by all 1,000 completions would understate recovery time.

> [!question]- Interviewer follow-ups
>
> **What if the incoming rate remains 1,000?** Existing backlog never drains without additional capacity or reduced intake.
>
> **What if retries dominate?** Separate delayed retries, cap attempts and quarantine permanently failing jobs.
>
> **When should you drop work?** Only under an explicit expiry or replacement policy. A stale location update differs from a financial instruction.

> [!hint]- Quick revision
>
> Backlog growth is arrivals minus useful completions. Drain uses spare capacity only.
>
> **Search terms** · queue backlog drain rate backpressure saturation
>
> [Reference](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-037](<06 - High-Level Design Platforms and processing.md#hld-037>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-047

Average latency looks fine, but users complain about slow pages. How would you find the bottleneck?

*Rank 36 · Reliability and evolution · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d measure latency at the user action and split by endpoint, region, client, payload and cache state. Trace representative slow requests, including failures, to identify the longest dependency chain. Separate queue time from execution. For parallel fan-out, the slowest required response determines completion. Reducing optional dependencies can beat optimizing an already fast median.

> [!example]- Reasoning and worked example
>
> ~~~text
> Page → gateway → parallel calls → wait for required results
>                        ↘ optional widgets → bounded fallback
> ~~~
>
> Suppose each of 50 independent calls has a 1% probability of taking over 500 ms. A page waiting for all of them has a 1 − 0.99⁵⁰ chance of at least one slow call, about 39.5%. Measure the joint distribution when calls share a dependency because independence can fail.
>
> If only ten calls are required, render after those and defer the other forty. Under the same independent model the chance of a slow required call falls to about 9.6%. Pilot this only if the page remains useful. Restore the original ordering if critical information disappears. If all fifty are required, investigate shared stalls and batch related reads instead.

> [!question]- Interviewer follow-ups
>
> **Can I add the p99s of all spans?** Percentiles do not compose that way. Use end-to-end traces and actual distributions.
>
> **What if server timing is healthy?** Inspect client rendering, network setup and retries omitted from server traces.
>
> **How do you verify a fix?** Compare comparable cohorts on user latency, errors and completeness of the page.

> [!hint]- Quick revision
>
> Trace the slow user action and its dependency shape. Quantify tail amplification.
>
> **Search terms** · tail latency p99 fanout tracing critical path
>
> [Reference](https://sre.google/sre-book/monitoring-distributed-systems/) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-044](<07 - High-Level Design Reliability and evolution.md#hld-044>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-048

How would you design and test disaster recovery for a regional outage?

*Rank 40 · Reliability and evolution · Choose · Hard*

> [!success]- Interview answer
>
> I’d define the recovery point objective as the tolerable data loss measured in time and the recovery time objective as the allowed disruption. Choose backups, warm standby or synchronous replication per workload. Inventory dependencies such as identity, routing, configuration and provider callbacks. During recovery establish a single writer, validate recovered state and test real user actions before declaring service restored.

> [!example]- Reasoning and worked example
>
> ~~~text
> Primary → replica and independent backups → recovery region
> Detect → fence → restore or promote → validate → reroute
> ~~~
>
> A failure at 10:00 with the latest continuous recovered marker at 09:58 leaves a two-minute recovery gap. Compare independent evidence through the final write fence, including committed operations whose replies were lost. If coverage is uncertain, keep affected writes paused. In this drill reconciliation succeeds and authorized read and write probes pass at 10:24, so recovery takes 24 minutes. The recovery point meets a five-minute target and restoration misses a twenty-minute target by four minutes.
>
> Break down the 24 minutes before buying a standby. If restoring data on the critical path takes ten minutes and promotion takes four with all other timings unchanged, a warm standby could bring recovery to 18 minutes. If access approvals dominate and restore already runs in parallel, rehearse the approved emergency access path first. Repeat the outage drill and keep the original failure on record.

> [!question]- Interviewer follow-ups
>
> **Why keep backups with replicas?** Accidental changes and corruption can replicate to the standby.
>
> **What if the former primary is still reachable by some clients?** Fence its authority before enabling new writes or keep writes paused.
>
> **How do you fail back?** Resynchronize from the active writer, validate progress and use another controlled ownership transfer.

> [!hint]- Quick revision
>
> Measure loss and outage separately. Test fencing, user recovery and the return path.
>
> **Search terms** · disaster recovery RPO RTO failover failback region
>
> [Reference](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/business-continuity-plan-bcp.html) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-045](<07 - High-Level Design Reliability and evolution.md#hld-045>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-049

A deployment is healthy in one zone but fails after losing a second zone. How would you size redundancy?

*Rank 47 · Reliability and evolution · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d size the service for the failure we promise to survive. Count only ready capacity in surviving zones at a tested latency target, then trace shared dependencies such as the database, queue and network path. Place replicas across independent failure domains and reserve headroom for rerouting, retries and slow scale-out.

> [!example]- Reasoning and worked example
>
> ~~~text
> Load balancer → zone A | zone B | zone C
> Survivors → shared database and queue → downstream capacity
> ~~~
>
> Three zones each safely handle 6,000 requests per second. Demand is 10,000. Losing one leaves 12,000, but losing two leaves only 6,000 and a deficit of 4,000 per second. To serve the full peak from any single surviving zone, each zone needs at least 10,000 safe capacity plus operational margin. Otherwise specify a reduced service level.

> [!question]- Interviewer follow-ups
>
> **What if the database needs two zones for quorum?** Compute capacity alone cannot restore writes. Include the quorum requirement in the failure promise.
>
> **Why not rely entirely on autoscaling?** New capacity may arrive after queues or deadlines are exhausted.
>
> **How would you test it?** Shift traffic gradually under a bounded drill and measure useful throughput, saturation and error budgets.

> [!hint]- Quick revision
>
> State the tolerated zone loss. Count surviving capacity and check every shared dependency.
>
> **Search terms** · availability zone redundancy capacity failure domain quorum
>
> [Reference](https://sre.google/sre-book/handling-overload/) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-048](<07 - High-Level Design Reliability and evolution.md#hld-048>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-050

Your cloud bill doubled with only modest traffic growth. How would you redesign for cost?

*Rank 49 · Reliability and evolution · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d divide comparable spend by successful business outcomes and break down the change by service, region and usage driver. Look for new transfer paths, retries, idle capacity, oversized payloads and retention changes. Estimate the saving from one change and protect latency, durability and recovery objectives during a measured rollout.

> [!example]- Reasoning and worked example
>
> ~~~text
> Cost records + request traces → unit cost by workload
>                               → hypothesis → canary → compare
> ~~~
>
> Spend rises from $10,000 for ten million successful requests to $20,000 for twelve million. Cost per thousand rises from $1 to about $1.67, a 67% increase. Assume one diagnostic record per successful request with retries counted separately. If logs now average 10 KB instead of 2 KB per request, the current volume produces 96 GB of extra raw logs per period. Price that against the actual invoice before attributing the entire difference to logging. Canary a compact 4 KB record while preserving required audit events. At twelve million successes that saves 72 GB versus 10 KB, or USD 36 at an illustrative USD 0.50/GB ingestion rate. Compare cost per success and the ability to diagnose the same failed requests. Even a successful change leaves most of the bill increase unexplained.

> [!question]- Interviewer follow-ups
>
> **Why use successful outcomes?** Retry loops can inflate request counts and hide higher cost per customer result.
>
> **What if spare capacity appears idle?** Check failover and peak requirements before removing redundancy.
>
> **When would I reject a cheaper design?** When measured savings do not justify increased failure risk, recovery time or operational work.

> [!hint]- Quick revision
>
> Normalize spend, isolate the changed usage driver and compare under the same reliability target.
>
> **Search terms** · cloud cost unit economics egress logging right sizing
>
> [Reference](https://sre.google/sre-book/monitoring-distributed-systems/) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-002](<01 - High-Level Design Requirements and capacity.md#hld-002>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)
