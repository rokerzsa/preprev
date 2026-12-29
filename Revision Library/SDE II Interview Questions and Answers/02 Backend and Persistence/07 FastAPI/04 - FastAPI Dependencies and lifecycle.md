# FastAPI · Dependencies and lifecycle

[FastAPI interview index](<00 - FastAPI Interview Index.md>)

[Rank 3 · FASTAPI-021](#fastapi-021) · [Rank 5 · FASTAPI-022](#fastapi-022) · [Rank 14 · FASTAPI-023](#fastapi-023) · [Rank 27 · FASTAPI-024](#fastapi-024) · [Rank 36 · FASTAPI-025](#fastapi-025) · [Rank 46 · FASTAPI-026](#fastapi-026)

## FASTAPI-021

How does Depends resolve a graph of dependencies when two branches need the same current user? When would you disable caching?

*Rank 3 · Dependencies and lifecycle · Explain · Easy*

> [!success]- Interview answer
>
> Depends declares a callable that FastAPI resolves before invoking its consumer. Dependencies can have dependencies of their own. Within one request, equivalent uses of the same dependency normally share a cached result. I’d reuse a resolved user so an authorization check and the endpoint agree on the caller.

> [!example]- Reasoning and worked example
>
> ~~~python
> def current_user():
>     calls.append("lookup")
>     return "alice"
>
> def allowed(user: str = Depends(current_user)):
>     return user == "alice"
>
> @app.get("/me")
> def me(ok: bool = Depends(allowed), user: str = Depends(current_user)):
>     return {"user": user, "allowed": ok}
> ~~~
>
> Start a test-only calls list empty. Resolving allowed needs current_user once. The direct user parameter then reuses alice. One GET records one lookup and the second GET brings the total to two. Set use_cache=False on the second declaration and that branch executes again. The list is only a spy. Never store the active user in shared mutable state.

> [!question]- Interviewer follow-ups
>
> **Is the cache shared across requests?** No. A process-wide memoized function has a different lifetime.
>
> **When is a fresh call useful?** For a deliberate second measurement of changing state, provided the cost and consistency trade-off are acceptable.
>
> **Does returning False deny access?** No. This example exposes the decision. An enforcing dependency must stop the request, for example by raising HTTPException.

> [!hint]- Quick revision
>
> Draw the dependency graph and count equivalent resolutions within one request.
>
> **Search terms** · Depends, sub-dependency, use_cache, request cache
>
> [Reference](https://fastapi.tiangolo.com/tutorial/dependencies/sub-dependencies/)
>
> [Related question FASTAPI-022](<04 - FastAPI Dependencies and lifecycle.md#fastapi-022>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-022

A dependency yields a database session and the endpoint fails. When does cleanup run and what changes for a streaming response?

*Rank 5 · Dependencies and lifecycle · Debug · Hard*

> [!success]- Interview answer
>
> A dependency with yield acquires a resource, supplies it to the endpoint and resumes for teardown. I’d put cleanup in finally so an exception cannot skip it. On this FastAPI version the default request scope keeps the resource through response sending. Function scope releases it before sending, which matters when a stream still needs the session.

> [!example]- Reasoning and worked example
>
> ~~~python
> from fastapi import Depends, HTTPException
> from fastapi.responses import StreamingResponse
>
> async def session():
>     db = open_session()
>     try:
>         yield db
>     finally:
>         await db.close()
>
> @app.get("/fail")
> async def fail(db=Depends(session)):
>     raise HTTPException(status_code=409, detail="conflict")
>
> @app.get("/stream")
> async def stream(db=Depends(session)):
>     return StreamingResponse(db.rows(), media_type="application/x-ndjson")
> ~~~
>
> Use a fake session with an async close method and a rows method that yields newline-delimited JSON bytes. The failing route should return 409 and close the session once. For /stream, observe the read before close. Change only the streaming dependency to Depends(session, scope="function") and its body generator starts after teardown. Use function scope when the stream already has independent data. If slow readers would hold connections too long, fetch bounded batches with short-lived sessions instead.

> [!question]- Interviewer follow-ups
>
> **Should a caught exception be swallowed?** Re-raise it or translate it deliberately so error handling sees the failure.
>
> **What if opening fails before yield?** No value reaches the route. The acquisition code must clean up anything partially opened.
>
> **Would you commit a required write in default teardown?** No. A commit error could follow a sent success response. Complete the transaction before reporting success.

> [!hint]- Quick revision
>
> Trace acquisition, handler exit, response sending and finalization as separate moments.
>
> **Search terms** · yield dependency, cleanup, streaming, request scope, function scope
>
> [Reference](https://fastapi.tiangolo.com/tutorial/dependencies/dependencies-with-yield/)
>
> [Related question FASTAPI-021](<04 - FastAPI Dependencies and lifecycle.md#fastapi-021>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-023

How would you create one reusable HTTP client per worker and close it cleanly? Why use lifespan instead of constructing it in each route?

*Rank 14 · Dependencies and lifecycle · Code · Medium*

> [!success]- Interview answer
>
> I’d use an async lifespan context manager to construct an HTTPX AsyncClient inside the worker’s running loop. Put it on application state, use it across requests for connection reuse and close it when the app shuts down. Keep credentials that vary by caller on individual requests.

> [!example]- Reasoning and worked example
>
> ~~~python
> from contextlib import asynccontextmanager
> import httpx
> from fastapi import FastAPI, Request
>
> @asynccontextmanager
> async def lifespan(app):
>     async with httpx.AsyncClient(timeout=2.0) as client:
>         app.state.partner = client
>         yield
>
> app = FastAPI(lifespan=lifespan)
>
> @app.get("/ready")
> async def ready(request: Request):
>     return {"open": not request.app.state.partner.is_closed}
> ~~~
>
> Enter TestClient as a context manager. Capture app.state.partner, call /ready twice and check that the same open object remains. After leaving the context it should be closed. Starting four worker processes usually creates four separate pools. A readiness response here demonstrates local lifecycle only and says nothing about partner availability.

> [!question]- Interviewer follow-ups
>
> **What if required startup initialization fails?** Fail startup before yield so an uninitialized instance does not serve traffic.
>
> **Why avoid setting a shared client’s authorization header per request?** Concurrent callers can overwrite each other’s credentials. Pass headers per call.
>
> **Does a two-second HTTPX timeout cap the entire operation?** It applies to network phases. Use a separate overall deadline for an end-to-end budget.

> [!hint]- Quick revision
>
> Acquire once per worker, reuse across requests and close on shutdown.
>
> **Search terms** · lifespan, AsyncClient, app.state, connection reuse
>
> [Reference](https://fastapi.tiangolo.com/advanced/events/)
>
> [Related question FASTAPI-001](<01 - FastAPI ASGI and execution.md#fastapi-001>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-024

When would you put a check in middleware, a router dependency or a parameter dependency?

*Rank 27 · Dependencies and lifecycle · Compare · Medium*

> [!success]- Interview answer
>
> I use middleware for work that should surround the whole HTTP exchange, including unmatched routes. A router dependency enforces a shared rule on selected operations. A parameter dependency supplies a value such as an authorized tenant that the endpoint actually consumes.

> [!example]- Reasoning and worked example
>
> ~~~python
> from fastapi import APIRouter, Request
>
> @app.middleware("http")
> async def observe(request: Request, call_next):
>     events.append("request")
>     return await call_next(request)
>
> billing = APIRouter(dependencies=[Depends(check_plan)])
>
> @billing.get("/balance")
> def balance(tenant: str = Depends(current_tenant)):
>     return {"tenant": tenant}
>
> app.include_router(billing)
> ~~~
>
> Send GET /missing and only the request spy records an event. For /balance, expect request, plan and tenant in that order when the two dependencies are independent. If check_plan raises 403, current_tenant is never called in this example. If a plan belongs to a tenant, declare current_tenant as a sub-dependency of check_plan so the required order is part of the graph.

> [!question]- Interviewer follow-ups
>
> **Where would you record a response header?** In middleware after call_next returns a response, accounting separately for uncaught failures.
>
> **Why avoid parsing a path ID in generic middleware?** Route selection and typed validation have not necessarily happened yet.
>
> **What if the plan check also consumes the tenant?** Equivalent dependency lookups normally share one result during the request.

> [!hint]- Quick revision
>
> Use reach and return value to pick the layer. Model prerequisites in the dependency graph.
>
> **Search terms** · router dependency, middleware, injection, request scope
>
> [Reference](https://fastapi.tiangolo.com/tutorial/dependencies/dependencies-in-path-operation-decorators/)
>
> [Related question FASTAPI-021](<04 - FastAPI Dependencies and lifecycle.md#fastapi-021>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-025

A dependency chain opens two resources and the innermost dependency fails before yielding. Which cleanup blocks execute?

*Rank 36 · Dependencies and lifecycle · Trace · Medium*

> [!success]- Interview answer
>
> I’d draw the acquisition order and mark which generators reached yield. FastAPI unwinds entered dependencies in reverse order. If the next dependency fails before yielding, its own Python finally can still run if execution entered the try block. Code merely placed after its yield is never reached.

> [!example]- Reasoning and worked example
>
> ~~~python
> async def first():
>     events.append("open A")
>     try:
>         yield "A"
>     finally:
>         events.append("close A")
>
> async def second(a=Depends(first)):
>     events.append("open B")
>     try:
>         check()
>         yield "B"
>     finally:
>         events.append("close B")
>
> @app.get("/work")
> async def work(b=Depends(second)):
>     events.append("handler")
>     return b
> ~~~
>
> Make check raise HTTPException(503). The log reads open A, open B, close B, close A. B’s finally runs as its generator raises during entry. FastAPI then releases A. The handler never runs. If check succeeds, handler appears between open B and close B. Move check above B’s try and the failure skips close B, exposing a leak.

> [!question]- Interviewer follow-ups
>
> **What if opening B itself fails?** Acquire it through a context manager that owns partial cleanup. A still unwinds.
>
> **What if the handler raises instead?** Both dependencies have yielded. Both cleanup blocks run in reverse order.
>
> **How would you test this safely?** Inject an acquisition failure, record each release and assert exact order and one release per acquired resource.

> [!hint]- Quick revision
>
> Mark entry into try separately from reaching yield.
>
> **Search terms** · yield, acquisition failure, finally, dependency teardown
>
> [Reference](https://fastapi.tiangolo.com/tutorial/dependencies/dependencies-with-yield/)
>
> [Related question FASTAPI-022](<04 - FastAPI Dependencies and lifecycle.md#fastapi-022>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-026

A tenant-specific rate policy needs configuration and request data. How would you implement a parameterized callable dependency without sharing user state?

*Rank 46 · Dependencies and lifecycle · Design · Medium*

> [!success]- Interview answer
>
> I’d configure a callable object once and keep its per-request inputs local to __call__. FastAPI can resolve the callable’s own dependencies. Derive the tenant from verified identity, select a policy and use an atomic counter in a store shared by workers. A shared object field holding the current tenant would mix callers.

> [!example]- Reasoning and worked example
>
> ~~~python
> from dataclasses import dataclass
>
> @dataclass(frozen=True)
> class RatePolicy:
>     operation: str
>
>     async def __call__(self, actor=Depends(require_actor)):
>         limit = limits[actor.tenant]
>         if not await consume(actor.tenant, self.operation, limit):
>             raise HTTPException(429, "Rate exceeded")
>
> exports = RatePolicy("export")
>
> @app.post("/exports", dependencies=[Depends(exports)])
> async def export():
>     return {"accepted": True}
> ~~~
>
> Use a test counter for a single fixed window. Tenant A may export once and B twice. Send A, A, B and expect 200, 429, 200. Confirm the counter keys include both tenant and operation. In production define the time window and ensure the storage operation checks and increments atomically across replicas.

> [!question]- Interviewer follow-ups
>
> **Why pass the instance to Depends?** FastAPI calls its configured __call__ for each resolution. Passing the class would instead ask it to construct instances.
>
> **Should a counter outage permit every request?** Choose a failure policy based on the operation’s cost and availability needs, then test it.
>
> **Can a test replace the policy?** Override the same callable instance used by Depends and restore it afterward.

> [!hint]- Quick revision
>
> Keep configuration on the callable and identity in local parameters. Coordinate counters outside the worker.
>
> **Search terms** · callable dependency, rate limiting, tenant isolation
>
> [Reference](https://fastapi.tiangolo.com/advanced/advanced-dependencies/)
>
> [Related question FASTAPI-024](<04 - FastAPI Dependencies and lifecycle.md#fastapi-024>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)
