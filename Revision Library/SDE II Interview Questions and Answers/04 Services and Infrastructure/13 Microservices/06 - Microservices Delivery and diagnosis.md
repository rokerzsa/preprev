# Microservices · Delivery and diagnosis

[Microservices interview index](<00 - Microservices Interview Index.md>)

[Rank 13 · MS-043](#ms-043) · [Rank 22 · MS-044](#ms-044) · [Rank 28 · MS-045](#ms-045) · [Rank 34 · MS-046](#ms-046) · [Rank 38 · MS-047](#ms-047) · [Rank 44 · MS-048](#ms-048) · [Rank 48 · MS-049](#ms-049) · [Rank 50 · MS-050](#ms-050)

## MS-043

One checkout in a hundred fails only during deployments. How would you investigate and contain it?

*Rank 13 · Delivery and diagnosis · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d pause the rollout if checkout outcomes deteriorate, then separate failed purchases from lost responses and slow confirmations. Group requests by client version, upstream and downstream build, instance age and shutdown state. Compare failed and successful traces around the first failing hop. Reproduce the suspect version combination or drain sequence, then verify recovery using completed orders and payment reconciliation as well as HTTP errors.

> [!example]- Reasoning and worked example
>
> Of 10,000 attempts, 100 fail. All 100 belong to 500 requests from old Orders instances to new Payments instances. That pair fails 20% of the time despite a 1% overall rate. Traces show the old client rejects a new status value. Restore a compatible response, test both client versions and reconcile any payment accepted before the parsing error.

> [!question]- Interviewer follow-ups
>
> **What if failures cluster on terminating instances?** Check endpoint removal, connection reuse and whether the grace period covers in-flight requests.
>
> **Why not blindly replay failed checkouts?** A provider may have committed before the response failed.
>
> **How do you prove recovery?** Compare matched cohorts under similar traffic and check unresolved attempts and duplicate effects.

> [!hint]- Quick revision
>
> Contain the rollout, isolate the failing pair, trace the first error and verify customer outcomes.
>
> **Search terms** · mixed versions, deployment regression, distributed trace, rollback
>
> [Reference](https://sre.google/workbook/canarying-releases/)
>
> [Related question MS-010](<02 - Microservices Contracts and communication.md#ms-010>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-044

How do logs, metrics and distributed traces work together when a request crosses services and a queue?

*Rank 22 · Delivery and diagnosis · Explain · Easy*

> [!success]- Interview answer
>
> Metrics tell me which outcomes changed and how widely. A distributed trace follows a particular request through timed operations called spans. Structured logs add details such as the state transition and error category. I’d propagate trace context on service calls and message headers, then record the order and event IDs separately so I can connect retries and delayed processing even when trace sampling drops part of the path.

> [!example]- Reasoning and worked example
>
> Checkout returns in 150 ms but fulfilment starts eight minutes later. The publish span finishes promptly and the consumer handler runs for only 60 ms. Compare publication and consumption timestamps with queue age and consumer health. An event ID repeated in the logs may explain redelivery. Check the dispatch record before concluding two parcels shipped.

> [!question]- Interviewer follow-ups
>
> **Should order IDs be metric labels?** Their cardinality can be huge. Use bounded categories for metrics and restricted IDs in logs or traces.
>
> **How do you represent a batch with multiple upstream events?** Use trace links from processing spans to the contributing contexts where supported.
>
> **What if no trace was sampled?** Use the durable business history, event IDs and aggregate metrics to reconstruct the outcome.

> [!hint]- Quick revision
>
> Metrics locate the problem, traces locate the slow path and logs explain the transition.
>
> **Search terms** · trace context, spans, messaging, correlation ID
>
> [Reference](https://opentelemetry.io/docs/concepts/context-propagation/)
>
> [Related question MS-043](<06 - Microservices Delivery and diagnosis.md#ms-043>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-045

How do you test that a producer change will not break independently deployed consumers?

*Rank 28 · Delivery and diagnosis · Design · Medium*

> [!success]- Interview answer
>
> I’d have each consumer exercise its real client against a test double and publish the interactions it depends on. The provider verifies those contracts against its implementation with known fixture states. Before release, check compatibility with deployed consumer versions as well as the newest code. Add mixed-version integration tests for actual serialization, authentication and failure behavior, then watch customer outcomes during rollout.

> [!example]- Reasoning and worked example
>
> Orders expects a payment amount in minor units and understands captured and pending states. A provider change adds a new state. A generic schema accepting any string might pass while the old Java enum decoder fails. Run the old client against a fixture containing the new value. Deploy tolerant handling first or keep the new response behind a compatible version.

> [!question]- Interviewer follow-ups
>
> **Do contracts prove a multi-step checkout works?** No. Exercise ordering, timeouts and compensation in separate workflow tests.
>
> **What if a consumer has no contract?** Identify its owner, replay representative requests and treat the missing evidence as rollout risk.
>
> **Why avoid matching every response field?** Overly strict contracts can reject harmless additions. Match what consumers actually use and test strict decoders explicitly.

> [!hint]- Quick revision
>
> Consumers specify dependencies, providers verify them and mixed versions exercise the wire behavior.
>
> **Search terms** · consumer-driven contracts, provider verification, compatibility
>
> [Reference](https://docs.pact.io/getting_started/how_pact_works)
>
> [Related question MS-012](<02 - Microservices Contracts and communication.md#ms-012>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-046

How would you roll out a database schema change while two service versions are serving requests?

*Rank 34 · Delivery and diagnosis · Trace · Medium*

> [!success]- Interview answer
>
> I’d use an expand-and-contract migration. Add a compatible representation first. Deploy code that can handle existing records and keep the old representation valid while old writers run. Backfill in bounded batches with guards against overwriting newer writes. Compare values, move reads to the new representation and monitor old consumers. Remove the original only after old writers and rollback versions have retired.

> [!example]- Reasoning and worked example
>
> Orders renames delivery_note to delivery_instructions. Add the new nullable column. During mixed writes, keep the old column authoritative and have new writers update both in one transaction. An old writer can still change only delivery_note, so retire old writers and reconcile differences before switching reads. Keep both updated during the rollback window.

> [!question]- Interviewer follow-ups
>
> **Why not just backfill nulls once?** A later old-version write can make an already populated new value stale.
>
> **What if the change is irreversible?** Preserve original values or a recovery mapping and define the last safe rollback point.
>
> **How do you protect live traffic?** Limit batch size, monitor locks and replication delay and pause the backfill under pressure.

> [!hint]- Quick revision
>
> Expand, maintain one declared authority, reconcile after old writers stop, then switch and contract.
>
> **Search terms** · schema migration, expand and contract, backfill, rolling release
>
> [Reference](https://martinfowler.com/bliki/ParallelChange.html)
>
> [Related question MS-012](<02 - Microservices Contracts and communication.md#ms-012>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-047

How would you deploy a risky checkout change to a small cohort and decide whether to roll it back?

*Rank 38 · Delivery and diagnosis · Design · Medium*

> [!success]- Interview answer
>
> I’d start with a small stable cohort, keep related requests on compatible versions and compare against a concurrent control with similar traffic. Define stop criteria before launch for failed confirmations, duplicate effects, pending payment age and latency. Increase exposure only after enough representative outcomes, including delayed callbacks. Rollback stops further exposure and requires a separate plan for work already committed.

> [!example]- Reasoning and worked example
>
> Out of 2,000 canary orders, 40 remain pending beyond five minutes. The control has 20 such orders out of 10,000. That is 2% versus 0.2%. Pause expansion, compare payment-provider mix and trace the delayed attempts. Restore compatible routing and reconcile pending IDs rather than initiating new charges.

> [!question]- Interviewer follow-ups
>
> **Why not compare only HTTP success?** An accepted request can still leave a payment unresolved.
>
> **What if the canary has few transactions?** Extend observation or use targeted synthetic cases. Small samples cannot rule out rare harm.
>
> **When is binary rollback unsafe?** If new data cannot be interpreted by old code, use a compatible recovery release or forward fix.

> [!hint]- Quick revision
>
> Compare like cohorts, gate on business outcomes and recover in-flight work separately.
>
> **Search terms** · canary release, rollback, business outcomes
>
> [Reference](https://sre.google/workbook/canarying-releases/)
>
> [Related question MS-043](<06 - Microservices Delivery and diagnosis.md#ms-043>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-048

A service is running but cannot handle traffic. How should startup, readiness, liveness and draining behave?

*Rank 44 · Delivery and diagnosis · Diagnose · Medium*

> [!success]- Interview answer
>
> A startup probe gives a slow application time to initialize before liveness and readiness checks take over. Readiness indicates whether the instance should receive regular traffic. Liveness should detect a condition that restart can actually fix. During termination, stop accepting new work, allow routing changes to propagate and finish or safely hand off existing requests within a bounded grace period.

> [!example]- Reasoning and worked example
>
> A Java service takes 45 seconds to initialize. Allow a startup window based on measured cold starts. Later, a shared database slows down. Restarting every replica through a dependency-based liveness check could amplify the outage. Distinguish local deadlock from shared dependency trouble and preserve any operations the instance can still serve safely.

> [!question]- Interviewer follow-ups
>
> **Is readiness failure a restart request?** No. It affects eligibility for normal service traffic. Liveness or startup failure can cause a restart.
>
> **Why handle new requests while draining?** Existing connections and delayed routing updates can still deliver work. Reject or finish it deliberately.
>
> **How do you verify graceful shutdown?** Terminate an instance under load and inspect dropped requests, late completions and duplicate writes.

> [!hint]- Quick revision
>
> Startup protects initialization, readiness guides routing, liveness guides restart and draining protects in-flight work.
>
> **Search terms** · Kubernetes probes, readiness, liveness, graceful shutdown
>
> [Reference](https://kubernetes.io/docs/concepts/workloads/pods/probes/)
>
> [Related question MS-043](<06 - Microservices Delivery and diagnosis.md#ms-043>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-049

How do you define a checkout reliability target when every individual service reports healthy metrics?

*Rank 48 · Delivery and diagnosis · Design · Medium*

> [!success]- Interview answer
>
> I’d define a customer-visible indicator over distinct eligible checkout intents. For example, a good attempt reaches a correct, durable confirmation or valid business rejection within five seconds, with no duplicate effect. Count timeouts and unresolved outcomes as misses after the measurement window. Define exclusions explicitly, deduplicate retries and measure eventual payment correctness separately. Healthy service endpoints alone cannot prove a checkout completed.

> [!example]- Reasoning and worked example
>
> A 99.9% target over 100,000 eligible intents allows 100 misses. If 70 exceed the deadline and 40 have incorrect outcomes, with 20 in both sets, there are 90 distinct misses. That leaves ten in the budget. A duplicate charge still warrants immediate investigation regardless of the remaining availability budget.

> [!question]- Interviewer follow-ups
>
> **Why include legitimate declines as good outcomes?** The service fulfilled its contract by reaching the right decision. Track conversion separately.
>
> **How do you avoid counting retries as new customers?** Correlate attempts by stable checkout intent and start the clock at the first request.
>
> **What if failures happen before Orders records an intent?** Include edge observations and synthetic probes to detect missing attempts.

> [!hint]- Quick revision
>
> Measure correct, timely outcomes per intent and count overlapping failures once.
>
> **Search terms** · SLI, SLO, error budget, checkout reliability
>
> [Reference](https://sre.google/workbook/implementing-slos/)
>
> [Related question MS-043](<06 - Microservices Delivery and diagnosis.md#ms-043>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-050

Design a checkout that survives a payment outage and a deployment rollback. What would you prove before launch?

*Rank 50 · Delivery and diagnosis · Design · Hard*

> [!success]- Interview answer
>
> I’d give Orders a durable checkout intent, Inventory an expiring reservation and Payments a stable provider operation. Orders records progress and emits changes through an outbox. During a payment outage, stop excessive new calls, keep uncertain attempts pending and show a status reference. Reconcile before confirming or compensating. Deploy compatible contracts so an older worker can safely interpret pending work, or keep those runs on a compatible recovery path.

> [!example]- Reasoning and worked example
>
> A canary sends payment P7 and loses the response. The release is rolled back. A recovery worker finds P7 already captured and asks Inventory to confirm reservation R7. Inventory commits the allocation only if R7 still owns the stock and is eligible for confirmation, or returns the allocation it already committed for R7. Orders uses that durable result to confirm once and enqueue fulfilment. If stock was reassigned, record the recovery decision and initiate one refund. The customer can follow the same order reference throughout.

> [!question]- Interviewer follow-ups
>
> **What would you test before launch?** Inject a lost response, duplicate callback, expired hold, relay crash and mixed-version rollback. Assert final balances and shipment counts.
>
> **What would you watch during rollout?** Track pending age, completed intents, duplicate effects, repair backlog and tail latency by version.
>
> **When would you stop accepting new orders?** If durable capture or bounded recovery capacity is exhausted, fail before taking a new commitment and keep existing status checks available.

> [!hint]- Quick revision
>
> One intent per purchase, one owner per decision, compatible recovery and verified terminal effects.
>
> **Search terms** · checkout design, outage recovery, deployment rollback
>
> [Reference](https://microservices.io/patterns/data/transactional-outbox.html)
>
> [Related question MS-027](<03 - Microservices Transactions and recovery.md#ms-027>) · [Return to ranked index](<00 - Microservices Interview Index.md>)
