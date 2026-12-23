# Revision Library implementation plan for screening and live interviews

**Status** · Reconciled on 23 December 2026 against the [phase review](<Revision Library - Interview and Screening Phase Review.md>) and [improvement plan](<Revision Library - Interview and Screening Improvement Plan.md>). The review found 37 delivered items, 18 partial items and one item awaiting verification. A [second review](<Revision Library - Interview and Screening Improvement Review.md>) reopened six of those items. The [follow-up plan](<Revision Library - Interview and Screening Follow-up Plan.md>) records the subsequent repairs and regression checks. Item 11.5 has offline evidence only. The original baseline is `326e338`. Phase 12 remains conditional.

**Start here** · [Interview hub](<../Revision Library/Interview Preparation/00.00 - Interview Preparation Index.md>) · [Baseline coverage review](<Revision Library - Live Round Coverage.md>) · [Verification record](<Revision Library - Live Round Verification.md>)

**Goal** · A learner with an upcoming interview can select the round, find the right material for their level and available time, answer without cues, handle follow-ups and identify the next thing to practise. A learner starting from scratch can follow the same links back to fundamentals.

**Audience** · Start with Java backend SDE II and senior software engineers. Keep general coding, design, project and behavioral material language-neutral where practical. Offer level adjustments for SDE I and optional routes for full stack, Python backend, platform, reliability, distributed systems and AI engineering. Use the job description and recruiter guidance to select the route.

## What changes with the interview-first focus

| Earlier recommendation | Decision for this plan |
| --- | --- |
| Expand online assessments and multi-problem timed sets | Preserve existing Amazon practice. Put live technical screens, coding with follow-ups and spoken reasoning first. Add an assessment pack only for a confirmed need. |
| Build 60–120 minute applications | Extract a working operation, a test and one changed requirement for a live session. Keep longer implementations as optional extension work. |
| Create take-homes, repository exercises and pair programming projects | Start with a short diff, failing test or small existing method that a candidate can discuss and improve live. Defer take-home packaging. |
| Build a readiness dashboard | Start with one private Markdown record and a manual review queue. Automate only after people can use the workflow. |
| Add complete foundational courses immediately | Deliver one interview question, its prerequisite explanation, an example, a follow-up and a revision summary together. Expand gaps after checking the existing courses. |
| Expand company simulations | Publish flexible preparation routes first. Implement new company behavior in the skill only when the existing formats cannot cover the need. |

All timings and pilot sizes below are proposed practice defaults. Change them for a particular invitation. The plan does not predict hiring outcomes or prescribe a company's actual interview sequence.

## Delivery order

| Phase | Priority | Deliverable | Depends on |
| --- | --- | --- | --- |
| 1 | P0 | Screening routes and one usable technical screen | Existing hub and question banks |
| 2 | P0 | Recall, revision, mistake review and private progress | 1 |
| 3 | P0 | Recruiter, resume, project, behavioral and hiring manager practice | 1–2 |
| 4 | P0 | Live coding, unfamiliar problems and follow-ups | 1–2 |
| 5 | P0 | Java, Spring, concurrency and production technical screens | 1–2 |
| 6 | P0 | OS, networks, DBMS and storage foundations | 5 identifies prerequisites |
| 7 | P0 | Live LLD, machine coding, testing, debugging and code review | 4–6 |
| 8 | P0 | System design and product architecture interviews | 5–6 |
| 9 | P1 | Applied distributed systems, security and end-to-end scenarios | 6–8 |
| 10 | P1 | Role, level, company and time-based routes | 3–9 for full coverage |
| 11 | P1 | Mixed mock interviews and practice skill improvements | 3–10 |
| 12 | Optional | Specialist tracks, automation and invitation-specific formats | Evidence of a specific need |

P0 covers the common live interview experience. P1 deepens it and connects the rounds. A confirmed upcoming interview can move a later item forward. The dependencies identify reusable material, so a candidate can still rehearse any existing round immediately.

## Existing material to preserve

| Starting point | Reuse |
| --- | --- |
| [Interview hub](<../Revision Library/Interview Preparation/00.00 - Interview Preparation Index.md>) and [practice guide](<../Revision Library/Interview Preparation/02.03 - Interview Preparation - Practice Interview Skill.md>) | Navigation, recruiter questions, existing Google and Amazon live practice |
| [SDE II start page](<../Revision Library/SDE II Interview Questions and Answers/00.00 - Start Here.md>), [role routes](<../Revision Library/SDE II Interview Questions and Answers/00.02 - Role Based Preparation.md>) and [round routes](<../Revision Library/SDE II Interview Questions and Answers/00.03 - Interview Round Index.md>) | 26 banks, 1,300 stable question IDs. Rankings reflect study priority, not measured company frequency. |
| [Connected interviews](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/00 - Connected Interview Index.md>) and [incident simulations](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/Incident Simulations/00 - Incident Simulation Index.md>) | 21 linked discussions and eight staged incidents. Extend selected cases before adding new ones. |
| [DSA problem directory](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/00.00 - Problem Solving.md>) and [practice map](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/00.01 - Topic Practice Map.md>) | 167 standalone prompts across 36 groups, guided comparisons and transfer exercises |
| [Machine coding variations](<../Revision Library/SDE II Interview Questions and Answers/05 Design/00 - Low-Level Design Machine Coding Variations.md>) and [practice scenarios](<../Revision Library/Interview Preparation/02.04 - Interview Preparation - Engineering Practice Scenarios.md>) | 18 variations, four existing LLD mock starters and three project prompts. Protect existing IDs. |
| [Design cases](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>), [service designs](<../Revision Library/Microservices Architecture/09 Worked Designs/09.00 - Microservices Architecture - Worked Designs.md>) and [integration labs](<../Revision Library/Microservices Architecture/10 Java Integration Labs/10.00 - Microservices Architecture - Java Integration Labs.md>) | Attempt-first design pairs, seven service designs and practical failure demonstrations |

