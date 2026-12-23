# Interview and screening · follow-up review

**23 December 2026** · Local working tree at `326e338`, including the uncommitted library and test files. [Six-phase plan](<Revision Library - Interview and Screening Follow-up Plan.md>) · [Findings being retested](<Revision Library - Interview and Screening Improvement Review.md>) · [Original implementation](<Revision Library - Interview and Screening Implementation Plan.md>) · [Verification history](<Revision Library - Live Round Verification.md>)

## Decision

The library is usable for guided revision and partner practice. **Nine of the 14 follow-up actions meet their local criteria. Five need further work.** The remaining risks matter most when a learner wants to claim independent performance, or when an interviewer treats a passing example as proof of a timing guarantee.

| Fix first | Observed consequence | Smallest useful retest |
| --- | --- | --- |
| 1 · Assistance and repeat credit | A hint can vanish across a checkpoint. Switching away and back can turn a known problem into a fresh one. | Pause immediately after a hint. Transfer only the exported state. Re-enter a previously used round. |
| 2 · Uncued openings | Two new exposure reminders name later decisions in the initially visible article. | Read the whole closed article, then reveal only the first task. Check for the answer concepts as well as the exact prompt wording. |
| 3 · Deadline evidence | The example can submit work with zero time left. Two incorrect final wait arguments still pass the Java programs. | Observe the timeout actually received by the future and the number of jobs admitted after expiry. |

The ratings below distinguish the plan’s requirements from additional checks. A finding marked **Met** can have a smaller maintenance recommendation. **Partial** means a specific planned behavior can still fail or cannot be established. Publication and native-client testing have their own status. These counts describe the implementation only.

## All 14 actions

| Action | Decision | Result against the previous review |
| --- | --- | --- |
| 1.1 Discovery | Met | Both registration states, all five planning files, the current sidebar and an unknown neighbor are covered. |
| 1.2 Exposure | Partial | Retry credit and the guide timing are clearer. The new reminder text itself gives away later prompts. |
| 1.3 Isolation | Met | Self-contained review and repair prompts, four separately opened API answers and both two-worker schedules are present. |
| 2.1 Fan-out | Partial | The shared executor, cancellation and seven-of-ten trace work. The opening omits capacity facts and the deadline starts governing waits only after submission. |
| 2.2 Negative controls | Partial | The five checked-in variants fail as expected. Repeating the previous full-timeout mistake at the underlying wait still passes. |
| 2.3 Teaching accuracy | Met | Cross-status ties, a foreign tenant and the two-page comparison agree. Incident B now includes a measurable reversal. |
| 3.1 Ordering | Met | Two valid returns race. The first two readers win once and the third waits. Both stale returns are rejected. |
| 3.2 Oracle | Met | Generated state and return results are compared. Both FIFO faults are detected. The legacy adapter has a narrower post-rejection check worth strengthening. |
| 4.1 Transfer | Met | The independent file-resume case tests a different guarantee. Dispatch and courier reuse are explicit. |
| 4.2 Clocks | Met | The four revised splits reconcile, all six calendars expand correctly, and the longer route has a feasible rotation. |
| 5.1 Semantic checks | Met locally | The four earlier restoration defects have positive and negative checks. The independent reader result remains a fixture input. |
| 5.2 Interruption evidence | Partial | The scripted sequence works. Different event ordering loses assistance and exposure, and the changed-revision branch cannot complete in the event model. |
| 6.1 Regression run | Partial | The standard suite passes. Closed-panel checks still accept useful answer cues outside panels. |
| 6.2 Reconciliation | Met locally | Both plans, the verification history and the two prior reviews are available. External checks were explicitly left open. |

## 1 · Publication boundaries and independent attempts

**What passed.** I applied [the publication rules](<../website/src/remark/public-notes.js>) to the actual SQL subtree, without editing the registry. At the time of this probe 45 Markdown files were present. Zero were eligible without registration and 40 were eligible in the simulated registered state. The excluded five were precisely the root plans numbered 00.01–00.05. The [discovery tests](<../website/tests/course-discovery.test.js>) also check a similarly named unknown directory and current sidebar completeness. The SQL tree has grown since the last review. These counts apply only to the snapshot tested. A future sixth brief or a renamed file would need an explicit classification.

