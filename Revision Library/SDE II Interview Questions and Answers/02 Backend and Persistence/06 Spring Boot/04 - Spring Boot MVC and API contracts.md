# Spring Boot · MVC and API contracts

[Spring Boot interview index](<00 - Spring Boot Interview Index.md>)

[Rank 5 · SPRING-023](#spring-023) · [Rank 9 · SPRING-024](#spring-024) · [Rank 20 · SPRING-025](#spring-025) · [Rank 24 · SPRING-026](#spring-026) · [Rank 29 · SPRING-027](#spring-027) · [Rank 39 · SPRING-028](#spring-028) · [Rank 49 · SPRING-029](#spring-029)

## SPRING-023

Trace POST /orders from the servlet container to a JSON response. Where do authentication, argument binding, validation and serialization happen?

*Rank 5 · MVC and API contracts · Trace · Medium*

> [!success]- Interview answer
>
> The container dispatches through servlet filters. With Spring Security configured, its filter chain can authenticate and authorize before MVC sees the request. DispatcherServlet finds a handler and an adapter. The adapter resolves arguments, invokes the controller and processes its return value. Message converters handle JSON in both directions.

> [!example]- Reasoning and worked example
>
> ~~~java
> @PostMapping("/orders")
> @ResponseStatus(HttpStatus.CREATED)
> OrderView create(@Valid @RequestBody CreateOrder body) {
>     return service.create(body);
> }
> ~~~
>
> Assume a REST controller, a JSON converter and a validator. Send the same invalid body twice to a protected endpoint with bearer authentication. Missing credentials can produce 401 before parsing. With a valid authorized token, readable JSON with invalid fields reaches validation and normally produces 400 before the service runs. A valid order returns 201 and a serialized view. If serialization fails after service commit, check for an existing order before retrying.

> [!question]- Interviewer follow-ups
>
> **Which component chooses the method?** A HandlerMapping matches the route and request conditions.
>
> **Can controller advice format every authentication failure?** Filter failures can precede MVC. Configure the security entry point and access denied handler too.
>
> **How can you prove validation stopped the write?** Assert the status and verify the service received no calls.

> [!hint]- Quick revision
>
> Filters → dispatch → resolve and validate → invoke → convert response.
>
> **Search terms** · DispatcherServlet, JSON, filters, request body
>
> [Reference](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-servlet/sequence.html)
>
> [Related question SPRING-024](<04 - Spring Boot MVC and API contracts.md#spring-024>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-024

Design a create-order endpoint that rejects malformed JSON, invalid nested items and duplicate order references with a consistent error body.

*Rank 9 · MVC and API contracts · Code · Medium*

> [!success]- Interview answer
>
> I’d separate unreadable input, validation failures and an existing order. Parse and validate before calling the service. Enforce uniqueness in storage because two requests can pass a precheck. Translate only the known reference conflict into a domain exception. Return a stable machine code alongside the HTTP status.

> [!example]- Reasoning and worked example
>
> ~~~java
> record Item(@Positive int quantity) {}
> record CreateOrder(@NotBlank String reference,
>                    @NotEmpty List<@NotNull @Valid Item> items) {}
>
> @RestControllerAdvice
> class OrderErrors {
>     record Failure(int status, String code) {}
>     @ExceptionHandler(HttpMessageNotReadableException.class)
>     @ResponseStatus(HttpStatus.BAD_REQUEST)
>     Failure unreadable() { return new Failure(400, "UNREADABLE_ORDER"); }
>
>     @ExceptionHandler(MethodArgumentNotValidException.class)
>     @ResponseStatus(HttpStatus.BAD_REQUEST)
>     Failure invalid() { return new Failure(400, "INVALID_ORDER"); }
>
>     @ExceptionHandler(DuplicateReference.class)
>     @ResponseStatus(HttpStatus.CONFLICT)
>     Failure duplicate() { return new Failure(409, "REFERENCE_EXISTS"); }
> }
> ~~~
>
> Pair this advice with the [POST /orders example](#spring-023). Truncated JSON or a JSON value that cannot bind to the DTO returns 400 UNREADABLE_ORDER. A valid reference with one item of quantity zero produces 400 INVALID_ORDER because validation cascades to the item. Neither reaches storage. Submit a valid order twice with the same unique reference and no replay contract. Expect 201 then 409 REFERENCE_EXISTS and exactly one row.

> [!question]- Interviewer follow-ups
>
> **Why constrain the list and its elements?** A nonempty list can still contain null or an invalid item.
>
> **What if a client retries after losing the response?** With an idempotency contract, match the original key and payload and replay the stored outcome.
>
> **Should all integrity failures become 409?** No. Identify the expected constraint and handle unrelated failures separately.

> [!hint]- Quick revision
>
> Test parsing, nested validation and the concurrent uniqueness decision independently.
>
> **Search terms** · validation, controller advice, exception handler, HTTP 409
>
> [Reference](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-validation.html)
>
> [Related question SPRING-023](<04 - Spring Boot MVC and API contracts.md#spring-023>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-025

Compare a servlet filter, HandlerInterceptor, controller advice and a service aspect for request IDs, timing and exception handling.

*Rank 20 · MVC and API contracts · Compare · Medium*

> [!success]- Interview answer
>
> I’d establish a request ID in a filter because it can run before handler selection. An MVC interceptor can measure a mapped route once a handler is known. Controller advice translates exceptions that reach MVC’s exception resolvers. An aspect measures a business operation through its proxy even when a scheduled task calls it.

> [!example]- Reasoning and worked example
>
> Suppose a request spends 30 ms in filters, 80 ms in a proxied service and 10 ms writing JSON. A surrounding filter sees roughly 120 ms and the service timer sees 80 ms. If the service throws and MVC advice returns 409, the aspect can observe the exception while the outer filter sees a completed response. A rejection in an earlier security filter never reaches the controller. Place the ID filter before that rejection if those requests need correlation.

> [!question]- Interviewer follow-ups
>
> **Why clear logging context in finally?** A reused servlet thread could otherwise retain the previous request ID.
>
> **Can an interceptor always read the original exception in afterCompletion?** No. MVC may already have resolved it.
>
> **What changes with asynchronous MVC?** Initial dispatch can end before response completion. Use async completion callbacks and prevent double counting on redispatch.

> [!hint]- Quick revision
>
> Pick the hook by when it runs and which failures it can actually observe.
>
> **Search terms** · filter, HandlerInterceptor, controller advice, timing
>
> [Reference](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-servlet/handlermapping-interceptor.html)
>
> [Related question SPRING-023](<04 - Spring Boot MVC and API contracts.md#spring-023>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-026

Design a REST endpoint that creates an order and another that retrieves it. How do you choose status, Location, DTOs and missing-resource behavior?

*Rank 24 · MVC and API contracts · Design · Medium*

> [!success]- Interview answer
>
> I’d POST a creation DTO to the orders collection and return 201 with a Location identifying the new order. GET on that URI returns a read DTO or 404 when no visible resource exists. Separate DTOs keep server-owned fields out of client input and persistence internals out of responses.

> [!example]- Reasoning and worked example
>
> ~~~java
> @PostMapping("/orders")
> ResponseEntity<OrderView> create(@Valid @RequestBody CreateOrder input) {
>     var view = service.create(input);
>     var uri = ServletUriComponentsBuilder.fromCurrentRequestUri()
>         .path("/{id}").buildAndExpand(view.id()).toUri();
>     return ResponseEntity.created(uri).body(view);
> }
>
> @GetMapping("/orders/{id}")
> ResponseEntity<OrderView> get(@PathVariable("id") long id) {
>     return ResponseEntity.of(service.findVisible(id));
> }
> ~~~
>
> Assume a REST controller, a numeric server-assigned ID and an Optional result. POST to https://shop.example/orders creates order 42. Assert 201, Location https://shop.example/orders/42 and a body containing ID 42. Follow the header as the same customer and verify 200 and the same ID. GET an absent ID and expect 404. Behind a gateway verify the public host and path using trusted forwarding configuration.

> [!question]- Interviewer follow-ups
>
> **What if processing only entered a queue?** Return 202 and a way to check progress if creation is still pending.
>
> **Why exclude price totals from writable fields?** The service computes them from trusted prices and quantities.
>
> **Does POST have to return a body?** No. A representation can save a read, while Location identifies the created resource.

> [!hint]- Quick revision
>
> Create at the collection, identify the result and follow the returned URI.
>
> **Search terms** · ResponseEntity, Location, POST, GET, DTO
>
> [Reference](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-methods/responseentity.html)
>
> [Related question SPRING-024](<04 - Spring Boot MVC and API contracts.md#spring-024>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-027

A JSON endpoint returns 415 for one request and 406 for another. Which headers, mappings and converters would you inspect?

*Rank 29 · MVC and API contracts · Debug · Medium*

> [!success]- Interview answer
>
> 415 means the server cannot consume the supplied request representation. I’d compare Content-Type with consumes and the readers for the target DTO. 406 means the server cannot offer an acceptable response under negotiation. I’d compare Accept with produces and available writers.

> [!example]- Reasoning and worked example
>
> ~~~java
> @PostMapping(path = "/orders", consumes = "application/json",
>              produces = "application/json")
> OrderView create(@RequestBody CreateOrder input) {
>     return service.create(input);
> }
> ~~~
>
> Send valid JSON bytes labeled text/plain with Accept application/json. The consumes constraint rejects them with 415. Keep the bytes, set Content-Type application/json and request only application/xml. The produces constraint rejects that request with 406. Set both to application/json and the method can run. With these explicit constraints both mismatches can fail before the write.

> [!question]- Interviewer follow-ups
>
> **What about truncated JSON with correct headers?** The selected reader fails during parsing, normally producing 400.
>
> **Does Accept describe the payload I submitted?** No. It expresses which response media types the client accepts.
>
> **Could an error occur after persistence?** Yes. A response converter can fail during writing after a commit. Check actual state before retrying a create.

> [!hint]- Quick revision
>
> Content-Type and consumes govern input. Accept and produces govern output.
>
> **Search terms** · 415, 406, content negotiation, converters
>
> [Reference](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-requestmapping.html)
>
> [Related question SPRING-023](<04 - Spring Boot MVC and API contracts.md#spring-023>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-028

Bind a path ID, optional page size and repeated sort parameters. How would you handle missing, nonnumeric and out-of-range inputs?

*Rank 39 · MVC and API contracts · Code · Medium*

> [!success]- Interview answer
>
> I’d bind the numeric path variable and query parameters with explicit names, apply a default only where the API permits it and validate the converted values. Map public sort keys to known fields and cap page size before querying.

> [!example]- Reasoning and worked example
>
> ~~~java
> @GetMapping("/customers/{id}/orders")
> List<OrderView> list(@PathVariable("id") @Positive long id,
>         @RequestParam(name="size", defaultValue="20") @Min(1) @Max(100) int size,
>         @RequestParam(name="sort", required=false) List<String> sort) {
>     var keys = sort == null ? List.of("created") : sort;
>     if (!Set.of("created", "total").containsAll(keys))
>         throw new ResponseStatusException(HttpStatus.BAD_REQUEST);
>     return service.list(id, size, keys);
> }
> ~~~
>
> With MVC method validation enabled, /customers/7/orders?sort=total&sort=created passes size 20 and both keys in order. A missing path segment normally matches no route. A nonnumeric ID fails conversion. Size 101 fails validation. An unknown sort key fails the allowlist. Expect 400 for those last three inputs and no service calls.

> [!question]- Interviewer follow-ups
>
> **What does size= do?** An empty parameter also triggers defaultValue. Reject empty input separately if the contract requires that.
>
> **Which failure needs explicit error formatting?** MVC method constraints can raise HandlerMethodValidationException, distinct from request body binding failures.
>
> **How do you keep paging stable?** Append a unique tie-breaker such as order ID when the requested keys can tie.

> [!hint]- Quick revision
>
> Match the route, convert values, validate ranges and translate approved sort fields.
>
> **Search terms** · PathVariable, RequestParam, method validation, sorting
>
> [Reference](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-controller/ann-methods/requestparam.html)
>
> [Related question SPRING-027](<04 - Spring Boot MVC and API contracts.md#spring-027>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-029

A controller throws a domain exception and returns the expected error body, but a filter throwing the same exception returns HTML. Why?

*Rank 49 · MVC and API contracts · Debug · Medium*

> [!success]- Interview answer
>
> Controller advice participates in MVC exception resolution inside DispatcherServlet. A servlet filter can throw before dispatch, outside that boundary. The container may then perform an error dispatch with a different representation. I’d map the filter’s own failure explicitly and share the API error schema across those paths.

> [!example]- Reasoning and worked example
>
> An invalid tenant header fails in a filter before the controller runs. In the filter’s own validation branch, set the agreed 400 status and JSON media type, serialize the same error DTO and return without continuing the chain. For an equivalent controller exception use advice. Assert the same code and media type for both with filters enabled. Avoid a broad catch that accidentally rewrites downstream failures.

> [!question]- Interviewer follow-ups
>
> **Who handles authentication failures?** Configure the security authentication entry point and access denied handler for the relevant security paths.
>
> **Can a filter delegate to a resolver?** Yes, if the resolver handles a missing controller and the exception. Check for an unresolved result and provide a fallback.
>
> **What if response bytes already went out?** A committed response cannot reliably be replaced. Record the failure and correlation ID.

> [!hint]- Quick revision
>
> Locate the throw relative to dispatch and handle it at a boundary that can still write the response.
>
> **Search terms** · filter exception, ControllerAdvice, error dispatch, resolver
>
> [Reference](https://docs.spring.io/spring-framework/reference/web/webmvc/mvc-servlet/exceptionhandlers.html)
>
> [Related question SPRING-025](<04 - Spring Boot MVC and API contracts.md#spring-025>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)
