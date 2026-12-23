# Interview and screening · six findings implementation plan

**23 December 2026** · Completed locally · 6 of 6 phases implemented under this plan

[Latest six-phase review](<Revision Library - Interview and Screening Recommendations Follow-up Review.md>) · [Previous follow-up plan](<Revision Library - Interview and Screening Recommendations Follow-up.md>)

## Objective and sequence

Resolve findings 1–6 from the latest review. Preserve credit for independent work, respect availability and tool preferences through interruption, and protect the path from the calendar to a live diagnostic. The current diagnostic, partner guidance and calendar are correct. The last three findings concern future edits to those materials.

The numbers below match the **six new findings** in the priority table of the review. The letters identify the earlier finding each one extends. Run phases 1–3 in order because they change the same recovery flow. Phase 4 establishes a consistent way to test edited reader views. Phase 5 pairs titles with bodies. Phase 6 verifies that the calendar reaches the exercise checked in phase 5.

| Done | Phase and finding | Priority | Earlier area | Observable completion criterion |
| --- | --- | --- | --- | --- |
| [x] | 1 · Preserve a new time limit during recovery | High | C | Ten minutes already used plus two available closes at minute 12 even after a second transfer. |
| [x] | 2 · Honor an editor refusal during pause | High | B | All five refusal paths omit the editor launch and retain the current choice. |
| [x] | 3 · Resolve the budget before verification | Medium | B and C | Following the model’s next instruction makes progress on every resume path. |
| [x] | 4 · Prevent false failures on partner formatting | Low | D | Equivalent formatting passes. Both actual policy contradictions fail for the intended reason. |
| [x] | 5 · Bind diagnostic labels to their questions | Medium | E | Exchanging only the minute-7 and minute-11 titles fails in both reading formats. |
| [x] | 6 · Follow the calendar’s actual Q link | Medium | E | A link to another valid exercise fails even when 03.03 itself remains correct. |

### Working agreements

- Use the current working tree, including untracked tests. Start each phase by reproducing its review case against the existing implementation. Save the regression test before changing the behavior. Use synthetic sessions and temporary copies or in-memory edits for deliberately incorrect examples.
- Keep the [session rules](<../skills/practice-interview/references/core/session.md>), [record guide](<../skills/practice-interview/references/contracts/records.md>) and [v2 schema](<../skills/practice-interview/references/contracts/v2.schema.json>) aligned with the installed mirror under `.agents/skills/practice-interview`. The [event model](<../website/tests/interview-events.test.js>) and [recovery checks](<../website/tests/recovery-checks.js>) exercise those instructions offline. The [library checker](<check-live-rounds.py>) verifies authored material and generated articles.
- Preserve the existing solution to A. Ambiguous help stays ungraded. A changed checkpoint invalidates a pending reply. Preserve silent stop, source verification, editor refusal, turn identity and the distinction between prior exposure and assistance.
- At each phase record the failing case, changed files, successful control, negative control and final test result in the evidence log. Keep historical reviews intact. A phase stays open if its test passes only because parsing failed or an invalid example was never inserted.

## Phase 1 · Preserve a new time limit during recovery

**Failure to reproduce.** Import a paused 20-minute attempt with elapsed time unknown, then repeat with 21 minutes recorded. The learner now has two minutes left and subsequently confirms ten minutes already used. Before the fix, the correction could restore a 20-minute total, leaving eight minutes on the clock after the learner’s new limit.

**Implementation**

1. Trace `remaining`, `agree-remaining`, `correct-elapsed`, `correct-remaining` and `restore` through the event and recovery files. Distinguish historical time used from a new limit on future availability. Never derive 18 minutes of prior work solely because someone now has two minutes available.
2. While elapsed time cannot be trusted, keep a finite positive limit in the paused checkpoint. A proposed optional field is `pendingAvailabilityMinutes`. Include it in both schema copies and the record guide if added. Keep existing v2 records valid without it. Reject invalid values and inconsistent phase combinations. A zero update closes immediately.
3. During clarification retain the smallest stated cap unless an extension is explicitly agreed. Keep the original planned duration available for validating the historical correction. Persist the unresolved cap across a state-only transfer. Invalidate prior help and source confirmations on a time change.
4. After valid correction calculate unused time from the old budget. Available time is the smaller of unused time and the pending cap. Use the established integer-millisecond arithmetic. Set the new total to confirmed elapsed plus available time. Consume the pending field once, carry the remaining-time rule into replacements and close immediately if exhausted.
5. Keep the existing separate path for a learner correcting the historical remaining balance. If the meaning of a number is unclear, ask which duration it describes before scoring. Clear pending data on close without losing existing observations.

