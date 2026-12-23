# Interview and screening · closure review

**23 December 2026** · Working tree at `326e338`, including the uncommitted interview materials. Reviewed against the [five-phase closure plan](<Revision Library - Interview and Screening Closure Plan.md>) and the [preceding follow-up review](<Revision Library - Interview and Screening Follow-up Review.md>). For older action numbers see the [six-phase follow-up plan](<Revision Library - Interview and Screening Follow-up Plan.md>).

## Decision

**Seven of the ten checklist items meet their local criteria. Three are partial.** The original examples of premature disclosure, deadline resets and lost hints now pass their targeted checks. Three findings deserve priority. A learner can encounter the same decision in a worked answer before a supposedly new diagnostic. The offline interview model can also turn one assisted response into two observations and resume a session with no time remaining.

Keep using the library for guided study and paired screens. For now, check familiarity across the project and diagnostic before crediting the retry. After a handoff, confirm remaining time, earlier help and the last unanswered question before adding evidence. Count a repeated delivery of the same answer only once.

The most valuable next work is a small set of corrections to exposure guidance and recovery. No missing subject area emerged from these five phases. This review did not assess every course or claim coverage of every employer.

## Plan scorecard

Each row corresponds to one checkbox in the closure plan, in order. **Partial** means at least one requested behavior still has a concrete counterexample or lacks a working path. **Met** allows narrower improvements beyond that criterion. The prior plan’s action numbers appear separately below.

| Closure item | Decision | Evidence and remaining limits |
| --- | --- | --- |
| 1a · First view and first prompt | Met | Original disclosures are hidden, solo instructions are actionable and the added order-count disclosure fails. Paraphrases still need reading. |
| 1b · Independent retry and partner handoff | Partial | The paired schedule is private until opened. The project walkthrough answers the diagnostic’s changed-period question. Checkout retry guidance also previews that change. |
| 2a · Admission and capacity | Met | Capacity facts, zero budget, expiry before a second submission, delayed permit and cancellation are exercised. The exercises could explain the two timeout delivery paths more clearly. |
| 2b · Timed calls | Met | Both full-budget substitutions fail at the actual calls. Wrong-unit variants also failed at those two boundaries. A separate demonstration callback remains less protected. |
| 3a · Assistance, duplicates and exposure | Partial | Valid pending help survives transfer. A repeated trace gets an extra apparently unassisted observation. Unknown history is preserved but the event model lacks a later clarification and review-selection path. |
| 3b · Recovery, source, stop and clock | Partial | Revision drift, retry, preview refusal, active expiry and silent stop work. A checkpoint at or past its budget reopens. The confirmed task can change between reread and confirmation in the fixture. |
| 4a · Rejected returns | Met | Replays and malformed inputs leave the measured state intact. C receives loan 5. A one-reader queue cannot demonstrate preservation of relative order. |
| 4b · Calendar purpose and rotation | Met | The named invalid fortnights fail, timings fit and alternatives are given. Other ranges still admit implausible substitutions. |
| 5a · Complete local regression | Met | Website, build, rendered notes, skill parity and executable checks ran. See the verification record. |
| 5b · Walkthrough and disposition | Met locally | The walkthrough is reproducible under its stated assumptions. It uses preselected exposure keys and an independent reader decision. Live host and native-reader observations remain separate. |

## 1 · Independent attempts

### Confirmed fixes

The [checkout](<../Revision Library/Interview Preparation/03.01 - Java Backend Live Screen.md>) opening can be read without the later transaction and payment cues. Opening the first observation leaves the second decision private. The [project page](<../Revision Library/Interview Preparation/05.02 - Project and Leadership Conversations.md>) holds the restart discussion back from the initial version. In [rehearsals](<../Revision Library/Interview Preparation/13.01 - Live Interview Rehearsals.md>), line 5 gives solo learners the correct order. The query and repair method are independent prompts. The partner can keep the table containing the second conversation out of the candidate’s view.

I checked the opening, the individually available prompts, the partner directions, and what the learner sees when choosing a retry. The [interviewer guide](<../Revision Library/Interview Preparation/03.02 - Java Screen Interviewer Guide.md>) gives the partner a separate path. The previous warning about visible footer text is resolved for these named cases.

### F1 · High · The project already answers the diagnostic change

