# Networking and HTTP · Connections and proxies

[Networking and HTTP interview index](<00 - Networking and HTTP Interview Index.md>)

[Rank 8 · NET-025](#net-025) · [Rank 11 · NET-026](#net-026) · [Rank 16 · NET-027](#net-027) · [Rank 22 · NET-028](#net-028) · [Rank 28 · NET-029](#net-029) · [Rank 33 · NET-030](#net-030) · [Rank 38 · NET-031](#net-031) · [Rank 43 · NET-032](#net-032) · [Rank 48 · NET-033](#net-033)

## NET-025

How do HTTP/1.1, HTTP/2 and HTTP/3 handle concurrent requests and packet loss?

*Rank 8 · Connections and proxies · Compare · Hard*

> [!success]- Interview answer
>
> HTTP/1.1 supports persistent connections, but pipelined responses must remain ordered, so clients often use several connections for concurrency. HTTP/2 interleaves frames for independent streams on one TCP connection. A missing TCP segment can delay delivery to every stream behind the gap. HTTP/3 maps requests onto QUIC streams. Loss affecting one stream need not delay delivery of unrelated stream data, although streams still share network capacity.

> [!example]- Reasoning and worked example
>
> A large image and a small price lookup run concurrently. With HTTP/2, a missing TCP segment carrying image bytes can hold up later price bytes already at the receiver. With HTTP/3, complete price-stream data can be delivered while the image stream awaits retransmission, assuming its own dependencies are ready.

> [!question]- Interviewer follow-ups
>
> **Does HTTP/3 eliminate every kind of blocking?** No. Shared congestion control, application dependencies and header decoding dependencies can still cause delays.
>
> **Why not open a connection per resource?** Each connection adds setup, state and competition for network resources.
>
> **Can HTTP/2 responses finish out of request order?** Yes. Stream identifiers let clients associate interleaved frames with the correct response.

> [!hint]- Quick revision
>
> HTTP/1.1 orders pipelined replies. HTTP/2 multiplexes over TCP. HTTP/3 uses QUIC streams.
>
> **Search terms** · head-of-line blocking, multiplexing, QUIC
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9114.html)
>
> [Related question NET-007](<02 - Networking and HTTP Transport and TLS.md#net-007>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-026

What does a reverse proxy do? Compare it with a forward proxy, a load balancer and an API gateway.

*Rank 11 · Connections and proxies · Explain · Easy*

> [!success]- Interview answer
>
> A forward proxy acts on behalf of clients making outbound requests. A reverse proxy receives requests on behalf of backend services and forwards them to an upstream. Load balancing is the job of choosing among eligible targets. An API gateway commonly adds routing policies, authentication and quotas to a reverse proxy. One component can perform several of these jobs, so I’d draw the actual connections before diagnosing a failure.

> [!example]- Reasoning and worked example
>
> A company laptop uses a corporate forward proxy to reach a shop. The shop’s gateway routes /orders to the order service and selects instance B from three healthy instances. The laptop connects through the corporate proxy, while B receives a connection from infrastructure on the shop’s side. Their connection times and error logs describe different hops.

> [!question]- Interviewer follow-ups
>
> **Does a load balancer have to understand URLs?** A transport-layer balancer can distribute connections without parsing HTTP paths.
>
> **Can a reverse proxy serve a response without calling the app?** Yes, for example on a valid cache hit or a rejected request.
>
> **How should B interpret a forwarded client address?** Use only data established by trusted intermediaries under the deployment’s forwarding policy.

> [!hint]- Quick revision
>
> Identify whose side each proxy represents, who chooses the backend and where policy runs.
>
> **Search terms** · forward proxy, reverse proxy, gateway, load balancer
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9110.html)
>
> [Related question NET-016](<03 - Networking and HTTP HTTP semantics.md#net-016>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-027

Why does connection pooling reduce latency, and why can a large pool make a service slower?

*Rank 16 · Connections and proxies · Diagnose · Medium*

> [!success]- Interview answer
>
> A connection pool lets requests reuse established connections, avoiding repeated setup and often a TCP and TLS handshake. It also controls how much work can reach a dependency at once. A bigger pool may reduce local waiting while pushing too many concurrent requests into the backend. I’d measure acquisition delay, connection reuse, active streams and upstream saturation together before changing the limit.

> [!example]- Reasoning and worked example
>
> Twenty instances each allow 50 HTTP/1.1 connections to the same service. That permits 1,000 concurrent requests if each connection carries one active request. If the service sustains 300, making every pool larger can make queueing worse. Test a fleet-wide limit with headroom and observe completed requests per second and p95 latency.

> [!question]- Interviewer follow-ups
>
> **Does a connection cap control HTTP/2 concurrency directly?** Multiple streams share a connection. Limit outstanding work as well as sockets.
>
> **What if callers never consume response bodies?** A connection may remain unavailable or need closing. Consume or close bodies according to the client contract.
>
> **What does a long acquisition wait prove?** Demand exceeds available pool capacity at that moment. Check slow responses and leaks before adding more connections.

> [!hint]- Quick revision
>
> Reuse saves setup. Pool limits shape concurrency. Measure the downstream result.
>
> **Search terms** · keep-alive, pool saturation, connection reuse
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9112.html)
>
> [Related question NET-043](<06 - Networking and HTTP Deadlines and diagnosis.md#net-043>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-028

Where is TLS terminated when a request crosses a CDN and a gateway? Which identity does the backend see?

*Rank 22 · Connections and proxies · Trace · Medium*

> [!success]- Interview answer
>
> I’d draw the actual TLS endpoints. If the CDN terminates browser TLS, it authenticates to the browser and can inspect the HTTP request. It may then open a separate protected connection to a gateway, which can terminate TLS again. The backend sees its immediate network peer and any verified identity on that hop. The original user’s identity must travel through a trusted application mechanism.

> [!example]- Reasoning and worked example
>
> A browser connects to the CDN for shop.example.com. The CDN validates the gateway’s origin certificate. The gateway connects to Orders using mutual TLS. Orders can authenticate the gateway’s workload certificate, but it still needs verified user context to authorize order 42. A client-supplied account header alone does not establish ownership.

> [!question]- Interviewer follow-ups
>
> **What if the CDN is doing TLS passthrough?** The terminating server presents its certificate directly across that connection and the forwarding layer cannot ordinarily inspect HTTP content.
>
> **Does HTTPS at the public edge prove the origin link is encrypted?** No. Inspect transport and certificate verification on each hop.
>
> **Why record a request ID?** It helps correlate separate connections without treating the network peer as the original user.

> [!hint]- Quick revision
>
> Draw each TLS session and identify the peer, plaintext boundary and delegated caller.
>
> **Search terms** · TLS termination, CDN, mutual TLS, identity propagation
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9525.html)
>
> [Related question NET-026](<04 - Networking and HTTP Connections and proxies.md#net-026>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-029

How would you choose between polling, long polling, server-sent events and WebSockets for live updates?

*Rank 28 · Connections and proxies · Choose · Medium*

> [!success]- Interview answer
>
> I’d choose based on update frequency, direction and how quickly users need changes. Polling is simple when delay is acceptable. Long polling holds a request until an update or timeout and then reconnects. Server-sent events provide a persistent server-to-browser text stream with browser reconnection support. WebSockets suit frequent two-way messages. For either persistent option, define reconnect behavior, capacity limits and how clients recover missed updates.

> [!example]- Reasoning and worked example
>
> A monthly report page can poll every 30 seconds. An export progress page can stream status through EventSource while a cancel button uses a normal HTTP request. A collaborative editor with continuous cursor and text updates in both directions may justify WebSockets. After a disconnect, use a sequence number or fetch a fresh snapshot.

> [!question]- Interviewer follow-ups
>
> **How expensive is polling for 12,000 open tabs every 30 seconds?** About 400 requests per second on average. Stagger polling to reduce bursts.
>
> **Does EventSource guarantee replay?** It can send the last event ID on reconnect. The server needs retained history and resume logic.
>
> **What breaks long polling behind a proxy?** A shorter intermediary idle timeout may close the request before the application responds.
>
> **Follow one idle timer.** The proxy closes a stream after 30 seconds without visible bytes on the monitored hop. The application sends a heartbeat every 15 seconds, but a buffer holds the bytes for 40 seconds. The connection can close before the first flush. Verify heartbeat arrival on that hop, then disconnect after event 42. Expect replay from 43 if retained, otherwise request a fresh snapshot.

> [!hint]- Quick revision
>
> Match direction and acceptable delay, then plan for disconnects and slow readers.
>
> **Search terms** · polling, long polling, SSE, WebSocket
>
> [Reference](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events)
>
> [Related question NET-043](<06 - Networking and HTTP Deadlines and diagnosis.md#net-043>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-030

A pooled connection fails on the first request after an idle period. Why does the next request succeed?

*Rank 33 · Connections and proxies · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d suspect a mismatch in idle lifetimes. A client pool can retain a socket after an intermediary has discarded its connection state. The next checkout of that socket discovers closure during a read or write. A following request may open a fresh connection and succeed. Compare connection age, idle duration, reuse and close reasons across every hop before adjusting pool settings.

> [!example]- Reasoning and worked example
>
> A proxy retires connections after 60 idle seconds while a client keeps them for 120. At second 75 a request reuses the old socket and fails. The replacement connects successfully. Test with requests immediately below and above 60 seconds and compare with reuse disabled. Retire idle connections earlier with a margin and monitor new connection rates.

> [!question]- Interviewer follow-ups
>
> **Why can validation before use still miss it?** The peer can close after validation and before the request.
>
> **Should we disable pooling entirely?** That can isolate the cause during diagnosis but increases handshakes and resource use in steady traffic.
>
> **What if the failed request was a POST?** Establish whether the operation ran or use its duplicate-safe retry contract before replay.

> [!hint]- Quick revision
>
> Match idle timeouts across hops, correlate failures with reuse and preserve retry safety.
>
> **Search terms** · stale socket, keep-alive, idle eviction, pool lifetime
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9112.html)
>
> [Related question NET-027](<04 - Networking and HTTP Connections and proxies.md#net-027>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-031

How does HTTP/2 multiplexing work? Why can one large stream still affect other requests?

*Rank 38 · Connections and proxies · Explain · Medium*

> [!success]- Interview answer
>
> HTTP/2 splits messages into frames tagged with stream IDs. Frames for independent requests can interleave on one TCP connection. Each stream has a flow-control window for DATA, and all streams share a connection window. They also share bandwidth and TCP’s ordered delivery. A slow stream can therefore hurt others even though responses may finish out of order.

> [!example]- Reasoning and worked example
>
> A download consumes the last 16 KiB of connection credit. A small search response has stream credit but its DATA waits for connection credit. If credit is available yet TCP is missing an earlier segment, later bytes still wait for retransmission.

> [!question]- Interviewer follow-ups
>
> **Does a blocked stream always stop others?** Other streams can progress if connection credit and transport capacity remain.
>
> **What would you capture?** Window updates, stream scheduling, queued bytes and retransmissions.
>
> **Would HTTP/3 fix this?** Independent transport streams reduce cross-stream loss blocking while still sharing congestion limits.

> [!hint]- Quick revision
>
> Separate stream credit, connection credit and TCP delivery.
>
> **Search terms** · HTTP2 multiplexing DATA WINDOW_UPDATE head of line
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9113.html)
>
> [Related question NET-011](<02 - Networking and HTTP Transport and TLS.md#net-011>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-032

How would you drain long-lived connections during a rolling deployment without dropping active requests?

*Rank 43 · Connections and proxies · Design · Hard*

> [!success]- Interview answer
>
> I’d bring replacement capacity online, mark the old instance unready and allow routing changes to propagate. Existing connections may still carry new work. I’d signal shutdown at the protocol layer, finish accepted requests within a grace period, then close remaining connections. I’d track in-flight work and forced disconnects so the rollout can pause if draining fails.

> [!example]- Reasoning and worked example
>
> For a 60-second shutdown budget, reserve 10 seconds for routing, 45 for draining and five for cleanup. Advertise close on HTTP/1.1 responses. For HTTP/2 use graceful GOAWAY and a final last-stream ID. A long-lived event feed can reconnect to a replacement using its last event ID.

> [!question]- Interviewer follow-ups
>
> **Why isn’t readiness enough?** Existing pools may bypass new routing decisions.
>
> **Which streams may be retried elsewhere?** The peer guarantees it did not process streams above the final GOAWAY last-stream ID. For streams at or below that ID, use normal retry rules because the outcome can be uncertain.
>
> **What if an accepted payment outlives the grace period?** Recover from durable operation state and reconcile before another attempt.

> [!hint]- Quick revision
>
> Withdraw routing, signal peers, drain accepted work, bound cleanup.
>
> **Search terms** · rolling deployment graceful shutdown GOAWAY readiness
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9113.html)
>
> [Related question NET-030](<04 - Networking and HTTP Connections and proxies.md#net-030>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-033

A streaming API emits events immediately but clients see them in bursts. How do you locate buffering?

*Rank 48 · Connections and proxies · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d timestamp event creation, application writes, flushes, proxy forwarding and client parsing. Then I’d compare a direct origin stream with the public route using a client that displays bytes as they arrive. A successful write may only mean a local buffer accepted the bytes. I’d change one layer at a time and measure event lag again.

> [!example]- Reasoning and worked example
>
> The origin emits one complete SSE event each second. A direct client sees that cadence, but the proxy route delivers ten together. Disable response buffering for that route in a test and compare again. If batching persists, isolate compression and inspect the browser parser.

> [!question]- Interviewer follow-ups
>
> **Why check blank lines?** SSE dispatches an event on a blank line, so a missing separator delays delivery.
>
> **Will a heartbeat fix buffering?** It can prevent idle timeout if forwarded but cannot guarantee immediate flushing.
>
> **Why avoid flushing every byte?** Excess writes and small packets cost CPU and bandwidth.

> [!hint]- Quick revision
>
> Find the first hop where regular events become bursts.
>
> **Search terms** · SSE buffering compression flush proxy event latency
>
> [Reference](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events/Using_server-sent_events)
>
> [Related question NET-029](<04 - Networking and HTTP Connections and proxies.md#net-029>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)
