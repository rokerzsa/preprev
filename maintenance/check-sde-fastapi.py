# /// script
# requires-python = ">=3.13,<3.14"
# dependencies = [
#     "fastapi==0.135.2",
#     "starlette==1.0.0",
#     "pydantic==2.11.1",
#     "httpx==0.28.1",
#     "sqlalchemy==2.0.41",
#     "asgi-lifespan==2.1.0",
#     "aiosqlite==0.21.0",
#     "python-multipart==0.0.22",
#     "pydantic-settings==2.9.1",
# ]
# ///
import asyncio
import re
import time
from pathlib import Path
from types import SimpleNamespace

from fastapi import Depends, FastAPI, HTTPException
from fastapi.responses import StreamingResponse
from fastapi.testclient import TestClient
from httpx import ASGITransport, AsyncClient
from pydantic import BaseModel, ConfigDict, Field

root = Path(__file__).resolve().parents[1] / "Revision Library/SDE II Interview Questions and Answers/02 Backend and Persistence/07 FastAPI"
notes = "\n".join(p.read_text(encoding="utf8") for p in root.glob("*.md"))


def snippet(rank, **bindings):
    section, = [part for part in notes.split("\n## FASTAPI-") if f"*Rank {rank} ·" in part]
    code, = re.findall(r"~~~python\n(.*?)\n> ~~~", section, flags=re.S)
    app = FastAPI()
    env = dict(globals(), app=app, **bindings)
    exec(compile(re.sub(r"^> ?", "", code, flags=re.M), f"FastAPI rank {rank}", "exec"), env)
    return env


def example(rank, **bindings):
    return snippet(rank, **bindings)["app"]


async def progress(blocking):
    started, release = asyncio.Event(), asyncio.Event()
    order = []

    async def fetch():
        started.set()
        if blocking:
            time.sleep(0.04)
        else:
            await asyncio.wait_for(release.wait(), 2)
        order.append("partner")
        return 5

    app = example(1, partner=SimpleNamespace(fetch=fetch))
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as client:
        quote = asyncio.create_task(client.get("/quote"))
        await asyncio.wait_for(started.wait(), 2)
        assert (await client.get("/health")).json() == {"ok": True}
        order.append("health")
        release.set()
        assert (await quote).json() == 5
    assert order == (["partner", "health"] if blocking else ["health", "partner"])


def contracts():
    with TestClient(example(2)) as client:
        assert client.post("/items", json={"quantity": 3}).json() == {"twice": 6}
        assert client.post("/items", json={}).status_code == 422
    calls = []
    with TestClient(example(3, calls=calls)) as client:
        for count in (1, 2):
            assert client.get("/me").json() == {"user": "alice", "allowed": True}
            assert len(calls) == count
    with TestClient(example(4)) as client:
        valid = client.post("/orders", json={"items": [{"quantity": 2}, {"quantity": 3}]})
        assert valid.status_code == 201 and valid.json() == {"units": 5}
        for item, key in [({}, "quantity"), ({"quantity": "3"}, "quantity"),
                          ({"quantity": 0}, "quantity"), ({"quantity": 2, "unit_price": 3}, "unit_price")]:
            bad = client.post("/orders", json={"items": [{"quantity": 2}, item]})
            assert bad.status_code == 422
            assert bad.json()["detail"][0]["loc"] == ["body", "items", 1, key]
        assert client.post("/orders", json={"items": []}).status_code == 422


def teardown():
    events = []

    class Session:
        def __init__(self):
            events.append("open")

        async def close(self):
            events.append("close")

    app = example(5, open_session=Session)
    session = app.routes[-1].endpoint.__globals__["session"]

    def make_stream(scope):
        async def stream(db=Depends(session, scope=scope)):
            async def chunks():
                events.append("read")
                yield "sample"
            return StreamingResponse(chunks())
        return stream

    for scope in ("request", "function"):
        app.get("/" + scope)(make_stream(scope))
    with TestClient(app) as client:
        assert client.get("/fail").status_code == 409
        assert events == ["open", "close"]
        events.clear()
        assert client.get("/request").text == "sample"
        assert events == ["open", "read", "close"]
        events.clear()
        assert client.get("/function").text == "sample"
        assert events == ["open", "close", "read"]


