# Amazon Leadership Principles — Final improvement implementation plan

**Completed** · The [implementation record](<Amazon Leadership Principles - Implementation Record.md>) contains the starting facts, changes by unit, question crosswalk, walkthroughs and verification results. The original proposal follows for traceability.

**Baseline** · This plan followed the [resolution report](<Amazon Leadership Principles - Resolution Report.md>). The [initial plan](<Amazon Leadership Principles - Revision Plan.md>) and [ordered review](<Amazon Leadership Principles - Ordered Review.md>) describe earlier editions. This pass kept the [mixed practice](<../Revision Library/Amazon Leadership Principles/03.02 - Amazon Leadership Principles - Mixed Question Practice.md>) numbering from the resolution report and replaced five prompts.

## What success looks like

A learner hears an unfamiliar question, chooses a genuine experience, explains the decisive moment, defends the evidence, and changes stories when the next question needs a fact they do not have. A returning learner can recover the meaning of a principle and its closest distinction in under a minute.

Keep 25 learner notes, 16 principles, eight shared incidents and 32 numbered practice questions. SDE 2 remains the main worked level. Give SDE 1 and SDE 3 candidates credible examples with different responsibilities. Keep the material independently readable by a practice agent without adding agent instructions to the lessons. Preserve the official source links and label fictional examples. All timings and review standards here are practice suggestions.

## Work sequence

| Order | Deliverable | Depends on | Completion evidence |
| --- | --- | --- | --- |
| 1 | Verify the baseline and settle facts for eight incidents | Current course | One agreed record per pair, including known limits |
| 2 | Correct technical reasoning and complete selected outcomes | 1 | Recomputed figures, edge cases and consistent personal credit |
| 3 | Revise foundations and the 16 lessons in pairs | 2 | Every lesson passes the teaching checks below |
| 4 | Add comparisons, scope examples and sustained questioning | 3 | Same-fact comparisons and answerable probes |
| 5 | Rebalance practice and finish navigation | 3–4 | Two primary prompts per principle, 32 matching reviews, usable study routes |
| 6 | Run a fresh review and production checks | 5 | Evidence log, repaired failures and explicit remaining limitations |

Implement one pair at a time in phase 3. Finish both lessons and their related story references together. Check results after each pair. Complete all eight before drawing conclusions about course balance.

## 1. Capture the baseline

- [x] Read the current files again. Record the 25 filenames, the eight pairings in 03.01, the 32 prompt and key rows, and the current links to shared preparation templates.
- [x] Keep a working table in maintenance with one row per incident. Record the candidate’s authority, decision owner, timeline, alternative, personal action, team action, evidence, unknowns, learning and related notes. Search by incident details as well as titles. Exports and Migration also appear outside module 02.
- [x] Use the existing local coverage ledger to preserve all 106 reference intents. Check affected rows whenever changing practice bullets or section order. Keep confidential material and item-level mappings outside the published library.
- [x] Keep the earlier resolution report as a dated baseline. Record final changes separately, including any prompt whose meaning changes at the same number.

## 2. Settle the technical examples before writing answers

The following numbers are proposed fictional teaching data. Once adopted, use the same values and chronology everywhere the incident appears. Do not present them as candidate experience, Amazon thresholds or observed production data.

### Rollout · 02.09 and 02.13

The release owner selects the restricted rollout. The candidate initially argues for waiting, then starts live monitoring under existing authority. Compare errors per eligible request over the same interval for comparable traffic. Give the size of each group, the stop rule agreed before observation, and the response to missing telemetry.

- For a worked continuation, use 4 errors in 1,000 requests against 40 in 10,000 during the first window. Both are 0.4%. An illustrative 1% stop threshold is not breached. Keep the handoff and avoid extrapolating to a full rollout.
- In a separate challenge change only the new group to 12 in 1,000. The 1.2% rate triggers the stop rule despite the lower count. Ask who can stop, who can expand and what to do if the feed goes silent.
- Check that both tellings and 03.01 agree on authority and actual outcome. The hypothetical stop must stay outside the event history.

