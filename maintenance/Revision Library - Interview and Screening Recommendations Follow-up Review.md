# Interview and screening · six-phase follow-up review

**23 December 2026** · [Follow-up implementation plan](<Revision Library - Interview and Screening Recommendations Follow-up.md>) · [Previous review and acceptance tests for A–E](<Revision Library - Interview and Screening Recommendations Review.md>)

## Decision

**All five original examples now pass. Three phases meet their full local criteria and three are partial.** The most important remaining issues concern learner control. The offline interview model can lose a shorter time limit when the earlier elapsed time is uncertain. It can also recommend opening an editor that the learner declined during a pause.

The current local practice sequence is internally consistent. The calendar links to the correct diagnostic, the change is in the third panel at minute 11 and the partner instructions distinguish prior exposure from independent work. The issues in phases 4 and 5 concern what the maintenance checks would do after an edit.

| Phase | Previous finding | Verdict | Basis |
| --- | --- | --- | --- |
| 1 · Cue attribution | A | Met | Disputed help requires an explicit answer for the current question. The old text stays out of new evidence. |
| 2 · Time limits | C | Partial | The original five update points pass. A positive limit can still be dropped during time correction. |
| 3 · Setup pause | B | Partial | The pause now holds. An opt-out made during it can be lost. One local resume path requests an action it will then ignore. |
| 4 · Partner guidance | D | Met with a quality issue | Contradictory guidance fails in both formats. A harmless formatting edit can break the negative test itself. |
| 5 · Linked timing | E | Partial | Direct timing changes fail. Exchanging two panel labels can still put the change inside the sample. A wrong calendar destination can also pass. |
| 6 · Integration | A–E | Met locally | The saved tests, combined rehearsal, examples and rendered checks were reproducible. External checks remain conditional. |

### Priority order

| ID | Priority | What to change | Why |
| --- | --- | --- | --- |
| 1 | High | Preserve a new limit while reconciling elapsed time | The model still showed eight minutes left and accepted a hint when the new limit was reached. |
| 2 | High | Accept editor refusal even while setup is paused | A refusal must take effect before any later launch decision. |
| 3 | Medium | Restore the pending budget question before source verification | The suggested next action can stall recovery. |
| 4 | Low | Run the partner-rule test against the same normalized text it validates | Formatting alone can produce a misleading failure. |
| 5 | Medium | Check each diagnostic label against the content it actually opens | The change can be labeled minute 7 while all expected headings remain present. |
| 6 | Medium | Verify the destination of the calendar’s Q link | A valid link can lead to a different exercise while the checker continues to inspect 03.03. |

I reviewed the working tree at `326e338`, including untracked material. I used the [session instructions](<../skills/practice-interview/references/core/session.md>), [record contract](<../skills/practice-interview/references/contracts/records.md>), [offline event model](<../website/tests/interview-events.test.js>), [recovery checks](<../website/tests/recovery-checks.js>) and [library checker](<check-live-rounds.py>). Line references below refer to that snapshot. The additional probes used synthetic General debugging attempts, state-only JSON transfers and temporary in-memory edits. No tool was launched for a learner. The report is the only new review artifact.

## Phase 1 · A · Cue attribution

**Met.** The recovery check at lines 91–95 asks for clarification when the attribution is inconsistent. Event lines 153–183 now distinguish disputed attribution from unavailable wording. The request ID, unchanged checkpoint and question must all match. A conflicting cue needs a direct answer about this turn. A valid cue with unavailable wording still counts as assistance.

I repeated four conflicts in both directions. I changed only the turn, only the question, only the help status, or both turn and status. For each of the eight runs I first submitted an outdated reply after a new request. I then tried decline, null description, summary alone, denial paired with a summary and an empty reply.

- All **40 ambiguous replies** left the original state unchanged. The outdated replies left the new request usable.
- All **eight explicit resolutions** worked. Confirmation used the newly supplied safe summary. Denial produced an observation with no assistance. The disputed text was absent after resolution.
- The retained cases at event lines 555–614, 934–966 and 1153–1179 cover ordinary cues, compatible older records, redaction, unavailable wording and a generic marker after confirmation.

No remaining failure was reproduced within A. Continue to keep a disputed record ungraded until the learner responds about the specific question.

## Phase 2 · C · Time limits

**Partial.** At the original five update points, the saved matrix covers two limits with and without transfer. I separately replayed the original event order, including a failed source read and an unresolved replacement budget. The following outcomes matched the plan.

| Update point | Zero remaining | Two minutes remaining |
| --- | --- | --- |
| Familiarity choice | Closed before opening | Closed at two minutes |
| Budget clarification | Closed before opening | Kept the cap through agreement |
| Replacement awaiting source | Ignored the later valid read | Closed at two minutes |
| Verified and ready | Withheld the opening | Closed at two minutes |
| Active | Closed immediately | Closed at two minutes |

The earlier fresh 15-minute agreement, same-round reselection, final millisecond and explicit extension tests passed. The timing tests near lines 1188–1250 start with usable elapsed time.

### 1 · A new limit can disappear during recovery

