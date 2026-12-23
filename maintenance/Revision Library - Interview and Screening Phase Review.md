# Interview and screening implementation review

**Reviewed 23 December 2026** · Local working tree based on `326e338` · [Implementation plan](<Revision Library - Interview and Screening Implementation Plan.md>) · [Original round inventory](<Revision Library - Live Round Coverage.md>) · [Implementation verification](<Revision Library - Live Round Verification.md>)

## Decision

**The material is usable for guided rehearsal. The blanket claim that all 56 core items are complete is too strong.** The strongest parts are the Java baseline examples, resume evidence checks, the narrowly scoped live repair, and the two perspectives on a feed. The biggest remaining risk is mistaking a discussion prompt or a successful build for proof that a learner can answer independently and adapt.

| Finding across phases 1–11 | Items | Interpretation |
| --- | ---: | --- |
| Delivered | 37 | The planned activity is available in a new or linked existing resource. Minor improvements may remain. |
| Partial | 18 | A useful start exists but at least one promised behavior, example, guidance element or scope check is missing. |
| Verification pending | 1 | The integration exists, but the test evidence cannot establish the promised interaction. |
| Total | 56 | One judgment per plan item. These counts measure implementation against the agreed plan, not learner readiness. |

Phase 12 has five conditional extensions. None is counted as a failed core item. Preserve the interview-first focus. A new assessment engine or a larger question bank would not resolve the issues below.

**First repair.** Make a genuine cold start possible. Then add concrete follow-ups to existing coding, concurrency and review cases. Run the same exercise with a facilitator who did not write the answer. Before publishing, resolve the separate course registration failure and check that the new interviewer can load a verified public source.

## Priority findings and retests

### High · The current checkout cannot reproduce the site build

**Evidence.** Running the actual [sidebar builder](<../website/src/course-sidebar.js>) against the current vault and its public-note selection reproduced `SQL and PostgreSQL Engineering (register in courses.json)`. The folder is a separate planning edition. It is absent from [the course registry](<../website/src/courses.json>). The previous successful production build used a copy of the registered courses. All 282 saved neutral HTML pages matched a fresh in-memory preview export in this review.

**Effect.** A correct preview and a blocked source checkout can coexist. The blocker is independent of the teaching quality of the interview notes. This review did not move, register or exclude anyone's draft.

**Retest.** Resolve the draft's publication intent with its owner. Register it only when intended for readers, or apply an explicit authoring-only policy consistently to the sidebar and public-note discovery. Run the normal build against the intended full checkout without filtering a temporary copy. Verify the hub, the mixed rehearsal links, the 12 general prompts and the existing company menus.

### High · Closed panels do not guarantee an uncued attempt

**Evidence.** I parsed rendered article content with all details panels excluded. In [03.03](<../Revision Library/Interview Preparation/03.03 - Short Technical Screen.md>), lines 21–30, the visible retry table names the commit boundary and suggests moving the transaction to a proxied collaborator. [06.01](<../Revision Library/Interview Preparation/06.01 - Live Coding Choices.md>), lines 5–37, asks a solo reader to close the other problems, yet the A, B and C openings are ordinary visible paragraphs. [04.02](<../Revision Library/Interview Preparation/04.02 - Five Revision Sessions.md>), lines 5–16, asks for a comparison before seeing its trace, but the same reveal contains both. [07.01](<../Revision Library/Interview Preparation/07.01 - Follow a Java Request.md>), lines 15–27, places several answers alongside their questions.

**Effect.** A self-guided learner can see a cue or the next question without opening a solution. Seeing a second title alone is not equivalent to reading its solution, but it prevents an honest claim that every supplied opening was unseen. Guided revision is still useful.

**Retest.** Hide diagnostic routing and named remedies behind a post-attempt reveal. Separate the three coding openings and the 15-minute comparison input from its trace. Test visible article text, the expanded question view and the after-attempt view separately. Check both Obsidian reading mode and the website. A facilitator should be able to send just one opening without copying around other questions.

