# SDE system design integration plan

**200 source routes checked · 27 December 2026.** See the [quality follow-up](<Revision Library - SDE System Design Quality Fixes.md>) for the scope of the post-audit checks. See the [implementation review](<Revision Library - SDE System Design Implementation Review.md>) for the final routes, results and rehearsal evidence. The [original review](<Revision Library - SDE System Design Topic Gap Review.md>) captures the 26 December baseline at `23480ed` plus local changes. The tables below preserve the starting sources and the actions taken.

[Work sequence](#work-sequence) · [Integration rules](#integration-rules) · [Publication checks](#publication-checks) · [Final verification](#final-verification)

**Goal.** A learner can start at one index, choose any of the 200 entries, read the relevant explanation, try a decision under pressure and verify the answer in both Obsidian and the built website. Keep the current [55-topic roadmap](<../Revision Library/Design Pattern and System Design/00.06 - Design Pattern and System Design - System Design Revision Roadmap.md>) for short reviews and classic designs.

## Work sequence

The study order stays 01–10. The recommended delivery order puts the largest gaps first once the shared navigation and prerequisite cases are ready. Each phase below has its own 20-item checklist. A row closes only after the teaching and navigation checks pass.

| Delivery | Work | Dependencies | Evidence before proceeding |
| --- | --- | --- | --- |
| 0 | Capture the baseline, assign IDs and pilot the new navigation | Current review and working tree | A quick review still works. A new topic opens a lesson and an answer. An intentionally broken destination fails validation. |
| 1 | Foundations, databases and distributed systems · 01–03 | Pilot | 60 verified routes, including the public SQL alternatives. Booking, retry and lease examples have consistent assumptions. |
| 2 | Security and privacy · 08 | Booking, shortener and recovery material already exist. Reuse 01–03 for terminology. | Six gaps addressed across two cases. Check the PII, tenant and audit routes. Running total 80. |
| 3 | Messaging and components · 04–05 | Event identity, ownership, replay, access and deletion rules | Three more gaps addressed. Rebuild a stream and a search index while updates continue. Running total 120. |
| 4 | Scalable patterns, reliability and production · 06–07 and 09 | Prior cases and public SQL alternatives | 60 more routes. Take one service from design through a failed deployment and recovery. Running total 180. |
| 5 | Advanced distributed systems · 10 | Leases, partitions, routing and observability | Four extensions, two explicitly bounded case studies and 20 routes. Running total 200. |
| 6 | Cross-course checks, learner trials and final report | All ten study phases | Reconcile the checklist and publish a local verification record. Record unresolved issues separately. |

### Baseline by study phase

Each count has exactly one action. **Keep** means at least one selected source already appears in the short roadmap tables. **Connect** means the selected sources are elsewhere in the library. Both categories still need an entry in the new index. **Extend**, **Create** and **Define** refer to the eight partial, five missing and two open entries.

| Phase | Keep | Connect | Extend | Create | Define |
| --- | ---: | ---: | ---: | ---: | ---: |
| [01 Foundations](#01-foundations) | 18 | 2 | 0 | 0 | 0 |
| [02 Database Design and Internals](#02-database-design-and-internals) | 15 | 5 | 0 | 0 | 0 |
| [03 Distributed Systems](#03-distributed-systems) | 18 | 2 | 0 | 0 | 0 |
| [04 Messaging and Kafka](#04-messaging-and-kafka) | 17 | 1 | 1 | 1 | 0 |
| [05 Core Components](#05-core-components) | 19 | 0 | 1 | 0 | 0 |
| [06 Scalable Patterns](#06-scalable-patterns) | 11 | 9 | 0 | 0 | 0 |
| [07 Reliability and Availability](#07-reliability-and-availability) | 14 | 6 | 0 | 0 | 0 |
| [08 Security and Privacy](#08-security-and-privacy) | 11 | 3 | 2 | 4 | 0 |
| [09 Infrastructure and Production](#09-infrastructure-and-production) | 10 | 10 | 0 | 0 | 0 |
| [10 Advanced Distributed](#10-advanced-distributed) | 5 | 9 | 4 | 0 | 2 |
| **Total** | **138** | **47** | **8** | **5** | **2** |

The **47 connections** and **13 teaching gaps** are different kinds of work. A passing link never closes a teaching gap. The two bounded examples adopted for this revision are recorded in phase 10. A repeated label keeps its own ID and must have a different test.

## Integration rules

- [x] **Preserve the baseline.** Snapshot the 200 IDs, exact titles, verdicts, evidence and prompts from the original review. Retain the original review as the before picture. Recheck changes since the snapshot, especially locally added AI lessons. Record any changed verdict with evidence.
- [x] **Create a companion index.** The companion is at `Design Pattern and System Design/00.07 - Design Pattern and System Design - SDE System Design Revision Index.md`. Use ten named sections of 20 compact rows. Include original ID and title, primary reading, practice link and one question to answer aloud. Put the long solutions in the owning lesson. Keep this maintenance plan outside the reader site.
- [x] **Wire the entry points.** Link the companion from Design 00.00, 00.01, 00.03, 00.06, Basics 04.00 and the Interview Preparation index. Update the Design syllabus and file hierarchy. Link each new lesson from its module index, relevant case and companion phase. Include a return path to that phase. Use distinct labels for a 15-minute review, full topic lookup and 45-minute case.
- [x] **Keep the existing contract.** The [roadmap checker](<check-system-design-roadmap.cjs>) verifies 57 rows and an exact list of navigation links. Add the companion link to its expected navigation and test its deletion. Preserve rows 54a/b and 55a/b, existing IDs, drills and case pairs. Use a separate checker for the companion’s 200 IDs.
- [x] **Pilot four rows.** Try 01.05 with a linked lesson, 02.11 with a local SQL source, 04.13 with a missing lesson and 08.12 with an AI exercise. Require the checker to distinguish verified coverage, a valid fallback, a pending gap and a dependency missing from a clean build. Never publish a placeholder link.
- [x] **Use one teaching standard.** A lesson starts with a decision and assumptions, explains the mechanism, works one example and breaks it with a changed constraint. End with a closed answer, one common mistake, a measurable check and links to the next case. For technical claims record authoritative references, applicable version and review date. Verify any runnable example from the documented starting state. Label paper exercises clearly.
- [x] **Record completion.** In each phase, keep one record per ID with the selected source and section, exercise or exact question ID, expected outcome, local result, rendered result, review date and outstanding issue. Derive totals from these records. Keep the initial status visible even after remediation.

## Publication checks

The current [course registry](<../website/src/courses.json>) omits SQL and PostgreSQL Engineering. The [publication rules](<../website/src/remark/public-notes.js>) exclude the course while it is unregistered. **30** reviewed entries reference that course. **Six** have only that course as evidence. This overlaps the five actions above and adds no topics.

Use the public SDE II bank as the default bridge. Keep the SQL deep links in the maintenance review for vault users. For the other 24 rows, verify that the remaining public sources actually teach the stated decision. Add a short worked section to the nearest public lesson if necessary. Keep the publication boundary intact. The [course discovery tests](<../website/tests/course-discovery.test.js>) also protect five private SQL planning documents.

| Topic | Public alternative | Verification |
| --- | --- | --- |
| 02.02 Schema Design | [SQL-035](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/06 - SQL Schema and constraints.md#sql-035>) | Identify keys and reject an invalid order line. |
| 02.03 Normalization | [SQL-036](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/06 - SQL Schema and constraints.md#sql-036>) | Normalize repeated data while keeping an invoice snapshot. |
| 02.05 SQL Internals | [SQL-023](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/04 - SQL Indexes and execution plans.md#sql-023>) · [SQL-026](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/04 - SQL Indexes and execution plans.md#sql-026>) | Relate page access and scan choice to skew. Add a heap-page trace if needed. |
| 02.08 Query Execution | [SQL-019](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/04 - SQL Indexes and execution plans.md#sql-019>) · [SQL-024](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/04 - SQL Indexes and execution plans.md#sql-024>) | Read estimated and actual work and compare join choices. |
| 02.11 Covering Indexes | [SQL-023](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/04 - SQL Indexes and execution plans.md#sql-023>) | Explain why visibility can force heap visits. |
| 06.10 Materialized Views | [SQL-046](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/08 - SQL Scaling and database design.md#sql-046>) | Choose a refresh policy from a freshness target. |

- [x] Check all 30 on a clean website build. The checklist marks these rows **SQL**. Verify the public alternative opens at the correct question or section. Compare the worked example with the original revision outcome before passing it.
- [x] Check AI Engineering 01.02, 01.03, 01.05, 01.06 and 03.03 against the release files. If an unpublished dependency is missing, include an independent applied example in the owning public lesson or leave the row pending.
- [x] Exercise all cross-course links from the site and the vault. Use exact question anchors in the bank. Derive rendered paths from the build, since file names and site routes can differ.

## How to use the phase checklists

**The ID in the first column is the supplied topic number.** Course numbers in the source column mean lesson numbers. The links there are the original starting points. All supporting links and original revision questions remain in the linked review for that phase. For Create and Extend rows the existing material is a starting point. The work described above each table supplies the missing part. Mark a row complete only after verifying the result against the original question and the phase test.

Lessons 04.21–04.27 are in the Design course’s **04 System Design Basics** folder. Use the numbered home once and cross-link related courses. The detailed cases below collectively implement the seven exercises from the review.

## 01 Foundations

**Build the entry path around one booking request.** Group 01–02 as scope, 03–08 as performance and scaling, 09–13 as the network path, 14–16 as caching and 17–20 as sizing. Keep the worked units in Design 04.04. Route scaling to Distributed Systems 06.04 and state ownership to Cloud 02.03.

- [x] Trace a cold request and a warm request to the same seat. Mark what is disposable at each hop, the durable owner and which timer the customer sees.
- [x] Ask for QPS, storage and bandwidth before choosing capacity. Change only the hit rate or number of zones. Distinguish p95 and p99 from a mean or one trace.
- **Pass when** a learner derives 1,000 origin reads/s from 20,000 reads/s at 95% hits, finds a 200/s shortfall with two 400/s pools, and explains what survives a replica replacement.

[Review evidence and prompts](<Revision Library - SDE System Design Topic Gap Review.md#01-foundations>) · [Plan overview](#baseline-by-study-phase)

| Done | ID | Topic | Action | First source to check |
| --- | --- | --- | --- | --- |
| ☑ | 01.01 | Requirements | Keep | [Design 04.01](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.01 - Design Pattern and System Design - Requirements and Quality Goals.md>) |
| ☑ | 01.02 | Functional vs Non-Functional | Keep | [Design 04.01](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.01 - Design Pattern and System Design - Requirements and Quality Goals.md>) |
| ☑ | 01.03 | Latency | Keep | [Design 04.20](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.20 - Design Pattern and System Design - Latency and Bottlenecks.md>) |
| ☑ | 01.04 | Throughput | Keep | [DS 06.02](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.02 - Distributed Systems - Finding the Bottleneck.md>) |
| ☑ | 01.05 | p95/p99 Percentiles | Keep | [DS 01.04](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.04 - Distributed Systems - Measuring What Users Experience.md>) |
| ☑ | 01.06 | Bottlenecks | Keep | [DS 06.02](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.02 - Distributed Systems - Finding the Bottleneck.md>) |
| ☑ | 01.07 | Vertical vs Horizontal Scaling | Connect | [DS 06.04](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.04 - Distributed Systems - When Adding Servers Reduces Capacity.md>) |
| ☑ | 01.08 | Stateless Services | Connect | [Cloud 02.03](<../Revision Library/Cloud Infrastructure and Platform Engineering/02 Docker and Containerization/02.03 - Cloud Infrastructure and Platform Engineering - Replace a Running Service.md>) |
| ☑ | 01.09 | DNS | Keep | [Cloud 03.02](<../Revision Library/Cloud Infrastructure and Platform Engineering/03 Infrastructure Networking/03.02 - Cloud Infrastructure and Platform Engineering - DNS TCP and TLS.md>) |
| ☑ | 01.10 | TCP/TLS | Keep | [Cloud 03.02](<../Revision Library/Cloud Infrastructure and Platform Engineering/03 Infrastructure Networking/03.02 - Cloud Infrastructure and Platform Engineering - DNS TCP and TLS.md>) |
| ☑ | 01.11 | HTTP | Keep | [Design 04.02](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.02 - Design Pattern and System Design - Request Lifecycle and HTTP.md>) |
| ☑ | 01.12 | Load Balancers | Keep | [Cloud 03.03](<../Revision Library/Cloud Infrastructure and Platform Engineering/03 Infrastructure Networking/03.03 - Cloud Infrastructure and Platform Engineering - Proxies and Connection Pools.md>) |
| ☑ | 01.13 | CDN | Keep | [Design 04.07](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.07 - Design Pattern and System Design - Caching and Freshness.md>) |
| ☑ | 01.14 | Caching Basics | Keep | [Design 04.07](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.07 - Design Pattern and System Design - Caching and Freshness.md>) |
| ☑ | 01.15 | TTL | Keep | [Design 04.07](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.07 - Design Pattern and System Design - Caching and Freshness.md>) |
| ☑ | 01.16 | Cache Invalidation | Keep | [Design 04.07](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.07 - Design Pattern and System Design - Caching and Freshness.md>) |
| ☑ | 01.17 | Back-of-Envelope Estimation | Keep | [Design 04.04](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.04 - Design Pattern and System Design - Capacity Estimates.md>) |
| ☑ | 01.18 | QPS Estimation | Keep | [Design 04.04](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.04 - Design Pattern and System Design - Capacity Estimates.md>) |
| ☑ | 01.19 | Storage Estimation | Keep | [Design 04.04](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.04 - Design Pattern and System Design - Capacity Estimates.md>) |
| ☑ | 01.20 | Bandwidth Estimation | Keep | [Design 04.04](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.04 - Design Pattern and System Design - Capacity Estimates.md>) |

## 02 Database Design and Internals

**Use one order history from schema to failure.** Group 01–04 around facts and queries, 05–11 around physical execution, 12–14 around concurrent writers, 15–19 around storage and distribution and 20 around resource limits.

- [x] Start with a repeated customer record. Preserve an invoice snapshot while normalizing mutable data. Show the keys, constraints and top two queries.
- [x] Compare a selective lookup with a broad scan. Remove one equality predicate. Read the plan, identify heap visits, then trace WAL, reader visibility and crash recovery as separate decisions.
- [x] Use two sessions and opposite lock order. Add a lagging replica, hot merchant and saturated connection pool. Link the SQL alternatives listed above. Confirm all 19 affected entries have a usable public path.
- **Pass when** the learner can explain a covering index that still reads the heap, a committed order missing from a replica and why additional API replicas can increase wait time.

[Review evidence and prompts](<Revision Library - SDE System Design Topic Gap Review.md#02-database-design-and-internals>) · [Plan overview](#baseline-by-study-phase)

| Done | ID | Topic | Action | First source to check |
| --- | --- | --- | --- | --- |
| ☑ | 02.01 | Data Modeling | Keep · SQL | [Design 04.05](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.05 - Design Pattern and System Design - Data Models and Access Patterns.md>) |
| ☑ | 02.02 | Schema Design | Connect · SQL | [SQL-035](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/06 - SQL Schema and constraints.md#sql-035>) |
| ☑ | 02.03 | Normalization | Connect · SQL | [SQL-036](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/06 - SQL Schema and constraints.md#sql-036>) |
| ☑ | 02.04 | Access Patterns | Keep · SQL | [Design 04.05](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.05 - Design Pattern and System Design - Data Models and Access Patterns.md>) |
| ☑ | 02.05 | SQL Internals | Connect · SQL | [SQL-023](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/04 - SQL Indexes and execution plans.md#sql-023>) · [SQL-026](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/04 - SQL Indexes and execution plans.md#sql-026>) |
| ☑ | 02.06 | WAL | Keep · SQL | [DS 04.02](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.02 - Distributed Systems - Commit and Crash Recovery.md>) |
| ☑ | 02.07 | MVCC | Keep · SQL | [DS 04.01](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.01 - Distributed Systems - Transactions and Concurrent Writes.md>) |
| ☑ | 02.08 | Query Execution | Connect · SQL | [SQL-019](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/04 - SQL Indexes and execution plans.md#sql-019>) · [SQL-024](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/04 - SQL Indexes and execution plans.md#sql-024>) |
| ☑ | 02.09 | B-Tree Indexes | Keep · SQL | [Design 04.05](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.05 - Design Pattern and System Design - Data Models and Access Patterns.md>) |
| ☑ | 02.10 | Composite Indexes | Keep · SQL | [Prep 08.03](<../Revision Library/Interview Preparation/08.03 - Database Decisions.md>) |
| ☑ | 02.11 | Covering Indexes | Connect · SQL | [SQL-023](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/04 - SQL Indexes and execution plans.md#sql-023>) |
| ☑ | 02.12 | ACID Transactions | Keep · SQL | [Design 04.06](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.06 - Design Pattern and System Design - Transactions and Concurrent Writes.md>) |
| ☑ | 02.13 | Isolation Levels | Keep · SQL | [Design 04.06](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.06 - Design Pattern and System Design - Transactions and Concurrent Writes.md>) |
| ☑ | 02.14 | Deadlocks | Keep · SQL | [Design 04.06](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.06 - Design Pattern and System Design - Transactions and Concurrent Writes.md>) |
| ☑ | 02.15 | SQL vs NoSQL | Keep · SQL | [Design 04.05](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.05 - Design Pattern and System Design - Data Models and Access Patterns.md>) |
| ☑ | 02.16 | Replication | Keep | [Design 04.08](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.08 - Design Pattern and System Design - Replication, Partitioning, and Consistency.md>) |
| ☑ | 02.17 | Partitioning | Keep · SQL | [DS 05.04](<../Revision Library/Distributed Systems/05 File and Name Services/05.04 - Distributed Systems - Shard Placement and Handoff.md>) |
| ☑ | 02.18 | Sharding | Keep · SQL | [DS 05.04](<../Revision Library/Distributed Systems/05 File and Name Services/05.04 - Distributed Systems - Shard Placement and Handoff.md>) |
| ☑ | 02.19 | Hot Partitions | Keep · SQL | [HLD-018](<../Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/03 - High-Level Design Storage and distribution.md#hld-018>) |
| ☑ | 02.20 | Connection Pools | Keep · SQL | [Cloud 03.03](<../Revision Library/Cloud Infrastructure and Platform Engineering/03 Infrastructure Networking/03.03 - Cloud Infrastructure and Platform Engineering - Proxies and Connection Pools.md>) |

## 03 Distributed Systems

**Trace the same uncertain operation across machines.** Group 01–08 around failures and authority, 09–11 around containment, 12–16 around durable effects, 17–19 around overload and 20 around agreement.

- [x] Pair Design 04.14 with Distributed Systems 01.03. Draw lease expiry, takeover and a paused worker returning. Point to the durable resource that checks a fence.
- [x] Contrast a lost response with a rejected write. Change the failure from a slow dependency to a partition. Test read-your-writes, quorum overlap, compensation and retry ownership.
- **Pass when** a learner rejects fence 41 after 42, handles a repeat under the same fence and distinguishes the role of an operation ID from ownership. Save the timeline for Phase 10.

[Review evidence and prompts](<Revision Library - SDE System Design Topic Gap Review.md#03-distributed-systems>) · [Plan overview](#baseline-by-study-phase)

| Done | ID | Topic | Action | First source to check |
| --- | --- | --- | --- | --- |
| ☑ | 03.01 | Partial Failure | Keep | [DS 01.01](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.01 - Distributed Systems - System Models and Partial Failure.md>) |
| ☑ | 03.02 | Timeouts | Keep | [DS 03.02](<../Revision Library/Distributed Systems/03 Objects and Remote Invocation/03.02 - Distributed Systems - Timeouts and Safe Retries.md>) |
| ☑ | 03.03 | CAP Theorem | Keep | [DIST-001](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/15 Distributed systems/01 - Distributed systems Failures and consistency.md#dist-001>) |
| ☑ | 03.04 | Consistency Models | Keep | [DS 04.03](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.03 - Distributed Systems - Shared Memory and Consistency Models.md>) |
| ☑ | 03.05 | Read-Your-Writes | Keep | [Design 04.08](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.08 - Design Pattern and System Design - Replication, Partitioning, and Consistency.md>) |
| ☑ | 03.06 | Quorums | Keep | [DIST-011](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/15 Distributed systems/02 - Distributed systems Replication and quorums.md#dist-011>) |
| ☑ | 03.07 | Leader Election | Keep | [DS 02.03](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.03 - Distributed Systems - Agreement, Elections and Quorums.md>) |
| ☑ | 03.08 | Split-Brain | Keep · SQL | [DIST-031](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/15 Distributed systems/04 - Distributed systems Consensus and coordination.md#dist-031>) |
| ☑ | 03.09 | Retries & Backoff | Keep | [Design 04.10](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.10 - Design Pattern and System Design - Partial Failure and Resilience.md>) |
| ☑ | 03.10 | Circuit Breakers | Keep | [MS 06.02](<../Revision Library/Microservices Architecture/06 Capacity and Failure Isolation/06.02 - Microservices Architecture - Bound the Damage.md>) |
| ☑ | 03.11 | Bulkheads | Keep | [MS 06.02](<../Revision Library/Microservices Architecture/06 Capacity and Failure Isolation/06.02 - Microservices Architecture - Bound the Damage.md>) |
| ☑ | 03.12 | Distributed Transactions | Keep | [DS 04.02](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.02 - Distributed Systems - Commit and Crash Recovery.md>) |
| ☑ | 03.13 | Saga Pattern | Keep | [MS 04.02](<../Revision Library/Microservices Architecture/04 Workflows Across Data Owners/04.02 - Microservices Architecture - Coordinate a Saga.md>) |
| ☑ | 03.14 | Distributed Locking | Connect | [Design 04.14](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.14 - Design Pattern and System Design - Database Locking and Distributed Leases.md>) |
| ☑ | 03.15 | Fencing Tokens | Connect | [DS 01.03](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.03 - Distributed Systems - Mutual Exclusion, Tokens and Leases.md>) |
| ☑ | 03.16 | Idempotency | Keep | [Design 04.13](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.13 - Design Pattern and System Design - Idempotency and Safe Retries.md>) |
| ☑ | 03.17 | Overload Handling | Keep | [DS 06.05](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.05 - Distributed Systems - Protecting an Overloaded Service.md>) |
| ☑ | 03.18 | Rate Limiting | Keep | [Design 04.10](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.10 - Design Pattern and System Design - Partial Failure and Resilience.md>) |
| ☑ | 03.19 | Backpressure | Keep | [DS 06.05](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.05 - Distributed Systems - Protecting an Overloaded Service.md>) |
| ☑ | 03.20 | Consensus Basics | Keep | [DS 02.03](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.03 - Distributed Systems - Agreement, Elections and Quorums.md>) |

## 04 Messaging and Kafka

**Create Design 04.21 · Revenue processing with Kafka Streams and Schema Registry.** Group 01–08 as log mechanics, 09–11 as durable recovery, 12–17 as processing and contracts, 18–20 as operation. Link from Design 04.16, Prep 11.01 and the Kafka interview index. Keep the generic stream processing question separate.

- [x] **04.13 · Create.** Choose a documented library version. Draw input topics, key selection, repartitioning, a stream–table enrichment, a windowed aggregation, local state, changelog and output. Trace a restart with the same application identity. Identify effects outside Kafka.
- [x] **04.17 · Extend.** Name the registry implementation and serialization format. Declare the subject strategy and compatibility mode. Record one accepted evolution and one rejected change with reader/writer direction. Decode old bytes by writer schema ID. Separate registry unavailability from an invalid record.
- [x] **Test fixture.** Place a 100-unit purchase and a 20-unit refund in one five-minute window. Deliver the refund at 10:08 with event time 10:03. Set the stream time and grace rule explicitly. Repeat the same business event with another offset, restart, then send an event beyond grace.
- **Pass when** the accepted refund leaves 80 exactly once before and after recovery, the late event has an explained disposition, a rejected schema never reaches deployment and the learner can explain why a business duplicate needs its own rule.

[Review evidence and prompts](<Revision Library - SDE System Design Topic Gap Review.md#04-messaging-and-kafka>) · [Plan overview](#baseline-by-study-phase)

| Done | ID | Topic | Action | First source to check |
| --- | --- | --- | --- | --- |
| ☑ | 04.01 | Messaging Fundamentals | Keep | [Design 04.09](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.09 - Design Pattern and System Design - Queues and Reliable Delivery.md>) |
| ☑ | 04.02 | Kafka Architecture | Keep | [KAFKA-001](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/14 Kafka and event-driven architecture/01 - Kafka and event-driven architecture Events and architecture.md#kafka-001>) |
| ☑ | 04.03 | Partitions | Keep | [Design 04.16](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.16 - Design Pattern and System Design - Kafka and Messaging Choices.md>) |
| ☑ | 04.04 | Consumer Groups | Keep | [KAFKA-024](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/14 Kafka and event-driven architecture/04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-024>) |
| ☑ | 04.05 | Offsets | Keep | [KAFKA-026](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/14 Kafka and event-driven architecture/04 - Kafka and event-driven architecture Consumer groups and offsets.md#kafka-026>) |
| ☑ | 04.06 | Delivery Guarantees | Keep | [KAFKA-033](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/14 Kafka and event-driven architecture/05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-033>) |
| ☑ | 04.07 | Exactly-Once | Keep | [KAFKA-036](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/14 Kafka and event-driven architecture/05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-036>) |
| ☑ | 04.08 | Ordering | Keep | [Design 04.16](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.16 - Design Pattern and System Design - Kafka and Messaging Choices.md>) |
| ☑ | 04.09 | Outbox Pattern | Keep | [MS 04.03](<../Revision Library/Microservices Architecture/04 Workflows Across Data Owners/04.03 - Microservices Architecture - Recover Unfinished Work.md>) |
| ☑ | 04.10 | Queue Processing | Keep | [Design 04.09](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.09 - Design Pattern and System Design - Queues and Reliable Delivery.md>) |
| ☑ | 04.11 | Dead Letter Queues | Keep | [KAFKA-035](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/14 Kafka and event-driven architecture/05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-035>) |
| ☑ | 04.12 | Stream Processing | Connect | [HLD-038](<../Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/06 - High-Level Design Platforms and processing.md#hld-038>) |
| ☑ | 04.13 | Kafka Streams | Create | [KAFKA-014](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/14 Kafka and event-driven architecture/02 - Kafka and event-driven architecture Partitions and ordering.md#kafka-014>) |
| ☑ | 04.14 | Fanout | Keep | [Design 05.14](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.14 - Design Pattern and System Design - Real-Time Feed Worked Design.md>) |
| ☑ | 04.15 | Pub/Sub | Keep | [Design 04.09](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.09 - Design Pattern and System Design - Queues and Reliable Delivery.md>) |
| ☑ | 04.16 | Event Sourcing | Keep | [MS 05.03](<../Revision Library/Microservices Architecture/05 Queries and Event History/05.03 - Microservices Architecture - Choose the Source of Truth.md>) |
| ☑ | 04.17 | Schema Registry | Extend | [KAFKA-038](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/14 Kafka and event-driven architecture/05 - Kafka and event-driven architecture Delivery and recovery.md#kafka-038>) |
| ☑ | 04.18 | Backpressure | Keep | [Design 04.16](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.16 - Design Pattern and System Design - Kafka and Messaging Choices.md>) |
| ☑ | 04.19 | Lag Monitoring | Keep | [Design 04.16](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.16 - Design Pattern and System Design - Kafka and Messaging Choices.md>) |
| ☑ | 04.20 | Event-Driven Design | Keep | [KAFKA-003](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/14 Kafka and event-driven architecture/01 - Kafka and event-driven architecture Events and architecture.md#kafka-003>) |

## 05 Core Components

**Extend the search case with Design 04.22 · Elasticsearch catalog exercise.** Group 01–04 as interfaces, 05–08 as storage and processing, 09–12 as search and delivery, 13–18 as identity and observability, 19–20 as complete components. Link from Design 05.11–05.12 and HLD-032’s study route.

- [x] **05.10 · Extend.** Keep the existing OpenSearch example. Supply an Elasticsearch-specific mapping for SKU, product name, tenant and version. Show an analyzed text query and an exact lookup, expected hits and the effect of refresh. The [8.19.6 runtime record](<check-sde-elasticsearch.json>) covers the tested fixture.
- [x] Load two near-identical product names, a same-name item in another tenant and a removed item. Rebuild while an edit and deletion arrive. Compare source versions, visible IDs and counts before switching the read alias. Rehearse rollback with a caught-up old index.
- **Pass when** exact and text queries produce the stated distinct sets, no unauthorized result appears, an older backfill cannot revive a deletion and an unsafe rollback is refused.

[Review evidence and prompts](<Revision Library - SDE System Design Topic Gap Review.md#05-core-components>) · [Plan overview](#baseline-by-study-phase)

| Done | ID | Topic | Action | First source to check |
| --- | --- | --- | --- | --- |
| ☑ | 05.01 | API Design | Keep | [Design 04.03](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.03 - Design Pattern and System Design - APIs and Access Control.md>) |
| ☑ | 05.02 | REST | Keep | [Design 04.17](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.17 - Design Pattern and System Design - Choosing REST, GraphQL and gRPC.md>) |
| ☑ | 05.03 | gRPC | Keep | [Design 04.17](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.17 - Design Pattern and System Design - Choosing REST, GraphQL and gRPC.md>) |
| ☑ | 05.04 | API Gateway | Keep | [MS 03.01](<../Revision Library/Microservices Architecture/03 Routing and Trust Across Services/03.01 - Microservices Architecture - Edge Composition and Fan-out.md>) |
| ☑ | 05.05 | Caching Systems | Keep | [Design 04.07](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.07 - Design Pattern and System Design - Caching and Freshness.md>) |
| ☑ | 05.06 | Redis | Keep | [Design 04.15](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.15 - Design Pattern and System Design - Redis in System Design.md>) |
| ☑ | 05.07 | Object Storage | Keep | [Cloud 08.02](<../Revision Library/Cloud Infrastructure and Platform Engineering/08 Cloud Infrastructure/08.02 - Cloud Infrastructure and Platform Engineering - Compute Identity and Storage.md>) |
| ☑ | 05.08 | File Processing | Keep | [CSV processing](<../Revision Library/SDE II Interview Questions and Answers/09 Cross-Domain Grilling/12 - CSV processing.md>) |
| ☑ | 05.09 | Search Systems | Keep | [Design 05.12](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.12 - Design Pattern and System Design - Search and Reindexing Worked Design.md>) |
| ☑ | 05.10 | Elasticsearch | Extend | [Design 05.12](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.12 - Design Pattern and System Design - Search and Reindexing Worked Design.md>) |
| ☑ | 05.11 | Notification Systems | Keep | [Design 05.07](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.07 - Design Pattern and System Design - Notification Delivery Worked Design.md>) |
| ☑ | 05.12 | WebSockets | Keep | [Design 05.18](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.18 - Design Pattern and System Design - Chat and Messaging Worked Design.md>) |
| ☑ | 05.13 | Authentication | Keep | [Design 04.18](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.18 - Design Pattern and System Design - Sign-in, Delegation and Sessions.md>) |
| ☑ | 05.14 | OAuth & JWT | Keep | [Design 04.18](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.18 - Design Pattern and System Design - Sign-in, Delegation and Sessions.md>) |
| ☑ | 05.15 | Observability | Keep | [Cloud 12.01](<../Revision Library/Cloud Infrastructure and Platform Engineering/12 Production Reliability/12.01 - Cloud Infrastructure and Platform Engineering - Metrics Traces and Coverage.md>) |
| ☑ | 05.16 | Metrics | Keep | [Cloud 12.01](<../Revision Library/Cloud Infrastructure and Platform Engineering/12 Production Reliability/12.01 - Cloud Infrastructure and Platform Engineering - Metrics Traces and Coverage.md>) |
| ☑ | 05.17 | Logging | Keep | [HLD-036](<../Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/06 - High-Level Design Platforms and processing.md#hld-036>) |
| ☑ | 05.18 | Distributed Tracing | Keep | [MS-044](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/13 Microservices/06 - Microservices Delivery and diagnosis.md#ms-044>) |
| ☑ | 05.19 | Rate Limiter | Keep | [HLD-016](<../Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/03 - High-Level Design Storage and distribution.md#hld-016>) |
| ☑ | 05.20 | URL Shortener | Keep | [Design 05.06](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.06 - Design Pattern and System Design - URL Redirection Worked Design.md>) |

## 06 Scalable Patterns

**Connect nine dispersed pattern lessons through a checkout migration.** Group 01–05 around boundaries and composition, 06–11 around work and derived data, 12–16 around tenancy and migration, 17–20 around ownership and coordination.

- [x] Draw a context map for Booking and Payment, including who owns each fact. Move one reader behind an adapter. Identify the old writer, new writer, switchover evidence and reversal boundary.
- [x] Compare a live screen with a materialized view, including refresh cost and lag. Add a scheduled repair, a noisy tenant and a proxy retry. Explain when a sidecar or mesh changes the failure path.
- **Pass when** the learner chooses a source of truth, names a reason to keep a module together and demonstrates how a duplicated event or interrupted migration recovers without two writers.

[Review evidence and prompts](<Revision Library - SDE System Design Topic Gap Review.md#06-scalable-patterns>) · [Plan overview](#baseline-by-study-phase)

| Done | ID | Topic | Action | First source to check |
| --- | --- | --- | --- | --- |
| ☑ | 06.01 | Service Decomposition | Keep | [MS 01.01](<../Revision Library/Microservices Architecture/01 Service Boundaries and Ownership/01.01 - Microservices Architecture - Reasons to Split.md>) |
| ☑ | 06.02 | Domain-Driven Design | Connect | [MS 01.02](<../Revision Library/Microservices Architecture/01 Service Boundaries and Ownership/01.02 - Microservices Architecture - Model the Domain.md>) |
| ☑ | 06.03 | Microservices Patterns | Connect | [MS 01.03](<../Revision Library/Microservices Architecture/01 Service Boundaries and Ownership/01.03 - Microservices Architecture - Private Data and Public Contracts.md>) |
| ☑ | 06.04 | Backend for Frontend | Keep | [MS 03.01](<../Revision Library/Microservices Architecture/03 Routing and Trust Across Services/03.01 - Microservices Architecture - Edge Composition and Fan-out.md>) |
| ☑ | 06.05 | Fanout & Aggregation | Keep | [MS 03.01](<../Revision Library/Microservices Architecture/03 Routing and Trust Across Services/03.01 - Microservices Architecture - Edge Composition and Fan-out.md>) |
| ☑ | 06.06 | Workload Shaping | Keep | [MS 06.03](<../Revision Library/Microservices Architecture/06 Capacity and Failure Isolation/06.03 - Microservices Architecture - Share a Scarce Resource.md>) |
| ☑ | 06.07 | Scheduling | Connect | [MS 09.02](<../Revision Library/Microservices Architecture/09 Worked Designs/09.02 - Microservices Architecture - Distributed Job Scheduler.md>) |
| ☑ | 06.08 | Workflow Orchestration | Keep | [MS 04.02](<../Revision Library/Microservices Architecture/04 Workflows Across Data Owners/04.02 - Microservices Architecture - Coordinate a Saga.md>) |
| ☑ | 06.09 | Data Pipelines | Keep · SQL | [KAFKA-050](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/14 Kafka and event-driven architecture/06 - Kafka and event-driven architecture Operations and integration.md#kafka-050>) |
| ☑ | 06.10 | Materialized Views | Connect · SQL | [SQL-046](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/08 - SQL Scaling and database design.md#sql-046>) |
| ☑ | 06.11 | CQRS | Keep | [MS 05.01](<../Revision Library/Microservices Architecture/05 Queries and Event History/05.01 - Microservices Architecture - Compose or Project a Query.md>) |
| ☑ | 06.12 | Multi-Tenant Architecture | Connect | [Cloud 11.01](<../Revision Library/Cloud Infrastructure and Platform Engineering/11 Fleets and Regions/11.01 - Cloud Infrastructure and Platform Engineering - Cells and Failure Domains.md>) |
| ☑ | 06.13 | Strangler Pattern | Connect | [MS 07.01](<../Revision Library/Microservices Architecture/07 Extraction Testing and Safe Rollout/07.01 - Microservices Architecture - Introduce a Boundary Gradually.md>) |
| ☑ | 06.14 | Anti-Corruption Layer | Connect | [MS 01.02](<../Revision Library/Microservices Architecture/01 Service Boundaries and Ownership/01.02 - Microservices Architecture - Model the Domain.md>) |
| ☑ | 06.15 | Sidecar Pattern | Connect | [Cloud 05.01](<../Revision Library/Cloud Infrastructure and Platform Engineering/05 Workload Management/05.01 - Cloud Infrastructure and Platform Engineering - Choose a Workload Controller.md>) |
| ☑ | 06.16 | Service Mesh | Keep | [MS 03.02](<../Revision Library/Microservices Architecture/03 Routing and Trust Across Services/03.02 - Microservices Architecture - Discovery and Endpoint Selection.md>) |
| ☑ | 06.17 | Choreography vs Orchestration | Keep | [MS-021](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/13 Microservices/03 - Microservices Transactions and recovery.md#ms-021>) |
| ☑ | 06.18 | API Composition | Keep | [MS 05.01](<../Revision Library/Microservices Architecture/05 Queries and Event History/05.01 - Microservices Architecture - Compose or Project a Query.md>) |
| ☑ | 06.19 | Database per Service | Connect | [MS 01.03](<../Revision Library/Microservices Architecture/01 Service Boundaries and Ownership/01.03 - Microservices Architecture - Private Data and Public Contracts.md>) |
| ☑ | 06.20 | Event-Driven Patterns | Keep | [MS 04.03](<../Revision Library/Microservices Architecture/04 Workflows Across Data Owners/04.03 - Microservices Architecture - Recover Unfinished Work.md>) |

## 07 Reliability and Availability

**Turn reliability topics into a failure rehearsal.** Group 01–03 as commitments, 04–10 as continuity, 11–16 as experiments and adaptation, 17–20 as response and learning.

- [x] Connect the Cloud 12.03 controlled delay exercise to load testing and the Cloud 15 incident cases. Give each experiment a hypothesis, a baseline, an exposure limit, an abort condition and recovery evidence.
- [x] Work a zone loss followed by a bad data change. Compare failover and restore. Preserve the distinction between the recovered data boundary and service reopening. Add a backlog that remains after new requests recover.
- **Pass when** a learner spots a failing cohort hidden in the aggregate, stops the trial, checks spare capacity and proves earlier obligations were completed. The postmortem assigns an owner and a repeatable prevention test.

[Review evidence and prompts](<Revision Library - SDE System Design Topic Gap Review.md#07-reliability-and-availability>) · [Plan overview](#baseline-by-study-phase)

| Done | ID | Topic | Action | First source to check |
| --- | --- | --- | --- | --- |
| ☑ | 07.01 | Reliability Engineering | Keep | [MS 08.02](<../Revision Library/Microservices Architecture/08 Operating a Changing Fleet/08.02 - Microservices Architecture - Observe a User Outcome.md>) |
| ☑ | 07.02 | SLO & SLI | Keep | [DS 01.04](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.04 - Distributed Systems - Measuring What Users Experience.md>) |
| ☑ | 07.03 | Error Budgets | Keep | [Cloud 12.03](<../Revision Library/Cloud Infrastructure and Platform Engineering/12 Production Reliability/12.03 - Cloud Infrastructure and Platform Engineering - Alerting and Incident Reconstruction.md>) |
| ☑ | 07.04 | High Availability | Connect | [Cloud 11.01](<../Revision Library/Cloud Infrastructure and Platform Engineering/11 Fleets and Regions/11.01 - Cloud Infrastructure and Platform Engineering - Cells and Failure Domains.md>) |
| ☑ | 07.05 | Redundancy | Keep | [Design 04.04](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.04 - Design Pattern and System Design - Capacity Estimates.md>) |
| ☑ | 07.06 | Failover | Keep | [Cloud 11.02](<../Revision Library/Cloud Infrastructure and Platform Engineering/11 Fleets and Regions/11.02 - Cloud Infrastructure and Platform Engineering - Discovery and Regional Routing.md>) |
| ☑ | 07.07 | Disaster Recovery | Keep · SQL | [Design 04.11](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.11 - Design Pattern and System Design - Security and Production Operations.md>) |
| ☑ | 07.08 | RPO & RTO | Keep | [Design 04.11](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.11 - Design Pattern and System Design - Security and Production Operations.md>) |
| ☑ | 07.09 | Backups | Keep · SQL | [DS 04.02](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.02 - Distributed Systems - Commit and Crash Recovery.md>) |
| ☑ | 07.10 | Multi-AZ Design | Keep | [Design 04.04](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.04 - Design Pattern and System Design - Capacity Estimates.md>) |
| ☑ | 07.11 | Chaos Testing | Keep | [Cloud 12.03](<../Revision Library/Cloud Infrastructure and Platform Engineering/12 Production Reliability/12.03 - Cloud Infrastructure and Platform Engineering - Alerting and Incident Reconstruction.md>) |
| ☑ | 07.12 | Capacity Planning | Keep | [Design 04.04](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.04 - Design Pattern and System Design - Capacity Estimates.md>) |
| ☑ | 07.13 | Resilience Testing | Connect | [DEVOPS-030](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/23 DevOps, CI-CD and Engineering Practices/04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-030>) |
| ☑ | 07.14 | Graceful Degradation | Keep | [DS 06.05](<../Revision Library/Distributed Systems/06 Scheduling and Load Balancing/06.05 - Distributed Systems - Protecting an Overloaded Service.md>) |
| ☑ | 07.15 | Health Checks | Keep | [Design 04.02](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.02 - Design Pattern and System Design - Request Lifecycle and HTTP.md>) |
| ☑ | 07.16 | Auto-Scaling | Connect | [Cloud 07.02](<../Revision Library/Cloud Infrastructure and Platform Engineering/07 Scheduling and Autoscaling/07.02 - Cloud Infrastructure and Platform Engineering - Pod Scaling and Queue Demand.md>) |
| ☑ | 07.17 | Incident Response | Connect | [PROD-001](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/24 Production Engineering and Troubleshooting/01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-001>) |
| ☑ | 07.18 | Postmortems | Connect | [PROD-049](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/24 Production Engineering and Troubleshooting/06 - Production Engineering and Troubleshooting Recovery and ownership.md#prod-049>) |
| ☑ | 07.19 | Load Testing | Connect | [PROD-039](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/24 Production Engineering and Troubleshooting/05 - Production Engineering and Troubleshooting Reliability and capacity.md#prod-039>) |
| ☑ | 07.20 | Throttling | Keep | [Design 04.10](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.10 - Design Pattern and System Design - Partial Failure and Resilience.md>) |

## 08 Security and Privacy

**Prioritize two security cases.** Organize 01–06 around identity and API boundaries, 07–12 around data protection, 13–15 around isolation and evidence, and 16–20 around web risks and assurance. Link from Design 04.11 and 04.18, Prep 11.02, the booking and shortener designs and the security references. Explicitly route PII, tenant isolation and audit logs back into these cases.

### Booking records and recovery

**Create Design 04.23 · Protecting and recovering booking records.** Use one fictional customer, a verified booking, a deletion request and an older backup. Include a lifecycle diagram and an evidence table.

- [x] **08.08 · Extend encryption at rest.** Inventory the primary, replicas, exports, logs and backups. Name the service and key owners, the intended readers and the recovery dependency. Rehearse rotation, an unavailable key and access to an older backup. Require proof that restored records are usable and restricted.
- [x] **08.11 · Create GDPR revision.** Use a fictional request and document assumptions. Separate product policy, legal interpretation and engineering actions. Include verification, data discovery, access or erasure workflow, exceptions for review, derived copies, restore handling and confirmation. Check the final lesson against primary EU guidance and record the date.
- [x] **08.20 · Create compliance practice.** Take a specified access-review requirement through owner, control, evidence, review date, exception, remediation and retest. Include a failed example where a ticket is closed but permission remains. Explain the service provider and application responsibilities.
- **Pass when** a reader can show an authorized restore after rotation, an isolated restore with a deletion reapplied, a denied cross-tenant read and the evidence that closes the control exception. Check that the evidence avoids retaining the removed payload.

### Public links under suspicious traffic

**Create Design 04.24 · Protecting a public URL shortener.** Link to the original URL case, its cache invalidation decision and Phase 07’s incident rehearsal.

- [x] **08.16 · Create OWASP web coverage.** Choose and date the official web application edition. Map each of its ten identifiers to an asset, relevant failure, control, owner and observable check. Explain any inapplicable category and give a second relevant service example. Keep the AI checklist clearly labeled.
- [x] **08.17 · Extend abuse prevention.** Compare a legitimate popular link with suspicious account activity. Define review signals, reversible restrictions, escalation, correction of mistaken decisions and measures of harm to legitimate users.
- [x] **08.18 · Create DDoS protection.** Run a defensive tabletop with simulated traffic and capacity charts. Distinguish upstream saturation from origin overload. Assign provider escalation, edge protection, origin access, admission priorities, degradation and staged restoration. Use synthetic observations only.
- **Pass when** every web category has a tested decision, a false block can be reversed, and the responder distinguishes what a local limiter can protect from what needs upstream action. Require separate evidence for all six topics.

[Review evidence and prompts](<Revision Library - SDE System Design Topic Gap Review.md#08-security-and-privacy>) · [Plan overview](#baseline-by-study-phase)

| Done | ID | Topic | Action | First source to check |
| --- | --- | --- | --- | --- |
| ☑ | 08.01 | Security Fundamentals | Keep | [Prep 11.02](<../Revision Library/Interview Preparation/11.02 - Booking Across Boundaries.md>) |
| ☑ | 08.02 | Authentication | Keep | [Design 04.18](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.18 - Design Pattern and System Design - Sign-in, Delegation and Sessions.md>) |
| ☑ | 08.03 | Authorization | Keep | [MS 03.03](<../Revision Library/Microservices Architecture/03 Routing and Trust Across Services/03.03 - Microservices Architecture - Workload Identity and Tenant Trust.md>) |
| ☑ | 08.04 | OAuth 2.0 | Keep | [Design 04.18](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.18 - Design Pattern and System Design - Sign-in, Delegation and Sessions.md>) |
| ☑ | 08.05 | JWT | Keep | [SPRING-033](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/06 Spring Boot/05 - Spring Boot Spring Security.md#spring-033>) |
| ☑ | 08.06 | API Security | Keep | [Design 04.03](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.03 - Design Pattern and System Design - APIs and Access Control.md>) |
| ☑ | 08.07 | Encryption in Transit | Keep | [Cloud 03.02](<../Revision Library/Cloud Infrastructure and Platform Engineering/03 Infrastructure Networking/03.02 - Cloud Infrastructure and Platform Engineering - DNS TCP and TLS.md>) |
| ☑ | 08.08 | Encryption at Rest | Extend · SQL | [AWS-021](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/21 AWS and Cloud Fundamentals/03 - AWS and Cloud Fundamentals Identity and security.md#aws-021>) |
| ☑ | 08.09 | Secrets Management | Keep | [DEVOPS-008](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/23 DevOps, CI-CD and Engineering Practices/01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-008>) |
| ☑ | 08.10 | Data Privacy | Keep · SQL | [Prep 11.02](<../Revision Library/Interview Preparation/11.02 - Booking Across Boundaries.md>) |
| ☑ | 08.11 | GDPR | Create · SQL | [HLD-028](<../Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/04 - High-Level Design Messaging and collaboration.md#hld-028>) |
| ☑ | 08.12 | PII Handling | Connect | [AI 01.02](<../Revision Library/AI Engineering/01 AI Security/01.02 - AI Engineering - Intake and privacy.md>) |
| ☑ | 08.13 | Tenant Isolation | Connect · SQL | [MS 03.03](<../Revision Library/Microservices Architecture/03 Routing and Trust Across Services/03.03 - Microservices Architecture - Workload Identity and Tenant Trust.md>) |
| ☑ | 08.14 | RBAC | Keep | [Cloud 10.02](<../Revision Library/Cloud Infrastructure and Platform Engineering/10 Infrastructure and Delivery/10.02 - Cloud Infrastructure and Platform Engineering - Manifests Artifacts and GitOps.md>) |
| ☑ | 08.15 | Audit Logs | Connect | [MS-011](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/13 Microservices/02 - Microservices Contracts and communication.md#ms-011>) |
| ☑ | 08.16 | OWASP Top 10 | Create | [Prep 11.02](<../Revision Library/Interview Preparation/11.02 - Booking Across Boundaries.md>) |
| ☑ | 08.17 | Abuse Prevention | Extend | [Design 05.06](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.06 - Design Pattern and System Design - URL Redirection Worked Design.md>) |
| ☑ | 08.18 | DDoS Protection | Create | [HLD-034](<../Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/05 - High-Level Design Media and discovery.md#hld-034>) |
| ☑ | 08.19 | Input Validation | Keep | [Design 05.06](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.06 - Design Pattern and System Design - URL Redirection Worked Design.md>) |
| ☑ | 08.20 | Compliance | Create · SQL | [MS-011](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/13 Microservices/02 - Microservices Contracts and communication.md#ms-011>) |

## 09 Infrastructure and Production

**Connect ten operational routes through a single rollout.** Group 01–03 around compute, 04–08 around delivery, 09–12 around diagnosis, 13–18 around operations and cost, 19–20 around discovery and configuration.

- [x] Start from a known artifact, infrastructure change and configuration revision. Trace image startup, readiness, discovery and rollout. Inject a bad configuration in a paper drill and compare rollback with a forward repair.
- [x] Link the profiling answers and production simulations. Ask for repeated samples, useful completions per CPU unit and cost per successful operation. Give a second responder a runbook with an ambiguous retry and have them identify the missing check.
- **Pass when** a responder can identify the active version, stop expansion, verify recovery, hand over outstanding work and revise the runbook so another person can execute it independently.

[Review evidence and prompts](<Revision Library - SDE System Design Topic Gap Review.md#09-infrastructure-and-production>) · [Plan overview](#baseline-by-study-phase)

| Done | ID | Topic | Action | First source to check |
| --- | --- | --- | --- | --- |
| ☑ | 09.01 | Compute & Infrastructure | Keep | [Cloud 01.02](<../Revision Library/Cloud Infrastructure and Platform Engineering/01 Linux and Compute Fundamentals/01.02 - Cloud Infrastructure and Platform Engineering - CPU Time and Memory Limits.md>) |
| ☑ | 09.02 | Containers | Connect | [Cloud 02.01](<../Revision Library/Cloud Infrastructure and Platform Engineering/02 Docker and Containerization/02.01 - Cloud Infrastructure and Platform Engineering - Build a Java Image.md>) |
| ☑ | 09.03 | Kubernetes | Connect | [Cloud 04.01](<../Revision Library/Cloud Infrastructure and Platform Engineering/04 Kubernetes Architecture/04.01 - Cloud Infrastructure and Platform Engineering - API Admission and Desired State.md>) |
| ☑ | 09.04 | Deployment Strategies | Keep | [Cloud 10.03](<../Revision Library/Cloud Infrastructure and Platform Engineering/10 Infrastructure and Delivery/10.03 - Cloud Infrastructure and Platform Engineering - Progressive Delivery and Recovery.md>) |
| ☑ | 09.05 | Blue-Green Deployment | Keep | [Cloud 10.03](<../Revision Library/Cloud Infrastructure and Platform Engineering/10 Infrastructure and Delivery/10.03 - Cloud Infrastructure and Platform Engineering - Progressive Delivery and Recovery.md>) |
| ☑ | 09.06 | Canary Releases | Keep | [Cloud 10.03](<../Revision Library/Cloud Infrastructure and Platform Engineering/10 Infrastructure and Delivery/10.03 - Cloud Infrastructure and Platform Engineering - Progressive Delivery and Recovery.md>) |
| ☑ | 09.07 | CI/CD | Keep | [DEVOPS-002](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/23 DevOps, CI-CD and Engineering Practices/01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-002>) |
| ☑ | 09.08 | Release Engineering | Keep | [DEVOPS-003](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/23 DevOps, CI-CD and Engineering Practices/01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-003>) |
| ☑ | 09.09 | Observability | Keep | [Cloud 12.01](<../Revision Library/Cloud Infrastructure and Platform Engineering/12 Production Reliability/12.01 - Cloud Infrastructure and Platform Engineering - Metrics Traces and Coverage.md>) |
| ☑ | 09.10 | Incident Management | Connect | [PROD-008](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/24 Production Engineering and Troubleshooting/01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-008>) |
| ☑ | 09.11 | Performance Engineering | Keep | [Cloud 12.02](<../Revision Library/Cloud Infrastructure and Platform Engineering/12 Production Reliability/12.02 - Cloud Infrastructure and Platform Engineering - Diagnose the Limiting Resource.md>) |
| ☑ | 09.12 | Profiling | Connect | [JAVA-043](<../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/01 Core Java/05 - Java JVM and Diagnostics.md#java-043>) |
| ☑ | 09.13 | Cloud Architecture | Keep | [Cloud 08.01](<../Revision Library/Cloud Infrastructure and Platform Engineering/08 Cloud Infrastructure/08.01 - Cloud Infrastructure and Platform Engineering - Regions Subnets and Traffic.md>) |
| ☑ | 09.14 | Cost Optimization | Connect | [PROD-042](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/24 Production Engineering and Troubleshooting/05 - Production Engineering and Troubleshooting Reliability and capacity.md#prod-042>) |
| ☑ | 09.15 | Production Operations | Connect | [PROD-050](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/24 Production Engineering and Troubleshooting/06 - Production Engineering and Troubleshooting Recovery and ownership.md#prod-050>) |
| ☑ | 09.16 | On-Call | Connect | [PROD-004](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/24 Production Engineering and Troubleshooting/01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-004>) |
| ☑ | 09.17 | Runbooks | Connect | [PROD-004](<../Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/24 Production Engineering and Troubleshooting/01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-004>) |
| ☑ | 09.18 | Infrastructure as Code | Connect | [Cloud 10.01](<../Revision Library/Cloud Infrastructure and Platform Engineering/10 Infrastructure and Delivery/10.01 - Cloud Infrastructure and Platform Engineering - Terraform State and Drift.md>) |
| ☑ | 09.19 | Service Discovery | Keep | [MS 03.02](<../Revision Library/Microservices Architecture/03 Routing and Trust Across Services/03.02 - Microservices Architecture - Discovery and Endpoint Selection.md>) |
| ☑ | 09.20 | Config Management | Connect | [MS 09.04](<../Revision Library/Microservices Architecture/09 Worked Designs/09.04 - Microservices Architecture - Configuration Distribution.md>) |

## 10 Advanced Distributed

**Complete four technical extensions and define two case families.** Group 01–06 as agreement and consistency, 07–12 as placement, time and locking, 13–17 as advanced mechanisms, 18–20 as applied architectures. Reuse the nine distributed systems routes flagged Connect. Keep 10.06 focused on causal, session and strict transaction guarantees and 10.08 on replica repair and consistent snapshots.

### Design 04.25 · Leader reads and membership

- [x] **10.13 · Extend leader leases.** Link Distributed Systems 02.03, 01.03 and DIST-034. Declare the lease protocol and timing assumptions. Draw grant, renewal, pause, loss of contact, expiry and successor election. Mark the last demonstrably safe read, earliest safe takeover and fallback when timing is uncertain.
- [x] **10.14 · Extend gossip.** Give five peers a deterministic contact schedule, one delayed update, a false suspicion and a rejoining node. Show each peer’s membership view by round, how stale news is resolved and which separate protocol grants authority.
- **Pass when** no two leaders can justify conflicting authoritative reads under the supplied assumptions, and a learner can explain why membership suspicion alone cannot promote a writer.

### Design 04.26 · Bloom filters in a catalog

- [x] **10.16 · Extend.** Link Prep 08.04 and REDIS-011. Provide a tiny bit array and predetermined bit positions. Work through insertion, an absent key, a true hit and a false positive. Compare two memory budgets and describe invalidation, rebuild and freshness for a newly created key.
- **Pass when** the learner computes roughly 1,000 candidate lookups for 100,000 absent probes at an assumed 1% false-positive rate, accounts for real hits separately and avoids hiding new records behind a stale filter.

### Design 04.27 · Edge and regional decisions

- [x] **10.19 · Extend.** Link Design 05.20 and AWS-039. Compare running a playback authorization decision regionally with evaluating it at the edge. Set a freshness bound, then disconnect a site while policy changes. Account for latency, state distribution, monitoring, cost and recovery.
- **Pass when** the learner can say exactly when a disconnected site must stop serving the protected operation, how policy is refreshed and how to detect a stale location.

### Adopted scope decisions

- [x] **10.18 · Specialized Architectures.** Adopt real-time conferencing as the first assessed example. Extend HLD-033 through a linked exercise in the companion. Compare small-room peer delivery with a large classroom forwarding service, estimate sender bandwidth and remove a media node. Pass when the learner can defend the switch and describe recovery. Use the partitioned store as an optional second case.
- [x] **10.20 · Emerging Topics.** Adopt streaming assistant failover as the first dated example. Combine HLD-040 with AI Engineering 03.03. Change the failure point from before first output to after visible output or an uncertain tool action. Pass when the learner handles duplicate text, cost and uncertain effects. Record a review date and replacement criteria.
- Keep both titles from the supplied list. Publish a one-sentence boundary alongside each example. Count them as covered only against the adopted definitions. Reopen either if its intended workload changes.

[Review evidence and prompts](<Revision Library - SDE System Design Topic Gap Review.md#10-advanced-distributed>) · [Plan overview](#baseline-by-study-phase)

| Done | ID | Topic | Action | First source to check |
| --- | --- | --- | --- | --- |
| ☑ | 10.01 | Raft & Paxos | Keep | [DS 02.03](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.03 - Distributed Systems - Agreement, Elections and Quorums.md>) |
| ☑ | 10.02 | Distributed Coordination | Connect | [DS 01.03](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.03 - Distributed Systems - Mutual Exclusion, Tokens and Leases.md>) |
| ☑ | 10.03 | Multi-Region Systems | Keep | [Design 05.16](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.16 - Design Pattern and System Design - Active-Active Multi-Region Worked Design.md>) |
| ☑ | 10.04 | Conflict Resolution | Connect | [DIST-040](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/15 Distributed systems/05 - Distributed systems Time and ordering.md#dist-040>) |
| ☑ | 10.05 | CRDTs | Connect | [DIST-048](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/15 Distributed systems/06 - Distributed systems Transactions and recovery.md#dist-048>) |
| ☑ | 10.06 | Specialized Consistency | Keep | [DS 04.03](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.03 - Distributed Systems - Shared Memory and Consistency Models.md>) |
| ☑ | 10.07 | Advanced Partitioning | Keep | [DS 05.04](<../Revision Library/Distributed Systems/05 File and Name Services/05.04 - Distributed Systems - Shard Placement and Handoff.md>) |
| ☑ | 10.08 | Distributed Data | Connect | [DIST-016](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/15 Distributed systems/02 - Distributed systems Replication and quorums.md#dist-016>) |
| ☑ | 10.09 | Geo-Replication | Connect · SQL | [DIST-013](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/15 Distributed systems/02 - Distributed systems Replication and quorums.md#dist-013>) |
| ☑ | 10.10 | Clock Synchronization | Connect | [DS 01.02](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.02 - Distributed Systems - Logical Time and Causal Order.md>) |
| ☑ | 10.11 | Vector Clocks | Connect | [DS 01.02](<../Revision Library/Distributed Systems/01 System Characterization and Mutual Exclusion/01.02 - Distributed Systems - Logical Time and Causal Order.md>) |
| ☑ | 10.12 | Advanced Distributed Locks | Connect | [Design 04.14](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.14 - Design Pattern and System Design - Database Locking and Distributed Leases.md>) |
| ☑ | 10.13 | Leader Leases | Extend | [DIST-034](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/15 Distributed systems/04 - Distributed systems Consensus and coordination.md#dist-034>) |
| ☑ | 10.14 | Gossip Protocols | Extend | [Prep 11.01](<../Revision Library/Interview Preparation/11.01 - Distributed Decisions Under Failure.md>) |
| ☑ | 10.15 | Consistent Hashing | Keep | [DIST-021](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/15 Distributed systems/03 - Distributed systems Sharding and placement.md#dist-021>) |
| ☑ | 10.16 | Bloom Filters | Extend | [Prep 08.04](<../Revision Library/Interview Preparation/08.04 - Storage and Recovery.md>) |
| ☑ | 10.17 | Distributed ID Generation | Connect | [DIST-041](<../Revision Library/SDE II Interview Questions and Answers/04 Services and Infrastructure/15 Distributed systems/05 - Distributed systems Time and ordering.md#dist-041>) |
| ☑ | 10.18 | Specialized Architectures | Define | [HLD-033](<../Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/05 - High-Level Design Media and discovery.md#hld-033>) |
| ☑ | 10.19 | Edge Computing | Extend | [Design 05.20](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.20 - Design Pattern and System Design - Video Streaming Worked Design.md>) |
| ☑ | 10.20 | Emerging Topics | Define | [HLD-040](<../Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/06 - High-Level Design Platforms and processing.md#hld-040>) |

## Final verification

### Source and website checks

- [x] Add `maintenance/check-sde-design-index.cjs` with an independent baseline of expected IDs and titles, course-aware destination checks, numbered question validation and a rendered mode. Validate ten sections of 20 with no missing, repeated or swapped IDs. Confirm that naming collisions between courses resolve by full path.
- [x] Compare all 200 rows with the preserved review. Account for 138 retained routes, 47 newly connected routes, eight extensions, five new treatments and two scope decisions. Confirm the 30 SQL references have working public equivalents. Report counts by action and by publication status separately.
- [x] Check the three repeated labels deliberately. Authentication covers login in 05 and trust or revocation in 08. Observability covers signal design in 05 and incident correlation in 09. Backpressure covers service admission in 03 and consumer pause or resume in 04.
- [x] Check introductions, phase links, exact answer anchors, collapsed solutions, navigation back to the phase, search results and mobile table readability. Verify no link in a public lesson points into maintenance or a private source. Preserve the quick guide’s eleven classic rehearsals and the 13 worked designs in the case index.
- [x] Prove the checker catches an omitted row, a duplicate ID, a valid but unrelated question, a broken anchor, an unavailable SQL target and a solution removed from its own exercise. Use copies or in-memory fixtures.

### Suggested implementation checks

Run from the repository root using the local validation scripts. Use the project’s Java 21 environment for the existing roadmap tests. Capture baseline failures before editing and compare after each delivery.

~~~powershell
node maintenance/check-system-design-roadmap.cjs
node maintenance/check-sde-design-index.cjs
node maintenance/check-sde-hld.cjs --complete
python -X utf8 maintenance/check-sde-kafka.py
python -X utf8 maintenance/check-sde-elasticsearch.py
npm --prefix website test
npm --prefix website run build
node maintenance/check-system-design-roadmap.cjs --rendered
node maintenance/check-sde-design-index.cjs --rendered
~~~

Run the relevant bank checks when touching questions. Verify each new runnable exercise independently with its stated prerequisites, expected output and failure case. The existing website tests cannot establish that a worked answer is correct.

### Learner trials and handoff

The four formats below were simulated. Independent timed human sessions and native Obsidian navigation have no recorded results. The rendered checks below the build command apply to a fresh build only.

| Trial | Start and change | Observable pass condition |
| --- | --- | --- |
| 15 minutes | Open a previously disconnected topic such as covering indexes. Remove a filter or change data visibility. | Find the explanation and practice in the same row, predict the new behavior, check it and return to the index. |
| 45 minutes | Design booking. Lose the payment reply, then recover an older backup. | Explain scope, numbers, authority, replay, personal data and proof of recovery using one consistent history. |
| 45 minutes | Design a catalog and revenue dashboard. Change a schema while a consumer restarts and the index rebuilds. | Show the corrected total, current search version, fallback and lag signals. |
| 45 minutes | Design video delivery. Disconnect one edge location and change authorization policy. | Mark the safe serving boundary, degradation, escalation and signal for recovery. |

- [x] Save a follow-up review under `maintenance` with before/after counts, evidence per changed topic, site and vault results, test logs and any unresolved decisions. Keep previously passing rows under regression checks.
- [x] If a route or lesson fails, leave that row open. Keep the short guide usable and withhold the broken link from reader navigation until its target works. Retain the failed example for retesting.
- [x] Record 200/200 for source routes only. Both scope decisions have a named exercise. Track site verification, runtime evidence and learner results separately in the [quality follow-up](<Revision Library - SDE System Design Quality Fixes.md>).
