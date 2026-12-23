# Interview and screening improvements · second review

**23 December 2026** · Working tree at `326e338`, including the uncommitted revision material. Review only. [Eight-phase plan](<Revision Library - Interview and Screening Improvement Plan.md>) · [Original findings](<Revision Library - Interview and Screening Phase Review.md>) · [Implementation record](<Revision Library - Interview and Screening Implementation Plan.md>) · [Previous verification](<Revision Library - Live Round Verification.md>)

## Decision

Use the [hub](<../Revision Library/Interview Preparation/00.00 - Interview Preparation Index.md>) for live revision now. Keep separate records for practice and independent transfer. The largest remaining risk is false confidence. A learner can get credit twice for substantially the same decision, and several passing tests accept deliberately incorrect behavior.

I checked the 26 actions in the improvement plan against their promised outcomes and the earlier review. **Met** means the requested local evidence exists. **Partial** means a specific promise is still missing or a counterexample survives. **External** means the observation needs a published source or a real client. **17 of 26 improvement actions met their local criteria and 9 remain partial.** Of the original 18 partial findings, 12 are resolved and 6 still need work. Item 11.5 remains open separately. The final table lists each original finding.

| Phase | Local decision by action | Most important remaining work |
| --- | --- | --- |
| I · Build and hub | I.1–I.3 met | Keep the registration guard when SQL material becomes public. |
| II · Independent attempts | II.1, II.2 and II.4 met. II.3 partial | Apply the exposure rules where the learner selects a retry. Native reading mode remains external. |
| III · Coding | III.1–III.3 met | Keep exact paper traces distinct from implemented changes. Separate the optional API answer pairs. |
| IV · Backend and foundations | IV.1 and IV.3 met. IV.2 and IV.4 partial | Test one bounded fan-out path end to end and correct the database exercise. |
| V · Design and testing | V.1 and V.2 partial. V.3 met | Exercise two valid returns, FIFO beyond two waiters and a concrete compatibility boundary. |
| VI · Design and scheduling | VI.1 met. VI.2 and VI.3 partial | Protect the unseen transfer and align the scheduled minutes with the linked rounds. |
| VII · Interview integrity | VII.1 met. VII.2 and VII.3 partial | Repair recovery checks and exercise transitions separately from saved state. |
| VIII · Verification and records | VIII.1–VIII.3 met for the local checks and availability decision | Reflect these counterexamples at the next reconciliation. Public-client execution remains open. |

**Priority order.** First repair the deadline and recovery tests and the repeated-credit routes. Next correct the database fixture, lending schedules and time budgets. Finish with the smaller teaching and verification improvements. A later release has its own checks. None of these findings calls for a new assessment or take-home track.

## I · Build and hub

**What held up.** The [public note rule](<../website/src/remark/public-notes.js>) checks the exact unregistered directory. It currently contains six Markdown planning files. [Sidebar validation](<../website/src/course-sidebar.js>) still rejects an unknown neighbor and a missing public note. [Discovery tests](<../website/tests/course-discovery.test.js>) exercise the working vault. The direct hub routes at lines 11–25 separate timed scripts, review banks and verified online practice. The manual and no-editor alternatives remain available. Original item 1.2 and the original build blocker are resolved on this checkout.

**Maintenance note.** The exclusion covers the entire named directory until registration. A new reader lesson placed there would remain invisible. The current test computes its expectation from the current registry, so only one registration state runs per checkout. When a release is intended, test both registered and unregistered fixtures and confirm that authoring briefs stay private. No change to draft ownership is needed for this review.

## II · Independent attempts and evidence