**Acceptance tests**

| Historical state | New information | Required result |
| --- | --- | --- |
| Unknown or 21 of 20 minutes used | Two now available, then ten used | Total 12, elapsed 10. After two more minutes, close and reject hints, traces, openings and late reads. |
| Unknown usage | Five available, then two, then 19 used | One minute remains. No extension beyond the original budget. |
| Unresolved usage | Zero available | Close before another question, source check or confirmation. |
| Unknown usage | Correct the old balance to two, with no new cap | Preserve the established correction path with 18 used and two remaining. |
| Paused with a pending cap | Transfer again, correct elapsed, then replace | Preserve the cap. Reset replacement evidence and elapsed time. Do not recover discarded time. |

Retest a smaller second update, an unconfirmed increase, an explicitly agreed extension, exact expiry, the last millisecond, an older record and refusal of malformed input. A stale confirmation must leave the current request intact.

## Phase 2 · Honor an editor refusal during pause

**Failure to reproduce.** Start with tool preference `pending`. Decline the editor while paused. The previous model retained `pending` and later returned an `open` instruction with the first question. The model already handles a refusal given before pausing.

**Implementation**

1. Handle `decline-editor` as a preference change before paused setup and budget branches can discard it. Preserve closed-state and silent-stop precedence. A refusal must never start setup, accept a question, move the timer or resolve a pending choice.
2. Carry the declined value through setup restart, source retry, resume, review, replacement and switching within the interview. Preserve it on export and import. Invalidate any confirmation whose saved state no longer matches.
3. Check the final launch decision as well as the stored field. Keep the normal permitted launch path for an eligible learner who wants a tool. Preserve the existing restriction on automatic launches during recovery.
4. Update both session and checkpoint guides to say when a preference can change and which choices must remain pending.

**Acceptance tests.** Start undecided in each of the following five paths. Compare refusal immediately before pause with refusal during the pause or confirmation. Use a tool-enabled debugging round.

| Path | Check after refusal |
| --- | --- |
| Waiting for a source | A late proof cannot start the interview while paused. Resume and verify without launching. |
| Verified and ready | Recheck the selection and withhold a duplicate invitation. |
| Familiarity reported | Retain review or replacement as an unanswered choice. Test both outcomes. |
| Transferred setup before resume | Preserve refusal through setup confirmation and exposure checking. |
| Waiting for restart confirmation | A refusal changes only the preference. Explicit restart is still required. |

For each path check the status immediately and after the eventual opening. Require no launch action, no unsolicited link, no extra observation and no elapsed-time change from the refusal. Repeat refusal, transfer again and stop silently. Include a positive tool-use control outside recovery.

## Phase 3 · Resolve the budget before verification

**Failure to reproduce.** While awaiting a source, set five minutes remaining, request a replacement with uncertain scope, pause and reduce availability to two minutes. Before the fix, local resume asked for verification. Following that instruction does nothing because the budget choice still blocks it.

**Implementation**

1. Compare the local source-pending, ready, active and transferred paths in `resumeSetup` and `event`. Use one rule for what to ask next. Preserve required state validation, time correction and explicit setup confirmation when the previous selection is unavailable.
2. After those prerequisites, surface an unresolved replacement budget before requesting or consuming proof for a new selection. Preserve the two-minute cap from phase 1 and editor preference from phase 2. Avoid exporting an unrevealed task to recover the previous route.
3. Keep the old attempt frozen until the learner chooses remaining time or explicitly agrees to a fresh duration. Make the next action verify the intended selection. Ignore an early proof, stale reply or duplicate choice. A failed read must allow retry without repeating the budget question.
4. Keep the ordinary no-budget path working, including review or stop when no unused exercise exists. Update the mirrored session rules with the order of the questions.

**Acceptance tests.** Drive each route by following the model’s returned instruction, without inserting a hidden corrective action. For the reported case expect `clarify-budget`, then `verify` after choosing the remainder. Require one successful verification of the selected task before an invitation. Exercise local and transferred setup, readiness, active recovery, repeated pauses, exhaustion, a failed read, zero during clarification and silent stop. Verify no task key appears in a setup checkpoint and no fresh credit is awarded before exposure is established.

## Phase 4 · Prevent false failures on partner formatting

**Failure to reproduce.** In a temporary copy of [13.01, partner guidance](<../Revision Library/Interview Preparation/13.01 - Live Interview Rehearsals.md>), bold only the word “third” in the eligibility rule. The policy comparison succeeds but the negative-test replacement misses its target and reports a contradiction that was never inserted. Italics also produce a false rejection.

