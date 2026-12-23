# Interview and screening · six findings implementation review

**23 December 2026** · [Implementation plan](<Revision Library - Interview and Screening Six Findings Implementation Plan.md>) · [Review that raised findings 1–6](<Revision Library - Interview and Screening Recommendations Follow-up Review.md>)

## Decision

**All six original failures were corrected in the local examples. Seven gaps remain in the rehearsal model and maintenance checks.** The most important one is in the proof of exercise selection. Four passing test paths verify the delivery exercise and then present the expiry exercise. A second gap lets the diagnostic lose the decision questions from the ten-minute sample while every timing check still passes.

The actual study route is usable. The [calendar](<../Revision Library/Interview Preparation/12.03 - Plan by Time Available.md>) opens the [short technical screen](<../Revision Library/Interview Preparation/03.03 - Short Technical Screen.md>). The change stays folded at ten minutes. The partner directions agree with the debrief. I found no reason to rewrite the learner-facing notes or add assessment material.

This review distinguishes a failure observed in the saved test, a limitation of the offline simulation and a bad future edit accepted by the checker. None establishes that a live host presented the wrong exercise or opened an editor.

| Plan phase and original finding | Original case | Broader assessment | New findings |
| --- | --- | --- | --- |
| 1 · New time limit during clock recovery | Fixed | Cap and expiry met. One next-action ambiguity remains. | R4 |
| 2 · Refusal during pause | Fixed | Refusal met. Automatic launch suppression has incomplete coverage. | R3 |
| 3 · Budget before verification | Fixed | Partial. Selection consistency and replying to a refreshed request need work. | R1, R2 |
| 4 · Partner formatting | Fixed | Approved cases passed. Text normalization has two edge cases. | R7 |
| 5 · Labels paired with questions | Fixed | Partial. The checker recognizes the scenario even when its questions move. | R5 |
| 6 · Real Q destination | Fixed | Partial. The link can be present in the file yet unavailable to the learner. | R6 |

### Recommended order

| Priority | Finding | First change to verify |
| --- | --- | --- |
| High | R1 · Wrong exercise can follow a successful verification | Match selected key, verified task, opening and exported task in all six routes. |
| High | R5 · The sample can lose its decision questions or give away the response | Move only the questions across minute 10 and require rejection in both formats. |
| Medium | R2 · A changed budget request can leave the caller waiting | Drive the next decision using only returned instructions after refusal or a time change. |
| Medium | R3 · Recovery can issue a second editor launch | Exercise the launch rules with a transferred, already opened editor. |
| Medium | R6 · A non-interactive Q reference can pass | Require an actionable link in the activity cell. |
| Low | R4 · Verification has two different reply paths | Define how to deliver a successful reread after clock correction. |
| Low | R7 · Normalization can join or erase characters | Preserve visible word boundaries and literal punctuation. |

## Review method

I reviewed the working tree at base commit `326e338`, including untracked files. I compared the [event model and retained tests](<../website/tests/interview-events.test.js>), [recovery checks](<../website/tests/recovery-checks.js>), [session rules](<../skills/practice-interview/references/core/session.md>), [portable records](<../skills/practice-interview/references/contracts/records.md>) and [v2 schema](<../skills/practice-interview/references/contracts/v2.schema.json>) with the plan. Checker line references below refer to [check-live-rounds.py](<check-live-rounds.py>) at review time.

I reran the saved suites and used additional synthetic sessions and temporary in-memory changes to the original Markdown and generated articles. Each changed input was tested separately. The additional probes are documented here and have not been added to the permanent suite. Historical plans, source notes and implementation files were left unchanged.

## Phase 1 · Preserve a new time limit during recovery

**Confirmed.** The optional cap survives another JSON transfer. The recovery checks reject invalid values and the schema constrains the field to a paused, presented task. The record guide at line 30 and the session rules at line 43 distinguish new availability from a correction of historical usage.

I ran **80 clock combinations** using unknown or 21-of-20 elapsed minutes, two correction methods, five corrected balances, with or without another transfer and with or without a replacement request when time remained. I reduced availability from five minutes to two and attempted to increase it to three without agreement. The original usage remained unresolved until corrected. Every nonzero run stayed active through the penultimate millisecond and closed at the limit. Late hints were ignored.