**What held up.** [Checkout](<../Revision Library/Interview Preparation/03.01 - Java Backend Live Screen.md>) and [order history](<../Revision Library/Interview Preparation/03.04 - Order History Screen.md>) have different openings and 30-minute paths. [The guide](<../Revision Library/Interview Preparation/03.02 - Java Screen Interviewer Guide.md>) closes on payment uncertainty or complete parent pages. The [15-minute diagnostic](<../Revision Library/Interview Preparation/03.03 - Short Technical Screen.md>) keeps its remedy table behind the debrief. All five [revision subjects](<../Revision Library/Interview Preparation/04.02 - Five Revision Sessions.md>) separate recall, first check, comparison, trace and deep link. The [weekly example](<../Revision Library/Interview Preparation/04.01 - Review an Interview Attempt.md>) rejects the superseded lease at 11, expires its replacement at 15 and schedules 21 December. The [resume challenge](<../Revision Library/Interview Preparation/05.01 - Recruiter and Resume Screens.md>) links PROJECT-009 and correctly distinguishes a fall from 12 to 6 failures from a rise from 4% to 6%. The [manager case](<../Revision Library/Interview Preparation/05.02 - Project and Leadership Conversations.md>) moves Friday to Wednesday with staffing fixed. The [grocery-list case](<../Revision Library/Interview Preparation/13.01 - Live Interview Rehearsals.md>) asks about physical actions and reversals, distinct from feed synchronization.

**High · A repeat can still count as independent.** The last paragraph of 03.01 recommends 03.03 as a short independent retry. Both ask for a lost update, a same-object transactional call, then an uncertain durable result. The partner guidance in 13.01 lines 61–70 correctly groups these decisions. It is easy to follow the direct link without seeing that warning. The counter variation in 03.03 changes the increment, while the underlying interleaving stays the same. In addition, the worked export in 05.02 lines 22–27 supplies the worker lease, stale completion and file-publication answer for T02. A candidate can have seen the entire solution without having seen the public question.

**Repair and retest.** Mark the checkout-to-report route as a related rehearsal. Credit only the new parameter-conflict decision separately. Offer a different mechanism, such as a blocked connection pool, for fresh evidence. Include export-worker exposure when choosing T02. Start from checkout and from the worked project with an empty practice log. Neither route should label the repeated mechanism independent. Keep evidence for an actually new step.

**Lower priority · Timing and sharing.** The facilitator heading in 03.02 says “Alternative minutes 10–26” although the following paragraph correctly switches before minute zero. Rename it for the full branch. The review and debugging links in 13.01 lines 23 and 30 both open the top of 09.01. Give a partner a direct destination or a self-contained prompt so they can share one operation without showing the next. Verify the destination in the vault and the built site.

## III · Coding decisions and changed contracts

**What held up.** [The decision map](<../Revision Library/Interview Preparation/06.03 - Coding Decision Map.md>) covers 36 groups, three guided transfers and 23 registered keys. The 20 directory-only rows have chapters in the cold directory. LRU links to LLD-018 and distinguishes recency, frequency and expiry. [The neutral rounds](<../Revision Library/Interview Preparation/06.01 - Live Coding Choices.md>) separate the three openings, facts and changes, and distinguish explanation, editing, tracing and execution. [The changed cases](<../Revision Library/Interview Preparation/06.04 - Coding Changes Under Pressure.md>) supply concrete inputs and counterexamples. The [baseline checks](<../Revision Library/Interview Preparation/06.02 - Coding Decisions and Checks.md>) and [independent comparison](<CodingComparison.java>) remain useful.

| Changed decision | Independent check | Evidence boundary |
| --- | --- | --- |
| Crossing | Retained counts before insertion are 0, 1, 2, 0, 1. Emit at 1 and 11. Three equal times at width zero emit once for threshold two. | Python queue compared with a rescan. |
| Scheduling | B → C → D takes 4 + 3 + 1 = 8. Three independent five-second jobs need two waves on two workers, finishing at 10. | Exact trace of a separate worker-limit instance. The Java solver assumes unlimited workers. |
| Paused feed | An unknown next item can be 2. With lower bound 4, emitting 4 is safe for distinct IDs. Metadata ties change the rule. | Reasoned trace with a counterexample. |
| Board, deletions and intervals | AB, ABD and ACD succeed. ABA reuses a cell. Removing the two copies yields yes then no. Weighted optima are 10, then 6 when the long job pays 5. | Paper checks. The 6,000 Java comparisons exercise the three batch baselines. |

