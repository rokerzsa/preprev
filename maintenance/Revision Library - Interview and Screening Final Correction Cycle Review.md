# Interview and screening · final correction cycle review

[C1–C4 findings and acceptance checks](<Revision Library - Interview and Screening Commit Readiness Follow-Up Review.md>) · [Implementation and verification plan](<Revision Library - Interview and Screening Commit Readiness Follow-Up Plan.md>)

## Decision

**Keep local commit `7adf1d1`. All four original findings pass their stated reproductions.** It is already committed. There is no outstanding change needed to commit that work again. Two additional checker limitations surfaced under new, isolated edits. Neither occurs in the current generated diagnostic. The separate calendar and export work still needs a clean candidate check if it is going into a new commit.

| Finding | Verdict | Independent evidence | Remaining boundary |
| --- | --- | --- | --- |
| C1 · Retire attempts | Met locally | Both prompts ignored four terminal or superseding actions. Ordinary paused copies resumed. | A synthetic host retains private evidence. Real cross-chat persistence is unverified. |
| C2 · Read both channels | Original cases met | Visual and accessible negations failed in the intended reading. Fully hidden text passed. | Image alternative text is outside the current text parser. |
| C3 · Validate the original URL | Original cases met | Two to four leading slashes and leading whitespace failed. The current link and encoded spaces passed. | Internal empty segments in relative paths can still be collapsed. |
| C4 · Commit isolation | Met for the reviewed commit | Matching Git tree, ten intended paths, clean diff check and passing isolated suites. | The working calendar, checker and exporter changes are separate. |

## Evidence by correction

### C1 · A saved checkpoint cannot reactivate a retired attempt

The [event model](<../website/tests/interview-events.test.js>) marks a known attempt as retired before close or a successful switch or replacement. The event guard checks this marker before processing a request. The old attempt remains usable while a replacement budget is unresolved. The private attempt handle stays outside the portable record. The [session guidance](<../skills/practice-interview/references/core/session.md>) and mirrored package are covered by the local checks.

I independently verified U01 and U02 with the editor declined. I saved the paused state with its private handle, then changed the original session. The results below applied to both prompts.

| Action on original | Original immediately afterward | Resume of saved copy |
| --- | --- | --- |
| Leave paused | Paused | Active with the expected question |
| Stop without feedback | Closed | No output, entire copy unchanged |
| Tick through expiry | Closed | No output, entire copy unchanged |
| Accept replacement | Source pending | No output, entire copy unchanged |
| Switch to hiring manager | Source pending | No output, entire copy unchanged |

The permanent test additionally covers a changed revision, a pending corrected-time reread and a previously issued consent reply. It verifies silence and unchanged state. The normal transfer helper shares the attempt identity. Independent test branches get separate identities so closing one scenario cannot invalidate an unrelated control. No remaining C1 blocker was reproduced.

### C2 · The comparison must agree in both readings

The [committed checker](<check-live-rounds.py>) validates the fourth panel in each channel as well as scanning the opening and earlier questions. I substituted one generated article at a time in memory and ran the full rendered check. In the comparison, prefixing the committed-state lookup instruction with “Never” produced these results.

| Prefix wrapper | Result |
| --- | --- |
| ARIA-hidden span | Rejected in the visual reading |
| Inert span | Rejected in the visual reading |
| Zero-opacity span | Rejected in the accessible reading |
| Fully hidden span | Accepted as intended |

The permanent controls also append conflicting advice. This closes the reviewed difference between ordinary text and text available to just one channel.

**Additional finding A · Low priority.** Inserting `<img alt="Never " src="note.svg">` before the same sentence passed. The parser collects text nodes and does not include the alternative text of an image. That leaves a potential difference for assistive technology. This was an HTML mutation, not a screen-reader observation. The actual comparison contained no image. A bounded solution is to flag nonempty alternative text in this fixed, text-only comparison for review. Test a contradictory alternative, a decorative empty alternative and a fully hidden image. This need not delay a separate calendar or export commit.

### C3 · Navigation must preserve the browser destination

