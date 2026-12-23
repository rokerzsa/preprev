# Interview and screening · remaining issues review

**23 December 2026** · [Seven-phase implementation plan](<Revision Library - Interview and Screening Remaining Issues Plan.md>) · [Preceding closure corrections review](<Revision Library - Interview and Screening Closure Corrections Review.md>)

## Decision

**All seven phases were implemented. Six meet their stated local criteria. Phase 1 remains partial.** The earlier failure examples now pass on newly created attempts. One important assumption still fails under replay. When two questions have identical wording, an old reply about a hint can become evidence about the wrong turn.

For live revision, keep the existing notes and calendars in use. If a checkpoint is ambiguous, reconfirm the help for the current question before scoring. When the learner reports familiarity, wait for the choice to continue or replace. Confirm the time available for a replacement if the learner has a hard stop.

I reviewed the working tree at `326e338`, including uncommitted and untracked material, against all ten checked items in the plan. I treated a reproduced violation of a stated behavior as partial. I recorded narrower test coverage and decisions the plan leaves open separately. The interview events below come from a synthetic authoring model. They establish what its tests allow. No candidate records or live interview transcripts were used.

| Phase | Verdict | Evidence and remaining boundary |
| --- | --- | --- |
| 1 · Assistance and turn identity | Partial | Direct hint and answer replay is blocked. A new request for clarification can accept an earlier reply. Older records also need an unambiguous way to confirm the absence of help. |
| 2 · Familiarity before opening | Met | All 24 combinations retain familiarity. The model permits progress while a choice is still outstanding. |
| 3 · Agreed clock | Met | All four update rates close at the same instant. A replacement after shortening the time needs a clearer rule. |
| 4 · Learner-visible content | Met for the specified controls | All three learner histories work. The shared check still accepts a verbatim answer from a linked exercise in two early views. |
| 5 · Timing and rejected inputs | Met | The actual queued wait is measured. Wrong units, resetting the budget and clearing the queue on empty input all fail for the intended reason. |
| 6 · Calendar purpose | Met | All six schedules expand correctly. The required block protections work. Two types of future edits can bypass the checks. |
| 7 · Assembled library | Met locally | The local checks and combined scenarios were reproducible. Public and native-client verification remain separate. |

### Traceability to the preceding review

| Finding | Phase | Disposition |
| --- | --- | --- |
| F1 · Equivalent decisions | 4 | Retained. Prior exposure determines credit for the decision and a new test can earn credit separately. |
| F2 · Early disclosure and false matches | 4 | Reported examples resolved. Additional copied-answer cases are documented below. |
| F3 · Timeout outcomes | 5 | Retained. Direct expiry, a wrapped worker failure and a late completed value remain distinct. |
| F4 · Integrated second parent | 5 | Resolved. Both former bypasses now fail on the recorded call. |
| F5 · Duplicate delivery | 1 | Retained and extended to delayed hints. The clarification issue is tracked under F8. |
| F6 · Spent and unknown time | 3 | Resolved for the agreed attempt. Fractional expiry and correction survive transfer. |
| F7 · Pre-opening exposure | 2 | Resolved. A known choice cannot return as its own fresh replacement. |
| F8 · Assistance and confirmation | 1 | Partial. Current redaction works. Clarification identity and older ambiguous records remain concerns. |
| F9 · Rejected legacy input | 5 | Retained and extended to an empty decoded object with one or two waiting readers. |
| F10 · Calendar purpose and time | 6 | Retained and extended to the requested practice blocks. The short and full diagnostic instructions agree. |

## Phase 1 · Keep assistance with its turn

The [record guide](<../skills/practice-interview/references/contracts/records.md>), [v2 schema](<../skills/practice-interview/references/contracts/v2.schema.json>) and [event tests](<../website/tests/interview-events.test.js>) now distinguish known help from its description. At 240 characters the synthetic summary survives. At 241 the record retains `redacted` without the text. A safe substitute works. Null or declined descriptions preserve known assistance, and no reply keeps the attempt paused. A legacy cue with text remains assisted. Replaying a trace or a delivered hint on the next turn leaves the new turn unchanged. An intentional request can repeat the words.

### R1 · High priority · A previous clarification can answer a new one

I reproduced this twice, once in one session and once with a JSON transfer at each pause. Both used normal event transitions with distinct turn IDs. Neither required editing the checkpoint.

1. Start General debugging U02. Ask “Which input?”, deliver a 241-character synthetic cue A, pause and request recovery.
2. Answer the help clarification with the question and the summary “Try equality.” Resume from the matching source and accept a trace. Use the same question wording for the next turn, now at the diagnosis stage.
3. Deliver a different 241-character cue B. Pause and request recovery again. Replay the exact clarification object from step 2 before anyone answers for B.
4. The handler returns `verify`. After the reread and second trace, both observations say “Try equality.” The second entry contains the wrong explanation of the help supplied. Both remain marked assisted.

