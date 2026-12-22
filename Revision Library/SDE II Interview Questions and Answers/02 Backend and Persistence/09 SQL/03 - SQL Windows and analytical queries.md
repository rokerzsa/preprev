# SQL · Windows and analytical queries

[SQL interview index](<00 - SQL Interview Index.md>)

[Rank 2 · SQL-011](#sql-011) · [Rank 5 · SQL-012](#sql-012) · [Rank 13 · SQL-013](#sql-013) · [Rank 19 · SQL-014](#sql-014) · [Rank 25 · SQL-015](#sql-015) · [Rank 33 · SQL-016](#sql-016) · [Rank 44 · SQL-017](#sql-017)

## SQL-011

From orders(id, customer_id, ordered_on), return exactly one latest order per known customer with orders. If dates tie, prefer the higher ID. How would you return all ties instead?

*Rank 2 · Windows and analytical queries · Code · Medium*

> [!success]- Interview answer
>
> I’d partition by customer, order each partition by descending date and then descending ID, and keep the first row. The ID makes the winner deterministic. If every order on the latest date must survive, use RANK over the date alone so the tie is real.

> [!example]- Reasoning and worked example
>
> ~~~sql
> WITH numbered AS (
>     SELECT id, customer_id, ordered_on,
>            ROW_NUMBER() OVER (
>                PARTITION BY customer_id
>                ORDER BY ordered_on DESC, id DESC
>            ) AS rn
>     FROM orders
>     WHERE customer_id IS NOT NULL
> )
> SELECT customer_id, id FROM numbered
> WHERE rn = 1
> ORDER BY customer_id;
> ~~~
>
> Run the [sample database setup](<00 - SQL Interview Index.md#sample-database>) once in an empty practice database.
>
> For customer 1, orders 11 and 12 share January 2. ID 12 wins. Customer 2 gets 14 and customer 4 gets 16. Customer 3 has no orders and the guest row is excluded. Replacing ROW_NUMBER with RANK but retaining ID in the window ordering still selects only 12 because the complete ordering keys differ.

> [!question]- Interviewer follow-ups
>
> **Why use another query level?** PostgreSQL evaluates window results after the same query level’s WHERE clause.
>
> **What if only paid orders qualify?** Filter status inside the CTE before ranking. Filtering afterward asks whether the latest order happened to be paid.
>
> **Can MAX(ordered_on) alone return the matching ID?** No. Joining that maximum back can also yield multiple tied orders.

> [!hint]- Quick revision
>
> Define the partition, the business tie and the final tie-breaker before ranking.
>
> **Search terms** · latest per group, ROW_NUMBER, top one, tie-breaker
>
> [Reference](https://www.postgresql.org/docs/current/tutorial-window.html)
>
> [Related question SQL-012](<03 - SQL Windows and analytical queries.md#sql-012>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-012

Rank orders(id, total) by descending total with ties. How do ROW_NUMBER, RANK and DENSE_RANK differ, and which one finds the second distinct total?

*Rank 5 · Windows and analytical queries · Compare · Medium*

> [!success]- Interview answer
>
> ROW_NUMBER gives each row a unique position. RANK gives peers the same position and leaves gaps afterward. DENSE_RANK counts distinct ordering values without gaps. For the second distinct amount I’d dense-rank by total alone and keep every row at rank two.

> [!example]- Reasoning and worked example
>
> ~~~sql
> WITH scored AS (
>     SELECT id, total,
>            ROW_NUMBER() OVER (ORDER BY total DESC, id) AS pos,
>            RANK() OVER (ORDER BY total DESC) AS place,
>            DENSE_RANK() OVER (ORDER BY total DESC) AS tier
>     FROM orders
> )
> SELECT id, total, pos, place, tier
> FROM scored WHERE tier = 2 ORDER BY id;
> ~~~
>
> The highest values are 100, 100, 80 and 80. Their row numbers are 1, 2, 3 and 4. Their ranks are 1, 1, 3 and 3. Their dense ranks are 1, 1, 2 and 2. Orders 13 and 15 therefore qualify. Filtering place = 2 returns nothing. ID belongs in the row-number tie-breaker and final display ordering only.

> [!question]- Interviewer follow-ups
>
> **What if there is only one distinct total?** No row qualifies. Decide separately whether the caller wants an empty result or a scalar null.
>
> **What if totals can be null?** Filter them before ranking if missing totals are not eligible. PostgreSQL sorts nulls first by default for descending order.
>
> **Would OFFSET 1 LIMIT 1 work?** Only after deduplicating the amounts if you need just the second distinct value. Retrieve the tied orders separately.

> [!hint]- Quick revision
>
> Number rows, rank competition positions or count value tiers. Pick the one matching the tie rule.
>
> **Search terms** · DENSE_RANK, RANK, ROW_NUMBER, second highest
>
> [Reference](https://www.postgresql.org/docs/current/functions-window.html)
>
> [Related question SQL-011](<03 - SQL Windows and analytical queries.md#sql-011>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-013

Using orders(id, customer_id, total), return the two highest orders per known customer. How would the result differ for the top two distinct amounts?

*Rank 13 · Windows and analytical queries · Code · Medium*

> [!success]- Interview answer
>
> I’d partition by customer and use ROW_NUMBER with descending total and an explicit ID tie-breaker to return at most two orders each. For two distinct price levels I’d switch to DENSE_RANK over total alone. The second definition can return more than two rows per customer.

> [!example]- Reasoning and worked example
>
> ~~~sql
> WITH ranked AS (
>     SELECT customer_id, id, total,
>            ROW_NUMBER() OVER (
>                PARTITION BY customer_id ORDER BY total DESC, id
>            ) AS pos,
>            DENSE_RANK() OVER (
>                PARTITION BY customer_id ORDER BY total DESC
>            ) AS tier
>     FROM orders WHERE customer_id IS NOT NULL
> )
> SELECT customer_id, id, total
> FROM ranked WHERE pos <= 2
> ORDER BY customer_id, total DESC, id;
> ~~~
>
> Customer 1 has orders 10 and 11 at 100 and order 12 at 50. The row rule returns 10 and 11. Change pos to tier in the outer filter and all three qualify because 50 is the second distinct total. Customer 2 returns 13 and 14. Customer 4 has just order 16, which survives either rule. The guest has no known customer partition.

> [!question]- Interviewer follow-ups
>
> **Why not LIMIT 2?** A final limit caps the entire query, regardless of customer boundaries.
>
> **What if the requirement says include ties at the second row?** Use RANK over total alone and filter rank at most two. For 100, 100, 50 the 50 ranks third.
>
> **What if only completed orders count?** Apply the qualifying status inside the CTE before computing ranks.

> [!hint]- Quick revision
>
> Clarify two rows, ties at row two or two distinct values. Each has a different ranking rule.
>
> **Search terms** · top N per group, ROW_NUMBER, DENSE_RANK, ties
>
> [Reference](https://www.postgresql.org/docs/current/functions-window.html)
>
> [Related question SQL-012](<03 - SQL Windows and analytical queries.md#sql-012>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-014

Build a running total over orders(id, ordered_on, total). How can two orders on one date make the default window frame surprising?

*Rank 19 · Windows and analytical queries · Code · Medium*

> [!success]- Interview answer
>
> An ordered aggregate window defaults to a frame ending at the current row’s last peer. If I order only by date, every row on the same date can show the same cumulative total. For a transaction-by-transaction balance I’d specify ROWS and order by date plus a unique ID.

> [!example]- Reasoning and worked example
>
> ~~~sql
> SELECT id, ordered_on, total,
>        SUM(total) OVER (ORDER BY ordered_on) AS through_day,
>        SUM(total) OVER (
>            ORDER BY ordered_on, id
>            ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW
>        ) AS through_order
> FROM orders
> ORDER BY ordered_on, id;
> ~~~
>
> January 1 contributes 100. January 2 adds 100, 50 and 80. For IDs 11, 12 and 13, through_day is 330 on every row. The explicit row frame produces 200, 250 and 330. Both reach 430 by the final order. The two expressions answer different questions about when an amount should become visible.

> [!question]- Interviewer follow-ups
>
> **Is ROWS alone enough?** Without a tie-breaker the order within a date is still unspecified.
>
> **How would you reset the balance per customer?** Add PARTITION BY customer_id and decide how guest rows should be treated.
>
> **What if I need exactly one row per day?** Aggregate to daily totals first, then run the window over those groups.

> [!hint]- Quick revision
>
> Separate partition, ordering and frame. Peers share the default ordered frame boundary.
>
> **Search terms** · running total, window frame, ROWS, RANGE, peers
>
> [Reference](https://www.postgresql.org/docs/current/tutorial-window.html)
>
> [Related question SQL-011](<03 - SQL Windows and analytical queries.md#sql-011>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-015

From orders(id, customer_id, ordered_on), calculate days since each known customer’s previous order and keep same-day orders in ID order.

*Rank 25 · Windows and analytical queries · Code · Medium*

> [!success]- Interview answer
>
> I’d use LAG within each customer’s orders, sorted by date and then order ID. That gives the previous row’s date without collapsing the current row. PostgreSQL date subtraction returns whole days. The first order should keep a null gap so it remains distinct from another order on the same day.

> [!example]- Reasoning and worked example
>
> ~~~sql
> SELECT customer_id, id,
>        ordered_on - LAG(ordered_on) OVER (
>            PARTITION BY customer_id ORDER BY ordered_on, id
>        ) AS gap_days
> FROM orders
> WHERE customer_id IS NOT NULL
> ORDER BY customer_id, ordered_on, id;
> ~~~
>
> Customer 1 placed order 10 on January 1, then 11 and 12 on January 2. The gaps are null, 1 and 0. Customer 2 starts a new partition with null for 13 and a one-day gap for 14. Customer 4 has only order 16 and therefore no previous order. Filtering out the guest avoids treating every anonymous purchaser as one customer.

> [!question]- Interviewer follow-ups
>
> **Why include ID in the ordering?** A date tie otherwise leaves which order receives the previous day’s gap unspecified.
>
> **What if the previous order occurred before the reporting month?** Compute LAG over the necessary history first, then filter the report in an outer query.
>
> **How would I compare purchase days rather than individual orders?** Reduce to distinct customer and date pairs first.

> [!hint]- Quick revision
>
> Partition by customer, establish a total order and distinguish first-ever from same-day.
>
> **Search terms** · LAG, date subtraction, previous row, window
>
> [Reference](https://www.postgresql.org/docs/current/functions-window.html)
>
> [Related question SQL-014](<03 - SQL Windows and analytical queries.md#sql-014>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-016

Using orders(customer_id, ordered_on), find consecutive-day ordering streaks per known customer. How do duplicate orders on a day affect the result?

*Rank 33 · Windows and analytical queries · Code · Hard*

> [!success]- Interview answer
>
> I’d reduce orders to distinct customer-day pairs first. For a run of consecutive dates, both the date and its row number advance by one. Subtracting the row number in days creates a constant group key for the streak. A gap changes the key.

> [!example]- Reasoning and worked example
>
> ~~~sql
> WITH days AS (
>     SELECT DISTINCT customer_id, ordered_on
>     FROM orders WHERE customer_id IS NOT NULL
> ), marked AS (
>     SELECT customer_id, ordered_on,
>            ordered_on - (ROW_NUMBER() OVER (
>                PARTITION BY customer_id ORDER BY ordered_on
>            ))::int AS island
>     FROM days
> )
> SELECT customer_id, MIN(ordered_on), MAX(ordered_on), COUNT(*) AS days_in_run
> FROM marked
> GROUP BY customer_id, island
> ORDER BY customer_id, MIN(ordered_on);
> ~~~
>
> Customer 1 ordered on January 1 and twice on January 2. After deduplication both dates subtract to December 31 and form a two-day run. Add January 4 and its ordinal is three, giving January 1 as a new key. Without deduplication, the second January 2 order advances the ordinal without advancing the date and corrupts the grouping.

> [!question]- Interviewer follow-ups
>
> **How do you return only streaks of three or more days?** Add HAVING COUNT(*) >= 3 to the final groups.
>
> **What if the input is a timestamp?** Convert to a date in the agreed business time zone before deduplication.
>
> **How would you allow one missed day?** Mark boundaries using LAG when the gap exceeds two days and cumulatively sum the boundary flags.

> [!hint]- Quick revision
>
> Deduplicate at the unit of the streak before calculating a stable group key.
>
> **Search terms** · gaps and islands, ROW_NUMBER, streak, date arithmetic
>
> [Reference](https://www.postgresql.org/docs/current/functions-window.html)
>
> [Related question SQL-015](<03 - SQL Windows and analytical queries.md#sql-015>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-017

Report daily paid sales from January 1 through January 5, 2026 using orders(ordered_on, status, total), showing zero on days without sales.

*Rank 44 · Windows and analytical queries · Code · Medium*

> [!success]- Interview answer
>
> I’d generate one calendar row per requested day, aggregate paid orders by date and left join the aggregate to the calendar. COALESCE turns the missing aggregate into zero. Filtering the paid orders before the outer join preserves days with no matches.

> [!example]- Reasoning and worked example
>
> ~~~sql
> WITH calendar AS (
>     SELECT DATE '2026-01-01' + n AS day
>     FROM generate_series(0, 4) AS g(n)
> ), sales AS (
>     SELECT ordered_on, SUM(total) AS revenue
>     FROM orders
>     WHERE status = 'paid'
>       AND ordered_on >= DATE '2026-01-01'
>       AND ordered_on < DATE '2026-01-06'
>     GROUP BY ordered_on
> )
> SELECT c.day, COALESCE(s.revenue, 0) AS paid
> FROM calendar AS c LEFT JOIN sales AS s ON s.ordered_on = c.day
> ORDER BY c.day;
> ~~~
>
> January 1 contributes 100. January 2 contributes 100 and 80. January 3 contributes 80 from the guest order. January 4 and 5 have no matching orders, giving [100, 180, 80, 0, 0]. Applying COALESCE to an orders-only grouped query cannot create missing date rows.

> [!question]- Interviewer follow-ups
>
> **What if I need zeroes for each shop and day?** Cross join the intended shop list with the calendar and join sales by both keys. Check the size of that grid.
>
> **Which date should a timestamp belong to?** Use the reporting time zone consistently for grouping and interval boundaries.
>
> **How do I distinguish no sales from missing ingestion?** Track source completeness separately. A zero is only meaningful after the input is known to be complete.

> [!hint]- Quick revision
>
> Generate the required output keys before joining the measures.
>
> **Search terms** · generate_series, calendar table, gap filling, daily totals
>
> [Reference](https://www.postgresql.org/docs/current/functions-srf.html)
>
> [Related question SQL-046](<08 - SQL Scaling and database design.md#sql-046>) · [Return to ranked index](<00 - SQL Interview Index.md>)