| Confirmed usage in a 20-minute attempt | Time left after the two-minute cap |
| --- | --- |
| 0 or 10 minutes | 2 minutes |
| 19 minutes | 1 minute |
| One millisecond short of 20 minutes | 1 millisecond |
| 20 minutes | Immediate closure |

The retained tests at event lines 1402–1470 also cover explicit extension, zero while unresolved, malformed imports and the older correction path. The earlier disputed-help tests passed.

### R4 · The verification instruction after clock correction is ambiguous

With either original invalid clock, `correct-elapsed(10)` returned `verify` and correctly set the total to 12. Sending `verify` with matching U01 proof produced no output and left the attempt paused. Sending the same proof through `resume` restored the question. The retained test at lines 1410–1414 makes this switch implicitly. Lines 218 and 253–265 explain why. During ordinary selection the same `verify` instruction is answered with `verify`.

**Acceptance check.** Document or distinguish the two proof destinations. Drive the sequence from the returned instruction, including an unavailable reread and retry. A paused task must regain its existing question without a second invitation. A replacement must still verify its own selection. The clock arithmetic itself passed.

## Phase 2 · Honor an editor refusal during pause

**Confirmed.** I ran **40 combinations** across the five planned setup points, two refusal timings and four continuations covering retry, review, replacement and same-round reselection. Every opening respected the refusal. The saved tests at lines 1472–1520 also cover repeated refusal, silent stop, unchanged time and observations, stale clarification and a permitted initial launch. The session and record guides explicitly preserve pending choices.

### R3 · A transferred setup can request another editor launch

Start a paused debugging setup and transfer only the state. Resume, explicitly restart setup, verify U01, answer the familiarity question and signal readiness. Vary only the saved tool status.

| Saved status | Offline output at readiness |
| --- | --- |
| `declined` | Question only |
| `pending`, `opened` or `link-offered` | `open` followed by the question in all three cases |

The event model at lines 377–381 fixes both `restoring` and `alreadyHandled` to false. The [launch rules](<../skills/practice-interview/references/tools/launch.json>) distinguish recovery, reuse and first launch. Session line 35 prohibits automatic opening on cross-chat resume. Whether explicit setup restart ends recovery needs a clear rule. Even on a fresh setup, an already opened tool warrants an explicit reuse decision.

**Acceptance check.** Define the restart boundary, carry the appropriate flags through readiness and test an already opened tool, an offered link, an undecided preference and a refusal. Preserve the eligible new-session launch. No live editor was launched during this review.

## Phase 3 · Resolve the budget before verification

**Confirmed.** The original source-pending reproduction now emits `clarify-budget` before `verify`. Local and transferred source selection, ready and active paths all retain two minutes. Early proofs, stale replies, duplicate answers, failed reads, exhaustion and stop have saved tests. The two combined rehearsals pass. The following gaps affect what those passes establish.

### R1 · Four passing paths open a different task from the verified source

The [scenario note](<../Revision Library/Interview Preparation/02.04 - Interview Preparation - Engineering Practice Scenarios.md>) assigns U01 to delivery identity and U02 to reservation expiry. The event fixtures at lines 1246–1247 make the same distinction. The six-route test at lines 1522–1555 selects the expected key but always passes the expiry fixture to `ready`.

| Prior phase | Local and transferred key | Opening supplied | Result |
| --- | --- | --- | --- |
| Awaiting source | U01 | Trace expiry | Both mismatched |
| Ready | U01 | Trace expiry | Both mismatched |
| Active, with U01 seen | U02 | Trace expiry | Both matched |

I repeated all six routes. A proof for the wrong key was refused. After correct proof, lines 373–377 copied the task and question from the caller and the key from the session separately. All four mismatches then exported `Trace expiry` with U01. After another transfer the synthetic proof helper still asserted a match, so the mismatched question resumed. This demonstrates a test blind spot. The written source policy already requires an independent task comparison.

