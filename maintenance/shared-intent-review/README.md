# Revision Library review and edits

[Walk through the 16 domains in order](domain-walkthrough.md) to see the original issues, both rounds of fixes and the manual check for each course.

The aim shared by both briefs is to help a learner **explain how a system works, predict its behavior, make a decision under constraints and defend it when something fails**. One lesson can teach a shared mechanism. Each interview should still pose a decision appropriate to its role.

## Current review

The first two editing passes changed [220 existing Markdown files](edited-notes.md) across all 16 domains. They addressed the 27 partial routes and 37 refinements identified in the original inspection. That historical count excludes subsequent corrections. The [ordered review plan](goal-review-plan.md) tracks the separate reread of the edited library.

**All 1,733 files have a current review entry.** Domains 01–10 received a source reread. Domains 11–16 received focused checks of selected passages in each file, including practice decisions, calculations, handoffs and navigation. The bank review sampled questions within files. The entries document what was inspected and do not certify every answer, link or code example. All 16 domains await [manual verification](manual-checks.md).

| Current record | Reviewed | What changed or remains |
|---|---:|---|
| [01 DSA](topic-review-progress.md) | 326/326 | Corrected coverage counts and a space bound. Added changed-input practice while preserving independent attempts. |
| [02 Core Java](02-java-progress.md) | 34/34 | Hid additional answers and added remote-write and heap-growth decisions. |
| [03 Design](03-design-progress.md) | 100/100 | Clarified index assumptions, varied pattern exercises and tightened authorization and commit-timeout handling. Explained driver eligibility, shared search capacity and separate chat timing targets. |
| [04 Distributed Systems](04-dist-progress.md) | 38/38 | Clarified grant installation, election and locking rules. Added missing capacity assumptions and changed the percentile, correlated delay and shard exercises. |
| [05 Microservices](05-ms-progress.md) | 52/52 | Clarified restart behavior, provider calls, feed progress and projection replay. |
| [06 Cloud](06-cloud-progress.md) | 74/74 | Corrected diagrams, clarified caller identity, added missing cost and capacity inputs, and separated the A7 recovery and incident exercises. |
| [07 Graph theory](07-graph-progress.md) | 30/30 | Restored DSA deletion links, clarified proof assumptions, corrected matching complexity and added equal-size examples at the Mantel threshold. |
| [08 Mathematics for ML](08-math-progress.md) | 36/36 | Added answers to all seven overview checkpoints, moved answers after mixed practice prompts and clarified fully masked rows and zero probabilities. |
| [09 Perceptrons to LLMs](09-llm-progress.md) | 128/128 | Added paper exercises through the final walkthrough. Clarified cache comparisons, retrieval failures, conflicting evidence and order verification. |
| [10 AI Engineering](10-ai-progress.md) | 61/61 | Restored practice inputs, separated payment and model receipts, clarified the corrected resolution count and bounded retries across workers. |
| [11 Marketing](11-mkt-progress.md) | 78/78 | Clarified the visit decision, payments, delivery and usage bases, promotion visibility and duplicate orders. |
| [12 Sales](12-sales-progress.md) | 223/223 | Corrected enquiry and introduction wording, handoff amounts, capacity units and the distinction between proposal and revenue. |
| [13 Leadership Principles](13-lp-progress.md) | 25/25 | Made evidence limits explicit for the question 30 to 3 retry. |
| [14 SDE II interview bank](14-bank-progress.md) | 256/256 | Corrected API spelling and clarified refund reservations, background receipts and uncertain notifications. |
| [15 Interview preparation](15-prep-progress.md) | 39/39 | Added an answer for the one-second retry and retained the access requirement. |
| [16 SQL and PostgreSQL](16-sql-progress.md) | 233/233 | Reconciled the historical 141 with 165 chapters and separated the two cancellation quantities. |

### Overall review

