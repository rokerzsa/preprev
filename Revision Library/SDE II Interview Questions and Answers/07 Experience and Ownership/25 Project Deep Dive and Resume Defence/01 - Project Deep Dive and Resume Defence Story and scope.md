# Project Deep Dive and Resume Defence · Story and scope

[Project Deep Dive and Resume Defence interview index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

[Rank 1 · PROJECT-001](#project-001) · [Rank 2 · PROJECT-002](#project-002) · [Rank 3 · PROJECT-003](#project-003) · [Rank 11 · PROJECT-004](#project-004) · [Rank 20 · PROJECT-005](#project-005) · [Rank 29 · PROJECT-006](#project-006) · [Rank 36 · PROJECT-007](#project-007) · [Rank 43 · PROJECT-008](#project-008)

## PROJECT-001

Walk me through the project that best shows your engineering judgment.

*Rank 1 · Story and scope · Explain · Easy*

> [!success]- Interview answer · first response
>
> **Fictional answer** · Finance analysts retried large exports because a gateway timeout left them guessing. I proposed saving a job first and built submission and status APIs. A teammate generated the files. In staging all 200 submissions received IDs within two seconds. We still needed to measure when analysts could download them.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Show judgment by connecting one user, one constraint, your decision and the limit of the evidence.
>
> **Worked example** · An analyst closes the tab during generation. A saved job lets them return to the list and retrieve the result. A faster spinner alone leaves them unsure whether to submit again.

> [!question]- Interviewer follow-ups
>
> **Why this project?** I could trace a support complaint to a protocol decision I made.
>
> **How big was it?** Our replay covered 200 requests, with no claim about daily volume.
>
> **What would you measure next?** I would join submission to first successful download by job ID.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “eliminated delays” with the observed acceptance result.
>
> **Private recall** · User ___, decision I made ___, remaining uncertainty ___.
>
> **Search terms** · walkthrough, business impact, scope
>
> [Reference](https://sre.google/sre-book/monitoring-distributed-systems/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-009](<02 - Project Deep Dive and Resume Defence Measurement and impact.md#project-009>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-002

Which parts did you personally own from proposal through production?

*Rank 2 · Story and scope · Explain · Easy*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I drafted the job API contract, implemented validation and status lookup, wrote retry tests and watched the pilot with on-call. The lead approved the design. Another engineer owned claiming and file generation. The existing storage service predated my work.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Separate propose, approve, implement and operate. Give a piece of evidence for the least obvious verb.
>
> **Worked example** · When the worker team added a terminal failure state, I changed the response mapper and contract test. The worker engineer decided which failures were terminal. That boundary explains both contributions.

> [!question]- Interviewer follow-ups
>
> **Who deployed it?** The release engineer ran the rollout while I checked status errors.
>
> **What did you decide alone?** I chose how the API mapped an unknown state to a safe response.
>
> **What survived handoff?** The contract test ran against subsequent worker changes.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Narrow “built the export platform” to the specific APIs and pilot responsibilities.
>
> **Private recall** · Existing component ___, my artifact ___, reviewer ___, operator ___.
>
> **Search terms** · ownership, collaboration, handoff
>
> [Reference](https://docs.pact.io/getting_started/what_is_pact_good_for) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-001](<01 - Project Deep Dive and Resume Defence Story and scope.md#project-001>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-003

Can you draw the path of one user request and identify the source of truth?

*Rank 3 · Story and scope · Trace · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I draw two paths. The API authorizes the account, validates filters and commits a job before returning its ID. A worker claims the job, writes a private file and records the winning object reference. The status API reads the job row and checks access again before download.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Trace a single identifier across the acknowledgement boundary. State which record answers each question.
>
> **Worked example** · POST → job J7 committed → response → worker → object B → J7 ready with B. If B exists while J7 still says running, the UI keeps waiting. Storage owns bytes and the row controls publication.

> [!question]- Interviewer follow-ups
>
> **What if the response disappears?** Reuse the same scoped request key and recover J7.
>
> **Can a user guess J7?** Knowing an ID grants no access. The service checks membership and object permissions.
>
> **Where can time accumulate?** Measure queue wait separately from generation and download.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “success means file ready” with the exact state acknowledged.
>
> **Private recall** · Commit point ___, authority ___, first visible result ___.
>
> **Search terms** · request path, source of truth, publication
>
> [Reference](https://opentelemetry.io/docs/concepts/signals/traces/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-002](<01 - Project Deep Dive and Resume Defence Story and scope.md#project-002>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-004

Why did this problem deserve a sprint ahead of other work?

*Rank 11 · Story and scope · Explain · Easy*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I grouped support tickets by affected account. Seven of ten reporting accounts were blocked during close, while the competing formatting request had a manual workaround. I proposed one sprint for recoverable exports and agreed with product to revisit formatting after close.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Compare alternatives using severity, reach and deadline. Identify the decision maker.
>
> **Worked example** · Fourteen tickets came from seven accounts. Counting tickets twice would exaggerate reach. Two support calls confirmed that the missing result blocked reconciliation, which made the deadline meaningful.

> [!question]- Interviewer follow-ups
>
> **How representative was that?** It covered reporting accounts only. We checked usage logs for quieter accounts.
>
> **What was deferred?** Custom column ordering stayed manual.
>
> **What would reverse priority?** A reliable retrieval workaround would lower the urgency.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “most customers were blocked” with the surveyed group and timeframe.
>
> **Private recall** · Affected group ___, displaced work ___, decision owner ___.
>
> **Search terms** · prioritization, discovery, customer impact
>
> [Reference](https://sre.google/sre-book/monitoring-distributed-systems/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-001](<01 - Project Deep Dive and Resume Defence Story and scope.md#project-001>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-005

How would you describe this project to a product director in thirty seconds?

*Rank 20 · Story and scope · Explain · Easy*

> [!success]- Interview answer · first response
>
> **Fictional answer** · Our finance users sometimes lost track of large reports and started over. I built the part that gives them a receipt and a place to check progress. In a 200-request rehearsal every receipt arrived within two seconds. I would next check how often users actually retrieve the file.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Translate the feature into a user action, one credible observation and a business question.
>
> **Worked example** · Use the analogy of a receipt only through acceptance. If the director asks about saved hours, explain that a receipt tells us nothing about time spent waiting or reconciling.

> [!question]- Interviewer follow-ups
>
> **Why invest?** Losing track of reports interrupted close work.
>
> **What risk remains?** A delayed report can still miss a deadline.
>
> **What decision do you need?** Agree on the completion target and which report sizes matter most.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “saved hours” with the measured receipt time and missing workflow data.
>
> **Private recall** · Audience ___, old frustration ___, new action ___, next decision ___.
>
> **Search terms** · executive summary, product value, communication
>
> [Reference](https://sre.google/sre-book/monitoring-distributed-systems/) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-001](<01 - Project Deep Dive and Resume Defence Story and scope.md#project-001>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-006

Where did your component depend on another team and how did you settle the contract?

*Rank 29 · Story and scope · Trace · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · Our dashboard depended on the billing team’s settlement feed. We initially treated an absent amount as zero. They used absence for pending settlement. I proposed an explicit state and paired with their engineer on examples that both sides could run.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Identify a semantic mismatch, the user consequence and the shared acceptance test.
>
> **Worked example** · For a pending settlement, the UI must show pending and omit it from settled totals. A final amount of zero must display zero. We put both fixtures through producer verification and our rendering tests.

> [!question]- Interviewer follow-ups
>
> **Why did schema checks miss it?** The amount was optional in both interpretations.
>
> **Who owned compatibility?** Billing retained the old field while we adopted the state.
>
> **What if an unknown state arrives?** Show unavailable and record the contract mismatch without silently counting it.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “agreed on JSON” with the business meaning the test protects.
>
> **Private recall** · Partner ___, ambiguous value ___, fixture ___, expected user result ___.
>
> **Search terms** · contract testing, semantics, dependency
>
> [Reference](https://docs.pact.io/getting_started/what_is_pact_good_for) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-045](<06 - Project Deep Dive and Resume Defence Resume evidence.md#project-045>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-007

What was the most important assumption you got wrong during discovery?

*Rank 36 · Story and scope · Explain · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I assumed analysts wanted a faster preview. During observation I watched them leave the page to get approval, then rebuild the same filters on return. I changed the proposal to save the draft and tested reopening it with the original participants.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Show the initial belief, disconfirming behavior and a revised acceptance criterion.
>
> **Worked example** · A timed preview benchmark misses the restart. In the revised task an analyst saves filters, signs out and returns after approval. Success means recovering the permitted filters without retyping them.

> [!question]- Interviewer follow-ups
>
> **How many people did you observe?** Three pilot users. I treated that as discovery evidence only.
>
> **What stopped stale filters being dangerous?** We revalidated permissions and available fields on reopening.
>
> **What did you drop?** Preview rendering optimization moved behind the recovery pilot.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “all users wanted drafts” with the observed problem and pilot scope.
>
> **Private recall** · Assumption ___, surprising behavior ___, changed test ___.
>
> **Search terms** · discovery, observation, requirements
>
> [Reference](https://martinfowler.com/articles/practical-test-pyramid.html) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-004](<01 - Project Deep Dive and Resume Defence Story and scope.md#project-004>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)

## PROJECT-008

Which of two projects would you select for this role and why?

*Rank 43 · Story and scope · Compare · Easy*

> [!success]- Interview answer · first response
>
> **Fictional answer** · For a backend reliability role I would lead with order recovery because I owned the state transition, tested the failure and supported rollout. The dashboard project better demonstrates UI collaboration. I would keep it for a question on product work.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Match the role to evidence of individual judgment and identify what the preferred story cannot prove.
>
> **Worked example** · Compare two stories against failure handling and operational ownership. The dashboard had higher visibility but I only integrated a chart. Recovery offers an interleaving I can draw and a release decision I can defend.

> [!question]- Interviewer follow-ups
>
> **What if the role is full stack?** I would open with the user journey and trace the dashboard through its API.
>
> **Why mention a weaker area?** It helps distinguish what I can demonstrate from what I want to learn.
>
> **Could you combine the stories?** I keep outcomes separate and use each for the relevant competency.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “my biggest project is best” with the strongest evidence for this interview.
>
> **Private recall** · Role need ___, strongest story ___, missing signal ___, second story ___.
>
> **Search terms** · story selection, relevance, role fit
>
> [Reference](https://google.github.io/eng-practices/review/reviewer/looking-for.html) · [Project walkthrough](<../../../Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>)
>
> [Related question PROJECT-002](<01 - Project Deep Dive and Resume Defence Story and scope.md#project-002>) · [Return to ranked index](<00 - Project Deep Dive and Resume Defence Interview Index.md>)