def binding_and_policy():
    with TestClient(example(6)) as client:
        ids = client.get("/where").json()
        assert ids["loop"] == ids["direct"]
        assert ids["loop"] not in (ids["dependency"], ids["offloaded"])
    user = SimpleNamespace(id=7, name="Ada", password_hash="fixture")
    with TestClient(example(7, load_user=lambda: user)) as client:
        for path in ("/user", "/manual"):
            assert client.get(path).json() == {"id": 7, "name": "Ada"}
    with TestClient(example(8)) as client:
        path = "/shops/7/search"
        body = {"term": "tea"}
        assert client.post(path, json=body).json() == [7, 10, "tea"]
        assert client.post(path + "?limit=3", json=body).json() == [7, 3, "tea"]
        for url, payload, loc in [(path + "?limit=51", body, ["query", "limit"]),
                                  (path.replace("7", "abc"), body, ["path", "shop_id"]),
                                  (path, {}, ["body", "term"])]:
            res = client.post(url, json=payload)
            assert res.status_code == 422 and res.json()["detail"][0]["loc"] == loc

    def require_actor():
        raise HTTPException(401, headers={"WWW-Authenticate": "Bearer"})

    def find_order(order_id, tenant, customer):
        owner = {7: ("A", "alice"), 8: ("A", "bob")}.get(order_id)
        return SimpleNamespace(id=order_id) if owner == (tenant, customer) else None

    app = example(9, require_actor=require_actor, find_order=find_order)
    check = snippet(10, require_actor=require_actor)["check_order"]
    alice = SimpleNamespace(scopes={"orders:read"}, tenant="A", customer="alice")
    check(app, alice, 200)
    check(app, SimpleNamespace(scopes=set()), 403)
    check(app, SimpleNamespace(scopes=alice.scopes, tenant="B", customer="alice"), 404)
    try:
        check(app, alice, 404)
    except AssertionError:
        assert not app.dependency_overrides
    else:
        raise AssertionError("Wrong expectation should have failed")
    with TestClient(app) as client:
        assert client.get("/orders/7").status_code == 401
        app.dependency_overrides[require_actor] = lambda: alice
        try:
            assert client.get("/orders/8").status_code == 404
        finally:
            del app.dependency_overrides[require_actor]


async def task_order():
    events = []

    async def send_receipt(order_id):
        events.append(("task", order_id))

    app = example(11, send_receipt=send_receipt)

    async def monitored(scope, receive, send):
        async def record(message):
            await send(message)
            if message["type"] == "http.response.body" and not message.get("more_body"):
                events.append(("sent", None))
        await app(scope, receive, record)

    async with AsyncClient(transport=ASGITransport(app=monitored), base_url="http://test") as client:
        response = await client.post("/receipts/42")
        assert response.status_code == 202
        assert events == [("sent", None), ("task", 42)]


def errors_and_commit():
    app = example(12)

    @app.get("/orders/{order_id}")
    def read(order_id: int):
        return order_id

    with TestClient(app) as client:
        bad = client.get("/orders/private-value")
        assert bad.status_code == 422
        assert bad.json() == {"code": "INVALID_INPUT", "fields": [["path", "order_id"]]}

    from sqlalchemy import CheckConstraint, Column, Integer, String, create_engine
    from sqlalchemy.orm import declarative_base, sessionmaker
    from tempfile import TemporaryDirectory

    Base = declarative_base()

    class Order(Base):
        __tablename__ = "orders"
        id = Column(Integer, primary_key=True)
        reference = Column(String, unique=True)
        __table_args__ = (CheckConstraint("length(reference) > 0"),)

    with TemporaryDirectory() as temp:
        engine = create_engine("sqlite:///" + (Path(temp) / "orders.db").as_posix())
        try:
            Base.metadata.create_all(engine)
            sessions = sessionmaker(engine)
            app = example(13, sessions=sessions, Order=Order,
                          is_duplicate_reference=lambda e: "UNIQUE constraint failed: orders.reference" in str(e.orig))
            with TestClient(app, raise_server_exceptions=False) as client:
                saved = client.post("/orders?reference=A")
                assert saved.status_code == 201 and saved.json() == {"id": 1}
                assert client.post("/orders?reference=A").status_code == 409
                assert client.post("/orders?reference=").status_code == 500
            with sessions() as db:
                assert db.query(Order).one().reference == "A"
        finally:
            engine.dispose()
    app = example(14)
    with TestClient(app) as client:
        partner = app.state.partner
        for _ in range(2):
            assert client.get("/ready").json() == {"open": True}
            assert app.state.partner is partner
    assert partner.is_closed