### Builds · 02.05 and 02.10

A colleague demonstrates the profiler. The candidate independently inspects a later job, finds repeated downloads, caches package archives and checks invalidation. Installation still runs. Explain what happens on a cache miss and verify equivalent outputs on a clean build.

- Retain the single-job experiment as the first stage. Add a clearly later comparison over equivalent workloads. For example, 100 successful builds took 1,000 worker minutes before and 800 after, including retries. At $0.02 per minute and $1 incremental storage for the period, cost falls from $20 to $17, or $0.20 to $0.17 per success. The measured reduction is 15% for that period, before any unmeasured maintenance effort.
- Preserve the separate example where storage outweighs savings. Ask which conclusion changes if storage reaches $5. The new total is $21.
- Update 03.01 so the unsupported claim is sustained monthly savings. Check that independent learning and cost ownership remain distinct.

### Reminders · 02.08 and 02.16

Add a positive control to the two existing suppression tests. A currently verified, enabled destination should receive the test reminder. A disabled destination and an enabled destination with stale verification should both be blocked. A rule that blocks everything must fail the exercise.

Extend the partner trial to a documented decision about continued use. Show how one partner actually used the check in a later release, which sender was still outside the trial and what was learned about legitimate missed deliveries. If sustained use becomes established, replace the switch condition in 03.01 with evidence still absent, such as adoption by every sender. Keep reassignment immediately after verification as residual risk.

### Choose a mix of outcomes

Close the Builds comparison, the Submission retest and the partner decision in Reminders. Preserve a missed Friday report, a limited rollout and a diagnosis with an unresolved underlying timeout. Add a separate completed investigation in 02.12. A learner needs practice explaining successful, partial, unsuccessful and unknown outcomes without upgrading one into another.

## 3. Teaching standard for all 16 lessons

Keep the opening definition, recall cue and first question compact. Extend existing sections before adding new headings. Put longer comparisons and solutions after the attempt or behind supported folded callouts.

1. **Meaning.** Explain the central choice in everyday language, what makes it difficult and one boundary where the apparent behavior would be a mistake. Check against the linked official definition. Keep coaching judgments separate from official claims.
2. **Selection.** Preserve the three story families, five alternative prompts, story-choice exercise and changed scenario. Identify one nearby question that requires a different experience and explain the missing evidence.
3. **Worked answer.** Keep the fictional SDE 2 telling speakable. Show the constraint, alternative, personal decision, other people’s contribution, observed outcome and one lesson. Make uncertainty specific.
4. **Answer comparison.** Retain the weak attempt. Add a plausible acceptable answer of two to four sentences, then the stronger telling. Explain which additional fact changes the evaluation. Do not improve a story by changing the speaker’s authority or inventing a result between versions.
5. **Challenge.** Keep two short answered probes in every lesson. One tests the decision and the other tests evidence or a changed condition. Link to deeper practice where appropriate.
6. **Scope.** Give SDE 1 and SDE 3 separate situations with a constraint, personal decision and observable check. Use a bounded contribution for SDE 1 and a consequential cross-team choice for SDE 3 where appropriate. Treat scope as illustration, never a hiring bar.
7. **Revision.** A learner should be able to hide the answer, choose a story, defend one claim and explain why the nearby alternative falls short.

### Worked edit pattern for Ownership

Use these as drafting examples. The full stronger response can remain in the existing lesson.

- **Weak** — “We fixed an issue after the handoff.”
- **Acceptable** — “Reporting investigated the incorrect status while I recovered three missing exports. I reran the affected jobs and Support confirmed all three downloads that afternoon.”
- **Stronger** — Retain those facts. Explain that the speaker had left the recovery steps in private notes, secured approval to delay dashboard work, documented recovery and watched the next engineer complete a drill independently.
- **Teaching point** — The acceptable response establishes personal recovery work. The stronger version also accounts for the original omission, the cost of intervening and the evidence that responsibility could transfer. The root cause remains unknown.

### Pair-by-pair editing queue