### High · Practice depth falls away when a requirement changes

**Evidence.** The Java baselines in [06.02](<../Revision Library/Interview Preparation/06.02 - Coding Decisions and Checks.md>) passed independent comparisons. The changed versions are mostly prose. The task processor, scheduler, cache and fan-out in [07.02](<../Revision Library/Interview Preparation/07.02 - Concurrent Operations.md>), lines 94–101, each receive a decision and a challenge. The eight LLD variations and six pairing follow-ups in [09.01](<../Revision Library/Interview Preparation/09.01 - Live Object Design and Repair.md>), lines 51 onward, mainly have brief expected observations. One detailed review diff and one runnable repair do not establish breadth across those cases.

**Retest with three short live tasks.** These are suggested checks on the original plan, not new take-home assignments.

| Change | Input to hand the candidate | What the facilitator must be able to check |
| --- | --- | --- |
| Threshold crossing after idle time | One account, ordered seconds 0, 1, 2, 10, 11. Width 2 inclusive, threshold 2. | Emit only at 1 and 11. Require the changed code or an exact state trace. Ask whether repeated timestamps change the answer. |
| Duplicate prerequisite completion | Job J needs A and B. Deliver A, A, B, B. | No release on the second A. Launch once after the first B. A plain decrement to zero is insufficient. |
| Resource cleanup under failure | Hand the candidate a diff that acquires one permit, calls a failing dependency and releases only on success. | Reproduce the missing permit, repair the exceptional path and prove that failed acquisition cannot create an extra permit. |

### High · Checkpoint structure passes tests that cannot establish correct recovery

**Evidence.** The new [checkpoint test](<../website/tests/practice-interview.test.js>) serializes a constructed paused record, validates it and checks rejection of a null open question. I passed three inconsistent variations of a valid General recruiter record through the same [v2 schema](<../skills/practice-interview/references/contracts/v2.schema.json>). Each was accepted individually.

| Changed field | Schema result | Required semantic behavior |
| --- | --- | --- |
| Recovery source changed from R01 to U01 | Accepted | Reject a debugging source in a recruiter interview. |
| Stage changed from introduction to testing | Accepted | Reject a stage absent from the recruiter format. |
| Round changed to product-architecture while format stayed recruiter | Accepted | Resolve round and format together and reject the mismatch. |
| Open question set to null while paused on a presented task | Rejected | Preserve this negative control. |

[Recovery rules](<../skills/practice-interview/references/core/session.md>) already require contextual validation. The probe shows a test gap, not proof that a real client will accept these records. Similarly, [the prompt source policy](<../skills/practice-interview/references/core/source-policy.md>) rejects previews deliberately. A preview cannot demonstrate public retrieval or cross-chat recovery.

**Retest.** Add a profile-aware fixture check for stage, key, focus and round compatibility. Exercise one valid and three invalid records through the recovery instructions. Record whether the client waits, preserves the open question, declines to advance during a pause, handles a missing source and keeps setup choices on retry. Run after authorized publication with synthetic data. Do not use a private candidate transcript as a test fixture.

### Medium · Familiar exercises can look like fresh transfer

The checkout screen and short report diagnostic both test an instance-local count, a same-object transaction call and an uncertain reply. The paired duplicate-delivery and reservation tasks overlap the U01/U02 skill prompts. The order-history diff overlaps V01. Choosing a different key or changing the setting does not guarantee a new reasoning problem. In [03.02](<../Revision Library/Interview Preparation/03.02 - Java Screen Interviewer Guide.md>) the persistence alternative is defined for the partner while the solo script continues to present a payment incident.

**Retest.** Mark each manual and online equivalent as the same practice family. Ask about exposure, keep review credit and choose a genuinely different operation for an independent retry. Give the persistence variant its own opening or an explicit instruction for the partner to replace the visible questions. Close the read branch on completeness and query evidence, not a payment outcome.

