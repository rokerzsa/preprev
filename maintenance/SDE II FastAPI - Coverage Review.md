# FastAPI coverage and prompt review

[Ranked questions](<SDE II FastAPI - Ranked Questions.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

## Selection decisions

Keep coroutine syntax and Python object mechanics in Python. Use ASGI request traces to connect routing, validation, dependency resolution, execution, response handling and teardown. Distinguish invalid input from a server response defect. Separate request cleanup from partial dependency acquisition and transaction commit. Include a queue decision and a task ordering failure because acceptance durability and execution order require different remedies. Keep SQL plans, general HTTP theory and distributed delivery algorithms in their own banks.

## Verification strategy

Exercise the ASGI app locally with HTTPX and TestClient. Use explicit event ordering to check loop responsiveness, request caches, cleanup after exceptions and stream boundaries. Compare validation locations, status codes and actual response bodies. Use isolated fixtures for persistence and label scenarios requiring an external proxy, worker fleet or load generator.

| ID | Rank | Topic | Required demonstration |
| --- | ---: | --- | --- |
| [FASTAPI-001](<SDE II FastAPI - Ranked Questions.md#fastapi-001>) | 1 | ASGI and execution | Compare loop blocking, awaited I/O and worker offload. |
| [FASTAPI-002](<SDE II FastAPI - Ranked Questions.md#fastapi-002>) | 2 | ASGI and execution | Trace receive, routing, validation, invocation and send. |
| [FASTAPI-021](<SDE II FastAPI - Ranked Questions.md#fastapi-021>) | 3 | Dependencies and lifecycle | Count calls per request and distinguish process state. |
| [FASTAPI-013](<SDE II FastAPI - Ranked Questions.md#fastapi-013>) | 4 | Pydantic and responses | Trace nested error locations, coercion and strictness. |
| [FASTAPI-022](<SDE II FastAPI - Ranked Questions.md#fastapi-022>) | 5 | Dependencies and lifecycle | Verify teardown on success and failure and distinguish scopes. |
| [FASTAPI-003](<SDE II FastAPI - Ranked Questions.md#fastapi-003>) | 6 | ASGI and execution | Compare framework dispatch with a direct call. |
| [FASTAPI-014](<SDE II FastAPI - Ranked Questions.md#fastapi-014>) | 7 | Pydantic and responses | Test filtering, direct response bypass and invalid output. |
| [FASTAPI-007](<SDE II FastAPI - Ranked Questions.md#fastapi-007>) | 8 | Routing and contracts | Distinguish path names, scalar queries and body models. |
| [FASTAPI-027](<SDE II FastAPI - Ranked Questions.md#fastapi-027>) | 9 | Security and middleware | Separate extraction, authentication, scopes and ownership. |
| [FASTAPI-033](<SDE II FastAPI - Ranked Questions.md#fastapi-033>) | 10 | Persistence and testing | Replace the exact callable and restore overrides. |
| [FASTAPI-040](<SDE II FastAPI - Ranked Questions.md#fastapi-040>) | 11 | Background work and streaming | Trace acceptance, execution and crash recovery. |
| [FASTAPI-015](<SDE II FastAPI - Ranked Questions.md#fastapi-015>) | 12 | Pydantic and responses | Separate validation, domain failure and server bugs. |
| [FASTAPI-034](<SDE II FastAPI - Ranked Questions.md#fastapi-034>) | 13 | Persistence and testing | Place commit before success and translate known constraints. |
| [FASTAPI-023](<SDE II FastAPI - Ranked Questions.md#fastapi-023>) | 14 | Dependencies and lifecycle | Trace startup, state access and shutdown. |
| [FASTAPI-004](<SDE II FastAPI - Ranked Questions.md#fastapi-004>) | 15 | ASGI and execution | Compare gather, cancellation and a shared deadline. |
| [FASTAPI-008](<SDE II FastAPI - Ranked Questions.md#fastapi-008>) | 16 | Routing and contracts | Predict first matching route and distinguish path converters. |
| [FASTAPI-016](<SDE II FastAPI - Ranked Questions.md#fastapi-016>) | 17 | Pydantic and responses | Use fields set, exclude_unset and revalidation. |
| [FASTAPI-028](<SDE II FastAPI - Ranked Questions.md#fastapi-028>) | 18 | Security and middleware | Trace allowed origins, credentials and headers. |
| [FASTAPI-035](<SDE II FastAPI - Ranked Questions.md#fastapi-035>) | 19 | Persistence and testing | Separate engine, pool, session and transaction. |
| [FASTAPI-029](<SDE II FastAPI - Ranked Questions.md#fastapi-029>) | 20 | Security and middleware | Trace wrapping, handled errors and cleanup. |
| [FASTAPI-045](<SDE II FastAPI - Ranked Questions.md#fastapi-045>) | 21 | Operations and deployment | Multiply per-process resources and compare load evidence. |
| [FASTAPI-017](<SDE II FastAPI - Ranked Questions.md#fastapi-017>) | 22 | Pydantic and responses | Separate raw input, parsed fields and cross-field rules. |
| [FASTAPI-036](<SDE II FastAPI - Ranked Questions.md#fastapi-036>) | 23 | Persistence and testing | Exercise lifespan explicitly and share the correct event loop. |
| [FASTAPI-005](<SDE II FastAPI - Ranked Questions.md#fastapi-005>) | 24 | ASGI and execution | Identify CPU saturation and measure event-loop delay. |
| [FASTAPI-041](<SDE II FastAPI - Ranked Questions.md#fastapi-041>) | 25 | Background work and streaming | Bound batches and clean up on cancellation. |
| [FASTAPI-009](<SDE II FastAPI - Ranked Questions.md#fastapi-009>) | 26 | Routing and contracts | Show inclusion semantics and route-level access checks. |
| [FASTAPI-024](<SDE II FastAPI - Ranked Questions.md#fastapi-024>) | 27 | Dependencies and lifecycle | Distinguish request-wide work, enforcement and injected results. |
| [FASTAPI-018](<SDE II FastAPI - Ranked Questions.md#fastapi-018>) | 28 | Pydantic and responses | Inspect response validation separately from request errors. |
| [FASTAPI-037](<SDE II FastAPI - Ranked Questions.md#fastapi-037>) | 29 | Persistence and testing | Load required relationships before mapping to a DTO. |
| [FASTAPI-030](<SDE II FastAPI - Ranked Questions.md#fastapi-030>) | 30 | Security and middleware | Propagate required scopes and enforce them explicitly. |
| [FASTAPI-010](<SDE II FastAPI - Ranked Questions.md#fastapi-010>) | 31 | Routing and contracts | Trace multipart encoding, spooling and incremental reads. |
| [FASTAPI-046](<SDE II FastAPI - Ranked Questions.md#fastapi-046>) | 32 | Operations and deployment | Connect four symptoms to measurements and controlled experiments. |
| [FASTAPI-042](<SDE II FastAPI - Ranked Questions.md#fastapi-042>) | 33 | Background work and streaming | Separate connection lifecycle from shared fan-out. |
| [FASTAPI-019](<SDE II FastAPI - Ranked Questions.md#fastapi-019>) | 34 | Pydantic and responses | Predict Python objects, JSON-compatible data and wire text. |
| [FASTAPI-038](<SDE II FastAPI - Ranked Questions.md#fastapi-038>) | 35 | Persistence and testing | Compare test savepoints, fresh databases and independent verification. |
| [FASTAPI-025](<SDE II FastAPI - Ranked Questions.md#fastapi-025>) | 36 | Dependencies and lifecycle | Trace partial acquisition and reverse unwinding. |
| [FASTAPI-047](<SDE II FastAPI - Ranked Questions.md#fastapi-047>) | 37 | Operations and deployment | Validate settings once and avoid stale cached test values. |
| [FASTAPI-011](<SDE II FastAPI - Ranked Questions.md#fastapi-011>) | 38 | Routing and contracts | Compare generated schemas, documented responses and actual bytes. |
| [FASTAPI-031](<SDE II FastAPI - Ranked Questions.md#fastapi-031>) | 39 | Security and middleware | Locate exception middleware and return a response at the correct layer. |
| [FASTAPI-043](<SDE II FastAPI - Ranked Questions.md#fastapi-043>) | 40 | Background work and streaming | Trace ordered execution after the response is sent. |
| [FASTAPI-006](<SDE II FastAPI - Ranked Questions.md#fastapi-006>) | 41 | ASGI and execution | Measure shared thread capacity and avoid unbounded queues. |
| [FASTAPI-012](<SDE II FastAPI - Ranked Questions.md#fastapi-012>) | 42 | Routing and contracts | Use explicit parameter sources and verify aliases. |
| [FASTAPI-020](<SDE II FastAPI - Ranked Questions.md#fastapi-020>) | 43 | Pydantic and responses | Use a discriminated union and test the wrong branch. |
| [FASTAPI-048](<SDE II FastAPI - Ranked Questions.md#fastapi-048>) | 44 | Operations and deployment | Distinguish root_path, router prefix and trusted forwarded headers. |
| [FASTAPI-039](<SDE II FastAPI - Ranked Questions.md#fastapi-039>) | 45 | Persistence and testing | Persist a scoped key and handle conflicting payloads atomically. |
| [FASTAPI-026](<SDE II FastAPI - Ranked Questions.md#fastapi-026>) | 46 | Dependencies and lifecycle | Separate immutable configuration from invocation data. |
| [FASTAPI-044](<SDE II FastAPI - Ranked Questions.md#fastapi-044>) | 47 | Background work and streaming | Match communication direction, replay and backpressure. |
| [FASTAPI-049](<SDE II FastAPI - Ranked Questions.md#fastapi-049>) | 48 | Operations and deployment | Coordinate admission, drain time and lifespan cleanup. |
| [FASTAPI-032](<SDE II FastAPI - Ranked Questions.md#fastapi-032>) | 49 | Security and middleware | Exercise context isolation, reset and redaction. |
| [FASTAPI-050](<SDE II FastAPI - Ranked Questions.md#fastapi-050>) | 50 | Operations and deployment | Hold request mix constant and inspect tail latency and errors. |
