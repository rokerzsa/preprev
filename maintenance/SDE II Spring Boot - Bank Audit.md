# Spring Boot bank audit

[Ranked questions](<SDE II Spring Boot - Ranked Questions.md>) · [Coverage review](<SDE II Spring Boot - Coverage Review.md>) · [Tracker](<SDE II Interview Revision - Progress.md>)

## Reproduce the examples

Run `mvn -q -f maintenance/sde-spring/pom.xml test` on Java 21 with Spring Boot 4.0.6. Twelve tests passed across eight test classes. They exercise selected examples and boundaries. The short fragments in the notes assume the surrounding application types described in each answer.

| Ranks | Evidence and limits |
| --- | --- |
| 1, 7, 10, 21, 40 | CheckoutTest counts durable H2 rows outside the proxy. Self-invocation, checked and caught failures, outer rollback, independent audit commit and a participating method marking rollback-only produce distinct outcomes. The test uses JDBC, without JPA flush or PostgreSQL deferred constraints. |
| 4, 46 | DefaultsTest runs five context variants covering opt-in, classpath and custom bean precedence. It registers the candidate explicitly and does not test discovery from a packaged starter. |
| 5, 9, 25, 29, 33 | OrderApiTest separates 415, 406, parsing, validation, creation and duplicate responses. SecuredOrdersTest uses a real servlet security chain with a test user, verifies 403 without CSRF, 400 with invalid data and 201 for the exact valid command. No real login, browser CORS or race on a database constraint is involved. |
| 11, 15 | SettingsTest forces the interleaving with latches and checks a valid settings record plus three validation failures. Startup cancellation warnings for those inputs are expected. |
| 16, 17 | ProxyTest counts advice for interface and subclass proxies and proves a future was returned before a blocked worker completed. The final-method proxy warning is intentional. |
| 22, 42 | InvoiceTest verifies a local cache hit, distinct tenant and locale entries, no eviction on rollback, eviction after commit and retention of the other tenant. No distributed eviction or mail provider delivery was exercised. |
| 34, 38 | BoundaryTest synchronizes two reads of the last item, observes one successful conditional update and checks the remaining quantity. It also compares direct factory calls to managed parameter injection. |

## Scenario review

- Ranks 2, 3, 6, 8, 12, 14, 19, 23, 28, 30 and 44 trace construction, selection, property sources and startup. The timings illustrate hypotheses to test.
- Ranks 13, 20, 24, 32, 39, 43 and 49 distinguish authentication, authorization, MVC resolution and response handling. Token and tenant scenarios specify expected decisions without a live identity provider.
- Ranks 18 and 48 describe test boundaries. The fixture does not run a PostgreSQL container.
- Ranks 26, 27, 31, 35, 36, 37, 41, 45, 47 and 50 use worked traces for waiting, context, scheduling, recovery and shutdown. The pool arithmetic assumes steady demand. No external API, cluster, job or load test ran.

## Navigation

Offline validation matched 300 prompts in both orders and checked 2,926 local links. Website build and postbuild passed along with all 25 website tests. Existing DSA references to absent notes produced unrelated warnings. The postbuild count of 270 interview pages is separate from the question count. Run node maintenance/check-sde.cjs --complete --complete-PY --complete-JS --complete-TS --complete-REACT --complete-SPRING --rendered after building. The rendered loop checked 3,416 navigation targets, exact prompt text, four closed sections per question, code-block counts and return links across all six banks. This is a local build and offline practice extraction check. No publication or live mock session was performed.
