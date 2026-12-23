# System design revision library · Final review of A–F

**23 December 2026 · Decision — keep A–F closed.** All 55 entries in the supplied roadmap have a working study route, including 11 separate classic designs. I found no missing topic or incorrect worked result in A–F. Two low-priority gaps remain in the standalone checker. The previous audit also understated the number of distinct interview questions.

[Revision roadmap](<../Revision Library/Design Pattern and System Design/00.06 - Design Pattern and System Design - System Design Revision Roadmap.md>) · [A–F implementation record](<Revision Library - System Design Roadmap Whole Library Audit.md#whole-library-verification>) · [Roadmap checker](<check-system-design-roadmap.cjs>)

## Remaining findings

### 1 · Low · Section headings and some link labels can drift

[Checker](<check-system-design-roadmap.cjs>) lines 117–138 and 251–258 · Guide lines 17, 30 and 33

The checker compares all 57 numbered titles with an independent list. It counts ten section headings and independently checks the link wording for rows 20 and 55b. Elsewhere it compares link text with the rendered copy. The current titles, headings and numbered destinations match the roadmap.

In separate in-memory tests, I changed both Markdown and HTML while retaining every destination. The checker accepted each of these changes.

| Change | Why it matters |
| --- | --- |
| Rename section 03 from “Traffic and delivery” to “Caching” | Two sections appear to cover caching. |
| Label the long-poll exercise “Lose a zone at double load” | The reader sees the wrong exercise name while the link still opens the right page. |
| Change the visible HLD-006 label to HLD-002 | A reader searching the bank by the printed ID reaches a different question. |

**Recommended check.** Verify the ordered section names and row ranges, match any displayed question ID to the destination fragment and map each named drill label to its expected heading. Keep descriptive links such as “Gateway limits” valid. Repeating the three substitutions should identify the affected section or row. The original F test already rejects changing row 3's title.

### 2 · Low · A numbered question can lose its main answer and still pass the roadmap check

[Roadmap checker](<check-system-design-roadmap.cjs>) lines 232–246 · [Bank checker](<check-sde.cjs>) lines 296–306 · [HLD-013](<../Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/02 - High-Level Design Commerce and booking.md#hld-013>)

I removed the settlement question's “Interview answer” panel from an in-memory HTML copy. The roadmap checker accepted the remaining worked example. It also accepted a copy with only “Quick revision” left. The eight named exercises already require a matching summary. Numbered questions accept the first nonempty closed panel.

**Existing protection.** The separate bank checker rejected the missing main answer with three panels where it expected four. All 76 distinct questions on the real pages have a nonempty primary answer and four closed panels. Four use the summary “Interview answer · first response”.

**Recommended check.** Run both rendered checks together. If the roadmap check needs to stand alone, require a nonempty closed primary answer for every numbered target and accept both observed summary forms. Deleting the primary answer should fail even when follow-ups remain.

### 3 · Documentation correction · 76 distinct questions

The [earlier audit](<Revision Library - System Design Roadmap Whole Library Audit.md#verification-and-limits>) line 198 reported 74. I counted only labels consisting entirely of question IDs. The original guide also linked HLD-016 through “Gateway limits” and HLD-009 through “Payment service”. Both were missed by that method.

Counting destination fragments in both versions gives **78 numbered links to 76 distinct questions**. NET-038 appears in rows 13 and 22. HLD-025 appears in rows 21 and 52. The current guide adds eight named exercises to those 78 links, giving 86 exercise links. No question is missing.

## Recheck of the six fixes

| Fix | Evidence and result |
| --- | --- |
| A · Load and zone loss | [04.04, lines 33–42](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.04 - Design Pattern and System Design - Capacity Estimates.md#zone-loss-drill>) · At 20,000 reads/s and 95% hits, 1,000 misses/s reach two pools with capacity 800/s. The 200 refused reads/s are 20% of misses and 1% of requests. A 96% hit rate just fits. The answer correctly limits 99% availability to this interval and measures write success and latency separately. |
| B · CAP and PACELC | [04.08, lines 13–22](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.08 - Design Pattern and System Design - Replication, Partitioning, and Consistency.md#pacelc-drill>) · The same seat lookup is compared under partition and healthy communication. The healthy path costs 5 + 70 = 75 ms under the stated assumptions. A current read still requires an atomic claim to reserve the seat. |
| B · Long polling | [08.02, lines 46–62](<../Revision Library/Interview Preparation/08.02 - Browser to Service.md#long-polling-drill>) · The 25-second wait leaves five seconds before the proxy limit. A timeout or lost response leaves the cursor at 41. The browser resumes from 41, applies 42 with its cursor, and can recover from expired history. |
| C · Rename race | [05.08, lines 68–77](<../Revision Library/Design Pattern and System Design/05 Case Studies/05.08 - Design Pattern and System Design - File Synchronization Worked Design.md#rename-drill>) · The same file survives the rename at generation 8. The stale generation-7 upload is pinned as conflict C. A lost reply replays C under current access. Promotion preserves the new name at generation 9 only if 8 is still current. |
| D · Transactions | Guide line 51 · The labels distinguish [isolation and write skew](<../Revision Library/Design Pattern and System Design/04 System Design Basics/04.06 - Design Pattern and System Design - Transactions and Concurrent Writes.md>) from [guarding the decision](<../Revision Library/Distributed Systems/04 Transactions, Shared Memory and CORBA/04.01 - Distributed Systems - Transactions and Concurrent Writes.md>). Repeating the first label on the second link failed. |
| E · Payments | Guide lines 108 and 122 · [HLD-009](<../Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/02 - High-Level Design Commerce and booking.md#hld-009>) handles duplicate callbacks, [Paid Booking](<../Revision Library/Microservices Architecture/09 Worked Designs/09.01 - Microservices Architecture - Paid Booking.md>) limits its scope to uncaptured authorizations, and HLD-013 tests the settlement discrepancy. The sample net of ₹8,600 differs from the ₹8,400 deposit by ₹200. |
| F · Topic titles | Checker lines 117–146 · I replaced each title in turn with another row's title while preserving its ID and links. All 57 substitutions failed at the correct row. The original row 3 substitution also failed with matching changes in the source and HTML. |

## Original roadmap coverage

| Image section | Entries covered | Guide rows | Main evidence |
| --- | ---: | --- | --- |
| Foundations | 5/5 | 1–5 | Zone loss, latency, PACELC, estimation and requirements |
| Networking and APIs | 5/5 | 6–10 | Transport, API choice, gateway, reconnect and authorization |
| Traffic and delivery | 5/5 | 11–15 | Balancing, proxying, edge delivery, quotas and placement |
| Databases and storage | 6/6 | 16–21 | Store selection, indexing, replication, partitioning, isolation and blobs |
| Caching | 5/5 | 22–26 | Placement, write policies, eviction, invalidation and shard loss |
| Distributed systems | 5/5 | 27–31 | Consistency, elections, consensus, distributed commit and retries |
| Messaging and async | 5/5 | 32–36 | Subscribers, delivery guarantees, streams, backpressure and event publication |
| Architecture patterns | 5/5 | 37–41 | Service boundaries, discovery, isolation, projections and regional behavior |
| Reliability and production | 5/5 | 42–46 | Telemetry, budgets, degradation, rollout and secrets |
| Classic designs | 9/9 | 47–55b | URL shortening, rate limiting, chat, feed, notifications, file sync, video, search, crawling, ride matching and payments |

Search and crawling split row 54. Ride matching and payments split row 55. This yields 57 rows from 55 image entries. The [earlier row-by-row assessment](<Revision Library - System Design Roadmap Whole Library Audit.md#coverage-by-roadmap-entry>) supplies the detailed lesson links. The A–F results above supersede its pre-fix findings.

## Verification record

- **Local working tree.** Reviewed the current files based on `326e338`, including uncommitted work. The 166-page scope comprises 92 Design course notes and 74 linked articles. The latter count describes files.
- **Links.** All 1,113 local Markdown destinations and 965 wiki links resolved. The existing generated site contained all 166 pages, with no reviewed source newer than its HTML. All 3,683 internal article links resolved, including 1,861 fragments.
- **Roadmap.** `node maintenance/check-system-design-roadmap.cjs --rendered` passed 179 table links, 86 exercise links, five entry routes, four rendered Java listings, four normal runs and 13 expected failures. Each new answer deletion failed at its own row. The missing GraphQL answer and misdirected crawler were rejected.
- **Independent tests.** `node maintenance/check-sde.cjs --complete --rendered` passed the full bank, including 1,300 prompts. `node maintenance/check-sde-hld.cjs --complete` checked 50 diagrams and 43 estimates. All 88 website tests passed. `git diff --check` passed.
- **Browser.** Headless Chrome opened the guide, four new exercises and HLD-013. All five answers started closed and displayed content after a click. The six pages had no page-level horizontal overflow at 390 px and 1,280 px. The browser used the existing local build and an isolated profile.
- **Limits.** This review did not rebuild or deploy the site, test native Obsidian, run the external database lab or repeat all 58 standalone examples from the earlier audit. All deliberate failures used temporary or in-memory copies. The review changed only this report.