### Medium · Some assumptions need a measurable challenge

- **Feed freshness.** [10.01](<../Revision Library/Interview Preparation/10.01 - Design One Feed Two Ways.md>) uses a five-second normal display target in the product lens and a 20-second polling example in the infrastructure lens. The lenses are separate. If carrying the same target across them, an event just after a poll can wait nearly 20 seconds before processing. Five-second polling alone would require 400,000 polls/s for two million connections and leave no processing margin. Ask the candidate to reconcile the target, polling, push and fallback cost.
- **Deadlines.** In [07.02](<../Revision Library/Interview Preparation/07.02 - Concurrent Operations.md>) the zero-budget test exercises immediate expiry. It does not show that a second slow task receives only the remaining budget or that a running dependency stops. Add a coordinated test with one completed task and one blocked task, observe cancellation and distinguish waiting time from underlying work.
- **Experience.** [05.02](<../Revision Library/Interview Preparation/05.02 - Project and Leadership Conversations.md>) halves engineering time. The phase exit explicitly asks for a deadline change. Move Friday to Wednesday while keeping staffing fixed. Ask which commitment changes, who agrees and what the candidate would tell the customer.
- **Scope of foundational learning.** The four CS pages are useful screen refreshers. Several mechanisms have only a paragraph. An independent learner should get a first-principles route, one worked sketch and a new question before a route is described as a full beginner course. Reuse existing Linux, SQL and service lessons first.

## Item-by-item review

Each phase links to the principal evidence. Item numbers match the plan. The exit line is a separate judgment about the rehearsal, so passing one scenario does not automatically complete every supporting task.

### 1 · Screening routes

[03.01 · Java Backend Live Screen](<../Revision Library/Interview Preparation/03.01 - Java Backend Live Screen.md>) · [03.02 · Java Screen Interviewer Guide](<../Revision Library/Interview Preparation/03.02 - Java Screen Interviewer Guide.md>) · [03.03 · Short Technical Screen](<../Revision Library/Interview Preparation/03.03 - Short Technical Screen.md>)

| Item | Status | Evidence and remaining work |
| --- | --- | --- |
| 1.1 | Delivered | The coverage review maps 18 activities, budgets, probes, debriefs, skill support and exact pilot IDs. The six ready, ten assemble and two build classifications describe the original baseline. |
| 1.2 | Delivered | The hub gives clear outputs and clocks for nine rows covering more than nine activities. Improve discoverability by promoting 05.01, 05.02, 06.01, 09.01 and 10.01 alongside the older destinations. |
| 1.3 | Partial | 03.01 and 03.02 provide a credible checkout trace. The alternate persistence path only exists in the guide. The candidate still sees the checkout facts and time panels. Give readers an explicit handoff or independent alternate card. |
| 1.4 | Partial | 03.03 has a usable 15-minute clock, conditional retry and learning links. The final table displays the proxy correction and outcome categories before the attempt is finished. Hide them until the debrief. |

**Exit check** · Partial. Both core scripts can be followed. The answer-free first view needs correction.

### 2 · Learning and retention

[04.01 · Review an Interview Attempt](<../Revision Library/Interview Preparation/04.01 - Review an Interview Attempt.md>) · [04.02 · Five Revision Sessions](<../Revision Library/Interview Preparation/04.02 - Five Revision Sessions.md>)

| Item | Status | Evidence and remaining work |
| --- | --- | --- |
| 2.1 | Delivered | 04.01 captures timing, exposure, first help, evidence, execution, mistake and next action with clear privacy boundaries. |
| 2.2 | Delivered | Four step labels distinguish help, unobserved work and independent evidence. The optional topic ladder requires dated observations. |
| 2.3 | Partial | Five subjects and four durations are present. The five- and fifteen-minute material shares a reveal. The guided prompts often announce a technique. Separate the comparison task from its trace to preserve recall. |
| 2.4 | Delivered | A usable manual queue and an adaptive retry rule are present. Intervals are optional and remembered answers remain review. |
| 2.5 | Partial | The fictional week ends with a new lease question and instructions to require a version check. It never records a successful independent answer, changed evidence or subsequent date. Show the stale event being rejected and the next scheduled review. |

