# Spring Boot · Boot configuration and startup

[Spring Boot interview index](<00 - Spring Boot Interview Index.md>)

[Rank 4 · SPRING-009](#spring-009) · [Rank 12 · SPRING-010](#spring-010) · [Rank 15 · SPRING-011](#spring-011) · [Rank 19 · SPRING-012](#spring-012) · [Rank 30 · SPRING-013](#spring-013) · [Rank 38 · SPRING-015](#spring-015) · [Rank 46 · SPRING-016](#spring-016)

## SPRING-009

Adding a library changed which beans Boot creates. How does auto-configuration decide what applies and when does it back off?

*Rank 4 · Boot configuration and startup · Diagnose · Medium*

> [!success]- Interview answer
>
> Boot imports candidate configurations and evaluates conditions against the environment, available classes and bean definitions. A dependency can satisfy a class condition. A user bean can independently prevent a default bean from being registered. I’d compare the condition reports across the two builds before excluding anything.

> [!example]- Reasoning and worked example
>
> ~~~java
> @Bean
> @ConditionalOnMissingBean(Clock.class)
> Clock defaultClock() { return Clock.systemUTC(); }
> ~~~
>
> Imagine this method inside an auto-configuration conditional on a scheduling library. Without the jar, the enclosing configuration fails its class check. Add the jar and the default clock appears. Supply a fixed Clock in user configuration and the method backs off. Run with --debug and look for the matching class and the bean name in the negative method match. Other methods can still apply.

> [!question]- Interviewer follow-ups
>
> **Does @Primary stop creation?** No. It influences selection among existing candidates.
>
> **Why declare Clock instead of Object?** Conditions may need the declared type before the factory runs.
>
> **Would you exclude the whole configuration?** Only if its entire feature is unwanted. A supported property or replacement bean usually has a smaller impact.

> [!hint]- Quick revision
>
> Check the enclosing class first, then the individual bean condition.
>
> **Search terms** · auto-configuration, conditions, backoff, debug
>
> [Reference](https://docs.spring.io/spring-boot/reference/using/auto-configuration.html)
>
> [Related question SPRING-001](<01 - Spring Boot Container and dependency injection.md#spring-001>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-010

The same JAR runs locally but staging reports a missing TaxClient. How do you distinguish scanning, profile, conditional registration and creation failures?

*Rank 12 · Boot configuration and startup · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d start with the deepest cause in the startup exception. An unsatisfied constructor argument can mean no matching definition or a registered dependency that failed during construction. I’d compare the active profiles, effective properties and startup configuration of the two launches before changing annotations.

> [!example]- Reasoning and worked example
>
> ~~~java
> @Bean
> @Profile("staging")
> @ConditionalOnProperty(prefix = "tax", name = "enabled", havingValue = "true")
> TaxClient taxClient() { return new TaxClient(); }
> ~~~
>
> Assume local uses a separate stub. Confirm the staging configuration is scanned or imported. An active profile named stage misses staging. With staging active, a missing tax.enabled still prevents registration. Inspect the condition report for the property outcome. If the factory instead throws while loading a certificate, follow the creation exception to the failing resource. Widening scanning will not repair the certificate.

> [!question]- Interviewer follow-ups
>
> **What if the class is on the classpath?** It still needs a registration path such as scanning, import or a factory.
>
> **Does the condition report list every unscanned component?** No. Check package roots and configuration imports separately.
>
> **How do you prevent recurrence?** Start a small context with staging properties in CI and assert exactly one usable TaxClient.

> [!hint]- Quick revision
>
> Separate discovery, eligibility, construction and candidate selection.
>
> **Search terms** · missing bean, profiles, component scanning, startup failure
>
> [Reference](https://docs.spring.io/spring-boot/reference/features/profiles.html)
>
> [Related question SPRING-009](<02 - Spring Boot Boot configuration and startup.md#spring-009>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-011

Bind a client URL, timeout and retry limit from configuration. When would you choose validated @ConfigurationProperties over @Value?

*Rank 15 · Boot configuration and startup · Code · Medium*

> [!success]- Interview answer
>
> I’d bind related settings to one immutable record, validate it during startup and inject it into the client. That gives callers a URI, a Duration and a bounded retry count. I’d use @Value for an isolated scalar when a grouped configuration contract adds little.

> [!example]- Reasoning and worked example
>
> ~~~java
> @Validated
> @ConfigurationProperties("tax")
> record TaxSettings(@NotNull URI url, @NotNull Duration timeout,
>                    @NotNull @Min(0) @Max(3) Integer retries) {
>     @AssertTrue
>     public boolean isUsable() {
>         return url != null && "https".equalsIgnoreCase(url.getScheme())
>             && url.getHost() != null && timeout != null
>             && !timeout.isNegative() && !timeout.isZero();
>     }
> }
> ~~~
>
> Register with @EnableConfigurationProperties(TaxSettings.class) on a configuration class and include a validation provider. Bind tax.url=https://tax.example, tax.timeout=250ms and tax.retries=2. The client gets a quarter-second timeout. With two retries after the first attempt, three full timeouts consume 750 ms before backoff. Reject a relative URL, zero timeout or four retries before serving requests.

> [!question]- Interviewer follow-ups
>
> **Why Integer instead of int?** Missing input stays null so validation can distinguish omission from an explicit zero.
>
> **Does binding configure the HTTP client automatically?** No. Apply the bound timeout and retry policy when constructing the client.
>
> **Would every POST use these retries?** Only with safe replay semantics and enough time left in the caller’s deadline.

> [!hint]- Quick revision
>
> Bind a group, validate meaning and units, then wire the values into the client.
>
> **Search terms** · configuration properties, duration, validation, Value
>
> [Reference](https://docs.spring.io/spring-boot/reference/features/external-config.html)
>
> [Related question SPRING-010](<02 - Spring Boot Boot configuration and startup.md#spring-010>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-012

A timeout appears in packaged YAML, an active profile file, an environment variable and a command-line argument. Which wins and how can you prove it safely?

*Rank 19 · Boot configuration and startup · Trace · Medium*

> [!success]- Interview answer
>
> In an ordinary SpringApplication launch with command-line properties enabled, command-line options override environment variables, which override configuration files. Within a location, the active profile variant overrides the base file. I’d verify the effective value and the winning property source in the actual deployment.

> [!example]- Reasoning and worked example
>
> Put tax.timeout=2s in packaged defaults, 1s in packaged application-staging.yaml, TAX_TIMEOUT=750ms in the environment and --tax.timeout=300ms in the launch arguments. With staging active the bound timeout is 300 ms. Remove the option and expect 750 ms. Remove the environment override and expect 1 s. In a restricted diagnostic session inspect the specific property’s origin through the environment endpoint if enabled. Verify the bound Duration separately and avoid dumping all environment values.

> [!question]- Interviewer follow-ups
>
> **What if command-line binding was disabled?** The argument no longer supplies a property and the environment wins in this example.
>
> **Does a packaged profile always beat an external base file?** No. Location precedence also matters. An external application file can override packaged profile defaults.
>
> **What if the bound value is correct but the request still takes two seconds?** Trace the client using that setting and distinguish retries, pool waits and read timeouts.

> [!hint]- Quick revision
>
> Check property source precedence, profile and location, then confirm what the client consumes.
>
> **Search terms** · property precedence, YAML, environment variables, command line
>
> [Reference](https://docs.spring.io/spring-boot/reference/features/external-config.html)
>
> [Related question SPRING-011](<02 - Spring Boot Boot configuration and startup.md#spring-011>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-013

What does @SpringBootApplication combine? Why does moving the main class change which controllers appear?

*Rank 30 · Boot configuration and startup · Explain · Easy*

> [!success]- Interview answer
>
> @SpringBootApplication combines @SpringBootConfiguration, @EnableAutoConfiguration and @ComponentScan. By default the annotated class’s package becomes the component scan root. Moving that class can leave a sibling controller outside the scan even though the server and MVC infrastructure still start.

> [!example]- Reasoning and worked example
>
> With the application class in com.shop, scanning reaches com.shop.orders.OrderController and com.shop.billing.BillingService. Move it to com.shop.billing and the orders package falls outside the default scan. Inspect registered request mappings to distinguish an absent controller from a wrong URL. Restore a common root or declare explicit scanBasePackageClasses with marker types for both packages.

> [!question]- Interviewer follow-ups
>
> **Does scanBasePackages redirect every persistence scan?** No. Entity and repository discovery have separate defaults and configuration. Check the auto-configuration base package too.
>
> **Why avoid the unnamed default package?** Scanning can encompass unrelated classes from many jars and make startup expensive or unpredictable.
>
> **How can a controller slice miss the regression?** A test explicitly selecting the controller may register it independently. Also assert the route in a context bootstrapped from the real application class.

> [!hint]- Quick revision
>
> Locate the annotated class and draw its package subtree. Verify the actual mappings.
>
> **Search terms** · SpringBootApplication, component scanning, package root, 404
>
> [Reference](https://docs.spring.io/spring-boot/reference/using/using-the-springbootapplication-annotation.html)
>
> [Related question SPRING-010](<02 - Spring Boot Boot configuration and startup.md#spring-010>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-015

Calling one @Bean method from another creates a second client after enabling proxyBeanMethods=false. Why and how would you fix it?

*Rank 38 · Boot configuration and startup · Debug · Medium*

> [!success]- Interview answer
>
> A full configuration class normally intercepts calls between eligible @Bean methods to resolve managed instances. With proxyBeanMethods disabled the call becomes ordinary Java. Calling the factory again can allocate another client outside the intended lifecycle. I’d declare the dependency as a factory method parameter.

> [!example]- Reasoning and worked example
>
> ~~~java
> @Configuration(proxyBeanMethods = false)
> class ClientConfig {
>     @Bean Client client() { return new Client(); }
>     @Bean Billing billing(Client client) { return new Billing(client); }
> }
> ~~~
>
> Replace the parameter with a direct call to client() inside billing. The container creates client bean A and the direct call constructs B. A lookup of all Client beans may still show one because B was never registered. Assert that billing’s actual client is identical to the managed singleton. With parameter injection the assertion passes and both paths use the same connection pool.

> [!question]- Interviewer follow-ups
>
> **Why can this leak resources?** The container may close A without knowing about B.
>
> **Does disabling configuration proxying disable transactions?** No. Service transaction proxies are a separate mechanism.
>
> **What if several clients exist?** Qualify the factory parameter so the intended client is unambiguous.

> [!hint]- Quick revision
>
> Count factory invocations and compare object identity, not just registered bean names.
>
> **Search terms** · proxyBeanMethods, Bean method, lite configuration
>
> [Reference](https://docs.spring.io/spring-framework/reference/core/beans/java/basic-concepts.html)
>
> [Related question SPRING-004](<01 - Spring Boot Container and dependency injection.md#spring-004>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-016

Build a reusable default client that activates only when a library is present and a flag is enabled. How do you let applications override it and test the conditions?

*Rank 46 · Boot configuration and startup · Code · Hard*

> [!success]- Interview answer
>
> I’d supply an auto-configuration registered through Boot’s imports file. Guard the configuration on the optional class and an explicit opt-in property. Guard the factory on absence of a user bean so applications can replace the default without overriding a bean name.

> [!example]- Reasoning and worked example
>
> ~~~java
> @AutoConfiguration
> @ConditionalOnClass(VendorSdk.class)
> @ConditionalOnProperty(prefix="vendor", name="enabled", havingValue="true")
> class VendorAutoConfiguration {
>     @Bean @ConditionalOnMissingBean(VendorClient.class)
>     VendorClient vendorClient() { return new VendorClient(); }
> }
> ~~~
>
> List the fully qualified configuration name in META-INF/spring/org.springframework.boot.autoconfigure.AutoConfiguration.imports. Use ApplicationContextRunner with AutoConfigurations.of(VendorAutoConfiguration.class). With the SDK and vendor.enabled=true expect one default. Hide the SDK with FilteredClassLoader and expect none. Omit the flag or set it false and expect none. Supply a custom client with the flag on and assert the same object is returned.

> [!question]- Interviewer follow-ups
>
> **Why guard the class instead of only a method?** A missing type in a method signature may be resolved before its method condition can help. Isolate optional references in a guarded configuration.
>
> **Does this runner prove automatic discovery?** Explicit registration bypasses imports discovery. Add a consuming application smoke test using the packaged artifact.
>
> **Why avoid component scanning the defaults?** Auto-configuration should be imported deliberately so user definitions are available when backoff conditions run.

> [!hint]- Quick revision
>
> Gate the feature, back off per bean and test both discovery and overrides.
>
> **Search terms** · AutoConfiguration, ConditionalOnClass, ApplicationContextRunner
>
> [Reference](https://docs.spring.io/spring-boot/reference/features/developing-auto-configuration.html)
>
> [Related question SPRING-009](<02 - Spring Boot Boot configuration and startup.md#spring-009>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)