async def concurrency():
    started = asyncio.Event()
    stopped = asyncio.Event()

    async def price(sku):
        await started.wait()
        if sku == "failed":
            raise ValueError("price unavailable")
        return 12

    async def stock(sku):
        started.set()
        try:
            if sku != "normal":
                await asyncio.Event().wait()
            return 3
        finally:
            stopped.set()

    offer = snippet(15, get_price=price, get_stock=stock)["offer"]
    assert await offer("normal") == {"price": 12, "stock": 3}
    for mode in ("failed", "slow"):
        started.clear()
        stopped.clear()
        try:
            await offer(mode)
        except ExceptionGroup as errors:
            assert mode == "failed" and isinstance(errors.exceptions[0], ValueError)
        except TimeoutError:
            assert mode == "slow"
        else:
            raise AssertionError(mode)
        assert stopped.is_set()


def routes_and_updates():
    from pydantic import ValidationError
    app = example(16)
    with TestClient(app) as client:
        assert client.get("/users/me").json() == {"self": True}
        assert client.get("/users/7").json() == {"id": 7}
        app.router.routes[-2:] = app.router.routes[-2:][::-1]
        error = client.get("/users/me")
        assert error.status_code == 422 and error.json()["detail"][0]["loc"] == ["path", "user_id"]

    env = snippet(17)
    old = env["Profile"](nickname="Jo", alerts=False)
    for changes in ({}, {"nickname": None}, {"alerts": True}):
        result = env["apply"](old, env["Patch"](**changes))
        assert result.model_dump() == {**old.model_dump(), **changes}

    with TestClient(example(18)) as client:
        origin = "https://shop.example"
        headers = {"Origin": origin, "Access-Control-Request-Method": "POST",
                   "Access-Control-Request-Headers": "content-type,x-csrf-token"}
        for response in (client.options("/cart", headers=headers),
                         client.post("/cart", headers={"Origin": origin})):
            assert response.status_code == 200
            assert response.headers["access-control-allow-origin"] == origin
            assert response.headers["access-control-allow-credentials"] == "true"
        headers["Origin"] = "https://other.example"
        bad = client.options("/cart", headers=headers)
        assert bad.status_code == 400 and "access-control-allow-origin" not in bad.headers

    events = []
    app = example(20, events=events)
    from fastapi import Request

    @app.get("/{mode}")
    async def handler(mode: str, request: Request):
        events.append(request.state.rid)
        if mode == "handled":
            raise HTTPException(409)
        if mode == "bug":
            raise RuntimeError("test")
        return True

    with TestClient(app, raise_server_exceptions=False) as client:
        for path, status in [("ok", 200), ("handled", 409), ("bug", 500)]:
            events.clear()
            assert client.get("/" + path).status_code == status
            assert events == ["id in", "timer in", "test-id", "timer out", "id out"]

    budget = snippet(21)["budget"]
    assert budget(3, 2, 8, 2, 400) == (60, 2400)
    assert budget(3, 4, 8, 2, 400) == (120, 4800)
    booking = snippet(22)["Booking"]
    data = dict(room=" A ", start="2026-06-01T10:00:00+02:00", end="2026-06-01T08:30:00Z")
    assert booking(**data).room == "A"
    for change in ({"end": "2026-06-01T08:00:00Z"}, {"room": " "}, {"start": "2026-06-01T08:00:00"}):
        try:
            booking(**{**data, **change})
        except ValidationError:
            continue
        raise AssertionError(change)


async def async_sessions():
    from sqlalchemy import Column, Integer, String
    from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker
    from sqlalchemy.orm import declarative_base
    from tempfile import TemporaryDirectory
    Base = declarative_base()

    class User(Base):
        __tablename__ = "users"
        id = Column(Integer, primary_key=True)
        name = Column(String)

    with TemporaryDirectory() as temp:
        engine = create_async_engine("sqlite+aiosqlite:///" + (Path(temp) / "users.db").as_posix())
        try:
            async with engine.begin() as conn:
                await conn.run_sync(Base.metadata.create_all)
            factory = async_sessionmaker(engine)
            async with factory.begin() as db:
                db.add_all([User(id=1, name="Jo"), User(id=2, name="Sam")])
            seen = []

            def sessions():
                seen.append(factory())
                return seen[-1]

            names = snippet(19, sessions=sessions, User=User)["names"]
            assert await names() == ["Jo", "Sam"]
            assert len(seen) == 2 and seen[0] is not seen[1]
            assert all(not s.in_transaction() for s in seen)
        finally:
            await engine.dispose()

    app = example(14)
    async with AsyncClient(transport=ASGITransport(app=app, raise_app_exceptions=False),
                           base_url="http://test") as client:
        assert (await client.get("/ready")).status_code == 500
    await snippet(23)["check_ready"](app)
    assert app.state.partner.is_closed

    from concurrent.futures import ProcessPoolExecutor
    with ProcessPoolExecutor(max_workers=1) as pool:
        compute = snippet(24, calculate=sum)["compute"]
        assert await compute(pool, [1, 2, 3]) == 6


