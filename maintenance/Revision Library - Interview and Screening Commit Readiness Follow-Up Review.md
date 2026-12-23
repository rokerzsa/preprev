# Interview and screening · commit readiness follow-up review

[Six-phase plan](<Revision Library - Interview and Screening Commit Readiness Follow-Up Plan.md>) · [Original six findings](<Revision Library - Interview and Screening Commit Readiness Review.md>)

## Commit decision

**Hold the follow-up commit for three focused corrections and one scope check.** The six original examples are fixed locally. I found no broken exercise in the current notes. The remaining problems concern which attempt the synthetic model may resume, what the checker considers equivalent guidance and which URL it considers local. No additional interview topics or restructuring are needed for this commit.

Reviewed the uncommitted follow-up against base `23723d4` and the preserved isolated implementation. The comparison matters because more edits appeared in the shared checker. See C4 before staging.

| Priority | Remaining work | Evidence to close |
| --- | --- | --- |
| C1 · High | Retire recovery evidence when an attempt ends or is superseded | No earlier checkpoint can reactivate a stopped, expired or replaced attempt |
| C2 · Medium | Apply the comparison rule to each reading channel | Visible-only and accessibility-only negations fail independently |
| C3 · Medium | Reject an ambiguous leading slash sequence before URL normalization | The browser and checker agree on origin and path for all accepted Q links |
| C4 · Required before commit | Select the intended checker changes and verify the resulting tree | The exact candidate passes with its own notes, exporter, build and tests |

## Phase-by-phase assessment

### Phase 1 · R1 · Current unanswered turn — partial

The [event model](<../website/tests/interview-events.test.js>) now records independent turn evidence at presentation and after a trace. The attempt identifier remains outside the portable state. The updated session and records guides agree across the two packages. The regression at line 1965 covers two keys, three entry paths and five mutations, including an answered opening, a different attempt with the same key, stage, changes and observations. Missing host evidence requests clarification. Valid repeated wording and supported follow-ups still work.

**C1 reproduction.** Start U01 with the editor declined, verify, present and pause. Keep a copy of the paused state with the same private attempt handle, as in the transfer fixture. On the original, stop without feedback. In separate runs resume the original and either tick to its full budget or request a replacement. Resume the saved copy with correct source proof. Repeat with U02.

| Original action | Original state | Saved copy after resume |
| --- | --- | --- |
| Ordinary pause | Paused | Active, expected control |
| Submit a trace | Active at a later question | Stayed paused, expected control |
| Stop without feedback | Closed | Active on both keys |
| Reach the time limit | Closed | Active on both keys |
| Replace | Awaiting a new source | Active on both keys |

The old copies returned “Which event?” and “Which input?” after all three terminal or superseding actions. This is a model failure with retained host evidence. It does not demonstrate a live cross-chat incident. A trace overwrites the current turn, but closure and successful replacement leave the private map entry usable. See lines 16–25, 173, 320 and 370. This conflicts with the [closed-round rule](<../skills/practice-interview/references/core/session.md>).

**Fix and exit test.** Retire the old attempt on close, expiry, accepted replacement and switch. Distinguish a known retired attempt from missing history. Check retirement before consent or activation. Keep the original live while a budget choice remains unresolved. Exercise both keys, matching and changed revisions, corrected-clock rereads and previously saved copies. Require no question, tool request, consent, grading or clock reset after retirement. Preserve ordinary pause and valid new attempts.

### Phase 2 · R2 · Comparison instructions — original case met

[check_comparison](<check-live-rounds.py>) at line 329 matches the bounded sequence separately from early-disclosure detection. Replacing the lookup instruction with “Never check committed state by authorized request identity” triggered the expected changed-instruction error. The controls cover removal, conflicting additions, a parsed summary and terminal punctuation. The original 15 question controls and 144 disclosure controls still run per representation. This is deliberate wording validation. Future editorial changes to the answer need a corresponding review of the expectation.

The remaining gap occurs when the comparison is read differently across channels. Count it once under C2.

### Phase 3 · R3 · Visibility and accessibility — partial

The checker now distinguishes visual and accessible readings, handles the reviewed inline hiding styles and checks introductory text and the first three panels for disclosures. The generated checks still pass for 186 closed panels and 81 separate reveals. The static parser cannot establish computed browser styles or actual screen-reader behavior.

**C2 reproduction.** In the generated 03.03 comparison insert `<span aria-hidden="true">Never </span>` immediately before “Check committed state by authorized request identity”. Repeat with `inert` and with `style="opacity:0"`. All three passed the isolated full article check and the current checker’s route check. The first two present the opposite advice visually. The last can expose the opposite advice to assistive technology. A fully hidden prefix passed appropriately. A plain negation failed as expected.

