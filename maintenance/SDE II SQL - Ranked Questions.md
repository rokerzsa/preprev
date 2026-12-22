# SQL — 50 ranked SDE II interview questions

[Coverage review](<SDE II SQL - Coverage Review.md>) · [Ranking notes](#ranking-notes)

Use PostgreSQL 19. Amounts are integer units. Customer IDs are unique in customers, names can repeat and a null order customer_id means a guest. Known customers have non-null IDs. IDs stay fixed across rank changes.

## Ranks 1 to 10

### SQL-001

**1.** Given customers(id, name) and orders(id, customer_id, status), count paid orders for every customer, including those with zero. Why does moving the status filter change the result?

*Joins and missing data · Code · Easy*

### SQL-011

**2.** From orders(id, customer_id, ordered_on), return exactly one latest order per known customer with orders. If dates tie, prefer the higher ID. How would you return all ties instead?

*Windows and analytical queries · Code · Medium*

### SQL-018

**3.** For orders(id, customer_id, status, ordered_on), choose an index for one customer’s latest 20 paid orders sorted by date and ID descending. What changes if status becomes optional?

*Indexes and execution plans · Design · Medium*

### SQL-002

**4.** Find customers(id) without orders using orders(customer_id). Why can NOT IN return no rows when one order has a null customer ID?

*Joins and missing data · Debug · Medium*

### SQL-012

**5.** Rank orders(id, total) by descending total with ties. How do ROW_NUMBER, RANK and DENSE_RANK differ, and which one finds the second distinct total?

*Windows and analytical queries · Compare · Medium*

### SQL-006

**6.** From orders(customer_id, status, total), return known customer IDs with at least two paid orders and their paid spend. Why use both WHERE and HAVING?

*Grouping and query semantics · Code · Easy*

### SQL-003

**7.** A report joins orders(id, total) to payments(id, order_id, amount). Split payments inflate order totals. Return both grand totals exactly once, including unpaid orders.

*Joins and missing data · Diagnose · Hard*

### SQL-019

**8.** A customer lookup got slower despite an index on orders(customer_id). How would you use EXPLAIN ANALYZE to distinguish a bad estimate from expensive execution?

*Indexes and execution plans · Diagnose · Hard*

### SQL-027

**9.** Transfer 30 units between accounts(id, balance). What does each ACID property protect if the process dies between debit and credit?

*Transactions and locking · Explain · Easy*

### SQL-028

**10.** Two clients each read one remaining item from stock(sku, available). How can you prevent overselling without serializing all products?

*Transactions and locking · Debug · Medium*

## Ranks 11 to 20

### SQL-007

**11.** For orders(id, customer_id, total), compare COUNT(*), COUNT(customer_id), COUNT(DISTINCT customer_id) and SUM(total). What happens on an empty input?

*Grouping and query semantics · Compare · Easy*

### SQL-035

**12.** Design customers, orders and order lines. Which columns need primary, foreign, unique, CHECK and NOT NULL constraints? Can a guest place an order?

*Schema and constraints · Design · Easy*

### SQL-013

**13.** Using orders(id, customer_id, total), return the two highest orders per known customer. How would the result differ for the top two distinct amounts?

*Windows and analytical queries · Code · Medium*

### SQL-041

**14.** Find customers(id) with at least one paid order in orders(customer_id, status). Compare EXISTS, IN and an inner join when a customer orders twice.

*Subqueries and set operations · Compare · Easy*

### SQL-029

**15.** A report reads the same order twice while a writer commits. Compare READ COMMITTED, REPEATABLE READ and SERIALIZABLE in PostgreSQL.

*Transactions and locking · Trace · Hard*

### SQL-036

**16.** An order spreadsheet repeats customer email and product name on every line. Normalize it through 3NF. Which price should remain on the historical line?

*Schema and constraints · Explain · Medium*

### SQL-020

**17.** A composite index covers (customer_id, status, ordered_on). Which lookups benefit when leading columns are missing or a range comes first?

*Indexes and execution plans · Compare · Medium*

### SQL-008

**18.** Group orders(customer_id, status, total) by known customer and return paid spend, pending count and paid share of order count, including customers with no paid orders.

*Grouping and query semantics · Code · Easy*

### SQL-014

**19.** Build a running total over orders(id, ordered_on, total). How can two orders on one date make the default window frame surprising?

*Windows and analytical queries · Code · Medium*

### SQL-021

**20.** Page orders(id, ordered_on) newest first without duplicates when newer rows arrive. Compare OFFSET and keyset pagination with equal dates.

*Indexes and execution plans · Design · Hard*

## Ranks 21 to 30

### SQL-030

**21.** Two transfers lock accounts 1 and 2 in opposite order. How do you distinguish deadlock from blocking, recover and reduce recurrence?

*Transactions and locking · Diagnose · Hard*

### SQL-042

**22.** Report orders(id, total) above the global average. Compare a scalar subquery, a CTE and a window expression. Does a CTE always materialize?

*Subqueries and set operations · Compare · Medium*

### SQL-037

**23.** How would you find duplicate customer emails, keep the lowest ID per email and prevent duplicates from returning without losing references?

*Schema and constraints · Debug · Hard*

### SQL-004

**24.** Given two sources with keys [1, 1, 2, NULL] and [1, 3, NULL], predict INNER, LEFT, RIGHT, FULL and CROSS JOIN row counts on ordinary equality.

*Joins and missing data · Compare · Easy*

### SQL-015

**25.** From orders(id, customer_id, ordered_on), calculate days since each known customer’s previous order and keep same-day orders in ID order.

*Windows and analytical queries · Code · Medium*

### SQL-022

**26.** An index exists on orders(ordered_on), but the query extracts year and month from each date. How would you rewrite a January filter and verify the plan?

*Indexes and execution plans · Debug · Medium*

### SQL-031

**27.** For accounts(id, balance, version), compare SELECT FOR UPDATE with an optimistic version predicate. Which failure should the caller handle?

*Transactions and locking · Compare · Medium*

### SQL-038

**28.** How do DELETE, TRUNCATE and DROP differ for a PostgreSQL staging table with references and triggers? What does rollback restore?

*Schema and constraints · Compare · Easy*

### SQL-043

**29.** Given orders(customer_id, status), find known customers who placed both paid and pending orders. Compare INTERSECT, UNION, UNION ALL and EXCEPT.

*Subqueries and set operations · Code · Easy*

### SQL-046

**30.** A dashboard recomputes daily paid totals from orders(ordered_on, status, total). Choose a view, materialized view or maintained summary table.

*Scaling and database design · Choose · Medium*

## Ranks 31 to 40

### SQL-023

**31.** How do PostgreSQL sequential, index, bitmap and index-only scans differ? Can an index covering orders(customer_id, total) still require heap reads?

*Indexes and execution plans · Explain · Medium*

### SQL-032

**32.** A reader sees older data while a writer updates orders. How does PostgreSQL MVCC make that possible and why do long transactions affect vacuum?

*Transactions and locking · Explain · Hard*

### SQL-016

**33.** Using orders(customer_id, ordered_on), find consecutive-day ordering streaks per known customer. How do duplicate orders on a day affect the result?

*Windows and analytical queries · Code · Hard*

### SQL-044

**34.** For employees(id, manager_id), return the hierarchy below one manager with depth. How do you prevent a bad cycle from causing unbounded recursion?

*Subqueries and set operations · Code · Hard*

### SQL-005

**35.** Using customers(id) and orders(id, customer_id, ordered_on), find each customer’s latest order while retaining customers with no orders. Can a lateral join help?

*Joins and missing data · Code · Medium*

### SQL-047

**36.** A large orders table is usually queried by month and old data expires monthly. Would range partitioning help? How is it different from sharding?

*Scaling and database design · Design · Hard*

### SQL-039

**37.** Two workers insert the same external order reference. How would PostgreSQL ON CONFLICT and a unique constraint support safe replay?

*Schema and constraints · Design · Medium*

### SQL-024

**38.** How would you choose a hash, merge or nested-loop join for a customer-to-order query? What would make the planner choose poorly?

*Indexes and execution plans · Diagnose · Hard*

### SQL-009

**39.** Why can an alias from SELECT appear in ORDER BY but fail in WHERE? Trace the logical order of a grouped query over orders(status, total).

*Grouping and query semantics · Debug · Easy*

### SQL-033

**40.** Multiple workers claim jobs(id, status, created_at). How would you use SKIP LOCKED without processing the same job twice after a crash?

*Transactions and locking · Design · Hard*

## Ranks 41 to 50

### SQL-048

**41.** When would you use a stored function, procedure or trigger for an order-status change? How do you keep audit behavior visible and testable?

*Scaling and database design · Compare · Medium*

### SQL-025

**42.** Only a small fraction of orders are pending. When is a partial index on pending orders better than another full index, and when might it be ignored?

*Indexes and execution plans · Design · Medium*

### SQL-040

**43.** A production table needs a new required column while old application instances are still writing. How would you roll out the constraint safely?

*Schema and constraints · Design · Hard*

### SQL-017

**44.** Report daily paid sales from January 1 through January 5, 2026 using orders(ordered_on, status, total), showing zero on days without sales.

*Windows and analytical queries · Code · Medium*

### SQL-010

**45.** In orders(customer_id, total), how do NULL, zero and missing rows differ? When would you use COALESCE, NULLIF and IS NOT DISTINCT FROM?

*Grouping and query semantics · Compare · Easy*

### SQL-045

**46.** Which known customers in orders(customer_id, status) have every status in required(status)? Define the candidate set and handle an empty requirement.

*Subqueries and set operations · Code · Hard*

### SQL-034

**47.** A transaction imports three rows and the second violates a constraint. How do PostgreSQL savepoints change what can still commit?

*Transactions and locking · Trace · Medium*

### SQL-049

**48.** How would you enforce tenant isolation for orders(tenant_id, order_id) and lines(tenant_id, order_id, line_no) when IDs repeat across tenants?

*Scaling and database design · Design · Medium*

### SQL-026

**49.** A query is fast for small customers and slow for one large customer. How would you test data skew, stale statistics and prepared plan selection?

*Indexes and execution plans · Diagnose · Hard*

### SQL-050

**50.** A checkout system needs transactional orders, flexible product metadata and fast session lookups. Where would you use relational storage, JSON, a document store or a cache?

*Scaling and database design · Choose · Medium*

## Ranking notes

The ranking estimates interview value across backend and full-stack roles. The [SQL practice collection](https://leetcode.com/discuss/post/6483598/SQL-Interview-Questions-Bootcamp/), [window function primer](https://leetcode.com/discuss/post/1600719/database-sql-primer-part-2-window-functi-sm8m/) and [backend candidate account](https://leetcode.com/discuss/post/8096062/) inform topic selection. They provide qualitative examples, not a measured employer frequency table. Prioritize questions where a small data change reveals an incorrect assumption, followed by design and operational probes. This is why handling a missing match and a duplicate payment both appear early.
