# Engineering Ownership and Behavioral Interviews · Accountability and incidents

[Engineering Ownership and Behavioral Interviews interview index](<00 - Engineering Ownership and Behavioral Interviews Interview Index.md>)

[Rank 3 · OWN-018](#own-018) · [Rank 5 · OWN-019](#own-019) · [Rank 15 · OWN-020](#own-020) · [Rank 18 · OWN-021](#own-021) · [Rank 25 · OWN-022](#own-022) · [Rank 31 · OWN-023](#own-023) · [Rank 37 · OWN-024](#own-024) · [Rank 43 · OWN-025](#own-025)

## OWN-018

What mistake of yours affected users and when did you disclose it?

*Rank 3 · Accountability and incidents · Explain · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I set a cleanup job to use creation time instead of last activity. It archived active drafts. When support reported missing work, I checked the audit trail, stopped the job and told on-call and product immediately that my predicate was implicated. I helped restore the affected drafts and added a preview check before reactivation.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Own the decision and the harm. Explain disclosure timing, repair, verification and a changed safeguard.
>
> **Worked example** · We identified 12 archived drafts with recent edits. I compared versions before restoring so we would not overwrite newer work. Support confirmed the affected users could reopen their drafts. A later preview caught another boundary mistake.

> [!question]- Interviewer follow-ups
>
> **Why did review miss it?** My test fixtures gave creation and activity the same timestamp.
>
> **What did you tell users?** Support shared the affected window and recovery steps while I verified the list.
>
> **What changed in your practice?** I now include examples where similar timestamps lead to opposite decisions.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “a cleanup bug happened” with the predicate I chose and its consequence.
>
> **Private recall** · My action ___, disclosure point ___, repair evidence ___, later prevention ___.
>
> **Search terms** · mistake, accountability, restoration
>
> [Reference](https://sre.google/sre-book/postmortem-culture/) · [Behavioral story bank](<../../../Interview Preparation/01.01 - Interview Preparation - Behavioral Story Bank.md>)
>
> [Related question OWN-019](<03 - Engineering Ownership and Behavioral Interviews Accountability and incidents.md#own-019>) · [Return to ranked index](<00 - Engineering Ownership and Behavioral Interviews Interview Index.md>)

## OWN-019

Walk me through an incident you personally handled under pressure.

*Rank 5 · Accountability and incidents · Trace · Hard*

> [!success]- Interview answer · first response
>
> **Fictional answer** · During checkout failures I was the application responder. I first suspected a release, but unchanged instances also failed and traces showed waits for database connections. I recommended pausing a competing batch job. The incident lead approved it, I paused the job and we verified checkout recovery before resuming it at lower concurrency.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Sequence impact, role, first hypothesis, disproof, mitigation and recovery. Separate probable cause from proof.
>
> **Worked example** · At 14:05 I reported failing checkout attempts. By 14:10 connection waits had fallen after the pause. We watched successful purchases and latency for another 15 minutes and reconciled uncertain orders before closing the customer update.

> [!question]- Interviewer follow-ups
>
> **Who communicated externally?** The incident lead coordinated support updates using the impact numbers I supplied.
>
> **What was the mitigation risk?** Pausing the batch delayed reconciliation. We confirmed it could resume from a checkpoint.
>
> **What prevented a repeat?** I added a batch concurrency cap and replayed checkout traffic alongside it.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “I single-handedly fixed the database” with the role, approved intervention and observed recovery.
>
> **Private recall** · Role ___, wrong hypothesis ___, disproof ___, recovery signal ___.
>
> **Search terms** · incident, mitigation, communication
>
> [Reference](https://sre.google/workbook/incident-response/) · [Behavioral story bank](<../../../Interview Preparation/01.01 - Interview Preparation - Behavioral Story Bank.md>)
>
> [Related question OWN-018](<03 - Engineering Ownership and Behavioral Interviews Accountability and incidents.md#own-018>) · [Return to ranked index](<00 - Engineering Ownership and Behavioral Interviews Interview Index.md>)

## OWN-020

When did you disagree with a decision and still make it succeed?

*Rank 15 · Accountability and incidents · Explain · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I favored waiting for a common reporting API. The team chose a temporary adapter to meet a partner cutoff. I recorded the duplication risk, accepted the owner’s decision and volunteered to build the adapter behind a narrow interface. I also scheduled its removal review.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Distinguish a reasonable losing position from a safety objection. Demonstrate active support after the decision.
>
> **Worked example** · The adapter translated two partner fields and passed shared contract tests. When the common API became available we ran both implementations against the same fixtures and retired the adapter after parity.

> [!question]- Interviewer follow-ups
>
> **Why did you disagree?** Supporting two mappings could create inconsistent reports.
>
> **Why commit anyway?** The interface contained the risk and the deadline had real customer consequences.
>
> **When would you reopen it?** A mismatch in financial totals would invalidate the agreed safety condition.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “I just did what I was told” with the concrete work that made the decision viable.
>
> **Private recall** · Dissent ___, decision owner ___, contribution afterward ___, reopen condition ___.
>
> **Search terms** · disagree and commit, execution, risk
>
> [Reference](https://martinfowler.com/bliki/BranchByAbstraction.html) · [Behavioral story bank](<../../../Interview Preparation/01.01 - Interview Preparation - Behavioral Story Bank.md>)
>
> [Related question OWN-010](<02 - Engineering Ownership and Behavioral Interviews Disagreement and influence.md#own-010>) · [Return to ranked index](<00 - Engineering Ownership and Behavioral Interviews Interview Index.md>)

## OWN-021

How did you communicate during an outage before the cause was clear?

*Rank 18 · Accountability and incidents · Trace · Hard*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I owned internal updates during a checkout incident. I reported the affected path, observed failure window and current mitigation. I marked the database explanation as unconfirmed and gave a time for the next update. Support used the approved customer summary while responders investigated.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Separate observation, hypothesis, action and update cadence. Avoid speculative recovery promises.
>
> **Worked example** · At 09:20 I wrote that some card checkouts had failed since 09:12, the team was shifting traffic and the next update would arrive by 09:35. At 09:35 I reported partial recovery and the remaining region under investigation.

> [!question]- Interviewer follow-ups
>
> **What if nothing changed?** I would confirm ongoing impact, current work and the next checkpoint.
>
> **When did you call it resolved?** After checkout success recovered and uncertain payment attempts had an owner and a reconciliation plan.
>
> **How did you correct an earlier guess?** I updated the same incident thread and explicitly withdrew the unsupported explanation.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “fixed soon” with verified impact and a time for more information.
>
> **Private recall** · Audience ___, known impact ___, unknown ___, next update ___.
>
> **Search terms** · incident communication, uncertainty, updates
>
> [Reference](https://sre.google/workbook/incident-response/) · [Behavioral story bank](<../../../Interview Preparation/01.01 - Interview Preparation - Behavioral Story Bank.md>)
>
> [Related question OWN-019](<03 - Engineering Ownership and Behavioral Interviews Accountability and incidents.md#own-019>) · [Return to ranked index](<00 - Engineering Ownership and Behavioral Interviews Interview Index.md>)

## OWN-022

Tell me about an experiment that failed despite reasonable preparation.

*Rank 25 · Accountability and incidents · Evaluate · Hard*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I proposed precomputing recommendations overnight. We agreed to stop if freshness fell below the product threshold even if response time improved. The pilot served results quickly but missed recent purchases. I recommended ending it and retained the replay data to test an incremental approach.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Define failure before looking at the result. Show why the experiment was reasonable and what decision it enabled.
>
> **Worked example** · Our pilot required at least 95 of 100 sampled accounts to reflect the latest qualifying activity. Only 88 did. I checked that the sample included recent buyers and presented both the speed gain and freshness miss.

> [!question]- Interviewer follow-ups
>
> **Why did you expect success?** Earlier data suggested most account changes happened before the nightly run.
>
> **What did it cost?** We limited it to a shadow workload for one week.
>
> **What did you change next?** I added recent-purchase cases to every later performance comparison.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “the experiment succeeded because we learned” with the failed criterion and the decision it informed.
>
> **Private recall** · Hypothesis ___, stop rule ___, observed miss ___, reusable evidence ___.
>
> **Search terms** · failure, experiment, stop criteria
>
> [Reference](https://aws.amazon.com/builders-library/caching-challenges-and-strategies/) · [Behavioral story bank](<../../../Interview Preparation/01.01 - Interview Preparation - Behavioral Story Bank.md>)
>
> [Related question OWN-003](<01 - Engineering Ownership and Behavioral Interviews Initiative and judgment.md#own-003>) · [Return to ranked index](<00 - Engineering Ownership and Behavioral Interviews Interview Index.md>)

## OWN-023

How did you ensure an incident action item survived the postmortem?

*Rank 31 · Accountability and incidents · Trace · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · After a backlog incident I volunteered to own the recovery drill. I created a dated task with an acceptance test, booked time with on-call and reported it at the next reliability review. We closed it only after a responder recovered a staged backlog without my help.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Turn a vague recommendation into an accountable, testable change and show how it was kept visible.
>
> **Worked example** · “Improve recovery” became “identify stalled consumers and drain a seeded backlog within the drill window without duplicate effects.” The first run revealed missing access. I fixed the role assignment through normal review and repeated the exercise.

> [!question]- Interviewer follow-ups
>
> **Who verified completion?** The on-call engineer recorded the drill result and the service owner reviewed it.
>
> **What if feature work displaced it?** I would bring the residual risk and a proposed date to planning.
>
> **Did it prevent all recurrence?** It demonstrated recovery for one failure mode. Prevention remained a separate action.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “closed the incident ticket” with the verified capability gained.
>
> **Private recall** · Action owner ___, acceptance test ___, first failure ___, independent verification ___.
>
> **Search terms** · postmortem, follow-through, drill
>
> [Reference](https://sre.google/sre-book/postmortem-culture/) · [Behavioral story bank](<../../../Interview Preparation/01.01 - Interview Preparation - Behavioral Story Bank.md>)
>
> [Related question OWN-019](<03 - Engineering Ownership and Behavioral Interviews Accountability and incidents.md#own-019>) · [Return to ranked index](<00 - Engineering Ownership and Behavioral Interviews Interview Index.md>)

## OWN-024

How did you respond when a teammate made a costly error you had reviewed?

*Rank 37 · Accountability and incidents · Explain · Hard*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I approved a bulk update that lacked a tenant filter in one path. When the author raised the alarm, I helped stop the job, informed the incident owner of my review gap and worked on an affected-record inventory. We verified restoration together and added a two-tenant regression case.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Acknowledge your own duty without assigning motives. Separate immediate containment from later process improvement.
>
> **Worked example** · The review fixture had only one tenant, so even a missing filter looked correct. We restored impacted values against audited versions and checked unaffected rows separately. The revised test included another tenant with similar records.

> [!question]- Interviewer follow-ups
>
> **Did you conceal the author’s role?** No. We documented the sequence accurately and avoided blaming an individual for a missing safeguard.
>
> **How did you support them?** I took the reconciliation task and joined the incident review to explain my approval.
>
> **What changed in reviews?** Bulk operations now require a preview of affected scope and an isolation test.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “someone else broke production” with the approval I gave and the safeguard I missed.
>
> **Private recall** · Review responsibility ___, containment ___, repair check ___, new safeguard ___.
>
> **Search terms** · shared accountability, review failure, recovery
>
> [Reference](https://sre.google/sre-book/postmortem-culture/) · [Behavioral story bank](<../../../Interview Preparation/01.01 - Interview Preparation - Behavioral Story Bank.md>)
>
> [Related question OWN-018](<03 - Engineering Ownership and Behavioral Interviews Accountability and incidents.md#own-018>) · [Return to ranked index](<00 - Engineering Ownership and Behavioral Interviews Interview Index.md>)

## OWN-025

Describe a commitment you inherited that you could not honestly defend.

*Rank 43 · Accountability and incidents · Trace · Hard*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I inherited a promise to migrate every account by quarter end. The tracker counted copied records as completed even when reconciliation was pending. I checked the original customer commitment with the account owner, rebuilt the readiness list and presented a phased schedule with explicit acceptance criteria.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Respect the existing promise, reconstruct its meaning and replace unsupported confidence with an actionable plan.
>
> **Worked example** · Of 40 copied accounts, 28 passed reconciliation. I reported 28 verified and 12 pending, arranged a review with affected account owners and kept the legacy path active until each account passed.

> [!question]- Interviewer follow-ups
>
> **Did you blame the previous owner?** No. I explained the difference between the tracker state and customer readiness.
>
> **Who approved revised dates?** The account and delivery owners agreed on customer communications after reviewing the evidence.
>
> **What changed in tracking?** Copy, validation and customer acceptance became distinct milestones.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “inherited an impossible project” with the specific discrepancy and renegotiated commitment.
>
> **Private recall** · Original promise ___, verification gap ___, revised milestone ___, approval ___.
>
> **Search terms** · inherited commitment, transparency, delivery
>
> [Reference](https://martinfowler.com/bliki/ParallelChange.html) · [Behavioral story bank](<../../../Interview Preparation/01.01 - Interview Preparation - Behavioral Story Bank.md>)
>
> [Related question OWN-027](<04 - Engineering Ownership and Behavioral Interviews Delivery and quality.md#own-027>) · [Return to ranked index](<00 - Engineering Ownership and Behavioral Interviews Interview Index.md>)
