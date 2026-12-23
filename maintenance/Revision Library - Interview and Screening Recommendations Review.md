# Interview and screening · recommendations review

**23 December 2026** · [Seven-phase implementation plan](<Revision Library - Interview and Screening Recommendations Plan.md>) · [Review that defined R1–R6](<Revision Library - Interview and Screening Remaining Issues Review.md>)

## Decision

**Four phases meet their local criteria. Three are partially resolved.** All six original reproductions now behave as requested. Additional tests exposed three remaining problems in the offline interview model. A cue can be attributed to the wrong response, a pause can be lost before the first question, and a shorter time limit can be ignored during replacement. The last case allowed an opening after the learner had zero time left.

The current retry instructions and calendar are usable. I found two limits in how future edits are checked. Neither represents an answer exposed in the current notes or an incorrect duration on the current calendar.

| Phase | Recommendation | Verdict | Main evidence |
| --- | --- | --- | --- |
| 1 | R1 · Identify the pending request | Met | Duplicate help replies and revision confirmations failed without consuming their replacements. |
| 2 | R2 · Resolve uncertain assistance | Partial | All four requested record types passed. A cue explicitly pointing to another turn still counts against this one after a decline. |
| 3 | R3 · Wait for the familiarity decision | Partial | The choice holds ordinary progress. Pausing before opening leaves the model ready and permits an invitation without resume. |
| 4 | R4 · Honor the replacement limit | Partial | The original five-minute cap survives replacement and transfer. A subsequent reduction can be dropped while the replacement is being arranged. |
| 5 | R5 · Keep the retry independent | Met | All three answer disclosures failed in Markdown and generated HTML. The harmless keyboard sentence passed. |
| 6 | R6 · Check calendar purpose and timing | Met for the planned controls | Both later blocks, alternate orders and the Q split passed. The diagnostic itself can drift from the calendar without a failure. |
| 7 | Integrated verification | Met locally | The suite, examples, rendered pages and walkthroughs were reproducible. Additional probes below extend the saved suite. |

### Scope and priorities

I reviewed the working tree at `326e338`, including untracked tests and maintenance files. I checked each plan item against the preceding review’s acceptance test, read the written guidance and ran the tests. The additional event sequences used synthetic General live-debugging exercises U01 and U02. I changed only temporary inputs or in-memory copies for the probes. The line numbers below refer to this working tree.

**Fix the time and evidence issues first.** If a learner says time is up, stop at once. If a cue points to another question, keep the current response ungraded until its own assistance is known. Next, make pause work during setup. Keep the two content checks below as maintenance improvements.

## Phase 1 · R1 · Request identity

**Met.** In the [event model](<../website/tests/interview-events.test.js>) lines 80–139, a reply must match its private request ID and an unchanged checkpoint. Revision consent also matches the reread revision. Fresh requests replace the old authorization. A state-only transfer omits the private requests. The [session rules](<../skills/practice-interview/references/core/session.md>) line 31 and [record guide](<../skills/practice-interview/references/contracts/records.md>) line 34 describe how to handle an ambiguous reply in conversation.

The retained tests at lines 804–870 cover repeated wording, changed tasks, repeated unknown revisions and transfer. I additionally ran two successive turns with the **same wording and stage**, two oversized cues, distinct safe summaries and a null source revision each time. I replayed each old clarification and consent before the current one. The entire waiting session stayed unchanged on each replay. The correct replies then produced “A details” and “B details” in order, both locally and after transferring the state at each pause.

The identifiers protect replies to requests. Whether a pasted cue belongs to the current answer is a separate question, tested next.

## Phase 2 · R2 · Assistance history

**Partial.** I crossed four input shapes with four replies. All 16 expected outcomes passed. “Wait” means the model stayed paused without adding an observation. “Assisted” means a valid reread and a subsequent response retained a marker. An explicit denial of help conflicted with records that already established a cue.

| Imported history | Null summary | Decline details | Explicit no help | Help confirmed, no text |
| --- | --- | --- | --- | --- |
| Older `clarify` with a turn ID | Wait | Wait | No help | Assisted |
| No turn or help history | Wait | Wait | No help | Assisted |
| Prior cue with text and no contrary attribution | Assisted | Assisted | Wait | Assisted |
| Current `redacted` | Assisted | Assisted | Wait | Assisted |

