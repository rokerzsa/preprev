# System design roadmap · Commit readiness plan

**23 December 2026 · Completed locally**
**Goal** — A fresh checkout can build the roadmap, verify every topic and primary answer, and reproduce the published counts without relying on unstaged files.

[Final review of A–F](<Revision Library - System Design Roadmap A-F Recheck.md>) · [Roadmap](<../Revision Library/Design Pattern and System Design/00.06 - Design Pattern and System Design - System Design Revision Roadmap.md>) · [Roadmap checker](<check-system-design-roadmap.cjs>) · [Bank checker](<check-sde.cjs>) · [Whole-library audit](<Revision Library - System Design Roadmap Whole Library Audit.md>)

## Decision

Keep A–F closed. Fix G1 and G2 in the standalone roadmap checker and correct G3 in the audit. Preserve the working lesson content. The immediate commit risk is the difference between the shared working tree and what a fresh checkout would contain.

## Phase 0 · Establish the commit boundary

**Observed on master at `5d9d618` and `7223fed`.** The branch advanced during inspection. The same 20 direct targets were absent in both snapshots. The index was empty at the second check, with 63 modified and 105 untracked paths. Recheck the branch, HEAD and index immediately before selecting changes.

| Dependency check | Result | Action |
| --- | --- | --- |
| Roadmap tables | 14 of 109 distinct target files absent from HEAD | Account for Design 04.17–18 and 05.17–24, Distributed Systems 02.04 and Interview Preparation 08.02, 08.03 and 11.02. |
| Whole guide | 20 of 121 direct target files absent from HEAD, including the 14 above | Also account for Design 04.19, 04.20 and 05.25, plus Interview Preparation 04.01, 10.02 and 10.03. |
| Links from those new notes | A preliminary recursive scan found 37 files absent from HEAD, including the guide itself | Treat the count as an inspection list only. The chain reaches Cloud 14.06, the scaling-chat solution and other interview notes. |
| Existing pages | Several edits combine roadmap work with other work | For example, select the roadmap entry in Interview Preparation 00.00 separately from the surrounding course additions. Inspect shared indexes, the guide and website changes by hunk. |
| New maintenance files | The checker and roadmap review records are untracked | Include the checker and the records needed for a complete, linked history. Exclude generated HTML, dependency folders and unrelated maintenance work. |

- [x] Record the base commit and compare `git status --short`, `git diff --stat` and `git diff --cached --name-status`. Check which earlier roadmap changes are already committed.
- [x] Assemble the candidate in a separate worktree based on the selected commit. Bring over only reviewed files and hunks. Preserve the shared index and other people's work.
- [x] Prefer landing independently developed prerequisite courses through their own reviewed changes first. Recheck the dependency list afterward. If they are still pending, keep the roadmap candidate separate until its links resolve. Include genuinely roadmap-owned dependencies with the feature.
- [x] Confirm that the candidate includes the guide, its five entry routes, A–F lessons and exercises, cross-course references and the checker. Verify every local link introduced by the candidate, including wiki links outside tables.

**Exit condition.** Each required file is already in the base or explicitly selected. No dependency remains implicit in the shared tree. No unrelated staged content is included.

## Phase 1 · G1 — Verify headings, drill labels and displayed IDs

**Primary file** — `maintenance/check-system-design-roadmap.cjs`, particularly `checkRows` and the rendered table walk.

- [x] Extend the independent expectations with the ten ordered section names and their row IDs. Associate each table with the heading that contains it in Markdown and HTML. Check membership and order as well as the heading count.
- [x] Define each of the eight named drills once with its destination, visible label and expected answer summary. Reuse that definition in the source and rendered checks. Keep the existing exact checks for rows 20 and 55b.
- [x] For numbered question links, compare the displayed ID to the resolved bank fragment, including labels with explanatory text. Explicitly allow the existing “Gateway limits” label only for row 48 pointing to HLD-016. Reject missing IDs on other links that require one.
- [x] Preserve the independent title and destination checks. A source and a site that agree on the same wrong wording must fail. Errors should identify the section or row, expected value and observed value.

| Test in isolated copies | Expected result |
| --- | --- |
| Change section 03 from Traffic and delivery to Caching in both copies | Reject section 03. |
| Move a section boundary by one row, preserving every row's global order | Reject the misplaced row. |
| Replace row 9's “Recover a missed event” with the zone-loss label | Reject row 9 and identify the drill. |
| Display HLD-002 on row 1 while retaining the HLD-006 destination | Reject row 1. |
| Keep the descriptive quota link and the expanded payment labels | Accept rows 48 and 55b. |
| Repeat the original title substitution and misdirect the crawler to search | Reject rows 3 and 54b respectively. |

**Exit condition.** All ten sections, 57 rows and 179 table links pass on the real guide. Each negative case fails for the intended reason.

## Phase 2 · G2 — Require the primary answer

**Primary file** — `checkExercise` in the roadmap checker. Keep `check-sde.cjs` as a separate full-bank check.

- [x] For numbered targets, select the primary panel within the target heading before the next heading. Match the normalized summary “Interview answer” or “Interview answer · first response”. Both forms exist in the current bank.
- [x] Require one primary panel, initially closed, with nonempty answer content after removing the summary. Preserve legitimate worked examples, follow-ups and quick revision panels. Keep named drills on their own expected summaries.
- [x] Add repeatable in-memory tests for HLD-013 with only its main answer deleted, only Quick revision retained, an empty main answer, an open main answer and a duplicate primary panel. Each failure should identify row 55b and HLD-013. Test both valid summary forms and retain the earlier GraphQL deletion test.
- [x] Exercise the checker independently of the full bank validator. The latter already rejects a missing panel through its four-panel count. Run both during release verification.

