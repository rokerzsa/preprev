# Java JVM and Diagnostics

[Core Java interview index](<00 - Core Java Interview Index.md>)

[Deeper lesson · Runtime Memory, Reachability, and GC](<../../../Core Java - Syntax and Basic Coding/07 JVM and Diagnostics/07.02 - Core Java - Runtime Memory, Reachability, and GC.md>)

[Rank 16 · JAVA-040](#java-040) · [Rank 21 · JAVA-041](#java-041) · [Rank 30 · JAVA-042](#java-042) · [Rank 39 · JAVA-043](#java-043) · [Rank 46 · JAVA-044](#java-044)

## JAVA-040

Walk through a method that creates an object, passes it to another method and stores it in a static list. What belongs to a stack frame, what is shared, and when can the object be collected?

*Rank 16 · JVM and diagnostics · Explain · Medium*

> [!success]- Interview answer
>
> Each invocation gets a frame with its own local variables and operand stack. The caller’s local holds a reference. Passing it copies the reference into the callee’s frame. Both can reach the same heap object. Once the callee adds that object to a static list, returning from both methods removes the frames but leaves a strong path through the list while the class is live. Only after all strong paths disappear can ordinary collection become possible.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Distinguish the lifetime of a variable from the lifetime of what it points to. For this trace assume the application class remains loaded and only one thread accesses the list.
>
> ~~~java
> import java.util.*;
>
> class Reach {
>     static final List<StringBuilder> kept = new ArrayList<>();
>     static void remember(StringBuilder value) { kept.add(value); }
>     static void request() {
>         var message = new StringBuilder("order");
>         remember(message);
>         message.append("-7");
>     }
>     public static void main(String[] args) {
>         request();
>         System.out.println(kept.getFirst());
>         kept.clear();
>         System.out.println(kept.size());
>     }
> }
> ~~~
>
> **Expected:** `order-7` then `0`. The caller’s mutation appears through the retained reference. Clearing this list removes that path. Zero tells us the list is empty. It cannot establish that a GC ran or memory returned to the OS. A long-lived static collection of request objects can retain their entire object graphs.

> [!question]- Interviewer follow-ups
>
> **Is every local on the stack and every object physically allocated?** The JVM specifies logical frames and a shared heap. An optimizing compiler may eliminate an allocation or keep values in registers. Reason about reachability before guessing the layout.
>
> **Can another thread safely read the list because it is static?** No. Class initialization safely publishes its initial value, but subsequent ArrayList mutations need coordination.
>
> **Where do JVM, JRE and JDK fit?** The JVM executes bytecode. A runtime also needs libraries and supporting components, historically packaged as a JRE. The JDK adds tools such as javac and jcmd. A deployed application can ship a custom runtime image containing its required modules.

> [!hint]- Quick revision
>
> Trace references from live roots. Frame exit removes one path. It leaves other owners intact.
>
> **Search terms** · stack frame, heap, GC root, JVM, JDK, JRE
>
> [JVM run-time areas and frames](https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html#jvms-2.5)
>
> [Related question JAVA-041](<05 - Java JVM and Diagnostics.md#java-041>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-041

A Java service eventually throws `OutOfMemoryError: Java heap space` under steady traffic. How would you distinguish retained objects from a temporary allocation spike or an undersized heap?

*Rank 21 · JVM and diagnostics · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d confirm the exact error and protect availability by draining affected replicas or limiting the expensive workload. Then I’d compare heap occupancy after comparable old-generation collections at similar load. A rising floor suggests retention. A stable floor with sharp peaks suggests bursts or large requests. A stable floor already near the heap limit suggests little headroom. I’d test these hypotheses with allocation samples and retention paths before increasing the heap.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** An allocation site tells you who created the objects. A retaining path tells you why they survived. The unlucky allocation that finally failed can be unrelated to either cause.
>
> **Simulated incident.** Three replicas each have a 2 GiB maximum heap. Each row shows used heap in MiB after three comparable collection cycles, after warm-up. Compare traffic mix, concurrency, cache cardinality and GC behavior before treating the samples as comparable.
>
> | Replica | Used MiB | Additional evidence | Next experiment |
> | --- | --- | --- | --- |
> | A | 520 → 980 → 1510 | An ID map grows after requests complete | Inspect paths to GC roots for old request objects. Bound cache entries and replay the same unique IDs. |
> | B | 530 → 510 → 525 | Failure coincides with concurrent large exports | Sample allocations with Flight Recorder. Stream output and cap concurrent exports. |
> | C | 1740 → 1730 → 1750 | Stable, legitimate working set under normal load | Test a larger heap with container headroom or partition the workload. |
>
> For A, suppose a static map holds completed futures whose results still reference entire response bodies. A dominator report shows how much memory would become unreachable if that owner disappeared. Check entries against their intended lifetime. Remove completed work on success and failure if only in-flight deduplication is required. Repeat the replay long enough to exceed the previous failure window. Look for a plateau, normal latency and unchanged correctness.

> [!question]- Interviewer follow-ups
>
> **Would you capture a heap dump immediately?** First inspect existing GC logs, metrics, recordings and any approved crash dump. A fresh dump can pause the service, fill disk and expose credentials or customer data. Isolate a replica, check storage and access controls, and follow retention rules.
>
> **Does a rising floor prove a leak?** Cache warm-up or a growing legitimate data set can look similar. Hold cardinality constant, let entries expire and compare retained owners over time.
>
> **Why can adding heap make matters worse?** The container also needs native memory for stacks, direct buffers and other JVM resources. Exceeding the container limit can cause an external kill. Check the termination reason separately.

> [!hint]- Quick revision
>
> Check the failure type, post-collection floor, peak allocations and owners. Verify the fix under a comparable workload.
>
> **Search terms** · heap space, OutOfMemoryError, allocation rate, live set, dominators, GC roots
>
> [Oracle Java 21 memory leak diagnostics](https://docs.oracle.com/en/java/javase/21/troubleshoot/troubleshooting-memory-leaks.html)
>
> [Related question JAVA-014](<01 - Java Collections and Hashing.md#java-014>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-042

An API’s p99 latency doubles after a release. How would you establish whether garbage collection is responsible, and which measurements would you compare before tuning the JVM?

*Rank 30 · JVM and diagnostics · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d first verify the regression at comparable traffic and request mix. Then I’d line up slow request spans on each replica with GC pauses and other safepoints on the same timeline. I’d compare pause duration and frequency, allocation rate, post-collection occupancy, CPU and queueing across releases. If the time budget doesn’t fit, I’d follow the slow spans into dependencies. Before changing collectors I’d reproduce the effect and test one suspected cause at a time.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Distinguish coincidence from a plausible mechanism. These are simulated one-minute samples for the same route at equal offered load and heap settings.
>
> | Signal | Baseline | Release |
> | --- | --- | --- |
> | p99 | 120 ms | 240 ms |
> | Longest GC pause | 9 ms | 11 ms |
> | Total GC pause time | 42 ms | 48 ms |
> | Slow example, connection pool wait | 5 ms | 128 ms |
> | GC overlap for that request | 0 ms | 0 ms |
>
> For the traced request, the extra 123 ms in the connection queue is a better lead than a direct stop-the-world pause. Compare a sample of slow and ordinary requests across replicas. Inspect active connections, query time and leak indications. A single trace cannot explain a percentile.
>
> **Change the evidence.** Suppose the new version also creates large temporary buffers, allocation samples point at a serializer and 150 ms pauses line up with the slow requests. Replay with bounded buffers on a canary. Compare latency histograms, GC events, allocation rate and completed throughput, holding the heap and traffic steady. A recovery across those signals strengthens the causal case.

> [!question]- Interviewer follow-ups
>
> **Can GC still matter without a long overlapping pause?** Yes. Concurrent collector work competes for CPU, and even a short pause can leave a backlog after it ends. Compare runnable threads, throttling and queue depth over time.
>
> **Can I add p99 database time and p99 pause time?** Those values may describe different requests. Use per-request spans for decomposition and a merged histogram for the population.
>
> **Where would you get evidence?** Use timestamped GC and safepoint logs, sampled JFR events and request tracing with replica identity. Align clocks and check sampling bias. Revert a harmful release when necessary while preserving diagnostics.

> [!hint]- Quick revision
>
> Match workload, replica and time window. Test whether the observed delay fits. Change one variable and verify throughput too.
>
> **Search terms** · p99, GC pause, safepoint, allocation rate, JFR, tail latency
>
> [Java 21 GC tuning guide](https://docs.oracle.com/en/java/javase/21/gctuning/)
>
> [Related question JAVA-041](<05 - Java JVM and Diagnostics.md#java-041>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-043

A Java process is using several CPU cores continuously. How would you identify the hot code path and distinguish useful work from a busy loop or repeated retries?

*Rank 39 · JVM and diagnostics · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d confirm the process, container quota and time window, then compare CPU seconds with successful work. I’d capture a short approved CPU profile and repeated thread samples during the spike. I’d identify which threads are actually consuming CPU, group samples by stack and check whether those paths advance useful work. A parsing hotspot, an empty polling loop and retry churn suggest different fixes. A single RUNNABLE thread dump doesn’t establish CPU consumption.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Calculate work per unit of CPU. These simulated windows each last 60 seconds on a service with four available cores.
>
> | Window | Process CPU seconds | Successful requests | Attempts per request |
> | --- | --- | --- | --- |
> | Baseline | 90 | 9000 | 1.0 |
> | Busy | 216 | 9000 | 3.1 |
>
> The busy window uses 3.6 cores on average. CPU per success rises from 10 ms to 24 ms. Retry amplification is plausible. Check downstream error codes and trace repeated attempts by logical request. If samples instead cluster in an empty poll loop while completed job counts stay flat, inspect the wait strategy. If CPU per success stays constant while throughput scales, the high CPU may be productive.
>
> **Test one explanation.** On a canary bound retry attempts and add backoff for transient failures within the original deadline. Compare CPU per success, attempts, failure rate and tail latency at equal offered load. Reject a change that saves CPU only by dropping legitimate requests.

> [!question]- Interviewer follow-ups
>
> **How do you connect a thread dump to CPU data?** For platform threads, match high per-thread CPU deltas to native thread IDs in samples from the same process and time window. Use execution samples for hot methods. A thread in native I/O can appear runnable while consuming very little CPU.
>
> **Could contention cause high CPU?** Parked waiters mainly add latency. Spinning or repeatedly failing an atomic update can consume CPU. Compare lock-wait events with on-CPU stacks.
>
> **What if application methods barely appear?** Inspect GC workers, compilation, native code, allocation rate and container throttling. Check whether the profile includes the relevant threads before ruling anything out.

> [!hint]- Quick revision
>
> Normalize by completed work. Correlate CPU deltas with stacks and progress. Verify that the fix preserves service quality.
>
> **Search terms** · CPU profile, JFR, hot thread, spin, retry storm, contention
>
> [Java Flight Recorder performance diagnosis](https://docs.oracle.com/en/java/javase/21/troubleshoot/troubleshoot-performance-issues-using-jfr.html)
>
> [Related question JAVA-042](<05 - Java JVM and Diagnostics.md#java-042>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-044

A superclass and subclass each have a static initializer, an instance initializer and a constructor. What runs, and in what order, when you create two subclass instances in a fresh JVM?

*Rank 46 · JVM and diagnostics · Trace · Medium*

> [!success]- Interview answer
>
> Assuming one class loader, no earlier active use and ordinary constructors, the first construction initializes the superclass and then the subclass. Their static initializers run once. For each object, superclass instance initialization runs before the superclass constructor body, followed by subclass instance initialization and the subclass constructor body. The second construction repeats only the instance steps. Loading a class, inspecting metadata and creating an instance are separate events.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Predict what reflection triggers. The example uses one loader, a fresh JVM and no earlier initialization of Child or Parent. Both classes are static nested classes so no enclosing instance is needed.
>
> ~~~java
> import java.lang.annotation.*;
>
> class Init {
>     @Retention(RetentionPolicy.RUNTIME)
>     @interface Tag { String value(); }
>
>     static class Parent {
>         static { System.out.println("P static"); }
>         { System.out.println("P instance"); }
>         Parent() { System.out.println("P body"); }
>     }
>     @Tag("found")
>     static class Child extends Parent {
>         static { System.out.println("C static"); }
>         { System.out.println("C instance"); }
>         Child() { System.out.println("C body"); }
>     }
>     public static void main(String[] args) throws Exception {
>         var type = Class.forName("Init$Child", false, Init.class.getClassLoader());
>         System.out.println(type.getAnnotation(Tag.class).value());
>         type.getDeclaredConstructor().newInstance();
>         new Child();
>     }
> }
> ~~~
>
> **Expected:** `found`, `P static`, `C static`, `P instance`, `P body`, `C instance`, `C body`, `P instance`, `P body`, `C instance`, `C body`. Loading locates the class definition. Linking includes verification, preparation and resolution, some of which can be lazy. Initialization executes class initialization code. The false argument permits discovery without requesting initialization. Reflective construction triggers it.

> [!question]- Interviewer follow-ups
>
> **Why can reflection see Tag?** Runtime retention makes the annotation available through reflection. With the default CLASS retention, the metadata can be in the class file while getAnnotation returns null. A scanner must handle that result.
>
> **Can a static field read skip initialization?** A reference to a compile-time constant can be inlined. Reading a nonconstant static field normally initializes the class that actually declares it.
>
> **What if Parent calls an overridden method from its constructor?** Dispatch can reach Child before its instance initializers run. It may observe default field values. Avoid overridable calls during construction.

> [!hint]- Quick revision
>
> Separate discovery, class initialization and object initialization. Trace the parent first and repeat only the per-object steps.
>
> **Search terms** · class loading, linking, initialization, reflection, annotation retention
>
> [JLS class initialization](https://docs.oracle.com/javase/specs/jls/se21/html/jls-12.html#jls-12.4) · [Class reflection](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Class.html)
>
> [Related question JAVA-006](<03 - Java Objects and Dispatch.md#java-006>) · [Return to ranked index](<00 - Core Java Interview Index.md>)