### Finding A · High priority · A mismatched cue can be assigned to the current answer

**Reproduction.** Start U01, give a short cue and pause. In a transferred copy, set only `pendingHelp.turnId` to an earlier ID. In a separate run, leave the ID alone and change only `pendingHelp.question` to a different question. These intentionally inconsistent records test the import path. Recovery correctly requests clarification in both cases.

Reply to the **current** request with the current question and `declined: true`. The model returns `verify`, resumes after a matching read and records “Assistance given, details unavailable” on the new trace. A third copy with a stale turn ID and `helpStatus` of `none` also became `given`. The learner had never confirmed that the earlier cue applied here.

**Cause and impact.** [Recovery checks](<../website/tests/recovery-checks.js>) lines 91–95 detect mismatched attribution. Event line 87 treats the presence of any pending cue as proof of help for this turn. The clarification then replaces the original attribution. A valid response to a clarification can therefore attach unrelated help to the current work. The tests near lines 492–518 provide an affirmative summary for mismatches. Lines 871–903 test refusals without a conflicting ID or question.

**Acceptance test.** Distinguish missing wording from conflicting attribution. On a mismatched ID, question or status, preserve the discrepancy and ask whether this particular response received help. Silence, a null description or decline must leave it ungraded. Test explicit resolution in both directions, a correct same-turn cue, generic redaction and old records without contradictory fields. Confirm that no text from an earlier task is carried over.

## Phase 3 · R3 · Familiarity and interruption

**Partial.** The existing 24 replacement and switch combinations and 12 choice scenarios pass. Reporting familiarity holds the opening, hint, tick and trace. An explicit review proceeds once, replacement keeps the known decision out of the fresh choices and silent stop closes. Active attempts retain the unresolved choice across a JSON transfer.

### Finding B · Medium priority · A pause before the opening is ignored

1. Resume a transferred U01 attempt, switch to live debugging and verify U02. The model asks about exposure because earlier history is incomplete.
2. Report familiarity. The model offers review or replacement. Send `pause` before choosing. The phase remains `ready`.
3. Choose review without resuming. The model returns `invite`. In a local session the sequence `familiar → pause → review → ready` presented the first question and entered `active`. After opening, the equivalent pause correctly stayed paused.

The event model allows pause through the familiarity guard at line 185, but the ready branch at lines 232–233 returns before the pause handler at line 286. The new matrix at lines 904–952 invokes pause only when the question has opened. Its pre-opening transfer cases start with history imported from an earlier exercise.

**Transfer boundary.** Copying the resulting ready state alone and choosing review caused an exception when the model tried to add to a missing history set. This is a defensive test of an unsupported recovery path. A separate synthetic setup record explicitly set to `paused` returned `clarify` and stayed paused. The ordinary same-session missed pause already establishes the gap without either edited input.

**Acceptance test.** Pause during both source verification and readiness, before and after a familiarity report. Require an explicit resume before any invitation, launch or timer. Keep the pending choice, decline and known exposure. When setup information is unavailable after transfer, return safely to setup and reverify the choice. Preserve the rule against exporting an unrevealed task. Retest review, replace and silent stop.

## Phase 4 · R4 · Replacement time

**Partial.** The original scenario now closes correctly. After ten minutes used, a five-minute limit starts the replacement at zero elapsed with five minutes available. It closes after five minutes locally and after transfer. Explicitly granting a new 15 minutes works. The tests at event lines 953–1090 also cover uncertainty, the last millisecond, zero, corrected time and removal of discarded evidence.

### Finding C · High priority · The latest time limit can be lost before verification

I repeated the ten-plus-five scenario, then reduced availability again. I changed only the point at which the learner said two minutes or zero minutes remained. No checkpoint editing was required.

