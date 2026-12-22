# JPA and Hibernate interview index

[Master question index](<../../00.01 - Master Question Index.md>) · [All interview routes](<../../00.00 - Start Here.md>)

Assume Java 21, Jakarta Persistence 3.2, Hibernate ORM 7.2.12.Final and Spring Data JPA 4.0.5. Examples use resource-local transactions and H2 unless stated otherwise. Try the question before opening the answer. Ranks reflect study priority.

## Ranks 1 to 10

**1.** [JPA-017](<03 - JPA and Hibernate Fetching and query performance.md#jpa-017>) · An order list starts issuing one query per order when the mapper reads line items. How do you prove N+1, fix it and check that empty orders survive?

**2.** [JPA-001](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-001>) · Where do JDBC, ORM, Jakarta Persistence, Hibernate and Spring Data JPA fit when a repository loads an order?

**3.** [JPA-002](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-002>) · Walk an order through new, managed, detached and removed states. Which changes will Hibernate write?

**4.** [JPA-003](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-003>) · When would you call persist versus merge? What happens if you keep changing the detached argument after merge?

**5.** [JPA-004](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-004>) · A transactional service loads an entity and changes a field without calling save. Why can an UPDATE still appear and when would it not?

**6.** [JPA-036](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-036>) · Compare flush, commit and rollback. Can an INSERT appear in SQL logs and still leave no row?

**7.** [JPA-018](<03 - JPA and Hibernate Fetching and query performance.md#jpa-018>) · Does EAGER guarantee a join? How do LAZY and EAGER defaults differ across relationships and how do you select a fetch plan?

**8.** [JPA-009](<02 - JPA and Hibernate Relationships and mappings.md#jpa-009>) · An order lists a new line in memory but its foreign key is null. Which side owns the relationship and how should addLine maintain it?

**9.** [JPA-037](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-037>) · Two editors update the same versioned order. What SQL prevents a lost update and what should the losing request do?

**10.** [JPA-031](<05 - JPA and Hibernate Pagination and read models.md#jpa-031>) · How do you page orders with all their lines without splitting a collection or fetching every matching row into memory?

## Ranks 11 to 25

**11.** [JPA-019](<03 - JPA and Hibernate Fetching and query performance.md#jpa-019>) · Why does a lazy collection fail during JSON serialization after a service returns? What would you change before enabling Open Session in View?

**12.** [JPA-023](<04 - JPA and Hibernate Spring Data and query design.md#jpa-023>) · How does Spring Data save choose persist or merge? What changes for an assigned ID and a nullable version?

**13.** [JPA-010](<02 - JPA and Hibernate Relationships and mappings.md#jpa-010>) · How do cascade PERSIST, cascade REMOVE and orphanRemoval differ when a line leaves an order or the whole order is deleted?

**14.** [JPA-005](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-005>) · Two find calls for one ID return the same object. Does a JPQL query for that ID still hit the database? What changes after clear?

**15.** [JPA-038](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-038>) · For contested inventory, when would you choose optimistic locking, a pessimistic write lock or a conditional UPDATE?

**16.** [JPA-024](<04 - JPA and Hibernate Spring Data and query design.md#jpa-024>) · Choose between a derived repository method, JPQL and native SQL for a filtered order search. What does each query name and who validates it?

**17.** [JPA-032](<05 - JPA and Hibernate Pagination and read models.md#jpa-032>) · An endpoint needs only order ID, customer name and total. How would you choose a DTO projection, interface projection or entity?

**18.** [JPA-025](<04 - JPA and Hibernate Spring Data and query design.md#jpa-025>) · A bulk JPQL update succeeds but the next read in the same transaction shows the old status. Why and how do you fix it safely?

**19.** [JPA-026](<04 - JPA and Hibernate Spring Data and query design.md#jpa-026>) · When does saveAndFlush change observable behavior compared with save? Can it force only one entity to the database?

**20.** [JPA-020](<03 - JPA and Hibernate Fetching and query performance.md#jpa-020>) · How would you use an entity graph instead of a fetch join? Compare fetchgraph and loadgraph when another relationship is eager.

**21.** [JPA-047](<08 - JPA and Hibernate Batch writes and connections.md#jpa-047>) · An import calls saveAll for 10,000 rows but still sends thousands of SQL executions. How do you verify JDBC batching and identifier strategy?

**22.** [JPA-011](<02 - JPA and Hibernate Relationships and mappings.md#jpa-011>) · How do IDENTITY, SEQUENCE and application-assigned UUIDs affect insert timing, batching and index locality?

**23.** [JPA-033](<05 - JPA and Hibernate Pagination and read models.md#jpa-033>) · A listing only needs to know whether another page exists. What work can Slice avoid compared with Page and when can the count be wrong?

**24.** [JPA-006](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-006>) · When would you use findById versus getReferenceById to assign an existing customer? When can a missing ID fail?

**25.** [JPA-012](<02 - JPA and Hibernate Relationships and mappings.md#jpa-012>) · An entity disappears from a HashSet after persistence. How should equals and hashCode handle generated IDs and Hibernate proxies?

## Ranks 26 to 50

**26.** [JPA-043](<07 - JPA and Hibernate Caching and production diagnostics.md#jpa-043>) · Which data can the first-level cache, second-level cache and query cache reuse across requests? How would you measure a hit?

**27.** [JPA-027](<04 - JPA and Hibernate Spring Data and query design.md#jpa-027>) · Build a search with optional customer, date and status filters. How would Specifications or Criteria avoid a repository method for every combination?

**28.** [JPA-021](<03 - JPA and Hibernate Fetching and query performance.md#jpa-021>) · Fetching lines and payments together causes MultipleBagFetchException or a huge result. Why can changing List to Set leave the main problem intact?

**29.** [JPA-039](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-039>) · With flush mode AUTO, why can a SELECT trigger an earlier UPDATE or a constraint failure? What changes with COMMIT?

**30.** [JPA-013](<02 - JPA and Hibernate Relationships and mappings.md#jpa-013>) · When should a many-to-many relationship become a join entity? Model enrollment date and prevent duplicate enrollments.

**31.** [JPA-048](<08 - JPA and Hibernate Batch writes and connections.md#jpa-048>) · A long import exhausts heap even with JDBC batching enabled. Where do you flush, clear and commit, and how do you restart?

**32.** [JPA-034](<05 - JPA and Hibernate Pagination and read models.md#jpa-034>) · Deep offset pagination is slow and new rows shift results. Design a cursor for descending creation time with ties.

**33.** [JPA-040](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-040>) · A transaction reads the same row after another transaction commits a change. Why might the object stay stale even at READ COMMITTED?

**34.** [JPA-044](<07 - JPA and Hibernate Caching and production diagnostics.md#jpa-044>) · Hibernate logs show fast SQL but the endpoint is slow. How would you separate pool wait, execution, hydration and serialization costs?

**35.** [JPA-014](<02 - JPA and Hibernate Relationships and mappings.md#jpa-014>) · Choose SINGLE_TABLE, JOINED or TABLE_PER_CLASS for payment subtypes. How does each shape a polymorphic query?

**36.** [JPA-022](<03 - JPA and Hibernate Fetching and query performance.md#jpa-022>) · When would Hibernate batch fetching or subselect fetching be preferable to a collection fetch join?

**37.** [JPA-028](<04 - JPA and Hibernate Spring Data and query design.md#jpa-028>) · A JPQL join hides orders with no lines and duplicates others. How do join type, predicate placement and DISTINCT affect the result?

**38.** [JPA-007](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-007>) · A client sends a partial detached entity to merge and existing columns become null. How would you implement a safe update?

**39.** [JPA-049](<08 - JPA and Hibernate Batch writes and connections.md#jpa-049>) · Database connections run out while services wait on remote calls. When does a persistence context actually hold a connection and how do you shorten the hold?

**40.** [JPA-041](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-041>) · Two transfers update account rows in opposite order and deadlock. How do you diagnose the cycle and safely retry?

**41.** [JPA-015](<02 - JPA and Hibernate Relationships and mappings.md#jpa-015>) · When would you map a value object with Embedded instead of a separate entity? How do you store two addresses on one customer?

**42.** [JPA-029](<04 - JPA and Hibernate Spring Data and query design.md#jpa-029>) · How do you bind query values safely while letting callers choose a sort field and direction?

**43.** [JPA-045](<07 - JPA and Hibernate Caching and production diagnostics.md#jpa-045>) · A legacy job updates rows outside Hibernate and cached reads remain stale. How do you isolate and invalidate the stale layer?

**44.** [JPA-008](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-008>) · Compare detach, clear and refresh when there are unsaved edits. Which changes are discarded and which objects stay managed?

**45.** [JPA-016](<02 - JPA and Hibernate Relationships and mappings.md#jpa-016>) · How would you map an order line identified by order ID and line number using EmbeddedId and MapsId?

**46.** [JPA-035](<05 - JPA and Hibernate Pagination and read models.md#jpa-035>) · How would you stream a large read-only export without keeping a transaction and thousands of managed entities alive indefinitely?

**47.** [JPA-042](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-042>) · What does a read-only transaction change for Hibernate? Is it a reliable way to forbid writes?

**48.** [JPA-046](<07 - JPA and Hibernate Caching and production diagnostics.md#jpa-046>) · A repository query works on H2 but fails on PostgreSQL. How would you test migrations, generated SQL and constraints against the target database?

**49.** [JPA-050](<08 - JPA and Hibernate Batch writes and connections.md#jpa-050>) · A batch fails midway with a constraint violation. Can you continue using the same EntityManager and how would you isolate bad records?

**50.** [JPA-030](<04 - JPA and Hibernate Spring Data and query design.md#jpa-030>) · How would you implement created-at and updated-by auditing? Which writes can bypass entity callbacks and when is a history table required?

## By topic

**Fetching and query performance** · [JPA-017](<03 - JPA and Hibernate Fetching and query performance.md#jpa-017>) · [JPA-018](<03 - JPA and Hibernate Fetching and query performance.md#jpa-018>) · [JPA-019](<03 - JPA and Hibernate Fetching and query performance.md#jpa-019>) · [JPA-020](<03 - JPA and Hibernate Fetching and query performance.md#jpa-020>) · [JPA-021](<03 - JPA and Hibernate Fetching and query performance.md#jpa-021>) · [JPA-022](<03 - JPA and Hibernate Fetching and query performance.md#jpa-022>)

**Persistence context and entity states** · [JPA-001](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-001>) · [JPA-002](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-002>) · [JPA-003](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-003>) · [JPA-004](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-004>) · [JPA-005](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-005>) · [JPA-006](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-006>) · [JPA-007](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-007>) · [JPA-008](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-008>)

**Transactions and concurrency** · [JPA-036](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-036>) · [JPA-037](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-037>) · [JPA-038](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-038>) · [JPA-039](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-039>) · [JPA-040](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-040>) · [JPA-041](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-041>) · [JPA-042](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-042>)

**Relationships and mappings** · [JPA-009](<02 - JPA and Hibernate Relationships and mappings.md#jpa-009>) · [JPA-010](<02 - JPA and Hibernate Relationships and mappings.md#jpa-010>) · [JPA-011](<02 - JPA and Hibernate Relationships and mappings.md#jpa-011>) · [JPA-012](<02 - JPA and Hibernate Relationships and mappings.md#jpa-012>) · [JPA-013](<02 - JPA and Hibernate Relationships and mappings.md#jpa-013>) · [JPA-014](<02 - JPA and Hibernate Relationships and mappings.md#jpa-014>) · [JPA-015](<02 - JPA and Hibernate Relationships and mappings.md#jpa-015>) · [JPA-016](<02 - JPA and Hibernate Relationships and mappings.md#jpa-016>)

**Pagination and read models** · [JPA-031](<05 - JPA and Hibernate Pagination and read models.md#jpa-031>) · [JPA-032](<05 - JPA and Hibernate Pagination and read models.md#jpa-032>) · [JPA-033](<05 - JPA and Hibernate Pagination and read models.md#jpa-033>) · [JPA-034](<05 - JPA and Hibernate Pagination and read models.md#jpa-034>) · [JPA-035](<05 - JPA and Hibernate Pagination and read models.md#jpa-035>)

**Spring Data and query design** · [JPA-023](<04 - JPA and Hibernate Spring Data and query design.md#jpa-023>) · [JPA-024](<04 - JPA and Hibernate Spring Data and query design.md#jpa-024>) · [JPA-025](<04 - JPA and Hibernate Spring Data and query design.md#jpa-025>) · [JPA-026](<04 - JPA and Hibernate Spring Data and query design.md#jpa-026>) · [JPA-027](<04 - JPA and Hibernate Spring Data and query design.md#jpa-027>) · [JPA-028](<04 - JPA and Hibernate Spring Data and query design.md#jpa-028>) · [JPA-029](<04 - JPA and Hibernate Spring Data and query design.md#jpa-029>) · [JPA-030](<04 - JPA and Hibernate Spring Data and query design.md#jpa-030>)

**Batch writes and connections** · [JPA-047](<08 - JPA and Hibernate Batch writes and connections.md#jpa-047>) · [JPA-048](<08 - JPA and Hibernate Batch writes and connections.md#jpa-048>) · [JPA-049](<08 - JPA and Hibernate Batch writes and connections.md#jpa-049>) · [JPA-050](<08 - JPA and Hibernate Batch writes and connections.md#jpa-050>)

**Caching and production diagnostics** · [JPA-043](<07 - JPA and Hibernate Caching and production diagnostics.md#jpa-043>) · [JPA-044](<07 - JPA and Hibernate Caching and production diagnostics.md#jpa-044>) · [JPA-045](<07 - JPA and Hibernate Caching and production diagnostics.md#jpa-045>) · [JPA-046](<07 - JPA and Hibernate Caching and production diagnostics.md#jpa-046>)

## By exercise

**Diagnose** · [JPA-017](<03 - JPA and Hibernate Fetching and query performance.md#jpa-017>) · [JPA-047](<08 - JPA and Hibernate Batch writes and connections.md#jpa-047>) · [JPA-021](<03 - JPA and Hibernate Fetching and query performance.md#jpa-021>) · [JPA-044](<07 - JPA and Hibernate Caching and production diagnostics.md#jpa-044>) · [JPA-049](<08 - JPA and Hibernate Batch writes and connections.md#jpa-049>)

**Explain** · [JPA-001](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-001>) · [JPA-042](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-042>)

**Trace** · [JPA-002](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-002>) · [JPA-036](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-036>) · [JPA-023](<04 - JPA and Hibernate Spring Data and query design.md#jpa-023>) · [JPA-005](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-005>) · [JPA-039](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-039>) · [JPA-008](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-008>)

**Compare** · [JPA-003](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-003>) · [JPA-018](<03 - JPA and Hibernate Fetching and query performance.md#jpa-018>) · [JPA-010](<02 - JPA and Hibernate Relationships and mappings.md#jpa-010>) · [JPA-024](<04 - JPA and Hibernate Spring Data and query design.md#jpa-024>) · [JPA-026](<04 - JPA and Hibernate Spring Data and query design.md#jpa-026>) · [JPA-011](<02 - JPA and Hibernate Relationships and mappings.md#jpa-011>) · [JPA-033](<05 - JPA and Hibernate Pagination and read models.md#jpa-033>) · [JPA-006](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-006>) · [JPA-043](<07 - JPA and Hibernate Caching and production diagnostics.md#jpa-043>) · [JPA-014](<02 - JPA and Hibernate Relationships and mappings.md#jpa-014>) · [JPA-022](<03 - JPA and Hibernate Fetching and query performance.md#jpa-022>)

**Debug** · [JPA-004](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-004>) · [JPA-037](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-037>) · [JPA-019](<03 - JPA and Hibernate Fetching and query performance.md#jpa-019>) · [JPA-025](<04 - JPA and Hibernate Spring Data and query design.md#jpa-025>) · [JPA-012](<02 - JPA and Hibernate Relationships and mappings.md#jpa-012>) · [JPA-040](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-040>) · [JPA-028](<04 - JPA and Hibernate Spring Data and query design.md#jpa-028>) · [JPA-007](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-007>) · [JPA-041](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-041>) · [JPA-045](<07 - JPA and Hibernate Caching and production diagnostics.md#jpa-045>) · [JPA-050](<08 - JPA and Hibernate Batch writes and connections.md#jpa-050>)

**Code** · [JPA-009](<02 - JPA and Hibernate Relationships and mappings.md#jpa-009>) · [JPA-032](<05 - JPA and Hibernate Pagination and read models.md#jpa-032>) · [JPA-027](<04 - JPA and Hibernate Spring Data and query design.md#jpa-027>) · [JPA-034](<05 - JPA and Hibernate Pagination and read models.md#jpa-034>) · [JPA-015](<02 - JPA and Hibernate Relationships and mappings.md#jpa-015>)

**Design** · [JPA-031](<05 - JPA and Hibernate Pagination and read models.md#jpa-031>) · [JPA-020](<03 - JPA and Hibernate Fetching and query performance.md#jpa-020>) · [JPA-013](<02 - JPA and Hibernate Relationships and mappings.md#jpa-013>) · [JPA-048](<08 - JPA and Hibernate Batch writes and connections.md#jpa-048>) · [JPA-029](<04 - JPA and Hibernate Spring Data and query design.md#jpa-029>) · [JPA-016](<02 - JPA and Hibernate Relationships and mappings.md#jpa-016>) · [JPA-035](<05 - JPA and Hibernate Pagination and read models.md#jpa-035>) · [JPA-030](<04 - JPA and Hibernate Spring Data and query design.md#jpa-030>)

**Choose** · [JPA-038](<06 - JPA and Hibernate Transactions and concurrency.md#jpa-038>)

**Test** · [JPA-046](<07 - JPA and Hibernate Caching and production diagnostics.md#jpa-046>)
