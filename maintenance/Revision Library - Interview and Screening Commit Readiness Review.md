# Interview and screening · commit readiness review

**Reviewed commit** `7a85d08` against parent `061587c` · 23 December 2026

[Commit readiness plan](<Revision Library - Interview and Screening Commit Readiness Plan.md>) · [Original F1–F6 review](<Revision Library - Interview and Screening Seven Findings Implementation Review.md>) · [Live round verification](<Revision Library - Live Round Verification.md>)

## Decision

**Keep the commit. Prioritize recovery evidence and answer correctness before treating the suite as a complete safeguard.** All six original reproductions are covered locally. The current calendar reaches the correct exercise, the questions precede the worked answer and the three exposure histories agree. I found no reason to withdraw the interview notes. I found six remaining issues in the synthetic recovery model and maintenance checks. None is an observed failure in a live interview.

The strongest new result is a stale opening that resumes with a later observation still attached. A separate edit reverses the lookup advice while passing the source and generated checks. Passing the original regression cases does not establish that either broader guarantee holds.

## Phase scorecard

| Plan phase | Original finding | Evidence and result | Residual work |
| --- | --- | --- | --- |
| 0 · Scope | Baseline | **Met.** Verified the tree and exact 109-path change set against the selection. The roadmap link was already in the parent. Three fully landed notes were omitted. | Keep the audit anchored to the commit, since the branch has advanced. |
| 1 · Repeated pause | F1 | **Met locally.** Both debugging prompts exercise revision consent, unavailable revision, redacted and disputed help, budget and reread. Old replies stay inert after pause, fresh request and silent stop. | No new failure reproduced. Preserve these controls. |
| 2 · Restored question | F2 | **Partial.** The original question-only swap is blocked. Both directions, four edits and three entry paths give 24 negative cases. Unknown IDs request clarification. Correct openings and later questions can resume. | R1. A recognized past turn can still be substituted for the current turn. Changes are not independently compared. |
| 3 · Visibility | F4 | **Partial.** Hidden spans, templates and ordinary closed panels behave correctly in the tested cases. Adjacent hidden copies leave Q intact. | R3. The same filter cannot safely answer both accessibility and early-disclosure questions. |
| 4 · Answer placement | F3 | **Partial.** The original counter, interception, lookup and punctuation leaks are blocked. The 144 controls cover 12 clauses × 4 positions × 3 endings per representation. | R2 and R3. Presence is weaker than correct advice. A summary is not a fifth independent position in this count. |
| 5 · Navigation and formatting | F5, F6 | **Partial.** Comments and download-only targets fail, ordinary emphasized labels work, and the quoted backslash break now passes. | R4–R6. Link selection, timing and Markdown emphasis still disagree at specific boundaries. |
| 6 · Candidate proof | All six | **Met for the selected local tree.** The isolated test suites, existing generated pages, examples and Git checks passed. | Keep the limits below explicit. The plan requested actual pre-fix messages, but its final table mostly summarizes outcomes. |

## Remaining findings in recommended order

### R1 · High · A previously answered turn can become current again

**F2 · Phase 2.** [Event model](<../website/tests/interview-events.test.js>) lines 15–17, 311 onwards and 1952 onwards. [Recovery helper](<../website/tests/recovery-checks.js>) lines 90–106.

1. Select live debugging with the editor declined. Verify and present U01. Save the opening question and turn ID.
2. Submit a trace with evidence `Observed`, stage `diagnosis` and next question `Which boundary now?`. Pause and transfer only the serialized state.
3. Restore the saved opening **and its old ID** while retaining the later observation. Resume with the correct source proof. Repeat with U02.
4. Both became active with one later observation. U01 returned `Which event?` and U02 returned `Which input?`. Changing only the question stayed paused. A random ID returned `clarify-turn`. The unmodified follow-up resumed correctly.
5. In separate copies, replacing only `changesPresented` with an invented change or reverting only the stage also resumed on both keys.

