# FastAPI · Security and middleware

[FastAPI interview index](<00 - FastAPI Interview Index.md>)

[Rank 9 · FASTAPI-027](#fastapi-027) · [Rank 18 · FASTAPI-028](#fastapi-028) · [Rank 20 · FASTAPI-029](#fastapi-029) · [Rank 30 · FASTAPI-030](#fastapi-030) · [Rank 39 · FASTAPI-031](#fastapi-031) · [Rank 49 · FASTAPI-032](#fastapi-032)

## FASTAPI-027

An endpoint extracts a bearer token. What remains before a caller can read a specific customer order?

*Rank 9 · Security and middleware · Design · Medium*

> [!success]- Interview answer
>
> A bearer extractor only obtains a credential. For a JWT I’d verify it with a trusted issuer configuration and enforce audience and time validity. Resolve a trusted principal, check the operation permission, then scope the order query to that principal’s tenant and customer. A valid token alone grants no ownership.

> [!example]- Reasoning and worked example
>
> ~~~python
> @app.get("/orders/{order_id}")
> def order(order_id: int, actor=Depends(require_actor)):
>     if "orders:read" not in actor.scopes:
>         raise HTTPException(403, "Missing scope")
>     row = find_order(order_id, actor.tenant, actor.customer)
>     if row is None:
>         raise HTTPException(404, "Order not found")
>     return {"id": row.id}
> ~~~
>
> Assume require_actor rejects invalid credentials with 401 and a Bearer challenge. Alice has read scope and owns order 7 in tenant A. Her request returns 200. Request Bob’s order 8 and expect the same 404 as an absent order under this disclosure policy. Repeat with customer IDs reused in another tenant. A caller without scope gets 403 before any query.

> [!question]- Interviewer follow-ups
>
> **Does OAuth2PasswordBearer validate the token?** It extracts a bearer value and describes the scheme. Supply verification separately.
>
> **Where should tenant identity come from?** A verified principal and trusted membership mapping, checked against any requested tenant.
>
> **What does an overridden principal test miss?** Credential validation and header parsing. Test those independently with controlled fixtures.

> [!hint]- Quick revision
>
> Extract, verify, authorize the operation and restrict the row.
>
> **Search terms** · bearer, authentication, authorization, tenant, ownership
>
> [Reference](https://fastapi.tiangolo.com/tutorial/security/get-current-user/)
>
> [Related question FASTAPI-033](<06 - FastAPI Persistence and testing.md#fastapi-033>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-028

The API works from curl but a browser rejects a credentialed cross-origin request. What do you check on OPTIONS and the actual response?

*Rank 18 · Security and middleware · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d compare the browser’s exact origin, method, headers and credentials mode with the CORS policy. A browser can send a preflight OPTIONS before the application request. Even after preflight succeeds, the actual response needs the correct allow-origin and credentials headers. A command-line client does not enforce the browser’s access decision.

> [!example]- Reasoning and worked example
>
> ~~~python
> from fastapi import FastAPI
> from fastapi.middleware.cors import CORSMiddleware
>
> api = FastAPI()
>
> @api.post("/cart")
> def cart():
>     return {"ok": True}
>
> app = CORSMiddleware(
>     api,
>     allow_origins=["https://shop.example"],
>     allow_credentials=True,
>     allow_methods=["POST"],
>     allow_headers=["X-CSRF-Token", "Content-Type"],
> )
>
> ~~~
>
> Send OPTIONS /cart with Origin https://shop.example, Access-Control-Request-Method POST and the requested content-type and x-csrf-token headers. Expect the specific origin and permission for credentials. Repeat from https://other.example and verify no allow-origin grant. On the POST, check those headers again. Wrapping the entire FastAPI app lets CORS also decorate a 500 produced by the inner error handler. Separately inspect whether the browser sent the cookie under its credentials and cookie policies.

> [!question]- Interviewer follow-ups
>
> **Why can a request appear in server logs despite a CORS failure?** A browser can send a simple request yet prevent the script from reading its response.
>
> **Is the CSRF header checked by this configuration?** No. The policy permits its transmission. The application must verify the token.
>
> **Why might preflight return 401?** An upstream authentication layer may intercept OPTIONS before CORS handling. Keep authorization on the actual operation.

> [!hint]- Quick revision
>
> Inspect OPTIONS, actual response and cookie delivery as three different checks.
>
> **Search terms** · CORS, preflight, credentials, Origin
>
> [Reference](https://fastapi.tiangolo.com/tutorial/cors/)
>
> [Related question FASTAPI-027](<05 - FastAPI Security and middleware.md#fastapi-027>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-029

Two middleware layers record timing and request IDs. What order do they run in and what happens if a route raises?

*Rank 20 · Security and middleware · Trace · Medium*

> [!success]- Interview answer
>
> Each added middleware wraps the current application. The last one added sees the request first and the response last. I’d put request-ID setup outside timing so both the timer and the endpoint can log the ID. Use finally for cleanup because an unexpected exception can bypass normal response code.

> [!example]- Reasoning and worked example
>
> ~~~python
> @app.middleware("http")
> async def timer(request, call_next):
>     events.append("timer in")
>     try:
>         return await call_next(request)
>     finally:
>         events.append("timer out")
>
> @app.middleware("http")
> async def identity(request, call_next):
>     request.state.rid = "test-id"
>     events.append("id in")
>     try:
>         return await call_next(request)
>     finally:
>         events.append("id out")
> ~~~
>
> Use a fresh events list as a test spy and record the ID inside the route. Expect id in → timer in → test-id → timer out → id out. Raising HTTPException inside the route normally produces a handled response that traverses both layers. An unhandled RuntimeError unwinds through both finally blocks before the outer server error handler generates a 500.

> [!question]- Interviewer follow-ups
>
> **What does call_next timing miss?** Streaming can continue after the response object is available. Observe the last ASGI body message for full send time.
>
> **Should the ID always be test-id?** No. Use a unique generated or validated correlation ID per request in production.
>
> **How do you reset a ContextVar?** Save the token from set and reset it in finally to restore the previous context.

> [!hint]- Quick revision
>
> Last added wraps first. Trace both normal return and exceptional unwind.
>
> **Search terms** · middleware order, call_next, request state, finally
>
> [Reference](https://fastapi.tiangolo.com/tutorial/middleware/)
>
> [Related question FASTAPI-040](<07 - FastAPI Background work and streaming.md#fastapi-040>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-030

A client has a valid token but lacks an endpoint scope. How should Security, Depends and the OpenAPI security scheme work together?

*Rank 30 · Security and middleware · Compare · Medium*

> [!success]- Interview answer
>
> Security lets a route declare required OAuth scopes and propagate them through FastAPI’s dependency graph. An OAuth scheme describes available scopes and extracts the credential. My verifier still has to authenticate it, compare the granted scopes with every required scope and enforce resource ownership.

> [!example]- Reasoning and worked example
>
> ~~~python
> from fastapi import Security
> from fastapi.security import OAuth2PasswordBearer, SecurityScopes
>
> token = OAuth2PasswordBearer(tokenUrl="token", scopes={"reports:read": "View reports"})
>
> def authorize(required: SecurityScopes, value: str = Depends(token)):
>     actor = verify(value)
>     if not set(required.scopes).issubset(actor.scopes):
>         raise HTTPException(403, "Insufficient scope")
>     return actor
>
> @app.get("/reports")
> def reports(actor=Security(authorize, scopes=["reports:read"])):
>     return {"owner": actor.name}
> ~~~
>
> Assume an existing token endpoint and a verifier that rejects an invalid token with 401. Check /reports in the generated OpenAPI document for the reports:read requirement. With a controlled verifier, a valid token limited to another scope gets 403. A token containing the required scope reaches the handler. These checks exercise different parts of the contract.

> [!question]- Interviewer follow-ups
>
> **Does listing a scope in the scheme enforce it?** No. The scheme documents available scopes. The authorizer performs the comparison.
>
> **What does Depends contribute here?** It supplies the bearer value to authorize. Security also carries the operation’s scope requirements.
>
> **Can this user now read any report?** No. Query only reports the verified caller is allowed to see.

> [!hint]- Quick revision
>
> Declare scopes, verify the caller, compare grants and enforce ownership.
>
> **Search terms** · SecurityScopes, OAuth2PasswordBearer, OpenAPI, authorization
>
> [Reference](https://fastapi.tiangolo.com/advanced/security/oauth2-scopes/)
>
> [Related question FASTAPI-027](<05 - FastAPI Security and middleware.md#fastapi-027>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-031

A handled HTTPException produces JSON but an exception raised in custom middleware becomes a 500. Where should each failure be translated?

*Rank 39 · Security and middleware · Debug · Medium*

> [!success]- Interview answer
>
> Starlette’s exception middleware normally handles HTTPException raised during route execution. User middleware wraps that layer. If it raises before calling the inner application, the inner handler never receives the exception. I’d return an explicit response for a rejection owned by that middleware and keep route exceptions in registered handlers.

> [!example]- Reasoning and worked example
>
> ~~~python
> from fastapi.responses import JSONResponse
>
> @app.middleware("http")
> async def guard(request, call_next):
>     if request.headers.get("x-mode") == "reject":
>         return JSONResponse({"detail": "Unavailable"}, status_code=503)
>     return await call_next(request)
>
> @app.get("/service")
> def service():
>     raise HTTPException(503, "Unavailable")
> ~~~
>
> Send /service with and without x-mode set to reject. Both paths return the same JSON and status, but only the second reaches the route. Replace the early return with raise HTTPException in an isolated test. With default handlers, debug off and exception propagation disabled in TestClient, expect a 500 from the outer server error layer.

> [!question]- Interviewer follow-ups
>
> **Should middleware catch every exception and return 400?** No. Unexpected defects need server-side reporting and a safe server error.
>
> **Can I use a dependency instead?** Yes, for a route-specific check that should use normal exception handling.
>
> **What if response bytes already went out?** A replacement status is no longer reliable. Log the failure with a correlation ID.

> [!hint]- Quick revision
>
> Draw which layer surrounds the throw site. Reject locally or raise within the handled route.
>
> **Search terms** · HTTPException, ExceptionMiddleware, ServerErrorMiddleware
>
> [Reference](https://starlette.dev/exceptions/)
>
> [Related question FASTAPI-029](<05 - FastAPI Security and middleware.md#fastapi-029>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-032

How would you verify that logs retain a correlation ID across concurrent requests without leaking tokens or another caller’s context?

*Rank 49 · Security and middleware · Test · Medium*

> [!success]- Interview answer
>
> I’d generate an opaque request ID at ingress, bind it to a ContextVar and reset it in finally. Log a small set of approved fields and avoid credentials, raw headers and request bodies. To test isolation I’d overlap two requests at a barrier and inspect records before and after the await.

> [!example]- Reasoning and worked example
>
> ~~~python
> from contextvars import ContextVar
> from uuid import uuid4
>
> rid = ContextVar("rid", default=None)
>
> @app.middleware("http")
> async def correlate(request, call_next):
>     token = rid.set(uuid4().hex)
>     try:
>         response = await call_next(request)
>         response.headers["X-Request-ID"] = rid.get()
>         return response
>     finally:
>         rid.reset(token)
>
> @app.get("/work/{label}")
> async def work(label: int):
>     record(label, rid.get())
>     await barrier.wait()
>     record(label, rid.get())
>     return {"ok": True}
> ~~~
>
> Send labels 1 and 2 concurrently with different synthetic Authorization values. Each label must have two matching IDs equal to its response header. The IDs must differ across labels. Check the captured records for both synthetic secrets. Also force a route error and observe reset in the middleware task. This fixture checks selected application records. Review server, proxy and exception logs independently.

> [!question]- Interviewer follow-ups
>
> **Can a client choose any log ID?** Generate one or validate trusted upstream values for length and allowed characters.
>
> **Does resetting the parent erase a spawned task’s context?** No. A child may have captured a copy. Pass only intended correlation data to durable jobs.
>
> **Why avoid a global current_id variable?** One request can overwrite it while another is suspended.

> [!hint]- Quick revision
>
> Overlap requests deliberately. Check stable IDs within each request, separation across requests and cleanup on error.
>
> **Search terms** · ContextVar, correlation ID, redaction, concurrent logging
>
> [Reference](https://docs.python.org/3/library/contextvars.html)
>
> [Related question FASTAPI-029](<05 - FastAPI Security and middleware.md#fastapi-029>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)
