# Networking and HTTP · Deadlines and diagnosis

[Networking and HTTP interview index](<00 - Networking and HTTP Interview Index.md>)

[Rank 2 · NET-042](#net-042) · [Rank 12 · NET-043](#net-043) · [Rank 19 · NET-044](#net-044) · [Rank 25 · NET-045](#net-045) · [Rank 31 · NET-046](#net-046) · [Rank 39 · NET-047](#net-047) · [Rank 45 · NET-048](#net-048) · [Rank 49 · NET-049](#net-049) · [Rank 50 · NET-050](#net-050)

## NET-042

Service B is slow. How can A distinguish connection refusal, connect timeout, read timeout and an HTTP error?

*Rank 2 · Deadlines and diagnosis · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d identify the last stage A reached. A refused TCP connection usually means an active rejection, such as a reset from an endpoint with no listener. A connect timeout means the connection did not finish before its deadline. A read timeout means expected response data did not arrive in time. An HTTP error means a responding component sent an HTTP status. The immediate peer may be a proxy, so these observations alone cannot establish B’s final business state.

> [!example]- Reasoning and worked example
>
> A connects to a gateway in 15 ms and sends an order. At 800 ms A times out waiting for headers. The gateway’s upstream deadline is two seconds. B might still commit at 950 ms. Check A’s timings, the gateway trace and the order intent record before retrying. If the gateway returned 504 first, A would have an HTTP response to inspect.
>
> **The body is still being sent.** In a different run A spends 40 ms waiting for a slot and 15 ms connecting. A 200 ms send budget starts then. At 255 ms the client is still waiting to write the last bytes. The send budget is exhausted before A starts its response timer. Compare bytes handed to the transport with the gateway’s receipt and the order record. A local write timeout alone cannot tell you whether a retry is safe.

> [!question]- Interviewer follow-ups
>
> **Is a connection pool timeout a connect timeout?** A pool wait can expire before any network connection is attempted.
>
> **Does a read timeout always mean no bytes arrived?** Some clients enforce inactivity between reads, so a partially received body can also time out.
>
> **Can a refusal prove B is down?** It identifies rejection on the attempted path. Confirm which endpoint and port actually received the attempt.

> [!hint]- Quick revision
>
> Identify the phase, the peer and the last confirmed event before deciding whether to retry.
>
> **Search terms** · connection refused, connect timeout, read timeout, proxy
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9293.html)
>
> [Related question NET-016](<03 - Networking and HTTP HTTP semantics.md#net-016>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-043

A client gives checkout two seconds. How would you set pool, connection and response timeouts across downstream calls?

*Rank 12 · Deadlines and diagnosis · Design · Hard*

> [!success]- Interview answer
>
> I’d enforce one end-to-end deadline, reserve time for the response and pass the remaining budget into downstream work. Pool acquisition, DNS, connection setup, TLS and response handling can consume different portions. Check which phases each client timeout actually covers. Before a retry, subtract elapsed time and account for backoff and mandatory work still ahead. A per-read inactivity timer alone cannot enforce the overall deadline.

> [!example]- Reasoning and worked example
>
> From 2,000 ms reserve 200 for final handling. Allow 100 for pool wait, 300 for connection setup including resolution and TLS, 500 for inventory and 700 for payment. The worst-case sum is 1,800 ms, leaving 200 spare. A retry needing 100 ms backoff plus 300 ms of additional work cannot fit if all those allowances have been consumed.

> [!question]- Interviewer follow-ups
>
> **Should unused setup time be wasted on a reused connection?** Recompute remaining time, but keep the dependency’s own upper limit.
>
> **What if a response sends one byte every few seconds?** An inactivity timer may keep resetting. Enforce the overall deadline independently.
>
> **Does cancelling the payment call settle its outcome?** No. Reconcile using the original payment intent.

> [!hint]- Quick revision
>
> Reserve the response, count every wait and recompute remaining time before each call.
>
> **Search terms** · deadline, pool acquisition, connect timeout, read timeout
>
> [Reference](https://aws.amazon.com/builders-library/timeouts-retries-and-backoff-with-jitter/)
>
> [Related question NET-042](<06 - Networking and HTTP Deadlines and diagnosis.md#net-042>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-044

A client times out while creating an order. How do you design safe retries across a proxy and service?

*Rank 19 · Deadlines and diagnosis · Trace · Hard*

> [!success]- Interview answer
>
> I’d assign a stable purchase intent before the first POST and carry it unchanged through the proxy. The order service scopes the key to the caller and operation, atomically records the request and resulting order, and rejects changed parameters under the same key. Choose one layer to own bounded retries. If the first outcome remains uncertain, query the recorded intent and report pending instead of starting a new purchase.

> [!example]- Reasoning and worked example
>
> The client sends key K7. Orders commits order O42 at 900 ms. The proxy times out at 800 ms and the client receives 504. A retry using K7 finds O42 and returns its reference. If the proxy and client each attempt the call three times independently, one purchase can generate nine backend calls even when deduplication prevents duplicate orders.

> [!question]- Interviewer follow-ups
>
> **What if two calls arrive simultaneously?** Use a unique scoped claim and a defined in-progress response or bounded wait.
>
> **What if the client changes the basket?** Reject reuse of K7 for different purchase parameters and require a new authorized intent.
>
> **Does an order key automatically protect payment?** Payments needs a corresponding stable operation ID and its own reconciliation contract.

> [!hint]- Quick revision
>
> One purchase intent, one retry owner and one authoritative result.
>
> **Search terms** · POST retry, idempotency key, proxy timeout
>
> [Reference](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
>
> [Related question NET-015](<03 - Networking and HTTP HTTP semantics.md#net-015>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-045

A request takes three seconds but the handler logs only 40 milliseconds. Where did the rest go?

*Rank 25 · Deadlines and diagnosis · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d align the client’s request timeline with gateway and application traces using a correlation ID. Measure local queueing, DNS, connection setup, TLS, proxy waits, handler execution and response transfer. Establish where the handler timer starts and ends. It may exclude middleware, waiting for a worker and streaming the body. Only add nonoverlapping intervals on the critical path.

> [!example]- Reasoning and worked example
>
> One request spends 600 ms waiting for a client connection, 100 ms resolving DNS, 200 ms connecting and negotiating TLS, 1,500 ms in the proxy queue, 40 ms in the handler and 560 ms delivering the body. That totals three seconds. A faster handler could save at most 40 ms here. Investigate proxy capacity and client pool occupancy first.

> [!question]- Interviewer follow-ups
>
> **What if the first byte arrives quickly?** Compare first-byte and last-byte timing and inspect response size, buffering and client consumption.
>
> **Can I subtract log timestamps on different machines?** Clock skew can distort that result. Prefer local durations and correlated spans.
>
> **Why examine retries?** One user request can contain several upstream attempts while a single handler log shows only the successful attempt.

> [!hint]- Quick revision
>
> Draw one timeline and locate the missing interval before tuning code.
>
> **Search terms** · TTFB, queueing, request timeline, distributed tracing
>
> [Reference](https://opentelemetry.io/docs/concepts/signals/traces/)
>
> [Related question NET-043](<06 - Networking and HTTP Deadlines and diagnosis.md#net-043>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-046

What causes a connection reset or a broken pipe? Is either proof that the server never processed the request?

*Rank 31 · Deadlines and diagnosis · Diagnose · Medium*

> [!success]- Interview answer
>
> A connection reset means TCP reported an abrupt termination. A broken pipe commonly occurs when an application writes to a stream that can no longer accept data because the other end closed or the connection failed. The exact exception depends on the platform and when it observes the closure. Neither tells me whether the remote application committed an earlier request. I’d correlate the failed connection with the operation record.

> [!example]- Reasoning and worked example
>
> The client sends a complete order and the service commits it. Before the response arrives, an intermediary closes the connection. The client can see a reset while reading and the service can see a write error when sending the response. Look up the purchase intent before creating another order.

> [!question]- Interviewer follow-ups
>
> **Why can the first write appear to succeed?** The local kernel may accept bytes into its buffer before it learns of the failure.
>
> **Can a proxy generate the reset?** Yes. Identify which connection failed because a proxy can maintain independent upstream and downstream connections.
>
> **Would you retry a read?** A safe read can usually be retried within the remaining budget if the caller still needs it.

> [!hint]- Quick revision
>
> A socket error describes transport state. Reconcile business state separately.
>
> **Search terms** · RST, broken pipe, lost response, uncertain write
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9293.html)
>
> [Related question NET-042](<06 - Networking and HTTP Deadlines and diagnosis.md#net-042>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-047

When should a service return 429 versus 503? How should clients interpret Retry-After?

*Rank 39 · Deadlines and diagnosis · Design · Medium*

> [!success]- Interview answer
>
> I’d use 429 when a caller has exceeded a rate limit and 503 when the service is temporarily unable to handle the request, for example during overload. Retry-After gives a suggested wait as seconds or an HTTP date. I’d respect that delay, check whether replay is safe and stop if the deadline or retry budget cannot accommodate it.

> [!example]- Reasoning and worked example
>
> One tenant exhausts its quota and gets 429 with Retry-After of 10 seconds. With only two seconds left, return the limit to the caller. If all workers are saturated, shed work with 503 and let eligible background callers add jitter after the suggested wait.

> [!question]- Interviewer follow-ups
>
> **What if the header is missing?** Use capped exponential backoff with jitter for retryable work.
>
> **Does 503 prove a write failed?** A proxy may have lost the outcome. Check the operation identity.
>
> **How do you prevent a retry storm?** Limit attempts at one layer and cap aggregate retry traffic.

> [!hint]- Quick revision
>
> Identify who is limited, then check delay, deadline and replay safety.
>
> **Search terms** · 429 503 Retry-After rate limit overload
>
> [Reference](https://www.rfc-editor.org/rfc/rfc6585.html)
>
> [Related question NET-016](<03 - Networking and HTTP HTTP semantics.md#net-016>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-048

Estimate time to first byte for a cold HTTPS request given DNS, network round trips and server time. What changes on reuse?

*Rank 45 · Deadlines and diagnosis · Trace · Medium*

> [!success]- Interview answer
>
> I’d state my assumptions first. For a fresh TCP connection with a full TLS 1.3 handshake, no early data and a small request, budget one round trip for TCP, one for TLS and one for the request and first byte, plus DNS and server processing. On a usable warm connection I can usually skip DNS and both handshakes.

> [!example]- Reasoning and worked example
>
> With 20 ms DNS, 40 ms round-trip time and 35 ms server work, the estimate is 20 + 3 × 40 + 35 = 175 ms cold. Reuse costs about 40 + 35 = 75 ms. The 100 ms difference assumes identical routing, no queuing and no packet loss.

> [!question]- Interviewer follow-ups
>
> **Does this predict full download time?** The remaining bytes depend on throughput and flow control.
>
> **Is session resumption the same as reuse?** A resumed handshake still establishes a new connection.
>
> **What if the warm request takes 300 ms?** Inspect pool wait, stream limits and server timing before blaming the network.

> [!hint]- Quick revision
>
> Count serial round trips and add only work outside those trips.
>
> **Search terms** · TTFB DNS RTT TCP TLS 1.3 connection reuse
>
> [Reference](https://www.rfc-editor.org/rfc/rfc8446.html)
>
> [Related question NET-045](<06 - Networking and HTTP Deadlines and diagnosis.md#net-045>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-049

How would you investigate intermittent regional latency when global averages look healthy?

*Rank 49 · Deadlines and diagnosis · Evaluate · Hard*

> [!success]- Interview answer
>
> I’d segment user timing by region, provider, edge, IP family and connection reuse. Compare latency distributions and error rates for the same operation and time window, including failed attempts. Then split DNS, connect, TLS, first byte and body transfer. I’d run probes from the affected network and a healthy control to test the leading hypothesis.

> [!example]- Reasoning and worked example
>
> If 99% of requests take 100 ms and 1% take 2,100 ms, the mean is 120 ms. In the affected region only cold IPv6 attempts stall before IPv4 succeeds. Compare family-specific connects and edge routes, then verify a limited routing change against the control.

> [!question]- Interviewer follow-ups
>
> **Can I average regional p99s?** Merge compatible histograms or use raw samples to compute the combined percentile.
>
> **Why check sample counts?** Thin slices give unstable tail estimates.
>
> **What would disprove a routing issue?** Normal connect timings with elevated origin processing shift attention to the backend.

> [!hint]- Quick revision
>
> Slice by affected users, identify the slow phase and verify with a control.
>
> **Search terms** · regional latency percentiles DNS IPv6 edge TTFB
>
> [Reference](https://www.rfc-editor.org/rfc/rfc8305.html)
>
> [Related question NET-048](<06 - Networking and HTTP Deadlines and diagnosis.md#net-048>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-050

Design a resilient browser-to-checkout request path. How would you handle overload, timeouts and a lost payment response?

*Rank 50 · Deadlines and diagnosis · Design · Hard*

> [!success]- Interview answer
>
> I’d use HTTPS to a trusted edge, authenticate and authorize the cart, and recalculate the amount server-side. Give each checkout attempt a stable idempotency key bound to the caller and request. Admit only bounded work, propagate a deadline and persist the payment attempt before contacting the provider. If the response is lost, expose a pending state and reconcile against the provider’s operation identity.

> [!example]- Reasoning and worked example
>
> An order has a two-second deadline. After 300 ms of admission and validation, allocate 1,200 ms to payment and reserve 500 ms for recording and responding. The provider charges but the reply is lost. Return 202 with an authorized status URL if processing is durable. A retry with the same key finds that attempt. A reconciler confirms payment and records one transition to paid.

> [!question]- Interviewer follow-ups
>
> **What stops two simultaneous submits?** Atomically claim the scoped key and reject a different payload under it.
>
> **How do you shed load?** Rate-limit excess callers with 429 and reject general overload with 503 before starting new work.
>
> **What would you monitor?** Trace the order and provider reference, pending age, duplicates and deadline failures without logging payment details.

> [!hint]- Quick revision
>
> Bound admission, persist identity, treat timeout as unknown and reconcile.
>
> **Search terms** · checkout HTTPS overload idempotency timeout reconciliation
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9110.html)
>
> [Related question NET-044](<06 - Networking and HTTP Deadlines and diagnosis.md#net-044>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)
