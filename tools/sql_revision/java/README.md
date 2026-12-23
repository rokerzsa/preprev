# Spring and PostgreSQL release checks

These tests exercise the mechanisms in chapters 18 and 22. They use compact, independent fixtures rather than the cumulative ShopKart schema. They are automated release checks and need no changes to the notes.

## Run one adapter

Use JDK 21, Maven, and the dependencies pinned by the Spring Boot 3.4.5 parent. Offline mode assumes these are already present in the Maven cache. Use a normal online Maven run to populate an empty dependency cache.

**Direct PostgreSQL 17** requires a new disposable database and a user allowed to create schemas. The launcher must set all three environment variables. `SQL_TEST_URL` must be a JDBC URL like `jdbc:postgresql://127.0.0.1:54329/revision_test` with an explicit port and database, and no query parameters. `localhost` is also accepted. Set `SQL_TEST_USER` and `SQL_TEST_PASSWORD` in the launcher environment, keeping credentials out of shell history.

From this directory run

~~~text
mvn -o test
~~~

There is no default database or credential. A preflight refuses non-system schemas other than public and any relations in public. The checks write to newly created `regression` and `spring_release` schemas. They leave their evidence in the disposable database. The launcher must discard that database after the run. Use a fresh one for the next run.

**Testcontainers** uses the same contract on a new `postgres:17.4` container. This mode ignores the direct database environment variables. It requires a working Docker engine with Linux containers. Docker may pull the database and helper images even when Maven runs offline.

~~~text
mvn -o test "-Dsql.test.docker=true"
~~~

Inspect the enabled adapter’s row in the Maven report. The other class is deliberately skipped. Do not enable parallel JUnit execution. The contract measures factory-wide statement counts and intentionally exhausts a two-connection pool.

## What the tests prove

- **18.01, 22.02 and 22.07** compare a self-call with a proxied write, a test-managed rollback and three checked-exception paths. The independent observer queries committed header and line counts. The fixture adds an `in_tx` diagnostic column.
- **18.02, 18.04, 22.01 and 22.05** compare managed and database state, stale flush and merge, and orphan removal after rollback or commit. The cache control addresses the first-level persistence context only.
- **18.03** renders 20 and 40 cards with five items and three movements per card. Both paths must return identical item IDs and movement counts for each card. The checks require 41 and 81 prepared statements for lazy traversal and three for bounded reads.
- **18.05 and 22.03** observe two borrowed connections, one waiting borrower, failure on acquisition and subsequent pool recovery. No PgBouncer or nested proxy is required for this pool control.
- **18.06** checks a stale completion and a replacement claim with the same operation identity. External replay authorization is simulated. The test does not contact a payment provider.
- **22.04** checks that 50 successful JDBC batch counts and a later constraint failure leave no committed rows after rollback.
- **22.06** applies Flyway V40–V44. A deliberately failed V43 must leave V42 current and both checks unvalidated. Repairing the legacy row permits V43 and V44 to complete. The final counts must be three shipping orders and one pickup.

The fixtures do not measure production latency, exercise a second-level cache or external provider, or run Liquibase.