**Reproduction.** Begin a 20-minute U01 attempt, pause and transfer it. Test an imported elapsed value of `null`, then repeat with 21 minutes. Both are supported recovery cases.

1. Resume with a matching read. The model asks for time clarification.
2. Give a new availability limit of two minutes through `remaining(2)`. It asks for clarification again.
3. Correct the earlier usage with `correct-elapsed(10)` and resume.
4. Advance two minutes. The attempt remains active at 12 of 20 minutes and accepts another hint. The new limit should have closed it at 12 of 12.

**Controls.** Zero closed immediately in both imported states. With ten minutes already known, the two-minute reduction worked. Directly using `correct-remaining(2)` also closed on time, but that event derives 18 minutes of prior use from the old total. It cannot express both facts when the learner used ten minutes and now has only two more available.

**Cause.** Event lines 116–128 return before recording a positive reduction if elapsed time is unknown or excessive. Lines 139–151 can then correct the old clock without retaining the new availability. This matters when the learner’s circumstances change during a break.

**Acceptance test.** Keep a pending upper limit while resolving the historical elapsed time. After correction use the smaller of the confirmed availability and unused budget. Keep zero immediate, require agreement for any extension and preserve the cap through another transfer and replacement. At expiry reject further hints, traces and openings.

## Phase 3 · B · Setup pause

**Partial.** The original premature invitation is fixed. Pausing in source selection or readiness now blocks progress through review, replacement, a new verification, opening, hints and ticks. A matching local reread restores the pending review choice. A transferred setup requests confirmation before choosing a source and rechecks exposure. It contains no unrevealed task key. Explicit review, replacement and silent stop passed.

### 2 · Declining the editor during a pause has no effect

I started with the editor preference pending and varied only when I issued `decline-editor`. The five paths were source selection, verified readiness, an unanswered familiarity choice, transferred setup before resume and transferred setup awaiting restart confirmation.

| Refusal timing | Result across all five paths |
| --- | --- |
| Immediately before pause | Status remained `declined`. Only the opening question was returned. |
| While paused or waiting for setup confirmation | Status remained `pending`. The eventual output was `['open', 'Which event?']`. |

The second result is an instruction emitted by the synthetic model. No actual editor opened. Event lines 130–136 route paused setup events to `resumeSetup` before the opt-out handler at lines 282–285. The new setup tests at lines 1251–1328 start with the editor already declined, so they establish retention of a previous decision.

**Acceptance test.** Let refusal update the preference without resuming the exercise or consuming the pending choice. Repeat all five paths from an undecided state. Verify that the refusal survives rechecking, transfer, replacement and silent stop. Keep a positive control for a learner who explicitly wants the editor.

### 3 · One resume path asks for verification too early

Start in `source-pending`, set five minutes remaining, request replacement with uncertain scope, then pause. Reduce availability to two minutes and resume locally. The model returns `verify` while `replacementTime` is still `pending`. Following that instruction with a valid proof produces no output and leaves the same state. Explicitly resolving the budget with `useRemaining` permits verification again.

Local ready and active attempts, and a transferred setup after restart, correctly returned `clarify-budget`. The source-pending return at lines 76–78 overlooks the choice that the guard at line 252 enforces. The smaller time limit is preserved. The problem is knowing which answer the model needs next.

**Acceptance test.** While a budget choice is outstanding, request it before verification on every resume route. Once answered, verify the correct selection exactly once. Keep the two-minute cap, the ability to stop and the ordinary source retry when no choice is pending.

## Phase 4 · D · Partner guidance

**Met with a quality issue.** I walked through the [checkout retry](<../Revision Library/Interview Preparation/03.01 - Java Backend Live Screen.md>), [worked project](<../Revision Library/Interview Preparation/05.02 - Project and Leadership Conversations.md>), [diagnostic](<../Revision Library/Interview Preparation/03.03 - Short Technical Screen.md>) and [partner directions](<../Revision Library/Interview Preparation/13.01 - Live Interview Rehearsals.md>). The eligibility paragraph is in partner panel 10. It agrees with the project warning and diagnostic debrief.

| Learner history | Decision to credit |
| --- | --- |
| Read the ten-minute export answer | The conflict decision is review. |
| Already handled a changed amount under the same request identity | The equivalent decision is review. |
| Neither, including an ordinary checkout timeout alone | Assess the first unprompted response to the conflict. |

A new regression test can earn separate credit if the learner proposed it independently before seeing the check. Both formats rejected the reversed rule and the contradictory addition from the last review. The earlier answer-disclosure controls still failed in the right places. The harmless keyboard direction passed.

### 4 · Formatting can make a negative test report a false failure

In a temporary copy of 13.01 line 83, I put bold markup around just the word “third”. The route check accepted the unchanged meaning. The complete Markdown check failed with `Accepted contradictory partner credit`. No contradiction had been added. Doubling spaces passed both checks. Single-asterisk italics failed the policy comparison itself.

The comparison at checker lines 544–551 strips double asterisks and normalizes whitespace. The negative test at lines 609–621 edits the unnormalized sentence. With bold inside it, the replacement pattern finds nothing and passes an unchanged copy to the validator. The resulting message implies that a bad rule was accepted.

