# JPA and Hibernate · Pagination and read models

[JPA and Hibernate interview index](<00 - JPA and Hibernate Interview Index.md>)

[Rank 10 · JPA-031](#jpa-031) · [Rank 17 · JPA-032](#jpa-032) · [Rank 23 · JPA-033](#jpa-033) · [Rank 32 · JPA-034](#jpa-034) · [Rank 46 · JPA-035](#jpa-035)

## JPA-031

How do you page orders with all their lines without splitting a collection or fetching every matching row into memory?

*Rank 10 · Pagination and read models · Design · Hard*

> [!success]- Interview answer
>
> I’d page a deterministic list of parent IDs first, then fetch all details for just those IDs with a left fetch join. An SQL limit on joined rows can cut a collection short. Hibernate may instead read the full joined result and paginate in memory. The two-step approach places the limit where one row represents one order.

> [!example]- Reasoning and worked example
>
> ~~~java
> var ids = em.createQuery(
>     "select p.id from Purchase p order by p.id desc", Long.class)
>     .setMaxResults(2).getResultList();
> if (ids.isEmpty()) return List.of();
> var rows = em.createQuery(
>     "select p from Purchase p left join fetch p.lines where p.id in :ids",
>     Purchase.class).setParameter("ids", ids).getResultList();
> var byId = new HashMap<Long, Purchase>();
> rows.forEach(p -> byId.put(p.id, p));
> return ids.stream().filter(byId::containsKey).map(byId::get).toList();
> ~~~
>
> Start with orders 3, 2 and 1 with two, one and zero lines. A joined-row limit of two could spend the entire page on order 3. The fixture loads IDs [3, 2], then complete line counts [2, 1] in exactly two statements. IN does not preserve input order, so rebuild the page using the ID list. This example allows a short page if a concurrent deletion removes a selected order. Enable hibernate.query.fail_on_pagination_over_collection_fetch to surface collection fetches that would paginate in memory.

> [!question]- Interviewer follow-ups
>
> **What if an order disappears between reads?** Define a consistency policy. Use an appropriate snapshot or handle missing IDs explicitly instead of returning null entries.
>
> **How would you sort by a nonunique timestamp?** Add the ID as a stable tie-breaker to both ordering and cursor.
>
> **Where does a total count come from?** Run a separate count of matching parents if the API requires it. The two statements here return page contents only.

> [!hint]- Quick revision
>
> Limit parents, fetch complete children and reconstruct parent order.
>
> **Search terms** · pagination, collection fetch, IN, two-step query
>
> [Reference](https://docs.hibernate.org/orm/7.2/userguide/html_single/Hibernate_User_Guide.html)
>
> [Related question JPA-017](<03 - JPA and Hibernate Fetching and query performance.md#jpa-017>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-032

An endpoint needs only order ID, customer name and total. How would you choose a DTO projection, interface projection or entity?

*Rank 17 · Pagination and read models · Code · Medium*

> [!success]- Interview answer
>
> For a stable read-only response I’d project directly into an immutable DTO. A closed interface projection is convenient for repository views with matching property names or aliases. I’d load a managed entity when the operation needs domain behavior or tracked changes. Inspect the generated SQL because a nested accessor can load more than the response needs.

> [!example]- Reasoning and worked example
>
> ~~~java
> // Summary.java in package library
> public record Summary(Long id, String customerName, BigDecimal total) {}
>
> // With a customer association and a mapped total on Purchase
> var views = em.createQuery("""
>     select new library.Summary(p.id, c.name, p.total)
>     from Purchase p left join p.customer c
>     order by p.id
>     """, Summary.class).getResultList();
> ~~~
>
> For order 7 with Ada and total 42.00, expect one Summary carrying those three values. If order 8 has no customer, the left join retains it with a null name. Inspect the select list for the three requested expressions and check that no line collection is traversed. For an interface projection, alias the expressions to id, customerName and total so the getters resolve correctly.

> [!question]- Interviewer follow-ups
>
> **Can editing a DTO trigger dirty checking?** Scalar values in this record are independent of any tracked entity. An explicit write is required.
>
> **What if the total comes from line items?** Use a grouped aggregate and handle empty orders and the numeric result type deliberately.
>
> **Why distinguish closed and open interface views?** An expression that reads arbitrary entity state can prevent the provider from limiting selected fields.

> [!hint]- Quick revision
>
> Choose the response shape first. Verify selected columns and whether tracked state is necessary.
>
> **Search terms** · DTO, projection, constructor expression, interface projection
>
> [Reference](https://docs.spring.io/spring-data/jpa/reference/repositories/projections.html)
>
> [Related question JPA-024](<04 - JPA and Hibernate Spring Data and query design.md#jpa-024>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-033

A listing only needs to know whether another page exists. What work can Slice avoid compared with Page and when can the count be wrong?

*Rank 23 · Pagination and read models · Compare · Medium*

> [!success]- Interview answer
>
> A Page exposes a total element count and page count. A Slice only needs to tell the caller whether another slice exists. Spring Data can fetch one extra result and omit the count query. I’d choose Slice for a next-button UI and Page when users genuinely need totals.

> [!example]- Reasoning and worked example
>
> ~~~java
> Slice<Purchase> findByStatusOrderByIdAsc(String status, Pageable page);
> Page<Purchase> findAllByStatusOrderByIdAsc(String status, Pageable page);
> ~~~
>
> Query three new purchases with PageRequest.of(0, 2). The Slice test records one SQL statement, exposes two items and reports hasNext true. The Page test records a content select and a count yielding three. A count joining all lines can count several rows per purchase and drop empty orders. Match the content filters and count distinct parent IDs when needed. Keep a stable ordering for either API.

> [!question]- Interviewer follow-ups
>
> **Does Page always execute two queries?** No. A partial page can sometimes establish the total without another statement.
>
> **Does Slice remove deep offset cost?** No. For deep scans use an indexed keyset cursor.
>
> **Can a correct count disagree with the page?** Concurrent writes between statements can change the population under READ COMMITTED.

> [!hint]- Quick revision
>
> If the UI only asks for more, fetch one extra. If it needs totals, count the right entity.
>
> **Search terms** · Page, Slice, Pageable, count query, hasNext
>
> [Reference](https://docs.spring.io/spring-data/commons/reference/repositories/query-methods-details.html)
>
> [Related question JPA-031](<05 - JPA and Hibernate Pagination and read models.md#jpa-031>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-034

Deep offset pagination is slow and new rows shift results. Design a cursor for descending creation time with ties.

*Rank 32 · Pagination and read models · Code · Hard*

> [!success]- Interview answer
>
> I’d sort by an immutable non-null creation value and a unique ID, both descending. The cursor carries both values from the last delivered row. The next query seeks strictly below that pair. I’d keep the same filters and check a matching composite index on the target database.

> [!example]- Reasoning and worked example
>
> ~~~java
> var next = em.createQuery("""
>     select p.id from Purchase p
>     where p.created < :day or (p.created = :day and p.id < :id)
>     order by p.created desc, p.id desc
>     """, Long.class)
>     .setParameter("day", lastDay).setParameter("id", lastId)
>     .setMaxResults(2).getResultList();
> ~~~
>
> Use a date column to make ties obvious. IDs 3, 2 and 1 all share January 2. Page one returns [3, 2]. Insert ID 4 on January 3. Offset two now returns [2, 1], repeating 2. Seeking below January 2 and ID 2 returns [1]. For a timestamp retain the database precision in the cursor. Dropping the tie-breaker would skip 1.

> [!question]- Interviewer follow-ups
>
> **Does the cursor give snapshot isolation?** No. Deleted rows and changes to sort keys can still change the traversal.
>
> **How do you prevent cross-tenant reads?** Apply verified tenant constraints to every page independently of the cursor. Bind the cursor to its filter context.
>
> **Can the UI jump directly to page 500?** A seek cursor requires a known boundary. Consider bookmarks or offset access for that requirement.

> [!hint]- Quick revision
>
> Make the order unique and move strictly past the last delivered pair.
>
> **Search terms** · keyset pagination, cursor, offset, tie-breaker
>
> [Reference](https://docs.spring.io/spring-data/jpa/reference/jpa/query-methods.html)
>
> [SQL lesson · Offset, keyset and snapshot pagination](<../../../SQL and PostgreSQL Engineering/15 Decision Handbook/15.11 - SQL and PostgreSQL Engineering - Offset, keyset and snapshot pagination.md>)
>
> [Related question JPA-031](<05 - JPA and Hibernate Pagination and read models.md#jpa-031>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-035

How would you stream a large read-only export without keeping a transaction and thousands of managed entities alive indefinitely?

*Rank 46 · Pagination and read models · Design · Hard*

> [!success]- Interview answer
>
> For a large export I’d select only the required scalar fields and read deterministic keyset batches. Finish each short read transaction before waiting on a slow destination. A cursor-backed stream can fit a shorter export, but keep it inside the transaction, close it explicitly and verify how the driver fetches rows.

> [!example]- Reasoning and worked example
>
> ~~~java
> var page = em.createQuery("""
>     select p.id, p.status from Purchase p
>     where p.id > :last and p.id <= :upper
>     order by p.id
>     """, Object[].class)
>     .setParameter("last", lastId).setParameter("upper", highWater)
>     .setMaxResults(500).getResultList();
> ~~~
>
> Assume positive increasing IDs, a starting cursor of zero and a captured upper bound of 1,200. With no gaps or changes, batches contain 500, 500 and 200 rows. Write each page outside its database transaction. Save the last ID after the destination acknowledges the page. Make output segments replayable if a crash occurs after publication but before checkpointing.

> [!question]- Interviewer follow-ups
>
> **Does a high-water ID guarantee a consistent report?** No. Updates, deletes and late commits can change the observed population. Use a snapshot or staged export for exact consistency.
>
> **Why prefer scalar output?** It avoids accumulating managed entities and avoids accidental association traversal.
>
> **Does getResultStream guarantee incremental database fetching?** No. Check the provider, driver and fetch settings and measure heap usage.

> [!hint]- Quick revision
>
> Bound the query, release the connection and advance progress only after durable output.
>
> **Search terms** · streaming, export, high-water mark, keyset
>
> [Reference](https://docs.hibernate.org/orm/7.2/introduction/html_single/Hibernate_Introduction.html)
>
> [Related question JPA-034](<05 - JPA and Hibernate Pagination and read models.md#jpa-034>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)
