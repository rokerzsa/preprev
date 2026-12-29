# DevOps, CI-CD and Engineering Practices · Verification and recovery

[DevOps, CI-CD and Engineering Practices interview index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

[Rank 9 · DEVOPS-044](#devops-044) · [Rank 17 · DEVOPS-045](#devops-045) · [Rank 25 · DEVOPS-046](#devops-046) · [Rank 34 · DEVOPS-047](#devops-047) · [Rank 41 · DEVOPS-048](#devops-048) · [Rank 49 · DEVOPS-049](#devops-049) · [Rank 50 · DEVOPS-050](#devops-050)

## DEVOPS-044

A deployment is green but customers cannot place orders. What do you do first?

*Rank 9 · Verification and recovery · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d treat the report as a customer-impacting incident. Verify failed business outcomes, determine the affected cohort and stop increasing exposure. Correlate the timing with artifact, configuration, dependency and schema changes. Choose the safest mitigation available, then confirm real orders complete and reconcile attempts with uncertain outcomes.

> [!example]- Reasoning and worked example
>
> A deployment dashboard shows healthy Pods and 200 responses, but confirmed orders fall from 980 to 600 per 1,000 attempts. The new version accepts payments but leaves orders pending. Stop promotion, inspect a trace through the payment callback and prevent blind client retries. If the new callback handler is the cause, restore compatible processing and replay only unresolved events with deduplication.

> [!question]- Interviewer follow-ups
>
> **What if the old binary cannot read the new status?** Keep compatible readers in service and fix forward or disable the new write path.
>
> **What would you communicate?** Impact, time window, mitigation, unresolved risk and the next update time. Keep suspected causes separate from confirmed facts.
>
> **When can you close the incident?** Validate new submissions and earlier pending orders, check duplicate effects and confirm sustained recovery.

> [!hint]- Quick revision
>
> Verify customer harm first. Contain exposure, restore service and reconcile uncertain work.
>
> **Search terms** · green deployment incident checkout business verification rollback
>
> [Reference](https://sre.google/workbook/incident-response/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-032](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-032>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-045

When would you roll forward, roll back or disable a feature flag?

*Rank 17 · Verification and recovery · Trace · Hard*

> [!success]- Interview answer
>
> I’d pick the fastest action that restores correct service without damaging existing state. Disable the feature when the flag really stops the risky behavior. Roll back when the prior artifact and configuration can handle all current data and events. Fix forward when old code is incompatible, the failure is in a shared dependency or recovery requires a new reader.

> [!example]- Reasoning and worked example
>
> The new checkout writes a pending status the previous binary cannot deserialize. Turning off new pending writes limits further exposure, but existing pending records remain. Keep a compatible reader running, deploy a narrow correction and reconcile those records. A plain binary rollback would turn a partial failure into a broader outage.

> [!question]- Interviewer follow-ups
>
> **How do you verify a flag worked?** Observe evaluation by cohort and check actual writes after propagation, including background jobs.
>
> **What if the old binary is safe but the database migration is additive?** Keep the compatible schema in place while reverting the application.
>
> **What remains after mitigation?** Recover affected requests, remove temporary switches when safe and add a regression test for the failure.

> [!hint]- Quick revision
>
> Check current state and the flag’s real reach before choosing the recovery path.
>
> **Search terms** · rollback roll forward feature flag compatibility incident
>
> [Reference](https://sre.google/workbook/incident-response/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-032](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-032>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-046

A bad configuration reached production without a code change. How would you prevent and recover from it?

*Rank 25 · Verification and recovery · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d treat configuration as an independently releasable input. Capture the effective configuration version for each running instance, compare it with the approved version and identify how it was delivered. Validate types, ranges and cross-field invariants before promotion. Restore a compatible configuration through the managed path and verify that processes actually reloaded it.

> [!example]- Reasoning and worked example
>
> The image digest stayed D7 while a timeout changed from 2,000 milliseconds to 2 because two tools assumed different units. Restore the last working value, check effective client timeout and observe both timeout rate and downstream traffic. Replace ambiguous numeric fields with explicit units and validate a realistic range in CI.

> [!question]- Interviewer follow-ups
>
> **Why compare effective settings rather than only Git?** Defaults, overrides, cached values and environment injection can change the running result.
>
> **What if the bad value is a credential?** Reference its version safely and rotate if exposed. Do not dump secret material in a configuration diff.
>
> **How do you prevent partial rollback?** Inventory instances by active configuration revision and verify recovery across all cohorts.

> [!hint]- Quick revision
>
> A release includes effective configuration. Validate units and verify runtime adoption.
>
> **Search terms** · configuration drift rollback runtime settings feature config
>
> [Reference](https://sre.google/sre-book/release-engineering/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-044](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-044>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-047

What makes a deployment retry-safe when the previous run stopped halfway?

*Rank 34 · Verification and recovery · Design · Hard*

> [!success]- Interview answer
>
> I’d break the pipeline into operations with stable identities, durable status and a way to check the actual target. A retry reconciles the desired outcome with what already happened. Reuse an existing successful result, resume an incomplete operation or reissue a request only when its effects are safe to repeat. A timeout is an unknown outcome until checked.

> [!example]- Reasoning and worked example
>
> A release adds a column, backfills records and deploys D7. The worker crashes after the first two operations and before saving its local checkpoint. Inspect the migration history, verify the actual column definition and count unfinished rows. Resume the backfill only for eligible versions and confirm the target’s current digest before deploying.

> [!question]- Interviewer follow-ups
>
> **Is IF NOT EXISTS enough?** A same-named object can have the wrong type or constraints. Check the required postcondition.
>
> **What if the external API has no retry identity?** Query by a durable business reference or require reconciliation before repeating irreversible work.
>
> **How do you test the design?** Interrupt after each side effect and before its acknowledgement. Restart and assert one durable outcome.

> [!hint]- Quick revision
>
> Record intent, observe actual state and retry only the missing safe effect.
>
> **Search terms** · idempotency deployment retry migration checkpoint unknown result
>
> [Reference](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-005](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-005>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-048

How do you measure deployment performance without incentivizing unsafe releases?

*Rank 41 · Verification and recovery · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d measure delivery on one service over time. Track change lead time, deployment frequency and failed deployment recovery time alongside change failure rate and deployment rework rate. Agree on what counts as a production deployment, intervention and recovery. Use the results to investigate bottlenecks with the team and compare them with customer reliability and business outcomes.

> [!example]- Reasoning and worked example
>
> A service ships 40 times in a month. Four deployments require immediate intervention, giving a 10% change failure rate. Two of the 40 deployments are unplanned releases responding to production incidents, a 5% rework rate. Those categories answer different questions. Compare periods with similar traffic, deployment scope and measurement rules.

> [!question]- Interviewer follow-ups
>
> **What is the recovery clock?** Track the elapsed time to recover from a failed deployment requiring intervention. Define the observation that shows service has recovered.
>
> **Why avoid ranking individuals by deployment count?** Shipping involves shared work, and raw counts incentivize splitting changes for the metric.
>
> **What if frequency rises and customer reliability falls?** Investigate the release size, failure classes and missing gates before expanding automation.

> [!hint]- Quick revision
>
> Measure delivery and instability together. Define each denominator and the recovery event.
>
> **Search terms** · DORA metrics lead time change failure recovery rework rate
>
> [Reference](https://dora.dev/guides/dora-metrics/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-044](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-044>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-049

An urgent fix must ship while the main pipeline is failing. How do you handle the exception?

*Rank 49 · Verification and recovery · Trace · Hard*

> [!success]- Interview answer
>
> I’d establish what is failing in the pipeline and whether it invalidates the proposed fix. Start from the known deployed revision and isolate the smallest corrective change. Preserve trusted build inputs, critical tests, review and artifact identity. If a nonessential check is unavailable, use the team’s documented emergency process with explicit ownership, compensating evidence and a time limit. If artifact integrity cannot be established, prefer an existing safe mitigation.

> [!example]- Reasoning and worked example
>
> Production checkout is blocked by a configuration mistake while an unrelated documentation job fails. Restore the previously verified configuration through the approved release path if still compatible. For a required code correction, demonstrate the bug, test the fix and deploy to a limited cohort. Record the exact exception and rerun the missing check once repaired.

> [!question]- Interviewer follow-ups
>
> **What if the failure is in the payment regression suite?** Treat it as relevant until explained. Do not assume urgency makes the failed evidence dispensable.
>
> **How do you avoid losing the hotfix later?** Reconcile the change into the mainline and all supported release branches.
>
> **When is emergency work complete?** Confirm customer recovery, reconcile side effects, close the exception and restore normal release controls.

> [!hint]- Quick revision
>
> Classify the failed control, minimize change and preserve a traceable recovery path.
>
> **Search terms** · hotfix emergency release approval residual risk controls
>
> [Reference](https://sre.google/workbook/incident-response/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-014](<02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md#devops-014>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-050

A schema-incompatible checkout release is live and the previous binary cannot read new orders. How do you recover?

*Rank 50 · Verification and recovery · Design · Hard*

> [!success]- Interview answer
>
> I’d stop further rollout and identify the exact records, events and clients affected. Prevent additional incompatible writes where possible while keeping a compatible reader available. A previous binary that cannot parse current orders is unsafe as a blanket rollback. I’d ship a tested compatibility fix, reconcile uncertain payments and verify both old and new data before reopening traffic. Destructive schema cleanup waits until every supported reader is safe.

> [!example]- Reasoning and worked example
>
> ~~~text
> Stop expansion → limit new incompatible writes → retain readable state
> Compatible reader → reconcile provider outcomes → verify ledger and orders
> Controlled reopening → monitor pending age and duplicates → later cleanup
> ~~~
>
> Version A knows PAID and DECLINED. B writes PENDING after an uncertain provider response. Keep B’s compatible reader or patch A to preserve the pending state. For each unresolved attempt, reconcile using its original provider reference or operation ID. Record the verified payment outcome once. Confirm fulfillment only when the stock allocation and other order conditions also hold, or record one compensation intent when they cannot be met. Restore intake gradually and monitor pending age, duplicates and successful checkouts.

> [!question]- Interviewer follow-ups
>
> **Why not convert every pending record to declined?** A charge may already have succeeded. Reclassification could invite a duplicate charge and lose the original evidence.
>
> **How do you prove compatibility before recovery?** Replay records and queued events from both versions, verify state transitions and check conditional updates against duplicate callbacks.
>
> **What prevents recurrence?** Deploy tolerant readers before enabling new writers, rehearse rollback with new-format data and keep explicit gates before retiring old representations.

> [!hint]- Quick revision
>
> Preserve valid writes, restore interpretation, reconcile uncertain effects and only then widen exposure.
>
> **Search terms** · schema incompatible rollout fix forward recovery payment reconciliation
>
> [Reference](https://martinfowler.com/bliki/ParallelChange.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-032](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-032>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)
