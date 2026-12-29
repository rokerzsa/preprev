# Spring Boot · Spring Security

[Spring Boot interview index](<00 - Spring Boot Interview Index.md>)

[Rank 13 · SPRING-030](#spring-030) · [Rank 25 · SPRING-031](#spring-031) · [Rank 32 · SPRING-032](#spring-032) · [Rank 43 · SPRING-033](#spring-033)

## SPRING-030

A bearer token reaches a protected endpoint. How does Spring Security choose a filter chain, authenticate the caller and decide between 401 and 403?

*Rank 13 · Spring Security · Trace · Medium*

> [!success]- Interview answer
>
> For a servlet resource server, FilterChainProxy chooses the first matching SecurityFilterChain. In the selected chain a bearer filter extracts the token and delegates authentication. For JWTs, a decoder verifies the signature and configured claims, then a converter maps authorities. Successful authentication populates the security context. Authorization checks the requested operation against that identity.

> [!example]- Reasoning and worked example
>
> Put a chain for /api/** before the fallback and require SCOPE_orders.read for GET /api/orders. With standard bearer handlers, a missing token on this protected route triggers the authentication entry point and 401. An expired token fails authentication and returns 401. A valid token with only orders.write authenticates but receives 403 from the access denied handler. A token with orders.read can reach the controller. Check the chosen chain before investigating the scope mapping.

> [!question]- Interviewer follow-ups
>
> **Are two matching chains combined?** No. Only the first match runs, so a broad early matcher can shadow the API chain.
>
> **Is decoding the payload enough?** No. Check the trusted issuer, signature, time window and intended audience according to the resource server policy.
>
> **Does a mock authenticated user exercise the decoder?** No. Test token validation separately with controlled tokens and the configured decoder.

> [!hint]- Quick revision
>
> Choose the chain, authenticate the token, then authorize the operation.
>
> **Search terms** · security filter chain, bearer token, JWT, 401, 403
>
> [Reference](https://docs.spring.io/spring-security/reference/servlet/architecture.html)
>
> [Related question SPRING-023](<04 - Spring Boot MVC and API contracts.md#spring-023>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-031

A browser client sends a session cookie while a mobile client explicitly sends a bearer header. How do CSRF and CORS affect each flow?

*Rank 25 · Spring Security · Compare · Medium*

> [!success]- Interview answer
>
> CSRF matters when a browser automatically attaches credentials to a request an attacker can induce. For session-authenticated writes I’d keep CSRF protection and require a token. CORS governs cross-origin access by browser scripts. A native mobile client explicitly attaching a bearer token does not rely on browser credential behavior or browser CORS enforcement.

> [!example]- Reasoning and worked example
>
> Suppose JavaScript at https://app.example.test calls https://api.example.test using cookies. These hosts are same-site and cross-origin. Configure the exact trusted origin and credentials, allow the CSRF header and process preflight before authentication. A successful OPTIONS response lets the browser attempt the POST. The actual request still needs an eligible cookie, valid CSRF token and authorization. A native app sending Authorization directly skips browser preflight. A browser SPA setting that header across origins usually triggers preflight.

> [!question]- Interviewer follow-ups
>
> **Does blocking response reads prevent CSRF?** No. A simple cross-origin form can cause a write even if its response is unreadable.
>
> **What if the JWT is in a cookie?** Automatic attachment brings the CSRF concern back regardless of token format.
>
> **Would you disable CSRF everywhere for a mobile API?** No. Isolate strictly header-authenticated routes and verify they accept no ambient credentials before excluding them.

> [!hint]- Quick revision
>
> Ask who attaches credentials and whether a browser enforces the origin policy.
>
> **Search terms** · CSRF, CORS, session cookie, preflight
>
> [Reference](https://docs.spring.io/spring-security/reference/servlet/exploits/csrf.html)
>
> [Related question SPRING-030](<05 - Spring Boot Spring Security.md#spring-030>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-032

A user can read another customer’s order by changing the ID even though the route requires authentication. How would you enforce ownership and test it?

*Rank 32 · Spring Security · Debug · Medium*

> [!success]- Interview answer
>
> Authentication establishes who called. I’d check permission to read orders at the route or service boundary and scope the data lookup to the caller’s trusted tenant and customer identity. An arbitrary order ID proves nothing about ownership.

> [!example]- Reasoning and worked example
>
> ~~~java
> @PreAuthorize("hasAuthority('SCOPE_orders.read')")
> public Optional<OrderView> find(long id) {
>     var actor = currentActor.requireCustomer();
>     return orders.findByIdAndTenantIdAndCustomerId(
>         id, actor.tenantId(), actor.customerId()).map(OrderView::from);
> }
> ~~~
>
> Enable method security and call through the managed service. Seed Alice’s order 42 and Bob’s order 43. With Alice’s valid read scope, GET 42 returns 200. GET 43 and a nonexistent ID both return 404 under a concealment policy. Repeat with a different tenant using the same local customer ID. Verify a caller without the scope receives 403 and an unauthenticated API request receives 401.

> [!question]- Interviewer follow-ups
>
> **Why avoid a customer ID from a header?** Caller-controlled identity can be forged. Derive it from the verified principal and trusted account mapping.
>
> **How do you protect updates?** Include ownership in the update predicate and check the affected count.
>
> **Can an administrator read across customers?** Only through an explicitly authorized path with the appropriate tenant policy and audit trail.

> [!hint]- Quick revision
>
> Check operation permission and row ownership independently. Test two customers and two tenants.
>
> **Search terms** · method security, ownership, object authorization, tenant
>
> [Reference](https://docs.spring.io/spring-security/reference/servlet/authorization/method-security.html)
>
> [Related question SPRING-030](<05 - Spring Boot Spring Security.md#spring-030>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-033

Where should a Spring resource server check token signature, issuer, audience and expiry? How do claims become authorities?

*Rank 43 · Spring Security · Explain · Medium*

> [!success]- Interview answer
>
> In a JWT resource server the bearer authentication filter delegates to an authentication manager. The JWT authentication provider uses a decoder with trusted verification keys and token validators. After verification, a converter builds the principal and authorities. Authorization then evaluates those authorities and any resource-specific policy.

> [!example]- Reasoning and worked example
>
> Assume the orders API trusts issuer I, requires audience orders-api and expects scope orders.read. A signed token from I addressed only to billing-api must fail authentication even if its scope looks right. Configure audience validation explicitly alongside issuer and time checks. A valid orders token with scope orders.read normally yields SCOPE_orders.read. A valid token lacking that scope can authenticate and still receive 403.

> [!question]- Interviewer follow-ups
>
> **Does parsing a JWT establish trust?** No. Verify the signature against trusted keys and apply the required claim validators.
>
> **What if the identity provider sends a custom roles claim?** Configure an authority converter and test the claim type and prefix against the exact access rule.
>
> **How do you test the split?** Exercise the decoder with invalid issuer, audience, signature and expiry fixtures. Separately test allowed and denied authorities at the endpoint.

> [!hint]- Quick revision
>
> Validate token trust and intended recipient before mapping permissions.
>
> **Search terms** · JwtDecoder, issuer, audience, scope, authority mapping
>
> [Reference](https://docs.spring.io/spring-security/reference/servlet/oauth2/resource-server/jwt.html)
>
> [Related question SPRING-032](<05 - Spring Boot Spring Security.md#spring-032>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)
