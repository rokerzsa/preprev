# Core Java interview index

[Master question index](<../../00.01 - Master Question Index.md>) · [All interview routes](<../../00.00 - Start Here.md>)

Try each question aloud before opening the answer. Ranks reflect study priority across SDE II interviews. Company-specific frequency is unknown. Use Java 21 unless the prompt specifies a different baseline.

[First 10](#ranks-1-to-10) · [Through 25](#ranks-11-to-25) · [Through 50](#ranks-26-to-50) · [Topics](#by-topic) · [Exercises](#by-exercise)

## By priority

### Ranks 1 to 10

**1.** [JAVA-014](<01 - Java Collections and Hashing.md#java-014>) · How does a `HashMap` store and retrieve a key in OpenJDK 21? Walk me through a collision and a resize.

**2.** [JAVA-003](<01 - Java Collections and Hashing.md#java-003>) · Two employee objects represent the same employee ID, but a `HashSet` keeps both. What contract must `equals` and `hashCode` satisfy?

**3.** [JAVA-027](<02 - Java Concurrency and Shared State.md#java-027>) · Two threads update a `ConcurrentHashMap<String, Integer>` with `counts.put(k, counts.getOrDefault(k, 0) + 1)`. Why can counts be lost, and how would you fix it?

**4.** [JAVA-021](<02 - Java Concurrency and Shared State.md#java-021>) · How do `volatile`, `synchronized` and `AtomicInteger` differ? Which would you use for a shared stop flag and for an exact request counter?

**5.** [JAVA-012](<01 - Java Collections and Hashing.md#java-012>) · Which map would you choose for insertion-order iteration, sorted range queries, access-order eviction and concurrent lookups? Explain the trade-offs.

**6.** [JAVA-017](<06 - Java Streams and Functions.md#java-017>) · How does a stream differ from a collection? Trace how much work `filter`, `map` and `findFirst` do on a sequential stream when the second element is the first match.

**7.** [JAVA-008](<03 - Java Objects and Dispatch.md#java-008>) · Design an immutable `Employee` whose constructor accepts a mutable list of mutable addresses. Would a `final` field or an unmodifiable list alone protect it?

**8.** [JAVA-031](<07 - Java Executors and Futures.md#java-031>) · Three independent blocking calls return customer, order and product data. Each takes about two seconds. Show how you would use `CompletableFuture` to combine the results within one three-second deadline measured from request entry.

**9.** [JAVA-009](<03 - Java Objects and Dispatch.md#java-009>) · When would you use an interface, an abstract class or composition? Design a notification API where email and SMS share validation but send differently.

**10.** [JAVA-022](<02 - Java Concurrency and Shared State.md#java-022>) · Two transfers run in opposite directions. Each locks the source account and then the destination. Show an execution that gets stuck and redesign the locking.

### Ranks 11 to 25

**11.** [JAVA-018](<06 - Java Streams and Functions.md#java-018>) · Given a list of orders, each containing a list of items, return the distinct product IDs in first-seen order. Where would you use `map` and `flatMap`?

**12.** [JAVA-036](<09 - Java Exceptions and Resources.md#java-036>) · How do checked and unchecked exceptions differ? Design the exception contract for a file import that can encounter invalid rows or an unreadable file.

**13.** [JAVA-004](<03 - Java Objects and Dispatch.md#java-004>) · Why is `String` immutable? Explain what happens when two variables refer to the same string and one is reassigned after concatenation.

**14.** [JAVA-032](<07 - Java Executors and Futures.md#java-032>) · How would you size and configure a Java executor for blocking calls to a downstream service that permits only 40 concurrent requests? What should happen when its queue fills?

**15.** [JAVA-019](<06 - Java Streams and Functions.md#java-019>) · Given `Employee(String department, long salary)` records, use streams to find the second-highest distinct salary in each department. Keep departments with no second salary in the result.

**16.** [JAVA-040](<05 - Java JVM and Diagnostics.md#java-040>) · Walk through a method that creates an object, passes it to another method and stores it in a static list. What belongs to a stack frame, what is shared, and when can the object be collected?

**17.** [JAVA-011](<01 - Java Collections and Hashing.md#java-011>) · How do `List`, `Set`, `Queue` and `Map` fit into Java’s collections framework? Choose structures for ordered work, unique IDs and lookup by ID.

**18.** [JAVA-005](<03 - Java Objects and Dispatch.md#java-005>) · Java passes arguments by value. If a method calls `xs.add(1)` and then assigns `xs = new ArrayList<>()`, what will the caller see in its initially empty mutable list, and why?

**19.** [JAVA-023](<02 - Java Concurrency and Shared State.md#java-023>) · One writer sets `data = 42` and then `ready = true` exactly once. Both fields start at their default values and are accessed without synchronization. If a reader sees `ready` as true and then reads `data`, what can it assume? Explain `happens-before` in the Java Memory Model.

**20.** [JAVA-033](<07 - Java Executors and Futures.md#java-033>) · How do `Runnable` and `Callable` differ? If a task throws, how would you observe the failure with `ExecutorService.execute()` versus `submit()`?

**21.** [JAVA-041](<05 - Java JVM and Diagnostics.md#java-041>) · A Java service eventually throws `OutOfMemoryError: Java heap space` under steady traffic. How would you distinguish retained objects from a temporary allocation spike or an undersized heap?

**22.** [JAVA-020](<06 - Java Streams and Functions.md#java-020>) · A sequential stream became slower after a switch to `parallelStream()`. How would you decide whether parallel execution suits this workload and verify the result?

**23.** [JAVA-047](<10 - Java Version Choices.md#java-047>) · Your team is migrating from Java 8 to 17. Pick two changes available in 17 that simplify real code. What would you test before switching the runtime?

**24.** [JAVA-006](<03 - Java Objects and Dispatch.md#java-006>) · Class `A` declares `f(Object)`. Class `B extends A` overrides it and overloads `f(String)`. For `A x = new B(); x.f("hi");`, which method runs and why?

**25.** [JAVA-013](<01 - Java Collections and Hashing.md#java-013>) · An employee list needs sorting by name, with null names last and ties broken by ID. Show the Java code and explain when to use `Comparable` versus `Comparator`.

### Ranks 26 to 50

**26.** [JAVA-024](<02 - Java Concurrency and Shared State.md#java-024>) · Implement a bounded producer-consumer buffer using Java concurrency utilities. What should a producer do when it is full, and how can a waiting consumer shut down cleanly?

**27.** [JAVA-015](<01 - Java Collections and Hashing.md#java-015>) · A loop removes expired entries from an `ArrayList` by calling `list.remove(item)` inside an enhanced `for`. Why might it fail or skip work? Show a safe implementation.

**28.** [JAVA-001](<08 - Java Language Fundamentals.md#java-001>) · Two separately boxed `Integer` values both represent 1000. What can you conclude about `a == b` and `a.equals(b)`, and what happens if a null `Integer` is used in `a + 1`?

**29.** [JAVA-034](<07 - Java Executors and Futures.md#java-034>) · An async user lookup returns `CompletableFuture<User>`. Loading that user’s orders is also async, while pricing is independent. Where would you use `thenApply`, `thenCompose` and `thenCombine`?

**30.** [JAVA-042](<05 - Java JVM and Diagnostics.md#java-042>) · An API’s p99 latency doubles after a release. How would you establish whether garbage collection is responsible, and which measurements would you compare before tuning the JVM?

**31.** [JAVA-016](<01 - Java Collections and Hashing.md#java-016>) · A queue frequently adds and removes at both ends. Another workload mostly reads elements by index. Compare `ArrayList`, `LinkedList` and `ArrayDeque` for these workloads.

**32.** [JAVA-037](<09 - Java Exceptions and Resources.md#java-037>) · A try-with-resources block opens A, then B. The body and both `close()` calls throw different exceptions. In what order do the resources close, and which failures reach the caller?

**33.** [JAVA-028](<02 - Java Concurrency and Shared State.md#java-028>) · A pooled worker serves two requests. The second occasionally logs the first request’s user ID. How could a `ThreadLocal` cause this, and how would you reproduce and prevent it?

**34.** [JAVA-045](<04 - Java Generics and Type Safety.md#java-045>) · Write a generic method that copies elements from a `List<Integer>` into a `List<Number>` and also works for other compatible types. Explain your wildcard choices.

**35.** [JAVA-048](<10 - Java Version Choices.md#java-048>) · Model success, rejection and pending payment results using records and a sealed type. How would a Java 21 caller handle every variant, and what would you change for Java 17 without preview features?

**36.** [JAVA-002](<08 - Java Language Fundamentals.md#java-002>) · When generating a large CSV, how would you choose between string concatenation, `StringBuilder` and `StringBuffer`? What changes if several threads produce rows?

**37.** [JAVA-025](<02 - Java Concurrency and Shared State.md#java-025>) · When would you choose `ReentrantLock` over `synchronized`? Show how a worker could give up after waiting 200 ms without releasing a lock it never acquired.

**38.** [JAVA-039](<09 - Java Exceptions and Resources.md#java-039>) · A user, their address or their city may be absent. Write a null-safe lookup that returns an uppercase city or a default. When would you choose `Optional` here, and how do `orElse` and `orElseGet` differ?

**39.** [JAVA-043](<05 - Java JVM and Diagnostics.md#java-043>) · A Java process is using several CPU cores continuously. How would you identify the hot code path and distinguish useful work from a busy loop or repeated retries?

**40.** [JAVA-049](<10 - Java Version Choices.md#java-049>) · Would you replace a fixed platform-thread pool with Java 21 virtual threads for an API that waits on a database? How would you protect a 30-connection pool and measure the effect?

**41.** [JAVA-007](<03 - Java Objects and Dispatch.md#java-007>) · Two unrelated interfaces define the same default method. A concrete class implements both and declares no override. Does it compile, and how could the class explicitly select one implementation?

**42.** [JAVA-026](<02 - Java Concurrency and Shared State.md#java-026>) · A thread waits for a condition using `if (!ready) lock.wait();` while holding the monitor. Is it safe to proceed immediately after waking? Explain `wait`, `notifyAll` and `sleep` in this example.

**43.** [JAVA-029](<06 - Java Streams and Functions.md#java-029>) · What makes an interface functional? Does `int n = 0; names.forEach(s -> n++);` compile for a `List<String> names`? Show how you would count nonblank names instead.

**44.** [JAVA-035](<07 - Java Executors and Futures.md#java-035>) · An executor task keeps running after the caller invokes `future.cancel(true)`. What does cancellation guarantee, and how should blocking and CPU-intensive code respond?

**45.** [JAVA-010](<01 - Java Collections and Hashing.md#java-010>) · A `HashMap` with ten million entries develops long pauses during bulk inserts. How would you distinguish collision-heavy keys, resizing and GC pressure using evidence?

**46.** [JAVA-044](<05 - Java JVM and Diagnostics.md#java-044>) · A superclass and subclass each have a static initializer, an instance initializer and a constructor. What runs, and in what order, when you create two subclass instances in a fresh JVM?

**47.** [JAVA-046](<04 - Java Generics and Type Safety.md#java-046>) · Can a class overload `process(List<String>)` and `process(List<Integer>)`? Explain type erasure and redesign the API without sacrificing type safety.

**48.** [JAVA-030](<06 - Java Streams and Functions.md#java-030>) · Use a Java stream to count occurrences of each Unicode code point in a string, preserving first appearance. How would you test it with a repeated emoji?

**49.** [JAVA-038](<09 - Java Exceptions and Resources.md#java-038>) · A service catches an `IOException` and throws `new RuntimeException(e.getMessage())`. What diagnostic information is lost, and how would you translate the failure at the service boundary?

**50.** [JAVA-050](<08 - Java Language Fundamentals.md#java-050>) · A class exposes `public static final List<String> ROLES = new ArrayList<>();`. Which operations can a caller perform on it? How would you expose a fixed set of roles safely?

## By topic

- **Collections and hashing** · [JAVA-014](<01 - Java Collections and Hashing.md#java-014>) · [JAVA-012](<01 - Java Collections and Hashing.md#java-012>) · [JAVA-011](<01 - Java Collections and Hashing.md#java-011>) · [JAVA-013](<01 - Java Collections and Hashing.md#java-013>) · [JAVA-015](<01 - Java Collections and Hashing.md#java-015>) · [JAVA-016](<01 - Java Collections and Hashing.md#java-016>) · [JAVA-010](<01 - Java Collections and Hashing.md#java-010>)
- **Object contracts and dispatch** · [JAVA-003](<01 - Java Collections and Hashing.md#java-003>) · [JAVA-008](<03 - Java Objects and Dispatch.md#java-008>) · [JAVA-009](<03 - Java Objects and Dispatch.md#java-009>) · [JAVA-004](<03 - Java Objects and Dispatch.md#java-004>) · [JAVA-005](<03 - Java Objects and Dispatch.md#java-005>) · [JAVA-006](<03 - Java Objects and Dispatch.md#java-006>) · [JAVA-007](<03 - Java Objects and Dispatch.md#java-007>)
- **Concurrency and shared state** · [JAVA-027](<02 - Java Concurrency and Shared State.md#java-027>) · [JAVA-021](<02 - Java Concurrency and Shared State.md#java-021>) · [JAVA-022](<02 - Java Concurrency and Shared State.md#java-022>) · [JAVA-023](<02 - Java Concurrency and Shared State.md#java-023>) · [JAVA-024](<02 - Java Concurrency and Shared State.md#java-024>) · [JAVA-028](<02 - Java Concurrency and Shared State.md#java-028>) · [JAVA-025](<02 - Java Concurrency and Shared State.md#java-025>) · [JAVA-026](<02 - Java Concurrency and Shared State.md#java-026>)
- **Functional Java and streams** · [JAVA-017](<06 - Java Streams and Functions.md#java-017>) · [JAVA-018](<06 - Java Streams and Functions.md#java-018>) · [JAVA-019](<06 - Java Streams and Functions.md#java-019>) · [JAVA-020](<06 - Java Streams and Functions.md#java-020>) · [JAVA-039](<09 - Java Exceptions and Resources.md#java-039>) · [JAVA-029](<06 - Java Streams and Functions.md#java-029>) · [JAVA-030](<06 - Java Streams and Functions.md#java-030>)
- **Executors and asynchronous work** · [JAVA-031](<07 - Java Executors and Futures.md#java-031>) · [JAVA-032](<07 - Java Executors and Futures.md#java-032>) · [JAVA-033](<07 - Java Executors and Futures.md#java-033>) · [JAVA-034](<07 - Java Executors and Futures.md#java-034>) · [JAVA-035](<07 - Java Executors and Futures.md#java-035>)
- **Exceptions and resource safety** · [JAVA-036](<09 - Java Exceptions and Resources.md#java-036>) · [JAVA-037](<09 - Java Exceptions and Resources.md#java-037>) · [JAVA-038](<09 - Java Exceptions and Resources.md#java-038>)
- **JVM and diagnostics** · [JAVA-040](<05 - Java JVM and Diagnostics.md#java-040>) · [JAVA-041](<05 - Java JVM and Diagnostics.md#java-041>) · [JAVA-042](<05 - Java JVM and Diagnostics.md#java-042>) · [JAVA-043](<05 - Java JVM and Diagnostics.md#java-043>) · [JAVA-044](<05 - Java JVM and Diagnostics.md#java-044>)
- **Java 8, 17 and 21** · [JAVA-047](<10 - Java Version Choices.md#java-047>) · [JAVA-048](<10 - Java Version Choices.md#java-048>) · [JAVA-049](<10 - Java Version Choices.md#java-049>)
- **Language fundamentals** · [JAVA-001](<08 - Java Language Fundamentals.md#java-001>) · [JAVA-002](<08 - Java Language Fundamentals.md#java-002>) · [JAVA-050](<08 - Java Language Fundamentals.md#java-050>)
- **Generics and type safety** · [JAVA-045](<04 - Java Generics and Type Safety.md#java-045>) · [JAVA-046](<04 - Java Generics and Type Safety.md#java-046>)

## By exercise

- **Explain** · [JAVA-014](<01 - Java Collections and Hashing.md#java-014>) · [JAVA-004](<03 - Java Objects and Dispatch.md#java-004>) · [JAVA-040](<05 - Java JVM and Diagnostics.md#java-040>) · [JAVA-023](<02 - Java Concurrency and Shared State.md#java-023>)
- **Debug** · [JAVA-003](<01 - Java Collections and Hashing.md#java-003>) · [JAVA-027](<02 - Java Concurrency and Shared State.md#java-027>) · [JAVA-022](<02 - Java Concurrency and Shared State.md#java-022>) · [JAVA-015](<01 - Java Collections and Hashing.md#java-015>) · [JAVA-028](<02 - Java Concurrency and Shared State.md#java-028>) · [JAVA-035](<07 - Java Executors and Futures.md#java-035>)
- **Compare** · [JAVA-021](<02 - Java Concurrency and Shared State.md#java-021>) · [JAVA-047](<10 - Java Version Choices.md#java-047>) · [JAVA-002](<08 - Java Language Fundamentals.md#java-002>)
- **Choose** · [JAVA-012](<01 - Java Collections and Hashing.md#java-012>) · [JAVA-009](<03 - Java Objects and Dispatch.md#java-009>) · [JAVA-036](<09 - Java Exceptions and Resources.md#java-036>) · [JAVA-011](<01 - Java Collections and Hashing.md#java-011>) · [JAVA-033](<07 - Java Executors and Futures.md#java-033>) · [JAVA-020](<06 - Java Streams and Functions.md#java-020>) · [JAVA-016](<01 - Java Collections and Hashing.md#java-016>) · [JAVA-025](<02 - Java Concurrency and Shared State.md#java-025>) · [JAVA-049](<10 - Java Version Choices.md#java-049>)
- **Trace** · [JAVA-017](<06 - Java Streams and Functions.md#java-017>) · [JAVA-005](<03 - Java Objects and Dispatch.md#java-005>) · [JAVA-006](<03 - Java Objects and Dispatch.md#java-006>) · [JAVA-001](<08 - Java Language Fundamentals.md#java-001>) · [JAVA-037](<09 - Java Exceptions and Resources.md#java-037>) · [JAVA-007](<03 - Java Objects and Dispatch.md#java-007>) · [JAVA-026](<02 - Java Concurrency and Shared State.md#java-026>) · [JAVA-029](<06 - Java Streams and Functions.md#java-029>) · [JAVA-044](<05 - Java JVM and Diagnostics.md#java-044>) · [JAVA-046](<04 - Java Generics and Type Safety.md#java-046>) · [JAVA-050](<08 - Java Language Fundamentals.md#java-050>)
- **Design** · [JAVA-008](<03 - Java Objects and Dispatch.md#java-008>) · [JAVA-032](<07 - Java Executors and Futures.md#java-032>) · [JAVA-048](<10 - Java Version Choices.md#java-048>) · [JAVA-038](<09 - Java Exceptions and Resources.md#java-038>)
- **Code** · [JAVA-031](<07 - Java Executors and Futures.md#java-031>) · [JAVA-018](<06 - Java Streams and Functions.md#java-018>) · [JAVA-019](<06 - Java Streams and Functions.md#java-019>) · [JAVA-013](<01 - Java Collections and Hashing.md#java-013>) · [JAVA-024](<02 - Java Concurrency and Shared State.md#java-024>) · [JAVA-034](<07 - Java Executors and Futures.md#java-034>) · [JAVA-045](<04 - Java Generics and Type Safety.md#java-045>) · [JAVA-039](<09 - Java Exceptions and Resources.md#java-039>) · [JAVA-030](<06 - Java Streams and Functions.md#java-030>)
- **Diagnose** · [JAVA-041](<05 - Java JVM and Diagnostics.md#java-041>) · [JAVA-042](<05 - Java JVM and Diagnostics.md#java-042>) · [JAVA-043](<05 - Java JVM and Diagnostics.md#java-043>) · [JAVA-010](<01 - Java Collections and Hashing.md#java-010>)
