# Interview and screening · recommendations plan

**23 December 2026** · All seven phases verified locally · [Review and reproductions](<Revision Library - Interview and Screening Remaining Issues Review.md>) · [Earlier plan](<Revision Library - Interview and Screening Remaining Issues Plan.md>)

## Goal and scope

Implement R1–R6 in order. Keep the [session instructions](<../skills/practice-interview/references/core/session.md>), [portable records](<../skills/practice-interview/references/contracts/records.md>) and installed mirror consistent. Exercise the written rules in the [offline event model](<../website/tests/interview-events.test.js>) and [recovery checks](<../website/tests/recovery-checks.js>). Keep interview prompts independent and practice schedules usable. Use synthetic examples and temporary copies for negative tests. Preserve earlier records.

## Phases and acceptance criteria

- [x] **1 · R1 · Confirm the right request.** Bind help replies and revision consent to individual requests and unchanged checkpoints. Reproduce duplicate wording, a changed task, repeated unknown revisions and a state-only transfer. Discard a delayed response without consuming the current one. Keep confirmation authority out of checkpoints.
- [x] **2 · R2 · Recover uncertain assistance.** Distinguish an explicit denial from missing detail. Compare older clarify records, missing history, old cues and current redaction. Verify unanswered and contradictory replies, a safe summary, decline, confirmed help without detail and confirmed absence. Keep ambiguous work ungraded.
- [x] **3 · R3 · Wait for a familiarity decision.** Separate reporting familiarity from choosing review. Hold the opening, time, evidence and hints on either side of opening. Exercise local history, transfer, interruption, review, replacement, switching and silent stop. Preserve known exposure without a second invitation.
- [x] **4 · R4 · Honor time across replacement.** Preserve a stated limit across replacement and checkpoint transfer. Separate an explicit new budget from a hard stop. Resolve ambiguous shortened time before presenting another problem. Check zero and fractional durations, repeated replacements, exclusion of discarded evidence and closure at the boundary.
- [x] **5 · R5 · Protect the retry.** In the [shared checker](<check-live-rounds.py>), reject the exact project answer in checkout and the early diagnostic, and a supplied regression test in the change question. Keep earlier controls, harmless wording and the manual three-history walkthrough. Test source and generated pages.
- [x] **6 · R6 · Check calendar intent.** Cover the two later blocks of the [90-day schedule](<../Revision Library/Interview Preparation/12.03 - Plan by Time Available.md>) and the short and full Q timing. Reject each review edit with unchanged totals or misleading prose. Accept valid reorderings. Expand all six schedules.
- [x] **7 · Verify the whole result.** Run the full website tests, local examples, controls, calendar and rendered checks, review links, whitespace and skill parity. Combine interruption, shortened time and familiarity. Recheck public availability. Record outstanding release and host checks separately.

## Evidence

Test results describe local behavior. Public availability requires an independent source read and actual cross-chat or native-client results require the relevant host.

**Phase 1** · 32 targeted cases passed. Two identical prompts with different turns rejected the prior clarification locally and after JSON transfer. A changed task and repeated known or null revisions preserved the current request after rejecting the old reply.

**Phase 2** · 33 targeted cases passed. The older `clarify` record and missing history remained ungraded on a null summary or decline. Explicit absence worked only for uncertain records. Both older known cues and new redacted cues kept assistance.

**Phase 3** · 34 targeted cases passed. Twelve new combinations held the opening, time, cues and traces until an explicit choice or silent stop. A transferred active question retained the pending choice. The earlier 24 replacement and switch paths stayed green.

**Phase 4** · 37 targeted cases passed. After ten minutes used with five left, the new clock starts at zero with a five-minute limit. Explicitly granting a new 15 minutes allows 15. Ambiguity and older records with elapsed time wait for agreement. The last millisecond and zero-duration cases also passed.

