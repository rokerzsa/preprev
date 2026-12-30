# FastAPI · Persistence and testing

[FastAPI interview index](<00 - FastAPI Interview Index.md>)

[Rank 10 · FASTAPI-033](#fastapi-033) · [Rank 13 · FASTAPI-034](#fastapi-034) · [Rank 19 · FASTAPI-035](#fastapi-035) · [Rank 23 · FASTAPI-036](#fastapi-036) · [Rank 29 · FASTAPI-037](#fastapi-037) · [Rank 35 · FASTAPI-038](#fastapi-038) · [Rank 45 · FASTAPI-039](#fastapi-039)

## FASTAPI-033

How do you test an authenticated route without calling a real identity provider and avoid leaking overrides into the next test?

*Rank 10 · Persistence and testing · Test · Medium*

> [!success]- Interview answer
>
> I’d replace the callable captured by Depends using the application’s dependency_overrides mapping. Substitute the narrowest external boundary so the route’s authorization still runs. Restore the previous mapping in a finally block and prefer a fresh app when tests can overlap.

> [!example]- Reasoning and worked example
>
> ~~~python
> from fastapi.testclient import TestClient
> from unittest.mock import patch
>
> def check_order(app, actor, expected):
>     def fake_actor():
>         return actor
>
>     with patch.dict(app.dependency_overrides, {require_actor: fake_actor}):
>         with TestClient(app) as client:
>             assert client.get("/orders/7").status_code == expected
> ~~~
>
> Use the order route from the ownership question. Run check_order with Alice and expect 200. Repeat with no read scope and expect 403. Outside both contexts the original dependency should reject an anonymous request with 401. patch.dict restores previous entries even when an assertion fails. A direct override skips the original dependency’s subgraph, so keep a separate authentication test.

> [!question]- Interviewer follow-ups
>
> **Why might an override be ignored?** The route captured a different callable, often another instance returned by a dependency factory.
>
> **Why avoid clearing the whole map?** Outer fixtures may have installed overrides that later tests still need.
>
> **Can two parallel tests safely patch the same app?** They can observe one another’s changes. Isolate application instances or serialize the fixture.

> [!hint]- Quick revision
>
> Override the captured callable, exercise real policy and prove restoration.
>
> **Search terms** · dependency_overrides, TestClient, patch.dict, fixture isolation
>
> [Reference](https://fastapi.tiangolo.com/advanced/testing-dependencies/)
>
> [Related question FASTAPI-027](<05 - FastAPI Security and middleware.md#fastapi-027>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-034

Where should a SQLAlchemy transaction commit if success must mean the write is durable? What if commit raises an integrity error?

*Rank 13 · Persistence and testing · Design · Hard*

> [!success]- Interview answer
>
> If a 201 promises a stored row, I’d finish the transaction before returning from the handler. Use a session per unit of work and catch integrity errors outside the transaction context so rollback has already happened. Translate only a recognized business conflict. A flush can assign an ID without guaranteeing commit.

> [!example]- Reasoning and worked example
>
> ~~~python
> from sqlalchemy.exc import IntegrityError
>
> @app.post("/orders", status_code=201)
> def create(reference: str):
>     try:
>         with sessions.begin() as db:
>             row = Order(reference=reference)
>             db.add(row)
>             db.flush()
>             result = {"id": row.id}
>     except IntegrityError as exc:
>         if is_duplicate_reference(exc):
>             raise HTTPException(409, "Duplicate reference") from exc
>         raise
>     return result
> ~~~
>
> Here sessions is a SQLAlchemy sessionmaker. POST /orders?reference=A creates one row. Leaving the context commits before the handler returns the copied ID. A second A violates the reference constraint, either at flush or commit. The context rolls back and closes its session. Check through a new session that exactly one row exists. Force an unrelated constraint failure too and ensure it does not become a misleading 409.

> [!question]- Interviewer follow-ups
>
> **Why copy the ID before closing?** Session expiration or detachment can make later attribute access require unavailable database I/O.
>
> **What if another dependency already started a transaction?** Establish a single owner. Joining an existing unit of work requires coordinating its commit boundary.
>
> **What if the response is lost after commit?** The client cannot infer rollback. Use an idempotency contract for safe retries.

> [!hint]- Quick revision
>
> Exit the transaction successfully before returning success. Identify the actual failing constraint.
>
> **Search terms** · SQLAlchemy, sessionmaker, commit, IntegrityError, flush
>
> [Reference](https://docs.sqlalchemy.org/en/20/orm/session_transaction.html)
>
> [Related question FASTAPI-022](<04 - FastAPI Dependencies and lifecycle.md#fastapi-022>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-035

Two concurrent operations share one AsyncSession and intermittently fail. What owns a session and what can safely be shared?

*Rank 19 · Persistence and testing · Debug · Hard*

> [!success]- Interview answer
>
> An AsyncSession holds mutable transaction and ORM identity state. A single request can spawn multiple tasks, so one session per request can still be unsafe if those tasks overlap. I’d share the engine and session factory within their supported loop lifetime, then give each independent task its own session.

> [!example]- Reasoning and worked example
>
> ~~~python
> async def read_name(user_id):
>     async with sessions() as db:
>         user = await db.get(User, user_id)
>         return user.name if user else None
>
> async def names():
>     return await asyncio.gather(read_name(1), read_name(2))
> ~~~
>
> Here sessions is an async_sessionmaker. One read can check out a connection while another independently begins or ends a transaction. Each task copies the scalar before releasing its session. With a single shared session one task could close or roll back state the other still needs. If both operations must be atomic, execute them sequentially inside the same transaction or replace them with one statement.

> [!question]- Interviewer follow-ups
>
> **Do two separate sessions guarantee the same snapshot?** No. They can observe different committed states.
>
> **Would you launch one task per ID for 5,000 IDs?** Prefer a set-based query or bounded batches. Otherwise pool waits can dominate.
>
> **Is returning a loaded entity always safe?** Accessing unloaded attributes after closing can require unavailable I/O. Map the required values first.

> [!hint]- Quick revision
>
> One mutable transaction per owner. Share the factory and bound parallelism.
>
> **Search terms** · AsyncSession, SQLAlchemy, sessionmaker, task safety
>
> [Reference](https://docs.sqlalchemy.org/en/20/orm/extensions/asyncio.html)
>
> [Related question FASTAPI-034](<06 - FastAPI Persistence and testing.md#fastapi-034>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-036

When would you use TestClient versus HTTPX AsyncClient with ASGITransport? Why might startup state be missing in a passing test?

*Rank 23 · Persistence and testing · Test · Medium*

> [!success]- Interview answer
>
> I use TestClient for synchronous tests and enter its context manager to run startup and shutdown. For async tests that share loop-bound clients or sessions, I use HTTPX AsyncClient with ASGITransport on the test loop. The transport handles requests but does not itself drive lifespan events.

> [!example]- Reasoning and worked example
>
> ~~~python
> import httpx
> from asgi_lifespan import LifespanManager
>
> async def check_ready(app):
>     async with LifespanManager(app) as manager:
>         transport = httpx.ASGITransport(app=manager.app)
>         async with httpx.AsyncClient(transport=transport,
>                                      base_url="http://test") as client:
>             response = await client.get("/ready")
>             assert response.json() == {"open": True}
> ~~~
>
> Use the application that creates its HTTP client in lifespan. A route returning a constant can pass even if startup never ran. Instead exercise /ready against a fresh application. Without a lifespan manager its partner attribute is missing. Inside the manager the client is open. After exit check that the same client is closed. Use manager.app so lifespan state can reach requests.

> [!question]- Interviewer follow-ups
>
> **Why avoid synchronous TestClient in an async database test?** Its app runs through a separate portal and loop. Sharing loop-bound objects can fail.
>
> **Does the in-process transport prove proxy behavior?** No. Real sockets, gateway rewriting and disconnect timing need separate integration tests.
>
> **How can I inspect an unhandled 500?** Set raise_app_exceptions=False on ASGITransport for that specific assertion.

> [!hint]- Quick revision
>
> Drive the application lifetime separately from sending test requests.
>
> **Search terms** · ASGITransport, HTTPX, TestClient, LifespanManager
>
> [Reference](https://fastapi.tiangolo.com/advanced/async-tests/)
>
> [Related question FASTAPI-023](<04 - FastAPI Dependencies and lifecycle.md#fastapi-023>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-037

Returning an ORM object triggers extra queries or an async lazy-loading error during serialization. How would you change the query and response boundary?

*Rank 29 · Persistence and testing · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d inspect the response schema and the SQL it triggers. Accessing an unloaded relationship while building the response can issue a query per parent, fail after the session closes or attempt asynchronous I/O from synchronous attribute access. I’d fetch the required relationships deliberately and build a plain response while the data is available.

> [!example]- Reasoning and worked example
>
> ~~~python
> from sqlalchemy import select
> from sqlalchemy.orm import selectinload
>
> async def summaries(db, actor):
>     stmt = (select(Order)
>             .where(Order.tenant_id == actor.tenant, Order.customer_id == actor.customer)
>             .order_by(Order.id)
>             .options(selectinload(Order.items)))
>     orders = (await db.scalars(stmt)).all()
>     return [{"id": order.id, "items": [item.name for item in order.items]}
>             for order in orders]
> ~~~
>
> Use a verified actor with two orders and one item per order. In a fresh session expect one scoped parent query and a second query that loads both item collections using those parent IDs. Closing the session before encoding the plain dictionaries requires no further SQL. A synchronous lazy-loading path can issue one parent query plus two collection queries. Page the parents before loading collections for a large dataset.

> [!question]- Interviewer follow-ups
>
> **Is the query count always two?** No. Empty input may skip the relationship query and large ID sets can be split into batches.
>
> **Would from_attributes automatically await the relationship?** No. Attribute access must already be safe when validation starts.
>
> **How can a test catch new accidental loads?** Use raise-on-lazy-load options and assert the expected statement count with a fresh session.

> [!hint]- Quick revision
>
> Load according to the response shape and prove serialization needs no more I/O.
>
> **Search terms** · selectinload, N+1, MissingGreenlet, response DTO
>
> [Reference](https://docs.sqlalchemy.org/en/20/orm/extensions/asyncio.html)
>
> [SQL lesson · Fetching a complete page of orders](<../../../SQL and PostgreSQL Engineering/18 Spring Boot and Hibernate/18.03 - SQL and PostgreSQL Engineering - Fetching a complete page of orders.md>)
>
> [Related question FASTAPI-035](<06 - FastAPI Persistence and testing.md#fastapi-035>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-038

How would you isolate FastAPI database integration tests when the endpoint commits its own transaction?

*Rank 35 · Persistence and testing · Test · Hard*

> [!success]- Interview answer
>
> If the application commits through a session I control, I can bind that session to a test-owned connection inside an outer transaction and let session commits use savepoints. Roll back the outer transaction after the test. When the behavior under test requires a real commit visible from another connection, I’d use an isolated database and verify through a fresh session.

> [!example]- Reasoning and worked example
>
> ~~~python
> from sqlalchemy.orm import Session
>
> def isolated_session(connection):
>     with Session(bind=connection, join_transaction_mode="create_savepoint") as db:
>         yield db
> ~~~
>
> Begin the outer transaction first. Override the application’s session dependency to yield from isolated_session using that connection. POST one order, allow the handler to call db.commit and read the row inside the test transaction. After the request closes, roll back the outer transaction and verify zero rows through a different connection. This requires working savepoints and a real outer BEGIN. SQLite legacy driver behavior can otherwise allow a released savepoint to persist.

> [!question]- Interviewer follow-ups
>
> **What if the endpoint constructs its own engine?** Its independent connection escapes the fixture. Inject the session factory or use a disposable database.
>
> **Would this exercise commit-time notifications?** Releasing a savepoint does not prove a top-level commit. Add a real commit test.
>
> **How do parallel tests avoid interference?** Give each worker an isolated database or schema and restore overrides even after assertion failures.

> [!hint]- Quick revision
>
> Choose savepoint isolation for rollback convenience and real commits for visibility guarantees.
>
> **Search terms** · SQLAlchemy, savepoint, join_transaction_mode, test isolation
>
> [Reference](https://docs.sqlalchemy.org/en/20/orm/session_transaction.html)
>
> [Related question FASTAPI-034](<06 - FastAPI Persistence and testing.md#fastapi-034>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-039

Two clients retry the same POST after a timeout. How would you make order creation idempotent across FastAPI workers?

*Rank 45 · Persistence and testing · Design · Hard*

> [!success]- Interview answer
>
> I’d scope an idempotency key to the authenticated caller and operation and bind it to a canonical payload fingerprint. A shared database uniqueness constraint decides who owns the first execution. Commit the order and replayable outcome together. A process-local dictionary cannot coordinate multiple workers.

> [!example]- Reasoning and worked example
>
> ~~~python
> def decide(saved, fingerprint):
>     if saved is None:
>         return "attempt_atomic_claim"
>     if saved.fingerprint != fingerprint:
>         return "conflict"
>     if saved.status == "complete":
>         return "replay"
>     return "pending"
> ~~~
>
> Two workers receive key K for the same order. Both may initially see no record. Attempt a unique insert in the transaction creating the order and recording its response. The loser waits or conflicts, then re-reads in a valid transaction. Once committed, replay the same order ID and agreed status. If the first transaction rolls back, a new claim can succeed. A reused K with a different quantity gets 409. The helper classifies states only. Storage enforces exclusivity.
>
> **Change the scope.** Bind K to the verified tenant, caller and operation. While the record lives, a different quantity under the same scope conflicts. The same caller in another tenant cannot retrieve the first tenant’s result. Check current permission before any replay. If both the record and expiry marker are gone, the original request may create fresh work. Reconcile the business reference before resubmitting.

> [!question]- Interviewer follow-ups
>
> **When is pending visible?** In a two-stage workflow with a committed claim. Define polling and abandoned-claim recovery before using that design.
>
> **What if the payment provider is outside this transaction?** Persist an outbox intent and send a stable provider idempotency key. Reconcile ambiguous outcomes.
>
> **How long should a key live?** Cover the advertised retry window, document expiry and minimize sensitive response data stored for replay.

> [!hint]- Quick revision
>
> Scope the key, compare intent, claim atomically and replay the committed outcome.
>
> **Search terms** · idempotency, unique constraint, timeout, replay
>
> [Reference](https://docs.sqlalchemy.org/en/20/orm/session_transaction.html)
>
> [SQL lesson · Checkout Transactions](<../../../SQL and PostgreSQL Engineering/01 Building Correct Databases/01.08 - SQL and PostgreSQL Engineering - Checkout Transactions.md>)
>
> **After your attempt** · [Apply the same rule to a retried consumer](<../../../Design Pattern and System Design/04 System Design Basics/04.09 - Design Pattern and System Design - Queues and Reliable Delivery.md#apply-e1-once-to-the-local-report>) · [AI 1.12](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#backend>)
>
> [Related question FASTAPI-034](<06 - FastAPI Persistence and testing.md#fastapi-034>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)
