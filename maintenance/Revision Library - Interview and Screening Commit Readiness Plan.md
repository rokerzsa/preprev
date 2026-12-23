# Interview and screening · commit readiness plan

**23 December 2026** · Phases 0–6 implemented and verified locally

[Latest review with reproductions F1–F6](<Revision Library - Interview and Screening Seven Findings Implementation Review.md>) · [Seven-phase implementation record](<Revision Library - Interview and Screening Seven Findings Implementation Plan.md>)

## Decision

**Ready for a local commit.** All six findings have regression coverage. The original plan and preflight inventory follow. The final evidence records the selected files and the checks run on the refreshed base.

Organize the fixes into two reviewable changes. One covers session recovery, the other covers what the learner can see and open. Verify them together before committing. Keep the scope finite. A new reproduction that breaks pause, task identity, independent assessment or the required route belongs in this fix. Record unrelated improvements separately.

| Order | Work | Review coverage | Exit evidence | State |
| --- | --- | --- | --- | --- |
| 0 | Identify the proposed files and dependencies | Prior implementation | Isolated baseline and list of exclusions | Verified in isolation |
| 1 | Cancel obsolete replies on pause | F1 · High | Four interrupted reply types remain inert | Verified |
| 2 | Verify the restored question independently | F2 · Medium | Crossed openings fail and legitimate follow-ups resume | Verified |
| 3 | Agree on what the learner can see | F4 · Medium | Hidden questions fail and adjacent decoys leave timing alone | Verified |
| 4 | Prevent early disclosure of the worked answers | F3 · High | Each reviewed answer fails before comparison in both formats | Verified |
| 5 | Check navigation and formatting through rendering | F5 · Medium, F6 · Low | Usable Q targets agree and real hard breaks preserve eligibility | Verified |
| 6 | Verify the exact commit candidate | F1–F6 | Clean candidate, complete regressions, published-scope check and recorded results | Verified |

F4 precedes F3 so answer checks operate on the same text the learner can read. F5 and F6 share the source-to-render tests. Keep independent pass or fail results for the two findings.

## Phase 0 · Establish the commit boundary

### What the preflight established

The review used `326e338`. During planning, unrelated work advanced the branch. I tested temporary copies based on `7223fed`, which includes the SQL publication rules. The [event tests](<../website/tests/interview-events.test.js>), [library checker](<check-live-rounds.py>), reviewed skill references and five relevant notes matched the reviewed versions. The index and local working files were left intact.

| Temporary copy | Included changes against that base | Observations |
| --- | --- | --- |
| Interview material and validation files | 86 paths, including a selective index change | 89 Node tests passed. Checked 433 local links, both 63-file skill copies, Markdown, schedules and retry routes. |
| Same candidate plus the linked maintenance history | 108 paths before this plan | 89 Node tests passed. Checked 912 links across 60 files, 36 coding groups, three transfer notes, 6,000 differential checks and 500 crossing comparisons. |

An earlier trial at `5d9d618` failed the course-library test before the SQL publication rules landed. Repeating on `7223fed` passed. The isolated runs used the installed website dependencies. They establish a feasible file selection. They do not demonstrate that F1–F6 are fixed. A fresh site build and the complete JUnit and rendered checks on the final candidate still belong in phase 6.

### Proposed file inventory

Refresh against the current base first. Counts describe the tested snapshot and should decrease if earlier work has landed. Do not reintroduce already committed files or discard newer edits to match a count.

| Group | Snapshot | What to review |
| --- | --- | --- |
| Interview Preparation | 34 paths | 31 new notes plus the relevant changes to 00.00, 02.03 and 02.04. Preserve the General exercises and their source identities. See the two index exceptions below. |
| Shared and installed interview skill | 42 paths | 8 modified and 13 new files per copy, including General profile, guides, knowledge, source and round registries, contracts and session rules. Compare both directories byte for byte. |
| Website | 7 paths | `src/interview-pages.js`, `src/interview-prompts.json`, `tests/interview-pages.test.js`, `tests/practice-interview.test.js`, `tests/general-recovery.test.js`, `tests/interview-events.test.js` and `tests/recovery-checks.js` under `website/`. |
| Example and library checks | 3 paths | [check-live-rounds.py](<check-live-rounds.py>), [CodingComparison.java](<CodingComparison.java>) and [live-round-tests.xml](<live-round-tests.xml>). Omitting the helpers breaks the example suite. |
| Review history | 22 paths plus this plan | The 20 linked Interview and Screening plans and reviews, [Live Round Coverage](<Revision Library - Live Round Coverage.md>) and [Live Round Verification](<Revision Library - Live Round Verification.md>). Preserve the historical results. Keep this group together if it lands separately. |

