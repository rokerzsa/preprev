# Interview and screening · seven-phase implementation review

**23 December 2026** · [Seven-phase implementation plan](<Revision Library - Interview and Screening Seven Findings Implementation Plan.md>) · [Previous review and original findings R1–R7](<Revision Library - Interview and Screening Six Findings Implementation Review.md>)

## Decision

**The seven original reproductions now pass. Six additional findings remain.** The first correction should protect an explicit pause. In the offline rehearsal, a delayed reply to a source confirmation can reactivate a paused interview. The next priority is preserving independent answers in the short screen. Several sentences copied directly from its comparison can appear in the question without triggering a failure.

The current notes still support the intended revision session. I followed the actual Q link from the calendar, checked the question sequence and compared the three exposure histories. I found no misplaced questions, premature answers or broken Q link in the current notes. Findings F1 and F2 describe behavior in the synthetic event model. F3–F6 describe what the maintenance checks accepted or rejected after isolated edits. No live candidate was affected in these tests.

| Phase | Original acceptance case | Broader verdict | Remaining issue |
| --- | --- | --- | --- |
| 1 · R1 · Verified exercise | Crossed tasks and openings are blocked at readiness. The six saved routes now use matching fixtures. | Partial | F2 · A first question can change on transfer while the task stays correct. |
| 2 · R2 · Renewed budget | Each real change asks again. Identical updates keep the request usable. | Met locally | No new failure in the tested cases. |
| 3 · R3 · Editor handling | Transferred setup and later selections suppress automatic tool actions. | Met locally | Actual host behavior remains unobserved. |
| 4 · R4 · Reread instruction | A corrected clock requests a reread. A new selection requests verification. | Partial | F1 · A second pause leaves two later replies valid. |
| 5 · R5 · Diagnostic questions | Removing or moving the questions and copying the two protected answers now fail. | Partial | F3 and F4 · Other answers can leak and hidden questions can count. |
| 6 · R6 · Calendar navigation | Code, images, escaped labels and explicit hidden links no longer satisfy Q by themselves. | Partial | F4 and F5 · Visibility and navigation checks disagree in additional cases. |
| 7 · R7 · Partner wording | Explicit HTML breaks pass and literal character edits fail. | Met with a formatting issue | F6 · A Markdown hard break still changes the source verdict. |

### Recommended order

| Priority | Finding | Completion test |
| --- | --- | --- |
| High | F1 · Pause must cancel pending decisions | Deliver all four types of delayed reply after a second pause. None may change state or resume the interview. |
| High | F3 · Protect the rest of the worked answer | Copy each reviewed answer into an earlier prompt. Reject the leak in source and HTML. |
| Medium | F2 · Check the restored first question | Change only the first question on U01 and U02. Reject the mismatch and retain legitimate follow-ups. |
| Medium | F4 · Use one visibility rule for reader checks | A hidden question must count as missing. Hidden text beside a valid link must leave timing unchanged. |
| Medium | F5 · Validate usable Q navigation across formats | Reject unavailable references and accept the same working link with harmless emphasis. |
| Low | F6 · Normalize the Markdown hard break | Source and generated text must agree while preserving literal punctuation. |

## Method and evidence

I reviewed the working tree based on `326e338`, including the untracked implementation files. The plan, previous review, event model, recovery checks, contracts, checker and five relevant study notes matched the versions used for the implementation. Line numbers below refer to these working files. All additional tests used synthetic records, in-memory edits or isolated rendering. No study notes, test files or historical reviews were changed.

- [Event model and tests](<../website/tests/interview-events.test.js>) and [recovery checks](<../website/tests/recovery-checks.js>) define the offline behavior examined here.
- [Session rules](<../skills/practice-interview/references/core/session.md>), [portable records](<../skills/practice-interview/references/contracts/records.md>), [v2 schema](<../skills/practice-interview/references/contracts/v2.schema.json>) and [launch decisions](<../skills/practice-interview/references/tools/launch.json>) define the expected behavior.
- [Library checker](<check-live-rounds.py>) reads Markdown and generated articles. I independently changed reader inputs and ran the relevant entry points. For selected Markdown cases I also used the website's compatibility transform, MDX pipeline and React renderer to see what survived conversion.

The new probes are described below for reproduction. They are additional review evidence and have not been added to the permanent test suite.

## Phase 1 · R1 · Bind verification to presentation

