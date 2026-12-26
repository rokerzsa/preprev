# System design revision quality review

**Follow-up.** This audit records the pre-fix evidence. See the [quality follow-up](<Revision Library - SDE System Design Quality Fixes.md>) for changes, retests and remaining validation limits.

**27 December 2026 · Local working tree based on `23480ed` · Ready for study, with targeted corrections recommended.** All 200 routes pass. The evidence supports navigation and worked-paper practice. A claim that every learner can independently solve every prompt would go beyond the evidence.

Use the [revision index](<../Revision Library/Design Pattern and System Design/00.07 - Design Pattern and System Design - SDE System Design Revision Index.md>), [implementation record](<Revision Library - SDE System Design Implementation Review.md>) and [original plan](<Revision Library - SDE System Design Integration Plan.md>) together. No lesson or checker was modified in this review.

## Standard and scope

The [course intent](<../Revision Library/Design Pattern and System Design/00.02 - Design Pattern and System Design - Course Intent.md#learning-style>) calls for concise, independently usable notes, a problem and constraints, a trace, cost, simpler alternatives and a changed requirement. The integration plan adds a closed answer, common mistake, measurable outcome, sources, date, next case and clear separation of runnable and paper work.

I scanned all 200 topic-to-exercise mappings, compared the 19 reused exercise pairs, inspected the seven new lessons and selected changed notes and case links, and examined the checks themselves. I sampled full bank answers where alignment was uncertain. This was not a line-by-line technical audit of every linked course or a fresh validation of every external reference.

| Check | Evidence | Assessment |
| --- | --- | --- |
| Find, read and practise | Ten phases of 20, 400 links, 117 distinct reading destinations and 181 distinct exercise destinations | Pass |
| Predict before reveal | Ten phase panels and 15 closed answers across seven new lessons | One clear answer leak in 04.25 |
| Worked decisions | Recovery, replay, access, freshness and resource limits appear in the examples | Strong, with two missing baseline comparisons |
| Retrieval speed | 175 reading links open at the file level. Of these, 60 point to files over 1,500 whitespace-separated words including Markdown | Improve targeting of longer readings |
| Evidence and scope | Seven lessons have external references and review dates. Paper assumptions are explicit | Keep runtime and learner claims bounded |
| Regression protection | Existing checks all pass. Eight new deliberately incorrect source variants also passed | Expand checks |

## Findings in priority order

### 1. Correct the scope of the verification claim

**High priority for sign-off.** The [plan, line 216](<Revision Library - SDE System Design Integration Plan.md#05-core-components>) asks for the tested Elasticsearch version. [04.22, line 9](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.22 - Design Pattern and System Design - Elasticsearch Catalog Search.md>) explicitly describes 8.19 reference behavior. The checker parses JSON and simulates a small ASCII fixture. It never submits the requests to Elasticsearch. Likewise the Kafka test replays a local model. The implementation review correctly identifies the four rehearsals as simulated. No timed learner or native Obsidian interaction was established by these checks.

**Close when** the checklist distinguishes reference-version paper work, executable models, and observed runtime results. Either retain the paper exercise with the test requirement recorded as pending or run a disposable pinned instance and save the version, mappings, refresh results, IDs, version conflicts and alias state before and after rollback. Keep the 200/200 figure explicitly attached to routes. A runtime test is unnecessary for reading the lesson.

### 2. Protect the answer, including the prompt that leads to it

**High priority for regression coverage.** In [the index checker](<check-sde-design-index.cjs>), lines 261–293 check route identity, prompt length and punctuation. Lines 344–410 model selected results. In the restart loop the aborted operation runs on a discarded copy. Neither the committed restart position nor the restored state is independently asserted. The alias check inspects operation names. The web risk check counts IDs and populated cells.

I changed one input at a time in memory and ran the source checker with its normal contract. Each of the following erroneous variants passed. These are test probes, **not defects present in the saved lessons**.

| Mutation accepted | Check to add |
| --- | --- |
| Point the Foundations selector at Distributed Systems | Match all ten selector labels to their intended headings and verify the ten return links. |
| Replace the WAL prompt with a cache-sizing question | Review a per-ID prompt change alongside its target and expected answer. |
| Relabel Case 26 as Case 99 | Derive labels from the destination or validate them with the route. |
| Change the phase 01 shortfall from 200 to 900/s | Compute demand minus available capacity and compare the answer. |
| Resume at 45 instead of 44 after committing through 43 | Model the committed offset, restore a snapshot, and check the first resumed record for each crash. |
| Add the read alias back to v1 instead of v2 | Assert old and new index, alias identity, required removal and resulting target. |
| Make the non-owner fixture change all rows | Check the expected denied outcome and preserve a positive owner control. |
| Move the old leader’s stop time from 155 to 159 | Derive the last read, stop and release times from expiry and clock uncertainty. |

**Close when** those variants fail for the intended reason with the valid originals still passing. Use independent numeric assertions and small fixtures. Keep editorial review for semantic changes. Avoid freezing all prose. Run the two design checkers after the site build in the [site workflow](<../.github/workflows/docusaurus-pages.yml>) with Java 21 available, or make them an explicit local release gate. The workflow currently runs the website test and build commands without directly invoking these checks.

### 3. Preserve independent recall in the lease drill

[04.25, lines 29–35](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.25 - Design Pattern and System Design - Leader Reads and Membership.md#leader-leases>) prints 154, 155 and 165 with their meanings before asking when B and C may first elect B. The numbers are internally consistent. The exercise gives away the most useful inference.

**Close when** the visible timeline keeps expiry 160, clock error 5, pause and resumption, and asks the learner to derive the boundaries. Reveal the three annotated times only in the answer. Keep the lost-renewal variant and the difference between election and read readiness.

### 4. Teach the point at which extra infrastructure earns its cost

[04.21](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.21 - Design Pattern and System Design - Revenue with Kafka Streams and Schema Registry.md>) starts with a good refund puzzle and [04.22](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.22 - Design Pattern and System Design - Elasticsearch Catalog Search.md>) with a concrete catalog. Both move quickly into the chosen product. The search fallback appears late. A learner can reproduce the mechanism without explaining when to omit it.

**Close when** each opening has a short choice. For a low-volume dashboard with relaxed freshness, compare a scheduled ledger aggregate against continuous processing and state recovery. For exact SKU lookup, start with a tenant-scoped database index. Add a search projection when measured text-search or ranking needs justify freshness and rebuild costs. Ask what evidence would keep the simpler design.

### 5. Make shared exercises test the second decision

Reusing a strong question is appropriate. For instance 01.20 links to a CDN drill with real bandwidth arithmetic. The following are less direct. Keep the existing readings and add a short variation with a checkable answer, or link directly to an existing more precise drill.

| Index row | Current practice | Missing independent check |
| --- | --- | --- |
| 02.06 WAL, line 52 | DIST-010 also serves replication | Crash after durable commit before checkpoint. Trace local replay with the replica unavailable. |
| 06.04 Backend for Frontend, line 178 | MS-038 also serves API composition | Change only the mobile deadline. Identify the presentation decision and the business fact the adapter cannot own. |
| 06.16 Service Mesh, line 190 | MS-028 also serves retries | Move retries from the client to the proxy. Name the surviving deadline and explain how to detect doubled attempts. |
| 10.01 Raft and Paxos, line 307 | DIST-030 also serves leader election | Reuse the reading’s lost-announcement example and require both protocols’ preservation rules. |

**Close when** learners can find and check the second decision from that row alone. Start with section links for the longest readings. Give Case 25 and Case 27 descriptive labels such as “Lease timeline” or “Edge expiry” so that different sections of the same file are distinguishable. In [04.26, line 33](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.26 - Design Pattern and System Design - Bloom Filters in a Catalog.md>), say “Position 2 holds 0 and position 6 holds 1” to distinguish bit values from positions.

## Verification record

| Command rerun | Result |
| --- | --- |
| `node maintenance/check-sde-design-index.cjs --rendered` | Passed 200 rows, 178 articles, 38 navigation links, eight search hits and the existing negative controls. |
| `node maintenance/check-system-design-roadmap.cjs --rendered` | Passed 179 rendered destinations, 86 exercise links and four executable models. |
| `node maintenance/check-sde-hld.cjs --complete` | Passed 50 diagrams and 43 worked estimates. |
| `python -X utf8 maintenance/check-sde-kafka.py` | Eight tests passed. |
| `npm --prefix website test` | 103 passed, zero failed or skipped. |

The rendered checks used the existing local build. The previous implementation record covers the production build and offline Chrome layout check. This review did not rebuild, publish or deploy. Source-level checks verify expected paths and headings. For native vault acceptance, open a phase selector, a multiword exercise heading, a bank ID and a return link in Obsidian. Confirm the precise destination rather than just file existence. See [Obsidian’s internal link guidance](https://obsidian.md/help/links).

**Recommended finish.** Correct the evidence labels, move the lease answers, add the two baseline comparisons and four targeted variations, then add regression cases. Run the four planned rehearsal formats with an independent reader and record time to locate the drill, first answer, changed decision and any hint required. No additional curriculum phase is warranted by these findings.