1. Open the ten-minute worked project in 05.02, line 22. It explains how to compare canonical parameters and states that changing the period under an existing key conflicts.
2. Continue to the [short technical screen](<../Revision Library/Interview Preparation/03.03 - Short Technical Screen.md>), minute 11, line 14. The new request uses the same key with a different report period. The candidate is asked for the response and a test.
3. Compare the exposure guidance in 05.02 line 38, the partner table in 13.01 and the debrief in 03.03 line 24. The first two warn about the overlap with the missing report after a worker restart. The diagnostic says to credit this change only if new. None explicitly identify the earlier worked answer to this exact change.

There is a second way to reach the same decision. The retry panel in 03.01 line 32 asks about an existing key with a different amount before routing to the diagnostic. A different field does not make a fresh test of conflict handling. This is a risk during navigation even though the original closed article is clean. A learner who skips the worked example and never rehearses that decision can still get a genuinely new question.

**Correction and retest.** In the post-attempt guidance, map the project’s changed period, checkout’s changed amount and the diagnostic to one decision. Keep the specific change with the partner or reveal it at the point of assessment. A learner may still earn separate credit by independently designing a new test, such as verifying that the original job stays intact. Try three histories, with the project answer read, with a checkout variation already answered and with neither seen. Only the third supports a fresh conflict decision. If the alternate incident was also seen, offer review or another unseen case.

### F2 · Low · Maintain a reading check for alternate wording

The [source checker](<check-live-rounds.py>) rejected the earlier plain-text order-count disclosure. In memory it accepted “Two request logs cannot prove that money moved” in the checkout article, a paraphrase of the ownership follow-up and a cue inside the query prompt to check the other customer's order 7. These examples were deliberately inserted in test input. They are absent from the saved pages. The closure plan already acknowledges this limit.

For each changed route, read the preceding exercise, the complete closed article, the first opening and the retry panel in order. Ask what the learner could already answer. Add targeted checks for actual regressions. Avoid a broad ban on technical vocabulary.

## 2 · Shared deadlines

### Confirmed fixes

[Concurrent operations](<../Revision Library/Interview Preparation/07.02 - Concurrent Operations.md>) line 25 now supplies two active workers, one pending position, two permits and immediate rejection. The third **parent** is rejected after two active calls and a queued call. The first parent consumes seven of ten units. The slow operation still holds capacity until it exits. The controlled tests exercise a zero budget, expiry between submissions and expiry during permit acquisition. The [failure lab](<../Revision Library/Interview Preparation/07.03 - Concurrent Failure Lab.md>) still exercises cooperative and delayed termination.

Both full-budget changes in the previous review now fail for their intended reasons. I also changed only the unit at the ordinary timed get in each program. Passing milliseconds in place of nanoseconds produced `wrong terminal nanos`. Passing nanoseconds in place of milliseconds produced `wrong terminal millis`. These failures check the argument at the boundary without depending on timer precision.

### F3 · Medium · Clarify what expiry means to the caller

Two additional controlled schedules used the unchanged aggregation method and a temporary executor.

| Schedule | Result | Interview implication |
| --- | --- | --- |
| Let the parent begin its timed read, then run the queued body at clock 11 with a budget of 10. | The body skipped the dependency. The parent received `ExecutionException` with cause `TimeoutException`. Effects stayed at zero. | A caller handling only a direct timeout misses this path. |
| Finish the job on time, then advance the clock to 11 inside the last timed read before returning the completed value. | The parent returned the value at clock 11. | A bound on each wait cannot guarantee the instant the caller observes success. |

The note already cautions about effects after cancellation. Add one follow-up asking what the caller sees in each ordering. State whether a completed value observed late is acceptable. If the contract rejects that result, specify where to check the clock again. Neither schedule contradicts the narrower remaining-wait calculation.

### F4 · Low · The second parent has its own timed adapter

At 07.02 line 207 I changed only the second parent's `job.get(left, TimeUnit.NANOSECONDS)` to seconds. The program exited successfully. The queued work completes promptly on the happy path, so an excessively long wait is invisible there. The real code uses the right unit. Share the tested adapter or record the amount and unit after signaling that the second parent is queued. Keep the first parent's five-second safety guard distinct from the synthetic deadline.

## 3 · Interview evidence and recovery

