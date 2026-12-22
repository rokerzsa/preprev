# Networking and HTTP interview index

[Master question index](<../../00.01 - Master Question Index.md>) · [All interview routes](<../../00.00 - Start Here.md>)

Assume a browser calling an HTTPS API through a reverse proxy. State the HTTP version and identify the connection or component responsible for each observation. Try the question before opening the answer. Ranks reflect study priority.

## Ranks 1 to 10

**1.** [NET-001](<01 - Networking and HTTP Request path and DNS.md#net-001>) · What happens after you enter an HTTPS URL in a browser? Trace a cold visit and a repeat visit.

**2.** [NET-042](<06 - Networking and HTTP Deadlines and diagnosis.md#net-042>) · Service B is slow. How can A distinguish connection refusal, connect timeout, read timeout and an HTTP error?

**3.** [NET-015](<03 - Networking and HTTP HTTP semantics.md#net-015>) · What makes an HTTP method safe or idempotent? When can you retry a request after losing the response?

**4.** [NET-016](<03 - Networking and HTTP HTTP semantics.md#net-016>) · How do 500, 502, 503 and 504 differ? Which component could have generated each response?

**5.** [NET-007](<02 - Networking and HTTP Transport and TLS.md#net-007>) · How does the TCP three-way handshake work? Why exchange sequence numbers in both directions?

**6.** [NET-008](<02 - Networking and HTTP Transport and TLS.md#net-008>) · What does HTTPS protect? Walk through a normal TLS 1.3 handshake and explain certificate verification.

**7.** [NET-002](<01 - Networking and HTTP Request path and DNS.md#net-002>) · How does DNS turn a hostname into an address? Who caches the result and what does TTL control?

**8.** [NET-025](<04 - Networking and HTTP Connections and proxies.md#net-025>) · How do HTTP/1.1, HTTP/2 and HTTP/3 handle concurrent requests and packet loss?

**9.** [NET-017](<03 - Networking and HTTP HTTP semantics.md#net-017>) · Would you use POST, PUT or PATCH to create or update an order? Show the retry behavior.

**10.** [NET-034](<05 - Networking and HTTP Browsers and caching.md#net-034>) · An API works from a server client but the browser reports a CORS error. How would you investigate?

## Ranks 11 to 25

**11.** [NET-026](<04 - Networking and HTTP Connections and proxies.md#net-026>) · What does a reverse proxy do? Compare it with a forward proxy, a load balancer and an API gateway.

**12.** [NET-043](<06 - Networking and HTTP Deadlines and diagnosis.md#net-043>) · A client gives checkout two seconds. How would you set pool, connection and response timeouts across downstream calls?

**13.** [NET-009](<02 - Networking and HTTP Transport and TLS.md#net-009>) · When would you choose TCP, UDP or QUIC for a service?

**14.** [NET-035](<05 - Networking and HTTP Browsers and caching.md#net-035>) · Explain Cache-Control, ETag and a 304 response using a product page that changes price.

**15.** [NET-018](<03 - Networking and HTTP HTTP semantics.md#net-018>) · When should an API return 200, 201, 202 or 204? What can the caller conclude about completion?

**16.** [NET-027](<04 - Networking and HTTP Connections and proxies.md#net-027>) · Why does connection pooling reduce latency, and why can a large pool make a service slower?

**17.** [NET-019](<03 - Networking and HTTP HTTP semantics.md#net-019>) · How do 401 and 403 differ? When would an API intentionally return 404 instead?

**18.** [NET-003](<01 - Networking and HTTP Request path and DNS.md#net-003>) · A DNS record changed but some users still hit the old server. What would you inspect before changing TTL again?

**19.** [NET-044](<06 - Networking and HTTP Deadlines and diagnosis.md#net-044>) · A client times out while creating an order. How do you design safe retries across a proxy and service?

**20.** [NET-036](<05 - Networking and HTTP Browsers and caching.md#net-036>) · How do cookies, sessions and bearer tokens relate? What does the browser send automatically?

**21.** [NET-010](<02 - Networking and HTTP Transport and TLS.md#net-010>) · Does one TCP send correspond to one receive? Design framing for two consecutive messages.

**22.** [NET-028](<04 - Networking and HTTP Connections and proxies.md#net-028>) · Where is TLS terminated when a request crosses a CDN and a gateway? Which identity does the backend see?

**23.** [NET-020](<03 - Networking and HTTP HTTP semantics.md#net-020>) · How do you prevent two clients from overwriting each other’s edits using HTTP preconditions?

**24.** [NET-037](<05 - Networking and HTTP Browsers and caching.md#net-037>) · Why does a browser send OPTIONS before a JSON POST? What happens if the preflight fails?

**25.** [NET-045](<06 - Networking and HTTP Deadlines and diagnosis.md#net-045>) · A request takes three seconds but the handler logs only 40 milliseconds. Where did the rest go?

## Ranks 26 to 50

**26.** [NET-011](<02 - Networking and HTTP Transport and TLS.md#net-011>) · How do TCP flow control and congestion control differ? What happens when a receiver stops reading?

**27.** [NET-021](<03 - Networking and HTTP HTTP semantics.md#net-021>) · When should a client follow 301, 302, 303, 307 or 308 after submitting a form?

**28.** [NET-029](<04 - Networking and HTTP Connections and proxies.md#net-029>) · How would you choose between polling, long polling, server-sent events and WebSockets for live updates?

**29.** [NET-004](<01 - Networking and HTTP Request path and DNS.md#net-004>) · What distinguishes an IP address, a port, a socket and a connection? How can many clients share server port 443?

**30.** [NET-038](<05 - Networking and HTTP Browsers and caching.md#net-038>) · How should a CDN cache static assets, public HTML and personalized account responses differently?

**31.** [NET-046](<06 - Networking and HTTP Deadlines and diagnosis.md#net-046>) · What causes a connection reset or a broken pipe? Is either proof that the server never processed the request?

**32.** [NET-012](<02 - Networking and HTTP Transport and TLS.md#net-012>) · How does an orderly TCP close work? Why might one endpoint enter TIME_WAIT?

**33.** [NET-030](<04 - Networking and HTTP Connections and proxies.md#net-030>) · A pooled connection fails on the first request after an idle period. Why does the next request succeed?

**34.** [NET-022](<03 - Networking and HTTP HTTP semantics.md#net-022>) · How would you distinguish 400, 409, 412, 415 and 422 for a failed update?

**35.** [NET-039](<05 - Networking and HTTP Browsers and caching.md#net-039>) · What is the difference between same-origin and same-site? Why does it matter for cookies and API calls?

**36.** [NET-005](<01 - Networking and HTTP Request path and DNS.md#net-005>) · What are A, AAAA and CNAME records? What happens when a hostname resolves to several addresses?

**37.** [NET-013](<02 - Networking and HTTP Transport and TLS.md#net-013>) · A certificate works in the browser but fails in a Java client. What would you check without disabling verification?

**38.** [NET-031](<04 - Networking and HTTP Connections and proxies.md#net-031>) · How does HTTP/2 multiplexing work? Why can one large stream still affect other requests?

**39.** [NET-047](<06 - Networking and HTTP Deadlines and diagnosis.md#net-047>) · When should a service return 429 versus 503? How should clients interpret Retry-After?

**40.** [NET-023](<03 - Networking and HTTP HTTP semantics.md#net-023>) · How does a client know where an HTTP response body ends? Compare Content-Length, chunked transfer and HTTP/2 framing.

**41.** [NET-040](<05 - Networking and HTTP Browsers and caching.md#net-040>) · A CDN serves the wrong language variant. How do cache keys and Vary affect representation selection?

**42.** [NET-006](<01 - Networking and HTTP Request path and DNS.md#net-006>) · What is the difference between DNS NXDOMAIN, no address of the requested type and a resolver timeout?

**43.** [NET-032](<04 - Networking and HTTP Connections and proxies.md#net-032>) · How would you drain long-lived connections during a rolling deployment without dropping active requests?

**44.** [NET-014](<02 - Networking and HTTP Transport and TLS.md#net-014>) · What do SNI and ALPN do when multiple HTTPS applications share an address?

**45.** [NET-048](<06 - Networking and HTTP Deadlines and diagnosis.md#net-048>) · Estimate time to first byte for a cold HTTPS request given DNS, network round trips and server time. What changes on reuse?

**46.** [NET-041](<05 - Networking and HTTP Browsers and caching.md#net-041>) · How do no-cache, no-store, private and must-revalidate change what a cache may do?

**47.** [NET-024](<03 - Networking and HTTP HTTP semantics.md#net-024>) · How would you support resuming a large download after interruption without mixing two file versions?

**48.** [NET-033](<04 - Networking and HTTP Connections and proxies.md#net-033>) · A streaming API emits events immediately but clients see them in bursts. How do you locate buffering?

**49.** [NET-049](<06 - Networking and HTTP Deadlines and diagnosis.md#net-049>) · How would you investigate intermittent regional latency when global averages look healthy?

**50.** [NET-050](<06 - Networking and HTTP Deadlines and diagnosis.md#net-050>) · Design a resilient browser-to-checkout request path. How would you handle overload, timeouts and a lost payment response?

## By topic

**Request path and DNS** · [NET-001](<01 - Networking and HTTP Request path and DNS.md#net-001>) · [NET-002](<01 - Networking and HTTP Request path and DNS.md#net-002>) · [NET-003](<01 - Networking and HTTP Request path and DNS.md#net-003>) · [NET-004](<01 - Networking and HTTP Request path and DNS.md#net-004>) · [NET-005](<01 - Networking and HTTP Request path and DNS.md#net-005>) · [NET-006](<01 - Networking and HTTP Request path and DNS.md#net-006>)

**Deadlines and diagnosis** · [NET-042](<06 - Networking and HTTP Deadlines and diagnosis.md#net-042>) · [NET-043](<06 - Networking and HTTP Deadlines and diagnosis.md#net-043>) · [NET-044](<06 - Networking and HTTP Deadlines and diagnosis.md#net-044>) · [NET-045](<06 - Networking and HTTP Deadlines and diagnosis.md#net-045>) · [NET-046](<06 - Networking and HTTP Deadlines and diagnosis.md#net-046>) · [NET-047](<06 - Networking and HTTP Deadlines and diagnosis.md#net-047>) · [NET-048](<06 - Networking and HTTP Deadlines and diagnosis.md#net-048>) · [NET-049](<06 - Networking and HTTP Deadlines and diagnosis.md#net-049>) · [NET-050](<06 - Networking and HTTP Deadlines and diagnosis.md#net-050>)

**HTTP semantics** · [NET-015](<03 - Networking and HTTP HTTP semantics.md#net-015>) · [NET-016](<03 - Networking and HTTP HTTP semantics.md#net-016>) · [NET-017](<03 - Networking and HTTP HTTP semantics.md#net-017>) · [NET-018](<03 - Networking and HTTP HTTP semantics.md#net-018>) · [NET-019](<03 - Networking and HTTP HTTP semantics.md#net-019>) · [NET-020](<03 - Networking and HTTP HTTP semantics.md#net-020>) · [NET-021](<03 - Networking and HTTP HTTP semantics.md#net-021>) · [NET-022](<03 - Networking and HTTP HTTP semantics.md#net-022>) · [NET-023](<03 - Networking and HTTP HTTP semantics.md#net-023>) · [NET-024](<03 - Networking and HTTP HTTP semantics.md#net-024>)

**Transport and TLS** · [NET-007](<02 - Networking and HTTP Transport and TLS.md#net-007>) · [NET-008](<02 - Networking and HTTP Transport and TLS.md#net-008>) · [NET-009](<02 - Networking and HTTP Transport and TLS.md#net-009>) · [NET-010](<02 - Networking and HTTP Transport and TLS.md#net-010>) · [NET-011](<02 - Networking and HTTP Transport and TLS.md#net-011>) · [NET-012](<02 - Networking and HTTP Transport and TLS.md#net-012>) · [NET-013](<02 - Networking and HTTP Transport and TLS.md#net-013>) · [NET-014](<02 - Networking and HTTP Transport and TLS.md#net-014>)

**Connections and proxies** · [NET-025](<04 - Networking and HTTP Connections and proxies.md#net-025>) · [NET-026](<04 - Networking and HTTP Connections and proxies.md#net-026>) · [NET-027](<04 - Networking and HTTP Connections and proxies.md#net-027>) · [NET-028](<04 - Networking and HTTP Connections and proxies.md#net-028>) · [NET-029](<04 - Networking and HTTP Connections and proxies.md#net-029>) · [NET-030](<04 - Networking and HTTP Connections and proxies.md#net-030>) · [NET-031](<04 - Networking and HTTP Connections and proxies.md#net-031>) · [NET-032](<04 - Networking and HTTP Connections and proxies.md#net-032>) · [NET-033](<04 - Networking and HTTP Connections and proxies.md#net-033>)

**Browsers and caching** · [NET-034](<05 - Networking and HTTP Browsers and caching.md#net-034>) · [NET-035](<05 - Networking and HTTP Browsers and caching.md#net-035>) · [NET-036](<05 - Networking and HTTP Browsers and caching.md#net-036>) · [NET-037](<05 - Networking and HTTP Browsers and caching.md#net-037>) · [NET-038](<05 - Networking and HTTP Browsers and caching.md#net-038>) · [NET-039](<05 - Networking and HTTP Browsers and caching.md#net-039>) · [NET-040](<05 - Networking and HTTP Browsers and caching.md#net-040>) · [NET-041](<05 - Networking and HTTP Browsers and caching.md#net-041>)

## By exercise

**Trace** · [NET-001](<01 - Networking and HTTP Request path and DNS.md#net-001>) · [NET-007](<02 - Networking and HTTP Transport and TLS.md#net-007>) · [NET-035](<05 - Networking and HTTP Browsers and caching.md#net-035>) · [NET-044](<06 - Networking and HTTP Deadlines and diagnosis.md#net-044>) · [NET-028](<04 - Networking and HTTP Connections and proxies.md#net-028>) · [NET-012](<02 - Networking and HTTP Transport and TLS.md#net-012>) · [NET-005](<01 - Networking and HTTP Request path and DNS.md#net-005>) · [NET-023](<03 - Networking and HTTP HTTP semantics.md#net-023>) · [NET-048](<06 - Networking and HTTP Deadlines and diagnosis.md#net-048>)

**Diagnose** · [NET-042](<06 - Networking and HTTP Deadlines and diagnosis.md#net-042>) · [NET-016](<03 - Networking and HTTP HTTP semantics.md#net-016>) · [NET-034](<05 - Networking and HTTP Browsers and caching.md#net-034>) · [NET-027](<04 - Networking and HTTP Connections and proxies.md#net-027>) · [NET-003](<01 - Networking and HTTP Request path and DNS.md#net-003>) · [NET-037](<05 - Networking and HTTP Browsers and caching.md#net-037>) · [NET-045](<06 - Networking and HTTP Deadlines and diagnosis.md#net-045>) · [NET-046](<06 - Networking and HTTP Deadlines and diagnosis.md#net-046>) · [NET-030](<04 - Networking and HTTP Connections and proxies.md#net-030>) · [NET-013](<02 - Networking and HTTP Transport and TLS.md#net-013>) · [NET-040](<05 - Networking and HTTP Browsers and caching.md#net-040>) · [NET-033](<04 - Networking and HTTP Connections and proxies.md#net-033>)

**Compare** · [NET-015](<03 - Networking and HTTP HTTP semantics.md#net-015>) · [NET-025](<04 - Networking and HTTP Connections and proxies.md#net-025>) · [NET-009](<02 - Networking and HTTP Transport and TLS.md#net-009>) · [NET-018](<03 - Networking and HTTP HTTP semantics.md#net-018>) · [NET-036](<05 - Networking and HTTP Browsers and caching.md#net-036>) · [NET-011](<02 - Networking and HTTP Transport and TLS.md#net-011>) · [NET-021](<03 - Networking and HTTP HTTP semantics.md#net-021>) · [NET-022](<03 - Networking and HTTP HTTP semantics.md#net-022>) · [NET-006](<01 - Networking and HTTP Request path and DNS.md#net-006>) · [NET-041](<05 - Networking and HTTP Browsers and caching.md#net-041>)

**Explain** · [NET-008](<02 - Networking and HTTP Transport and TLS.md#net-008>) · [NET-002](<01 - Networking and HTTP Request path and DNS.md#net-002>) · [NET-026](<04 - Networking and HTTP Connections and proxies.md#net-026>) · [NET-019](<03 - Networking and HTTP HTTP semantics.md#net-019>) · [NET-010](<02 - Networking and HTTP Transport and TLS.md#net-010>) · [NET-004](<01 - Networking and HTTP Request path and DNS.md#net-004>) · [NET-039](<05 - Networking and HTTP Browsers and caching.md#net-039>) · [NET-031](<04 - Networking and HTTP Connections and proxies.md#net-031>) · [NET-014](<02 - Networking and HTTP Transport and TLS.md#net-014>)

**Choose** · [NET-017](<03 - Networking and HTTP HTTP semantics.md#net-017>) · [NET-029](<04 - Networking and HTTP Connections and proxies.md#net-029>)

**Design** · [NET-043](<06 - Networking and HTTP Deadlines and diagnosis.md#net-043>) · [NET-020](<03 - Networking and HTTP HTTP semantics.md#net-020>) · [NET-038](<05 - Networking and HTTP Browsers and caching.md#net-038>) · [NET-047](<06 - Networking and HTTP Deadlines and diagnosis.md#net-047>) · [NET-032](<04 - Networking and HTTP Connections and proxies.md#net-032>) · [NET-024](<03 - Networking and HTTP HTTP semantics.md#net-024>) · [NET-050](<06 - Networking and HTTP Deadlines and diagnosis.md#net-050>)

**Evaluate** · [NET-049](<06 - Networking and HTTP Deadlines and diagnosis.md#net-049>)
