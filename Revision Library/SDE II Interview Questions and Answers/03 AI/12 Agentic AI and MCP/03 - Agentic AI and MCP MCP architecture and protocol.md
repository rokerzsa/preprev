# Agentic AI and MCP · MCP architecture and protocol

[Agentic AI and MCP interview index](<00 - Agentic AI and MCP Interview Index.md>)

[Rank 3 · AGENT-017](#agent-017) · [Rank 5 · AGENT-018](#agent-018) · [Rank 9 · AGENT-019](#agent-019) · [Rank 13 · AGENT-020](#agent-020) · [Rank 17 · AGENT-021](#agent-021) · [Rank 21 · AGENT-022](#agent-022) · [Rank 25 · AGENT-023](#agent-023) · [Rank 31 · AGENT-024](#agent-024) · [Rank 32 · AGENT-025](#agent-025) · [Rank 38 · AGENT-026](#agent-026) · [Rank 44 · AGENT-027](#agent-027)

## AGENT-017

What is the Model Context Protocol? Trace the host, client and server when an assistant reads a ticket.

*Rank 3 · MCP architecture and protocol · Explain · Easy*

> [!success]- Interview answer
>
> The Model Context Protocol is a standard way for an AI application to interact with servers offering tools, resources or prompts. The host is the application coordinating the model, permissions and user experience. It manages a client for each server connection. The client handles protocol messages. The server exposes capabilities and can translate requests into calls to an existing backend. The ticket service still enforces its access rules.

> [!example]- Reasoning and worked example
>
> A support desktop is the host. Its ticket client discovers a get_ticket tool on the ticket server. After the model proposes ticket 42 and the host allows the read, the client sends a tools/call request. The server checks access through the ticket service and returns permitted fields. The host chooses which fields enter the model context.

> [!question]- Interviewer follow-ups
>
> **Is the server the model?** A server can simply wrap a ticket API without running a model.
>
> **Does discovery authorize a call?** Discovery describes available functionality. Execution still needs an access decision.
>
> **Can the host connect to two systems?** Yes. Separate clients can maintain independent connections to ticket and inventory servers.

> [!hint]- Quick revision
>
> Host coordinates, client speaks MCP, server exposes capabilities, backend enforces access.
>
> **Search terms** · MCP host, client, server, tools/call
>
> [Reference](https://modelcontextprotocol.io/specification/2025-11-25/architecture)
>
> [Related question AGENT-018](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-018>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-018

When would you integrate a service directly through its API and when would you use MCP?

*Rank 5 · MCP architecture and protocol · Choose · Medium*

> [!success]- Interview answer
>
> For a single application with one stable operation, I’d often use the service’s typed API client directly. It gives me the exact contract and fewer components to operate. MCP becomes useful when several compatible hosts need to discover and use the same capabilities. An MCP server can wrap that API and centralize translation. I’d weigh reuse against additional version negotiation, deployment, tracing and permission management.

> [!example]- Reasoning and worked example
>
> A checkout service fetching a fixed order status can call the order API directly. If a support desktop and a developer assistant both need a restricted order lookup, a shared MCP server can expose just that operation. Both paths still reach the same authorized order service. Measure the extra latency and failure modes of the adapter.

> [!question]- Interviewer follow-ups
>
> **Does MCP replace the existing API?** The server can call the existing API and expose a narrower surface.
>
> **What if a host lacks the required feature?** Detect capability support and choose an explicit supported path or explain the limitation.
>
> **Should every backend endpoint become a tool?** Expose only operations needed for the task, with precise contracts and permissions.

> [!hint]- Quick revision
>
> Direct integration fits a stable caller. MCP offers reusable discovery and invocation across hosts.
>
> **Search terms** · MCP adapter, direct API, integration trade-offs
>
> [Reference](https://modelcontextprotocol.io/specification/2025-11-25/architecture)
>
> [Related question AGENT-017](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-017>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-019

How do MCP tools, resources and prompts differ? Give one ticketing example of each.

*Rank 9 · MCP architecture and protocol · Compare · Easy*

> [!success]- Interview answer
>
> In MCP a tool is a callable operation with an argument contract. A resource is addressable content the application can read into context. A prompt is a reusable template that can produce messages from parameters. The usual interaction patterns are model-selected tools, application-managed resources and user-selected prompts. The host still controls what it exposes, and the server enforces access.

> [!example]- Reasoning and worked example
>
> A support user selects a draft-reply prompt for ticket 42. The host reads a permitted policy resource by URI. The model proposes a get_ticket tool call to check the current status. The resulting draft can quote the policy and the observed status. Sending that draft would be a separate action.
>
> For this fictional server the `get_ticket` input schema is `{"type":"object","properties":{"id":{"type":"integer"}},"required":["id"],"additionalProperties":false}`. The call supplies `{"id":42}`. The policy resource is `policy://support/returns/v7`. The prompt template reads “Draft a reply for ticket {id} using the authorized policy and verified status.” Substitute 42 only after checking scope. None of the three grants permission to send.

> [!question]- Interviewer follow-ups
>
> **Must a tool modify data?** No. A tool can perform a read such as a parameterized search.
>
> **Does fetching a prompt execute it?** Fetching supplies messages. The host decides how to use them.
>
> **Does knowing a resource URI grant access?** No. The server must check whether the caller can read it.

> [!hint]- Quick revision
>
> Call a tool, read a resource, retrieve a prompt template.
>
> **Search terms** · tools/call, resources/read, prompts/get, MCP primitives
>
> [Reference](https://modelcontextprotocol.io/specification/2025-11-25/server/prompts)
>
> [Related question AGENT-017](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-017>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-020

Walk through MCP initialization, tool discovery and a call. What happens if the peer lacks a required capability?

*Rank 13 · MCP architecture and protocol · Trace · Medium*

> [!success]- Interview answer
>
> The client starts with initialize, proposing a protocol version and describing its capabilities and identity. The server returns a version, its capabilities and server information. The client checks compatibility and sends notifications/initialized. If the server advertises tools, the client can request tools/list, follow any continuation cursor and inspect the input schemas. For an allowed operation it sends tools/call with the tool name and arguments and handles the correlated result.

> [!example]- Reasoning and worked example
>
> Client request 1 proposes revision 2025-11-25. The server accepts it and advertises tools. After the initialized notification, request 2 lists get_ticket. Request 3 calls it with ticket ID 42. If the server had advertised only resources, skip tool discovery and report the missing capability unless an approved resource read satisfies the request.

> [!question]- Interviewer follow-ups
>
> **What if the server proposes a different version?** Continue only if the client supports it. Otherwise disconnect and report incompatibility.
>
> **Does the initialized notification need a response?** No. JSON-RPC notifications have no request ID or response.
>
> **Does supporting tools mean get_ticket exists?** No. Inspect the actual catalog for this connection and access context.

> [!hint]- Quick revision
>
> Initialize, check version and capabilities, notify readiness, discover, then invoke.
>
> **Search terms** · MCP lifecycle, initialize, tools/list, tools/call
>
> [Reference](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle)
>
> [Related question AGENT-017](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-017>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-021

How does MCP relate to model function calling? Can either be used without the other?

*Rank 17 · MCP architecture and protocol · Compare · Easy*

> [!success]- Interview answer
>
> Function calling is the model-facing mechanism for proposing a structured operation. MCP standardizes how an application discovers and interacts with capabilities on a server. A host can adapt an MCP tool schema into the model provider’s function format, receive a proposal and dispatch it through an MCP client. The application can also execute local functions directly, and an MCP client can operate without a model.

> [!example]- Reasoning and worked example
>
> A desktop app discovers get_ticket through tools/list and exposes it to a model as lookup_support_ticket. When the model proposes that alias, the host resolves the server binding, checks permissions and sends tools/call for get_ticket. A separate UI button could trigger the same authorized call without asking a model to choose it.

> [!question]- Interviewer follow-ups
>
> **Must the two call IDs match?** No. Preserve a mapping between the provider call and the JSON-RPC request for correct result routing.
>
> **What if the provider accepts a smaller schema subset?** Adapt the description and validate against the original contract before dispatch.
>
> **Who controls tool availability?** The server exposes capabilities and the host chooses the allowed subset presented to the model.

> [!hint]- Quick revision
>
> Model functions propose actions. MCP connects applications to servers. The host maps the two.
>
> **Search terms** · function calling, MCP client, schema adapter, call correlation
>
> [Reference](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)
>
> [Related question AGENT-017](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-017>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-022

How do you distinguish an MCP protocol error from a tool that ran and reported a business failure?

*Rank 21 · MCP architecture and protocol · Diagnose · Medium*

> [!success]- Interview answer
>
> Inspect the JSON-RPC envelope first. A top-level error describes a failure handling the protocol request, such as an unknown tool. A recognized tool can report a failed operation through a result with isError set to true and explanatory content. A transport timeout is a third case because we may lack a response altogether. I’d choose recovery based on that distinction and the service’s actual effect.

> [!example]- Reasoning and worked example
>
> A host calls refund_v1 after the server removes it. An unknown-tool error suggests refreshing the catalog and checking compatibility. A supported refund tool instead returns isError with an explanation that the amount exceeds the remaining balance. Correct the proposal or explain the rejection. Retrying unchanged cannot fix that rule.

> [!question]- Interviewer follow-ups
>
> **Can HTTP success accompany a failed tool?** Yes. Inspect the JSON-RPC response and tool result separately.
>
> **Does isError prove no side effects occurred?** No. Reconcile partial operations using the service contract.
>
> **Can a successful result mean pending?** Yes. A successful job submission can still require a later status check.

> [!hint]- Quick revision
>
> Check transport, protocol envelope, tool result and business completion in order.
>
> **Search terms** · JSON-RPC error, isError, tools/call, execution failure
>
> [Reference](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)
>
> [Related question AGENT-035](<05 - Agentic AI and MCP Memory and recovery.md#agent-035>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-023

When would you use standard input and output versus Streamable HTTP for an MCP server?

*Rank 25 · MCP architecture and protocol · Compare · Medium*

> [!success]- Interview answer
>
> I’d use stdio for a local integration where the client launches a server subprocess. The client writes newline-delimited JSON-RPC messages to the process’s standard input and reads replies from standard output. Streamable HTTP suits an independently deployed server serving multiple clients. It uses an MCP endpoint with HTTP POST and supports server-sent events for streaming. Hosting remotely adds network, identity and connection-management responsibilities.

> [!example]- Reasoning and worked example
>
> A local ticket adapter writes a startup banner to stdout. The client expects a protocol message and fails to parse the banner. Move diagnostics to stderr. For a shared hosted adapter, send client messages by POST and handle either a JSON response or an event stream for requests according to the transport contract.

> [!question]- Interviewer follow-ups
>
> **Does every HTTP server have to open a standalone event stream?** No. A server can reject the optional GET stream with HTTP 405.
>
> **Can the client assume a dropped connection cancelled a write?** No. Reconcile its operation status separately.
>
> **What changes when deploying remotely?** Authenticate callers, protect transport, validate request origins and isolate sessions across clients.

> [!hint]- Quick revision
>
> Local subprocess uses protocol-only stdout. Remote HTTP supports JSON and event streams.
>
> **Search terms** · stdio, Streamable HTTP, SSE, JSON-RPC framing
>
> [Reference](https://modelcontextprotocol.io/specification/2025-11-25/basic/transports)
>
> [Related question AGENT-020](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-020>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-024

Two MCP servers advertise a tool with the same name. How should a host dispatch a call?

*Rank 31 · MCP architecture and protocol · Design · Medium*

> [!success]- Interview answer
>
> I’d identify a tool by the host’s trusted server binding and the server-local tool name. Give the model distinct aliases and precise descriptions. Keep the mapping inside the host with its approved schema and policy. When a proposal arrives, resolve that binding, validate arguments and permissions, and send the original local name over the correct client connection. Reject ambiguous or stale aliases.

> [!example]- Reasoning and worked example
>
> Both CRM and issue tracking expose search. The host maps crm_search to the CRM client and issues_search to the issue client. A request for issue 42 must reach the latter with local name search. If the issue service disconnects, the host reports unavailability. It must never silently send issue data to CRM.

> [!question]- Interviewer follow-ups
>
> **Can the server’s display name be the whole identity?** Two servers can supply the same label. Use a host-controlled connection identity.
>
> **What if argument schemas match?** Equal structure says nothing about destination, permissions or side effects.
>
> **How would you test routing?** Use two fake clients with distinct records and assert the selected client is the only one called.

> [!hint]- Quick revision
>
> Bind alias to trusted connection, local name, schema and policy.
>
> **Search terms** · MCP namespacing, tool collisions, dispatch
>
> [Reference](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)
>
> [Related question AGENT-021](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-021>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-025

A server adds a tool during a session. How should the client refresh its catalog and handle pagination?

*Rank 32 · MCP architecture and protocol · Trace · Medium*

> [!success]- Interview answer
>
> I’d check whether the server advertises tools.listChanged. When notifications/tools/list_changed arrives, refresh the permitted catalog with tools/list. Pass each returned nextCursor back as the next request’s cursor until pagination ends. Build the replacement separately, verify the definitions and expose only approved tools. If discovery is incomplete, avoid treating a partial page as the entire catalog.

> [!example]- Reasoning and worked example
>
> The first response contains get_ticket and cursor C1. The second contains close_ticket and no continuation. The host sees both definitions, but a read-only user still gets only get_ticket. If a change arrives halfway through the refresh, mark the snapshot dirty and run a bounded fresh enumeration before relying on it.

> [!question]- Interviewer follow-ups
>
> **Can I increment the cursor myself?** Treat it as opaque and use the server-provided value.
>
> **What if the notification capability is absent?** Refresh explicitly at appropriate boundaries such as reconnect or a known catalog change.
>
> **What if a cursor repeats?** Detect the cycle, bound the work and report incomplete discovery.

> [!hint]- Quick revision
>
> Check notification support, enumerate all pages and apply host policy before publishing.
>
> **Search terms** · tools/list, nextCursor, listChanged, catalog refresh
>
> [Reference](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)
>
> [Related question AGENT-024](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-024>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-026

What are sampling and elicitation in MCP? Who controls model access and user interaction?

*Rank 38 · MCP architecture and protocol · Explain · Medium*

> [!success]- Interview answer
>
> Sampling lets an MCP server request model generation through a supporting client. The client controls model access, applicable review and what context is shared. Elicitation lets a server ask the client to collect information from a user. The client mediates that interaction and can return a decline or cancellation. Both depend on advertised client capabilities and should be used within the originating request’s scope.

> [!example]- Reasoning and worked example
>
> During a ticket review the server requests a short summary via sampling/createMessage. The host presents the proposed request for user approval, limits the shared text to allowed fields and selects the model. If the ticket lacks a delivery region, elicitation/create can request that field from the user. A declined request leaves the region unknown. A refund still requires its own authorization.

> [!question]- Interviewer follow-ups
>
> **Does the server need the model provider’s API key?** Client-mediated sampling lets the client retain control of its model credentials.
>
> **Can a form ask for passwords?** Form elicitation must exclude sensitive credentials. Use a suitable secure external flow when required and supported.
>
> **What if sampling is unavailable?** Offer a deterministic result or report the unavailable feature instead of assuming model access.

> [!hint]- Quick revision
>
> Sampling requests generation. Elicitation requests user input. The client mediates both.
>
> **Search terms** · sampling/createMessage, elicitation/create, client capabilities
>
> [Reference](https://modelcontextprotocol.io/specification/2025-11-25/client/elicitation)
>
> [Related question AGENT-020](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-020>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-027

How would you expose a collection of documents through MCP resource templates and keep the displayed content current?

*Rank 44 · MCP architecture and protocol · Trace · Medium*

> [!success]- Interview answer
>
> I’d expose a URI template describing how an authorized client can address a document. The client discovers templates with resources/templates/list, resolves an appropriate URI and requests resources/read. If the server advertises subscription support, the client may subscribe to a specific URI. On an update notification it can reread the resource under current permissions. Catalog changes and content changes need separate handling.

> [!example]- Reasoning and worked example
>
> An application displays handbook section 42 through a stable URI such as handbook://sections/42. After resources/subscribe, a notifications/resources/updated event identifies that URI. Mark the old view stale, read again and update the displayed revision. If access is now denied, clear the protected view instead of retaining the old text.

> [!question]- Interviewer follow-ups
>
> **Does a template enumerate every valid document?** No. It describes an addressing pattern. Existence and permission are checked during access.
>
> **What if only list changes are supported?** Refresh discovery on notifications/resources/list_changed and independently refresh content when needed.
>
> **What happens after reconnect?** Reestablish supported subscriptions and reread important resources to cover missed changes.

> [!hint]- Quick revision
>
> Discover the template, read a URI, subscribe when supported and recheck on update.
>
> **Search terms** · resource template, resources/read, subscription, invalidation
>
> [Reference](https://modelcontextprotocol.io/specification/2025-11-25/server/resources)
>
> [Related question AGENT-019](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-019>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)
