# FastAPI · Routing and contracts

[FastAPI interview index](<00 - FastAPI Interview Index.md>)

[Rank 8 · FASTAPI-007](#fastapi-007) · [Rank 16 · FASTAPI-008](#fastapi-008) · [Rank 26 · FASTAPI-009](#fastapi-009) · [Rank 31 · FASTAPI-010](#fastapi-010) · [Rank 38 · FASTAPI-011](#fastapi-011) · [Rank 42 · FASTAPI-012](#fastapi-012)

## FASTAPI-007

Bind an integer path ID, a bounded query limit and a JSON body in one route. How does FastAPI infer where each value comes from?

*Rank 8 · Routing and contracts · Code · Easy*

> [!success]- Interview answer
>
> The route template identifies path parameters. A simple scalar outside that template normally comes from the query string. A Pydantic model normally consumes the body. I’d use Query to make limits and defaults visible to both runtime validation and the generated API documentation.

> [!example]- Reasoning and worked example
>
> ~~~python
> from typing import Annotated
> from fastapi import Query
>
> class Search(BaseModel):
>     term: str
>
> @app.post("/shops/{shop_id}/search")
> def search(shop_id: int, filters: Search,
>            limit: Annotated[int, Query(ge=1, le=50)] = 10):
>     return [shop_id, limit, filters.term]
> ~~~
>
> POST /shops/7/search?limit=3 with a JSON object containing term equal to tea. The result is [7, 3, "tea"]. Omit limit and get 10. Send 51 and expect 422 at query → limit. Use abc for the shop ID and the location starts with path. An empty JSON object instead yields body → term.

> [!question]- Interviewer follow-ups
>
> **Do I wrap the object under filters?** A single body model normally consumes the root object. Body(embed=True) changes that shape.
>
> **How would you force a scalar into JSON?** Declare Body explicitly and document the resulting structure.
>
> **Does Annotated set the default?** Here Query holds the constraints and the Python assignment provides the default.

> [!hint]- Quick revision
>
> Read the template first, then identify the parameter source and constraints.
>
> **Search terms** · path parameter, Query, Annotated, body binding
>
> [Reference](https://fastapi.tiangolo.com/tutorial/body-multiple-params/)
>
> [Related question FASTAPI-013](<03 - FastAPI Pydantic and responses.md#fastapi-013>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-008

Why does GET /users/me return a validation error after adding /users/{user_id} with an integer annotation?

*Rank 16 · Routing and contracts · Debug · Easy*

> [!success]- Interview answer
>
> FastAPI checks routes in registration order. The default path pattern for user_id accepts a single segment, including me. The integer annotation validates the captured value after the route has been selected. A validation failure ends that request with 422. I’d register the fixed route first.

> [!example]- Reasoning and worked example
>
> ~~~python
> @app.get("/users/me")
> def current():
>     return {"self": True}
>
> @app.get("/users/{user_id}")
> def by_id(user_id: int):
>     return {"id": user_id}
> ~~~
>
> With this order, /users/me reaches current and /users/7 reaches by_id with integer 7. Reverse registration and the dynamic route captures me. Inspect the validation location path → user_id. FastAPI does not retry the next handler. Include both requests in a regression test against the assembled app, especially when routers are imported separately.

> [!question]- Interviewer follow-ups
>
> **What if I use {user_id:int} in the path string?** Starlette’s converter restricts matching to digits, so me can fall through to the literal route.
>
> **What happens to /users/abc with only the numeric converter?** Without another matching route it returns 404 instead of a validation error.
>
> **Could I fix this by changing the Python parameter name?** Only matching and registration determine which route wins. Keep the name aligned with the template.

> [!hint]- Quick revision
>
> Selection precedes validation. Test literal and variable siblings together.
>
> **Search terms** · route order, path converter, 422, static route
>
> [Reference](https://fastapi.tiangolo.com/tutorial/path-params/)
>
> [Related question FASTAPI-007](<02 - FastAPI Routing and contracts.md#fastapi-007>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-009

How would you structure APIRouter modules for public and admin endpoints with shared dependencies and versioned prefixes?

*Rank 26 · Routing and contracts · Design · Easy*

> [!success]- Interview answer
>
> I’d keep public and admin operations in separate router modules and assemble them in the application factory. A version prefix belongs at inclusion, while a shared admin check belongs on the admin router. The leaf route still has to enforce resource-specific permissions.

> [!example]- Reasoning and worked example
>
> ~~~python
> from fastapi import APIRouter
>
> public = APIRouter()
> admin = APIRouter(prefix="/admin", dependencies=[Depends(require_admin)])
>
> @public.get("/catalog")
> def catalog():
>     return []
>
> @admin.get("/reports")
> def reports():
>     return ["sales"]
>
> app.include_router(public, prefix="/v1")
> app.include_router(admin, prefix="/v1")
> ~~~
>
> Suppose require_admin raises 403 for a signed-in non-admin. The same caller can fetch /v1/catalog but cannot fetch /v1/admin/reports. An admin gets the sales report. Inspect app.openapi() for both paths and assert that /admin/reports without the version returns 404. Test the assembled app to catch accidental inclusion of privileged operations through a second unguarded router.

> [!question]- Interviewer follow-ups
>
> **Does returning False from require_admin block access?** No. The dependency must raise or otherwise interrupt handling.
>
> **Can the handler read the value of a router dependency?** The router declaration discards its return value. Request the principal as a parameter if needed.
>
> **Would you mount a separate application for each module?** Only when independent application behavior such as a separate OpenAPI schema is useful. Included routers contribute to the parent schema.

> [!hint]- Quick revision
>
> Group by policy, version at assembly and test the final paths.
>
> **Search terms** · APIRouter, include_router, admin, prefix
>
> [Reference](https://fastapi.tiangolo.com/tutorial/bigger-applications/)
>
> [Related question FASTAPI-024](<04 - FastAPI Dependencies and lifecycle.md#fastapi-024>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-010

Accept an uploaded CSV and form metadata. Why does a JSON body parameter stop working and how would you bound memory use?

*Rank 31 · Routing and contracts · Code · Medium*

> [!success]- Interview answer
>
> A file and ordinary form fields travel together as multipart/form-data. The same request body cannot also be a top-level JSON document. I’d accept UploadFile plus Form fields, bound the total upload before parsing and read the spooled file in chunks. Structured metadata can be a form string validated separately as JSON.

> [!example]- Reasoning and worked example
>
> ~~~python
> from fastapi import Form, UploadFile
>
> @app.post("/imports")
> async def receive(file: UploadFile, source: str = Form()):
>     total = 0
>     try:
>         while block := await file.read(65536):
>             total += len(block)
>             if total > 1048576:
>                 raise HTTPException(413, "File too large")
>         return {"source": source, "bytes": total}
>     finally:
>         await file.close()
> ~~~
>
> Submit a five-byte file and source equal to shop. Expect bytes equal to 5. A file of 1,048,577 bytes fails with 413. This example counts bytes after multipart parsing. A separate gateway or transport limit is still needed to protect ingress bandwidth and temporary disk. For real CSV parsing, feed a continuous text decoder and CSV parser so quoted fields and multibyte characters can span chunks.

> [!question]- Interviewer follow-ups
>
> **Is the client-supplied filename safe as a storage path?** No. Generate an internal identifier and treat the filename as untrusted metadata.
>
> **Why avoid declaring the entire file as bytes?** It materializes all file contents in memory at once.
>
> **What if parsing takes minutes?** Persist the upload safely, enqueue a durable import and return a status resource.

> [!hint]- Quick revision
>
> Check the media type, cap ingress and process file contents incrementally.
>
> **Search terms** · multipart, UploadFile, Form, spool, file size
>
> [Reference](https://fastapi.tiangolo.com/tutorial/request-forms-and-files/)
>
> [Related question FASTAPI-041](<07 - FastAPI Background work and streaming.md#fastapi-041>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-011

How is an OpenAPI document built from route declarations? What can drift when a handler manually constructs responses?

*Rank 38 · Routing and contracts · Explain · Easy*

> [!success]- Interview answer
>
> FastAPI combines route paths, methods, dependency parameters, request models, status declarations and response models into OpenAPI operations and schemas. A manually returned Response can bypass normal output conversion. Declaring another response documents it, but the implementation still has to produce the specified status, media type and payload.

> [!example]- Reasoning and worked example
>
> ~~~python
> from fastapi.responses import JSONResponse
>
> class Report(BaseModel):
>     id: int
>
> class Missing(BaseModel):
>     code: str
>
> @app.get("/reports/{key}", response_model=Report,
>          responses={404: {"model": Missing}})
> def read_report(key: int):
>     if key != 7:
>         return JSONResponse({"code": "MISSING"}, status_code=404)
>     return {"id": key}
> ~~~
>
> Read app.openapi() and find the GET responses for 200 and 404. Request IDs 7 and 8, verify the actual statuses and parse each JSON body with its promised model. Change the manual error key to reason and the schema still says code. Only an assertion against the returned bytes detects the broken error contract.

> [!question]- Interviewer follow-ups
>
> **Why is 422 also documented here?** The typed path parameter can fail request validation.
>
> **When can a schema look stale?** FastAPI caches the generated schema. Complete route registration before requesting it.
>
> **Would a schema snapshot alone catch a wrong media type?** No. Check the actual Content-Type and response body as well.

> [!hint]- Quick revision
>
> Compare the operation declaration with actual success and failure responses.
>
> **Search terms** · OpenAPI, additional responses, schema drift, JSONResponse
>
> [Reference](https://fastapi.tiangolo.com/advanced/additional-responses/)
>
> **After your attempt** · [Specify the list contract a client can rely on](<../../../Design Pattern and System Design/04 System Design Basics/04.03 - Design Pattern and System Design - APIs and Access Control.md#design-a-list-contract>) · [AI 1.02](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#backend>)
>
> [Related question FASTAPI-014](<03 - FastAPI Pydantic and responses.md#fastapi-014>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-012

Accept repeated tag query parameters, a hyphenated request header and an optional cookie. Which declarations prevent accidental body binding?

*Rank 42 · Routing and contracts · Code · Easy*

> [!success]- Interview answer
>
> I’d declare Query explicitly for repeated tags, Header for the request ID and Cookie for an optional preference such as theme. A bare list can be interpreted as a request body. Header converts underscores in Python names to hyphens by default, or I can specify an alias.

> [!example]- Reasoning and worked example
>
> ~~~python
> from typing import Annotated
> from fastapi import Cookie, Header, Query
>
> @app.get("/browse")
> def browse(tag: Annotated[list[str], Query()],
>            x_request_id: Annotated[str, Header()],
>            theme: Annotated[str | None, Cookie()] = None):
>     return {"tags": tag, "request": x_request_id, "theme": theme}
> ~~~
>
> GET /browse?tag=red&tag=blue with X-Request-ID equal to r7 returns both tags in order and theme null. Add a theme cookie with dark and the response changes accordingly. Omit the required header and inspect the 422 location. Inspect the schema for query, header and cookie parameters and confirm there is no requestBody.

> [!question]- Interviewer follow-ups
>
> **Does tag=red,blue create two items?** It normally supplies one string containing a comma. Repeat the parameter for separate values.
>
> **Why use a default of None?** Allowing null in the annotation alone does not make the parameter optional to supply.
>
> **Can a cookie establish access rights by itself?** No. Treat client-provided values as untrusted and verify session identity separately.

> [!hint]- Quick revision
>
> Name the transport source explicitly and inspect the generated parameter locations.
>
> **Search terms** · Query, Header, Cookie, repeated parameters
>
> [Reference](https://fastapi.tiangolo.com/tutorial/header-params/)
>
> [Related question FASTAPI-007](<02 - FastAPI Routing and contracts.md#fastapi-007>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)
