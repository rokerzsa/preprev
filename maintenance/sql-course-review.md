# SQL and PostgreSQL Engineering review

**Start with the reader's first session.** A learner should be able to open the course, understand why a receipt can change, find the first exercise and know which rows to carry forward. Fix that route before adding more cases.

This is an editorial audit of the [course](<../Revision Library/SQL and PostgreSQL Engineering/>). The inventory covers 233 Markdown files. The [publication rules](../website/src/remark/public-notes.js) exclude 14 planning and review files. Of 219 reader pages, 96 are journey chapters, 69 are companion chapters and 54 are guides, references or other supporting pages. The numbers below are **file IDs**. A batch number is a different numbering scheme.

I compared titles, openings and closing sections across the inventory, traced selected routes and read representative passages, examples and handoffs in depth. This review evaluates teaching, scope and navigation. SQL execution, verification of external accounts and a fresh browser walkthrough are outside its evidence. The findings below describe the starting state. The implementation record tracks changes already made.

## 1. Getting started

| Priority | Evidence | Decision |
|---|---|---|
| Fix first | [00.00](<../Revision Library/SQL and PostgreSQL Engineering/00.00 - SQL and PostgreSQL Engineering - Reading Index.md>) opens with a weekly guide, standalone route, interview bank, totals and progress. The best introduction is under “Start with one receipt” at line 169. | Move the receipt above the choices. Give 01.01 one prominent start link. Show one expected result and one next step. |
| Fix first | The shortcut jumps from 01.01 to 01.08, which needs V6. The reporting example in 07.01 needs V9. The hands-on warning follows the shortcut. | Put the mode before the links. For practice on paper, supply the starting rows. For SQL execution, start with an empty database and proceed in sequence. Show the last lesson needed to reach each version. |
| Fix first | The four steps link to seven distinct pages. [Progress](../website/src/sqlTopics.js) counts 01.01, 07.01, 01.09 and 23.02 in that order. The index visits 01.09 before 07.01. | Label this “Backend checkout practice · 4 lessons”. Use the same order on both surfaces, label prerequisite reading and preserve saved criterion IDs. Keep this subset out of the full-course completion denominator. |
| Fix first | [01.01, line 184](<../Revision Library/SQL and PostgreSQL Engineering/01 Building Correct Databases/01.01 - SQL and PostgreSQL Engineering - From Spreadsheet to Schema.md#what-the-team-has-actually-guaranteed>) explicitly says V1 has only current catalogue prices. The second checkbox in sqlTopics.js asks the reader to trace a saved sale price. | Replace that criterion with “I explained why V1 cannot prove the original price and identified the fact to save at checkout.” Keep the key. Ask for the saved-price trace in 01.05 once the example supports it. |
| Fix first | 00.00 calls Fintech “13–18”. The files are 10.01–10.18. File group 13 is cross-domain. Following 03.12 by folder order takes the learner into company studies. Its closing links omit 10.00. | Use names and file IDs throughout the main path. End 03.12 with a direct link to the Fintech guide. Check the transitions at 10.18, 11.18 and 12.18 in the same way. |
| Simplify | 00.00, 00.06, 09.00, 14.00, 14.06 and 15.00 each ask the learner to choose again. | Keep one home. Give each secondary page one purpose as described below. Preserve incoming links and heading anchors when moving material. |

### Proposed first screen

> **Why did a ₹50,000 receipt turn into ₹55,000?**
>
> Arif asks for another copy of his laptop invoice. The catalogue price went up yesterday. Support prints the invoice again and sees the new price. Which fact should the shop have saved when Arif bought the laptop?
>
> **Start with 01.01 · From spreadsheet to schema.** Draw one order and its lines. Use the sample rows to explain how three purchases can contain four lines and six units. Then open 01.02. Return to the receipt in 01.05.
>
> You can follow the rows on paper. To run the examples, use an empty practice database with PostgreSQL 17 and keep the data between lessons.

Below that, offer **Continue a journey** (four story guides), **Revise a concept** (14.00) and **Investigate a symptom** (14.06). Put the Backend selection and interview bank under targeted practice.

### Give every index a job

- **00.00** owns the first lesson, journey order and links to practice. Give ShopKart its own syllabus section containing the existing 12 batches. Collapse the long list on first visit.
- **00.06** answers “What can I study after this?” Replace phase numbers with tasks such as reading a plan, debugging Spring or rehearsing a restore. **15.00** owns the concise comparison list. Lead with a choice before linking onward to 16.00.
- **09.00** connects the four guides and the final comparison. Keep the unique business promises. Remove the repeated 60-chapter specification from the default route. **09.01** owns company sources and evidence limits. Move “Review findings and repairs”, “What the checks establish” and the 09.00 publication instructions to maintenance, preserving any unique technical warning beside its example.
- **14.00** is the concept directory. **14.06** finds a worked passage by symptom. Keep its cancelled-order example as the model. **05.00** holds the eight ShopKart incidents and links to the six diaries in 16.00. Link these collections from 14.06 without copying their lists.
- Keep **00.01–00.05 and 09.02–09.10** private. In Obsidian, label these as author material or move them together with an update to publication rules and links. Their older 141-chapter snapshots explain editorial history. They are unsuitable as current syllabuses.

## 2. ShopKart and foundations

Each row gives a concrete revision task for the named lessons. Keep the cumulative SQL and worked results available behind the short explanation.

| Lessons | Recommended change |
|---|---|
| 01.01–03 | Define row, key and relationship before the first DDL. Predict the counts before running the join. Use 01.02 to contrast an unknown value with a default. Close 01.03 by asking which phone number a reprint can prove. |
| 01.04–06 | Carry one variant from cart to invoice. Contrast current and agreed price in 01.05. In 01.06 ask which invalid write the database can reject and which historical fact remains unknown. |
| 01.07–09 | Separate duplicate registration, an empty receipt and competing stock claims. Mark V6, V7 and V8 at the entry to each exercise. In 01.09 use customer IDs alongside the easily confused names Meera and Mira. |
| 01.10–12 | Use one customer history to show ordering, a tie at the page boundary and a report inflated by a join. Include a customer with no orders as a control. |
| 02.01–03 | Keep the slow preview incident. Ask for request query count before revealing the plan. Use 02.02 for the scan decision and 02.03 for the cost of maintaining another index. |
| 02.04–06 | Compare write skew with a blocked writer and a deadlock using two session timelines. At the payment timeout ask what a local rollback can establish about an external charge. |
| 02.07–09 | Put pool wait, schema lock and old snapshot side by side. Give one observation that would rule out each diagnosis before showing commands. |
| 02.10–12 | Follow a single report cutoff through a late event, a lagging replica and a restarted job. Distinguish the report's business date from when the system learned a fact. |
| 03.01–03 | Start with the oldest receipt. Separate the archive retrieval goal, merchant isolation and actual primary capacity. Give one condition under which the existing primary suffices. |
| 03.04–06 | Show the owner of merchants 11 and 22 before and after the move. Predict what happens if the second seller rejects the basket. Label this branch before changing database state. |
| 03.07–09 | Ask whether the system lost a writer, a correct value or an old representation. Pair fencing, selective restore and shipment migration with their different recovery evidence. |
| 03.10–12 | Keep the two-region decision. Mark public chat as a comparison excursion. Finish on orders 101 and 106, explaining why the evidence differs, then move to the payment platform. |

### Cases, reference and decisions

| Files | Keep and improve |
|---|---|
| 04.01–05 | Zerodha — what can a trader infer from a missing order? Shopify — why does another store fail? Stripe — which read would expose a missed change? Discord — why can one announcement overload many readers? Figma — why can CPU fall while maintenance still fails? Ask before revealing the documented change. Mark each invented exercise where it begins. |
| 05.00 | Keep symptom-first routing. Show the first measurement and link directly to the owning investigation. Avoid giving away the diagnosis in the link label. |
| 06.01–04 | Keep the glossary, receipt schema, transaction timelines and V9 recap. Add a version lookup with last required lesson, expected sample rows and whether the snippet is runnable independently. A dictionary alone cannot recreate the data. |
| 06.05–09 | Use a single lookup table for plan fields, isolation, session waits, vacuum and the operating baseline. Link to the detailed notes for interpretation and intervention limits. |
| 06.10–12 | Keep workload, capacity and routing worksheets. Mark assumed inputs, calculated values and observed results distinctly. |
| 07.01–02 | Add a tiny example before the V9 CTE. Let readers count orders, lines and units, then reconcile one provider event arriving twice. |
| 08.01–03 | Present constraints, transaction boundaries and indexes as ShopKart applications. Link to 15.03, 15.08 and 15.05 for broader alternatives. |
| 08.04–06 | Make stale reads, retirement and partial checkout answer three separate questions about freshness, retention and compensation. |
| 08.07–09 | Keep the cutover checklist, regional decision and storage comparison as short operational references. Point to 03 for the full stories. |

## 3. Four journeys and the final comparison

**Use one timeline per journey.** Give each guide a one-sentence mystery, the people and records involved, and a short path to the resolution. Retain the existing version tables for hands-on readers. At a rewind or alternate outcome, say which records change and which survive into the next chapter. Put unrelated paper drills after the main decision. Preserve a direct route to those drills from 14.00.

### ShopKart · Why did the receipt change?

Use order 101 for missing historical evidence and order 106 for the reliable checkout. Introduce both on the guide with a one-line distinction. Carry the reader from 01.01 to 01.05, 01.08–09, 02.06 and 03.08 on a paper review. At 03.12 ask which receipt could be reconstructed after a restore and which external effect still needs checking.

### Fintech · Where is the remaining ₹380?

Start with the merchant's question from 10.07. A chair sold for ₹1,000, the platform kept ₹20, and the bank shows credits of ₹600 and ₹500. Which entries belong to this sale? Hold back the allocation diagram until the reader has tried to match them.

| Lessons | Story and decision |
|---|---|
| 10.01–03 | Define receivable, payable, journal, posting and hold from the platform's perspective. Show why a balanced journal and spendable funds answer different questions. Race the two ₹600 requests. |
| 10.04–06 | Mark the rewind before the debit alert. Distinguish a lost acknowledgement from a second provider attempt. Label the recurring membership as a separate example. |
| 10.07–09 | Follow C1's ₹600 and ₹380 through the bank file. Let the reader discover the other contribution to ₹500. After payout, ask who funds the ₹300 refund under the fictional contract. |
| 10.10–12 | Separate promotional credit from cash. Contrast a revised January close with a balanced entry credited to the wrong merchant. |
| 10.13–15 | Flag currency conversion as a new contract. Compare a hot balance row with an incomplete statement day. Ask whether faster processing would fix either. |
| 10.16–18 | Mark the acquired ledger as a branch. Rebuild balances from entries, then return to C1 and ask for evidence supporting the merchant and buyer statements. |

### Stockbroking · “I cancelled sixty. Why do I own sixty?”

In [11.04](<../Revision Library/SQL and PostgreSQL Engineering/11 Stockbroking/11.04 - SQL and PostgreSQL Engineering - Cancellation in flight.md>) the first exercise cancels 45 and implies 55 filled. The main order cancels 40 and has 60 filled. Both examples work. Their order forces a context switch before the reader meets Nila's problem.

> At 09:16:05 Nila sees 40 shares filled and asks to cancel the remaining 60. The venue confirms the cancellation. Its reply says 40 cancelled. The gateway shows a single order. Which record would explain the missing 20?

Show the venue and screen clocks next. Let the reader reconcile 100 requested, 60 filled, 40 cancelled and zero open. Move the 45-share exercise to the end as a transfer question with its own order label.

| Lessons | Story and decision |
|---|---|
| 11.01–03 | Introduce instrument, order and execution IDs in that order. Reuse T1 and T2 to explain the ₹10 error in the unweighted average. |
| 11.04–06 | Resolve order 9001 before the amendment branch. Show the quantity still exposed before releasing buying power. |
| 11.07–09 | Mark the conditional order as a later session. Distinguish trigger, execution, position and live valuation using one screen at a time. |
| 11.10–12 | Put trade date, settlement, entitlement and contract note on one calendar. Ask which report a correction supersedes. |
| 11.13–15 | Separate a missing tick from an empty minute. Show the original and corrected candle before introducing the opening auction queue. |
| 11.16–18 | Resolve request D after disconnection. Mark the rewind to T1 before the restart. End with Nila's actual receipt and the evidence required to reopen. |

### Chat · Can a restored phone show a deleted message?

In 12.01 the rejoin creates stay 73 inside a rolled-back demonstration. The main story later closes stay 72. The existing heading explains the rollback, but the opening already presents the rejoin as a fact. Mark it as a hypothetical on first mention. Put the following dates in the guide before the six batch summaries.

| Lessons | Story and decision |
|---|---|
| 12.01–03 | Start on 1 April with room 7, membership 72 and draft-a9. Separate permission, message order and retry identity. End with one M42 at position 2. |
| 12.04–06 | Show laptop, phone and account markers together. Explain why M46 can be unread even when the parent of a thread is unavailable. |
| 12.07–09 | Show edit on 2 April, removal on 3 April, deletion on 4 April and reconnect on 5 April. Ask which facts survive a missed notification and which presence hints expire. |
| 12.10–12 | Reuse the same access decision for a block, a saved attachment and a search suggestion. Move the alternate encrypted product into optional reading. |
| 12.13–15 | Announce the switch to room 9 and M48. Contrast one committed message with subscriber delivery work and expiry. |
| 12.16–18 | Return to M42. Restore the older backup, rejoin the region and ask what Dev and Ana may each see. An empty screen alone cannot prove recovery. |

### Cross-domain · 13.00–06

Use 13.00 as the finish line. In 13.01–03 compare five seconds of lag, one retry and a traffic burst. In 13.04–06 compare ownership, a migration failure and the final budget. Ask for each domain's authoritative record, a dangerous action and the evidence needed to proceed. Reveal the comparison after the reader commits to a decision.

## 4. Revision and advanced topics

**Revision should answer a question on the page.** The current 14.01–05 routes already provide prerequisites, failure examples and links. Put a short definition, a tiny input, a predicted result and the most common mistake above each list of further reading. Keep links to detailed SQL below that answer.

> **Row grain** means what one row represents. One order has two lines and two payments. Joining both sets on order ID produces four pairs. The order still has two lines. Before summing money, total each set by order and then join the two totals. What changes if an order has no payments?

| Topic owner | Specific revision decision |
|---|---|
| 14.01 | For modelling, types, keys and history, ask who owns the fact, which time it describes, which key identifies it and whether a correction overwrites it. Use one receipt throughout. |
| 14.02 | Separate join cardinality, index suitability, plan interpretation and stable ordering. Show the wrong total before the fast plan. |
| 14.03 | Contrast atomicity, isolation, stock reservation and idempotency with a failed basket, two competing writers, one remaining unit and one lost reply. |
| 14.04 | Give reporting, reconciliation, access control and online migrations a shared question about which version of a fact the reader may use. |
| 14.05 | Pair capacity, sharding, replication and recovery with a queue, an owner, a replay position and a restore point. Define each term before the cross-domain routes. |
| 14.06 | Keep direct passage links. Add plain-language aliases such as “totals doubled”, “paid twice” and “message came back” where useful. |
| 15.01–04 | Use the old invoice, instrument identity, invalid checkout and variable product fields to compare normalization, keys, constraints and JSONB. Give one reason to reverse each choice. |
| 15.05–08 | Distinguish access path, writer conflict, isolation and cross-database commitment. Link back to the evidence in 02 and 03. |
| 15.09–12 | Ask when work may be deferred, how stale a report may be, which page must stay stable and whether a replica helps. Keep the four answers together in the directory. |
| 15.13–15 | Separate location, retention and choice of store. Use one constraint that would rule out a move, deletion or engine change. |
| 16.01–06 | Keep the clock-driven diary format. Pause before revealing the old snapshot, retained WAL, payout identity, auction backlog, stale search result and incorrect restore. Have readers choose the next measurement. |
| 17.01–06 | Follow one row through heap storage, visibility, HOT update, index-only scan, plan choice and WAL recovery. Define TOAST, MVCC, HOT and WAL at first use. Retain the observations from each experiment. |
| 18.01–06 | Use the service request as the sequence. Mark the proxy, flush, fetch, version check, second connection and post-commit delivery boundary. Explain which facts another session can see. |
| 19.01–06 | Group GitHub and GitLab by recovery, Slack and Notion by routing, Uber by index cost and Cloudflare by dependencies. Lead each with the unresolved operational decision. Keep publication dates and product-specific limits attached to claims. |
| 20.01–04 | Use these as optional endings for the four guides. Show the first workload change that invalidated the old decision. Trim repeat descriptions of the opening schema. |
| 20.05–06 | Make merchant 42 a separate migration rehearsal from merchant 11. Use the shared recovery budget as a harder follow-up to 13.06. |
| 21.01–03 | Before plan choices, time windows and rewrites, ask for expected row count, tie handling and duplicate preservation. Link to the existing EXCEPT ALL comparison. |
| 21.04–06 | Distinguish report concurrency, physical reads and cleanup blocked by old transactions. Ask which number would change after the proposed fix. |
| 22.01–03 | Link orphan removal to the earlier flush lesson, checked exceptions to the proxy lesson and transaction pooling to 18.05. Open each with the new failure the earlier rule misses. |
| 22.04–07 | Track the last committed import, stale instance, mixed application versions and independent observer. Use 22.07 to check whether the promised data survived commit. |
| 23.01–03 | For schema change, checkout alert and data repair, require the first unsafe action, the evidence to collect and one stopping condition. Give 23.02 a plain-language explanation of p95 and pool waits for shortcut readers. |
| 23.04–06 | Keep tenant isolation, cost and recovery separate. Ask what an ordinary role can read, which workload drove the bill and which customer operation proves a restore usable. |
| 24.01–05 | Keep the five transfer cases. Ask whether the same room is free every night, the nearest driver is eligible, a backdated payment changes a close, one tenant can be restored safely and an old feed still permits a post. Replace “New domain cases” in navigation with “Practice across five industries”. |

## 5. Add, reuse or remove

**Add first**

1. A short first-session walkthrough. Show how to connect to a disposable PostgreSQL 17 database, identify the database and schema, run the first block, inspect the three counts, resume and recognize a previously loaded fixture. Explain when a second session is needed. Make re-entry safe for someone with existing practice data.
2. A small SQL basics sequence beside 01.01–03. Start with SELECT, FROM, WHERE, ORDER BY and LIMIT. Then introduce NULL, joins and grouping with the same rows. Include one plain-language definition of a CTE before 07.01. The current opening moves from modelling to DDL and joins quickly.
3. A short application query example beside 18 or 22. Teach value binding and approved sort choices using the order-history filter. Existing prepared-plan discussions in 17.05 answer a performance question. Give safe query construction its own revision prompt.
4. A visible return point on each journey guide. Show which lesson to resume, what the learner should be able to decide and which version or branch the next example expects. Reuse existing handoff tables.

**Reuse existing material**

- The [SQL interview bank](<../Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/09 SQL/00 - SQL Interview Index.md>) already covers NULL with NOT IN (SQL-002), WHERE and HAVING (SQL-006), and set operations (SQL-043). Link those exercises from the relevant concept. Flag the bank's separate PostgreSQL 19 fixture before a learner mixes its rows with ShopKart 17.
- Recursive queries already appear in 12.06, window reasoning in 21.02, rewrites in 21.03 and tenant access in 23.04. Add direct links from the relevant definitions. Preserve the 06.01 compact glossary and extend it with links to later terms.
- The prediction exercises in 14.00 and worked examples in 14.06 support different tasks. Retain both. Place alternate-number exercises after the main case in 01.05 and 11.04, with direct anchors for readers revising on paper.

**Remove from the reading flow**

- Cut redundant chapter totals, publishing phases and SQL execution counts from introductions. Keep version requirements, expected results, source boundaries and warnings that affect the exercise.
- Remove repetitive “a beginner / an experienced engineer / an expert” rankings. The phrase “an expert” occurs in 75 public notes. Review the sentence before cutting it. In 03.12 retain the point that a restored invoice can coexist with an unknown payment.
- Remove repeated full menus at both ends of a lesson where they obscure the next step. Keep back to guide, previous, next and context-specific references. Keep older editorial snapshots out of the learner route.
- No whole subject collection warrants deletion on this evidence. The duplication is concentrated in navigation, status commentary and repeated introductions.

## 6. Implementation order and manual acceptance

1. **Entry and progress.** From the subject list, reach 01.01 in one decision after opening SQL. Explain the three counts and why the old price is unknown. Confirm the criterion matches V1. Open the Backend selection, check an item, reload and return through the guide. Confirm the four-lesson scope is clear.
2. **Foundations.** Follow the hands-on path from an empty practice database. Reach V6 before 01.08 and V9 before 07.01. Separately open the paper route and confirm each prediction has enough rows to answer without setup.
3. **Journeys.** Navigate 03.12 → 10.00 → 11.00 → 12.00 → 13.00 using the end of each journey. Retell the receipt, reconcile ₹380 + ₹120, explain 60 filled and 40 cancelled, and distinguish the rolled-back rejoin from the restored phone's permissions.
4. **Revision.** Start from “totals doubled”, “order missing” and “message came back”. Find a definition, one worked example and a way back without scanning chapter lists. Follow a bank exercise and confirm the fixture change is obvious.
5. **Cases and cleanup.** Read one company account, a diary and a transfer case on a phone and desktop. Identify the unresolved question before the answer, distinguish reported facts from invented inputs, and check old links from the Backend guide and Obsidian after any moves.

## 7. Implementation record

| Phase | Implemented | Detailed review still due |
|---|---|---|
| 1 · Reading index and roadmap | Moved Arif's receipt to the top, identified the first lesson, gave readers the journey order and labeled the four-lesson Backend selection. Added links between journey endings. | Walk the routes in the rendered site and Obsidian. |
| 2 · Foundations | Added 01.00 with a fresh database check, ordered reads, a left join and grouping. Added definitions to 01.01 and a reporting grain example to 07.01. Added resume points to 06.01. | Run the first session in a local PostgreSQL 17 database. Review the 01.02–01.12 explanations and version dependencies individually. |
| 3 · ShopKart | Reviewed the 36 chapters in sequence. Added exercise checkpoints, session instructions and chapter-specific recall. See the chapter record below. | Replay the SQL exercises and walkthroughs manually. |
| 4 · Fintech | Followed the carry-forward case through 10.01–18 and clarified where the W1 race, subscription, currency and acquired-ledger examples branch. | Replay the main fixture and check cash, holds, open exceptions and publication amounts manually. |
| 5 · Stockbroking | Reviewed the 18 chapter openings and decisions. Reworked recall from instrument identity to restart and clarified the change from Nila's private executions to Tuesday's public market tape. | Replay the order and market data separately, then verify the reviewed arithmetic. |
| 6 · Chat | Reviewed the 18 chapter openings and decisions. Clarified snapshots and device markers, the rejoin exercise, the separate encryption case, notification identity and regional reopening. | Walk the access decisions for each reader and device through search, restore and region recovery. |
| 7 · Comparisons and cases | Reviewed the published studies, cross-domain chapters, incident diaries and transfer cases. Added decision prompts and moved separate paper examples behind the main cases. | Follow one published source and one fictional exercise from the index. Verify the new paper links. |
| 8 · Revision and references | Added a definition table, SQL drill links, execution and observation boundaries for plan and lock references, and chapter-specific recall through the decision handbook and advanced notes. | Replay the PostgreSQL and Spring examples manually in separate practice fixtures. |
| 9 · Cleanup and progress | Corrected the first SQL criterion without changing saved IDs. Moved the Backend progress link out of the opening route and replaced ShopKart expertise rankings with recall prompts. | Verify persistence and links in the browser and Obsidian. |

### ShopKart chapter record

The editorial pass checked each chapter's opening problem, the SQL or evidence that resolves it, the fixture it uses and the next lesson. The SQL outputs below are documented expectations for manual replay.

| Chapter | Reviewed decision and fix |
|---|---|
| 01.01 · First schema | Earlier setup gives the order, line and unit counts. Recall now asks which sale-price fact V1 cannot prove. |
| 01.02 · Types | Recall uses the original phone, rounding difference, local day and missing delivery rather than expertise labels. |
| 01.03 · Normalization | Added the V1 starting requirement and separated the rolled-back control from the committed V2 migration. |
| 01.04 · Variants | Added a check of two lines and three units before creating order 104. |
| 01.05 · Invoices | Added the next lesson after the alternate receipt exercise. |
| 01.06 · Constraints | Distinguished rejecting an invalid write from recovering an already missing historical fact. |
| 01.07 · Registrations | Recall asks about the scoped unique key and the zero-row result. The two sequential inserts remain the main fixture. |
| 01.08 · Transactions | Explained why the rollback demonstration matters for the generated 105 and 106 IDs used later. |
| 01.09 · Stock | Recall traces the guarded write, partial basket rollback and duplicate cancellation. |
| 01.10 · Indexing | Recall distinguishes the grain of an order-history page from its line expansion and includes index maintenance. |
| 01.11 · Pagination | Recall tests both pieces of the cursor and distinguishes a newly inserted row from a moved row. |
| 01.12 · Reporting | Recall ties the duplicated totals to the two lines and two payment movements. |
| 02.01 · Slow history | Recall starts with the request trace and ends with preserving a complete set of lines. |
| 02.02 · Scans | Added the same-connection requirement for the temporary plan fixture. |
| 02.03 · Index workload | Recall compares the projection and write cost to the existing V9 index. |
| 02.04 · Isolation | Added the table setup, between-run reset and serializable error handling instructions. |
| 02.05 · Deadlock | Added explicit checkout fixture and observer setup, clarified victim choice and cleanup. |
| 02.06 · Payment retry | Recall traces independent identifiers and the evidence needed before a new operation. |
| 02.07 · Pool | Recall distinguishes connection acquisition from SQL and asks where more connections move the wait. |
| 02.08 · Required column | Added an old-writer compatibility check at the enforcement boundary. |
| 02.09 · Vacuum | Recall separates retained row versions, reusable pages and file size. |
| 02.10 · Reporting | Recall relates the performance decision to the published cutoff and later corrections. |
| 02.11 · Replay | Recall follows commit, replay, snapshot and the first reliable customer confirmation. |
| 02.12 · Restart | Recall separates committed progress from proof of publication completeness. |
| 03.01 · Partitions | Added a clear boundary between the V12 checkout fixture and the reversible history experiment. |
| 03.02 · Tenant keys | Recall distinguishes a wrong tenant join from a single hot SKU and shared resource saturation. |
| 03.03 · Capacity | Recall asks for the assumption that changes the 16-core decision and the sustained workload to check it. |
| 03.04 · Shards | Recall asks readers to count writers for seller, checkout and reporting work. |
| 03.05 · Merchant move | Recall names the current owner, value comparison and point where reversing the route becomes unsafe. |
| 03.06 · Distributed checkout | Added explicit B and C connection and setup instructions. |
| 03.07 · Failover | Corrected the explanation of ID 105 and tied recall to fencing and payment evidence. |
| 03.08 · Restore | Recall uses the clean point, field-level repair and external side effects. |
| 03.09 · Shipment migration | Recall asks when the old schema stops representing new writes. |
| 03.10 · Regions | Recall distinguishes browsing, confirmation and checkout during a partition. |
| 03.11 · Chat storage | Recall distinguishes replaying the index result from testing fanout or write pressure. |
| 03.12 · Architecture | Confirmed the close returns to the agreed receipt and stock rules and hands off to Fintech. |

### ShopKart manual replay

1. In a fresh PostgreSQL 17 practice database, run 01.01–01.05 in order. Look for three purchases, four lines and six units in V1, two customer profiles after normalization, order 104 with two lines and three units, and order 101 still at ₹50,000 after repricing.
2. Continue through 01.10. Confirm the rollback leaves zero checkout rows for the failed attempt, order 106 reaches V7, and the last-unit exercise allows one winner. Verify the two-session stock demonstration uses a disposable copy and continue with the main fixture for the V9 history lesson.
3. Run 02.04 with two connections and reset the teaching table between levels. Expect two committed units in the demonstrated Repeatable Read schedule and one in the Serializable schedule. Run 02.05 with the observer and roll both connections back once the cycle breaks.
4. In 02.08, trace an old writer across the migration. In 02.12, finish the restart exercise and compare its ready result with five orders, two unresolved receipts and ₹53,300 known merchandise.
5. Keep V12 intact while reviewing partitions, tenant isolation and recovery. Use separate B and C databases in 03.06. On paper, explain why a successful local restore cannot tell the shop whether the provider accepted a pending charge. Open Fintech from the end of 03.12.

### Manual replay for the other journeys

1. **Fintech.** In a separate PostgreSQL 17 practice database, begin at 10.01. Confirm that the main fixture retains only W1 after the competing hold exercise. In 10.07, trace ₹600 and ₹380 to C1 and ₹120 to C2. Apply the ₹300 refund after settlement and compare the two January closes. Use a separate copy for the two-session hold race.
2. **Stockbroking.** From the journey guide, trace T1 and T2 on order 9001. Derive 60 filled, 40 cancelled, zero open and ₹14,900 traded value. Check the 45-share alternative separately. In 11.13–14, confirm a corrected Tuesday candle can change without changing Monday's private order.
3. **Chat.** Follow room 7 and stay 72 from 12.01 through 12.18. Compare laptop, phone and account markers. Use the current membership when opening a saved cursor, search result or attachment. After the restore, verify Dev cannot see M42 and check Ana separately so an empty result cannot conceal broader data loss.
4. **Cross-domain.** Start with a stale read or an unknown result. For each product, name the record that can settle it and the operation support must hold until the evidence arrives.

### Company cases, incidents, references and advanced topics

| Collection | Evidence or decision checked |
|---|---|
| 04.01–05 · Company accounts | Order acceptance versus display, the shop-level failure boundary, migration authority, concurrent copy and deletion, and load-specific scaling. The review prompts distinguish what the company reported from the separate exercises. |
| 19.01–06 · Architecture studies | Divergent writes, verified backup coverage, query routing, workspace ownership, index write cost and control-plane recovery each have an explicit evidence check. |
| 05.00 and 16.00–06 · Incidents | The two indexes are linked by symptom from 14.06. Before the diagnosis, readers decide what to inspect for old snapshots, WAL retention, payout retries, dispatch backlogs, stale search and an incorrect restore. |
| 06.01–12, 07.01–02 and 08.01–09 · References | Confirmed the V1, V8, V9, V10 and V12 example boundaries. Marked which plan probes execute SQL, which monitoring details depend on the observer and which input starts payment reconciliation. Added focused checks for schema, concurrency, maintenance, sizing, cutover and recovery. |
| 14.00–06 and 15.00–15 · Revision and decisions | The concept routes cover keys, grains, transactions, pipelines and recovery. The decision notes pair each mechanism with a concrete failure or reversal condition. Updated direct links when moving the paper exercises. |
| 17.00–06 and 18.00–06 · PostgreSQL internals and Spring | Followed the tuple, snapshot, HOT update, index, plan and WAL evidence. The Spring checks follow the proxy, flush, parent page, version, connection and durable handoff. |
| 20.00–06 and 21.00–06 · Architecture changes and advanced SQL | Added checks for changing the owner, reaching a workload limit, measuring the join, handling ties, preserving multiplicities, budgeting reports, interpreting reads and choosing maintenance. |
| 22.00–07 and 23.00–06 · Persistence and production | Added checks for detached graphs, exceptions, pool reuse, durable checkpoints, stale state, compatibility and committed outcomes. Production prompts cover release gates, checkout diagnosis, scoped repair, tenant roles, billing and restored service. |
| 24.00–05 · Transfer cases | Opened each lesson on the real case question and moved the small drill to a linked paper section. Checks cover same-room inventory, driver eligibility, effective-date lending, tenant restoration and live permissions in a frozen feed. |

### Manual verification for the remaining collections

1. **Navigation and published evidence.** Open SQL → Supporting material. From the worked example index, use **Investigate by symptom** to open both incident collections. Pick Zerodha or GitLab and identify which evidence belongs to the public account and which rows belong to the fictional exercise. From **Predict before reading**, try the links to 16.06, 21.02, 22.04 and 24.01–05. Each should land on the paper question, with the answer folded.
2. **Incident decisions on paper.** In 16.02, 72 GiB free and a 24 GiB reserve leave 48 GiB of usable headroom. At 1.2 GiB per minute, expect 40 minutes. In 16.03, count distinct verified provider effects rather than webhook deliveries. In 16.06, swap the two equal-price lines and verify why a key-and-value comparison detects what the totals miss.
3. **References and PostgreSQL internals.** In a disposable PostgreSQL 17 database, compare plain EXPLAIN with EXPLAIN ANALYZE on the supplied read. For 17.04, compare heap fetches with the same query and projection. For 17.05, compare the prepared-plan counters on the same backend. Use a separate approved observer connection for lock queries. In 07.02, use ShopKart V10 and follow order 106 to confirmed charge ch-740 for ₹1,450.
4. **Advanced queries and Spring.** Work through the 21.02 paper window example. The peer frame gives 14 for both tied prints and the unique row order gives 12, then 14. In 21.03, compare both directions with EXCEPT ALL before looking at timings. Trace the import in 22.04 and inspect committed rows and the published checkpoint from a fresh connection after rollback. For 23.04, check the allowed role, the forbidden tenant and the forbidden field after connection reuse.
5. **Transfer cases.** In 24.01, verify that each night can show availability while the entire stay has no same-room match. In 24.02, predict the corrected search's tied candidates 14 and 15. In 24.04, check that a tenant-local ticket number alone cannot authorize an import. In 24.05, verify that a frozen feed order cannot keep a revoked post visible.

### Final verification record

- **Navigation.** Opened the SQL course from Browse Subjects and followed ShopKart → Fintech → Stockbroking → Chat → cross-domain review. Verified that the syllabus starts collapsed, that the Batch 12 outline link opens the disclosure, and that a checked lesson item survives reload and the return through the Backend guide. At 390 pixels, opened the incident diaries from the worked example index and found the operations lookup. Source review confirmed the new Obsidian link targets and folded-callout syntax. Desktop Obsidian rendering was outside this browser walkthrough.
- **PostgreSQL 17.4.** In disposable databases, replayed ShopKart examples from the first schema through the V12 rollup, including ₹50,000 for invoice 101, one confirmed ₹1,450 charge and ₹53,300 of known merchandise. Replayed the voucher race and observed two committed claims at Repeatable Read and one at Serializable. Reproduced the inventory deadlock, Fintech's ₹220 and ₹210 close versions, order 9001 with sixty shares filled and forty cancelled, Chat's edit/removal/deletion sequence, and the tenant access example under its restricted roles.
- **Import and JDBC.** Replayed the 22.04 staging and checkpoint example and inspected the result after rollback and retry. In a separate JDBC session, a valid batch returned an update count, the invalid batch returned SQLSTATE 23514, and an independent connection read zero headers and zero lines for the rolled-back order.
- **Build.** The production build generated 282 interview pages and preserved the ShopKart batch anchors. No automated test suites ran.
