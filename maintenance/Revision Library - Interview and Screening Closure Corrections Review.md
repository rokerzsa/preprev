# Interview and screening · closure corrections review

**23 December 2026** · Reviewed the working tree at `326e338`, including the uncommitted notes, skill copies and test fixtures. [Six-phase corrections plan](<Revision Library - Interview and Screening Closure Corrections Plan.md>) · [Original F1–F10 findings](<Revision Library - Interview and Screening Closure Review.md>)

## Decision

**Five findings meet their local criteria. Five are partially resolved.** All ten have implementation and the original regression suite passes. The strongest remaining concerns are about how a practice attempt is credited. The offline model can lose known assistance during clarification and can offer an item marked for review as the replacement for itself. An elapsed-time rounding error can also reopen a finished round.

The notes remain useful for live revision. Until these cases are fixed, keep a known hint on the record even if its wording cannot be recovered, carry familiar choices across a replacement and close a round at its agreed wall-clock limit. The current Java examples and six calendars are usable, though some of their checks allow incorrect variants through.

This is a review of the agreed corrections. A **partial** result requires a specific failure within the planned behavior or an unverified assertion the plan explicitly calls for. An extra test suggestion alone does not reopen a finding. Phase 6 checks the assembled library and is assessed separately from the ten findings.

| Phase | Decision | Basis |
| --- | --- | --- |
| 1 · Evidence record | Partial | Replayed answers are rejected. Some fractional clock updates can leave a spent round active. |
| 2 · Interruption and familiarity | Partial | The normal clarification and review paths work. The order of events can still affect assistance and exposure history. |
| 3 · Independent retry | Partial | The current reader and partner instructions resolve the overlap. A broad text check rejects unrelated words and overlooks a route to the answer. |
| 4 · Java boundaries | Partial | The demonstrated results are correct. The timed-call assertion can be bypassed at the second parent's call site. |
| 5 · Calendar blocks | Met | All named bad schedules fail. Valid alternatives pass. The shortened and full diagnostic are distinguished. |
| 6 · Assembled library | Met locally | The local build, tests and walkthrough are reproducible. No publication or native-client evidence is implied. |

### F1–F10 disposition

| ID | Decision | What remains |
| --- | --- | --- |
| F1 · Equivalent decisions | Met | Check prior exposure with the learner. The three histories are now documented where needed. |
| F2 · Alternate wording | Partial | Limit the checkout guard to the relevant text and protect the diagnostic before minute 11. |
| F3 · Timeout outcomes | Met | The note distinguishes caller and worker expiry and states the policy for late observation. |
| F4 · Second parent | Partial | Measure the actual argument inside the integrated second-parent path. |
| F5 · Duplicate delivery | Met | Repeated answers no longer consume the next turn. Consider binding delayed hint events to turns too. |
| F6 · Spent and unknown time | Partial | Normalize elapsed time at a defined precision, including across transfer. |
| F7 · Exposure | Partial | Make both ways of choosing review preserve familiarity before the opening. |
| F8 · Assistance and confirmation | Partial | Preserve the fact that a cue was delivered when only its summary is unavailable. Bind help clarification to the intended turn. |
| F9 · Rejected legacy input | Met | The two-reader rotation is caught. An empty decoded object would be a useful extra case. |
| F10 · Calendar purpose and time | Met | Protect the purpose of the early long-plan block and final rehearsal period in future edits. |

## 1 · Protect the evidence record

### F5 · Replaying a trace is fixed

In the [event model](<../website/tests/interview-events.test.js>) lines 182–190 and tests starting at 252, a correct turn ID is required before the trace can consume a cue, append an observation or advance the prompt. The tests cover a duplicate immediately after acceptance and after JSON transfer. A new turn can use identical words. The [record guide](<../skills/practice-interview/references/contracts/records.md>) also covers older checkpoints without an ID.

I replayed the reproduction trace after moving to diagnosis. The output was empty and the observation count stayed at one. This resolves the earlier false second observation. Independent copies of a past checkpoint remain separate histories, a limit already disclosed in the plan.