| When the new limit arrived | Two minutes left | Zero minutes left |
| --- | --- | --- |
| Deciding whether to keep familiar work | Closed after two minutes | Closed before opening |
| Clarifying the replacement budget after a pause and transfer | Still active after two minutes, with a five-minute budget | Presented U02 and stayed active |
| Waiting for the replacement source after a failed verification | Still active after two minutes, with a five-minute budget | Presented U02 and stayed active |
| Replacement verified, before the opening | Closed after two minutes | Closed before opening |
| Replacement already active | Closed after two minutes | Closed immediately |

**Reproduce the two failures.** In the first case, request a replacement with uncertain scope, pause, transfer and recover to `clarify-budget`. Send `remaining(0)`, then choose to use the remaining time. In the second case, replace U01, supply no matching source yet, then send `remaining(0)`. In either case, supply the valid U02 source and complete ordinary readiness. The question appears despite the zero update. Replacing zero with two leaves three unused minutes on the original five-minute clock after one two-minute tick.

The pending-budget guard at line 170 drops the update. The source-pending branch at lines 212–231 accepts verification but drops time updates too. The working paths apply the limit at lines 186–192 and 259–264. There is a related policy boundary. Switching back to the same debugging round selected U02 with a fresh 20-minute budget after a five-minute limit. A genuinely new interview gets a fresh plan. A change of task within the same appointment needs an explicit decision about that limit.

**Acceptance test.** Apply the latest availability across setup, source retry and budget clarification. Close at zero before another opening. Preserve a smaller positive cap even while an ambiguous restart remains unresolved. Only an explicit agreement can extend it. Repeat the table with and without transfer, retain the fresh-15 and last-millisecond controls and verify that a delayed successful read cannot reopen a closed attempt.

## Phase 5 · R5 · Independent retry

**Met.** I followed the [checkout retry](<../Revision Library/Interview Preparation/03.01 - Java Backend Live Screen.md>), [interviewer guide](<../Revision Library/Interview Preparation/03.02 - Java Screen Interviewer Guide.md>), [project exercise](<../Revision Library/Interview Preparation/05.02 - Project and Leadership Conversations.md>), [short diagnostic](<../Revision Library/Interview Preparation/03.03 - Short Technical Screen.md>) and [partner guidance](<../Revision Library/Interview Preparation/13.01 - Live Interview Rehearsals.md>). The ordinary checkout makes the counter, self-call and lost response familiar. It leaves the changed-parameters decision available. The worked export solution and an earlier checkout variation with a changed amount each make that decision review. Someone who saw neither can answer independently. Credit for a new test depends on proposing it before seeing the comparison.

The current change appears only in diagnostic panel 3. The project warning is in panel 4 of its own article. The diagnostic retry guidance appears in panel 5 and the private eligibility comparison in partner panel 10. The guide, return, incident, project, coding and transfer destinations resolved in generated articles.

I inserted the exact project answer into checkout panel 5 and diagnostic panel 1, then separately supplied the unchanged-job test in diagnostic panel 3. Both Markdown checks and the HTML checks rejected all three. Seven earlier faulty HTML variants also failed. The unrelated keyboard instruction passed. The [shared checker](<check-live-rounds.py>) at lines 482–549 now tests the decision and regression test separately.

### Quality observation D · Low priority · The private rule can contradict itself

I retained the correct sentence in the partner panel and appended “Give fresh conflict credit to the first two histories too.” The Markdown and rendered checks accepted it. The existing guard checks for a required sentence and a specific negation. This illustrates the manual review boundary already acknowledged in the plan. **The contradictory sentence is absent from the real article.**

Keep the private three-history walkthrough as the acceptance check whenever this guidance changes. Have the reviewer state the credit decision for each history and check the independent test separately. Adding increasingly long lists of prohibited phrases would give limited assurance.

## Phase 6 · R6 · Schedule mix and diagnostic timing

**Met for the requested controls.** I expanded the [calendar](<../Revision Library/Interview Preparation/12.03 - Plan by Time Available.md>) independently and checked the day ranges, with no gaps or overlapping dates. The six routes total 187 slots. The checker rejected 23 invalid block variations, accepted eight alternatives and passed seven timing controls.

