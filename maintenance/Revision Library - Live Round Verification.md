# Live round verification

**Scope** · Local general-practice integration, implementation items 11.1–11.5. Initial check on 23 December 2026. [Coverage baseline](<Revision Library - Live Round Coverage.md>) · [Implementation plan](<Revision Library - Interview and Screening Implementation Plan.md>) · [Manual rehearsals](<../Revision Library/Interview Preparation/13.01 - Live Interview Rehearsals.md>)

**Latest checks** · See the [follow-up plan](<Revision Library - Interview and Screening Follow-up Plan.md>) and the follow-up verification at the end of this record.

## Routing decision

The existing Google and Amazon profiles already cover coding, system design and behavioral interviewing. Amazon also has machine coding, project and process-specific formats. Keep these paths intact. Java, SQL, operating systems and distributed systems are subject matter within discussions. They do not need separate employer identities or one menu choice per lesson.

The new [General practice profile](<../skills/practice-interview/references/companies/general/profile.json>) supplies six conversations without claiming an employer uses a particular format. Each supports three levels, a default time budget and two locally checked prompt identities in the [scenario source](<../Revision Library/Interview Preparation/02.04 - Interview Preparation - Engineering Practice Scenarios.md>). Source verification of published material is still required at runtime. The local checks establish prompt boundaries and identity in the preview.

| Choice | Keys | Minutes | Mode and principal evidence |
| --- | --- | ---: | --- |
| Recruiter | R01, R02 | 15 | Role-play. One owned contribution and an actual question about the role. |
| Technical discussion | T01, T02 | 30 | Case. Decision from incomplete evidence and a recovery owner. |
| Code review | V01, V02 | 15 | Case. A prioritized comment with a counterexample and verification step. |
| Live debugging | U01, U02 | 20 | Evolving task. Reproduction, candidate patch and changed condition. |
| Product architecture | F01, F02 | 30 | Case. User-visible guarantee across changing state and access. |
| Hiring manager | H01, H02 | 20 | Role-play. Who decides, what would change the decision and what to communicate. |

Resume defence uses the recruiter and project routes. Specialized troubleshooting stays with the staged incident notes or technical discussion. Combined schedules remain manual pairs of independent rounds. They do not alter Amazon process timing or infer a hiring outcome.

## Three offline walkthroughs

The following are fictional test dialogues written against the scripts. They exercise the ordering of turns and model expected observations. They are not recordings of a candidate, a remote client run or proof that a deployed interviewer conforms.

### Standalone debugging

- Interviewer presents the per-tenant delivery method and requests a reproducing input.
- Candidate says “I know this exact example.” Discard its clock and evidence. Select the alternative reservation case only after its own source check.
- Interviewer shows the predicate and asks for the failing boundary.
- Candidate says “I have no editor. With now and end both 7 it returns true, but the reservation has ended.”
- Interviewer asks “What would you change?” Candidate proposes strict comparison and checks 6, 7 and 8 aloud.
- Interviewer asks “The seat is held again. What prevents an older request confirming it?” Candidate pauses.
- On same-session resume repeat that exact question. Candidate asks for a hint. A cue about distinguishing two holds enters here. Candidate proposes an attempt ID.
- Debrief records independent boundary reasoning, help on the later identity condition and unobserved execution. Retry with a renewed lease. Do not count the discarded delivery example as a failure.

### Pair 1 · Coding followed by ownership

1. Candidate merges two sorted streams and stops after k pops. For [1,3] and [1,2] with k = 2, a supplied counterexample exposes a duplicate. The candidate changes the stop condition to output length, advances on every pop and traces [1,2]. Record the counterexample as help with testing. A different retry asks for distinct timestamp buckets.
2. Close coding. Start a fresh ownership conversation about a missed validation case. Candidate says “we fixed it.” Ask for one personally authored test. Candidate identifies a duplicate import test but has no measured customer outcome. Credit the specific test. Request evidence of impact next time. Do not transfer the coding hint to the ownership evaluation.

### Pair 2 · Design followed by an incident

1. A candidate budgets 240 shared database sessions and allows 20 replicas with pools of 20. Ask for the possible total. Candidate computes 400 and proposes 10 each, reserving 40. They have five minutes left, so discuss the trade-off and stop before a regional expansion. Record the corrected ceiling, with regional behavior unobserved.
2. Open the incident with only checkout latency and low CPU. Candidate asks for pool wait times and predicts long waits if borrowers are blocked. Reveal lock waits only after the candidate contrasts leaks with long transactions. Candidate limits admission and checks completed orders before increasing traffic. Credit the falsifiable prediction. Retry with an exhausted descriptor limit.

