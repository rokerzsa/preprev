# Microservices coverage and prompt review

[Ranked questions](<SDE II Microservices - Ranked Questions.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

## Selection decisions

Follow checkout across business boundaries, from the first request to a verified outcome. Keep the trade-offs between service contracts here. Kafka delivery internals, distributed algorithms, HTTP mechanics and Redis implementation each have a dedicated bank.

## Verification strategy

Exercise lost responses, duplicate effects, delayed callbacks, overlapping holds and retry amplification with local fixtures. Check arithmetic independently of example prose. Verify ranked prompts, navigation and rendered answer groups.

| ID | Rank | Topic | Required demonstration |
| --- | ---: | --- | --- |
| [MS-001](<SDE II Microservices - Ranked Questions.md#ms-001>) | 1 | Boundaries and ownership | Weigh independent deployment against failure modes, team size and operational cost. |
| [MS-017](<SDE II Microservices - Ranked Questions.md#ms-017>) | 2 | Transactions and recovery | Trace an unknown outcome, status lookup, late callback and guarded fulfilment. |
| [MS-002](<SDE II Microservices - Ranked Questions.md#ms-002>) | 3 | Boundaries and ownership | Start from business invariants and independent change rather than table count. |
| [MS-018](<SDE II Microservices - Ranked Questions.md#ms-018>) | 4 | Transactions and recovery | Explain committed local steps, compensation and pending repair. |
| [MS-009](<SDE II Microservices - Ranked Questions.md#ms-009>) | 5 | Contracts and communication | Separate an immediate decision from deferred reactions and define failure behavior. |
| [MS-019](<SDE II Microservices - Ranked Questions.md#ms-019>) | 6 | Transactions and recovery | Show both dual-write failure windows, an outbox and a duplicate-safe receiver. |
| [MS-028](<SDE II Microservices - Ranked Questions.md#ms-028>) | 7 | Resilience and capacity | Compute the maximum and set an owner, deadline, jitter and retry budget. |
| [MS-029](<SDE II Microservices - Ranked Questions.md#ms-029>) | 8 | Resilience and capacity | Trace closed, open and half-open behavior, isolation and fallback. |
| [MS-003](<SDE II Microservices - Ranked Questions.md#ms-003>) | 9 | Boundaries and ownership | Separate infrastructure sharing from authority to write and migrate. |
| [MS-010](<SDE II Microservices - Ranked Questions.md#ms-010>) | 10 | Contracts and communication | Locate authentication, discovery, load balancing, authorization and version compatibility. |
| [MS-020](<SDE II Microservices - Ranked Questions.md#ms-020>) | 11 | Transactions and recovery | Claim an intent atomically, reject conflicting reuse and replay a stable result. |
| [MS-037](<SDE II Microservices - Ranked Questions.md#ms-037>) | 12 | Queries and consistency | Compare authoritative state, versions and delivery evidence. |
| [MS-043](<SDE II Microservices - Ranked Questions.md#ms-043>) | 13 | Delivery and diagnosis | Slice traces by version and instance, test mixed releases and confirm recovery. |
| [MS-021](<SDE II Microservices - Ranked Questions.md#ms-021>) | 14 | Transactions and recovery | Compare workflow visibility, coupling and recovery responsibility. |
| [MS-004](<SDE II Microservices - Ranked Questions.md#ms-004>) | 15 | Boundaries and ownership | Choose a seam, migrate state and define rollback ownership. |
| [MS-011](<SDE II Microservices - Ranked Questions.md#ms-011>) | 16 | Contracts and communication | Distinguish durable capture from replay, fan-out and compliance needs. |
| [MS-030](<SDE II Microservices - Ranked Questions.md#ms-030>) | 17 | Resilience and capacity | Quantify concurrency, pool limits, downstream load and admission control. |
| [MS-022](<SDE II Microservices - Ranked Questions.md#ms-022>) | 18 | Transactions and recovery | Compare atomicity, participant support, visibility and compensation. |
| [MS-012](<SDE II Microservices - Ranked Questions.md#ms-012>) | 19 | Contracts and communication | Stage a compatible migration and prove consumer readiness. |
| [MS-038](<SDE II Microservices - Ranked Questions.md#ms-038>) | 20 | Queries and consistency | Compare request-time composition and a maintained read model. |
| [MS-031](<SDE II Microservices - Ranked Questions.md#ms-031>) | 21 | Resilience and capacity | Calculate the critical path and propagate remaining time. |
| [MS-044](<SDE II Microservices - Ranked Questions.md#ms-044>) | 22 | Delivery and diagnosis | Connect request spans to asynchronous work and business IDs. |
| [MS-005](<SDE II Microservices - Ranked Questions.md#ms-005>) | 23 | Boundaries and ownership | Find shared schemas, chatty boundaries and coordinated release dependencies. |
| [MS-023](<SDE II Microservices - Ranked Questions.md#ms-023>) | 24 | Transactions and recovery | Bind inbox deduplication to local changes and isolate external effects. |
| [MS-013](<SDE II Microservices - Ranked Questions.md#ms-013>) | 25 | Contracts and communication | Separate endpoint resolution, selection and routing from safe retries. |
| [MS-032](<SDE II Microservices - Ranked Questions.md#ms-032>) | 26 | Resilience and capacity | Bound concurrency, queues and optional work independently. |
| [MS-039](<SDE II Microservices - Ranked Questions.md#ms-039>) | 27 | Queries and consistency | Use a version token, status endpoint or bounded authoritative read. |
| [MS-045](<SDE II Microservices - Ranked Questions.md#ms-045>) | 28 | Delivery and diagnosis | Combine consumer contracts, provider verification and mixed-version integration tests. |
| [MS-024](<SDE II Microservices - Ranked Questions.md#ms-024>) | 29 | Transactions and recovery | Differentiate authorization, capture, irrecoverable failure and reconciliation. |
| [MS-014](<SDE II Microservices - Ranked Questions.md#ms-014>) | 30 | Contracts and communication | Preserve workload identity, user scope and object-level checks. |
| [MS-006](<SDE II Microservices - Ranked Questions.md#ms-006>) | 31 | Boundaries and ownership | Compare shared invariants and coordinated changes with independent scaling needs. |
| [MS-033](<SDE II Microservices - Ranked Questions.md#ms-033>) | 32 | Resilience and capacity | Calculate spare throughput and throttle replay against live demand. |
| [MS-040](<SDE II Microservices - Ranked Questions.md#ms-040>) | 33 | Queries and consistency | Separate command validation, query shapes and historical reconstruction. |
| [MS-046](<SDE II Microservices - Ranked Questions.md#ms-046>) | 34 | Delivery and diagnosis | Expand, backfill, validate and contract with a rollback window. |
| [MS-025](<SDE II Microservices - Ranked Questions.md#ms-025>) | 35 | Transactions and recovery | Define a single dispatch decision, conditional transitions and a customer-visible outcome. |
| [MS-015](<SDE II Microservices - Ranked Questions.md#ms-015>) | 36 | Contracts and communication | Batch by owner, preserve partial errors and bound request size. |
| [MS-034](<SDE II Microservices - Ranked Questions.md#ms-034>) | 37 | Resilience and capacity | Classify optional data, authoritative commitments and safe degradation. |
| [MS-047](<SDE II Microservices - Ranked Questions.md#ms-047>) | 38 | Delivery and diagnosis | Use matched cohorts, business metrics, stop criteria and pending work recovery. |
| [MS-041](<SDE II Microservices - Ranked Questions.md#ms-041>) | 39 | Queries and consistency | Distinguish full snapshots from deltas and repair missing history. |
| [MS-007](<SDE II Microservices - Ranked Questions.md#ms-007>) | 40 | Boundaries and ownership | Identify semantic coupling, independently versioned contracts and infrastructure reuse. |
| [MS-026](<SDE II Microservices - Ranked Questions.md#ms-026>) | 41 | Transactions and recovery | Make pending recovery durable, observable and safe for operators. |
| [MS-035](<SDE II Microservices - Ranked Questions.md#ms-035>) | 42 | Resilience and capacity | Apply average concurrency, total database limits and load testing. |
| [MS-016](<SDE II Microservices - Ranked Questions.md#ms-016>) | 43 | Contracts and communication | Match caller expectations, interoperability and delivery guarantees. |
| [MS-048](<SDE II Microservices - Ranked Questions.md#ms-048>) | 44 | Delivery and diagnosis | Distinguish restart, routing and graceful shutdown decisions. |
| [MS-042](<SDE II Microservices - Ranked Questions.md#ms-042>) | 45 | Queries and consistency | Use completeness watermarks, immutable references and reconciliation. |
| [MS-008](<SDE II Microservices - Ranked Questions.md#ms-008>) | 46 | Boundaries and ownership | Translate at a boundary and handle unmappable or ambiguous state. |
| [MS-036](<SDE II Microservices - Ranked Questions.md#ms-036>) | 47 | Resilience and capacity | Separate per-tenant fairness, global capacity and downstream protection. |
| [MS-049](<SDE II Microservices - Ranked Questions.md#ms-049>) | 48 | Delivery and diagnosis | Define eligible attempts, business success, latency and a usable error budget. |
| [MS-027](<SDE II Microservices - Ranked Questions.md#ms-027>) | 49 | Transactions and recovery | Guard the seat transition by hold identity and reconcile a late payment. |
| [MS-050](<SDE II Microservices - Ranked Questions.md#ms-050>) | 50 | Delivery and diagnosis | Integrate ownership, contracts, failure states, recovery and rollout tests. |