The checker examines the raw reference before URL splitting. I changed only the generated Q anchor in [12.03](<../Revision Library/Interview Preparation/12.03 - Plan by Time Available.md>). Two, three and four initial slashes, plus spaces before three slashes, all failed as external. The ordinary site-root path and its encoded-space form passed. The actual link resolves to [03.03](<../Revision Library/Interview Preparation/03.03 - Short Technical Screen.md>). The permanent Node comparison checks three accepted reference fixtures offline.

**Additional finding B · Medium priority for route validation.** The full checker accepted both `.//03.03 - Short Technical Screen` and `../Interview Preparation//03.03 - Short Technical Screen`. Node resolved both to a pathname ending in `Interview%20Preparation//03.03%20-%20Short%20Technical%20Screen`. The canonical path contains one separator there. The origin stayed the same. No hosted response was tested, so a broken live link is unproven.

Python joins these relative paths after discarding empty components. The Node assertions exercise fixed examples rather than the actual anchor read from every generated article. In the next route-check change, validate the extracted href against the canonical route using the browser URL parser, or reject internal empty segments before joining. Keep both failing examples and positive cases for ordinary relative paths, the single site-root slash and encoded spaces. The current generated href contains no extra separator.

### C4 · The verified candidate and the outstanding changes

The parent was `23723d4`. The isolated index and commit both identified tree `2b8d58424e09f16cdf45e41ae83a65f2f07a2c91`. The isolated tracked files had no difference from that index. The parent-to-commit diff passed the whitespace check. Its ten paths comprise two interview test files, four mirrored skill references, the selected checker changes and three maintenance documents. The commit contains 600 insertions and 46 deletions. The staging area was empty at review time.

I reran 67 focused tests and all 97 website tests with zero failures or skips. The isolated live-round checker passed with JUnit and the retained production output, including three JUnit/Mockito checks, 186 closed panels, 81 reveals, 32 rehearsal notes and 12 General prompt envelopes. Mockito emitted a nonfatal dynamic-agent warning. This review reused the installed dependencies and prior production build. It did not perform another install or rebuild.

## What remains before a new commit

1. **Choose the next change set.** At inspection the four related outstanding paths were the 12.03 calendar, `maintenance/check-live-rounds.py`, `website/src/interview-pages.js` and `website/tests/interview-pages.test.js`. They cover time allocations, preview content and revision checking. Keep the unrelated system-design checker outside this selection. This report is a separate documentation change.
2. **Check the exact selection.** The working exporter suite passed 10 tests. Working source schedules and rendered checks passed, including verification of 282 interview pages. The four paths passed the whitespace check. These results are preliminary because the working build may include other edits. Review the hunks, export the proposed index into a clean directory, install from the lockfile and run the focused tests including the exporter suite, full website suite, production build and live-round checker with JUnit against that output.
3. **Confirm the release mode and boundary.** Validate preview output locally. For production-mode fixtures use a known full revision and require a mismatch to fail. Confirm only intended paths are selected, run the staged whitespace check and compare the final tree to the verified one. If the candidate changes, rerun affected checks. No broad content review or public deployment is needed to make a local commit.

The two new probes were transient. This review added only this report and made no implementation, staging or commit changes.

## Follow-up implementation

The [live-round checker](<check-live-rounds.py>) now includes permanent controls for both additional findings.

- **A.** The accessible reading includes nonempty image alternatives after filtering hidden content. A negating alternative changes the reviewed comparison and must fail. Decorative images and images excluded from the accessibility tree leave it unchanged. This checks HTML semantics locally. It does not test a live screen reader.
- **B.** The route checker rejects empty internal path segments before joining paths or resolving files. It checks both reported relative links and a triple-separator variant in Markdown and HTML. The offline Node check also compares the actual generated Q anchor with the configured origin and canonical exercise URL.

To repeat these checks, run the source and rendered validation commands in the [follow-up plan](<Revision Library - Interview and Screening Commit Readiness Follow-Up Plan.md>) after building the site. Include the exporter suite in the focused test run when verifying the calendar and preview changes together.