**Lower priority · Independent API practice.** 06.01 lines 59–67 bundle historical settings with snapshots and random membership with bookings. Checking one reveals the other. Split those four checks if these exercises will be counted as separate cold attempts. For a stronger 45-minute debrief, ask for a two-worker schedule on the original A–D graph before switching to the three independent jobs. Eight seconds remains feasible for A–D. The contrast explains when the worker limit matters. The improvement plan explicitly allows exact traces, so further runnable variants are optional.

## IV · Backend, incidents and foundations

**What held up.** [Follow a Java request](<../Revision Library/Interview Preparation/07.01 - Follow a Java Request.md>) gives seven concrete predictions with separate answer panels. The thread, retained-object and trace excerpts are labeled synthetic. Lock evidence, persistence after drain and response growth appear in second observations. The [failure lab](<../Revision Library/Interview Preparation/07.03 - Concurrent Failure Lab.md>) genuinely shows rejection under saturation, duplicate A,A,B,B handling, invalidation during a load, exact expiry, interruption and a cancelled task still running. Keep these examples.

**High · The timed fan-out exercise tests different pieces in isolation.** The original implementation item 5.4 asks for bounded virtual-thread fan-out. In [07.02](<../Revision Library/Interview Preparation/07.02 - Concurrent Operations.md>) lines 35–56, `limited` controls a permit separately. `gather` submits all jobs, reads a monotonic clock and cancels unfinished work. Its exercised cases use a generous budget or zero. In 07.03 lines 64–91 the two-worker pool bounds admission. Lines 93–125 use a separate fixed pool with two calls. The number 7 is returned by the first task as data. It models elapsed time. It does not measure time spent by the aggregator. The explanation correctly describes this simulation. No test shows the remaining budget crossing the real aggregation boundary or the combined active and pending bounds under concurrent callers.

**Counterexamples.** I changed one line at a time in temporary copies of the extracted Java snippets. No change to a learner file was needed. Exit zero means the existing example accepted the altered behavior.

| Temporary change | Observed result | Missing check |
| --- | --- | --- |
| 07.02 line 49, set `left = budgetNanos` for every wait | RaceChecks passed | A fresh budget on the second wait must fail. |
| 07.03 line 115, pass 10 ms to the slow wait instead of the calculated 3 | FailureLab passed | Assert the argument reaching the wait, independently of whether it eventually times out. |
| 07.03 line 37, ignore B if A is still pending | FailureLab passed | Add B,B,A,A, an unrelated event and simultaneous last completions. Require exactly one launch in either order. |

**Retest.** Use a controllable clock and a recording wait in the aggregation path. Spend seven units of ten, observe a requested wait of three, then expire the parent. Force two callers through the same admission limit. Assert maximum running and queued work, rejection, one permit release per actual exit and no early release when an interrupted dependency keeps working. Keep the existing real-thread cancellation test as a separate check. Each altered version above should fail for the named reason.

**Medium · The database change and key disagree.** [08.03](<../Revision Library/Interview Preparation/08.03 - Database Decisions.md>) line 10 says both states have the same timestamp. Lines 13–15 and the SQL at lines 42–49 use paid time 8 and pending time 10. Only the two paid rows tie. Both SELECTs stop at page one. The basic ordering example is sound. It does not exercise the changed brief or demonstrate the second page.

I ran the following small SQLite variant for tenant 1. Put paid IDs 1 and 2 and pending ID 3 at time 8, and paid ID 4 at 7. Sort by descending time and ID. Page one is `[3, 2]`. Continuing below the tuple `(8, 2)` yields `[1, 4]`. Filtering only on time below 8 yields `[4]` and silently drops 1. Add this case and a cross-tenant control, or change the brief to describe the actual tie. Check the concatenated pages for omissions and duplicate IDs.