**Implementation**

1. In `check_retry` and `check_retry_controls`, extract the same bounded partner paragraph in Markdown and HTML. Normalize presentation once, handling quotation prefixes, inline emphasis, text split across HTML elements and whitespace. Preserve the words, order, negation and meaning of the rule.
2. Use that representation for both validation and the deliberately faulty examples. Locate the intended assertion exactly once. Verify that each edit changes the expected text before running the check. A missing or duplicate target should identify a broken test fixture separately from a rejected policy.
3. Keep both negative cases. Reverse the eligibility statement in one copy. In a second copy retain the correct sentence and add an instruction granting fresh credit to the first two histories. Require the policy-specific failure in each format.
4. Keep the complete reviewed paragraph and the human reading check. Do not weaken the rule to make formatting tests pass. Avoid altering the learner-facing notes for an issue confined to the checker.

**Acceptance tests.** Plain text, extra spacing, a line break, bold and italic emphasis on “third” and nested inline markup in HTML should preserve the decision. Apply both deliberate contradictions to each format. Verify the harmless keyboard case and the earlier disclosure controls still behave correctly.

| Private walkthrough | What the interviewer should credit |
| --- | --- |
| Learner read the [worked export answer](<../Revision Library/Interview Preparation/05.02 - Project and Leadership Conversations.md>) | The conflict decision is review. |
| Learner previously handled the same request identity with a changed amount | The equivalent conflict decision is review. |
| Learner saw neither, including [ordinary checkout](<../Revision Library/Interview Preparation/03.01 - Java Backend Live Screen.md>) alone | Assess the first unprompted answer to the change. |

In every row, separately credit an independently designed regression test only if proposed before the comparison. Read the surrounding partner directions for contradictions after any wording change.

## Phase 5 · Bind diagnostic labels to their questions

**Failure to reproduce.** Exchange only the minute-7 and minute-11 titles in [03.03, short technical screen](<../Revision Library/Interview Preparation/03.03 - Short Technical Screen.md>). The current checker sees all expected times and the expected body order, even though the changed-period prompt now carries a minute-7 label.

**Implementation**

1. Extend `source_views` and the HTML `Panels` reader to retain ordered title and body pairs. Associate each Markdown callout with its own quoted body and each HTML summary with its own details element. Ignore navigation copies of headings. Keep summaries in the learner-visible view for disclosure checks.
2. Preserve existing callers that inspect body text, panel counts, code visibility and closed state. Derive those views from the same parsed structure or provide an adapter. Fail visibly on missing, duplicate or ambiguous pairings.
3. Make `check_linked_clock` validate prompt meaning, timing and order together. Derive the cutoff and full-session duration from the Q instructions. Check comparison and debrief placement against the actual prompt sequence.
4. Run the same checks on source and generated output. In the negative controls change titles only, bodies only, and whole panel order separately. Confirm the intended edit occurred and require a specific pairing or timing failure.

| Reader position | Expected pairing |
| --- | --- |
| First question | Minute 3 · Trace · concurrent counter update |
| Second question | Minute 7 · Decision · transaction boundary and lost reply |
| Third question | Minute 11 · Change · same request key with a different period, plus a test |
| Comparison and close | Comparison follows the change at minute 13. The debrief ends at minute 15. |

**Acceptance tests.** Reject the reported label swap even when all expected words and times still appear. Reject a duplicate or missing summary, a body under the wrong title, an early change, an open answer panel and a debrief beyond the session. Allow equivalent inline formatting. Retain the valid 10 + 5 sample, numeric wording, full 15-minute diagnostic, separate format confirmation and previous timing controls. Manually verify that stopping at ten minutes leaves the change unseen.

## Phase 6 · Follow the calendar’s actual Q link

**Failure to reproduce.** Redirect only the diagnostic link in the [12.03 calendar](<../Revision Library/Interview Preparation/12.03 - Plan by Time Available.md>) Q row to the existing checkout screen. Leave its label, duration and the real diagnostic unchanged. Both documents exist, so an existence check alone passes.

**Implementation**

