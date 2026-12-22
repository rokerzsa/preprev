# FastAPI interview index

[Master question index](<../../00.01 - Master Question Index.md>) · [All interview routes](<../../00.00 - Start Here.md>)

Use FastAPI 0.135.2, Pydantic 2.11.1 and a single asyncio worker unless stated otherwise. Try the question before opening the answer. Ranks reflect study priority.

## Ranks 1 to 10

**1.** [FASTAPI-001](<01 - FastAPI ASGI and execution.md#fastapi-001>) · One slow partner request freezes unrelated endpoints on a single Uvicorn worker. How can an async handler cause this and how would you prove the fix?

**2.** [FASTAPI-002](<01 - FastAPI ASGI and execution.md#fastapi-002>) · What do FastAPI, Starlette, Pydantic and Uvicorn each do when a JSON request arrives? How does ASGI differ from WSGI?

**3.** [FASTAPI-021](<04 - FastAPI Dependencies and lifecycle.md#fastapi-021>) · How does Depends resolve a graph of dependencies when two branches need the same current user? When would you disable caching?

**4.** [FASTAPI-013](<03 - FastAPI Pydantic and responses.md#fastapi-013>) · Design an order body with a nonempty list of items and positive quantities. What happens to missing fields, numeric strings and extra keys?

**5.** [FASTAPI-022](<04 - FastAPI Dependencies and lifecycle.md#fastapi-022>) · A dependency yields a database session and the endpoint fails. When does cleanup run and what changes for a streaming response?

**6.** [FASTAPI-003](<01 - FastAPI ASGI and execution.md#fastapi-003>) · When should a path operation or dependency use def instead of async def? What happens to a synchronous helper called directly inside async code?

**7.** [FASTAPI-014](<03 - FastAPI Pydantic and responses.md#fastapi-014>) · Your ORM object includes a password hash. How can response_model protect the API and what changes if the handler returns JSONResponse directly?

**8.** [FASTAPI-007](<02 - FastAPI Routing and contracts.md#fastapi-007>) · Bind an integer path ID, a bounded query limit and a JSON body in one route. How does FastAPI infer where each value comes from?

**9.** [FASTAPI-027](<05 - FastAPI Security and middleware.md#fastapi-027>) · An endpoint extracts a bearer token. What remains before a caller can read a specific customer order?

**10.** [FASTAPI-033](<06 - FastAPI Persistence and testing.md#fastapi-033>) · How do you test an authenticated route without calling a real identity provider and avoid leaking overrides into the next test?

## Ranks 11 to 25

**11.** [FASTAPI-040](<07 - FastAPI Background work and streaming.md#fastapi-040>) · An API returns 202 and schedules an email with BackgroundTasks. What happens if the worker exits and when would you use a durable queue?

**12.** [FASTAPI-015](<03 - FastAPI Pydantic and responses.md#fastapi-015>) · When should an API return 422, 400, 404, 409 or 500? How would you make the error shape consistent without exposing internals?

**13.** [FASTAPI-034](<06 - FastAPI Persistence and testing.md#fastapi-034>) · Where should a SQLAlchemy transaction commit if success must mean the write is durable? What if commit raises an integrity error?

**14.** [FASTAPI-023](<04 - FastAPI Dependencies and lifecycle.md#fastapi-023>) · How would you create one reusable HTTP client per worker and close it cleanly? Why use lifespan instead of constructing it in each route?

**15.** [FASTAPI-004](<01 - FastAPI ASGI and execution.md#fastapi-004>) · An endpoint combines prices and stock from two APIs. How would you run calls concurrently while bounding latency and handling partial failure?

**16.** [FASTAPI-008](<02 - FastAPI Routing and contracts.md#fastapi-008>) · Why does GET /users/me return a validation error after adding /users/{user_id} with an integer annotation?

**17.** [FASTAPI-016](<03 - FastAPI Pydantic and responses.md#fastapi-016>) · PATCH must distinguish an omitted field from an explicit null and an unchanged default. How would you update only what was supplied?

**18.** [FASTAPI-028](<05 - FastAPI Security and middleware.md#fastapi-028>) · The API works from curl but a browser rejects a credentialed cross-origin request. What do you check on OPTIONS and the actual response?

**19.** [FASTAPI-035](<06 - FastAPI Persistence and testing.md#fastapi-035>) · Two concurrent operations share one AsyncSession and intermittently fail. What owns a session and what can safely be shared?

**20.** [FASTAPI-029](<05 - FastAPI Security and middleware.md#fastapi-029>) · Two middleware layers record timing and request IDs. What order do they run in and what happens if a route raises?

**21.** [FASTAPI-045](<08 - FastAPI Operations and deployment.md#fastapi-045>) · Throughput falls after increasing Uvicorn workers. How do you choose a worker count and budget database connections and memory?

**22.** [FASTAPI-017](<03 - FastAPI Pydantic and responses.md#fastapi-017>) · How do field validators and model validators differ in Pydantic v2? Validate a booking whose end must follow its start.

**23.** [FASTAPI-036](<06 - FastAPI Persistence and testing.md#fastapi-036>) · When would you use TestClient versus HTTPX AsyncClient with ASGITransport? Why might startup state be missing in a passing test?

**24.** [FASTAPI-005](<01 - FastAPI ASGI and execution.md#fastapi-005>) · A CPU-heavy report still hurts latency after converting the handler to async def. Would threads, processes or a job worker help?

**25.** [FASTAPI-041](<07 - FastAPI Background work and streaming.md#fastapi-041>) · How would you stream a large CSV without buffering it all or keeping a database session open after disconnect?

## Ranks 26 to 50

**26.** [FASTAPI-009](<02 - FastAPI Routing and contracts.md#fastapi-009>) · How would you structure APIRouter modules for public and admin endpoints with shared dependencies and versioned prefixes?

**27.** [FASTAPI-024](<04 - FastAPI Dependencies and lifecycle.md#fastapi-024>) · When would you put a check in middleware, a router dependency or a parameter dependency?

**28.** [FASTAPI-018](<03 - FastAPI Pydantic and responses.md#fastapi-018>) · A response fails validation even though the request was accepted. How should you diagnose it and what should the caller see?

**29.** [FASTAPI-037](<06 - FastAPI Persistence and testing.md#fastapi-037>) · Returning an ORM object triggers extra queries or an async lazy-loading error during serialization. How would you change the query and response boundary?

**30.** [FASTAPI-030](<05 - FastAPI Security and middleware.md#fastapi-030>) · A client has a valid token but lacks an endpoint scope. How should Security, Depends and the OpenAPI security scheme work together?

**31.** [FASTAPI-010](<02 - FastAPI Routing and contracts.md#fastapi-010>) · Accept an uploaded CSV and form metadata. Why does a JSON body parameter stop working and how would you bound memory use?

**32.** [FASTAPI-046](<08 - FastAPI Operations and deployment.md#fastapi-046>) · Which signals distinguish event-loop blocking, exhausted thread capacity, database pool waits and a slow upstream?

**33.** [FASTAPI-042](<07 - FastAPI Background work and streaming.md#fastapi-042>) · Design a WebSocket endpoint for room updates. Where do you authorize membership, handle disconnects and coordinate multiple workers?

**34.** [FASTAPI-019](<03 - FastAPI Pydantic and responses.md#fastapi-019>) · When would you use model_dump, model_dump_json or jsonable_encoder for dates and UUIDs? How can double encoding occur?

**35.** [FASTAPI-038](<06 - FastAPI Persistence and testing.md#fastapi-038>) · How would you isolate FastAPI database integration tests when the endpoint commits its own transaction?

**36.** [FASTAPI-025](<04 - FastAPI Dependencies and lifecycle.md#fastapi-025>) · A dependency chain opens two resources and the innermost dependency fails before yielding. Which cleanup blocks execute?

**37.** [FASTAPI-047](<08 - FastAPI Operations and deployment.md#fastapi-047>) · How would you configure environment-specific settings and secrets while keeping application factories and tests predictable?

**38.** [FASTAPI-011](<02 - FastAPI Routing and contracts.md#fastapi-011>) · How is an OpenAPI document built from route declarations? What can drift when a handler manually constructs responses?

**39.** [FASTAPI-031](<05 - FastAPI Security and middleware.md#fastapi-031>) · A handled HTTPException produces JSON but an exception raised in custom middleware becomes a 500. Where should each failure be translated?

**40.** [FASTAPI-043](<07 - FastAPI Background work and streaming.md#fastapi-043>) · Two background tasks were added to a response. The first raises and the second never runs. How would you design failure reporting and retries?

**41.** [FASTAPI-006](<01 - FastAPI ASGI and execution.md#fastapi-006>) · Many synchronous dependencies wait for worker threads even though CPU usage is low. Why can async endpoints also slow down?

**42.** [FASTAPI-012](<02 - FastAPI Routing and contracts.md#fastapi-012>) · Accept repeated tag query parameters, a hyphenated request header and an optional cookie. Which declarations prevent accidental body binding?

**43.** [FASTAPI-020](<03 - FastAPI Pydantic and responses.md#fastapi-020>) · How would you accept card and bank payment payloads with different required fields and generate an unambiguous schema?

**44.** [FASTAPI-048](<08 - FastAPI Operations and deployment.md#fastapi-048>) · After a proxy mounts the API under /api, docs load but schema requests and redirects target the wrong URL. How do you fix it?

**45.** [FASTAPI-039](<06 - FastAPI Persistence and testing.md#fastapi-039>) · Two clients retry the same POST after a timeout. How would you make order creation idempotent across FastAPI workers?

**46.** [FASTAPI-026](<04 - FastAPI Dependencies and lifecycle.md#fastapi-026>) · A tenant-specific rate policy needs configuration and request data. How would you implement a parameterized callable dependency without sharing user state?

**47.** [FASTAPI-044](<07 - FastAPI Background work and streaming.md#fastapi-044>) · When would you choose server-sent events, WebSockets or ordinary polling for job progress? How do clients recover missed updates?

**48.** [FASTAPI-049](<08 - FastAPI Operations and deployment.md#fastapi-049>) · How should readiness, liveness and graceful shutdown behave during a rolling deployment with active requests?

**49.** [FASTAPI-032](<05 - FastAPI Security and middleware.md#fastapi-032>) · How would you verify that logs retain a correlation ID across concurrent requests without leaking tokens or another caller’s context?

**50.** [FASTAPI-050](<08 - FastAPI Operations and deployment.md#fastapi-050>) · The API returns fast locally but p99 jumps under load. How would you build a repeatable load test and decide whether a change helped?

## By topic

**ASGI and execution** · [FASTAPI-001](<01 - FastAPI ASGI and execution.md#fastapi-001>) · [FASTAPI-002](<01 - FastAPI ASGI and execution.md#fastapi-002>) · [FASTAPI-003](<01 - FastAPI ASGI and execution.md#fastapi-003>) · [FASTAPI-004](<01 - FastAPI ASGI and execution.md#fastapi-004>) · [FASTAPI-005](<01 - FastAPI ASGI and execution.md#fastapi-005>) · [FASTAPI-006](<01 - FastAPI ASGI and execution.md#fastapi-006>)

**Dependencies and lifecycle** · [FASTAPI-021](<04 - FastAPI Dependencies and lifecycle.md#fastapi-021>) · [FASTAPI-022](<04 - FastAPI Dependencies and lifecycle.md#fastapi-022>) · [FASTAPI-023](<04 - FastAPI Dependencies and lifecycle.md#fastapi-023>) · [FASTAPI-024](<04 - FastAPI Dependencies and lifecycle.md#fastapi-024>) · [FASTAPI-025](<04 - FastAPI Dependencies and lifecycle.md#fastapi-025>) · [FASTAPI-026](<04 - FastAPI Dependencies and lifecycle.md#fastapi-026>)

**Pydantic and responses** · [FASTAPI-013](<03 - FastAPI Pydantic and responses.md#fastapi-013>) · [FASTAPI-014](<03 - FastAPI Pydantic and responses.md#fastapi-014>) · [FASTAPI-015](<03 - FastAPI Pydantic and responses.md#fastapi-015>) · [FASTAPI-016](<03 - FastAPI Pydantic and responses.md#fastapi-016>) · [FASTAPI-017](<03 - FastAPI Pydantic and responses.md#fastapi-017>) · [FASTAPI-018](<03 - FastAPI Pydantic and responses.md#fastapi-018>) · [FASTAPI-019](<03 - FastAPI Pydantic and responses.md#fastapi-019>) · [FASTAPI-020](<03 - FastAPI Pydantic and responses.md#fastapi-020>)

**Routing and contracts** · [FASTAPI-007](<02 - FastAPI Routing and contracts.md#fastapi-007>) · [FASTAPI-008](<02 - FastAPI Routing and contracts.md#fastapi-008>) · [FASTAPI-009](<02 - FastAPI Routing and contracts.md#fastapi-009>) · [FASTAPI-010](<02 - FastAPI Routing and contracts.md#fastapi-010>) · [FASTAPI-011](<02 - FastAPI Routing and contracts.md#fastapi-011>) · [FASTAPI-012](<02 - FastAPI Routing and contracts.md#fastapi-012>)

**Security and middleware** · [FASTAPI-027](<05 - FastAPI Security and middleware.md#fastapi-027>) · [FASTAPI-028](<05 - FastAPI Security and middleware.md#fastapi-028>) · [FASTAPI-029](<05 - FastAPI Security and middleware.md#fastapi-029>) · [FASTAPI-030](<05 - FastAPI Security and middleware.md#fastapi-030>) · [FASTAPI-031](<05 - FastAPI Security and middleware.md#fastapi-031>) · [FASTAPI-032](<05 - FastAPI Security and middleware.md#fastapi-032>)

**Persistence and testing** · [FASTAPI-033](<06 - FastAPI Persistence and testing.md#fastapi-033>) · [FASTAPI-034](<06 - FastAPI Persistence and testing.md#fastapi-034>) · [FASTAPI-035](<06 - FastAPI Persistence and testing.md#fastapi-035>) · [FASTAPI-036](<06 - FastAPI Persistence and testing.md#fastapi-036>) · [FASTAPI-037](<06 - FastAPI Persistence and testing.md#fastapi-037>) · [FASTAPI-038](<06 - FastAPI Persistence and testing.md#fastapi-038>) · [FASTAPI-039](<06 - FastAPI Persistence and testing.md#fastapi-039>)

**Background work and streaming** · [FASTAPI-040](<07 - FastAPI Background work and streaming.md#fastapi-040>) · [FASTAPI-041](<07 - FastAPI Background work and streaming.md#fastapi-041>) · [FASTAPI-042](<07 - FastAPI Background work and streaming.md#fastapi-042>) · [FASTAPI-043](<07 - FastAPI Background work and streaming.md#fastapi-043>) · [FASTAPI-044](<07 - FastAPI Background work and streaming.md#fastapi-044>)

**Operations and deployment** · [FASTAPI-045](<08 - FastAPI Operations and deployment.md#fastapi-045>) · [FASTAPI-046](<08 - FastAPI Operations and deployment.md#fastapi-046>) · [FASTAPI-047](<08 - FastAPI Operations and deployment.md#fastapi-047>) · [FASTAPI-048](<08 - FastAPI Operations and deployment.md#fastapi-048>) · [FASTAPI-049](<08 - FastAPI Operations and deployment.md#fastapi-049>) · [FASTAPI-050](<08 - FastAPI Operations and deployment.md#fastapi-050>)

## By exercise

**Debug** · [FASTAPI-001](<01 - FastAPI ASGI and execution.md#fastapi-001>) · [FASTAPI-022](<04 - FastAPI Dependencies and lifecycle.md#fastapi-022>) · [FASTAPI-008](<02 - FastAPI Routing and contracts.md#fastapi-008>) · [FASTAPI-035](<06 - FastAPI Persistence and testing.md#fastapi-035>) · [FASTAPI-005](<01 - FastAPI ASGI and execution.md#fastapi-005>) · [FASTAPI-018](<03 - FastAPI Pydantic and responses.md#fastapi-018>) · [FASTAPI-031](<05 - FastAPI Security and middleware.md#fastapi-031>) · [FASTAPI-043](<07 - FastAPI Background work and streaming.md#fastapi-043>)

**Trace** · [FASTAPI-002](<01 - FastAPI ASGI and execution.md#fastapi-002>) · [FASTAPI-014](<03 - FastAPI Pydantic and responses.md#fastapi-014>) · [FASTAPI-029](<05 - FastAPI Security and middleware.md#fastapi-029>) · [FASTAPI-041](<07 - FastAPI Background work and streaming.md#fastapi-041>) · [FASTAPI-025](<04 - FastAPI Dependencies and lifecycle.md#fastapi-025>)

**Explain** · [FASTAPI-021](<04 - FastAPI Dependencies and lifecycle.md#fastapi-021>) · [FASTAPI-011](<02 - FastAPI Routing and contracts.md#fastapi-011>)

**Code** · [FASTAPI-013](<03 - FastAPI Pydantic and responses.md#fastapi-013>) · [FASTAPI-007](<02 - FastAPI Routing and contracts.md#fastapi-007>) · [FASTAPI-023](<04 - FastAPI Dependencies and lifecycle.md#fastapi-023>) · [FASTAPI-016](<03 - FastAPI Pydantic and responses.md#fastapi-016>) · [FASTAPI-010](<02 - FastAPI Routing and contracts.md#fastapi-010>) · [FASTAPI-012](<02 - FastAPI Routing and contracts.md#fastapi-012>)

**Choose** · [FASTAPI-003](<01 - FastAPI ASGI and execution.md#fastapi-003>) · [FASTAPI-040](<07 - FastAPI Background work and streaming.md#fastapi-040>)

**Design** · [FASTAPI-027](<05 - FastAPI Security and middleware.md#fastapi-027>) · [FASTAPI-034](<06 - FastAPI Persistence and testing.md#fastapi-034>) · [FASTAPI-004](<01 - FastAPI ASGI and execution.md#fastapi-004>) · [FASTAPI-009](<02 - FastAPI Routing and contracts.md#fastapi-009>) · [FASTAPI-046](<08 - FastAPI Operations and deployment.md#fastapi-046>) · [FASTAPI-042](<07 - FastAPI Background work and streaming.md#fastapi-042>) · [FASTAPI-047](<08 - FastAPI Operations and deployment.md#fastapi-047>) · [FASTAPI-020](<03 - FastAPI Pydantic and responses.md#fastapi-020>) · [FASTAPI-039](<06 - FastAPI Persistence and testing.md#fastapi-039>) · [FASTAPI-026](<04 - FastAPI Dependencies and lifecycle.md#fastapi-026>) · [FASTAPI-049](<08 - FastAPI Operations and deployment.md#fastapi-049>)

**Test** · [FASTAPI-033](<06 - FastAPI Persistence and testing.md#fastapi-033>) · [FASTAPI-036](<06 - FastAPI Persistence and testing.md#fastapi-036>) · [FASTAPI-038](<06 - FastAPI Persistence and testing.md#fastapi-038>) · [FASTAPI-032](<05 - FastAPI Security and middleware.md#fastapi-032>)

**Compare** · [FASTAPI-015](<03 - FastAPI Pydantic and responses.md#fastapi-015>) · [FASTAPI-017](<03 - FastAPI Pydantic and responses.md#fastapi-017>) · [FASTAPI-024](<04 - FastAPI Dependencies and lifecycle.md#fastapi-024>) · [FASTAPI-030](<05 - FastAPI Security and middleware.md#fastapi-030>) · [FASTAPI-019](<03 - FastAPI Pydantic and responses.md#fastapi-019>) · [FASTAPI-044](<07 - FastAPI Background work and streaming.md#fastapi-044>)

**Diagnose** · [FASTAPI-028](<05 - FastAPI Security and middleware.md#fastapi-028>) · [FASTAPI-045](<08 - FastAPI Operations and deployment.md#fastapi-045>) · [FASTAPI-037](<06 - FastAPI Persistence and testing.md#fastapi-037>) · [FASTAPI-006](<01 - FastAPI ASGI and execution.md#fastapi-006>) · [FASTAPI-048](<08 - FastAPI Operations and deployment.md#fastapi-048>) · [FASTAPI-050](<08 - FastAPI Operations and deployment.md#fastapi-050>)
