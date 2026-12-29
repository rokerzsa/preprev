# Project Deep Dive and Resume Defence · Correctness and recovery

[Project Deep Dive and Resume Defence interview index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

[Rank 7 · PROJECT-026](#project-026) · [Rank 14 · PROJECT-027](#project-027) · [Rank 19 · PROJECT-028](#project-028) · [Rank 25 · PROJECT-029](#project-029) · [Rank 30 · PROJECT-030](#project-030) · [Rank 35 · PROJECT-031](#project-031) · [Rank 41 · PROJECT-032](#project-032) · [Rank 47 · PROJECT-033](#project-033)

## PROJECT-026

What was the hardest correctness problem you solved?

*Rank 7 · Correctness and recovery · Trace · Hard*

> [!success]- Interview answer · first response
>
> **Fictional answer** · Two simultaneous submissions could both see no job. I moved the decision into a unique tenant and request key constraint. The winning transaction stores the input fingerprint with the job. A losing request loads the committed winner, checks access and compares the fingerprint before returning its ID.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · State the invariant, run two operations through the vulnerable gap, then identify the enforcement point.
>
> **Worked example** · A and B both miss a lookup. A commits J1. B gets a uniqueness conflict, ends the failed transaction and reads J1 in a fresh transaction. Changed filters under the same key cause a conflict instead of silent reuse.

> [!question]- Interviewer follow-ups
>
> **What if A rolls back?** B may then insert and become the winner.
>
> **How long keep the key?** Cover the documented retry horizon and define expiry behavior.
>
> **Does this prevent duplicate uploads?** No. Worker publication needs its own guard.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Restrict “exactly once” to one durable job per scoped key within retention.
>
> **Private recall** · Invariant ___, interleaving ___, failing assertion ___.
>
> **Search terms** · race, unique constraint, idempotency
>
> [Reference](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-043](<06 - Project Deep Dive and Resume Defence Resume evidence.md#project-043>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-027

Where did you enforce tenant isolation and how did you prove it?

*Rank 14 · Correctness and recovery · Design · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I derived the active tenant from verified membership and scoped job reads to that tenant and the user’s permissions. The download handler repeated authorization before streaming bytes. I wrote negative tests using a real ID from a second tenant.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Name the protected resource, enforcement point and a valid identity that should fail.
>
> **Worked example** · Create J2 as tenant B. Sign in as A and request status and download for J2. Both paths return the agreed generic missing response with no filename or redirect. B still receives its own file.

> [!question]- Interviewer follow-ups
>
> **Why test with a known ID?** Random IDs can pass because nothing exists.
>
> **What about caches?** Exclude private downloads from shared caches and test alternating tenants.
>
> **Who reviewed it?** The security reviewer challenged the download path and I added that case.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “secure because IDs are random” with explicit authorization checks.
>
> **Private recall** · Object ___, allowed principal ___, forbidden principal ___, leakage check ___.
>
> **Search terms** · tenant isolation, authorization, negative tests
>
> [Reference](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-003](<01 - Project Deep Dive and Resume Defence Story and scope.md#project-003>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-028

What happens if a worker dies after uploading a file but before recording success?

*Rank 19 · Correctness and recovery · Trace · Hard*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I designed publication around an attempt-specific private object and a conditional job update. A dead worker can leave unused bytes. After lease expiry a new worker may regenerate the file, but only the current attempt can publish its reference.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Separate physical writes from visible effects. Walk through a stale worker returning late.
>
> **Worked example** · Attempt 7 uploads A and pauses. Attempt 8 acquires a fresh token and publishes B. Attempt 7 resumes and its update requiring token 7 and running state touches zero rows. Readers resolve only B.

> [!question]- Interviewer follow-ups
>
> **Why separate object names?** A stale writer must never overwrite B.
>
> **Who removes A?** A sweeper checks active attempts and published references after a grace period before deleting abandoned objects.
>
> **How did you test it?** Pause the first worker after upload, expire its lease and resume it after the second commit.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “generated once” with a single committed publication and possible duplicate effort.
>
> **Private recall** · Stale token ___, winning write ___, cleanup proof ___.
>
> **Search terms** · lease, fencing, orphan object
>
> [Reference](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-026](<04 - Project Deep Dive and Resume Defence Correctness and recovery.md#project-026>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-029

How did you keep results consistent while the underlying records changed?

*Rank 25 · Correctness and recovery · Design · Hard*

> [!success]- Interview answer · first response
>
> **Fictional answer** · Our finance report promised a consistent view beginning at the first report query. I read related tables in one read-only repeatable-read transaction on PostgreSQL and recorded when the snapshot was established. The queue submission and the SQL BEGIN time could be earlier. We limited job size because long snapshots increase database pressure.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Define what time the result represents. Test a change between page reads and state the operational cost.
>
> **Worked example** · Read a balance, commit a transfer on a second connection, then read its ledger entries in the original snapshot. Both report sections should reflect the earlier view. A fresh report should include the transfer.

> [!question]- Interviewer follow-ups
>
> **Does submission time count?** No. A queued job may start later, so we display the generation boundary.
>
> **Can a retry reuse a lost snapshot?** A fresh transaction needs a new boundary unless we persisted the input version.
>
> **What about very large reports?** I would evaluate a versioned reporting dataset to avoid holding a long transaction.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “always current” with consistent as of the defined snapshot.
>
> **Private recall** · Consistency promise ___, racing update ___, restart rule ___.
>
> **Search terms** · snapshot, isolation, repeatable read
>
> [Reference](https://www.postgresql.org/docs/current/transaction-iso.html) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-028](<04 - Project Deep Dive and Resume Defence Correctness and recovery.md#project-028>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-030

How did you prevent a slow dependency from making the whole system unavailable?

*Rank 30 · Correctness and recovery · Diagnose · Hard*

> [!success]- Interview answer · first response
>
> **Fictional answer** · Our receipt service waited on a slow enrichment API. I isolated enrichment in a bounded pool, gave it a deadline within the overall request budget and returned a receipt without optional details on timeout. Required validation stayed on the critical path.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Name the scarce resource, bound how long it can be held and define an acceptable degraded outcome.
>
> **Worked example** · At 40 calls per second and five seconds of waiting, roughly 200 calls can be outstanding. With 20 enrichment slots and bounded admission, excess work skips enrichment. We tested that basic receipts still succeeded while the dependency stalled.

> [!question]- Interviewer follow-ups
>
> **What if cancellation fails?** Enforce transport timeouts and monitor actual occupied slots.
>
> **Would you retry immediately?** No. Extra load would deepen the stall and spend the caller’s remaining budget.
>
> **How did you test recovery?** Restore the dependency and verify slots free up and details return without a restart.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “timeouts solved overload” with bounded concurrency plus the fallback behavior.
>
> **Private recall** · Scarce resource ___, deadline ___, optional work ___, recovery test ___.
>
> **Search terms** · bulkhead, deadline, graceful degradation
>
> [Reference](https://sre.google/sre-book/addressing-cascading-failures/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-011](<02 - Project Deep Dive and Resume Defence Measurement and impact.md#project-011>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-031

How did you handle cancellation racing with completion?

*Rank 35 · Correctness and recovery · Trace · Hard*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I made cancellation and publication compete for the same running job state. A committed cancellation prevents publication. If publication wins, cancellation reports that completion already happened. We treated deletion as a separate operation.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Define a single winner, the losing caller’s response and cleanup of work already performed.
>
> **Worked example** · The worker uploads a private file. Cancel changes running to cancelled. The worker’s conditional transition to ready affects zero rows, so no link appears and the unused file enters cleanup. Reverse the commit order and the file stays ready.

> [!question]- Interviewer follow-ups
>
> **Does cancel stop CPU immediately?** No. Cooperative checks save work while the final write protects visibility.
>
> **What if cancel is repeated?** Return the current cancelled state idempotently.
>
> **How test both orders?** Use barriers around the final writes and assert one terminal state and the corresponding download behavior.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “cancel stops everything” with the exact visibility guarantee.
>
> **Private recall** · Competing transitions ___, winning condition ___, losing response ___.
>
> **Search terms** · cancellation, state machine, race
>
> [Reference](https://www.postgresql.org/docs/current/explicit-locking.html) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-028](<04 - Project Deep Dive and Resume Defence Correctness and recovery.md#project-028>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-032

How did you handle sensitive information after a user lost access?

*Rank 41 · Correctness and recovery · Design · Hard*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I treated a queued report as a request subject to current permissions. We rechecked access before generation and again at the authenticated download endpoint. Private files had a retention limit. Removing access blocked new downloads even before cleanup finished.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Trace revocation across submission, execution, retrieval and prior disclosure. State the limit of control.
>
> **Worked example** · A user submits at 09:00 and loses access at 09:05. A 09:10 worker refuses generation. If generation already finished, a fresh request through the proxy still fails authorization. We also test previously issued access paths.

> [!question]- Interviewer follow-ups
>
> **What about an existing direct URL?** A separately valid bearer link may remain usable. We avoided handing those out for this flow.
>
> **Can you recall downloaded copies?** No. I can restrict future server access and follow the data handling process.
>
> **What did you log?** A scoped audit identifier and decision without report contents.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “revocation deletes all copies” with the controlled server-side behavior.
>
> **Private recall** · Revocation source ___, enforcement points ___, residual exposure ___.
>
> **Search terms** · revocation, privacy, retention
>
> [Reference](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-027](<04 - Project Deep Dive and Resume Defence Correctness and recovery.md#project-027>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-033

How did you reconcile work when two systems disagreed about the outcome?

*Rank 47 · Correctness and recovery · Diagnose · Hard*

> [!success]- Interview answer · first response
>
> **Fictional answer** · Our local order stayed pending after the payment provider recorded a capture. I queried the provider using the original operation reference and checked amount, currency and account. Once verified, I applied the missing local transition through our audited reconciliation path.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Name the authority for each fact. Distinguish repairing a record from repeating an external side effect.
>
> **Worked example** · Order A expects 50 USD. The provider shows capture C for that order and amount. Record C once and update the payment state transactionally. Create a fulfillment intent only after the necessary allocation is confirmed. A later callback for C finds the recorded capture and any existing intent.

> [!question]- Interviewer follow-ups
>
> **What if the amounts differ?** Quarantine the case for review without automatically marking paid.
>
> **What if the provider is unavailable?** Keep the state unresolved and retry the inquiry within a bounded schedule.
>
> **How verify repair?** Check the ledger, order and single fulfillment intent against C.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “retried payment” with verification and local state repair.
>
> **Private recall** · Authority ___, correlation key ___, mismatch rule ___, replay guard ___.
>
> **Search terms** · reconciliation, idempotency, payment
>
> [Reference](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-040](<05 - Project Deep Dive and Resume Defence Delivery and operations.md#project-040>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)
