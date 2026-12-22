# SQL coverage and prompt review

[Ranked questions](<SDE II SQL - Ranked Questions.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

## Selection decisions

Keep relational correctness, SQL formulation, access paths and transaction behavior together. Separate a top row with deterministic ties from preserving every customer through a lateral join. Contrast a null-sensitive anti-join with a universal condition over a required set. Keep query tuning separate from ORM fetch plans. Cover scaling choices at the database boundary and leave distributed replication protocols to Distributed Systems.

## Verification strategy

Execute answer blocks against [the fixture](<sde-sql/fixture.sql>) in isolated PostgreSQL transactions where possible. Include two customers named Ada, customer 3 without orders, order 15 without a customer, two payments on order 10 and two equal paid order totals. Distinguish observed embedded plans from expected behavior on larger datasets. Single-session checks do not prove concurrent schedules.

| ID | Rank | Topic | Required demonstration |
| --- | ---: | --- | --- |
| [SQL-001](<SDE II SQL - Ranked Questions.md#sql-001>) | 1 | Joins and missing data | Preserve customers with no matches and separate duplicate names. |
| [SQL-011](<SDE II SQL - Ranked Questions.md#sql-011>) | 2 | Windows and analytical queries | Partition, break ties and distinguish a business tie from a row tie. |
| [SQL-018](<SDE II SQL - Ranked Questions.md#sql-018>) | 3 | Indexes and execution plans | Connect a B-tree prefix to filtering, ordering and early termination. |
| [SQL-002](<SDE II SQL - Ranked Questions.md#sql-002>) | 4 | Joins and missing data | Trace SQL three-valued logic and verify an anti-join. |
| [SQL-012](<SDE II SQL - Ranked Questions.md#sql-012>) | 5 | Windows and analytical queries | Evaluate tied ranks and retain all second-place peers. |
| [SQL-006](<SDE II SQL - Ranked Questions.md#sql-006>) | 6 | Grouping and query semantics | Separate row and group predicates and explain logical processing. |
| [SQL-003](<SDE II SQL - Ranked Questions.md#sql-003>) | 7 | Joins and missing data | Establish grain, aggregate first and disprove SUM DISTINCT. |
| [SQL-019](<SDE II SQL - Ranked Questions.md#sql-019>) | 8 | Indexes and execution plans | Read actual versus estimated rows, loops and buffers. |
| [SQL-027](<SDE II SQL - Ranked Questions.md#sql-027>) | 9 | Transactions and locking | Trace atomic commit, invariants, isolation and durability. |
| [SQL-028](<SDE II SQL - Ranked Questions.md#sql-028>) | 10 | Transactions and locking | Guard the decrement, check affected rows and handle retries. |
| [SQL-007](<SDE II SQL - Ranked Questions.md#sql-007>) | 11 | Grouping and query semantics | Distinguish nulls, duplicate IDs, empty sets and zeros. |
| [SQL-035](<SDE II SQL - Ranked Questions.md#sql-035>) | 12 | Schema and constraints | Enforce identity, optional ownership and line-level invariants. |
| [SQL-013](<SDE II SQL - Ranked Questions.md#sql-013>) | 13 | Windows and analytical queries | Compare bounded row counts with tie-preserving groups. |
| [SQL-041](<SDE II SQL - Ranked Questions.md#sql-041>) | 14 | Subqueries and set operations | Check semijoin multiplicity and avoid plan folklore. |
| [SQL-029](<SDE II SQL - Ranked Questions.md#sql-029>) | 15 | Transactions and locking | Trace snapshots and identify when a retry is required. |
| [SQL-036](<SDE II SQL - Ranked Questions.md#sql-036>) | 16 | Schema and constraints | Identify dependencies, anomalies and intentional snapshots. |
| [SQL-020](<SDE II SQL - Ranked Questions.md#sql-020>) | 17 | Indexes and execution plans | Distinguish search bounds, residual checks and skip scans. |
| [SQL-008](<SDE II SQL - Ranked Questions.md#sql-008>) | 18 | Grouping and query semantics | Use conditional aggregation, numeric division and zero handling. |
| [SQL-014](<SDE II SQL - Ranked Questions.md#sql-014>) | 19 | Windows and analytical queries | Compare peer-aware RANGE with explicit ROWS and stable ordering. |
| [SQL-021](<SDE II SQL - Ranked Questions.md#sql-021>) | 20 | Indexes and execution plans | Seek after a compound cursor and explain concurrent changes. |
| [SQL-030](<SDE II SQL - Ranked Questions.md#sql-030>) | 21 | Transactions and locking | Draw a wait cycle and define safe retry scope. |
| [SQL-042](<SDE II SQL - Ranked Questions.md#sql-042>) | 22 | Subqueries and set operations | Compare logical formulations and observed plan choices. |
| [SQL-037](<SDE II SQL - Ranked Questions.md#sql-037>) | 23 | Schema and constraints | Preview survivor mapping, migrate references and protect uniqueness. |
| [SQL-004](<SDE II SQL - Ranked Questions.md#sql-004>) | 24 | Joins and missing data | Count duplicate matches and unmatched nulls explicitly. |
| [SQL-015](<SDE II SQL - Ranked Questions.md#sql-015>) | 25 | Windows and analytical queries | Use LAG, partition boundaries and date arithmetic. |
| [SQL-022](<SDE II SQL - Ranked Questions.md#sql-022>) | 26 | Indexes and execution plans | Use half-open bounds and distinguish eligibility from plan selection. |
| [SQL-031](<SDE II SQL - Ranked Questions.md#sql-031>) | 27 | Transactions and locking | Trace blocking versus a stale zero-row update. |
| [SQL-038](<SDE II SQL - Ranked Questions.md#sql-038>) | 28 | Schema and constraints | Separate row deletion, table reset and schema removal. |
| [SQL-043](<SDE II SQL - Ranked Questions.md#sql-043>) | 29 | Subqueries and set operations | Predict set and multiset cardinalities. |
| [SQL-046](<SDE II SQL - Ranked Questions.md#sql-046>) | 30 | Scaling and database design | Balance query cost, refresh lag and write complexity. |
| [SQL-023](<SDE II SQL - Ranked Questions.md#sql-023>) | 31 | Indexes and execution plans | Connect selectivity and visibility information to heap access. |
| [SQL-032](<SDE II SQL - Ranked Questions.md#sql-032>) | 32 | Transactions and locking | Explain tuple versions, snapshots and reclamation. |
| [SQL-016](<SDE II SQL - Ranked Questions.md#sql-016>) | 33 | Windows and analytical queries | Deduplicate dates, derive islands and count days. |
| [SQL-044](<SDE II SQL - Ranked Questions.md#sql-044>) | 34 | Subqueries and set operations | Use a recursive CTE, seed, termination and visited IDs. |
| [SQL-005](<SDE II SQL - Ranked Questions.md#sql-005>) | 35 | Joins and missing data | Correlate a bounded lookup and preserve the outer row. |
| [SQL-047](<SDE II SQL - Ranked Questions.md#sql-047>) | 36 | Scaling and database design | Verify pruning and account for cross-partition constraints. |
| [SQL-039](<SDE II SQL - Ranked Questions.md#sql-039>) | 37 | Schema and constraints | Return the original outcome and distinguish conflicting payloads. |
| [SQL-024](<SDE II SQL - Ranked Questions.md#sql-024>) | 38 | Indexes and execution plans | Compare cardinality, order, indexes and spill risk. |
| [SQL-009](<SDE II SQL - Ranked Questions.md#sql-009>) | 39 | Grouping and query semantics | Separate name visibility from physical execution. |
| [SQL-033](<SDE II SQL - Ranked Questions.md#sql-033>) | 40 | Transactions and locking | Atomically claim work and design lease recovery and deduplication. |
| [SQL-048](<SDE II SQL - Ranked Questions.md#sql-048>) | 41 | Scaling and database design | Separate explicit execution, transaction control and implicit effects. |
| [SQL-025](<SDE II SQL - Ranked Questions.md#sql-025>) | 42 | Indexes and execution plans | Compare predicate implication, parameterized plans and write overhead. |
| [SQL-040](<SDE II SQL - Ranked Questions.md#sql-040>) | 43 | Schema and constraints | Stage compatibility, backfill, validation and enforcement. |
| [SQL-017](<SDE II SQL - Ranked Questions.md#sql-017>) | 44 | Windows and analytical queries | Generate a calendar and join at daily grain. |
| [SQL-010](<SDE II SQL - Ranked Questions.md#sql-010>) | 45 | Grouping and query semantics | Trace unknown equality and protect a ratio denominator. |
| [SQL-045](<SDE II SQL - Ranked Questions.md#sql-045>) | 46 | Subqueries and set operations | Use relational division and explain vacuous truth. |
| [SQL-034](<SDE II SQL - Ranked Questions.md#sql-034>) | 47 | Transactions and locking | Recover from an error without silently discarding unrelated work. |
| [SQL-049](<SDE II SQL - Ranked Questions.md#sql-049>) | 48 | Scaling and database design | Use composite foreign keys and tenant-scoped joins. |
| [SQL-026](<SDE II SQL - Ranked Questions.md#sql-026>) | 49 | Indexes and execution plans | Compare representative parameters and explain plan sensitivity. |
| [SQL-050](<SDE II SQL - Ranked Questions.md#sql-050>) | 50 | Scaling and database design | Choose sources of truth by invariants, query patterns and recovery needs. |
