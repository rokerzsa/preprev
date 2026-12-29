# SQL interview index

[Master question index](<../../00.01 - Master Question Index.md>) · [All interview routes](<../../00.00 - Start Here.md>)

Open **Study progress** under a question to record its attempt and review. Each question saves its own checks in this browser.

To study the concepts in order, start with the [SQL and PostgreSQL Engineering reading index](<../../../SQL and PostgreSQL Engineering/00.00 - SQL and PostgreSQL Engineering - Reading Index.md>). Return here to practice the same decisions under interview conditions.

Use PostgreSQL 19. Amounts are integer units. Customer IDs are unique in customers, names can repeat and a null order customer_id means a guest. Known customers have non-null IDs. Try the question before opening the answer. Ranks reflect study priority.

## Sample database

Use a fresh, empty PostgreSQL practice database. Run this setup once before trying the order and payment queries. Start over in a new database if an exercise changes the sample rows.

> [!example]- Copy the PostgreSQL setup
>
> ~~~sql
> CREATE TABLE customers (
>     id integer PRIMARY KEY,
>     name text NOT NULL
> );
> CREATE TABLE orders (
>     id integer PRIMARY KEY,
>     customer_id integer REFERENCES customers,
>     ordered_on date NOT NULL,
>     status text NOT NULL CHECK (status IN ('paid', 'pending', 'cancelled')),
>     total integer NOT NULL CHECK (total >= 0)
> );
> CREATE TABLE payments (
>     id integer PRIMARY KEY,
>     order_id integer NOT NULL REFERENCES orders,
>     amount integer NOT NULL CHECK (amount > 0)
> );
> INSERT INTO customers VALUES (1,'Ada'), (2,'Ben'), (3,'Cora'), (4,'Ada');
> INSERT INTO orders VALUES
>     (10,1,'2026-01-01','paid',100),
>     (11,1,'2026-01-02','paid',100),
>     (12,1,'2026-01-02','pending',50),
>     (13,2,'2026-01-02','paid',80),
>     (14,2,'2026-01-03','cancelled',20),
>     (15,NULL,'2026-01-03','paid',80),
>     (16,4,'2026-01-03','pending',0);
> INSERT INTO payments VALUES (101,10,40), (102,10,60), (103,11,100), (104,13,80), (105,15,80);
> ~~~

## Transaction practice data

Run this in the same disposable database for the [transactions and locking questions](<05 - SQL Transactions and locking.md>). Open a second connection to that database for the concurrency walkthroughs. Reset any affected rows between examples so each starts with the values below.

> [!example]- Copy the transaction setup
>
> ~~~sql
> CREATE TABLE accounts (
>     id integer PRIMARY KEY,
>     balance integer NOT NULL CHECK (balance >= 0),
>     version integer NOT NULL DEFAULT 4
> );
> INSERT INTO accounts (id, balance) VALUES (1, 100), (2, 20);
>
> CREATE TABLE stock (
>     sku text PRIMARY KEY,
>     available integer NOT NULL CHECK (available >= 0)
> );
> INSERT INTO stock VALUES ('A', 1);
>
> CREATE TABLE jobs (
>     id integer PRIMARY KEY,
>     status text NOT NULL CHECK (status IN ('ready', 'running', 'done')),
>     created_at timestamptz NOT NULL,
>     lease_until timestamptz,
>     generation integer NOT NULL DEFAULT 0
> );
> INSERT INTO jobs (id, status, created_at) VALUES
>     (1, 'ready', TIMESTAMPTZ '2026-01-01 09:00:00+00'),
>     (2, 'ready', TIMESTAMPTZ '2026-01-01 09:01:00+00');
>
> CREATE TABLE incoming (
>     id integer PRIMARY KEY,
>     quantity integer NOT NULL CHECK (quantity > 0)
> );
> ~~~

## Ranks 1 to 10