**Lower priority · Evidence rubric.** The [OS](<../Revision Library/Interview Preparation/08.01 - Why More Workers Can Be Slower.md>), [network](<../Revision Library/Interview Preparation/08.02 - Browser to Service.md>), database and [recovery](<../Revision Library/Interview Preparation/08.04 - Storage and Recovery.md>) screens have 90-second prompts, sketches, follow-ups and prerequisite links. They work as refreshers. For incident B in 07.01 lines 72–83, add an explicit condition for reversing the entry cap if hit rate collapses and downstream pressure rises. The candidate is asked for an undo criterion, while the answer mainly explains diagnosis and measurement.

## V · Design, testing and repair

**What held up.** All eight [design variants](<../Revision Library/Interview Preparation/09.01 - Live Object Design and Repair.md>) have facts, a change and an evaluation. [Three review diffs](<../Revision Library/Interview Preparation/09.03 - Three Review Diffs.md>) cover transaction scope, permit cleanup and cache reads. [Seat and tenant checks](<../Revision Library/Interview Preparation/09.02 - Seat and Repair Checks.md>) and [the lending lab](<../Revision Library/Interview Preparation/09.04 - Lending and Regression Lab.md>) reproduce their intentional tenant and permit failures. Repaired code passes. Rejected acquisition creates no extra permit. The boundary tests exercise expiry at 4, 5 and 6 and a repeated confirmation. Keeping PostgreSQL integration conditional on a real adapter is appropriate.

**Medium · The two-return claim is only partly exercised.** 09.01 lines 62–66 ask for two concurrent returns and a repeated receipt. In 09.04 lines 77–93, loan 1 has already returned before the barrier. The two threads race one stale return against one valid return. That is useful replay evidence. It cannot show how two valid returns compete for the first two waiting readers. The deliberately broken run fails on permit cleanup before it reaches any lending code.

**Medium · Generated histories can miss starvation.** The 2,000 operations check capacity, unique readers, disjoint membership and idle copies. They never compare the selected reader with an independent queue. In a temporary copy I replaced `waiting.removeFirst()` at line 38 with `waiting.size() >= 3 ? waiting.removeLast() : waiting.removeFirst()`. The run passed. With X and Y holding copies and A, B, C waiting, this version serves C ahead of A. As a control, always using `removeLast()` failed with the expected FIFO assertion. The test has useful coverage at depth two.

**Retest.** Queue at least three readers, including a duplicate. Release two currently valid loans together. Require the first two waiting readers to win exactly once in acceptance order, without specifying which physical copy they receive. Replay both old numbers. Compare assignments, waiting order and rejection results with a simple sequential model after each generated operation. Demonstrate that the depth-three change fails.

**Compatibility scope.** 09.04 line 107 explicitly replays an integer at the method boundary. The JSON example is prose. If V.2 retains the “old payloads” claim, add a small previous-shape fixture and exercise the conversion and rejected-input path. Otherwise label it as old-method compatibility throughout. No container, deployment or service build is needed for a live interview drill.

## VI · Design transfer and time budgets

**What held up.** [The combined feed](<../Revision Library/Interview Preparation/10.01 - Design One Feed Two Ways.md>) now reconciles two million readers with 20-, five- and four-second polling. The rates are 100,000, 400,000 and 500,000 requests/s. At 2 KiB the last is 976.56 MiB/s. The one-second residual budget, fallback capacity and release stop rule are explicit. [The platform follow-up](<../Revision Library/Interview Preparation/10.02 - Design Interruptions.md>) links both deployment controllers and configuration distribution. [The Python route](<../Revision Library/Interview Preparation/12.01 - Select a Role and Level.md>) and the unspecified interview diagnostic resolve. The [worked search transfer](<../Revision Library/Interview Preparation/11.02 - Booking Across Boundaries.md>) covers a stale index, revoked access, misleading totals, two owners, recovery and a control user.