The snapshot comparison at event lines 69–86 catches an edit between a request and its reply. A new resume at lines 89–110 replaces the snapshot. The incoming `confirm-help` reply identifies only the question. Lines 495–509 exercise a changed checkpoint before a new request exists. They miss this sequence.

**Acceptance test.** Give each pending clarification an identity and check it alongside the unchanged checkpoint. Reject the older reply without changing B or consuming B’s valid request. Accept a current reply even when the question and summary repeat. Repeat after transfer and with a changed task.

**Related confirmation risk.** I supplied successful task rereads with an unknown source revision on two successive turns. The model requested confirmation each time and accepted the identical `confirm(null)` input for both “Which input?” and “Why?”. This input alone cannot distinguish a delayed replay from fresh consent. Apply the same test to revision confirmation.

### R2 · Medium priority · The older clarification value is ambiguous

The preceding review recorded a delivered oversized cue as `clarify` with a turn ID and no stored text. I recreated that shape in a transferred copy and supplied a null summary. Recovery asked for clarification, then accepted the null, resumed and recorded `help: null`. With the current `redacted` value, the same sequence recorded “Assistance given, details unavailable”. The legacy cases at lines 463–493 remove both the status and turn ID, so they do not cover this older shape.

A null response may be intended to confirm that no help was given. The event does not distinguish that assertion from an unavailable description. There is no evidence that a real learner exported this older shape.

**Acceptance test.** Separate an explicit “no help was given” from “I cannot describe it”. Keep ambiguous histories ungraded until clarified. Preserve a known cue if the learner declines details. Test the older shape, a truly unknown record, a record with an old cue and a current redacted record side by side.

## Phase 2 · Preserve familiarity before an opening

The [session rules](<../skills/practice-interview/references/core/session.md>) and event lines 120–194 now record the decision immediately. The matrix at lines 527–574 crosses local or transferred history, before or after opening, replace or switch, and three ways of reporting familiarity or choosing review. A local U01 leads to the unused U02. With U02 already known, the learner gets review or stop. A selected review requires matching verification. Earlier observations, time and help stay out of the new attempt. Editor refusal survives. The broader history stays outside the exported checkpoint.

### R3 · Medium priority · A familiarity choice can remain unanswered while practice continues

In a local session I verified U01, reported `familiar` and got `review-or-replace`. Sending `ready` immediately opened the question as review. In an already active attempt, a hint, a one-minute tick and a trace were accepted before the choice. The label stayed review, so the previous false-fresh defect did not recur. The risk is showing more material or using time while the learner is deciding.

**Acceptance test.** Distinguish a report of familiarity from choosing to keep the question. Until the choice is resolved, hold the opening, hints, time and evidence. Test both sides of opening with local and transferred history. Let explicit review proceed once, preserve replacement and allow silent stop.

## Phase 3 · Enforce the agreed clock

[Recovery checks](<../website/tests/recovery-checks.js>) round minute fields to integer milliseconds for arithmetic and comparison. At 20 minutes, 20 one-minute ticks, 100 twelve-second ticks, 200 six-second ticks and 1,200 one-second ticks all closed after a midpoint transfer. An older value just below 20 due to floating-point rounding closed too. One actual millisecond remained usable. Unknown or excessive durations required clarification. A corrected zero remainder closed immediately. A changed revision could not revive a spent turn.

### R4 · Medium priority · A replacement can extend a stated time limit

After ten minutes I set five minutes remaining. Event lines 197–206 stored a total of 15. Replacing U01 with U02 copied the 15-minute total and reset elapsed time to zero at lines 120–126. After another five minutes the replacement was still active with ten minutes left.

A clean replacement clock is intentional. The instructions do not say whether a learner’s five-minute availability applies across the replacement. This is a timing decision left open by the plan. The arithmetic itself is correct.

**Acceptance test.** For “I have to leave in five minutes”, start the replacement at zero with five available. For an explicitly agreed fresh 15-minute attempt, allow all 15. Clarify an ambiguous request before opening. Test the same cases through pause and transfer.

## Phase 4 · Verify what the learner can see

