# Interview and screening · recommendations follow-up

**23 December 2026** · All six phases completed locally · [Findings A–E](<Revision Library - Interview and Screening Recommendations Review.md>) · [Previous implementation](<Revision Library - Interview and Screening Recommendations Plan.md>)

## Scope and order

Apply the latest review to the [interview rules](<../skills/practice-interview/references/core/session.md>), [checkpoint guidance](<../skills/practice-interview/references/contracts/records.md>), corresponding installed copies, [event tests](<../website/tests/interview-events.test.js>) and [library checker](<check-live-rounds.py>). Keep synthetic evidence separate from live-host claims. Preserve the three practice histories, earlier timing controls and all prior review records.

- [x] **1 · A · Cue attribution.** Reproduce mismatched turn, question and status. Hold the original checkpoint through missing, declined and contradictory replies. Confirm either outcome explicitly for this turn. Retain ordinary redactions and compatible older cues.
- [x] **2 · C · Time limits.** Check zero and two minutes at review, budget clarification, source retry, readiness and active work. Repeat through pause and transfer. Keep a smaller limit while agreement is pending, handle same-round reselection, require explicit extensions and block late reads after closure.
- [x] **3 · B · Setup pause.** Freeze source selection and readiness before the opening. Resume only by explicit request, preserve review decisions locally, recover transferred setup without assuming a task, and reverify before any invitation. Exercise opt-outs, replacement, review and stop.
- [x] **4 · D · Partner guidance.** Review the three histories in the actual notes. Detect contradictory additions to the eligibility guidance in source and rendered text. Keep test credit independent of the decision.
- [x] **5 · E · Linked timing.** Compare the calendar’s sample and full duration with the actual diagnostic change, stop and debrief. Exercise wrong timings in both reading formats. Preserve valid calendar rotations and numeric wording.
- [x] **6 · Integration.** Run the complete Node and library suites, rendered article controls, cross-phase cases, package parity, links and whitespace checks. Recheck public availability and record what still requires a release or real client.

## Verification log

**Phase 1** · The prior model accepted a conflicting cue after a reply with no usable detail. All 40 targeted checks passed after correction. Four conflict patterns each required a current-turn answer in both directions. Old wording stayed out of the new observation.

**Phase 2** · 42 targeted tests passed. The previous same-round restart returned 20 minutes after a reduction to two. The revised model honored zero and two across all 20 combinations of five update points, local or transferred history and two limits. An unconfirmed increase left the cap intact. An agreed extension took effect.

**Phase 3** · 45 targeted tests passed. Pausing before opening previously left the attempt ready. Local resume now rechecks the selected source. A transferred setup waits for confirmation and repeats the exposure check before invitation. No unrevealed key is exported. Stop, review, replacement and editor refusal passed.

**Phase 4** · Both the reversed rule and a contradictory sentence appended to the correct rule failed in the source checks. The normalized eligibility paragraph allows whitespace changes. I read the candidate and partner paths. The worked export and prior changed amount each mean review. Ordinary checkout alone leaves the conflict decision open. A new test counts separately only if independently proposed.

**Phase 5** · The previous checker accepted an early reveal, a 20-minute header and an overlong debrief. Five altered scripts now fail in source and rendered checks. The seven Q timing controls, six calendars, 23 invalid schedules and eight valid alternatives passed their expected checks. The real script remains 15 minutes with the change at minute 11.

**Phase 6** · All 74 Node tests passed with no skips. I ran a separate combined sequence with two state-only transfers. Setup paused before an invitation, the replacement waited for its source, and the limit fell from five to two minutes. A mismatched cue stayed unresolved on a decline. A further reduction to one minute invalidated the old clarification request. An explicit no-help answer on the new request produced one unassisted trace. The attempt closed at one minute and retained the editor refusal.

| Area | Evidence |
| --- | --- |
| Rendered articles | A temporary render used the website’s Markdown preprocessor, Obsidian compatibility plugin, MDX, React and interview page generator. It checked 38 public interview articles including 32 rehearsals, 174 closed panels, 81 separate reveals, 282 preview exports and all 12 local General prompt bodies. The partner contradiction and changed script timings failed in HTML. This pass used an isolated output directory while the shared site was being regenerated. It did not rebuild the full Docusaurus shell. |
| Practice materials | Five Java programs, two expected original failures, 15 deliberately altered variants, 6,000 Java and 500 Python comparisons, SQLite cases and three offline JUnit/Mockito tests passed. The existing Mockito dynamic agent warning remains. |
| Integrity | Both skill trees matched across 63 files. The link scan resolved 946 Markdown links across 61 files. The seven changed files passed whitespace and conflict-marker checks. |

## Maintenance and reproduction

The eligibility paragraph is compared as a single reviewed rule, ignoring Markdown emphasis and whitespace. If the rule changes, review the three histories and the independent-test decision before updating `PARTNER_POLICY`. Check surrounding prose manually. The time comparison reads both the published calendar and the linked diagnostic. It checks the ten-minute sample cutoff, the next-minute change, the 15-minute full script and a debrief that starts at the stop and finishes at the declared duration.

For a full-site rerun from the repository root, run the build when the shared output directory is free. Use the existing website dependencies, Java 21, Python and cached Maven artifacts.

~~~powershell
Push-Location website
npm test
npm run build
Pop-Location
python -X utf8 maintenance/check-live-rounds.py --junit --build website/build
~~~

## Conditional live checks

The [public scenarios](https://github.com/rokerzsa/preprev/blob/master/Revision%20Library/Interview%20Preparation/02.04%20-%20Interview%20Preparation%20-%20Engineering%20Practice%20Scenarios.md) on `master` still end at D04. Blob `cbaccd970142ea11a5629eebbf7589113474c7dd` lacks the twelve General exercise headings. No push or publication was performed. The following checks remain open under original action 11.5.

1. After an authorized release, confirm the served revision and all twelve task identities against the selected source before inviting a learner.
2. Across real chats, pause before opening and transfer without a task key. Confirm setup, recheck familiarity, replace, delay verification and reduce availability to zero. A late read must produce no opening. Repeat with two minutes left and verify closure at the limit.
3. In a separate synthetic handoff on a real host, use a cue that names a different turn. Decline details, then confirm the current question explicitly. Verify that only confirmed assistance is recorded. Check stale replies and silent stop.
4. In native Obsidian inspect the folded opening, first reveal, guide and return route in 03.01, 05.02, 06.01, 08.03 and 13.01. Confirm the change stays folded during the short Q sample.

The local checks use synthetic records. They do not establish live host behavior, public release status beyond the source read, or learner outcomes.