**Exit check** · Partial. The recording workflow works. The example stops just short of demonstrating independent transfer.

### 3 · Recruiter, resume and leadership

[05.01 · Recruiter and Resume Screens](<../Revision Library/Interview Preparation/05.01 - Recruiter and Resume Screens.md>) · [05.02 · Project and Leadership Conversations](<../Revision Library/Interview Preparation/05.02 - Project and Leadership Conversations.md>)

| Item | Status | Evidence and remaining work |
| --- | --- | --- |
| 3.1 | Delivered | The recruiter call covers role fit, motivation, logistics, transitions and tools. The vague and specific introductions give the learner a useful comparison. |
| 3.2 | Delivered | The existing private worksheets plus the two new metric challenges cover attribution, uncertainty and alternative explanations. Cross-link one PROJECT item at the moment a resume claim is challenged. |
| 3.3 | Delivered | The export example keeps ownership and measurements consistent at two, ten and thirty minutes. It includes a diagram, rejected alternative, rollout and a counterfactual. |
| 3.4 | Delivered | The retrieval table, OWN follow-ups, private stories and Amazon principles cover conflict, mentoring, inclusion and accountability. Avoid using the fictional example as personal evidence. |
| 3.5 | Delivered | The manager case tests prioritization, scope, cost and handoff. Existing manager questions 3–4 cover delayed dependencies and team standards. Add a changed delivery date to the same case for the exit rehearsal. |

**Exit check** · Content delivered. The script changes staffing while leaving Friday fixed. The specific deadline-change rehearsal is unverified.

### 4 · Live coding and transfer

[06.01 · Live Coding Choices](<../Revision Library/Interview Preparation/06.01 - Live Coding Choices.md>) · [06.02 · Coding Decisions and Checks](<../Revision Library/Interview Preparation/06.02 - Coding Decisions and Checks.md>)

| Item | Status | Evidence and remaining work |
| --- | --- | --- |
| 4.1 | Partial | The map covers eight decisions and the review counts 23 registered coding keys. There is no traceable audit of all 36 groups, transfer notes and skill families against gaps in ambiguity or changing constraints. Add a decision map with reuse and deferral reasons. |
| 4.2 | Partial | Mixed patterns have good destinations. The dictionary, reverse connectivity and weighted interval changes are mostly instructions or links. Give a concrete new input, expected output and a failing shortcut for the changed contracts. |
| 4.3 | Delivered | Events, dependency scheduling and merging activity streams have neutral openings, facts on request, changing assumptions and working baseline solutions. |
| 4.4 | Partial | Four small API contracts have useful design explanations. The follow-on list rarely says what is already covered or links the DSA and LLD versions. Connect LRU with LLD-018 and identify which queued ideas genuinely change the invariant. |
| 4.5 | Partial | The two clocks and plain-editor option work. Follow-ups are described in prose. The 45-minute route needs changed code or checkable traces, including the bounded-worker change, and a debrief separating discussed from implemented work. |

**Exit check** · Partial. Baselines passed independent checks. Follow-up implementation and coverage evidence are thinner than the plan.

### 5 · Java and production

[07.01 · Follow a Java Request](<../Revision Library/Interview Preparation/07.01 - Follow a Java Request.md>) · [07.02 · Concurrent Operations](<../Revision Library/Interview Preparation/07.02 - Concurrent Operations.md>)

