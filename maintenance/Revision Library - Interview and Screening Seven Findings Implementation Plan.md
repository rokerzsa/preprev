# Interview and screening · seven findings implementation plan

**23 December 2026** · Completed locally · 7 of 7 phases verified

[Review and reproductions for R1–R7](<Revision Library - Interview and Screening Six Findings Implementation Review.md>) · [Earlier six-phase plan](<Revision Library - Interview and Screening Six Findings Implementation Plan.md>)

## Scope and sequence

Protect the learner's control of a live interview and the short diagnostic used for screening. Keep the existing exercise content, portable v2 format and publication boundary. Work through the four related changes to session behavior first, then the three checks on the reader's route. R5 is the first priority for the reading material. Keep earlier findings and historical plans intact.

| Done | Phase | Review priority | Evidence required | Result |
| --- | --- | --- | --- | --- |
| [x] | 1 · R1 · Verify the exercise that opens | High | Match six selections, reject crossed tasks and check recovery | Passed · 55 targeted tests. Crossed tasks and openings refused. Six correct exports resumed, including later questions. |
| [x] | 2 · R2 · Renew an unanswered budget question | Medium | Follow the new prompt, reject stale replies, verify once | Passed · 56 targeted tests. Twelve changed-request routes reissued a question, ignored stale choices and completed after retry. Identical updates retained the same ID. |
| [x] | 3 · R3 · Respect prior editor handling | Medium | Recovery, reuse, decline and first launch decisions | Passed · 57 targeted tests. Twenty transferred paths skipped automatic tool actions. Five local controls distinguished launch, reuse and skip. |
| [x] | 4 · R4 · Distinguish a reread from new verification | Low | Resolve a corrected clock without guessing the next event | Passed · 58 targeted tests. Reread retries preserved the paused question through missing, mismatched and changed sources. Pause, zero and transfer rejected late reads. Replacement still used verify. |
| [x] | 5 · R5 · Protect the questions before the cutoff | High | Missing, moved and answered questions in both formats | Passed · 23 question and disclosure controls in each format, plus ten timing and pairing edits. Moving only the decision questions beyond minute ten now fails. Inline emphasis still passes. |
| [x] | 6 · R6 · Require an actionable calendar link | Medium | Real navigation and hidden or inert decoys | Passed · Code, images, escaped labels and hidden or inert links failed as missing. Ten decoy variants also tested alongside correct and wrong targets. Original route and timing checks passed. |
| [x] | 7 · R7 · Preserve visible partner wording | Low | Line breaks, emphasis, punctuation and both policy reversals | Passed · 16 valid presentations, 32 deliberately contradictory policies and ten literal edits checked across source and HTML. Explicit breaks separated words and nested emphasis preserved them. |

### Working method

- Reproduce the review case before each fix. Retain a regression that fails for the expected reason. Keep the valid counterpart and test the boundary on both sides. Record each result in the table.
- Use synthetic inputs in the [session tests](<../website/tests/interview-events.test.js>) and [recovery checks](<../website/tests/recovery-checks.js>). Keep private verification details and request IDs out of exported state. A declined editor, an unanswered choice, uncertain help and a silent stop must survive each change.
- Keep [session guidance](<../skills/practice-interview/references/core/session.md>) and the [records guide](<../skills/practice-interview/references/contracts/records.md>) aligned with their installed copies. Check the [launch policy](<../skills/practice-interview/references/tools/launch.json>) before changing any decisions.
- Use in-memory edits in the [library checker](<check-live-rounds.py>) or its regression tests. Require the edit to occur and verify the failure reason. Preserve ordinary schedule, disclosure, link and example checks. Keep deliberate failures out of the study notes.

## Phase 1 · R1 · Bind verification to presentation

**Reproduce.** In the six budget routes verify U01 after source selection or readiness and supply the expiry opening. The model currently records U01 against the U02 task in four runs.

1. Define a trusted synthetic delivery and reservation prompt with a distinct task and opening for each key. Check the local [source scenarios](<../Revision Library/Interview Preparation/02.04 - Interview Preparation - Engineering Practice Scenarios.md>) to confirm identity.
2. Bind readiness to the successful selection. Reject a wrong task, wrong opening or stale selection before an invitation can become a scored turn. Preserve the verified choice on a refused opening. Invalidate obsolete proof on reselection.
3. Correct all six matrix rows. Inspect the first exported task, question and recovery key. Reread independently after transfer and reject mismatched task identity. Preserve a legitimate follow-up question after a trace.

**Acceptance.** Run local and transferred source, ready and active cases. Cross U01 and U02 in both directions. A mismatch creates no launch, timer, observation or presented key. A correct opening and a later follow-up each resume with the proper contract. Unpresented setup remains private.

## Phase 2 · R2 · Make renewed budget requests answerable