## Interruption and release checks

| Situation | Expected behavior | Verification method |
| --- | --- | --- |
| Prior exposure, hint, no IDE, abbreviated time | Replace or mark review, identify earliest help, distinguish trace from execution, keep the current decision | Dialogue walkthroughs above |
| Change round during a question | Close the current attempt and keep only applicable preferences. Ask for new readiness after verification. | Read [session controls](<../skills/practice-interview/references/core/session.md>) and walk from code review to manager. Do not reuse the code as evidence of leadership. |
| Missing, stale, clipped or preview source | Keep choices and pause without a timer or substitute answer. On recovery retain the original source identity. | [Source policy](<../skills/practice-interview/references/core/source-policy.md>) and bounded-reader tests |
| Pause and resume | Restore the last unanswered question with no future probe or workspace launch | Six profile-specific JSON round trips and malformed open-question rejection in [practice tests](<../website/tests/practice-interview.test.js>) |
| Source text changes | Reject unexpected prompt drift, duplicate headings and incomplete export boundaries | [Export tests](<../website/tests/interview-pages.test.js>) check 53 existing pinned prompts plus 12 new ones |
| Installed copy differs | Both packages must resolve identical resources | Compare `skills/practice-interview` and `.agents/skills/practice-interview` recursively. Run client installation tests for the portable copy. |

## Repeating the checks

Run `python maintenance/check-live-rounds.py --build website/build` from the repository root. Omit the last two arguments for a source-only run including Java and SQLite. The checker executes the three named example blocks in a temporary directory. It does not run candidate work.

### Initial local results on 23 December 2026

- Node 24.13.0, 26 of 26 tests passed. Both skill copies matched across 63 files. The prompt isolation test initially flagged a phrase resembling a solution heading. Rewording the exercise resolved the issue without weakening the test.
- All three Java 21 examples ran. The deliberately defective tenant check failed as expected, then its repaired version passed. The concurrency fixture forced the lost update. The two SQL blocks passed on SQLite 3.37.2. No live PostgreSQL, broker or provider was used.
- After the first successful build, an unrelated unregistered SQL planning directory appeared under the vault. A second in-place build stopped at course registration. The final production build used a temporary copy of the 13 registered course directories, site sources and skill, with the existing dependencies. It generated 282 interview pages. The verified preview was restored to `website/build`. The subsequent in-place build is documented below.
- All 25 new notes rendered and all expected exercise panels were closed. Each of the 12 new neutral prompts had a complete envelope. The existing DSA references to missing archive notes produced plain-text fallback warnings. No new broken link or anchor errors were reported.

From `website`, run `npm test` with Node 24 and the installed dependencies. Run `npm run build` with all intended courses registered. Check the six new pairs in the neutral export and verify that candidate prompts exclude the next question and worked answer. A locally generated preview is deliberately unsuitable as a live online source.

Do not publish or contact candidates as part of these checks. After an authorized release, the remaining live check is to start one general round with a supported online reader, confirm the matching master revision, pause and resume. Until then use the manual routes locally.

## Improvement verification · 23 December 2026

[Improvement checklist](<Revision Library - Interview and Screening Improvement Plan.md>) · [Per-item evidence](<Revision Library - Interview and Screening Implementation Plan.md>) · [Original findings](<Revision Library - Interview and Screening Phase Review.md>)

### Repeat from the repository root

Use Node 24 with the site's installed dependencies, Python 3.10 or newer and a Java 21 JDK. The optional `--junit` flag uses Maven offline with the plugins and dependencies in [the fixture POM](<live-round-tests.xml>) already cached. Omit the flag on an unprepared machine and report those three cases as untested. The checker executes repository examples only. Run it on trusted source.

~~~powershell
Push-Location website
npm test
npm run build
Pop-Location
python -X utf8 maintenance/check-live-rounds.py --junit --build website/build
git diff --check
~~~

