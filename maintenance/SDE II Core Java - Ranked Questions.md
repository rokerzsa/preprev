# Core Java — 50 ranked SDE II interview questions

[Master index](<SDE II Interview Revision - Index Review.md>) · [Coverage plan](<SDE II Technical Interview Questions - Coverage Plan.md#core-java>) · [Top 10](#top-10) · [11–25](#ranks-11-to-25) · [26–50](#ranks-26-to-50) · [By topic](#by-topic) · [Ranking notes](#ranking-notes)

**Question-only review.** Start with the first ten, continue through 25 for a broader pass or review all 50. Use Java 21 unless a prompt specifies a different baseline. Assume standard imports and ordinary JDK collections. Code fragments are independent. Rank is revision priority for a generalist SDE II. The permanent ID stays with the question if the ranking changes.

## Top 10

### JAVA-014

**1.** How does a `HashMap` store and retrieve a key in OpenJDK 21? Walk me through a collision and a resize.

*Collections and hashing · Explain · Medium*

### JAVA-003

**2.** Two employee objects represent the same employee ID, but a `HashSet` keeps both. What contract must `equals` and `hashCode` satisfy?

*Object contracts and dispatch · Debug · Medium*

### JAVA-027

**3.** Two threads update a `ConcurrentHashMap<String, Integer>` with `counts.put(k, counts.getOrDefault(k, 0) + 1)`. Why can counts be lost, and how would you fix it?

*Concurrency and shared state · Debug · Hard*

### JAVA-021

**4.** How do `volatile`, `synchronized` and `AtomicInteger` differ? Which would you use for a shared stop flag and for an exact request counter?

*Concurrency and shared state · Compare · Medium*

### JAVA-012

**5.** Which map would you choose for insertion-order iteration, sorted range queries, access-order eviction and concurrent lookups? Explain the trade-offs.

*Collections and hashing · Choose · Medium*

### JAVA-017

**6.** How does a stream differ from a collection? Trace how much work `filter`, `map` and `findFirst` do on a sequential stream when the second element is the first match.

*Functional Java and streams · Trace · Medium*

### JAVA-008

**7.** Design an immutable `Employee` whose constructor accepts a mutable list of mutable addresses. Would a `final` field or an unmodifiable list alone protect it?

*Object contracts and dispatch · Design · Medium*

### JAVA-031

**8.** Three independent blocking calls return customer, order and product data. Each takes about two seconds. Show how you would use `CompletableFuture` to combine the results within one three-second deadline measured from request entry.

*Executors and asynchronous work · Code · Hard*

### JAVA-009

**9.** When would you use an interface, an abstract class or composition? Design a notification API where email and SMS share validation but send differently.

*Object contracts and dispatch · Choose · Medium*

### JAVA-022

**10.** Two transfers run in opposite directions. Each locks the source account and then the destination. Show an execution that gets stuck and redesign the locking.

*Concurrency and shared state · Debug · Hard*

## Ranks 11 to 25

### JAVA-018

**11.** Given a list of orders, each containing a list of items, return the distinct product IDs in first-seen order. Where would you use `map` and `flatMap`?

*Functional Java and streams · Code · Medium*

### JAVA-036

**12.** How do checked and unchecked exceptions differ? Design the exception contract for a file import that can encounter invalid rows or an unreadable file.

*Exceptions and resource safety · Choose · Medium*

### JAVA-004

**13.** Why is `String` immutable? Explain what happens when two variables refer to the same string and one is reassigned after concatenation.

*Object contracts and dispatch · Explain · Easy*

### JAVA-032

**14.** How would you size and configure a Java executor for blocking calls to a downstream service that permits only 40 concurrent requests? What should happen when its queue fills?

*Executors and asynchronous work · Design · Hard*

### JAVA-019

**15.** Given `Employee(String department, long salary)` records, use streams to find the second-highest distinct salary in each department. Keep departments with no second salary in the result.

*Functional Java and streams · Code · Medium*

### JAVA-040

**16.** Walk through a method that creates an object, passes it to another method and stores it in a static list. What belongs to a stack frame, what is shared, and when can the object be collected?

*JVM and diagnostics · Explain · Medium*

### JAVA-011

**17.** How do `List`, `Set`, `Queue` and `Map` fit into Java’s collections framework? Choose structures for ordered work, unique IDs and lookup by ID.

*Collections and hashing · Choose · Easy*

### JAVA-005

**18.** Java passes arguments by value. If a method calls `xs.add(1)` and then assigns `xs = new ArrayList<>()`, what will the caller see in its initially empty mutable list, and why?

*Object contracts and dispatch · Trace · Easy*

### JAVA-023

**19.** One writer sets `data = 42` and then `ready = true` exactly once. Both fields start at their default values and are accessed without synchronization. If a reader sees `ready` as true and then reads `data`, what can it assume? Explain `happens-before` in the Java Memory Model.

*Concurrency and shared state · Explain · Hard*

### JAVA-033

**20.** How do `Runnable` and `Callable` differ? If a task throws, how would you observe the failure with `ExecutorService.execute()` versus `submit()`?

*Executors and asynchronous work · Choose · Medium*

### JAVA-041

**21.** A Java service eventually throws `OutOfMemoryError: Java heap space` under steady traffic. How would you distinguish retained objects from a temporary allocation spike or an undersized heap?

*JVM and diagnostics · Diagnose · Hard*

### JAVA-020

**22.** A sequential stream became slower after a switch to `parallelStream()`. How would you decide whether parallel execution suits this workload and verify the result?

*Functional Java and streams · Choose · Hard*

### JAVA-047

**23.** Your team is migrating from Java 8 to 17. Pick two changes available in 17 that simplify real code. What would you test before switching the runtime?

*Java 8, 17 and 21 · Compare · Medium*

### JAVA-006

**24.** Class `A` declares `f(Object)`. Class `B extends A` overrides it and overloads `f(String)`. For `A x = new B(); x.f("hi");`, which method runs and why?

*Object contracts and dispatch · Trace · Medium*

### JAVA-013

**25.** An employee list needs sorting by name, with null names last and ties broken by ID. Show the Java code and explain when to use `Comparable` versus `Comparator`.

*Collections and hashing · Code · Medium*

## Ranks 26 to 50

### JAVA-024

**26.** Implement a bounded producer-consumer buffer using Java concurrency utilities. What should a producer do when it is full, and how can a waiting consumer shut down cleanly?

*Concurrency and shared state · Code · Hard*

### JAVA-015

**27.** A loop removes expired entries from an `ArrayList` by calling `list.remove(item)` inside an enhanced `for`. Why might it fail or skip work? Show a safe implementation.

*Collections and hashing · Debug · Medium*

### JAVA-001

**28.** Two separately boxed `Integer` values both represent 1000. What can you conclude about `a == b` and `a.equals(b)`, and what happens if a null `Integer` is used in `a + 1`?

*Language fundamentals · Trace · Medium*

### JAVA-034

**29.** An async user lookup returns `CompletableFuture<User>`. Loading that user’s orders is also async, while pricing is independent. Where would you use `thenApply`, `thenCompose` and `thenCombine`?

*Executors and asynchronous work · Code · Medium*

### JAVA-042

**30.** An API’s p99 latency doubles after a release. How would you establish whether garbage collection is responsible, and which measurements would you compare before tuning the JVM?

*JVM and diagnostics · Diagnose · Hard*

### JAVA-016

**31.** A queue frequently adds and removes at both ends. Another workload mostly reads elements by index. Compare `ArrayList`, `LinkedList` and `ArrayDeque` for these workloads.

*Collections and hashing · Choose · Medium*

### JAVA-037

**32.** A try-with-resources block opens A, then B. The body and both `close()` calls throw different exceptions. In what order do the resources close, and which failures reach the caller?

*Exceptions and resource safety · Trace · Medium*

### JAVA-028

**33.** A pooled worker serves two requests. The second occasionally logs the first request’s user ID. How could a `ThreadLocal` cause this, and how would you reproduce and prevent it?

*Concurrency and shared state · Debug · Medium*

### JAVA-045

**34.** Write a generic method that copies elements from a `List<Integer>` into a `List<Number>` and also works for other compatible types. Explain your wildcard choices.

*Generics and type safety · Code · Medium*

### JAVA-048

**35.** Model success, rejection and pending payment results using records and a sealed type. How would a Java 21 caller handle every variant, and what would you change for Java 17 without preview features?

*Java 8, 17 and 21 · Design · Medium*

### JAVA-002

**36.** When generating a large CSV, how would you choose between string concatenation, `StringBuilder` and `StringBuffer`? What changes if several threads produce rows?

*Language fundamentals · Compare · Easy*

### JAVA-025

**37.** When would you choose `ReentrantLock` over `synchronized`? Show how a worker could give up after waiting 200 ms without releasing a lock it never acquired.

*Concurrency and shared state · Choose · Medium*

### JAVA-039

**38.** A user, their address or their city may be absent. Write a null-safe lookup that returns an uppercase city or a default. When would you choose `Optional` here, and how do `orElse` and `orElseGet` differ?

*Functional Java and streams · Code · Medium*

### JAVA-043

**39.** A Java process is using several CPU cores continuously. How would you identify the hot code path and distinguish useful work from a busy loop or repeated retries?

*JVM and diagnostics · Diagnose · Hard*

### JAVA-049

**40.** Would you replace a fixed platform-thread pool with Java 21 virtual threads for an API that waits on a database? How would you protect a 30-connection pool and measure the effect?

*Java 8, 17 and 21 · Choose · Hard*

### JAVA-007

**41.** Two unrelated interfaces define the same default method. A concrete class implements both and declares no override. Does it compile, and how could the class explicitly select one implementation?

*Object contracts and dispatch · Trace · Medium*

### JAVA-026

**42.** A thread waits for a condition using `if (!ready) lock.wait();` while holding the monitor. Is it safe to proceed immediately after waking? Explain `wait`, `notifyAll` and `sleep` in this example.

*Concurrency and shared state · Trace · Hard*

### JAVA-029

**43.** What makes an interface functional? Does `int n = 0; names.forEach(s -> n++);` compile for a `List<String> names`? Show how you would count nonblank names instead.

*Functional Java and streams · Trace · Medium*

### JAVA-035

**44.** An executor task keeps running after the caller invokes `future.cancel(true)`. What does cancellation guarantee, and how should blocking and CPU-intensive code respond?

*Executors and asynchronous work · Debug · Hard*

### JAVA-010

**45.** A `HashMap` with ten million entries develops long pauses during bulk inserts. How would you distinguish collision-heavy keys, resizing and GC pressure using evidence?

*Collections and hashing · Diagnose · Hard*

### JAVA-044

**46.** A superclass and subclass each have a static initializer, an instance initializer and a constructor. What runs, and in what order, when you create two subclass instances in a fresh JVM?

*JVM and diagnostics · Trace · Medium*

### JAVA-046

**47.** Can a class overload `process(List<String>)` and `process(List<Integer>)`? Explain type erasure and redesign the API without sacrificing type safety.

*Generics and type safety · Trace · Medium*

### JAVA-030

**48.** Use a Java stream to count occurrences of each Unicode code point in a string, preserving first appearance. How would you test it with a repeated emoji?

*Functional Java and streams · Code · Medium*

### JAVA-038

**49.** A service catches an `IOException` and throws `new RuntimeException(e.getMessage())`. What diagnostic information is lost, and how would you translate the failure at the service boundary?

*Exceptions and resource safety · Design · Medium*

### JAVA-050

**50.** A class exposes `public static final List<String> ROLES = new ArrayList<>();`. Which operations can a caller perform on it? How would you expose a fixed set of roles safely?

*Language fundamentals · Trace · Medium*

## By topic

Select a question by its current rank and short title. Each link targets its permanent ID.

**Language fundamentals**

[28. Boxing and equality](#java-001) · [36. Building a CSV](#java-002) · [50. Static final collections](#java-050)

**Object contracts and dispatch**

[2. Equality and hashing](#java-003) · [7. Immutable objects](#java-008) · [9. Interfaces and composition](#java-009) · [13. String immutability](#java-004) · [18. Argument passing](#java-005) · [24. Overloading and overriding](#java-006) · [41. Conflicting default methods](#java-007)

**Collections and hashing**

[1. HashMap internals](#java-014) · [5. Choosing a map](#java-012) · [17. Collection hierarchy](#java-011) · [25. Sorting employees](#java-013) · [27. Removal during iteration](#java-015) · [31. Lists and deques](#java-016) · [45. Large map slowdown](#java-010)

**Functional Java and streams**

[6. Stream evaluation](#java-017) · [11. Mapping nested data](#java-018) · [15. Salary by department](#java-019) · [22. Parallel streams](#java-020) · [38. Missing values](#java-039) · [43. Lambdas and captured variables](#java-029) · [48. Unicode character counts](#java-030)

**Concurrency and shared state**

[3. Concurrent map updates](#java-027) · [4. Visibility and atomicity](#java-021) · [10. Transfer deadlock](#java-022) · [19. The Java Memory Model](#java-023) · [26. Producer and consumer](#java-024) · [33. Thread-local state](#java-028) · [37. Timed lock acquisition](#java-025) · [42. Waiting for a condition](#java-026)

**Executors and asynchronous work**

[8. Combining service calls](#java-031) · [14. Executor sizing](#java-032) · [20. Task execution and failure](#java-033) · [29. Chaining asynchronous calls](#java-034) · [44. Task cancellation](#java-035)

**Exceptions and resource safety**

[12. Exception contracts](#java-036) · [32. Resource cleanup](#java-037) · [49. Preserving error context](#java-038)

**JVM and diagnostics**

[16. Stack, heap and reachability](#java-040) · [21. Heap exhaustion](#java-041) · [30. GC and tail latency](#java-042) · [39. CPU investigation](#java-043) · [46. Class initialization](#java-044)

**Generics and type safety**

[34. Generic collection copying](#java-045) · [47. Generic method overloads](#java-046)

**Java 8, 17 and 21**

[23. Java 8 to 17 migration](#java-047) · [35. Modelling payment outcomes](#java-048) · [40. Java 21 virtual threads](#java-049)

## By exercise

- **Code** — [8](#java-031) · [11](#java-018) · [15](#java-019) · [25](#java-013) · [26](#java-024) · [29](#java-034) · [34](#java-045) · [38](#java-039) · [48](#java-030)
- **Trace** — [6](#java-017) · [18](#java-005) · [24](#java-006) · [28](#java-001) · [32](#java-037) · [41](#java-007) · [42](#java-026) · [43](#java-029) · [46](#java-044) · [47](#java-046) · [50](#java-050)
- **Debug** — [2](#java-003) · [3](#java-027) · [10](#java-022) · [27](#java-015) · [33](#java-028) · [44](#java-035)
- **Diagnose** — [21](#java-041) · [30](#java-042) · [39](#java-043) · [45](#java-010)
- **Design** — [7](#java-008) · [14](#java-032) · [35](#java-048) · [49](#java-038)
- **Choose** — [5](#java-012) · [9](#java-009) · [12](#java-036) · [17](#java-011) · [20](#java-033) · [22](#java-020) · [31](#java-016) · [37](#java-025) · [40](#java-049)
- **Compare** — [4](#java-021) · [23](#java-047) · [36](#java-002)
- **Explain** — [1](#java-014) · [13](#java-004) · [16](#java-040) · [19](#java-023)

## Ranking notes

These are original interview prompts. The ordering is a preparation recommendation based on recurrence across reports, transfer to everyday Java work and depth of possible follow-ups. It does not measure company-specific frequency. The supplied Zensar material informed the employee, transfer, async and memory cases. Repeated wordings count once.

- **Maps and concurrency.** [Walmart Java backend](https://leetcode.com/discuss/post/7209928/walmart-interview-experience-software-en-iosk/), [Barclays](https://www.geeksforgeeks.org/interview-experiences/barclays-interview-experience-for-sde-experienced/) and [EPAM](https://www.geeksforgeeks.org/interview-experiences/epam-systems-interview-experience-for-senior-software-engineer-4-yoe-july-2024/) accounts support early practice on hashing, object contracts and shared state. The first question tests lookup mechanics. Rank 45 tests production diagnosis.
- **Streams and asynchronous work.** Another [Walmart account](https://leetcode.com/discuss/post/6492160/Walmart-or-Software-Engineer-3-or-Bengaluru-or-Offer/) describes streams, boxing, task interfaces and executors. [Sapient](https://www.geeksforgeeks.org/interview-experiences/sapient-interview-experience-5-years-experienced-java-developer/) connects stream coding with thread coordination. Rank 8 tests the end-to-end deadline. Rank 29 tests dependent versus independent stages.
- **Applied reasoning.** A [Microsoft SDE II account](https://leetcode.com/discuss/post/1446570/microsoft-sde2-bengaluru-august-2021/) motivates concurrency and data-structure decisions under changing constraints. Version-specific questions, diagnostics and generics also reflect the agreed syllabus. Difficulty is independent of rank.

Use the ID and rank when giving feedback, for example “Move JAVA-047 higher”. Answers, follow-up trees and assessment criteria belong to the next phase.
