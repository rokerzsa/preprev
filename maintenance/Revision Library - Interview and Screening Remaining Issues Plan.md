# Interview and screening · remaining issues plan

**23 December 2026** · Seven phases implemented and verified locally · [Latest review](<Revision Library - Interview and Screening Closure Corrections Review.md>) · [Previous implementation](<Revision Library - Interview and Screening Closure Corrections Plan.md>)

## Scope and evidence

Resolve the five partial findings and the three adjacent quality issues on the working tree at `326e338`. Keep F1 and F3 under regression. Work in order, retain the original plans and reviews, reproduce the reported failures and verify both intended behavior and counterexamples. Use only synthetic interview records and temporary copies of the examples. Preserve the current focus on live screens and interviews.

### 1 · Keep assistance with its turn

- [x] **F8.** Distinguish the fact that a cue was delivered from the availability of a safe description. Preserve known assistance on a null or declined clarification, including an older record containing a cue. Permit a genuinely unknown legacy record to be clarified. Test 240 and 241 characters, safe replacement, redaction, no response and decline. Tie a pending clarification to the exact checkpoint. Invalidate it after a turn, task or question change.
- [x] **F5 follow-up.** Bind a hint delivery to the open turn. Repeating the previous delivery must leave the next question, observations and assistance unchanged. Accept the same words on a new intentional request. Keep both skill copies, state format and offline authoring tests consistent.

### 2 · Preserve familiarity before an opening

- [x] **F7.** Record the selected decision as familiar as soon as the learner requests review or reports familiarity. Exercise all supported answers before and after opening, with local and transferred history, on replacement and switch. Test exhaustion, a verified review, explicit unknown, a genuine new choice, clean evidence and no-feedback stop. Keep unrelated history out of the checkpoint.

### 3 · Enforce the agreed clock

- [x] **F6.** Establish one precision for the event clock and checkpoint comparisons. Reproduce the 100 × 12-second overrun. Retest all four update frequencies, the last measurable interval, serialization, changed revision, overrun, unknown duration and correction by remaining time. Verify no tick, trace or hint can advance a closed attempt. Document when a human interviewer needs clarification.

### 4 · Verify what the learner can see

- [x] **F2, retaining F1.** Guard the checkout retry and every diagnostic view before minute 11, including the first trace, using the shared source and rendered checks. Reject the copied solution, the new paraphrase, the earlier controls and the reversed eligibility statement. Allow the unrelated keyboard sentence. Read the project, checkout, diagnostic and partner paths in order for all three histories. Keep the reader check alongside automated assertions.

### 5 · Observe timing and rejected inputs

- [x] **F4, retaining F3.** Observe the actual second parent's timed future call during bounded contention, force a nonzero elapsed interval, check unit, amount, count, queue signal and completion. Retain the isolated adapter test, two expiry schedules, provider release and first-parent guard. Both call-site substitutions in the review must fail for the intended assertion.
- [x] **F9 follow-up.** Reject an empty decoded object in the shared rejection list. Verify assignments, sequence, ordered readers and both subsequent handoffs. Require the empty-object queue-clearing fault to fail in an extracted temporary copy.

### 6 · Protect the purpose of calendar blocks

- [x] **F10 follow-up.** Guard the foundation, repair and experience mix in the opening month of the long route, meaningful weekly practice in the month plan and repeated rehearsal in the final 45-day block. Reject the recall-heavy substitutions. Accept alternative valid schedules and explain which substitutions preserve the intended practice. Re-expand all six routes and recheck the short and full Q timing.

### 7 · Recheck the assembled library

- [x] Run Node tests and a clean website build. Check rendered prompts and links, skill parity, complete examples, all negative controls, Java comparisons and repeated runs, offline JUnit, Python, SQLite, calendars and whitespace. Investigate failures and retain the results here.
- [x] Rehearse combined interruption, familiarity, timing and retry paths. Separate local results from public source, real cross-chat and native Obsidian verification. No publication or personal interview records.

## Phase results