## How to implement one item

1. **Map the gap.** Read the target notes and related bank IDs. Record what already works, what needs a link, what needs a correction and what actually needs new content. Preserve stable IDs, working links and existing practice behavior.
2. **Build the smallest useful exercise.** Write a neutral opening question. Specify facts available on request, acceptable assumptions, a representative reasoning path, a common error, a changed constraint and evidence of a good response. Put answers and interviewer cues behind a deliberate reveal or on a separate facilitator page.
3. **Support three uses.** Link to the explanation for learning, a short recall aid for revision and a fresh variation for independent practice. Keep one authoritative worked explanation. Use original, fictional examples and public sources.
4. **Verify the result.** Walk the candidate and facilitator paths separately. Check that the opening view does not reveal the approach. Trace examples, run executable code where applicable, check links and record what was tested. Include an alternative valid answer where the decision involves trade-offs.
5. **Close the item.** Record changed paths, evidence, remaining limitations and the next item below. Mark a phase complete only when its exit check passes. Keep learner responses, interview details and employer information outside this public repository.

## Phase 1 — Make the next screen easy to start

**Outcome** · A learner arriving at the hub can start an appropriate session without searching a long question index.

- [x] **1.1 Map the live rounds.** In `maintenance`, create a coverage table with one row per round and columns for existing entry point, learner task, available time, follow-up, debrief and missing material. Cover recruiter, resume, technical discussion, coding, LLD, HLD, product architecture, troubleshooting, project, behavioral and hiring manager. Distinguish missing navigation from missing content. Identify the first Java screen's exact links.
- [x] **1.2 Add a round selector.** Add a compact start section to the interview hub. Offer a recruiter conversation, technical phone/video screen, live coding, design, project/behavioral and hiring manager routes. Show estimated duration, prerequisites and expected output. Link existing guides immediately. Keep unfinished routes in maintenance.
- [x] **1.3 Pilot a Java backend screen.** Create one candidate page and one facilitator guide under `Revision Library/Interview Preparation`. Use the existing Java backend route and the payment-timeout discussion. Give the candidate only the opening situation. Let the interviewer select probes based on the previous answer.
- [x] **1.4 Add a brief diagnostic.** Offer a 15-minute sample spanning an explanation, a trace and a decision under changed conditions. Route the first weak point to one note and a fresh practice question. Include a short path for someone learning the topic for the first time.

### First technical screen to build in 1.3

| Practice time | Candidate activity | Facilitator guidance |
| --- | --- | --- |
| 0–3 min | Explain personal ownership of a checkout feature | Ask what the candidate actually changed and how the result was verified. Allow a fictional case if necessary. |
| 3–10 min | Two checkout requests update a per-customer attempt counter. Explain a lost update. | Use JAVA-027 to probe local shared state. Introduce a second instance and ask why the counter cannot establish whether a charge succeeded. |
| 10–18 min | Draw the transaction and identify where failure can occur | Use SPRING-014 to trace a same-class method call and a later exception. Ask which effects a database rollback can reverse. |
| 18–26 min | A provider times out after receiving a payment request. Decide what to do next. | Use MS-017 and the connected payment case. Ask for evidence before retrying and how the customer sees an uncertain result. |
| 26–30 min | Summarize the decision and identify the weakest assumption | Give a concrete strength, the first unsupported claim and one different retry scenario. |

For a persistence-focused screen, replace the two middle technical discussions at minutes 10–26 with JPA-017 on excessive queries while listing orders and SQL-018 on indexing recent paid orders. Keep query performance and payment correctness as distinct interview paths.

**Exit check** · From the hub, run the 15-minute and 30-minute paths using only linked material. Verify that the first page contains no solution, each follow-up has an answer or evaluation guide and both sessions end with a specific next exercise.

## Phase 2 — Make revision and retention consistent

**Outcome** · The learner knows what to review today and can distinguish recognition from independent application.

- [x] **2.1 Generalize the [DSA capture template](<../Revision Library/Data Structures and Algorithm/03 Problem Solving/99.02 - Practice Quick Capture.md>).** Add a blank cross-round template under Interview Preparation. Keep date, question ID, exposure, solo/mock, time, help received, first mistake, evidence, next action and due date. Include optional fields for code executed, design drawn and decision defended.
- [x] **2.2 Define a shared rubric.** Use Independent, Needed hint and Revisit for each observed step. Keep unobserved steps separate. Optionally summarize a topic as unseen, familiar, understood with help, recalled, applied or adapted. Require a concrete observation before changing the summary. Separate prior exposure from help received during the session.
- [x] **2.3 Pilot layered revision.** Use one DSA problem, transaction isolation, a Java race, one design and one ownership story. Provide a 30-second recall cue, five-minute summary, 15-minute worked comparison and a 45–60 minute deep route. Link the longer notes. Expand only after testing the pilot.
- [x] **2.4 Build a manual review queue and mistake notebook.** Begin with optional reviews on days 1, 3, 7, 14, 30 and 60 after learning. Retry missed concepts sooner. Move independent work to fresh variations. Categorize errors in comprehension, recognition, implementation, testing, cost, communication, design, reliability, ownership and time management.
- [x] **2.5 Write a weekly review guide.** Select one repeated mistake, one overdue topic and one unfamiliar exercise. Show a fictional example from first failure through independent retry. Keep only blank templates and fictional examples in the vault.

**Exit check** · A hint-assisted answer creates a targeted retry. A memorized repeat stays labelled review. A fresh successful variation records independent evidence. The learner can select the next session without a spreadsheet, website feature or numerical readiness score.

## Phase 3 — Recruiter screening, resume defence and leadership