I used the current [event functions](<../website/tests/interview-events.test.js>) and [recovery helper](<../website/tests/recovery-checks.js>) with synthetic input through Node. The fixture describes permitted behavior. A supplied positive task comparison represents a reader decision. These probes did not run an actual interview client.

### Confirmed fixes

- A pause immediately after “Try equality” preserves the cue in the transferred state. A failed reread leaves the original question intact. The next answer carries the cue once and a different subsequent answer is unassisted. A wrong-stage cue is rejected. The earlier answer-then-pause sequence also works.
- Starting with U01 familiar, presenting U02, switching locally to hiring manager and back yields an offer to review or stop. The same check passes for the technical pair when the partner supplies the earlier checkout exposure.
- The normal A-to-B confirmation flow, a failed reread invalidating a pending confirmation, another pause at B and later drift to C all pass. An unverifiable revision in my extra probe required confirmation and remained null after confirmation.
- A synthetic preview is refused at setup and on recovery. A clock tick reaching or exceeding the agreed limit closes the active session. Stop without feedback remains silent.

### F5 · High · Replaying one answer creates new evidence

The plan explicitly calls for checking duplicate evidence. The test at lines 204–224 checks two **different** traces. In the event handler at lines 110–116, every trace appends an observation under the current stage before advancing. It has no way to recognize delivery of the earlier answer again.

1. Use U02 with the reproduction question open, request the equality hint, pause and resume from the serialized state.
2. Send the same trace object twice. Its evidence is “5 succeeds.” Its next stage is diagnosis and next question is “Why?” Supply no new candidate response.
3. Pause and restore again. Both rows survive.

| Recorded stage | Recorded evidence | Recorded help |
| --- | --- | --- |
| Reproduction | 5 succeeds. | Try equality. |
| Diagnosis | 5 succeeds. | None |

This creates apparent independent diagnostic evidence where only a prompted reproduction was observed. The fixture does not issue a hiring score. The error is in the observation record.

**Correction and retest.** Tie an accepted answer to the open turn or a stable event identity. Reject a stale replay before consuming help or moving stages. Test duplicates before and after checkpoint transfer. Also accept identical wording when it is genuinely supplied in response to a different question. Comparing answer strings alone would lose valid work.

### F6 · High · Restoring a spent clock bypasses closure

The [session rules](<../skills/practice-interview/references/core/session.md>) require closure at the agreed time. The event clock enforces this only on a tick or when the learner reports zero time remaining. The recovery helper sets an eligible paused state active without comparing the elapsed and planned times.

| Synthetic checkpoint | Observed after successful reread |
| --- | --- |
| 20 elapsed of 20 planned | Returned the unanswered question. Accepted a new hint when no cue was pending. Another run accepted a new trace. |
| 21 elapsed of 20 planned | Returned the question and became active. |
| Elapsed time null | One tick converted the total to 1, losing the distinction between unknown history and a measured first minute. |

An ordinary active tick cannot create the first two checkpoints. Pasted checkpoints are explicitly treated as untrusted, and unmeasured time is supported. Check timing before returning a question, including after changed-revision confirmation. At the limit close on existing observations. Clarify a contradictory overrun or an unknown prior duration without inventing time. Retest with 19, 20, 21 and null, preserving opt-outs and no-feedback stop.

### F7 · Medium · Unknown exposure and exhausted choices stop halfway

The original fresh-credit bug is repaired. I also followed the route after transferring just the checkpoint. Starting with U01 familiar and U02 active, the new wrapper correctly knows only U02. After a switch away and back, U01 is selected again. With no explicit exposure answer, verification invites the learner and readiness presents the exercise with exposure still unknown. Sending a later exposure answer produced `Unexpected event exposure`. In the known-history branch, choosing review after `offer-review-or-stop` returned the same offer again.

The test at lines 238–253 supplies the answer inside readiness for a new task. It does not demonstrate asking about the missing history or hearing that the already selected task is familiar. The written rule is stronger. Ask before awarding fresh credit. Limit exported history to the permitted checkpoint. Add a branch for familiar, unknown and explicitly new choices, then test choosing review, replacing an exposed opening and stopping. Confirm review starts with no borrowed time or observations. The candidate can still decline to answer.

### F8 · Medium · Missing help and changed questions need a fallback