The [interviewer guide](<../Revision Library/Interview Preparation/03.02 - Java Screen Interviewer Guide.md>) now switches the entire 0–30 minute branch before opening. [Manual rehearsal](<../Revision Library/Interview Preparation/13.01 - Live Interview Rehearsals.md>) lines 23–49 contain a self-contained query and a self-contained repair method. A partner can share just one. [Coding choices](<../Revision Library/Interview Preparation/06.01 - Live Coding Choices.md>) separates settings, snapshots, membership and booking. I merged the first two panels in memory as a negative control and the checker rejected it. [Changed contracts](<../Revision Library/Interview Preparation/06.04 - Coding Changes Under Pressure.md>) lines 14–21 correctly give A and B start time 0, C start time 4 and D finish time 8. The separate three-job case takes 10 on two workers. Both are reasoned traces.

**High · The exposure advice appears too early.** The [checkout page](<../Revision Library/Interview Preparation/03.01 - Java Backend Live Screen.md>) line 31 names the counter, transaction boundary, lost reply and changed parameters in plain text. The [project page](<../Revision Library/Interview Preparation/05.02 - Project and Leadership Conversations.md>) line 35 names the lease, restart and file publication. The latter can prime the missing-report decision even if the candidate never opened the relevant worked answer. A learner reading to the bottom of either closed page can see these facts. The [diagnostic](<../Revision Library/Interview Preparation/03.03 - Short Technical Screen.md>) line 24 demonstrates a safer pattern by placing the comparison inside the debrief.

Keep the visible direction generic, such as “Check prior practice before choosing a retry.” Put the named decisions and the next link inside one post-attempt reveal. Keep the [technical interviewer guide](<../skills/practice-interview/references/rounds/technical-screen/guide.md>) specific. Test the candidate page before opening anything, after opening the first question and after deliberately requesting a retry. The last view should explain why only an unseen parameter-conflict decision earns new credit. Confirm the alternative incident is also unseen.

**Smaller handoff issue.** 13.01 line 5 tells solo learners to open a panel only after speaking. For review and repair the actual task is now inside the first panel. Say “Open one candidate prompt, answer it, then open the partner prompts.” The combined-round table also names the second task while the instructions say to withhold it. Keep the pacing table with the partner if the second round needs to be cold.

## 2 · Shared deadlines and foundations

**What passed.** [Concurrent operations](<../Revision Library/Interview Preparation/07.02 - Concurrent Operations.md>) lines 82–156 now use two virtual workers with one shared pending position. Two parent calls compete for capacity and another submission is rejected. The recorded waits are 10 and 3. The slow operation still holds one permit after cancellation until its body exits. [The failure lab](<../Revision Library/Interview Preparation/07.03 - Concurrent Failure Lab.md>) lines 94–155 tests both interruption outcomes, both prerequisite orders, duplicate and unrelated completions, and four racing callbacks. The original B-first mistake is detected. These are meaningful improvements over testing independent components alone.

**High · The last wait and the checked argument can differ.** The [negative-control runner](<check-live-rounds.py>) lines 67–91 edits the remaining-budget calculation or the call into the helper. The first program supplies its own recording wait. In the second program, the helper checks its parameter before calling the future. Neither asserts what the terminal call actually receives. I changed only the following expressions in independent temporary copies extracted from the current notes.

| Program and line | Change | Observed result |
| --- | --- | --- |
| RaceChecks, 07.02 line 57 | In the default wait adapter, pass `budgetNanos` instead of `left` to `job.get`. | Exit 0. The injected callback saw the correct remainder, while the default adapter could restart the budget. |
| FailureLab, 07.03 line 154 | Keep the three-millisecond assertion. Call `task.get(10, TimeUnit.MILLISECONDS)` after it. | Exit 0. The blocked task times out for either value. |

These are **test coverage gaps**. The checked-in expressions currently pass the intended arguments. Retain the present controls and add a recording future or equivalent test double at the final timed-get boundary. Exercise the same adapter used by ordinary calls and assert the value and unit. Both changes above should then fail for that reason. A wall-clock tolerance alone will be fragile.

**Medium · Clarify the admission guarantee.** In 07.02 lines 62–74 all jobs are submitted before the first expiry check. With an inline executor and a single counter-incrementing job, I passed a zero budget to the unmodified gather method. It threw TimeoutException with the counter already at 1. This deterministic example uses a legal executor that runs submissions synchronously. It does not establish that every pool starts the task. It demonstrates why a timeout cannot establish absence of an effect.

State whether the budget limits waiting only or also governs admission. For the stronger guarantee, check before each submission, recheck before entering the dependency, carry the remaining budget to acquisition and handle already-started effects separately. Test zero at entry, expiry between submissions and an already-running dependency. For the opening at line 25, supply “two workers, one pending slot, two provider permits, immediate rejection” as clarification facts. Without these, the third parent's result is underdetermined. Give credit for asking.

