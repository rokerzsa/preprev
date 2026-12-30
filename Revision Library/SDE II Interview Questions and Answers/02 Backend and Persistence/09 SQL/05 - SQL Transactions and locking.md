# SQL · Transactions and locking

[SQL interview index](<00 - SQL Interview Index.md>)

Load the [transaction practice data](<00 - SQL Interview Index.md#transaction-practice-data>) before running the account, stock, job and savepoint examples.

[Rank 9 · SQL-027](#sql-027) · [Rank 10 · SQL-028](#sql-028) · [Rank 15 · SQL-029](#sql-029) · [Rank 21 · SQL-030](#sql-030) · [Rank 27 · SQL-031](#sql-031) · [Rank 32 · SQL-032](#sql-032) · [Rank 40 · SQL-033](#sql-033) · [Rank 47 · SQL-034](#sql-034)

## SQL-027

Transfer 30 units between accounts(id, balance). What does each ACID property protect if the process dies between debit and credit?

*Rank 9 · Transactions and locking · Explain · Easy*

> [!success]- Interview answer
>
> Atomicity keeps the debit and credit together. Consistency means the transaction and constraints preserve rules such as nonnegative balances and conserved funds. Isolation controls what concurrent transactions can observe and how their updates interact. Durability protects a committed result under the configured recovery guarantees.

> [!example]- Reasoning and worked example
>
> ~~~sql
> DO $$
> BEGIN
>     UPDATE accounts SET balance = balance - 30
>     WHERE id = 1 AND balance >= 30;
>     IF NOT FOUND THEN
>         RAISE EXCEPTION 'Debit rejected';
>     END IF;
>
>     UPDATE accounts SET balance = balance + 30 WHERE id = 2;
>     IF NOT FOUND THEN
>         RAISE EXCEPTION 'Recipient missing';
>     END IF;
> END;
> $$;
> ~~~
>
> Assume unique account IDs and a standalone PostgreSQL DO statement in autocommit mode. Start at 100 and 20. Success leaves 70 and 50, totaling 120. Remove the recipient in a separate test. The second UPDATE affects no rows, so the exception aborts the statement and the debit rolls back. A connection lost before commit must likewise leave no partial transfer. If a larger transaction surrounds this block, that transaction owns the final commit.

> [!question]- Interviewer follow-ups
>
> **Does the transaction itself guarantee conservation?** No. The application could debit 30 and credit 20. Enforce and test the business invariant.
>
> **What if the connection dies after commit but before acknowledgment?** Look up a durable transfer ID instead of assuming failure and paying twice.
>
> **How would you reduce transfer deadlocks?** Lock the participating account rows in the same key order across all transfer paths.

> [!hint]- Quick revision
>
> Check both affected counts, commit together and distinguish loss of acknowledgment from rollback.
>
> **Search terms** · ACID, atomic transfer, transaction, durability
>
> [Reference](https://www.postgresql.org/docs/current/tutorial-transactions.html)
>
> [Related question SQL-028](<05 - SQL Transactions and locking.md#sql-028>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-028

Two clients each read one remaining item from stock(sku, available). How can you prevent overselling without serializing all products?

*Rank 10 · Transactions and locking · Debug · Medium*

> [!success]- Interview answer
>
> I’d make availability a condition of the same UPDATE that decrements stock. A unique SKU targets one row. Under PostgreSQL READ COMMITTED, a competing update can wait and then recheck the predicate on the committed row. Only a caller getting a row back should create a reservation in the same transaction.

> [!example]- Reasoning and worked example
>
> ~~~sql
> UPDATE stock
> SET available = available - 1
> WHERE sku = 'A' AND available > 0
> RETURNING sku, available;
> ~~~
>
> With stock A at one, the first update returns A and zero. A second attempt after commit returns no row. In a concurrent schedule, if the winner instead rolls back, a waiting request can succeed. Different SKUs need not take the same row lock. Add a nonnegative check as a backstop and treat a missing SKU according to the API contract.

> [!question]- Interviewer follow-ups
>
> **Why is a separate availability read insufficient?** Both clients can observe one before either writes. The mutation must repeat or protect the decision.
>
> **What happens under stronger isolation?** A serialization failure may require retrying the entire transaction against current state.
>
> **Can a retry reserve twice when stock exceeds one?** Yes. Use a unique request key and store the reservation outcome atomically with the decrement.

> [!hint]- Quick revision
>
> Check the invariant at the write. No returned row means no reservation.
>
> **Search terms** · conditional update, row lock, overselling, RETURNING
>
> [Reference](https://www.postgresql.org/docs/current/transaction-iso.html)
>
> [SQL lesson · Reserving the Last Unit](<../../../SQL and PostgreSQL Engineering/01 Building Correct Databases/01.09 - SQL and PostgreSQL Engineering - Reserving the Last Unit.md>)
>
> [Related question SQL-027](<05 - SQL Transactions and locking.md#sql-027>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-029

A report reads the same order twice while a writer commits. Compare READ COMMITTED, REPEATABLE READ and SERIALIZABLE in PostgreSQL.

*Rank 15 · Transactions and locking · Trace · Hard*

> [!success]- Interview answer
>
> In PostgreSQL READ COMMITTED, each ordinary SELECT gets a new statement snapshot. REPEATABLE READ keeps one transaction snapshot once established. SERIALIZABLE also checks whether concurrent outcomes can fit a serial execution and can abort a transaction when required. I’d retry the entire transaction on a serialization failure.

> [!example]- Reasoning and worked example
>
> ~~~sql
> BEGIN ISOLATION LEVEL REPEATABLE READ;
> SELECT status FROM orders WHERE id = 12;
> -- Session B changes order 12 from pending to paid and commits here.
> SELECT status FROM orders WHERE id = 12;
> COMMIT;
> ~~~
>
> In the two-session schedule A reads pending before B commits. At READ COMMITTED its second read can see paid. At REPEATABLE READ it still sees pending. This read-only schedule can also succeed at SERIALIZABLE with both reads pending because A can logically run before B. A concurrent write alone does not imply a serialization error. Running only the displayed SQL without B is a single-session control.

> [!question]- Interviewer follow-ups
>
> **Does PostgreSQL REPEATABLE READ allow new matching rows to appear on a repeated snapshot query?** Other transactions’ later inserts remain outside its snapshot.
>
> **Why might repeatable reads still be insufficient?** Two transactions can make disjoint updates based on the same predicate and collectively violate a rule, a write-skew anomaly.
>
> **What should a retry repeat?** Re-read inputs and repeat the entire decision in a new transaction. Keep external effects idempotent.
>
> **A tool reads an approval before another worker revokes it. How can a local refund respect the revocation?** Bind approval to the operation and amount. Check and consume the still-valid approval with a guarded write in the same transaction as the refund record. If the guard loses, abort. Reconcile any separate provider effect independently.

> [!hint]- Quick revision
>
> Identify snapshot lifetime and distinguish a consistent view from a serializable outcome.
>
> **Search terms** · isolation, READ COMMITTED, REPEATABLE READ, SERIALIZABLE, write skew
>
> [Reference](https://www.postgresql.org/docs/current/transaction-iso.html)
>
> **After your attempt** · [Change the two reads into competing decisions](<../../../Design Pattern and System Design/04 System Design Basics/04.06 - Design Pattern and System Design - Transactions and Concurrent Writes.md#write-skew-from-separate-writes>) · [AI 1.06](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#backend>) · [Design 02.13](<../../../Design Pattern and System Design/00.07 - Design Pattern and System Design - SDE System Design Revision Index.md#02-database-design-and-internals>)
>
> [Related question SQL-027](<05 - SQL Transactions and locking.md#sql-027>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-030

Two transfers lock accounts 1 and 2 in opposite order. How do you distinguish deadlock from blocking, recover and reduce recurrence?

*Rank 21 · Transactions and locking · Diagnose · Hard*

> [!success]- Interview answer
>
> Blocking means a transaction is waiting for another to release a resource. A deadlock requires a cycle. I’d correlate the PostgreSQL deadlock report with the transaction IDs and statements, roll back the victim and retry the full transfer with a bounded policy. Every transfer path should acquire its account locks in the same order.

> [!example]- Reasoning and worked example
>
> ~~~sql
> BEGIN;
> SELECT id, balance FROM accounts
> WHERE id IN (1, 2)
> ORDER BY id
> FOR UPDATE;
> -- Check both rows and available funds before applying the transfer.
> ROLLBACK;
> ~~~
>
> Suppose A holds account 1 and requests 2, while B holds 2 and requests 1. Neither can finish. PostgreSQL detects the cycle and aborts one participant with SQLSTATE 40P01. With the ordered read, both request 1 first. One can wait, but it has not yet locked 2. Keep lock order separate from debit direction. The example releases the locks without moving money.

> [!question]- Interviewer follow-ups
>
> **Where would you look during a long wait?** Inspect pg_stat_activity and pg_blocking_pids for blockers, then use the server log for cycles that already ended.
>
> **Why retry the whole transaction?** The victim’s transaction failed. Read balances again and repeat the decision in a new transaction.
>
> **What about an external payment request already sent?** A database rollback cannot retract it. Use a stable transfer identity and reconcile before replaying external work.

> [!hint]- Quick revision
>
> Draw the wait edges. Break the cycle with consistent ordering and retry from a fresh decision.
>
> **Search terms** · deadlock, 40P01, blocking, FOR UPDATE
>
> [Reference](https://www.postgresql.org/docs/current/explicit-locking.html)
>
> [Related question SQL-027](<05 - SQL Transactions and locking.md#sql-027>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-031

For accounts(id, balance, version), compare SELECT FOR UPDATE with an optimistic version predicate. Which failure should the caller handle?

*Rank 27 · Transactions and locking · Compare · Medium*

> [!success]- Interview answer
>
> A pessimistic read with FOR UPDATE acquires a row lock before making the decision and holds it through the transaction. An optimistic update includes the version originally read. It can still wait for another writer, but if the version has advanced it should affect zero rows under READ COMMITTED. The caller must decide whether to retry or report a conflict.

> [!example]- Reasoning and worked example
>
> ~~~sql
> UPDATE accounts
> SET balance = balance - 30, version = version + 1
> WHERE id = 1 AND version = 4 AND balance >= 30
> RETURNING balance, version;
> ~~~
>
> Assume account 1 starts at 100 with version 4. The first attempt returns 70 and 5. Replay with expected version 4 and no row returns. A stale writer cannot apply the same edit to the newer balance. For a pessimistic alternative, begin a transaction, select account 1 FOR UPDATE, validate funds, write and commit promptly. The next locker makes its decision after gaining access.

> [!question]- Interviewer follow-ups
>
> **Does zero always mean stale version?** No. The row can be absent or have insufficient funds. Distinguish those cases only if the API requires it.
>
> **Which failure is specific to waiting for locks?** A lock timeout can interrupt a wait. Deadlock victims also need transaction-level recovery.
>
> **Would you retry a user-submitted edit blindly?** No. Recheck business intent against the new version or return a conflict for the user to resolve.

> [!hint]- Quick revision
>
> Lock before deciding or compare a version at write time. Handle waits and rejected edits explicitly.
>
> **Search terms** · optimistic locking, version predicate, SELECT FOR UPDATE
>
> [Reference](https://www.postgresql.org/docs/current/transaction-iso.html)
>
> [Related question SQL-028](<05 - SQL Transactions and locking.md#sql-028>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-032

A reader sees older data while a writer updates orders. How does PostgreSQL MVCC make that possible and why do long transactions affect vacuum?

*Rank 32 · Transactions and locking · Explain · Hard*

> [!success]- Interview answer
>
> PostgreSQL uses multiple row versions. A reader evaluates which versions are visible to its snapshot, so a normal read can see an older committed row while a writer changes it. Vacuum can reuse space from obsolete versions only once no relevant snapshot needs them.

> [!example]- Reasoning and worked example
>
> ~~~sql
> BEGIN;
> SELECT id, status, xmin, ctid FROM orders WHERE id = 12;
> UPDATE orders SET status = 'paid' WHERE id = 12;
> SELECT id, status, xmin, ctid FROM orders WHERE id = 12;
> ROLLBACK;
> ~~~
>
> Observe order 12 keep its business ID while the update creates a new tuple with a different physical location. This session sees its own write, then ROLLBACK discards it. Read the row again and expect its original status.
>
> **Separate two-session run.** Start with order 12 pending. Follow [SQL-029](#sql-029). Reader A keeps a REPEATABLE READ snapshot while writer B changes the order to paid and commits. A still sees pending. A fresh transaction sees paid. Long-lived snapshots can therefore delay cleanup, so inspect transaction age, backend_xmin and dead tuple trends before simply scheduling more vacuums.

> [!question]- Interviewer follow-ups
>
> **Can I keep ctid as the row identifier?** No. Updates and table rewrites can change that physical location.
>
> **Does ordinary VACUUM usually shrink the file?** It primarily makes space reusable within the table. Returning space to the operating system is a separate concern.
>
> **Do readers never block writers?** Plain reads usually coexist with row updates. Explicit row locks and conflicting table locks can still block.
>
> **Two tenants both have order 51. Does a consistent snapshot prevent the wrong lines entering an assistant’s answer?** Both sets can be visible. Scope the request to the authorized tenant, join on tenant and order together and enforce the same pair in the parent key and child reference.

> [!hint]- Quick revision
>
> Separate logical ID, tuple version and snapshot visibility. Find the oldest relevant snapshot.
>
> **Search terms** · MVCC, vacuum, xmin, tuple version, snapshot
>
> [Reference](https://www.postgresql.org/docs/current/routine-vacuuming.html)
>
> **After your attempt** · [Trace the lookup from query to visible row](<../../../Design Pattern and System Design/04 System Design Basics/04.05 - Design Pattern and System Design - Data Models and Access Patterns.md#from-query-text-to-a-page>) · [AI 1.04](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#backend>) · [Design 02.07](<../../../Design Pattern and System Design/00.07 - Design Pattern and System Design - SDE System Design Revision Index.md#02-database-design-and-internals>)
>
> [Related question SQL-029](<05 - SQL Transactions and locking.md#sql-029>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-033

Multiple workers claim jobs(id, status, created_at). How would you use SKIP LOCKED without processing the same job twice after a crash?

*Rank 40 · Transactions and locking · Design · Hard*

> [!success]- Interview answer
>
> SKIP LOCKED lets workers pass over rows another transaction has locked. I’d claim a job and persist a time-limited lease in one short transaction, then process it outside the lock. A worker crash can still cause another attempt, so use an ownership token for completion and a stable job ID to deduplicate external effects.

> [!example]- Reasoning and worked example
>
> ~~~sql
> WITH candidate AS (
>     SELECT id FROM jobs
>     WHERE status = 'ready'
>        OR (status = 'running' AND lease_until <= CURRENT_TIMESTAMP)
>     ORDER BY created_at, id
>     FOR UPDATE SKIP LOCKED
>     LIMIT 1
> )
> UPDATE jobs AS j
> SET status = 'running',
>     lease_until = CURRENT_TIMESTAMP + INTERVAL '2 minutes',
>     generation = j.generation + 1
> FROM candidate AS c WHERE j.id = c.id
> RETURNING j.id, j.generation;
> ~~~
>
> Commit the claim before starting work. Worker A claims job 1 at generation 1 and the next claim gets job 2. To rehearse expiry, set job 1’s lease_until to a past time in the disposable database. The next claim can take job 1 at generation 2. Use the actual job ID and generation returned by your claim when recording completion:
>
> ~~~sql
> UPDATE jobs
> SET status = 'done', lease_until = NULL
> WHERE id = 1 AND status = 'running' AND generation = 1
> RETURNING id;
> ~~~
>
> After job 1 is reclaimed, that generation-1 completion returns no row. A completion with generation 2 succeeds. Use a stable job ID to deduplicate any external effect separately.

> [!question]- Interviewer follow-ups
>
> **Why not keep the row locked during the job?** A lengthy transaction ties up a connection and makes recovery dependent on that session.
>
> **How do you handle a healthy slow worker?** Renew the lease conditionally while it still owns the current generation and stop work on lost ownership.
>
> **Is this strict FIFO?** No. Locked rows can be bypassed. Monitor old ready jobs and repeated expirations.

> [!hint]- Quick revision
>
> Claim atomically, commit quickly, recover expired leases and deduplicate the effect.
>
> **Search terms** · SKIP LOCKED, job queue, lease, fencing token
>
> [Reference](https://www.postgresql.org/docs/current/sql-select.html)
>
> [Related question SQL-030](<05 - SQL Transactions and locking.md#sql-030>) · [Return to ranked index](<00 - SQL Interview Index.md>)

## SQL-034

A transaction imports three rows and the second violates a constraint. How do PostgreSQL savepoints change what can still commit?

*Rank 47 · Transactions and locking · Trace · Medium*

> [!success]- Interview answer
>
> A failed statement normally leaves a PostgreSQL transaction unable to execute more ordinary statements until recovery. A savepoint gives the caller a point to roll back to without discarding earlier successful changes. I’d use it only if the business permits partial acceptance and rejected inputs are recorded.

> [!example]- Reasoning and worked example
>
> ~~~sql
> BEGIN;
> INSERT INTO incoming(id, quantity) VALUES (1, 2);
> SAVEPOINT row_two;
> INSERT INTO incoming(id, quantity) VALUES (2, -1);
> -- After the expected CHECK error, the client sends the next statement.
> ROLLBACK TO SAVEPOINT row_two;
> RELEASE SAVEPOINT row_two;
> INSERT INTO incoming(id, quantity) VALUES (3, 4);
> COMMIT;
> ~~~
>
> Assume a positive quantity constraint. Send the statements separately so the client can catch SQLSTATE 23514 on row 2 and issue ROLLBACK TO. Rows 1 and 3 then commit. The rollback to the savepoint does not itself commit row 1. If the entire file must pass together, roll back the whole transaction and report the invalid source row.

> [!question]- Interviewer follow-ups
>
> **Why might pasting the block into a client stop midway?** Some clients stop on errors and a server-side multi-statement request stops processing after the error. The caller must handle recovery explicitly.
>
> **Is a savepoint an independent nested commit?** No. Rolling back the outer transaction still removes every inner change.
>
> **Would you create one savepoint per million input rows?** Measure the overhead. Staging and set-based validation often give better error reporting at scale.

> [!hint]- Quick revision
>
> Catch the expected error, roll back to a known point and make partial acceptance explicit.
>
> **Search terms** · SAVEPOINT, rollback to, constraint failure, import
>
> [Reference](https://www.postgresql.org/docs/current/sql-savepoint.html)
>
> [Related question SQL-038](<06 - SQL Schema and constraints.md#sql-038>) · [Return to ranked index](<00 - SQL Interview Index.md>)
