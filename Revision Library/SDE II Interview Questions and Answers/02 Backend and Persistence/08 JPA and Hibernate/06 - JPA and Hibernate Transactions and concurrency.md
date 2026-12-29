# JPA and Hibernate · Transactions and concurrency

[JPA and Hibernate interview index](<00 - JPA and Hibernate Interview Index.md>)

[Rank 6 · JPA-036](#jpa-036) · [Rank 9 · JPA-037](#jpa-037) · [Rank 15 · JPA-038](#jpa-038) · [Rank 29 · JPA-039](#jpa-039) · [Rank 33 · JPA-040](#jpa-040) · [Rank 40 · JPA-041](#jpa-041) · [Rank 47 · JPA-042](#jpa-042)

## JPA-036

Compare flush, commit and rollback. Can an INSERT appear in SQL logs and still leave no row?

*Rank 6 · Transactions and concurrency · Trace · Medium*

> [!success]- Interview answer
>
> Flush synchronizes pending changes with the database inside the current transaction. Commit finishes that transaction and normally includes flushing pending changes. Rollback discards the transaction’s database effects even when the driver has already executed SQL. Seeing an INSERT in a log does not establish commit.

> [!example]- Reasoning and worked example
>
> ~~~java
> var tx = em.getTransaction();
> tx.begin();
> em.persist(new Purchase(4));
> em.flush();
> tx.rollback();
> ~~~
>
> Start with IDs 1–3. Hibernate’s statement inspector observes the insert for 4 during flush in this assigned-ID fixture. Roll back, close the EntityManager and use another transaction to find ID 4. The result is null. To diagnose a production discrepancy, correlate statements with the final transaction outcome and check the row on the writer database.

> [!question]- Interviewer follow-ups
>
> **Why flush early?** To surface immediate constraints before continuing a multi-step operation or make changes available to subsequent SQL in the transaction.
>
> **Can commit fail after flush succeeded?** Yes. Deferred constraints and transaction conflicts can still prevent commit.
>
> **Would clearing the persistence context undo a flushed insert?** No. Clear detaches objects. Transaction rollback is what reverses that database write.

> [!hint]- Quick revision
>
> SQL execution, transaction outcome and Java object state are different observations.
>
> **Search terms** · flush, commit, rollback, durability
>
> [Reference](https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2)
>
> [Related question JPA-004](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-004>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-037

Two editors update the same versioned order. What SQL prevents a lost update and what should the losing request do?

*Rank 9 · Transactions and concurrency · Debug · Hard*

> [!success]- Interview answer
>
> A version field gives Hibernate a value to compare when updating a row. Both editors may start with the same version. The first successful update advances it. The second update still requires the old value, affects zero rows and fails optimistic locking. I’d roll back and decide whether to report a conflict or retry the business decision on current data.

> [!example]- Reasoning and worked example
>
> ~~~java
> // On Purchase
> @Version Long version;
>
> // Two independent EntityManagers with active transactions
> var first = a.find(Purchase.class, 1L);
> var second = b.find(Purchase.class, 1L);
> first.status = "paid";
> second.status = "cancelled";
> a.getTransaction().commit();
> b.flush();
> ~~~
>
> Both reads see version 0. Conceptually the first SQL sets status to paid and version to 1 where id is 1 and version is 0. B’s predicate still asks for version 0. The fixture catches OptimisticLockException at flush, rolls B back and verifies paid at version 1 through another context. A blind retry could cancel an already paid purchase against business rules.

> [!question]- Interviewer follow-ups
>
> **What if I never explicitly flush?** Failure may surface during commit, possibly wrapped in a transaction exception.
>
> **How do you protect edits made in a browser minutes earlier?** Carry the original version or ETag through the request and reject stale intent. Merely reloading the latest row loses the client’s comparison point.
>
> **Can bulk updates bypass this check?** Yes. Include the required version predicate and increment explicitly when using bulk DML.

> [!hint]- Quick revision
>
> Two readers, one old version, one winning update. Re-evaluate intent after conflict.
>
> **Search terms** · Version, optimistic locking, lost update, conflict
>
> [Reference](https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2)
>
> [Related question JPA-036](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-036>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-038

For contested inventory, when would you choose optimistic locking, a pessimistic write lock or a conditional UPDATE?

*Rank 15 · Transactions and concurrency · Choose · Hard*

> [!success]- Interview answer
>
> For occasional conflicts and a decision involving several fields, I’d use a version check and re-evaluate stale edits. For a short, highly contested decision that must inspect state first, a pessimistic write lock can serialize the decision. For a simple stock decrement, I’d put the condition and the change in one database statement.

> [!example]- Reasoning and worked example
>
> ~~~java
> int changed = em.createNativeQuery("""
>     update stock set available = available - 1
>     where sku = ? and available > 0
>     """).setParameter(1, "A").executeUpdate();
> ~~~
>
> Assume a unique SKU and one item left. The first transaction changes one row. A second attempt after commit changes zero. Only the winner may insert a reservation in its transaction. Zero can also mean an unknown SKU, so define the response policy. For a more complex rule, acquire PESSIMISTIC_WRITE before reading the protected state, keep the transaction short and bound lock waits.

> [!question]- Interviewer follow-ups
>
> **Do pessimistic locks eliminate deadlocks?** No. Acquire multiple rows in a consistent order and handle database-selected victims.
>
> **Can a retry after a lost response decrement twice?** Yes, when more stock exists. Enforce a unique business request key as well.
>
> **What if the same row is already managed?** Native DML can leave its in-memory state stale. Flush relevant edits first and refresh or clear as appropriate.

> [!hint]- Quick revision
>
> Choose the smallest atomic decision. Compare conflict retries with lock waits and guarded writes.
>
> **Search terms** · optimistic locking, pessimistic write, inventory, conditional update
>
> [Reference](https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2)
>
> [SQL lesson · Reserving the Last Unit](<../../../SQL and PostgreSQL Engineering/01 Building Correct Databases/01.09 - SQL and PostgreSQL Engineering - Reserving the Last Unit.md>)
>
> [Related question JPA-037](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-037>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-039

With flush mode AUTO, why can a SELECT trigger an earlier UPDATE or a constraint failure? What changes with COMMIT?

*Rank 29 · Transactions and concurrency · Trace · Medium*

> [!success]- Interview answer
>
> With AUTO, the provider must make changes that can affect a query visible to that query. Hibernate can flush pending writes before a query whose tables overlap them. The statement that exposes a failing write can therefore look like a harmless read. With COMMIT the effect of pending changes on queries is unspecified by JPA.

> [!example]- Reasoning and worked example
>
> ~~~java
> em.setFlushMode(FlushModeType.AUTO);
> var p = em.find(Purchase.class, 1L);
> p.status = "paid";
> em.createQuery("select count(c) from Customer c", Long.class).getSingleResult();
> long count = em.createQuery(
>     "select count(p) from Purchase p where p.status = :s", Long.class)
>     .setParameter("s", "paid").getSingleResult();
> ~~~
>
> Start with a new order. The Hibernate fixture executes the unrelated customer count without flushing the purchase. Before the overlapping purchase count it sends an UPDATE, and the count is one. In the COMMIT variant a fresh status value produces zero matches before commit on this provider. Avoid relying on that exact result for portability. If the pending update violates an immediate constraint, the AUTO read can surface the failure.

> [!question]- Interviewer follow-ups
>
> **Why use a scalar count in the test?** A returned managed entity can already reflect the Java edit and conceal what the database actually matched.
>
> **Does COMMIT prevent an explicit flush?** No. Call flush when synchronization is required.
>
> **What if the failing query is native SQL?** Synchronization can depend on the API and declared query spaces. Verify the actual provider path.

> [!hint]- Quick revision
>
> Look for pending writes and overlapping tables before blaming the SELECT.
>
> **Search terms** · AUTO, COMMIT, query spaces, FlushModeType
>
> [Reference](https://docs.hibernate.org/orm/7.2/userguide/html_single/Hibernate_User_Guide.html)
>
> [Related question JPA-025](<04 - JPA and Hibernate Spring Data and query design.md#jpa-025>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-040

A transaction reads the same row after another transaction commits a change. Why might the object stay stale even at READ COMMITTED?

*Rank 33 · Transactions and concurrency · Debug · Hard*

> [!success]- Interview answer
>
> READ COMMITTED controls what a database statement can observe. A repeated find can be answered by the persistence context without any new statement. An object loaded earlier may therefore keep its old fields even though another committed value is visible to SQL.

> [!example]- Reasoning and worked example
>
> ~~~java
> var order = a.find(Purchase.class, 1L);
> // Transaction B changes the status to paid and commits.
> var same = a.find(Purchase.class, 1L);
> String stored = a.createQuery(
>     "select p.status from Purchase p where p.id=1", String.class)
>     .getSingleResult();
> a.refresh(order);
> ~~~
>
> In the overlapping H2 transactions, A initially reads new. After B commits paid, same.status still says new. The scalar selection returns paid because it retrieves a column instead of resolving a managed entity. Refresh overwrites the original instance with paid. Confirm the connection isolation and count actual SQL before attributing the discrepancy to a cache outside the application.

> [!question]- Interviewer follow-ups
>
> **Will refresh preserve local unsaved edits?** No. It can overwrite them. Decide which state is authoritative first.
>
> **Would clear always show the latest committed value?** It removes local identity reuse, but database snapshot rules, shared caches or replica lag can still matter.
>
> **What protects A from overwriting B?** With a versioned entity a stale update can fail rather than silently winning.

> [!hint]- Quick revision
>
> Separate SQL visibility from object reuse. Compare a scalar read with the managed instance.
>
> **Search terms** · READ COMMITTED, refresh, stale read, first-level cache
>
> [Reference](https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2)
>
> [Related question JPA-005](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-005>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-041

Two transfers update account rows in opposite order and deadlock. How do you diagnose the cycle and safely retry?

*Rank 40 · Transactions and concurrency · Debug · Hard*

> [!success]- Interview answer
>
> A deadlock requires a cycle. If transfer A holds account 7 and waits for 9 while B holds 9 and waits for 7, neither can proceed. I’d capture the database deadlock report, correlate both transactions and impose one lock order across every transfer path. Retry a confirmed victim from a new transaction with a fresh context.

> [!example]- Reasoning and worked example
>
> ~~~java
> long low = Math.min(sourceId, targetId);
> long high = Math.max(sourceId, targetId);
> if (low == high) throw new IllegalArgumentException("Same account");
> var first = em.find(Account.class, low, LockModeType.PESSIMISTIC_WRITE);
> var second = em.find(Account.class, high, LockModeType.PESSIMISTIC_WRITE);
> ~~~
>
> Both 7 → 9 and 9 → 7 now request account 7 first. The second transaction waits before owning account 9, breaking this particular cycle. Preserve transfer direction separately from lock order. After acquiring both rows, verify existence, ownership and funds. Record a unique transfer ID with the ledger changes. On a retryable deadlock roll back the whole attempt, apply bounded jitter and read current balances again.

> [!question]- Interviewer follow-ups
>
> **How is a lock timeout different?** A long wait can time out without any cycle. Inspect database diagnostics before classifying the failure.
>
> **Why not retry only the debit statement?** The transaction may already be aborted and its earlier observations invalid. Repeat the entire business decision.
>
> **Does ordering two account locks eliminate every deadlock?** No. Other tables, foreign keys and inconsistent code paths can introduce additional cycles.

> [!hint]- Quick revision
>
> Draw the wait cycle, order resource acquisition and replay only a complete safe transaction.
>
> **Search terms** · deadlock, lock order, pessimistic write, retry
>
> [Reference](https://www.postgresql.org/docs/current/explicit-locking.html)
>
> [Related question JPA-038](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-038>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-042

What does a read-only transaction change for Hibernate? Is it a reliable way to forbid writes?

*Rank 47 · Transactions and concurrency · Explain · Medium*

> [!success]- Interview answer
>
> Spring’s readOnly transaction setting is a hint that can influence the provider, JDBC connection and database. With Hibernate, Spring can reduce automatic flushing and dirty checking for reads. Enforcement depends on the actual integration. I’d use database privileges or an enforced read-only connection policy when writes must be forbidden.

> [!example]- Reasoning and worked example
>
> ~~~java
> var session = em.unwrap(org.hibernate.Session.class);
> session.setDefaultReadOnly(true);
> var p = em.find(Purchase.class, 1L);
> p.status = "ignored";
> em.flush();
> ~~~
>
> This isolates a Hibernate setting inside a writable H2 transaction. The newly loaded purchase is read-only and its ordinary status edit produces no UPDATE. An explicit bulk update in that same transaction can still modify a row. That demonstrates the difference between skipping tracked changes and denying database writes. Verify Spring transaction settings and the real database role separately.

> [!question]- Interviewer follow-ups
>
> **What if the entity was loaded before changing the default?** The default affects future loads. Inspect the existing entity’s read-only state explicitly.
>
> **Does joining an existing transaction guarantee a new read-only boundary?** No. The outer transaction can determine the effective settings.
>
> **How would you test enforcement?** Use the deployed reader role against an isolated database and verify a direct write is rejected.

> [!hint]- Quick revision
>
> Separate transaction hints, entity tracking and database authorization.
>
> **Search terms** · readOnly, Hibernate Session, dirty checking, permissions
>
> [Reference](https://docs.spring.io/spring-data/jpa/reference/jpa/transactions.html)
>
> [Related question JPA-004](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-004>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)
