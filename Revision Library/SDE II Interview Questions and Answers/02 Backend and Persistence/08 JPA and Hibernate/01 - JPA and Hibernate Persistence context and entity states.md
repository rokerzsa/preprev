# JPA and Hibernate · Persistence context and entity states

[JPA and Hibernate interview index](<00 - JPA and Hibernate Interview Index.md>)

[Rank 2 · JPA-001](#jpa-001) · [Rank 3 · JPA-002](#jpa-002) · [Rank 4 · JPA-003](#jpa-003) · [Rank 5 · JPA-004](#jpa-004) · [Rank 14 · JPA-005](#jpa-005) · [Rank 24 · JPA-006](#jpa-006) · [Rank 38 · JPA-007](#jpa-007) · [Rank 44 · JPA-008](#jpa-008)

## JPA-001

Where do JDBC, ORM, Jakarta Persistence, Hibernate and Spring Data JPA fit when a repository loads an order?

*Rank 2 · Persistence context and entity states · Explain · Easy*

> [!success]- Interview answer
>
> JDBC is the API Java uses to communicate with a relational database through a driver. Object-relational mapping translates between rows and objects. Jakarta Persistence specifies the mapping and entity lifecycle contracts. Hibernate implements them. Spring Data JPA supplies repository implementations that delegate to the persistence API.

> [!example]- Reasoning and worked example
>
> ~~~java
> var repo = new SimpleJpaRepository<>(Purchase.class, em);
> Purchase p = repo.findById(2L).orElseThrow();
> Purchase again = em.find(Purchase.class, 2L);
> ~~~
>
> Use one open transaction and an initially empty persistence context. The simple repository delegates the lookup to EntityManager.find. Hibernate generates a parameterized select, JDBC binds ID 2 and the driver executes it. Hibernate materializes a managed Purchase. The second find returns the same Java reference. The fixture records one select. This is an explicit repository construction for a small test. Application code normally injects the repository.

> [!question]- Interviewer follow-ups
>
> **Are Hibernate and Jakarta Persistence interchangeable names?** No. The specification defines portable contracts. Hibernate supplies an implementation and additional features.
>
> **Does a repository eliminate SQL decisions?** No. Accessing lines can still trigger secondary selects. Inspect the SQL generated for the use case.
>
> **When would you reach for JDBC directly?** For a database-specific operation or a narrow high-volume read where explicit SQL and mapping simplify control.

> [!hint]- Quick revision
>
> Follow the call from repository to EntityManager to provider to driver. Locate who owns identity.
>
> **Search terms** · JDBC, ORM, Jakarta Persistence, Spring Data, Hibernate
>
> [Reference](https://docs.hibernate.org/orm/7.2/introduction/html_single/Hibernate_Introduction.html)
>
> [Related question JPA-017](<03 - JPA and Hibernate Fetching and query performance.md#jpa-017>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-002

Walk an order through new, managed, detached and removed states. Which changes will Hibernate write?

*Rank 3 · Persistence context and entity states · Trace · Easy*

> [!success]- Interview answer
>
> A new object has no persistence context tracking it. Persist makes it managed. While managed, changes can be synchronized on flush. Detach, clear or closing the context ends that tracking. Remove schedules deletion of a managed entity. A detached object can still contain data, but editing it alone has no database effect.

> [!example]- Reasoning and worked example
>
> ~~~java
> Purchase p = new Purchase(4);
> em.persist(p);
> em.flush();
> em.detach(p);
> p.status = "ignored";
> Purchase current = em.find(Purchase.class, 4L);
> em.remove(current);
> ~~~
>
> Inside one transaction using assigned ID 4, contains(p) changes from false to true on persist and back to false on detach. The flush has inserted the original status. The fresh find loads that original state. After remove, contains(current) is false even before the delete is sent. Commit and verify in another context that find returns null. The SQL trail can contain both an insert and a delete.

> [!question]- Interviewer follow-ups
>
> **Does having an ID prove an object is managed?** No. Even a brand-new instance can have an application-assigned ID.
>
> **Can I remove the detached argument?** Portable remove expects a managed instance for an existing row. Load it by ID before removing it.
>
> **What if I detach before flushing?** Pending edits may be lost. Synchronize first if those changes must participate in the transaction.

> [!hint]- Quick revision
>
> Track the Java instance, its context membership and the row separately.
>
> **Search terms** · entity lifecycle, transient, managed, detached, removed
>
> [Reference](https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2)
>
> [Related question JPA-003](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-003>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-003

When would you call persist versus merge? What happens if you keep changing the detached argument after merge?

*Rank 4 · Persistence context and entity states · Compare · Medium*

> [!success]- Interview answer
>
> I use persist for an entity I know is new. That instance becomes managed. Merge copies state into a managed instance and returns it. For a detached input the original stays detached, so subsequent edits must target the return value. Merge is a state-copy operation and does not promise one SQL update.

> [!example]- Reasoning and worked example
>
> ~~~java
> detached.status = "approved";
> Purchase managed = em.merge(detached);
> detached.status = "ignored";
> boolean trackingCopy = em.contains(managed);
> boolean trackingInput = em.contains(detached);
> ~~~
>
> Create and commit order 4, then close its EntityManager. In a second transaction run the fragment with the detached object. trackingCopy is true and trackingInput is false. A third context reads approved after commit. If the second assignment had targeted managed, the later value would have been eligible for dirty checking. Hibernate may first load the current row to obtain the managed target.

> [!question]- Interviewer follow-ups
>
> **What does merge do for a new object?** It can create a managed copy scheduled for insertion. Continue with the copy.
>
> **Why avoid merging a partial API payload?** Missing values may overwrite existing state. Load the managed record and apply only intended changes.
>
> **Will it recursively copy a whole graph?** Association semantics depend on cascade MERGE and loaded state. Do not assume every child is copied.

> [!hint]- Quick revision
>
> Persist tracks the input. For detached merge, continue with the returned object.
>
> **Search terms** · persist, merge, detached state, managed copy
>
> [Reference](https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2)
>
> [Related question JPA-004](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-004>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-004

A transactional service loads an entity and changes a field without calling save. Why can an UPDATE still appear and when would it not?

*Rank 5 · Persistence context and entity states · Debug · Easy*

> [!success]- Interview answer
>
> When Hibernate loads an entity into a normal writable persistence context it tracks changes to mapped state. At flush it can detect a difference using a snapshot or enhanced change tracking and schedule an update. If the transaction commits, the new value becomes durable without another repository save call.

> [!example]- Reasoning and worked example
>
> ~~~java
> var p = em.find(Purchase.class, 2L);
> p.status = "paid";
> em.flush();
> em.detach(p);
> p.status = "ignored";
> ~~~
>
> Assume an active transaction and an initial status of new. The fixture records an UPDATE at flush, including the version check. Detaching then changing status to ignored produces no second update. A new context after commit reads paid. Repeat with a detached object throughout and no merge. Its local edit is invisible to the persistence context.

> [!question]- Interviewer follow-ups
>
> **Does setting a field always issue SQL immediately?** No. Synchronization normally occurs at a flush point and an unchanged value may need no write.
>
> **What if the service only calls a repository read method without its own transaction?** Check the actual context lifetime. The repository transaction may have ended before the edit.
>
> **Will rollback undo the Java assignment?** Do not rely on it restoring the instance. Discard failed state and reload in a new transaction.

> [!hint]- Quick revision
>
> Ask whether the instance is managed, writable and flushed within a committing transaction.
>
> **Search terms** · dirty checking, snapshot, managed update, save
>
> [Reference](https://docs.hibernate.org/orm/7.2/userguide/html_single/Hibernate_User_Guide.html)
>
> [Related question JPA-036](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-036>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-005

Two find calls for one ID return the same object. Does a JPQL query for that ID still hit the database? What changes after clear?

*Rank 14 · Persistence context and entity states · Trace · Easy*

> [!success]- Interview answer
>
> The persistence context maintains a unique managed instance for an entity identity. A primary-key lookup can return that instance immediately. A normal uncached JPQL query still runs to discover matching rows. Hibernate resolves matching IDs to objects already managed in the context. Clear detaches everything and ends that identity reuse.

> [!example]- Reasoning and worked example
>
> ~~~java
> var first = em.find(Purchase.class, 1L);
> var second = em.find(Purchase.class, 1L);
> var queried = em.createQuery(
>     "select p from Purchase p where p.id = :id", Purchase.class)
>     .setParameter("id", 1L).getSingleResult();
> em.clear();
> var after = em.find(Purchase.class, 1L);
> ~~~
>
> With a fresh context, no shared cache and no pending writes, the test counts one SQL statement for the first two finds. JPQL raises the count to two, yet first, second and queried are the same reference. The find after clear raises the count to three and returns a different object with ID 1. Count statements and compare Java references separately.

> [!question]- Interviewer follow-ups
>
> **Does executing JPQL refresh every managed field?** No. The identity map can preserve the existing state. Use refresh deliberately when appropriate.
>
> **Can clearing discard work?** Yes. Flush edits you intend to keep before clearing the context.
>
> **Will a second EntityManager share the same object?** A separate persistence context manages its own instances even when it can reuse shared cache data.

> [!hint]- Quick revision
>
> A query can execute SQL and still return the same managed object.
>
> **Search terms** · first-level cache, identity map, find, JPQL, clear
>
> [Reference](https://docs.hibernate.org/orm/7.2/userguide/html_single/Hibernate_User_Guide.html)
>
> [Related question JPA-025](<04 - JPA and Hibernate Spring Data and query design.md#jpa-025>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-006

When would you use findById versus getReferenceById to assign an existing customer? When can a missing ID fail?

*Rank 24 · Persistence context and entity states · Compare · Easy*

> [!success]- Interview answer
>
> I’d use findById when I need the customer’s state or must report a missing customer immediately. If the ID is already trusted and I only need an association, getReferenceById can provide a reference without fetching customer columns. Missing-row detection may then happen on initialization or when the database checks the foreign key.

> [!example]- Reasoning and worked example
>
> ~~~java
> var customers = new SimpleJpaRepository<>(Customer.class, em);
> var purchase = new Purchase(4);
> purchase.customer = customers.getReferenceById(7L);
> em.persist(purchase);
> em.flush();
> ~~~
>
> Seed customer 7 and start a fresh context. The fixture records no SQL for the reference and one purchase insert at flush. For missing ID 999, findById returns an empty Optional. In another context, explicit Hibernate.initialize on a missing proxy raises Hibernate ObjectNotFoundException with this native bootstrap. Jakarta Persistence describes EntityNotFoundException for missing reference state. Verify the provider and exception translation boundary before mapping API errors.

> [!question]- Interviewer follow-ups
>
> **Is getReferenceById a guaranteed zero-query operation?** No. A provider can validate early and later property access can force loading.
>
> **Does constructing a reference check tenant ownership?** No. Enforce that through a scoped lookup or another trusted authorization check.
>
> **Can I use a proxy after closing the context?** Uninitialized state may fail to load. Return the required data while the context is open.

> [!hint]- Quick revision
>
> Choose immediate lookup or deferred reference based on when you must know the row exists.
>
> **Search terms** · findById, getReferenceById, proxy, missing row
>
> [Reference](https://docs.spring.io/spring-data/jpa/docs/current/api/org/springframework/data/jpa/repository/JpaRepository.html)
>
> [Related question JPA-019](<03 - JPA and Hibernate Fetching and query performance.md#jpa-019>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-007

A client sends a partial detached entity to merge and existing columns become null. How would you implement a safe update?

*Rank 38 · Persistence context and entity states · Debug · Medium*

> [!success]- Interview answer
>
> Merge copies persistent state from its argument. A null in a newly reconstructed entity can mean an explicit null to the provider even when the client omitted the field. I’d accept a narrow command, load the authorized managed order, compare the client version and apply only permitted fields that were actually supplied.

> [!example]- Reasoning and worked example
>
> ~~~java
> var p = purchases.findOwnedById(id, actor.tenantId(), actor.customerId())
>     .orElseThrow(MissingOrder::new);
> if (!Objects.equals(p.version, expectedVersion)) throw new StaleOrder();
> if (patch.hasStatus()) {
>     validateTransition(p.status, patch.status());
>     p.status = patch.status();
> }
> ~~~
>
> The fixture stores an order total of 42.00. A partial Purchase with the same ID and version supplies only a paid status. Merging it makes the managed total null before flush. In the update path shown, the repository scopes the lookup to the verified actor and returns a managed entity in the active transaction. The command changes only status. After commit a new context reads paid and 42.00.

> [!question]- Interviewer follow-ups
>
> **Why is a nullable DTO field sometimes insufficient?** It may collapse omitted and explicit null. Track presence separately if clearing is allowed.
>
> **Does @DynamicUpdate prevent this?** No. Once merge changes a tracked value to null the provider can treat it as a real change.
>
> **What if another writer commits after the explicit version comparison?** The version predicate on the eventual database update still protects the race.

> [!hint]- Quick revision
>
> Define a patch contract and mutate managed state deliberately. Treat absence separately from null.
>
> **Search terms** · partial update, merge, patch, optimistic version
>
> [Reference](https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2)
>
> [Related question JPA-003](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-003>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-008

Compare detach, clear and refresh when there are unsaved edits. Which changes are discarded and which objects stay managed?

*Rank 44 · Persistence context and entity states · Trace · Medium*

> [!success]- Interview answer
>
> Detach stops tracking one instance, with possible cascades. Clear detaches all managed entities in that context. Refresh keeps a managed instance but reloads its persistent state, overwriting local changes. None of these operations substitutes for rolling back SQL that has already executed.

> [!example]- Reasoning and worked example
>
> ~~~java
> var a = em.find(Purchase.class, 1L);
> var b = em.find(Purchase.class, 2L);
> a.status = "draft";
> b.status = "review";
> em.detach(a);
> em.refresh(b);
> b.status = "ready";
> em.clear();
> ~~~
>
> Start with two unrelated purchases whose stored statuses are new. Without an intervening flush, detach leaves a as a detached Java object saying draft. Refresh keeps b managed and restores new. After the ready edit, clear detaches b too. Commit and reload in a fresh context. Both rows still say new. If ready had been flushed before clear, commit would preserve that write.

> [!question]- Interviewer follow-ups
>
> **Can refresh reattach a detached object?** Portable refresh requires a managed entity. Find the row in the current context first.
>
> **What happens to external references on clear?** They still refer to Java objects, but the persistence context no longer tracks them.
>
> **When could detach affect more than one entity?** When DETACH or ALL cascades along mapped relationships.

> [!hint]- Quick revision
>
> Detach one graph, clear the context or reload a managed object. Check whether flush already happened.
>
> **Search terms** · detach, clear, refresh, unsaved edits
>
> [Reference](https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2)
>
> [Related question JPA-040](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-040>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)