**Teaching checks passed.** I reran the [database example](<../Revision Library/Interview Preparation/08.03 - Database Decisions.md>). The paid page returned [2, 1], the mixed pages [3, 2] and [1, 4], the time-only continuation [4] and the full order [3, 2, 1, 4]. Neither foreign row appeared. [Incident B](<../Revision Library/Interview Preparation/07.01 - Follow a Java Request.md>) now uses a ten-percentage-point hit-rate decline together with doubled downstream latency for five minutes and checks recovery after reversing the change. Keep this labeled as a trial-specific rule.

## 3 · Lending and compatibility

[The lending case](<../Revision Library/Interview Preparation/09.04 - Lending and Regression Lab.md>) lines 83–105 starts X and Y with valid loans before the barrier. A is requested twice, then B and C. Loan 3 goes to A and 4 to B regardless of which physical copy comes back first. C is still waiting at line 99. Both stale receipts are rejected. Lines 108–153 compare the implementation with a separate arrival list, including return acceptance and queue order. The first six operations guarantee a depth-three return. This closes the original two lending findings at the agreed in-memory scope.

**Medium · A rejection can drop a waiting reader without failing the test.** In a temporary copy I inserted `if (fields.size() != 1) desk.waiting.clear();` at the start of the decoded legacy adapter. The entire program exited 0. The malformed record with extra fields deletes C. The queue check runs before the malformed inputs. The later checks compare active loans and invariants that permit an empty queue. As a control, changing the malformed path to release loan 3 failed with `replay released winner`.

Snapshot the ordered queue, active assignments and sequence before each rejected replay or malformed call. Assert exact equality afterward and perform one more valid return. C should receive the next assignment. The accepted compatibility boundary is decoded fields. There is no evidence about HTTP, JSON parsing or persistence, and none is required for this exercise.


## 4 · Transfer and time budgets

**The dispatch overlap is resolved.** [Design interruptions](<../Revision Library/Interview Preparation/10.02 - Design Interruptions.md>) and the [senior entry route](<../Revision Library/Interview Preparation/12.03 - Plan by Time Available.md>) explicitly treat late courier acceptance as review. [The new transfer](<../Revision Library/Interview Preparation/11.02 - Booking Across Boundaries.md>) lines 74–92 asks how to resume a download. It separates opening, version change, scoring and partner advice. Combining ABCD with 5678 would yield an invalid eight-byte object even though the length matches. Keeping one authorized representation, restarting if needed, and testing repeated ranges require different reasoning from rejecting a stale assignment. The change gives a concrete example and the key covers the owner, user experience and a falsifying test.

**The four main splits now fit.** I expanded the ranges in 12.03 independently. All 187 day slots across the six alternatives are contiguous. The seven-day and 30-day routes finish with QBCTEMR. The 90-day tail uses BCTEMR for the final six days. Its 17 coding sessions can use three neutral cases and 14 of the 36 mapped groups. Eight object-design slots can use the seat case and seven of eight variants.

| Key | Recomputed minutes | Evidence protected |
| --- | --- | --- |
| C | 20 + 10 + 10 = 40 | Baseline, changed operation, counterexample and cost |
| S | 5 + 7 + 15 + 6 + 7 = 40 | Seven minutes for the distributed change and close |
| M | 20 + 5 + 15 + 5 + 15 = 60 | Two separate debriefs and a joint retry |
| A | 5 + 30 + 10 + 5 = 50 | The inner 5 + 12 + 8 + 5 leaves five minutes to close |

**Medium · Test session purpose and collisions.** The [calendar checker](<check-live-rounds.py>) lines 151–184 checks coverage, clocks and selected tails. Substituting `1–14 R` for the whole 14-day route in memory still passed. So did `1–14 C`. The real route is intact. Neither substitution should satisfy a company-focused fortnight. Check for an early role/company decision, at least one change, one live rehearsal and a final recall. Test one deliberately invalid schedule.

The long plan revisits Q four times and T five times. The first three C sessions and later M sessions can also reuse the same algorithm. Extend the rotation instruction to those slots. In the 7-day senior example, day four links to a five-minute transfer in a normally 30-minute technical slot. Explicitly allow stopping after the five-minute decision or allocate the rest to a diagram, recovery and a timed close. This is a usability improvement. The earlier four mismatched clocks have been repaired.

## 5 · Recovery and interruption evidence

### Semantic checks that now hold