**Outcome** · The learner can explain their experience concisely, defend claims and adapt the same facts to different interviewers.

- [x] **3.1 Recruiter screen.** Turn the [12 recruiter questions](<../Revision Library/SDE II Interview Questions and Answers/08 HR and Managerial Rounds/01 - HR and Recruiter.md>) into a 15-minute conversation. Include a 60–90 second introduction, role fit, why this team, reasons for moving, career transitions, availability, location, compensation and questions to confirm level, format and permitted tools. Show a vague and a specific fictional introduction.
- [x] **3.2 Resume defence.** Extend the existing private project sheet, resume checklist and PROJECT bank. For each important claim record baseline, denominator, measurement window, personal action, team contribution, alternative explanation and supporting evidence. Show how to qualify uncertain impact without inventing metrics.
- [x] **3.3 Project deep dive.** Use J01–J03 and the [project walkthrough](<../Revision Library/Interview Preparation/01.02 - Interview Preparation - Project Walkthrough.md>). Prepare two-minute, ten-minute and 30-minute versions of the same fictional project. Include a diagram, one rejected alternative, a failure, rollout, impact and what would change today. Ask the candidate to defend a counterfactual.
- [x] **3.4 Behavioral practice across companies.** Connect the existing [story bank](<../Revision Library/Interview Preparation/01.01 - Interview Preparation - Behavioral Story Bank.md>), OWN questions and Amazon principles. Cover conflict, feedback, ambiguity, accountability, failure, mentoring, inclusion, customer trust and ethical judgment. Prepare follow-ups that distinguish personal contribution from team results.
- [x] **3.5 Hiring manager and senior judgment.** Extend the [manager discussion](<../Revision Library/SDE II Interview Questions and Answers/08 HR and Managerial Rounds/02 - Hiring Manager.md>) with influence without authority, cross-team migrations, estimation, technical debt, prioritization and engineering standards. Use product metrics, cost, minimum useful release and build-versus-buy decisions. Link only relevant business concepts from Marketing and Sales.

**Exit check** · Rehearse a recruiter call, a challenging project discussion and a manager conversation. A facilitator can challenge a metric, change a deadline and ask about disagreement. The sample answers remain consistent across all three.

## Phase 4 — Live coding and unfamiliar problem solving

**Outcome** · A candidate can clarify an unfamiliar problem, choose a technique, implement it, test it and adapt when a constraint changes.

- [x] **4.1 Audit coverage by decision.** Map the existing problem groups, transfer prompts and [coding guide](<../skills/practice-interview/references/rounds/coding/guide.md>) to the decisions they test. Identify gaps in ambiguity, cross-topic reasoning and changing constraints. Keep the existing cold directory and its skill fallback.
- [x] **4.2 Add mixed problems in small batches.** Start with binary search plus greedy feasibility, heaps plus hashing, and graph traversal with additional state. Follow with intervals plus priority queues, trie plus backtracking, DP plus binary search, graph DP and offline connectivity. Reuse an existing prompt if it already tests the decision.
- [x] **4.3 Write real-world variants.** Pilot login events arriving out of order, dependency changes in a scheduler and merging partial feeds. Reveal input size, duplicate rules, memory limits and ordering only when relevant. Supply enough information to make the contract decidable.
- [x] **4.4 Expand data structure design selectively.** Start with a time-based map, randomized set, calendar booking and snapshot array. Queue LFU, frequency stack, autocomplete, file system, streaming statistics, expiry, iterators and leaderboards where they test a distinct skill. Cross-link LLD and DSA variants.
- [x] **4.5 Provide live practice formats.** Build a 20-minute concise screen and a 45-minute evolving problem. Include a no-execution trace and an executable alternative. Require a baseline, correctness argument, time and space analysis, edge cases and implementation of the changed part. Keep independent multi-problem assessments optional.

**Exit check** · A facilitator can select three unrelated neutral prompts. Each has a verified baseline, counterexample, working solution, complexity explanation, boundary tests and a follow-up that changes the algorithm or state. Verify Java samples against a simple reference on small inputs where feasible.

## Phase 5 — Java backend, concurrency and production screens

**Outcome** · A learner can trace a request across layers, explain behavior from first principles and defend a production decision.

- [x] **5.1 Build the request walkthrough.** Link Core Java, Spring, JPA, SQL, Redis, Kafka and operations. Trace HTTP entry, servlet threads, filters, security, dispatch, validation, proxies, transaction boundaries, persistence context, connection pool, SQL, event publication and serialization. Identify who owns each resource and when it is released.
- [x] **5.2 Create short framework discussions.** Cover bean lifecycle, dependency injection, proxy bypass, propagation and rollback, Hibernate entity states, lazy loading, batching, N+1 queries and pool exhaustion. Give each a predict-the-output or trace-the-failure example and one changed assumption.
- [x] **5.3 Build a concurrency sequence.** Reuse [Threads and Shared State](<../Revision Library/Core Java - Syntax and Basic Coding/05 Threads and Shared State/05.00 - Core Java - Threads and Shared State.md>). Connect visibility, happens-before, publication, atomics, locks, conditions, semaphores, liveness, virtual threads, futures and cancellation to implementation decisions.
- [x] **5.4 Add live implementation drills.** Begin with a counter, bounded queue, connection permit limiter and deadline-aware aggregator. Continue with a task processor, dependency scheduler, concurrent cache and bounded virtual-thread fan-out. Show a sequential baseline, incorrect interleaving, corrected operation, test and contention trade-off. Include executor or pool design as an extension.
- [x] **5.5 Add evidence-led troubleshooting.** Reuse incidents. Provide short fictional thread dumps, heap and GC observations, CPU profiles, traces and pool metrics. Ask for competing hypotheses, the next observation, safe mitigation and a recovery signal. Include one example where adding replicas worsens a bottleneck.