| Item | Status | Evidence and remaining work |
| --- | --- | --- |
| 5.1 | Delivered | The end-to-end path distinguishes request and connection ownership, flush, commit, relay and notification. It carries a retry through a lost HTTP reply. |
| 5.2 | Partial | The cards cover all main mechanisms but often present the question and conclusion together. Some cards give a principle without a concrete input and predicted result. Add observable outcomes for propagation, detached serialization and pool contention. |
| 5.3 | Delivered | The shared-state lessons and discussion connect publication, atomicity, locking, cancellation and liveness to actual decisions. |
| 5.4 | Partial | The counter, queue, permit and aggregation demonstrations run. The task processor, scheduler, concurrent cache and bounded fan-out are one-row challenges. Add implementation attempts with checks for duplicate completion, expiry during load, saturation and cancellation. |
| 5.5 | Partial | The three incidents provide credible observations, hypotheses and mitigation. They summarize stacks and profiles instead of supplying short artifacts to interpret. Provide a labeled synthetic thread sample, heap retention chain and trace with competing explanations. |

**Exit check** · The basic exit scenario works. The later implementation drills and evidence-reading examples are incomplete.

### 6 · Computer science fundamentals

[08.01 · Why More Workers Can Be Slower](<../Revision Library/Interview Preparation/08.01 - Why More Workers Can Be Slower.md>) · [08.02 · Browser to Service](<../Revision Library/Interview Preparation/08.02 - Browser to Service.md>) · [08.03 · Database Decisions](<../Revision Library/Interview Preparation/08.03 - Database Decisions.md>) · [08.04 · Storage and Recovery](<../Revision Library/Interview Preparation/08.04 - Storage and Recovery.md>)

| Item | Status | Evidence and remaining work |
| --- | --- | --- |
| 6.1 | Delivered | The CPU, memory, lock and descriptor cases distinguish several causes of flat throughput. The four-core arithmetic is sound. The OS page is a compact screening route. |
| 6.2 | Delivered | The network route distinguishes DNS, transport, TLS, reuse and response loss. The conditional cold and warm totals are 120 and 35 ms. |
| 6.3 | Delivered | The SQL example makes ties and state filtering visible. Both blocks ran. The sequential stock updates are explicitly scoped, with a separate PostgreSQL discussion. |
| 6.4 | Delivered | The WAL and replica history, LSM costs, storage choices and rollback boundary make a usable storage discussion. Keep durability assumptions visible. |
| 6.5 | Partial | The 460 ms commit and 530 ms response timeline is correct. Add a mechanism sketch and a 90-second answer check for each subject. A short response followed by a changed scenario should be possible without reading the answer first. |

**Exit check** · Partial evidence. Useful revision routes exist. The per-subject timed explanation and diagram checks are not recorded.

### 7 · LLD, testing and live repair

[09.01 · Live Object Design and Repair](<../Revision Library/Interview Preparation/09.01 - Live Object Design and Repair.md>) · [09.02 · Seat and Repair Checks](<../Revision Library/Interview Preparation/09.02 - Seat and Repair Checks.md>)

| Item | Status | Evidence and remaining work |
| --- | --- | --- |
| 7.1 | Delivered | A bounded seat operation has a timed exercise, public behavior, design-only option, expiry rules and a working Java example. |
| 7.2 | Partial | Eight useful variants are listed. Most provide a single expected observation without staged clarification, a change after implementation or a test fixture. Expand a lending or retry case first. |
| 7.3 | Partial | The fake clock and duplicate key checks are concrete. JUnit, Mockito, Testcontainers, contracts, generated sequences and load testing remain mostly suggested exercises. Add one deterministic real test example for each relevant kind or document why a given case does not need it. |
| 7.4 | Partial | The order-history diff is a strong case. Transaction boundaries and cleanup are prompt fragments elsewhere. The cache review exists as V02 but lacks equivalent local review guidance. Add two standalone diffs and precise review criteria. |
| 7.5 | Delivered | The tenant repair supports a live reproduction, candidate edit, concurrent callers and a restart question. The remaining symptoms give a useful rotation. |
| 7.6 | Delivered | The local Java command reproduces the named failure before the fix and passes afterward. The in-memory limitations are clear. |