**Acceptance test.** Normalize the policy and the control input consistently. Assert that the intended edit actually happened before interpreting a result. Exercise whitespace, bold and italic presentation of the approved rule and both genuine contradictions. Keep the manual history check whenever the policy changes.

## Phase 5 · E · Linked timing

**Partial.** The [calendar](<../Revision Library/Interview Preparation/12.03 - Plan by Time Available.md>) currently points to 03.03, and its 10 + 5 minute sample agrees with the 15-minute diagnostic. The trace and decision are at minutes 3 and 7, the change opens at 11, the comparison starts at 13 and the closing interval ends at 15. Direct edits to minute 9 or 10, a 20-minute header, an overlong debrief and an inconsistent stop all failed. Numeric wording and valid later-week reorderings passed.

I expanded all six schedules independently. The 90-, 45-, 30-, 14- and seven-day routes plus the one-day compressed route cover **187 day slots without gaps within each plan**. The later 90-day blocks retain four application weeks and four mixed weeks. The 45-day route alternates eight technical and seven experience sessions in days 21–35. The month closes with the seven-day route. The fortnight retains three transfer sessions. The checker rejected 23 invalid schedule variations, accepted eight valid alternatives and rejected seven faulty Q instructions and five direct script changes.

### 5 · A correct list of headings can label the wrong panels

I exchanged only the labels “Minute 7 · Decision” and “Minute 11 · Change” on 03.03. The transaction question then carried the minute-11 label and the changed-period question carried the minute-7 label. This could lead a learner doing the ten-minute sample to open the conflict question early.

The source, route, schedule and rendered checks all accepted the swap. Checker lines 300–320 collect timing values by title from visible article text. Lines 555–571 check the order of prompt bodies independently. Both sets of facts survive a label exchange. The real page still has the correct pairings.

**Acceptance test.** Check each callout title and body together, using the corresponding summary and body in rendered HTML. Assert that the first two prompts precede the cutoff in order, the third prompt is the change at minute 11, and comparison and debrief follow. Retain a label-only swap as a negative control.

### 6 · The checker assumes the destination of the Q link

I redirected only the calendar’s Q diagnostic link to the existing 30-minute checkout screen, leaving the link label and times unchanged. The source link, route, Markdown and calendar checks all passed. The rendered check also accepted the equivalent change to the destination. Both files existed, so the ordinary link check did its job. The timing check continued to inspect 03.03 regardless of which page the learner would reach.

**Acceptance test.** Resolve the Q row’s actual destination in Markdown and HTML. Confirm it selects the intended exercise and validate that exercise’s timing. Test a link to another valid note, a missing target and the current correct link. Keep ordinary unrelated calendar links independent.

## Phase 6 · Integration and verification limits

**Met locally.** The combined scenario passed again. I transferred setup without a visible question, replaced familiar work, delayed source verification and reduced availability from five minutes to two. A second transfer contained a disputed cue. A decline kept the turn ungraded. A reduction to one minute invalidated the previous clarification. A new, explicit denial produced one unassisted observation, the attempt closed on time and an earlier editor refusal survived.

| Check | Fresh result |
| --- | --- |
| Website suite | All 74 tests passed with zero skips. The new review probes were separate experiments. |
| Rendered verification | I checked the existing completed Docusaurus output, including article links and the controls above. It contained 38 public interview articles, 32 rehearsal notes, 174 closed panels and 81 tracked reveals. All 282 exports were previews. The 12 General bodies matched local sources. I did not run a new build. |
| Executable material | Five Java examples, two expected original failures, 15 deliberately altered variants, 6,000 differential checks, 500 Python comparisons, SQLite and three offline JUnit/Mockito cases passed. The dynamic-agent warning remains. |
| Integrity | The seven implementation files passed the scoped diff, whitespace and conflict-marker checks. Both skill trees matched across 63 files. Before this report the checker resolved 952 local Markdown links across 61 files. |

### Repeat the retained checks

Run from the repository root with an existing completed website build. Regenerate the site after published content changes. The extra probes above document cases beyond the saved suite.

~~~powershell
Push-Location website
npm test
Pop-Location
python -X utf8 maintenance/check-live-rounds.py --junit --build website/build
~~~

### External status

The [public scenario file](https://github.com/rokerzsa/preprev/blob/master/Revision%20Library/Interview%20Preparation/02.04%20-%20Interview%20Preparation%20-%20Engineering%20Practice%20Scenarios.md) on `master` still ended at D04 when checked. Blob `cbaccd970142ea11a5629eebbf7589113474c7dd` contained none of the twelve General exercise headings. The release prerequisite for original action 11.5 remains unmet.

After an authorized matching release, verify each task before inviting the learner. In real chats repeat the disputed-cue, paused opt-out, setup restart, corrected-time and silent-stop cases. In native Obsidian check the folded opening, first reveal, guide and return paths on 03.01, 05.02, 06.01, 08.03 and 13.01, plus the Q link and panel titles. No publication, real interview, native-client trial or human learning assessment was performed.