1. Extract the diagnostic destination from the Q row of the activity table in Markdown and the corresponding row and cell in the article. Scope the lookup to that activity. Other references to the diagnostic elsewhere on the page must not satisfy it.
2. Resolve the relative Markdown destination from the calendar file. Resolve the rendered link from the article route using the configured site base and the actual generated route conventions. Handle spaces and URL encoding consistently. Use the resolved local note or article to establish the destination’s identity.
3. Require one unambiguous link to the intended 03.03 exercise. Distinguish missing or malformed links, nonexistent targets and a valid but wrong exercise. Reject an external lookalike without fetching it. Check that the link starts the exercise rather than bypassing the attempt for a later answer section.
4. Feed the resolved destination into the paired timing check from phase 5. Do not independently load a known-good 03.03 in place of following the link. Verify source and rendered destinations agree. Preserve unrelated calendar links and existing schedule checks.

**Acceptance tests**

| Temporary input | Expected result |
| --- | --- |
| Current Q link, including equivalent supported URL encoding | Resolve the correct article and pass its timing checks. |
| Q points to 03.01 with unchanged link text | Reject the wrong exercise even though the target exists. |
| Q link absent, duplicated or broken | Report the Q row and the specific link problem. |
| Correct link elsewhere, wrong Q link | Fail the Q check. |
| Correct Q link with swapped titles in the destination | Resolve successfully, then fail phase 5’s pairing check. |
| Only an unrelated activity link changes to another valid destination | Leave the Q result unchanged. |
| Source and generated Q targets disagree | Identify the mismatched format and rerun after rebuilding. |

## Integrated verification and completion

Run the relevant checks after each phase. Before marking the plan complete, run the full suite and save the observed results. These commands reproduce the local checks from the repository root using the existing website dependencies, Java 21, Python and cached Maven artifacts.

~~~powershell
Push-Location website
node --test tests/interview-events.test.js tests/general-recovery.test.js
npm test
npm run build
Pop-Location
python -X utf8 maintenance/check-live-rounds.py --junit --build website/build
git diff --check
~~~

Use an uncontested build directory. If a shared build is already running, wait for that output or use a separate build workspace. Confirm the generated pages include the intended source changes. Record which output was verified. Check new and untracked files for trailing whitespace and conflict markers separately from the tracked diff.

### Combined rehearsals

1. **Correct the clock and retain the refusal.** Transfer an active attempt with unknown elapsed time. State a two-minute limit and decline the editor while paused. Transfer again, confirm ten minutes used and request replacement. Resolve the budget before verification. Delay the source, then verify once. Start at zero with two minutes, no discarded observations and no editor launch. At expiry reject all further interview actions.
2. **Recover setup without exposing the task.** Pause before verification with a pending budget. Confirm a refusal, transfer the setup and restart explicitly. Retain the shorter limit, verify the new selection, ask about familiarity and test both review and replacement. Repeat with zero remaining and with silent stop. Neither path may reveal the withheld opening.
3. **Walk the reading route.** Start at the actual Q link in Markdown and in the built site. Stop the short sample at ten minutes. On a separate full run, reveal the change at minute 11 and debrief through minute 15. Run the three histories privately and verify independent test credit. Repeat the wrong-link, swapped-title and contradictory-rule probes separately so one failure cannot mask another.

### Evidence log

| Phase | Evidence required | Status |
| --- | --- | --- |
| 1 | Clock before and after correction, second transfer, expiry and explicit extension | Passed · 48 targeted tests. The previous correction dropped the two-minute cap. Both unknown and excess history now recover to 12 total and ten used. Transfer, replacement, zero, invalid imports, extension and the final millisecond passed. |
| 2 | Five opt-out paths, before and during comparisons, allowed tool-use control | Passed · 50 targeted tests. Refusal during a pause previously left the editor pending. All five routes now retain the refusal before and during pause, with review or replacement. Normal launch, stale replies and silent stop passed. |
| 3 | Returned action sequences for every resume route, successful verification count and stop | Passed · 52 targeted tests. Resume previously requested verification first. Active, setup and transferred attempts now clarify the budget first, ignore stale replies and verify once. Repeated pauses, exhausted choices and silent stop passed. |
| 4 | Formatting matrix, confirmed edits, both rejection reasons and private walkthrough | Passed · Reproduced both emphasis failures. Plain, wrapped, spaced, bold, italic and nested HTML variants passed. Both changed rules failed for eligibility. Missing, duplicate and unchanged edits failed as fixtures. The three histories, separate test credit, keyboard and disclosure controls agreed. |
| 5 | Source and HTML title/body pairs, reveal boundary and timing failures | Passed · All source entry points and the generated article reject a title swap at panel 2. Five pairs, ten invalid edits, seven calendar timing controls, inline markup, missing or duplicate summaries and open panels checked. The ten-minute stop leaves the change folded. |
| 6 | Actual Q destinations, identity failures and downstream timing result | Passed · Both formats previously accepted checkout. They now resolve Q to 03.03. Missing, duplicate, malformed, nonexistent, wrong, external and answer-section links fail. Equivalent encoding and unrelated edits pass. A swapped destination title fails separately. |
| Final verification | Combined runs, website and example suites, calendars, package parity, links and whitespace | Passed locally · See the verification record below. |