I followed the [checkout retry](<../Revision Library/Interview Preparation/03.01 - Java Backend Live Screen.md>), [interviewer guide](<../Revision Library/Interview Preparation/03.02 - Java Screen Interviewer Guide.md>), [project example](<../Revision Library/Interview Preparation/05.02 - Project and Leadership Conversations.md>), [short diagnostic](<../Revision Library/Interview Preparation/03.03 - Short Technical Screen.md>) and [partner instructions](<../Revision Library/Interview Preparation/13.01 - Live Interview Rehearsals.md>). The ordinary checkout timeout leaves the changed-parameter decision open. The first two diagnostic panels ask for an interleaving and a transaction decision. Panel 3 introduces the change. The comparison and retry instructions follow the attempt.

| Prior work | Correct interpretation at minute 11 |
| --- | --- |
| Read the worked export answer | Count the conflict decision as review. The worked answer already resolves it. |
| Previously answered the checkout variation with a changed amount under the same identity | Count the decision as review even though the field changes. |
| Neither, including ordinary checkout alone | Assess the first response independently if unprompted. Count repeated checkout reasoning as review. |

In all three cases, credit a separately designed test only if the learner proposed it before seeing the check. The partner guidance at 13.01 line 83 supports that distinction. Incident A is an alternative only while unseen.

### R5 · Medium priority · A linked answer can pass through the early-view checks

The [library checker](<check-live-rounds.py>) at lines 415–442 rejects the earlier copied solution, the request-key paraphrase and the reversed eligibility rule. It now accepts “Use the same keyboard for a retry.” I also changed one view at a time in memory.

| Text inserted | Location | Observation |
| --- | --- | --- |
| “A changed period under that key conflicts.” from 05.02 line 22 | 03.01 retry panel | Accepted before the diagnostic opens |
| The same complete sentence | 03.03 minute 3 | Accepted before the minute-11 change |
| “Confirm the original job remains unchanged.” | 03.03 minute 11 | Accepted in the question asking the learner to design a test |

Both Markdown checks accepted all three edits. I repeated each edit in the generated HTML and the rendered check accepted all three too. It correctly rejected all seven earlier bad HTML variants and allowed the keyboard direction. The present notes keep these answers in the right place. This is a maintenance risk. The phrase list recognizes one version of the solution, and the change panel checks only the rejection phrase.

**Acceptance test.** Keep these three examples as negative controls alongside the harmless keyboard case. Check the decision and the proposed test separately. Retain the manual walkthrough of all three histories, since a word list cannot establish independence.

## Phase 5 · Observe timing and rejected inputs

**No remaining defect found in the agreed examples.** In [Concurrent Operations](<../Revision Library/Interview Preparation/07.02 - Concurrent Operations.md>) lines 32–36 and 159 onward, parent expiry raises a direct timeout. A worker that fails on late start can surface a timeout wrapped in an execution failure. The example explicitly allows an already completed result observed at 11 against a budget of 10 and describes the stricter alternative.

In `fanOut` at lines 219–302 the third submission is the second parent’s queued job. Two workers are occupied. A synthetic clock consumes two of five seconds. The future records exactly one read for 3,000,000,000 nanoseconds with the queue signal already set. The returned value is 9. The first parent’s budget, provider release, both expiry schedules and the isolated adapter check remain covered.

I repeated the previous review’s three changes on extracted temporary programs. Each compiled and reached the expected assertion.

| Deliberate change | Observed failure |
| --- | --- |
| Call the queued future directly in seconds | `wrong integrated wait` with 3,000,000,000 SECONDS |
| Pass the original five-second budget | `wrong integrated wait` with 5,000,000,000 NANOSECONDS |
| Clear the waiting list only for an empty object | `rejection changed queue` |

In the [lending lab](<../Revision Library/Interview Preparation/09.04 - Lending and Regression Lab.md>) lines 94–117 the empty object enters the shared rejection sequence. Active loans, ordered waiting readers and the last assignment number remain stable. With two waiters, C gets 5 before D gets 6. A second setup covers one waiter. The claim is limited to decoded fields and in-memory behavior. A parser, transport and database are outside this exercise.

## Phase 6 · Protect calendar purpose

I expanded the [time-based plan](<../Revision Library/Interview Preparation/12.03 - Plan by Time Available.md>) independently. The six contiguous routes total **187 day slots**. The checker rejected 19 invalid variations and accepted six valid ones. The prior recall-heavy examples failed, while reordering the opening three days of the month or the five practice days of the fortnight still worked.

| Route | Result on the current text |
| --- | --- |
| 90 days | Each opening week has foundation, coding, repair and experience. The full route has 4 Q, 17 C, 8 S, 5 T and 5 M sessions. The last six days are BCTEMR. |
| 45 days | Each early repair block has a technical retry. Days 21–35 alternate eight technical and seven experience slots. Both final five-day blocks include repeated rehearsal and other practice. |
| 30 days | The first three days sample coding, technical and experience work. Each of the three practice blocks contains six qualifying slots. The final week matches the seven-day route. |
| 14 days | Two setup days, five format days and three transfer sessions in days 8–12 precede rehearsal and recall. |
| 7 days | QBCTEMR covers diagnosis through recall. |
| 24 hours | One A session totals 50 minutes, split 5 + 30 + 10 + 5. |

