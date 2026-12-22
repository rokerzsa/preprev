# FastAPI — 50 ranked SDE II interview questions

[Coverage review](<SDE II FastAPI - Coverage Review.md>) · [Ranking notes](#ranking-notes)

Use FastAPI 0.135.2, Pydantic 2.11.1 and a single asyncio worker unless stated otherwise. IDs stay fixed when rank changes.

## Ranks 1 to 10

### FASTAPI-001

**1.** One slow partner request freezes unrelated endpoints on a single Uvicorn worker. How can an async handler cause this and how would you prove the fix?

*ASGI and execution · Debug · Hard*

### FASTAPI-002

**2.** What do FastAPI, Starlette, Pydantic and Uvicorn each do when a JSON request arrives? How does ASGI differ from WSGI?

*ASGI and execution · Trace · Easy*

### FASTAPI-021

**3.** How does Depends resolve a graph of dependencies when two branches need the same current user? When would you disable caching?

*Dependencies and lifecycle · Explain · Easy*

### FASTAPI-013

**4.** Design an order body with a nonempty list of items and positive quantities. What happens to missing fields, numeric strings and extra keys?

*Pydantic and responses · Code · Medium*

### FASTAPI-022

**5.** A dependency yields a database session and the endpoint fails. When does cleanup run and what changes for a streaming response?

*Dependencies and lifecycle · Debug · Hard*

### FASTAPI-003

**6.** When should a path operation or dependency use def instead of async def? What happens to a synchronous helper called directly inside async code?

*ASGI and execution · Choose · Easy*

### FASTAPI-014

**7.** Your ORM object includes a password hash. How can response_model protect the API and what changes if the handler returns JSONResponse directly?

*Pydantic and responses · Trace · Medium*

### FASTAPI-007

**8.** Bind an integer path ID, a bounded query limit and a JSON body in one route. How does FastAPI infer where each value comes from?

*Routing and contracts · Code · Easy*

### FASTAPI-027

**9.** An endpoint extracts a bearer token. What remains before a caller can read a specific customer order?

*Security and middleware · Design · Medium*

### FASTAPI-033

**10.** How do you test an authenticated route without calling a real identity provider and avoid leaking overrides into the next test?

*Persistence and testing · Test · Medium*

## Ranks 11 to 20

### FASTAPI-040

**11.** An API returns 202 and schedules an email with BackgroundTasks. What happens if the worker exits and when would you use a durable queue?

*Background work and streaming · Choose · Medium*

### FASTAPI-015

**12.** When should an API return 422, 400, 404, 409 or 500? How would you make the error shape consistent without exposing internals?

*Pydantic and responses · Compare · Easy*

### FASTAPI-034

**13.** Where should a SQLAlchemy transaction commit if success must mean the write is durable? What if commit raises an integrity error?

*Persistence and testing · Design · Hard*

### FASTAPI-023

**14.** How would you create one reusable HTTP client per worker and close it cleanly? Why use lifespan instead of constructing it in each route?

*Dependencies and lifecycle · Code · Medium*

### FASTAPI-004

**15.** An endpoint combines prices and stock from two APIs. How would you run calls concurrently while bounding latency and handling partial failure?

*ASGI and execution · Design · Hard*

### FASTAPI-008

**16.** Why does GET /users/me return a validation error after adding /users/{user_id} with an integer annotation?

*Routing and contracts · Debug · Easy*

### FASTAPI-016

**17.** PATCH must distinguish an omitted field from an explicit null and an unchanged default. How would you update only what was supplied?

*Pydantic and responses · Code · Medium*

### FASTAPI-028

**18.** The API works from curl but a browser rejects a credentialed cross-origin request. What do you check on OPTIONS and the actual response?

*Security and middleware · Diagnose · Medium*

### FASTAPI-035

**19.** Two concurrent operations share one AsyncSession and intermittently fail. What owns a session and what can safely be shared?

*Persistence and testing · Debug · Hard*

### FASTAPI-029

**20.** Two middleware layers record timing and request IDs. What order do they run in and what happens if a route raises?

*Security and middleware · Trace · Medium*

## Ranks 21 to 30

### FASTAPI-045

**21.** Throughput falls after increasing Uvicorn workers. How do you choose a worker count and budget database connections and memory?

*Operations and deployment · Diagnose · Hard*

### FASTAPI-017

**22.** How do field validators and model validators differ in Pydantic v2? Validate a booking whose end must follow its start.

*Pydantic and responses · Compare · Medium*

### FASTAPI-036

**23.** When would you use TestClient versus HTTPX AsyncClient with ASGITransport? Why might startup state be missing in a passing test?

*Persistence and testing · Test · Medium*

### FASTAPI-005

**24.** A CPU-heavy report still hurts latency after converting the handler to async def. Would threads, processes or a job worker help?

*ASGI and execution · Debug · Medium*

### FASTAPI-041

**25.** How would you stream a large CSV without buffering it all or keeping a database session open after disconnect?

*Background work and streaming · Trace · Hard*

### FASTAPI-009

**26.** How would you structure APIRouter modules for public and admin endpoints with shared dependencies and versioned prefixes?

*Routing and contracts · Design · Easy*

### FASTAPI-024

**27.** When would you put a check in middleware, a router dependency or a parameter dependency?

*Dependencies and lifecycle · Compare · Medium*

### FASTAPI-018

**28.** A response fails validation even though the request was accepted. How should you diagnose it and what should the caller see?

*Pydantic and responses · Debug · Medium*

### FASTAPI-037

**29.** Returning an ORM object triggers extra queries or an async lazy-loading error during serialization. How would you change the query and response boundary?

*Persistence and testing · Diagnose · Hard*

### FASTAPI-030

**30.** A client has a valid token but lacks an endpoint scope. How should Security, Depends and the OpenAPI security scheme work together?

*Security and middleware · Compare · Medium*

## Ranks 31 to 40

### FASTAPI-010

**31.** Accept an uploaded CSV and form metadata. Why does a JSON body parameter stop working and how would you bound memory use?

*Routing and contracts · Code · Medium*

### FASTAPI-046

**32.** Which signals distinguish event-loop blocking, exhausted thread capacity, database pool waits and a slow upstream?

*Operations and deployment · Design · Hard*

### FASTAPI-042

**33.** Design a WebSocket endpoint for room updates. Where do you authorize membership, handle disconnects and coordinate multiple workers?

*Background work and streaming · Design · Hard*

### FASTAPI-019

**34.** When would you use model_dump, model_dump_json or jsonable_encoder for dates and UUIDs? How can double encoding occur?

*Pydantic and responses · Compare · Easy*

### FASTAPI-038

**35.** How would you isolate FastAPI database integration tests when the endpoint commits its own transaction?

*Persistence and testing · Test · Hard*

### FASTAPI-025

**36.** A dependency chain opens two resources and the innermost dependency fails before yielding. Which cleanup blocks execute?

*Dependencies and lifecycle · Trace · Medium*

### FASTAPI-047

**37.** How would you configure environment-specific settings and secrets while keeping application factories and tests predictable?

*Operations and deployment · Design · Medium*

### FASTAPI-011

**38.** How is an OpenAPI document built from route declarations? What can drift when a handler manually constructs responses?

*Routing and contracts · Explain · Easy*

### FASTAPI-031

**39.** A handled HTTPException produces JSON but an exception raised in custom middleware becomes a 500. Where should each failure be translated?

*Security and middleware · Debug · Medium*

### FASTAPI-043

**40.** Two background tasks were added to a response. The first raises and the second never runs. How would you design failure reporting and retries?

*Background work and streaming · Debug · Medium*

## Ranks 41 to 50

### FASTAPI-006

**41.** Many synchronous dependencies wait for worker threads even though CPU usage is low. Why can async endpoints also slow down?

*ASGI and execution · Diagnose · Hard*

### FASTAPI-012

**42.** Accept repeated tag query parameters, a hyphenated request header and an optional cookie. Which declarations prevent accidental body binding?

*Routing and contracts · Code · Easy*

### FASTAPI-020

**43.** How would you accept card and bank payment payloads with different required fields and generate an unambiguous schema?

*Pydantic and responses · Design · Medium*

### FASTAPI-048

**44.** After a proxy mounts the API under /api, docs load but schema requests and redirects target the wrong URL. How do you fix it?

*Operations and deployment · Diagnose · Medium*

### FASTAPI-039

**45.** Two clients retry the same POST after a timeout. How would you make order creation idempotent across FastAPI workers?

*Persistence and testing · Design · Hard*

### FASTAPI-026

**46.** A tenant-specific rate policy needs configuration and request data. How would you implement a parameterized callable dependency without sharing user state?

*Dependencies and lifecycle · Design · Medium*

### FASTAPI-044

**47.** When would you choose server-sent events, WebSockets or ordinary polling for job progress? How do clients recover missed updates?

*Background work and streaming · Compare · Medium*

### FASTAPI-049

**48.** How should readiness, liveness and graceful shutdown behave during a rolling deployment with active requests?

*Operations and deployment · Design · Medium*

### FASTAPI-032

**49.** How would you verify that logs retain a correlation ID across concurrent requests without leaking tokens or another caller’s context?

*Security and middleware · Test · Medium*

### FASTAPI-050

**50.** The API returns fast locally but p99 jumps under load. How would you build a repeatable load test and decide whether a change helped?

*Operations and deployment · Diagnose · Hard*

## Ranking notes

The order estimates interview value for an SDE II candidate. Recurring themes in the [DataCamp interview guide](https://www.datacamp.com/blog/fastapi-interview-questions) and [GeeksforGeeks question collection](https://www.geeksforgeeks.org/python/fastapi-interview-questions-and-answers/) informed topic selection. Neither provides employer-specific frequencies. Prioritize questions that expose a mistaken mental model through observable behavior, then common design decisions and narrower operational scenarios. For instance, rank 1 tests the impact on a second request while rank 41 asks why even correctly offloaded work can queue.