**Exit check** · Run one request trace, one concurrency coding conversation and one incident. Demonstrate the race with a controlled ordering where possible. Record observed versus simulated results. A passing stress run alone cannot establish thread safety.

## Phase 6 — Computer science foundations for interviews

**Outcome** · A learner can move from a short screen answer to a mechanism, a worked example and an observable production symptom.

Create a guided route for each subject. Start by linking the Linux, networking, SQL, distributed systems and design notes. Create dedicated course folders only where the remaining material needs a coherent teaching sequence. Deliver **6.1, then 6.2, then 6.3** as individually reviewable units before advanced storage work.

| Item | Learning sequence | First interview exercise |
| --- | --- | --- |
| 6.1 Operating systems | CPU and caches, processes and threads, scheduling and context switches, system calls, virtual memory, pages and TLB, synchronization, deadlocks, files and journaling, sockets, IPC, I/O multiplexing, signals, limits and locality | A Java service slows as workers increase. Distinguish CPU contention, blocking, page faults and descriptor pressure. |
| 6.2 Networks | Layers, addressing, subnetting, routing, ARP, NAT, DNS, TCP setup and teardown, loss, flow and congestion control, UDP, QUIC, HTTP versions, TLS validation, proxies, pooling, load balancing, WebSockets, SSE and gRPC | Trace browser to database and back. Change connection reuse, introduce delay and ask where to measure it. |
| 6.3 DBMS | Keys, dependencies, normalization, relational operations, OLTP and OLAP modelling, pages, rows, buffers, B+ trees, index organization, joins, execution plans, cardinality, isolation, MVCC and locking | A query slows for one tenant. Compare plans and indexes, then introduce a concurrent update and reason about correctness. |
| 6.4 Storage engines | WAL, checkpoints, recovery, LSM trees, SSTables, compaction, Bloom filters, replication lag, failover, sharding, rebalancing, vacuuming, migrations and restore. Compare relational, document, key-value, wide-column and graph models. | Choose storage for a write-heavy workload. Explain the cost of reads and recovery after an acknowledged write. |

- [x] **6.1** Deliver OS fundamentals and the worker-count case.
- [x] **6.2** Deliver the network journey and two failure branches.
- [x] **6.3** Deliver the relational sequence and a small reproducible SQL example.
- [x] **6.4** Deliver storage choices, a crash timeline and a recovery discussion.
- [x] **6.5** Connect the three subjects through one request timeline. Add short comparisons, common misconceptions and optional deep links. Register new courses only after the first useful path is complete.

**Exit check** · For each subject, answer the opening question in 90 seconds, draw the mechanism and defend a changed scenario. Verify numeric examples and SQL outcomes. Label database-, JVM- and operating-system-specific behavior accurately.

## Phase 7 — Live LLD, testing, debugging and review

**Outcome** · The learner can read, implement and safely change a small piece of working software during a conversation.

- [x] **7.1 Pilot a 45-minute LLD interview.** Reuse L01 seat holds. Clarify expiry, define invariants, sketch the public API, implement one transition, test the exact deadline and reject a stale token. Then change the concurrency boundary. Keep an interface-only variant for design discussions.
- [x] **7.2 Build a varied set.** Use existing L02–L04, parking, expense splitting, TTL cache, rate limiter, scheduler and notifications. Select distinct changes such as rounding, cancellation, capacity and retries. Keep logging, file search, spreadsheet dependencies, feature flags, ordering, workflow engines, in-memory databases and message brokers as follow-on examples where existing coverage is insufficient.
- [x] **7.3 Teach testing through each case.** Include boundary and equivalence cases, unit and integration tests, test doubles, controllable time, deterministic concurrency and regression tests. Add targeted examples for JUnit, Mockito, Testcontainers, contracts, invariants, flaky tests, load and failure injection when relevant.
- [x] **7.4 Add 15–25 minute review discussions.** Present a small diff or method and a symptom. Ask the learner to prioritize correctness and maintainability, identify a missing test, propose an actionable review comment and explain rollout risk. Start with transaction boundaries, N+1 queries, resource cleanup and pagination.
- [x] **7.5 Add live debugging and pairing.** Give a failing test, logs and a minimal existing method. Require a reproduction, hypothesis, targeted change and regression check. Change the requirement after the first fix. Rotate through stale cache, duplicate retry, unbounded memory, race, error propagation and compatibility cases.
- [x] **7.6 Verify runnable material.** Keep small Java fixtures separate from the candidate prompt and answer. Document a local command, runtime assumptions and expected output. Provide a verbal fallback for interviews without execution. Reserve full repositories and multi-hour builds for Phase 12.

**Exit check** · Demonstrate one working operation, one review and one live repair. The regression test fails before the repair and passes afterward. The interviewer can distinguish reasoning, hand tracing, code written and code actually executed.

## Phase 8 — System design and product architecture

**Outcome** · A candidate can lead an ambiguous design interview, sketch a defensible design and revise it as constraints change.

- [x] **8.1 Build a reusable interview outline.** Start with one user action, scope, exclusions and success criterion. Estimate scale with explicit units. Define APIs, data model and ownership, draw the normal path, explore a bottleneck or failure, compare options and summarize risks. Provide both a short discussion and a 45-minute whiteboard rehearsal.
- [x] **8.2 Teach two perspectives on the same prompt.** Use messaging or the existing real-time feed. The product path addresses client state, pagination, offline behavior, unread counts, receipts, access changes, privacy, multi-device sync and user-visible recovery. The infrastructure path addresses connections, partitioning, ordering, replication, fan-out, retention and failover.
- [x] **8.3 Deepen selected cases.** Compare the 50 HLD questions against design, microservices and platform walkthroughs. First expand a ledger and reconciliation case, a marketplace dispatch case and a streaming or collaborative product. Each should add a decision missing from existing cases.
- [x] **8.4 Extend by need.** Map remaining families to a full case, a changed constraint or a justified deferral. Include social graph and presence, fraud monitoring, delivery and inventory, lock/configuration services, distributed scheduling, metrics and logs, stream processing, object and key-value storage, autocomplete, video and images, CI/CD, feature flags, webhooks and AI serving.
- [x] **8.5 Add interview interruptions.** Change traffic skew, data residency, cost ceiling, connectivity or migration requirements. Ask which decision changes first, which guarantee remains and what would falsify the design. Provide a diagram-free verbal option.

