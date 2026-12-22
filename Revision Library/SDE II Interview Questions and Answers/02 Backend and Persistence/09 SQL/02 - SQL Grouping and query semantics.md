# SQL · Grouping and query semantics

[SQL interview index](<00 - SQL Interview Index.md>)

[Rank 6 · SQL-006](#sql-006) · [Rank 11 · SQL-007](#sql-007) · [Rank 18 · SQL-008](#sql-008) · [Rank 39 · SQL-009](#sql-009) · [Rank 45 · SQL-010](#sql-010)

## SQL-006

From orders(customer_id, status, total), return known customer IDs with at least two paid orders and their paid spend. Why use both WHERE and HAVING?

*Rank 6 · Grouping and query semantics · Code · Easy*

> [!success]- Interview answer
>
> WHERE filters input rows before aggregation. GROUP BY then establishes one result per customer. HAVING tests the completed groups. I’d remove guest and nonpaid orders first so the count and spend describe exactly the same population.

> [!example]- Reasoning and worked example
>
> ~~~sql
> SELECT customer_id, COUNT(*) AS paid_count, SUM(total) AS spend
> FROM orders
> WHERE customer_id IS NOT NULL AND status = 'paid'
> GROUP BY customer_id
> HAVING COUNT(*) >= 2
> ORDER BY customer_id;
> ~~~
>
> Customer 1 contributes orders 10 and 11 at 100 each. The pending order 12 contributes nothing. Customer 2 has one paid order and fails HAVING. The output is customer 1, count 2 and spend 200. Counting all orders before checking paid status would incorrectly let customer 2 qualify because order 14 was cancelled.

> [!question]- Interviewer follow-ups
>
> **Can COUNT(*) appear directly in this WHERE?** No. The groups do not yet exist at that logical stage.
>
> **What if the condition means two orders of any status but only paid spend?** Keep all customer orders, count them in HAVING and filter only the SUM.
>
> **Do rows come back ordered by the grouping key?** No. Add an explicit ORDER BY for a guaranteed order.

> [!hint]- Quick revision
>
> Define the input rows, the group key and the test on the completed group.
>
> **Search terms** · GROUP BY, WHERE, HAVING, aggregate
>
> [Reference](https://www.postgresql.org/docs/current/queries-table-expressions.html)
>
> [Related question SQL-001](<01 - SQL Joins and missing data.md#sql-001>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-007

For orders(id, customer_id, total), compare COUNT(*), COUNT(customer_id), COUNT(DISTINCT customer_id) and SUM(total). What happens on an empty input?

*Rank 11 · Grouping and query semantics · Compare · Easy*

> [!success]- Interview answer
>
> COUNT(*) counts input rows. COUNT(customer_id) counts rows whose customer ID is present. Adding DISTINCT counts different non-null customer IDs. SUM adds non-null amounts, including zeros. For an ungrouped aggregate over empty input the counts are zero and the sum is null.

> [!example]- Reasoning and worked example
>
> ~~~sql
> SELECT COUNT(*) AS orders_seen,
>        COUNT(customer_id) AS linked_orders,
>        COUNT(DISTINCT customer_id) AS buyers,
>        SUM(total) AS ordered
> FROM orders;
> ~~~
>
> The seven orders include one guest order, so the first two counts are 7 and 6. IDs 1, 2 and 4 account for the six linked orders, giving three distinct buyers. Total order value is 430. Add WHERE false before the semicolon to get one row containing 0, 0, 0 and null. Filter to order 16 instead and the sum is zero because a row with value zero exists.

> [!question]- Interviewer follow-ups
>
> **What happens if the empty input is grouped by customer ID?** There are no groups and no result rows.
>
> **Would COUNT(total) count a free order?** Yes. Zero is a non-null value.
>
> **When would you use COALESCE around SUM?** When the report defines absence as zero. Preserve null when absence itself conveys information.

> [!hint]- Quick revision
>
> Count rows, present values and distinct present values separately. Check whether an empty group exists.
>
> **Search terms** · COUNT, DISTINCT, SUM, empty input, NULL
>
> [Reference](https://www.postgresql.org/docs/current/functions-aggregate.html)
>
> [Related question SQL-006](<02 - SQL Grouping and query semantics.md#sql-006>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-008

Group orders(customer_id, status, total) by known customer and return paid spend, pending count and paid share of order count, including customers with no paid orders.

*Rank 18 · Grouping and query semantics · Code · Easy*

> [!success]- Interview answer
>
> I’d retain all orders with known customers and apply a different FILTER to each measure. Paid spend sums qualifying amounts, pending count counts qualifying rows and paid share divides the paid count by the entire group. I’d use numeric arithmetic to avoid integer truncation.

> [!example]- Reasoning and worked example
>
> ~~~sql
> SELECT customer_id,
>        COALESCE(SUM(total) FILTER (WHERE status = 'paid'), 0) AS paid_spend,
>        COUNT(*) FILTER (WHERE status = 'pending') AS pending_count,
>        ROUND((COUNT(*) FILTER (WHERE status = 'paid'))::numeric
>              / NULLIF(COUNT(*), 0), 2) AS paid_share
> FROM orders
> WHERE customer_id IS NOT NULL
> GROUP BY customer_id
> ORDER BY customer_id;
> ~~~
>
> Customer 1 has two paid and one pending order. The result is spend 200, pending count 1 and share 0.67. Customer 2 has paid and cancelled orders, so the share is 0.50. Customer 4 has only a pending order and returns 0, 1 and 0.00. This orders-only query cannot discover customer 3, who has no orders at all. Clarify that boundary before coding.

> [!question]- Interviewer follow-ups
>
> **What if every registered customer must appear?** Start from customers, left join orders and use COUNT(o.id) for the denominator. Decide how a zero denominator should display.
>
> **Why not filter to paid rows in WHERE?** It removes pending rows and makes the paid share one for each surviving group.
>
> **Is NULLIF essential here?** Every emitted orders group has at least one row. It becomes important when changing to a nullable count on an outer join.

> [!hint]- Quick revision
>
> Keep the denominator’s population intact and filter each measure separately.
>
> **Search terms** · conditional aggregation, FILTER, numeric division, paid share
>
> [Reference](https://www.postgresql.org/docs/current/sql-expressions.html)
>
> [Related question SQL-006](<02 - SQL Grouping and query semantics.md#sql-006>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-009

Why can an alias from SELECT appear in ORDER BY but fail in WHERE? Trace the logical order of a grouped query over orders(status, total).

*Rank 39 · Grouping and query semantics · Debug · Easy*

> [!success]- Interview answer
>
> I reason about the logical result before the physical plan. FROM builds the input, WHERE filters rows, GROUP BY forms groups and HAVING filters those groups. SELECT assigns output names. ORDER BY can refer to those output names. A same-level WHERE cannot use an alias created later by SELECT.

> [!example]- Reasoning and worked example
>
> ~~~sql
> SELECT status, SUM(total) AS gross
> FROM orders
> WHERE total > 0
> GROUP BY status
> HAVING SUM(total) >= 50
> ORDER BY gross DESC, status;
> ~~~
>
> WHERE removes the zero-value pending order. The groups total 360 paid, 50 pending and 20 cancelled. HAVING drops cancelled. ORDER BY gross therefore places paid first. Writing WHERE gross >= 50 fails because gross is not an input column. In PostgreSQL, HAVING also cannot use that output alias directly. Use the aggregate expression or filter an outer query.

> [!question]- Interviewer follow-ups
>
> **Does the engine literally execute every operation in that order?** No. The optimizer may reorder work while preserving observable semantics.
>
> **Can PostgreSQL GROUP BY a SELECT alias?** It allows simple output names in GROUP BY, subject to ambiguity rules. Prefer clear expressions when names collide.
>
> **How do I filter on a window alias?** Put the window calculation in a derived table or CTE, then apply WHERE outside.

> [!hint]- Quick revision
>
> Name the input available to each clause. Output aliases become usable in the outer query.
>
> **Search terms** · logical query order, aliases, WHERE, HAVING
>
> [Reference](https://www.postgresql.org/docs/current/sql-select.html)
>
> [Related question SQL-006](<02 - SQL Grouping and query semantics.md#sql-006>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-010

In orders(customer_id, total), how do NULL, zero and missing rows differ? When would you use COALESCE, NULLIF and IS NOT DISTINCT FROM?

*Rank 45 · Grouping and query semantics · Compare · Easy*

> [!success]- Interview answer
>
> A null is a missing or unknown value in an existing row. Zero is a known quantity. A missing row contributes no value at all. COALESCE chooses a fallback, NULLIF can turn a zero denominator into null, and IS NOT DISTINCT FROM compares nullable values with two nulls treated as equal.

> [!example]- Reasoning and worked example
>
> ~~~sql
> SELECT COUNT(*) AS matched,
>        SUM(total) AS raw_total,
>        COALESCE(SUM(total), 0) AS display_total,
>        SUM(total)::numeric / NULLIF(COUNT(*), 0) AS mean
> FROM orders
> WHERE customer_id IS NOT DISTINCT FROM NULL::int;
> ~~~
>
> With a null search value the query selects the guest order and returns one row counted, 80 raw, 80 displayed and mean 80. Replace NULL::int with 4 and the zero-value order yields count 1, sum 0 and mean 0. Customer 3 has no orders, giving count 0, raw null, display 0 and mean null. Only the display column hides the distinction.

> [!question]- Interviewer follow-ups
>
> **Why not write customer_id = NULL?** Ordinary equality with null produces unknown. WHERE requires true.
>
> **What if total itself were nullable?** Use COUNT(total) to average only observed values, or AVG(total). Dividing by all rows encodes a different policy.
>
> **Does COALESCE fix a missing group?** No. Generate or join the required group keys first.

> [!hint]- Quick revision
>
> Keep absence visible until the display decision. Choose a denominator matching the observations.
>
> **Search terms** · NULLIF, COALESCE, IS NOT DISTINCT FROM, zero
>
> [Reference](https://www.postgresql.org/docs/current/functions-comparison.html)
>
> [Related question SQL-007](<02 - SQL Grouping and query semantics.md#sql-007>) · [Return to ranked index](<00 - SQL Interview Index.md>)