**Phase 5** · Both Markdown checks rejected the project answer in the checkout retry and first trace and the supplied test at minute 11. The keyboard example passed. The worked export and the changed-amount checkout variation each mean review for the conflict decision. Basic checkout alone still allows an unseen conflict decision. A new test earns credit independently if proposed before the check. The same controls now run on rendered panel text.

**Phase 6** · All 187 day slots checked. The defaults now require coding, design and foundation or repair in each application week, then a mock, experience and a technical round in each mixed week. The checker rejected 23 invalid blocks and accepted eight reorderings or substitutions. Seven timing controls cover the 10 + 5 sample, minute 11, full 15-minute script, separate confirmation and Q rotation. Both recall-heavy edits and the twenty-minute opening were rejected. Numeric 10 and valid rearrangements passed.

**Phase 7** · The two combined tests initially failed. Updating availability while choosing review left the replacement at 20 minutes instead of five. A conflicting choice could also survive import. The corrected model honors a time update while interview work is held, carries confirmed remaining time through recovery, and the schema rejects contradictory choices. The combined two-transfer rehearsal rejected both stale replies, discarded the previous attempt’s assistance and closed the replacement at exactly five minutes.

| Area | Final local evidence |
| --- | --- |
| Website tests | 68 passed, none skipped, including 39 event and recovery tests. |
| Rendering | A separate temporary render using the site’s Markdown preprocessor, Obsidian compatibility plugin, MDX, React and interview preview generator produced 38 public interview articles including 32 rehearsal notes. All 163 closed panels, 81 tracked reveals and 12 General prompt bodies passed. The 282 exported pages were previews. This check covers article content and prompt generation. It does not exercise the full Docusaurus shell. |
| Retry | The checker ran its controls on source and rendered text. Three additional HTML insertions reproduced R5 in checkout panel 5 and diagnostic panels 1 and 3. Each failed at the intended assertion. The unmodified decision is in panel 3, with comparison and guidance afterwards. The guide, return, incident, project, transfer and partner links reached the expected notes. |
| Examples | Five Java examples, two original failures, 15 faulty copies, 6,000 Java comparisons, 500 Python comparisons, SQLite fixtures, 36 coding groups and three offline JUnit/Mockito cases passed their checks. Mockito still warns about future dynamic agent loading. |
| Integrity | The mirrored packages matched across 63 files. All nine changed files passed whitespace and conflict-marker checks. Local Markdown links resolved. |

## How to repeat the checks

Run from the repository root. For a full-site rerun, let the build finish before using its generated articles. The local verification above used an isolated article render to avoid clearing a separate build already running in the shared workspace.

~~~powershell
Push-Location website
npm test
npm run build
Pop-Location
python -X utf8 maintenance/check-live-rounds.py --junit --build website/build
git diff --check
~~~

When changing the wording, privately walk through the three histories in phase 5 again. Read the actual questions before opening a solution. The phrase checks cover specific examples and cannot determine whether every new paraphrase gives away the answer. Calendar checks apply to the published defaults. A learner can still adjust a personal week to match an invitation.

## External checks

The [public source](https://github.com/rokerzsa/preprev/blob/master/Revision%20Library/Interview%20Preparation/02.04%20-%20Interview%20Preparation%20-%20Engineering%20Practice%20Scenarios.md) on `master` still ends at D04, with none of the twelve General headings. The file blob at verification was `cbaccd970142ea11a5629eebbf7589113474c7dd`. The local event tests use synthetic inputs. No release, real candidate session or native Obsidian trial was performed.

After an authorized release provides the matching public prompts, verify the revision and task before inviting a learner. In real chats repeat the same-word clarification, missing-description and delayed-consent cases, transfer a pending review choice and shorten the replacement to five minutes. Check a silent stop. In native Obsidian inspect the folded prompt, first reveal and guide or return links in 03.01, 05.02, 06.01, 08.03 and 13.01. These remain conditional checks under original action 11.5.
