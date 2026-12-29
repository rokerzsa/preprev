# Spring Boot · Proxies and transactions

[Spring Boot interview index](<00 - Spring Boot Interview Index.md>)

[Rank 1 · SPRING-014](#spring-014) · [Rank 7 · SPRING-017](#spring-017) · [Rank 10 · SPRING-018](#spring-018) · [Rank 16 · SPRING-019](#spring-019) · [Rank 21 · SPRING-020](#spring-020) · [Rank 34 · SPRING-021](#spring-021) · [Rank 42 · SPRING-022](#spring-022)

## SPRING-014

A controller calls an unannotated checkout method. It calls this.saveOrder(), marked @Transactional, then throws IllegalStateException. With no outer transaction, why might a repository save survive? How would you make checkout atomic?

*Rank 1 · Proxies and transactions · Trace · Hard*

> [!success]- Interview answer
>
> I would trace the actual calls. In default proxy mode the call through this bypasses transaction advice. If the separate repository bean opens a REQUIRED transaction for save, it can commit when save returns. The later exception has no active transaction to roll back. I put the transaction around the public checkout operation invoked through the Spring bean so all local writes participate together.

> [!example]- Reasoning and worked example
>
> ~~~java
> static class Checkout {
>     private final Orders orders;
>     Checkout(Orders orders) { this.orders = orders; }
>     @Transactional public void saveOrder() { orders.save(); }
>     public void checkout() {
>         this.saveOrder();
>         throw new IllegalStateException("no stock");
>     }
>     @Transactional public void atomicCheckout() { checkout(); }
> }
> ~~~
>
> Assume Orders is a separate proxied bean whose transactional save inserts one order. Call checkout through the container and count rows after catching the exception outside the bean. One row remains. Empty the table and call atomicCheckout through the proxy. The repository joins that outer transaction. The unchecked failure escapes the outer method and zero rows remain. Both outcomes were reproduced with Spring JDBC and H2 using a test without an enclosing transaction.

> [!question]- Interviewer follow-ups
>
> **Would moving saveOrder into another bean alone fix this?** Its transaction could still finish before the stock failure. The boundary must include the failing step.
>
> **What if checkout already runs in a transaction?** Self-invocation still skips the inner advice, but the existing thread-bound transaction remains available to the repository.
>
> **Could this undo a payment over HTTP?** An ordinary local JDBC transaction cannot reverse a remote charge. Design a separate recovery or compensation flow.

> [!hint]- Quick revision
>
> Mark proxy crossings, mark commit points, then place the failure on that timeline.
>
> **Search terms** · transaction proxy, self-invocation, rollback, checkout, REQUIRED
>
> [Reference](https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/annotations.html)
>
> [Related question SPRING-002](<01 - Spring Boot Container and dependency injection.md#spring-002>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-017

A proxied checkout writes an order then fails. Compare an escaping checked exception, an escaping runtime exception and a caught runtime exception under default rollback rules.

*Rank 7 · Proxies and transactions · Trace · Medium*

> [!success]- Interview answer
>
> The interceptor sees how the method exits. By default an escaping RuntimeException or Error triggers rollback. A checked exception normally permits commit. Catching a local runtime failure and returning normally also permits commit unless the transaction is already rollback-only.

> [!example]- Reasoning and worked example
>
> ~~~java
> @Transactional
> public void checked() throws IOException {
>     orders.save();
>     throw new IOException();
> }
> ~~~
>
> Start each call through the proxy with an empty table. The repository joins checkout. The checked version leaves one row even though the caller sees an exception. Replace IOException with IllegalStateException and zero remain. Catch that local exception inside checkout and one remains. Move the throw into another proxied REQUIRED method and its interceptor may already have marked the shared transaction rollback-only before checkout catches it.

> [!question]- Interviewer follow-ups
>
> **How do you roll back the checked case?** Declare @Transactional(rollbackFor = IOException.class) and let it escape.
>
> **Why might a successful return turn into UnexpectedRollbackException?** The outer boundary attempted to commit a transaction marked rollback-only by a participant.
>
> **How would you test this?** Call the proxied service outside a test transaction and count committed rows after each call.

> [!hint]- Quick revision
>
> Ask what crossed each proxy and whether a participant already vetoed commit.
>
> **Search terms** · checked exception, rollbackFor, rollback-only
>
> [Reference](https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/rolling-back.html)
>
> [SQL lesson · Transaction boundaries and checked exceptions](<../../../SQL and PostgreSQL Engineering/22 Spring Persistence Engineering/22.02 - SQL and PostgreSQL Engineering - Transaction boundaries and checked exceptions.md>)
>
> [Related question SPRING-014](<03 - Spring Boot Proxies and transactions.md#spring-014>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-018

An order and its audit record use REQUIRED, REQUIRES_NEW or NESTED. Which writes can survive an outer rollback and what resources do they need?

*Rank 10 · Proxies and transactions · Compare · Hard*

> [!success]- Interview answer
>
> REQUIRED joins the existing transaction. REQUIRES_NEW suspends it and starts an independent transaction. NESTED usually means a savepoint in the current JDBC transaction when supported. Only a separately committed transaction can keep the audit row through an outer rollback.

> [!example]- Reasoning and worked example
>
> ~~~java
> @Transactional(propagation = Propagation.REQUIRES_NEW)
> public void recordAttempt(long attemptId) {
>     jdbc.update("insert into audit values (?)", attemptId);
> }
> ~~~
>
> Checkout inserts order 1, calls a separate proxied audit service, then throws. Assume audit uses an independent attempt ID and has no foreign key to the pending order. With REQUIRED both tables end empty. With REQUIRES_NEW the audit commits first and one audit row survives. With NESTED the savepoint cannot protect a write from full rollback. Its value appears in the reverse case. Roll back a failed audit to the savepoint, catch the failure outside the nested proxy and the order can still commit.

> [!question]- Interviewer follow-ups
>
> **What can exhaust the pool?** Outer calls hold connections while each inner independent write needs another. Bound concurrency and size for simultaneous demand.
>
> **Why avoid a foreign key to the pending order?** The inner connection may block or fail checking an uncommitted parent.
>
> **Is NESTED portable to every persistence setup?** No. Verify transaction manager and driver savepoint support and the persistence context behavior.

> [!hint]- Quick revision
>
> Independent commit survives outer failure. Savepoints isolate inner failure only.
>
> **Search terms** · propagation, savepoint, connection pool, REQUIRES_NEW
>
> [Reference](https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/tx-propagation.html)
>
> [Related question SPRING-017](<03 - Spring Boot Proxies and transactions.md#spring-017>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-019

How does a Spring AOP proxy wrap a method call? Compare interface and subclass proxies when a method is final or private.

*Rank 16 · Proxies and transactions · Explain · Medium*

> [!success]- Interview answer
>
> The injected reference may be a proxy. An external call enters its interceptor chain. Each applicable interceptor can run work before or after the next step, handle a failure or skip the target entirely. A JDK proxy implements interfaces. A class proxy subclasses the target and relies on overridable methods.

> [!example]- Reasoning and worked example
>
> ~~~java
> interface Prices { int quote(); }
> class Catalog implements Prices {
>     public final int quote() { return base(); }
>     private int base() { return 100; }
> }
> ~~~
>
> Put a counting interceptor on quote. Call through a JDK proxy typed as Prices. The counter increments before dispatch to the final implementation because the proxy receives the interface call. Repeat with a subclass proxy. It cannot override quote, so that call escapes interception. Neither approach independently intercepts private base. Keep advised class methods overridable and call them through the managed reference.

> [!question]- Interviewer follow-ups
>
> **Does a final class rule out all proxying?** It rules out subclassing. A suitable interface can still be proxied.
>
> **What happens if around advice never proceeds?** The target is skipped, as on a cache hit.
>
> **How can you check the actual proxy?** Inspect the injected reference with AopUtils.isJdkDynamicProxy and isCglibProxy.

> [!hint]- Quick revision
>
> Find the receiver and determine whether the proxy can intercept that method.
>
> **Search terms** · AOP, final method, JDK proxy, CGLIB
>
> [Reference](https://docs.spring.io/spring-framework/reference/core/aop/proxying.html)
>
> [Related question SPRING-014](<03 - Spring Boot Proxies and transactions.md#spring-014>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-020

An inner REQUIRED service throws a runtime exception and the outer service catches it. Why can the caller still receive UnexpectedRollbackException?

*Rank 21 · Proxies and transactions · Debug · Hard*

> [!success]- Interview answer
>
> REQUIRED creates a logical boundary for each intercepted method, but the two methods share one physical transaction. When a runtime failure crosses the inner proxy, the transaction manager normally marks that transaction rollback-only. Catching the exception changes the Java control flow. It cannot clear the marker.

> [!example]- Reasoning and worked example
>
> ~~~java
> @Transactional public String attempt() {
>     try { orders.failAfterSave(); }
>     catch (IllegalStateException ex) { return "declined"; }
>     return "accepted";
> }
> ~~~
>
> Start with an empty table. The separate orders bean inserts row 1 and throws IllegalStateException from a REQUIRED method. The catch block selects declined. Before the caller receives that value the outer interceptor attempts commit, rolls back the insert and throws UnexpectedRollbackException. Assert the exception outside the proxy and count zero rows. To return a business outcome, let the original failure escape and translate it outside the transaction.

> [!question]- Interviewer follow-ups
>
> **What if the throw is local?** A caught local exception may never cross an interceptor. Without another rollback marker the write can commit.
>
> **Can I save a failure audit in the catch?** A write joining the doomed transaction is lost. Use a genuinely independent transaction if the audit must survive.
>
> **How would you debug a late rollback?** Find the first failure crossing a participating method, including exceptions later caught by the caller.

> [!hint]- Quick revision
>
> An inner participant can veto commit. A normal method return still passes through the outer interceptor.
>
> **Search terms** · UnexpectedRollbackException, REQUIRED, rollback-only
>
> [Reference](https://docs.spring.io/spring-framework/reference/data-access/transaction/declarative/tx-propagation.html)
>
> [Related question SPRING-017](<03 - Spring Boot Proxies and transactions.md#spring-017>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-021

Two checkouts read the same available stock and both reserve the last item. Why might @Transactional alone be insufficient?

*Rank 34 · Proxies and transactions · Choose · Hard*

> [!success]- Interview answer
>
> Atomicity ensures the steps in each transaction succeed or fail together. At common isolation levels two transactions can still read one available item and independently decide to sell it. I’d make the database check availability as part of the write and only create a reservation for the winner.

> [!example]- Reasoning and worked example
>
> ~~~java
> int changed = jdbc.update(
>     "update stock set available = available - 1 where sku = ? and available > 0",
>     sku);
> if (changed != 1) throw new SoldOutException();
> ~~~
>
> Assume a unique SKU and a database that rechecks the predicate after waiting for a conflicting row update at READ COMMITTED. A updates 1 to 0 and holds the lock. B waits. A commits, B matches zero rows and returns sold out. If A rolls back instead, B can succeed. Keep reservation creation in the same transaction and enforce a nonnegative constraint as a backstop.

> [!question]- Interviewer follow-ups
>
> **What if the database reports a serialization failure?** Roll back and retry the entire decision within a bounded policy.
>
> **Would a JVM lock suffice?** Other replicas and writers bypass it. Coordinate at the shared data boundary.
>
> **What about retrying a successful purchase?** A guarded count prevents overselling but cannot identify duplicate commands. Use a unique request key.

> [!hint]- Quick revision
>
> Put the invariant in the write and check the affected count before promising stock.
>
> **Search terms** · lost update, isolation, guarded update, overselling
>
> [Reference](https://docs.spring.io/spring-framework/reference/data-access/transaction/strategies.html)
>
> [SQL lesson · Reserving the Last Unit](<../../../SQL and PostgreSQL Engineering/01 Building Correct Databases/01.09 - SQL and PostgreSQL Engineering - Reserving the Last Unit.md>)
>
> [Related question SPRING-018](<03 - Spring Boot Proxies and transactions.md#spring-018>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-022

An email must only be requested after an order commits. When is @TransactionalEventListener sufficient and what failure window remains?

*Rank 42 · Proxies and transactions · Design · Hard*

> [!success]- Interview answer
>
> Publish an order event inside the write transaction. A transactional listener in the default AFTER_COMMIT phase runs after successful commit and skips a rollback. That is useful for best-effort local work. For a required email request I’d insert an outbox row alongside the order and let a retryable relay deliver it.

> [!example]- Reasoning and worked example
>
> ~~~java
> @TransactionalEventListener(phase = TransactionPhase.AFTER_COMMIT)
> public void notify(OrderPlaced event) {
>     mail.request(event.orderId());
> }
> ~~~
>
> Order 42 commits and the process exits before notify runs. The order survives but an in-memory event is gone. With an outbox, restart finds the pending row. If the relay crashes after the provider accepts the request but before recording success, retry with a stable event ID and provider-side deduplication where supported.

> [!question]- Interviewer follow-ups
>
> **What if the event is published outside a transaction?** The listener normally skips it unless fallbackExecution is enabled.
>
> **Can a listener failure undo the order?** After commit the order is durable. Record and recover the notification failure separately.
>
> **Can I persist a status from the listener?** Use an independent transaction for new durable writes. The original commit has already happened.

> [!hint]- Quick revision
>
> After commit prevents premature delivery. A durable handoff closes the crash gap.
>
> **Search terms** · transactional event listener, AFTER_COMMIT, outbox
>
> [Reference](https://docs.spring.io/spring-framework/reference/data-access/transaction/event.html)
>
> [Related question SPRING-035](<06 - Spring Boot Async, caching and HTTP clients.md#spring-035>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)