The shared reading excludes the prefix. `check_disclosure_channels` at line 1341 examines the opening and pre-comparison panels only. **Fix** by validating the complete comparison in each channel as well. Reject a reversed or contradictory instruction in either channel. Preserve fully hidden text, equivalent emphasis and the existing early-answer controls. These edits were made in generated HTML in memory. They establish a rendered-check gap, not a claim that the source checker accepts every equivalent Markdown edit.

### Phase 4 · R4 · Q navigation and timing — met

The activity reader retains the duration beside the candidate links. It excludes href-less anchors and download actions. The Markdown reader ignores bare labels, comments and code examples. I reran the generated article with a bare anchor, code example and download copy before the working anchor. All three passed. The permanent controls cover both orders, spacing, inactive-only, wrong and duplicate destinations and a changed duration. The current source Q resolves to [03.03](<../Revision Library/Interview Preparation/03.03 - Short Technical Screen.md>). No further timing fix is indicated.

### Phase 5 · R5 · Route identity — partial

The original encoded separator now fails with the ambiguous-path diagnostic. Segment checks also cover encoded dots, backslashes, double encoding and ordinary encoded spaces. Fragment, query and wrong-site controls remain in place.

**C3 reproduction.** Change only the initial `/preprev/docs/` in the generated Q href to `///preprev/docs/`. The isolated full check and current `q_destination` both selected the local 03.03 file. Evaluating the same reference with Node’s WHATWG URL parser against `https://example.org/preprev/docs/` produced a URL with host `preprev`, away from the original origin. No network request was made.

The guard around lines 616–640 checks the parsed path after Python has collapsed the leading slashes. **Fix** by rejecting network-style prefixes on the original reference before parsing, including forms with leading browser-trimmed whitespace. Test two, three and four leading slashes, a normal single-slash site path, relative paths and encoded spaces. Compare accepted HTML hrefs against the configured origin and route with the website URL parser. Keep the source-only relative-path rule.

### Phase 6 · R6 · Markdown emphasis — met for the planned cases

The source normalizer returned “third” for triple, intra-word and nested emphasis. It preserved literal underscores and escaped asterisks. The partner-format controls passed, including both contradictory-credit edits. The [renderer tests](<../website/tests/interview-reading.test.js>) cover triple Q emphasis, quoted hard breaks, nested policy emphasis and inactive examples around a link. The source and renderer fixtures are maintained separately. An optional improvement is to share the variant table so future edits cannot silently diverge. This need not delay the commit.

## C4 · What to stage and verify

**The shared working tree has moved beyond the reviewed candidate.** Six implementation files matched the isolated copy byte for byte. The seventh, `maintenance/check-live-rounds.py`, also contains additional example-budget and preview-envelope checks. The working [calendar](<../Revision Library/Interview Preparation/12.03 - Plan by Time Available.md>) and [preview exporter](<../website/src/interview-pages.js>) have corresponding edits. The current source session check passed. Running the newer checker against the earlier build failed with “Missing time allocation for Replace day 1 Q with a”. The shared build lacked the calendar page at inspection time. That mismatch does not prove a defect in the new calendar.

1. **Keep the follow-up focused.** Select the two interview test files, both copies of the session and records guides, and the follow-up portions of the checker including C1–C3 fixes. Include the original six-finding review, follow-up plan and this report so the maintenance links resolve. That is ten paths if the fixes use existing files. Inspect any new fixture separately.
2. **Review the checker by hunk.** Leave the added example-budget checks, preview command and revision/envelope changes with their matching calendar and exporter work. If those changes land first, refresh the base and keep them intact. Exclude the system-design checker and other unrelated work. Avoid staging the whole maintenance directory.
3. **Verify exactly what will be committed.** Build a short-path isolated checkout from the proposed index. Install from the lockfile, run the three focused test files, full website suite and production build, then the checker with JUnit and the fresh build using the [plan commands](<Revision Library - Interview and Screening Commit Readiness Follow-Up Plan.md>). Include the new negative controls. Check package parity, report links, staged names, diff statistics and whitespace. Recheck the base and candidate tree immediately before committing.
4. **Stop when those checks pass.** No additional library expansion or broad review cycle is needed. Hosted recovery, live routing, computed accessibility and native Obsidian remain separate release checks.

## Evidence and boundaries

I reran 66 focused tests and all 96 website tests with zero failures or skips on the preserved follow-up copy. The isolated checker passed with JUnit and its existing production output, including three JUnit/Mockito checks, 32 rehearsal notes and 12 General prompt envelopes. Mockito issued its nonfatal dynamic-agent warning. This review did not rebuild the mixed workspace. The seven implementation paths passed Git whitespace checks. No files were staged at inspection. All new probes used synthetic states or transient article edits. Only this review was added.