The [profile-aware helper](<../website/tests/recovery-checks.js>) and [regression suite](<../website/tests/general-recovery.test.js>) address the previous four contradictions. The distinction between helper results and a live session is important.

| Earlier finding | Current result |
| --- | --- |
| Lost catalog verification | The trusted set reaches both inspection and restore. Verified Google coding can resume the catalog case. Foreign or unverified choices fail. |
| Same-round task mismatch | A missing or false independent task match keeps the exercise paused even with a matching revision. The helper consumes a reader decision. It does not compare the text itself. |
| Revision A reappears after confirmation of B | The new active copy carries B, preserves observations and leaves the original record intact. Repeated pauses use B. C requires confirmation. |
| Amazon question-set attribution | Missing mappings, missing observation IDs, unknown IDs and duplicate IDs are rejected. Single-question mode still allows no mapping. |

The original General recruiter controls also remain in place. Swapping in U01, using testing as the stage, keeping the recruiter format while changing the round, or setting the open question to null cannot produce a valid restore. Both instruction trees agree. This supports local action 5.1.

### Where the event replay still breaks

I used the existing `select`, `event` and `proof` functions in the [event test](<../website/tests/interview-events.test.js>) with different event sequences. I copied the helper definitions into a temporary Node input and did not edit the tests. The observations below describe the offline fixture. No deployed client was tested.

**High · Hint attribution does not survive every pause.** Lines 80–87 hold a hint in `session.cue` until the next trace. Lines 33–38 serialize only the state while leaving the original surrounding object alive. The checked-in sequence answers before pausing. It does not test the gap between receiving help and using it.

1. Start U02 after U01 is known. Decline the editor. Request “Try equality.” Pause immediately.
2. Resume one copy with the original surrounding object. Resume another from only the JSON checkpoint in a fresh wrapper.
3. Supply the same trace in both. The first records “Try equality.” The transferred copy records `help: null`. A second probe also allowed another hint before the first trace.

Preserve a minimal, stage-specific pending assistance record in the permitted checkpoint or require explicit reconfirmation if it cannot be represented. Keep unobserved work ungraded. Assert the same help attribution for both paths and prevent a second unrequested cue. This has direct implications for an independent-practice log.

**High · A switch forgets known exposure.** Lines 40–43 restart with an empty set. Line 62 always assigns fresh. Starting with U01 already seen selected U02 as expected. Switching to hiring manager and back selected U01 and recorded it as fresh. Starting with unknown exposure also became fresh without an exposure answer. [The session rules](<../skills/practice-interview/references/core/session.md>) line 22 explicitly preserve unknown exposure.

Keep previous scores and observations out of the new round. Carry a separate exposure history within the permitted session context, or ask again when it is unknown. Retest U01 known, U02 presented, switch away and back. If both are familiar, offer review or stop. A request for a clean round cannot make a known task unseen.

**Medium · The two test layers disagree on exceptional paths.**

| Altered sequence | Observed behavior | Acceptance condition |
| --- | --- | --- |
| Pause at A, reread B, then send confirmation | Resume returned `confirm`. A confirm event yielded no output. Another resume returned `confirm` again. | The helper already supports confirmation. Route it through the paused event path, bind it to the specific reread and resume the same question once. |
| Supply a synthetic result with positive verification flags and revision `preview` | Setup emitted an invitation and accepted an opening. Resume rejected that checkpoint. | Reject the inconsistent result at setup or use the real bounded reader output in the fixture. Real source policy already rejects previews. |
| Advance a 20-minute active session by 20 minutes, then request help | The model remained active and returned another hint. | Specify the agreed time-boundary behavior. Prompt for an extension or close with the observed evidence before another scored intervention. |

The last two probes test the limits of an authoring model. They do not demonstrate that the public reader accepts previews or that a live host will overrun. The normal missing-source, editor-decline, shortened-time, clean-switch and no-feedback stop paths all remain useful.

## 6 · Verification and reconciliation

**High · Closed panels do not prove an uncued initial article.** The [checker](<check-live-rounds.py>) locates selected phrases, requires separate hidden containers and checks five complete program blocks after whitespace normalization. It catches exact leakage and the paired API regression. It does not enumerate arbitrary paraphrases, unmarked learner guidance or the text surrounding a panel. As a negative control, appending a plain-text explanation that an order count cannot establish capture to an in-memory copy of 03.01 still passed the source checks.