[The record format](<../skills/practice-interview/references/contracts/records.md>) permits an optional stage and short summary in `pendingHelp`. This works for a well-formed current checkpoint. The following probes bound what that result proves.

- Removing the field from a hinted checkpoint, as could happen in an older record, yielded a normal resume and `help: null` for the response. The field is optional, so this has the same shape as a genuinely unassisted pause. Do not assume every absent field hides a hint. Ask when the previous history is incomplete.
- A checkpoint with a 240-character cue resumed. The fixture directly stored a 241-character cue and its own next restore returned invalid. Exercise the intended sanitized summary or reconfirmation **before** export. Never silently drop help to meet the limit.
- After a successful reread requested confirmation of B, I changed the in-memory open question before confirming B. The fixture returned the changed question using the old reread. A separate same-stage question substitution also carried the earlier cue when the reader input still claimed a match. These are controlled state edits. They show the limits of a positive comparison flag. A real reader could reject the mismatch.

Bind the pending confirmation to the specific reread and unchanged task, changes and question. Invalidate it on replacement. Confirm that help belongs to that question before applying it. Retest with a same-stage question change, a valid unchanged confirmation and an older record whose assistance history requires reconfirmation.

## 4 · Lending and practice rotation

### Confirmed fixes

The [lending lab](<../Revision Library/Interview Preparation/09.04 - Lending and Regression Lab.md>) races two valid returns before checking two stale receipts and four malformed or invalid requests. Each rejected operation compares the assignments, ordered queue and last sequence number. The checker detects the saved queue-deletion fault. In separate temporary copies, removing loan 3 and advancing the sequence on an ambiguous input failed with `replay released winner` and `rejection consumed number`. A valid return then awards C number 5 and leaves B with 4 in the unchanged example. The decoded-fields boundary and the separate 2,000-operation comparison are appropriate.

I expanded [the calendar](<../Revision Library/Interview Preparation/12.03 - Plan by Time Available.md>) independently, resetting the pattern at each range. There were 187 slots across six alternative routes. The four compressed totals are 40, 40, 60 and 50 minutes for C, S, M and A. The 90-day schedule contains four Q, five T, 17 C, eight S and five M sessions. Reserving five extra coding groups for rehearsals is feasible within the 36-group directory. The senior transfer has a five-minute stopping point and an explicit 5 + 10 + 10 + 5 alternative. Both all-recall and all-coding fortnights now fail.

### F9 · Low · A single remaining reader cannot reveal reordering

The rejected-return checks start after A and B win, leaving only C. In a disposable copy I rotated the head of the queue to its tail on malformed multi-field input only when two or more people waited. The program passed. This defect was introduced for the probe. The independent history generator calls the normal return method, so it cannot trigger the changed adapter.

Add D behind C for a separate legacy test. Reject the same inputs, verify the order remains C then D and complete two further valid returns. Preserve the original two-winner race. No HTTP or persistence work is needed.

### F10 · Medium · Broader schedule checks protect counts better than learning purpose

The [schedule checker](<check-live-rounds.py>) lines 158–214 rejects the original fortnight failures. I changed one sequence at a time in memory and retained the valid key definitions, clocks and all other schedules.

| Change | Checker outcome | Lost purpose |
| --- | --- | --- |
| Replace days 1–23 of the month with R and keep the final week | Accepted | The initial sample and both learning cycles disappear. |
| Use Q on day 1, B on days 2–20, E on 21–35 and M on 36–45 | Accepted | The 45-day route has no technical and experience alternation. |
| Replace days 8–12 in the fortnight with RRRRX | Accepted | One transfer satisfies the stated minimum. Repeated changes across the block are no longer demonstrated. |

The first two are useful additional negative controls. The third is a policy choice, since the earlier review requested at least one change. Check the purpose of each block without fixing every letter in place. For example, require a technical and experience sample early in the month and both types in the alternating block. Check that the actual rotation uses different decisions during a real practice run. A feasible inventory cannot prove what a learner selected.

**Small timing clarification.** The four-Q rotation asks for ten minutes on an opening and a probe, then five on confirmation. The linked diagnostic schedules the changed-period question at minute 11. Treat that shortened Q as a sample and leave the change unobserved, or use the complete diagnostic and confirm the format separately. A learner should be able to distinguish those two outcomes.

## 5 · Verification and reconciliation

### What the local run established

