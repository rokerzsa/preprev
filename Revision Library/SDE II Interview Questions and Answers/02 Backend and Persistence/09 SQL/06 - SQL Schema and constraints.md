# SQL · Schema and constraints

[SQL interview index](<00 - SQL Interview Index.md>)

[Rank 12 · SQL-035](#sql-035) · [Rank 16 · SQL-036](#sql-036) · [Rank 23 · SQL-037](#sql-037) · [Rank 28 · SQL-038](#sql-038) · [Rank 37 · SQL-039](#sql-039) · [Rank 43 · SQL-040](#sql-040)

## SQL-035

Design customers, orders and order lines. Which columns need primary, foreign, unique, CHECK and NOT NULL constraints? Can a guest place an order?

*Rank 12 · Schema and constraints · Design · Easy*

> [!success]- Interview answer
>
> I’d give customers and orders stable primary keys and make the order reference a separate unique business key. A nullable customer foreign key permits a guest, while a supplied customer ID must exist. Order lines belong to exactly one order and their line numbers need only be unique within that order.

> [!example]- Reasoning and worked example
>
> ~~~sql
> CREATE TABLE shop_customers (
>     id bigint PRIMARY KEY,
>     email text NOT NULL UNIQUE
> );
> CREATE TABLE shop_orders (
>     id bigint PRIMARY KEY,
>     reference text NOT NULL UNIQUE,
>     customer_id bigint REFERENCES shop_customers(id)
> );
> CREATE TABLE shop_lines (
>     order_id bigint REFERENCES shop_orders(id),
>     line_no integer CHECK (line_no > 0),
>     sku text NOT NULL,
>     quantity integer NOT NULL CHECK (quantity > 0),
>     unit_price integer NOT NULL CHECK (unit_price >= 0),
>     PRIMARY KEY (order_id, line_no)
> );
> ~~~
>
> Assume one account per email under the stored comparison rules and prices in minor currency units. Order 10 with a null customer is valid. An order referencing missing customer 99 fails. Line 1 may appear on both orders 10 and 11. A second line 1 on order 10 fails. Quantity zero and null both fail for different reasons. Primary-key membership already makes order_id and line_no non-null.

> [!question]- Interviewer follow-ups
>
> **Why pair CHECK with NOT NULL?** A check rejects false but normally accepts unknown. Null quantity makes the comparison unknown.
>
> **Does the foreign key guarantee every order has a line?** No. It constrains existing children. Validate completeness before transitioning to a placed order.
>
> **Should deleting a customer erase all historical orders?** Usually avoid that cascade. Define retention and anonymization rules explicitly.

> [!hint]- Quick revision
>
> Define row identity, business uniqueness, optional references and domain checks independently.
>
> **Search terms** · primary key, foreign key, CHECK, NOT NULL, UNIQUE
>
> [Reference](https://www.postgresql.org/docs/current/ddl-constraints.html)
>
> [Related question SQL-036](<06 - SQL Schema and constraints.md#sql-036>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-036

An order spreadsheet repeats customer email and product name on every line. Normalize it through 3NF. Which price should remain on the historical line?

*Rank 16 · Schema and constraints · Explain · Medium*

> [!success]- Interview answer
>
> I’d identify what determines each value. First normal form gives each line its own row with atomic fields. Second normal form moves order-level facts off the composite line key. Third normal form separates customer and product facts reached through other identifiers. The price agreed at checkout belongs on the historical line.

> [!example]- Reasoning and worked example
>
> ~~~sql
> CREATE TABLE buyers (id int PRIMARY KEY, email text NOT NULL);
> CREATE TABLE products (
>     id int PRIMARY KEY, name text NOT NULL, current_price int NOT NULL
> );
> CREATE TABLE sales (
>     id int PRIMARY KEY, buyer_id int NOT NULL REFERENCES buyers
> );
> CREATE TABLE sale_lines (
>     sale_id int REFERENCES sales, line_no int,
>     product_id int NOT NULL REFERENCES products,
>     sold_price int NOT NULL CHECK (sold_price >= 0),
>     PRIMARY KEY (sale_id, line_no)
> );
> ~~~
>
> Suppose sale 10 line 1 records product 7 at 100. The catalog price becomes 120 tomorrow. The receipt still uses sold_price 100. Updating a buyer’s current email now changes one buyers row. If an invoice must reproduce the exact name at purchase, store a deliberate invoice snapshot. A current name and a historical name describe different facts.

> [!question]- Interviewer follow-ups
>
> **Why keep a line number if product_id exists?** The same product may appear twice with different discounts or fulfillment rules.
>
> **Which dependency violates second normal form in the original sheet?** The order ID alone determines the buyer even though the full line key also contains line number.
>
> **When is denormalization reasonable?** When a measured read cost warrants it and there is a defined refresh or consistency policy.

> [!hint]- Quick revision
>
> Write down the determinant of each fact. Preserve historical facts at their original grain.
>
> **Search terms** · normalization, 1NF, 2NF, 3NF, functional dependency
>
> [Reference](https://www.postgresql.org/docs/current/ddl-constraints.html)
>
> [Related question SQL-035](<06 - SQL Schema and constraints.md#sql-035>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-037

How would you find duplicate customer emails, keep the lowest ID per email and prevent duplicates from returning without losing references?

*Rank 23 · Schema and constraints · Debug · Hard*

> [!success]- Interview answer
>
> I’d agree on what counts as the same email and confirm that duplicate accounts should actually be merged. Then I’d build a loser-to-survivor mapping, inspect all referencing tables and resolve child uniqueness conflicts. Repoint references before removing redundant rows, and enforce the same equivalence rule on future writes.

> [!example]- Reasoning and worked example
>
> ~~~sql
> -- Disposable migration rehearsal with non-null, normalized emails.
> CREATE TEMP TABLE contacts (id integer PRIMARY KEY, email text NOT NULL);
> CREATE TEMP TABLE purchases (
>     id integer PRIMARY KEY,
>     contact_id integer NOT NULL REFERENCES contacts(id)
> );
> INSERT INTO contacts VALUES (2, 'ada@example.test'), (5, 'ada@example.test'),
>                             (7, 'ben@example.test');
> INSERT INTO purchases VALUES (10, 5), (11, 7);
>
> BEGIN;
> LOCK TABLE contacts, purchases IN SHARE ROW EXCLUSIVE MODE;
> CREATE TEMP TABLE merge_map ON COMMIT DROP AS
> SELECT id AS old_id, MIN(id) OVER (PARTITION BY email) AS keep_id
> FROM contacts;
> SELECT * FROM merge_map WHERE old_id <> keep_id ORDER BY old_id;
> UPDATE purchases AS p SET contact_id = m.keep_id
> FROM merge_map AS m
> WHERE p.contact_id = m.old_id AND m.old_id <> m.keep_id;
> DELETE FROM contacts AS c USING merge_map AS m
> WHERE c.id = m.old_id AND m.old_id <> m.keep_id;
> ALTER TABLE contacts ADD CONSTRAINT contacts_email_key UNIQUE (email);
> COMMIT;
> ~~~
>
> In a disposable fixture contacts 2 and 5 share one normalized email and 7 has another. The mapping identifies 5 → 2. A purchase referencing 5 must now point to 2. Verify that every original purchase ID remains, the survivor exists and another insert using that email fails. For production, review the mapping separately before executing changes. This small-table rehearsal blocks writers and assumes purchases is the only dependent table.

> [!question]- Interviewer follow-ups
>
> **Why avoid grouping all null emails?** Missing addresses do not establish shared identity. Exclude them unless policy says otherwise.
>
> **What if both contacts own the same unique subscription?** Define a reconciliation rule before repointing or the update can violate another key.
>
> **Would you use this exact migration on a huge live table?** No. Stage reviewed mappings, plan compatible writes and bounded backfills, then validate uniqueness with a rollout suited to the lock budget.

> [!hint]- Quick revision
>
> Agree on identity, preview survivors, preserve children and enforce the invariant.
>
> **Search terms** · deduplication, survivor mapping, unique constraint, foreign keys
>
> [Reference](https://www.postgresql.org/docs/current/ddl-constraints.html)
>
> [Related question SQL-035](<06 - SQL Schema and constraints.md#sql-035>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-038

How do DELETE, TRUNCATE and DROP differ for a PostgreSQL staging table with references and triggers? What does rollback restore?

*Rank 28 · Schema and constraints · Compare · Easy*

> [!success]- Interview answer
>
> DELETE removes selected rows and can fire row-level delete triggers. TRUNCATE empties whole tables under a stronger lock and fires truncate triggers instead. DROP removes the table definition and its data. In PostgreSQL these table changes can be rolled back inside a transaction, subject to their dependency and locking rules.

> [!example]- Reasoning and worked example
>
> Run the following setup first and let it commit. Then execute the three transaction blocks in the same session.
>
> ~~~sql
> -- Use only a disposable staging fixture.
> CREATE TEMP TABLE stage_rows (id integer PRIMARY KEY);
> CREATE TEMP TABLE stage_links (
>     row_id integer NOT NULL REFERENCES stage_rows(id)
> );
> INSERT INTO stage_rows VALUES (1), (2);
> INSERT INTO stage_links VALUES (2);
> ~~~
>
> ~~~sql
> BEGIN;
> DELETE FROM stage_rows WHERE id = 1;
> SELECT COUNT(*) FROM stage_rows;
> ROLLBACK;
>
> BEGIN;
> TRUNCATE stage_links, stage_rows;
> SELECT COUNT(*) FROM stage_rows;
> ROLLBACK;
>
> BEGIN;
> DROP TABLE stage_links;
> DROP TABLE stage_rows;
> SELECT to_regclass('stage_rows');
> ROLLBACK;
> ~~~
>
> Start with two stage rows and a child referencing only row 2. DELETE leaves one parent. Rollback restores two. Truncating both tables leaves zero rows, then rollback restores both tables’ data. Dropping the child first permits the parent drop. The catalog lookup returns null before rollback and resolves afterward. Check the child reference too. This is PostgreSQL behavior and should not be assumed for every engine.

> [!question]- Interviewer follow-ups
>
> **Why can truncating only the parent fail even with no child rows?** A referencing foreign key exists. Include the referencing table explicitly if intentionally clearing both.
>
> **Does TRUNCATE reset sequences by default?** PostgreSQL defaults to CONTINUE IDENTITY. RESTART IDENTITY is explicit.
>
> **Why avoid casual CASCADE?** It expands the affected dependency set and can remove data or objects outside the intended operation.

> [!hint]- Quick revision
>
> Identify whether the operation targets rows, all contents or the table itself. Check locks, triggers and references.
>
> **Search terms** · DELETE, TRUNCATE, DROP, rollback, DDL
>
> [Reference](https://www.postgresql.org/docs/current/sql-truncate.html)
>
> [Related question SQL-035](<06 - SQL Schema and constraints.md#sql-035>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-039

Two workers insert the same external order reference. How would PostgreSQL ON CONFLICT and a unique constraint support safe replay?

*Rank 37 · Schema and constraints · Design · Medium*

> [!success]- Interview answer
>
> I’d make the caller’s external reference unique within the correct account scope. Insert the order with ON CONFLICT DO NOTHING and RETURNING. If the insert loses, read the existing order in a subsequent statement, compare the stored request identity and replay only an equivalent request.

> [!example]- Reasoning and worked example
>
> ~~~sql
> CREATE TABLE accepted_orders (
>     id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
>     account_id int NOT NULL, external_ref text NOT NULL,
>     item text NOT NULL, UNIQUE (account_id, external_ref)
> );
> INSERT INTO accepted_orders(account_id, external_ref, item)
> VALUES (7, 'K', 'book')
> ON CONFLICT (account_id, external_ref) DO NOTHING
> RETURNING id;
> ~~~
>
> The first insert returns an ID. Repeating it yields no newly inserted row. Read account 7 and reference K to recover the original ID. A request for a pen using K conflicts with the stored book. Under READ COMMITTED a competing insert can wait and lose to a row outside its original statement snapshot. A subsequent statement has a fresh snapshot. Handle a disappearing record explicitly.

> [!question]- Interviewer follow-ups
>
> **Why not SELECT first and then INSERT?** Both workers can observe absence. The unique constraint arbitrates the race.
>
> **Would a no-op DO UPDATE always be harmless?** It can lock or rewrite the row and fire update triggers.
>
> **What if creation sends an email?** Store a durable notification intent in the same transaction and deduplicate delivery separately.

> [!hint]- Quick revision
>
> Claim a scoped key, check whether a row was inserted and compare the original intent on replay.
>
> **Search terms** · ON CONFLICT, upsert, idempotency, RETURNING
>
> [Reference](https://www.postgresql.org/docs/current/sql-insert.html)
>
> [Related question SQL-028](<05 - SQL Transactions and locking.md#sql-028>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-040

A production table needs a new required column while old application instances are still writing. How would you roll out the constraint safely?

*Rank 43 · Schema and constraints · Design · Hard*

> [!success]- Interview answer
>
> I’d expand the schema compatibly, update writers, backfill old rows in bounded transactions and validate before enforcing the final contract. The critical question is what old writers do while the rollout is in progress. A valid database default can protect omitted values. It cannot repair an explicitly supplied null.

> [!example]- Reasoning and worked example
>
> ~~~sql
> ALTER TABLE orders ADD COLUMN channel text;
> ALTER TABLE orders ALTER COLUMN channel SET DEFAULT 'web';
> -- After confirming writers never explicitly send NULL
> ALTER TABLE orders ADD CONSTRAINT channel_present
>     CHECK (channel IS NOT NULL) NOT VALID;
> -- One small rehearsal batch. Repeat and commit batches separately.
> UPDATE orders SET channel = 'web'
> WHERE id BETWEEN 1 AND 1000 AND channel IS NULL;
> ALTER TABLE orders VALIDATE CONSTRAINT channel_present;
> ALTER TABLE orders ALTER COLUMN channel SET NOT NULL;
> ALTER TABLE orders DROP CONSTRAINT channel_present;
> ~~~
>
> Assume historical and legacy orders really came from web. The default handles new inserts omitting channel, while existing rows need backfill. NOT VALID skips the initial scan but checks subsequent inserts and updates. An old row still containing null can therefore fail an unrelated update. If that is possible, backfill before adding the check and close the remaining race before validation. Schedule each DDL step with a lock budget.

> [!question]- Interviewer follow-ups
>
> **Why validate a check before SET NOT NULL?** PostgreSQL can use a suitable validated check to avoid another table scan. The metadata operation still needs a lock.
>
> **What if there is no truthful default?** Keep the field nullable until all writers and historical data can supply a correct value.
>
> **When is rollback safe?** Keep old writes compatible through the rollback window and delay dropping the default until older clients are gone.

> [!hint]- Quick revision
>
> Protect mixed-version writes, backfill safely, validate and only then enforce the final constraint.
>
> **Search terms** · online migration, NOT VALID, backfill, NOT NULL
>
> [Reference](https://www.postgresql.org/docs/current/sql-altertable.html)
>
> [Related question SQL-035](<06 - SQL Schema and constraints.md#sql-035>) · [Return to ranked index](<00 - SQL Interview Index.md>)