**Adjacent coverage, low priority.** The hint handler at lines 178–181 takes only text. After the first answer consumed “Try equality”, I replayed that cue on the next turn and supplied a valid second answer. Both observations carried the hint. This deliberately models delayed redelivery. A genuine second request using the same words should remain possible. If the fixture is used to test replay, associate the cue with the intended turn and distinguish an old delivery from a new request.

### F6 · Medium priority · Fractional ticks can reopen a spent checkpoint

The [recovery helper](<../website/tests/recovery-checks.js>) lines 76–86 handles the planned integer cases. At 19 of 20 minutes one minute remains. At 20 the attempt closes. At 21 or unknown elapsed time the model waits for clarification. The checks cover the original and changed revision. Opt-outs and observations are preserved. Stop without feedback stays silent.

The event clock accepts any finite nonnegative number of minutes. It accumulates values with ordinary addition and uses a strict boundary comparison. I ran a 20-minute synthetic U02 session at four update frequencies, paused, copied the state through JSON, resumed against the same verified task and requested help.

| Time input | Recorded minutes | Result |
| --- | --- | --- |
| 20 × 1 minute | 20 | Closed |
| 100 × 0.2 minutes, one tick every 12 seconds | 19.99999999999996 | Returned the last question and accepted a new hint |
| 200 × 0.1 minutes | 20 | Closed |
| 1,200 × 1/60 minute | 20 | Closed |

The numerical difference is tiny. Its consequence is a full extra intervention. This is a new path to the earlier expiry failure, even with a checkpoint produced by the fixture itself.

**Acceptance check.** Use a consistent integer time unit or an equivalent clock with a documented precision. Normalize restored values at the same precision. All four schedules should close before a further question, hint or trace. Verify one unit before expiry remains open. Retain the null, overrun, correction and changed-revision cases. The paused event currently takes corrected elapsed time. If the learner supplies a remaining duration instead, document how to convert or clarify it without charging for the pause.

## 2 · Complete interruption and familiarity paths

These probes used the checked-in event functions with synthetic data. They describe the offline model and its agreement with the [session rules](<../skills/practice-interview/references/core/session.md>) lines 22–24 and 36–43. They do not establish deployed client behavior.

### F7 · High priority · Choosing review before opening can lose familiarity

**What passed.** The model prompts for missing history after state-only transfer. The learner can decline, report familiarity, replace a task, select an exhausted choice for review, keep an active familiar question or stop. A replacement clears evidence and assistance. The tests at lines 331–382 cover these ordinary sequences.

**Reproduction.** U01 and U02 are the two debugging exercises. Use a synthetic verified result at every verification step.

1. Start U02 with U01 previously seen. Pause and transfer only the state. Restore U02. The transferred conversation remembers U02 and has incomplete prior history, as intended.
2. Switch to a new debugging round. U01 is proposed. Verification asks about exposure.
3. Answer `exposure = review`. The fixture marks it review and invites the learner. Before accepting the opening, request a replacement.
4. The fixture selects U01 again. Its exposure has returned to unknown. On reverification, an explicit fresh response was accepted for that same item.

I reproduced the repeated choice with the separate `review` action too. In a control run, `exposure = familiar` followed by replacement correctly offered review or stop. The branch at lines 110–114 adds the key to the conversation history. The other review branches at 104–108 and 115–121 can defer that update until presentation at line 154. The distinction matters when somebody changes their mind before starting.

**Acceptance check.** Once a learner identifies an item as review, include it in the conversation's known choices before any switch or replacement. Test all three answers before and after opening, with and without a state-only transfer. If both choices are familiar, offer a verified review or stop. Preserve the opportunity to correct genuinely unknown history. Never export a private list of unrelated earlier exercises.

### F8 · High priority · Loss of the summary can erase known help

**What passed.** Ordinary pending help remains attached to the correct turn, question and stage. The 240-character boundary works. A 241-character cue is withheld from the exported details and triggers clarification. Old or inconsistent records prompt for clarification. A changed task, pending question, presented change or turn invalidates revision confirmation. Positive and negative reread controls still pass.

**Remaining counterexample.** I ran this in one continuous fixture object as well as with a transferred copy. No edit to the original state was necessary.

1. Start a fresh debugging attempt. Give a synthetic 241-character hint. The handler returns the entire cue to the learner and sets `helpStatus` to `clarify`.
2. Pause and resume. The model asks about help. Send `confirm-help` for the same open question with a null summary.
3. The model returns `verify`, changes the status to `none` and resumes on a valid reread. The next trace records `help: null`. Exposure remains fresh.

