# SDE II Interview Questions and Answers — Delivery plan

[Resume from the tracker](<SDE II Interview Revision - Progress.md>) · [Locked index](<SDE II Interview Revision - Index Review.md>) · [Detailed question maps](<SDE II Technical Interview Questions - Coverage Plan.md>) · [Rounds and worksheets](<SDE II Interview Revision - Rounds and Templates.md>)

## Goal and learning intent

Deliver 26 complete banks in the order below. Each bank has 50 distinct ranked main questions, for 1,300 in total. Finish the supplementary rounds, scenarios, templates, navigation and practice compatibility in the same project. A reader should be able to give a short answer, explain why it holds, apply it in code or a design, and revise the decision when an interviewer changes a constraint.

A generalist SDE II is the audience. Java 21 is primary for design implementations. Use AWS first in operations and keep Linux inside Production. Explain ML through engineering decisions. Keep answers generic across employers and use truthful, clearly bounded examples. The Zensar sheet is a coverage check. Preserve the agreed subject directory, permanent IDs and six navigation routes.

## How to execute and resume

1. Read the [tracker](<SDE II Interview Revision - Progress.md>) and check the working tree. Resume the first incomplete bank. Reconcile the recorded counts with files and validators before writing. Preserve unrelated edits.
2. Use this document for sequence and acceptance, the [coverage plan](<SDE II Technical Interview Questions - Coverage Plan.md>) for interviewer conversations, and the [master index](<SDE II Interview Revision - Index Review.md>) for navigation. The syllabus includes all previously agreed topics. Record any additional topic from the user in the relevant bank map before selection.
3. Finish a coherent batch, usually one topic or a handful of questions. Record actual IDs, outputs, checks, defects and next action. A batch is a checkpoint, never a quota. Resume pending corrections before new material. Keep generating in order without waiting for routine approval. Incorporate any user feedback before advancing.
4. Complete each bank’s content and offline review before starting the next bank. Per the user’s updated sequence, finish all documents, including rounds, templates and simulations, before running the final website tests, production build and rendered audit. Mark source-reviewed banks as Docs ready until that audit. Shared tooling, references and cross-links can be prepared as needed. For future dependencies, record the intended target privately and link only to existing material. Resolve pending references when that bank lands.
5. Keep planning, evidence, fixtures and editorial checks in maintenance or the relevant test directory. Store learner content in Revision Library. Use local verification. Keep public deployment, remote pushes and private user stories outside this work.

## Stage 1 — Core Java pilot and reusable infrastructure

- Start with the [50 drafted prompts](<SDE II Core Java - Ranked Questions.md>). Check all nine Java coverage areas, including code reading, Java 8/17/21 distinctions, concurrency and practical stream exercises. Review OOP, concurrent map internals, thread lifecycle, reflection and annotations as coverage decisions. Keep a substantial answered follow-up where an independent main would duplicate a skill. Preserve IDs and make the review rationale explicit.
- Establish the course under Interview prep, register one entry in [courses.json](<../website/src/courses.json>) and link it from the [interview hub](<../Revision Library/Interview Preparation/00.00 - Interview Preparation Index.md>) with the first usable pilot. Avoid empty navigation. Keep the existing courses and live interview rounds working.
- Use one authoring source per question with permanent ID, exact neutral prompt, rank, topic, aliases, difficulty, format, related IDs and answer location. Generate or validate indexes from these records. Avoid maintaining answer copies. Track sources and revision notes separately. Build repeatable checks for uniqueness, count, prompt separation, backlinks and links.
- Run a representative vertical slice through the complete workflow. Include a definition, code trace, implementation, judgment call and production diagnosis. Review what a learner sees before and after opening each answer. Finish all 50, including follow-ups, then verify a changed rank leaves its anchor and practice identity intact.

## Stage 2 — Repeat this cycle for every bank