Use the real examples in phase 1 as new regression controls. Review the full initial article and the article with one candidate prompt expanded. Include summary labels, the text after the panels and any displayed navigation. Require the specific retry guidance to be available after the attempt. The [project note](<../Revision Library/Interview Preparation/05.02 - Project and Leadership Conversations.md>) also needs a closed-view check. Keep a brief human read-through for paraphrases that string tests cannot recognize.


## Reconciliation with the nine reopened actions

The [earlier eight-phase checklist](<Revision Library - Interview and Screening Improvement Plan.md>) records a follow-up result for each action. These are the decisions after retesting. This table groups the same findings by the earlier identifiers. It does not add them to the 14-action count.

| Previous action | Review decision | Basis |
| --- | --- | --- |
| II.3 · Exposure | Keep open | The direct guidance is present, but the reminders and event history still allow premature cues or incorrect fresh credit. |
| IV.2 · Fan-out | Keep open | The integrated example is much stronger. The final timed calls and admission boundary need independent checks. |
| IV.4 · Foundation exercise | Close locally | Prompt, tuple order, counterexample and foreign control agree. |
| V.1 · Two valid returns | Close locally | Two current returns precede replay. Winners follow assignment order. |
| V.2 · Lending oracle | Close the named defects | Both earlier FIFO mistakes fail. Add the separate rejection-state check in phase 3. |
| VI.2 · Transfer | Close locally | Dispatch reuse is explicit and the assembled-file invariant is distinct. |
| VI.3 · Clocks | Close the named defects | All four splits fit. Add a check on calendar purpose and rotation. |
| VII.2 · Semantic recovery | Close the named local cases | The original four contradictions and the additional restoration regressions have local checks. |
| VII.3 · Interaction | Keep open | State-only transfer can lose a pending hint. Re-entry and changed-revision confirmation also need coverage. |

Original item 11.5 remains open. On the next update, qualify the earlier IV.2 statement that passing ten to the timed read fails. It is true at the wrapper input. The terminal call can still be changed without detection. Similarly, qualify the phrase “one attributed hint” with the exact pause order tested. Keep the historical records as snapshots.

## Verification record

The working files were reviewed directly. I reran `npm test` and `npm run build` in `website`, ran `python -X utf8 maintenance/check-live-rounds.py --junit` at the root and called its rendered-page check against the new output. I also ran `git diff --check`. Counts below describe the checkout before adding this review.

| Check | Result |
| --- | --- |
| Website | 38 tests passed. The production build succeeded across 13 courses and generated 282 neutral previews. All 12 General prompt bodies matched. Five existing DSA archive references fell back to plain text. |
| Article review | 37 public interview pages, including 31 rehearsal pages. 158 closed panels and 75 separate reveal markers passed. I read article text outside details, including summaries. The checkout and project cues and the second-round ownership prompt were visible. The download prompt and its mixed-file answer were hidden. |
| Source and skills | 682 checked local link occurrences across 45 Markdown files. The two skill trees matched across 63 files. The whitespace check passed. |
| Executable examples | Five normal Java programs, two original failure modes, five retained negative controls, 6,000 Java baseline comparisons, 500 Python comparisons, three JUnit/Mockito cases and the SQLite 3.37.2 fixtures passed. Mockito warned about dynamic agent loading. |
| Additional probes | Java variations used disposable extracted snippets. The extra Node sequences reused the event functions with synthetic input. Calendar and disclosure controls replaced the input text in memory only. Passing a deliberately incorrect variant means the corresponding assertion is missing. It does not imply the stored code contains that alteration. |

**External boundary.** A fresh read of [the public scenario source](https://github.com/rokerzsa/preprev/blob/master/Revision%20Library/Interview%20Preparation/02.04%20-%20Interview%20Preparation%20-%20Engineering%20Practice%20Scenarios.md) returned file blob `cbaccd970142ea11a5629eebbf7589113474c7dd` ending at D04. It contained none of the 12 new General headings. Local preview files cannot establish a live-source match. No push, release, real interview, native Obsidian session or human learning outcome was part of this review.

After an authorized publication, verify the matching public source and repeat the cross-chat cases with synthetic details. Pause both before and after the hinted answer. Test a changed revision, a second pause at that same revision, an unavailable source, switching away and back and a stop without feedback. Record the observed behavior separately from fixture results. In native reading mode check the full closed article, an expanded question, a guide link and the return view on 03.01, 05.02, 06.01, 08.03 and 13.01.

**Scope.** Keep the next fixes focused on honest independent evidence, live follow-ups and reliable test outcomes. This review found no reason to expand assessments or take-homes. No implementation files or previous records were edited.