The [seven shared questions](findings.md#where-the-two-briefs-share-a-question) have separate Design and AI return routes in the bank source. Use the original [200 System Design decisions](system-design.md) and [160 AI decisions](ai-engineering.md) as the baseline. The ratings remain historical until the corresponding exercises have been attempted.

These cross-course checks supplement the ordered review and do not add files to its count.

**Evidence before action.** AI 8.12 links to question 2 and the draft example in 08.05. In 09.05 the speech example concerned a code, so it could not resolve the receipt question. The revised exercise supplies a separate recording description, receipt and intermediate image description. Compare a missing row with a wrong field selection, then follow GENAI-005.

**Navigation and privacy.** Sales 02.02 keeps the matched record and its answer in separate panels. The role page declares the retrieval and incident bookmarks explicitly. The [course list](../../website/src/courses.json) registers 15 courses and the [publication rules](../../website/src/remark/public-notes.js) exclude the unregistered SQL directory. Public SQL interview questions belong to the SDE II bank. Verify the rendered links and panel behavior manually.

Both directories link to [the same burst exercise](<../../Revision Library/Design Pattern and System Design/04 System Design Basics/04.10 - Design Pattern and System Design - Partial Failure and Resilience.md#four-policies-for-the-same-burst>) from Design 03.18 and AI 1.08. On paper, fixed windows start all four requests immediately. The sliding log and token bucket start two. The queue accepts two but neither meets its deadline. Check both entry points in the reader.

The Cloud 14.02 and AI 05.03 practice answers agree with their respective inputs. At second 40, Cloud has 7,000 jobs waiting and needs 18 additional workers on six new machines. AI has 20,000 units waiting and needs three additional workers, five in total. The remaining 20 seconds must cover new arrivals as well as queued work.

### Cross-course decisions to verify

1. **Uncertain writes.** Start with Java 05.02, then Design 03.04 and Distributed Systems 03.02. Explain why a caller can stop waiting while the effect remains unknown. Identify the durable receipt or reconciliation step before retrying.
2. **Capacity under changed assumptions.** Compare Cloud 14.02 with AI 05.03. Carry over the 40-second startup delay and recalculate with each workload. In Design 05.26 the previously missing 16-hour answer is present. Recalculate the ceiling as cache eligibility falls and explain which constraint binds.
3. **Independent practice.** Open a question at its heading, attempt it without scrolling upwards, then reveal one answer. Repeat through the course index. Pay particular attention to AI practice inputs, Sales nested panels and the bank’s return links.
4. **Publication boundaries.** Follow a public SQL alternative from a website lesson. Open the corresponding private exercise only in Obsidian. Keep interview evidence outside the shared vault.

Use the [manual steps](manual-checks.md#first-pass) and [expected results](manual-checks.md#expected-results) for all 16 domains. Record the reader, entry point, expected and observed behavior and any discrepancy. No automated tests or builds were run on the edits.

[Shared intent and quality standard](shared-intent.md) · [Original findings](findings.md) · [End-to-end interview coverage](scenarios.md) · [Inspection method and evidence](verification.md)

## Coverage before the edits

The inspection covered 1,733 Markdown files. Every one of the 360 topic IDs had a destination. The most concentrated gap was backend engineering for AI, where eight of twenty routes needed broader coverage.

| Brief | Mapped | Retain | Strengthen | Partial | Missing route |
|---|---:|---:|---:|---:|---:|
| [SDE System Design, ten phases](system-design.md) | 200 | 166 | 22 | 12 | 0 |
| [AI Engineering, eight groups](ai-engineering.md) | 160 | 130 | 15 | 15 | 0 |
| **Combined** | **360** | **296** | **37** | **27** | **0** |

**Retain** means the route supports its central learning decision. **Strengthen** identifies a useful refinement. **Partial** means a specified part of the brief lacks enough support on that route. A route can be partial even if another course contains a good explanation. These are editorial judgments about the learning path. Rendering and link checks are reported separately.

## Where to start

1. Follow the [16 manual steps](manual-checks.md#first-pass) with all answers closed. Compare your observations with the [expected results](manual-checks.md#expected-results) after each attempt.
2. Review [the 19 worked examples](manual-checks.md#worked-examples) alongside [the initial gaps](findings.md#close-27-partial-routes-through-19-changes). Four examples serve 11 of the 27 routes. The additional [follow-ups](manual-checks.md#follow-ups) cover the smaller changes.
3. Use the [20-step interview, 15 problem families and five AI scenarios](scenarios.md) for a complete rehearsal. The scoring criteria and timings are suggestions for a learner trial.

## File review

Follow the course links in order. Each report includes a course judgment, selected evidence and one row per source file. Review order follows the local website sidebar, with private files after their subject and SQL last. The Direct column counts unique files explicitly linked by either directory at inspection time. Supporting subjects can contribute without a direct directory link.

| Order | Domain | Files | Site | Vault only | Direct | Original recommendation |
|---:|---|---:|---:|---:|---:|---|
| 01 | [Data structures and algorithms](01-dsa.md) | 326 | 326 | 0 | 0 | Keep 167 cold problems separate from guided paths. Add two short foundations checks. |
| 02 | [Core Java](02-java.md) | 34 | 34 | 0 | 0 | Hide answer criteria in 26 prediction tables. |
| 03 | [Design patterns and system design](03-design.md) | 100 | 100 | 0 | 32 | Retain 13 paired cases. Close the final chat capacity question. |
| 04 | [Distributed systems](04-dist.md) | 38 | 37 | 1 | 15 | Connect time, lease authority and uncertain replies. |
| 05 | [Microservices architecture](05-ms.md) | 52 | 52 | 0 | 23 | Offer paper entry points before the integration labs. |
| 06 | [Cloud infrastructure and platform engineering](06-cloud.md) | 74 | 74 | 0 | 24 | Teach session loss and compare gauges with counters. |
| 07 | [Graph theory](07-graph.md) | 30 | 30 | 0 | 0 | Add a route back from the public syllabus. |
| 08 | [Mathematics for ML](08-math.md) | 36 | 36 | 0 | 0 | Repair the literal callout and connect softmax to attention. |
| 09 | [Perceptrons to LLMs](09-llm.md) | 128 | 128 | 0 | 16 | Make optional implementation work clear at AI entry points. |
| 10 | [AI Engineering](10-ai.md) | 61 | 61 | 0 | 40 | Restore context at practice headings. Repair the backend paths first. |
| 11 | [Marketing](11-mkt.md) | 78 | 72 | 6 | 0 | Take the 01.03 lesson label directly to the calculation. |
| 12 | [Sales](12-sales.md) | 223 | 147 | 76 | 0 | Separate the matched-record answer and refresh the old authoring links. |
| 13 | [Amazon Leadership Principles](13-lp.md) | 25 | 25 | 0 | 0 | Connect truthful story selection to the general debrief. |
| 14 | [SDE II interview questions and answers](14-bank.md) | 256 | 256 | 0 | 94 | Preserve 1,300 IDs. Disambiguate role headings and add return paths. |
| 15 | [Interview preparation](15-prep.md) | 39 | 38 | 1 | 4 | Connect two isolated templates and complete the AI role route. |
| 16 | [SQL and PostgreSQL engineering](16-sql.md) | 233 | 0 | 233 | 0 | Keep the vault boundary explicit. Introduce more predict-before-reveal decisions. |
| | **Total** | **1,733** | **1,416** | **317** | **248** | |

## Evidence and limits

The full-source checks covered every file. I reviewed topic decisions individually and read flagged passages, examples and cross-course dependencies in more depth. This is a tool-assisted review with selected technical checks. It does not certify every factual claim or external reference.

The file and topic reports describe the **pre-edit** working tree based on c043e77. Row order and line references belong to that snapshot. Source links open the current files, where lines may have moved. The [earlier build and test results](verification.md) apply only to the original material. The [manual checklist](manual-checks.md) describes the expected behavior of the edits.

The reviews distinguish the 1,416 website pages from the 317 vault-only files. The 233 SQL files remain in the vault. No publication setting or Obsidian preference was changed.