**High · The “independent” transfer repeats a disclosed decision.** In rendered 11.02, line 55 already tells the reader about the old offer after reassignment and prompts them to identify the rejecting authority. Lines 74–82 later present the courier variation. More importantly, 10.02 lines 18–25 already walk through the same late-acceptance decision, offer version, expiry and refresh. The seven-day senior route in [12.03](<../Revision Library/Interview Preparation/12.03 - Plan by Time Available.md>) directs the candidate to dispatch first. Someone following the intended path can therefore know the answer before opening the panel.

**Retest.** Treat these as the same family. For a candidate who has seen dispatch, offer an unopened case with another invariant, such as deciding when to rebuild a media manifest after an old rendition finishes late, provided the learner has not already seen its equivalent. Keep the prompt, selection hints and evaluation key separate. Require an owner, one competing history, a recovery check and one falsifying observation. Test the path starting from senior design day one.

**Medium · Complete calendars still require improvising the clock.** I expanded all six routes. They cover 90 + 45 + 30 + 14 + 7 + 1 = 187 slots, with no overlaps. Day 9 of the 45-day plan correctly selects D. The 30-day final week and 90-day final six days are counted once. The [schedule check](<check-live-rounds.py>) at lines 120–138 checks ranges and the existence of four-column rows. A valid letter can still point to a mismatched exercise.

| Key in 12.03 | Scheduled activity | Friction and smallest repair |
| --- | --- | --- |
| C, line 33 | 40 minutes, 17 times in 90 days | 06.01 offers 20 or 45 minutes. Specify 20 minutes to solve, ten to change, ten to test and debrief, or align with the 45-minute script. Rotate by unseen decision. |
| S, line 36 | 40 minutes, eight times in 90 days | 09.01 spends minutes 38–45 on the second service instance. At the scheduled stop only two minutes remain for that change. Give the shorter split or use 45 minutes. |
| M, line 41 | 45-minute rehearsal plus 15-minute review | 13.01 has 15–30 minute standalone rounds and paired totals of 35, 35 and 50 minutes before debriefs. Point to one 45-minute route or specify exactly which pair and how much feedback fits. |
| A, line 43 | 30-minute round inside the final 50 minutes | Give a cut point for a confirmed 45-minute round. Preserve the opening, one changed decision and a close. |

Rehearse the linked instructions with a clock and confirm that the final evidence is reachable before the stopping time. A short plan may intentionally compress a longer one. State which step is shortened and what stays unobserved.

## VII · Interview integrity and recovery

**What held up.** The [General profile](<../skills/practice-interview/references/companies/general/profile.json>) has six rounds. Each of the 12 cards gives specific clarification, evidence, alternative credit, a change and a coached retry. The [technical guide](<../skills/practice-interview/references/rounds/technical-screen/guide.md>) distinguishes provider reconciliation from worker publication. The [review guide](<../skills/practice-interview/references/rounds/code-review/guide.md>) distinguishes tenant pagination from expiry. The local export preserves the opening paragraph without the private follow-ups. The two skill copies agree.