**Exit check** · Rehearse both perspectives on one system. Each route has a candidate-only prompt, concrete numbers, a worked diagram, at least one defensible alternative and a failure trace. Check calculations and trace a request to its user-visible result.

## Phase 9 — Distributed systems, secure design and connected interviews

**Outcome** · A learner can link a user-visible promise to the data, service, deployment and operational decisions that uphold it.

- [x] **9.1 Extend distributed reasoning.** Start from existing agreement and consistency lessons. Fill gaps with a Raft election and replication trace, partitions, linearizability histories, logical/vector clocks, conflict resolution and CRDTs, gossip and membership, consistent hashing, fencing, snapshots and recovery. Use small timelines and counterexamples.
- [x] **9.2 Connect data pipelines.** Trace a database update through CDC, a broker and a materialized view. Introduce duplicates, a late event, backpressure and replay. Explain event time, watermarks and the precise boundary of any delivery guarantee.
- [x] **9.3 Consolidate application security.** Link existing API, Spring, networking, cloud and deletion examples. Fill gaps in identity, sessions, cookies, OAuth and OIDC, token validation and rotation, role and attribute policies, tenant isolation, input/output handling, file processing, secrets, established encryption libraries, auditing and secure delivery. Start with a data-flow diagram and trust boundaries. Ask for defensive controls and tests.
- [x] **9.4 Pilot an integrated booking interview.** Start with [seat booking](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/03 - Seat booking.md>). Follow seat selection, hold state, concurrent confirmation, database constraint, transaction, cached availability, delayed payment, broker replay, authorization and recovery. Select three adjacent decisions per live session. Keep facts, time and identifiers consistent.
- [x] **9.5 Add transfer scenarios.** Adapt the same method to checkout, payment, notification, chat, file storage, video, ride matching, search and an AI application. Reuse the 21 connected interviews. Add short branches across implementation, deployment, incident response and ownership. Include one new domain where memorizing the booking answer fails.

**Exit check** · Trace one normal and one failed path end to end. A candidate can identify a violated guarantee, propose a test and explain the user impact. Verify that data ownership, permissions and recovery assumptions agree across linked notes.

## Phase 10 — Preparation by role, level, company and available time

**Outcome** · A learner can translate an invitation or job description into a short, relevant preparation route.

- [x] **10.1 Define level expectations.** For the same coding, design and project prompts, show entry-level correctness and communication, mid-level independent delivery and operations, and senior ambiguity, influence, migration and organizational trade-offs. Use these as practice expectations. Avoid mapping one employer's title directly to another's.
- [x] **10.2 Build role routes.** Start with Java backend SDE II and senior. Reuse the existing full stack, Python, platform/reliability, distributed and AI engineering routes. Each should distinguish essential rounds, optional depth, prerequisites and material to skip when time is limited.
- [x] **10.3 Publish company guides in batches.** First audit Google and Amazon against existing profiles. Next cover Meta and Microsoft, then Uber, Atlassian, Stripe, Netflix, Apple and OpenAI as relevant evidence becomes available. Start each guide with recruiter questions, likely formats supported by sources, preparation choices and links to existing drills. Where little is public, provide a role-led route and state the uncertainty.
- [x] **10.4 Record source quality.** At authoring time check official role, region and level guidance. Record source URL, last checked date, scope and supported claim. Distinguish company guidance, candidate-specific instructions and editorial practice choices. Follow the invitation for timing and tool permissions. Never publish private interview questions.
- [x] **10.5 Create time-based routes.** Give 90-day learning, 45-day targeted preparation, 30-day revision, 14-day company focus, seven-day gap repair and 24-hour recall routes. Start with the next confirmed round. Specify one core activity, one optional activity and a stop condition per session. Reuse the Phase 2 queue.
- [x] **10.6 Add a sample week.** For a general backend candidate use the earlier allocation as a starting point: 25% coding, 20% design, 15% LLD/concurrency, 15% backend foundations, 10% project/behavioral, 10% mocks and 5% mistake review. Reweight for actual screens and previous mistakes. Include an example that prioritizes an imminent recruiter or project conversation.