async def csv_pages():
    from contextlib import asynccontextmanager
    import csv
    import io
    active = set()
    sizes = []
    waiting = asyncio.Event()
    pause = False

    @asynccontextmanager
    async def sessions():
        token = object()
        active.add(token)
        try:
            yield token
        finally:
            active.remove(token)

    actor = SimpleNamespace(tenant="shop", customer="buyer")

    async def page(db, *, tenant, customer, after, limit):
        assert (tenant, customer) == (actor.tenant, actor.customer)
        assert db in active
        if pause:
            waiting.set()
            await asyncio.Event().wait()
        batch = [(i, "A,B") for i in range(after + 1, min(after + limit, 205) + 1)]
        sizes.append(len(batch))
        return batch

    env = snippet(25, sessions=sessions, page=page, require_export_actor=lambda: actor)
    chunks = env["chunks"]
    async with AsyncClient(transport=ASGITransport(app=env["app"]), base_url="http://test") as client:
        result = await client.get("/export")
        rows = list(csv.reader(io.StringIO(result.text)))
        assert len(rows) == 206 and rows[-1] == ["205", "A,B"]
        assert sizes == [100, 100, 5, 0] and not active
    stream = chunks(actor)
    await anext(stream)
    await anext(stream)
    assert not active
    await stream.aclose()
    pause = True
    stream = chunks(actor)
    await anext(stream)
    read = asyncio.create_task(anext(stream))
    await asyncio.wait_for(waiting.wait(), 2)
    assert active
    read.cancel()
    try:
        await read
    except asyncio.CancelledError:
        pass
    assert read.cancelled() and not active