An unseen problem can legitimately have a prompted answer. The false signal here is the loss of the prompt from the answer record. The model delivered the help and lacked a safe short description. The [schema](<../skills/practice-interview/references/contracts/v2.schema.json>) and `setHelp` at event lines 29–37 cannot distinguish that situation from a genuinely unknown history during clarification. The test at lines 398–423 always supplies a helpful, nonempty summary for the uncertain cases.

**Acceptance check.** Preserve a minimal fact that assistance occurred even if retaining the wording would be inappropriate. A missing description must not silently convert it to independent work. Test a 241-character cue with a safe replacement summary, a null response and a declined clarification. In the latter two cases preserve assistance or keep the result ungraded. Continue allowing genuinely older, unknown histories to be clarified without inventing help.

**Related consistency check.** In a separate edited-state probe, I changed the turn and agreed task after a help clarification was requested, leaving the question text identical. The old clarification was accepted. Lines 59–65 compare only question text, whereas revision confirmation checks a snapshot at lines 72–79. Invalidate a pending help answer when its turn, task or question changes. A real independent source comparison could still reject the changed task. The fixture received a positive reader input here.

## 3 · Keep the retry independent

### F1 · The three histories now lead to the right credit decision

I followed the [checkout retry](<../Revision Library/Interview Preparation/03.01 - Java Backend Live Screen.md>) line 32, [project walkthrough](<../Revision Library/Interview Preparation/05.02 - Project and Leadership Conversations.md>) lines 22 and 35–40, [short diagnostic](<../Revision Library/Interview Preparation/03.03 - Short Technical Screen.md>) lines 13–24 and [partner guidance](<../Revision Library/Interview Preparation/13.01 - Live Interview Rehearsals.md>) lines 80–83. The checkout retry now tells the learner when to open the change without naming the exact variation. The project flags its overlap. The diagnostic debrief distinguishes the decision from a test the learner designed.

| Learner history | What the interviewer should count |
| --- | --- |
| Read the ten-minute export example | The conflict response is review. The answer already explains what happens to a changed period. |
| Previously handled an amount change under the same request identity | The conflict decision is review even when the new case uses a different field. |
| Saw neither decision, even if the basic checkout screen was attempted | Assess the first response to the minute-11 change. The earlier checkout decisions can still be review. |

The partner can ask for an independent regression test without disclosing the expected assertion. If the learner already knows incident A, the instructions offer an alternative or review. The worked example deliberately teaches a solution. A learner who read it should be encouraged to practise that solution without counting it twice.

### F2 · Medium priority · The text guard is both too broad and too narrow

The [checker](<check-live-rounds.py>) lines 349–443 rejects the earlier order-count disclosure, the paraphrases about money movement, ownership and the crashed worker, and the added cross-tenant cue inside the query opening. I independently repeated those edits in memory. The saved pages passed.

The plan also asks to avoid blocking unrelated vocabulary and to inspect the full retry route. I made the following additional substitutions individually and ran both the Markdown and route checks.

| Temporary input | Outcome | Why it matters |
| --- | --- | --- |
| Add “Use the same keyboard for a retry” to the checkout directions | Route check failed | The pattern `same key` matches the start of “same keyboard”. The scan covers the entire note. |
| Add “The next case reuses a request key for a different report period” in the checkout retry | Both passed | The exact future change can still be disclosed by the route used to select it. |
| Copy the existing rejection and unchanged-job answer into the first diagnostic trace | Both passed | The diagnostic's minute-11 prompt remains in its panel, but its solution can be read at minute 3. |
| Change “Only the third history qualifies” to “Only the third history never qualifies” in the partner guidance | Both passed | The expected substring remains. The meaning is reversed. |

I repeated the two disclosure probes in memory against the generated HTML. The checkout retry in panel 5 and the diagnostic trace in panel 1 still passed with the added disclosures. The rendered checker correctly rejected the older money-movement and cross-tenant controls. None of those test edits is in the saved library. `check_routes` verifies fragments and prints a message about the three histories. It does not execute an exposure classifier. The manual walkthrough above is the evidence for the meaning of the actual text.