**Exit condition.** All 78 numbered links reach their intended answers. All 76 unique question targets and eight named exercises pass. A secondary panel cannot satisfy the primary-answer check.

## Phase 3 · G3 — Correct the evidence

- [x] In the Whole Library Audit, correct the original verification record near line 198 from 74 to **76 distinct questions**. Record why the original label-only count missed the descriptive links to HLD-016 and HLD-009. Preserve the earlier snapshot's four named exercises and 82 exercise links.
- [x] Calculate the current counts from validated bank destinations. Report link occurrences and unique IDs separately. NET-038 occurs in rows 13 and 22. HLD-025 occurs in rows 21 and 52.
- [x] Confirm the current arithmetic of 78 numbered links plus eight named drills equaling 86 exercise links. Keep the distinct count of 74 linked articles outside the Design course unchanged.
- [x] Append the final verification results to the maintenance record and link this plan. Retain the original findings as historical evidence.

**Exit condition.** The guide, checker output and corrected record agree for their respective snapshots. Changing a descriptive label cannot change the question count.

## Phase 4 · Validate exactly what will ship

Run from the isolated candidate with Node 24, Java 21 and dependencies installed from the candidate lockfile. If the worktree is fresh, run `npm ci` in `website` first. Build in that worktree so a concurrent build cannot clear its output.

| Order | Working directory | Command | Required evidence |
| --- | --- | --- | --- |
| 1 | Repository root | `node maintenance/check-system-design-roadmap.cjs` | Source checks, four normal Java examples and 13 deliberate failures pass. |
| 2 | Repository root | `node maintenance/check-sde-hld.cjs --complete` | 50 diagrams and 43 estimates pass. |
| 3 | website | `npm test` | All applicable tests pass. Record the actual count for this base. |
| 4 | website | `npm run build` | A fresh site and interview previews are generated. Investigate new warnings. |
| 5 | Repository root | `node maintenance/check-system-design-roadmap.cjs --rendered` | Headings, labels, drills, question answers and Java listings match. All regression cases pass. |
| 6 | Repository root | `node maintenance/check-sde.cjs --complete --rendered` | The independent bank, question anchors and closed panels pass. |
| 7 | Repository root | `git diff --cached --check` and `git diff --cached --name-status` | No whitespace errors or unexpected staged paths. Review the staged patch itself. |

- [x] Open the four A–C drills, the two transaction links and the three payment destinations. Verify the primary answers at narrow and desktop widths. Confirm the original crawler and GraphQL regressions still fail when deliberately introduced.
- [x] Check that the isolated worktree has no additional untracked source files or unstaged changes supplying the build. Repeat affected checks if the selected base or candidate changes.

## Phase 5 · Commit decision

**Recommended split.** Land independent course prerequisites first. If the original roadmap feature is still untracked, commit its complete, buildable lesson and navigation set with the hardened checker and its regression tests. If the feature has already landed, commit only the checker changes and tests. Follow with the audit correction and evidence as a documentation commit if those records are maintained separately.

**Go** when the staged content matches the reviewed scope, all required links resolve from that candidate and the checks above pass. **Hold** if another change has entered the index, any dependency exists only in the shared workspace, or a regression passes unexpectedly. Reconcile the specific discrepancy without resetting the shared tree.

## Verification record

The isolated candidate used base `b4b3ea2`, including the prerequisite lessons from `add78e9`. The [whole-library audit](<Revision Library - System Design Roadmap Whole Library Audit.md>) retains the earlier snapshots. The feature commit `e375bdc` includes 17 new files and 25 modified files. It includes the lessons, entry links, guide and checker. Four Interview Preparation files (00.00, 04.01, 08.03 and 11.02) retain unrelated edits in the shared workspace. Those edits were excluded from the candidate.

| Check | Observed result |
| --- | --- |
| Reproducibility | Installed the locked website dependencies with `npm ci` in a detached worktree using Node 24 and Java 21. No untracked source or unstaged changes supplied the build. |
| Roadmap | Ten sections, 55 topics, 11 classic designs, 57 rows, 179 table links and five entry routes passed. All four Java models ran and 13 invalid cases failed as expected. |
| Exercises | 78 numbered links reached 76 distinct questions. Eight named drills brought the total to 86 exercise links. The primary answers were closed and nonempty. |
| Regressions | The checker rejected incorrect headings, misplaced rows, wrong labels, a duplicate topic, a crawler link to search, a missing GraphQL answer and all five invalid HLD-013 variants. Both valid summary forms passed. |
| Dependencies | Across 174 notes, all 1,166 Markdown links and 1,069 wiki links resolved. The HLD checker verified 50 diagrams and 43 worked estimates. |
| Website | All 29 tests passed. The fresh build generated 270 interview pages without warnings. |
| Rendered checks | All 3,880 internal links across the 174 rendered articles resolved, including 1,918 links with fragments. The independent bank checker verified 15,437 rendered navigation targets. |
| Browser | The guide and nine destinations fit at 390 and 1,280 pixels. All four A–C drills, two transaction destinations and three payment destinations opened with visible answer text. |
| Commit boundary | The staged patch passed `git diff --cached --check`. A separate SQL commit (`15220de`) landed during the build. It changed no roadmap dependencies. The feature patch on that parent matched the isolated patch byte for byte. The linked maintenance records are committed separately. No push was performed. |