The short Q sample uses ten minutes for the opening and probe, then five for format and gap identification. Minute 11 stays unobserved. The full diagnostic includes the change and debrief within 15 minutes, with format confirmation outside the exercise.

### R6 · Low priority · Later weeks and Q wording can drift undetected

The current schedules work. The following edits passed `check_sessions`, `check_routes` and `check_markdown` independently in memory.

- Replacing days 57–84 with `57–63 R / 64–84 MTCSMTCSMTCSMTCSRRRRR` preserves the counted totals while removing experience slots from the mixed block and allowing a full recall week. Replacing days 29–56 with `29–35 R / 36–56 SCSCSCSCRRRRRRRRRRRRR` also passed.
- Changing “take ten minutes” to “take twenty minutes” at line 66 makes a 15-minute sample consume 25 minutes. The phrase about leaving minute 11 unobserved still passes.

**Acceptance test.** Check the intended mix within the published middle and late blocks, allowing alternate orders. Compare the Q split with its stated duration and reveal boundary. Keep individual adaptations flexible. These checks concern the default calendar.

## Phase 7 · Recheck the assembled library

| Verification | Fresh result |
| --- | --- |
| Node tests | All 58 passed, with no skips. Both skill trees matched byte for byte across 63 files. |
| Build and walkthrough | The clean website build succeeded. I found 37 interview pages, including 31 rehearsal notes. All 161 closed panels and 81 tracked reveals passed the existing checks. |
| Prompt exports | All 282 generated interview pages were previews. The 12 General prompt bodies matched their local source paragraphs. |
| Combined interruption | A 241-character cue, declined description, JSON transfer, changed revision, accepted trace, delayed hint and last 12-second tick retained assistance and closed at 20 minutes. A separate sequence retained editor refusal, rejected a duplicate trace, required review on exhaustion and stopped silently. |
| Executable examples | Five Java examples, two expected original failures, 15 deliberately faulty variants, 6,000 Java comparisons, 500 Python comparisons, SQLite ordering and stock cases and three offline JUnit/Mockito tests passed their respective checks. RaceChecks, FailureLab and LendingLab each passed ten additional compiled runs. |
| Integrity | The initial scan resolved 802 local links across 51 files. The final scan resolved 840 across 54, including this review and two other maintenance plans added during verification. All 13 files identified by the plan passed whitespace and conflict-marker checks. The diff check passed. |
| Existing warnings | Five missing DSA archive references were rendered as plain text. Mockito warned about dynamic agent loading on future JDKs. No interview assertion failed from these warnings. |

I inspected the generated articles and changed copies in memory. The checkout guide and return links resolved. The diagnostic change and retry guidance appeared only in panels 3 and 5 respectively. The project warning was in panel 4. The partner table was in panel 9, with the three histories in panel 10. Incident, project, coding and transfer targets were present.

### What remains external

I rechecked the [public scenario file](https://github.com/rokerzsa/preprev/blob/master/Revision%20Library/Interview%20Preparation/02.04%20-%20Interview%20Preparation%20-%20Engineering%20Practice%20Scenarios.md) on `master`. Blob `cbaccd970142ea11a5629eebbf7589113474c7dd` ends its numbered exercises at D04. None of the twelve General headings is present. **The public-source prerequisite for original action 11.5 remains unmet.** A local preview cannot establish that a live host can retrieve the intended task.

After an authorized matching release, verify the served revision and exercise identity before invitation. Rehearse the repeated clarification, declined description, familiar-choice pause, changed revision, expiry and silent stop across real chats. In native Obsidian, inspect the folded opening, first reveal, guide and return links on 03.01, 05.02, 06.01, 08.03 and 13.01. No publication, real chat handoff, native-client trial or human learning assessment was performed.

### Reproduction and priorities

From the repository root, run the following with the existing website dependencies, Java 21 and cached Maven dependencies. I ran the source checks separately while the site built and then inspected the completed output. The additional R1–R6 probes above are review experiments, outside the saved regression suite.

~~~powershell
Push-Location website
npm test
npm run build
Pop-Location
python -X utf8 maintenance/check-live-rounds.py --junit --build website/build
git diff --check
~~~

Address **R1 and R2** first because they affect what the interview record says. Then settle **R3 and R4** so the learner controls continuation and time. Add **R5 and R6** when strengthening the content checks. No new topic bank or assessment track is needed to resolve these findings.
