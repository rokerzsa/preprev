# System design roadmap · Gap closure plan

**Whole-library follow-up.** [A–F verification](<Revision Library - System Design Roadmap Whole Library Audit.md#whole-library-verification>) covers four new drills, revised transaction and payment links, and independent checks of all 57 row titles.

**Final follow-up.** [F1–F3 verification](<Revision Library - System Design Roadmap Final Review.md#follow-up-verification>) covers the two crawler boundaries and exercise answer matching. The latest checks include 13 deliberate Java failures and the missing GraphQL answer.

**Status — all seven phases complete locally.** See the phase evidence below. The baseline is the local working tree at `326e338`, including the in-progress SQL and interview notes. The comparison uses the supplied *System Design — Ultimate Roadmap* image.

## Goal and scope

A learner preparing for a system design interview should be able to find each roadmap topic, explain a choice under constraints, trace a failure and defend a revised design. The inspection found material in all ten areas. The most valuable additions are an API and identity walkthrough and four complete design rehearsals. Keep the existing courses and question IDs.

| Phase | Learner outcome | Main deliverable | Depends on |
| --- | --- | --- | --- |
| 1 · P0 | Choose an API and trace a user's access from sign-in to revocation | Two applied lessons | Existing API and HTTP lessons |
| 2 · P0 | Explain delivery, replay and partial publication | Chat and video prompt/solution pairs | Phase 1 access decisions |
| 3 · P0 | Reason about competing assignments and bounded work | Ride matching and crawler prompt/solution pairs | Existing leases and queue lessons, shared case format from phase 2 |
| 4 · P1 | Defend a storage choice and explain agreement after a failure | Storage comparison and Paxos lesson | Existing data model and Raft lessons |
| 5 · P1/P2 | Choose a cache, its location and a safe write policy | Expanded caching and Redis notes | Phase 4 storage boundaries |
| 6 · P1 | Find concepts, practice and worked answers across courses | One master system design revision guide | Linked lessons from phases 1–5 |
| 7 · Verification | Complete a revision route without broken links or early answer disclosure | Recorded evidence and unresolved issues | All preceding phases |

**Suggested order.** Start with phase 1. Review each case pair independently so a reader can use chat before video is complete. Phases 3 and 4 can proceed independently once their prerequisites are available. Keep indexes current as each phase lands. Reserve phase 6 for connecting the courses.

**Implementation.** Twelve new learner notes — two API companions, eight case files, one Paxos lesson and one master guide. Storage and caching were extended in place. A concurrent engineering-decisions update also added a separate scaling exercise, bringing the current course to thirteen prompt and answer pairs.

## Phase 1 · API choice and identity

**Goal.** Given a booking screen and a confirmation action, explain which interface to expose and what authorizes each read or write.

**Start from** [APIs and Access Control](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.03 - Design Pattern and System Design - APIs and Access Control.md>), [Operation Shape](<../Revision Library/Microservices Architecture/02 Contracts That Survive a Release/02.01 - Microservices Architecture - Operation Shape.md>) and [Booking Across Boundaries](<../Revision Library/Interview Preparation/11.02 - Booking Across Boundaries.md>). Retain the existing HTTP, gRPC and session material.

- [x] **1A · Add Design 04.17, Choosing REST, GraphQL and gRPC.** Give a mobile client and an internal service different needs for the same booking. Show a small schema, query, variables, resolver path, response with a partial error and a mutation with retry behaviour. Compare round trips, contract evolution, caching, streaming and operational cost. Include a case where a simple HTTP resource is enough.
- [x] Trace a list of 20 bookings with distinct owners. Count the list read and per-owner calls, then repeat with one authorized batch. Cover request-scoped batching, pagination, field access and query cost limits. Separate client requests from downstream work.
- [x] **1B · Add Design 04.18, Sign-in, Delegation and Sessions.** Draw one browser flow with the user, client, identity provider and resource API. Cover OAuth authorization code with PKCE, OIDC, authorization checks, token purpose, server sessions, cookie handling, renewal, expiry, logout and revocation. Compare session state and token formats separately. Identify who enforces each decision and when a change takes effect.
- [x] Link the lessons from Design 04.03 and 04.11. Point to MS-016, NET-036, SPRING-030/031/033 and FASTAPI-027 for follow-ups. Verify the protocol descriptions against the GraphQL specification, OAuth security guidance, PKCE and OpenID Connect Core during authoring. Use illustrative messages and maintained libraries for any example.

**Completion checks**

- [x] On paper, calculate 21 downstream reads before batching and two after under the stated assumptions. Repeat with an inaccessible owner. No cross-tenant field may appear in either response or a reused cache entry.
- [x] Trace successful sign-in, an access token for a different API, removed booking access and a subsequent sign-out. For each, name the decision point, expected result and remaining validity window. Include a changed requirement that forces a different session design.

## Shared format for phases 2 and 3

Follow the [Case Study Index](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>) and [Real-Time Feed Worked Design](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.14 - Design Pattern and System Design - Real-Time Feed Worked Design.md>). Keep a separate prompt and solution for each product. Use the existing [High-Level Design questions](<../Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/00 - High-Level Design Interview Index.md>) for shorter revision.

For **each** pair, check all four items before marking the pair complete.

1. **Attempt.** Give actors, scope, a measurable user promise, workload assumptions and one requirement change. Keep the solution and leading hints out of the initial prompt. Link to the worked note after the attempt.
2. **Worked answer.** Show an API or event contract, data ownership, a diagram, one calculation with units, a normal trace and a competing or failed trace. Identify the binding decision, retry behaviour, limiting resource, security boundary and observable recovery signal.
3. **Practice.** Include a focused Java 21 model with the run instructions, an expected result and a failing variation that removes one guard. Keep the model small enough to explain. Include a collapsed exercise, key points and a sample interview conversation that changes one assumption.
4. **Review.** Recompute the estimate and replay the failure against the diagram, prose and model. Confirm that the same guarantee holds in all three. Add the pair to Design 05.00, the relevant mind map and reference index. Preserve the existing short answer and link back to it.

## Phase 2 · Chat and streaming video

**Goal.** Explain what the user can recover after losing a connection or encountering an incomplete media job.

### 2A · Design 05.17 and 05.18 — Chat and Messaging

- [x] Start from HLD-023 and HLD-027, [Choosing Storage for Chat](<../Revision Library/SQL and PostgreSQL Engineering/03 Scaling and Recovery/03.11 - SQL and PostgreSQL Engineering - Choosing Storage for Chat.md>) and NET-029. Cover gateway routing, per-conversation order, sender deduplication, durable history, delivery versus read receipts, per-device cursors, membership changes and temporary presence.
- [x] Contrast small rooms and high fan-out groups. Estimate deliveries at 20,000 messages per second and four recipient devices. Explain how offline readers and a reconnect burst change that estimate.
- [x] **Pass when** a lost send acknowledgement followed by a retry produces one stored message. A device at sequence 71 receiving 74 recovers 72–74 without double display. A second device keeps its own progress. Show the policy for a removed member and an expired cursor. Removing deduplication must expose the duplicate.

### 2B · Design 05.19 and 05.20 — Video Streaming

- [x] Start from HLD-030 and HLD-034. Scope the first version to on-demand playback. Trace direct upload, job identity, renditions, segmentation, manifests, publication, adaptive playback, CDN caching and protected content. Include a hot release and a worker crash. Treat live playback as a changed requirement.
- [x] **Pass when** 100,000 viewers at 4 Mb/s yield 400 Gb/s delivered and 20 Gb/s origin demand at a 95% byte hit rate, excluding overhead. Recalculate at 80% and explain the origin risk. Show how publication handles incomplete segments and a repeated completion event. The broken model must expose an unavailable segment. Include startup delay and rebuffering as user signals.

## Phase 3 · Ride matching and web crawling

**Goal.** Explain how a service enforces a decision when several workers act on stale or duplicated information.

### 3A · Design 05.21 and 05.22 — Ride Matching

- [x] Build on HLD-011 and [Dispatch](<../Revision Library/Interview Preparation/10.02 - Design Interruptions.md#dispatch>). Separate frequently updated positions from binding assignment state. Cover neighbouring cells, location age, ETA ranking, offers, acceptance, cancellation, expiry and reassignment. Reuse the payment material at the trip boundary.
- [x] **Pass when** two riders racing for one driver yield at most one active assignment and a rider cannot hold two accepted drivers. An expired offer cannot reclaim a reassigned driver. Demonstrate the race when the conditional claim is removed. Explain why 60,000 drivers updating every three seconds produce 20,000 updates/s and the five-second interview variant produces 12,000/s.

### 3B · Design 05.23 and 05.24 — Web Crawler

- [x] Build on HLD-042, HLD-037 and Design 05.12. Trace seeds, URL normalization, per-host scheduling, crawl policy, bounded fetching, parsing, discovery, durable results and revisits. Distinguish URL identity, duplicate content and index freshness. Cover redirect loops, a slow host, retry delays and storage growth.
- [x] **Pass when** 2,000 eligible hosts at one fetch per two seconds give an upper bound of 1,000 fetches/s. At 100 KB per response, show 100 MB/s before overhead. Demonstrate why a backlog at one host cannot fill that capacity. Simulate a worker crash after storing a result, reclaim work and show how duplicate effects are handled. Removing the host guard must violate pacing in the model.

## Phase 4 · Storage selection and consensus

**Goal.** Choose a data model from access patterns and explain how replicas preserve an agreed value across a change of proposer. These are separate decisions.

- [x] **4A · Extend [Design 04.05](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.05 - Design Pattern and System Design - Data Models and Access Patterns.md>).** Add a searchable SQL vs NoSQL comparison covering relational, key-value, document, wide-column and graph models. Use a common example with orders, product details, a chat timeline and relationships. Compare lookup keys, range scans, joins or traversal, transaction scope, hot partitions, secondary indexes, operational cost and migration pressure. Identify when the current relational database is sufficient. Reuse the existing PostgreSQL and DynamoDB walkthroughs, HLD-003, AWS-025 and SQL 03.11.
- [x] **4B · Add Distributed Systems 02.04, Paxos and Raft.** Follow [Agreement, Elections and Quorums](<../Revision Library/Distributed Systems/02 Deadlocks and Agreement/02.03 - Distributed Systems - Agreement, Elections and Quorums.md>). Trace one value with three acceptors, two proposers and a learner. Track ballot, promise, accepted pair, chosen value and what the learner knows. Cover prepare, promise, accept and learning, a delayed reply and competing proposers. Compare single-decree agreement, repeated decisions and the existing Raft log example. Link from 02.00 and 02.03.
- [x] **4A passes when** a learner can choose a key and write boundary for two workloads, reject an alternative with a concrete query or invariant and revisit the choice after a new access pattern. Check that stated guarantees are scoped to the chosen product and configuration.
- [x] **4B passes when** A and B accept X, the first proposer fails before informing the learner and a later proposer hears from B and C. Trace why X is preserved under the stated history. Remove the value-selection rule and demonstrate how a conflicting value could be chosen. Show separately why competing proposers may delay progress. Verify the trace against the original Paxos and Raft papers.

## Phase 5 · Cache selection, placement and writes

**Goal.** Explain where a copy lives, how old it may be, who repairs it and what survives an acknowledged write.

- [x] **5A · Extend [Design 04.15](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.15 - Design Pattern and System Design - Redis in System Design.md>).** Compare Redis and Memcached for a disposable product cache. Cover data operations, expiration, eviction, routing, node loss, persistence expectations and cost. Give one reason to choose each and one reason to skip a network cache. Check product-specific claims against primary documentation.
- [x] **5B · Extend [Design 04.07](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.07 - Design Pattern and System Design - Caching and Freshness.md>).** Trace the same read through browser, CDN, process, shared cache and database buffer pool. Distinguish response freshness from page reuse. Include one public asset and one private response. Link to NET-036, REDIS-002/003/006 and Interview Preparation 08.03.
- [x] **5C · Compare write strategies.** Keep cache-aside and read-through as read choices. Show write-through, write-around and write-back/write-behind using the same key. Mark the acknowledgement, durable owner, treatment of a pre-existing cache entry and recovery after a crash. Preserve the current delayed-fill example. Explain the effect of a bulk import on the hot set.
- [x] **Pass when** the learner traces a write-around update to an already cached item, a late refill and a failed asynchronous flush. For each identify the latest acceptable read and the source of recovery. Recalculate origin demand for 10,000 reads/s as hit rate falls from 95% to 80% — 500 to 2,000 reads/s assuming one origin read per miss. State what happens if only 1,000/s are safe.

## Phase 6 · Connect the revision paths

**Goal.** A reader starting in the design course or interview index can reach a lesson, an applied exercise and a way to check an answer for every roadmap entry.

- [x] Add **Design 00.06, System Design Revision Roadmap**. Link from the [Design reading index](<../Revision Library/Design Pattern and System Design/00.00 - Design Pattern and System Design - Reading Index.md>), 00.03, [System Design Basics](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.00 - Design Pattern and System Design - System Design Basics Index.md>), 05.00 and the [Interview Preparation index](<../Revision Library/Interview Preparation/00.00 - Interview Preparation Index.md>). Offer a short review route and a full design rehearsal.
- [x] Use the table below as a checklist. Expand the 55 printed lines into individually checkable entries in the guide. For grouped lines name every component and its destination. Split the last two design lines into separate practice choices, giving 11 classic problems. Link directly to existing notes and question headings. Mark quick answers, focused drills and full worked cases distinctly.
- [x] Update Design 00.02–00.05, 04.00, 05.00, 06.00 and 07.00 where relevant. Search for old case counts, ranges and end-of-course links. Eight original pairs plus four from this plan and one parallel scaling case give thirteen in the course. The eleven roadmap problems include material from other courses. Update Distributed Systems reading order and syllabus for 02.04. Keep existing question IDs, filenames and rank order stable.

### Coverage checklist for the guide

The middle column preserves the image's grouping. The final column gives starting points for the author. Resolve each topic to a specific lesson or drill during implementation.

| Area | Topics to account for | Starting points |
| --- | --- | --- |
| 01 · Foundations · 5 | Scale, availability and reliability · latency vs throughput · CAP and PACELC · estimation · functional and quality requirements | Design 04.01/04.04, Distributed 01.04, DIST-001/007, HLD-002 |
| 02 · Networking and APIs · 5 | DNS, TCP/UDP, HTTP/TLS · REST, GraphQL and gRPC · gateway · WebSocket, SSE and long polling · authentication and authorization including JWT, OAuth and sessions | Design 04.02/03/17/18, NET-001/009/026/029, phase 1 |
| 03 · Traffic and delivery · 5 | L4 vs L7 · reverse proxy · CDN and edge · rate limiting · consistent hashing | Cloud 03.03, Design 04.07/10, DIST-021, LLD-019/022 |
| 04 · Databases and storage · 6 | SQL vs NoSQL · modeling and indexes · replication · partitioning · transactions and isolation · objects and blobs | Design 04.05/06/08 and 05.08, Distributed 05.01, phase 4 |
| 05 · Caching · 5 | Placement · aside, through, around and back · eviction and TTL · invalidation · Redis and Memcached | Design 04.07/15, REDIS-002/003/006, phase 5 |
| 06 · Distributed systems · 5 | Consistency models · quorums and elections · Raft and Paxos · 2PC and sagas · idempotency, retries and deduplication | Distributed 02.03/04 and 04.02/03, Microservices 04.01–03, Design 04.13 |
| 07 · Messaging and async · 5 | Queues vs pub/sub · at-most, at-least and exactly once · Kafka and streams · backpressure and dead letters · event-driven design | Design 04.09/15/16, Distributed 03.03, Microservices 06.02, KAFKA-033 |
| 08 · Architecture · 5 | Monolith vs microservices · discovery · circuit breaker, timeout and bulkhead · CQRS and event sourcing · multi-region active-active | Microservices 01.01, 03.02, 05.01–03 and 06.02, Design 05.16 |
| 09 · Production · 5 | Logs, metrics and traces · SLI, SLO and error budgets · failures and degradation · CI/CD, rollouts and rollbacks · security, secrets and least privilege | Cloud 10.02/03 and 12.01–03, Design 04.10/11, Microservices 08.02, Interview 11.02 |
| 10 · Classic designs · 9 | URL shortener · rate limiter · chat · feed · notifications · file sync · streaming video · search/crawler · ride matching/payments | Design 05.00, Microservices 09.01/03, HLD-015/016/023/029/024/025/030/032/042/011/009 |

- [x] **Pass when** every entry has a working route and a specific question the learner can attempt. Walk PACELC, long polling, write-around, Paxos, crawling and payments from both starting indexes. Verify that the first practice link opens the intended prompt. Check one route that crosses courses and returns to the guide.

## Phase 7 · Verify and record results

**Goal.** Demonstrate that the revised library works as a connected study resource. Record observed results separately from planned checks.

- [x] **Coverage.** Reconcile ten areas, 55 source lines and 11 classic problems. Verify the twelve proposed notes, eight original prompts and their worked answers. Record a destination and a passed exercise for each identified gap. Check aliases such as write-back/write-behind, URL shortener/redirection and ride-hailing/dispatch.
- [x] **Technical review.** Recalculate each worked estimate. Verify assumptions and product claims against primary sources. Run all four Java 21 models from their documented commands in disposable directories. Record the positive result and the failure exposed by each weakened guard. Check any other changed executable examples.
- [x] **Integrity.** Resolve local Markdown links, wiki links, headings and backlinks in all affected notes. Check for duplicate numbers, stale counts and unrelated edits. From the repository root run `node maintenance/check-sde-hld.cjs --complete` for the existing ranked estimates and `git diff --check` for tracked changes. Inspect new files separately. From `website` run `npm test` and `npm run build`. Record pre-existing warnings separately and investigate new failures.
- [x] **Reader walkthrough.** Inspect the rendered navigation, diagrams, tables, code and closed answers. Try one new concept, one new product case and one unchanged design. Start from the index, attempt a decision, reveal the solution, change a constraint and follow the return path. Record which readers were actually tested.
- [x] **Closure.** For each phase record the changed paths, observed outputs, failed checks, repairs and rerun results below. Mark a phase complete only when the corresponding checks have evidence. Report any remaining gap with its next action. A successful build alone cannot establish learning outcomes.

| Phase | Status | Verification evidence |
| --- | --- | --- |
| 1 | Complete | Design 04.17–18, linked from 04.03 and 04.11. Twenty owners give 21 reads, two with one batch, four at eight keys per batch. Checked null placement, new caller scope and the wrong-audience, removed-member and sign-out decisions. At 10:02, three minutes of local token validity remain. At 10:03, two remain. Checked GraphQL, DataLoader, OIDC, PKCE and OAuth guidance linked in the lessons. |
| 2 | Complete | Design 05.17–20. Java 21 returned `74 74 60 [a, b, c]` and `6 -> 7, switches=1`. The negative runs appended c at 75 and exposed a missing segment. Checked 80,000 deliveries/s, 4,000 reconnects/s, 400 Gb/s total and 20 or 80 Gb/s at origin. Reviewed WebSocket and HLS references. |
| 3 | Complete | Design 05.21–24. Java 21 returned `R2 assigned D once` and `docs@0 news@1 docs@2, results=1`. Disabling checks allowed a stale acceptance and an early start. Recomputed 20,000 versus 12,000 updates/s, 1,000 fetches/s, 100 MB/s and 8.64 TB/day. Checked host policy, grid lookup and claim constraints against the linked references. |
| 4 | Complete | Design 04.05 and Distributed Systems 02.04 with 00.00, 00.03, 00.04, 02.00 and 02.03. Reviewed the indexed order and bucketed channel choices against the author-query change. Checked the Paxos and Raft papers. All nine combinations of two majorities among three acceptors preserve X in the simple trace. Ignoring B's report allows 7,Y after 4,X. |
| 5 | Complete | Design 04.07 and 04.15. Compared disposable bytes, structured updates and skipping the cache. Replayed the v1 refill after v2, the journal recovery and the five-second freshness example. Recomputed 500 → 2,000 misses/s against capacity of 1,000/s. Reviewed Memcached, Redis and HTTP references. |
| 6 | Complete | Design 00.06 links 46 concept rows and 11 design routes covering all 55 source entries. Updated Design 00.00, 00.02–05, 04.00, 05.00, 06.00, 07.00 and Interview Preparation 00.00. No duplicate numbers in Design or Distributed Systems. Kept the local SQL lab discoverable without adding the unpublished course to the site. |
| 7 | Complete | The final website suite passed 68 tests with no skips. The HLD checker verified 50 diagrams and 43 estimates. The four Java 21 exercises passed with guards and failed for the intended reasons without them. The local production output, search index and browser results are recorded below. |

## Review corrections

**23 December 2026**

The [implementation review](<Revision Library - System Design Roadmap Implementation Review.md>) identified seven findings. This record supersedes the original Java output and verification counts below. The original observations remain available for comparison.

| Finding | Change and acceptance evidence |
| --- | --- |
| R1 · Rider identity | Design 05.21–22 enforces one pending or assigned driver per rider across distinct ride IDs, alongside ride and driver constraints. The exercise covers cancellation in both orders, a lost reply, exact expiry before cleanup and stale acceptance after reassignment. Normal output is `accepted O2 once, active=0`. Removing each of four guards separately fails. |
| R2 · Worker recovery | Design 05.24 follows a lost blob reference, lease takeover, fenced completion, duplicate commit, lost acknowledgement, redelivery and a later revisit. Normal output is `results=2, intents=[1, 2], indexed=2`. Disabling pacing, lease validation, commit deduplication or index ordering fails separately. |
| R3 · Regression checks | The [checker](<check-system-design-roadmap.cjs>) compares every link column to a fixed row contract. Swapping the crawler destinations for search failed with the labels unchanged. A stale build failed at row 7. Independent in-memory changes to skip the chat gap, omit the ride expiry guard and delete the crawler duplicate check all failed. |
| R4 · Room history | Design 05.17–18 uses forward-only membership. Removal after 71 and rejoin at 81 exclude 72–80 from replay and snapshots. A new server-issued boundary allows progress. An ordinary page missing 73 stops at 72. The `skip-gap` variant fails. |
| R5 · Latency targets | Design 05.18, 05.20 and 05.22 use illustrative cohorts. Chat needs 15 more on-time deliveries at 98.85%, video five more starts at 94.75% and dispatch five more displays at 94.5%. These calculations are exercises, with no live timing claims. |
| R6 · Cache placement | Design 04.15 compares stable placement with modulo remapping. For twelve equally popular keys, three versus nine keys move, exposing 2,000 versus 6,000 reads/s. |
| R7 · Direct exercises | Roadmap rows 7, 23, 26 and 29 now lead to owner batching, a bulk import, shard loss and a Paxos ballot before the original drills. Design 04.17 also covers a confirmation retry after permission removal. |

### Verification after corrections

- `node maintenance/check-system-design-roadmap.cjs --rendered` passed on the regenerated site. Four Java 21 examples passed normally. Eleven deliberate failures produced the expected assertions. All 174 table links matched the source by row and column, including 82 exercise links with closed answers. Rendered Java matched the four source listings.
- The source check covered 367 Markdown links, 418 wiki links and 117 headings in 33 notes. The local site check resolved 972 article links including 305 anchors. All twelve additions appeared in search.
- The website suite passed 74 tests. The HLD check passed 50 diagrams and 43 estimates. The production build succeeded and generated 282 interview pages. The five existing DSA archive warnings remain unchanged.
- Local headless Chrome loaded nine pages. All four named practice links reached the intended section. Eight tested answer panels opened from the closed state, and all four case diagrams rendered. The guide and chat case fit the 390 px viewport. No native Obsidian or public deployment test was performed.

## Original verification record

**Start here.** [Revision roadmap](<../Revision Library/Design Pattern and System Design/00.06 - Design Pattern and System Design - System Design Revision Roadmap.md>) · [Repeatable check](<check-system-design-roadmap.cjs>) · [Case index](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)

- **Source.** A scan of 33 relevant notes resolved 363 local Markdown links, 418 wiki links and 113 heading references. Checked the eight original prompts and four additions for separate answers. The additional concurrent scaling prompt and answer also resolve. The original verification script mishandled parent directories in long Windows paths. Normalizing the relative part before joining it to the vault resolved the false failures. Git whitespace checks passed.
- **Build.** The first build encountered references to a vault-only SQL lab and a concurrently authored decision guide that was absent at build start. The three SQL references now use public lessons with local lab directions where relevant. The decision guide was present for the next shared workspace build. Verified its regenerated HTML, all twelve new search entries and 282 interview preview files. Five existing references to absent DSA archive material remain plain text.
- **Rendered routes.** Checked 960 local article links including 293 anchors across the 33 pages. The roadmap has 170 table links. Checked both entry indexes, PACELC, long polling, write-around, Paxos, crawler and payments. Walked API choice back through Basics, chat through the case index, and the unchanged feed through its original prompt and case index. The feed solution links to its prompt first, which corrected an initial assumption of a direct link to the index.
- **Reader check.** Local headless Chrome hydrated nine pages. The roadmap and chat solution fit a 390 px viewport. The remaining pages used 1,270 px. Six diagrams rendered, ten guide tables appeared and all eight tested answer panels started closed and opened. Rehearsal variations covered a smaller owner batch, an expired history cursor and a large feed audience. Native Obsidian, a deployed site and human learning outcomes were outside this local check.

To rerun, use Node.js 24 and Java 21. Run `node maintenance/check-system-design-roadmap.cjs` from the repository root for sources and models. After `npm test` and `npm run build` in `website`, return to the root and add `--rendered` to the roadmap command. The rendered check requires the generated site and the website dependencies.