def routers():
    from fastapi.exceptions import ResponseValidationError
    from starlette.websockets import WebSocketDisconnect
    from datetime import date
    from uuid import UUID
    import json

    def denied():
        raise HTTPException(403)

    app = example(26, require_admin=denied)
    with TestClient(app) as client:
        assert set(app.openapi()["paths"]) == {"/v1/catalog", "/v1/admin/reports"}
        assert client.get("/v1/catalog").status_code == 200
        assert client.get("/admin/reports").status_code == 404
        assert client.get("/v1/admin/reports").status_code == 403
        app.dependency_overrides[denied] = lambda: True
        assert client.get("/v1/admin/reports").json() == ["sales"]

    events = []

    def plan():
        events.append("plan")

    def tenant():
        events.append("tenant")
        return "shop"

    app = example(27, events=events, check_plan=plan, current_tenant=tenant)
    with TestClient(app) as client:
        assert client.get("/missing").status_code == 404 and events == ["request"]
        events.clear()
        assert client.get("/balance").json() == {"tenant": "shop"}
        assert events == ["request", "plan", "tenant"]
        app.dependency_overrides[plan] = denied
        events.clear()
        assert client.get("/balance").status_code == 403 and events == ["request"]

    app = example(28)
    with TestClient(app) as client:
        try:
            client.get("/invoices/7")
        except ResponseValidationError as exc:
            assert exc.errors()[0]["loc"][-1] == "total"
        else:
            raise AssertionError("Invalid output accepted")
    with TestClient(app, raise_server_exceptions=False) as client:
        res = client.get("/invoices/7")
        assert res.status_code == 500 and "amount" not in res.text
        assert client.get("/invoices/abc").status_code == 422

    def verify(value):
        if value == "expired":
            raise HTTPException(401)
        return SimpleNamespace(name="A", scopes={value})

    app = example(30, verify=verify)
    assert app.openapi()["paths"]["/reports"]["get"]["security"] == [{"OAuth2PasswordBearer": ["reports:read"]}]
    with TestClient(app) as client:
        for value, expected in [("expired", 401), ("other", 403), ("reports:read", 200)]:
            assert client.get("/reports", headers={"Authorization": "Bearer " + value}).status_code == expected

    with TestClient(example(31)) as client:
        for size, status in [(5, 200), (1048576, 200), (1048577, 413)]:
            res = client.post("/imports", data={"source": "shop"}, files={"file": ("a.csv", b"x" * size)})
            assert res.status_code == status
            if status == 200:
                assert res.json() == {"source": "shop", "bytes": size}
    assert snippet(32)["excess_ms"](900, 15, 720, 100) == 65

    async def permitted(ws, room):
        return room == "blue"

    sockets = snippet(33, permitted=permitted)
    rooms = sockets["rooms"]
    sockets["LIMIT"] = 1
    with TestClient(sockets["app"]) as client:
        try:
            with client.websocket_connect("/rooms/red"):
                raise AssertionError("Unexpected admission")
        except WebSocketDisconnect:
            assert not rooms
        with client.websocket_connect("/rooms/blue") as ws:
            ws.send_text("hello")
            assert ws.receive_text() == "hello" and len(rooms["blue"]) == 1
            try:
                with client.websocket_connect("/rooms/blue"):
                    raise AssertionError("Exceeded worker limit")
            except WebSocketDisconnect:
                assert len(sockets["reserved"]) == 1
        assert not rooms and not sockets["reserved"]

    class FailedHandshake:
        async def accept(self):
            raise RuntimeError("failed handshake")

    try:
        asyncio.run(sockets["join"](FailedHandshake(), "blue"))
        raise AssertionError("Expected failed handshake")
    except RuntimeError as error:
        assert str(error) == "failed handshake"
    assert not rooms and not sockets["reserved"]

    env = snippet(34)
    event = env["Event"](id=UUID(int=1), day=date(2026, 6, 1))
    raw, encoded, good, double = env["outputs"](event)
    assert isinstance(raw["id"], UUID) and isinstance(raw["day"], date)
    assert json.loads(good.body) == encoded == {"id": str(event.id), "day": "2026-06-01"}
    assert isinstance(json.loads(double.body), str) and json.loads(json.loads(double.body)) == encoded


async def eager_load():
    from sqlalchemy import Column, Integer, ForeignKey, String, event
    from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker
    from sqlalchemy.orm import declarative_base, relationship
    Base = declarative_base()

    class Order(Base):
        __tablename__ = "orders"
        id = Column(Integer, primary_key=True)
        tenant_id = Column(String, nullable=False)
        customer_id = Column(String, nullable=False)
        items = relationship("Item", lazy="raise")

    class Item(Base):
        __tablename__ = "items"
        id = Column(Integer, primary_key=True)
        order_id = Column(ForeignKey("orders.id"))
        name = Column(String)

    engine = create_async_engine("sqlite+aiosqlite://")
    try:
        async with engine.begin() as conn:
            await conn.run_sync(Base.metadata.create_all)
        sessions = async_sessionmaker(engine)
        async with sessions.begin() as db:
            actor = SimpleNamespace(tenant="shop", customer="buyer")
            db.add_all([Order(id=i, tenant_id=actor.tenant, customer_id=actor.customer,
                              items=[Item(name=str(i))]) for i in (1, 2)])
            db.add_all([Order(id=3, tenant_id="other", customer_id=actor.customer),
                        Order(id=4, tenant_id=actor.tenant, customer_id="other")])
        statements = []
        event.listen(engine.sync_engine, "before_cursor_execute",
                     lambda conn, cursor, statement, *args: statements.append(statement))
        async with sessions() as db:
            result = await snippet(29, Order=Order)["summaries"](db, actor)
        assert result == [{"id": i, "items": [str(i)]} for i in (1, 2)]
        assert len(statements) == 2
    finally:
        await engine.dispose()


