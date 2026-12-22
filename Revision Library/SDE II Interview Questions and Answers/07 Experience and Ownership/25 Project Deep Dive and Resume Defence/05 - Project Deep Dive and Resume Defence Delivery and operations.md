# Project Deep Dive and Resume Defence · Delivery and operations

[Project Deep Dive and Resume Defence interview index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

[Rank 10 · PROJECT-034](#project-034) · [Rank 13 · PROJECT-035](#project-035) · [Rank 17 · PROJECT-036](#project-036) · [Rank 22 · PROJECT-037](#project-037) · [Rank 27 · PROJECT-038](#project-038) · [Rank 34 · PROJECT-039](#project-039) · [Rank 39 · PROJECT-040](#project-040) · [Rank 45 · PROJECT-041](#project-041) · [Rank 49 · PROJECT-042](#project-042)

## PROJECT-034

How did you test the change that worried you most?

*Rank 10 · Delivery and operations · Explain · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I worried about losing the response after a successful commit. I added a test hook immediately after commit, closed the connection there and retried through the real API with the same key. I checked that the retry returned the persisted ID and one work record existed.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Choose a failure boundary, make the ordering deterministic and state the success oracle.
>
> **Worked example** · The harness waits for the commit signal before disconnecting. A separate connection reads J8. The retry must resolve to J8. Running the same harness without key handling creates J9 and exposes the defect.

> [!question]- Interviewer follow-ups
>
> **Why a real database?** A mock would skip transaction visibility and constraint behavior.
>
> **What negative case?** Reuse the key with changed filters and expect a conflict.
>
> **How did you avoid flaky timing?** A latch controls the failure point with a bounded wait.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “fully tested” with the exact crash window covered.
>
> **Private recall** · Failure point ___, synchronization ___, independent assertion ___.
>
> **Search terms** · integration test, lost response, fault injection
>
> [Reference](https://martinfowler.com/articles/practical-test-pyramid.html) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-026](<04 - Project Deep Dive and Resume Defence Correctness and recovery.md#project-026>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-035

How did you release safely and who could stop the rollout?

*Rank 13 · Delivery and operations · Trace · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I enabled the new path for internal accounts and then a small customer cohort. The on-call lead could disable new submissions. I tracked ready files against accepted jobs by cohort and kept workers running for accepted IDs during rollback.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Explain exposure, stop criteria, authority and how in-flight work survives.
>
> **Worked example** · We agreed to pause if any file appeared under the wrong account or if more than two of 100 eligible jobs missed ten minutes. Three late jobs in the first mature cohort would stop expansion even with healthy HTTP responses.

> [!question]- Interviewer follow-ups
>
> **Why wait ten minutes?** Younger jobs have not had the full completion window.
>
> **What if traffic is tiny?** Keep the cohort small longer and run controlled probes.
>
> **How verify rollback?** Confirm new routing and reconcile outstanding IDs to terminal states.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “instant rollback” with separate routing and draining steps.
>
> **Private recall** · Exposure ___, threshold ___, stop owner ___, drain check ___.
>
> **Search terms** · canary, rollout, rollback
>
> [Reference](https://sre.google/workbook/canarying-releases/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-034](<05 - Project Deep Dive and Resume Defence Delivery and operations.md#project-034>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-036

Tell me about a production failure your change contributed to.

*Rank 17 · Delivery and operations · Diagnose · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I shipped a polling change that removed backoff after a failed status call. During a brief outage those retries kept the service overloaded. I flagged my change to the incident lead and disabled aggressive polling. We checked recovery from the client and restored the previous retry policy.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Give a timeline, your causal contribution and a separate recovery signal.
>
> **Worked example** · At 10:04 status errors began. By 10:06 repeated calls per session had tripled. We disabled the change at 10:08. At 10:15 both attempts per session and successful status views returned to baseline.

> [!question]- Interviewer follow-ups
>
> **Did you cause the outage?** My change amplified it. We had separate evidence for the initial dependency failure.
>
> **How reproduce it?** Return errors for a minute and inspect attempt schedules across clients.
>
> **What changed later?** I added capped backoff with jitter and a retry budget test.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “fixed the outage” with the amplification mechanism and mitigation I owned.
>
> **Private recall** · First symptom ___, my contribution ___, action ___, recovery ___.
>
> **Search terms** · incident, retry storm, mitigation
>
> [Reference](https://sre.google/sre-book/addressing-cascading-failures/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-035](<05 - Project Deep Dive and Resume Defence Delivery and operations.md#project-035>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-037

How could you roll back while old and new versions shared data?

*Rank 22 · Delivery and operations · Design · Hard*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I separated schema expansion from changing readers. We kept the old field readable while new writers populated both representations. Before switching reads I reconciled old-only writes and checked fallback behavior. We left removal for a separate release.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Identify which binary can read each representation and where rollback becomes lossy.
>
> **Worked example** · Version one writes a legacy status after backfill. Version two must still derive the correct value from it. During overlap we kept the legacy status authoritative and blocked new states that could not map back.

> [!question]- Interviewer follow-ups
>
> **Why did backfill need another check?** Old writers could change rows after the first pass.
>
> **What did rollback do?** Route reads to the legacy path while both fields remained usable.
>
> **When was rollback unsafe?** After accepting values the old binary could not interpret.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “schema rollback is trivial” with the last backward-compatible release.
>
> **Private recall** · Old writer ___, authority during overlap ___, irreversible step ___.
>
> **Search terms** · expand contract, compatibility, rollback
>
> [Reference](https://martinfowler.com/bliki/ParallelChange.html) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-044](<06 - Project Deep Dive and Resume Defence Resume evidence.md#project-044>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-038

What would wake you up at night for this service?

*Rank 27 · Delivery and operations · Diagnose · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I would page on sustained failure to produce usable files within our promised window when a responder can intervene. Queue length alone gets a dashboard. The runbook starts with affected tenants, oldest eligible jobs and a check of worker progress.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Tie the page to customer harm, an actionable response and a recovery condition.
>
> **Worked example** · A backlog of 500 short jobs may clear in a minute. Three stalled payroll reports near cutoff can justify intervention. Inspect deadline misses and worker progress before increasing concurrency against a failing dependency.

> [!question]- Interviewer follow-ups
>
> **What about no traffic?** A controlled synthetic job can detect a broken path without customer volume.
>
> **Who responds?** The service on-call checks the runbook and escalates storage failures to its owner.
>
> **When clear?** New jobs meet the target and previously stuck work has been reconciled.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “page at high CPU” with the symptom and action that justify waking someone.
>
> **Private recall** · Promise ___, page condition ___, first action ___, clear signal ___.
>
> **Search terms** · SLO, alerting, runbook
>
> [Reference](https://sre.google/workbook/alerting-on-slos/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-036](<05 - Project Deep Dive and Resume Defence Delivery and operations.md#project-036>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-039

What did you hand over so someone else could operate the system?

*Rank 34 · Delivery and operations · Explain · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I handed over a symptom-based runbook, ownership contacts and a safe replay procedure. Then a teammate handled a staged stuck job while I stayed silent. They found a missing permission and an ambiguous instruction, which I fixed before rotation.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Demonstrate transfer by an independent action and a concrete revision to the handoff.
>
> **Worked example** · The first drill said “retry the job.” The responder could not tell whether a file had already been published. I added a read-only state check, a stop condition and an escalation path for contradictory evidence.

> [!question]- Interviewer follow-ups
>
> **What could they do alone?** Inspect state and invoke approved recovery for an unclaimed failed job.
>
> **What stayed restricted?** Destructive repairs required the designated service owner.
>
> **How did you verify the update?** A second responder completed the drill without prompting.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “wrote documentation” with what another person could safely accomplish.
>
> **Private recall** · Operator ___, drill ___, blocked step ___, retest ___.
>
> **Search terms** · handoff, operational readiness, drill
>
> [Reference](https://sre.google/workbook/incident-response/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-038](<05 - Project Deep Dive and Resume Defence Delivery and operations.md#project-038>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-040

How did you detect a silent data error when all requests returned success?

*Rank 39 · Delivery and operations · Diagnose · Hard*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I compared settlement exports to an independent ledger aggregation at the same cutoff. Every request had returned success, but a join repeated line items for accounts with multiple labels. I paused distribution and added reconciliation by account and currency.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Choose an independent oracle, align the comparison boundary and show a defect that transport metrics miss.
>
> **Worked example** · An invoice worth 80 with two labels became two rows totaling 160. A ledger sum of 80 exposed the duplicate. I aggregated at invoice grain before attaching labels and verified the output on multi-label fixtures.

> [!question]- Interviewer follow-ups
>
> **Why check per account?** Opposing errors can cancel in a global total.
>
> **What about late arrivals?** Use the same ledger watermark and isolate incomplete intervals.
>
> **How did you handle past reports?** Identify affected report versions and coordinate corrected delivery with operations.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “all reports succeeded” with transport status and separate data validation.
>
> **Private recall** · Independent source ___, grain ___, cutoff ___, repair ___ .
>
> **Search terms** · reconciliation, data quality, silent failure
>
> [Reference](https://martinfowler.com/articles/practical-test-pyramid.html) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-029](<04 - Project Deep Dive and Resume Defence Correctness and recovery.md#project-029>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-041

What technical debt did you accept and how did you keep it visible?

*Rank 45 · Delivery and operations · Evaluate · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I accepted a manual reconciliation step during a limited pilot. I documented the operator, time spent and errors, opened a follow-up with the team lead and tied general availability to passing an automated comparison.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Make the debt observable, owned and bounded by a decision point.
>
> **Worked example** · Five accounts at six minutes each took half an hour per run. At 50 accounts that becomes five hours. We used that estimate to schedule automation before expanding the pilot and kept the manual output as an oracle.

> [!question]- Interviewer follow-ups
>
> **What if the owner leaves?** The team backlog and release checklist both contain the gate.
>
> **How prove repayment?** Compare automated and manual results on seeded mismatches and normal cases.
>
> **What could never be deferred?** A required access check had to work before the first pilot.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “we would clean it up later” with an owner, trigger and acceptance test.
>
> **Private recall** · Debt ___, carrying cost ___, owner ___, exit criterion ___.
>
> **Search terms** · technical debt, pilot, quality gate
>
> [Reference](https://martinfowler.com/articles/practical-test-pyramid.html) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-022](<03 - Project Deep Dive and Resume Defence Architecture and tradeoffs.md#project-022>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-042

If the infrastructure budget were halved, what would you cut first?

*Rank 49 · Delivery and operations · Design · Hard*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I would rank costs by avoidable spend and user consequences. In our example the monthly budget falls from $10,000 to $5,000. I would first remove idle test capacity and shorten optional diagnostic retention within approved limits. I would quantify the remaining gap before committing.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Calculate savings against the target, protect recovery and retention requirements and identify the business decision left over.
>
> **Worked example** · Idle capacity saves $2,000 and optional logs save $800. Spend remains $7,200, leaving $2,200 to find. I would price delayed noncritical jobs and present the effect on turnaround instead of silently cutting redundancy.

> [!question]- Interviewer follow-ups
>
> **How validate the estimate?** Compare normalized billing after a pilot and check commitments that might block savings.
>
> **What must stay?** Required audit retention, restore capability and agreed availability.
>
> **What if safe changes fall short?** Ask the service owner to decide scope or timeline with quantified options.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “we can halve costs” with verified savings and the outstanding shortfall.
>
> **Private recall** · Target ___, avoidable spend ___, protected constraint ___, gap ___.
>
> **Search terms** · budget, savings, constraints
>
> [Reference](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-014](<02 - Project Deep Dive and Resume Defence Measurement and impact.md#project-014>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)
