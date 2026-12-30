# FastAPI · Background work and streaming

[FastAPI interview index](<00 - FastAPI Interview Index.md>)

[Rank 11 · FASTAPI-040](#fastapi-040) · [Rank 25 · FASTAPI-041](#fastapi-041) · [Rank 33 · FASTAPI-042](#fastapi-042) · [Rank 40 · FASTAPI-043](#fastapi-043) · [Rank 47 · FASTAPI-044](#fastapi-044)

## FASTAPI-040

An API returns 202 and schedules an email with BackgroundTasks. What happens if the worker exits and when would you use a durable queue?

*Rank 11 · Background work and streaming · Choose · Medium*

> [!success]- Interview answer
>
> BackgroundTasks attaches work to the response. The application runs it in the same process after sending the response body. A 202 means accepted for processing. If the process dies before the task completes, FastAPI has no persistent record from which to recover. For required email I’d persist the intent before acknowledging it.

> [!example]- Reasoning and worked example
>
> ~~~python
> from fastapi import BackgroundTasks
>
> @app.post("/receipts/{order_id}", status_code=202)
> async def receipt(order_id: int, tasks: BackgroundTasks):
>     tasks.add_task(send_receipt, order_id)
>     return {"order_id": order_id}
> ~~~
>
> Record the final ASGI body message and the start of send_receipt for order 42. The application sends the final HTTP response body to the ASGI server before `send_receipt` starts. A crash between the two can lose the email. For a receipt tied to a purchase, insert an outbox record with the order transaction. A worker retries pending entries and uses an event ID to deduplicate provider requests where supported.
>
> **Schedule the same receipt nightly.** The customer opts into a nightly receipt summary for order 42 at 21:00 UTC. Monday’s worker loses the acknowledgement. Tuesday’s run is due. Are these two sends or three?
>
> **Identify each occurrence.** Store one occurrence per tenant, schedule and planned UTC instant. Both Monday attempts refer to Monday’s occurrence. Reconcile an uncertain send under that identity before retrying. Tuesday has a new occurrence. There are two intended sends. After an outage, check the agreed catch-up policy and reserve capacity for urgent confirmations ahead of summaries.

> [!question]- Interviewer follow-ups
>
> **Why might TestClient appear to wait for the task?** It waits for the application call to finish, which includes background execution. Observe ASGI messages to prove ordering.
>
> **Can a task failure turn the sent 202 into a 500?** No. Track the task outcome separately and expose status if promised.
>
> **Should a task reuse the request session?** Pass a stable ID and let the task obtain its own resources.

> [!hint]- Quick revision
>
> Response sent and task completed are separate events. Persist critical intent before acceptance.
>
> **Search terms** · BackgroundTasks, 202, outbox, durable delivery
>
> [Reference](https://fastapi.tiangolo.com/tutorial/background-tasks/)
>
> **After your attempt** · [Trace a crash between booking and publication](<../../../Design Pattern and System Design/04 System Design Basics/04.09 - Design Pattern and System Design - Queues and Reliable Delivery.md#commit-the-event-with-the-booking>) · [AI 1.10](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#backend>)
>
> [Related question FASTAPI-022](<04 - FastAPI Dependencies and lifecycle.md#fastapi-022>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-041

How would you stream a large CSV without buffering it all or keeping a database session open after disconnect?

*Rank 25 · Background work and streaming · Trace · Hard*

> [!success]- Interview answer
>
> I’d stream encoded CSV chunks from an async iterator and fetch rows in bounded pages. With a stable ordering key I can finish each database read before yielding that page. A slow client then holds the current page in memory without tying up a database connection between sends.

> [!example]- Reasoning and worked example
>
> ~~~python
> import csv
> import io
> from fastapi import Depends
> from fastapi.responses import StreamingResponse
>
> async def chunks(actor):
>     last = 0
>     yield b"id,name\r\n"
>     while True:
>         async with sessions() as db:
>             rows = await page(db, tenant=actor.tenant, customer=actor.customer,
>                               after=last, limit=100)
>         if not rows:
>             return
>         buf = io.StringIO(newline="")
>         csv.writer(buf).writerows(rows)
>         last = rows[-1][0]
>         yield buf.getvalue().encode("utf-8")
>
> @app.get("/export")
> async def export(actor=Depends(require_export_actor)):
>     return StreamingResponse(chunks(actor), media_type="text/csv")
> ~~~
>
> Assume the dependency authorizes export and each page queries the actor’s tenant and customer, ordered by positive ID. With 205 rows expect pages of 100, 100 and 5, followed by an empty lookup. A name containing a comma is quoted by csv.writer. Close the iterator after the first data chunk and verify no session remains open. If cancellation arrives during a read, the session context must unwind. Bound row widths too because a row count alone cannot cap bytes.

> [!question]- Interviewer follow-ups
>
> **Do these pages guarantee a consistent snapshot?** No. Concurrent writes may change later pages. Use a stable export snapshot when exact consistency matters.
>
> **What if the third page fails?** The response may already have started. Record the failure and let the client detect an incomplete export or download a completed artifact.
>
> **Why test with a real streaming client too?** An in-process transport can buffer the body and hide backpressure or disconnect behavior.

> [!hint]- Quick revision
>
> Fetch a bounded page, release its session, encode and yield. Verify cancellation separately.
>
> **Search terms** · StreamingResponse, CSV, pagination, disconnect, cleanup
>
> [Reference](https://fastapi.tiangolo.com/advanced/custom-response/)
>
> [Related question FASTAPI-022](<04 - FastAPI Dependencies and lifecycle.md#fastapi-022>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-042

Design a WebSocket endpoint for room updates. Where do you authorize membership, handle disconnects and coordinate multiple workers?

*Rank 33 · Background work and streaming · Design · Hard*

> [!success]- Interview answer
>
> I’d authenticate the connection and verify room membership before accepting it. Keep a bounded local registry of sockets, remove each socket on disconnect and route room events between workers through shared messaging. A process-local set only reaches sockets owned by that process.

> [!example]- Reasoning and worked example
>
> ~~~python
> from fastapi import WebSocket, WebSocketDisconnect
>
> LIMIT = 100  # per worker, one event loop
> reserved: set[WebSocket] = set()
> rooms: dict[str, set[WebSocket]] = {}
>
> @app.websocket("/rooms/{room}")
> async def join(ws: WebSocket, room: str):
>     if not await permitted(ws, room):
>         await ws.close(code=1008)
>         return
>     if len(reserved) >= LIMIT:
>         await ws.close(code=1013)
>         return
>     reserved.add(ws)  # no await between capacity check and reservation
>     try:
>         await ws.accept()
>         members = rooms.setdefault(room, set())
>         members.add(ws)
>         while True:
>             await ws.send_text(await ws.receive_text())
>     except WebSocketDisconnect:
>         pass
>     finally:
>         reserved.discard(ws)
>         members = rooms.get(room)
>         if members is not None:
>             members.discard(ws)
>             if not members:
>                 rooms.pop(room, None)
> ~~~
>
> This local echo isolates admission and cleanup. Reject a caller outside room blue, then let a member connect, echo a message and disconnect. The empty room should disappear. With LIMIT set to one, hold one socket open and verify a second is rejected before acceptance. A failed handshake must also release its reservation. For actual updates, publish authorized room events to a shared channel. Each worker forwards to its local members through bounded per-client queues. A full queue needs an explicit drop, resync or disconnect policy.

> [!question]- Interviewer follow-ups
>
> **Does closing before accept guarantee the browser sees code 1008?** No. The server can reject the handshake as HTTP 403 before a WebSocket exists.
>
> **What if membership is revoked mid-session?** Invalidate the subscription and check permissions again before sensitive operations.
>
> **Will broker pub/sub recover missed messages automatically?** Only with appropriate retention and replay support. Use event IDs and a snapshot fallback.

> [!hint]- Quick revision
>
> Authorize admission, track local sockets, coordinate worker fan-out and clean up in finally.
>
> **Search terms** · WebSocket, disconnect, room membership, fan-out
>
> [Reference](https://fastapi.tiangolo.com/advanced/websockets/)
>
> [Related question FASTAPI-040](<07 - FastAPI Background work and streaming.md#fastapi-040>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-043

Two background tasks were added to a response. The first raises and the second never runs. How would you design failure reporting and retries?

*Rank 40 · Background work and streaming · Debug · Medium*

> [!success]- Interview answer
>
> Tasks attached to one response normally execute sequentially. If the first raises, later tasks can be skipped even though the client already received success. I’d distinguish independent actions from a required workflow, persist critical work and track each action’s attempt and outcome separately.

> [!example]- Reasoning and worked example
>
> ~~~python
> from fastapi import BackgroundTasks
>
> @app.post("/complete", status_code=202)
> async def complete(tasks: BackgroundTasks):
>     tasks.add_task(send_email, 7)
>     tasks.add_task(update_search, 7)
>     return {"accepted": True}
> ~~~
>
> Let send_email record its start and raise. Observe a sent 202, one email attempt and no search update. If both actions matter, store two durable work records with the business change. A search worker can then finish while the mail worker retries transient errors with a bounded policy. Deduplicate on operation and order because a provider may have accepted the email before a timeout.

> [!question]- Interviewer follow-ups
>
> **Would swapping the task order fix it?** It only changes which action can be skipped.
>
> **Can optional tasks be isolated locally?** Catch and report expected failures within each optional task. A process exit still loses unfinished work.
>
> **What if search must run after email succeeds?** Model that dependency explicitly and release the second job only after durable confirmation.

> [!hint]- Quick revision
>
> Separate sent response, task start and task completion. Test failure of the first task.
>
> **Search terms** · BackgroundTasks, task ordering, retries, partial failure
>
> [Reference](https://starlette.dev/background/)
>
> [Related question FASTAPI-040](<07 - FastAPI Background work and streaming.md#fastapi-040>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)

## FASTAPI-044

When would you choose server-sent events, WebSockets or ordinary polling for job progress? How do clients recover missed updates?

*Rank 47 · Background work and streaming · Compare · Medium*

> [!success]- Interview answer
>
> For occasional changes I’d poll a status resource. For frequent server-to-browser updates I’d consider server-sent events. WebSockets fit bidirectional interaction. In each case durable job state is the recovery source. A persistent connection does not by itself guarantee that every update reaches the client.

> [!example]- Reasoning and worked example
>
> ~~~python
> def resume(last_seen, retained):
>     if not retained or last_seen < retained[0] - 1 or last_seen > retained[-1]:
>         return "snapshot"
>     return [seq for seq in retained if seq > last_seen]
> ~~~
>
> Assume consecutive increasing event IDs for one job. With events 41–45 retained, a reconnect after 42 replays 43–45. A client last seen at 30 needs a snapshot with a current cursor. SSE can supply Last-Event-ID on reconnection. For WebSockets define a resume message. Recheck job access before returning either the snapshot or events.

> [!question]- Interviewer follow-ups
>
> **What if updates arrive during the snapshot read?** Include a consistent high-water mark and resume from it while retaining intervening events.
>
> **How should slow clients be handled?** Bound queues and coalesce progress updates when intermediate percentages have no business value.
>
> **When is polling cheaper?** For sparse activity and tolerant freshness targets, conditional requests with backoff can simplify operations.

> [!hint]- Quick revision
>
> Match direction and freshness, then design replay beyond the connection lifetime.
>
> **Search terms** · SSE, WebSocket, polling, Last-Event-ID, replay
>
> [Reference](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events)
>
> **After your attempt** · [Move a connected client to a different replica](<../../../Cloud Infrastructure and Platform Engineering/03 Infrastructure Networking/03.03 - Cloud Infrastructure and Platform Engineering - Proxies and Connection Pools.md#move-a-session-between-replicas>) · [AI 1.15](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#backend>)
>
> [Related question FASTAPI-042](<07 - FastAPI Background work and streaming.md#fastapi-042>) · [Return to ranked index](<00 - FastAPI Interview Index.md>)
