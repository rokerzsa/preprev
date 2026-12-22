# JPA and Hibernate coverage and prompt review

[Ranked questions](<SDE II JPA and Hibernate - Ranked Questions.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

## Selection decisions

Start with a measurable N+1 incident. Split collection pagination from fetch planning because a correct unpaged join can still be unsafe with a limit. Separate provider state transitions from repository newness detection. Distinguish flush timing, isolation and stale identity-map state. Include ownership, cascades, composite keys and value types as separate mapping decisions. Keep SQL plan analysis in SQL and proxy interception in Spring Boot. Avoid legacy Session API trivia.

## Verification strategy

Count statements with a fresh persistence context after setup. Use parents with zero, one and several children. Compare joined results and ordered pages with the seed data. Check durable writes in another context. Overlap versioned edits with two transactions and assert the losing operation and final state. Distinguish H2 observations from database-specific lock, cache and network behavior.

| ID | Rank | Topic | Required demonstration |
| --- | ---: | --- | --- |
| [JPA-017](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-017>) | 1 | Fetching and query performance | Count cold reads and compare inner and left fetch joins. |
| [JPA-001](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-001>) | 2 | Persistence context and entity states | Trace a repository lookup through the provider and driver. |
| [JPA-002](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-002>) | 3 | Persistence context and entity states | Predict contains, flush and detached mutations. |
| [JPA-003](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-003>) | 4 | Persistence context and entity states | Compare object identities and final stored values. |
| [JPA-004](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-004>) | 5 | Persistence context and entity states | Trace dirty checking and a detached counterexample. |
| [JPA-036](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-036>) | 6 | Transactions and concurrency | Observe SQL inside a transaction and verify rollback independently. |
| [JPA-018](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-018>) | 7 | Fetching and query performance | Distinguish availability guarantees from SQL strategy. |
| [JPA-009](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-009>) | 8 | Relationships and mappings | Map mappedBy and the join column with a helper. |
| [JPA-037](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-037>) | 9 | Transactions and concurrency | Run two overlapping transactions and inspect the version predicate. |
| [JPA-031](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-031>) | 10 | Pagination and read models | Page ordered IDs, fetch details and restore order. |
| [JPA-019](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-019>) | 11 | Fetching and query performance | Reproduce detached access and map inside the unit of work. |
| [JPA-023](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-023>) | 12 | Spring Data and query design | Test newness detection and Persistable. |
| [JPA-010](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-010>) | 13 | Relationships and mappings | Compare child lifecycle effects and deletion SQL. |
| [JPA-005](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-005>) | 14 | Persistence context and entity states | Count SQL and compare references before and after clearing. |
| [JPA-038](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-038>) | 15 | Transactions and concurrency | Compare waiting, conflicts and affected rows. |
| [JPA-024](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-024>) | 16 | Spring Data and query design | Compare method parsing, entity attributes and physical columns. |
| [JPA-032](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-032>) | 17 | Pagination and read models | Inspect selected columns and management state. |
| [JPA-025](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-025>) | 18 | Spring Data and query design | Flush, execute bulk DML, clear and reload. |
| [JPA-026](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-026>) | 19 | Spring Data and query design | Inspect unrelated pending work and constraint timing. |
| [JPA-020](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-020>) | 20 | Fetching and query performance | Define graph scope and verify loaded attributes. |
| [JPA-047](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-047>) | 21 | Batch writes and connections | Separate ORM actions, batch calls and driver traffic. |
| [JPA-011](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-011>) | 22 | Relationships and mappings | Trace allocation and distinguish ID availability from durability. |
| [JPA-033](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-033>) | 23 | Pagination and read models | Compare extra-row detection and count query cardinality. |
| [JPA-006](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-006>) | 24 | Persistence context and entity states | Check proxy initialization and foreign key timing. |
| [JPA-012](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-012>) | 25 | Relationships and mappings | Show unstable bucket placement and identity trade-offs. |
| [JPA-043](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-043>) | 26 | Caching and production diagnostics | Separate context identity, shared state and query results. |
| [JPA-027](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-027>) | 27 | Spring Data and query design | Compose predicates and verify omitted filters. |
| [JPA-021](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-021>) | 28 | Fetching and query performance | Estimate row multiplication and split collection reads. |
| [JPA-039](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-039>) | 29 | Transactions and concurrency | Compare overlapping and unrelated queries before commit. |
| [JPA-013](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-013>) | 30 | Relationships and mappings | Map two associations and enforce pair uniqueness. |
| [JPA-048](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-048>) | 31 | Batch writes and connections | Bound managed state and choose recovery boundaries. |
| [JPA-034](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-034>) | 32 | Pagination and read models | Use a deterministic tuple boundary and test tied timestamps. |
| [JPA-040](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-040>) | 33 | Transactions and concurrency | Separate database isolation from persistence context reuse. |
| [JPA-044](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-044>) | 34 | Caching and production diagnostics | Correlate spans with row volume and connection usage. |
| [JPA-014](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-014>) | 35 | Relationships and mappings | Contrast discriminator, joins and unions. |
| [JPA-022](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-022>) | 36 | Fetching and query performance | Count secondary reads and reason about unused data. |
| [JPA-028](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-028>) | 37 | Spring Data and query design | Compare ON and WHERE for optional children. |
| [JPA-007](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-007>) | 38 | Persistence context and entity states | Load managed state and apply permitted fields with presence checks. |
| [JPA-049](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-049>) | 39 | Batch writes and connections | Measure acquisition and release around real SQL. |
| [JPA-041](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-041>) | 40 | Transactions and concurrency | Order locks and restart a complete idempotent transaction. |
| [JPA-015](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-015>) | 41 | Relationships and mappings | Compare identity and column overrides. |
| [JPA-029](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-029>) | 42 | Spring Data and query design | Separate bind parameters from allowlisted identifiers. |
| [JPA-045](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-045>) | 43 | Caching and production diagnostics | Test fresh contexts, shared cache bypass and external writes. |
| [JPA-008](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-008>) | 44 | Persistence context and entity states | Predict state and reload behavior for two objects. |
| [JPA-016](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-016>) | 45 | Relationships and mappings | Relate composite identity to the parent foreign key. |
| [JPA-035](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-035>) | 46 | Pagination and read models | Compare stream closure, projections and keyset batches. |
| [JPA-042](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-042>) | 47 | Transactions and concurrency | Separate Spring hints, provider dirty checking and database privileges. |
| [JPA-046](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-046>) | 48 | Caching and production diagnostics | Define dialect-sensitive integration evidence. |
| [JPA-050](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-050>) | 49 | Batch writes and connections | Rollback, discard failed state and replay smaller units. |
| [JPA-030](<SDE II JPA and Hibernate - Ranked Questions.md#jpa-030>) | 50 | Spring Data and query design | Compare lifecycle callbacks, bulk updates and immutable change history. |
