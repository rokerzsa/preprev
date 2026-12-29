# SQL · Subqueries and set operations

[SQL interview index](<00 - SQL Interview Index.md>)

[Rank 14 · SQL-041](#sql-041) · [Rank 22 · SQL-042](#sql-042) · [Rank 29 · SQL-043](#sql-043) · [Rank 34 · SQL-044](#sql-044) · [Rank 46 · SQL-045](#sql-045)

## SQL-041

Find customers(id) with at least one paid order in orders(customer_id, status). Compare EXISTS, IN and an inner join when a customer orders twice.

*Rank 14 · Subqueries and set operations · Compare · Easy*

> [!success]- Interview answer
>
> I’d use EXISTS when I only need evidence that at least one qualifying child exists. IN also tests membership using a one-column result. An inner join returns one result per matching pair, which can repeat a customer. Choose the expression that describes the desired result before comparing execution plans.

> [!example]- Reasoning and worked example
>
> ~~~sql
> SELECT c.id
> FROM customers AS c
> WHERE EXISTS (
>     SELECT 1 FROM orders AS o
>     WHERE o.customer_id = c.id AND o.status = 'paid'
> )
> ORDER BY c.id;
> ~~~
>
> Ada 1 has paid orders 10 and 11. Ben 2 has 13. EXISTS returns [1, 2]. IN over paid customer IDs produces the same selected customers. A plain inner join selecting c.id returns [1, 1, 2]. The paid guest row contributes no match. DISTINCT on customer ID could collapse the join result, but introducing order columns changes what is distinct.

> [!question]- Interviewer follow-ups
>
> **Does EXISTS always execute one subquery per customer?** No. The optimizer can transform it into a semi-join. Inspect the plan.
>
> **Does a null on the right break this positive IN filter?** For an unmatched ID it can produce unknown, which WHERE excludes like false. Negating that predicate changes the result.
>
> **When would a join be preferable?** When the report needs attributes of each matching order or an aggregate over those orders.

> [!hint]- Quick revision
>
> Existence preserves outer multiplicity. A join creates matching pairs.
>
> **Search terms** · EXISTS, IN, inner join, semi-join
>
> [Reference](https://www.postgresql.org/docs/current/functions-subquery.html)
>
> [Related question SQL-002](<01 - SQL Joins and missing data.md#sql-002>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-042

Report orders(id, total) above the global average. Compare a scalar subquery, a CTE and a window expression. Does a CTE always materialize?

*Rank 22 · Subqueries and set operations · Compare · Medium*

> [!success]- Interview answer
>
> An uncorrelated scalar subquery is the simplest way to compare each order with a single global average. A CTE names the calculation for clarity. A window average keeps each order alongside the benchmark. PostgreSQL can fold a single-use, nonrecursive, side-effect-free CTE into the parent query, so WITH alone does not promise materialization.

> [!example]- Reasoning and worked example
>
> ~~~sql
> WITH benchmark AS (
>     SELECT AVG(total) AS mean_total FROM orders
> )
> SELECT o.id, o.total
> FROM orders AS o CROSS JOIN benchmark AS b
> WHERE o.total > b.mean_total
> ORDER BY o.id;
> ~~~
>
> The totals sum to 430 across seven rows. The mean is about 61.43, so orders 10, 11, 13 and 15 qualify. The aggregate always returns one row, making this cross join safe. Compare WHERE total > (SELECT AVG(total) FROM orders) with a derived table computing AVG(total) OVER (). Filter the window result one level later. Inspect EXPLAIN for a CTE Scan or a folded aggregate rather than assuming one form wins.

> [!question]- Interviewer follow-ups
>
> **What changes if the average should include only paid orders?** Filter inside the benchmark. Independently decide which outer orders are eligible.
>
> **When could MATERIALIZED help?** It can avoid repeated computation when a costly expression is reused. It can also prevent useful predicate pushdown.
>
> **What if all totals are null?** AVG returns null and no greater-than comparison is true.

> [!hint]- Quick revision
>
> One benchmark, many comparisons. Decide the benchmark population before choosing the query shape.
>
> **Search terms** · CTE, scalar subquery, AVG OVER, materialization
>
> [Reference](https://www.postgresql.org/docs/current/queries-with.html)
>
> [Related question SQL-006](<02 - SQL Grouping and query semantics.md#sql-006>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-043

Given orders(customer_id, status), find known customers who placed both paid and pending orders. Compare INTERSECT, UNION, UNION ALL and EXCEPT.

*Rank 29 · Subqueries and set operations · Code · Easy*

> [!success]- Interview answer
>
> I’d use INTERSECT between paid customer IDs and pending customer IDs. It answers whether an ID belongs to both sets and removes duplicates by default. UNION keeps IDs from either side, UNION ALL keeps every occurrence and EXCEPT subtracts the right set from the left.

> [!example]- Reasoning and worked example
>
> ~~~sql
> SELECT customer_id FROM orders
> WHERE status = 'paid' AND customer_id IS NOT NULL
> INTERSECT
> SELECT customer_id FROM orders
> WHERE status = 'pending' AND customer_id IS NOT NULL
> ORDER BY customer_id;
> ~~~
>
> The paid input is [1, 1, 2] and pending is [1, 4]. INTERSECT yields [1]. Replace it with UNION to get [1, 2, 4], UNION ALL to get [1, 1, 1, 2, 4], or EXCEPT to get [2]. Reversing EXCEPT yields [4]. The final ORDER BY makes the display deterministic across implementations.

> [!question]- Interviewer follow-ups
>
> **What would INTERSECT ALL do?** Keep the smaller multiplicity per value. Customer 1 occurs twice on one side and once on the other, so it appears once.
>
> **Why remove anonymous IDs?** Set operations can treat two nulls as duplicates. Unknown customers should not form a synthetic shared buyer.
>
> **Can I use a single grouped query?** Yes. Filter the two statuses and require COUNT(DISTINCT status) = 2 per non-null customer.

> [!hint]- Quick revision
>
> Choose membership or multiplicity first. Subtraction depends on operand order.
>
> **Search terms** · INTERSECT, UNION ALL, EXCEPT, set operations
>
> [Reference](https://www.postgresql.org/docs/current/queries-union.html)
>
> [Related question SQL-041](<07 - SQL Subqueries and set operations.md#sql-041>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-044

For employees(id, manager_id), return the hierarchy below one manager with depth. How do you prevent a bad cycle from causing unbounded recursion?

*Rank 34 · Subqueries and set operations · Code · Hard*

> [!success]- Interview answer
>
> A recursive CTE needs a starting row, a step that follows the relationship and a termination rule. I’d seed the requested manager at depth zero and join employees whose manager is the current node. Carrying the path lets each branch reject a repeated ID even if the source contains a cycle.

> [!example]- Reasoning and worked example
>
> ~~~sql
> CREATE TEMP TABLE employees (id integer PRIMARY KEY, manager_id integer);
> INSERT INTO employees VALUES (1, NULL), (2, 1), (3, 1), (4, 2);
>
> WITH RECURSIVE team(id, depth, path) AS (
>     SELECT id, 0, ARRAY[id] FROM employees WHERE id = 1
>     UNION ALL
>     SELECT e.id, t.depth + 1, t.path || e.id
>     FROM team AS t
>     JOIN employees AS e ON e.manager_id = t.id
>     WHERE NOT (e.id = ANY(t.path))
> )
> SELECT id, depth FROM team WHERE depth > 0 ORDER BY depth, id;
> ~~~
>
> The result is (2,1), (3,1), (4,2). Run `UPDATE employees SET manager_id = 4 WHERE id = 1` in the disposable session and rerun only the recursive query. The path [1,2,4] already contains 1, so recursion stops on that branch. Report the data defect separately. The filtered output does not establish that the source is a valid tree.

> [!question]- Interviewer follow-ups
>
> **Would UNION alone stop every cycle?** No. Depth and path change at each step, so the rows can remain distinct.
>
> **Which index helps expansion?** An index on manager_id supports finding the children of the current frontier.
>
> **Can a node appear twice in a graph with multiple parents?** Yes. Path-local protection prevents cycles without globally deduplicating different paths.

> [!hint]- Quick revision
>
> Seed once, expand one edge and guard against revisiting an ID on that path.
>
> **Search terms** · recursive CTE, hierarchy, cycle, adjacency list
>
> [Reference](https://www.postgresql.org/docs/current/queries-with.html)
>
> [Related question SQL-042](<07 - SQL Subqueries and set operations.md#sql-042>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-045

Which known customers in orders(customer_id, status) have every status in required(status)? Define the candidate set and handle an empty requirement.

*Rank 46 · Subqueries and set operations · Code · Hard*

> [!success]- Interview answer
>
> I’d start with distinct non-null customers represented in orders. A customer qualifies if there is no required status for which that customer has no matching order. The nested NOT EXISTS expresses that universal condition without counting duplicate purchases.

> [!example]- Reasoning and worked example
>
> ~~~sql
> CREATE TEMP TABLE required (status text PRIMARY KEY);
> INSERT INTO required VALUES ('paid'), ('pending');
>
> WITH candidates AS (
>     SELECT DISTINCT customer_id FROM orders
>     WHERE customer_id IS NOT NULL
> )
> SELECT c.customer_id FROM candidates AS c
> WHERE NOT EXISTS (
>     SELECT 1 FROM required AS r
>     WHERE NOT EXISTS (
>         SELECT 1 FROM orders AS o
>         WHERE o.customer_id = c.customer_id AND o.status = r.status
>     )
> )
> ORDER BY c.customer_id;
> ~~~
>
> With paid and pending required, customer 1 qualifies. Customer 2 lacks pending and 4 lacks paid. Add cancelled and no one qualifies. Empty the requirement table and every candidate passes because there is no missing requirement. This returns 1, 2 and 4. Starting from customers instead would include customer 3 in that last case.

> [!question]- Interviewer follow-ups
>
> **What if a customer has extra statuses?** They are allowed. The condition asks for at least the required set, not equality of sets.
>
> **What if required contains null?** A normal status equality cannot satisfy it. Define required.status as a non-null key.
>
> **Could I use GROUP BY instead?** Yes. Count distinct matching requirements against the required count and handle the empty set without losing candidates.

> [!hint]- Quick revision
>
> Find a missing requirement. If none exists, the candidate qualifies.
>
> **Search terms** · relational division, double NOT EXISTS, universal condition
>
> [Reference](https://www.postgresql.org/docs/current/functions-subquery.html)
>
> [Related question SQL-043](<07 - SQL Subqueries and set operations.md#sql-043>) · [Return to ranked index](<00 - SQL Interview Index.md>)