def savepoints():
    from sqlalchemy import create_engine, text
    from tempfile import TemporaryDirectory
    from sqlalchemy.pool import NullPool

    def original():
        raise AssertionError("Expected override")

    env = snippet(35)
    app = env["app"]

    @app.post("/orders")
    def create(db=Depends(original)):
        db.execute(text("insert into orders values (1)"))
        db.commit()
        return True

    with TemporaryDirectory() as temp:
        engine = create_engine("sqlite:///" + (Path(temp) / "orders.db").as_posix(),
                               poolclass=NullPool, connect_args={"autocommit": False, "check_same_thread": False})
        try:
            with engine.begin() as conn:
                conn.execute(text("create table orders (id integer primary key)"))
            count = text("select count(*) from orders")
            with engine.connect() as conn:
                outer = conn.begin()

                def override():
                    yield from env["isolated_session"](conn)

                app.dependency_overrides[original] = override
                try:
                    with TestClient(app) as client:
                        assert client.post("/orders").status_code == 200
                    assert conn.scalar(count) == 1
                finally:
                    app.dependency_overrides.clear()
                    outer.rollback()
            with engine.connect() as fresh:
                assert fresh.scalar(count) == 0
        finally:
            engine.dispose()


def lifecycle_and_schema():
    from unittest.mock import patch
    import os
    from pydantic import ValidationError

    def fail():
        raise HTTPException(503)

    for check, expected in [(fail, 503), (lambda: None, 200)]:
        events = []
        with TestClient(example(36, events=events, check=check)) as client:
            assert client.get("/work").status_code == expected
        assert events == ["open A", "open B"] + (["handler"] if expected == 200 else []) + ["close B", "close A"]

    env = snippet(37)
    with patch.dict(os.environ, SHOP_TIMEOUT_MS="250", SHOP_API_KEY="fake-secret"):
        first = env["create_app"]()
        assert "fake-secret" not in repr(first.state.settings)
        second = env["create_app"](env["Settings"](timeout_ms=500))
        assert first.state.settings.timeout_ms == 250 and second.state.settings.timeout_ms == 500
        os.environ["SHOP_TIMEOUT_MS"] = "0"
        try:
            env["create_app"]()
        except ValidationError:
            pass
        else:
            raise AssertionError("Zero timeout accepted")

    env = snippet(38)
    with TestClient(env["app"]) as client:
        responses = env["app"].openapi()["paths"]["/reports/{key}"]["get"]["responses"]
        for key, status, model in [(7, 200, "Report"), (8, 404, "Missing")]:
            result = client.get(f"/reports/{key}")
            assert result.status_code == status
            schema = responses[str(status)]["content"]["application/json"]["schema"]
            assert schema["$ref"].endswith("/" + model)
            env[model].model_validate(result.json())

    with TestClient(example(39)) as client:
        for headers in ({}, {"x-mode": "reject"}):
            res = client.get("/service", headers=headers)
            assert res.status_code == 503 and res.json() == {"detail": "Unavailable"}
    broken = FastAPI()

    @broken.middleware("http")
    async def rejects(request, call_next):
        raise HTTPException(503)

    with TestClient(broken, raise_server_exceptions=False) as client:
        assert client.get("/service").status_code == 500

    with TestClient(example(42)) as client:
        client.cookies.set("theme", "dark")
        path = "/browse?tag=red&tag=blue"
        assert client.get(path, headers={"X-Request-ID": "r7"}).json() == {
            "tags": ["red", "blue"], "theme": "dark", "request": "r7"}
        assert client.get(path).status_code == 422
        spec = client.get("/openapi.json").json()["paths"]["/browse"]["get"]
        assert "requestBody" not in spec and {p["in"] for p in spec["parameters"]} == {"query", "header", "cookie"}

    with TestClient(example(43)) as client:
        schema = client.get("/openapi.json").json()["paths"]["/payments"]["post"]["requestBody"]["content"]["application/json"]["schema"]
        assert len(schema["oneOf"]) == 2 and schema["discriminator"]["propertyName"] == "kind"
        for kind, field in [("card", "token"), ("bank", "mandate")]:
            assert client.post("/payments", json={"kind": kind, field: "abc"}).json() == {"method": kind}
        for kind in ("card", "unknown"):
            assert client.post("/payments", json={"kind": kind, "mandate": "a"}).status_code == 422

    with TestClient(example(44)) as client:
        assert "/api/openapi.json" in client.get("/docs").text
        schema = client.get("/openapi.json").json()
        assert {"url": "/api"} in schema["servers"] and "/items/" in schema["paths"]


