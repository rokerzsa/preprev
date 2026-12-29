# JavaScript · Browser networking and storage

[JavaScript interview index](<00 - JavaScript Interview Index.md>)

[Rank 14 · JS-043](#js-043) · [Rank 18 · JS-044](#js-044) · [Rank 21 · JS-045](#js-045) · [Rank 32 · JS-046](#js-046) · [Rank 36 · JS-047](#js-047)

## JS-043

A cross-origin API call works in a server client but fails from a browser. How would you distinguish an unsuccessful preflight from an actual response the page cannot read?

*Rank 14 · Browser networking and storage · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d compare the page and API origins, including scheme, host and port. Then I’d inspect the browser console and network panel for an OPTIONS request and the actual request. If preflight fails, the browser normally withholds the actual request. If the actual request ran, the server may already have changed state even though the browser refuses to expose its response. A server-side client doesn’t enforce the browser’s same-origin read policy.

> [!example]- Reasoning and worked example
>
> **Walk two browser traces.** Assume a page at `https://app.example` calls `https://api.example` with credentials enabled. A JSON POST using a custom X-Request-Id header normally requires preflight. This exercise assumes no applicable cached preflight approval.
>
> | Network evidence | Interpretation | Next check |
> | --- | --- | --- |
> | OPTIONS reports 403. No POST appears. | The browser could not obtain permission for the actual request. | Check gateway handling of OPTIONS and the allowed origin, method and header names. |
> | OPTIONS succeeds. POST returns 201. JavaScript receives a fetch error. | The operation may already be committed. The response could lack usable CORS headers. | Inspect the actual response headers and correlate the request ID before retrying. |
>
> For a credentialed response the allowed origin must match the permitted page origin explicitly, with credentials allowed. Return appropriate permissions for the requested method and headers on the preflight. If an allowlisted origin is selected dynamically, include Vary on Origin for shared caches. Apply the same response policy to error paths so callers can observe a legitimate rejection.

> [!question]- Interviewer follow-ups
>
> **What if there is no OPTIONS entry?** A safelisted request may go straight to the server. The browser may also have cached a successful preflight. Inspect the method, headers and actual response before concluding CORS is irrelevant.
>
> **Would no-cors fix a JSON client?** It restricts the request and generally leaves an opaque response the script cannot read. It cannot turn an unauthorized cross-origin API into readable JSON.
>
> **Does CORS authenticate the caller?** No. Enforce authorization on the server and protect state-changing requests against unwanted cross-site submission. Diagnose cookie eligibility separately from permission to read a response.

> [!hint]- Quick revision
>
> Separate permission to send from permission to read. Inspect OPTIONS, actual response and server-side effects before replaying.
>
> **Search terms** · CORS, origin, preflight, OPTIONS, credentials, browser network panel
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)
>
> [Related question JS-035](<07 - JavaScript Timers and cancellation.md#js-035>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-044

An API returns 404 with a JSON body, but the catch around `fetch` never runs. How would you handle non-2xx status, malformed JSON and network failure separately?

*Rank 18 · Browser networking and storage · Debug · Medium*

> [!success]- Interview answer
>
> The promise returned by `fetch()` resolves to a `Response` when it receives an HTTP response, including many error statuses. I’d inspect response.ok and status before treating it as success. Then I’d handle a documented empty response separately and parse the expected body once. A network-level failure rejects the fetch itself, while decoding or parsing can fail after headers arrive. I’d preserve causes and treat user cancellation separately from outages.

> [!example]- Reasoning and worked example
>
> **Use an injected client.** A Response fixture can exercise status and parsing rules without relying on an external endpoint.
>
> ~~~js
> async function read(load) {
>   let response;
>   try { response = await load(); }
>   catch (error) {
>     if (error?.name === "AbortError") throw error;
>     throw new Error("transport", {cause: error});
>   }
>   if (!response.ok) throw new Error("HTTP " + response.status);
>   if (response.status === 204) return null;
>   const text = await response.text();
>   try { return JSON.parse(text); }
>   catch (error) { throw new Error("invalid JSON", {cause: error}); }
> }
>
> for (const load of [
>   () => new Response('{"id":7}'),
>   () => new Response(null, {status: 204}),
>   () => new Response("{}", {status: 404}),
>   () => new Response("{"),
>   () => Promise.reject(new TypeError("offline")),
>   () => Promise.reject(null),
>   () => Promise.reject(new DOMException("cancelled", "AbortError"))
> ]) {
>   try { console.log(JSON.stringify(await read(load))); }
>   catch (error) { console.log(error.message); }
> }
> ~~~
>
> **Expected:** `{"id":7}`, `null`, `HTTP 404`, `invalid JSON`, `transport`, `transport`, `cancelled`. The injected loader can reject with null, so the transport wrapper must handle a missing error object. This example recognizes the default abort error by name. If your caller supplies custom abort reasons, pass its signal through and recognize that reason explicitly. Read text outside the JSON catch so a body stream failure keeps its own cause. Validate the parsed response shape at the boundary.

> [!question]- Interviewer follow-ups
>
> **Can I call response.json after reading text for diagnostics?** The body is normally single-use. Parse the text you already hold or clone before reading if a second consumer is genuinely needed. Avoid retaining large bodies unnecessarily.
>
> **Would you automatically retry a 404?** Usually no. Classify status, operation safety, deadline and retry guidance. A transient network failure does not prove a submitted write failed.
>
> **Can a browser identify every cause from a TypeError?** No. Policy failures and network faults can look similar to script. Correlate the browser network panel with server logs.

> [!hint]- Quick revision
>
> Separate receiving a response, accepting its status, consuming the stream, parsing syntax and validating data.
>
> **Search terms** · fetch, response.ok, 204, JSON parsing, transport failure
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch)
>
> [Related question JS-043](<09 - JavaScript Browser networking and storage.md#js-043>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-045

Where would you store a theme, an unfinished form, a large offline dataset and a server-managed session? Compare localStorage, sessionStorage, IndexedDB and cookies.

*Rank 21 · Browser networking and storage · Choose · Hard*

> [!success]- Interview answer
>
> I’d put a small non-sensitive theme preference in localStorage and a tab-specific draft in sessionStorage when losing it at the end of the session is acceptable. For a larger searchable offline dataset I’d use IndexedDB, which supports asynchronous operations and transactions. For a server-managed session I’d prefer an opaque identifier in a Secure, HttpOnly cookie with a deliberate SameSite policy. I’d ask about sensitivity, lifetime, cross-tab behavior and recovery before choosing.

> [!example]- Reasoning and worked example
>
> **Walk through a shared-device scenario.** A customer opens a second tab, reloads a form and later signs out.
>
> | Item | What the user should observe | Implementation consequence |
> | --- | --- | --- |
> | Theme | The same origin generally sees the preference after reopening the page. | Keep the value small. Web Storage is synchronous and holds strings. Fall back to a default when unavailable. |
> | Draft | A reload in the same tab keeps it. Independent tabs should not continue synchronizing edits. | Scope by account and form. A newly opened tab with an opener can initially receive a copy. |
> | Offline catalogue | The app can query records without loading one enormous JSON string. | Design IndexedDB keys, indexes and a migration strategy. Handle quota errors and eviction. |
> | Login | Signing out ends access even if a stale client still has old data. | Invalidate the server session, expire the matching cookie and remove account-specific local data. |
>
> Ordinary browser storage is not automatically attached to every HTTP request. Cookies are selected by the browser according to destination, attributes and request context. Avoid placing large records in cookies because eligible requests carry them repeatedly.

> [!question]- Interviewer follow-ups
>
> **Does HttpOnly prevent every script-related session risk?** It prevents direct script access to that cookie. Same-origin script can still initiate actions using an authenticated browser. Keep server-side authorization and appropriate request protections.
>
> **Would you store a sensitive form automatically?** Only with a clear data policy and justified lifetime. Consider memory-only drafts, server-side saving and explicit cleanup on account change.
>
> **Is local storage durable enough for irreplaceable offline edits?** Users and browsers can clear storage. Define synchronization, replay and recovery behavior, and expose pending work clearly.

> [!hint]- Quick revision
>
> Compare size, lifetime, origin and tab scope, automatic transmission, sensitivity and failure recovery.
>
> **Search terms** · localStorage, sessionStorage, IndexedDB, cookies, persistence
>
> [Web Storage](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API) · [IndexedDB](https://developer.mozilla.org/en-US/docs/Web/API/IndexedDB_API) · [Cookies](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies)
>
> [Related question JS-043](<09 - JavaScript Browser networking and storage.md#js-043>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-046

A browser sends a cookie to one endpoint but omits it on another. What would you check about domain, path, expiry, Secure, HttpOnly, SameSite and fetch credentials?

*Rank 32 · Browser networking and storage · Explain · Hard*

> [!success]- Interview answer
>
> I’d compare the actual request URLs and the cookie attributes recorded by the browser. Check expiry, host or Domain matching, Path and whether Secure permits this transport. Then check the page’s site relationship to the target, SameSite rules, the fetch credentials mode and browser privacy restrictions. HttpOnly controls script access. It doesn’t prevent a matching cookie from accompanying a browser request. I’d also check whether the server received the cookie separately from whether JavaScript could read the response.

> [!example]- Reasoning and worked example
>
> **Diagnose a concrete request.** A page at `https://app.example.com` calls `https://api.example.com/orders`. The API previously issued a valid, unexpired, host-only cookie with Path=/orders, Secure, HttpOnly and SameSite=Lax. Both URLs use HTTPS and share a registrable domain. They are same-site but cross-origin.
>
> | Change | Expected effect under ordinary first-party conditions |
> | --- | --- |
> | Fetch uses its default credentials mode | Cross-origin credentials are omitted. |
> | Fetch uses credentials include | The cookie becomes eligible for the matching API path, subject to browser policy. |
> | The API path becomes /profile | The cookie path excludes it. |
> | The host becomes reports.example.com | The API host-only cookie does not match. |
>
> Inspect the browser’s stored-cookie and request exclusion information using a local test session. Do not copy live session values into logs. If the cookie was sent but the response remains unreadable, inspect CORS response permissions.

> [!question]- Interviewer follow-ups
>
> **Does SameSite=None force every browser to send a cookie?** No. Modern browsers require Secure for that setting and can restrict third-party cookies further. Check partitioning and the actual browsing context.
>
> **Why can document.cookie be empty on a logged-in page?** HttpOnly cookies are hidden from scripts. Host and path scope can also differ between the page and the API.
>
> **Can I treat Path as authorization?** No. The server must authorize each operation independently of the browser’s cookie selection rules.

> [!hint]- Quick revision
>
> Check destination, lifetime, transport, site context and fetch credentials. Verify request delivery separately from response access.
>
> **Search terms** · cookie eligibility, origin, site, Domain, Path, HttpOnly, SameSite, credentials
>
> [MDN reference](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Set-Cookie)
>
> [Related question JS-043](<09 - JavaScript Browser networking and storage.md#js-043>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)

## JS-047

After a release, the browser keeps showing an old response. How would you distinguish the HTTP cache, a service worker and an application-level cache?

*Rank 36 · Browser networking and storage · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d trace one stale URL from the UI back to the origin. First check whether the app made a request or reused state in memory or storage. Then check whether a service worker intercepted it. Finally inspect HTTP cache headers, response age, validators and what the origin returned. I’d change one layer at a time and compare an explicit build ID or data version. A hard reload alone doesn’t tell me which layer was responsible.

> [!example]- Reasoning and worked example
>
> **Diagnose three reports from a release.** Assume the origin’s current version is v8 while the page displays v7.
>
> | Observation in a controlled session | Leading explanation | Discriminating test |
> | --- | --- | --- |
> | Clicking refresh triggers no network entry. Resetting the app’s query cache triggers a request. | Local freshness policy or a cache key missing a version. | Record the query key, timestamps and invalidation on mutation. |
> | The request is served by a service worker. Bypassing that worker in a test profile gets v8. | Its fetch handler or managed Cache Storage still selects v7. | Inspect the active worker version, cache names and response strategy. |
> | A request sends an old ETag and receives 304 despite changed content. | The validating server or intermediary may be reusing a validator incorrectly. | Compare the actual representation, validator, variation headers and a fresh response. |
>
> A 304 tells the client to reuse the stored representation after successful validation. It carries no replacement body. A useful release design gives immutable assets content-derived URLs and makes the HTML entry point revalidate as appropriate. Treat cached personalized data separately.

> [!question]- Interviewer follow-ups
>
> **Does no-cache prohibit storing the response?** It normally allows storage but requires successful validation before reuse. No-store directs caches not to retain that response. Neither automatically removes old application-managed entries.
>
> **Why might only existing tabs be stale?** A previously active service worker can continue controlling existing clients while a new worker waits. Check the worker lifecycle and avoid mixing incompatible old pages and new assets.
>
> **What if the response varies by language or account?** Verify the cache key and Vary where applicable. Keep private data out of shared caches unless a correct explicit policy permits it. Partition or clear client data when the user changes.

> [!hint]- Quick revision
>
> Look for an actual request, then identify who returned the bytes. Verify the version before changing cache policy.
>
> **Search terms** · HTTP cache, Cache Storage, service worker, ETag, 304, stale assets
>
> [HTTP caching](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Caching) · [Service workers](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)
>
> [Related question JS-043](<09 - JavaScript Browser networking and storage.md#js-043>) · [Return to ranked index](<00 - JavaScript Interview Index.md>)