**Acceptance check.** Bind the expected synthetic task and opening to the verified key before readiness. Deliberately pair U01 proof with U02 content and vice versa. Reject each mismatch before presentation or evidence collection. For both correct pairs, check the exported key, task and question again on transfer. Keep unrevealed selections private.

### R2 · A budget prompt can be silently superseded

Start with five minutes available, request uncertain replacement, pause and resume to obtain `clarify-budget`. Before answering, either decline the editor or reduce availability to two minutes. In both cases the model creates a new private request ID and returns no instruction. The answer tied to the only question asked is correctly ignored as stale. A valid proof also produces no output. In source-pending and ready recovery, another `resume` produces no prompt either.

A fresh untagged `replace` reissues the question. A test can also inspect the current private ID directly. The earlier time-update test at lines 1260–1266 uses the extra replacement event. Lines 59–67, 151–158 and 180–185 show that the updated request's return value is discarded.

**Acceptance check.** Keep stale replies inert. Make the renewed question reachable through the documented next action without guessing a replacement command or attaching a new ID to an old response. Repeat for both edits, local and transferred setup, and an active recovery. Refusal must leave the choice unresolved and the timer frozen. Verify exactly once after a valid new reply.

## Phase 4 · Prevent false failures on partner formatting

**Confirmed.** The bounded paragraph and its controls now use the same representation. The checker at lines 738–791 compares the whole policy, verifies each change and distinguishes a bad fixture from an eligibility failure. In each format I checked six harmless presentations and twelve deliberately contradictory versions. All harmless cases passed. Both reversing eligibility and appending fresh credit for the first two histories failed for the intended reason. The keyboard control and earlier disclosure checks passed.

The [checkout retry](<../Revision Library/Interview Preparation/03.01 - Java Backend Live Screen.md>), [worked export](<../Revision Library/Interview Preparation/05.02 - Project and Leadership Conversations.md>), diagnostic debrief and [partner guidance](<../Revision Library/Interview Preparation/13.01 - Live Interview Rehearsals.md>) agree. Reading the worked answer or already handling a changed amount under the same key makes the conflict decision review. Ordinary checkout alone leaves it eligible. Independent regression-test credit requires a proposal before comparison in all three cases.

### R7 · Normalization can join words or erase literal characters

Ordinary line wrapping and nested emphasis passed. Replacing the space between “third” and “history” with an HTML line break caused the generated article check to reject the same visible words. The panel reader at lines 996–1035 collects text fragments without inserting a separator for a break. Conversely, both readers accepted `th_ird` in place of `third`. The normalization at lines 738–740 removes every underscore and asterisk, including literal characters within words.

**Acceptance check.** Treat an explicit rendered line break as a word boundary. Remove only presentation markup in the source and retain literal text in HTML. Check the two real policy contradictions after each supported presentation. A literal spelling change should still trigger review of this deliberately exact rule.

## Phase 5 · Bind labels to their questions

**Confirmed.** Swapping only the minute-7 and minute-11 labels now fails at panel 2 in the Markdown, route, schedule and generated-page checks. The retained controls exercise title, body and whole-panel swaps, missing or duplicate summaries, a panel opened by default and invalid times. Equivalent inline formatting passed.

The actual Q sample reveals the trace at minute 3 and decision at minute 7. At minute 10 the change and comparison remain hidden. The next five minutes are for format confirmation. A separate full run adds the change at 11, comparison at 13 and debrief through 15. Format confirmation then occurs outside that run.

### R5 · The scenario can survive while the question disappears

The marker list at checker lines 301–316 recognizes the handler, transaction annotation and dropped connection. All three are background facts. I independently made the following edits to the source and generated article.

| Isolated change | What the learner would experience | Result |
| --- | --- | --- |
| Delete both questions about the caller and durable lookup | The minute-7 panel ends with the dropped connection. | Accepted |
| Move just those questions into the minute-11 panel | The ten-minute sample ends before the decision is requested. | Accepted |
| Copy the comparison's guidance about uncertainty and returning an existing identity into minute 7 | The learner sees the proposed response before answering. | Accepted |

The current disclosure rules at lines 794–825 protect the later conflict decision and test. They do not cover this earlier answer. These edits left the five headings, times and scenario markers intact. They affected temporary copies only.