The private map records a key and question for each ID. It establishes that those words were presented once. It does not establish that the turn is still unanswered or belongs to this point in the attempt. The generic proof helper supplies a positive task flag. The extra check is scoped to the debugging fixtures. This is a limitation of the test model, and it weakens what the passing transfer tests demonstrate.

**Acceptance.** Bind trusted turn evidence to the attempt, current stage, change history and answer progression. Retain a safe clarification path when independent evidence is absent, including after process loss. Test stale pairs, same-key cross-attempt pairs and history-only edits before resume, corrected reread and revision consent. Preserve a genuine later turn with identical wording. Require no grading, tool launch, elapsed change or exposure change on mismatch. Do not export an authority flag.

### R2 · High · Reversed comparison guidance passes

**F3 · Phase 4.** [Checker](<check-live-rounds.py>) lines 325–388. In the comparison in [03.03](<../Revision Library/Interview Preparation/03.03 - Short Technical Screen.md>), replace only `Check committed state by authorized request identity` with `Never check committed state by authorized request identity`. Leave the caller question and all other sentences intact.

Both source checks (`check_markdown` and `check_sessions`) and the full generated check accepted the reversal. The case-insensitive clause is still a substring with word boundaries. As a control, changing the separate capitalized rejection marker to “Do not reject” failed panel pairing. The marker check protects only some edits.

**Acceptance.** Validate the complete bounded comparison instructions, including polarity, separately from the search for early leaks. Reject prefixed negation, deletion and contradictory additions. Retain the punctuation, whitespace and emphasis controls. Keep manual review for genuinely new paraphrases. Add a real summary edit and assert the expected title or disclosure error, since appending text to flattened visible prose does not exercise summary parsing.

### R3 · Medium · Readability and disclosure need different visibility rules

**F4 and F3 · Phases 3–4.** [Checker](<check-live-rounds.py>) lines 449–480 and 1160–1250. I changed the generated article in memory and ran the full rendered check for each edit.

| Edit in Decision | Observed result |
| --- | --- |
| Wrap the caller question in a hidden span or a span with display none | Rejected with the panel 2 missing-question diagnostic |
| Wrap the same question with inline `opacity:0` or `content-visibility:hidden` | Accepted although the question is visually unavailable |
| Append the complete two-reads answer inside an `aria-hidden="true"` or `inert` span | Accepted although neither attribute alone conceals the printed answer visually |
| Append the same answer inside a span with zero opacity | Disclosure check fired in the opacity probe, demonstrating that the answer text itself was recognized |

The last probe is a control for text extraction, not evidence that the answer was visually readable. These are generated-reader tests. A separate source check can still catch an authored verbatim leak.

**Acceptance.** Require a question to be readable and available. Reject an early answer if a learner can see or hear it. Keep anchor operability separate. Cover hidden ancestors, templates, inline visibility, accessible-only text and ordinary practice reveals. Use a browser fixture for computed styles where the static parser cannot decide. Preserve the fresh article checks in addition to small fragments.

### R4 · Medium · A usable exercise link can pass selection and fail the clock

**F5 · Phase 5.** [Checker](<check-live-rounds.py>) lines 480–597 and 1220 onwards. [Calendar](<../Revision Library/Interview Preparation/12.03 - Plan by Time Available.md>) row Q.

- Put a code example of the diagnostic link before the correct link. The site renderer emitted a code element and one working anchor. With that structure the generated check failed with `Expected one Q budget, split and rotation`. Moving the example after the link passed.
- Put a download copy immediately before the working anchor. The same timing error occurred. A separating space passed. A hidden template copy passed. A download copy alone correctly failed.
- Place `<a>diagnostic</a>` before the correct link. The full check reported a duplicate. The first element has no destination. Similarly the Markdown helper counts bare bracketed label text as a missing href alongside a valid destination.

The link helper and the time checker read different representations of the activity. The latter expects the literal word immediately after the duration. The plan explicitly asks for inactive examples beside good and wrong links.

