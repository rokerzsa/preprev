# Networking and HTTP · Browsers and caching

[Networking and HTTP interview index](<00 - Networking and HTTP Interview Index.md>)

[Rank 10 · NET-034](#net-034) · [Rank 14 · NET-035](#net-035) · [Rank 20 · NET-036](#net-036) · [Rank 24 · NET-037](#net-037) · [Rank 30 · NET-038](#net-038) · [Rank 35 · NET-039](#net-039) · [Rank 41 · NET-040](#net-040) · [Rank 46 · NET-041](#net-041)

## NET-034

An API works from a server client but the browser reports a CORS error. How would you investigate?

*Rank 10 · Browsers and caching · Diagnose · Medium*

> [!success]- Interview answer
>
> CORS is a browser policy for sharing cross-origin responses with scripts. I’d compare the page and API origins, then inspect the browser network trace for an OPTIONS preflight and the actual request. Verify the allowed origin, method, requested headers and credential settings. A server-side client can read a response without enforcing browser CORS, so its success does not settle the browser case.

> [!example]- Reasoning and worked example
>
> A page on app.example.com posts JSON to api.example.com. The browser requests permission for POST and Content-Type. If the gateway rejects OPTIONS, the browser can stop before the POST. If the POST ran and its response lacks an allowed origin, the script may see a failure after an order was created. Check server records before retrying.

> [!question]- Interviewer follow-ups
>
> **Can a credentialed response use a wildcard allowed origin?** For credential mode include, return the permitted explicit origin and allow credentials.
>
> **Why might only error responses fail?** A gateway may generate an error without the CORS headers that normal application responses include.
>
> **Does CORS replace authorization?** No. The API must enforce access independently for every caller.

> [!hint]- Quick revision
>
> Check origin, preflight, actual request and response exposure separately.
>
> **Search terms** · CORS, preflight, Access-Control-Allow-Origin, credentials
>
> [Reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)
>
> [Related question NET-042](<06 - Networking and HTTP Deadlines and diagnosis.md#net-042>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-035

Explain Cache-Control, ETag and a 304 response using a product page that changes price.

*Rank 14 · Browsers and caching · Trace · Medium*

> [!success]- Interview answer
>
> Cache-Control defines when a stored response can be reused. An ETag is a server-supplied validator for a particular representation. Once a cached response needs validation, a client can send its tag in If-None-Match. If the selected representation still matches, the server can return 304 without a response body. The cache updates applicable metadata and reuses the stored body. A changed representation normally returns 200 with its new body and tag.

> [!example]- Reasoning and worked example
>
> A product response has max-age=60 and ETag v1, quoted on the wire. At age 30 seconds a cache can reuse it under normal conditions. At age 70 it validates v1. If the price is unchanged and the tag still matches, a 304 saves transferring the body. When the price changes and the tag becomes v2, validation with v1 returns the updated representation.

> [!question]- Interviewer follow-ups
>
> **Does a 304 avoid the network round trip?** No. Fresh reuse can avoid a request. Revalidation still contacts a validating server.
>
> **Why might the old price show briefly after an update?** A fresh cached response may be reused until it needs validation or is invalidated.
>
> **Should checkout trust that displayed price?** The pricing service should verify the purchase quote before commitment.

> [!hint]- Quick revision
>
> Fresh response → reuse. Stale response with validator → check. Matching tag → reuse stored body.
>
> **Search terms** · ETag, If-None-Match, Cache-Control, 304
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9111.html)
>
> [Related question NET-001](<01 - Networking and HTTP Request path and DNS.md#net-001>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-036

How do cookies, sessions and bearer tokens relate? What does the browser send automatically?

*Rank 20 · Browsers and caching · Compare · Medium*

> [!success]- Interview answer
>
> A cookie is a browser-managed name and value sent on eligible requests under its scope and credential rules. A session is application state that can be identified by an opaque cookie value. A bearer token is a credential accepted from whoever presents it. These categories can overlap. An application may store a bearer credential in a cookie or explicitly attach a token in the Authorization header. A browser does not automatically turn an arbitrary stored token into that header.

> [!example]- Reasoning and worked example
>
> After login the server sets a Secure, HttpOnly session cookie with an appropriate SameSite policy. The browser can send it on an eligible HTTPS request even though page JavaScript cannot read it. In another app, a client library explicitly attaches a bearer token to an API call. Inspect the actual outgoing request before diagnosing a missing session.

> [!question]- Interviewer follow-ups
>
> **Does HttpOnly prevent all unwanted actions?** No. It limits script access to the cookie value. Requests can still carry it, so protect state-changing actions independently.
>
> **Does Secure encrypt the cookie in storage?** It restricts transmission to secure contexts under browser rules. Storage protection is a different concern.
>
> **Why might a cross-origin fetch omit cookies?** Check credentials mode, cookie scope, SameSite and browser policies. CORS also governs whether the script may read the response.

> [!hint]- Quick revision
>
> Separate browser transport, application state and the authority of a presented credential.
>
> **Search terms** · cookie, session, bearer token, HttpOnly, SameSite
>
> [Reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies)
>
> [Related question NET-034](<05 - Networking and HTTP Browsers and caching.md#net-034>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-037

Why does a browser send OPTIONS before a JSON POST? What happens if the preflight fails?

*Rank 24 · Browsers and caching · Diagnose · Medium*

> [!success]- Interview answer
>
> For a cross-origin script request, POST alone can be safelisted, but application/json is outside the safelisted Content-Type values. Unless a suitable preflight result is cached, the browser sends OPTIONS describing the origin, proposed method and relevant header names. It checks the response against the CORS rules. If permission is missing, the browser blocks that actual request and reports a failure to the script.

> [!example]- Reasoning and worked example
>
> The page plans to send JSON with an Authorization header. Its preflight advertises POST and the names authorization and content-type. The gateway responds 204 but allows only content-type. The browser still rejects the preflight because authorization was not explicitly permitted. The response status alone cannot establish permission.

> [!question]- Interviewer follow-ups
>
> **Does the preflight send the actual bearer token?** It normally sends the requested header names, without the application’s bearer value.
>
> **Why might no OPTIONS appear on the next call?** A matching entry in the browser’s separate preflight cache can avoid another permission check.
>
> **What if OPTIONS succeeds and POST returns 403?** Cross-origin permission and authorization are independent. Inspect the actual credentials and resource policy.

> [!hint]- Quick revision
>
> Check whether preflight is required, compare advertised headers and inspect the actual request separately.
>
> **Search terms** · OPTIONS, preflight cache, Access-Control-Allow-Headers
>
> [Reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)
>
> [Related question NET-034](<05 - Networking and HTTP Browsers and caching.md#net-034>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-038

How should a CDN cache static assets, public HTML and personalized account responses differently?

*Rank 30 · Browsers and caching · Design · Medium*

> [!success]- Interview answer
>
> I’d separate resources by who can reuse them and how quickly they change. Fingerprinted assets can have a long public freshness lifetime because new content gets a new URL. Public HTML often needs a shorter shared lifetime or revalidation so it can reference new assets. Keep account-specific responses out of shared caches. For sensitive content that should not be stored even by a private cache, send no-store and verify CDN behavior.

> [!example]- Reasoning and worked example
>
> Deploy app.81ab.js with a year of freshness and publish a new filename on change. Give a public landing page a short shared lifetime and an ETag. For /account return Cache-Control with private and no-store and prevent edge caching. Request it as two synthetic users and check that neither receives the other’s content.

> [!question]- Interviewer follow-ups
>
> **Does a new asset filename update old HTML?** Existing HTML can continue referencing the old file. Retain it during rollout and refresh the HTML.
>
> **Is private equivalent to no-store?** Private forbids shared storage but permits a private cache under applicable rules.
>
> **What if public content differs by language?** Include the relevant variant in selection and verify the CDN respects Vary or an equivalent explicit key.

> [!hint]- Quick revision
>
> Version immutable assets, refresh the document that references them and isolate personalized content.
>
> **Search terms** · CDN, fingerprinted asset, shared cache, private response
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9111.html)
>
> [Related question NET-035](<05 - Networking and HTTP Browsers and caching.md#net-035>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-039

What is the difference between same-origin and same-site? Why does it matter for cookies and API calls?

*Rank 35 · Browsers and caching · Explain · Medium*

> [!success]- Interview answer
>
> For ordinary web URLs an origin is the combination of scheme, host and effective port. A schemeful site generally uses scheme and registrable domain, ignoring subdomain and port. The same-origin policy controls script access across origins. SameSite affects cookie inclusion in cross-site contexts. I’d check both boundaries and then examine cookie scope and fetch credentials separately.

> [!example]- Reasoning and worked example
>
> A page at https://app.example.com calls https://api.example.com. The two URLs are same-site but cross-origin. Reading the response from browser JavaScript requires the applicable CORS permission. A host-only cookie set by app.example.com still does not belong to api.example.com. The API’s own eligible cookies also depend on request credentials mode.

> [!question]- Interviewer follow-ups
>
> **Does changing only the port change origin?** Yes when the effective port changes. It generally leaves the site unchanged.
>
> **Does changing HTTP to HTTPS matter for site checks?** Schemeful same-site comparisons distinguish those schemes.
>
> **Does allowing CORS force a cookie to be sent?** No. Cookie eligibility and credentials mode are separate from access to the response.

> [!hint]- Quick revision
>
> Compare scheme, host and port for origin. Check scheme and registrable domain for site.
>
> **Search terms** · same-origin, schemeful site, SameSite, credentials
>
> [Reference](https://web.dev/articles/same-site-same-origin)
>
> [Related question NET-034](<05 - Networking and HTTP Browsers and caching.md#net-034>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-040

A CDN serves the wrong language variant. How do cache keys and Vary affect representation selection?

*Rank 41 · Browsers and caching · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d replay the same URL with different language preferences, recording the chosen language, Vary, Age and CDN cache status. The URL alone cannot distinguish negotiated representations. Vary tells a conforming cache which request fields must match for reuse. I’d also inspect the CDN policy because it may ignore or transform those fields.

> [!example]- Reasoning and worked example
>
> Warm /help with French, then request English. A hit returning French suggests the variants collided. Send Vary on Accept-Language consistently, configure the edge to honor it, purge old entries and test both warm-up orders. Explicit /fr/help and /en/help paths can simplify the key.

> [!question]- Interviewer follow-ups
>
> **Why avoid every raw header in the key?** High cardinality destroys reuse.
>
> **Can I normalize languages?** Yes, if the normalized value drives exactly the same selection at the origin.
>
> **What if the body also contains account data?** Keep it out of the shared cache and review what was exposed.

> [!hint]- Quick revision
>
> Replay both orders and compare the key with the actual selection inputs.
>
> **Search terms** · CDN Vary Accept-Language cache key variants
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9111.html)
>
> [Related question NET-038](<05 - Networking and HTTP Browsers and caching.md#net-038>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-041

How do no-cache, no-store, private and must-revalidate change what a cache may do?

*Rank 46 · Browsers and caching · Compare · Medium*

> [!success]- Interview answer
>
> For response directives, no-cache allows storage but requires validation before reuse. No-store tells caches to avoid storing this exchange. Private restricts storage to private caches. Must-revalidate allows fresh reuse but requires successful validation once stale. I’d choose based on who may store the data and when serving an older copy would cause harm.

> [!example]- Reasoning and worked example
>
> For a personalized dashboard, private, no-cache lets a browser retain the body and validate with an ETag. For a public price list, max-age=60, must-revalidate permits a fresh hit at age 40 seconds. At age 70, an unreachable origin means failure instead of a stale price.

> [!question]- Interviewer follow-ups
>
> **Does private guarantee freshness?** It controls where storage is permitted, not freshness.
>
> **Does no-store erase earlier copies?** It does not guarantee deletion. Purge old entries separately.
>
> **What does 304 save?** The validated representation body need not travel again.

> [!hint]- Quick revision
>
> Decide storage, audience, fresh reuse and stale behavior separately.
>
> **Search terms** · Cache-Control private no-cache no-store must-revalidate
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9111.html)
>
> [Related question NET-035](<05 - Networking and HTTP Browsers and caching.md#net-035>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)