**Acceptance check.** Require the caller-response and durable-lookup prompts in Decision and the request for a response and test in Change. Verify each prompt belongs to just its intended panel. Move only the actionable sentences across the cutoff as a negative case. Add a targeted check for the actual comparison wording before the answer. Keep manual review for equivalent paraphrases.

## Phase 6 · Follow the calendar's actual Q link

**Confirmed.** The Markdown destination resolves to `03.03 - Short Technical Screen.md`. The generated link reaches its matching article under `/preprev/docs/Interview Preparation/`. Redirecting Q to the existing checkout screen now fails with a format-specific wrong-exercise error. Keeping the correct link and switching the destination's titles fails the phase 5 check independently.

The controls at lines 482–521 cover missing, duplicated, malformed, nonexistent, external, wrong and answer-section destinations. Supported encoding and unrelated activity edits passed. The calendar scope, the actual destination and the resolved exercise are now checked together.

### R6 · A link-shaped reference can pass without a usable link

I left the target and Q wording unchanged. In one Markdown copy I wrapped the link in inline code. In another I added the image prefix `!`. The Markdown, route and schedule checks accepted both. The regular expression at line 432 can match the reference inside either construct. Separately, adding the HTML `hidden` attribute to the only diagnostic anchor passed the generated-page check. The activity reader at lines 375–418 still collected its label and destination.

These are separate tests of the two readers. A full rebuild may expose the Markdown errors when the rendered anchor is missing. The hidden-anchor case demonstrates a gap in rendered validation itself.

**Acceptance check.** Require one ordinary, usable diagnostic link in the Q activity cell. Distinguish code and image syntax from links in source. Ignore hidden anchors and hidden ancestors in the generated article. Preserve equivalent URL encoding and the unrelated-link controls. Confirm the link can be followed in a reader as a separate usability check.

## Verification record and limits

| Check | Observed result |
| --- | --- |
| Targeted Node suites | 54 passed, zero failed or skipped, including both combined recovery rehearsals. |
| Full website suite | 83 passed on rerun. Two earlier runs reported 82 of 83 while a separate Perceptrons to LLMs reading index was unavailable. The entry appeared during the review. No course files were changed for this review. |
| Live-round checker with JUnit and generated output | Passed. Both skill copies matched across 63 files. The example suite completed 6,000 differential checks, 500 crossing comparisons, 15 expected Java failures, SQLite checks and three JUnit and Mockito checks. The Java agent warning was nonfatal. |
| Calendar and content checks | Six schedules spanning 187 slots. The checker exercised 23 invalid and eight valid block variations, seven Q timing changes and ten diagnostic edits. The coding check matched 36 groups and three transfer notes. |
| Generated reading route | 32 rehearsal notes, 185 closed panels, 81 separate reveals and 12 General prompt envelopes checked. All 282 local interview exports carried preview markers. |
| Additional review probes | 80 clock combinations, 40 refusal combinations, six source-selection routes and separate mutations of both reader formats. Findings above distinguish accepted bad edits from failures on valid input. |

### Reproduce the retained checks

Run from the repository root with installed website dependencies, Java 21 and the cached Maven test dependencies. Use a completed build from a single writer. The commands below exercise the retained suite. Repeat the specific edits above separately to reproduce the review findings.

~~~powershell
Push-Location website
node --test tests/interview-events.test.js tests/general-recovery.test.js
npm test
Pop-Location
python -X utf8 maintenance/check-live-rounds.py --junit --build website/build
~~~

**Build scope.** The full check passed against the existing `website/build`. The shared output was cleared during a later probe. I used the completed generated-page snapshot from the implementation run for isolated mutations and repeated the baseline checks there. The five reviewed notes, checker, test files and three skill references matched the implementation versions. This review did not initiate a fresh site build.

**External scope.** The public 02.04 source on `master` still ended its numbered exercises at D04 when checked, with blob `cbaccd970142ea11a5629eebbf7589113474c7dd`. All twelve General headings were absent. Public-source identity and real cross-chat behavior remain conditional on release. Native Obsidian navigation remains unverified. The local evidence comes from synthetic sessions, source text and parsed HTML.