**Exit check** · Core exit check met. One good end-to-end exercise does not cover the planned breadth of the supporting items.

### 8 · System and product design

[10.01 · Design One Feed Two Ways](<../Revision Library/Interview Preparation/10.01 - Design One Feed Two Ways.md>) · [10.02 · Design Interruptions](<../Revision Library/Interview Preparation/10.02 - Design Interruptions.md>)

| Item | Status | Evidence and remaining work |
| --- | --- | --- |
| 8.1 | Delivered | The short and long clocks, verbal fallback and sketch expectations are explicit. The 45-minute timing adds up. |
| 8.2 | Delivered | The feed exercise explains per-device progress, visibility, fan-out and replay with two worked diagrams and credible alternatives. Make the boundary between independent lenses explicit when switching assumptions. |
| 8.3 | Delivered | Ledger, dispatch and collaborative editing extend existing HLD questions with different decisions about reconciliation, authority and concurrent edits. |
| 8.4 | Delivered | The transfer table maps the remaining families to existing cases and changes. Link specific platform designs for release control and feature flags when expanding those rows. |
| 8.5 | Delivered | Interruptions cover load, cost, geography, migration and failures, with named measurements and a no-diagram option. Include a freshness check if the two feed perspectives are combined. |

**Exit check** · Substantially met for separate lenses. A combined rehearsal needs an explicit freshness check.

### 9 · Distributed and secure engineering

[11.01 · Distributed Decisions Under Failure](<../Revision Library/Interview Preparation/11.01 - Distributed Decisions Under Failure.md>) · [11.02 · Booking Across Boundaries](<../Revision Library/Interview Preparation/11.02 - Booking Across Boundaries.md>)

| Item | Status | Evidence and remaining work |
| --- | --- | --- |
| 9.1 | Delivered | The four histories add a majority election, stale read, causal merge and fencing discussion. A snapshot and membership change are described more briefly than the election. |
| 9.2 | Delivered | The pipeline distinguishes the source write, broker replay and view update. Window corrections and the backlog arithmetic are sound. |
| 9.3 | Delivered | The booking trust boundaries, authorization tests and retention discussion offer defensible interview prompts. No operational security testing was part of this review. |
| 9.4 | Delivered | The normal capture and late callback use consistent seat and hold identities. The atomic seat decision, callback identity and compensation owner remain separate. |
| 9.5 | Partial | The transfer rows cover all named families and include a genuinely different AI example. Most ask for an owner, test and recovery path without showing how to evaluate a response. Work one non-booking scenario through all three and provide a second unseen version. |

**Exit check** · Core booking exit check met. Cross-domain evaluation still depends on facilitator expertise.

### 10 · Level, company and time routes

[12.01 · Select a Role and Level](<../Revision Library/Interview Preparation/12.01 - Select a Role and Level.md>) · [12.02 · Company Preparation Routes](<../Revision Library/Interview Preparation/12.02 - Company Preparation Routes.md>) · [12.03 · Plan by Time Available](<../Revision Library/Interview Preparation/12.03 - Plan by Time Available.md>)

| Item | Status | Evidence and remaining work |
| --- | --- | --- |
| 10.1 | Delivered | Three levels use the same coding, design and project settings without assuming employer equivalence. |
| 10.2 | Delivered | All planned roles have a prerequisite, an immediate task and optional depth. Python candidates would benefit from one checked non-Java answer. |
| 10.3 | Delivered | Ten company entries distinguish preparation choices from evidence. Google and Amazon keep the existing profiles. Meta correctly discloses an unavailable source. |
| 10.4 | Delivered | Twelve company-source URLs were rechecked. Eleven returned content. Keep dates, role limits and the Meta caveat. Role listings and employee accounts cannot establish complete interview sequences. |
| 10.5 | Partial | All six horizons exist. The longer plans give broad time blocks with one optional activity and one stop condition per horizon. The requested per-session choices are missing outside the sample week. The unspecified-interview route refers to a diagnostic without a direct link. |
| 10.6 | Delivered | The general week totals 600 minutes. Reallocating an hour for an imminent recruiter conversation also adds up. |