**What passed.** The delivery and reservation fixtures correspond to distinct scenarios in [02.04](<../Revision Library/Interview Preparation/02.04 - Interview Preparation - Engineering Practice Scenarios.md>). The matrix at event lines 1556–1597 now selects U01 for source and ready recovery and U02 after a presented U01. It checks the export and restored question. Lines 1697–1718 reject a mismatched task, opening or both at initial readiness. A legitimate follow-up after a trace resumes correctly. The original four mismatches are repaired.

### F2 · Changing only the opening question bypasses the transfer check

Start each debugging exercise, present its correct opening, pause before any answer and copy only the exported state. Change one field at a time. Resume with the ordinary synthetic proof for the recorded key. Each side of the test had zero observations.

| Edit before import | U01 delivery | U02 expiry |
| --- | --- | --- |
| No edit | Restored “Which event?” | Restored “Which input?” |
| Change only the task, both task and question, or only the key | Remained paused | Remained paused |
| Change only the question to the other fixture's opening | Activated with “Which input?” | Activated with “Which event?” |

**Cause and impact.** Lines 397–412 check both fields before first presentation. Lines 293–316 compare the imported task with the known fixture, then return the stored question. The synthetic proof helper asserts a successful match for the key. It cannot establish what question was actually presented. This leaves a test gap against session lines 41 and 45–46, which require the exact unanswered question. It does not demonstrate how a live independent reader would classify the mismatch.

**Acceptance check.** Retain both negative directions across ordinary resume and clock-correction reread. Provide independent evidence for the expected current turn in the rehearsal. Verify the first question when the evidence identifies it as the opening. A later question can legitimately differ. Keep the valid follow-up test, including a repeated wording on a new turn, and request clarification when turn identity is uncertain.

## Phase 2 · R2 · Renew an unanswered budget question

**Met locally.** Event lines 64–74, 167–214 and 318–348 separate preference changes, time changes and replacement acceptance. The retained tests at lines 1720–1762 and 1837 onward check unchanged updates, successful reissue, stale replies, zero, stop, failed verification and retry.

I ran another **12 sequences** across source selection, readiness and active recovery, locally and after transfer, in both orders of editor refusal and reducing five minutes to two. Each actual change renewed the question. Repeating the same change preserved its ID. All **24 superseded replies** offering fifteen minutes were ignored. The latest reply chose the remainder, one failed read waited, and correct proof led to the appropriate exposure step or invitation. Every case retained two minutes through another transfer and closed at expiry. No extra replacement command was needed.

## Phase 3 · R3 · Respect prior editor handling

**Met locally.** The model retains transfer context during setup restart and presented-task recovery at lines 77–83 and 123–137. Readiness applies it alongside prior handling at lines 412–418. The saved matrix at lines 1764–1801 distinguishes opening a new workspace, reusing a prior one and skipping a tool action.

I exercised **30 transferred paths** across five statuses, three starting phases and two continuations. The second continuation switched to a hiring-manager round and back to debugging before verification. Every path emitted just the expected question at readiness. No automatic editor action appeared, and a second export preserved the tool status. The new-session control still permits an initial launch. This verifies the action returned by the model. No editor or workspace was actually opened.

## Phase 4 · R4 · Distinguish a reread from a new selection

**What passed.** The corrected-clock cases at lines 1803–1835 consume the returned `reread` action directly. Unknown and excessive elapsed time, both correction methods, unavailable and wrong sources, changed revision, zero, interrupted reads and subsequent replacement are covered. The original ambiguous instruction is gone.

### F1 · A second pause can be undone by an earlier reply

1. Start U01, pause and transfer the record. Set the historical elapsed value to unknown. Confirm ten minutes used and follow the returned `reread` instruction.
2. Supply matching task proof with a different revision. Save the resulting confirmation reply but do not deliver it yet.
3. Explicitly pause again. Deliver the previously prepared confirmation.
4. The model emits the opening and changes to active. I repeated this with U02 and with both a changed revision and an unavailable revision. All four combinations resumed.

I also checked the reply types against normal handling and silent stop.

| Outstanding action when interrupted | Reply after another pause | Reply after silent stop |
| --- | --- | --- |
| Source reread | Ignored, state unchanged | Ignored |
| Budget decision | Ignored, state unchanged | Ignored |
| Source revision confirmation | Resumed and emitted the question | Ignored |
| Help clarification | Changed help attribution and requested another reread | Ignored |

With a redacted cue, the stale help reply produced a new reread request. Following it with valid proof restored the task without a fresh resume. Both debugging exercises reproduced this path.