**Source starting points** · [Google virtual technical interviews](https://services.google.com/fh/files/misc/technical_virtual_interviews_candidate_resource.pdf), [Amazon SDE II](https://amazon.jobs/content/en/how-we-hire/sde-ii-interview-prep), [Microsoft technical interviewing](https://careers.microsoft.com/v2/global/en/hiring-tips/technical-interviewing.html), [Atlassian engineering interviews](https://www.atlassian.com/company/careers/resources/interviewing/engineering) and [OpenAI interview guide](https://openai.com/interview-guide/). Recheck before relying on them. A guide about interview tools alone cannot establish a hiring sequence.

**Exit check** · Try a Java screen tomorrow, a senior design discussion in seven days and an unspecified interview in 30 days. Each route gives an immediate first activity, a clear stopping point and an alternative when the planned round changes.

## Phase 11 — Mixed mocks and interview skill integration

**Outcome** · The learner can rehearse a single announced round or combine rounds without seeing future prompts or losing track of mistakes.

- [x] **11.1 Map the existing [skill](<../skills/practice-interview/SKILL.md>) and [round registry](<../skills/practice-interview/references/rounds/index.json>) to the new routes.** Inventory existing company profiles, source verification, timing, exposure handling and feedback. Document which needs can be met by a prompt or guide alone.
- [x] **11.2 Add facilitator scripts before automation.** Pilot a recruiter call, technical discussion, live review/debugging, product design and hiring manager conversation. Include a one-question-at-a-time flow, clarification facts, branching follow-ups, time checks and a concise close. Avoid grading unobserved skills.
- [x] **11.3 Create mixed rehearsals.** Pair coding with ownership, a project with technical challenges and design with a production incident. Let candidates start directly at any confirmed stage. Preserve feedback separately by round and identify one target for the next session.
- [x] **11.4 Extend the portable skill selectively.** For genuinely missing formats update the shared skill source, verified exercise sources, registry, guide, public practice documentation and tests together. Preserve Google and Amazon behavior, existing assessment support, pause/resume, privacy and separation of candidate and facilitator material.
- [ ] **11.5 Test realistic interruptions.** Local fixtures passed. A supported-client rehearsal remains open after authorized publication. Cover prior exposure, no available IDE, candidate requests a hint, time runs short, the interview changes direction, a public source cannot be verified and a candidate resumes after a break. Keep assistance visible in the debrief.

**Exit check** · Rehearse a standalone screen and two connected rounds without exposing an answer early. Confirm that the debrief records independent work, actual assistance and one fresh retry. Run applicable compatibility and website checks and record unmet dependencies honestly.

## Phase 12 — Optional work, selected by need

These items do not block completion of the interview and screening plan. Retain the existing material. Start an extension when its trigger applies.

| Item | Trigger | First deliverable and completion check |
| --- | --- | --- |
| 12.1 AI-assisted engineering | Interview permits AI tools | Compare an independent attempt with review of a generated implementation. Verify APIs, test behavior and explain corrections. The candidate can defend every accepted change. |
| 12.2 ML and AI engineering depth | Targeting a specialist role | Map probability, statistics, classical ML, training, evaluation, model serving and ML design to the existing GenAI, RAG and agent banks. Pilot one model selection and one serving discussion with measurable trade-offs. |
| 12.3 Revision dashboard | Manual queue has repeated friction | Prototype private due reviews, recurring errors, unseen variants and upcoming mocks. Verify that no personal records enter the public build. Retain a Markdown fallback. |
| 12.4 Online assessment formats | A specific invitation includes an assessment | Reuse current support first. Add a two-problem timed rehearsal with prioritization and post-attempt review only for an uncovered format. |
| 12.5 Longer builds, pairing and take-homes | A target interview explicitly requires extended work | Expand a Phase 7 exercise into a small runnable repository with requirements, tests, README, review rubric and a follow-up discussion. Check from a clean checkout. |

### Phase 12 review · 23 December 2026

All five activation conditions were checked after the live rounds. No invitation specifying a tool, specialist role, online assessment or long assignment was supplied. The default remains manual, interview-first practice. These are conditional extensions, not requirements for a general applicant. The short rehearsal options below work with the material already delivered. No separate dashboard, full ML curriculum, extra assessment engine or take-home repository was built.

| Item | Disposition | Starting point if the trigger occurs |
| --- | --- | --- |
| 12.1 | Independent review is available. AI use requires an explicit invitation rule. | Use [the review diff](<../Revision Library/Interview Preparation/09.01 - Live Object Design and Repair.md>) unaided. If permitted in a later session, compare an assisted proposal against the empty-order, tenant and tied-cursor fixtures. Check the actual API contract and explain every accepted change. |
| 12.2 | Existing AI engineering route retained. Specialist expansion deferred. | [Retrieval](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/17 - Retrieval failure.md>) and [agent operations](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/18 - Agent failure.md>) support application roles. For a specialist invitation, start by comparing false-positive and false-negative costs on a held-out set, then defend latency, throughput, drift monitoring and rollback in serving. |
| 12.3 | Manual review queue delivered. No repeated friction reported. | [Private queue](<../Revision Library/Interview Preparation/04.01 - Review an Interview Attempt.md>). If automated later, verify that local progress never enters the public search index, static output or source control. |
| 12.4 | Existing Amazon assessment routes preserved. No new assessment requested. | If the invitation specifies a two-question assessment, confirm its actual time and rules. Use the existing registered route when it matches. Rehearse prioritization, independent work and an end-of-session debrief. |
| 12.5 | Short live pairing and a standalone Java repair delivered. Long take-home packaging deferred. | [Seat and repair fixture](<../Revision Library/Interview Preparation/09.02 - Seat and Repair Checks.md>). For an explicit extended assignment, add persistence, a reproducible setup and regression suite, then verify in a clean checkout and defend one design decision aloud. |

## Verification and progress

For each implemented item, verify only the surfaces it changes.

| Surface | Evidence to record |
| --- | --- |
| Markdown and navigation | Resolve local paths, anchors and Obsidian links. Check opening view, answer reveal, backlinks and returning to the next exercise. |
| Code and data | Record language/runtime versions, exact command, expected and observed output, negative case and limitations. Clearly flag exercises that were only traced. |
| Public site or published notes | Check [website instructions](<../website/README.md>), relevant navigation in [courses.json](<../website/src/courses.json>) and rendered candidate/answer separation. Run `npm test` and `npm run build` from `website` for relevant changes. |
| Interview skill | Check existing practice and Amazon tests under `website/tests`, the public prompt catalog, compatibility, resume behavior and a representative live transcript using fictional details. |
| Learner experience | Try a short revision session and an independent attempt. Confirm that the learner can explain what went wrong and choose a different follow-up. |

### Current evidence after the review

**Next use** · Choose a live script from the hub. Use the manual versions of General practice until the public note and the client instructions match. The [verification record](<Revision Library - Live Round Verification.md>) contains the release check and exact retest steps.

**Build scope** · The ordinary in-place build now succeeds with the full checkout. The unregistered SQL planning folder stays outside public discovery. The hub and 31 rehearsal notes rendered. The facilitator-only 02.02 stayed private. The 282 interview exports are local previews.

| Reviewed item | Entry | What changed and how to check it |
| --- | --- | --- |
| 1.3 | [03.04](<../Revision Library/Interview Preparation/03.04 - Order History Screen.md>) | Checkout now treats the report retry as review. The separate 30-minute script ends on parent completeness, tenant scope and query cost. The sample returns 9 and 8, then 7. Checkout retains its own outcome. |
| 1.4 | [03.03](<../Revision Library/Interview Preparation/03.03 - Short Technical Screen.md>) | The trace, uncertainty decision, changed request, comparison and retry table occupy separate closed panels. |
| 2.3 | [04.02](<../Revision Library/Interview Preparation/04.02 - Five Revision Sessions.md>) | Five timed topics each separate the first check, changed input, trace and deeper route. Checked all five sets of answer and comparison markers in HTML. |
| 2.5 | [04.01](<../Revision Library/Interview Preparation/04.01 - Review an Interview Attempt.md>) | The fictional 14 December attempt rejects the stale lease at 11, expires the current lease at 15 and sets 21 December for the next attempt. Paper evidence only. |
| 4.1 | [06.03](<../Revision Library/Interview Preparation/06.03 - Coding Decision Map.md>) | Matched all 36 guided groups, three transfers and 23 named sources. The table distinguishes reused material from deferred problems. |
| 4.2 | [06.04](<../Revision Library/Interview Preparation/06.04 - Coding Changes Under Pressure.md>) | The changed dictionary, reverse connectivity and weighted scheduling cases include inputs, expected results and a shortcut that fails. Traced examples. |
| 4.4 | [06.03](<../Revision Library/Interview Preparation/06.03 - Coding Decision Map.md>) | Checked links from the DSA cache operation to LLD-018. The follow-ups explain which changes require a different invariant. |
| 4.5 | [06.01](<../Revision Library/Interview Preparation/06.01 - Live Coding Choices.md>) | Three separate openings and nine independent opening, fact and change panels. Two workers still match the eight-second original chain. Three independent jobs take ten with the same limit. The four API checks are isolated. The stall needs evidence that no smaller ID can arrive. |
| 5.2 | [07.01](<../Revision Library/Interview Preparation/07.01 - Follow a Java Request.md>) | Seven framework answer panels keep the prediction independent. Check outcomes for proxy boundaries, propagation, detachment, batch reads, borrowed connections and retries. |
| 5.4 | [07.03](<../Revision Library/Interview Preparation/07.03 - Concurrent Failure Lab.md>) | 07.02 and 07.03 exercise two shared virtual workers, one queue slot, both dependency orders and a ten-unit budget with three remaining. All three deliberate deadline and ordering errors now fail. The uncooperative operation remained alive after cancellation until released. |
| 5.5 | [07.01](<../Revision Library/Interview Preparation/07.01 - Follow a Java Request.md>) | Three synthetic incident samples ask for competing explanations before showing a database blocker, retained objects or payload growth. |
| 6.5 | [08.01](<../Revision Library/Interview Preparation/08.01 - Why More Workers Can Be Slower.md>) | 08.01–08.04 each provide a prerequisite, sketch, 90-second explanation and changed condition. The cross-status tie fixture compares two full pages against a reference order and shows how a time-only cursor drops ID 1. Network and disk timings are reasoning exercises. |
| 7.2 | [09.01](<../Revision Library/Interview Preparation/09.01 - Live Object Design and Repair.md>) | All eight designs now stage clarification, a constraint change and evaluation. Two valid returns race before both replays. Three readers wait and the duplicate request counts once. |
| 7.3 | [09.04](<../Revision Library/Interview Preparation/09.04 - Lending and Regression Lab.md>) | Compared 2,000 operations to an arrival-list model. Both FIFO mistakes fail. The prior decoded input shape is tested at the adapter boundary, alongside pressure and seat expiry. JUnit and Mockito passed before, at and after expiry. No persistence adapter exists in the lending contract. |
| 7.4 | [09.03](<../Revision Library/Interview Preparation/09.03 - Three Review Diffs.md>) | Transaction, permit and cache changes have counterexamples and regression criteria. The permit test fails before repair and checks rejection after repair. |
| 9.5 | [11.02](<../Revision Library/Interview Preparation/11.02 - Booking Across Boundaries.md>) | The worked search example checks policy v9 against index v8. The courier offer is dispatch review. Independent transfer now requires consistent file contents across an interrupted download and a version change. |
| 10.5 | [12.03](<../Revision Library/Interview Preparation/12.03 - Plan by Time Available.md>) | Expanded six horizons into 187 session slots. Every day has a defined task, replacement and stop rule. The unspecified route links directly to the diagnostic. The C, S, M and A splits now total 40, 40, 60 and 50 minutes, including the relevant closes. |
| 11.2 | [13.01](<../Revision Library/Interview Preparation/13.01 - Live Interview Rehearsals.md>) | The manual product drill uses conflicting physical actions. All 12 guide cards distinguish clarification, evidence, alternatives, changes and retry. Project and checkout overlap is explicit at selection. Review and repair have self-contained prompt panels. |
| 11.5 | [02.03](<../Revision Library/Interview Preparation/02.03 - Interview Preparation - Practice Interview Skill.md>) | Local fixtures cover the original contradictions, verified catalog recovery, contract mismatch, repeated revision changes, question attribution and event-driven pauses and handoffs. The release-dependent client rehearsal remains open. See the verification record. |

**Refinements to delivered items** · 1.2 now links directly to timed scripts. 3.2 links PROJECT-009 at the claim challenge. 3.5 moves Friday to Wednesday at fixed staffing. 4.3 adds crossing checks at 1 and 11. 8.2 and 8.5 distinguish the separate feed lenses and reconcile their latency budgets. 8.4 links rollout and configuration designs. 10.2 points Python learners to the checked implementation. 11.4 preserves the existing company routes while keeping previews unavailable for verified use.

### Initial delivery log

This table records the original delivery and its test counts before the phase review. Use the current evidence above for the repaired items. The earlier build used a temporary registered-course copy after the planning directory appeared. The full build has since passed in place.

| Item | State | Evidence or remaining work | Next |
| --- | --- | --- | --- |
| Plan | Drafted | Planning document only. No learner-facing or skill changes. | 1.1 |
| 1.1 | 2026-12-23 · Done | [Live round coverage](<Revision Library - Live Round Coverage.md>) inventories 18 activities. Six ready, ten to assemble, two need new artifacts. Checked 58 local links and question anchors, compared both profiles and nine formats, and separated the payment and order-history branches. Local document review only. | 1.2 |
| 1.2–1.4 | 2026-12-23 · Done | [Hub](<../Revision Library/Interview Preparation/00.00 - Interview Preparation Index.md>) and Interview Preparation 03.01–03.03. Walked the 30-minute payment and order history branches and the 15-minute job retry path in source. Verified local links, staged prompts and retry routes. Website tests 25/25. Render check tracked separately. | 2.1 |
| 2.1–2.5 | 2026-12-23 · Done | [Capture and weekly review](<../Revision Library/Interview Preparation/04.01 - Review an Interview Attempt.md>) and [five revision sessions](<../Revision Library/Interview Preparation/04.02 - Five Revision Sessions.md>). Checked source links and traced the assisted expiry, remembered retry and changed lease timeline. Execution remains unobserved on a paper trace. | 3.1 |
| 3.1–3.5 | 2026-12-23 · Done | Interview Preparation 05.01–05.02 linked from hub. Traced fictional recruiter, project and manager turns. Cross-checked 36/200 = 18%, receipt versus completion and the 4% to 6% denominator counterexample. Verified links and role boundaries. No human candidate trial. | 4.1 |
| 4.1–4.5 | 2026-12-23 · Done | Interview Preparation 06.01–06.02. The decision map links eight existing or extended problem types alongside the 23 named skill sources and directory fallback. Ran CodingChecks on Java 21 including boundary assertions and 100 seeded feed comparisons. Checked links. Rendered 03.01 and 03.03 each have four closed panels. | 5.1 |
| 5.1–5.5 | 2026-12-23 · Done | Interview Preparation 07.01–07.02 linked from the hub. Java 21 RaceChecks produced the controlled 1 versus 2 result and passed queue, permit, success and deadline checks. Three operational cases use synthetic evidence. Verified links. First production build succeeded with 270 interview pages and pre-existing DSA archive warnings. | 6.1 |
| 6.1–6.5 | 2026-12-23 · Done | Interview Preparation 08.01–08.04 form a hub route using existing courses. Checked 4/0.020 = 200 jobs/s and 460 ms commit versus 530 ms response. Executed both SQL blocks on SQLite 3.37.2 and confirmed IDs [2,1] and [3,2], updates 1/0 and final stock 0. PostgreSQL concurrency and recovery are sourced walkthroughs, not live server tests. | 7.1 |
| 7.1–7.6 | 2026-12-23 · Done | Interview Preparation 09.01–09.02. Java 21 before mode failed at second tenant as intended. Fixed mode passed tenant admission, concurrency, expiry, stale token and booking checks. Walked the proposed SQL diff with empty, crossing and tied rows. Integration, load and external tools are discussion extensions. | 8.1 |
| 8.1–8.5 | 2026-12-23 · Done | Interview Preparation 10.01–10.02. Checked links, device 70/71/72 and replay traces, 100,000 polls/s, 195.3 MiB/s and 200,000 inbox writes/s. Compared product and infrastructure answers and mapped ten transfer families. Time budgets are rehearsal defaults. | 9.1 |
| 9.1–9.5 | 2026-12-23 · Done | Interview Preparation 11.01–11.02. Walked normal and late payment histories, stale fence, election and duplicate delivery. Checked links, 120,000 backlog and 400-second drain. Referenced primary technical guidance. These are design traces. | 10.1 |
| 10.1–10.6 | 2026-12-23 · Done | Interview Preparation 12.01–12.03. Verified three entry routes and 600-minute week. Checked links and official materials on 23 December 2026. Meta preparation page inaccessible, so no process assumed. Apple and Stripe listings, Netflix graduate guidance and Uber individual accounts limited to their stated scopes. | 11.1 |
| 11.1–11.5 | 2026-12-23 · Local walkthroughs | Interview Preparation 13.01, skill guide, scenarios, both skill copies and website generator/tests. [Verification record](<Revision Library - Live Round Verification.md>) covers the standalone and paired walkthroughs. All 26 tests passed, six general formats and 12 prompts added. [Local checker](<check-live-rounds.py>) verifies packages and examples. Online use needs a future authorized publication. | 12.1 |
| 12.1–12.5 | 2026-12-23 · Reviewed | All five conditional decisions and activation paths recorded above. No unrequested assessments or extended assignments added. | As needed |
| Verification | 2026-12-23 · Passed locally | 26 tests passed, all 25 new rehearsal notes rendered, 12 prompt envelopes checked. Java 21 examples and SQLite fixture passed. See the verification record for the build boundary. | No release requested |
