# Amazon SDE practice-interview upgrade

**Implementation status** · All six phases have been implemented and checked locally. See the [simulation and regression record](<Practice Interview - Amazon SDE Verification.md>) for test scope and the remaining post-deployment check.

**Agreed direction · India-first with global support.** Preserve Google and the portable skill. Add Amazon as the second company. The target is a realistic rehearsal that a learner can start at any stage, pause between interviews and resume without seeing the next prompt. The official sources below inform the rehearsal. The proposed order, case choices, level calibration and feedback rubric are our own.

## Published baseline and limits

| Path | What to model | What remains configurable |
| --- | --- | --- |
| SDE I, full-time university recruiting | Amazon lists coding, work styles, a work simulation and a feedback survey. The four published averages are 70, 15, 60 and 5 minutes. [University OA guide](https://www.amazon.jobs/content/en/how-we-hire/university/sde-oa) | Use component estimates and the invitation for actual timing. This page does not specify one universal live loop. Keep experienced entry-level recruitment separately configurable. Do not silently substitute the internship process. |
| SDE II | Application, OA, recruiter coordination and four 55-minute interviews. Expect design and behavioral evidence. [SDE II guide](https://www.amazon.jobs/content/en/how-we-hire/sde-ii-interview-prep) | The [dedicated assessment guide](https://amazon.jobs/content/en/how-we-hire/sde-ii-oa-prep) gives two coding tasks in 90 minutes, about 15 minutes of design and 10 minutes of work style. The role guide gives 20 and 8 for the latter sections. Prefer the invitation, otherwise use the dedicated guide for practice. |
| SDE III | A 60-minute technical screen with half on leadership and half on coding and design, followed by five 55-minute interviews. [Senior SDE guide](https://amazon.jobs/content/en/how-we-hire/sde-iii-interview-prep) | Allow a recruiter-specified alternative. The screen’s technical split, loop topics by slot and order below are simulation choices. |
| Interviewer roles | A [Bar Raiser](https://www.aboutamazon.com/news/workplace/amazon-bar-raiser) contributes an independent perspective from outside the hiring team. | Simulate this perspective within one existing slot. Avoid a guaranteed extra round, a fixed last slot, a trick question, an artificial difficulty spike or a claim to reproduce an internal vote. |

Use a sanitized invitation as the highest priority for the candidate’s schedule, then the applicable official role and regional material, then clearly labelled practice defaults. Only extract stage names, duration, order and announced topics. Do not collect recruiter details, meeting links, candidate IDs or actual interview questions. Explain unsupported stages and ask before substituting. Review source dates when updating the package.

## Candidate experience

1. Keep Google first and append Amazon. A complete request such as “Amazon SDE II, start my second interview, 55 minutes, Java, text” skips already answered setup questions. Ask only for the next missing choice. Accept I/II/III, 1/2/3 and senior where unambiguous.
2. Resolve Amazon level before listing relevant stages. For SDE I distinguish university full-time from other entry-level hiring. Offer the full process, one interview, or a focused exercise. Accept a start after a completed OA. Present a short schedule with durations and breaks. Keep exact prompts, evidence targets, LP names and interviewer notes private in realistic mode.
3. In full mode, briefly simulate recruiter coordination with role fit, an anonymized project summary and logistics if desired. Explain what comes next. Treat application review, waiting periods and outcome notification as transitions. Do not simulate sending an application or a real pass decision.
4. Keep each interview distinct. Ask one question at a time, allow silence, react to the answer and stop on request. Change perspective at interview boundaries. Keep a process-wide record of covered topics without telling the next simulated interviewer to assume an earlier conclusion. Avoid repeating a case or supplying a candidate’s prior answer.
5. Default to a neutral close between interviews, then offer a break, continuation or explicit checkpoint. In coaching mode offer immediate feedback. A single independent round retains the existing short close. At the end of a full run give evidence-backed strengths, gaps, untested areas and a retry plan. Avoid hiring predictions, internal scoring claims and automatic reports.

## Proposed practice schedules

An interview combines several activities within one time budget. These illustrative orders can change. A specific LP drill may reveal the target by request. In a full loop the candidate hears ordinary experience questions. Treat two or three behavioral openings as a planning target for II and III where time permits, consistent with the role guides. Probe actual decisions before asking more questions. Never force all 16 principles into one loop.

| Level | Before the loop | Example interview sequence |
| --- | --- | --- |
| I | University OA where appropriate. Otherwise follow the invitation. | Configurable practice default of three 55-minute slots. 1. Data structures, clarity and learning. 2. Implementation, debugging, quality and ownership. 3. Project walkthrough, customer impact, collaboration and a small code change. No compulsory large-scale design. |
| II | OA, then scheduling. Add a preliminary call only if specified. | Four 55-minute slots. 1. Coding and problem solving with ownership. 2. Maintainable code and low-level design with quality. 3. Service design, operations and trade-offs with customer impact. 4. Delivery and disagreement with a technical project deep dive. |
| III | 60-minute phone simulation. Allocate 30 minutes to experience, then a compact coding problem and design extension sharing 30 minutes. | Five 55-minute slots. 1. Production coding and judgment. 2. APIs, invariants and extensibility. 3. System architecture and capacity. 4. Migration, operational failure and cross-team trade-offs. 5. Technical direction, influence and long-term consequences. |

**SDE II sample clock** · In a coding-led interview use 3 minutes for introductions, 17 for past decisions, 30 for coding including tests and complexity, and 5 for candidate questions. In a leadership-heavy interview shift the technical block toward a project review. The recruiter’s format can override the order. A 20-minute drill reduces objectives and identifies omissions. In chat use available timing and candidate updates. Never pretend to enforce an unseen stopwatch.

**Same project, three depths** · For a delayed export, ask an SDE I candidate to trace their own change and demonstrate an edge case. Ask SDE II who owned recovery, what was delayed, and how recurrence was checked. Ask SDE III how several teams agreed on ownership, funded prevention and verified adoption. Use the candidate’s facts. Never imply that a title grants decision authority.

**One realistic follow-up** · Candidate says “We reduced latency by 40%.” Ask which measurement changed and wait. If they supply a graph, probe traffic comparability. If the number is unsupported, ask what they personally observed. If their role remains unclear, ask about one decision they made. When they establish scope, move on. Keep a hypothetical change separate from the record of past conduct.

## Implementation sequence

### 1. Company registration and process definitions

- Add Amazon to `skills/practice-interview/references/companies/index.json`. Add `companies/amazon/profile.json` within references using the existing role/level conventions. Keep Google’s identifiers, menu order, guides and 15 existing combinations stable.
- Add an optional company process definition outside the existing v2 round profile. Define stage IDs, eligible levels, durations, segment references, allowed overrides, stage transitions, provenance and verification date. Resolve only registered IDs. Keep one-question conduct and company selection in `SKILL.md`. Move Amazon details to references loaded after selection.
- Acceptance test: general welcome shows both companies, a direct Amazon request skips irrelevant questions, switching to Google drops Amazon-only settings, and an invalid stage never becomes a file path.

### 2. Verified practice material

- Reuse existing coding and general design sources where appropriate. Curate a separate low-level design pool from the design library. The seat reservation example is a worked solution. Create a clean exercise boundary or a separate prompt before using it. Include object responsibilities, API contracts, state transitions, error behavior, tests and changing requirements.
- Map the 32 numbered questions in 03.02 to stable prompt IDs. Use the 16 lessons, eight pairs and 03.03 to author private probing guidance. Never retrieve solved examples as the candidate’s task. Separate prompt extraction from review guidance and record source revision so later reordering cannot silently change an exercise.
- Author original public OA work-style, workplace-simulation and design scenarios with answer-free sections. Include alternative cases for familiar tasks. Avoid reconstructing proprietary tests or giving a personality answer key. For project interviews register a verified elicitation prompt before requesting an anonymized walkthrough.
- Update `references/sources.json`, `references/core/source-policy.md`, `website/src/interview-pages.js` and extraction tests. Existing B01 extracts a generic story-bank section. Extend extraction and public-source fallback for each new key. Keep the confidential PDF and authoring ledger excluded. Verify each new task before presentation. A missing source pauses the affected activity without inventing a substitute.
- Acceptance test: verify all 32 mappings and intended LP coverage privately. Inspect generated pages for labels, titles, solutions, later changes, review text and accidental adjacent prompts. Confirm both retrieval routes work at the correct revision. Check supply for a complete run at each level and at least one replacement per task family.

### 3. Level-specific interviewing

- Add Amazon playbooks under `references/knowledge/companies/amazon/` with matching guide and round metadata. Reuse coding, system design and behavioral mechanics. Give LLD its own contract if implementation, object modeling and tests require different stages or tools. Keep OA, project and live interviewing distinct.
- Add a mapping for all 16 principles covering observable evidence, common confusion, neutral probes, counterexamples and limits. The current behavioral guide has four competencies. Track LP coverage separately from those four or explicitly register new competencies before use. Avoid silently marking a competency from a keyword.
- Preserve chat, submitted code, editor and whiteboard fallbacks. Offer a tool only for the active segment. Never run candidate submissions through the current interview skill. Separate inspected code, a narrated dry run and independently verified results.
- Acceptance test: challenge an unsupported metric, ask for the candidate’s own contribution, let a candidate acknowledge uncertainty, permit one story to support two different decisions and request a backup when the necessary fact is missing. Distinguish entry-level projects from senior cross-team influence.

### 4. Full-process control and online assessment

- Introduce an optional process record containing the chosen route, stage and interview index, active segment, elapsed budgets, completed attempts, prior exposure and feedback preference. Compose each segment from an existing or registered single attempt. Keep v2 records readable. The current session rules close on stop and isolate round switches. Explicitly distinguish planned segment transitions, changing rounds, ending an interview and ending the entire process.
- Keep the active question and facts intact during pauses. At each live interview boundary offer a break. An explicit checkpoint carries only sanitized recovery data. Revalidate profile, active question and source revision on resume. Never launch tools or reveal the next question during recovery. Handle stale or missing sources without quietly changing the task.
- For OA mode use a shared coding budget and allow navigation back to unfinished tasks. Keep one active task at a time and retain separate task states. Defer hints and verdicts. Use workplace scenarios to elicit decisions under constraints. Work-style rehearsal supports reflection without assigning a hidden ideal profile. Treat survey completion as optional. Label simulated timing and lack of automated judging clearly.
- Acceptance test: resume during coding problem two, revisit problem one, pause between interviews, resume in a new chat from a requested checkpoint, shorten the clock, decline a workspace, stop without feedback and restart a single independent round. No premature feedback or leakage of later tasks.

### 5. Debrief and learner-facing documentation

- Record observations by interview and segment. Distinguish untested topics, incomplete evidence, independent work and work after hints. Use the course’s fit, role, judgment, action, result and learning checks for behavioral evidence. Keep technical checks specific to coding, design and operations. Do not turn rehearsal evidence into a predicted Amazon decision.
- Full-mode output should include a concrete example of what worked, the most consequential gap, where evidence was thin and a fresh retry. Offer deeper explanation or a sanitized handoff on request. Update `README.md`, the Interview Preparation skill note, relevant capability documentation and example invocations. Keep compatibility across the five portable installs.
- Acceptance test: no private planning notes, candidate identifiers or grading keys appear. Single-round Google feedback remains unchanged. Failed or incomplete OA practice never silently bars access to later drills.

### 6. Regression and release

- Replace the global hard-coded 15-combination assertion in `website/tests/practice-interview.test.js` with explicit expected coverage per company. Preserve the Google assertion. Validate new format/source prefixes, schema constraints, stage eligibility, progression, privacy and checkpoint compatibility. Extend `website/tests/interview-pages.test.js` and `website/tests/interview-scenarios.md`.
- Run the skill validator, website tests, production build and postbuild. Inspect generated pages before publishing. Test a copied standalone skill in each supported host layout. Rehearse the three full routes, a recruiter override, a direct LP drill, a short design session and a Google regression. After publication verify actual public source access from a standalone install before declaring live readiness.
- Record deviations and open issues. Block release on answer leakage, unsupported official claims, silent evidence transfer, loss of active work, missing registered sources or a broken Google route.

## Agreed interview experience and evaluation

Offer the full process, one interview and focused practice. Include original assessment exercises for applicable stages. Use the public revision library and the Amazon Leadership Principles course as the foundation. Keep Google’s independent practice flow intact.

| Decision | Behavior to verify |
| --- | --- |
| Professional, neutral interviewer | Ask one short follow-up based on the preceding answer. Avoid revealing the targeted principle, supplying a solution or praising correctness during realistic practice. |
| Adaptive difficulty | Start at the selected level. Probe a gap before introducing a harder constraint. When the candidate demonstrates the skill, move on. Record material help separately. |
| Independent perspective | Use one interviewer within the existing loop to challenge assumptions and long-term consequences. Form observations from the current interview without inheriting another interviewer's conclusions. |
| Feedback timing | In realistic full-process mode, hold evaluation until the loop ends. Allow explicit coaching mode and keep the existing short close for standalone rounds. |
| Evaluation | Associate each observation with the interview, candidate action, supporting evidence, scope and assistance. Distinguish a demonstrated gap from a skill that was never tested. |
| Final debrief | Cite a specific strength, the highest-impact gap, untested areas and a new practice task. Keep the evaluation grounded in the rehearsal and avoid predicting a hiring outcome. |

**Example debrief** · “You compared both error rates using the same time window and explained why the smaller rollout had fewer errors. You didn’t say who could pause it. We didn’t test recovery after a failed rollback. On your next attempt, name the stop owner and walk through what happens if monitoring fails.”

## Regional calibration

Default to India when the candidate selects Amazon. Show the region in the schedule preview and accept a global or other regional request without restarting setup. A region describes the hiring process, never the candidate’s nationality. Skip geography questions for drills where the location changes nothing. Keep Google’s flow unchanged.

[Amazon India’s recruiting guidance](https://www.aboutamazon.in/news/workplace/prepare-amazon-interviews-expert-insights) describes role-dependent assessments, screening and interviews. It does not establish a single India-wide SDE timetable. Use the role guides above for published timings where applicable. The following assignments and minute splits are rehearsal settings.

### India-first routing

| Candidate context | First action | Adjustment |
| --- | --- | --- |
| SDE I, full-time campus or recent graduate | Offer the university OA and the three-interview practice loop. | If the drive specifies a different sequence, show that sequence. Do not infer an internship from campus hiring. |
| SDE I, experienced or off-campus | Ask whether the invitation specifies an OA or screening stage if this changes the requested session. | If unknown, offer the coding-led practice loop with an optional assessment. Off-campus applicants may also be recent graduates. |
| SDE II | Offer the published OA and four-interview loop. | Start at the loop on request. Offer machine coding as a drill or use it in the announced slot. |
| SDE III | Offer the technical screen and five-interview loop. | Allow the candidate to start at the loop. Add a separate assessment only when requested or announced. |
| Global or another region | Use the corresponding role guidance and any supplied schedule. | Drop India-specific suggestions and keep compatible level, time, language and accessibility choices. |

### Live round specifications

For a 55-minute interview reserve three minutes to open and five for candidate questions. Split the remaining 47 minutes below between past experience and technical work. Ask follow-ups individually. Preserve a recruiter-supplied duration and shorten objectives if necessary. The senior screen uses its own 30/30 split.

| Level and slot | Experience / technical minutes | Evidence to seek before moving on |
| --- | --- | --- |
| I · 1 | 12 / 35 | Explain a learning decision, select a data structure, trace an edge case and give complexity. |
| I · 2 | 12 / 35 | Identify an owned mistake, debug a failing example and show how to prevent recurrence. |
| I · 3 | 22 / 25 | Separate personal contribution from team work, explain customer impact and adapt a small piece of code. |
| II · 1 | 17 / 30 | Establish ownership under constraints, implement a correct solution and adapt it to a changed input bound. |
| II · 2 | 15 / 32 | Explain a quality trade-off, model an API and its invariants, implement a critical path and test an invalid transition. |
| II · 3 | 15 / 32 | Identify a customer requirement, estimate load, trace a request and defend a recovery decision. |
| II · 4 | 27 / 20 | Reconstruct a disagreement and a delivery commitment, then probe a technical choice and its observed consequences. |
| III · 1 | 15 / 32 | Defend a judgment call, write maintainable code and explain behavior under failure. |
| III · 2 | 15 / 32 | Describe influence across boundaries, design an extensible interface and scrutinize concurrency or compatibility. |
| III · 3 | 15 / 32 | Connect a wider opportunity to an architectural decision and test a capacity assumption. |
| III · 4 | 17 / 30 | Explain competing team goals, stage a migration and identify rollback authority and signals. |
| III · 5 | 28 / 19 | Trace a strategic decision through dissent, adoption and long-term effects. Challenge one technical assumption. |

**Machine coding variant** · When requested, distinguish an implementation exercise from a design discussion. Agree on the language, time and expected deliverable. Ask for a working core path, inspect submitted code and request a test walkthrough. For a longer announced exercise, use its stated duration. Never add a mandatory extra interview based solely on region.

**Routing checks** · “Amazon SDE II, OA cleared” should open the India loop preview. “Amazon India campus SDE I, two interviews only” should use the two announced slots. “Amazon SDE III global, phone screen” should start with the 60-minute screen. “Amazon SDE II, just machine coding” should skip full-process setup. A schedule change after a checkpoint must preserve completed attempts and revalidate remaining stages.
