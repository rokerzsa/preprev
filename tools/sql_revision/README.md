# SQL revision release checks

From the repository root, run the full check with one command.

~~~text
python -X utf8 tools/sql_revision/run.py
~~~

The process returns zero only when all requested suites pass. The default runs all ten. The console prints the active suite, and the completed run writes `tools/sql_revision/report.json`. This generated file and Maven outputs are ignored by Git. A stopped process can leave an older report, so use the current process exit status. Run one copy at a time because Maven and the default report use shared output paths.

## Requirements

- Python 3.10 or newer, standard library only.
- PostgreSQL 17 server and client programs including `pg_basebackup` and `pg_verifybackup`. Install the matching contributed extensions including btree_gist and pgstattuple. Set `PG_BIN` to the directory containing the executables if pg_ctl is outside PATH and the Windows default installation. Use a regular account that can run initdb.
- JDK 21 and Maven on PATH. The first run may need network access to fetch the dependencies in [the Java project](java/README.md).
- Docker with Linux containers for Testcontainers and PgBouncer. Image pulls require registry access on first use. The database image is postgres:17.4 and the pool image is edoburu/pgbouncer:v1.24.1-p1.

Run only against a trusted checkout. The harness executes Markdown SQL as a superuser in newly initialized databases, runs Maven test code and launches Docker containers. It never requires a production URL, customer data or existing database credentials. The PostgreSQL servers use temporary directories, loopback ports and disposable passwords. Replication uses a separate writer and standby. The pool test uses a private network namespace with no published ports. Testcontainers manages its own database and cleanup. Normal completion stops the temporary servers and removes their directories.

## Choose a smaller check

~~~text
python -X utf8 tools/sql_revision/run.py --only library
python -X utf8 tools/sql_revision/run.py --only finance chat
python -X utf8 tools/sql_revision/run.py --only shop finance chat cases companions standby java
python -X utf8 tools/sql_revision/run.py --only containers pool --report docker-results.json
~~~

The library check always runs. Other unrequested suites appear as **not run**. A missing executable or unavailable Docker service fails a requested suite. Use a distinct report path outside the repository for archived results.

## How to read the evidence

| Suite | Input and proof |
| --- | --- |
| library | Resolves local wiki links and headings within the SQL folder. Checks reachability, all 96 core and 69 companion chapters, 20 learning routes, distinct reading targets, return links and direct aliases. |
| shop | Executes the ShopKart sequence and selected multi-database examples. Checks row identity, guarded inventory, idempotency, rollbacks, numeric boundaries, DST, lock ownership, concurrent writers, a deadlock and stale repair approval. |
| finance | Executes fintech and brokerage in chapter order. Checks mandate cancellation in both orders, ledger contention, amendments during publication, settlement, hold drift and invalid amounts. |
| chat | Checks membership, delivery order, independent read markers, search, terminal removals, recovered identities and cross-domain comparisons. |
| cases | Exercises the five domain pilots with competing reservations, location expiry, schedule replay, isolated tenant writes and changing feed visibility. |
| companions | Supplies schemas and bound values for shorter excerpts. Exercises plans, maintenance, prepared blockers, role visibility and release decisions. Checks stable rows separately from variable timings. |
| standby | Verifies a base backup, damages only a duplicate, checks detection, pauses and resumes real streaming replay, stops the writer before promotion and reconnects to the new writer. |
| java and containers | Run the same 12 Spring, Hibernate, JDBC, pool and Flyway checks against local and container databases. Each adapter must produce a new Surefire XML report with the expected test identities and zero skips. |
| pool | Checks PgBouncer transaction reuse, clearing of transaction-local context, and a server wait timeout while another client holds the only available server. |

The report inventories SQL and PostgreSQL fences by chapter and language. **Selected** means the module requested the group. Some tests split transactions across sessions, bind example values, inject controlled races or run just the relevant statements. A selected group is not a claim that every line ran unchanged. Unselected material includes reference sheets, snippets and session walkthroughs. The runner does not send arbitrary reference snippets to a database. Java contracts are independent executable fixtures, not a compiler for every Java excerpt.

Company incidents, externally supplied facts and decision narratives require editorial review. The synthetic checks do not establish historical company metrics, contact payment providers, recreate live traffic or benchmark production capacity. The restore check verifies physical backup integrity and standby startup. The historical repair cases use fixtures rather than a new timed point-in-time restore. No external website crawl is required.

## When a chapter changes

Keep setup statements in chapter order. Use a separate scratch database or a rolled-back branch for a counterexample that changes the narrative. Assert the important rows and the negative case. A query returning no rows can signal a broken join. Inspect the inventory for unexpected gaps, rerun the affected suite and finish with the full command. Change a baseline only when the teaching contract intentionally changes.
