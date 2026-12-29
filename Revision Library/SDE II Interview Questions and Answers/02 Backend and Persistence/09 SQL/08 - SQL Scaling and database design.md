# SQL · Scaling and database design

[SQL interview index](<00 - SQL Interview Index.md>)

[Rank 30 · SQL-046](#sql-046) · [Rank 36 · SQL-047](#sql-047) · [Rank 41 · SQL-048](#sql-048) · [Rank 48 · SQL-049](#sql-049) · [Rank 50 · SQL-050](#sql-050)

## SQL-046

A dashboard recomputes daily paid totals from orders(ordered_on, status, total). Choose a view, materialized view or maintained summary table.

*Rank 30 · Scaling and database design · Choose · Medium*

> [!success]- Interview answer
>
> A regular view stores the query definition and evaluates it against the current snapshot. A materialized view stores results and needs refresh. A maintained summary table lets us update selected groups incrementally but adds write and reconciliation logic. I’d choose using the dashboard’s freshness target and measured aggregation cost.

> [!example]- Reasoning and worked example
>
> ~~~sql
> CREATE MATERIALIZED VIEW daily_paid AS
> SELECT ordered_on, SUM(total) AS revenue
> FROM orders WHERE status = 'paid'
> GROUP BY ordered_on;
>
> CREATE UNIQUE INDEX daily_paid_day ON daily_paid(ordered_on);
> SELECT ordered_on, revenue FROM daily_paid ORDER BY ordered_on;
> ~~~
>
> The fixture initially returns 100, 180 and 80 for January 1–3, including the paid guest. Change order 12 on January 2 from pending to paid. The base query now totals 230 for that day, while the stored materialized row remains 180 until REFRESH MATERIALIZED VIEW daily_paid. For a five-minute freshness target include refresh duration, schedule drift and failure alerts in the budget.

> [!question]- Interviewer follow-ups
>
> **What does concurrent refresh buy?** It allows reads during refresh and requires a populated view with an eligible unique index covering all rows. It still recomputes the result.
>
> **What if a payment is cancelled a day later?** Correct the original day’s contribution according to the reporting policy. Reconcile maintained summaries with source data.
>
> **Does this return days with zero revenue?** No. Join to a calendar if the dashboard requires those days.

> [!hint]- Quick revision
>
> Choose the freshness contract, then decide who pays for recomputation and correction.
>
> **Search terms** · view, materialized view, refresh, summary table
>
> [Reference](https://www.postgresql.org/docs/current/rules-materializedviews.html)
>
> [Related question SQL-003](<01 - SQL Joins and missing data.md#sql-003>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-047

A large orders table is usually queried by month and old data expires monthly. Would range partitioning help? How is it different from sharding?

*Rank 36 · Scaling and database design · Design · Hard*

> [!success]- Interview answer
>
> Monthly range partitions help when queries constrain the partition key and retention removes complete months. PostgreSQL can prune irrelevant partitions and an operator can detach an expired partition as a unit. Sharding adds a data distribution and routing boundary across separate database nodes. Local partitioning alone does not distribute write load across servers.

> [!example]- Reasoning and worked example
>
> ~~~sql
> CREATE TABLE monthly_orders (
>     id bigint, ordered_on date, total integer NOT NULL,
>     PRIMARY KEY (ordered_on, id)
> ) PARTITION BY RANGE (ordered_on);
> CREATE TABLE orders_jan PARTITION OF monthly_orders
>     FOR VALUES FROM ('2026-01-01') TO ('2026-02-01');
> CREATE TABLE orders_feb PARTITION OF monthly_orders
>     FOR VALUES FROM ('2026-02-01') TO ('2026-03-01');
> INSERT INTO monthly_orders VALUES (1, DATE '2026-01-31', 100),
>                                   (2, DATE '2026-02-01', 100);
> SELECT id, tableoid::regclass AS partition
> FROM monthly_orders ORDER BY id;
> EXPLAIN SELECT id FROM monthly_orders
> WHERE ordered_on >= DATE '2026-02-01' AND ordered_on < DATE '2026-03-01';
> ~~~
>
> January 31 routes to orders_jan. February 1 belongs only to orders_feb because the upper bound is exclusive. The February query should omit January from the scan. A lookup by ID alone may need both partitions. This primary key enforces uniqueness of a date-ID pair, so the same ID could occur on another date. Decide whether an independent global ID registry is needed.

> [!question]- Interviewer follow-ups
>
> **What happens to a March insert here?** It fails without a matching or default partition. Provision future partitions before rollover.
>
> **Can I drop old data without considering locks?** No. Plan detach timing, dependent objects, active readers and recovery requirements.
>
> **Why not partition every small table?** More partitions increase planning and operational work without guaranteeing useful pruning.

> [!hint]- Quick revision
>
> Match the partition key to filtering and expiration. Check pruning, uniqueness and routing.
>
> **Search terms** · range partition, partition pruning, sharding, retention
>
> [Reference](https://www.postgresql.org/docs/current/ddl-partitioning.html)
>
> [Related question SQL-018](<04 - SQL Indexes and execution plans.md#sql-018>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-048

When would you use a stored function, procedure or trigger for an order-status change? How do you keep audit behavior visible and testable?

*Rank 41 · Scaling and database design · Compare · Medium*

> [!success]- Interview answer
>
> I’d use a function for logic invoked from an expression, a procedure for an explicit operation called with CALL, and a trigger for a rule that must run when a table changes through different write paths. For status history I’d capture old and new values only on a real transition and keep the history write in the same transaction.

> [!example]- Reasoning and worked example
>
> ~~~sql
> CREATE TABLE status_history (
>     order_id int, before_status text, after_status text,
>     changed_at timestamptz NOT NULL DEFAULT CURRENT_TIMESTAMP
> );
> CREATE FUNCTION log_status() RETURNS trigger LANGUAGE plpgsql AS $$
> BEGIN
>     INSERT INTO status_history(order_id, before_status, after_status)
>     VALUES (NEW.id, OLD.status, NEW.status);
>     RETURN NEW;
> END;
> $$;
> CREATE TRIGGER order_change AFTER UPDATE OF status ON orders
> FOR EACH ROW WHEN (OLD.status IS DISTINCT FROM NEW.status)
> EXECUTE FUNCTION log_status();
> ~~~
>
> Change order 12 from pending to paid. Expect one history row. Update paid to paid again and expect no second entry. Roll back the transaction and both the status change and history disappear. For a full audit include a trusted actor, request ID and protected retention policy. A trigger recording transitions cannot by itself explain the business reason.

> [!question]- Interviewer follow-ups
>
> **Can a function commit the caller’s transaction?** No. A procedure can perform transaction control only in eligible invocation contexts, such as an appropriate top-level CALL.
>
> **Why avoid sending email from the trigger?** External effects can survive a rollback. Persist a notification intent for later delivery.
>
> **How do you keep trigger costs visible?** Include trigger definitions in migrations and measure the write path with representative batch sizes.

> [!hint]- Quick revision
>
> Choose expression, explicit operation or automatic reaction. Verify rollback and no-op updates.
>
> **Search terms** · function, procedure, trigger, audit history
>
> [Reference](https://www.postgresql.org/docs/current/trigger-definition.html)
>
> [Related question SQL-038](<06 - SQL Schema and constraints.md#sql-038>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-049

How would you enforce tenant isolation for orders(tenant_id, order_id) and lines(tenant_id, order_id, line_no) when IDs repeat across tenants?

*Rank 48 · Scaling and database design · Design · Medium*

> [!success]- Interview answer
>
> I’d include tenant identity in both primary keys and in the child foreign key. Every join uses tenant plus order ID. These constraints prevent cross-tenant parent references but do not decide which rows a caller may read. Derive the tenant from verified identity and enforce access in queries and, where appropriate, row-level security.

> [!example]- Reasoning and worked example
>
> ~~~sql
> CREATE TABLE tenant_orders (
>     tenant_id int, order_id int,
>     PRIMARY KEY (tenant_id, order_id)
> );
> CREATE TABLE tenant_lines (
>     tenant_id int, order_id int, line_no int,
>     PRIMARY KEY (tenant_id, order_id, line_no),
>     FOREIGN KEY (tenant_id, order_id)
>         REFERENCES tenant_orders(tenant_id, order_id)
> );
> INSERT INTO tenant_orders VALUES (1, 7), (2, 7), (2, 8);
> INSERT INTO tenant_lines VALUES (1, 7, 1), (2, 7, 2);
> SELECT o.order_id, l.line_no
> FROM tenant_orders AS o
> JOIN tenant_lines AS l USING (tenant_id, order_id)
> WHERE o.tenant_id = 1
> ORDER BY o.order_id, l.line_no;
> ~~~
>
> The query returns only (7,1). The composite join matches both parts of the order key. Separately try inserting a tenant-1 line for order 8. The foreign key rejects it because tenant 1 has no such order.

> [!question]- Interviewer follow-ups
>
> **Why include tenant_id in the primary key?** The order number is unique only within one tenant. The composite key models that identity.
>
> **How would you test authorization?** Run scoped reads and writes as the real application role for two tenants, including connection reuse and missing context.
>
> **Can a foreign key stop an unscoped SELECT?** No. Referential integrity and access control address different failures.

> [!hint]- Quick revision
>
> Carry tenant identity through keys, joins and access policy. Test reused order numbers.
>
> **Search terms** · tenant isolation, composite foreign key, row-level security
>
> [Reference](https://www.postgresql.org/docs/current/ddl-constraints.html)
>
> [Related question SQL-035](<06 - SQL Schema and constraints.md#sql-035>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-050

A checkout system needs transactional orders, flexible product metadata and fast session lookups. Where would you use relational storage, JSON, a document store or a cache?

*Rank 50 · Scaling and database design · Choose · Medium*

> [!success]- Interview answer
>
> I’d keep orders, payment references and stock invariants in a relational transaction boundary. Variable product attributes can start in a JSONB column beside typed keys and prices. I’d introduce a separate document store only if document access and scaling needs justify another consistency boundary. A session cache needs an explicit expiry and recovery policy.

> [!example]- Reasoning and worked example
>
> ~~~sql
> CREATE TABLE catalog (
>     sku text PRIMARY KEY,
>     price_minor integer NOT NULL CHECK (price_minor >= 0),
>     attributes jsonb NOT NULL CHECK (jsonb_typeof(attributes) = 'object')
> );
> INSERT INTO catalog VALUES
>     ('shirt', 1200, '{"color":"blue","size":"M"}'),
>     ('laptop', 85000, '{"memory_gb":16}');
> SELECT sku, price_minor FROM catalog
> WHERE attributes @> '{"color":"blue"}'::jsonb
> ORDER BY sku;
> ~~~
>
> A blue shirt and a laptop can share the same typed SKU and price columns while carrying different attributes. A blue search matches the shirt. Copy the agreed sale price into the order line so later catalog changes cannot rewrite a receipt. If the session cache is lost, require reauthentication or rebuild from a trusted session store. Never infer an unpaid order from a cache miss.

> [!question]- Interviewer follow-ups
>
> **When would you promote a JSON field to a typed column?** When it becomes central to validation, joins, uniqueness or frequent range queries.
>
> **Which index could help containment?** Evaluate an appropriate GIN index on attributes against representative predicates and write cost.
>
> **How do you update a separate search store safely?** Commit an outbox event with the source change, process it idempotently and monitor lag and reconciliation.

> [!hint]- Quick revision
>
> Name the authoritative store for each fact and describe what happens when a copy disappears.
>
> **Search terms** · JSONB, relational database, document store, cache
>
> [Reference](https://www.postgresql.org/docs/current/datatype-json.html)
>
> [Related question SQL-036](<06 - SQL Schema and constraints.md#sql-036>) · [Return to ranked index](<00 - SQL Interview Index.md>)
