# JPA and Hibernate — 50 ranked SDE II interview questions

[Coverage review](<SDE II JPA and Hibernate - Coverage Review.md>) · [Ranking notes](#ranking-notes)

Assume Java 21, Jakarta Persistence 3.2, Hibernate ORM 7.2.12.Final and Spring Data JPA 4.0.5. Examples use resource-local transactions and H2 unless stated otherwise. IDs stay fixed if ranks change.

## Ranks 1 to 10

### JPA-017

**1.** An order list starts issuing one query per order when the mapper reads line items. How do you prove N+1, fix it and check that empty orders survive?

*Fetching and query performance · Diagnose · Medium*

### JPA-001

**2.** Where do JDBC, ORM, Jakarta Persistence, Hibernate and Spring Data JPA fit when a repository loads an order?

*Persistence context and entity states · Explain · Easy*

### JPA-002

**3.** Walk an order through new, managed, detached and removed states. Which changes will Hibernate write?

*Persistence context and entity states · Trace · Easy*

### JPA-003

**4.** When would you call persist versus merge? What happens if you keep changing the detached argument after merge?

*Persistence context and entity states · Compare · Medium*

### JPA-004

**5.** A transactional service loads an entity and changes a field without calling save. Why can an UPDATE still appear and when would it not?

*Persistence context and entity states · Debug · Easy*

### JPA-036

**6.** Compare flush, commit and rollback. Can an INSERT appear in SQL logs and still leave no row?

*Transactions and concurrency · Trace · Medium*

### JPA-018

**7.** Does EAGER guarantee a join? How do LAZY and EAGER defaults differ across relationships and how do you select a fetch plan?

*Fetching and query performance · Compare · Easy*

### JPA-009

**8.** An order lists a new line in memory but its foreign key is null. Which side owns the relationship and how should addLine maintain it?

*Relationships and mappings · Code · Medium*

### JPA-037

**9.** Two editors update the same versioned order. What SQL prevents a lost update and what should the losing request do?

*Transactions and concurrency · Debug · Hard*

### JPA-031

**10.** How do you page orders with all their lines without splitting a collection or fetching every matching row into memory?

*Pagination and read models · Design · Hard*

## Ranks 11 to 20

### JPA-019

**11.** Why does a lazy collection fail during JSON serialization after a service returns? What would you change before enabling Open Session in View?

*Fetching and query performance · Debug · Medium*

### JPA-023

**12.** How does Spring Data save choose persist or merge? What changes for an assigned ID and a nullable version?

*Spring Data and query design · Trace · Medium*

### JPA-010

**13.** How do cascade PERSIST, cascade REMOVE and orphanRemoval differ when a line leaves an order or the whole order is deleted?

*Relationships and mappings · Compare · Medium*

### JPA-005

**14.** Two find calls for one ID return the same object. Does a JPQL query for that ID still hit the database? What changes after clear?

*Persistence context and entity states · Trace · Easy*

### JPA-038

**15.** For contested inventory, when would you choose optimistic locking, a pessimistic write lock or a conditional UPDATE?

*Transactions and concurrency · Choose · Hard*

### JPA-024

**16.** Choose between a derived repository method, JPQL and native SQL for a filtered order search. What does each query name and who validates it?

*Spring Data and query design · Compare · Easy*

### JPA-032

**17.** An endpoint needs only order ID, customer name and total. How would you choose a DTO projection, interface projection or entity?

*Pagination and read models · Code · Medium*

### JPA-025

**18.** A bulk JPQL update succeeds but the next read in the same transaction shows the old status. Why and how do you fix it safely?

*Spring Data and query design · Debug · Hard*

### JPA-026

**19.** When does saveAndFlush change observable behavior compared with save? Can it force only one entity to the database?

*Spring Data and query design · Compare · Easy*

### JPA-020

**20.** How would you use an entity graph instead of a fetch join? Compare fetchgraph and loadgraph when another relationship is eager.

*Fetching and query performance · Design · Medium*

## Ranks 21 to 30

### JPA-047

**21.** An import calls saveAll for 10,000 rows but still sends thousands of SQL executions. How do you verify JDBC batching and identifier strategy?

*Batch writes and connections · Diagnose · Hard*

### JPA-011

**22.** How do IDENTITY, SEQUENCE and application-assigned UUIDs affect insert timing, batching and index locality?

*Relationships and mappings · Compare · Medium*

### JPA-033

**23.** A listing only needs to know whether another page exists. What work can Slice avoid compared with Page and when can the count be wrong?

*Pagination and read models · Compare · Medium*

### JPA-006

**24.** When would you use findById versus getReferenceById to assign an existing customer? When can a missing ID fail?

*Persistence context and entity states · Compare · Easy*

### JPA-012

**25.** An entity disappears from a HashSet after persistence. How should equals and hashCode handle generated IDs and Hibernate proxies?

*Relationships and mappings · Debug · Hard*

### JPA-043

**26.** Which data can the first-level cache, second-level cache and query cache reuse across requests? How would you measure a hit?

*Caching and production diagnostics · Compare · Medium*

### JPA-027

**27.** Build a search with optional customer, date and status filters. How would Specifications or Criteria avoid a repository method for every combination?

*Spring Data and query design · Code · Medium*

### JPA-021

**28.** Fetching lines and payments together causes MultipleBagFetchException or a huge result. Why can changing List to Set leave the main problem intact?

*Fetching and query performance · Diagnose · Hard*

### JPA-039

**29.** With flush mode AUTO, why can a SELECT trigger an earlier UPDATE or a constraint failure? What changes with COMMIT?

*Transactions and concurrency · Trace · Medium*

### JPA-013

**30.** When should a many-to-many relationship become a join entity? Model enrollment date and prevent duplicate enrollments.

*Relationships and mappings · Design · Medium*

## Ranks 31 to 40

### JPA-048

**31.** A long import exhausts heap even with JDBC batching enabled. Where do you flush, clear and commit, and how do you restart?

*Batch writes and connections · Design · Hard*

### JPA-034

**32.** Deep offset pagination is slow and new rows shift results. Design a cursor for descending creation time with ties.

*Pagination and read models · Code · Hard*

### JPA-040

**33.** A transaction reads the same row after another transaction commits a change. Why might the object stay stale even at READ COMMITTED?

*Transactions and concurrency · Debug · Hard*

### JPA-044

**34.** Hibernate logs show fast SQL but the endpoint is slow. How would you separate pool wait, execution, hydration and serialization costs?

*Caching and production diagnostics · Diagnose · Medium*

### JPA-014

**35.** Choose SINGLE_TABLE, JOINED or TABLE_PER_CLASS for payment subtypes. How does each shape a polymorphic query?

*Relationships and mappings · Compare · Medium*

### JPA-022

**36.** When would Hibernate batch fetching or subselect fetching be preferable to a collection fetch join?

*Fetching and query performance · Compare · Hard*

### JPA-028

**37.** A JPQL join hides orders with no lines and duplicates others. How do join type, predicate placement and DISTINCT affect the result?

*Spring Data and query design · Debug · Medium*

### JPA-007

**38.** A client sends a partial detached entity to merge and existing columns become null. How would you implement a safe update?

*Persistence context and entity states · Debug · Medium*

### JPA-049

**39.** Database connections run out while services wait on remote calls. When does a persistence context actually hold a connection and how do you shorten the hold?

*Batch writes and connections · Diagnose · Medium*

### JPA-041

**40.** Two transfers update account rows in opposite order and deadlock. How do you diagnose the cycle and safely retry?

*Transactions and concurrency · Debug · Hard*

## Ranks 41 to 50

### JPA-015

**41.** When would you map a value object with Embedded instead of a separate entity? How do you store two addresses on one customer?

*Relationships and mappings · Code · Easy*

### JPA-029

**42.** How do you bind query values safely while letting callers choose a sort field and direction?

*Spring Data and query design · Design · Medium*

### JPA-045

**43.** A legacy job updates rows outside Hibernate and cached reads remain stale. How do you isolate and invalidate the stale layer?

*Caching and production diagnostics · Debug · Hard*

### JPA-008

**44.** Compare detach, clear and refresh when there are unsaved edits. Which changes are discarded and which objects stay managed?

*Persistence context and entity states · Trace · Medium*

### JPA-016

**45.** How would you map an order line identified by order ID and line number using EmbeddedId and MapsId?

*Relationships and mappings · Design · Medium*

### JPA-035

**46.** How would you stream a large read-only export without keeping a transaction and thousands of managed entities alive indefinitely?

*Pagination and read models · Design · Hard*

### JPA-042

**47.** What does a read-only transaction change for Hibernate? Is it a reliable way to forbid writes?

*Transactions and concurrency · Explain · Medium*

### JPA-046

**48.** A repository query works on H2 but fails on PostgreSQL. How would you test migrations, generated SQL and constraints against the target database?

*Caching and production diagnostics · Test · Medium*

### JPA-050

**49.** A batch fails midway with a constraint violation. Can you continue using the same EntityManager and how would you isolate bad records?

*Batch writes and connections · Debug · Hard*

### JPA-030

**50.** How would you implement created-at and updated-by auditing? Which writes can bypass entity callbacks and when is a history table required?

*Spring Data and query design · Design · Medium*

## Ranking notes

Use the order as a study priority estimate. The [Hibernate question collection](https://www.geeksforgeeks.org/advance-java/hibernate-interview-questions/) and [Spring Data question collection](https://www.geeksforgeeks.org/advance-java/spring-data-jpa-interview-questions/) informed the topic shortlist. These sources do not establish company-specific frequencies. Give extra weight to questions that let an interviewer vary one assumption and demand a different SQL trace or committed result. Check version-sensitive behavior against the [Hibernate guide](https://docs.hibernate.org/orm/7.2/userguide/html_single/Hibernate_User_Guide.html) and [persistence specification](https://jakarta.ee/specifications/persistence/3.2/jakarta-persistence-spec-3.2).