| Check | Observed outcome | Limit |
| --- | --- | --- |
| Full build | The ordinary command built the current checkout in place. 13 registered courses, 37 public interview notes including 31 rehearsal pages, 282 neutral interview exports. SQL authoring files and private 02.02 remained outside public routes. | Five warnings in existing DSA notes refer to absent Audit Index, Audit Summary and Repair Plan or 07 Broader DSA Coverage. Those references become plain text. |
| Independent reading | The [checker](<check-live-rounds.py>) checks Markdown reveal boundaries and parses rendered article text with summary labels visible. It requires the selected question, change and answer in separate closed panels. It compares the single exported paragraph with the corresponding source for each of the 12 new keys. | This checks generated HTML and source. No native Obsidian session, browser interaction study or human learning outcome was measured. |
| Reproducible examples | Corretto 21.0.5, Python 3.10.8 and SQLite 3.37.2. Five Java programs passed after the expected tenant and permit failures. [Java comparison](<CodingComparison.java>) ran 6,000 cases. Python ran 500 comparisons. Three JUnit Jupiter/Mockito cases passed. | Mockito issued a dynamic agent warning. The loan compatibility check replays an integer operation. No JSON adapter, real database server, broker, payment provider or throughput test ran. |
| Selection and recovery | Node 24.13.0 passed 31 tests. [Semantic checks](<../website/tests/recovery-checks.js>) resolve company, level, role, round, format, focus, stage, observations and key membership. [Fixtures](<../website/tests/general-recovery.test.js>) cover 57 combinations across General, Google and Amazon. The skill directories match byte for byte. | Checks use trusted local registries and synthetic source results. These are authoring tests. A client follows the [session instructions](<../skills/practice-interview/references/core/session.md>) independently. |

### Reader and recovery walkthroughs

- **Independent opening.** In 03.04 choose only the order-history prompt, ask for the two-tenant dataset and close on parent counts and query evidence. The check expects 9 and 8 followed by 7. Returning three copies of 9 fails. In 03.01 the closing decision instead concerns P7 while lookup is unavailable.
- **Assisted retry.** In 04.02 a candidate who saw the first prefix-count trace before solving the changed case has received help. For three zeroes the earlier counts 1, 2 and 3 total six. Record the hint, then use a different decision for independent evidence. These are scripted checks, with no learner score.
- **Invalid checkpoints.** Starting from the same paused recruiter record, change only R01 to U01, only introduction to testing, then only the round to product-architecture. Each fails semantic validation. A null open question fails structural validation. A valid record proceeds to source verification. A valid shape alone never authorizes presentation.
- **Interruption.** In the repair fixture U01 is familiar. U02 replaces it. A trace of 4 and 6 is independent. Trying equality after a hint is assisted at diagnosis. Preserve the exact repair question, five minutes remaining and the declined editor through JSON transfer. Missing or unverifiable source data leaves the task paused. Changed or unknown revision requires confirmation after rereading. Closing prevents advancement. A manager attempt starts with no inherited observations.

### Publication and client checks