**Exit check** · The three entry scenarios are usable. Longer routes require the learner to construct much of the schedule.

### 11 · Mixed mocks and skill integration

[13.01 · Live Interview Rehearsals](<../Revision Library/Interview Preparation/13.01 - Live Interview Rehearsals.md>) · [02.03 · Interview Preparation - Practice Interview Skill](<../Revision Library/Interview Preparation/02.03 - Interview Preparation - Practice Interview Skill.md>) · [02.04 · Interview Preparation - Engineering Practice Scenarios](<../Revision Library/Interview Preparation/02.04 - Interview Preparation - Engineering Practice Scenarios.md>)

| Item | Status | Evidence and remaining work |
| --- | --- | --- |
| 11.1 | Delivered | The baseline and verification records identify existing profiles, missing formats, timing, sources and appropriate manual routes. |
| 11.2 | Partial | The six scripts are usable. The paired debugging exercise is well bounded. The new shared guides do not define distinct facts, correctness checks and plausible alternative answers for each of the two keys. The manual product case duplicates F01, which limits fresh practice. |
| 11.3 | Delivered | Three independent schedules pair coding and ownership, project and discussion, and design and production. The fictional transcripts keep debriefs separate. |
| 11.4 | Delivered | Both skill copies, registries, guides, playbooks, documentation, prompt pins and tests were extended together. New prompts are available locally for manual work. Production verification is still contingent on publication. |
| 11.5 | Verification pending | The 26 tests, written scripts and transcript examples establish local structure and intended behavior. They do not run a client across prior exposure, hint attribution, shortened time, switching and cross-chat resume. The schema-only checkpoint probe below demonstrates the remaining gap. |

**Exit check** · Partially verified. The walkthroughs are explicitly synthetic. A verified live client run is still outstanding.

### 12 · Conditional extensions

| Item | Disposition | Review |
| --- | --- | --- |
| 12.1 AI-assisted work | Conditional | An unaided diff is available. An actual assisted comparison is appropriate only when expressly allowed for the session. |
| 12.2 ML specialization | Conditional | Retrieval and agent scenarios cover application engineering. Do not count those as a full ML training, evaluation or serving track. |
| 12.3 Dashboard | Deferred | The private Markdown queue meets the current requirement. Collect evidence of repeated friction before building a UI. |
| 12.4 Additional online assessments | Deferred | The existing Amazon paths remain available. No new assessment requirement was supplied. |
| 12.5 Long project or take-home | Deferred | Live pairing and one small executable repair meet the stated preference. A full repository is unnecessary for the present target. |

**Exit check** · The plan records all five decisions. None requires implementation merely to increase the completion count.

## Verification record