**Cause and impact.** The pause branch at event lines 205–208 clears the budget request and pending reread. It leaves the source confirmation and help clarification available to handlers at lines 245–298. The attempt was already paused for clarification, so the phase value alone cannot distinguish the later user pause. A delayed reply can therefore restart work or change evidence after the learner asked to stop advancing.

**Acceptance check.** Cancel every pending reply on a new pause, even while already paused. For all four reply types, capture the pre-reply record and assert no output, state change, clock advance or new request. Explicit resume should create any needed new request. Submit the old reply again before the new one and confirm that the fresh request remains usable. Preserve immediate silent stop.

## Phase 5 · R5 · Protect the questions before the cutoff

**What passed.** The actual [short diagnostic](<../Revision Library/Interview Preparation/03.03 - Short Technical Screen.md>) has the trace at minute 3 and both caller questions at 7. At ten minutes the change and comparison are still folded. The full run adds Change at 11, comparison at 13 and the debrief through 15. The sample uses five minutes for format confirmation. The full run puts that discussion outside the diagnostic.

I removed both caller questions, moved them to Change, copied the two protected answers early and removed the response instruction while leaving “one test” intact. The Markdown, route, schedule and generated-page checks rejected each edit for the intended reason. Inline emphasis passed. The ten previous timing and pairing controls and 23 question controls also passed.

### F3 · Other verbatim comparison answers still pass inside the questions

I copied the following sentences from the diagnostic's own comparison into the indicated earlier panel, leaving the original comparison and all question text intact.

| Temporary insertion | Result across source and HTML |
| --- | --- |
| Trace · “Two reads of zero followed by two writes of one leave one.” | Accepted |
| Decision · “In ordinary Spring proxy mode a same-object call bypasses interception.” | Accepted |
| Decision · “Check committed state by authorized request identity.” | Accepted |
| Decision · “On uncertainty report that status is being checked.” | Rejected as expected |
| The same protected sentence ending with an exclamation mark | Accepted |

**Cause and impact.** The control list at checker lines 303–324 covers five prompts and two specific decision answers. Each protected answer includes the final period. Keeping the questions in place therefore does not guarantee that the learner still has to reason independently. These examples use the existing worked answer or a punctuation-only edit. Detecting general paraphrases is a separate manual task.

**Acceptance check.** Cover the reviewed trace result, transaction boundary, lookup and caller guidance in visible text and the panels before comparison. Vary punctuation and emphasis independently. Keep the legitimate question wording, answer panel and debrief as positive controls. Preserve the earlier conflict and regression-test checks.

### F4 · Hidden text counts as visible in the question and timing checks

I wrapped each of the two Decision questions and the Change instruction separately in a hidden span and then in an HTML template. All **six** edited articles passed the full rendered check. The words still exist in the HTML, but opening the corresponding panel would leave the reader without that instruction. A visible strong-emphasis control passed correctly.

This also affects phase 6. I placed a hidden diagnostic anchor immediately beside a valid visible one. The destination check correctly found 03.03, but the full rendered check reported a missing or ambiguous Q budget. Adding one space between those same anchors made the check pass. I reproduced both outcomes with the hidden attribute on the anchor itself and on a parent span.

**Cause and impact.** The activity reader at lines 432–496 tracks hidden elements. The article reader at lines 1114–1172 collects their text. Consequently a required question can appear present when hidden, and a hidden duplicate can alter the visible string parsed at line 277.

**Acceptance check.** Use consistent visibility handling for the activity table, summaries, panel bodies and timing text. Preserve content that becomes available by opening ordinary closed practice panels. A question hidden inside such a panel should fail. An adjacent hidden duplicate must leave a valid visible Q link and timing unchanged with or without whitespace.

## Phase 6 · R6 · Require an actionable calendar link

**What passed.** The [calendar](<../Revision Library/Interview Preparation/12.03 - Plan by Time Available.md>) reaches the intended 03.03 note and generated article. Both readers then validate that destination's questions and timing. Single- and double-backtick examples, images, escaped labels, hidden anchors, hidden ancestors, inline display suppression and inert containers all failed when they were the only reference. The retained destination controls also cover a visible wrong exercise, broken and duplicate links, fragments, external addresses, supported encoding and unrelated activities.

### F5 · The source and rendered readers still disagree on usable navigation

