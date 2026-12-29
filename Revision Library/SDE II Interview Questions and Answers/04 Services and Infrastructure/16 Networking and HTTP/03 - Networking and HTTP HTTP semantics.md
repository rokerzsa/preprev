# Networking and HTTP · HTTP semantics

[Networking and HTTP interview index](<00 - Networking and HTTP Interview Index.md>)

[Rank 3 · NET-015](#net-015) · [Rank 4 · NET-016](#net-016) · [Rank 9 · NET-017](#net-017) · [Rank 15 · NET-018](#net-018) · [Rank 17 · NET-019](#net-019) · [Rank 23 · NET-020](#net-020) · [Rank 27 · NET-021](#net-021) · [Rank 34 · NET-022](#net-022) · [Rank 40 · NET-023](#net-023) · [Rank 47 · NET-024](#net-024)

## NET-015

What makes an HTTP method safe or idempotent? When can you retry a request after losing the response?

*Rank 3 · HTTP semantics · Compare · Easy*

> [!success]- Interview answer
>
> A safe method requests a read-only operation even if the server records access logs. An idempotent method has the same intended server effect when repeated identically as when applied once. GET is safe and idempotent. PUT and DELETE are idempotent but can change state. POST has no general idempotency guarantee. After a lost response I’d check the operation’s semantics and any application-level deduplication contract before retrying.

> [!example]- Reasoning and worked example
>
> DELETE on cart item 7 succeeds with 204 but the reply is lost. A repeat can return 404 because the item is already gone. The intended state is still absence. Repeating POST to create an order could create two orders unless the service recognizes the same purchase intent and returns its recorded result.

> [!question]- Interviewer follow-ups
>
> **Can PATCH be idempotent?** Setting a field to a fixed value can be. Appending an item each time usually is not.
>
> **Can an idempotent retry overwrite a newer edit?** Yes. Use a version precondition when intervening changes matter.
>
> **Why avoid deletion through GET?** Crawlers and prefetchers may follow safe links without a user intending a mutation.
>
> **The retry lands on another assistant replica. What must travel with it?** Send verifiable credentials and the request identity. Resolve the caller’s current tenant and permissions on the new replica. For a mutation, consult a shared record of the operation before issuing another effect.

> [!hint]- Quick revision
>
> Safe concerns the requested action. Idempotent concerns repeated effects. Responses may differ.
>
> **Search terms** · HTTP safety, idempotency, retries, DELETE
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9110.html)
>
> **After your attempt** · [Repeat the request on another replica](<../../../Cloud Infrastructure and Platform Engineering/03 Infrastructure Networking/03.03 - Cloud Infrastructure and Platform Engineering - Proxies and Connection Pools.md#move-a-session-between-replicas>) · [AI 1.01](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#backend>) · [Design 01.11](<../../../Design Pattern and System Design/00.07 - Design Pattern and System Design - SDE System Design Revision Index.md#01-foundations>)
>
> [Related question NET-042](<06 - Networking and HTTP Deadlines and diagnosis.md#net-042>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-016

How do 500, 502, 503 and 504 differ? Which component could have generated each response?

*Rank 4 · HTTP semantics · Diagnose · Medium*

> [!success]- Interview answer
>
> A 500 means the responding server encountered an unexpected condition. A 502 means a gateway or proxy received an invalid response from an upstream server. A 503 means the responding service is temporarily unavailable, often due to overload or maintenance. A 504 means a gateway or proxy did not receive a timely upstream response. I’d identify the component that generated the status because other intermediaries may simply forward it.

> [!example]- Reasoning and worked example
>
> An application exception produces 500. A gateway unable to parse the upstream response can return 502. An overloaded service can reject new work with 503 and suggest a retry interval. A gateway waiting past its upstream deadline can send 504 even if the original service later completes the order. Compare the edge status with the upstream status and timings.

> [!question]- Interviewer follow-ups
>
> **Is every upstream 500 converted into 502?** A valid HTTP 500 can pass through unchanged.
>
> **Can a browser see a timeout instead of 504?** Yes. Its own deadline can expire before the gateway replies.
>
> **Is a 503 always safe to retry?** Check operation semantics, retry budget and any Retry-After guidance before repeating it.

> [!hint]- Quick revision
>
> 500 unexpected condition, 502 invalid upstream response, 503 unavailable, 504 upstream deadline.
>
> **Search terms** · HTTP status, gateway, upstream failure
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9110.html)
>
> [Related question NET-015](<03 - Networking and HTTP HTTP semantics.md#net-015>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-017

Would you use POST, PUT or PATCH to create or update an order? Show the retry behavior.

*Rank 9 · HTTP semantics · Choose · Easy*

> [!success]- Interview answer
>
> I’d use POST to submit an order to a collection when the server assigns its identity. PUT suits replacing the state at a known URI or creating it when the API permits that. PATCH describes partial changes using a defined patch format. PUT is idempotent by method semantics. For POST I’d add an application idempotency key when retries matter. For PATCH I’d inspect what the operation does.

> [!example]- Reasoning and worked example
>
> POST to /orders with purchase intent K7 creates order 42. A lost reply can be recovered by resubmitting K7 under the service’s deduplication contract. PUT to /drafts/42 with the same complete draft converges on that representation. A patch setting quantity to three can be repeated safely in isolation. A patch appending an item twice can create duplicates.

> [!question]- Interviewer follow-ups
>
> **Can PUT return 201?** Yes, when it successfully creates a representation at the requested target.
>
> **How do I prevent an update from overwriting someone else’s edit?** Require a current strong validator through If-Match.
>
> **Does PATCH mean any partial JSON object is valid?** No. The API must define the supported patch media type and its operation semantics.

> [!hint]- Quick revision
>
> Choose who owns the URI, whether the change is complete or partial and how a retry behaves.
>
> **Search terms** · POST, PUT, PATCH, idempotency key
>
> [Reference](https://www.rfc-editor.org/rfc/rfc5789.html)
>
> [Related question NET-015](<03 - Networking and HTTP HTTP semantics.md#net-015>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-018

When should an API return 200, 201, 202 or 204? What can the caller conclude about completion?

*Rank 15 · HTTP semantics · Compare · Easy*

> [!success]- Interview answer
>
> I’d use 200 for a successful request returning the relevant result, 201 when the request created a resource and 202 when processing was accepted but remains incomplete. A 204 confirms successful handling with no response content. The caller needs the operation’s contract as well as the status. A successful request to create a job can still leave the underlying business task unfinished.

> [!example]- Reasoning and worked example
>
> GET /orders/42 returns 200 with the order. Creating an order returns 201 with Location pointing to /orders/42. Starting a long export can return 202 with a status link. Removing a saved filter can return 204. A client that tries to parse JSON unconditionally after every successful response will fail on the empty 204.

> [!question]- Interviewer follow-ups
>
> **Can a 201 represent a job?** Yes. It can confirm creation of the job resource while execution continues.
>
> **Does 202 guarantee eventual success?** No. The work can later fail or be cancelled. Provide a way to observe the outcome.
>
> **Can a 204 carry metadata?** Yes. For example, an ETag can identify the resulting representation without a body.

> [!hint]- Quick revision
>
> Identify the completed operation, any created resource and whether a body or later status check is expected.
>
> **Search terms** · 200 OK, 201 Created, 202 Accepted, 204 No Content
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9110.html)
>
> [Related question NET-016](<03 - Networking and HTTP HTTP semantics.md#net-016>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-019

How do 401 and 403 differ? When would an API intentionally return 404 instead?

*Rank 17 · HTTP semantics · Explain · Easy*

> [!success]- Interview answer
>
> A 401 means the request lacks valid authentication credentials for the target and the response must include a WWW-Authenticate challenge. A 403 means the server understood the request and refuses to fulfill it. Valid credentials with insufficient access are a common example. A server can return 404 to conceal the existence of a forbidden resource. The authorization decision must happen regardless of what status is exposed.

> [!example]- Reasoning and worked example
>
> An expired bearer token on a protected order endpoint gets 401 with the appropriate challenge. After a valid sign-in, a support user without refund privileges gets 403 for the refund action. A lookup for another tenant’s private order can return the same 404 that a nonexistent order would produce.

> [!question]- Interviewer follow-ups
>
> **Should a client refresh its token on every 403?** No. A valid token without the required grant will generally fail again.
>
> **Does 403 prove the user authenticated successfully?** No. Refusal can also be based on other policy decisions.
>
> **How can support distinguish a hidden denial from a missing record?** Use restricted internal decision logs tied to a request ID without exposing the distinction to the caller.

> [!hint]- Quick revision
>
> 401 challenges authentication, 403 refuses the action and 404 may conceal a protected resource.
>
> **Search terms** · WWW-Authenticate, authentication, authorization, 404
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9110.html)
>
> [Related question NET-016](<03 - Networking and HTTP HTTP semantics.md#net-016>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-020

How do you prevent two clients from overwriting each other’s edits using HTTP preconditions?

*Rank 23 · HTTP semantics · Design · Medium*

> [!success]- Interview answer
>
> I’d return a strong ETag for the editable representation and require the client to send that validator in If-Match when updating it. The server must compare the current version and apply the change atomically. If the precondition fails, return 412 and leave the newer state intact. The client can fetch the latest representation and ask the user to resolve any conflict.

> [!example]- Reasoning and worked example
>
> Alice and Bob both fetch version v7. Alice submits an edit with If-Match set to the quoted v7 tag. It succeeds and changes the tag to v8. Bob’s edit still supplies v7. A conditional database update requiring version 7 affects zero rows, so the server rejects it. Bob can compare his changes with v8 before resubmitting.

> [!question]- Interviewer follow-ups
>
> **Why require a strong validator?** If-Match uses strong comparison. A weak tag cannot establish that match.
>
> **What if the header is missing?** If the API requires a precondition, it can reject the request with 428 Precondition Required.
>
> **Does If-None-Match with a wildcard help?** It can protect creation at a known URI by requiring that no current representation exists.

> [!hint]- Quick revision
>
> Return a strong tag, require If-Match and make the comparison part of the write.
>
> **Search terms** · ETag, optimistic concurrency, 412, conditional update
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9110.html)
>
> [Related question NET-017](<03 - Networking and HTTP HTTP semantics.md#net-017>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-021

When should a client follow 301, 302, 303, 307 or 308 after submitting a form?

*Rank 27 · HTTP semantics · Compare · Medium*

> [!success]- Interview answer
>
> I’d ask whether the next request should retrieve a result or repeat the original operation. After a successful form POST, 303 directs the browser to retrieve another resource, normally with GET. For 307 and 308, an automatically redirected request must preserve its method. With 301 and 302 a client may change POST to GET for historical compatibility. Use 301 or 308 for a permanent move and 302 or 307 for a temporary one.

> [!example]- Reasoning and worked example
>
> POST /orders creates order 42. A 303 with Location /orders/42 leads to GET /orders/42. Refreshing that page repeats the read. A 307 to the same location instead asks the client to submit the POST there, which may trigger an unintended write. Use a method-preserving redirect only when the destination is meant to handle that operation.

> [!question]- Interviewer follow-ups
>
> **Does 303 prevent every duplicate submission?** A lost response or double click can still repeat the original POST. Protect it with an intent key.
>
> **Can every client replay a request body?** A consumed streaming body may be impossible to resend without buffering.
>
> **What if the destination changes origin?** Check trust and credential forwarding rules before following a redirect carrying sensitive data.

> [!hint]- Quick revision
>
> Use 303 to retrieve a result, 307 or 308 to preserve method and avoid relying on ambiguous POST behavior.
>
> **Search terms** · redirect, Location, POST redirect GET, method preservation
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9110.html)
>
> [Related question NET-015](<03 - Networking and HTTP HTTP semantics.md#net-015>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-022

How would you distinguish 400, 409, 412, 415 and 422 for a failed update?

*Rank 34 · HTTP semantics · Compare · Medium*

> [!success]- Interview answer
>
> I’d choose the status that identifies the failed check. A malformed request can receive 400. An unsupported content format can receive 415. Syntactically valid content whose instructions cannot be processed can receive 422. A conflict with current resource state can receive 409. A failed condition supplied in an HTTP precondition header calls for 412. Define the API’s validation categories consistently where more than one could apply.

> [!example]- Reasoning and worked example
>
> A reservation update has broken JSON, so the API returns 400. Sending XML to a JSON-only endpoint gives 415. A valid JSON interval with an end before its start gives 422. A requested slot already taken can produce 409. Supplying an outdated If-Match tag for an otherwise valid edit gives 412.

> [!question]- Interviewer follow-ups
>
> **Is 400 limited to syntax errors?** No. It is a broader client-error status. A documented API may use more specific codes for common corrections.
>
> **Why distinguish 409 from 412?** A supplied precondition failure tells the caller precisely which concurrency mechanism failed.
>
> **What should the response contain?** A stable error code and actionable safe details such as the offending field or need to refresh.

> [!hint]- Quick revision
>
> Identify the failing layer before choosing the status and the caller’s next action.
>
> **Search terms** · HTTP 400, 409, 412, 415, 422
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9110.html)
>
> [Related question NET-020](<03 - Networking and HTTP HTTP semantics.md#net-020>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-023

How does a client know where an HTTP response body ends? Compare Content-Length, chunked transfer and HTTP/2 framing.

*Rank 40 · HTTP semantics · Trace · Medium*

> [!success]- Interview answer
>
> I first check whether a body is allowed. HEAD responses, 1xx, 204 and 304 have no message body. For ordinary HTTP/1.1 responses, a final chunked transfer coding ends with a zero chunk and the trailer section terminator. Without transfer coding, a valid Content-Length gives the byte count. When the framing rules leave a response close-delimited, connection closure ends it. HTTP/2 uses END_STREAM on the stream.

> [!example]- Reasoning and worked example
>
> A persistent HTTP/1.1 connection returns Content-Length of 5 and the bytes hello. Stop after five bytes so the next response stays intact. A close after hel is incomplete. On HEAD the same length can describe the corresponding GET without sending those five bytes.

> [!question]- Interviewer follow-ups
>
> **Is one TCP read enough?** Reads can split or combine messages.
>
> **Can HTTP/2 include Content-Length?** Yes, it must be consistent with the message semantics and does not delimit frames.
>
> **What about a successful CONNECT?** The connection switches to tunnel data after the header section.

> [!hint]- Quick revision
>
> Apply body rules before counting bytes or waiting for closure.
>
> **Search terms** · HTTP framing Content-Length chunked HEAD END_STREAM
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9112.html)
>
> [Related question NET-010](<02 - Networking and HTTP Transport and TLS.md#net-010>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)

## NET-024

How would you support resuming a large download after interruption without mixing two file versions?

*Rank 47 · HTTP semantics · Design · Medium*

> [!success]- Interview answer
>
> I’d persist the number of contiguous bytes saved and a strong ETag for the selected representation. Request the remaining bytes with Range and send that tag in If-Range. Append only a valid 206 whose Content-Range starts at the saved offset. Verify the representation, content coding and actual byte count against the declared range. Declare completion only when the saved bytes cover the entire representation. Treat a 200 as a full replacement and investigate 416 before declaring success.

> [!example]- Reasoning and worked example
>
> I saved abcd from abcdef under tag v1. Range bytes=4- with If-Range set to the quoted v1 tag yields 206, bytes 4-5/6 and ef. If the object changed to ABCDEF under v2, a 200 replaces the prefix. Appending would silently produce abcdABCDEF.

> [!question]- Interviewer follow-ups
>
> **What if the offset is six?** A 416 with bytes */6 suggests checking local length and identity before accepting the file.
>
> **Can a weak tag protect a resume?** No, use a strong validator for byte identity.
>
> **Why preserve content coding?** Offsets refer to the selected representation, which can change with encoding.

> [!hint]- Quick revision
>
> Verify status, offset and representation before appending.
>
> **Search terms** · Range If-Range Content-Range 206 416 ETag
>
> [Reference](https://www.rfc-editor.org/rfc/rfc9110.html)
>
> [Related question NET-035](<05 - Networking and HTTP Browsers and caching.md#net-035>) · [Return to ranked index](<00 - Networking and HTTP Interview Index.md>)