**Index exceptions at the tested base.** The interview index referenced the uncommitted 00.06 system-design roadmap and 10.03 Engineering Decision Practice. The latter depended on design notes 04.19, 04.20, 05.25 and 05.26 and cloud note 14.06. The temporary copies omitted 10.03 and only the two index lines that pointed to those routes. If those dependencies have since landed, test the complete index against the new base. Otherwise defer those two hunks and 10.03 to the related course change. Preserve the working copies. Check wiki links as well as ordinary Markdown links.

**Isolation.** Keep unrelated course changes, editor state, private records and generated output outside the candidate. Review the mixed root README and shared site files by hunk. Include an interview-specific hunk only if intentionally selected and retested. If unrelated files are already staged, use a separate clean checkout or local clone from the intended base. Do not reset another change, stage the whole repository or commit from a mixed index.

## Phase 1 · F1 · Make the second pause authoritative

**Reproduce first.** Pause U01, transfer, correct unknown elapsed time and follow `reread`. Return a different revision, capture the confirmation, pause again and deliver the old reply. The current model reactivates the task. Repeat with a redacted cue. The old help reply can change evidence and request a reread.

**Implementation.** In the event model, centralize cancellation of pending source confirmation, help clarification, reread and budget request. Run cancellation on every explicit pause, including when the stored phase is already paused. Keep the unanswered question, budget policy, availability cap, help evidence, familiarity and tool preference. Cancel the authority to answer the previous request without erasing the underlying choice. Reuse that cancellation on closure where appropriate. Keep private IDs and snapshots outside the portable state.

Update both copies of the [session rules](<../skills/practice-interview/references/core/session.md>) and [records guide](<../skills/practice-interview/references/contracts/records.md>) to describe repeated pause and explicit resume. Ensure a late read cannot satisfy a later request solely because the checkpoint contents happen to be identical. Use request identity or an equivalent local generation check where necessary.

**Acceptance.** Build a table-driven test for source reread, revision confirmation, help clarification and budget reply. Exercise normal completion, second pause, silent stop and pause followed by a fresh request. Cover U01 and U02, changed and unavailable revisions, a redacted cue and a disputed cue. Snapshot immediately after the second pause. Every delayed reply must return no instruction and leave the snapshot unchanged. After explicit resume, send the old reply before the new one. Only the fresh reply may advance once. Recheck the existing zero-time and refusal paths.

## Phase 2 · F2 · Verify the current question independently

**Reproduce first.** Export a paused U01 before the first answer, replace only the question with U02's opening and retain U01's key and task. Repeat in reverse. Successful key proof currently restores the crossed question.

**Implementation.** Review the synthetic proof helper, readiness branch, resume and reread handlers in the event tests and the independent comparison in [recovery-checks.js](<../website/tests/recovery-checks.js>). Derive expected prompt identity from trusted fixture or verified turn evidence held separately from the imported record. Compare source, agreed task, changes and the current unanswered turn before activation or revision consent. Avoid manufacturing positive proof from the pasted question.

Distinguish a known opening, an independently supported later turn and uncertain history. A matching key or empty observation list alone cannot establish the first turn. For a known mismatch stay paused. For uncertainty ask for clarification and retain the evidence as ungraded. Do not force every turn back to the initial prompt. Keep existing v2 records readable and avoid adding an exported verification flag.

**Acceptance.** Cross task only, question only, both fields and key only in both directions. Try normal resume, corrected-clock reread and changed-revision confirmation. Require no question, tool launch, exposure credit or elapsed-time change on mismatch. Retest valid openings, a genuinely changed follow-up, identical words on a new turn, a withheld setup, an ambiguous record and a record missing optional history. Verify the exported key, task and current question after successful recovery.

## Phase 3 · F4 · Use one definition of visible content

**Reproduce first.** Hide one caller question or the Change instruction inside a hidden span or a template. The full rendered check currently counts it. Place a hidden duplicate immediately before the real calendar link. Destination selection succeeds but timing can fail when there is no space between labels.

**Implementation.** In the checker, share element visibility tracking between `ActivityTable` and `Panels`. Track hidden ancestors and matching end tags, including void and self-closing elements. Ignore non-rendered template content. Distinguish text visible now, text revealed by an ordinary closed practice panel, and text that stays unavailable after opening it. Keep genuine summaries in the visible view and preserve the existing code-block and separate-reveal checks. A hidden subtree must contribute neither link labels nor timing text.

**Acceptance.** Run the three question edits with hidden spans, hidden parents and templates, then restore each as visible text and as inline emphasis. Required hidden questions must report the intended missing prompt. Test hidden duplicates before and after the real Q link with and without whitespace. A visible wrong target with a hidden correct one must still fail. Verify the link helper, article parsing, Q timing and the full generated check.

## Phase 4 · F3 · Protect independent answers before comparison