**1.** [SQL-001](<01 - SQL Joins and missing data.md#sql-001>) · Given customers(id, name) and orders(id, customer_id, status), count paid orders for every customer, including those with zero. Why does moving the status filter change the result?

**2.** [SQL-011](<03 - SQL Windows and analytical queries.md#sql-011>) · From orders(id, customer_id, ordered_on), return exactly one latest order per known customer with orders. If dates tie, prefer the higher ID. How would you return all ties instead?

**3.** [SQL-018](<04 - SQL Indexes and execution plans.md#sql-018>) · For orders(id, customer_id, status, ordered_on), choose an index for one customer’s latest 20 paid orders sorted by date and ID descending. What changes if status becomes optional?

**4.** [SQL-002](<01 - SQL Joins and missing data.md#sql-002>) · Find customers(id) without orders using orders(customer_id). Why can NOT IN return no rows when one order has a null customer ID?

**5.** [SQL-012](<03 - SQL Windows and analytical queries.md#sql-012>) · Rank orders(id, total) by descending total with ties. How do ROW_NUMBER, RANK and DENSE_RANK differ, and which one finds the second distinct total?

**6.** [SQL-006](<02 - SQL Grouping and query semantics.md#sql-006>) · From orders(customer_id, status, total), return known customer IDs with at least two paid orders and their paid spend. Why use both WHERE and HAVING?

**7.** [SQL-003](<01 - SQL Joins and missing data.md#sql-003>) · A report joins orders(id, total) to payments(id, order_id, amount). Split payments inflate order totals. Return both grand totals exactly once, including unpaid orders.

**8.** [SQL-019](<04 - SQL Indexes and execution plans.md#sql-019>) · A customer lookup got slower despite an index on orders(customer_id). How would you use EXPLAIN ANALYZE to distinguish a bad estimate from expensive execution?

**9.** [SQL-027](<05 - SQL Transactions and locking.md#sql-027>) · Transfer 30 units between accounts(id, balance). What does each ACID property protect if the process dies between debit and credit?

**10.** [SQL-028](<05 - SQL Transactions and locking.md#sql-028>) · Two clients each read one remaining item from stock(sku, available). How can you prevent overselling without serializing all products?

## Ranks 11 to 25

**11.** [SQL-007](<02 - SQL Grouping and query semantics.md#sql-007>) · For orders(id, customer_id, total), compare COUNT(*), COUNT(customer_id), COUNT(DISTINCT customer_id) and SUM(total). What happens on an empty input?

**12.** [SQL-035](<06 - SQL Schema and constraints.md#sql-035>) · Design customers, orders and order lines. Which columns need primary, foreign, unique, CHECK and NOT NULL constraints? Can a guest place an order?

**13.** [SQL-013](<03 - SQL Windows and analytical queries.md#sql-013>) · Using orders(id, customer_id, total), return the two highest orders per known customer. How would the result differ for the top two distinct amounts?

**14.** [SQL-041](<07 - SQL Subqueries and set operations.md#sql-041>) · Find customers(id) with at least one paid order in orders(customer_id, status). Compare EXISTS, IN and an inner join when a customer orders twice.

**15.** [SQL-029](<05 - SQL Transactions and locking.md#sql-029>) · A report reads the same order twice while a writer commits. Compare READ COMMITTED, REPEATABLE READ and SERIALIZABLE in PostgreSQL.

**16.** [SQL-036](<06 - SQL Schema and constraints.md#sql-036>) · An order spreadsheet repeats customer email and product name on every line. Normalize it through 3NF. Which price should remain on the historical line?

**17.** [SQL-020](<04 - SQL Indexes and execution plans.md#sql-020>) · A composite index covers (customer_id, status, ordered_on). Which lookups benefit when leading columns are missing or a range comes first?

**18.** [SQL-008](<02 - SQL Grouping and query semantics.md#sql-008>) · Group orders(customer_id, status, total) by known customer and return paid spend, pending count and paid share of order count, including customers with no paid orders.

**19.** [SQL-014](<03 - SQL Windows and analytical queries.md#sql-014>) · Build a running total over orders(id, ordered_on, total). How can two orders on one date make the default window frame surprising?

**20.** [SQL-021](<04 - SQL Indexes and execution plans.md#sql-021>) · Page orders(id, ordered_on) newest first without duplicates when newer rows arrive. Compare OFFSET and keyset pagination with equal dates.

**21.** [SQL-030](<05 - SQL Transactions and locking.md#sql-030>) · Two transfers lock accounts 1 and 2 in opposite order. How do you distinguish deadlock from blocking, recover and reduce recurrence?

**22.** [SQL-042](<07 - SQL Subqueries and set operations.md#sql-042>) · Report orders(id, total) above the global average. Compare a scalar subquery, a CTE and a window expression. Does a CTE always materialize?

**23.** [SQL-037](<06 - SQL Schema and constraints.md#sql-037>) · How would you find duplicate customer emails, keep the lowest ID per email and prevent duplicates from returning without losing references?

**24.** [SQL-004](<01 - SQL Joins and missing data.md#sql-004>) · Given two sources with keys [1, 1, 2, NULL] and [1, 3, NULL], predict INNER, LEFT, RIGHT, FULL and CROSS JOIN row counts on ordinary equality.

**25.** [SQL-015](<03 - SQL Windows and analytical queries.md#sql-015>) · From orders(id, customer_id, ordered_on), calculate days since each known customer’s previous order and keep same-day orders in ID order.

## Ranks 26 to 50

**26.** [SQL-022](<04 - SQL Indexes and execution plans.md#sql-022>) · An index exists on orders(ordered_on), but the query extracts year and month from each date. How would you rewrite a January filter and verify the plan?

**27.** [SQL-031](<05 - SQL Transactions and locking.md#sql-031>) · For accounts(id, balance, version), compare SELECT FOR UPDATE with an optimistic version predicate. Which failure should the caller handle?

**28.** [SQL-038](<06 - SQL Schema and constraints.md#sql-038>) · How do DELETE, TRUNCATE and DROP differ for a PostgreSQL staging table with references and triggers? What does rollback restore?

**29.** [SQL-043](<07 - SQL Subqueries and set operations.md#sql-043>) · Given orders(customer_id, status), find known customers who placed both paid and pending orders. Compare INTERSECT, UNION, UNION ALL and EXCEPT.

**30.** [SQL-046](<08 - SQL Scaling and database design.md#sql-046>) · A dashboard recomputes daily paid totals from orders(ordered_on, status, total). Choose a view, materialized view or maintained summary table.

**31.** [SQL-023](<04 - SQL Indexes and execution plans.md#sql-023>) · How do PostgreSQL sequential, index, bitmap and index-only scans differ? Can an index covering orders(customer_id, total) still require heap reads?

**32.** [SQL-032](<05 - SQL Transactions and locking.md#sql-032>) · A reader sees older data while a writer updates orders. How does PostgreSQL MVCC make that possible and why do long transactions affect vacuum?

**33.** [SQL-016](<03 - SQL Windows and analytical queries.md#sql-016>) · Using orders(customer_id, ordered_on), find consecutive-day ordering streaks per known customer. How do duplicate orders on a day affect the result?

**34.** [SQL-044](<07 - SQL Subqueries and set operations.md#sql-044>) · For employees(id, manager_id), return the hierarchy below one manager with depth. How do you prevent a bad cycle from causing unbounded recursion?

**35.** [SQL-005](<01 - SQL Joins and missing data.md#sql-005>) · Using customers(id) and orders(id, customer_id, ordered_on), find each customer’s latest order while retaining customers with no orders. Can a lateral join help?

**36.** [SQL-047](<08 - SQL Scaling and database design.md#sql-047>) · A large orders table is usually queried by month and old data expires monthly. Would range partitioning help? How is it different from sharding?

**37.** [SQL-039](<06 - SQL Schema and constraints.md#sql-039>) · Two workers insert the same external order reference. How would PostgreSQL ON CONFLICT and a unique constraint support safe replay?

**38.** [SQL-024](<04 - SQL Indexes and execution plans.md#sql-024>) · How would you choose a hash, merge or nested-loop join for a customer-to-order query? What would make the planner choose poorly?

**39.** [SQL-009](<02 - SQL Grouping and query semantics.md#sql-009>) · Why can an alias from SELECT appear in ORDER BY but fail in WHERE? Trace the logical order of a grouped query over orders(status, total).

**40.** [SQL-033](<05 - SQL Transactions and locking.md#sql-033>) · Multiple workers claim jobs(id, status, created_at). How would you use SKIP LOCKED without processing the same job twice after a crash?

**41.** [SQL-048](<08 - SQL Scaling and database design.md#sql-048>) · When would you use a stored function, procedure or trigger for an order-status change? How do you keep audit behavior visible and testable?

**42.** [SQL-025](<04 - SQL Indexes and execution plans.md#sql-025>) · Only a small fraction of orders are pending. When is a partial index on pending orders better than another full index, and when might it be ignored?

**43.** [SQL-040](<06 - SQL Schema and constraints.md#sql-040>) · A production table needs a new required column while old application instances are still writing. How would you roll out the constraint safely?

**44.** [SQL-017](<03 - SQL Windows and analytical queries.md#sql-017>) · Report daily paid sales from January 1 through January 5, 2026 using orders(ordered_on, status, total), showing zero on days without sales.

**45.** [SQL-010](<02 - SQL Grouping and query semantics.md#sql-010>) · In orders(customer_id, total), how do NULL, zero and missing rows differ? When would you use COALESCE, NULLIF and IS NOT DISTINCT FROM?

**46.** [SQL-045](<07 - SQL Subqueries and set operations.md#sql-045>) · Which known customers in orders(customer_id, status) have every status in required(status)? Define the candidate set and handle an empty requirement.

**47.** [SQL-034](<05 - SQL Transactions and locking.md#sql-034>) · A transaction imports three rows and the second violates a constraint. How do PostgreSQL savepoints change what can still commit?

**48.** [SQL-049](<08 - SQL Scaling and database design.md#sql-049>) · How would you enforce tenant isolation for orders(tenant_id, order_id) and lines(tenant_id, order_id, line_no) when IDs repeat across tenants?

**49.** [SQL-026](<04 - SQL Indexes and execution plans.md#sql-026>) · A query is fast for small customers and slow for one large customer. How would you test data skew, stale statistics and prepared plan selection?

**50.** [SQL-050](<08 - SQL Scaling and database design.md#sql-050>) · A checkout system needs transactional orders, flexible product metadata and fast session lookups. Where would you use relational storage, JSON, a document store or a cache?

## By topic

**Joins and missing data** · [SQL-001](<01 - SQL Joins and missing data.md#sql-001>) · [SQL-002](<01 - SQL Joins and missing data.md#sql-002>) · [SQL-003](<01 - SQL Joins and missing data.md#sql-003>) · [SQL-004](<01 - SQL Joins and missing data.md#sql-004>) · [SQL-005](<01 - SQL Joins and missing data.md#sql-005>)

**Windows and analytical queries** · [SQL-011](<03 - SQL Windows and analytical queries.md#sql-011>) · [SQL-012](<03 - SQL Windows and analytical queries.md#sql-012>) · [SQL-013](<03 - SQL Windows and analytical queries.md#sql-013>) · [SQL-014](<03 - SQL Windows and analytical queries.md#sql-014>) · [SQL-015](<03 - SQL Windows and analytical queries.md#sql-015>) · [SQL-016](<03 - SQL Windows and analytical queries.md#sql-016>) · [SQL-017](<03 - SQL Windows and analytical queries.md#sql-017>)

**Indexes and execution plans** · [SQL-018](<04 - SQL Indexes and execution plans.md#sql-018>) · [SQL-019](<04 - SQL Indexes and execution plans.md#sql-019>) · [SQL-020](<04 - SQL Indexes and execution plans.md#sql-020>) · [SQL-021](<04 - SQL Indexes and execution plans.md#sql-021>) · [SQL-022](<04 - SQL Indexes and execution plans.md#sql-022>) · [SQL-023](<04 - SQL Indexes and execution plans.md#sql-023>) · [SQL-024](<04 - SQL Indexes and execution plans.md#sql-024>) · [SQL-025](<04 - SQL Indexes and execution plans.md#sql-025>) · [SQL-026](<04 - SQL Indexes and execution plans.md#sql-026>)

**Grouping and query semantics** · [SQL-006](<02 - SQL Grouping and query semantics.md#sql-006>) · [SQL-007](<02 - SQL Grouping and query semantics.md#sql-007>) · [SQL-008](<02 - SQL Grouping and query semantics.md#sql-008>) · [SQL-009](<02 - SQL Grouping and query semantics.md#sql-009>) · [SQL-010](<02 - SQL Grouping and query semantics.md#sql-010>)

**Transactions and locking** · [SQL-027](<05 - SQL Transactions and locking.md#sql-027>) · [SQL-028](<05 - SQL Transactions and locking.md#sql-028>) · [SQL-029](<05 - SQL Transactions and locking.md#sql-029>) · [SQL-030](<05 - SQL Transactions and locking.md#sql-030>) · [SQL-031](<05 - SQL Transactions and locking.md#sql-031>) · [SQL-032](<05 - SQL Transactions and locking.md#sql-032>) · [SQL-033](<05 - SQL Transactions and locking.md#sql-033>) · [SQL-034](<05 - SQL Transactions and locking.md#sql-034>)

**Schema and constraints** · [SQL-035](<06 - SQL Schema and constraints.md#sql-035>) · [SQL-036](<06 - SQL Schema and constraints.md#sql-036>) · [SQL-037](<06 - SQL Schema and constraints.md#sql-037>) · [SQL-038](<06 - SQL Schema and constraints.md#sql-038>) · [SQL-039](<06 - SQL Schema and constraints.md#sql-039>) · [SQL-040](<06 - SQL Schema and constraints.md#sql-040>)

**Subqueries and set operations** · [SQL-041](<07 - SQL Subqueries and set operations.md#sql-041>) · [SQL-042](<07 - SQL Subqueries and set operations.md#sql-042>) · [SQL-043](<07 - SQL Subqueries and set operations.md#sql-043>) · [SQL-044](<07 - SQL Subqueries and set operations.md#sql-044>) · [SQL-045](<07 - SQL Subqueries and set operations.md#sql-045>)

**Scaling and database design** · [SQL-046](<08 - SQL Scaling and database design.md#sql-046>) · [SQL-047](<08 - SQL Scaling and database design.md#sql-047>) · [SQL-048](<08 - SQL Scaling and database design.md#sql-048>) · [SQL-049](<08 - SQL Scaling and database design.md#sql-049>) · [SQL-050](<08 - SQL Scaling and database design.md#sql-050>)

## By exercise

**Code** · [SQL-001](<01 - SQL Joins and missing data.md#sql-001>) · [SQL-011](<03 - SQL Windows and analytical queries.md#sql-011>) · [SQL-006](<02 - SQL Grouping and query semantics.md#sql-006>) · [SQL-013](<03 - SQL Windows and analytical queries.md#sql-013>) · [SQL-008](<02 - SQL Grouping and query semantics.md#sql-008>) · [SQL-014](<03 - SQL Windows and analytical queries.md#sql-014>) · [SQL-015](<03 - SQL Windows and analytical queries.md#sql-015>) · [SQL-043](<07 - SQL Subqueries and set operations.md#sql-043>) · [SQL-016](<03 - SQL Windows and analytical queries.md#sql-016>) · [SQL-044](<07 - SQL Subqueries and set operations.md#sql-044>) · [SQL-005](<01 - SQL Joins and missing data.md#sql-005>) · [SQL-017](<03 - SQL Windows and analytical queries.md#sql-017>) · [SQL-045](<07 - SQL Subqueries and set operations.md#sql-045>)

**Design** · [SQL-018](<04 - SQL Indexes and execution plans.md#sql-018>) · [SQL-035](<06 - SQL Schema and constraints.md#sql-035>) · [SQL-021](<04 - SQL Indexes and execution plans.md#sql-021>) · [SQL-047](<08 - SQL Scaling and database design.md#sql-047>) · [SQL-039](<06 - SQL Schema and constraints.md#sql-039>) · [SQL-033](<05 - SQL Transactions and locking.md#sql-033>) · [SQL-025](<04 - SQL Indexes and execution plans.md#sql-025>) · [SQL-040](<06 - SQL Schema and constraints.md#sql-040>) · [SQL-049](<08 - SQL Scaling and database design.md#sql-049>)

**Debug** · [SQL-002](<01 - SQL Joins and missing data.md#sql-002>) · [SQL-028](<05 - SQL Transactions and locking.md#sql-028>) · [SQL-037](<06 - SQL Schema and constraints.md#sql-037>) · [SQL-022](<04 - SQL Indexes and execution plans.md#sql-022>) · [SQL-009](<02 - SQL Grouping and query semantics.md#sql-009>)

**Compare** · [SQL-012](<03 - SQL Windows and analytical queries.md#sql-012>) · [SQL-007](<02 - SQL Grouping and query semantics.md#sql-007>) · [SQL-041](<07 - SQL Subqueries and set operations.md#sql-041>) · [SQL-020](<04 - SQL Indexes and execution plans.md#sql-020>) · [SQL-042](<07 - SQL Subqueries and set operations.md#sql-042>) · [SQL-004](<01 - SQL Joins and missing data.md#sql-004>) · [SQL-031](<05 - SQL Transactions and locking.md#sql-031>) · [SQL-038](<06 - SQL Schema and constraints.md#sql-038>) · [SQL-048](<08 - SQL Scaling and database design.md#sql-048>) · [SQL-010](<02 - SQL Grouping and query semantics.md#sql-010>)

**Diagnose** · [SQL-003](<01 - SQL Joins and missing data.md#sql-003>) · [SQL-019](<04 - SQL Indexes and execution plans.md#sql-019>) · [SQL-030](<05 - SQL Transactions and locking.md#sql-030>) · [SQL-024](<04 - SQL Indexes and execution plans.md#sql-024>) · [SQL-026](<04 - SQL Indexes and execution plans.md#sql-026>)

**Explain** · [SQL-027](<05 - SQL Transactions and locking.md#sql-027>) · [SQL-036](<06 - SQL Schema and constraints.md#sql-036>) · [SQL-023](<04 - SQL Indexes and execution plans.md#sql-023>) · [SQL-032](<05 - SQL Transactions and locking.md#sql-032>)

**Trace** · [SQL-029](<05 - SQL Transactions and locking.md#sql-029>) · [SQL-034](<05 - SQL Transactions and locking.md#sql-034>)

**Choose** · [SQL-046](<08 - SQL Scaling and database design.md#sql-046>) · [SQL-050](<08 - SQL Scaling and database design.md#sql-050>)