**Acceptance.** Derive the row duration and usable target from the same structured cell. Exercise inactive-only, inactive plus correct, inactive plus wrong and two working links through selection, timing and the entire article. Test both orders and spacing. Keep a missing-only target invalid.

### R5 · Medium · Decoding an encoded separator changes route identity

**F5 · Phase 5.** In the generated Q href replace the slash after `Interview Preparation` with `%2F`. The full check still reached the local 03.03 file. The URL pathname retained `Interview%20Preparation%2F03.03%20-%20Short%20Technical%20Screen`, a different route spelling. The checker decodes the entire path before joining it to the site base. This proves a mismatch in validation. No live-host response was tested.

**Acceptance.** Resolve URL segments before decoding ordinary filename characters. Reject encoded separators and ambiguous traversal while accepting encoded spaces. Compare the canonical generated route with the actual exercise. Keep the existing fragment, external, wrong-base and wrong-exercise failures.

### R6 · Low · Valid Markdown emphasis still disagrees with rendered text

**F5 and F6 · Phase 5.** [Reader tests](<../website/tests/interview-reading.test.js>) lines 25–44 and [checker](<check-live-rounds.py>) lines 527, 887 and 941.

- Replace the Q label with `[***diagnostic***]` and keep its destination. The actual Markdown pipeline produced a working anchor with nested emphasis. The source selector reported a missing link. The equivalent generated article passed.
- In [13.01](<../Revision Library/Interview Preparation/13.01 - Live Interview Rehearsals.md>), write `th*ir*d` or `**th*ir*d**` for “third”. The actual renderer produced the same visible word. Source policy validation rejected both. The generated nested version passed. Whole-word `**_third_**` and the original quoted hard break passed.

**Acceptance.** Compare the rendered text of supported emphasis using the existing Markdown pipeline. Test the same authored input through the source checker and the site reader. Continue rejecting actual literal punctuation, escaped characters, reversed eligibility and added conflicting credit. Avoid removing every asterisk or underscore indiscriminately.

## Verification record and limits

- Matched the isolated index tree to `a22aec0f63b700c2bbbb1a6cd93e9be718e399fb`, the tree of `7a85d08`. Verified the exact path set, 11,126 insertions, 30 deletions and clean Git whitespace check. Later branch changes through `23723d4` touched none of the selected paths.
- Reran the focused tests (61 passed) and full website suite (93 passed, including the focused tests). The live-round checker passed with JUnit and the preserved production output from the matched commit. This review reused the build and installed dependencies. It did not perform a second clean install or rebuild.
- Checked 1,311 local links across 72 files, 63 mirrored skill files, three contracts, 6,000 differential cases, 500 crossing comparisons and three JUnit/Mockito checks. The expected deliberate failures were detected. Mockito emitted a nonfatal dynamic-agent warning.
- The generated checks covered 186 closed panels, 81 separate reveals, 32 rehearsal notes and 12 General prompt envelopes. The private facilitator exclusion passed. The original three-history policy remains correct. Prior export or changed-amount checkout exposure consumes fresh conflict credit. An unseen decision qualifies. An independently proposed original-job preservation test can earn separate credit.
- Q uses the ten-minute sample plus five minutes of format confirmation, or the separate 15-minute run with Change at 11 and comparison at 13. These checks validate the scripts and presentation. They do not measure a learner's performance.
- New mutation probes were transient. To repeat them, use a clean checkout of the reviewed commit, follow the [phase 6 commands](<Revision Library - Interview and Screening Commit Readiness Plan.md>), then change one fixture at a time as described above. For generated edits, substitute only the named article when the checker reads it and restore the original between runs. Compare the failure reason as well as the exit status. Promote these probes to permanent regressions during remediation.
- Hosted cross-chat recovery, live routing and native Obsidian interaction remain unverified. No deployment, learner records or external services were used. This review changes only the maintenance report.
