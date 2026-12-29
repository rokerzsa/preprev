# JPA and Hibernate · Caching and production diagnostics

[JPA and Hibernate interview index](<00 - JPA and Hibernate Interview Index.md>)

[Rank 26 · JPA-043](#jpa-043) · [Rank 34 · JPA-044](#jpa-044) · [Rank 43 · JPA-045](#jpa-045) · [Rank 48 · JPA-046](#jpa-046)

## JPA-043

Which data can the first-level cache, second-level cache and query cache reuse across requests? How would you measure a hit?

*Rank 26 · Caching and production diagnostics · Compare · Medium*

> [!success]- Interview answer
>
> The first-level cache belongs to a persistence context and preserves managed identity. A configured second-level cache can share eligible entity or collection state across contexts. A query cache reuses results for compatible query keys and parameters. It is separately configured, and its contents depend on the result type and Hibernate’s cache layout.

> [!example]- Reasoning and worked example
>
> ~~~java
> var stats = factory.getStatistics();
> stats.setStatisticsEnabled(true);
> stats.clear();
> // Run the same lookup in two fresh contexts.
> long entityHits = stats.getSecondLevelCacheHitCount();
> long queryHits = stats.getQueryCacheHitCount();
> ~~~
>
> Start with shared caches disabled and issue two finds in one context. The second reuses the managed object. Repeat the lookup in a new context and expect SQL again. For a cache-enabled comparison, evict the test region, warm it once and read in another context. Compare SQL with region hit, miss and put deltas. Clearing statistics resets counters without evicting entries. Repeat a cacheable query with identical parameters, then change one parameter as a control.

> [!question]- Interviewer follow-ups
>
> **Will a query cache hit always eliminate database work?** No. Depending on the cached representation, resolving referenced entity state can require more lookups.
>
> **Should I enable caching for frequently edited balances?** First establish acceptable staleness and invalidation costs. High write rates can erase the benefit.
>
> **Why avoid measuring two finds in one session as an L2 test?** The first-level identity map can satisfy the second lookup without consulting a shared region.

> [!hint]- Quick revision
>
> Change contexts to isolate shared reuse. Reset counters and evict data separately.
>
> **Search terms** · first-level cache, second-level cache, query cache, statistics
>
> [Reference](https://docs.hibernate.org/orm/7.2/userguide/html_single/Hibernate_User_Guide.html)
>
> [Related question JPA-005](<01 - JPA and Hibernate Persistence context and entity states.md#jpa-005>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-044

Hibernate logs show fast SQL but the endpoint is slow. How would you separate pool wait, execution, hydration and serialization costs?

*Rank 34 · Caching and production diagnostics · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d trace the request from connection acquisition through final response writing. Database execution time can exclude waiting for a connection, transferring rows, building entities, mapping a DTO and serializing it. I’d measure those boundaries for the same slow request and count secondary SQL triggered by mapping.

> [!example]- Reasoning and worked example
>
> Suppose a sequential trace lasts 900 ms. Connection acquisition uses 420 ms. The repository then takes 300 ms including 30 ms reported by the database. Mapping takes 100 ms and encoding plus response writing takes 80 ms. The repository’s remaining 270 ms could include fetch and hydration. Compare result row counts and allocations against a narrow projection. Investigate the 420 ms queue independently using pending borrowers and connection hold time. Avoid adding the nested 30 ms twice.

> [!question]- Interviewer follow-ups
>
> **How would you separate lazy loading from CPU-heavy mapping?** Count queries inside the mapping span and profile allocations and CPU with the same dataset.
>
> **What would falsify a pool diagnosis?** Negligible acquisition waits on the slow traces despite high overall pool use. Follow the measured critical path.
>
> **How do you confirm the fix?** Repeat the same load and compare p95, p99, throughput, errors and output equivalence.

> [!hint]- Quick revision
>
> Measure acquisition, execution, row consumption, hydration and output without double counting nested spans.
>
> **Search terms** · connection acquisition, hydration, serialization, tracing
>
> [Reference](https://docs.spring.io/spring-boot/reference/actuator/metrics.html)
>
> [Related question JPA-049](<08 - JPA and Hibernate Batch writes and connections.md#jpa-049>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-045

A legacy job updates rows outside Hibernate and cached reads remain stale. How do you isolate and invalidate the stale layer?

*Rank 43 · Caching and production diagnostics · Debug · Hard*

> [!success]- Interview answer
>
> I’d compare the writer database with the managed instance, a fresh context and a cache-bypassing lookup. A legacy writer does not automatically notify Hibernate’s shared regions. First identify whether the stale value comes from current managed state, a shared cache, query membership or a lagging replica.

> [!example]- Reasoning and worked example
>
> ~~~java
> try (var fresh = factory.createEntityManager()) {
>     var row = fresh.find(Purchase.class, id,
>         Map.of("jakarta.persistence.cache.retrieveMode", CacheRetrieveMode.BYPASS,
>                "jakarta.persistence.cache.storeMode", CacheStoreMode.BYPASS));
>     inspect(row == null ? null : row.status);
> }
> ~~~
>
> Suppose the primary reports paid but the active context says new. Compare a normal fresh-context read with a fresh primary read that bypasses shared cache reads and writes. If only the normal fresh read is stale and registers a shared cache hit, evict that entry after the external commit and verify with another fresh context. An existing managed object still needs refresh or detachment. If filtered lists retain old membership, investigate their query cache separately.

> [!question]- Interviewer follow-ups
>
> **Why not immediately evict everything?** It can generate a sudden wave of database reads and still leave open contexts stale.
>
> **What if the writer commits after eviction?** An intervening reader can repopulate old data. Coordinate invalidation with committed changes and define a staleness bound.
>
> **Does an L2 bypass solve replica lag?** No. Verify routing and read the authoritative source during diagnosis.

> [!hint]- Quick revision
>
> Compare the same ID across contexts and data sources. Evict only the layer that was stale.
>
> **Search terms** · L2 cache, external writer, eviction, CacheRetrieveMode
>
> [Reference](https://docs.hibernate.org/orm/7.2/userguide/html_single/Hibernate_User_Guide.html)
>
> [Related question JPA-043](<07 - JPA and Hibernate Caching and production diagnostics.md#jpa-043>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)

## JPA-046

A repository query works on H2 but fails on PostgreSQL. How would you test migrations, generated SQL and constraints against the target database?

*Rank 48 · Caching and production diagnostics · Test · Medium*

> [!success]- Interview answer
>
> I’d reproduce the failure against a disposable PostgreSQL instance matching the target major version and required extensions. Apply the application’s migrations to an empty database, prevent test replacement with H2 and verify JDBC metadata before executing the repository method. Inspect the generated SQL, parameter types and database error together.

> [!example]- Reasoning and worked example
>
> Suppose a native repository query filters a jsonb document. Use a PostgreSQL Testcontainer with Spring Boot service connection support in a JPA slice and select AutoConfigureTestDatabase.Replace.NONE. Run migrations rather than ORM table generation. Seed matching, nonmatching and missing-key documents. Flush and clear, call the repository and assert exact IDs. For a deferred constraint test, actually commit and verify state through a different connection. Keep the failure as a regression test.

> [!question]- Interviewer follow-ups
>
> **Is setting an H2 compatibility mode enough?** It cannot establish PostgreSQL operator, extension or locking behavior.
>
> **Why check the database product in the test?** A silently substituted embedded datasource can produce a misleading green build.
>
> **What if correctness passes but production is slow?** Compare representative data distributions, statistics and execution plans. A small container fixture does not establish throughput.

> [!hint]- Quick revision
>
> Match the engine and migrations. Verify the actual connection and execute the failing path.
>
> **Search terms** · Testcontainers, PostgreSQL, dialect, migration, repository test
>
> [Reference](https://docs.spring.io/spring-boot/reference/testing/testcontainers.html)
>
> [Related question JPA-026](<04 - JPA and Hibernate Spring Data and query design.md#jpa-026>) · [Return to ranked index](<00 - JPA and Hibernate Interview Index.md>)