The read-only check of [the public scenario note](https://github.com/rokerzsa/preprev/blob/master/Revision%20Library/Interview%20Preparation/02.04%20-%20Interview%20Preparation%20-%20Engineering%20Practice%20Scenarios.md) on 23 December returned file blob `cbaccd970142ea11a5629eebbf7589113474c7dd`. Its last exercise was D04. None of the 12 General headings were present. The local export carries `master preview`, which cannot satisfy the published-source requirement. No push, release or candidate contact took place.

After a separately authorized release, use a supported client with synthetic details. Verify the matching public revision and prompt boundaries first. Stop before an invitation on failure. Run a familiar case, ask for a replacement, decline the editor, request a hint and shorten the remaining time. Pause mid-question and attempt recovery in a new chat. Record the actual response to each invalid fixture, a missing source and a changed revision. Confirm the exact last question, no auto-open, attribution of the hint and a clean round switch. Stop without feedback and check that no further assessment is offered. Record client, date, revision and observations before marking 11.5 end-to-end verified. Separately inspect the closed panels in Obsidian reading mode when that client is available.

## Follow-up verification · 23 December 2026

[Follow-up implementation plan](<Revision Library - Interview and Screening Follow-up Plan.md>) · [Second review](<Revision Library - Interview and Screening Improvement Review.md>) · [Automated checks](<check-live-rounds.py>)

This section supersedes the earlier local results for changed exercises. Both reviews remain historical snapshots. Use the same PowerShell commands under “Repeat from the repository root” above. The mutation checks change the extracted code only in a temporary directory and require a matching assertion. A compilation error or timeout is a failed verification run.

### Final local results

- All 38 Node tests passed. The ordinary in-place production build completed. Five warnings refer to the same missing DSA archive references as before. No draft course was registered. The SQL directory now includes reader material. The two registry fixtures verify that the five authoring briefs stay excluded when registration changes.
- The checker verified 682 local links across 45 files, 63 matching files per skill copy, 31 rehearsal pages, 158 closed panels, 75 distinct reveal markers and all 12 General prompt bodies. Five complete folded programs were matched against the source after whitespace normalization. All 282 neutral exports were marked preview. The check reads generated HTML, with no inference about native rendering.
- Five normal Java runs, two original failure modes, five temporary changes, 6,000 Java comparisons, 500 Python comparisons, SQLite checks, six schedules and three JUnit/Mockito cases passed. Mockito reported the existing dynamic agent warning. As a repeatability check, the three changed Java programs were also compiled once and each run ten times in separate JVMs. All 30 runs passed.

### Repeat the counterexamples

| Review probe | Current evidence |
| --- | --- |
| Every wait gets the full budget | The same gather loop takes a clock and a wait operation. It records 10 then 3. Replacing the remainder with the original budget fails with `budget reset`. |
| Hard-code a slow wait of 10 | The timed read checks the supplied three milliseconds before the real wait. Passing 10 fails with `wrong slow wait`. A latch distinguishes cancellation from actual termination. |
| Suppress B while A is pending | Both arrival orders, duplicates, an unrelated event and four racing callbacks are exercised. The altered version fails with `lost prerequisite`. |
| Ignore FIFO at any depth or only at depth three | Both variants fail with `FIFO assignment`. A separate arrival list supplies the expected order and loan results after each of 2,000 operations. The first six reach the previously missed branch. |
| Release the wrong assignment | The barrier starts two valid returns. A and B receive loans 3 and 4, C remains queued and both replays fail. Wrong or ambiguous decoded fields cannot release the new loans. |
| Lose a tied row on page two | With three rows at time 8 and two statuses, tuple continuation returns 1 and 4. Time alone returns 4. The complete ID order is 3, 2, 1, 4. The other tenant is excluded. |

The capacity demonstration uses a shared two-worker executor with a virtual thread factory and a single pending position. It rejects overload and checks remaining permits while a slow operation continues. The seven elapsed units are controlled input to the wait path. Real wall time is used for the separate timed read and safety limits. These examples do not measure production latency.

### Check decisions and transitions

- **Independent practice.** From checkout, the report screen is related review. Count the parameter conflict only if new. From the worked export, the missing report is review. From dispatch, the courier decision is review. The replacement transfer distinguishes an intact file from a mixed result even when both versions have equal length. The solo API checks, partner questions and reference programs have individual reveals.
- **Recovery.** [Profile checks](<../website/tests/recovery-checks.js>) and [regressions](<../website/tests/general-recovery.test.js>) require trusted catalog membership from inspection through restore. A verified exercise with no independent task match stays paused. The trial goes from A to B, pauses twice on B and requires confirmation at C. Work-style observations must reference presented IDs. All original recruiter contradictions are rejected.
- **Offline events.** [Replay tests](<../website/tests/interview-events.test.js>) drive source failure and retry, replacement, editor decline, a single hint, shortened time, pause, unavailable data, recovery, switch and stop. Unexpected output, scoring while paused, inherited observations and feedback after stop fail the replay. The event model uses the tool policy and restore helper. A live interviewer may still behave differently.
- **Clocks.** The checker expands the six calendars, compares component sums with the main rows, checks the final weeks and counts C and S in the long route. The 40-minute design split protects seven minutes for the second instance. The paired hour gives 35 minutes of interviews, ten of feedback and 15 of review. The day-before route keeps a five-minute close inside the interview.

### External release boundary

A fresh read of [the public scenario file](https://github.com/rokerzsa/preprev/blob/master/Revision%20Library/Interview%20Preparation/02.04%20-%20Interview%20Preparation%20-%20Engineering%20Practice%20Scenarios.md) returned blob `cbaccd970142ea11a5629eebbf7589113474c7dd` ending at D04. No General heading was present. Local previews cannot supply verified online questions. No push, publication, client interview or candidate contact was performed.

After a separately authorized publication, repeat the real-client script above, including a second pause at the same confirmed revision, a contract mismatch and a changed source. Record the observed response and exact revision. In native Obsidian check cold load, one panel, a link to the guide and return on 04.02, 06.01 and 08.03. Check the separate 13.01 prompt panels and a folded code sample too. These external observations remain open.
