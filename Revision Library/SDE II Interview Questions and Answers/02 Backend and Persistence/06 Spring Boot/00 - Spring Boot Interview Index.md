# Spring Boot interview index

[Master question index](<../../00.01 - Master Question Index.md>) · [All interview routes](<../../00.00 - Start Here.md>)

Assume Java 21, Spring Boot 4.0.6, servlet MVC and one relational database with default proxy-based transaction rules. Try the question before opening the answer. Ranks reflect study priority.

## Ranks 1 to 10

**1.** [SPRING-014](<03 - Spring Boot Proxies and transactions.md#spring-014>) · A controller calls an unannotated checkout method. It calls this.saveOrder(), marked @Transactional, then throws IllegalStateException. With no outer transaction, why might a repository save survive? How would you make checkout atomic?

**2.** [SPRING-001](<01 - Spring Boot Container and dependency injection.md#spring-001>) · What does Spring Boot add to Spring? Walk me from running main to an embedded server accepting requests.

**3.** [SPRING-002](<01 - Spring Boot Container and dependency injection.md#spring-002>) · What are inversion of control and dependency injection? Show how constructor injection changes the way you build and test a payment service.

**4.** [SPRING-009](<02 - Spring Boot Boot configuration and startup.md#spring-009>) · Adding a library changed which beans Boot creates. How does auto-configuration decide what applies and when does it back off?

**5.** [SPRING-023](<04 - Spring Boot MVC and API contracts.md#spring-023>) · Trace POST /orders from the servlet container to a JSON response. Where do authentication, argument binding, validation and serialization happen?

**6.** [SPRING-003](<01 - Spring Boot Container and dependency injection.md#spring-003>) · Two PaymentGateway beans implement one interface. How can you select a default, override it for refunds and inject all gateways?

**7.** [SPRING-017](<03 - Spring Boot Proxies and transactions.md#spring-017>) · A proxied checkout writes an order then fails. Compare an escaping checked exception, an escaping runtime exception and a caught runtime exception under default rollback rules.

**8.** [SPRING-004](<01 - Spring Boot Container and dependency injection.md#spring-004>) · When would you register a class with @Bean instead of @Component? What do @Service and @Repository add?

**9.** [SPRING-024](<04 - Spring Boot MVC and API contracts.md#spring-024>) · Design a create-order endpoint that rejects malformed JSON, invalid nested items and duplicate order references with a consistent error body.

**10.** [SPRING-018](<03 - Spring Boot Proxies and transactions.md#spring-018>) · An order and its audit record use REQUIRED, REQUIRES_NEW or NESTED. Which writes can survive an outer rollback and what resources do they need?

## Ranks 11 to 25

**11.** [SPRING-005](<01 - Spring Boot Container and dependency injection.md#spring-005>) · A singleton service stores the current customer ID in a field. Show how concurrent requests can mix customers and redesign the service.

**12.** [SPRING-010](<02 - Spring Boot Boot configuration and startup.md#spring-010>) · The same JAR runs locally but staging reports a missing TaxClient. How do you distinguish scanning, profile, conditional registration and creation failures?

**13.** [SPRING-030](<05 - Spring Boot Spring Security.md#spring-030>) · A bearer token reaches a protected endpoint. How does Spring Security choose a filter chain, authenticate the caller and decide between 401 and 403?

**14.** [SPRING-006](<01 - Spring Boot Container and dependency injection.md#spring-006>) · OrderService requires InventoryService and InventoryService requires OrderService through constructors. Why does startup fail and how would you break the cycle?

**15.** [SPRING-011](<02 - Spring Boot Boot configuration and startup.md#spring-011>) · Bind a client URL, timeout and retry limit from configuration. When would you choose validated @ConfigurationProperties over @Value?

**16.** [SPRING-019](<03 - Spring Boot Proxies and transactions.md#spring-019>) · How does a Spring AOP proxy wrap a method call? Compare interface and subclass proxies when a method is final or private.

**17.** [SPRING-034](<06 - Spring Boot Async, caching and HTTP clients.md#spring-034>) · An @Async report takes five seconds and its HTTP caller still waits five seconds. How do you determine whether the work moved to another thread?

**18.** [SPRING-041](<07 - Spring Boot Testing and diagnostics.md#spring-041>) · How would you divide tests for an order endpoint between plain JUnit, @WebMvcTest, @DataJpaTest and @SpringBootTest?

**19.** [SPRING-012](<02 - Spring Boot Boot configuration and startup.md#spring-012>) · A timeout appears in packaged YAML, an active profile file, an environment variable and a command-line argument. Which wins and how can you prove it safely?

**20.** [SPRING-025](<04 - Spring Boot MVC and API contracts.md#spring-025>) · Compare a servlet filter, HandlerInterceptor, controller advice and a service aspect for request IDs, timing and exception handling.

**21.** [SPRING-020](<03 - Spring Boot Proxies and transactions.md#spring-020>) · An inner REQUIRED service throws a runtime exception and the outer service catches it. Why can the caller still receive UnexpectedRollbackException?

**22.** [SPRING-035](<06 - Spring Boot Async, caching and HTTP clients.md#spring-035>) · A cached invoice lookup takes tenant, invoice ID and locale. How would you choose a key and evict stale views after an update?

**23.** [SPRING-007](<01 - Spring Boot Container and dependency injection.md#spring-007>) · What happens from bean construction through dependency population, initialization, proxy wrapping and shutdown? Where should you open and close resources?

**24.** [SPRING-026](<04 - Spring Boot MVC and API contracts.md#spring-026>) · Design a REST endpoint that creates an order and another that retrieves it. How do you choose status, Location, DTOs and missing-resource behavior?

**25.** [SPRING-031](<05 - Spring Boot Spring Security.md#spring-031>) · A browser client sends a session cookie while a mobile client explicitly sends a bearer header. How do CSRF and CORS affect each flow?

## Ranks 26 to 50

**26.** [SPRING-036](<06 - Spring Boot Async, caching and HTTP clients.md#spring-036>) · Should an MVC service call a downstream API using RestClient or WebClient? What changes if the caller runs on a reactive event loop?

**27.** [SPRING-042](<07 - Spring Boot Testing and diagnostics.md#spring-042>) · Latency rises while CPU stays low and requests wait for database connections. What evidence would you gather before increasing the pool?

**28.** [SPRING-008](<01 - Spring Boot Container and dependency injection.md#spring-008>) · A singleton injects a prototype bean once. Why is it reused? How would you obtain a fresh instance per operation or share one per HTTP request?

**29.** [SPRING-027](<04 - Spring Boot MVC and API contracts.md#spring-027>) · A JSON endpoint returns 415 for one request and 406 for another. Which headers, mappings and converters would you inspect?

**30.** [SPRING-013](<02 - Spring Boot Boot configuration and startup.md#spring-013>) · What does @SpringBootApplication combine? Why does moving the main class change which controllers appear?

**31.** [SPRING-037](<06 - Spring Boot Async, caching and HTTP clients.md#spring-037>) · A slow partner exhausts outbound HTTP connections. Where would you bound connection acquisition, connection establishment and response waiting?

**32.** [SPRING-032](<05 - Spring Boot Spring Security.md#spring-032>) · A user can read another customer’s order by changing the ID even though the route requires authentication. How would you enforce ownership and test it?

**33.** [SPRING-043](<07 - Spring Boot Testing and diagnostics.md#spring-043>) · How would you write a MockMvc test proving invalid input never reaches the service while a valid request returns 201?

**34.** [SPRING-021](<03 - Spring Boot Proxies and transactions.md#spring-021>) · Two checkouts read the same available stock and both reserve the last item. Why might @Transactional alone be insufficient?

**35.** [SPRING-038](<06 - Spring Boot Async, caching and HTTP clients.md#spring-038>) · An async task loses the request trace and writes outside the caller’s transaction. Which context should cross the executor boundary?

**36.** [SPRING-044](<07 - Spring Boot Testing and diagnostics.md#spring-044>) · Which Actuator endpoints would you expose for production diagnostics? How should liveness and readiness respond to a shared database outage?

**37.** [SPRING-048](<08 - Spring Boot Scheduling and lifecycle.md#spring-048>) · Five replicas run the same scheduled import. Compare fixed rate and fixed delay and prevent duplicate business effects.

**38.** [SPRING-015](<02 - Spring Boot Boot configuration and startup.md#spring-015>) · Calling one @Bean method from another creates a second client after enabling proxyBeanMethods=false. Why and how would you fix it?

**39.** [SPRING-028](<04 - Spring Boot MVC and API contracts.md#spring-028>) · Bind a path ID, optional page size and repeated sort parameters. How would you handle missing, nonnumeric and out-of-range inputs?

**40.** [SPRING-045](<07 - Spring Boot Testing and diagnostics.md#spring-045>) · A transactional integration test passes, but production fails at commit. How would you force the failure to surface and verify stored state?

**41.** [SPRING-039](<06 - Spring Boot Async, caching and HTTP clients.md#spring-039>) · A controller returns Mono but calls a blocking JDBC driver. What makes the request path reactive and where would you isolate unavoidable blocking work?

**42.** [SPRING-022](<03 - Spring Boot Proxies and transactions.md#spring-022>) · An email must only be requested after an order commits. When is @TransactionalEventListener sufficient and what failure window remains?

**43.** [SPRING-033](<05 - Spring Boot Spring Security.md#spring-033>) · Where should a Spring resource server check token signature, issuer, audience and expiry? How do claims become authorities?

**44.** [SPRING-046](<07 - Spring Boot Testing and diagnostics.md#spring-046>) · Boot startup rose from four seconds to forty after a release. How would you locate the slow initialization step and evaluate lazy initialization?

**45.** [SPRING-049](<08 - Spring Boot Scheduling and lifecycle.md#spring-049>) · A Spring Batch import commits chunks of 100 and fails on record 237. What should restart process, and what if the writer called an external API?

**46.** [SPRING-016](<02 - Spring Boot Boot configuration and startup.md#spring-016>) · Build a reusable default client that activates only when a library is present and a flag is enabled. How do you let applications override it and test the conditions?

**47.** [SPRING-040](<06 - Spring Boot Async, caching and HTTP clients.md#spring-040>) · A burst fills an async executor queue and some reports disappear. How would you choose pool limits, rejection handling and failure reporting?

**48.** [SPRING-047](<07 - Spring Boot Testing and diagnostics.md#spring-047>) · A repository test passes on an embedded database but fails on PostgreSQL. How would you use Testcontainers with Spring Boot to close the gap?

**49.** [SPRING-029](<04 - Spring Boot MVC and API contracts.md#spring-029>) · A controller throws a domain exception and returns the expected error body, but a filter throwing the same exception returns HTML. Why?

**50.** [SPRING-050](<08 - Spring Boot Scheduling and lifecycle.md#spring-050>) · A deployment terminates a service while it handles requests and background work. How would you coordinate graceful shutdown within a fixed deadline?

## By topic

**Proxies and transactions** · [SPRING-014](<03 - Spring Boot Proxies and transactions.md#spring-014>) · [SPRING-017](<03 - Spring Boot Proxies and transactions.md#spring-017>) · [SPRING-018](<03 - Spring Boot Proxies and transactions.md#spring-018>) · [SPRING-019](<03 - Spring Boot Proxies and transactions.md#spring-019>) · [SPRING-020](<03 - Spring Boot Proxies and transactions.md#spring-020>) · [SPRING-021](<03 - Spring Boot Proxies and transactions.md#spring-021>) · [SPRING-022](<03 - Spring Boot Proxies and transactions.md#spring-022>)

**Container and dependency injection** · [SPRING-001](<01 - Spring Boot Container and dependency injection.md#spring-001>) · [SPRING-002](<01 - Spring Boot Container and dependency injection.md#spring-002>) · [SPRING-003](<01 - Spring Boot Container and dependency injection.md#spring-003>) · [SPRING-004](<01 - Spring Boot Container and dependency injection.md#spring-004>) · [SPRING-005](<01 - Spring Boot Container and dependency injection.md#spring-005>) · [SPRING-006](<01 - Spring Boot Container and dependency injection.md#spring-006>) · [SPRING-007](<01 - Spring Boot Container and dependency injection.md#spring-007>) · [SPRING-008](<01 - Spring Boot Container and dependency injection.md#spring-008>)

**Boot configuration and startup** · [SPRING-009](<02 - Spring Boot Boot configuration and startup.md#spring-009>) · [SPRING-010](<02 - Spring Boot Boot configuration and startup.md#spring-010>) · [SPRING-011](<02 - Spring Boot Boot configuration and startup.md#spring-011>) · [SPRING-012](<02 - Spring Boot Boot configuration and startup.md#spring-012>) · [SPRING-013](<02 - Spring Boot Boot configuration and startup.md#spring-013>) · [SPRING-015](<02 - Spring Boot Boot configuration and startup.md#spring-015>) · [SPRING-016](<02 - Spring Boot Boot configuration and startup.md#spring-016>)

**MVC and API contracts** · [SPRING-023](<04 - Spring Boot MVC and API contracts.md#spring-023>) · [SPRING-024](<04 - Spring Boot MVC and API contracts.md#spring-024>) · [SPRING-025](<04 - Spring Boot MVC and API contracts.md#spring-025>) · [SPRING-026](<04 - Spring Boot MVC and API contracts.md#spring-026>) · [SPRING-027](<04 - Spring Boot MVC and API contracts.md#spring-027>) · [SPRING-028](<04 - Spring Boot MVC and API contracts.md#spring-028>) · [SPRING-029](<04 - Spring Boot MVC and API contracts.md#spring-029>)

**Spring Security** · [SPRING-030](<05 - Spring Boot Spring Security.md#spring-030>) · [SPRING-031](<05 - Spring Boot Spring Security.md#spring-031>) · [SPRING-032](<05 - Spring Boot Spring Security.md#spring-032>) · [SPRING-033](<05 - Spring Boot Spring Security.md#spring-033>)

**Async, caching and HTTP clients** · [SPRING-034](<06 - Spring Boot Async, caching and HTTP clients.md#spring-034>) · [SPRING-035](<06 - Spring Boot Async, caching and HTTP clients.md#spring-035>) · [SPRING-036](<06 - Spring Boot Async, caching and HTTP clients.md#spring-036>) · [SPRING-037](<06 - Spring Boot Async, caching and HTTP clients.md#spring-037>) · [SPRING-038](<06 - Spring Boot Async, caching and HTTP clients.md#spring-038>) · [SPRING-039](<06 - Spring Boot Async, caching and HTTP clients.md#spring-039>) · [SPRING-040](<06 - Spring Boot Async, caching and HTTP clients.md#spring-040>)

**Testing and diagnostics** · [SPRING-041](<07 - Spring Boot Testing and diagnostics.md#spring-041>) · [SPRING-042](<07 - Spring Boot Testing and diagnostics.md#spring-042>) · [SPRING-043](<07 - Spring Boot Testing and diagnostics.md#spring-043>) · [SPRING-044](<07 - Spring Boot Testing and diagnostics.md#spring-044>) · [SPRING-045](<07 - Spring Boot Testing and diagnostics.md#spring-045>) · [SPRING-046](<07 - Spring Boot Testing and diagnostics.md#spring-046>) · [SPRING-047](<07 - Spring Boot Testing and diagnostics.md#spring-047>)

**Scheduling and lifecycle** · [SPRING-048](<08 - Spring Boot Scheduling and lifecycle.md#spring-048>) · [SPRING-049](<08 - Spring Boot Scheduling and lifecycle.md#spring-049>) · [SPRING-050](<08 - Spring Boot Scheduling and lifecycle.md#spring-050>)

## By exercise

**Trace** · [SPRING-014](<03 - Spring Boot Proxies and transactions.md#spring-014>) · [SPRING-023](<04 - Spring Boot MVC and API contracts.md#spring-023>) · [SPRING-017](<03 - Spring Boot Proxies and transactions.md#spring-017>) · [SPRING-030](<05 - Spring Boot Spring Security.md#spring-030>) · [SPRING-012](<02 - Spring Boot Boot configuration and startup.md#spring-012>) · [SPRING-007](<01 - Spring Boot Container and dependency injection.md#spring-007>) · [SPRING-049](<08 - Spring Boot Scheduling and lifecycle.md#spring-049>)

**Compare** · [SPRING-001](<01 - Spring Boot Container and dependency injection.md#spring-001>) · [SPRING-018](<03 - Spring Boot Proxies and transactions.md#spring-018>) · [SPRING-025](<04 - Spring Boot MVC and API contracts.md#spring-025>) · [SPRING-031](<05 - Spring Boot Spring Security.md#spring-031>) · [SPRING-008](<01 - Spring Boot Container and dependency injection.md#spring-008>) · [SPRING-039](<06 - Spring Boot Async, caching and HTTP clients.md#spring-039>)

**Explain** · [SPRING-002](<01 - Spring Boot Container and dependency injection.md#spring-002>) · [SPRING-019](<03 - Spring Boot Proxies and transactions.md#spring-019>) · [SPRING-013](<02 - Spring Boot Boot configuration and startup.md#spring-013>) · [SPRING-033](<05 - Spring Boot Spring Security.md#spring-033>)

**Diagnose** · [SPRING-009](<02 - Spring Boot Boot configuration and startup.md#spring-009>) · [SPRING-010](<02 - Spring Boot Boot configuration and startup.md#spring-010>) · [SPRING-042](<07 - Spring Boot Testing and diagnostics.md#spring-042>) · [SPRING-046](<07 - Spring Boot Testing and diagnostics.md#spring-046>) · [SPRING-040](<06 - Spring Boot Async, caching and HTTP clients.md#spring-040>)

**Debug** · [SPRING-003](<01 - Spring Boot Container and dependency injection.md#spring-003>) · [SPRING-005](<01 - Spring Boot Container and dependency injection.md#spring-005>) · [SPRING-006](<01 - Spring Boot Container and dependency injection.md#spring-006>) · [SPRING-034](<06 - Spring Boot Async, caching and HTTP clients.md#spring-034>) · [SPRING-020](<03 - Spring Boot Proxies and transactions.md#spring-020>) · [SPRING-027](<04 - Spring Boot MVC and API contracts.md#spring-027>) · [SPRING-032](<05 - Spring Boot Spring Security.md#spring-032>) · [SPRING-038](<06 - Spring Boot Async, caching and HTTP clients.md#spring-038>) · [SPRING-015](<02 - Spring Boot Boot configuration and startup.md#spring-015>) · [SPRING-045](<07 - Spring Boot Testing and diagnostics.md#spring-045>) · [SPRING-029](<04 - Spring Boot MVC and API contracts.md#spring-029>)

**Choose** · [SPRING-004](<01 - Spring Boot Container and dependency injection.md#spring-004>) · [SPRING-041](<07 - Spring Boot Testing and diagnostics.md#spring-041>) · [SPRING-036](<06 - Spring Boot Async, caching and HTTP clients.md#spring-036>) · [SPRING-021](<03 - Spring Boot Proxies and transactions.md#spring-021>) · [SPRING-047](<07 - Spring Boot Testing and diagnostics.md#spring-047>)

**Code** · [SPRING-024](<04 - Spring Boot MVC and API contracts.md#spring-024>) · [SPRING-011](<02 - Spring Boot Boot configuration and startup.md#spring-011>) · [SPRING-043](<07 - Spring Boot Testing and diagnostics.md#spring-043>) · [SPRING-028](<04 - Spring Boot MVC and API contracts.md#spring-028>) · [SPRING-016](<02 - Spring Boot Boot configuration and startup.md#spring-016>)

**Design** · [SPRING-035](<06 - Spring Boot Async, caching and HTTP clients.md#spring-035>) · [SPRING-026](<04 - Spring Boot MVC and API contracts.md#spring-026>) · [SPRING-037](<06 - Spring Boot Async, caching and HTTP clients.md#spring-037>) · [SPRING-044](<07 - Spring Boot Testing and diagnostics.md#spring-044>) · [SPRING-048](<08 - Spring Boot Scheduling and lifecycle.md#spring-048>) · [SPRING-022](<03 - Spring Boot Proxies and transactions.md#spring-022>) · [SPRING-050](<08 - Spring Boot Scheduling and lifecycle.md#spring-050>)
