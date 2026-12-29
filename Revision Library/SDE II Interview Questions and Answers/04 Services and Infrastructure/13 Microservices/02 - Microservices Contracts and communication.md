# Microservices · Contracts and communication

[Microservices interview index](<00 - Microservices Interview Index.md>)

[Rank 5 · MS-009](#ms-009) · [Rank 10 · MS-010](#ms-010) · [Rank 16 · MS-011](#ms-011) · [Rank 19 · MS-012](#ms-012) · [Rank 25 · MS-013](#ms-013) · [Rank 30 · MS-014](#ms-014) · [Rank 36 · MS-015](#ms-015) · [Rank 43 · MS-016](#ms-016)

## MS-009

When should one service call another synchronously and when should it publish an event?

*Rank 5 · Contracts and communication · Choose · Easy*

> [!success]- Interview answer
>
> I’d use a synchronous call when the caller needs an immediate decision to proceed and can afford the dependency’s latency and availability cost. Publish an event when a fact has already occurred and other services can react independently. For deferred work with a specific owner, a queued command may be clearer. I’d define exactly what success means to the customer and how unfinished work is tracked.

> [!example]- Reasoning and worked example
>
> Checkout needs a valid stock reservation before promising availability, so it can call Inventory with a short deadline. Once the order is confirmed, persist OrderConfirmed with the order change. Email and analytics can consume it independently. An email outage delays the receipt without reversing the purchase. A reservation timeout leaves the order pending until resolved.

> [!question]- Interviewer follow-ups
>
> **Can reservation be asynchronous?** Yes, if the product accepts a pending order and offers a later decision.
>
> **Why distinguish a command from an event?** ReserveStock asks a specific owner to act. StockReserved reports the outcome for interested consumers.
>
> **Does publishing guarantee the email arrived?** It confirms only the handoff covered by the publisher’s contract. Track delivery separately if required.

> [!hint]- Quick revision
>
> Call for a needed decision, command an owner to act, publish a fact for independent reactions.
>
> **Search terms** · synchronous communication, asynchronous event, command, durable handoff
>
> [Reference](https://microservices.io/patterns/communication-style/messaging.html)
>
> [Related question MS-018](<03 - Microservices Transactions and recovery.md#ms-018>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-010

Walk a mobile request through an API gateway to a healthy service instance during a rolling deployment.

*Rank 10 · Contracts and communication · Trace · Easy*

> [!success]- Interview answer
>
> The mobile client reaches a stable gateway endpoint. The gateway authenticates the request, applies routing and limits, removes caller-supplied identity headers and attaches verified identity context. Service discovery provides eligible endpoints and a load balancer selects a ready instance. The receiving service verifies the workload identity and authorizes the user’s action on the target object. During rollout, both versions must honor the live contract while old instances drain.

> [!example]- Reasoning and worked example
>
> An order-status request for O8 arrives while version two is starting. Until its dependencies are ready, requests stay on version one. Once ready, version two can receive traffic alongside version one. Both must understand the existing status fields. If version two returns an enum older mobile clients cannot parse, readiness alone will not prevent a customer failure.

> [!question]- Interviewer follow-ups
>
> **Must the gateway query a registry on every call?** No. A proxy or platform service can maintain an updated endpoint list.
>
> **What if a selected instance disappears?** Refresh routing and retry a safe read within its deadline. Reconcile uncertain writes separately.
>
> **How do you catch rollout incompatibility?** Exercise old clients against the new provider and compare failure rates by client and instance version.

> [!hint]- Quick revision
>
> Authenticate at entry, route to ready endpoints, authorize at the owner and test mixed versions.
>
> **Search terms** · API gateway, service discovery, load balancing, rolling release
>
> [Reference](https://microservices.io/patterns/apigateway.html)
>
> [Related question MS-009](<02 - Microservices Contracts and communication.md#ms-009>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-011

Why use Kafka for checkout audit records instead of REST, a background thread or an audit table?

*Rank 16 · Contracts and communication · Choose · Medium*

> [!success]- Interview answer
>
> I’d first ask what evidence must survive a checkout crash. If each committed order needs a durable audit record, insert that record in the same local transaction. A background thread can lose work on process exit. A synchronous REST call adds a dependency and leaves a gap between two commits. Kafka is useful when several consumers need independent processing and replay. I’d publish from a durable outbox and define retention and access for the actual audit archive.

> [!example]- Reasoning and worked example
>
> Checkout commits order O8, its audit entry and outbox event E7. The process exits before responding. The audit entry survives and the relay can publish E7 after restart. Risk monitoring and analytics consume independently. If only one internal report needs the record, querying the audit table may meet the requirement with less infrastructure.

> [!question]- Interviewer follow-ups
>
> **Does Kafka retention alone guarantee an adequate audit trail?** Define retention, integrity, access and recovery requirements separately. Records may expire.
>
> **What about a rejected attempt?** A row inside a rolled-back transaction will disappear. Record rejected attempts through a separate durable path when required.
>
> **Can the consumer see duplicates?** Yes. Preserve the event ID so a replay does not count the same event twice.

> [!hint]- Quick revision
>
> Capture durably at the source. Add a stream for independent delivery and replay.
>
> **Search terms** · Kafka versus REST, audit table, durable handoff, outbox
>
> [Reference](https://microservices.io/patterns/data/transactional-outbox.html)
>
> [Related question MS-019](<03 - Microservices Transactions and recovery.md#ms-019>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-012

An API field must change meaning while old consumers remain live. How would you evolve the contract?

*Rank 19 · Contracts and communication · Design · Medium*

> [!success]- Interview answer
>
> I’d treat a change in meaning as a breaking change even when the JSON type stays the same. Add a clearly named field or versioned operation, define precedence and make consumers tolerate mixed deployments. Deploy a compatible provider first, migrate clients and measure adoption. Retire the old contract only after outstanding consumers, queued work and rollback versions no longer depend on it.

> [!example]- Reasoning and worked example
>
> An existing amount field means whole dollars. The new API needs cents. For USD 25 expose the old amount as 25 and amountMinor as 2500 with currency USD. A legacy client cannot represent USD 25.75 exactly. Keep fractional purchases off that path or require an upgraded client instead of silently rounding.

> [!question]- Interviewer follow-ups
>
> **Can I rename a field in place?** Old readers may treat the missing field as zero or fail. Introduce the replacement alongside it where possible.
>
> **What if old clients reject extra fields?** Use a separate version or negotiated response and test the actual client decoder.
>
> **How do you know it is safe to remove the old field?** Use version telemetry, consumer verification and explicit retirement of supported older clients.

> [!hint]- Quick revision
>
> Preserve units and meaning, test mixed versions and retire only with consumer evidence.
>
> **Search terms** · backward compatibility, contract evolution, API versioning
>
> [Reference](https://martinfowler.com/bliki/ParallelChange.html)
>
> [Related question MS-043](<06 - Microservices Delivery and diagnosis.md#ms-043>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-013

How do service discovery, client-side load balancing and a gateway differ? What if an instance disappears?

*Rank 25 · Contracts and communication · Compare · Easy*

> [!success]- Interview answer
>
> Discovery answers which endpoints currently serve a logical name. A client-side load balancer selects one of those endpoints for a request. A gateway exposes an entry point and handles routing and shared edge concerns. The gateway may itself use discovery and load balancing. Because endpoint updates take time, a selected instance can disappear between discovery and use. I’d bound connection attempts and choose recovery according to the operation.

> [!example]- Reasoning and worked example
>
> Orders resolves Inventory to instances A and B. A starts draining while Orders still has both cached. A read of stock availability fails to connect to A. Within the deadline, choose B and refresh endpoint state. If a reservation request was already transmitted before the connection broke, resolve the existing reservation intent before attempting a new one.

> [!question]- Interviewer follow-ups
>
> **Is client-side balancing mandatory?** A proxy or platform load balancer can select the backend instead.
>
> **Why can a healthy endpoint still fail?** Health information is a recent observation. A process or network path can fail after the probe.
>
> **What if discovery is temporarily unavailable?** Use a bounded last-known-good set when permitted, observe actual failures and avoid unbounded refresh retries.

> [!hint]- Quick revision
>
> Resolve candidates, choose a target, route the call and recover according to its effect.
>
> **Search terms** · service registry, endpoint discovery, load balancing, gateway
>
> [Reference](https://microservices.io/patterns/client-side-discovery.html)
>
> **After your attempt** · [Predict what the replacement replica needs](<../../../Cloud Infrastructure and Platform Engineering/03 Infrastructure Networking/03.03 - Cloud Infrastructure and Platform Engineering - Proxies and Connection Pools.md#move-a-session-between-replicas>) · [AI 1.20](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#backend>)
>
> [Related question MS-010](<02 - Microservices Contracts and communication.md#ms-010>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-014

The gateway authenticates the user. Why should the downstream service still authorize the request?

*Rank 30 · Contracts and communication · Design · Medium*

> [!success]- Interview answer
>
> Authentication establishes the caller’s identity. Authorization decides whether that caller may perform this action on this resource now. The gateway can reject invalid credentials and enforce broad routes. The owning service knows the order’s tenant, customer and lifecycle state. It should verify the calling workload and trusted user context, then enforce those rules before reading or modifying the order.

> [!example]- Reasoning and worked example
>
> A signed-in customer from tenant A requests order 42 belonging to B. The route is valid, but Orders searches only within the verified caller’s allowed scope and returns no protected details. If the same customer requests their own dispatched order, reading may be allowed while cancellation is denied by the state rule.

> [!question]- Interviewer follow-ups
>
> **Why not trust a user ID header?** Accept identity only from a verified boundary that prevents caller-supplied identity from being mistaken for trusted context.
>
> **Does a workload identity prove user access?** It identifies the calling service. Delegated user permissions still need evaluation.
>
> **What happens if authorization cannot be established?** Withhold the protected operation and report a safe failure without exposing the resource.

> [!hint]- Quick revision
>
> Verify who is calling, on whose behalf, for which object and action.
>
> **Search terms** · service identity, object authorization, tenant isolation
>
> [Reference](https://cheatsheetseries.owasp.org/cheatsheets/Microservices_Security_Cheat_Sheet.html)
>
> [Related question MS-010](<02 - Microservices Contracts and communication.md#ms-010>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-015

One checkout makes 80 downstream item calls. How would you remove the fan-out without creating a new bottleneck?

*Rank 36 · Contracts and communication · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d trace the 80 calls and group requests by owning service and operation. Deduplicate repeated read keys, provide a bounded batch interface and join the results by identifier. Limit both batch size and concurrent batches. The receiving service should fetch records in sets and return item-level outcomes. A batch endpoint that simply makes 80 serial calls internally moves the bottleneck.

> [!example]- Reasoning and worked example
>
> An 80-line cart contains 60 distinct product IDs. With a maximum of 20 IDs per catalog lookup, three requests fetch the descriptions. Map each result back to its cart lines. A missing product should be flagged specifically. Before reserving stock, aggregate requested quantities per SKU so duplicate cart lines still consume the correct number of units.

> [!question]- Interviewer follow-ups
>
> **Why not use one unbounded batch?** Large payloads increase memory, timeout risk and the cost of retrying failures.
>
> **Can we cache descriptions?** Yes, within freshness requirements. Revalidate authoritative prices and availability before commitment.
>
> **How would you test the change?** Measure downstream query count, p95 latency, payload size and correctness on duplicates and partial errors.

> [!hint]- Quick revision
>
> Deduplicate reads, batch by owner, preserve quantities and expose partial failures.
>
> **Search terms** · fan-out, batching, N plus one, bounded concurrency
>
> [Reference](https://microservices.io/patterns/data/api-composition.html)
>
> [Related question MS-038](<05 - Microservices Queries and consistency.md#ms-038>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-016

When would you choose REST, gRPC or a queued command for an internal service boundary?

*Rank 43 · Contracts and communication · Compare · Medium*

> [!success]- Interview answer
>
> I’d start with when the caller needs an answer. A resource-oriented HTTP API is convenient for broad interoperability and standard tooling. gRPC suits typed internal contracts, generated clients and streaming where the platform supports it. A queued command fits work that may finish later and needs durable buffering. The caller then needs an operation ID, a status path and an explicit failure contract.

> [!example]- Reasoning and worked example
>
> A merchant portal reads an order through an HTTP resource. A checkout service can use a typed gRPC call for a time-bounded inventory decision. Invoice generation can consume a queued command after confirmation. If the queue accepts the job, the portal should say invoice requested until the file is available.

> [!question]- Interviewer follow-ups
>
> **Does gRPC remove network failures?** No. Define deadlines and handle unknown outcomes for writes.
>
> **Can an HTTP endpoint start asynchronous work?** Yes. It can acknowledge durable acceptance and return a status reference.
>
> **What would justify switching transports?** Benchmark representative payloads, latency, client support and operating cost before changing the boundary.

> [!hint]- Quick revision
>
> Choose response timing first, then contract style, compatibility and recovery.
>
> **Search terms** · REST, gRPC, queued command, service contract
>
> [Reference](https://grpc.io/docs/what-is-grpc/core-concepts/)
>
> [Related question MS-009](<02 - Microservices Contracts and communication.md#ms-009>) · [Return to ranked index](<00 - Microservices Interview Index.md>)
