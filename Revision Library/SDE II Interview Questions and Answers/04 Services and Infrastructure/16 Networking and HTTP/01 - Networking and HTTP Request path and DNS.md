# Networking and HTTP · Request path and DNS

[Networking and HTTP interview index](<00 - Networking and HTTP Interview Index.md>)

[Rank 1 · NET-001](#net-001) · [Rank 7 · NET-002](#net-002) · [Rank 18 · NET-003](#net-003) · [Rank 29 · NET-004](#net-004) · [Rank 36 · NET-005](#net-005) · [Rank 42 · NET-006](#net-006)

## NET-001

What happens after you enter an HTTPS URL in a browser? Trace a cold visit and a repeat visit.

*Rank 1 · Request path and DNS · Trace · Easy*

> [!success]- Interview answer
>
> For a cold HTTPS visit over HTTP/2, the browser parses the URL and resolves the hostname to an address. It establishes a TCP connection, negotiates TLS, checks the server identity and agrees on HTTP/2 through ALPN. It sends the request and receives status, headers and body. As HTML arrives, the browser can parse it, discover scripts and styles, build the page and paint. A repeat visit can reuse cached data or a live connection.

> [!example]- Reasoning and worked example
>
> Opening a shop page retrieves HTML and discovers a versioned stylesheet. On refresh the HTML may need validation, while a fresh stylesheet can come from the browser cache. If the existing connection is usable, the browser can send the validation request without another TCP or TLS handshake. A 304 lets it reuse the stored representation.

> [!question]- Interviewer follow-ups
>
> **Does DNS always contact an authoritative server?** A browser, system or recursive resolver cache may already have a usable answer.
>
> **What changes for HTTP/3?** It uses QUIC over UDP with integrated TLS negotiation instead of a separate TCP handshake.
>
> **Does receiving the first byte mean the page is visible?** Rendering may still wait for styles, processing or other resources.

> [!hint]- Quick revision
>
> Trace the cold path, then remove only the steps saved by caching or reuse.
>
> **Search terms** · URL, DNS, TCP, TLS, HTTP, rendering
>
> **After your attempt** · [Trace the request through the edge and origin](<../../../Design Pattern and System Design/04 System Design Basics/04.02 - Design Pattern and System Design - Request Lifecycle and HTTP.md#follow-one-request>)
>
> **After your attempt** · [Trace the request through the edge and origin](<../../../Design Pattern and System Design/04 System Design Basics/04.02 - Design Pattern and System Design - Request Lifecycle and HTTP.md#follow-one-request>)
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9113.html)
>
> [Related question NET-007](<02 - Networking and HTTP Transport and TLS.md#net-007>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-002

How does DNS turn a hostname into an address? Who caches the result and what does TTL control?

*Rank 7 · Request path and DNS · Explain · Easy*

> [!success]- Interview answer
>
> The client asks a resolver for address records for the hostname. A browser or operating system may already have a usable answer. Otherwise a recursive resolver checks its cache and, on a cold lookup, follows delegations from a root server to the top-level domain and then the authoritative servers for the relevant zone. It returns the address records, following aliases as necessary. TTL limits how long DNS data can ordinarily be reused from cache.

> [!example]- Reasoning and worked example
>
> For shop.example.com, the resolver can learn which servers handle com, then which handle example.com, then request the shop address. Suppose it caches a record with a 300-second TTL. A query 120 seconds later can receive the cached answer with roughly 180 seconds remaining. Cached delegations may avoid repeating the whole walk.

> [!question]- Interviewer follow-ups
>
> **Does DNS choose an HTTP port from the URL path?** Ordinary A and AAAA answers supply addresses. The URL scheme or explicit port determines the usual connection port.
>
> **What if an alias points outside the zone?** Resolve the target through its own authority and cache each record according to its lifetime.
>
> **Does TTL expiration close established connections?** No. A live connection can keep using its existing endpoint.

> [!hint]- Quick revision
>
> Resolve the hostname, follow delegations and distinguish DNS cache lifetime from connection lifetime.
>
> **Search terms** · recursive resolver, authoritative DNS, delegation, TTL
>
> [Reference](https://www.rfc-editor.org/rfc/rfc1034.html)
>
> [Related question NET-001](<01 - Networking and HTTP Request path and DNS.md#net-001>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-003

A DNS record changed but some users still hit the old server. What would you inspect before changing TTL again?

*Rank 18 · Request path and DNS · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d compare the authoritative answer with what affected clients actually resolve, including both address families and any aliases. Then check whether the client performed a new lookup at all. Recursive resolvers, application caches and connection pools can keep old routes in use for different reasons. A TTL reduction today cannot shorten a previously cached answer whose original lifetime has not elapsed.

> [!example]- Reasoning and worked example
>
> At 09:00 a resolver caches the old address for 3,600 seconds. At 09:10 the operator changes the address and lowers the TTL to 60 seconds. The old cached answer can ordinarily last another 50 minutes. A browser with an open HTTP/2 connection may keep reaching the previous endpoint even after a new lookup would give the new address.

> [!question]- Interviewer follow-ups
>
> **How would you prepare the next move?** Lower the TTL early enough for old entries to age out and keep the old endpoint serving or draining during migration.
>
> **Why check IPv6 separately?** An updated A record can coexist with a stale AAAA record, producing different behavior by client network.
>
> **How can you tell reuse from stale DNS?** Correlate resolver activity, connection creation time and the actual remote address.

> [!hint]- Quick revision
>
> Check authoritative data, cached answers and existing sockets as separate layers.
>
> **Search terms** · DNS cutover, TTL, persistent connection
>
> [Reference](https://www.rfc-editor.org/rfc/rfc1034.html)
>
> [Related question NET-002](<01 - Networking and HTTP Request path and DNS.md#net-002>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-004

What distinguishes an IP address, a port, a socket and a connection? How can many clients share server port 443?

*Rank 29 · Request path and DNS · Explain · Easy*

> [!success]- Interview answer
>
> An IP address identifies a network destination for routing. A port identifies a transport endpoint within a protocol. A socket is an operating-system object used by an application to communicate. A listening TCP socket accepts connections, each represented by a connected socket. For a fixed transport protocol, local address and port together with remote address and port distinguish connections. Many accepted sockets can share the same server address and port.

> [!example]- Reasoning and worked example
>
> Two browser connections reach 192.0.2.10 port 443 from 198.51.100.7 using source ports 51001 and 51002. The server can distinguish the two connections by remote port. A third client at 203.0.113.9 can also use 51001 because its address differs. One accepted HTTP/2 connection may carry many requests.

> [!question]- Interviewer follow-ups
>
> **Does each accepted socket need a new server port?** No. Its peer endpoint distinguishes it from other connected sockets.
>
> **Can UDP and TCP both use port 443?** Yes. The transport protocol is also part of endpoint identification.
>
> **Why can an outbound client run out of ports?** Many simultaneous connections to the same destination can exhaust usable local endpoint combinations.

> [!hint]- Quick revision
>
> A listener shares its local endpoint. Connected TCP sockets have distinct endpoint pairs.
>
> **Search terms** · socket, port, TCP four tuple, ephemeral port
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9293.html)
>
> [Related question NET-027](<04 - Networking and HTTP Connections and proxies.md#net-027>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-005

What are A, AAAA and CNAME records? What happens when a hostname resolves to several addresses?

*Rank 36 · Request path and DNS · Trace · Easy*

> [!success]- Interview answer
>
> A points to an IPv4 address, AAAA to an IPv6 address, and CNAME aliases a name to another name. A resolver follows aliases to find the requested records. Several addresses give the client choices. Which one receives traffic depends on address selection, connection attempts and reuse. I would measure actual connections before assuming an even traffic split.

> [!example]- Reasoning and worked example
>
> Suppose shop.example aliases edge.example, which has two A records and an AAAA. A dual-stack client tries IPv6 first. If it stalls, the client can start a staggered IPv4 attempt, use the winner and cancel the other. HTTPS still verifies shop.example.

> [!question]- Interviewer follow-ups
>
> **Does one DNS answer imply one server?** An address can front an entire load balancer fleet.
>
> **Will the next request rotate addresses?** It might reuse the open connection without another lookup.
>
> **Why stagger attempts?** It limits extra connections while avoiding a long wait for one broken path.

> [!hint]- Quick revision
>
> Resolve the alias, choose an address, verify the original host.
>
> **Search terms** · DNS A AAAA CNAME Happy Eyeballs
>
> [Reference](https://www.rfc-editor.org/rfc/rfc8305.html)
>
> [Related question NET-002](<01 - Networking and HTTP Request path and DNS.md#net-002>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-006

What is the difference between DNS NXDOMAIN, no address of the requested type and a resolver timeout?

*Rank 42 · Request path and DNS · Compare · Medium*

> [!success]- Interview answer
>
> NXDOMAIN means the queried name does not exist, or an alias led to a nonexistent target. NODATA means the name exists but there is no record of the requested type, typically a NOERROR response with no matching answer. A timeout gives no such evidence. I’d inspect the query type, response code, alias chain and authority section before deciding whether to retry.

> [!example]- Reasoning and worked example
>
> An AAAA lookup for api.example returns NOERROR with no address and a negative authority response. An A lookup succeeds. IPv4 can work. If both queries instead time out from one subnet, compare resolver reachability there with a healthy subnet.

> [!question]- Interviewer follow-ups
>
> **Can absence be cached?** Yes, negative answers can carry a lifetime derived from the zone SOA.
>
> **Does adding a record fix clients immediately?** A cached negative answer may remain valid.
>
> **Is SERVFAIL a missing name?** It indicates resolution failed, so investigate the resolver and upstream path.

> [!hint]- Quick revision
>
> Missing name, missing type and missing reply imply different actions.
>
> **Search terms** · DNS NXDOMAIN NODATA SOA timeout SERVFAIL
>
> [Reference](https://www.rfc-editor.org/rfc/rfc2308.html)
>
> [Related question NET-005](<01 - Networking and HTTP Request path and DNS.md#net-005>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)
