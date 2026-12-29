# Java Executors and Futures

[Core Java interview index](<00 - Core Java Interview Index.md>)

[Deeper lesson · Executors, Futures, and Cancellation](<../../../Core Java - Syntax and Basic Coding/05 Threads and Shared State/05.02 - Core Java - Executors, Futures, and Cancellation.md>)

[Rank 8 · JAVA-031](#java-031) · [Rank 14 · JAVA-032](#java-032) · [Rank 20 · JAVA-033](#java-033) · [Rank 29 · JAVA-034](#java-034) · [Rank 44 · JAVA-035](#java-035)

## JAVA-031

Three independent blocking calls return customer, order and product data. Each takes about two seconds. Show how you would use `CompletableFuture` to combine the results within one three-second deadline measured from request entry.

*Rank 8 · Executors and asynchronous work · Code · Hard*

> [!success]- Interview answer
>
> I’d start all three independent calls on an executor suited to blocking I/O and measure one three-second budget from request entry. Waiting for the remaining time on allOf bounds the caller’s wait. I’d collect results only after all three succeed. The two-second paths can then overlap. That leaves roughly a second for overhead, assuming downstream capacity. I’d also pass the remaining budget to each client because timing out the wait doesn’t stop the work.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Sequential calls cost about six seconds. Starting them together changes the critical path to approximately the slowest call plus queueing and assembly. There is no guarantee a remote service will respond on time.
>
> ~~~java
> import java.util.concurrent.*;
> import static java.util.concurrent.TimeUnit.*;
>
> class Dashboard {
>     static CompletableFuture<String> call(String name, long delay, long end, Executor pool) {
>         return CompletableFuture.supplyAsync(() -> {
>             long left = end - System.nanoTime();
>             if (left <= 0) throw new CompletionException(new TimeoutException());
>             try {
>                 NANOSECONDS.sleep(Math.min(left, MILLISECONDS.toNanos(delay)));
>             } catch (InterruptedException e) {
>                 Thread.currentThread().interrupt();
>                 throw new CompletionException(e);
>             }
>             if (end - System.nanoTime() <= 0)
>                 throw new CompletionException(new TimeoutException());
>             return name;
>         }, pool);
>     }
>     static String load(Executor pool, long budgetMs) throws Exception {
>         if (budgetMs <= 0) throw new TimeoutException();
>         long end = System.nanoTime() + MILLISECONDS.toNanos(budgetMs);
>         var customer = call("customer", 2000, end, pool);
>         var order = call("order", 2000, end, pool);
>         var product = call("product", 2000, end, pool);
>         var all = CompletableFuture.allOf(customer, order, product);
>         long left = end - System.nanoTime();
>         if (left <= 0) throw new TimeoutException();
>         all.get(left, NANOSECONDS);
>         return String.join("/", customer.join(), order.join(), product.join());
>     }
>     public static void main(String[] args) throws Exception {
>         try (var pool = Executors.newVirtualThreadPerTaskExecutor()) {
>             System.out.println(load(pool, 3000));
>             try { load(pool, 0); }
>             catch (TimeoutException expected) { System.out.println("expired"); }
>         }
>     }
> }
> ~~~
>
> **Expected:** `customer/order/product` then `expired` on a normally scheduled machine. Sleep simulates a bounded client. A zero budget is rejected before submission. In production reserve time for serialization and bound concurrent calls to each dependency. Own the executor at service scope. Closing it on every timeout can keep the request waiting for unfinished tasks.

> [!question]- Interviewer follow-ups
>
> **Does allOf fail immediately on the first error?** It waits until every input completes. A slow sibling can mask an earlier failure behind the caller’s timeout. Record outcomes per dependency. If product is optional, recover that future with a clearly marked fallback for expected availability failures. Propagate required-data failures.
>
> **Why use CompletableFuture over Future?** A Future can also run concurrently. CompletableFuture adds explicit composition, transformations and recovery stages. Calling get immediately after each submission would serialize either approach.
>
> **Will cancel(true) interrupt the supplier?** CompletableFuture does not use that flag to interrupt the computation. Use client deadlines and an underlying cancellation mechanism. Keep interruption distinct from a normal fallback.

> [!hint]- Quick revision
>
> Start together, wait once, enforce the deadline at the clients, and decide which results are mandatory.
>
> **Search terms** · CompletableFuture, Future, allOf, deadline, cancellation, blocking I/O
>
> [CompletableFuture](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/CompletableFuture.html) · [ExecutorService](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ExecutorService.html)
>
> [Related question JAVA-021](<02 - Java Concurrency and Shared State.md#java-021>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-032

How would you size and configure a Java executor for blocking calls to a downstream service that permits only 40 concurrent requests? What should happen when its queue fills?

*Rank 14 · Executors and asynchronous work · Design · Hard*

> [!success]- Interview answer
>
> I’d first ask whether 40 is per instance or shared by the fleet. For a single process with one blocking request per task and no other callers, a dedicated pool capped at 40 bounds active requests. I’d use a small bounded queue sized from the latency budget, reject excess work explicitly and measure queue delay, rejection rate and in-flight calls. More workers or virtual threads can’t raise the dependency’s safe limit.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Translate a dependency budget into an enforceable admission rule. Suppose a call occupies a slot for 200 ms on average. At 150 requests per second, steady demand averages 30 concurrent calls. Forty slots imply a rough service ceiling of 200 per second at the same latency. A 50 ms wait budget suggests starting load tests near ten queued calls at that service rate. Variability and synchronized completions can exceed the budget. Enforce deadlines separately.
>
> ~~~java
> import java.util.concurrent.*;
>
> class Capacity {
>     static ThreadPoolExecutor pool(int slots, int backlog) {
>         return new ThreadPoolExecutor(slots, slots, 0, TimeUnit.SECONDS,
>             new ArrayBlockingQueue<>(backlog), new ThreadPoolExecutor.AbortPolicy());
>     }
>     public static void main(String[] args) throws Exception {
>         var release = new CountDownLatch(1);
>         try (var p = pool(2, 1)) {
>             try {
>                 for (int i = 0; i < 2; i++)
>                     p.submit(() -> { release.await(); return 1; });
>                 var queued = p.submit(() -> 42);
>                 try { p.submit(() -> 99); }
>                 catch (RejectedExecutionException full) { System.out.println("busy"); }
>                 finally { release.countDown(); }
>                 System.out.println(queued.get());
>             } finally { release.countDown(); }
>         }
>     }
> }
> ~~~
>
> **Expected:** `busy` then `42`. The fixture scales down the pool to two occupied slots and one queue position. The fourth submission fails immediately. For a single owner of the assumed capacity, start load testing with `pool(40, 10)`. Return a controlled overload response and record the rejection. Shed expired work before making a call.

> [!question]- Interviewer follow-ups
>
> **Why avoid CallerRunsPolicy here?** It executes on the submitting thread when saturated. That can create a forty-first downstream call or block an event loop. A separate permit around the actual operation can enforce the cap across execution paths.
>
> **Why not newFixedThreadPool or a cached pool?** The fixed factory has an unbounded queue. The cached factory can grow threads with demand. Neither alone enforces both desired limits.
>
> **What if four replicas share 40?** Ten each works only if there are exactly four and no other clients. Include rolling deployments and retries. Allocate a fleet budget or enforce admission at a shared gateway. Hold capacity until the actual call ends, even if its caller times out.

> [!hint]- Quick revision
>
> Define who owns the limit, estimate demand, bound waiting and test saturation. Check every route that can bypass the pool.
>
> **Search terms** · ThreadPoolExecutor, ArrayBlockingQueue, backpressure, rejection, Little’s law
>
> [ThreadPoolExecutor policies](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ThreadPoolExecutor.html)
>
> [Related question JAVA-031](<07 - Java Executors and Futures.md#java-031>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-033

How do `Runnable` and `Callable` differ? If a task throws, how would you observe the failure with `ExecutorService.execute()` versus `submit()`?

*Rank 20 · Executors and asynchronous work · Choose · Medium*

> [!success]- Interview answer
>
> Runnable.run has no result and cannot declare a checked exception. Callable.call returns a value and can throw Exception. With a standard ThreadPoolExecutor, a runtime failure escaping a plain Runnable passed to execute can reach the worker’s uncaught exception handler. Submit wraps the task and records the failure in a Future. Calling get throws ExecutionException with the original cause. Ignoring that Future can make a failed job look like a successful submission.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Identify who receives each error. This fixture waits for the handler explicitly, so the output order does not depend on whether the pool starts a replacement worker first.
>
> ~~~java
> import java.io.IOException;
> import java.util.concurrent.*;
>
> class Failures {
>     public static void main(String[] args) throws Exception {
>         var seen = new CompletableFuture<String>();
>         ThreadFactory factory = task -> {
>             var t = new Thread(task);
>             t.setUncaughtExceptionHandler((thread, ex) -> seen.complete(ex.getMessage()));
>             return t;
>         };
>         try (var pool = Executors.newSingleThreadExecutor(factory)) {
>             Runnable job = () -> { throw new IllegalStateException("execute failed"); };
>             pool.execute(job);
>             System.out.println(seen.get(2, TimeUnit.SECONDS));
>             Callable<Integer> read = () -> { throw new IOException("read failed"); };
>             Future<Integer> result = pool.submit(read);
>             try { result.get(); }
>             catch (ExecutionException failure) {
>                 System.out.println(failure.getCause().getMessage());
>             }
>         }
>     }
> }
> ~~~
>
> **Expected:** `execute failed` then `read failed`. The plain Runnable escapes the worker. A replacement can run the next task. The Callable’s exception stays in its result. Submitting a Runnable also gives a Future whose get returns null on normal completion unless an explicit result was supplied.

> [!question]- Interviewer follow-ups
>
> **What if I pass a FutureTask to execute?** The wrapper can capture failure itself. Inspect what actually runs on the worker before assuming execute always reports through an uncaught handler.
>
> **How does a rejected task differ?** With AbortPolicy the submitting thread gets RejectedExecutionException during submission. The job never ran.
>
> **What if the thread waiting on get is interrupted?** Propagate InterruptedException or restore interrupt status if translating it. That signal concerns the waiter. Decide separately whether to cancel the underlying work.

> [!hint]- Quick revision
>
> Separate acceptance, execution and observation. Identify the wrapper, the owner of the Future and the failure path.
>
> **Search terms** · Runnable, Callable, execute, submit, ExecutionException, uncaught exception handler
>
> [Java 21 ThreadPoolExecutor](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ThreadPoolExecutor.html)
>
> [Related question JAVA-031](<07 - Java Executors and Futures.md#java-031>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-034

An async user lookup returns `CompletableFuture<User>`. Loading that user’s orders is also async, while pricing is independent. Where would you use `thenApply`, `thenCompose` and `thenCombine`?

*Rank 29 · Executors and asynchronous work · Code · Medium*

> [!success]- Interview answer
>
> I’d start pricing and the user lookup together. `thenApply` transforms a completed value, for example a user into an ID. `thenCompose` chains an operation that already returns a future, such as loading that user’s orders. `thenCombine` waits for the successful order and pricing results and computes the total. I’d keep blocking joins out of those callbacks and set one deadline at the outer boundary.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Sketch the dependency graph. The orders branch waits for a user ID. The pricing branch has no user dependency. Use manually completed futures to control the order in a test.
>
> ~~~java
> import java.util.concurrent.*;
>
> class Stages {
>     record User(int id) {}
>     static CompletableFuture<Integer> units(int userId) {
>         return userId == 7 ? CompletableFuture.completedFuture(3)
>             : CompletableFuture.failedFuture(new IllegalArgumentException("unknown user"));
>     }
>     public static void main(String[] args) {
>         var user = new CompletableFuture<User>();
>         var cents = new CompletableFuture<Integer>();
>         CompletableFuture<Integer> id = user.thenApply(User::id);
>         var count = id.thenCompose(Stages::units);
>         var total = count.thenCombine(cents, Math::multiplyExact);
>         cents.complete(50);
>         System.out.println(total.isDone());
>         user.complete(new User(7));
>         System.out.println(total.join());
>         try { units(8).thenCombine(cents, Integer::sum).join(); }
>         catch (CompletionException e) { System.out.println(e.getCause().getMessage()); }
>     }
> }
> ~~~
>
> **Expected:** `false`, `150`, `unknown user`. Pricing alone cannot determine a result. With three units and 50 cents per unit the combiner returns 150. A failed input skips the normal combiner and the later join exposes the cause.

> [!question]- Interviewer follow-ups
>
> **What if I use thenApply for units?** The result becomes `CompletableFuture<CompletableFuture<Integer>>`. Completion of the outer stage only means the inner future is available. Compose gives one stage tracking the actual quantity.
>
> **Do these callbacks always run on a new thread?** No. A non-async action may run on the completing thread or inline when the input is already available. Use an explicit executor for substantial or blocking work.
>
> **Could I replace every error with zero?** That could make an outage look like a free order. Recover only from a condition with a defined business fallback and preserve failure information.

> [!hint]- Quick revision
>
> Value to value uses apply. Value to stage uses compose. Two independent results meet at combine.
>
> **Search terms** · thenApply, thenCompose, thenCombine, CompletionException
>
> [Java 21 CompletableFuture](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/CompletableFuture.html)
>
> [Related question JAVA-031](<07 - Java Executors and Futures.md#java-031>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-035

An executor task keeps running after the caller invokes `future.cancel(true)`. What does cancellation guarantee, and how should blocking and CPU-intensive code respond?

*Rank 44 · Executors and asynchronous work · Debug · Hard*

> [!success]- Interview answer
>
> Cancellation changes what the caller can obtain from the future. For a running task submitted to a standard thread pool, cancel(true) attempts interruption. It cannot force arbitrary code to stop. I’d let interruptible operations propagate InterruptedException, or restore the status and exit at a boundary that cannot throw it. CPU loops need regular checks and cleanup belongs in finally. If shutdown depends on the work really ending, I’d observe that separately.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Use two signals. One proves the worker began, and another confirms that its cleanup ran. The blocking call has no normal release in this fixture.
>
> ~~~java
> import java.util.concurrent.*;
>
> class Cancel {
>     public static void main(String[] args) throws Exception {
>         var started = new CountDownLatch(1);
>         var cleaned = new CountDownLatch(1);
>         var block = new CountDownLatch(1);
>         try (var pool = Executors.newSingleThreadExecutor()) {
>             var f = pool.submit(() -> {
>                 try {
>                     started.countDown();
>                     block.await();
>                 } catch (InterruptedException e) {
>                     Thread.currentThread().interrupt();
>                 } finally { cleaned.countDown(); }
>             });
>             started.await();
>             System.out.println(f.cancel(true));
>             try { f.get(); }
>             catch (CancellationException e) { System.out.println("cancelled"); }
>             System.out.println(cleaned.await(2, TimeUnit.SECONDS));
>         }
>     }
> }
> ~~~
>
> **Expected:** `true`, `cancelled`, `true`. The first two outputs concern the Future. Only the final latch check proves that this worker reached cleanup. For CPU work, check `Thread.currentThread().isInterrupted()` between bounded chunks and return promptly.

> [!question]- Interviewer follow-ups
>
> **Does get with a timeout cancel the task?** No. The wait expires. Request cancellation separately and ensure the underlying I/O has a deadline or a safe cancellation API.
>
> **What if cancel returns false?** The operation could already have completed. Inspect the state and handle the result or exception. Never assume cancellation unwound a committed external write.
>
> **What if it was cancelled before starting?** The task body may never run, including its finally. Arrange ownership of any resources acquired before submission separately.

> [!hint]- Quick revision
>
> Observe the future and the work independently. Make waiting interruptible and give CPU loops an exit.
>
> **Search terms** · Future.cancel, interrupt, cleanup, CancellationException
>
> [Java 21 Future](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/Future.html)
>
> [Related question JAVA-033](<07 - Java Executors and Futures.md#java-033>) · [Return to ranked index](<00 - Core Java Interview Index.md>)
