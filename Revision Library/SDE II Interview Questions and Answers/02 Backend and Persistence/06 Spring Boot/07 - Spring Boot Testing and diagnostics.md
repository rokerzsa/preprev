# Spring Boot · Testing and diagnostics

[Spring Boot interview index](<00 - Spring Boot Interview Index.md>)

[Rank 18 · SPRING-041](#spring-041) · [Rank 27 · SPRING-042](#spring-042) · [Rank 33 · SPRING-043](#spring-043) · [Rank 36 · SPRING-044](#spring-044) · [Rank 40 · SPRING-045](#spring-045) · [Rank 44 · SPRING-046](#spring-046) · [Rank 48 · SPRING-047](#spring-047)

## SPRING-041

How would you divide tests for an order endpoint between plain JUnit, @WebMvcTest, @DataJpaTest and @SpringBootTest?

*Rank 18 · Testing and diagnostics · Choose · Medium*

> [!success]- Interview answer
>
> I split tests by the failure I need to detect. Plain JUnit checks business decisions with explicit collaborators. @WebMvcTest loads MVC infrastructure and selected web components. @DataJpaTest exercises mappings and queries against a database. @SpringBootTest loads the application configuration for interactions across those boundaries.

> [!example]- Reasoning and worked example
>
> For POST /orders, use a plain test for discount rounding. In the MVC slice replace the service with a test double, submit an invalid item and verify 400 with zero service calls. In a JPA slice persist two orders with one unique reference and flush so the database checks the constraint. Run a full application test with RANDOM_PORT and the production database engine in a disposable environment to verify the real duplicate becomes a 409 over HTTP.

> [!question]- Interviewer follow-ups
>
> **Does @SpringBootTest always open a port?** No. The default mock web environment does not start a listening server.
>
> **Will a test transaction undo a real HTTP request?** The server normally commits on a different thread. Clean up explicitly or isolate the data.
>
> **Why might the MVC test get 403 before validation?** Security filters can reject the request first. Provide the intended authentication and CSRF token where applicable.

> [!hint]- Quick revision
>
> Choose the smallest test that executes the mechanism capable of failing.
>
> **Search terms** · test slices, WebMvcTest, DataJpaTest, SpringBootTest
>
> [Reference](https://docs.spring.io/spring-boot/reference/testing/spring-boot-applications.html)
>
> [Related question SPRING-024](<04 - Spring Boot MVC and API contracts.md#spring-024>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-042

Latency rises while CPU stays low and requests wait for database connections. What evidence would you gather before increasing the pool?

*Rank 27 · Testing and diagnostics · Diagnose · Hard*

> [!success]- Interview answer
>
> Low CPU is compatible with many threads waiting. I’d compare pool utilization, pending borrowers, acquisition latency and connection hold time against throughput. Then I’d correlate traces and thread dumps with database sessions, lock waits and slow queries before changing the pool.

> [!example]- Reasoning and worked example
>
> A pool of 20 handles 100 checkouts per second with a mean hold of 50 ms. That requires roughly five busy connections on average. Move a 250 ms remote call inside the section holding a connection and demand rises to about 30 at the same arrival rate. If pending borrowers rise while SQL time stays flat and traces show HTTP waits after the first SQL statement, shorten the transaction where consistency permits. Repeat the load and compare acquisition p95 and error rate.

> [!question]- Interviewer follow-ups
>
> **How would you distinguish a leak?** After traffic drains, borrowed connections remain in use. Inspect checkout stacks and missing close paths.
>
> **What could make SQL suddenly slower?** Check lock blockers, plan changes and database resource saturation over the same window.
>
> **When would you increase the pool?** After verifying spare database capacity and the aggregate connection budget across replicas, test a small increase under comparable load.

> [!hint]- Quick revision
>
> Estimate demand as arrival rate times hold time. Find where borrowed time goes.
>
> **Search terms** · HikariCP, connection pool, latency, acquisition time
>
> [Reference](https://docs.spring.io/spring-boot/reference/actuator/metrics.html)
>
> [Related question SPRING-018](<03 - Spring Boot Proxies and transactions.md#spring-018>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-043

How would you write a MockMvc test proving invalid input never reaches the service while a valid request returns 201?

*Rank 33 · Testing and diagnostics · Code · Medium*

> [!success]- Interview answer
>
> I’d run the POST through MockMvc with the actual request mapping and validator. Supply the authentication and CSRF token required by the endpoint so the test reaches binding. Replace the service with a mock and assert both the response and whether a command was dispatched.

> [!example]- Reasoning and worked example
>
> ~~~java
> mvc.perform(post("/orders").with(user("alice")).with(csrf())
>         .contentType(APPLICATION_JSON).content(invalid))
>     .andExpect(status().isBadRequest())
>     .andExpect(jsonPath("$.code").value("INVALID_ORDER"));
> verifyNoInteractions(service);
>
> when(service.create(any())).thenReturn(new OrderView("A"));
> mvc.perform(post("/orders").with(user("alice")).with(csrf())
>         .contentType(APPLICATION_JSON).content(valid))
>     .andExpect(status().isCreated())
>     .andExpect(jsonPath("$.reference").value("A"));
> verify(service).create(new CreateOrder("A", List.of(new Item(1))));
> ~~~
>
> Use a secured MVC slice accepting an authenticated session, Spring Security test helpers, the validation advice and value records from the nested-item example. Send reference A with quantity zero, then change only the quantity to one. The first request is readable JSON but fails validation. The second must bind to the exact command shown. A 403 on both requests points to an earlier security decision.

> [!question]- Interviewer follow-ups
>
> **What does user prove?** It supplies a test identity. It does not test password verification or token decoding.
>
> **Why check the error code?** A malformed fixture can also return 400 while entirely missing nested validation.
>
> **What remains untested?** The service implementation, persistence and live HTTP transport require other tests.

> [!hint]- Quick revision
>
> Pass security deliberately, change one field and inspect the service boundary.
>
> **Search terms** · MockMvc, validation, Mockito, CSRF
>
> [Reference](https://docs.spring.io/spring-framework/reference/testing/mockmvc.html)
>
> [Related question SPRING-024](<04 - Spring Boot MVC and API contracts.md#spring-024>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-044

Which Actuator endpoints would you expose for production diagnostics? How should liveness and readiness respond to a shared database outage?

*Rank 36 · Testing and diagnostics · Design · Medium*

> [!success]- Interview answer
>
> I’d expose minimal health groups for probes and restrict metrics and diagnostics to authorized operators on a protected network. Liveness asks whether restarting this instance can help. Readiness asks whether it should receive traffic. A shared database outage is a poor liveness signal because restarting every replica adds load.

> [!example]- Reasoning and worked example
>
> Suppose all six replicas lose the same database. Keep liveness up while the processes can recover. If all useful routes need that database, deliberately fail readiness after a bounded check and account for what the gateway does with zero healthy backends. If cached reads still work, consider keeping readiness up and returning 503 only for affected routes. Restore traffic gradually and watch connection recovery.

> [!question]- Interviewer follow-ups
>
> **Does adding a health indicator automatically put it in readiness?** Verify group membership explicitly. Shared dependencies need a policy decision.
>
> **Why probe the application port?** A separate management listener may still answer when the main listener is exhausted.
>
> **Would you expose env or heapdump publicly?** No. Limit sensitive diagnostics to controlled investigations and avoid exposing secrets.

> [!hint]- Quick revision
>
> Restart for local failure. Route according to useful capacity. Protect diagnostic data.
>
> **Search terms** · Actuator, liveness, readiness, health groups
>
> [Reference](https://docs.spring.io/spring-boot/reference/actuator/endpoints.html)
>
> [Related question SPRING-042](<07 - Spring Boot Testing and diagnostics.md#spring-042>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-045

A transactional integration test passes, but production fails at commit. How would you force the failure to surface and verify stored state?

*Rank 40 · Testing and diagnostics · Debug · Hard*

> [!success]- Interview answer
>
> A test-managed transaction can enclose the service and roll back at test end. That can hide deferred SQL and commit checks. I’d flush to force pending SQL, then exercise an actual commit and read the result independently. A flush alone cannot prove durability.

> [!example]- Reasoning and worked example
>
> ~~~java
> @Test
> @Transactional
> void persists() {
>     service.place("A");
>     entityManager.flush();
>     TestTransaction.flagForCommit();
>     TestTransaction.end();
>     assertEquals(1, jdbc.queryForObject(
>         "select count(*) from orders where reference = ?", Integer.class, "A"));
> }
> ~~~
>
> Use an isolated database and remove committed fixtures afterward. For a deferred constraint, insert an invalid reference, flush and then assert that ending the transaction raises the expected constraint failure. Query through a fresh transaction and verify zero rows. An alternative is to remove the test transaction and let the proxied service own commit, making the exception visible at the call site.

> [!question]- Interviewer follow-ups
>
> **Why can reading the entity back be misleading?** The same persistence context can return a managed object without checking committed storage.
>
> **Will REQUIRES_NEW data disappear with test rollback?** Its independent commit can survive and needs cleanup.
>
> **How would you test vendor-specific deferral?** Use the production engine and actual migrations, then check the underlying constraint name.

> [!hint]- Quick revision
>
> Flush sends SQL. Commit decides durability. An independent read checks the result.
>
> **Search terms** · TestTransaction, flush, commit, rollback, integration test
>
> [Reference](https://docs.spring.io/spring-framework/reference/testing/testcontext-framework/tx.html)
>
> [Related question SPRING-041](<07 - Spring Boot Testing and diagnostics.md#spring-041>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-046

Boot startup rose from four seconds to forty after a release. How would you locate the slow initialization step and evaluate lazy initialization?

*Rank 44 · Testing and diagnostics · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d compare the same startup milestones for both builds under equivalent CPU limits, configuration and dependency availability. Separate JVM startup, context refresh, runners and readiness. Instrument Spring startup steps, inspect long bean creation paths and correlate them with thread samples and outbound calls.

> [!example]- Reasoning and worked example
>
> ~~~java
> var app = new SpringApplication(OrdersApplication.class);
> app.setApplicationStartup(new BufferingApplicationStartup(4096));
> app.run(args);
> ~~~
>
> Collect a startup snapshot in a restricted diagnostic environment using the Actuator startup endpoint. Suppose refresh grew by 36 seconds. Three sequential metadata calls each hit a 12-second timeout inside one initializer. Confirm with trace timestamps and a controlled stub. Avoid summing nested step durations. Fix the dependency or defer optional warming, then measure both time to readiness and the first real request.

> [!question]- Interviewer follow-ups
>
> **When would lazy initialization hurt?** It can move latency or configuration failures to the first customer request.
>
> **What if Spring steps are fast but readiness is late?** Check runners, probe timing and orchestration events separately.
>
> **Why capture more than one launch?** Cold caches, image pulls and transient network failures can distort one measurement.

> [!hint]- Quick revision
>
> Time each milestone, trace the longest path and measure the first request too.
>
> **Search terms** · ApplicationStartup, startup endpoint, lazy initialization, readiness
>
> [Reference](https://docs.spring.io/spring-boot/reference/features/spring-application.html)
>
> [Related question SPRING-007](<01 - Spring Boot Container and dependency injection.md#spring-007>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-047

A repository test passes on an embedded database but fails on PostgreSQL. How would you use Testcontainers with Spring Boot to close the gap?

*Rank 48 · Testing and diagnostics · Choose · Medium*

> [!success]- Interview answer
>
> I’d reproduce the failing query on a disposable PostgreSQL instance matching the production major version and relevant extensions. Wire the container into the repository test, keep the real migration chain and verify which database the test actually uses. An embedded substitute can hide dialect and constraint differences.

> [!example]- Reasoning and worked example
>
> Suppose the repository filters a jsonb column using a PostgreSQL operator. In a JPA slice, use a PostgreSQL container with Boot’s spring-boot-testcontainers module and @ServiceConnection. Select @AutoConfigureTestDatabase(replace = NONE) to make the choice of database explicit. Include the PostgreSQL driver and migration integration. Apply migrations from an empty schema, verify JDBC metadata names PostgreSQL, insert matching and nonmatching rows, flush and clear, then check that the repository returns only the matching ID.

> [!question]- Interviewer follow-ups
>
> **What if service connections are unavailable?** Supply JDBC URL and credentials from the running container via @DynamicPropertySource.
>
> **Why avoid ORM create-drop here?** Generated tables can omit migration-defined indexes, constraints and extensions involved in the defect.
>
> **Does a green container test guarantee production performance?** No. Plans depend on volume, statistics and configuration. Use representative data for plan analysis.

> [!hint]- Quick revision
>
> Match the engine and schema, verify the connection and execute the real repository query.
>
> **Search terms** · Testcontainers, PostgreSQL, service connection, database replacement
>
> [Reference](https://docs.spring.io/spring-boot/reference/testing/testcontainers.html)
>
> [Related question SPRING-045](<07 - Spring Boot Testing and diagnostics.md#spring-045>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)