**Acceptance check.** Scope the checkout rule to candidate-facing material before the variation and use word boundaries. Check the early diagnostic views and the checkout retry panel against the specific later answer. Include the keyboard sentence as an allowed control. Keep the human read-through for meaning, especially changes to eligibility and negation. Avoid an ever-growing blacklist of isolated words.

## 4 · Make the Java boundaries observable

### F3 · Timeout outcomes are clear

The [concurrency exercise](<../Revision Library/Interview Preparation/07.02 - Concurrent Operations.md>) lines 25–34 names the difference between a direct parent timeout and a failure inside a worker. In `observeExpiry`, lines 157–187, the clock moves to 11 only after the parent calculated its ten-unit wait. Starting the worker then produces an `ExecutionException` with a timeout cause and zero dependency effects. Finishing before that change lets the ready value be observed at 11. The clock and permit counts are checked in both branches. Existing tests still cover refusal at zero and the first parent's synthetic timeout.

The contract is appropriate for the exercise. It limits admission and waiting while allowing an already completed result to be observed late. The note explains where to put a stricter check. The controlled executor is a teaching device and does not establish real scheduling latency.

### F4 · Medium priority · The integrated path can bypass the checked helper

The stored second parent uses `queuedWait` correctly. Its direct test at 07.02 lines 189–210 observes a signal followed by a three-nanosecond call. The two retained mutations to the helper fail for the requested reason. The first parent's safety timeout and the bounded queue checks remain in place.

I changed only the argument at the call site around lines 261–266 in two temporary copies. The helper and its test stayed untouched.

| Temporary change | Result |
| --- | --- |
| Inline a callback that signals the latch, then calls `job.get(left, TimeUnit.SECONDS)` | RaceChecks exited 0 |
| Keep the helper but call it with a fresh full five seconds converted to nanoseconds instead of the supplied remainder | RaceChecks exited 0 |

The integrated job normally finishes quickly enough for both wrong waits to succeed. The isolated helper test proves what that helper does when handed three. It cannot establish what the submitted second parent passed. The five seconds in this second parent's real budget are also distinct from the first parent's synthetic ten-to-three trace.

**Acceptance check.** Observe the timed get on the actual future used by the second parent. Set a controllable nonzero elapsed interval or record the expected remainder at the caller. Assert one call, the unit and amount, the queue signal and the eventual completion. Both substitutions above should fail for the timed-call assertion while the original helper mutations, contention, cancellation and permit checks keep passing.

### F9 · Two-reader queue order is protected

The [lending example](<../Revision Library/Interview Preparation/09.04 - Lending and Regression Lab.md>) lines 84–141 exercises the original race and a separate queue with C and D waiting. Before every stale or malformed attempt it snapshots the loans, ordered queue and assignment sequence. It then verifies the C-to-5 and D-to-6 handoffs separately. A change that rotated two waiting readers without changing membership failed with `rejection changed queue` in the two-reader path. That closes the original finding.

**Optional boundary, low priority.** I made a temporary adapter clear the waiting queue only for an empty decoded map. The program exited 0. The existing wrong-identifier example covers a missing loan field in a nonempty record. Add an empty map to the common rejection list if distinguishing omitted fields from an empty record is useful. The saved adapter already rejects the empty map. The scope remains decoded inputs.

## 5 · Keep calendar blocks useful

### F10 · The specified repairs pass

I expanded [the six calendars](<../Revision Library/Interview Preparation/12.03 - Plan by Time Available.md>) from their day ranges and repeated the original substitutions using the [schedule checks](<check-live-rounds.py>) lines 165–253. The original ranges cover 187 slots across the alternatives. C, S, M and A still total 40, 40, 60 and 50 minutes. The 90-day rotation has four Q, 17 C, eight S, five T and five M sessions. The short Q now explicitly leaves minute 11 unobserved. A full diagnostic uses all 15 minutes and confirms the interview format separately.

| Probe | Observed |
| --- | --- |
| Replace the first 23 days of the month with recall | Rejected |
| Remove alternating technical and experience practice from the 45-day plan | Rejected |
| Replace the five-day change block with four recalls and a single X | Rejected |
| Replace the whole fortnight with coding or recall | Both rejected |
| Reorder the initial monthly samples to ETC, use EDCTS on days 3–7 of the fortnight, or alternate DESETE in the longer route | Accepted individually |

