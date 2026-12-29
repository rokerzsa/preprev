# DevOps, CI-CD and Engineering Practices · Release strategies

[DevOps, CI-CD and Engineering Practices interview index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

[Rank 3 · DEVOPS-031](#devops-031) · [Rank 5 · DEVOPS-032](#devops-032) · [Rank 15 · DEVOPS-033](#devops-033) · [Rank 24 · DEVOPS-034](#devops-034) · [Rank 32 · DEVOPS-035](#devops-035) · [Rank 40 · DEVOPS-036](#devops-036) · [Rank 47 · DEVOPS-037](#devops-037)

## DEVOPS-031

When would you choose rolling, blue-green or canary deployment?

*Rank 3 · Release strategies · Compare · Medium*

> [!success]- Interview answer
>
> Rolling delivery replaces instances gradually and usually needs modest spare capacity. Blue-green prepares a second environment and switches routing after validation, which can make traffic reversal quick. Canary delivery limits initial exposure and compares outcomes before expansion. I’d choose based on failure impact, traffic controls, available capacity and whether both versions can share live data.

> [!example]- Reasoning and worked example
>
> For an API with 20 instances, a rolling update with two extra instances needs room for 22 before draining overhead. A fully duplicated blue-green setup could require 40 application instances. A 5% traffic canary at 2,000 requests per second sees about 100 requests per second if weights are honored. It can run alongside a rolling replacement strategy.

> [!question]- Interviewer follow-ups
>
> **Which is easiest to reverse?** Blue-green can switch routes quickly if the old environment is healthy and can read current state.
>
> **Does a single new replica guarantee a 5% canary?** Connection reuse and uneven load can distort exposure. Measure the actual request cohort.
>
> **What can defeat all three?** An incompatible shared schema or irreversible external effect can outlive a traffic change.

> [!hint]- Quick revision
>
> Separate replacement mechanics from exposure. Price overlap and check compatibility.
>
> **Search terms** · rolling blue green canary deployment traffic rollback
>
> [Reference](https://sre.google/workbook/canarying-releases/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-001](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-001>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-032

How would you change a database column while old and new application versions are live?

*Rank 5 · Release strategies · Design · Hard*

> [!success]- Interview answer
>
> I’d use an expand-and-contract migration. Add the new representation without breaking existing readers. Deploy compatible code that can maintain both representations, handle old writers during overlap and backfill safely. Validate agreement, switch reads gradually and keep the previous form current through the rollback window. Remove it only after old binaries, background jobs and replay paths have retired.

> [!example]- Reasoning and worked example
>
> Rename total_paise to amount_paise. First add the nullable field. While older writers update only total_paise, keep that field authoritative. New writers update both together. After the old writers retire, reconcile missing and differing values in bounded batches using current row versions. Switch readers after verifying parity. Keep both fields current during the rollback window. If rollback brings back old writers, restore the old read path and reconcile again before switching forward.

> [!question]- Interviewer follow-ups
>
> **Why not read the new field whenever it is non-null?** An old writer may update only the old field after the backfill. A non-null new value could still be stale.
>
> **What would you monitor?** Mismatches, missing values, lock waits, replication lag and old-writer activity.
>
> **What if a new value cannot be represented in the old format?** Gate that feature until old readers are retired or supply a tested compatibility path. A binary rollback may be unsafe.

> [!hint]- Quick revision
>
> Expand first, establish writer compatibility, verify parity and delay contraction until rollback is safe.
>
> **After your attempt** · [Study an online database migration](<../../../SQL and PostgreSQL Engineering/04 Company Case Studies/04.03 - SQL and PostgreSQL Engineering - Stripe Online Migrations.md>)
>
> **Search terms** · expand contract migration dual write backfill schema compatibility
>
> [Reference](https://martinfowler.com/bliki/ParallelChange.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-031](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-031>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-033

How do you release a new version without dropping in-flight requests?

*Rank 15 · Release strategies · Design · Hard*

> [!success]- Interview answer
>
> I’d bring new capacity up first, wait for readiness and routing registration, then stop feeding new work to old instances. Drain active requests, stop workers from accepting more jobs and shut down within a measured grace period. Keep adjacent versions compatible and preserve a recovery identity for operations that may be interrupted. A rollout strategy alone cannot guarantee uninterrupted service.

> [!example]- Reasoning and worked example
>
> With a 60-second grace period, 8 seconds of routing delay, a 40-second request and 5 seconds to close resources leave 7 seconds of nominal margin if those steps are sequential. Test a long request, a keep-alive connection and an interrupted worker. Reconcile a timed-out payment by attempt ID before allowing a second submission.

> [!question]- Interviewer follow-ups
>
> **What about WebSockets?** Signal reconnection and provide a resume cursor where the product supports it. Do not wait forever for every client to leave.
>
> **What if the new instances are ready but traffic still fails?** Check external target health and a full request through the actual route.
>
> **What if some operations take many minutes?** Move durable long work behind an operation ID and checkpoint progress rather than extending every shutdown indefinitely.

> [!hint]- Quick revision
>
> Prepare capacity, withdraw traffic, drain within budget and recover unfinished effects.
>
> **Search terms** · zero downtime graceful drain shutdown deployment readiness
>
> [Reference](https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-031](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-031>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-034

How do you design a canary gate when traffic is low or customers differ by region?

*Rank 24 · Release strategies · Evaluate · Hard*

> [!success]- Interview answer
>
> I’d decide the eligible cohort, success metrics, minimum meaningful exposure and stop conditions before routing traffic. Compare candidate and stable users under similar region, device and dependency conditions. If observations are too sparse, hold the rollout, run controlled journeys or extend the window. Lack of observed errors in a tiny sample is weak evidence.

> [!example]- Reasoning and worked example
>
> A canary gets 5% of 20 requests per minute. In ten minutes that is only ten requests on average. Even if independent requests fail 10% of the time, the probability of seeing zero failures in ten is about 35%. Increasing exposure purely because this window was green would be hard to defend.

> [!question]- Interviewer follow-ups
>
> **What if most canary traffic comes from a slow region?** Compare with stable traffic in the same region or stratify assignment and analysis.
>
> **What should stop rollout immediately?** A confirmed invariant breach such as a duplicate capture can justify stopping without waiting for statistical confidence.
>
> **Why separate request and user counts?** Many retries from one customer can dominate the apparent sample.

> [!hint]- Quick revision
>
> Define the comparison and required evidence before rollout. Hold when the sample is weak.
>
> **Search terms** · canary cohort baseline statistical confidence rollout guardrail
>
> [Reference](https://sre.google/workbook/canarying-releases/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-031](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-031>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-035

How should you manage feature flags after a gradual rollout?

*Rank 32 · Release strategies · Design · Medium*

> [!success]- Interview answer
>
> I’d give each rollout flag an owner, intended default, audience, failure behavior and removal condition. Test both branches while they can execute. Measure who actually sees the feature and what happens when flag evaluation fails. After a stable rollout, remove the obsolete branch, tests and flag configuration in a sequence compatible with older instances.

> [!example]- Reasoning and worked example
>
> Checkout v2 reaches 100% of eligible users. First confirm old workers and clients no longer need the old path. Deploy code that no longer consults the release flag and verify adoption. Then remove the flag configuration once earlier binaries cannot unexpectedly fall back to an unsafe default. Keep an independent operational kill switch only when justified.

> [!question]- Interviewer follow-ups
>
> **Can a flag reverse an already sent email?** No. It can prevent new work, but completed effects need their own recovery path.
>
> **How do you avoid combinatorial test growth?** Test meaningful interacting combinations and remove temporary flags promptly.
>
> **What if the flag service is unavailable?** Define an operation-specific safe default or last-known policy and observe its use.

> [!hint]- Quick revision
>
> Define owner, exposure, default and removal. Treat already executed effects separately.
>
> **Search terms** · feature flags progressive rollout cleanup stale toggles
>
> [Reference](https://martinfowler.com/articles/feature-toggles.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-045](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-045>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-036

How would you change an event schema while older consumers still process a backlog?

*Rank 40 · Release strategies · Trace · Hard*

> [!success]- Interview answer
>
> I’d inventory active producers, consumers, retained events and replay jobs. New consumers may need to read old records, while old consumers may still receive new records. Choose compatibility rules for the format and deployment sequence. Prefer additive changes with meaningful defaults, deploy tolerant readers early and keep old semantics until the relevant replay and rollback windows close.

> [!example]- Reasoning and worked example
>
> An order event gains currency. Historical events represent INR under a documented old contract. Deploy readers that can interpret old records as INR and validate new explicit currency. Confirm all consumers understand currency before producing non-INR orders. An old consumer that ignores the new field could silently treat USD as INR even if schema validation passes.

> [!question]- Interviewer follow-ups
>
> **What does backward compatibility test?** A newer reader can read older writer data under the selected schema rules. Check the required history depth as well.
>
> **When would I version the event instead?** Use an explicit new contract when meaning changes incompatibly or old clients cannot safely ignore it.
>
> **How do you test replay?** Feed representative historical payloads and fresh ones into supported consumers and assert the interpreted business amounts.

> [!hint]- Quick revision
>
> Test both directions and the meaning of the values. Retained messages extend the migration window.
>
> **Search terms** · schema evolution Kafka backward forward compatibility replay
>
> [Reference](https://docs.confluent.io/platform/current/schema-registry/fundamentals/schema-evolution.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-032](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-032>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-037

How do you prevent two concurrent pipelines from deploying an older revision over a newer one?

*Rank 47 · Release strategies · Diagnose · Hard*

> [!success]- Interview answer
>
> A deployment queue may run an old approved job after a newer one. Pass the release generation to the component that changes the target and have it check the current desired generation atomically with accepting the change. If the platform lacks a conditional write, use one authoritative reconciler to own both the release decision and application. Model rollback as a new authorized decision selecting an earlier artifact.

> [!example]- Reasoning and worked example
>
> Release 41 builds slowly. Release 42 finishes first and becomes the approved desired version. When 41 resumes it must compare its generation with the current desired generation and stop. If 42 fails, release decision 43 can explicitly select the digest from 41 after compatibility review. The decision advances even though the artifact is older.

> [!question]- Interviewer follow-ups
>
> **Why not cancel every earlier job?** Some jobs may already have performed irreversible work. Check actual target state before assuming cancellation undid it.
>
> **What should the concurrency key contain?** Include the target environment and affected resource ownership boundary so independent services can still progress.
>
> **What if another tool writes to the same target?** Use one deployment authority or enforce the generation condition at the shared target.

> [!hint]- Quick revision
>
> Serialize the environment and fence stale decisions. Rollback gets a fresh decision identity.
>
> **Search terms** · deployment concurrency stale release generation rollback fencing
>
> [Reference](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-047](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-047>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)
