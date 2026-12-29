# SQL · Joins and missing data

[SQL interview index](<00 - SQL Interview Index.md>)

[Rank 1 · SQL-001](#sql-001) · [Rank 4 · SQL-002](#sql-002) · [Rank 7 · SQL-003](#sql-003) · [Rank 24 · SQL-004](#sql-004) · [Rank 35 · SQL-005](#sql-005)

## SQL-001

Given customers(id, name) and orders(id, customer_id, status), count paid orders for every customer, including those with zero. Why does moving the status filter change the result?

*Rank 1 · Joins and missing data · Code · Easy*

> [!success]- Interview answer
>
> I’d start from customers because every customer must survive. A left join preserves each left row even when no paid order matches. Put the payment status in the join condition and count the non-null order ID. Group by customer identity so two people with the same name stay separate.

> [!example]- Reasoning and worked example
>
> ~~~sql
> SELECT c.id, c.name, COUNT(o.id) AS paid_orders
> FROM customers AS c
> LEFT JOIN orders AS o
>   ON o.customer_id = c.id AND o.status = 'paid'
> GROUP BY c.id, c.name
> ORDER BY c.id;
> ~~~
>
> Use the [sample database](<00 - SQL Interview Index.md#sample-database>) for the customer and guest rows below.
>
> Ada 1 has two paid orders and Ben 2 has one. Cora 3 has no orders and Ada 4 has only a pending order. Both get zero. Filtering paid status in WHERE would remove both customers. The guest order cannot match a customer ID. Grouping only by name would collapse the two Adas into one result.

> [!question]- Interviewer follow-ups
>
> **Why avoid COUNT(*) here?** The outer join emits a placeholder row for an unmatched customer. Counting that row would give one.
>
> **Would WHERE status = 'paid' OR o.id IS NULL fix it?** Customer 4 has an actual pending match and no placeholder row, so that customer still disappears.
>
> **What if the report also needs all-order counts?** Join all orders and apply FILTER to the paid aggregate only.

> [!hint]- Quick revision
>
> Preserve the required side, filter matches in ON and count a non-null child key.
>
> **Search terms** · LEFT JOIN, zero matches, COUNT, predicate placement
>
> [Reference](https://www.postgresql.org/docs/current/queries-table-expressions.html)
>
> [Related question SQL-002](<01 - SQL Joins and missing data.md#sql-002>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-002

Find customers(id) without orders using orders(customer_id). Why can NOT IN return no rows when one order has a null customer ID?

*Rank 4 · Joins and missing data · Debug · Medium*

> [!success]- Interview answer
>
> I’d use a correlated NOT EXISTS. It keeps a customer exactly when the subquery finds no matching order. NOT IN behaves like requiring every comparison to be unequal. A null on the right can leave the result unknown, and WHERE keeps only true.

> [!example]- Reasoning and worked example
>
> ~~~sql
> SELECT c.id
> FROM customers AS c
> WHERE NOT EXISTS (
>     SELECT 1 FROM orders AS o WHERE o.customer_id = c.id
> )
> ORDER BY c.id;
> ~~~
>
> The fixture returns customer 3. For that customer, comparisons with 1, 2 and 4 all say unequal, but comparison with the guest order’s null customer ID is unknown. The NOT IN version therefore loses customer 3 and returns nothing. NOT EXISTS only asks whether a matching row exists. The guest row matches nobody.

> [!question]- Interviewer follow-ups
>
> **Could NOT IN be repaired?** With a non-null outer ID, exclude null customer IDs from the inner query.
>
> **Can I write this as a left join?** Yes. Keep rows for which the joined non-null order primary key is null.
>
> **Does SELECT 1 make EXISTS faster than SELECT *?** The intent is existence. For this ordinary subquery the projection is immaterial. Inspect plans before claiming a speed difference.

> [!hint]- Quick revision
>
> Trace one unmatched customer through every comparison. Unknown fails WHERE.
>
> **Search terms** · NOT EXISTS, NOT IN, anti-join, NULL
>
> [Reference](https://www.postgresql.org/docs/current/functions-subquery.html)
>
> [Related question SQL-001](<01 - SQL Joins and missing data.md#sql-001>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-003

A report joins orders(id, total) to payments(id, order_id, amount). Split payments inflate order totals. Return both grand totals exactly once, including unpaid orders.

*Rank 7 · Joins and missing data · Diagnose · Hard*

> [!success]- Interview answer
>
> First state the grain of each measure. The order total belongs to one order. A payment amount belongs to one payment. Joining raw payments repeats the order total for every installment. I’d aggregate payments to one row per order before joining, and preserve orders with no payments.

> [!example]- Reasoning and worked example
>
> ~~~sql
> WITH received AS (
>     SELECT order_id, SUM(amount) AS paid
>     FROM payments GROUP BY order_id
> )
> SELECT COALESCE(SUM(o.total), 0) AS ordered,
>        COALESCE(SUM(r.paid), 0) AS collected
> FROM orders AS o
> LEFT JOIN received AS r ON r.order_id = o.id;
> ~~~
>
> Run the [sample database setup](<00 - SQL Interview Index.md#sample-database>) once in an empty practice database.
>
> Count every order regardless of status for this report. Order 10 has total 100 and payments 40 and 60. The raw left join counts its 100 twice, giving an incorrect grand total of 530. The corrected totals are 430 ordered and 360 collected. SUM(DISTINCT total) gives 250 because separate orders legitimately share totals of 100 and 80.

> [!question]- Interviewer follow-ups
>
> **What if only independent grand totals are needed?** Two scalar aggregates can avoid joining entirely when both tables use the desired population.
>
> **Why include COALESCE?** SUM over no input or only nulls returns null. This report defines that case as zero.
>
> **What if there are refunds too?** Aggregate each one-to-many source separately at the same order grain before combining them.

> [!hint]- Quick revision
>
> Write down what one row means before and after every join. Never deduplicate by amount alone.
>
> **Search terms** · fan-out, double counting, preaggregation, SUM DISTINCT
>
> [Reference](https://www.postgresql.org/docs/current/functions-aggregate.html)
>
> [SQL lesson · Reading and Reporting Patterns](<../../../SQL and PostgreSQL Engineering/07 SQL Query Patterns/07.01 - SQL and PostgreSQL Engineering - Reading and Reporting Patterns.md>)
>
> [Related question SQL-001](<01 - SQL Joins and missing data.md#sql-001>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-004

Given two sources with keys [1, 1, 2, NULL] and [1, 3, NULL], predict INNER, LEFT, RIGHT, FULL and CROSS JOIN row counts on ordinary equality.

*Rank 24 · Joins and missing data · Compare · Easy*

> [!success]- Interview answer
>
> For ordinary equality I count matched pairs first. Two left ones times one right one give two pairs. Neither null matches anything. The unmatched left values are 2 and null, and the unmatched right values are 3 and null. Outer joins add one result for each preserved unmatched row.

> [!example]- Reasoning and worked example
>
> ~~~sql
> WITH a(k) AS (VALUES (1), (1), (2), (NULL::int)),
>      b(k) AS (VALUES (1), (3), (NULL::int))
> SELECT (SELECT COUNT(*) FROM a JOIN b USING (k)) AS inner_n,
>        (SELECT COUNT(*) FROM a LEFT JOIN b USING (k)) AS left_n,
>        (SELECT COUNT(*) FROM a RIGHT JOIN b USING (k)) AS right_n,
>        (SELECT COUNT(*) FROM a FULL JOIN b USING (k)) AS full_n,
>        (SELECT COUNT(*) FROM a CROSS JOIN b) AS cross_n;
> ~~~
>
> The result is 2, 4, 4, 6 and 12. A right join has four rows despite only three input rows on the right because its one matches twice. A full join keeps both unmatched null rows even though their displayed keys look identical. The cross join ignores equality altogether and multiplies four by three.

> [!question]- Interviewer follow-ups
>
> **What if the right input gains a second 1?** The matching group alone yields four pairs and the full join grows to eight rows.
>
> **Would COUNT(k) return six on the full join?** No. The merged key is null on two rows, so COUNT(k) returns four.
>
> **What if nulls must compare equal?** Define null-safe matching explicitly. In the inner join that adds one null pair.

> [!hint]- Quick revision
>
> Multiply duplicate counts for each matching key, then add unmatched rows from the preserved sides.
>
> **Search terms** · join cardinality, FULL JOIN, duplicate keys, CROSS JOIN
>
> [Reference](https://www.postgresql.org/docs/current/queries-table-expressions.html)
>
> [Related question SQL-001](<01 - SQL Joins and missing data.md#sql-001>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-005

Using customers(id) and orders(id, customer_id, ordered_on), find each customer’s latest order while retaining customers with no orders. Can a lateral join help?

*Rank 35 · Joins and missing data · Code · Medium*

> [!success]- Interview answer
>
> I’d drive from customers and use LEFT JOIN LATERAL. The lateral subquery can reference the current customer, sort that customer’s orders and return one row. The outer join preserves a customer when the lookup finds nothing.

> [!example]- Reasoning and worked example
>
> ~~~sql
> SELECT c.id, latest.id AS order_id
> FROM customers AS c
> LEFT JOIN LATERAL (
>     SELECT o.id FROM orders AS o
>     WHERE o.customer_id = c.id
>     ORDER BY o.ordered_on DESC, o.id DESC
>     LIMIT 1
> ) AS latest ON true
> ORDER BY c.id;
> ~~~
>
> Customer 1 gets order 12 because it wins the date tie against 11. Customer 2 gets 14 and customer 4 gets 16. Customer 3 remains with a null order ID. An inner lateral join would drop that customer. For a small customer subset an index on customer_id, ordered_on DESC, id DESC can support quick top-one lookups.

> [!question]- Interviewer follow-ups
>
> **When could a window query win?** For almost every customer, one ordered pass over orders may be cheaper than many independent probes.
>
> **What if I need the latest paid order?** Put the paid predicate inside the lateral subquery before LIMIT.
>
> **What if I need every tie on the latest date?** Rank by date alone or use FETCH FIRST 1 ROW WITH TIES with date-only ordering.

> [!hint]- Quick revision
>
> Use a correlated top-one lookup and keep an outer join for the empty case.
>
> **Search terms** · LATERAL, latest order, correlated lookup, left join
>
> [Reference](https://www.postgresql.org/docs/current/queries-table-expressions.html)
>
> [Related question SQL-011](<03 - SQL Windows and analytical queries.md#sql-011>) · [Return to ranked index](<00 - SQL Interview Index.md>)