| Check | Review result |
| --- | --- |
| Website | All 45 tests passed with no skips. This includes the offline technical switch, paused debugging, package and prompt tests. The clean production build succeeded. Five existing DSA archive references fell back to plain text. All 282 exports were previews. All 12 General prompt bodies matched their local sources. |
| Reader view | 37 public interview notes including 31 rehearsal pages. All 161 closed panels and 81 tracked reveals passed. Complete program text matched. The checkout links to the diagnostic and incident were in panel 5, the project scenario link in panel 4, and the paired schedule rendered as a table in panel 9. Guide and return destinations were present. The download opening and answer stayed in separate panels. |
| Source and integrity | Before this report, 733 local Markdown links across 47 files. Both skill copies agreed on 63 files. The working-tree whitespace check passed. |
| Programs | The full checker with `--junit` exited successfully. Five Java programs, two original failure modes, nine deliberate mutations, 6,000 Java comparisons, 500 Python comparisons, SQLite, the schedule checks and three JUnit/Mockito cases ran. Mockito warned about dynamic agent loading. |
| Additional review | I ran seven disposable Java variants or harnesses, in-memory article and calendar substitutions, and separate event sequences against the existing helper definitions. No exercises, test files, skill records or prior plans were edited. |

For the baseline, run `npm test` and `npm run build` from `website`. At the root run `python -X utf8 maintenance/check-live-rounds.py --junit --build website/build` and `git diff --check`. In this review the example suite ran alongside the build. I applied the rendered check to the completed output separately. The probes described above go beyond the baseline. The new counterexamples have not been added to the regression suite.

### Disposition of every partial action in the preceding review

| Earlier action | Current decision | Evidence |
| --- | --- | --- |
| 1.2 · Exposure | Keep open for the retry sequence | Early cues were removed. F1 connects the worked project and the two variations of the same request-key decision. |
| 2.1 · Fan-out | Close the named defect | The opening supplies capacity and admission now checks expiry. F3 is a teaching clarification about the observed outcome. |
| 2.2 · Negative controls | Close the named defect | Both original final-call substitutions and the new unit probes fail. F4 covers another callback in the demonstration. |
| 5.2 · Interruption evidence | Keep open | The original sequences work. F5–F8 cover duplicate answers, expired checkpoints, incomplete exposure history and confirmation boundaries. |
| 6.1 · Regression run | Close at the stated local scope | The named disclosures are caught and rendered paths were inspected. F2 documents why this still needs a reader. |

The smaller solo handoff, combined schedule, malformed-return, fortnight, rotation and senior transfer findings were addressed. F9 and F10 are additional coverage recommendations. They do not invalidate the recorded correct lending run or the six actual calendars.

### External evidence and limits

A fresh read of the [public scenario file](https://github.com/rokerzsa/preprev/blob/master/Revision%20Library/Interview%20Preparation/02.04%20-%20Interview%20Preparation%20-%20Engineering%20Practice%20Scenarios.md) returned blob `cbaccd970142ea11a5629eebbf7589113474c7dd`. The last exercise was D04 followed by the closing section. None of the 12 new General headings were present. The blob identifies the file content. It is insufficient to claim a verified release. No push, publication, native Obsidian session, live host run or real candidate assessment occurred.

Keep original item 11.5 open. Once a matching public source is available, verify the source before any invitation. Repeat both hint and pause orders, an unavailable reread, a changed revision with a second pause, a duplicate answer, an expired checkpoint, a return to a familiar round and a silent stop. Check the initial page, first reveal, guide link and return view in native reading mode on 03.01, 05.02, 06.01, 08.03 and 13.01. A local HTML check cannot establish client behavior or learning outcomes.

## Recommended order

1. **Protect the evidence record.** Address F5 and F6 first. A duplicated answer should count once, and a finished session should stay finished across transfer.
2. **Clarify what is new.** Resolve F1 and F7 together. Test the project-to-diagnostic route and a previously familiar task after transfer. Confirm that choosing review actually works.
3. **Finish the recovery checks.** Use F8 to test incomplete records and edits between confirmation steps. Leave uncertain help or timing ungraded until clarified.
4. **Fold the remaining checks into routine maintenance.** Use F2–F4 and F9–F10 when editing those examples. Retain the current live-screen focus and the separate release checks. No broader library rewrite is warranted by these results.
