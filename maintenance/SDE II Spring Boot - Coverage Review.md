# Spring Boot coverage and prompt review

[Ranked questions](<SDE II Spring Boot - Ranked Questions.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

## Selection decisions

Retain SPRING-014 from the checkout rehearsal. Separate a missing proxy boundary, exception policy and rollback-only behavior because each predicts a different committed result. Combine field injection and setter injection with constructor selection. Fold standalone stereotype definitions into registration. Cover a missing profile bean separately from property precedence. Use one incident for connection starvation and leave query plans to SQL. Move persistence-context behavior, N+1 and fetch plans to JPA. Leave cross-service retries to Microservices and eviction algorithms to Redis. Defer XML trivia, custom class loaders and detailed multi-datasource wiring.

## Verification strategy

Use Java 21 and Boot 4.0.6 for repeatable fixtures. Inspect committed rows outside test-managed transactions. Use controlled collaborators for async and client behavior. Identify deployment, external database and incident scenarios explicitly when simulated. Keep exact neutral prompt text separate from the answer folds.

| ID | Rank | Topic | Required demonstration |
| --- | ---: | --- | --- |
| [SPRING-014](<SDE II Spring Boot - Ranked Questions.md#spring-014>) | 1 | Proxies and transactions | Draw proxy and repository boundaries and compare committed rows. |
| [SPRING-001](<SDE II Spring Boot - Ranked Questions.md#spring-001>) | 2 | Container and dependency injection | Separate container, starter, bootstrap, conditions and readiness. |
| [SPRING-002](<SDE II Spring Boot - Ranked Questions.md#spring-002>) | 3 | Container and dependency injection | Demonstrate required dependencies and explicit construction. |
| [SPRING-009](<SDE II Spring Boot - Ranked Questions.md#spring-009>) | 4 | Boot configuration and startup | Inspect classpath and bean conditions in the evaluation report. |
| [SPRING-023](<SDE II Spring Boot - Ranked Questions.md#spring-023>) | 5 | MVC and API contracts | Follow filters, dispatcher, handler adapter and converters. |
| [SPRING-003](<SDE II Spring Boot - Ranked Questions.md#spring-003>) | 6 | Container and dependency injection | Resolve candidates with primary, qualifier and collections. |
| [SPRING-017](<SDE II Spring Boot - Ranked Questions.md#spring-017>) | 7 | Proxies and transactions | Distinguish exception matching from rollback-only state. |
| [SPRING-004](<SDE II Spring Boot - Ranked Questions.md#spring-004>) | 8 | Container and dependency injection | Own third-party construction and explain stereotype semantics. |
| [SPRING-024](<SDE II Spring Boot - Ranked Questions.md#spring-024>) | 9 | MVC and API contracts | Distinguish parsing, cascading validation and domain conflicts. |
| [SPRING-018](<SDE II Spring Boot - Ranked Questions.md#spring-018>) | 10 | Proxies and transactions | Compare physical transactions, suspension and savepoint support. |
| [SPRING-005](<SDE II Spring Boot - Ranked Questions.md#spring-005>) | 11 | Container and dependency injection | Trace interleaving and separate scope from synchronization. |
| [SPRING-010](<SDE II Spring Boot - Ranked Questions.md#spring-010>) | 12 | Boot configuration and startup | Inspect root cause, effective environment and condition outcomes. |
| [SPRING-030](<SDE II Spring Boot - Ranked Questions.md#spring-030>) | 13 | Spring Security | Trace matcher order, security context, entry point and access denial. |
| [SPRING-006](<SDE II Spring Boot - Ranked Questions.md#spring-006>) | 14 | Container and dependency injection | Extract orchestration and assess deferred lookup. |
| [SPRING-011](<SDE II Spring Boot - Ranked Questions.md#spring-011>) | 15 | Boot configuration and startup | Demonstrate typed duration binding and fail-fast constraints. |
| [SPRING-019](<SDE II Spring Boot - Ranked Questions.md#spring-019>) | 16 | Proxies and transactions | Trace advice chain, proxy type and dispatch limits. |
| [SPRING-034](<SDE II Spring Boot - Ranked Questions.md#spring-034>) | 17 | Async, caching and HTTP clients | Compare proxy bypass, disabled async and immediate join. |
| [SPRING-041](<SDE II Spring Boot - Ranked Questions.md#spring-041>) | 18 | Testing and diagnostics | State which real collaborators each test exercises. |
| [SPRING-012](<SDE II Spring Boot - Ranked Questions.md#spring-012>) | 19 | Boot configuration and startup | Resolve ordinary property precedence and origin. |
| [SPRING-025](<SDE II Spring Boot - Ranked Questions.md#spring-025>) | 20 | MVC and API contracts | Choose hooks by lifecycle and exception visibility. |
| [SPRING-020](<SDE II Spring Boot - Ranked Questions.md#spring-020>) | 21 | Proxies and transactions | Trace shared rollback-only marker to commit. |
| [SPRING-035](<SDE II Spring Boot - Ranked Questions.md#spring-035>) | 22 | Async, caching and HTTP clients | Prove tenant isolation, proxy hits and commit-aware invalidation. |
| [SPRING-007](<SDE II Spring Boot - Ranked Questions.md#spring-007>) | 23 | Container and dependency injection | Order lifecycle callbacks and identify proxy availability. |
| [SPRING-026](<SDE II Spring Boot - Ranked Questions.md#spring-026>) | 24 | MVC and API contracts | Apply controller contracts and representation boundaries. |
| [SPRING-031](<SDE II Spring Boot - Ranked Questions.md#spring-031>) | 25 | Spring Security | Separate automatic credentials, origin checks and preflight. |
| [SPRING-036](<SDE II Spring Boot - Ranked Questions.md#spring-036>) | 26 | Async, caching and HTTP clients | Relate blocking waits, composition and execution model. |
| [SPRING-042](<SDE II Spring Boot - Ranked Questions.md#spring-042>) | 27 | Testing and diagnostics | Correlate acquisition, usage, query and thread evidence. |
| [SPRING-008](<SDE II Spring Boot - Ranked Questions.md#spring-008>) | 28 | Container and dependency injection | Compare provider lookup, scoped proxies and destruction ownership. |
| [SPRING-027](<SDE II Spring Boot - Ranked Questions.md#spring-027>) | 29 | MVC and API contracts | Separate request consumption from response negotiation. |
| [SPRING-013](<SDE II Spring Boot - Ranked Questions.md#spring-013>) | 30 | Boot configuration and startup | Separate component scan boundaries from auto-configuration packages. |
| [SPRING-037](<SDE II Spring Boot - Ranked Questions.md#spring-037>) | 31 | Async, caching and HTTP clients | Map timeouts to stages and a total budget. |
| [SPRING-032](<SDE II Spring Boot - Ranked Questions.md#spring-032>) | 32 | Spring Security | Distinguish route rules, method authorization and data scoping. |
| [SPRING-043](<SDE II Spring Boot - Ranked Questions.md#spring-043>) | 33 | Testing and diagnostics | Assert mapping, JSON, validation, service invocation and security context. |
| [SPRING-021](<SDE II Spring Boot - Ranked Questions.md#spring-021>) | 34 | Proxies and transactions | Distinguish atomicity, isolation and a guarded update. |
| [SPRING-038](<SDE II Spring Boot - Ranked Questions.md#spring-038>) | 35 | Async, caching and HTTP clients | Separate task decoration, security and worker transaction ownership. |
| [SPRING-044](<SDE II Spring Boot - Ranked Questions.md#spring-044>) | 36 | Testing and diagnostics | Choose health groups, access controls and restart behavior. |
| [SPRING-048](<SDE II Spring Boot - Ranked Questions.md#spring-048>) | 37 | Scheduling and lifecycle | Separate per-instance triggers from distributed coordination. |
| [SPRING-015](<SDE II Spring Boot - Ranked Questions.md#spring-015>) | 38 | Boot configuration and startup | Contrast intercepted configuration methods and parameter injection. |
| [SPRING-028](<SDE II Spring Boot - Ranked Questions.md#spring-028>) | 39 | MVC and API contracts | Separate conversion, defaults, range validation and permitted sort keys. |
| [SPRING-045](<SDE II Spring Boot - Ranked Questions.md#spring-045>) | 40 | Testing and diagnostics | Distinguish flush, commit, rollback and independent reads. |
| [SPRING-039](<SDE II Spring Boot - Ranked Questions.md#spring-039>) | 41 | Async, caching and HTTP clients | Identify subscription timing and bounded scheduler offload. |
| [SPRING-022](<SDE II Spring Boot - Ranked Questions.md#spring-022>) | 42 | Proxies and transactions | Compare transaction phases, missing transactions and durable handoff. |
| [SPRING-033](<SDE II Spring Boot - Ranked Questions.md#spring-033>) | 43 | Spring Security | Separate decoder validators from authority mapping. |
| [SPRING-046](<SDE II Spring Boot - Ranked Questions.md#spring-046>) | 44 | Testing and diagnostics | Distinguish startup steps, external calls and first-request costs. |
| [SPRING-049](<SDE II Spring Boot - Ranked Questions.md#spring-049>) | 45 | Scheduling and lifecycle | Trace job identity, checkpoints and nontransactional side effects. |
| [SPRING-016](<SDE II Spring Boot - Ranked Questions.md#spring-016>) | 46 | Boot configuration and startup | Design a conditional auto-configuration and context runner matrix. |
| [SPRING-040](<SDE II Spring Boot - Ranked Questions.md#spring-040>) | 47 | Async, caching and HTTP clients | Distinguish submission rejection, future failure and void exception handlers. |
| [SPRING-047](<SDE II Spring Boot - Ranked Questions.md#spring-047>) | 48 | Testing and diagnostics | Verify migrations, dialect and test database replacement. |
| [SPRING-029](<SDE II Spring Boot - Ranked Questions.md#spring-029>) | 49 | MVC and API contracts | Trace exception resolver boundaries and security-specific handlers. |
| [SPRING-050](<SDE II Spring Boot - Ranked Questions.md#spring-050>) | 50 | Scheduling and lifecycle | Sequence readiness, draining, executor stop and resource disposal. |
