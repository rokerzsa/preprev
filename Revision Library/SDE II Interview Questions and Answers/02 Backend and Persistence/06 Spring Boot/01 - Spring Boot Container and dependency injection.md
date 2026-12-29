# Spring Boot · Container and dependency injection

[Spring Boot interview index](<00 - Spring Boot Interview Index.md>)

[Rank 2 · SPRING-001](#spring-001) · [Rank 3 · SPRING-002](#spring-002) · [Rank 6 · SPRING-003](#spring-003) · [Rank 8 · SPRING-004](#spring-004) · [Rank 11 · SPRING-005](#spring-005) · [Rank 14 · SPRING-006](#spring-006) · [Rank 23 · SPRING-007](#spring-007) · [Rank 28 · SPRING-008](#spring-008)

## SPRING-001

What does Spring Boot add to Spring? Walk me from running main to an embedded server accepting requests.

*Rank 2 · Container and dependency injection · Compare · Easy*

> [!success]- Interview answer
>
> Spring supplies the container that builds objects, resolves dependencies and applies infrastructure such as transaction advice. Boot packages compatible dependencies into starters and selects configuration from the classpath, environment and existing beans. SpringApplication prepares the environment, creates the appropriate context and refreshes it. In a servlet web application the context creates and starts the embedded server during startup.

> [!example]- Reasoning and worked example
>
> ~~~java
> @SpringBootApplication
> public class OrdersApplication {
>     public static void main(String[] args) {
>         SpringApplication.run(OrdersApplication.class, args);
>     }
> }
> ~~~
>
> Start with a conventional MVC starter and its embedded servlet server. Boot detects a servlet application, registers eligible configuration and wires a dispatcher for HTTP requests. Compare with a non-web context using spring.main.web-application-type=none. The same service beans can still run without a listening HTTP port. Check the condition report when a dependency changes this outcome.

> [!question]- Interviewer follow-ups
>
> **Can the port open before the application is ready?** Yes. Startup runners can still be working. Route traffic using readiness rather than a bare socket check.
>
> **Is the combined annotation compulsory?** You can supply configuration, auto-configuration and component registration separately.
>
> **Does a starter scan my classes?** A starter groups dependencies. Configuration and scanning determine which application classes become beans.

> [!hint]- Quick revision
>
> Follow dependencies, environment, context refresh, server startup and readiness.
>
> **Search terms** · SpringApplication, starter, embedded server, auto-configuration, startup
>
> [Reference](https://docs.spring.io/spring-boot/reference/using/using-the-springbootapplication-annotation.html)
>
> [Related question SPRING-002](<01 - Spring Boot Container and dependency injection.md#spring-002>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-002

What are inversion of control and dependency injection? Show how constructor injection changes the way you build and test a payment service.

*Rank 3 · Container and dependency injection · Explain · Easy*

> [!success]- Interview answer
>
> Inversion of control means the container coordinates object creation and wiring. Dependency injection is how a service receives its collaborators from outside. I put required collaborators in the constructor so the service is usable immediately, can keep final references and can be tested with a small fake.

> [!example]- Reasoning and worked example
>
> ~~~java
> interface Gateway { boolean charge(int cents); }
> @Service
> class Payment {
>     private final Gateway gateway;
>     Payment(Gateway gateway) { this.gateway = gateway; }
>     boolean pay(int cents) {
>         return cents > 0 && gateway.charge(cents);
>     }
> }
> ~~~
>
> Register one Gateway implementation and scan Payment. Spring resolves the single constructor without an explicit Autowired annotation. In a unit test, construct Payment with a fake such as new Payment(cents -> cents <= 500). A payment of 400 succeeds and 600 fails. For zero, check that the fake receives no call. This isolates the decision logic. A context test must separately prove that the production gateway is registered.

> [!question]- Interviewer follow-ups
>
> **Why might an injected field be null in a constructor?** Field injection occurs after construction. Constructor parameters arrive before the body runs.
>
> **When is setter injection appropriate?** It can express an optional collaborator if the object has a valid default behavior.
>
> **Will new Payment get Spring transaction advice?** Direct construction bypasses container-managed proxies. Obtain the configured bean when testing interception.

> [!hint]- Quick revision
>
> Identify who constructs the object and which dependencies it needs before first use.
>
> **Search terms** · IoC, constructor injection, field injection, unit test, dependency injection
>
> [Reference](https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-collaborators.html)
>
> [Related question SPRING-014](<03 - Spring Boot Proxies and transactions.md#spring-014>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-003

Two PaymentGateway beans implement one interface. How can you select a default, override it for refunds and inject all gateways?

*Rank 6 · Container and dependency injection · Debug · Easy*

> [!success]- Interview answer
>
> I’d mark the usual gateway primary and qualify the refund dependency explicitly. For routing, I’d inject all eligible gateways as a map. That keeps the default choice separate from the list of supported providers.

> [!example]- Reasoning and worked example
>
> ~~~java
> @Bean @Primary PaymentGateway cards() { return new CardGateway(); }
> @Bean @Qualifier("refund") PaymentGateway bank() { return new BankGateway(); }
>
> @Bean
> Router router(PaymentGateway standard,
>               @Qualifier("refund") PaymentGateway reversals,
>               Map<String, PaymentGateway> gateways) {
>     return new Router(standard, reversals, gateways);
> }
> ~~~
>
> With these two definitions, standard gets cards and reversals gets bank. The map has keys cards and bank, not refund. I’d assert both identities in a context test. For an external payment API I’d map stable provider codes to gateways explicitly so a Java method rename cannot break saved routes.

> [!question]- Interviewer follow-ups
>
> **What if both are primary?** A single unconstrained injection point becomes ambiguous.
>
> **Can several beans share a qualifier?** Yes. A qualified list can intentionally collect the matching subset.
>
> **Does @Order choose the default?** It can sort an injected list. Use primary or explicit selection for a single dependency.

> [!hint]- Quick revision
>
> A qualifier narrows candidates. Primary resolves a single choice. A map preserves all eligible names.
>
> **Search terms** · primary, qualifier, multiple beans, routing
>
> [Reference](https://docs.spring.io/spring-framework/reference/core/beans/annotation-config/autowired-primary.html)
>
> [Related question SPRING-002](<01 - Spring Boot Container and dependency injection.md#spring-002>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-004

When would you register a class with @Bean instead of @Component? What do @Service and @Repository add?

*Rank 8 · Container and dependency injection · Choose · Easy*

> [!success]- Interview answer
>
> I use a scanned component for an application class with straightforward construction. A @Bean method gives me control of construction when I cannot annotate the class or need a factory. Both register managed objects. @Service communicates business intent. @Repository identifies persistence code and can participate in exception translation when the translation infrastructure is installed.

> [!example]- Reasoning and worked example
>
> ~~~java
> @Configuration(proxyBeanMethods = false)
> class TimeConfig {
>     @Bean Clock clock() { return Clock.systemUTC(); }
> }
>
> @Service
> class Billing {
>     private final Clock clock;
>     Billing(Clock clock) { this.clock = clock; }
>     LocalDate today() { return LocalDate.now(clock); }
> }
> ~~~
>
> For a midnight billing dispute, pass Clock.fixed(Instant.parse("2026-01-01T00:15:00Z"), ZoneOffset.UTC) directly to Billing. The result is January 1 even if the developer runs the test months later. If the business bills in Los Angeles the same instant falls on December 31 there. Decide the billing zone explicitly.

> [!question]- Interviewer follow-ups
>
> **Does @Service start a transaction?** No. Transaction management needs its own configuration and boundary.
>
> **What if the configuration is outside scanning?** Import or register it explicitly.
>
> **Why inject a factory method argument instead of calling clock() directly?** With proxyBeanMethods disabled a direct Java call runs the factory again.

> [!hint]- Quick revision
>
> Choose who constructs the object, then decide which role to communicate.
>
> **Search terms** · stereotypes, component scan, factory method, repository
>
> [Reference](https://docs.spring.io/spring-framework/reference/core/beans/classpath-scanning.html)
>
> [Related question SPRING-002](<01 - Spring Boot Container and dependency injection.md#spring-002>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-005

A singleton service stores the current customer ID in a field. Show how concurrent requests can mix customers and redesign the service.

*Rank 11 · Container and dependency injection · Debug · Easy*

> [!success]- Interview answer
>
> A Spring singleton gives callers the same instance for that bean definition in one container. Its methods can run concurrently. I’d keep shared dependencies in final fields and pass the authorized customer ID down the call stack. Each invocation then has its own ID.

> [!example]- Reasoning and worked example
>
> ~~~java
> class Lookup {
>     private String current;
>     String unsafe(String id, Runnable pause) {
>         current = id;
>         pause.run();
>         return current;
>     }
>     String isolated(String id, Runnable pause) {
>         pause.run();
>         return id;
>     }
> }
> ~~~
>
> Pause request A after it assigns Alice. Let request B assign Bob and complete. Resume A. Both calls to unsafe return Bob. If the return value feeds a repository query, A can see B’s orders. Repeat with isolated and A returns Alice. Use latches to force that schedule in a regression test.

> [!question]- Interviewer follow-ups
>
> **Would volatile help?** It makes the overwrite visible without preserving ownership.
>
> **Why avoid synchronizing the entire lookup?** It serializes unrelated customers, potentially across slow database calls.
>
> **When would request scope help?** A request-scoped collaborator can hold request metadata. Pass an explicit snapshot to background work that outlives the request.

> [!hint]- Quick revision
>
> Scope controls sharing. Keep request data local to each call.
>
> **Search terms** · singleton, race condition, thread safety, request scope
>
> [Reference](https://docs.spring.io/spring-framework/reference/core/beans/factory-scopes.html)
>
> [Related question SPRING-002](<01 - Spring Boot Container and dependency injection.md#spring-002>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-006

OrderService requires InventoryService and InventoryService requires OrderService through constructors. Why does startup fail and how would you break the cycle?

*Rank 14 · Container and dependency injection · Debug · Medium*

> [!success]- Interview answer
>
> To construct OrderService, Spring must first supply InventoryService. Its constructor immediately needs the unfinished OrderService. Neither instance exists to inject. I’d identify the workflow that needs both capabilities and move it into a coordinator that depends on two independent services.

> [!example]- Reasoning and worked example
>
> ~~~java
> @Service
> class CheckoutFlow {
>     private final InventoryService stock;
>     private final OrderService orders;
>     CheckoutFlow(InventoryService stock, OrderService orders) {
>         this.stock = stock;
>         this.orders = orders;
>     }
>     @Transactional
>     public void place(String sku) {
>         stock.reserve(sku);
>         orders.create(sku);
>     }
> }
> ~~~
>
> Remove the back references. Inventory reserves by SKU and orders records the purchase. Both can be constructed before CheckoutFlow. Call place through the managed proxy and have both writes participate in its transaction. An escaping runtime failure then rolls back the reservation. If inventory only needs an order lookup, extracting a narrow query service may be a smaller change.

> [!question]- Interviewer follow-ups
>
> **Would an interface alone fix it?** No. If the same implementations still require each other the construction graph is unchanged.
>
> **What does @Lazy on an injection point buy?** A proxy defers target resolution. Calling it in the constructor can recreate the failure.
>
> **What if inventory is remote?** A local rollback cannot undo its reservation. Plan an idempotent release or expiry.

> [!hint]- Quick revision
>
> Draw constructor arrows and move the shared workflow above both services.
>
> **Search terms** · constructor cycle, circular dependency, lazy injection, orchestration
>
> [Reference](https://docs.spring.io/spring-framework/reference/core/beans/dependencies/factory-collaborators.html)
>
> [Related question SPRING-014](<03 - Spring Boot Proxies and transactions.md#spring-014>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-007

What happens from bean construction through dependency population, initialization, proxy wrapping and shutdown? Where should you open and close resources?

*Rank 23 · Container and dependency injection · Trace · Medium*

> [!success]- Interview answer
>
> For an ordinary singleton Spring resolves constructor arguments, constructs the target, populates remaining injection points and invokes initialization callbacks. A common auto-proxy creator then exposes a wrapped reference to consumers. I’d acquire resources only once configuration is available and give the component that owns each resource a shutdown hook.

> [!example]- Reasoning and worked example
>
> ~~~java
> @Component
> class Workers {
>     private ExecutorService pool;
>     @PostConstruct void open() {
>         pool = Executors.newFixedThreadPool(2);
>     }
>     @PreDestroy void close() { pool.shutdown(); }
> }
> ~~~
>
> With Jakarta lifecycle callbacks enabled, the constructor runs before open. Another bean using the fully initialized Workers receives a ready instance. On normal context close, shutdown rejects new tasks and lets accepted tasks finish. For a service with a shutdown deadline, stop ingress first, await termination for a bounded period and handle unfinished tasks explicitly.

> [!question]- Interviewer follow-ups
>
> **Will @Transactional on open establish a transaction?** Do not rely on it. Initialization normally runs before the final proxy is exposed.
>
> **What if several init mechanisms are configured with different methods?** The usual order is PostConstruct, InitializingBean.afterPropertiesSet, then the custom init method.
>
> **Does shutdown always run?** Abrupt process loss can skip callbacks. Persist important job state and make retries safe.

> [!hint]- Quick revision
>
> Construct, populate, initialize, expose and destroy. Verify who owns the resource.
>
> **Search terms** · bean lifecycle, PostConstruct, PreDestroy, proxy wrapping
>
> [Reference](https://docs.spring.io/spring-framework/reference/core/beans/factory-nature.html)
>
> [Related question SPRING-008](<01 - Spring Boot Container and dependency injection.md#spring-008>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-008

A singleton injects a prototype bean once. Why is it reused? How would you obtain a fresh instance per operation or share one per HTTP request?

*Rank 28 · Container and dependency injection · Compare · Medium*

> [!success]- Interview answer
>
> The singleton’s constructor runs once. Its prototype dependency is resolved at that injection point, so the same object is reused by later calls. For a fresh object per operation I’d inject ObjectProvider and resolve it inside the method. For a shared object within one HTTP request I’d use request scope and a scoped proxy.

> [!example]- Reasoning and worked example
>
> ~~~java
> @Component
> @Scope("prototype")
> class Scratch {}
>
> @Service
> class Processor {
>     private final ObjectProvider<Scratch> provider;
>     Processor(ObjectProvider<Scratch> provider) { this.provider = provider; }
>     Scratch begin() { return provider.getObject(); }
> }
> ~~~
>
> Call begin twice through one Processor and assert distinct identities. If parse and validate must share intermediate state, obtain one Scratch and pass it to both. With a request-scoped target, two collaborators using the same proxy within request A resolve the same target. Request B gets a different target. Compare target state or IDs because the proxy reference can be shared.

> [!question]- Interviewer follow-ups
>
> **Who closes a prototype’s resources?** The client must arrange cleanup. Spring does not normally run its destruction callbacks after delivery.
>
> **Does a provider always give a fresh object?** It follows the target scope. A singleton lookup still returns the shared instance.
>
> **Can a worker use the request proxy later?** The request scope may be inactive. Pass the necessary immutable data explicitly.

> [!hint]- Quick revision
>
> Count lookups, identify the target scope and assign cleanup responsibility.
>
> **Search terms** · prototype, ObjectProvider, request scope, scoped proxy
>
> [Reference](https://docs.spring.io/spring-framework/reference/core/beans/factory-scopes.html)
>
> [Related question SPRING-005](<01 - Spring Boot Container and dependency injection.md#spring-005>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)