Local evidence is recorded as each phase passes. The event model exercises the written interview rules with synthetic inputs. It does not observe a live host.

**Phase 1** · Three new tests reproduced the assistance failures. All 26 targeted cases then passed. A known cue can transfer without its wording. A missing or declined description cannot clear that fact. Old unknown history still needs an explicit answer. A changed checkpoint invalidates pending clarification. Delayed cue delivery cannot cross turns.

**Phase 2** · The pre-opening review path failed before the change. All 27 targeted tests pass, including 24 combinations of local or transferred history, opening status, replacement or switching, and three review choices. No unrelated history was added to the portable record.

**Phase 3** · Both new clock cases failed on the prior model. All 29 targeted tests passed with arithmetic in integer milliseconds and checkpoint fields in minutes. Twenty one-minute updates, 100 twelve-second updates, 200 six-second updates and 1,200 one-second updates all close at 20 minutes. The final millisecond remains usable. Restored overrun and unknown durations require clarification.

**Phase 4** · Both source checks now reject the diagnostic solution copied into the first trace, premature retry paraphrase and reversed partner eligibility statement. Both allow the keyboard direction. The existing controls for other articles remain intact. The worked project and previously answered checkout variation each make the conflict decision review. The third history leaves it unseen. A separately designed test can still earn independent credit.

**Phase 5** · Both second-parent substitutions and the empty-object queue deletion exited successfully before correction. All three now fail for the intended reason. The actual third submission records one timed get with a three-second remainder in nanoseconds after the queue signal. All five Java examples and 15 temporary negative variants passed their respective checks. The previous direct and wrapped expiry cases and both lending orders remain covered.

**Phase 6** · The six original schedules expand to 187 day slots. The checker rejects 19 invalid variations and accepts six valid alternatives. This includes the three recall-heavy substitutions in the review, two additional repair and rehearsal cases and reorderings that retain practice goals. The short diagnostic still distinguishes its unobserved change from the full exercise.

**Phase 7** · All five partial findings and the three follow-up recommendations passed their local checks. F1 and F3 remain covered. The Node and example checks ran while the site built. The rendered check then used the completed output.

| Area | Observed result |
| --- | --- |
| Website | 58 tests passed, none skipped. The clean build succeeded. All 282 interview exports were previews. All 12 General prompt bodies matched the local source. |
| Rendered walkthrough | 37 public interview notes including 31 rehearsal notes. All 161 closed panels and 81 tracked reveals passed. The diagnostic change is in panel 3 and the guidance in panel 5. The project warning is in panel 4. The partner schedule and exposure comparison are in panels 9 and 10. Guide, return, incident, project and transfer targets were present. |
| Additional HTML probes | Seven in-memory changes correctly failed across the closed checkout article, checkout retry, diagnostic opening and both early prompts, query opening and reversed partner guidance. The harmless keyboard sentence passed. None of these edits was saved to the articles. |
| Combined session | A long cue, declined summary, transfer, confirmed revision, answered trace, delayed cue and final 12-second tick preserved the assistance marker and closed at 20 minutes. A separate replay checked duplicate answers, clean review, retained editor decline and silence after stop. |
| Executable checks | Five Java programs, two original failures, 15 deliberately altered copies, 6,000 Java comparisons, 500 Python comparisons, SQLite fixtures, all calendars and three JUnit/Mockito cases passed. RaceChecks, FailureLab and LendingLab each passed ten additional compiled runs. |
| Integrity | 802 local Markdown links across 51 files resolved. Both skill trees matched across 63 files. The diff and the separate whitespace and conflict-marker scan of the 13 edited files passed. |
| Existing warnings | Five references to absent DSA archive material still render as plain text. Mockito issued a dynamic agent loading warning about future JDK compatibility. Neither warning affected the interview assertions. |

## Verification by finding

