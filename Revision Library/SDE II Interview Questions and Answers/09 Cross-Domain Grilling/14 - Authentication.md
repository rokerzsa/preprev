# Authentication

[All connected interviews](<00 - Connected Interview Index.md>) · [Start here](<../00.00 - Start Here.md>) · [Round index](<../00.03 - Interview Round Index.md>)

A browser app calls an API on a different origin. A server-side client works. The API supports a bearer token and scopes every invoice to a tenant.

## Turn 1 · Is a browser error proof that the token failed?

> [!example]- Evidence and worked response
>
> **Evidence** · Compare preflight and actual request in browser tools.
>
> **Decision** · I would identify whether the browser sent the request and whether the response was exposed to the app. A preflight failure needs origin, method and header checks before debugging token validation.
>
> **Go deeper** · [NET-034](<../04 Services and Infrastructure/16 Networking and HTTP/05 - Networking and HTTP Browsers and caching.md#net-034>)

## Turn 2 · The actual request now returns 401. Where do you look?

> [!example]- Evidence and worked response
>
> **Evidence** · Trace credential presence and the authentication decision without logging secrets.
>
> **Decision** · I would check that the intended token reaches the configured verifier and inspect the rejection category. I would keep raw credentials out of logs.
>
> **Go deeper** · [SPRING-030](<../02 Backend and Persistence/06 Spring Boot/05 - Spring Boot Spring Security.md#spring-030>)

## Turn 3 · A valid user gets 403 for an invoice. Refresh again?

> [!example]- Evidence and worked response
>
> **Evidence** · Compare authenticated identity with required permission.
>
> **Decision** · A new token is unlikely to fix a valid identity lacking permission. I would verify the tenant and object authorization and follow the agreed policy for hiding record existence.
>
> **Go deeper** · [NET-019](<../04 Services and Infrastructure/16 Networking and HTTP/03 - Networking and HTTP HTTP semantics.md#net-019>)

## Turn 4 · How do you test the boundary?

> [!example]- Evidence and worked response
>
> **Evidence** · Use two valid identities and one known invoice ID.
>
> **Decision** · Verify the owner gets the expected invoice and the other tenant receives no data or download redirect. Repeat through cached and direct access paths.
>
> **Go deeper** · [PROJECT-027](<../07 Experience and Ownership/25 Project Deep Dive and Resume Defence/04 - Project Deep Dive and Resume Defence Correctness and recovery.md#project-027>)

[Return to all interviews](<00 - Connected Interview Index.md>) · Next → [Notifications](<15 - Notifications.md>)