**Reproduce first.** In [03.03](<../Revision Library/Interview Preparation/03.03 - Short Technical Screen.md>), copy the worked counter result into Trace or the same-object transaction conclusion into Decision. Repeat with the authorized-identity lookup guidance. Change only the final punctuation on a previously protected caller answer. The current checks accept these leaks.

**Implementation.** Expand the reviewed comparison sentences in `check_prompt_placement` and its controls. Cover concurrent outcomes, transaction interception, committed-state lookup, uncertain reply, existing identity, conflicting parameters and the independent regression check. Match the meaningful clause with word boundaries, normalized spacing, case and optional terminal punctuation. Keep meaningful words, especially negation. Require the reviewed answer in its permitted location and reject it in visible text, summaries or any question before comparison. Keep the actual prompt-placement checks separate.

**Acceptance.** Copy one answer at a time without removing it from the comparison. Test the visible introduction, a summary and each earlier body in both source and HTML. Include no terminal period, an exclamation mark and harmless inline emphasis. Preserve ordinary question language, the legitimate comparison and debrief, and prior harmless controls. Confirm the intended edit occurred and check the specific failure reason. Manually review paraphrases when the comparison changes.

## Phase 5 · F5 and F6 · Compare authoring syntax with reader behavior

### F5 · Require usable exercise navigation

**Reproduce first.** Comment out the sole diagnostic link in the [calendar](<../Revision Library/Interview Preparation/12.03 - Plan by Time Available.md>). The current Markdown check accepts a reference that disappears during conversion. Emphasizing only the label causes the opposite error. HTML template and download anchors can also satisfy the current checker.

**Implementation.** Scope parsing to the actual Q activity cell. Exclude comments, inline code, escaped examples and images when recognizing regular links. Compare visible label text after supported emphasis. In rendered output use phase 3 visibility handling and require an ordinary navigable anchor. Exclude download actions. Keep local path resolution, site base, encoding, article identity, fragment and external-address checks. Pass the resolved article into the timing check. Reuse the site's existing Markdown and MDX dependencies in a small rendering test for the authored variants.

**Acceptance.** For each inactive reference, check it alone, beside a valid visible link and beside a visible wrong exercise. Verify plain, bold and italic labels, adjacent hidden text, encoded spaces and unrelated rows. Reject two usable links, a missing destination, an external lookalike, a later-answer fragment and a download. An intact link to a mislabeled exercise must fail the downstream pairing check.

### F6 · Preserve Markdown hard breaks without losing punctuation

**Reproduce first.** In the [partner paragraph](<../Revision Library/Interview Preparation/13.01 - Live Interview Rehearsals.md>), place a Markdown hard-break backslash directly after “third” and continue “history” on the next quoted line. Source currently rejects the same wording that the site renders correctly.

**Implementation.** Recognize a genuine line-ending hard break before collapsing quote prefixes and whitespace. Preserve escaped and literal backslashes, embedded underscores, asterisks and meaningful punctuation. Keep HTML normalization separate from Markdown emphasis stripping. Validate the entire bounded paragraph using the same text representation as the deliberate edits.

**Acceptance.** Compare soft wrapping, two trailing spaces, backslash breaks, explicit break tags and nested emphasis through both readers. Literal changes must fail. Reverse the eligibility decision and append contradictory credit for every valid format. Confirm each edit happened once. Read the three histories privately and retain separate credit for independently proposed tests before comparison.

## Phase 6 · Prove the candidate is ready to commit

### Verification sequence

1. For each finding retain a failing regression before the implementation change. Record the actual failure message and the valid control. After the fix, run the focused suite and record its result below.
2. Prepare only reviewed paths and hunks in a dedicated candidate. Inspect new files explicitly. Export the proposed index tree or reconstruct it in a clean directory containing only the base plus selected changes. Include the new regressions and all runtime helpers. Use a short path on Windows for long note names. Keep generated files and installed dependencies local to that directory.
3. Install from the website lockfile in the isolated directory. Run the following checks there with Java 21, Python, Node and the cached Maven dependencies used by the checker. Use one writer for the build directory.

~~~powershell
Push-Location website
npm ci
node --test tests/interview-events.test.js tests/general-recovery.test.js
npm test
npm run build
Pop-Location
python -X utf8 maintenance/check-live-rounds.py --junit --build website/build
~~~

Stop at the first failed command and preserve its output. After correcting the cause, repeat the affected checks and the complete sequence against the final file set. Counts depend on the base and selected content. Compare identities and expected behavior as well as counts.