| Pair | First lesson | Second lesson | Test before moving on |
| --- | --- | --- | --- |
| Rollout | [02.09](<../Revision Library/Amazon Leadership Principles/02.09 - Amazon Leadership Principles - Bias for Action.md>) Compare rates and explain the cost of waiting, delegated authority and stop rule. | [02.13](<../Revision Library/Amazon Leadership Principles/02.13 - Amazon Leadership Principles - Have Backbone, Disagree and Commit.md>) Give the strongest opposing argument, contribution after losing and specific evidence that would reopen the decision. | Reverse the count and rate rankings. Both speakers choose the same safe response and credit the same owner. |
| Builds | [02.05](<../Revision Library/Amazon Leadership Principles/02.05 - Amazon Leadership Principles - Learn and Be Curious.md>) Distinguish the mentor's demonstration from the candidate’s independent analysis. Show a later reuse of the method. | [02.10](<../Revision Library/Amazon Leadership Principles/02.10 - Amazon Leadership Principles - Frugality.md>) Calculate cost per success, verify clean builds and show when buying capacity makes sense. | Remove the savings result. The learning example still works. A claim of proven savings no longer works. |
| Reminders | [02.08](<../Revision Library/Amazon Leadership Principles/02.08 - Amazon Leadership Principles - Think Big.md>) Explain how the proposal grew beyond one sender, how resistance changed it and what the partner continued using. | [02.16](<../Revision Library/Amazon Leadership Principles/02.16 - Amazon Leadership Principles - Success and Scale Bring Broad Responsibility.md>) Cover both phone holders, legitimate deliveries, suppression tests and the cost of false positives. | A blanket block fails. One partner’s participation cannot prove broad adoption. |
| Renewals | [02.04](<../Revision Library/Amazon Leadership Principles/02.04 - Amazon Leadership Principles - Are Right, A Lot.md>) Add a separate wrong-decision story with a consequence, contrary evidence, correction and later change in judgment. | [02.12](<../Revision Library/Amazon Leadership Principles/02.12 - Amazon Leadership Principles - Dive Deep.md>) Keep the dashboard trace. Add an independent short case that reproduces a failure, isolates a cause, changes one factor and verifies the repair. | A successful retry explains the dashboard discrepancy but leaves the timeout cause open. The second case actually demonstrates causality. |
| Submission | [02.01](<../Revision Library/Amazon Leadership Principles/02.01 - Amazon Leadership Principles - Customer Obsession.md>) Add a difficult customer exchange and a follow-up usability session after the wording change. | [02.03](<../Revision Library/Amazon Leadership Principles/02.03 - Amazon Leadership Principles - Invent and Simplify.md>) Compare the original steps with the revised workflow. Identify work moved to status reporting and support. | State whether the retest used the same people. A usability result cannot prove fewer live support contacts. |
| Exports | [02.02](<../Revision Library/Amazon Leadership Principles/02.02 - Amazon Leadership Principles - Ownership.md>) Explain when stepping in would duplicate work and how the candidate agreed on an exit condition. | [02.14](<../Revision Library/Amazon Leadership Principles/02.14 - Amazon Leadership Principles - Deliver Results.md>) Show how the deferred work was followed up. Add a separate completed example if the dashboard date stays unknown. | Verify 00.01, 01.01, 01.03 and 03.01. The approved delay does not establish a missed promise. |
| Migration | [02.07](<../Revision Library/Amazon Leadership Principles/02.07 - Amazon Leadership Principles - Insist on the Highest Standards.md>) Compare a necessary integrity check with an expensive precaution that could reasonably wait. State restart criteria. | [02.11](<../Revision Library/Amazon Leadership Principles/02.11 - Amazon Leadership Principles - Earn Trust.md>) Keep the Wednesday–Friday timeline. Add a short example of receiving criticism and earning confidence through later behavior. | Reconcile all mentions of the manual report, pause, smaller promise and missing ID. Equal counts alone must fail the substitution test. |
| Release practice | [02.06](<../Revision Library/Amazon Leadership Principles/02.06 - Amazon Leadership Principles - Hire and Develop the Best.md>) Add unsuccessful coaching, evidence of a skill gap and a fair next opportunity. Include a peer’s limits in evaluating talent. | [02.15](<../Revision Library/Amazon Leadership Principles/02.15 - Amazon Leadership Principles - Strive to Be Earth's Best Employer.md>) Show how changing meeting hours can shift exclusion to another colleague. Explain consultation and a subsequent adjustment. | Identify separately what the colleague learned, what access changed and why staging leadership does not prove independent production readiness. |

## 4. Foundations, comparisons and questioning

| Unit | Edit | Completion test |
| --- | --- | --- |
| [01.01](<../Revision Library/Amazon Leadership Principles/01.01 - Amazon Leadership Principles - Build Your Story Bank.md>) | Add a blank and a completed story coverage table with question family, primary experience, decisive fact, backup, missing evidence and next rehearsal. Preserve shared template links. | Show a strong match, a valid backup and one genuinely uncovered question. Leave the gap visible. |
| [01.02](<../Revision Library/Amazon Leadership Principles/01.02 - Amazon Leadership Principles - Answer with STAR.md>) | Retell the same preflight decision in roughly 45 seconds and two minutes. Annotate which details moved to follow-ups. Retain the existing change of emphasis for disagreement. | Both versions identify the release owner, the deliberately removed permission and the unknown production result. |
| [01.03](<../Revision Library/Amazon Leadership Principles/01.03 - Amazon Leadership Principles - Handle Follow-ups.md>) | Walk through one uninterrupted sequence of questions with concise answers. Add a branch for “I don’t know” and a branch for a hypothetical change. | The candidate can identify the unsupported claim, narrow it and explain how they would verify it. |
| [03.01](<../Revision Library/Amazon Leadership Principles/03.01 - Amazon Leadership Principles - One Story, Different Questions.md>) | Retain the eight incident summaries and 16 linked tellings. Add two full side-by-side comparisons alongside Exports, using Builds and Migration. Place extended answers behind folds. | Open each pair with a different decision. Close with evidence relevant to that decision. Give one question requiring a different event. |

### Sustained practice

Use one full chain in 01.03 and three shorter chains in the appropriate lessons. Give a direct model answer and the reason for each question. Keep prompts visible and answers folded. Show a plausible answer that goes too far and repair it once in each chain.

| Location | Ordered probes | Evidence boundary |
| --- | --- | --- |
| 01.03 · Exports | Why step in? What was omitted? Who approved the delay? What did you restore? Who verified access? What did the drill prove? What remains unknown? What would you change next time? | The drill demonstrates transfer of knowledge. It cannot establish the next live recovery or root cause. |
| 02.09 · Rollout | Who chose the group? Why act now? What was the denominator? What if the rate crosses the threshold? What if the feed disappears? | Separate the actual observation from both hypothetical stops. |
| 02.11 · Migration | When did you suspect a problem? Why delay disclosure? What could Finance still change? What promise did you miss? What did you keep? How did later behavior change? | The smaller commitment does not cancel the Friday miss. |
| 02.06 · Release practice | What did the teammate want? What did you observe? What did they decide alone? What if coaching fails? Who determines readiness? | Keep the coaching failure variant distinct from successful staging practice. |

### Scope calibration

Expand three examples in particular. Use Ownership to compare a bounded handoff with a cross-service recovery agreement, Hire and Develop to compare peer support with a wider development opportunity, and Think Big to compare a small reusable idea with a cross-team adoption decision. For each level name who had authority, what the speaker actually influenced, the strongest reasonable alternative and how the outcome was checked. Do not turn one engineer into three different people in the same incident.

## 5. Practice, navigation and revision

### Rebalance [03.02](<../Revision Library/Amazon Leadership Principles/03.02 - Amazon Leadership Principles - Mixed Question Practice.md>) and [03.03](<../Revision Library/Amazon Leadership Principles/03.03 - Amazon Leadership Principles - Review an Attempt.md>) together

Keep question numbers stable. Five proposed replacements fill the five underrepresented areas. Rewrite the actual question, its review guidance and its follow-up together. The link remains a study suggestion. A different principle can be defensible when the answer contains the relevant evidence.

| No. | Previous → proposed focus | Proposed learner question | Review evidence | Ask next |
| --- | --- | --- | --- | --- |
| 4 | Earn Trust → Have Backbone | When did you challenge an ongoing cost your colleagues were willing to accept? What did you do after the decision? | Competing case, respectful objection, decision owner and action afterward | What would have justified reopening it? |
| 14 | Deliver Results → Think Big | When did a project that fell short reveal a larger opportunity you persuaded others to pursue? | Original shortfall, wider benefit, changed direction and first test | Who acted differently because of your proposal? |
| 17 | Highest Standards → Bias for Action | When did you have to act on a release risk before you had a complete diagnosis? | Cost of delay, authority, bounded step and recovery plan | What would have made you wait? |
| 19 | Deliver Results → Ownership | When did you defer your own work to address a problem that had no clear owner? | Unclaimed outcome, agreement on priorities and durable transfer | What happened to the work you deferred? |
| 22 | Dive Deep → Hire and Develop | When did you have to judge whether your coaching had helped someone without a reliable metric? | Observed independent action, prior ability, evidence limits and next step | What could they still only do with help? |

Keep the original partial-delivery, release-quality, qualitative-evidence, competing-deadline and criticism angles in lesson practice or 01.03. Verify this before replacing the five rows. Preserve question 26 and its local reference mapping. Review all incoming retries when their destination changes.

**Proposed retry map** · In each pair below, each number points to the other. The second prompt tests a different decision or setting within the same principle. After the second attempt, choose an unrelated unused question to avoid a two-question loop.

| Principle | Questions | Principle | Questions |
| --- | --- | --- | --- |
| Customer Obsession | 20 ↔ 31 | Bias for Action | 5 ↔ 17 |
| Ownership | 13 ↔ 19 | Frugality | 25 ↔ 32 |
| Invent and Simplify | 7 ↔ 12 | Earn Trust | 9 ↔ 26 |
| Are Right, A Lot | 1 ↔ 10 | Dive Deep | 15 ↔ 23 |
| Learn and Be Curious | 18 ↔ 28 | Have Backbone | 4 ↔ 21 |
| Hire and Develop | 2 ↔ 22 | Deliver Results | 3 ↔ 30 |
| Highest Standards | 8 ↔ 27 | Best Employer | 6 ↔ 24 |
| Think Big | 14 ↔ 16 | Broad Responsibility | 11 ↔ 29 |

**Review anchors for 03.03** · Apply clear, partial or missing to each dimension independently. Use the existing dependency example to demonstrate the assessment before and after revision. A listener should identify the first missing fact and ask a targeted question. Avoid a total score or an Amazon pass threshold.

| Dimension | Clear | Partial | Missing |
| --- | --- | --- | --- |
| Fit | Requested moment and decision are explicit | Related incident, key moment unclear | Different question answered |
| Personal role | Speaker and decision owner distinguished | Team action with vague contribution | Borrowed result or no role |
| Judgment | Viable alternative, cost and reason | Choice without meaningful comparison | Activity list |
| Action | Sequence and mechanism can be followed | Important step unclear | Intention alone |
| Result | Specific observation, scope and limits | Outcome asserted with weak support | Unsupported or invented result |
| Learning | Concrete change applied later | Credible next step, still untested | Generic lesson or none |

A fabricated detail requires correction even if other dimensions are clear. A candid failure can have a clear result. Mark an unknown fact as unknown and evaluate how the speaker handled the uncertainty.

### Finish the routes

- [00.00](<../Revision Library/Amazon Leadership Principles/00.00 - Amazon Leadership Principles - Reading Index.md>) — Add a short comparison table linking both lessons. Cover Ownership / Deliver Results, Dive Deep / Are Right, Bias for Action / Deliver Results, Invent and Simplify / Frugality, Earn Trust / Have Backbone, Think Big / Invent and Simplify, Hire and Develop / Best Employer, and Customer Obsession / Broad Responsibility. Give each pair a decision question and an example of missing evidence. Preserve the separate story index.
- [00.01](<../Revision Library/Amazon Leadership Principles/00.01 - Amazon Leadership Principles - Start Here.md>) — Add three optional schedules. Seven days gives one foundation day, four days covering two incident pairs each, one mixed-practice day and one repair day. Three days combines story selection, comparison and mixed practice with a retry. The final evening uses the recall sheet, two unfamiliar prompts and one backup switch. Explicitly identify what a short route leaves uncovered.
- [03.04](<../Revision Library/Amazon Leadership Principles/03.04 - Amazon Leadership Principles - Last-Minute Revision.md>) — Add one compact trap or distinguishing cue per principle alongside the recall question. Link back to the comparison table. Keep long stories and full model answers out of the last-minute route.

## 6. Verification and release decision

### Simulate the learner journey

Run these exercises with the key hidden. For each, record the first answer, the challenge, the correction and any teaching gap uncovered. These are editorial simulations. Record a real learner trial separately only if one occurs.

| Test | Expected behavior | Reopen if |
| --- | --- | --- |
| SDE 1 · Help a peer, then discuss a failed coaching attempt | Describe an observed independent action and switch if the successful story has no failed attempt | The notes encourage claiming authority or inventing failure |
| SDE 2 · Handoff → diagnosis → missed commitment | Use Exports, credit Reporting, switch to Migration and distinguish the later promise | The answer credits the candidate with diagnosis or treats the approved delay as a miss |
| SDE 2 · Rollout under pressure | Compute both rates, identify who decided and distinguish actual monitoring from hypothetical rollback | The answer compares counts directly or treats low volume as proof of safety |
| SDE 2 · Savings challenge | Recalculate the Builds result at $5 storage and revise the claim | The answer still claims savings or ignores failed builds |
| SDE 3 · Shared reminders | Defend the wider direction, identify a non-user bearing risk and describe a positive control | A partner trial becomes universal adoption or blanket suppression appears sufficient |
| Unfamiliar wording · “What did you stop doing after someone questioned your evidence?” | Choose a genuine change in judgment and identify a check that could have contradicted it | The learner needs the principle label to decide what to say |

### Final checks

- [x] Confirm 25 notes, 16 distinct principles, eight consistent pairs, individual scope examples and all 16 definition and recall checks. Inspect short routes with model answers hidden.
- [x] Reconcile every revised fact across the two lessons, foundations, story index, comparison and review examples. Recompute all figures, verify units and check negative cases.
- [x] Verify exactly 32 unique prompt numbers and 32 matching key rows. Count two primary links per principle. Confirm every retry is valid, different from the prompt and semantically useful. Check both partner and solo instructions.
- [x] Recheck all 106 local mappings by decision, including the five revised questions and any shifted bullet positions. Preserve source confidentiality. Update the local ledger and record counts without reproducing source wording.
- [x] Resolve wiki links, Markdown links, anchors and shared template targets. Run `npm run build` in `website` after the final edit. Inspect all 25 generated pages for raw markers, missing headings and unintended open answers. Use the supported `[!hint]-` and `[!success]-` forms. Reconcile the earlier 35 folded checks with new additions.
- [x] Inspect the index, one long lesson, 03.02, 03.03 and the recall sheet at narrow and wide widths. Check that answers stay concealed until requested and table content remains accessible.
- [x] Write a maintenance report with changes by unit, question crosswalk, simulation outcomes, build status, known unrelated warnings and remaining limitations. Link the report from this plan. Keep prior reviews intact.

**Completion rule** · Repair and rerun failed checks in the affected unit and all linked tellings. Incorrect reasoning, inconsistent claims, uncovered reference decisions, broken navigation and exposed practice answers block completion. Record optional editorial polish separately. A successful build and simulated rehearsal establish content and rendering quality. Actual interview performance remains unmeasured.