| Independent edit to the Q cell | Observed result |
| --- | --- |
| Put the only Markdown diagnostic link inside an HTML comment | Source checks accepted it. The website's Markdown transform produced a cell with no link. |
| Apply bold or italic emphasis to just the link label | The source link, route, Markdown and schedule checks reported a missing link. An equivalent generated anchor with a bold label passed. |
| Put the only HTML anchor inside a template | Full rendered check accepted it even though the template content is inactive. |
| Add the download attribute to the only generated anchor | Full rendered check accepted a download instruction as ordinary navigation. |

**Cause and impact.** The Markdown helper at lines 498–505 handles several inert constructs but searches for an exact plain label and does not exclude comments. The activity reader uses the destination and collected text without checking template context or download intent. The comment case is a source-only false pass that a complete rebuilt-site check can catch. The template and download cases concern the generated reader itself. I did not test browser-specific download handling.

**Acceptance check.** Compare the rendered label and link semantics with the source for each variant. Ignore comments and template content, require navigation to the exercise, and accept a working emphasized label. A correct inactive reference must never rescue a visible wrong exercise. Repeat these edits through the full article check, including Q timing and destination verification.

## Phase 7 · R7 · Preserve visible partner wording

**What passed.** The checker at lines 842–925 now preserves literal punctuation and recognizes the tested explicit breaks. Independently, I replayed six valid presentations and twelve contradictory policy versions per format. The intended changes in eligibility were rejected. Literal intra-word underscores and asterisks failed as expected, while ordinary emphasis, nested markup and explicit HTML breaks passed.

I compared the [checkout retry](<../Revision Library/Interview Preparation/03.01 - Java Backend Live Screen.md>), [worked export](<../Revision Library/Interview Preparation/05.02 - Project and Leadership Conversations.md>), diagnostic debrief and [partner instructions](<../Revision Library/Interview Preparation/13.01 - Live Interview Rehearsals.md>). Reading the worked answer or handling the equivalent changed-amount conflict makes the decision review. Ordinary checkout alone still leaves it eligible. A regression test earns separate credit only when proposed independently before comparison.

### F6 · A Markdown hard break creates a false policy failure

End the quoted line immediately after “third” with a single backslash. Continue “history qualifies” on the next quoted line. Both source checks rejected the partner policy. Rendering that exact input through the website's Markdown compatibility transform and MDX pipeline produced “third” followed by a line break and “history”. The equivalent generated break passed the article check.

**Cause and impact.** The source normalizer at lines 842–854 removes quote prefixes, recognizes explicit break tags and unwraps emphasis. It retains the hard-break backslash as literal text. A harmless line wrap can therefore stop maintenance verification.

**Acceptance check.** Normalize a real end-of-line Markdown break at a word boundary. Preserve literal backslashes elsewhere. Reapply both policy contradictions and the literal-character controls to keep the exact wording check effective.

## Verification record

| Local check | Result |
| --- | --- |
| Session and recovery tests | 59 passed, zero failed or skipped. |
| Website suite | 88 passed, zero failed or skipped. The 59 targeted tests are included in this total. |
| Live-round checker with JUnit and generated articles | Passed. Three JUnit and Mockito checks, 6,000 differential checks, 500 crossing comparisons, 15 expected Java regression failures, SQLite checks, 36 coding groups and three transfer notes. The Java agent warning was nonfatal. |
| Schedules and reader checks | Six schedules, 23 invalid and eight valid block variations, seven Q timing controls, ten diagnostic edits and 23 question controls. |
| Generated material | 282 local preview exports. Checked 32 rehearsal notes, 186 closed panels, 81 separate reveals and 12 General prompt envelopes. |
| Package and links | Both copies matched across 63 skill files. The initial run checked 1,257 Markdown links across 68 files before this review was added. |

### Repeating the checks

The retained suites establish the baseline. Repeat the additional cases above one at a time. Restore the original input between edits so a different error cannot mask the result.

~~~powershell
Push-Location website
node --test tests/interview-events.test.js tests/general-recovery.test.js
npm test
Pop-Location
python -X utf8 maintenance/check-live-rounds.py --junit --build website/build
~~~

**Limits.** I used the existing generated site. The relevant articles were at least as recent as their sources. I separately rendered selected source variations in memory. I did not publish, run a live interview or test native Obsidian. The public 02.04 file on `master` still ended its numbered exercises at D04 when checked, with blob `cbaccd970142ea11a5629eebbf7589113474c7dd`. The twelve General exercise headings were absent. Cross-chat recovery against the published exercises remains unverified.