| Step | Work | Evidence required to proceed |
| --- | --- | --- |
| Map | Inventory the agreed topic list, existing lessons and likely misconceptions. Write what someone must be able to explain, implement or diagnose. | Every topic maps to a distinct main question, answered follow-up, worked exercise or justified cross-bank link. No silent omissions. |
| Research | Compare independent public candidate reports, role guidance and the supplied examples. Verify mechanisms with primary documentation, standards or reproducible tests. | Record source URLs, versions, what they establish and uncertainty. Avoid confidential or copied interview content. |
| Select | Generate a surplus of realistic opening questions. Merge paraphrases. Compare recurrence, SDE II relevance, prerequisite value, depth of follow-ups and practical transfer. | Exactly 50 distinct mains, ranks 1–50, unique IDs and a rationale for borderline selections. No fixed topic counts. Ranking is a study priority. |
| Review | Read the prompt list without answers. Check ambiguity, constraints, answer leakage, missing basics and duplication across banks. | A question-only review record and resolved gaps. Difficulty is independent of rank. Keep short review routes for the first 10 and 25. |
| Explain | Write answer sections in topic-sized batches. Use the question contract below and reference existing deep lessons. | Every main and follow-up has a correct, usable answer. A learner can transfer the idea to a new case. |
| Challenge | Change an assumption, introduce a failure or ask for a counterexample. Check for attractive but misleading answers. | Worked alternatives, an observable result and an explanation of when the recommendation changes. |
| Verify | Execute appropriate snippets and fixtures, verify claims and inspect diagrams. Use controlled examples where production would be unsafe. | Record environment, commands, outcomes and limits. Never claim simulated results were observed in production. |
| Index | Connect ranked, topic, role, round, domain and symptom routes. Add incoming links, deeper lessons and safe practice extraction. | Find each question from the bank index, open the intended answer, return and fetch one neutral prompt without spoilers. |
| Close | Recount all artifacts and review every entry for accuracy, clarity, usefulness and technical depth. Fix findings, rerun checks and update progress. | A bank earns Done only at 50 reviewed prompts, 50 complete answers and 50 verified entries with working navigation. |

## The question contract

**Before reveal.** Present the interviewer's natural wording. Provide all constraints, code, data and expected task needed for an independent attempt. In mock mode hide rank, title hints, rationale and subsequent changes. In revision mode show priority, difficulty, format and links.

**First reveal.** Give a response the candidate can speak in roughly 30–60 seconds. Answer the question directly, name the decisive mechanism or assumption and give a concrete consequence. Explain what the interviewer is testing.

**Build understanding.** Define the essential terms in context. Trace a small example from input to output or failure. Explain cause and effect, why an alternative fails or works, and what the learner could measure. Use a diagram, table, code or arithmetic when it clarifies the decision.

**Grill and revise.** Ask realistic progressive follow-ups and answer each. Include a changed constraint, common misconception or boundary case. Close with a short recall cue, a related question and a return link. Use appropriate depth for the question. Avoid ceremonial headings and repeated generic advice.

| Format | Additional requirement |
| --- | --- |
| Definition, comparison or internals | Apply the concept and identify the boundary where the answer changes. Distinguish specification from implementation details. |
| Code prediction or debugging | Supply a complete setup, predict compile-time or runtime behavior, explain possible outcomes, correct it and verify a regression case. |
| Coding, SQL or LLD | Supply executable code or a complete query, fixtures, expected results, edge cases and tests. Explain complexity, contracts and concurrency where relevant. |
| HLD | Estimate a workload, draw the architecture, trace data ownership, justify alternatives and rehearse overload, failure and recovery. |
| Incident | Reveal one signal at a time. Ask for a falsifiable hypothesis, safe mitigation, rollback limits, verification and prevention. |
| Project, behavioral or HR | Explain intent, use adaptable frameworks, give fictional worked responses, challenge claims with evidence and give private prompts. Keep facts consistent across rounds. |

## Stage 3 — Ordered domain syllabus

The order follows the locked directory. The domain-specific demonstrations below are acceptance examples, not the entire question pool. Work through the full scope of each bank using Stage 2.

### Languages and frontend

**01 · [Core Java](<SDE II Core Java - Ranked Questions.md>) · JAVA**

