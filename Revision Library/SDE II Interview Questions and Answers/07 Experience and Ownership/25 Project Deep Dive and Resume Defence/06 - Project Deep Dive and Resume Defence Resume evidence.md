# Project Deep Dive and Resume Defence · Resume evidence

[Project Deep Dive and Resume Defence interview index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

[Rank 6 · PROJECT-043](#project-043) · [Rank 15 · PROJECT-044](#project-044) · [Rank 24 · PROJECT-045](#project-045) · [Rank 31 · PROJECT-046](#project-046) · [Rank 37 · PROJECT-047](#project-047) · [Rank 42 · PROJECT-048](#project-048) · [Rank 48 · PROJECT-049](#project-049) · [Rank 50 · PROJECT-050](#project-050)

## PROJECT-043

Pick the strongest bullet on your resume. How would I verify it?

*Rank 6 · Resume evidence · Evaluate · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · My bullet says I added retry protection to invoice submission and reproduced zero duplicate invoices in 500 paired retry tests. The change review shows my key handling. The fixture and database assertions establish the count. I would describe those artifacts without sharing employer files.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Break the bullet into a verb, a population and an observable outcome. Give each a verification path.
>
> **Worked example** · 500 distinct intents each send twice. Check 1,000 responses against 500 canonical invoices and require both responses for each intent to identify the same invoice. Total count alone could hide one missing and one extra.

> [!question]- Interviewer follow-ups
>
> **Did the test fail before?** A synchronized pair produced two rows on the previous build.
>
> **What about production?** I have test evidence only.
>
> **Who designed the workload?** QA supplied the cases and I wrote the concurrency harness.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Change “eliminated duplicate billing” to the tested invariant and run size.
>
> **Private recall** · Claim ___, evidence for verb ___, evidence for number ___.
>
> **Search terms** · resume defence, verification, duplicates
>
> [Reference](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-026](<04 - Project Deep Dive and Resume Defence Correctness and recovery.md#project-026>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-044

Your resume says you led the migration. Who made the final decision?

*Rank 15 · Resume evidence · Explain · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I led the client migration workstream. I inventoried callers, proposed a compatibility window and coordinated pilot signoffs. The architecture lead chose the transition strategy and the service owner authorized retirement. I owned evidence for the go or hold recommendation.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Distinguish coordinating execution from approval. Show an instance when your recommendation mattered.
>
> **Worked example** · Our inventory said four clients were ready. Logs showed a fifth caller still using the old route. I requested a delay, found the batch owner and scheduled another observation window before seeking approval.

> [!question]- Interviewer follow-ups
>
> **Who could overrule you?** The service owner could accept the remaining risk.
>
> **What did you implement?** I added route counters and the compatibility adapter.
>
> **What would a peer confirm?** I kept the migration ledger and escalated the missing caller.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Change “led the platform migration” to “coordinated client transition and built the adapter.”
>
> **Private recall** · Workstream ___, decision rights ___, recommendation ___, approver ___.
>
> **Search terms** · leadership, migration, decision rights
>
> [Reference](https://martinfowler.com/bliki/ParallelChange.html) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-002](<01 - Project Deep Dive and Resume Defence Story and scope.md#project-002>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-045

Your bullet claims end-to-end ownership. Where did your responsibility stop?

*Rank 24 · Resume evidence · Evaluate · Easy*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I owned the password reset journey from request through verification in our service. Messaging owned email delivery. I agreed on the event contract and traced failed handoffs with them. I could fix missing enqueue records but needed their team to investigate provider rejections.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Draw a boundary while explaining who follows the user outcome across it.
>
> **Worked example** · A user sees a confirmation and receives nothing. I trace the opaque correlation ID to the accepted handoff and open an investigation with messaging. I retain the support case until the user can retry successfully.

> [!question]- Interviewer follow-ups
>
> **Did you own the provider SLA?** Messaging negotiated that agreement.
>
> **What was your test?** Our integration suite checked that the event matched their consumer contract.
>
> **Would you still say end to end?** I would specify journey coordination and name the services I implemented.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “owned email delivery” with coordination plus the precise implementation scope.
>
> **Private recall** · Boundary ___, handoff evidence ___, escalation owner ___, closure check ___.
>
> **Search terms** · end-to-end, dependencies, accountability
>
> [Reference](https://docs.pact.io/getting_started/what_is_pact_good_for) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-002](<01 - Project Deep Dive and Resume Defence Story and scope.md#project-002>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-046

Can you reconstruct a consequential code change without showing company code?

*Rank 31 · Resume evidence · Explain · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I can recreate the race with an invented order. The old code read a ready order and later granted dispatch unconditionally. I changed that write to require the same ready state and version. The winning transition records a dispatch intent, while a failed match forces a reread before reporting an outcome.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Reduce company code to one state transition. Show the old failing schedule and the new observable result.
>
> **Worked example** · A toy guarded update sets state to dispatch_pending and increments the version only where id = 7, state = ready and version = 3. Cancellation wins and advances version to 4. Dispatch updates zero rows, so it creates no intent. Record shipped only after the carrier confirms dispatch.

> [!question]- Interviewer follow-ups
>
> **Why a version as well?** A return to pending could otherwise fool a stale reader.
>
> **What proves the fix?** A two-connection test forces cancel between the read and write and asserts no dispatch record.
>
> **What about the external carrier?** A committed dispatch intent still needs safe delivery and deduplication.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “made shipping atomic” with the local transition protected by the condition.
>
> **Private recall** · Toy entity ___, precondition ___, losing result ___, side effect ___.
>
> **Search terms** · code walkthrough, optimistic concurrency, SQL
>
> [Reference](https://www.postgresql.org/docs/current/transaction-iso.html) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-026](<04 - Project Deep Dive and Resume Defence Correctness and recovery.md#project-026>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-047

You list five technologies here. Which one can you defend in depth?

*Rank 37 · Resume evidence · Evaluate · Easy*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I would pick PostgreSQL. I owned a slow tenant history query, captured its plan and tested a composite index. Kafka was downstream and another team operated it. I can explain the event contract but would avoid claiming broker tuning experience.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Choose one tool and move from vocabulary to a decision, observable evidence and an explicit limit.
>
> **Worked example** · The query filtered by account and sorted by time. I compared the actual row counts and sort step before and after indexing, then measured insert overhead. That gives an interviewer a specific mechanism to probe.
>
> [Walk through choosing indexes for a workload](<../../../SQL and PostgreSQL Engineering/02 Operating a Growing Database/02.03 - SQL and PostgreSQL Engineering - Choosing Indexes for a Workload.md>)

> [!question]- Interviewer follow-ups
>
> **What if the planner ignores it?** Check selectivity, table size and statistics before forcing anything.
>
> **What did you do with Kafka?** Verified event fields and handled duplicate deliveries in our consumer.
>
> **How would you edit the skills line?** Group hands-on database tuning separately from integration exposure.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “expert across the stack” with one defensible contribution per listed tool.
>
> **Private recall** · Tool ___, operation ___, evidence ___, boundary of expertise ___.
>
> **Search terms** · skills, PostgreSQL, technical depth
>
> [Reference](https://www.postgresql.org/docs/current/monitoring-stats.html) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-020](<03 - Project Deep Dive and Resume Defence Architecture and tradeoffs.md#project-020>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-048

How do you defend scale when exact customer numbers are confidential?

*Rank 42 · Resume evidence · Explain · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I would first check what I can disclose. If even ranges are restricted, I explain how we measured load and use a clearly invented workload to demonstrate the bottleneck. I keep customer names, raw logs and internal thresholds private.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Show measurement literacy while keeping synthetic arithmetic separate from real organizational claims.
>
> **Worked example** · For a hypothetical 600 calls over one minute, the mean is ten per second. A concentrated burst might dominate queueing. I explain how second-level counters and queue age distinguish those cases without implying our actual volume.

> [!question]- Interviewer follow-ups
>
> **Can you give a rough multiple?** Only if permitted and unlikely to identify a customer.
>
> **What evidence can you discuss?** The measurement method and a sanitized design decision within disclosure limits.
>
> **What if pressed for a dashboard?** I can sketch a fictional chart with invented axes and values.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “millions of users” with an authorized statement or an explicit hypothetical.
>
> **Private recall** · Permitted scope ___, safe method ___, synthetic example ___.
>
> **Search terms** · confidentiality, scale, disclosure
>
> [Reference](https://sre.google/sre-book/monitoring-distributed-systems/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-010](<02 - Project Deep Dive and Resume Defence Measurement and impact.md#project-010>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-049

What would you remove from your resume after a skeptical technical review?

*Rank 48 · Resume evidence · Evaluate · Easy*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I would remove “achieved zero downtime across all regions.” I owned the deployment checks for one service and had synthetic probe data from two locations. I can defend adding a release gate that stopped a bad rollout during the pilot.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Find the unsupported universal claim and preserve the strongest verifiable action.
>
> **Worked example** · One successful probe per minute leaves gaps and covers only the tested path. A release log showing that my gate stopped promotion after a failed probe supports a narrower and still useful bullet.

> [!question]- Interviewer follow-ups
>
> **Would you drop every number?** No. Two probe locations are a defensible scope if disclosure is allowed.
>
> **Can you claim an outage prevented?** I can show a stopped deployment. Its counterfactual impact is uncertain.
>
> **What would stronger evidence require?** Defined availability indicators, coverage across regions and a stated observation period.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “zero downtime” with “implemented a promotion gate and verified it on a failed pilot.”
>
> **Private recall** · Unsupported phrase ___, surviving evidence ___, revised bullet ___.
>
> **Search terms** · resume editing, availability, evidence
>
> [Reference](https://sre.google/workbook/canarying-releases/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-043](<06 - Project Deep Dive and Resume Defence Resume evidence.md#project-043>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-050

How would you close a deep dive if a key result was never measured?

*Rank 50 · Resume evidence · Explain · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I would close by separating delivery from outcome. I shipped resumable uploads and verified recovery after a connection drop. We never measured whether more users completed uploads. I should have specified the completion event during design and checked it before rollout.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · End with what is known, what remains unknown and the smallest credible way to close the gap.
>
> **Worked example** · An interrupted upload resumes at the saved offset and produces the expected checksum. That proves a recovery path. To measure adoption, follow eligible upload starts through verified completion within a day, grouped by connection quality and client version.

> [!question]- Interviewer follow-ups
>
> **Can support comments fill the gap?** They suggest hypotheses but lack a denominator.
>
> **Would you reconstruct history?** Only if earlier records reliably capture starts and completions with comparable definitions.
>
> **What changed in your practice?** I now put the outcome event and its verification in the release checklist.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “improved retention” with the demonstrated recovery behavior and missing measurement.
>
> **Private recall** · Verified result ___, unanswered outcome ___, new practice ___.
>
> **Search terms** · closing answer, measurement gap, reflection
>
> [Reference](https://sre.google/sre-book/monitoring-distributed-systems/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-013](<02 - Project Deep Dive and Resume Defence Measurement and impact.md#project-013>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)