| Route | Verified content |
| --- | --- |
| 90 days | Four opening weeks of QCKBCER, four application weeks of SDCKBER, four mixed weeks of MTECDSR and six closing days of BCTEMR. The rotation totals remain 4 Q, 17 C, 8 S, 5 T and 5 M. |
| 45 days | Three repair blocks each have a technical retry. Days 21–35 alternate eight technical and seven experience turns. Each closing block has a mock and additional practice. |
| 30 days | CTE opens the route. Each practice block includes six qualifying slots. The last week matches the seven-day route. |
| 14 days | Setup, five format days, three transfer sessions in the next five days, rehearsal and recall. |
| 7 days | QBCTEMR, from diagnosis through recall. |
| 24 hours | The single compressed round totals 50 minutes across 5, 30, 10 and 5 minutes. |

Both previously accepted substitutions that concentrate recall in days 29–56 or 57–84 now fail even with preserved totals. Reordering those weeks to `BCKDERS` and `ECSTMRD` passed. A twenty-minute opening failed. Numeric 10 and 5 worked in place of the words. The short version stops at ten minutes, reserving five for format and gap identification. The full 15-minute version includes the change and debrief. The actual diagnostic still reveals the change at minute 11.

### Quality observation E · Medium priority · The calendar does not check the linked script

The clock checks at checker lines 269–321 compare the Q row, instructions and rotation inside 12.03. In separate in-memory edits to **03.03 alone**, I moved “Minute 11 · Change” to minute 9 and changed the declared duration from 15 to 20 minutes. The Markdown, route and session checks accepted each edit. The rendered checks did too. Panel 3 still had the expected content, so the order check passed even though the change now fell inside the short sample.

**Acceptance test.** Compare the linked diagnostic’s duration, change heading and closing interval with the two Q versions. Reject a change at or before the sample cutoff, a different full duration or a debrief outside the stated session. Keep the current valid numeric forms and alternate calendar orders. These are checks for published defaults, independent of a learner’s personal adjustments.

## Phase 7 · Integrated verification

**Met locally.** The checks ran against the current notes and tests. For the rendered pass I used the existing completed Docusaurus output in `website/build`, including its article navigation. I did not launch a fresh production build during this review. The earlier plan described a separate temporary article render.

| Verification | Observed result |
| --- | --- |
| Website | 68 tests passed with zero skips. I ran the additional review sequences separately. |
| Rendered output | 38 public interview articles, including 32 rehearsal notes. All 163 closed panels and 81 tracked reveals passed. All 282 interview exports were previews. The 12 General prompt bodies matched their local source. |
| Executable material | Five Java programs, two expected original failures, 15 deliberately altered copies, 6,000 differential comparisons, 500 Python comparisons, SQLite fixtures, 36 coding groups and three offline JUnit/Mockito cases passed their checks. |
| Integrity | All seven plan items were marked complete. The nine files covered by the implementation plan passed the whitespace and conflict-marker scan and scoped diff check. The two skill packages agreed across 63 files. The initial scan resolved 881 local Markdown links across 57 files. |

### Reproduce the saved checks

Run from the repository root with the website dependencies, Java 21, Python and cached Maven artifacts. The last command expects an existing complete website build. Regenerate it from the website directory after changes to the published material.

~~~powershell
Push-Location website
npm test
Pop-Location
python -X utf8 maintenance/check-live-rounds.py --junit --build website/build
~~~

### External evidence and limits

I rechecked the [public scenario source](https://github.com/rokerzsa/preprev/blob/master/Revision%20Library/Interview%20Preparation/02.04%20-%20Interview%20Preparation%20-%20Engineering%20Practice%20Scenarios.md) on `master`. Blob `cbaccd970142ea11a5629eebbf7589113474c7dd` still ends its numbered exercises at D04 and lacks the 12 General headings. Original action 11.5 remains conditional on a matching authorized release. Verify task identity before a real invitation. Then repeat the conflicting-cue, setup pause, delayed confirmation, zero-time and silent-stop cases across actual chats. Inspect the folded opening, guide and return paths in native Obsidian on 03.01, 05.02, 06.01, 08.03 and 13.01.

No publication, live candidate scoring, native-client trial or human learning study was performed. The event results establish behavior of the offline test model. The content probes establish what the maintenance checks would allow through on a future edit. This review adds only this report.