Language semantics, pass-by-value, static and final, wrappers, strings, equality, immutability, OOP, generics, collections, hashing, exceptions, streams, Optional, concurrency, JMM, executors, futures, virtual threads, JVM, GC, class loading, reflection, annotations, serialization and Java 8/17/21 migrations.

**Demonstrate understanding.** Trace a failed lookup, repair a race and defend a deadline across three calls. Compile code-reading cases including intended errors.

**02 · [Python](<SDE II Technical Interview Questions - Coverage Plan.md#python>) · PY**

CPython execution, names, identity, copies, collections, comprehensions, standard library, closures, decorators, generators, data model, MRO, context managers, threads, processes, GIL, asyncio, memory, typing, packaging, pytest, NumPy and pandas.

**Demonstrate understanding.** Measure a coroutine correctly, stream a file within a memory limit and diagnose a join that double-counts.

**03 · [JavaScript](<SDE II Technical Interview Questions - Coverage Plan.md#javascript>) · JS**

Scope, hoisting, closures, equality, prototypes, this, functions, arrays, references, promises, tasks and microtasks, debounce, throttle, DOM events, browser storage, cookies, CORS, fetch, cancellation and leaks.

**Demonstrate understanding.** Predict output, then prevent a stale autocomplete response and clean up the listener.

**04 · [TypeScript](<SDE II Technical Interview Questions - Coverage Plan.md#typescript>) · TS**

Inference, structural typing, interfaces, aliases, unions, intersections, nullability, narrowing, unknown and never, assertions, generics, keyof, indexed access, mapped and conditional types, infer, utilities, overloads, satisfies and typed UI contracts.

**Demonstrate understanding.** Model loading, failure and success, validate external JSON and prove invalid props fail type checking.

**05 · [React](<SDE II Technical Interview Questions - Coverage Plan.md#react>) · REACT**

JSX, render and commit, reconciliation, keys, hooks, effects, closures, Context, reducers, Redux Toolkit, Zustand, server state, forms, routing, performance, Suspense, rendering strategies, hydration, React 18/19, Next.js basics, HTML, CSS, accessibility and tests.

**Demonstrate understanding.** Repair an editable table after sorting, isolate re-renders and test keyboard and async behavior.

### Backend and persistence

**06 · [Spring Boot](<SDE II Technical Interview Questions - Coverage Plan.md#spring-boot>) · SPRING**

Boot startup, starters, configuration, IoC, bean lifecycle, scopes, injection, proxies, AOP, transactions, MVC, REST, validation, errors, security, caching, async, scheduling, Batch, HTTP clients, WebFlux basics, Actuator and testing.

**Demonstrate understanding.** Trace a request, prove which writes roll back and diagnose a bean missing in staging.

**07 · [FastAPI](<SDE II Technical Interview Questions - Coverage Plan.md#fastapi>) · FASTAPI**

ASGI, WSGI, Uvicorn, routing, validation, Pydantic, dependency lifetimes, middleware, auth, exceptions, blocking I/O, SQLAlchemy sessions, background work, streaming, WebSockets, OpenAPI, lifespan, testing and deployment.

**Demonstrate understanding.** Trace one request, expose event-loop blocking and test dependency cleanup on a failed response.

**08 · [JPA and Hibernate](<SDE II Technical Interview Questions - Coverage Plan.md#jpa-and-hibernate>) · JPA**

JDBC, ORM, JPA, Hibernate, Spring Data, entity states, persistence context, dirty checking, merge, flush, relationships, ownership, cascading, fetching, N+1, caches, JPQL, projections, specifications, pagination, locking, batching and pools.

**Demonstrate understanding.** Predict SQL, count actual queries and verify a concurrent update and paged read.

**09 · [SQL](<SDE II Technical Interview Questions - Coverage Plan.md#sql-and-relational-databases>) · SQL**

Schema, constraints, normalization, logical query order, joins, aggregates, NULL, subqueries, CTEs, windows, sets, views, procedures, triggers, indexes, plans, ACID, isolation, locks, MVCC, pagination, partitioning and data-store selection.

**Demonstrate understanding.** Execute queries on fixtures with ties, duplicates and missing matches. State the dialect and distinguish predicted from observed plans.

### AI engineering

**10 · [GenAI and LLM fundamentals](<SDE II Technical Interview Questions - Coverage Plan.md#genai-and-llm-fundamentals>) · GENAI**

SDE II ML basics, data splits, loss, gradients, evaluation, overfitting, tokens, embeddings, attention, transformer blocks, training, inference, alignment, fine-tuning, LoRA, sampling, prompts, structured output, hallucination, multimodal basics, latency and cost.

**Demonstrate understanding.** Explain a tiny attention calculation and choose prompting, retrieval, a tool or model adaptation for a changed requirement.

**11 · [RAG and vector databases](<SDE II Technical Interview Questions - Coverage Plan.md#rag-and-vector-databases>) · RAG**

Ingestion, parsing, OCR, metadata, chunking, embeddings, similarity, exact and approximate search, HNSW, lexical and hybrid retrieval, reranking, filters, citations, freshness, re-indexing, isolation, evaluation and cost.

**Demonstrate understanding.** Trace a stale policy answer and compute retrieval metrics separately from answer support.

**12 · [Agentic AI and MCP](<SDE II Technical Interview Questions - Coverage Plan.md#agentic-ai-and-mcp>) · AGENT**

Tools, argument validation, workflows, agent decisions, routing, orchestration, memory, human approval, recovery, MCP roles, resources, prompts, framework examples, untrusted input, authorization, evaluation and limits.

**Demonstrate understanding.** Trace a tool request through permission checks and recover an unknown outcome without repeating an action.

### Services and distributed infrastructure

**13 · [Microservices](<SDE II Technical Interview Questions - Coverage Plan.md#microservices>) · MS**

Boundaries, modular monoliths, DDD, communication, gateways, discovery, load balancing, resilience, deadlines, retries, sagas, outbox, inbox, idempotency, CQRS, contracts, testing, observability and migration.

**Demonstrate understanding.** Defend a service boundary and reconcile a payment when confirmation arrives late.

**14 · [Kafka and event-driven architecture](<SDE II Technical Interview Questions - Coverage Plan.md#kafka-and-event-driven-architecture>) · KAFKA**

Commands and events, broker architecture, partitions, ordering, KRaft, consumer groups, offsets, rebalancing, replication, acknowledgements, transactions, replay, lag, retries, poison events, retention, compaction, schema compatibility and Spring Kafka.

**Demonstrate understanding.** Trace a crash between two commits, preserve partition progress and calculate recovery from backlog.

**15 · [Distributed systems](<SDE II Technical Interview Questions - Coverage Plan.md#distributed-systems>) · DIST**

Partial failure, CAP, PACELC, consistency models, replication, partitioning, quorums, hashing, clocks, causality, consensus, elections, leases, fencing, coordination, distributed commits, conflict resolution and backpressure.

**Demonstrate understanding.** Draw a failure history and show which component rejects a stale writer.

**16 · [Networking and HTTP](<SDE II Technical Interview Questions - Coverage Plan.md#networking-and-http>) · NET**

Layering, IP, subnets, routes, DNS, TCP, UDP, sockets, TLS fundamentals, HTTP semantics, versions, pooling, timeouts, proxies, CDN, browser policy, caching, REST, RPC, WebSockets and SSE.

**Demonstrate understanding.** Locate a failed request hop and distinguish an exception from a gateway-generated status.

**17 · [Redis and caching](<SDE II Technical Interview Questions - Coverage Plan.md#redis-and-caching>) · REDIS**

Cache patterns, Redis data types, TTL, eviction, invalidation, consistency, stampedes, hot keys, atomic operations, rate limits, lock limitations, persistence, replication, Sentinel, Cluster, Pub/Sub and Streams.

**Demonstrate understanding.** Trace an invalidation race and constrain database load during a fleet-wide miss.

### Design and architecture

**18 · [Design Patterns](<SDE II Technical Interview Questions - Coverage Plan.md#design-patterns>) · PAT**

Object contracts, SOLID, composition, cohesion, coupling, simplicity, refactoring and all 23 GoF patterns across creation, structure and behavior. Compare alternatives and combinations.

**Demonstrate understanding.** Refactor checkout in Java 21 and explain when a simple mapping suffices. Map every pattern to a question or worked comparison.

**19 · [Low-Level Design](<SDE II Technical Interview Questions - Coverage Plan.md#low-level-design>) · LLD**

Requirements, responsibilities, UML, legal transitions, interfaces, resource lifetimes, data structures, concurrency, persistence, exceptions, extension and testing. Use the agreed machine-coding cases.

**Demonstrate understanding.** Build a Java 21 critical path, test concurrent callers and revise the model after a changed requirement.

**20 · [High-Level Design](<SDE II Technical Interview Questions - Coverage Plan.md#high-level-design>) · HLD**

Requirements, estimation, architecture, contracts, data models, partitioning, caching, queues, consistency, reliability, observability, cost and failure domains. Use the agreed system cases.

**Demonstrate understanding.** Quantify a workload, trace the busiest path, introduce a failure and defend an alternative. Use Java 21 for code where useful.

### Cloud and operations

**21 · [AWS and Cloud Fundamentals](<SDE II Technical Interview Questions - Coverage Plan.md#aws-and-cloud-fundamentals>) · AWS**

AWS-first compute, storage, database, networking, IAM, secrets, load balancing, messaging, monitoring, availability, disaster recovery and cost.

**Demonstrate understanding.** Draw a private application request path and justify each managed service against a simpler choice.

**22 · [Docker and Kubernetes](<SDE II Technical Interview Questions - Coverage Plan.md#docker-and-kubernetes>) · K8S**

Images, layers, builds, volumes, networking, registries, Kubernetes control plane, workloads, Services, Ingress, storage, configuration, probes, requests, limits, autoscaling, Helm and troubleshooting.

**Demonstrate understanding.** Distinguish a running Pod from a serving endpoint, inspect rollout evidence and verify recovery.

**23 · [DevOps, CI/CD and Engineering Practices](<SDE II Technical Interview Questions - Coverage Plan.md#devops-and-engineering-practices>) · DEVOPS**

Git, review, Maven, Gradle, dependencies, CI/CD, Jenkins, GitHub Actions, AWS pipelines, artifact promotion, tests, SonarQube, quality gates, release strategies, migrations, rollback, Terraform, CloudFormation and CDK.

**Demonstrate understanding.** Walk one immutable build through release and recover safely from a schema-incompatible rollout.

**24 · [Production Engineering and Troubleshooting](<SDE II Technical Interview Questions - Coverage Plan.md#production-engineering-and-troubleshooting>) · PROD**

Linux processes, files, memory, sockets, JVM diagnostics, logs, metrics, traces, SLOs, alerts, capacity, load tests, reliability, RTO, RPO and incident response.

**Demonstrate understanding.** Run staged incidents. Ask for the next check before revealing evidence and verify customer recovery after mitigation.

### Experience and ownership

**25 · [Project Deep Dive and Resume Defence](<SDE II Technical Interview Questions - Coverage Plan.md#project-deep-dive-and-resume-defence>) · PROJECT**

Business context, request path, technology choices, personal remit, scale, data, performance, security, quality, releases, costs, redesign and resume claims.

**Demonstrate understanding.** Defend one metric down to its source and explain where the evidence stops.

**26 · [Engineering Ownership and Behavioral Interviews](<SDE II Technical Interview Questions - Coverage Plan.md#engineering-ownership-and-behavioral-interviews>) · OWN**

Initiative, ambiguity, decisions, incidents, mistakes, conflict, feedback, mentoring, delivery, quality, cross-team influence, customer impact, ethics and reflection.

**Demonstrate understanding.** Answer a challenge about individual responsibility with a specific action, consequence and later change.

### Applied case inventories

Map these to main cases, variations or comparison exercises. Reuse an example only when the question tests a different level of reasoning. For a seat booking example, LLD implements the atomic transition, HLD chooses the architecture and Production diagnoses failures.

- **LLD.** Parking, movie booking, payments, elevator, expense sharing, vending, LRU and configurable eviction, rate limiter, notifications, logging, ATM, in-memory key-value store and database, library, food delivery, cab booking, scheduler, file system, document editor, cart, hotel, car rental, meeting rooms, inventory, roles and permissions, connection pool, pub-sub, workflow and rule engines.
- **HLD.** URL shortener, rate limiting, distributed cache, notifications, chat, feed, streaming, file sync, autocomplete, e-commerce, payments, ticketing, ride and food delivery, logging, job scheduling, assessment platform, video conferencing, AI chatbot, document RAG, real-time analytics and web crawling.
- **Production.** CPU, heap and container memory, latency, connection exhaustion, 5xx responses, restart loops, unhealthy routes, deployment and schema regression, backlog, Redis loss, traffic spike, disk exhaustion, missing logs, permissions, stale configuration, credential rotation, failed reconciliation, zone failure, restore and cost anomalies.

## Stage 4 — Complete the supplementary experience

1. Turn the [round drafts](<SDE II Interview Revision - Rounds and Templates.md>) into HR and hiring-manager preparation routes. Include career history, motivation, gaps, strengths, learning goals, expectations, availability, relocation, competing offers, recruiter questions, readiness, delivery risks and team influence. Answer novel prompts and link shared technical or behavioral questions by ID.
2. Provide the project fact sheet, engineering story bank and resume defence checklist as copyable blank worksheets. Test with fictional material. Keep real stories and metrics private.
3. Build connected interview paths for payment timeout, duplicate charge, seat booking, employee search, event volume, morning surge, Kafka recovery, cache failure, memory leak, Kubernetes release, database migration, CSV processing, frontend lag, authentication, notifications, hallucination, retrieval, agent failure, architecture defence, resume verification and incident ownership. Preserve the same assumptions across questions. For every turn include the decision, expected evidence and a worked answer or precise answer link.
4. Finish role routes for Java, full-stack, Python, AI, infrastructure, distributed systems and generalist SDE II. Finish round and symptom indexes. Link DSA and company-specific courses where appropriate. Supplementary prompts never inflate the 1,300.

## Stage 5 — Practice compatibility and release audit

- During the pilot and after every bank, verify prompt boundaries independently of the learner view. Follow the [source policy](<../skills/practice-interview/references/core/source-policy.md>) and [website publishing notes](<../website/README.md>). Keep a stable mapping between domain IDs and neutral practice keys. Test identical extraction after reordering. Fail closed on duplicated, missing or truncated prompts. Confirm no answers, hidden follow-ups, rank labels or related links appear in the neutral export.
- Keep existing company profiles, keys, public verification and checkpoints intact. Prepare local registry, guide and format integration for supported technical grilling, with reviewed prompt hashes, source references and tests. Keep preview-only materials outside live selection until published and verifiable. Record the distinction between offline compatibility and public availability.
- Check each bank for 50 distinct ranks and IDs, then the entire course for 1,300 distinct primary questions. Verify all coverage mappings, topic aliases, navigation paths, return links, generated files, example checks and pending cross-links. Investigate semantic duplicates even if IDs differ.
- Run website tests and production build using the repository instructions. Verify the course entry, search, sidebar, collapsed answers, mobile layout, code, diagrams and links in rendered output. Check Obsidian-compatible Markdown and actual vault behavior where available. State precisely which checks ran.
- Walk through a last-minute Top 10 review, a deeper Top 25 review, a topic lookup, a symptom lookup, a role route, a connected interview and neutral mock extraction. Correct gaps before declaring completion.
- Write a final report with per-bank counts, supplementary coverage, command results, known limits and links. No placeholders, unverified success claims or unresolved required defects. Local delivery is the goal. Publication remains a separate action.