| Check performed during this review | Observed result | Limit |
| --- | --- | --- |
| Read the plan, original coverage review, new routes, linked examples, tests and both profile paths | 56 checked work items across phases 1–11 and five conditional entries. All 25 new notes are present. | This is a review of the working tree, including untracked files. Checking out the base commit alone will not reproduce it. |
| Ran `python maintenance/check-live-rounds.py --build website/build` before adding this review | 417 local Markdown links across 35 files, 63 matching files in each skill copy, three Java samples, expected failing repair mode and fixed version, two SQLite examples, 25 rendered rehearsal pages and 12 general envelopes passed. | The [checker](<check-live-rounds.py>) covers a subset of Markdown link syntax and selected anchors. It counts closed panels, not semantic exposure. |
| Ran `npm test` under [website](<../website/README.md>) | 26/26 passed. Compared all 282 generated preview strings with local HTML. No differences. | Offline package, extraction, schema and registry checks. No live interview, deployment or fresh full rebuild. |
| Exercised the sidebar registration check directly on the current tree | Reproduced the missing SQL course registration message. | Preserved the existing verified preview and left the separate draft untouched. |
| Independent Java comparisons | 2,000 generated cases per baseline, 6,000 comparisons in total, all passed on Java 21. | Temporary audit harness, not a permanent regression test. No claim about unimplemented follow-ups. |
| Ran the proposed order-history SQL from 09.01 against synthetic SQLite tables | A tenant-1 order picked up a tenant-2 line with the same order number. After adding 21 local lines, the first 20 rows represented one parent and the time-only next page was empty. | This is the **intentionally defective** review prompt. It confirms the lesson. No production or PostgreSQL database was touched. |
| Read local HTML without details bodies and tried inconsistent checkpoint fields | Reproduced the visible routing cues and three accepted mismatches described above. | Static rendering and schema probes only. No claims about an untested client. |
| Reopened the company sources in [12.02](<../Revision Library/Interview Preparation/12.02 - Company Preparation Routes.md>) | Eleven of twelve URLs returned material. [Meta](https://www.metacareers.com/careers/SWE-prep-onsite/) remained inaccessible to the review reader. | A reader failure does not establish a dead link. Preserve the current warning. The [Google document](https://services.google.com/fh/files/misc/technical_virtual_interviews_candidate_resource.pdf) concerns diagramming. [Netflix's page](https://jobs.netflix.com/careers/new-grads) concerns graduates. The [Stripe](https://stripe.com/careers/listing/integration-engineer-client-facing/8405596) and [Apple](https://jobs.apple.com/en-us/details/200691504-1052/integration-engineering-software-engineer) examples are role-specific. Do not derive universal round sequences from these. |

### Independent Java test design

The comparison used the methods extracted from 06.02, a Java random seed of 723 and 2,000 iterations. The temporary harness did not alter the notes.

- For login events, generate 0–11 events, four possible users, seconds from −8 to 8, random duplicate deliveries and shuffled order. Compare against counting distinct event IDs in every inclusive window ending at an actual event. Vary k from 1 to 5 and width from 0 to 6.
- For task completion, generate durations from 0 to 11 and directed edges including possible self-loops. Repeatedly scan for tasks whose predecessors have all completed and compute their earliest finishes. If no task becomes eligible while unfinished tasks remain, expect −1.
- For feeds, generate 0–7 sorted arrays of distinct values per stream, allow cross-stream duplicates and compare the result with concatenation, distinct sorting and truncation. Include empty input and zero output limits.

## Recommended repair sequence

1. **Restore a reliable starting point.** Resolve the independent website registration issue before release. Update the hub so a learner can distinguish a timed script, a topic bank, an online mock and a review exercise.
2. **Protect independent attempts.** Fix the visible cues in 03.03, 04.02, 06.01 and 07.01. Trace a first-time attempt and an assisted retry from a clean reader view. Test both the desktop vault and web page.
3. **Close the most valuable content gaps.** Add the three changed-contract exercises above, a real concurrency failure trace, two more short review diffs and a worked non-booking transfer. Put a test or defensible scoring guide behind every attempt.
4. **Close the verification gaps.** Add the invalid recovery fixtures and run an actual client rehearsal when the 12 prompts are publicly available. Record the exact observed behavior, including stop, pause, hint and refusal to advance on an unverifiable source.
5. **Reconcile the plan.** After each retest, replace the broad completion claim with per-item evidence. Keep implementation, observed rehearsal and publication status separate. Preserve the current scope decisions for Phase 12.

**Review boundary** · The findings are saved separately so that the original implementation record remains auditable. This review does not edit the plan, learner material, mocks, production site or course registration.
