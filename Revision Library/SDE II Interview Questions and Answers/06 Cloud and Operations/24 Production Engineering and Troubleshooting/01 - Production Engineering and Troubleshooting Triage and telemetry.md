# Production Engineering and Troubleshooting · Triage and telemetry

[Production Engineering and Troubleshooting interview index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

[Rank 1 · PROD-001](#prod-001) · [Rank 2 · PROD-002](#prod-002) · [Rank 6 · PROD-003](#prod-003) · [Rank 11 · PROD-004](#prod-004) · [Rank 17 · PROD-005](#prod-005) · [Rank 25 · PROD-006](#prod-006) · [Rank 34 · PROD-007](#prod-007) · [Rank 39 · PROD-008](#prod-008) · [Rank 41 · PROD-009](#prod-009) · [Rank 46 · PROD-010](#prod-010)

## PROD-001

Customers report checkout failures after a deployment. What do you do in the first five minutes?

*Rank 1 · Triage and telemetry · Diagnose · Medium*

> [!success]- Interview answer · first response
>
> I’d confirm failed customer outcomes, quantify the scope and pause further exposure. Check when failures started, which versions, tenants and zones are affected and whether attempts are failing or stuck. Assign an incident lead and someone to communicate. Compare a failing trace with a healthy request before choosing a reversible mitigation. A release near the onset is a hypothesis.

> [!example]- Evidence and worked resolution · predict the result first
>
> ~~~text
> 10:05 UTC   checkout alert
> stable      attempts=800  failed=0
> candidate   attempts=200  failed=180
> ~~~
>
> Of 1,000 attempts, 180 fail and all failures come from the 200 requests routed to the candidate. That is 18% overall and 90% in the candidate. Hold the rollout, route to a compatible stable revision with enough capacity and check payment attempts that may have committed despite an error. Report the affected cohort and next update time. Gate future rollout on order completion by revision.

> [!question]- Interviewer follow-ups
>
> **What if both versions fail equally?** Check shared dependencies and configuration before assuming a binary rollback helps.
>
> **What if the previous version cannot read new records?** Preserve compatible readers and disable the affected write path or ship a tested fix.
>
> **What counts as recovered?** Current orders complete, failed attempts have known outcomes and no duplicates appear across the affected cohort.

> [!hint]- Quick revision
>
> Establish impact, stop expansion, compare cohorts and verify old and new attempts.
>
> **Search terms** · incident response deployment checkout mitigation blast radius
>
> [Reference](https://sre.google/workbook/incident-response/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-021](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-021>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-002

Average latency is stable but p99 doubled for one tenant. How do you isolate the cause?

*Rank 2 · Triage and telemetry · Diagnose · Hard*

> [!success]- Interview answer · first response
>
> I’d verify the percentile window, sample count and affected route. Compare the same tenant before and after release with a similar unaffected tenant on the same zone and version. Trace several slow requests and split time among pool wait, execution, dependencies and JVM pauses. A stable mean can hide a small, expensive tail.

> [!example]- Evidence and worked resolution · predict the result first
>
> ~~~text
> Tenant A   p99 420 ms → 850 ms   basket lines 80
> Slow trace pool wait 4 ms   SQL spans 81   SQL total 790 ms
> Tenant B   p99 390 ms → 395 ms   basket lines 3
> ~~~
>
> The new release fetches each order line separately. The affected tenant has large baskets, and slow traces show 81 SQL calls instead of two while pool waits remain small. Pause the new lookup path for that cohort, restore batched retrieval and compare p99, query counts and correct basket totals. Add a large-basket performance case to the release checks.

> [!question]- Interviewer follow-ups
>
> **Could GC explain it?** Correlate pauses with slow requests on the same JVM. Other requests sharing a pause should often show delay too.
>
> **Why not average instance p99s?** Percentiles cannot generally be averaged. Merge compatible distributions or calculate over the original samples.
>
> **What if the tenant has only ten requests?** Treat the percentile as unstable. Inspect individual traces and a wider comparable interval.

> [!hint]- Quick revision
>
> Slice the tail by real workload and trace the longest operation before tuning capacity.
>
> **Search terms** · p99 tenant regression N+1 trace query count
>
> **After your attempt** · [Walk through fetching a complete page of orders](<../../../SQL and PostgreSQL Engineering/18 Spring Boot and Hibernate/18.03 - SQL and PostgreSQL Engineering - Fetching a complete page of orders.md>)
>
> [Reference](https://sre.google/sre-book/monitoring-distributed-systems/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-001](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-001>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-003

Where would you look for logs on AWS if a failing request ID is missing from the application logs?

*Rank 6 · Triage and telemetry · Trace · Easy*

> [!success]- Interview answer · first response
>
> I’d confirm the time zone, account, Region, runtime and actual logging configuration. Start at the first component that observed the request. Check edge or load balancer access logs if enabled, then application logs and traces. ECS may use a configured log driver, EKS a collector and EC2 a local journal or agent. CloudTrail can help correlate administrative changes when recorded.

> [!example]- Evidence and worked resolution · predict the result first
>
> An ALB entry shows target status 502 but the expected application request ID is missing. A proxy on the target responded before the Java handler. Its logs use a different correlation field. Match a narrow time window, trace context, route and target address. Fix propagation and confirm a controlled request appears at each expected hop without exposing customer data.

> [!question]- Interviewer follow-ups
>
> **Does no CloudWatch event prove the request never arrived?** No. It might be filtered, delayed, sampled, misrouted or written only locally.
>
> **What if the ALB recorded no target response?** Check the matched action and connectivity before looking exclusively inside the application.
>
> **What if you cannot find the log group?** Inspect the deployed task or collector configuration and its destination account and Region.

> [!hint]- Quick revision
>
> Find the first observing hop and check where each runtime actually writes.
>
> **Search terms** · CloudWatch Logs AWS ALB request ID trace correlation CloudTrail
>
> [Reference](https://docs.aws.amazon.com/AmazonCloudWatch/latest/logs/WhatIsCloudWatchLogs.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-021](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-021>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-004

What should wake an on-call engineer, and how would you set an alert for low traffic?

*Rank 11 · Triage and telemetry · Design · Medium*

> [!success]- Interview answer · first response
>
> I’d page for current or imminent user harm that needs prompt human action. Define an eligible event and a good outcome, then use short and long windows to detect sustained budget burn. Low-volume services need context from absolute counts, controlled synthetic checks or a longer window. Keep direct alerts for hard correctness failures even when overall traffic is small.

> [!example]- Evidence and worked resolution · predict the result first
>
> At 03:00 one checkout out of two fails. The 50% point estimate is alarming but imprecise. Compare recent intervals, a controlled transaction and dependency signals. If both a probe and real attempts fail, page the checkout owner with affected region and a safe first action. A proven double charge warrants immediate action regardless of the denominator.

> [!question]- Interviewer follow-ups
>
> **Why use two windows?** The longer one establishes material impact and the shorter one checks whether it is continuing.
>
> **What should a runbook include?** Symptom, scope, first evidence to inspect, mitigation boundaries, escalation contacts and a recovery test.
>
> **What if traffic suddenly becomes zero?** Compare expected demand and independent availability signals. Missing data can hide an outage.

> [!hint]- Quick revision
>
> Page on actionable harm. Account for small denominators and correctness exceptions.
>
> **Search terms** · on-call alert SLO burn rate low traffic runbook
>
> [Reference](https://sre.google/workbook/alerting-on-slos/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-001](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-001>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-005

How do metrics, logs and traces work together during an incident?

*Rank 17 · Triage and telemetry · Explain · Easy*

> [!success]- Interview answer · first response
>
> Metrics tell me the scale and distribution of impact. A trace breaks one request into timed operations. Logs give component-specific context such as a rejection reason or active version. I’d align timestamps and resource identities and follow the same request across layers. Each signal has different sampling and failure modes.

> [!example]- Evidence and worked resolution · predict the result first
>
> The error-rate chart points to checkout in one zone. A completed request waits 1.8 seconds for a payment connection and spends 40 ms calling the provider. A separate failed request times out acquiring a connection and never calls the provider. Together they point toward the pool and its borrowers. Confirm with waiter counts, active connections and a comparison zone before tuning anything.

> [!question]- Interviewer follow-ups
>
> **Why not put a request ID on every metric?** Unique IDs cause unbounded label cardinality. Keep request identity in logs or traces and use exemplars where available.
>
> **What if a trace has missing spans?** Check sampling and context propagation. A missing span does not prove an operation did not run.
>
> **What if timestamps disagree?** Use consistent clocks, trace-relative durations and known event ordering before inferring causality.
>
> **What would connect a rise in slow assistant replies to a retrieval change?** Compare the share of requests missing the first-token target across revisions. Inspect sampled slow traces for retrieval time versus queue and generation time, then check that the pattern holds across the affected traffic.

> [!hint]- Quick revision
>
> Measure the cohort, trace a specific request and use logs to interpret the expensive step.
>
> **Search terms** · metrics logs traces OpenTelemetry correlation cardinality
>
> [Reference](https://opentelemetry.io/docs/concepts/signals/traces/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> **After your attempt** · [Explain a shrinking queue using separate signals](<../../../Cloud Infrastructure and Platform Engineering/12 Production Reliability/12.01 - Cloud Infrastructure and Platform Engineering - Metrics Traces and Coverage.md#read-a-shrinking-queue>) · [AI 1.19](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#backend>) · [Design 09.09](<../../../Design Pattern and System Design/00.07 - Design Pattern and System Design - SDE System Design Revision Index.md#09-infrastructure-and-production>)
>
> [Related question PROD-003](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-003>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-006

Users say the page is slow but the API dashboard looks healthy. What could the dashboard miss?

*Rank 25 · Triage and telemetry · Diagnose · Medium*

> [!success]- Interview answer · first response
>
> I’d measure from the user’s interaction to usable content. Split navigation into DNS, connection setup, first byte, transfer, dependent requests and browser work. Segment by client version, geography, device and network. Backend dashboards often start after the request reaches the service and stop before the browser renders the result.

> [!example]- Evidence and worked resolution · predict the result first
>
> The API takes 180 ms, but the page takes four seconds on midrange phones. A browser trace shows a new JavaScript bundle blocking the main thread for 2.6 seconds. Roll back the incompatible asset version or disable the expensive component under a controlled release. Verify real interaction time, functional completion and error rates on the affected device group.

> [!question]- Interviewer follow-ups
>
> **Could a fast API still be called too often?** Yes. A waterfall of individually fast calls can dominate the page. Check initiation order and batching.
>
> **How do you distinguish regional network delay?** Compare DNS, connect and first-byte phases from affected clients with server spans for the same operation.
>
> **What prevents recurrence?** Track user experience by release and budget bundle cost and critical interactions on representative devices.

> [!hint]- Quick revision
>
> Measure the whole user journey and find the longest dependency or main-thread task.
>
> **Search terms** · frontend latency browser waterfall main thread API real user monitoring
>
> [Reference](https://sre.google/sre-book/monitoring-distributed-systems/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-002](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-002>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-007

Logs disappear from CloudWatch while the service still handles requests. What do you inspect?

*Rank 34 · Triage and telemetry · Diagnose · Medium*

> [!success]- Interview answer · first response
>
> I’d compare a known test request with local emission, collection and the expected destination. Check runtime configuration, account, Region, log stream, time filter, collector health and permissions. Use an independent success signal so a quiet dashboard does not become evidence of recovery. Avoid dumping sensitive request bodies while tracing the gap.

> [!example]- Evidence and worked resolution · predict the result first
>
> ~~~text
> $ journalctl -u example-log-agent --since "10 minutes ago"
> 10:03:22 source=orders received=512 forwarded=0
> 10:03:23 PutLogEvents AccessDeniedException group=/prod/orders
> independent load balancer metric  successful requests=487
> ~~~
>
> The JVM emits a safe marker locally. The forwarding agent’s journal shows rejected publication from a newly assigned role. Compare the role with the intended log group and stream permissions. Correct only the necessary grant and verify a fresh marker in CloudWatch. Measure the missing interval and whether buffered logs can be delivered safely.

> [!question]- Interviewer follow-ups
>
> **What if no marker exists at the source?** Inspect log levels, sampling, route execution and application startup configuration.
>
> **What if the agent is sending successfully?** Confirm destination account, Region, retention, event timestamps and query filters.
>
> **How do you detect the next gap?** Compare known traffic with ingestion counts and monitor forwarding errors or a deliberate heartbeat.

> [!hint]- Quick revision
>
> Trace emission, forwarding and query visibility separately. Test with one safe marker.
>
> **Search terms** · CloudWatch missing logs journalctl collector permission log group
>
> [Reference](https://www.freedesktop.org/software/systemd/man/latest/journalctl.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-003](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-003>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-008

How do you lead a major incident and communicate while the cause is unknown?

*Rank 39 · Triage and telemetry · Trace · Medium*

> [!success]- Interview answer · first response
>
> I’d declare the incident at a severity based on observed impact and identify who leads coordination, who executes changes and who communicates. Maintain a shared timeline with decisions, evidence and next checks. Assign parallel investigations to distinct hypotheses while keeping production changes coordinated. Communicate what is known, what remains uncertain and when the next update will arrive.

> [!example]- Evidence and worked resolution · predict the result first
>
> An initial update could say, “Since 10:05 UTC, about one in five checkout attempts in Region A has failed. We have paused the release and are checking the payment path. Please check existing order status before resubmitting. We’ll update by 10:20 UTC.” The next update should report verified changes even if the root cause is still under investigation.

> [!question]- Interviewer follow-ups
>
> **Why have a separate incident lead?** Someone must keep the impact, dependencies and decision timeline in view while responders investigate.
>
> **What if two changes are proposed at once?** Assign owners, establish rollback conditions and sequence changes so their effects can be interpreted.
>
> **What belongs in the handoff?** Current impact, actions taken, evidence, open risks, pending decisions, owners and the next communication deadline.

> [!hint]- Quick revision
>
> Lead with impact and containment. Assign decisions, record changes and keep a communication cadence.
>
> **Search terms** · incident command communication severity ownership handoff
>
> [Reference](https://sre.google/workbook/incident-response/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-045](<06 - Production Engineering and Troubleshooting Recovery and ownership.md#prod-045>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-009

Two dashboards disagree about the error rate. Which would you trust?

*Rank 41 · Triage and telemetry · Evaluate · Medium*

> [!success]- Interview answer · first response
>
> I’d compare definitions before choosing a graph. Check the measured population, time boundaries, sampling, labels, excluded statuses and how retries are counted. Recompute both from a small common interval using raw counts. Decide which metric answers the current question and retain the other as a diagnostic if it measures something meaningful.

> [!example]- Evidence and worked resolution · predict the result first
>
> There are 100 logical checkouts. Ten initial attempts fail. Nine customers retry once and all nine succeed. The tenth checkout remains unresolved without another attempt in this window. The gateway sees 109 attempts and ten errors, about 9.2%. Customers experience one unresolved checkout out of 100, or 1%. Report both customer outcomes and the extra load from retries.

> [!question]- Interviewer follow-ups
>
> **Why not average per-host percentages?** Unequal request volumes distort the result. Aggregate equivalent numerators and denominators first.
>
> **What if one dashboard has a missing series?** Show missing data explicitly and check exporter health before assuming zero errors.
>
> **Which rate should drive the SLO?** Use the documented customer action and its timing objective. Attempt metrics still help explain pressure.

> [!hint]- Quick revision
>
> Align populations and windows. Reconcile logical outcomes separately from transport attempts.
>
> **Search terms** · metrics denominator error rate retry aggregation dashboard discrepancy
>
> [Reference](https://sre.google/sre-book/monitoring-distributed-systems/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-004](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-004>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)

## PROD-010

What telemetry would you add when a single customer report cannot be reproduced?

*Rank 46 · Triage and telemetry · Design · Medium*

> [!success]- Interview answer · first response
>
> I’d ask for a safe timestamp, region, client version and non-sensitive support reference. Generate a correlation ID at the trusted entry point and propagate trace context across queues and downstream calls. Record structured outcomes, timings and deployment identity. Keep metric labels bounded. If necessary, introduce time-limited diagnostic sampling for a carefully scoped cohort and restrict access.

> [!example]- Evidence and worked resolution · predict the result first
>
> A customer sees a spinning checkout once a week. A support reference links the browser attempt to an edge request, payment attempt and asynchronous callback span. A timestamp gap shows that the callback arrived but waited twenty minutes in a queue. Add an oldest-callback-age metric and verify the new instrumentation with a controlled request before waiting for recurrence.

> [!question]- Interviewer follow-ups
>
> **Would you log complete request payloads?** Avoid unnecessary personal data, credentials and payment details. Use approved identifiers and redacted error categories.
>
> **What if trace context is lost on a queue?** Persist a correlation reference in message metadata and link consumer work to the originating operation.
>
> **How do you keep debugging temporary?** Set an expiry, volume budget, access scope and owner for any elevated sampling.

> [!hint]- Quick revision
>
> Link the customer action across asynchronous boundaries and capture the minimum evidence needed.
>
> **Search terms** · telemetry support correlation sampling privacy observability
>
> [Reference](https://opentelemetry.io/docs/concepts/signals/traces/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question PROD-005](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-005>) · [Return to ranked index](<00 - Production Engineering and Troubleshooting Interview Index.md>)