**Completion rule.** Close each finding only after the original failure is reproduced, its regression is retained, positive controls pass and the affected guidance agrees with observed behavior. Record failures or skipped checks explicitly. Compare results with the review baseline of 74 Node tests and six schedules covering 187 day slots. Treat counts as context, since valid new tests and notes can change them.

**External verification.** Keep the earlier release dependency separate. After an authorized release supplies the twelve matching General exercises, verify source identity and repeat the recovery scenarios across real chats. Check the calendar route, folded titles and return links in native Obsidian. Record those outcomes separately from synthetic and rendered HTML checks. This plan does not authorize publication or use of personal interview data.


## Verification record · 23 December 2026

### Changes and rehearsals

- **Phase 1.** The session rules, portable record guide and v2 schema in both skill copies now describe the optional `pendingAvailabilityMinutes` field. The recovery checks validate it and the event model consumes it once. Older v2 records still work. An invalid clock stays unresolved until the learner clarifies it.
- **Phases 2 and 3.** The mirrored session rules and event tests preserve the editor choice and keep budget replies tied to the current request. A transfer with no presented task requires setup confirmation. An unresolved clock takes priority over the budget. The next steps are `clarify-budget`, `verify`, then an exposure question when history is incomplete.
- **Combined active recovery.** After two transfers, a refusal and a clock correction, the old attempt showed 10 of 12 minutes used. Choosing the remainder started the replacement at zero of two with no prior observations. The delayed source returned `wait`. One successful read led to a familiarity question, then an invitation. Only the requested opening appeared. Expiry blocked subsequent actions.
- **Combined setup recovery.** A paused setup exported no exercise key or opening. Explicit restart kept the two-minute cap. Both review and replacement respected the refusal. Zero availability and silent stop closed without an opening.
- **Phases 4–6.** Changes are confined to the library checker. The existing study notes remain unchanged. For each of Markdown and generated HTML, six formatting variants passed and twelve contradictory versions failed for the policy reason. Reading the partner instructions alongside checkout, the export example and the diagnostic debrief confirmed that the worked answer and equivalent changed-amount exposure count as review. Ordinary checkout alone leaves the decision eligible. An independent regression test earns separate credit only before comparison.
- **Calendar rehearsal.** In both formats the Q link opened 03.03. The ten-minute sample showed Trace and Decision, followed by five minutes for format confirmation. The full diagnostic added Change at 11, comparison at 13 and debrief through 15, with format confirmation outside the session. A correct link to a mislabeled article failed the pairing check. A wrong link to an intact article failed the destination check.

### Local checks

| Check | Observed result |
| --- | --- |
| Targeted session and recovery tests | 54 passed, including the two combined rehearsals. |
| Website suite | 83 passed, zero failed or skipped. The previous review recorded 74. |
| Example and source checks | 6,000 differential checks, 500 crossing comparisons, 15 deliberately faulty Java variants detected, SQLite ordering and stock checks, three JUnit and Mockito checks, 36 coding groups and three transfer notes. |
| Calendars | Six schedules covering 187 slots. The checker rejected 23 invalid block variations and accepted eight valid variations. |
| Generated pages | 282 local preview pages. Checked 32 rehearsal notes, 185 closed panels, 81 separate reveals and all 12 General prompt envelopes. |
| Integrity | All 63 mirrored skill files matched byte for byte. The 1,024 local Markdown links, table shapes, JSON, tracked diffs and the ten affected files including untracked files passed validation. |

**Build provenance.** The first local build failed when overlapping Docusaurus builds cleared generated metadata. The subsequent shared build finished generating the site and the interview previews. Verification used `website/build` and a temporary snapshot of its rehearsal and interview pages for the deliberate mutations. The generated route was `/preprev/docs/Interview Preparation/03.03 - Short Technical Screen`. The local preview markers do not establish a published revision. Mockito also issued a Java agent warning during the passing offline run.

**Conditional checks.** The public 02.04 file on `master` still ended its exercises at D04 when checked (blob `cbaccd970142ea11a5629eebbf7589113474c7dd`). It lacked all twelve General exercise headings. No release was made. Real cross-chat recovery against published sources and native Obsidian navigation remain unverified. The local runs used synthetic sessions, Markdown and generated HTML.