async def admission():
    import anyio
    import threading
    events = []

    def email(key):
        events.append("email")
        raise RuntimeError("synthetic")

    app = example(40, send_email=email, update_search=lambda key: events.append("search"))
    async with AsyncClient(transport=ASGITransport(app=app, raise_app_exceptions=False), base_url="http://test") as client:
        assert (await client.post("/complete")).status_code == 202
        assert events == ["email"]

    env = snippet(41)
    app = env["app"]
    release = threading.Event()

    def hold():
        assert release.wait(5)

    @app.get("/busy")
    async def busy(value=Depends(hold)):
        return True

    @app.get("/capacity")
    async def capacity():
        return await env["capacity"]()

    limiter = anyio.to_thread.current_default_thread_limiter()
    prior = limiter.total_tokens
    async with AsyncClient(transport=ASGITransport(app=app), base_url="http://test") as client:
        limiter.total_tokens = 1
        tasks = [asyncio.create_task(client.get("/busy")) for _ in range(2)]
        try:
            async with asyncio.timeout(3):
                while (await client.get("/capacity")).json() != [1, 1, 1]:
                    await asyncio.sleep(0.01)
        finally:
            release.set()
            limiter.total_tokens = prior
            responses = await asyncio.gather(*tasks)
        assert all(res.status_code == 200 for res in responses)


def policies():
    decide = snippet(45)["decide"]
    saved = SimpleNamespace(fingerprint="A", status="pending")
    assert decide(None, "A") == "attempt_atomic_claim"
    assert decide(saved, "B") == "conflict"
    assert decide(saved, "A") == "pending"
    saved.status = "complete"
    assert decide(saved, "A") == "replay"
    counts = {}

    async def consume(tenant, operation, limit):
        key = tenant, operation
        counts[key] = counts.get(key, 0) + 1
        return counts[key] <= limit

    def require_actor():
        return SimpleNamespace(tenant="A")

    app = example(46, consume=consume, require_actor=require_actor, limits={"A": 1, "B": 2})
    with TestClient(app) as client:
        assert client.post("/exports").status_code == 200
        assert client.post("/exports").status_code == 429
        app.dependency_overrides[require_actor] = lambda: SimpleNamespace(tenant="B")
        assert client.post("/exports").status_code == 200
        assert counts == {("A", "export"): 2, ("B", "export"): 1}
    resume = snippet(47)["resume"]
    retained = list(range(41, 46))
    assert resume(42, retained) == [43, 44, 45]
    assert resume(30, retained) == "snapshot"
    assert resume(45, retained) == []
    drain = snippet(48)["drain_budget"]
    assert drain(45, 5, 7, 3) == 30
    p99 = snippet(50)["p99_ms"]
    assert p99(list(range(1, 101))) == 99
    assert p99([10] * 9800 + [1000] * 200) == 1000


async def correlation():
    import contextvars
    records = []
    env = snippet(49, barrier=asyncio.Barrier(2), record=lambda label, value: records.append((label, value)))
    app = env["app"]
    captured = []

    class Probe:
        def __init__(self):
            self.var = contextvars.ContextVar("trace", default=None)

        def set(self, value):
            return self.var.set(value)

        def get(self):
            return self.var.get()

        def reset(self, token):
            self.var.reset(token)
            captured.append(self.get())

    env["rid"] = Probe()

    @app.get("/fail")
    async def fail():
        raise RuntimeError("synthetic")

    transport = ASGITransport(app=app, raise_app_exceptions=False)
    async with AsyncClient(transport=transport, base_url="http://test") as client:
        async with asyncio.timeout(3):
            responses = await asyncio.gather(*(client.get(f"/work/{n}", headers={"Authorization": f"private-{n}"}) for n in (1, 2)))
        ids = [response.headers["X-Request-ID"] for response in responses]
        assert len(set(ids)) == 2
        for n, ident in enumerate(ids, 1):
            assert [value for label, value in records if label == n] == [ident, ident]
        assert "private-" not in repr(records)
        assert (await client.get("/fail")).status_code == 500
        assert captured == [None, None, None]


if __name__ == "__main__":
    asyncio.run(progress(True))
    asyncio.run(progress(False))
    contracts()
    teardown()
    binding_and_policy()
    asyncio.run(task_order())
    errors_and_commit()
    asyncio.run(concurrency())
    routes_and_updates()
    asyncio.run(async_sessions())
    asyncio.run(csv_pages())
    routers()
    asyncio.run(eager_load())
    savepoints()
    lifecycle_and_schema()
    asyncio.run(admission())
    policies()
    asyncio.run(correlation())
    print("FastAPI ranks 1-50 passed")
