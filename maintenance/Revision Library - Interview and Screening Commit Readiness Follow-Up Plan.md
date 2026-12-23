# Interview and screening · commit readiness follow-up

[Six findings and reproductions](<Revision Library - Interview and Screening Commit Readiness Review.md>) · [Original plan](<Revision Library - Interview and Screening Commit Readiness Plan.md>)

**Goal.** Close R1–R6 in order against the reviewed interview behavior at 7a85d08. Preserve the existing questions, timing, eligibility, portable state and tool refusals. Keep the work local. Use synthetic sessions and temporary edits only. The working branch began at 23723d4.

## Phase 1 · R1 · Restore only the current unanswered turn

Reproduce the old opening and ID after a trace on U01 and U02. In the [event model](<../website/tests/interview-events.test.js>) retain independent attempt evidence outside the exported record. Compare the current turn, key, task, question, stage, changes and answer progression before revision consent or activation. Treat missing evidence as uncertainty. Update both skill copies.

**Exit check.** Cross two attempts with the same key, replay an answered turn and change only history. Exercise resume, corrected reread and revision drift. Assert unchanged paused evidence and no tool launch. Recheck identical wording on later turns, legacy clarification, expiry and second pause.

## Phase 2 · R2 · Preserve the meaning of the comparison

In the [checker](<check-live-rounds.py>) separate early-disclosure scanning from a complete comparison check. Use a reviewed independent expectation. Exercise prefixed negation, missing guidance and conflicting additions against the actual 03.03 text. Test the summary itself. Retain normalized spacing, emphasis and terminal punctuation variants.

**Exit check.** Both readers must reject reversed lookup advice and edited summaries for the intended reason. Keep all earlier question and disclosure controls passing.

## Phase 3 · R3 · Separate visibility from operability

Track inherited HTML state for unavailable content, visual hiding and accessibility exclusion. Required questions must remain readable. Inspect both possible disclosure channels and keep closed practice panels distinct from their summaries. Preserve ordinary hidden, template and nested element handling. Exercise the inline styles from the review and adjacent hidden anchors.

**Exit check.** Hidden questions fail, visible or accessible early answers fail, entirely hidden examples stay harmless and normal article counts remain stable. State the limits of static CSS inspection.

## Phase 4 · R4 · Associate Q time with the usable target

Read the duration from the Q activity cell independently of examples before or after the real anchor. Ignore bare labels, href-less anchors and download actions for navigation. Preserve one usable local exercise and the downstream article pairing check.

**Exit check.** Try inactive references alone, with the right target in both orders, next to a wrong target and with duplicates. Include code, no spacing and ordinary spacing. Change the duration independently. Check the rendered article and Markdown.

## Phase 5 · R5 · Preserve path boundaries

Validate path segments before mapping them to local files. Reject encoded separators, ambiguous traversal and double encoding. Preserve legitimate relative paths, encoded spaces, the configured site base and exact filename.

**Exit check.** Reproduce the encoded slash after the course directory. Check alternate casing, backslash, dot segments, fragment, query, external destinations and ordinary links in both formats.

## Phase 6 · R6 · Reconcile authored and rendered emphasis

Extend the supported emphasis handling for the Q label and policy word while preserving literal punctuation and quoted line breaks. Feed the same variants through [the site reader tests](<../website/tests/interview-reading.test.js>) and the checker. Keep the exact eligibility rule and independent test credit.

**Exit check.** Accept triple emphasis, intra-word emphasis and nested strong/emphasis. Reject escaped marks, literal underscores, reversed eligibility and contradictory awards. Run focused and full Node tests, a fresh production build, the live-round checker with JUnit and generated pages, mirrored package and diff checks. Record results and any remaining limits below.

## Verification log

**Initial verification.** All six phases passed in sequence. The original questions and timing remain unchanged. The counts below describe that first run, before the [final correction review](<Revision Library - Interview and Screening Commit Readiness Follow-Up Review.md>).

### Final correction cycle

- C1 retires the private attempt on stop, expiry, accepted replacement or switch. The replay test keeps the original checkpoint available while the budget choice is unresolved and checks delayed reads and consent after retirement.
- C2 checks the full comparison independently in the visual and accessible readings. The controls reverse the lookup instruction and append contradictory advice in only one channel at a time.
- C3 rejects ambiguous leading slashes before URL parsing. Positive controls compare relative, encoded and site-root links against the configured origin and route using Node's URL parser offline.
- C4 isolates the two tests, four skill references, selected checker changes and three maintenance documents. Calendar allocation and preview-export changes belong to a separate change set. Reproduce the checks below in a clean copy after installing from the website lockfile.

| Phase | Observed result |
| --- | --- |
| R1 | 62 recovery tests passed. The new test exercises two keys, three paths and five edits per path. An obsolete complete checkpoint stays paused. Missing independent evidence requests clarification. A legitimate later question resumes. Both skill copies document this boundary. |
| R2 | Source and generated checks rejected the reversed lookup instruction, deletion, conflicting addition and an answer inserted into a parsed summary. The separate 15 question and 144 disclosure controls still passed per format. Intentional changes to the reviewed comparison now require updating the expected wording. |
| R3 | Full article edits rejected transparent and content-hidden questions. Inert and ARIA-hidden answers failed the visual check. Transparent answers failed the accessibility check. Fully hidden and display-none answers stayed excluded. |
| R4 | Code samples, bare anchors and download actions beside the working link passed in either order. A 16-minute activity failed. Inactive-only, duplicate and wrong-target controls passed in both readers. |
| R5 | The generated encoded-slash reproduction now fails with an ambiguous-path diagnostic. Both readers reject mixed-case separators, double encoding, encoded dot segments and extra query or fragment data. Encoded spaces still resolve. |
| R6 | All four renderer tests passed. Triple and nested emphasis and intra-word asterisks preserved the visible text. Escaped marks and intra-word underscores stayed literal. The policy controls rejected reversed eligibility and competing credit. |

### Repeating the final checks

Use the website dependencies from the lockfile, Python, Java 21 and the cached Maven dependencies. From the repository root run the following commands, stopping at the first failure.

~~~powershell
Push-Location website
node --test tests/interview-events.test.js tests/general-recovery.test.js tests/interview-reading.test.js
npm test
npm run build
Pop-Location
python -X utf8 maintenance/check-live-rounds.py --junit --build website/build
git diff --check -- maintenance/check-live-rounds.py website/tests skills/practice-interview .agents/skills/practice-interview
~~~

The isolated copy used the existing dependency installation and a fresh production build. The seven changed implementation files matched the workspace byte for byte. The focused suite passed 66 tests and the full suite passed 96, including those 66. The build generated 282 interview pages. The checker verified 1,330 local links across 74 files, 63 mirrored skill files, three contracts, 186 closed panels, 81 reveals, 32 rehearsal notes and 12 General prompt envelopes. It passed 6,000 differential checks, 500 crossing comparisons and three JUnit/Mockito checks. The deliberate failures were detected. Mockito warned about future restrictions on dynamic agent loading.

**Scope.** Recovery tests use independent synthetic host evidence. They do not establish hosted cross-chat persistence. Visibility checks model HTML attributes and supported inline styles. They do not compute external stylesheets or simulate a screen reader. URL checks verify the generated local route. Hosted routing and native Obsidian interaction remain release checks. No publication or live candidate data was involved.
