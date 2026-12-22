# Java Version Choices

[Core Java interview index](<00 - Core Java Interview Index.md>)

[Deeper lesson · Records, Enums, and Sealed Types](<../../../Core Java - Syntax and Basic Coding/02 Objects Types and Contracts/02.04 - Core Java - Records, Enums, and Sealed Types.md>)

[Rank 23 · JAVA-047](#java-047) · [Rank 35 · JAVA-048](#java-048) · [Rank 40 · JAVA-049](#java-049)

## JAVA-047

Your team is migrating from Java 8 to 17. Pick two changes available in 17 that simplify real code. What would you test before switching the runtime?

*Rank 23 · Java 8, 17 and 21 · Compare · Medium*

> [!success]- Interview answer
>
> I’d use records for small data carriers and pattern matching for instanceof to combine a type check with a safe binding. Both became final language features in Java 16 and are available in 17. I’d separate the runtime upgrade from those refactors. First run the current artifact on 17 with supported dependencies. Then rebuild and test on 17. Only after establishing a baseline would I change the source, so a failure has a smaller set of possible causes.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Distinguish what a runtime can execute from what a compiler target permits. A Java 8 DTO might need a constructor, getters, equals, hashCode and toString. A record derives value behavior from its components. Java 8 also needs an explicit cast after an instanceof check.
>
> ~~~java
> class Upgrade {
>     record Ticket(String id) {
>         Ticket {
>             if (id == null || id.isBlank()) throw new IllegalArgumentException();
>         }
>     }
>     static String label(Object item) {
>         return item instanceof Ticket t ? t.id() : "unknown";
>     }
>     public static void main(String[] args) {
>         System.out.println(label(new Ticket("T7")));
>         System.out.println(label(null));
>         System.out.println(new Ticket("T7").equals(new Ticket("T7")));
>     }
> }
> ~~~
>
> **Expected:** `T7`, `unknown`, `true`. The binding exists on the successful path. Record accessors use component names, so a library looking specifically for getId may behave differently. Compare serialized fixtures, validation failures and equality with the old DTO. Check that generated string output will not expose sensitive fields.
>
> **Deployment exercise.** Inventory build plugins, libraries and JVM flags. Use `jdeps --jdk-internals` on artifacts and test reflective code at runtime. Exercise JDBC, serialization and any formerly bundled APIs such as JAXB. Compare error rate, startup, memory and latency in a canary. Retain the previous artifact with its compatible runtime for rollback.

> [!question]- Interviewer follow-ups
>
> **Why might compilation pass but production fail?** Frameworks can attempt deep reflection on strongly encapsulated JDK packages. Static analysis can miss these calls. Upgrade the library and exercise the actual code path. Track any narrow temporary package opening with an owner and removal plan.
>
> **Can a 17-built record go back to Java 8?** A class compiled for 17 cannot run on an 8 JVM. Compiling with release 8 also rejects record syntax. Keep a compatible artifact for older consumers.
>
> **Would you convert a mutable persistence entity?** Check proxying, constructors, identity and lifecycle requirements first. A record’s final shape and component-based equality fit a projection more naturally.

> [!hint]- Quick revision
>
> Separate runtime compatibility, compilation target and source modernization. Test old integrations and rehearse rollback.
>
> **Search terms** · records, instanceof patterns, jdeps, migration, strong encapsulation
>
> [Oracle release-by-release migration notes](https://docs.oracle.com/en/java/javase/17/migrate/significant-changes-jdk-release.html)
>
> [Related question JAVA-008](<03 - Java Objects and Dispatch.md#java-008>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-048

Model success, rejection and pending payment results using records and a sealed type. How would a Java 21 caller handle every variant, and what would you change for Java 17 without preview features?

*Rank 35 · Java 8, 17 and 21 · Design · Medium*

> [!success]- Interview answer
>
> I’d make Payment a sealed interface with three record implementations. A success needs a receipt, a rejection needs a reason and a pending payment needs a tracking ID. The types keep those states distinct. In Java 21 I’d use a pattern switch expression without a default so an added variant forces a decision on recompilation. In Java 17 I can keep the records and sealed interface, then use instanceof patterns with an explicit fallback or put an operation on each variant.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Represent pending as an unresolved outcome. Treating it as rejection might trigger a second charge. Assume non-null inputs and validated component values.
>
> ~~~java
> class Payments {
>     sealed interface Payment permits Paid, Rejected, Pending {}
>     record Paid(String receipt) implements Payment {}
>     record Rejected(String reason) implements Payment {}
>     record Pending(String trackingId) implements Payment {}
>
>     static String action(Payment p) {
>         return switch (p) {
>             case Paid x -> "receipt " + x.receipt();
>             case Rejected x -> "declined " + x.reason();
>             case Pending x -> "poll " + x.trackingId();
>         };
>     }
>     static String older(Payment p) {
>         if (p instanceof Paid x) return "receipt " + x.receipt();
>         if (p instanceof Rejected x) return "declined " + x.reason();
>         if (p instanceof Pending x) return "poll " + x.trackingId();
>         throw new IllegalArgumentException("unknown payment");
>     }
>     public static void main(String[] args) {
>         for (Payment p : new Payment[]{new Paid("7"), new Rejected("limit"), new Pending("9")}) {
>             if (!action(p).equals(older(p))) throw new AssertionError();
>             System.out.println(action(p));
>         }
>     }
> }
> ~~~
>
> **Expected:** `receipt 7`, `declined limit`, `poll 9`. The older method uses Java 17 syntax. Remove the 21 switch method and call older in a 17 source tree. The instanceof chain will continue to compile if a fourth type appears, which is why its fallback should fail visibly.

> [!question]- Interviewer follow-ups
>
> **Do records enforce valid values?** They generate a canonical constructor and accessors. Add compact constructor validation for blank receipt IDs and other domain constraints.
>
> **What about null?** The three type patterns do not handle null. The shown switch throws NullPointerException. Reject null at the boundary or add a deliberate case null in Java 21.
>
> **Could a new provider response still surprise us?** Yes. Sealing closes the Java hierarchy. Validate external payloads and decide how to represent an unrecognized provider state before it reaches the switch.

> [!hint]- Quick revision
>
> Encode each outcome and its payload. Check exhaustiveness on recompilation. Keep pending separate from failure.
>
> **Search terms** · sealed interface, record, exhaustive switch, pattern matching
>
> [Java SE 21 switch rules](https://docs.oracle.com/javase/specs/jls/se21/html/jls-14.html#jls-14.11)
>
> [Related question JAVA-047](<10 - Java Version Choices.md#java-047>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-049

Would you replace a fixed platform-thread pool with Java 21 virtual threads for an API that waits on a database? How would you protect a 30-connection pool and measure the effect?

*Rank 40 · Java 8, 17 and 21 · Choose · Hard*

> [!success]- Interview answer
>
> I’d trial a virtual thread per task if platform workers are tied up waiting for I/O and the database still has headroom. Virtual threads can release a carrier during supported blocking operations. They don’t create database capacity. I’d keep the pool at 30, bound acquisition time, limit outstanding requests and enforce query deadlines. If connection wait is already the bottleneck, adding callers may just grow the queue. I’d compare both designs at the same load.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Separate task creation from scarce capacity. A 30-connection pool already limits concurrent borrowers. A smaller admission limit can reserve connections for other work. The example scales a two-permit limit down to a deterministic saturation test. All tasks use virtual threads. The main thread holds both permits to simulate existing borrowers.
>
> ~~~java
> import java.util.concurrent.*;
>
> class Admission {
>     static boolean query(Semaphore gate) throws InterruptedException {
>         if (!gate.tryAcquire(50, TimeUnit.MILLISECONDS)) return false;
>         try { return Thread.currentThread().isVirtual(); }
>         finally { gate.release(); }
>     }
>     public static void main(String[] args) throws Exception {
>         var gate = new Semaphore(2);
>         try (var tasks = Executors.newVirtualThreadPerTaskExecutor()) {
>             gate.acquire(2);
>             try { System.out.println(tasks.submit(() -> query(gate)).get()); }
>             finally { gate.release(2); }
>             System.out.println(tasks.submit(() -> query(gate)).get());
>             System.out.println(gate.availablePermits());
>         }
>     }
> }
> ~~~
>
> **Expected:** `false`, `true`, `2`. No permit leaks on timeout. Replace the test body with connection acquisition, execution and close inside the permit lifetime. Coordinate time budgets across gates. A semaphore alone still permits many waiting callers, so cap admission upstream.

> [!question]- Interviewer follow-ups
>
> **What is pinning in Java 21?** Blocking while holding a synchronized monitor or within certain native operations can keep a virtual thread attached to its carrier. Check JFR VirtualThreadPinned events and long blocking stacks before changing synchronization. This behavior is version-specific.
>
> **Should I pool virtual threads?** Use one per task and limit the constrained resource separately. CPU-heavy work still competes for cores.
>
> **How would you decide whether to ship?** Compare throughput, p99, timeout rate, heap, CPU, connection wait and database load under equal traffic and fault injection. Stop if the apparent gain hides downstream saturation or uncontrolled queues.

> [!hint]- Quick revision
>
> Cheap waiting helps only where thread scarcity matters. Measure the next bottleneck and protect it directly.
>
> **Search terms** · Java 21 virtual threads, pinning, carrier threads, semaphore, JDBC
>
> [Java 21 virtual threads](https://docs.oracle.com/en/java/javase/21/core/virtual-threads.html)
>
> [Related question JAVA-032](<07 - Java Executors and Futures.md#java-032>) · [Return to ranked index](<00 - Core Java Interview Index.md>)