**Reproduce.** Ask about an uncertain replacement, then decline the editor or shorten the available time before replying. The request ID changes silently and the old reply is ignored.

1. After a real change invalidate the prior request and surface the renewed budget question through the returned action. Do not reveal an exercise or accept an old reply under a new ID. Repeating an unchanged preference must preserve the live request.
2. Distinguish a suspended request during pause from one already shown. Retain setup confirmation, clock correction and pause precedence. Keep the smaller cap even if the previous question offered more.
3. Drive a valid reply, a failed source read and a retry using the returned instructions. Discard stale and duplicate choices. Close on zero or silent stop.

**Acceptance.** Vary both edits across local and transferred setup, readiness and active recovery. Require one successful verification of the selected source after the latest answer. No extra replacement command, hidden prompt or premature invitation may be needed.

## Phase 3 · R3 · Keep editor behavior consistent through recovery

**Reproduce.** Transfer paused debugging setup with the editor already opened. Explicitly restart, verify, establish exposure and signal readiness. The model currently emits another launch.

1. Define setup restart in a transferred interview as recovery for tool handling. Reconfirming a selection does not request a new editor. Preserve declines and prior handling through replacement and switching within that interview.
2. Derive restoration and prior handling from actual context. Apply the existing launch rules in order. Distinguish opening, reuse and skipping. A launch instruction alone cannot establish a successful tool operation.
3. Document the boundary in the session and checkpoint guides. Avoid adding a new portable flag where local recovery context is sufficient.

**Acceptance.** Cover pending, opened, link-offered, skipped and declined preferences. Compare recovery with initial readiness, include a replacement, and retain explicit opt-out, pause and silent stop. No recovery path should automatically launch or offer an editor.

## Phase 4 · R4 · Make verification instructions unambiguous

**Reproduce.** Correct elapsed usage to ten minutes while paused with two available. Following the returned verification instruction as a new-selection event currently leaves the session paused.

1. Give an existing task's reread a distinct, documented instruction and matching handler. Preserve the ordinary event for a new selection. Align related rereads after help or changed confirmation where the same ambiguity exists.
2. Keep clock, budget and safety checks ahead of any proof consumption. A missing or mismatched reread must leave the attempt paused. Retry on the same task without a second invitation.
3. Exercise both historical correction methods, unknown and excess elapsed time, an unanswered budget, changed revision and expiry. Keep integer-millisecond arithmetic unchanged.

**Acceptance.** Follow the emitted action directly using a failed then successful proof. Recover the open question with the two-minute balance intact. New replacements still request their own verification. Zero and silent stop admit no late work.

## Phase 5 · R5 · Keep the diagnostic decision inside the sample

**Reproduce.** In [03.03](<../Revision Library/Interview Preparation/03.03 - Short Technical Screen.md>) remove only the two caller questions, move them to Change or insert the comparison's guidance into Decision. Preserve the surrounding facts and headings.

1. Check the required action sentences in their own panels, including both parts of Decision and the response and test requested in Change. Reject missing, duplicated or displaced prompts.
2. Check visible text and earlier panels for the known comparison answers. Limit matching to reviewed wording and retain a manual reading pass for paraphrases. Preserve current conflict and test-disclosure checks.
3. Run the same edits on source and generated article views. Keep equivalent inline emphasis and closed summaries. Include the correct and incorrect title-only swaps.

**Acceptance.** The sample presents Trace at 3 and both Decision questions at 7. The learner can stop at 10 without seeing the change or comparison. The full route adds Change at 11, comparison at 13 and debrief through 15. Verify timing controls and the separate format check.

## Phase 6 · R6 · Require a usable diagnostic link

**Reproduce.** Keep the Q target correct but wrap the link in code, convert it to an image or hide the generated anchor. The earlier reader accepts the text in all three cases.

1. Identify ordinary Markdown links in the Q activity cell while excluding code spans, escaped examples and images. Keep supported path encodings and reject missing, ambiguous and malformed links.
2. In the rendered article count only usable anchors in the same cell. Ignore hidden anchors and hidden ancestors. Confirm that a hidden correct target cannot rescue a visible wrong one.
3. Resolve the actual target with the existing local destination checks. Continue checking the article reached. Preserve independent activities and the valid [calendar](<../Revision Library/Interview Preparation/12.03 - Plan by Time Available.md>) route.

**Acceptance.** Test inert-only references, mixed valid and inert references, wrong visible destinations, missing or duplicate links, external URLs, fragments, encoded spaces and unrelated edits. Confirm a usable link to a mislabeled exercise fails the downstream check.

## Phase 7 · R7 · Preserve words and literal punctuation

**Reproduce.** Separate “third” and “history” with a rendered line break. Then insert a literal underscore inside “third”. The reader previously joined the words in the first case and erased the edit in the second.

