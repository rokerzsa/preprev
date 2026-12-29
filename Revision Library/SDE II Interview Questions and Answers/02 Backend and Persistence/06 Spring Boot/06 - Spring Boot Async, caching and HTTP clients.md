# Spring Boot · Async, caching and HTTP clients

[Spring Boot interview index](<00 - Spring Boot Interview Index.md>)

[Rank 17 · SPRING-034](#spring-034) · [Rank 22 · SPRING-035](#spring-035) · [Rank 26 · SPRING-036](#spring-036) · [Rank 31 · SPRING-037](#spring-037) · [Rank 35 · SPRING-038](#spring-038) · [Rank 41 · SPRING-039](#spring-039) · [Rank 47 · SPRING-040](#spring-040)

## SPRING-034

An @Async report takes five seconds and its HTTP caller still waits five seconds. How do you determine whether the work moved to another thread?

*Rank 17 · Async, caching and HTTP clients · Debug · Medium*

> [!success]- Interview answer
>
> I’d trace the request thread, submission time, task start, result wait and response completion using the same report ID. A five-second response could mean synchronous execution or a real worker whose result the caller waits for. I’d check async enablement, the proxy boundary and the selected executor.

> [!example]- Reasoning and worked example
>
> ~~~java
> @Async("reports")
> public CompletableFuture<String> build(String id) {
>     return CompletableFuture.completedFuture(render(id));
> }
> ~~~
>
> Assume @EnableAsync and a managed worker with a reports executor. If render runs on http-1 for five seconds before build returns, look for this.build, manual construction or a caller-runs rejection policy. If build returns at 2 ms and reports-1 works until 5 s while http-1 blocks in join, dispatch succeeded. For a durable export, persist a job, return 202 with its status URL and let a worker record success or failure.

> [!question]- Interviewer follow-ups
>
> **How would you test dispatch without sleep?** Block render on a latch and assert the proxy returned an incomplete future before release, with a bounded timeout.
>
> **Does returning a future to MVC guarantee an immediate result?** It can free the servlet thread while the client still waits for completion.
>
> **Does the worker inherit the caller’s database transaction?** Ordinary thread-bound transactions do not transfer. Establish the worker’s own boundary.

> [!hint]- Quick revision
>
> Measure submission, queue delay, execution and caller wait separately.
>
> **Search terms** · Async, executor, CompletableFuture, self invocation
>
> [Reference](https://docs.spring.io/spring-framework/reference/integration/scheduling.html)
>
> [Related question SPRING-019](<03 - Spring Boot Proxies and transactions.md#spring-019>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-035

A cached invoice lookup takes tenant, invoice ID and locale. How would you choose a key and evict stale views after an update?

*Rank 22 · Async, caching and HTTP clients · Design · Medium*

> [!success]- Interview answer
>
> I’d authorize the lookup before entering the cached method and include every dimension that changes the view. For a tenant-wide representation that means trusted tenant ID, invoice ID and normalized locale. I’d invalidate every affected variant after a successful commit and define how long stale data is acceptable.

> [!example]- Reasoning and worked example
>
> ~~~java
> record ViewKey(String tenant, long invoice, String locale) {}
>
> @Cacheable("invoiceViews")
> public InvoiceView lookup(ViewKey key) {
>     return repository.load(key);
> }
> ~~~
>
> With caching enabled the single immutable argument is the default key. Call through the proxy twice for A/7/en and expect one load. B/7/en and A/7/fr each require another. If invoice A/7 changes, publish an event inside the write transaction and use an AFTER_COMMIT transactional listener to evict both A variants for a fixed set of supported locales. Verify rollback leaves the old entries intact. In a cluster, local eviction alone misses other replicas.

> [!question]- Interviewer follow-ups
>
> **Why avoid permission checks only inside lookup?** A hit skips the body. If visibility changes the representation, include that dimension or cache a common value before filtering.
>
> **Does ordinary @CacheEvict guarantee database commit?** Method completion and commit can occur at different times. Bind invalidation explicitly to the transaction outcome.
>
> **Can an old read refill the cache after eviction?** Yes. Version keys using an authoritative revision prevent that stale fill from serving later revisions. A TTL only bounds the exposure.

> [!hint]- Quick revision
>
> Authorize before a hit, isolate every representation, invalidate after commit.
>
> **Search terms** · Cacheable, tenant isolation, cache key, transactional event listener
>
> [Reference](https://docs.spring.io/spring-framework/reference/integration/cache/annotations.html)
>
> [SQL lesson · Stale data across service instances](<../../../SQL and PostgreSQL Engineering/22 Spring Persistence Engineering/22.05 - SQL and PostgreSQL Engineering - Stale data across service instances.md>)
>
> [Related question SPRING-018](<03 - Spring Boot Proxies and transactions.md#spring-018>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-036

Should an MVC service call a downstream API using RestClient or WebClient? What changes if the caller runs on a reactive event loop?

*Rank 26 · Async, caching and HTTP clients · Choose · Medium*

> [!success]- Interview answer
>
> For a straightforward synchronous MVC request I’d start with RestClient. Its blocking call fits an imperative control flow as long as I budget the time and concurrency. WebClient is useful for nonblocking composition or streaming. On a reactive event loop I’d return the reactive pipeline and keep blocking work off the loop.

> [!example]- Reasoning and worked example
>
> ~~~java
> Quote sync(long id) {
>     return rest.get().uri("/quotes/{id}", id)
>         .retrieve().body(Quote.class);
> }
> Mono<Quote> async(long id) {
>     return web.get().uri("/quotes/{id}", id)
>         .retrieve().bodyToMono(Quote.class);
> }
> ~~~
>
> Assume a required JSON body and configured clients. If price takes 120 ms and stock takes 180 ms, sequential waits cost roughly 300 ms. Independent asynchronous calls composed with Mono.zip can approach 180 ms plus overhead when both have capacity. If stock needs a SKU from price, preserve the dependency with flatMap. Calling block on the event loop can fail or stall other requests.

> [!question]- Interviewer follow-ups
>
> **Does WebClient alone reduce downstream latency?** No. It changes how the caller waits. Overlap requires independent work and available connections.
>
> **What if a legacy SDK blocks?** Isolate it on a bounded scheduler with a concurrency limit or use an imperative boundary.
>
> **Where do you bound latency?** Set connection and response limits and enforce an overall deadline including any retries.

> [!hint]- Quick revision
>
> Match the client to the execution model and overlap only independent calls.
>
> **Search terms** · RestClient, WebClient, event loop, Mono
>
> [Reference](https://docs.spring.io/spring-framework/reference/integration/rest-clients.html)
>
> [Related question SPRING-034](<06 - Spring Boot Async, caching and HTTP clients.md#spring-034>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-037

A slow partner exhausts outbound HTTP connections. Where would you bound connection acquisition, connection establishment and response waiting?

*Rank 31 · Async, caching and HTTP clients · Design · Hard*

> [!success]- Interview answer
>
> I’d bound how long a request can queue for a pooled connection, how long a new connection can take to establish and how long the client waits for response data. These protect different resources. I’d also enforce one deadline around the entire call, including retries.

> [!example]- Reasoning and worked example
>
> Take an 800 ms caller budget and reserve 150 ms for local work. Give the partner at most 650 ms overall. With Reactor Netty I might start with pendingAcquireTimeout of 50 ms, CONNECT_TIMEOUT_MILLIS of 100 and responseTimeout of 400 ms between network reads. Include DNS, TLS and body consumption in the overall cap. If pending acquisitions grow while established connections wait on slow reads, a larger connect timeout cannot help. Limit concurrency for that partner and shed excess requests.

> [!question]- Interviewer follow-ups
>
> **Why cap the pending queue too?** A timeout alone can still leave thousands of retained requests during a burst.
>
> **Can a response last longer than the read timeout?** Yes. Periodic bytes can keep an idle timer from expiring. Apply the deadline through body completion.
>
> **Would you retry after 600 ms?** With 50 ms remaining I would decline unless a safe attempt can fit. Avoid amplifying pool pressure.

> [!hint]- Quick revision
>
> Measure queue wait, connect and reads separately. Budget elapsed time once.
>
> **Search terms** · connection pool, responseTimeout, acquisition timeout, deadline
>
> [Reference](https://projectreactor.io/docs/netty/release/reference/http-client.html)
>
> [Related question SPRING-036](<06 - Spring Boot Async, caching and HTTP clients.md#spring-036>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-038

An async task loses the request trace and writes outside the caller’s transaction. Which context should cross the executor boundary?

*Rank 35 · Async, caching and HTTP clients · Debug · Medium*

> [!success]- Interview answer
>
> I’d propagate correlation and tracing metadata deliberately, delegate security only when required and start a transaction owned by the worker. A thread pool reuses threads. A task must install its captured context for the duration of the work and restore the previous context even on failure.

> [!example]- Reasoning and worked example
>
> Request A submits export 7 with trace T1. A TaskDecorator snapshots the registered context at submission and restores it around execution. Pass the export ID explicitly. A separate transactional worker loads committed data and records completion. Run request B without a trace on the same worker and assert T1 is absent. If the export depends on A’s new row, dispatch only after commit or persist a job in A’s transaction.

> [!question]- Interviewer follow-ups
>
> **Can I copy the JDBC connection with the trace?** No. The connection belongs to the transaction and may already be closed when the task starts.
>
> **How should delegated authorization work?** Use a supported security context executor for suitable short-lived work. Recheck current authorization for delayed jobs.
>
> **Does a decorator capture everything automatically?** Only the contexts its capture mechanism knows about. Register and test the relevant accessors.

> [!hint]- Quick revision
>
> Carry trace metadata, pass business IDs and open a worker transaction.
>
> **Search terms** · TaskDecorator, context propagation, async transaction, tracing
>
> [Reference](https://docs.spring.io/spring-framework/reference/integration/scheduling.html)
>
> [Related question SPRING-034](<06 - Spring Boot Async, caching and HTTP clients.md#spring-034>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-039

A controller returns Mono but calls a blocking JDBC driver. What makes the request path reactive and where would you isolate unavoidable blocking work?

*Rank 41 · Async, caching and HTTP clients · Compare · Hard*

> [!success]- Interview answer
>
> A Mono describes a computation with at most one result. Returning one says little about where the work executes. JDBC blocks a thread. On a WebFlux event loop I’d defer the call and run the whole blocking unit on a bounded worker scheduler, or use a nonblocking driver throughout.

> [!example]- Reasoning and worked example
>
> ~~~java
> Mono<OrderView> find(long id) {
>     return Mono.fromCallable(() -> orders.load(id))
>         .subscribeOn(Schedulers.boundedElastic());
> }
> ~~~
>
> Mono.just(orders.load(id)) evaluates the lookup while building the pipeline. If the query takes 300 ms the event loop can stall before a subscriber exists. The callable defers work until subscription and subscribeOn moves that work to a worker. Put the imperative transaction inside the proxied load call. Verify the thread there and compare unrelated request latency under load.

> [!question]- Interviewer follow-ups
>
> **Why not just use map?** A blocking mapper still occupies the thread delivering its input.
>
> **What if 500 requests compete for 20 connections?** Limit admission and queueing near the database capacity. Offloading does not create connections.
>
> **Would MVC be reasonable here?** Yes. An imperative application with mostly blocking dependencies can be simpler to operate on MVC.

> [!hint]- Quick revision
>
> Check when the call executes, which thread waits and how concurrency is bounded.
>
> **Search terms** · WebFlux, JDBC, boundedElastic, subscribeOn
>
> [Reference](https://projectreactor.io/docs/core/release/reference/faq.html)
>
> [Related question SPRING-036](<06 - Spring Boot Async, caching and HTTP clients.md#spring-036>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)

## SPRING-040

A burst fills an async executor queue and some reports disappear. How would you choose pool limits, rejection handling and failure reporting?

*Rank 47 · Async, caching and HTTP clients · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d reconcile submitted, accepted, started and completed report IDs. Rejection happens before execution, while an accepted task can fail later. I’d cap workers according to downstream capacity, bound the queue by acceptable delay and make overload visible to the caller.

> [!example]- Reasoning and worked example
>
> Take eight workers, a queue of 16 and tasks that each occupy a worker for two seconds. With all workers initially idle and no completions during a burst, 24 jobs can be admitted and job 25 is rejected under an abort policy. The last queued wave waits about four seconds before starting. If the API promises durable acceptance, persist work before acknowledging it and recover unfinished jobs after restart.

> [!question]- Interviewer follow-ups
>
> **How do you surface rejection?** Handle TaskRejectedException at submission and return an overload response such as 503 when no job was accepted.
>
> **What about failures after submission?** Observe the future and persist its outcome. For void @Async methods configure an AsyncUncaughtExceptionHandler.
>
> **Why hesitate to use caller-runs?** It applies backpressure by running expensive work on the submitting thread, which may be a latency-sensitive request thread.

> [!hint]- Quick revision
>
> Count admissions and terminal outcomes separately. Include queue time in the SLA.
>
> **Search terms** · executor saturation, queue capacity, rejection, async exceptions
>
> [Reference](https://docs.spring.io/spring-framework/reference/integration/scheduling.html)
>
> [Related question SPRING-034](<06 - Spring Boot Async, caching and HTTP clients.md#spring-034>) · [Return to ranked index](<00 - Spring Boot Interview Index.md>)