**High · The original negative cases pass, but restoration has blind spots.** I used the [fixture's paused-state constructor](<../website/tests/general-recovery.test.js>) with [the offline helper](<../website/tests/recovery-checks.js>) directly. On a General recruiter state I changed one field at a time. U01, stage testing, round product-architecture and a null open question each returned `invalid`. This closes the specific schema-only regression. The following are additional observations about the test helper. They do not establish how any deployed client behaves.

| Probe | Observed | Why it matters and retest |
| --- | --- | --- |
| Google coding, `catalog:01.01`, a real cold-directory row, supplied in the verified set | `inspect` returned `verify-source`. `restore` with a matching verified reread returned `invalid`. | Lines 40 and 62 take the trusted catalog set. Lines 70–71 call inspection without it. Pass the independent catalog result through the entire path. Accept only the verified coding entry. Keep unknown, unverified and non-coding variants rejected. |
| General debugging, U02 key with the tenant-delivery task and open question from the U01 family | A same-revision `verified: true` reread for U02 returned `active`. | Membership checks cannot establish a task match. The reread fixture contains no contract to compare. Add an explicit independently derived match or mismatch input. Keep the task paused when the verified exercise is about expiry and the pasted question is about tenants. |
| Previously saved revision A, verified revision B, candidate confirms after comparison | The active clone still records A. Repausing that clone and rereading unchanged B asks for confirmation again. | Lines 75–77 change only the phase. Define how the next checkpoint records the last confirmed source while preserving historical observations. Test two consecutive pause/resume cycles and a later change to C. |
| Amazon work-style question set with a valid-stage observation but no presented-question mapping or observation ID | `inspect` returned `verify-source`. | The [records contract](<../skills/practice-interview/references/contracts/records.md>) line 16 requires attribution in question sets. Lines 51–56 check IDs only if supplied. Require the mapping and corresponding ID for that mode. Keep single-question optionality. |

**High · A saved state is weaker evidence than an interaction.** [General recovery tests](<../website/tests/general-recovery.test.js>) lines 65–110 manually select the replacement, assign the five minutes and hint, build the closed state and construct a new manager example. The assertions establish what survives serialization and what the helper returns. They cannot fail if an interviewer ignores “stop, no feedback”, volunteers a second hint, opens an editor on resume or carries over the first score during a switch. The independent tool-launch matrix covers rule selection, which is useful but separate.

**Retest.** For an offline check, feed scripted events into a small state transition test and assert allowed outputs and forbidden side effects after each event. Start with known exposure, request help, decline the editor, shorten time, pause mid-answer, try a missing source, recover, switch, then stop without feedback. Require no new prompt or timer while paused, one attributed hint, unchanged unanswered question, clean observations on switching and silence after stop. Alternatively retain the present state tests and reserve claims about interaction for an observed client transcript. Use synthetic data in either case.

## VIII · Verification and reconciliation

**Repeated on the current checkout.** The checks below ran before adding this report. Counts describe that snapshot. The build used the working vault directly. All deliberately altered Java cases ran from disposable copies. No learner note, skill, implementation plan, historical review or publication was changed by this review.

| Surface | Observed evidence | Limit |
| --- | --- | --- |
| Website | 31 tests passed. The normal build completed with 13 course directories, 37 public interview notes and 282 neutral exports. SQL drafts and private 02.02 were absent. | Five existing DSA warnings render references to absent archive documents as plain text. |
| Candidate view | 31 rehearsal pages, 141 closed panels. I reconstructed 48 selected-panel views across the seven notes with specified markers. Each showed only its selected marker from that note's set. | Static HTML and Markdown only. A marker check cannot detect a paraphrased answer elsewhere, paired API answers, or exposed reference code below the fold. |
| Examples | Five Java programs, expected tenant and permit failures, 6,000 Java baseline comparisons, 500 Python comparisons, SQLite ordering and stock checks and three JUnit/Mockito cases passed. | Mockito warned about dynamic agent loading. No production load, provider or server database run. |
| Navigation and skills | 614 angle-bracket local links across 43 files, exact agreement on 63 files in each skill copy, 57 company/round/focus/level combinations and 384 route/key pairings in the local registry. All 12 exported General paragraphs matched their source. `git diff --check` exited zero. | Counts include repeated paths and keys. The link checker recognizes a particular syntax and checks question-ID anchors. It does not establish that all destinations are pedagogically appropriate. |
| Records | The original implementation log distinguishes initial results from follow-up work and contains a row for every original partial item plus 11.5. The original review remains available. | Keep 11.5 open. After repair, update the improvement checklist with the failing examples and new results. Retain the limits of each test alongside its result. |

### Repeat the local checks

From the repository root with the project dependencies installed, Java 21, Python 3.10+ and cached Maven artifacts for [the test fixture](<live-round-tests.xml>), run the following. The ordinary build refreshes generated output. The optional JUnit run is offline.

~~~powershell
Push-Location website
npm test
npm run build
Pop-Location
python -X utf8 maintenance/check-live-rounds.py --junit --build website/build
git diff --check
~~~

For the additional probes, copy only the first Java block from the named note to a temporary file named for the class. Apply one change from IV or V and run `java ClassName.java` without the `before` argument. For recovery, construct a fresh paused record per row using the matching installed route and a 40-character synthetic lowercase revision. Use a map keyed by exercise ID for the independently supplied reread. Keep those experiments outside the learner notes.

### External checks still open

I re-read [the scenario file on public master](https://github.com/rokerzsa/preprev/blob/master/Revision%20Library/Interview%20Preparation/02.04%20-%20Interview%20Preparation%20-%20Engineering%20Practice%20Scenarios.md) via the repository connector. File blob `cbaccd970142ea11a5629eebbf7589113474c7dd` ends its exercises at D04. It contains none of the 12 General headings. All 282 local HTML exports say `master preview`. The availability check is complete. Two client checks remain open.

- After an authorized release, verify a matching public revision in a supported client, then run the interruption and cross-chat sequence above. Check refusal on mismatches, re-entry on a verified retry and the exact debrief. Until then use the manual General scripts. No public release was attempted.
- In native Obsidian reading mode check cold load, opening one panel, moving to a linked guide and returning. Include the five-topic revision page, a coding question and a CS change. No native-client or human learning result was available here.

## Disposition of the original findings

These decisions apply to the specific defects identified in the original review. A resolved defect can coexist with a new improvement above. Original 11.5 was verification pending and is counted separately.

| Original item | Decision | Evidence or remaining condition |
| --- | --- | --- |
| 1.3 | Resolved | Standalone persistence opening, timing and read-specific close. |
| 1.4 | Resolved | Hidden diagnostic remedies. See II for retry classification. |
| 2.3 | Resolved | Five layered topics with separate changed prompts and checks. |
| 2.5 | Resolved | Dated independent lease trace and next action. |
| 4.1 | Resolved | 36 groups, three transfers, 23 named sources and directory fallback. |
| 4.2 | Resolved | Concrete board, reverse-time and weighted counterexamples. |
| 4.4 | Resolved | DSA and LLD cache links and selection rationale. |
| 4.5 | Resolved | Changed traces, executable crossing and differentiated debrief. |
| 5.2 | Resolved | Seven framework predictions and hidden outcomes. |
| 5.4 | Partial | Full-budget waits and order-dependent completion still pass. Bounded virtual-thread aggregation remains unproven. |
| 5.5 | Resolved | Three synthetic evidence sets and second observations. Sharpen incident B's undo condition. |
| 6.5 | Partial | Four screens exist. The changed database fact and its worked key disagree. |
| 7.2 | Partial | Eight staged variants. Race two valid returns as promised. |
| 7.3 | Partial | Useful deterministic tests. Add a FIFO oracle and narrow or demonstrate payload compatibility. |
| 7.4 | Resolved | Three independent changes and an executable permit regression. |
| 9.5 | Partial | Search is worked. Dispatch repeats an earlier answer and has a visible cue. |
| 10.5 | Partial | All days are assigned. Align C, S and M with the linked clocks. |
| 11.2 | Resolved | Twelve specific cards and the distinct grocery case. Apply exposure guidance on direct routes too. |
| 11.5 | Open | Original four negative controls pass. Additional recovery contradictions and the external rehearsal remain. |

**Scope preserved.** The review found no reason to activate original Phase 12. Keep assisted comparison conditional on permission, ML specialization on the target role, a dashboard on observed queue friction, and assessment or long-build work on a confirmed invitation. The next useful work is to make live decisions and their evidence more reliable.
