# Spring Boot — 50 ranked SDE II interview questions

[Coverage review](<SDE II Spring Boot - Coverage Review.md>) · [Ranking notes](#ranking-notes)

Assume Java 21, Spring Boot 4.0.6, servlet MVC, one relational database and proxy-based transaction management unless the question changes the setup. Use standard rollback rules. IDs stay fixed across ranking changes.

## Top 10

### SPRING-014

**1.** A controller calls an unannotated checkout method. It calls this.saveOrder(), marked @Transactional, then throws IllegalStateException. With no outer transaction, why might a repository save survive? How would you make checkout atomic?

*Proxies and transactions · Trace · Hard*

### SPRING-001

**2.** What does Spring Boot add to Spring? Walk me from running main to an embedded server accepting requests.

*Container and dependency injection · Compare · Easy*

### SPRING-002

**3.** What are inversion of control and dependency injection? Show how constructor injection changes the way you build and test a payment service.

*Container and dependency injection · Explain · Easy*

### SPRING-009

**4.** Adding a library changed which beans Boot creates. How does auto-configuration decide what applies and when does it back off?

*Boot configuration and startup · Diagnose · Medium*

### SPRING-023

**5.** Trace POST /orders from the servlet container to a JSON response. Where do authentication, argument binding, validation and serialization happen?

*MVC and API contracts · Trace · Medium*

### SPRING-003

**6.** Two PaymentGateway beans implement one interface. How can you select a default, override it for refunds and inject all gateways?

*Container and dependency injection · Debug · Easy*

### SPRING-017

**7.** A proxied checkout writes an order then fails. Compare an escaping checked exception, an escaping runtime exception and a caught runtime exception under default rollback rules.

*Proxies and transactions · Trace · Medium*

### SPRING-004

**8.** When would you register a class with @Bean instead of @Component? What do @Service and @Repository add?

*Container and dependency injection · Choose · Easy*

### SPRING-024

**9.** Design a create-order endpoint that rejects malformed JSON, invalid nested items and duplicate order references with a consistent error body.

*MVC and API contracts · Code · Medium*

### SPRING-018

**10.** An order and its audit record use REQUIRED, REQUIRES_NEW or NESTED. Which writes can survive an outer rollback and what resources do they need?

*Proxies and transactions · Compare · Hard*

## Ranks 11 to 25

### SPRING-005

**11.** A singleton service stores the current customer ID in a field. Show how concurrent requests can mix customers and redesign the service.

*Container and dependency injection · Debug · Easy*

### SPRING-010

**12.** The same JAR runs locally but staging reports a missing TaxClient. How do you distinguish scanning, profile, conditional registration and creation failures?

*Boot configuration and startup · Diagnose · Medium*

### SPRING-030

**13.** A bearer token reaches a protected endpoint. How does Spring Security choose a filter chain, authenticate the caller and decide between 401 and 403?

*Spring Security · Trace · Medium*

### SPRING-006

**14.** OrderService requires InventoryService and InventoryService requires OrderService through constructors. Why does startup fail and how would you break the cycle?

*Container and dependency injection · Debug · Medium*

### SPRING-011

**15.** Bind a client URL, timeout and retry limit from configuration. When would you choose validated @ConfigurationProperties over @Value?

*Boot configuration and startup · Code · Medium*

### SPRING-019

**16.** How does a Spring AOP proxy wrap a method call? Compare interface and subclass proxies when a method is final or private.

*Proxies and transactions · Explain · Medium*

### SPRING-034

**17.** An @Async report takes five seconds and its HTTP caller still waits five seconds. How do you determine whether the work moved to another thread?

*Async, caching and HTTP clients · Debug · Medium*

### SPRING-041

**18.** How would you divide tests for an order endpoint between plain JUnit, @WebMvcTest, @DataJpaTest and @SpringBootTest?

*Testing and diagnostics · Choose · Medium*

### SPRING-012

**19.** A timeout appears in packaged YAML, an active profile file, an environment variable and a command-line argument. Which wins and how can you prove it safely?

*Boot configuration and startup · Trace · Medium*

### SPRING-025

**20.** Compare a servlet filter, HandlerInterceptor, controller advice and a service aspect for request IDs, timing and exception handling.

*MVC and API contracts · Compare · Medium*

### SPRING-020

**21.** An inner REQUIRED service throws a runtime exception and the outer service catches it. Why can the caller still receive UnexpectedRollbackException?

*Proxies and transactions · Debug · Hard*

### SPRING-035

**22.** A cached invoice lookup takes tenant, invoice ID and locale. How would you choose a key and evict stale views after an update?

*Async, caching and HTTP clients · Design · Medium*

### SPRING-007

**23.** What happens from bean construction through dependency population, initialization, proxy wrapping and shutdown? Where should you open and close resources?

*Container and dependency injection · Trace · Medium*

### SPRING-026

**24.** Design a REST endpoint that creates an order and another that retrieves it. How do you choose status, Location, DTOs and missing-resource behavior?

*MVC and API contracts · Design · Medium*

### SPRING-031

**25.** A browser client sends a session cookie while a mobile client explicitly sends a bearer header. How do CSRF and CORS affect each flow?

*Spring Security · Compare · Medium*

## Ranks 26 to 50

### SPRING-036

**26.** Should an MVC service call a downstream API using RestClient or WebClient? What changes if the caller runs on a reactive event loop?

*Async, caching and HTTP clients · Choose · Medium*

### SPRING-042

**27.** Latency rises while CPU stays low and requests wait for database connections. What evidence would you gather before increasing the pool?

*Testing and diagnostics · Diagnose · Hard*

### SPRING-008

**28.** A singleton injects a prototype bean once. Why is it reused? How would you obtain a fresh instance per operation or share one per HTTP request?

*Container and dependency injection · Compare · Medium*

### SPRING-027

**29.** A JSON endpoint returns 415 for one request and 406 for another. Which headers, mappings and converters would you inspect?

*MVC and API contracts · Debug · Medium*

### SPRING-013

**30.** What does @SpringBootApplication combine? Why does moving the main class change which controllers appear?

*Boot configuration and startup · Explain · Easy*

### SPRING-037

**31.** A slow partner exhausts outbound HTTP connections. Where would you bound connection acquisition, connection establishment and response waiting?

*Async, caching and HTTP clients · Design · Hard*

### SPRING-032

**32.** A user can read another customer’s order by changing the ID even though the route requires authentication. How would you enforce ownership and test it?

*Spring Security · Debug · Medium*

### SPRING-043

**33.** How would you write a MockMvc test proving invalid input never reaches the service while a valid request returns 201?

*Testing and diagnostics · Code · Medium*

### SPRING-021

**34.** Two checkouts read the same available stock and both reserve the last item. Why might @Transactional alone be insufficient?

*Proxies and transactions · Choose · Hard*

### SPRING-038

**35.** An async task loses the request trace and writes outside the caller’s transaction. Which context should cross the executor boundary?

*Async, caching and HTTP clients · Debug · Medium*

### SPRING-044

**36.** Which Actuator endpoints would you expose for production diagnostics? How should liveness and readiness respond to a shared database outage?

*Testing and diagnostics · Design · Medium*

### SPRING-048

**37.** Five replicas run the same scheduled import. Compare fixed rate and fixed delay and prevent duplicate business effects.

*Scheduling and lifecycle · Design · Medium*

### SPRING-015

**38.** Calling one @Bean method from another creates a second client after enabling proxyBeanMethods=false. Why and how would you fix it?

*Boot configuration and startup · Debug · Medium*

### SPRING-028

**39.** Bind a path ID, optional page size and repeated sort parameters. How would you handle missing, nonnumeric and out-of-range inputs?

*MVC and API contracts · Code · Medium*

### SPRING-045

**40.** A transactional integration test passes, but production fails at commit. How would you force the failure to surface and verify stored state?

*Testing and diagnostics · Debug · Hard*

### SPRING-039

**41.** A controller returns Mono but calls a blocking JDBC driver. What makes the request path reactive and where would you isolate unavoidable blocking work?

*Async, caching and HTTP clients · Compare · Hard*

### SPRING-022

**42.** An email must only be requested after an order commits. When is @TransactionalEventListener sufficient and what failure window remains?

*Proxies and transactions · Design · Hard*

### SPRING-033

**43.** Where should a Spring resource server check token signature, issuer, audience and expiry? How do claims become authorities?

*Spring Security · Explain · Medium*

### SPRING-046

**44.** Boot startup rose from four seconds to forty after a release. How would you locate the slow initialization step and evaluate lazy initialization?

*Testing and diagnostics · Diagnose · Medium*

### SPRING-049

**45.** A Spring Batch import commits chunks of 100 and fails on record 237. What should restart process, and what if the writer called an external API?

*Scheduling and lifecycle · Trace · Hard*

### SPRING-016

**46.** Build a reusable default client that activates only when a library is present and a flag is enabled. How do you let applications override it and test the conditions?

*Boot configuration and startup · Code · Hard*

### SPRING-040

**47.** A burst fills an async executor queue and some reports disappear. How would you choose pool limits, rejection handling and failure reporting?

*Async, caching and HTTP clients · Diagnose · Hard*

### SPRING-047

**48.** A repository test passes on an embedded database but fails on PostgreSQL. How would you use Testcontainers with Spring Boot to close the gap?

*Testing and diagnostics · Choose · Medium*

### SPRING-029

**49.** A controller throws a domain exception and returns the expected error body, but a filter throwing the same exception returns HTML. Why?

*MVC and API contracts · Debug · Medium*

### SPRING-050

**50.** A deployment terminates a service while it handles requests and background work. How would you coordinate graceful shutdown within a fixed deadline?

*Scheduling and lifecycle · Design · Hard*

## By topic

- **Proxies and transactions** · [1](#spring-014) · [7](#spring-017) · [10](#spring-018) · [16](#spring-019) · [21](#spring-020) · [34](#spring-021) · [42](#spring-022)
- **Container and dependency injection** · [2](#spring-001) · [3](#spring-002) · [6](#spring-003) · [8](#spring-004) · [11](#spring-005) · [14](#spring-006) · [23](#spring-007) · [28](#spring-008)
- **Boot configuration and startup** · [4](#spring-009) · [12](#spring-010) · [15](#spring-011) · [19](#spring-012) · [30](#spring-013) · [38](#spring-015) · [46](#spring-016)
- **MVC and API contracts** · [5](#spring-023) · [9](#spring-024) · [20](#spring-025) · [24](#spring-026) · [29](#spring-027) · [39](#spring-028) · [49](#spring-029)
- **Spring Security** · [13](#spring-030) · [25](#spring-031) · [32](#spring-032) · [43](#spring-033)
- **Async, caching and HTTP clients** · [17](#spring-034) · [22](#spring-035) · [26](#spring-036) · [31](#spring-037) · [35](#spring-038) · [41](#spring-039) · [47](#spring-040)
- **Testing and diagnostics** · [18](#spring-041) · [27](#spring-042) · [33](#spring-043) · [36](#spring-044) · [40](#spring-045) · [44](#spring-046) · [48](#spring-047)
- **Scheduling and lifecycle** · [37](#spring-048) · [45](#spring-049) · [50](#spring-050)

## By exercise

- **Trace** · [1](#spring-014) · [5](#spring-023) · [7](#spring-017) · [13](#spring-030) · [19](#spring-012) · [23](#spring-007) · [45](#spring-049)
- **Compare** · [2](#spring-001) · [10](#spring-018) · [20](#spring-025) · [25](#spring-031) · [28](#spring-008) · [41](#spring-039)
- **Explain** · [3](#spring-002) · [16](#spring-019) · [30](#spring-013) · [43](#spring-033)
- **Diagnose** · [4](#spring-009) · [12](#spring-010) · [27](#spring-042) · [44](#spring-046) · [47](#spring-040)
- **Debug** · [6](#spring-003) · [11](#spring-005) · [14](#spring-006) · [17](#spring-034) · [21](#spring-020) · [29](#spring-027) · [32](#spring-032) · [35](#spring-038) · [38](#spring-015) · [40](#spring-045) · [49](#spring-029)
- **Choose** · [8](#spring-004) · [18](#spring-041) · [26](#spring-036) · [34](#spring-021) · [48](#spring-047)
- **Code** · [9](#spring-024) · [15](#spring-011) · [33](#spring-043) · [39](#spring-028) · [46](#spring-016)
- **Design** · [22](#spring-035) · [24](#spring-026) · [31](#spring-037) · [36](#spring-044) · [37](#spring-048) · [42](#spring-022) · [50](#spring-050)

## Ranking notes

Ranks estimate interview preparation value. The [HiLabs SDE 2 account](https://leetcode.com/discuss/post/7662240/hilabs-sde-2-interview-experience-aug-20-wqqx/) emphasizes injection, IoC and annotations. The [Yes Madam SDE 2 account](https://leetcode.com/discuss/post/7649722/yes-madam-interview-experience-sde-2-jan-6bvb/) reports lifecycle, cycles, injection choices and transactions. The [Rakuten Symphony account](https://leetcode.com/discuss/post/7290497/) connects auto-configuration with lifecycle and persistence. Individual reports cannot measure company-wide frequency. The checkout case leads because a candidate must predict an observable result and defend a repair. Specialized batch and deployment questions follow the more transferable request-path questions.
