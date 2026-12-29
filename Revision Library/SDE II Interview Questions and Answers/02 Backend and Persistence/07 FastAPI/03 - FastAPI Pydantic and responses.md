# FastAPI · Pydantic and responses

[FastAPI interview index](<00 - FastAPI Interview Index.md>)

[Rank 4 · FASTAPI-013](#fastapi-013) · [Rank 7 · FASTAPI-014](#fastapi-014) · [Rank 12 · FASTAPI-015](#fastapi-015) · [Rank 17 · FASTAPI-016](#fastapi-016) · [Rank 22 · FASTAPI-017](#fastapi-017) · [Rank 28 · FASTAPI-018](#fastapi-018) · [Rank 34 · FASTAPI-019](#fastapi-019) · [Rank 43 · FASTAPI-020](#fastapi-020)

## FASTAPI-013

Design an order body with a nonempty list of items and positive quantities. What happens to missing fields, numeric strings and extra keys?

*Rank 4 · Pydantic and responses · Code · Medium*

> [!success]- Interview answer
>
> I’d declare an order model containing a constrained list of item models. Make quantity required, positive and strict if numeric strings violate the contract. Reject unknown keys on each model where that matters. Validation then identifies the offending item before business logic runs.

> [!example]- Reasoning and worked example
>
> ~~~python
> class Item(BaseModel):
>     model_config = ConfigDict(extra="forbid")
>     quantity: int = Field(gt=0, strict=True)
>
> class Order(BaseModel):
>     model_config = ConfigDict(extra="forbid")
>     items: list[Item] = Field(min_length=1)
>
> @app.post("/orders", status_code=201)
> def create(order: Order):
>     return {"units": sum(i.quantity for i in order.items)}
> ~~~
>
> Quantities 2 and 3 return 201 with five units. Change the second quantity to the string '3' and expect 422 at body → items → 1 → quantity. Omitting quantity also fails there with a missing-field error. An empty list fails at items. A submitted unit_price fails at the item because extras are forbidden. A regular non-strict int could coerce a numeric string.

> [!question]- Interviewer follow-ups
>
> **Does a minimum list length prevent oversized orders?** No. Add a maximum and enforce an independent request-size limit.
>
> **Why configure both models?** The outer model’s extra policy does not automatically configure a separately declared nested model.
>
> **Where would you check remaining stock?** In the service and transactional write path. A valid quantity can still exceed available stock.

> [!hint]- Quick revision
>
> Constrain the collection and its elements separately. Read the full error location.
>
> **Search terms** · Pydantic v2, nested models, strict, extra forbid, 422
>
> [Reference](https://fastapi.tiangolo.com/tutorial/body-nested-models/)
>
> [Related question FASTAPI-002](<01 - FastAPI ASGI and execution.md#fastapi-002>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-014

Your ORM object includes a password hash. How can response_model protect the API and what changes if the handler returns JSONResponse directly?

*Rank 7 · Pydantic and responses · Trace · Medium*

> [!success]- Interview answer
>
> I’d define a separate public model listing only fields clients should receive. For a normal return value FastAPI validates and serializes against that model. Returning a Response object directly bypasses this processing, so I must construct a safe payload myself.

> [!example]- Reasoning and worked example
>
> ~~~python
> from types import SimpleNamespace
> from fastapi import FastAPI
> from fastapi.responses import JSONResponse
> from pydantic import BaseModel
>
> app = FastAPI()
>
> def load_user():
>     return SimpleNamespace(id=7, name="Ada", password_hash="fixture")
>
> class PublicUser(BaseModel):
>     id: int
>     name: str
>
> @app.get("/user", response_model=PublicUser)
> def user():
>     return load_user()
>
> @app.get("/manual", response_model=PublicUser)
> def manual():
>     view = PublicUser.model_validate(load_user(), from_attributes=True)
>     return JSONResponse(view.model_dump(mode="json"))
> ~~~
>
> Run the example and request /user and /manual. Both JSON objects should contain exactly id 7 and name Ada. The synthetic password_hash field stays out. Passing the raw object dictionary directly into JSONResponse would skip this public-field projection and could also include nonserializable ORM state. The OpenAPI schema alone cannot verify the returned fields.

> [!question]- Interviewer follow-ups
>
> **What if the public id is missing?** Normal response validation fails as a server-side contract error.
>
> **Could I just exclude one sensitive field?** Another private field added later might leak. A small public allowlist is easier to audit.
>
> **Does output filtering check ownership?** No. Authorize access before loading and returning the record.

> [!hint]- Quick revision
>
> Normal returns go through the declared model. Direct responses own their wire representation.
>
> **Search terms** · response_model, serialization, JSONResponse, output filtering
>
> [Reference](https://fastapi.tiangolo.com/tutorial/response-model/)
>
> [Related question FASTAPI-027](<05 - FastAPI Security and middleware.md#fastapi-027>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-015

When should an API return 422, 400, 404, 409 or 500? How would you make the error shape consistent without exposing internals?

*Rank 12 · Pydantic and responses · Compare · Easy*

> [!success]- Interview answer
>
> I use 422 for FastAPI’s normal request validation failures, 400 for other invalid request semantics under the API contract, 404 for a missing resource and 409 for a conflict with current state. A server bug gets a safe 500. Shared exception handlers can normalize the body while retaining useful status codes and headers.

> [!example]- Reasoning and worked example
>
> ~~~python
> from fastapi.exceptions import RequestValidationError
> from fastapi.responses import JSONResponse
>
> @app.exception_handler(RequestValidationError)
> async def invalid(request, exc):
>     fields = [list(error["loc"]) for error in exc.errors()]
>     return JSONResponse({"code": "INVALID_INPUT", "fields": fields},
>                         status_code=422)
> ~~~
>
> Send a nonnumeric path ID. The public body can identify path and order_id without echoing the offending value. A valid ID for an absent order instead gets ORDER_NOT_FOUND. Repeating a unique creation reference can yield REFERENCE_EXISTS. Keep the same code and fields structure for these errors through domain handlers. Log unexpected errors with a request ID and omit SQL, stack traces and raw input from the public response.

> [!question]- Interviewer follow-ups
>
> **Is malformed JSON always 400?** FastAPI commonly represents JSON decode errors as request validation failures with 422 unless customized.
>
> **Why keep exception headers?** Authentication challenges and retry hints may be necessary for a client to recover.
>
> **What about invalid output?** A response that breaches the declared schema is a server defect. Correct the producer rather than blaming the request.

> [!hint]- Quick revision
>
> Classify the failure first, normalize the body second and preserve protocol metadata.
>
> **Search terms** · RequestValidationError, HTTPException, 422, error contract
>
> [Reference](https://fastapi.tiangolo.com/tutorial/handling-errors/)
>
> [Related question FASTAPI-014](<03 - FastAPI Pydantic and responses.md#fastapi-014>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-016

PATCH must distinguish an omitted field from an explicit null and an unchanged default. How would you update only what was supplied?

*Rank 17 · Pydantic and responses · Code · Medium*

> [!success]- Interview answer
>
> PATCH needs to preserve the difference between absence and a supplied value. Pydantic tracks which fields were explicitly set. I’d dump the patch with exclude_unset, merge it into the stored representation and validate the complete result before writing. I’d also restrict which fields callers can change.

> [!example]- Reasoning and worked example
>
> ~~~python
> class Profile(BaseModel):
>     nickname: str | None
>     alerts: bool
>
> class Patch(BaseModel):
>     model_config = ConfigDict(extra="forbid")
>     nickname: str | None = None
>     alerts: bool = True
>
> def apply(old: Profile, patch: Patch):
>     changes = patch.model_dump(exclude_unset=True)
>     return Profile.model_validate({**old.model_dump(), **changes})
> ~~~
>
> Start with nickname Jo and alerts false. An empty object keeps both. An explicit null for nickname clears it. Explicit true for alerts turns alerts on even though true equals the patch model’s default. exclude_none would discard the clear, and exclude_defaults would lose the explicit reset. This function uses a shallow merge. Define separate rules before adding nested objects.

> [!question]- Interviewer follow-ups
>
> **Why revalidate the whole record?** A valid individual change can break an invariant involving an existing field.
>
> **Would model_copy(update=...) validate the new values?** Pydantic treats those updates as trusted. Use explicit validation for an untrusted merge.
>
> **How do you avoid overwriting a concurrent edit?** Compare a version or ETag and enforce that version in the database update.

> [!hint]- Quick revision
>
> Omitted means keep. Explicit null can clear. An explicit default still counts.
>
> **Search terms** · PATCH, exclude_unset, model_fields_set, null
>
> [Reference](https://fastapi.tiangolo.com/tutorial/body-updates/)
>
> [Related question FASTAPI-013](<03 - FastAPI Pydantic and responses.md#fastapi-013>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-017

How do field validators and model validators differ in Pydantic v2? Validate a booking whose end must follow its start.

*Rank 22 · Pydantic and responses · Compare · Medium*

> [!success]- Interview answer
>
> A field validator is a good fit for a rule local to one value. A model validator can check relationships after fields have been parsed. I’d use timezone-aware datetimes and compare instants, so clients can send different offsets without ambiguous ordering.

> [!example]- Reasoning and worked example
>
> ~~~python
> from datetime import timezone
> from pydantic import AwareDatetime, BaseModel, field_validator, model_validator
>
> class Booking(BaseModel):
>     room: str
>     start: AwareDatetime
>     end: AwareDatetime
>
>     @field_validator("room")
>     @classmethod
>     def clean(cls, value):
>         if not value.strip():
>             raise ValueError("Room is required")
>         return value.strip()
>
>     @model_validator(mode="after")
>     def ordered(self):
>         if self.end.astimezone(timezone.utc) <= self.start.astimezone(timezone.utc):
>             raise ValueError("End must follow start")
>         return self
> ~~~
>
> A start of 2026-06-01T10:00:00+02:00 equals 08:00 UTC. An end of 08:30 UTC on the same day is valid. An end of 08:00 UTC fails the model rule even though the supplied strings differ. A missing offset fails at the datetime field. A room containing only spaces fails independently.

> [!question]- Interviewer follow-ups
>
> **When would you choose a before validator?** When the raw representation needs normalization before normal type parsing.
>
> **Why return self from ordered?** An after model validator returns the validated instance to the pipeline.
>
> **Can this guarantee the room is free?** No. Concurrent bookings require an authoritative storage constraint or transaction strategy.

> [!hint]- Quick revision
>
> Validate each value first, then compare parsed values across fields.
>
> **Search terms** · field_validator, model_validator, AwareDatetime, Pydantic
>
> [Reference](https://docs.pydantic.dev/latest/concepts/validators/)
>
> [Related question FASTAPI-013](<03 - FastAPI Pydantic and responses.md#fastapi-013>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-018

A response fails validation even though the request was accepted. How should you diagnose it and what should the caller see?

*Rank 28 · Pydantic and responses · Debug · Medium*

> [!success]- Interview answer
>
> Input validation proves the client supplied an acceptable request. Output validation checks what our application produced against the promised representation. A response mismatch is normally a server error. I’d inspect the failing field path, compare the mapper with the response model and return a safe 500 without exposing the object.

> [!example]- Reasoning and worked example
>
> ~~~python
> class Invoice(BaseModel):
>     id: int
>     total: int
>
> @app.get("/invoices/{invoice_id}", response_model=Invoice)
> def invoice(invoice_id: int):
>     return {"id": invoice_id, "amount": 50}
> ~~~
>
> GET /invoices/7 passes path validation. The handler returns amount but the schema requires total. TestClient normally surfaces ResponseValidationError with a location ending in total. With raise_server_exceptions=False, assert a 500 and no internal data. Fix the mapping to return total and rerun the original request. An invalid path ID instead produces 422 before the handler runs.

> [!question]- Interviewer follow-ups
>
> **Would making total optional solve the problem?** Only if omission is genuinely part of the public contract. Otherwise it hides the defect.
>
> **What if the database already committed?** The write can survive a failed response. Reconcile by a stable request key before repeating it.
>
> **What belongs in logs?** Record operation, correlation ID and sanitized error locations. Avoid dumping raw input or ORM objects.

> [!hint]- Quick revision
>
> Identify which side of the handler failed validation before choosing the status.
>
> **Search terms** · ResponseValidationError, response_model, 500, mapper
>
> [Reference](https://fastapi.tiangolo.com/tutorial/response-model/)
>
> [Related question FASTAPI-014](<03 - FastAPI Pydantic and responses.md#fastapi-014>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-019

When would you use model_dump, model_dump_json or jsonable_encoder for dates and UUIDs? How can double encoding occur?

*Rank 34 · Pydantic and responses · Compare · Easy*

> [!success]- Interview answer
>
> model_dump normally produces Python values that can still include dates and UUIDs. model_dump(mode="json") and FastAPI’s jsonable_encoder can produce JSON-compatible structures. model_dump_json produces already encoded JSON text. I’d choose based on whether the next layer expects a Python object or wire text.

> [!example]- Reasoning and worked example
>
> ~~~python
> from datetime import date
> from uuid import UUID
> from fastapi.encoders import jsonable_encoder
> from fastapi.responses import JSONResponse
>
> class Event(BaseModel):
>     id: UUID
>     day: date
>
> def outputs(event):
>     return (event.model_dump(), jsonable_encoder(event),
>             JSONResponse(event.model_dump(mode="json")),
>             JSONResponse(event.model_dump_json()))
> ~~~
>
> For a June 1 event, the first dictionary contains a date and UUID. The second contains strings. Decode the third response body once and get an object. Decode the fourth once and get a string containing braces and escaped quotes. JSONResponse serialized the already encoded text as a JSON string, so a client expecting an object cannot access day directly.

> [!question]- Interviewer follow-ups
>
> **How can I send pre-encoded text?** Return a plain Response containing that text with application/json media type after applying any required filtering.
>
> **Which is simplest for a normal endpoint?** Return the model directly and let FastAPI apply the response contract.
>
> **Is JSON compatibility sufficient to protect private fields?** No. Choose a public representation before conversion.

> [!hint]- Quick revision
>
> Identify the next layer’s input type and serialize exactly once.
>
> **Search terms** · model_dump_json, jsonable_encoder, UUID, double encoding
>
> [Reference](https://fastapi.tiangolo.com/tutorial/encoder/)
>
> [Related question FASTAPI-014](<03 - FastAPI Pydantic and responses.md#fastapi-014>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-020

How would you accept card and bank payment payloads with different required fields and generate an unambiguous schema?

*Rank 43 · Pydantic and responses · Design · Medium*

> [!success]- Interview answer
>
> I’d model each payment method separately and use a shared literal tag as a discriminator. Pydantic can then select one branch before validating the payload. The generated schema communicates both alternatives and the tag that distinguishes them.

> [!example]- Reasoning and worked example
>
> ~~~python
> from typing import Annotated, Literal
> from fastapi import Body
>
> class Card(BaseModel):
>     model_config = ConfigDict(extra="forbid")
>     kind: Literal["card"]
>     token: str
>
> class Bank(BaseModel):
>     model_config = ConfigDict(extra="forbid")
>     kind: Literal["bank"]
>     mandate: str
>
> @app.post("/payments")
> def pay(data: Annotated[Card | Bank, Body(discriminator="kind")]):
>     return {"method": data.kind}
> ~~~
>
> A card with a token and a bank transfer with a mandate each select their own branch. Submit kind card with only a mandate and expect 422 because token is missing and mandate is forbidden. An unknown kind fails selection. Inspect the request schema for oneOf and a discriminator whose propertyName is kind.

> [!question]- Interviewer follow-ups
>
> **Why avoid one model with both fields optional?** It admits invalid combinations unless extra validation reconstructs the rules.
>
> **Would adding another tag be harmless?** Existing clients with exhaustive matching may require a coordinated release.
>
> **Does a valid shape authorize the payment?** No. Resolve the token or mandate against the authenticated customer and apply business rules.

> [!hint]- Quick revision
>
> Use a stable tag, validate one branch and test both missing and unexpected fields.
>
> **Search terms** · discriminated union, Literal, oneOf, Pydantic
>
> [Reference](https://docs.pydantic.dev/latest/concepts/unions/)
>
> [Related question FASTAPI-013](<03 - FastAPI Pydantic and responses.md#fastapi-013>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)