| Finding | Location and retest |
| --- | --- |
| F8 | In the [event tests](<../website/tests/interview-events.test.js>), compare a legacy record without any help history with a delivered cue whose description cannot be stored. Only the latter is known to be assisted. Its summary can be replaced with a safe description or a generic marker. Changing the turn, question, task or presented changes cancels the clarification. |
| F5 | The [record guide](<../skills/practice-interview/references/contracts/records.md>) binds both hints and traces to the open turn. Replay the old cue after transfer, then intentionally request the same words for the next turn. Only the new request is accepted. |
| F7 | The [session rules](<../skills/practice-interview/references/core/session.md>) preserve familiarity as soon as the learner chooses review. Try the two debugging exercises, then replace the second before accepting it. If both are known, choose a verified review or stop. Earlier observations and time stay separate. |
| F6 | [Recovery checks](<../website/tests/recovery-checks.js>) use millisecond precision for measured events. Check a fresh pause with one millisecond left and an older record just below 20 minutes due to rounding. The first can continue for one interval. The second closes. Unmeasured time stays unknown until clarified. |
| F1 and F2 | From [checkout](<../Revision Library/Interview Preparation/03.01 - Java Backend Live Screen.md>) follow only the retry panel. The exact change remains private until the third panel of the [diagnostic](<../Revision Library/Interview Preparation/03.03 - Short Technical Screen.md>). A learner who already handled the amount change or read the ten-minute [project](<../Revision Library/Interview Preparation/05.02 - Project and Leadership Conversations.md>) answer gets review credit for that decision. Someone who saw neither can attempt it independently. The [partner directions](<../Revision Library/Interview Preparation/13.01 - Live Interview Rehearsals.md>) allow separate credit for a new test. Read future revisions in order to catch paraphrases beyond the automated examples. |
| F3 and F4 | In [concurrent operations](<../Revision Library/Interview Preparation/07.02 - Concurrent Operations.md>), the second parent has a five-second budget and a two-second simulated admission cost. The timed call is observed on the queued future. Both the seconds substitution and resetting to a fresh five seconds fail. The caller timeout, wrapped worker timeout and completed-but-observed-late cases remain distinct. |
| F9 | In [lending](<../Revision Library/Interview Preparation/09.04 - Lending and Regression Lab.md>) reject the empty map with C waiting and again with C and D waiting. Verify unchanged state before handing loans 5 and 6 to the two readers in order. |
| F10 | The [calendar](<../Revision Library/Interview Preparation/12.03 - Plan by Time Available.md>) now describes the published practice mix. The first four weeks of the long route retain foundation, coding, repair and experience. The month plan keeps four interview practice slots in each main cycle. The 45-day plan pairs repair with technical practice and includes rehearsal plus another practice session in each of the last two five-day blocks. These are baseline checks. Learners can still adapt to actual invitations and rest when needed. |

## Reproduce the local checks

Run from the repository root with the existing website dependencies, Java 21, Python and the local Maven cache. The build refreshes generated site output. The [library checker](<check-live-rounds.py>) runs extracted examples and faulty variants in temporary directories.

~~~powershell
Push-Location website
npm test
npm run build
Pop-Location
python -X utf8 maintenance/check-live-rounds.py --junit --build website/build
git diff --check
~~~

## External verification

I checked the [public scenario source](https://github.com/rokerzsa/preprev/blob/master/Revision%20Library/Interview%20Preparation/02.04%20-%20Interview%20Preparation%20-%20Engineering%20Practice%20Scenarios.md) during this pass. Its last numbered exercise was D04. The 12 General exercise headings were absent. The file blob was `cbaccd970142ea11a5629eebbf7589113474c7dd`. A local preview cannot stand in for verified public material.

Original action 11.5 remains conditional on a matching authorized release and an actual host. After release, check the matching revision before any invitation. Repeat the redacted hint, late delivery, pre-opening review, fractional expiry, changed revision and silent stop across real chats. In native Obsidian check the closed view, first reveal, guide link and return path on 03.01, 05.02, 06.01, 08.03 and 13.01. No push, publication, native session, real candidate scoring or human learning trial was performed. These local tests cannot reconcile separate copies of an old checkpoint across disconnected conversations.