4. Rehearse a clock correction, changed source, second pause, stale confirmation, fresh resume and matching replacement. Repeat with help pending and the editor declined. Check that the old answer remains ungraded, the new cap survives and expiry closes immediately.
5. Follow Q in Markdown and generated output. Stop the sample at ten minutes, then use five minutes for format confirmation. Separately run the full diagnostic with the change at 11, comparison at 13 and debrief through 15. Check the worked export, changed-amount checkout and unseen histories against the partner instructions. Verify the private facilitator guide is excluded and all twelve General preview envelopes match their intended source paragraphs.
6. Inspect the candidate repository before committing. Use the staged diff for new files. Check that untracked requirements are included and unrelated edits remain outside. Verify Markdown links, wiki links, tables, JSON, whitespace, conflict markers and exact parity of the two skill packages.

~~~powershell
git status --short --branch
git diff --cached --name-status
git diff --cached --stat
git diff --cached --check
git diff --check
git rev-parse HEAD
~~~

If the base or selected changes move after testing, refresh the candidate and rerun verification. A passing shared workspace alone cannot establish that a collaborator can reproduce the result from the commit.

### Suggested commit sequence

| Commit | Contents | Condition |
| --- | --- | --- |
| 1 · Add the live interview library and General practice support | Pending baseline notes, skill copies, source map, prompt pins, exports, tests and example helpers | Omit if already landed. Include only the reviewed baseline. Do not publish an intermediate version. |
| 2 · Protect paused decisions and restored turn identity | F1 and F2 implementation, mirrored guidance and regression tests | All interruption and transfer cases pass. |
| 3 · Validate visible questions, answer timing and navigation | F4, F3, F5 and F6 checker changes, renderer comparisons and negative controls | Source, freshly generated pages and combined rehearsals pass. |
| 4 · Record interview verification and maintenance history | This plan, the linked history still absent from the base and observed final evidence | Every local reference resolves and the complete candidate passes. |

If the baseline is still untracked and the same files contain the fixes, combine commits 1–3 into one tested implementation commit. Preserve the separate evidence commit when practical. Never split a new checker from the files it reads.

### Evidence to record during implementation

| Finding | Reproduction before fix | Required passing control | Final result |
| --- | --- | --- | --- |
| F1 | Late confirmation or help reply after a new pause | Four interrupted reply types ignored, new request works once | Passed. A late reply previously resumed the paused turn. Both prompts now ignore stale replies after pause and closure. Fresh decisions work once. |
| F2 | Swapped opening on an otherwise correct record | Correct opening and supported follow-up both restore | Passed. Crossed openings previously resumed. All 24 swaps now stop before acceptance. Correct openings and supported follow-ups resume. |
| F3 | Verbatim comparison answer or punctuation variant in a question | Independent questions stay usable through the sample | Passed. Previously accepted answer leaks now fail across 12 clauses, four locations and three punctuation variants. |
| F4 | Hidden question accepted or adjacent hidden label corrupts timing | One visible link, correct timing and reveal order | Passed. Hidden questions no longer count. A hidden label next to a visible control no longer changes its clock. |
| F5 | Comment, emphasized label, template or download | Source and rendered navigation agree on 03.03 | Passed. Q reaches 03.03 with emphasis. Commented, template and download-only targets cannot satisfy navigation. |
| F6 | Markdown hard break falsely rejected | Same policy in both formats, contradictions rejected | Passed. A hard break no longer invalidates the third-history rule. Negation and competing awards still fail. |
| Final | Record base, selected paths and new test names | Clean candidate, build, examples, package parity and diff checks | Passed on 061587c with 109 selected files, 61 focused and 93 total Node tests. Build, Java examples, parity and Git whitespace checks passed. |

**Final inventory.** The initial candidate contained 112 paths. The system design commits supplied 08.02, 10.01 and 10.02 in full, reducing the final selection to 109. The interview index retains the existing 00.06 roadmap link. Only the remaining interview edits to 04.01, 08.03 and 11.02 are included. The selection also covers 10.03, the README interview links and `website/tests/interview-reading.test.js`.

**Local verification.** Installed from the lockfile in an isolated copy. Ran the event and General recovery tests, the full website suite including `interview-reading.test.js`, the production build and the live-round checker with JUnit and generated pages. Checked 63 mirrored files, 186 panels, 81 reveals and 12 General prompts. The private facilitator guide stays out of the site.

**Combined rehearsals.** After correcting the clock and changing the source, a second pause invalidated confirmation. Fresh consent and replacement preserved the ten remaining minutes, recorded no grade and closed at expiry, including with help pending and the editor declined. In both formats Q exposed two prompts by minute 10, leaving five minutes for format confirmation. The separate full run added the change at 11 and comparison at 13, with debrief through 15. Checked export, checkout and unseen-history credit against partner guidance.

**Commit decision.** Keep the interdependent baseline, regressions and evidence together in one local commit. Preserve the system design material already in the base. Leave unrelated changes outside the candidate.

**Release follow-up.** After an authorized release supplies the twelve matching General exercises, verify source identity and real cross-chat recovery. Test folded prompts and return links in native Obsidian when available. Record those observations separately. Local commit readiness does not imply a public release or a verified live host.
