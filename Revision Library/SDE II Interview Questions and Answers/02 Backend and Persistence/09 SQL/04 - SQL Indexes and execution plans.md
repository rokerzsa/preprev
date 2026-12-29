# SQL · Indexes and execution plans

[SQL interview index](<00 - SQL Interview Index.md>)

[Rank 3 · SQL-018](#sql-018) · [Rank 8 · SQL-019](#sql-019) · [Rank 17 · SQL-020](#sql-020) · [Rank 20 · SQL-021](#sql-021) · [Rank 26 · SQL-022](#sql-022) · [Rank 31 · SQL-023](#sql-023) · [Rank 38 · SQL-024](#sql-024) · [Rank 42 · SQL-025](#sql-025) · [Rank 49 · SQL-026](#sql-026)

## SQL-018

For orders(id, customer_id, status, ordered_on), choose an index for one customer’s latest 20 paid orders sorted by date and ID descending. What changes if status becomes optional?

*Rank 3 · Indexes and execution plans · Design · Medium*

> [!success]- Interview answer
>
> I’d start with a B-tree on customer, status, date descending and ID descending. Equality on the first two columns isolates one ordered range. The remaining keys match the requested order, so an ordered index scan can stop after 20 matches. If status is optional, the same index groups rows by status before date.

> [!example]- Reasoning and worked example
>
> ~~~sql
> CREATE INDEX customer_orders
>     ON orders (customer_id, status, ordered_on DESC, id DESC);
> ANALYZE orders;
> EXPLAIN SELECT id FROM orders
> WHERE customer_id = 1 AND status = 'paid'
> ORDER BY ordered_on DESC, id DESC
> LIMIT 20;
> ~~~
>
> The seven-row PostgreSQL fixture actually chooses Limit over Sort over Seq Scan. Reading one small table and sorting two matching rows is cheap. After adding 100,000 paid orders spread across 1,000 customer IDs and running ANALYZE, the same EXPLAIN chose Index Only Scan using customer_orders directly under Limit without a separate sort. These are observed plans, not a latency comparison. For frequent all-status requests, evaluate a second index on customer_id, ordered_on DESC, id DESC. Compare write overhead before keeping both.

> [!question]- Interviewer follow-ups
>
> **Why include ID?** It stabilizes order among equal dates and makes a compound cursor possible.
>
> **Could a smaller index cover paid orders alone?** Yes. A partial index on customer, date and ID with a paid predicate can work when the planner can establish that predicate.
>
> **Does equality column order matter?** Both equalities constrain this lookup, but the leading column affects other queries that omit one filter.
>
> **One tenant owns most of the table. Does that rule out an index for its latest 20 results?** No. A compatible ordered index can still stop early. Compare that plan with an unbounded export for the same tenant, where fetching most pages can favor a scan.

> [!hint]- Quick revision
>
> Match equality keys to the search and the remaining keys to the sort. Check the actual plan.
>
> **Search terms** · B-tree, composite index, ORDER BY, LIMIT
>
> [Reference](https://www.postgresql.org/docs/current/indexes-multicolumn.html)
>
> **After your attempt** · [Follow a range scan to its stopping point](<../../../Design Pattern and System Design/04 System Design Basics/04.05 - Design Pattern and System Design - Data Models and Access Patterns.md#compare-page-and-log-structured-access>) · [AI 1.05](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#backend>) · [Design 02.04 and 02.09](<../../../Design Pattern and System Design/00.07 - Design Pattern and System Design - SDE System Design Revision Index.md#02-database-design-and-internals>)
>
> [Related question SQL-019](<04 - SQL Indexes and execution plans.md#sql-019>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-019

A customer lookup got slower despite an index on orders(customer_id). How would you use EXPLAIN ANALYZE to distinguish a bad estimate from expensive execution?

*Rank 8 · Indexes and execution plans · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d capture the actual parameter and data distribution, then compare estimated and observed rows at each plan node. Find the first material divergence. Read loops, buffer activity and filter losses before blaming the index. A good estimate can still lead to expensive work when many rows really qualify.

> [!example]- Reasoning and worked example
>
> ~~~sql
> CREATE INDEX by_customer ON orders(customer_id);
> ANALYZE orders;
> EXPLAIN (ANALYZE, BUFFERS)
> SELECT id FROM orders WHERE customer_id = 1;
> ~~~
>
> On the small fixture the sequential scan estimates three rows and returns three in one loop, discarding four. The index exists and the estimate is accurate. For a production plan estimating 10 rows but returning 100,000, check statistics freshness and customer skew before changing indexes. If estimates agree but many buffers are read, evaluate selectivity, projection width and how much data the caller needs.

> [!question]- Interviewer follow-ups
>
> **What does loops = 500 imply?** Actual rows and time are generally reported per execution. Multiply by loops to estimate that node’s total work, avoiding double counting inclusive parent times.
>
> **Are planner costs milliseconds?** No. They are relative cost units. Read actual time separately.
>
> **Is EXPLAIN ANALYZE safe for a write?** It executes the statement. Use plain EXPLAIN or an isolated disposable environment when side effects matter.

> [!hint]- Quick revision
>
> Compare estimate to actual, account for loops and buffers, then choose the smallest justified change.
>
> **Search terms** · EXPLAIN ANALYZE, buffers, selectivity, sequential scan
>
> [Reference](https://www.postgresql.org/docs/current/using-explain.html)
>
> [SQL lesson · Reading Execution Plans](<../../../SQL and PostgreSQL Engineering/06 PostgreSQL Reference/06.05 - SQL and PostgreSQL Engineering - Reading Execution Plans.md>)
>
> **After your attempt** · [Trace the work behind the plan](<../../../Design Pattern and System Design/04 System Design Basics/04.05 - Design Pattern and System Design - Data Models and Access Patterns.md#from-query-text-to-a-page>) · [AI 1.04](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#backend>)
>
> [Related question SQL-018](<04 - SQL Indexes and execution plans.md#sql-018>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-020

A composite index covers (customer_id, status, ordered_on). Which lookups benefit when leading columns are missing or a range comes first?

*Rank 17 · Indexes and execution plans · Compare · Medium*

> [!success]- Interview answer
>
> A multicolumn B-tree is ordered lexicographically. Equalities on the leading columns and a range on the next column usually bound a compact scan. A later predicate can still filter entries without making that initial range narrow. Missing leading keys do not categorically rule out index use.

> [!example]- Reasoning and worked example
>
> ~~~sql
> CREATE INDEX order_search ON orders(customer_id, status, ordered_on);
> EXPLAIN SELECT id FROM orders
> WHERE customer_id = 1 AND status = 'paid'
>   AND ordered_on >= DATE '2026-01-02';
> ~~~
>
> For customer 1 and paid status the lower date bound starts inside a single customer-status group. Only order 11 qualifies. Drop status and different status groups each have their own date ordering. With customer_id greater than 1 and status paid, the qualifying customers span multiple groups. For a status-only lookup PostgreSQL may consider repeated searches over distinct leading keys, called skip scan, when that is cheaper. The tiny fixture can still favor a sequential scan.

> [!question]- Interviewer follow-ups
>
> **How is this different from three independent indexes?** A composite index provides a particular joint order. Combining independent indexes through a bitmap does not preserve that order.
>
> **Can the date predicate still help after a range?** Yes. It can reject index entries or support repeated searches. Inspect actual scan bounds and work.
>
> **When would you reverse the leading keys?** When the dominant workload filters by status across customers and measurements support that order.

> [!hint]- Quick revision
>
> Sketch the sorted tuples. Identify the contiguous range before assuming an index is useful.
>
> **Search terms** · composite index, B-tree, leftmost prefix, skip scan
>
> [Reference](https://www.postgresql.org/docs/current/indexes-multicolumn.html)
>
> [Related question SQL-018](<04 - SQL Indexes and execution plans.md#sql-018>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-021

Page orders(id, ordered_on) newest first without duplicates when newer rows arrive. Compare OFFSET and keyset pagination with equal dates.

*Rank 20 · Indexes and execution plans · Design · Hard*

> [!success]- Interview answer
>
> I’d sort by ordered_on and ID descending and store the last emitted pair in the cursor. The next page selects tuples strictly smaller than that pair. Newer inserts then fall before the cursor and cannot shift an already returned row into the next page.

> [!example]- Reasoning and worked example
>
> ~~~sql
> SELECT id, ordered_on FROM orders
> WHERE (ordered_on, id) < (DATE '2026-01-03', 15)
> ORDER BY ordered_on DESC, id DESC
> LIMIT 2;
> ~~~
>
> The first two IDs are 16 and 15 on January 3. Insert ID 17 on January 4 before fetching page two. OFFSET 2 now returns [15, 14], repeating 15. The cursor returns [14, 13], preserving the older order on the same date. A date-only condition would skip 14. Use non-null, stable ordering keys and check a matching index for the real workload.

> [!question]- Interviewer follow-ups
>
> **Does this freeze the entire result?** No. Updates to sort keys, deletes and late arrivals can still affect later pages.
>
> **Can I support reverse navigation?** Seek in the opposite direction from the first pair, reverse the order in the query and reorder the returned page for display.
>
> **What should the cursor carry besides the pair?** Bind it to the ordering and filters, and reapply authorization independently on each request.

> [!hint]- Quick revision
>
> Seek strictly past the last tuple. Compare offset and cursor results after inserting a newer row.
>
> **Search terms** · keyset pagination, OFFSET, tuple comparison, cursor
>
> [Reference](https://www.postgresql.org/docs/current/queries-limit.html)
>
> [Related question SQL-018](<04 - SQL Indexes and execution plans.md#sql-018>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-022

An index exists on orders(ordered_on), but the query extracts year and month from each date. How would you rewrite a January filter and verify the plan?

*Rank 26 · Indexes and execution plans · Debug · Medium*

> [!success]- Interview answer
>
> I’d compare the indexed column directly with an inclusive start and an exclusive next-month boundary. A plain B-tree on ordered_on can use those values as range bounds. Applying a year or month function to each row changes the expression being searched, so the existing index may no longer offer a useful range scan.

> [!example]- Reasoning and worked example
>
> ~~~sql
> SELECT id FROM orders
> WHERE ordered_on >= DATE '2026-01-01'
>   AND ordered_on < DATE '2026-02-01'
> ORDER BY id;
> ~~~
>
> Add test rows on December 31, January 31 and February 1. Only January 31 should join the original January rows. Compare the range and EXTRACT versions on the same data using EXPLAIN (ANALYZE, BUFFERS). Look for Index Cond versus a row Filter and compare qualifying rows. If January contains almost the entire table, a sequential scan may still be sensible.

> [!question]- Interviewer follow-ups
>
> **Why avoid an upper bound of January 31 at midnight?** With timestamps it excludes most of the last day. The next-month boundary handles fractional seconds too.
>
> **How do time zones affect the answer?** Derive both boundaries in the reporting zone and compare the resulting instants to the timestamp column.
>
> **When might an expression index help?** For a frequent query that really needs the same indexable transformation, after checking its maintenance cost.

> [!hint]- Quick revision
>
> Translate calendar meaning to two bounds. Verify results at both edges and inspect the access path.
>
> **Search terms** · sargable predicate, date range, expression index, EXPLAIN
>
> [Reference](https://www.postgresql.org/docs/current/indexes-expressional.html)
>
> [Related question SQL-018](<04 - SQL Indexes and execution plans.md#sql-018>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-023

How do PostgreSQL sequential, index, bitmap and index-only scans differ? Can an index covering orders(customer_id, total) still require heap reads?

*Rank 31 · Indexes and execution plans · Explain · Medium*

> [!success]- Interview answer
>
> A sequential scan reads the table and applies filters. An index scan follows ordered index entries to table rows. A bitmap plan gathers candidate row locations and visits heap pages in batches, typically losing index order. An index-only scan can obtain the selected values from the index but may still need the heap to establish visibility.

> [!example]- Reasoning and worked example
>
> ~~~sql
> CREATE INDEX order_amounts ON orders(customer_id) INCLUDE (total);
> EXPLAIN (ANALYZE, BUFFERS)
> SELECT total FROM orders WHERE customer_id = 1;
> ~~~
>
> The included total supplies the output without making it a search key. Check the chosen node first. On a tiny table a sequential scan can win. To isolate visibility, compare the same index-only plan just after VACUUM and after updating a qualifying row. If the heap page loses its all-visible bit, Heap Fetches can rise even though the index still contains every requested column.

> [!question]- Interviewer follow-ups
>
> **Does a heap fetch mean a disk read?** No. The page may already be in shared buffers.
>
> **Why choose a bitmap scan?** Many matching rows can share heap pages. Grouping visits can avoid repeated random access.
>
> **Would you include every output column?** Wider indexes take space and cost more to maintain. Measure read benefit against write volume.

> [!hint]- Quick revision
>
> Coverage supplies values. The visibility map decides when a heap check can be skipped.
>
> **Search terms** · index-only scan, visibility map, bitmap, heap fetches
>
> [Reference](https://www.postgresql.org/docs/current/indexes-index-only-scans.html)
>
> **After your attempt** · [Predict whether a heap visit is needed](<../../../Design Pattern and System Design/04 System Design Basics/04.05 - Design Pattern and System Design - Data Models and Access Patterns.md#when-a-covering-index-still-reads-the-table>) · [AI 1.05](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#backend>)
>
> [Related question SQL-019](<04 - SQL Indexes and execution plans.md#sql-019>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-024

How would you choose a hash, merge or nested-loop join for a customer-to-order query? What would make the planner choose poorly?

*Rank 38 · Indexes and execution plans · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d compare the number of input rows, available ordering, lookup indexes and memory. A nested loop probes the inner side for each outer row. A hash join builds a lookup table for an equality match. A merge join advances through inputs ordered on compatible keys. PostgreSQL chooses a physical strategy from its cost estimates.

> [!example]- Reasoning and worked example
>
> ~~~sql
> EXPLAIN (ANALYZE, BUFFERS)
> SELECT c.id, o.id
> FROM customers AS c
> JOIN orders AS o ON o.customer_id = c.id;
> ~~~
>
> The fixture has six linked orders and one guest. Check for six output rows regardless of strategy. For two customers in a million-row catalog, a nested loop with indexed order probes can be cheap. For two broad unsorted inputs, hashing a smaller side can avoid repeated probes. Already ordered inputs can favor a merge. Compare actual rows with estimates at each child before changing configuration.

> [!question]- Interviewer follow-ups
>
> **How do you spot repeated nested-loop work?** Inspect inner loops and rows per execution, along with buffer use.
>
> **What suggests a hash spill?** Multiple hash batches together with temporary reads and writes warrant checking build size and available memory.
>
> **Should you disable a join method permanently?** Use local experiments to test a hypothesis. Correct bad statistics or access paths before imposing a broad restriction.

> [!hint]- Quick revision
>
> Estimate outer probes, hash build size and sort cost. Verify the chosen node and actual work.
>
> **Search terms** · hash join, merge join, nested loop, EXPLAIN
>
> [Reference](https://www.postgresql.org/docs/current/using-explain.html)
>
> [Related question SQL-019](<04 - SQL Indexes and execution plans.md#sql-019>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-025

Only a small fraction of orders are pending. When is a partial index on pending orders better than another full index, and when might it be ignored?

*Rank 42 · Indexes and execution plans · Design · Medium*

> [!success]- Interview answer
>
> A partial index stores only rows satisfying its predicate. If very few orders are pending and the hot query always asks for them in date order, this can reduce index size and unrelated write maintenance. The planner must be able to establish that the query implies the index predicate.

> [!example]- Reasoning and worked example
>
> ~~~sql
> CREATE INDEX pending_queue ON orders(ordered_on, id)
> WHERE status = 'pending';
> EXPLAIN SELECT id FROM orders
> WHERE status = 'pending'
> ORDER BY ordered_on, id LIMIT 20;
> ~~~
>
> The fixture’s pending queue contains orders 12 and 16. Change 12 to paid and it leaves the index’s logical population. A query asking for all statuses cannot use this partial index as its only source. A generic prepared plan with an unknown status parameter also cannot assume pending. On seven rows a sequential scan may win even when the query qualifies.

> [!question]- Interviewer follow-ups
>
> **What if pending becomes most of the table?** Recheck selectivity, size, ordering needs and write costs. A small fraction was part of the original rationale.
>
> **Is a literal predicate always required?** No. A provably stronger condition may qualify. Check the plan for the actual statement and parameter mode.
>
> **Can a partial unique index enforce a business rule?** Yes, for example one active record per owner when the predicate identifies active rows.

> [!hint]- Quick revision
>
> Check the indexed subset, the query implication and the cost of moving rows into and out of it.
>
> **Search terms** · partial index, predicate implication, generic plan
>
> [Reference](https://www.postgresql.org/docs/current/indexes-partial.html)
>
> [Related question SQL-020](<04 - SQL Indexes and execution plans.md#sql-020>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-026

A query is fast for small customers and slow for one large customer. How would you test data skew, stale statistics and prepared plan selection?

*Rank 49 · Indexes and execution plans · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d compare a high-volume customer and a typical one with the same query shape. Inspect estimates, actual rows and buffers for each. Check statistics freshness and value frequencies. Then compare parameter-specific and generic prepared plans because a single compromise plan can be expensive for a highly skewed value.

> [!example]- Reasoning and worked example
>
> ~~~sql
> BEGIN;
> CREATE INDEX skew_lookup ON orders(customer_id);
> INSERT INTO orders (id, customer_id, ordered_on, status, total)
> SELECT n, 1, DATE '2026-01-04', 'paid', 100
> FROM generate_series(1001, 6000) AS g(n);
> ANALYZE orders;
> PREPARE lookup(int) AS
>     SELECT id, total FROM orders WHERE customer_id = $1;
> SET LOCAL plan_cache_mode = force_custom_plan;
> EXPLAIN (ANALYZE, BUFFERS) EXECUTE lookup(1);
> EXPLAIN (ANALYZE, BUFFERS) EXECUTE lookup(2);
> SET LOCAL plan_cache_mode = force_generic_plan;
> EXPLAIN (ANALYZE, BUFFERS) EXECUTE lookup(1);
> EXPLAIN (ANALYZE, BUFFERS) EXECUTE lookup(2);
> DEALLOCATE lookup;
> ROLLBACK;
> ~~~
>
> Start with the sample database. The example adds 5,000 orders for customer 1 while customer 2 keeps two. ANALYZE refreshes the statistics before the comparison. In the PostgreSQL 19 rehearsal the custom plans estimated 5,003 and two rows and chose different scan types. The generic plan used one index scan shape and estimated 1,669 for both inputs. Compare your own plan and buffer counts. The rollback removes the experimental data and index.

> [!question]- Interviewer follow-ups
>
> **What if the estimates are accurate and the large customer is still slow?** Returning thousands of rows costs time. Reduce the result, paginate or preaggregate where appropriate.
>
> **What if two filters are correlated?** Investigate extended statistics for the relevant columns and verify new estimates against actual rows.
>
> **Should I compare just one execution time?** No. Repeat with comparable cache conditions and separate planning, execution and client transfer.

> [!hint]- Quick revision
>
> Hold the query fixed, vary the parameter and compare fresh statistics under both plan modes.
>
> **Search terms** · skew, prepared statement, custom plan, generic plan
>
> [Reference](https://www.postgresql.org/docs/current/sql-prepare.html)
>
> [Related question SQL-019](<04 - SQL Indexes and execution plans.md#sql-019>) · [Return to ranked index](<00 - SQL Interview Index.md>)