**Optional coverage, low priority.** The following substitutions passed as well. They illustrate the difference between checking available slots and checking their intended use.

- In the 90-day route, replacing days 1–28 with the repeating sequence `QCRCRRR` preserves the counted Q and C slots but removes every foundation, repair and experience slot in those weeks.
- In the 45-day route, `MRRRRRRRRR` for days 36–45 satisfies the one-rehearsal minimum but leaves nine recall days during the final rehearsal period.
- In the 30-day route, repeating `CTRRRRE` for days 4–17 gives two technical types and one experience turn per week, alongside four recall days.

The real routes are intact. If the aim is to retain a foundation block and a realistic final sequence, add representative purpose checks while allowing the learner to substitute confirmed formats. Do not lock all schedules to a single exact ordering.

## 6 · Verify the assembled library

### Local evidence

I ran `npm test` and a fresh `npm run build` in `website`. From the root I ran `python -X utf8 maintenance/check-live-rounds.py --junit` and applied the rendered check to the completed output separately. The extra event probes used the checked-in functions through standard input. The Java variants ran from extracted snippets in temporary directories. For article and calendar controls, only the checker’s input in memory changed.

| Area | Result for this review |
| --- | --- |
| Website | All 52 tests passed, with no skips. The clean build succeeded. All 282 exports were previews. The 12 General paragraphs matched local source. Five existing DSA archive references fell back to plain text. |
| Candidate and partner views | 37 public interview notes, including 31 rehearsal pages. All 161 closed panels and 81 separate reveals passed. The diagnostic change was in panel 3 and the credit guidance in panel 5. The project warning was in panel 4, paired schedule in panel 9 and partner comparison in panel 10. Guide, return, incident, diagnostic and transfer targets were present. |
| Integrity | Before adding this report, 772 local Markdown links across 49 files passed. Both skill trees matched across 63 files. The working-tree whitespace check passed. |
| Examples | Five Java programs, two original failures and 12 retained negative controls passed their expected outcomes. RaceChecks, FailureLab and LendingLab each passed ten additional compiled runs. |
| Other checks | 6,000 Java differential comparisons, 500 Python comparisons, SQLite ordering and stock fixtures, three JUnit/Mockito checks and the six original calendars passed. Mockito warned about dynamic agent loading. |
| Combined interruption | A prompted answer was recorded once across a duplicate and changed revision. On the supported familiarity path, verified review started with no borrowed evidence and preserved the editor decline. Stop without feedback remained silent. |

These counts show that the plan’s baseline can be reproduced. The new counterexamples in this report are separate probes. They have not been added to the implementation or the maintained test suite. No existing source, skill, plan or historical review was edited.

### External checks

I rechecked the [public scenario source on master](https://github.com/rokerzsa/preprev/blob/master/Revision%20Library/Interview%20Preparation/02.04%20-%20Interview%20Preparation%20-%20Engineering%20Practice%20Scenarios.md). Its file blob was `cbaccd970142ea11a5629eebbf7589113474c7dd`. The last two numbered scenarios were D03 and D04, followed by the closing section. None of the 12 General exercise headings was present there. The local previews cannot establish an authorized live-source match.

Original action 11.5 remains conditional on publication and an actual client. After an authorized release, verify the matching public version before a live invitation. Repeat the overlength cue, review-before-opening, fractional expiry, confirmed revision, duplicate response and silent stop across chats. In native Obsidian, inspect the closed article, single reveal, guide link and return path on 03.01, 05.02, 06.01, 08.03 and 13.01. No publication, native session, human learning trial or real interview was part of this review.

## Recommended order

1. **F8 and F7.** Keep known assistance and declared familiarity intact. Test the alternative response orders as well as the standard route.
2. **F6.** Make the time boundary independent of update frequency and verify it after serialization.
3. **F2 and F4.** Check the learner's actual route and the second parent's actual wait. Retain positive controls so useful text and valid alternate implementations continue to pass.
4. **Routine maintenance.** Consider the delayed hint, empty input and calendar examples when editing those areas. The review found no need to expand into assessments or take-home work.
