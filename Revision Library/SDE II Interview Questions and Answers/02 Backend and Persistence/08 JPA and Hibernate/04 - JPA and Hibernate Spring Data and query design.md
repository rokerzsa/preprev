# JPA and Hibernate · Spring Data and query design

[JPA and Hibernate interview index](<00 - JPA and Hibernate Interview Index.md>)

[Rank 12 · JPA-023](#jpa-023) · [Rank 16 · JPA-024](#jpa-024) · [Rank 18 · JPA-025](#jpa-025) · [Rank 19 · JPA-026](#jpa-026) · [Rank 27 · JPA-027](#jpa-027) · [Rank 37 · JPA-028](#jpa-028) · [Rank 42 · JPA-029](#jpa-029) · [Rank 50 · JPA-030](#jpa-030)

## JPA-023

How does Spring Data save choose persist or merge? What changes for an assigned ID and a nullable version?

*Rank 12 · Spring Data and query design · Trace · Medium*

> [!success]- Interview answer
>
> Spring Data JPA asks its entity metadata whether an object is new. With default detection it first checks a nonprimitive version property when present. A null version indicates new. Otherwise, when there is no suitable version property, it checks whether the ID is null. A new entity goes to persist. The other path returns the result of merge.

> [!example]- Reasoning and worked example
>
> ~~~java
> var repo = new SimpleJpaRepository<>(Purchase.class, em);
> var p = new Purchase(4);  // assigned ID, nullable Long version
> Purchase saved = repo.save(p);
> boolean same = saved == p;
> ~~~
>
> In the fixture, version starts null and the assigned ID is 4. The result is the same object, with no select or insert at the save call. After flushing and closing, the version is populated. Saving that detached instance in another context returns a different managed object. A new Line with assigned ID 999 and no version also returns a different instance because it takes the merge path, even though the row did not exist.

> [!question]- Interviewer follow-ups
>
> **Does a non-null ID guarantee an UPDATE?** No. Detection selects the persistence operation. SQL also depends on actual row state and provider rules.
>
> **Why avoid a primitive version for newness?** Zero may be a valid initial version and cannot express an absent value.
>
> **How can an assigned-ID entity signal newness explicitly?** Implement Persistable.isNew with a transient flag switched off after persistence and loading. Test both lifecycle paths.

> [!hint]- Quick revision
>
> Check custom newness, nullable version and then ID. Keep the save return value.
>
> **Search terms** · SimpleJpaRepository, persist, merge, Persistable, assigned ID
>
> [Reference](https://docs.spring.io/spring-data/jpa/reference/jpa/entity-persistence.html)
>
> [Related question JPA-003](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-003>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-024

Choose between a derived repository method, JPQL and native SQL for a filtered order search. What does each query name and who validates it?

*Rank 16 · Spring Data and query design · Compare · Easy*

> [!success]- Interview answer
>
> I’d use a derived method for a short predicate whose name is easy to read. JPQL works well when I need explicit joins or projections over mapped attributes. I’d choose native SQL for a database feature or measured plan that justifies coupling to physical tables and the target engine.

> [!example]- Reasoning and worked example
>
> ~~~java
> interface Purchases extends JpaRepository<Purchase, Long> {
>     List<Purchase> findByStatusOrderByIdAsc(String status);
>
>     @Query("select p from Purchase p where p.status = :s order by p.id")
>     List<Purchase> byState(@Param("s") String state);
>
>     @Query(value = "select * from purchases where status = :s order by id",
>            nativeQuery = true)
>     List<Purchase> bySql(@Param("s") String state);
> }
> ~~~
>
> With three new purchases, all three calls should return IDs 1, 2 and 3 in order. Spring Data parses the derived property path. The provider checks JPQL against Purchase and its attributes. Native SQL names purchases and its columns. A renamed column with an updated mapping can leave the first two methods working while breaking the third. Execute the native query against the migrated target database.

> [!question]- Interviewer follow-ups
>
> **When do invalid queries fail?** Derived and declared JPQL problems often surface at repository initialization. Lazy bootstrap can defer detection. Database SQL errors may wait until execution.
>
> **How would you handle eight optional filters?** Compose predicates rather than maintaining a method for each combination.
>
> **Does JPQL avoid all dialect issues?** The provider generates SQL. Inspect the result and test any database-specific functions.

> [!hint]- Quick revision
>
> Method names target properties, JPQL targets the entity model and native SQL targets the schema.
>
> **Search terms** · derived query, Query, JPQL, nativeQuery
>
> [Reference](https://docs.spring.io/spring-data/jpa/reference/jpa/query-methods.html)
>
> [Related question JPA-032](<05 - JPA and Hibernate Pagination and read models.md#jpa-032>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-025

A bulk JPQL update succeeds but the next read in the same transaction shows the old status. Why and how do you fix it safely?

*Rank 18 · Spring Data and query design · Debug · Hard*

> [!success]- Interview answer
>
> Bulk JPQL changes matching rows directly. It does not walk the managed entities and rewrite their fields. A subsequent find can therefore return the same stale instance. I’d flush any pending work that must survive, execute the bulk operation, then clear and reload or refresh a known affected instance.

> [!example]- Reasoning and worked example
>
> ~~~java
> var before = em.find(Purchase.class, 1L);
> em.flush();
> int changed = em.createQuery("""
>     update Purchase p set p.status = 'paid', p.version = p.version + 1
>     where p.id = :id and p.status = 'new'
>     """).setParameter("id", 1L).executeUpdate();
> em.clear();
> var after = em.find(Purchase.class, 1L);
> ~~~
>
> One row changes. In the fixture a find inserted just before clear still returns new. After clear the fresh lookup returns paid. The original Java variable still refers to a detached object with old values. Manually advancing the version helps future versioned writers detect this change. Checking a specific expected version requires an additional predicate.

> [!question]- Interviewer follow-ups
>
> **What does @Modifying offer?** For a declared modifying query, flushAutomatically and clearAutomatically can request those steps. Consider the impact on all managed objects.
>
> **Will per-entity update callbacks run?** Bulk DML bypasses normal per-entity lifecycle processing. Arrange any auditing explicitly.
>
> **When would refresh be preferable?** When the affected set is small and detaching unrelated objects would disrupt the rest of the transaction.

> [!hint]- Quick revision
>
> Flush first, execute the bulk change, invalidate stale state and verify from a fresh read.
>
> **Search terms** · bulk JPQL, Modifying, stale entity, clearAutomatically
>
> [Reference](https://docs.spring.io/spring-data/jpa/reference/jpa/query-methods.html)
>
> [Related question JPA-005](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-005>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-026

When does saveAndFlush change observable behavior compared with save? Can it force only one entity to the database?

*Rank 19 · Spring Data and query design · Compare · Easy*

> [!success]- Interview answer
>
> save selects a persistence operation for the supplied entity. saveAndFlush additionally asks the EntityManager to synchronize pending work right away. A flush applies to the persistence context, so another dirty entity can also issue SQL or fail a constraint. An enclosing transaction can still roll everything back.

> [!example]- Reasoning and worked example
>
> ~~~java
> var repo = new SimpleJpaRepository<>(Purchase.class, em);
> var existing = em.find(Purchase.class, 1L);
> existing.status = "paid";
> repo.save(new Purchase(4));
> repo.saveAndFlush(new Purchase(5));
> ~~~
>
> Use one surrounding transaction and assigned IDs. Start the recorder after loading order 1. The first save produces no SQL in this fixture. The second call flushes two inserts and the earlier update. With an identity generator an insert might be necessary earlier to obtain the generated key. Avoid inferring a universal sequence from this example.

> [!question]- Interviewer follow-ups
>
> **Why request an early flush?** To surface immediate database checks at a known boundary or make writes visible to subsequent SQL inside that transaction.
>
> **Will a different transaction see the new row now?** Typically not at READ COMMITTED until commit.
>
> **Why avoid flushing inside every loop iteration?** Repeated synchronization adds work and can fragment JDBC batches.

> [!hint]- Quick revision
>
> Flush covers pending context state. Look for unrelated writes and check the real commit boundary.
>
> **Search terms** · saveAndFlush, save, write behind, constraint timing
>
> [Reference](https://docs.spring.io/spring-data/jpa/docs/current/api/org/springframework/data/jpa/repository/JpaRepository.html)
>
> [Related question JPA-036](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-036>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-027

Build a search with optional customer, date and status filters. How would Specifications or Criteria avoid a repository method for every combination?

*Rank 27 · Spring Data and query design · Code · Medium*

> [!success]- Interview answer
>
> I’d build one predicate for each supplied filter and combine the active predicates with AND. A Spring Data Specification can package reusable criteria, while direct Criteria is convenient for a custom projection. Keep mandatory tenant restrictions independent of optional search filters.

> [!example]- Reasoning and worked example
>
> ~~~java
> var cb = em.getCriteriaBuilder();
> var query = cb.createQuery(Long.class);
> var p = query.from(Purchase.class);
> var terms = new ArrayList<jakarta.persistence.criteria.Predicate>();
> if (customer != null) terms.add(cb.equal(p.get("customer").get("id"), customer));
> if (since != null) terms.add(cb.greaterThanOrEqualTo(p.get("created"), since));
> if (status != null) terms.add(cb.equal(p.get("status"), status));
> query.select(p.get("id")).where(terms.toArray(jakarta.persistence.criteria.Predicate[]::new))
>     .orderBy(cb.asc(p.get("id")));
> return em.createQuery(query).getResultList();
> ~~~
>
> In the single-tenant fixture only purchase 2 belongs to customer 7 and is paid on January 2. Omitting all filters returns [1, 2, 3]. Combining customer 7, January 2 inclusive and paid returns [2]. Advancing the lower bound a day returns nothing. Filtering only by new retains orders 1 and 3, which have no customer. An unconditional inner join would have lost them.

> [!question]- Interviewer follow-ups
>
> **How would you support searching for an explicitly missing customer?** Represent that separately from an omitted filter and add an isNull predicate.
>
> **How can you catch renamed attributes earlier?** Prefer a generated static metamodel where available and exercise the actual query in integration tests.
>
> **What if a filter joins a collection?** Check whether the join duplicates parents. Consider EXISTS or separate count logic before paginating.

> [!hint]- Quick revision
>
> Add only supplied predicates and test the no-filter, boundary and missing-association cases.
>
> **Search terms** · CriteriaBuilder, Specification, optional filters, predicates
>
> [Reference](https://docs.spring.io/spring-data/jpa/reference/jpa/specifications.html)
>
> [Related question JPA-024](<04 - JPA and Hibernate Spring Data and query design.md#jpa-024>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-028

A JPQL join hides orders with no lines and duplicates others. How do join type, predicate placement and DISTINCT affect the result?

*Rank 37 · Spring Data and query design · Debug · Medium*

> [!success]- Interview answer
>
> An inner join emits one row per match and drops a parent with no child. A left join retains an unmatched parent with null child columns. An ON condition narrows which children match. A WHERE condition that rejects null child values can remove the preserved parent again. DISTINCT operates on the selected values.

> [!example]- Reasoning and worked example
>
> ~~~java
> var ids = em.createQuery("""
>     select p.id from Purchase p
>     left join p.lines l on l.id = 30
>     order by p.id
>     """, Long.class).getResultList();
> ~~~
>
> Order 1 has no lines, 2 has line 20 and 3 has 30 and 31. Selecting parent IDs with an unfiltered inner join yields [2, 3, 3]. The shown left join yields [1, 2, 3]. Move l.id = 30 to WHERE and only [3] remains. An unfiltered left join selecting distinct parent IDs returns [1, 2, 3]. Use scalar IDs to make row multiplicity visible.

> [!question]- Interviewer follow-ups
>
> **Would DISTINCT on both parent ID and line ID give one row per order?** No. Different line IDs make the tuples distinct.
>
> **Does an ON restriction on a normal join mark the collection as fully loaded?** No. This query chooses scalar results. Treat fetching as a separate concern.
>
> **How would you ask only for orders having a matching child?** An EXISTS subquery expresses existence without multiplying the outer parent rows.

> [!hint]- Quick revision
>
> Predict matching pairs, then null extension, filtering and projection.
>
> **Search terms** · JPQL, left join, ON, WHERE, distinct
>
> [Reference](https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2)
>
> [Related question JPA-033](<05 - JPA and Hibernate Pagination and read models.md#jpa-033>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-029

How do you bind query values safely while letting callers choose a sort field and direction?

*Rank 42 · Spring Data and query design · Design · Medium*

> [!success]- Interview answer
>
> Bind user-supplied values as parameters. A column, attribute or sort direction is query structure, so I map public sort tokens to a small set of known expressions. Reject unsupported input and append a unique tie-breaker to keep pages stable.

> [!example]- Reasoning and worked example
>
> ~~~java
> String field = switch (sort) {
>     case "date" -> "p.created";
>     case "amount" -> "p.total";
>     default -> throw new IllegalArgumentException("Unknown sort");
> };
> String direction = switch (order) {
>     case "asc" -> " asc";
>     case "desc" -> " desc";
>     default -> throw new IllegalArgumentException("Unknown order");
> };
> return em.createQuery("select p from Purchase p where p.status = :status order by "
>     + field + direction + ", p.id asc", Purchase.class)
>     .setParameter("status", status).getResultList();
> ~~~
>
> For sort amount and order desc the query orders by p.total desc and p.id asc. Two paid orders with identical totals remain in ascending ID order. An unsupported field such as customerName fails before statement preparation. A status containing punctuation is supplied as one value. Check that the API converts invalid sort choices to a documented client error.

> [!question]- Interviewer follow-ups
>
> **Why not write ORDER BY :field?** A value parameter cannot select a mapped attribute as query syntax.
>
> **Could Criteria avoid query string assembly?** Yes. Map allowed tokens to typed paths and construct asc or desc expressions.
>
> **What else needs an explicit policy?** Null ordering, allowed sortable fields and a matching cursor definition when paginating.

> [!hint]- Quick revision
>
> Bind data and choose structure from trusted alternatives.
>
> **Search terms** · JPQL parameters, allowlist, dynamic sort, Criteria
>
> [Reference](https://docs.spring.io/spring-data/jpa/reference/jpa/query-methods.html)
>
> [Related question JPA-027](<04 - JPA and Hibernate Spring Data and query design.md#jpa-027>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-030

How would you implement created-at and updated-by auditing? Which writes can bypass entity callbacks and when is a history table required?

*Rank 50 · Spring Data and query design · Design · Medium*

> [!success]- Interview answer
>
> For current-row metadata I’d enable Spring Data auditing, register the auditing entity listener and supply a trusted AuditorAware for the current actor. Track creation time and the last modifier on the entity. Those columns show the latest state. To answer who changed what on each revision, persist separate history.

> [!example]- Reasoning and worked example
>
> ~~~java
> @EntityListeners(AuditingEntityListener.class)
> @Entity
> class Document {
>     @Id Long id;
>     @CreatedDate Instant createdAt;
>     @LastModifiedBy String updatedBy;
>     String title;
>     protected Document() {}
> }
> ~~~
>
> Enable auditing with @EnableJpaAuditing and configure a String auditor backed by verified identity. Insert as Ada, update the title as Ben and reload. The creation timestamp should stay fixed and updatedBy should become Ben. Run bulk JPQL changing the title again. It bypasses ordinary per-entity callbacks, so updatedBy can still say Ben. Decide whether bulk writers set metadata explicitly or history is captured at a shared database boundary.

> [!question]- Interviewer follow-ups
>
> **What actor should a scheduled job use?** Supply a recognizable service identity and record the job or request ID separately.
>
> **Does a last-modified column tell you the previous title?** No. Use an append-only revision record or suitable history mechanism with retention rules.
>
> **Would an ORM listener see direct SQL from another system?** No. Cover every writer or use database-level capture where complete history is required.

> [!hint]- Quick revision
>
> Separate current metadata from historical evidence and test callback bypass paths.
>
> **Search terms** · auditing, AuditorAware, CreatedDate, LastModifiedBy, callbacks
>
> [Reference](https://docs.spring.io/spring-data/jpa/reference/auditing.html)
>
> [Related question JPA-025](<04 - JPA and Hibernate Spring Data and query design.md#jpa-025>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)
