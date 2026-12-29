# FastAPI · ASGI and execution

[FastAPI interview index](<00 - FastAPI Interview Index.md>)

[Rank 1 · FASTAPI-001](#fastapi-001) · [Rank 2 · FASTAPI-002](#fastapi-002) · [Rank 6 · FASTAPI-003](#fastapi-003) · [Rank 15 · FASTAPI-004](#fastapi-004) · [Rank 24 · FASTAPI-005](#fastapi-005) · [Rank 41 · FASTAPI-006](#fastapi-006)

## FASTAPI-001

One slow partner request freezes unrelated endpoints on a single Uvicorn worker. How can an async handler cause this and how would you prove the fix?

*Rank 1 · ASGI and execution · Debug · Hard*

> [!success]- Interview answer
>
> An async handler runs on the event loop. A synchronous network call inside it keeps that loop occupied until the call returns. Other ready tasks on that worker cannot resume. I’d prefer an async client with a timeout, or isolate a blocking SDK in a bounded thread pool. I’d verify progress on a second route while the partner is still waiting.

> [!example]- Reasoning and worked example
>
> ~~~python
> @app.get("/quote")
> async def quote():
>     return await partner.fetch()
>
> @app.get("/health")
> async def health():
>     return {"ok": True}
> ~~~
>
> Start a quote and wait for the fake partner to confirm that it reached an asynchronous event. Send a health request to the same worker before releasing the quote. Health completes while the quote is still pending. For the comparison, use a short, bounded synchronous wait in the quote handler. Health cannot run on that loop until the wait returns. Compare event-loop lag, health p95 and partner timeouts at the same concurrency.

> [!question]- Interviewer follow-ups
>
> **Does awaiting an async wrapper fix a blocking SDK?** Only if the wrapper actually yields control during the wait.
>
> **Why might adding workers appear to fix it?** Another process can answer health until all its peers are blocked too.
>
> **What if offloaded calls also pile up?** Bound concurrency and queue time, set an SDK timeout and reject excess work before it consumes the whole pool.

> [!hint]- Quick revision
>
> While the slow call waits, ask what else can run on that same loop.
>
> **Search terms** · async def, event loop, blocking I/O, Uvicorn
>
> [Reference](https://fastapi.tiangolo.com/async/)
>
> [Related question FASTAPI-002](<01 - FastAPI ASGI and execution.md#fastapi-002>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-002

What do FastAPI, Starlette, Pydantic and Uvicorn each do when a JSON request arrives? How does ASGI differ from WSGI?

*Rank 2 · ASGI and execution · Trace · Easy*

> [!success]- Interview answer
>
> Uvicorn is the server that translates network activity into ASGI calls. FastAPI builds on Starlette’s routing and middleware, uses Pydantic for typed data and resolves the endpoint’s dependencies. The response goes back through ASGI to the server. WSGI uses a synchronous callable returning an iterable for HTTP. ASGI uses an asynchronous callable with an event interface that can also represent WebSockets.

> [!example]- Reasoning and worked example
>
> ~~~python
> from fastapi import FastAPI
> from pydantic import BaseModel
>
> app = FastAPI()
>
> class Item(BaseModel):
>     quantity: int
>
> @app.post("/items")
> async def create(item: Item):
>     return {"twice": item.quantity * 2}
> ~~~
>
> For a JSON quantity of 3, the server supplies a scope containing the method and path. The app reads body messages through receive. After route selection and parsing, validation supplies an Item to create. The app serializes the result and sends http.response.start with status 200 followed by body bytes representing twice equal to 6. With quantity missing, validation produces 422 before create runs.

> [!question]- Interviewer follow-ups
>
> **Does Uvicorn enforce the Item schema?** No. The application validates the request after the server has handled the transport.
>
> **Can WSGI handle concurrent HTTP requests?** Yes, for example with multiple threads or processes. The application interface remains synchronous.
>
> **Does ASGI guarantee nonblocking code?** No. An async application can still block the loop with synchronous work.

> [!hint]- Quick revision
>
> Server translates transport, framework routes, model validates, endpoint computes and ASGI sends.
>
> **Search terms** · ASGI, WSGI, Starlette, Uvicorn, Pydantic
>
> [Reference](https://fastapi.tiangolo.com/deployment/manually/)
>
> [Related question FASTAPI-001](<01 - FastAPI ASGI and execution.md#fastapi-001>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-003

When should a path operation or dependency use def instead of async def? What happens to a synchronous helper called directly inside async code?

*Rank 6 · ASGI and execution · Choose · Easy*

> [!success]- Interview answer
>
> I use async def for a handler that awaits nonblocking I/O. If most of the work is a blocking library call, a normal def route lets FastAPI run it in a worker thread. The same dispatch rule applies to ordinary dependencies FastAPI invokes. A synchronous function I call myself runs right on the calling thread.

> [!example]- Reasoning and worked example
>
> ~~~python
> from threading import get_ident
> from fastapi import Depends, FastAPI
> from fastapi.concurrency import run_in_threadpool
>
> app = FastAPI()
>
> def helper():
>     return get_ident()
>
> @app.get("/where")
> async def where(worker: int = Depends(helper)):
>     return {"loop": get_ident(), "direct": helper(),
>             "dependency": worker, "offloaded": await run_in_threadpool(helper)}
> ~~~
>
> On one event loop, loop and direct match. Both dependency and offloaded differ from loop. The two worker IDs may be identical because threads can be reused. Now replace helper with a 300 ms blocking SDK call. Only the direct invocation holds the event loop for that interval. For the mixed handler keep the awaitable parts async and offload the blocking segment.

> [!question]- Interviewer follow-ups
>
> **Should every tiny helper be offloaded?** No. A trivial transformation usually costs less than dispatching it.
>
> **What if the thread pool is saturated?** New work can queue. Monitor wait time and bound demand for the slow operation.
>
> **Will cancelling the await stop the SDK call?** A running thread may continue. Set a timeout in the SDK itself.

> [!hint]- Quick revision
>
> Who calls the function determines where synchronous code runs.
>
> **Search terms** · def, async def, worker thread, run_in_threadpool
>
> [Reference](https://fastapi.tiangolo.com/async/)
>
> [Related question FASTAPI-001](<01 - FastAPI ASGI and execution.md#fastapi-001>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-004

An endpoint combines prices and stock from two APIs. How would you run calls concurrently while bounding latency and handling partial failure?

*Rank 15 · ASGI and execution · Design · Hard*

> [!success]- Interview answer
>
> If both calls are independent and both results are required, I’d use a task group under one timeout. A failing child cancels the sibling and the group waits for cleanup. If stock is optional, handle only known stock failures inside that child and return an explicit unknown state. A timeout is not evidence of zero stock.

> [!example]- Reasoning and worked example
>
> ~~~python
> import asyncio
>
> async def offer(sku):
>     async with asyncio.timeout(0.5):
>         async with asyncio.TaskGroup() as group:
>             price = group.create_task(get_price(sku))
>             stock = group.create_task(get_stock(sku))
>     return {"price": price.result(), "stock": stock.result()}
> ~~~
>
> With Python 3.11 or later and cooperative clients, 120 ms and 200 ms calls can overlap to take about 200 ms plus overhead. If stock stalls past 500 ms, the timeout cancels the work and surfaces TimeoutError outside the context after cleanup. A child failure instead can surface as an ExceptionGroup. Translate expected upstream errors at the API boundary and let cancellation propagate.

> [!question]- Interviewer follow-ups
>
> **Why not plain gather?** By default gather propagates the first error without automatically cancelling all remaining work.
>
> **Can deadlines guarantee a hard stop?** Cancellation depends on cooperative code and cleanup can take time. Configure transport timeouts too.
>
> **What changes for a list of 500 SKUs?** Bound fan-out with a worker limit or batching and protect downstream capacity across requests.

> [!hint]- Quick revision
>
> State whether both results are required, then choose failure and cancellation semantics.
>
> **Search terms** · TaskGroup, timeout, gather, concurrency, cancellation
>
> [Reference](https://docs.python.org/3/library/asyncio-task.html)
>
> [Related question FASTAPI-001](<01 - FastAPI ASGI and execution.md#fastapi-001>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-005

A CPU-heavy report still hurts latency after converting the handler to async def. Would threads, processes or a job worker help?

*Rank 24 · ASGI and execution · Debug · Medium*

> [!success]- Interview answer
>
> Async scheduling helps while code waits cooperatively. A long Python computation still occupies the event loop until it yields. For CPU-heavy Python under the usual GIL I’d consider a bounded process pool for short computations or a durable job worker for lengthy reports. First profile whether Python code, native libraries or I/O dominates.

> [!example]- Reasoning and worked example
>
> ~~~python
> async def compute(pool, rows):
>     loop = asyncio.get_running_loop()
>     return await loop.run_in_executor(pool, calculate, rows)
> ~~~
>
> Assume calculate is a module-level function and pool is a process pool created once per worker. A two-second calculation called directly can stall health requests for nearly two seconds. Offload it and compare health latency, queue time and total report duration with the same inputs. Copying large rows into a child can dominate the cost. For long jobs send a protected dataset reference and persist a job status.

> [!question]- Interviewer follow-ups
>
> **When can threads help CPU work?** Native code that releases the GIL may run in parallel. Measure it with the real library.
>
> **Why avoid creating a process pool per request?** Process startup and multiplied memory costs can overwhelm the host under bursts.
>
> **Does cancelling the await kill the computation?** A running process task can continue. Use bounded admission and explicit cancellation support for long jobs.

> [!hint]- Quick revision
>
> Profile first. Separate event-loop responsiveness from total CPU throughput.
>
> **Search terms** · CPU bound, process pool, GIL, run_in_executor
>
> [Reference](https://docs.python.org/3/library/asyncio-eventloop.html)
>
> [Related question FASTAPI-003](<01 - FastAPI ASGI and execution.md#fastapi-003>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-006

Many synchronous dependencies wait for worker threads even though CPU usage is low. Why can async endpoints also slow down?

*Rank 41 · ASGI and execution · Diagnose · Hard*

> [!success]- Interview answer
>
> An async endpoint can still depend on synchronous functions that FastAPI schedules through AnyIO’s worker limiter. When slow synchronous operations occupy the available tokens, other calls wait for admission even while the event loop is responsive and CPU usage is low.

> [!example]- Reasoning and worked example
>
> ~~~python
> import anyio
>
> async def capacity():
>     limiter = anyio.to_thread.current_default_thread_limiter()
>     stats = limiter.statistics()
>     return stats.borrowed_tokens, stats.total_tokens, stats.tasks_waiting
> ~~~
>
> In an isolated test reduce capacity to one. Hold a synchronous dependency on a threading event. A second call requiring that dependency queues, while an async-only probe can read one borrowed token, one total token and a waiting task. Release the event and verify both calls finish. Restore the limit in finally. In production correlate queue time with downstream waits before tuning capacity.

> [!question]- Interviewer follow-ups
>
> **Why can synchronous file or background work matter?** Other components can share the same worker capacity.
>
> **Would more tokens fix a database bottleneck?** They may just move the queue to the pool. Measure the scarce resource first.
>
> **What if the async probe also stalls?** Investigate event-loop blocking or CPU starvation in addition to worker saturation.

> [!hint]- Quick revision
>
> An async route can still queue at a sync dependency. Compare loop lag with admission delay.
>
> **Search terms** · AnyIO, capacity limiter, thread starvation, sync dependency
>
> [Reference](https://anyio.readthedocs.io/en/stable/threads.html)
>
> [Related question FASTAPI-046](<08 - FastAPI Operations and deployment.md#fastapi-046>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)
