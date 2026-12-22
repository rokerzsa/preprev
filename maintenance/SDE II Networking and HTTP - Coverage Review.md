# Networking and HTTP coverage and prompt review

[Ranked questions](<SDE II Networking and HTTP - Ranked Questions.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

## Selection decisions

Follow a request through resolution, transport, HTTP semantics, intermediaries, browser policy and operational diagnosis. Keep the application decision visible in every trace. Reserve Redis internals and distributed agreement for their own banks.

## Verification strategy

Use loopback requests for response semantics and local fixtures for timing and framing. Distinguish raw HTTP behavior from browser policy. Run prompt and link checks during drafting and defer the site build to the final audit.

| ID | Rank | Topic | Required demonstration |
| --- | ---: | --- | --- |
| [NET-001](<SDE II Networking and HTTP - Ranked Questions.md#net-001>) | 1 | Request path and DNS | Connect resolution, transport, TLS, HTTP, caching and rendering. |
| [NET-042](<SDE II Networking and HTTP - Ranked Questions.md#net-042>) | 2 | Deadlines and diagnosis | Locate the last observable stage and avoid assuming the write failed. |
| [NET-015](<SDE II Networking and HTTP - Ranked Questions.md#net-015>) | 3 | HTTP semantics | Separate intended effects from identical replies and business deduplication. |
| [NET-016](<SDE II Networking and HTTP - Ranked Questions.md#net-016>) | 4 | HTTP semantics | Identify response issuers and trace upstream failures. |
| [NET-007](<SDE II Networking and HTTP - Ranked Questions.md#net-007>) | 5 | Transport and TLS | Trace SYN, SYN-ACK and ACK and separate transport from application readiness. |
| [NET-008](<SDE II Networking and HTTP - Ranked Questions.md#net-008>) | 6 | Transport and TLS | Describe server identity, key establishment and protected traffic. |
| [NET-002](<SDE II Networking and HTTP - Ranked Questions.md#net-002>) | 7 | Request path and DNS | Trace stub, recursive resolver, delegation and authority. |
| [NET-025](<SDE II Networking and HTTP - Ranked Questions.md#net-025>) | 8 | Connections and proxies | Contrast persistent connections, multiplexing and transport blocking. |
| [NET-017](<SDE II Networking and HTTP - Ranked Questions.md#net-017>) | 9 | HTTP semantics | Choose resource identity, replacement and partial update semantics. |
| [NET-034](<SDE II Networking and HTTP - Ranked Questions.md#net-034>) | 10 | Browsers and caching | Separate response access, preflight and server authorization. |
| [NET-026](<SDE II Networking and HTTP - Ranked Questions.md#net-026>) | 11 | Connections and proxies | Place each intermediary on the request path. |
| [NET-043](<SDE II Networking and HTTP - Ranked Questions.md#net-043>) | 12 | Deadlines and diagnosis | Allocate remaining time and reserve response slack. |
| [NET-009](<SDE II Networking and HTTP - Ranked Questions.md#net-009>) | 13 | Transport and TLS | Compare reliability, ordering, congestion handling and application needs. |
| [NET-035](<SDE II Networking and HTTP - Ranked Questions.md#net-035>) | 14 | Browsers and caching | Trace freshness and conditional validation. |
| [NET-018](<SDE II Networking and HTTP - Ranked Questions.md#net-018>) | 15 | HTTP semantics | Match status and response metadata to resource state. |
| [NET-027](<SDE II Networking and HTTP - Ranked Questions.md#net-027>) | 16 | Connections and proxies | Separate setup cost, waiting and downstream saturation. |
| [NET-019](<SDE II Networking and HTTP - Ranked Questions.md#net-019>) | 17 | HTTP semantics | Separate authentication challenges, authorization and disclosure. |
| [NET-003](<SDE II Networking and HTTP - Ranked Questions.md#net-003>) | 18 | Request path and DNS | Distinguish resolver caches, client caches and existing connections. |
| [NET-044](<SDE II Networking and HTTP - Ranked Questions.md#net-044>) | 19 | Deadlines and diagnosis | Use one retry owner and durable operation identity. |
| [NET-036](<SDE II Networking and HTTP - Ranked Questions.md#net-036>) | 20 | Browsers and caching | Distinguish transport of credentials, state location and scope. |
| [NET-010](<SDE II Networking and HTTP - Ranked Questions.md#net-010>) | 21 | Transport and TLS | Handle split and combined reads and bounded lengths. |
| [NET-028](<SDE II Networking and HTTP - Ranked Questions.md#net-028>) | 22 | Connections and proxies | Map independent connections and trusted identity propagation. |
| [NET-020](<SDE II Networking and HTTP - Ranked Questions.md#net-020>) | 23 | HTTP semantics | Apply strong validators, If-Match and 412. |
| [NET-037](<SDE II Networking and HTTP - Ranked Questions.md#net-037>) | 24 | Browsers and caching | Trace requested method and headers and the browser decision. |
| [NET-045](<SDE II Networking and HTTP - Ranked Questions.md#net-045>) | 25 | Deadlines and diagnosis | Reconstruct queue, DNS, handshake, upstream and transfer timings. |
| [NET-011](<SDE II Networking and HTTP - Ranked Questions.md#net-011>) | 26 | Transport and TLS | Contrast receive window with path capacity. |
| [NET-021](<SDE II Networking and HTTP - Ranked Questions.md#net-021>) | 27 | HTTP semantics | Compare permanence and method preservation. |
| [NET-029](<SDE II Networking and HTTP - Ranked Questions.md#net-029>) | 28 | Connections and proxies | Match traffic direction, resumption and proxy behavior. |
| [NET-004](<SDE II Networking and HTTP - Ranked Questions.md#net-004>) | 29 | Request path and DNS | Identify connections by endpoints and transport. |
| [NET-038](<SDE II Networking and HTTP - Ranked Questions.md#net-038>) | 30 | Browsers and caching | Choose cache keys, freshness and private response handling. |
| [NET-046](<SDE II Networking and HTTP - Ranked Questions.md#net-046>) | 31 | Deadlines and diagnosis | Separate peer closure, write errors and uncertain effects. |
| [NET-012](<SDE II Networking and HTTP - Ranked Questions.md#net-012>) | 32 | Transport and TLS | Trace half-close, FIN acknowledgements and delayed packets. |
| [NET-030](<SDE II Networking and HTTP - Ranked Questions.md#net-030>) | 33 | Connections and proxies | Compare client, proxy and upstream idle timeouts. |
| [NET-022](<SDE II Networking and HTTP - Ranked Questions.md#net-022>) | 34 | HTTP semantics | Classify parsing, conflicts, conditions, media type and semantic validation. |
| [NET-039](<SDE II Networking and HTTP - Ranked Questions.md#net-039>) | 35 | Browsers and caching | Compare scheme, host, port and site boundaries. |
| [NET-005](<SDE II Networking and HTTP - Ranked Questions.md#net-005>) | 36 | Request path and DNS | Trace aliases, address families and connection attempts. |
| [NET-013](<SDE II Networking and HTTP - Ranked Questions.md#net-013>) | 37 | Transport and TLS | Compare hostnames, chains, trust stores, clocks and proxy paths. |
| [NET-031](<SDE II Networking and HTTP - Ranked Questions.md#net-031>) | 38 | Connections and proxies | Separate stream scheduling, flow control and shared TCP loss. |
| [NET-047](<SDE II Networking and HTTP - Ranked Questions.md#net-047>) | 39 | Deadlines and diagnosis | Separate caller quotas from general capacity and bound retries. |
| [NET-023](<SDE II Networking and HTTP - Ranked Questions.md#net-023>) | 40 | HTTP semantics | Explain message boundaries and special bodyless responses. |
| [NET-040](<SDE II Networking and HTTP - Ranked Questions.md#net-040>) | 41 | Browsers and caching | Reconstruct variant selection and safe cache correction. |
| [NET-006](<SDE II Networking and HTTP - Ranked Questions.md#net-006>) | 42 | Request path and DNS | Separate authoritative absence from missing data and transient failures. |
| [NET-032](<SDE II Networking and HTTP - Ranked Questions.md#net-032>) | 43 | Connections and proxies | Coordinate readiness, existing streams, GOAWAY and bounded shutdown. |
| [NET-014](<SDE II Networking and HTTP - Ranked Questions.md#net-014>) | 44 | Transport and TLS | Separate hostname selection from protocol negotiation. |
| [NET-048](<SDE II Networking and HTTP - Ranked Questions.md#net-048>) | 45 | Deadlines and diagnosis | Calculate an illustrative TCP and TLS 1.3 path. |
| [NET-041](<SDE II Networking and HTTP - Ranked Questions.md#net-041>) | 46 | Browsers and caching | Separate storage permissions from validation and stale reuse. |
| [NET-024](<SDE II Networking and HTTP - Ranked Questions.md#net-024>) | 47 | HTTP semantics | Apply Range, If-Range, 206 and 416. |
| [NET-033](<SDE II Networking and HTTP - Ranked Questions.md#net-033>) | 48 | Connections and proxies | Inspect application flush, proxy buffering, compression and client parsing. |
| [NET-049](<SDE II Networking and HTTP - Ranked Questions.md#net-049>) | 49 | Deadlines and diagnosis | Compare regional percentiles and isolate resolver, route and edge differences. |
| [NET-050](<SDE II Networking and HTTP - Ranked Questions.md#net-050>) | 50 | Deadlines and diagnosis | Integrate routing, security, deadlines, idempotency and observable recovery. |
