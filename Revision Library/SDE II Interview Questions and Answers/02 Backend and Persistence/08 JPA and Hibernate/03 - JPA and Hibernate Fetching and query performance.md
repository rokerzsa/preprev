# JPA and Hibernate · Fetching and query performance

[JPA and Hibernate interview index](<00 - JPA and Hibernate Interview Index.md>)

[Rank 1 · JPA-017](#jpa-017) · [Rank 7 · JPA-018](#jpa-018) · [Rank 11 · JPA-019](#jpa-019) · [Rank 20 · JPA-020](#jpa-020) · [Rank 28 · JPA-021](#jpa-021) · [Rank 36 · JPA-022](#jpa-022)

## JPA-017

An order list starts issuing one query per order when the mapper reads line items. How do you prove N+1, fix it and check that empty orders survive?

*Rank 1 · Fetching and query performance · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d measure the entire read including the mapper in a fresh persistence context. N+1 means the initial query loads the parents and each lazy collection access can trigger another select. If this bounded result needs every line, I’d fetch the collection with a left join and verify both the statement count and the returned orders.

> [!example]- Reasoning and worked example
>
> ~~~java
> var orders = em.createQuery("""
>     select p from Purchase p
>     left join fetch p.lines
>     order by p.id
>     """, Purchase.class).getResultList();
> var sizes = orders.stream().map(p -> p.lines.size()).toList();
> ~~~
>
> Seed three orders with zero, one and two lines. Clear the SQL recorder after setup and use a new EntityManager for each variant. Without the join the fixture records one parent select and three collection selects. With the left fetch join it records one statement and sizes [0, 1, 2]. An inner fetch join also records one statement but returns [1, 2]. Hibernate 7 removes duplicate root entities from a fetch-join result. The database still transfers repeated parent columns.

> [!question]- Interviewer follow-ups
>
> **Why can a one-order test hide the problem?** Two statements look inexpensive. Grow the parent count and inspect how the number of selects scales.
>
> **Would you always join every collection?** No. Wide rows and multiplied child combinations can dominate cost. Measure row volume and consider separate queries.
>
> **What changes if the API is paginated?** Apply the limit to ordered parent IDs and load their details separately.

> [!hint]- Quick revision
>
> Count through mapping. Check missing parents and multiplied rows alongside SQL count.
>
> **Search terms** · N+1, join fetch, StatementInspector, empty collections
>
> [Reference](https://docs.hibernate.org/orm/7.2/userguide/html_single/Hibernate_User_Guide.html)
>
> [SQL lesson · Fetching a complete page of orders](<../../../SQL and PostgreSQL Engineering/18 Spring Boot and Hibernate/18.03 - SQL and PostgreSQL Engineering - Fetching a complete page of orders.md>)
>
> [Related question JPA-031](<05 - JPA and Hibernate Pagination and read models.md#jpa-031>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-018

Does EAGER guarantee a join? How do LAZY and EAGER defaults differ across relationships and how do you select a fetch plan?

*Rank 7 · Fetching and query performance · Compare · Easy*

> [!success]- Interview answer
>
> EAGER requires the association to be available when the provider returns the loaded entity. It leaves the SQL strategy to the provider. LAZY permits deferred loading as a hint. In Jakarta Persistence 3.2, many-to-one and one-to-one default to eager, while one-to-many and many-to-many default to lazy. I’d choose an explicit plan for each read.

> [!example]- Reasoning and worked example
>
> ~~~java
> @OneToMany(mappedBy = "purchase")
> List<Line> lines = new ArrayList<>();
>
> // On Line
> @ManyToOne(fetch = FetchType.LAZY)
> @JoinColumn(name = "purchase_id")
> Purchase purchase;
> ~~~
>
> A status-only query can read three orders without touching any lines. If a mapper later traverses each collection in a fresh context with no batch fetching, the fixture records three more selects. A left fetch join supplies the detail view in one query. Changing an association to eager globally can add work to the status path and still allow secondary selects.

> [!question]- Interviewer follow-ups
>
> **How would you check whether the collection is already loaded?** Inspect PersistenceUnitUtil.isLoaded for the attribute before touching it, then inspect SQL.
>
> **Does a plain join initialize the mapped collection?** A join used for filtering does not by itself request fetching the relationship.
>
> **When would you use a projection?** When the response needs selected columns or an aggregate and has no reason to manage the full entity graph.

> [!hint]- Quick revision
>
> Fetch timing is a contract. Join, secondary select and batching are execution choices.
>
> **Search terms** · LAZY, EAGER, fetch plan, association defaults
>
> [Reference](https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2)
>
> [Related question JPA-017](<03 - JPA and Hibernate Fetching and query performance.md#jpa-017>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-019

Why does a lazy collection fail during JSON serialization after a service returns? What would you change before enabling Open Session in View?

*Rank 11 · Fetching and query performance · Debug · Medium*

> [!success]- Interview answer
>
> The serializer is the first code to traverse an uninitialized collection. Once its Hibernate session closes, the detached collection has no way to fetch its rows. I’d decide what the endpoint promises, load those fields within the service and return a representation that needs no further database access.

> [!example]- Reasoning and worked example
>
> ~~~java
> record Detail(Long id, List<Long> lines) {}
>
> var p = em.createQuery("""
>     select p from Purchase p left join fetch p.lines
>     where p.id = :id
>     """, Purchase.class).setParameter("id", 2L).getSingleResult();
> return new Detail(p.id, p.lines.stream().map(l -> l.id).toList());
> ~~~
>
> Load purchase 2 with a plain find, close the EntityManager and access lines.size(). The fixture throws LazyInitializationException. Fetch the lines before closing and copy their IDs into Detail. The resulting DTO still contains line 20 after close. An entity graph produced the same result in one SQL statement in the fixture. Assert the response after the transaction ends so a test transaction cannot mask the problem.

> [!question]- Interviewer follow-ups
>
> **Why hesitate to enable Open Session in View?** Serialization can issue hidden queries after the service transaction and observe a different database state.
>
> **Does a DTO alone fix this?** No. A mapper that touches an unloaded collection too late still fails. Control when the data is read.
>
> **What if only a line count is needed?** Select a grouped count with a left join so orders with zero lines remain visible.

> [!hint]- Quick revision
>
> Find the first lazy access and move the required read inside the service boundary.
>
> **Search terms** · LazyInitializationException, OSIV, detached collection, serialization
>
> [Reference](https://docs.hibernate.org/orm/7.2/userguide/html_single/Hibernate_User_Guide.html)
>
> [Related question JPA-020](<03 - JPA and Hibernate Fetching and query performance.md#jpa-020>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-020

How would you use an entity graph instead of a fetch join? Compare fetchgraph and loadgraph when another relationship is eager.

*Rank 20 · Fetching and query performance · Design · Medium*

> [!success]- Interview answer
>
> An entity graph names attributes needed for a use case without putting a fetch join into the query text. With fetchgraph, specified attributes are treated as eager and unspecified ones as lazy for the graph. With loadgraph, specified attributes are eager and the rest keep their mapping defaults. Providers may still fetch extra state.

> [!example]- Reasoning and worked example
>
> ~~~java
> var graph = em.createEntityGraph(Purchase.class);
> graph.addAttributeNodes("lines");
> var order = em.find(Purchase.class, 2L,
>     Map.of("jakarta.persistence.fetchgraph", graph));
> boolean loaded = em.getEntityManagerFactory()
>     .getPersistenceUnitUtil().isLoaded(order, "lines");
> ~~~
>
> In two fresh contexts the fixture tries fetchgraph and loadgraph separately. Both load line 20 for order 2 in one statement. Now imagine an additional eager customer association omitted from the graph. Loadgraph preserves its eager requirement. Fetchgraph relaxes it, but does not guarantee the customer is absent. Inspect attribute state before calling getters and count SQL across the mapper.

> [!question]- Interviewer follow-ups
>
> **Does the graph require a single SQL join?** No. The provider decides how to fulfill the requested fetch plan.
>
> **How would you fetch each line’s product too?** Add a subgraph for lines and include product in that subgraph.
>
> **Will a graph automatically solve collection pagination?** No. Check the SQL strategy and page parent IDs separately when needed.

> [!hint]- Quick revision
>
> A graph specifies required state. The provider chooses SQL. Check unlisted attributes and statement counts.
>
> **Search terms** · entity graph, fetchgraph, loadgraph, subgraph
>
> [Reference](https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2)
>
> [Related question JPA-019](<03 - JPA and Hibernate Fetching and query performance.md#jpa-019>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-021

Fetching lines and payments together causes MultipleBagFetchException or a huge result. Why can changing List to Set leave the main problem intact?

*Rank 28 · Fetching and query performance · Diagnose · Hard*

> [!success]- Interview answer
>
> Two unordered bags have no reliable row position to distinguish repeated collection elements from repetitions introduced by a join. Hibernate can reject fetching both together. Changing a collection to Set changes its semantics and may avoid that exception, but the database can still produce the same Cartesian multiplication.

> [!example]- Reasoning and worked example
>
> ~~~java
> var p = em.createQuery(
>     "select p from Purchase p left join fetch p.lines where p.id=3",
>     Purchase.class).getSingleResult();
> var again = em.createQuery(
>     "select p from Purchase p left join fetch p.payments where p.id=3",
>     Purchase.class).getSingleResult();
> ~~~
>
> Purchase 3 has two lines and three payments. A simultaneous join would produce six row combinations. The fixture rejects the two-bag fetch with MultipleBagFetchException wrapped in IllegalArgumentException. Split the reads in one persistence context. The queries return the same managed purchase, with both lines and all three payments available in two statements. At 100 lines and 50 payments, compare 5,000 joined combinations with roughly 150 rows across two reads.

> [!question]- Interviewer follow-ups
>
> **Why not add DISTINCT?** Rows with different child columns remain distinct at the database even when the parent repeats.
>
> **When is a Set right?** When the domain really requires uniqueness and element equality is stable.
>
> **How do I avoid two statements per order?** Load the parent ID page first, then fetch each collection for the entire ID set.

> [!hint]- Quick revision
>
> Count combinations before choosing a collection type. Split reads within one context.
>
> **Search terms** · MultipleBagFetchException, Cartesian product, bag, Set
>
> [Reference](https://docs.hibernate.org/orm/7.2/userguide/html_single/Hibernate_User_Guide.html)
>
> [Related question JPA-031](<05 - JPA and Hibernate Pagination and read models.md#jpa-031>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-022

When would Hibernate batch fetching or subselect fetching be preferable to a collection fetch join?

*Rank 36 · Fetching and query performance · Compare · Hard*

> [!success]- Interview answer
>
> Batch fetching groups lazy loads for several eligible owners into a secondary query. Subselect fetching can use the earlier parent query to initialize collections for that result group. I’d consider either when joining would repeat wide parent columns or interfere with a parent page. The choice depends on how much of the collection data the caller will actually use.

> [!example]- Reasoning and worked example
>
> ~~~java
> var session = em.unwrap(org.hibernate.Session.class);
> session.setFetchBatchSize(2);
> var rows = em.createQuery(
>     "select p from Purchase p order by p.id", Purchase.class)
>     .getResultList();
> var sizes = rows.stream().map(p -> p.lines.size()).toList();
> ~~~
>
> In fresh contexts with three parents the observed sizes are [0, 1, 2]. Default lazy traversal takes four statements. A fetch batch of two takes three, one parent read and two collection reads. With batching disabled and session.setSubselectFetchingEnabled(true), traversing those same collections takes two statements. A left fetch join takes one but repeats parent data. These counts describe this fixture, not a provider guarantee.

> [!question]- Interviewer follow-ups
>
> **Why might subselect fetching be wasteful?** Touching one collection can load collections for many other owners.
>
> **Is this the same as JDBC write batching?** No. This groups reads of associations. JDBC batching groups compatible statement executions.
>
> **What affects the actual batch count?** Which uninitialized collections coexist in the context, access order, cache state and provider limits.

> [!hint]- Quick revision
>
> Compare loaded rows and actual traversal as well as statement count.
>
> **Search terms** · batch fetching, subselect, fetch batch size, secondary select
>
> [Reference](https://docs.hibernate.org/orm/7.2/userguide/html_single/Hibernate_User_Guide.html)
>
> [Related question JPA-017](<03 - JPA and Hibernate Fetching and query performance.md#jpa-017>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)
