# Networking and HTTP — 50 ranked SDE II interview questions

[Coverage review](<SDE II Networking and HTTP - Coverage Review.md>) · [Ranking notes](#ranking-notes)

Assume a browser calling an HTTPS API through a reverse proxy. State the HTTP version and identify the connection or component responsible for each observation. IDs stay fixed across rank changes.

## Ranks 1 to 10

### NET-001

**1.** What happens after you enter an HTTPS URL in a browser? Trace a cold visit and a repeat visit.

*Request path and DNS · Trace · Easy*

### NET-042

**2.** Service B is slow. How can A distinguish connection refusal, connect timeout, read timeout and an HTTP error?

*Deadlines and diagnosis · Diagnose · Medium*

### NET-015

**3.** What makes an HTTP method safe or idempotent? When can you retry a request after losing the response?

*HTTP semantics · Compare · Easy*

### NET-016

**4.** How do 500, 502, 503 and 504 differ? Which component could have generated each response?

*HTTP semantics · Diagnose · Medium*

### NET-007

**5.** How does the TCP three-way handshake work? Why exchange sequence numbers in both directions?

*Transport and TLS · Trace · Easy*

### NET-008

**6.** What does HTTPS protect? Walk through a normal TLS 1.3 handshake and explain certificate verification.

*Transport and TLS · Explain · Medium*

### NET-002

**7.** How does DNS turn a hostname into an address? Who caches the result and what does TTL control?

*Request path and DNS · Explain · Easy*

### NET-025

**8.** How do HTTP/1.1, HTTP/2 and HTTP/3 handle concurrent requests and packet loss?

*Connections and proxies · Compare · Hard*

### NET-017

**9.** Would you use POST, PUT or PATCH to create or update an order? Show the retry behavior.

*HTTP semantics · Choose · Easy*

### NET-034

**10.** An API works from a server client but the browser reports a CORS error. How would you investigate?

*Browsers and caching · Diagnose · Medium*

## Ranks 11 to 20

### NET-026

**11.** What does a reverse proxy do? Compare it with a forward proxy, a load balancer and an API gateway.

*Connections and proxies · Explain · Easy*

### NET-043

**12.** A client gives checkout two seconds. How would you set pool, connection and response timeouts across downstream calls?

*Deadlines and diagnosis · Design · Hard*

### NET-009

**13.** When would you choose TCP, UDP or QUIC for a service?

*Transport and TLS · Compare · Medium*

### NET-035

**14.** Explain Cache-Control, ETag and a 304 response using a product page that changes price.

*Browsers and caching · Trace · Medium*

### NET-018

**15.** When should an API return 200, 201, 202 or 204? What can the caller conclude about completion?

*HTTP semantics · Compare · Easy*

### NET-027

**16.** Why does connection pooling reduce latency, and why can a large pool make a service slower?

*Connections and proxies · Diagnose · Medium*

### NET-019

**17.** How do 401 and 403 differ? When would an API intentionally return 404 instead?

*HTTP semantics · Explain · Easy*

### NET-003

**18.** A DNS record changed but some users still hit the old server. What would you inspect before changing TTL again?

*Request path and DNS · Diagnose · Medium*

### NET-044

**19.** A client times out while creating an order. How do you design safe retries across a proxy and service?

*Deadlines and diagnosis · Trace · Hard*

### NET-036

**20.** How do cookies, sessions and bearer tokens relate? What does the browser send automatically?

*Browsers and caching · Compare · Medium*

## Ranks 21 to 30

### NET-010

**21.** Does one TCP send correspond to one receive? Design framing for two consecutive messages.

*Transport and TLS · Explain · Medium*

### NET-028

**22.** Where is TLS terminated when a request crosses a CDN and a gateway? Which identity does the backend see?

*Connections and proxies · Trace · Medium*

### NET-020

**23.** How do you prevent two clients from overwriting each other’s edits using HTTP preconditions?

*HTTP semantics · Design · Medium*

### NET-037

**24.** Why does a browser send OPTIONS before a JSON POST? What happens if the preflight fails?

*Browsers and caching · Diagnose · Medium*

### NET-045

**25.** A request takes three seconds but the handler logs only 40 milliseconds. Where did the rest go?

*Deadlines and diagnosis · Diagnose · Hard*

### NET-011

**26.** How do TCP flow control and congestion control differ? What happens when a receiver stops reading?

*Transport and TLS · Compare · Medium*

### NET-021

**27.** When should a client follow 301, 302, 303, 307 or 308 after submitting a form?

*HTTP semantics · Compare · Medium*

### NET-029

**28.** How would you choose between polling, long polling, server-sent events and WebSockets for live updates?

*Connections and proxies · Choose · Medium*

### NET-004

**29.** What distinguishes an IP address, a port, a socket and a connection? How can many clients share server port 443?

*Request path and DNS · Explain · Easy*

### NET-038

**30.** How should a CDN cache static assets, public HTML and personalized account responses differently?

*Browsers and caching · Design · Medium*

## Ranks 31 to 40

### NET-046

**31.** What causes a connection reset or a broken pipe? Is either proof that the server never processed the request?

*Deadlines and diagnosis · Diagnose · Medium*

### NET-012

**32.** How does an orderly TCP close work? Why might one endpoint enter TIME_WAIT?

*Transport and TLS · Trace · Medium*

### NET-030

**33.** A pooled connection fails on the first request after an idle period. Why does the next request succeed?

*Connections and proxies · Diagnose · Medium*

### NET-022

**34.** How would you distinguish 400, 409, 412, 415 and 422 for a failed update?

*HTTP semantics · Compare · Medium*

### NET-039

**35.** What is the difference between same-origin and same-site? Why does it matter for cookies and API calls?

*Browsers and caching · Explain · Medium*

### NET-005

**36.** What are A, AAAA and CNAME records? What happens when a hostname resolves to several addresses?

*Request path and DNS · Trace · Easy*

### NET-013

**37.** A certificate works in the browser but fails in a Java client. What would you check without disabling verification?

*Transport and TLS · Diagnose · Hard*

### NET-031

**38.** How does HTTP/2 multiplexing work? Why can one large stream still affect other requests?

*Connections and proxies · Explain · Medium*

### NET-047

**39.** When should a service return 429 versus 503? How should clients interpret Retry-After?

*Deadlines and diagnosis · Design · Medium*

### NET-023

**40.** How does a client know where an HTTP response body ends? Compare Content-Length, chunked transfer and HTTP/2 framing.

*HTTP semantics · Trace · Medium*

## Ranks 41 to 50

### NET-040

**41.** A CDN serves the wrong language variant. How do cache keys and Vary affect representation selection?

*Browsers and caching · Diagnose · Medium*

### NET-006

**42.** What is the difference between DNS NXDOMAIN, no address of the requested type and a resolver timeout?

*Request path and DNS · Compare · Medium*

### NET-032

**43.** How would you drain long-lived connections during a rolling deployment without dropping active requests?

*Connections and proxies · Design · Hard*

### NET-014

**44.** What do SNI and ALPN do when multiple HTTPS applications share an address?

*Transport and TLS · Explain · Medium*

### NET-048

**45.** Estimate time to first byte for a cold HTTPS request given DNS, network round trips and server time. What changes on reuse?

*Deadlines and diagnosis · Trace · Medium*

### NET-041

**46.** How do no-cache, no-store, private and must-revalidate change what a cache may do?

*Browsers and caching · Compare · Medium*

### NET-024

**47.** How would you support resuming a large download after interruption without mixing two file versions?

*HTTP semantics · Design · Medium*

### NET-033

**48.** A streaming API emits events immediately but clients see them in bursts. How do you locate buffering?

*Connections and proxies · Diagnose · Medium*

### NET-049

**49.** How would you investigate intermittent regional latency when global averages look healthy?

*Deadlines and diagnosis · Evaluate · Hard*

### NET-050

**50.** Design a resilient browser-to-checkout request path. How would you handle overload, timeouts and a lost payment response?

*Deadlines and diagnosis · Design · Hard*

## Ranking notes

Start with the browser request path, observable failures and retry semantics. Later questions isolate narrower protocol details and production incidents. This is an editorial SDE II priority order. The [HTTP semantics standard](https://www.rfc-editor.org/rfc/rfc9110.html) defines behavior, not interview frequency.