1. Normalize explicit word boundaries while preserving text across inline elements. Remove balanced presentation markup only from source. Keep literal punctuation and embedded characters in rendered text.
2. Use the same bounded [partner rule](<../Revision Library/Interview Preparation/13.01 - Live Interview Rehearsals.md>) for comparison and deliberately faulty examples. Confirm edits happen exactly once.
3. Recheck plain, wrapped, quoted, bold, italic and nested text, actual line breaks, literal underscore and asterisk changes. Reverse eligibility and add contradictory credit separately for each valid presentation.

**Acceptance.** Equivalent formatting passes. Changed words and both policy contradictions fail for eligibility. The export walkthrough and equivalent changed-amount history remain review. Ordinary checkout alone leaves the decision eligible. Only an independently proposed test before comparison earns separate credit.

## Integrated verification

Run the relevant tests after each phase and the complete local suite at the end. Use a completed generated site or an isolated copy when another build owns the shared directory. Record provenance and any unavailable external checks.

~~~powershell
Push-Location website
node --test tests/interview-events.test.js tests/general-recovery.test.js
npm test
Pop-Location
python -X utf8 maintenance/check-live-rounds.py --junit --build website/build
git diff --check
~~~

- Combine a corrected clock, refusal, renewed budget, stale reply, failed read, matched replacement, transfer and expiry. Separately rehearse restored setup and a normal first launch.
- Follow the actual Q link in source and generated pages. Check both session lengths, the private credit decisions and independent negative probes. Verify package parity, examples, schedules, links and whitespace, including untracked files.
- Keep hosted cross-chat tests and native Obsidian checks separate from local evidence. Do not publish a release, launch a learner tool or use personal interview data.

### Execution record

**23 December 2026 · Local verification complete.** Every original reproduction was exercised before its correction. The table records the cumulative targeted results for the four session phases and the specific checks for the three reading phases.

**Session rehearsal.** The combined case began with a previously opened workspace and delivery task U01. Ten minutes used plus two available established a total of twelve. Refusing the editor renewed the live budget question. The superseded reply could not grant fifteen minutes. Choosing the remainder selected U02. A failed read waited, the matching read led to the exposure question, and a delivery opening was refused. The expiry task alone opened. A second transfer kept its question, key, refusal and two-minute limit. It closed without accepting late work. The earlier 80 clock combinations and 40 editor-refusal combinations also passed independently.

**Reading rehearsal.** In both Markdown and generated HTML, Q reached 03.03. The sample kept both caller questions before minute ten and left the change unseen. The full route exposed the change at 11, comparison at 13 and debrief through 15. The checkout retry, worked project, diagnostic debrief and partner directions agreed on all three exposure histories and separate test credit. Independent edits confirmed that the checker rejects missing questions, early answers, non-interactive references and literal spelling changes for the intended reasons.

| Verification | Observed result |
| --- | --- |
| Event and recovery suites | 59 passed. Five new tests cover the four session fixes and their interaction. |
| Website | 88 passed with zero failures or skips. |
| Reader output | 282 local interview previews, 32 checked rehearsal notes, 186 closed panels, 81 separate reveals and 12 General prompt envelopes. |
| Calendars | Six schedules, 23 rejected and eight accepted block variations, seven Q timing controls and ten diagnostic timing or pairing edits in addition to the new checks. |
| Code examples | 6,000 differential checks, 500 crossing comparisons, 15 expected Java regression failures, SQLite checks, 36 coding groups, three transfer notes and three JUnit and Mockito checks passed. |
| Integrity | The two skill copies matched across 63 files. The full run checked 1,244 local Markdown links. A later pass checked 1,251 as the shared library changed. Plan structure, tracked whitespace and all seven affected files passed, including untracked files. |

**Build evidence.** A prior generated copy of 08.02 had four closed panels while the source had five. The newer shared Docusaurus build included the fifth panel. The complete checker passed against `website/build`. I verified the updated rehearsal articles with fresh preview exports and repeated the route mutations on an isolated copy of the completed build. The local JUnit run emitted a nonfatal Mockito agent warning.

**Scope and limits.** The changes affect the offline rehearsal model, mirrored instructions and library checks. No learner notes or portable schema fields changed. The disclosure checks match reviewed sentences. Recheck meaning manually when rephrasing those sentences. The link checks cover the authored Markdown and HTML patterns, including explicit hidden and inert markup. They do not simulate all browser styles or native navigation.

The public 02.04 file on `master` still ended at D04 when checked, with blob `cbaccd970142ea11a5629eebbf7589113474c7dd`. The 12 General exercise headings were absent. Hosted recovery using those sources awaits release. Native Obsidian navigation remains unverified. No publication, live interview or real editor launch occurred.
