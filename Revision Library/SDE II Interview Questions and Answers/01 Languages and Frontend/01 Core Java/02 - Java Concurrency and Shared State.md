# Java Concurrency and Shared State

[Core Java interview index](<00 - Core Java Interview Index.md>)

[Deeper lesson · Memory Visibility, Locks, and Atomics](<../../../Core Java - Syntax and Basic Coding/05 Threads and Shared State/05.01 - Core Java - Memory Visibility, Locks, and Atomics.md>)

[Rank 3 · JAVA-027](#java-027) · [Rank 4 · JAVA-021](#java-021) · [Rank 10 · JAVA-022](#java-022) · [Rank 19 · JAVA-023](#java-023) · [Rank 26 · JAVA-024](#java-024) · [Rank 33 · JAVA-028](#java-028) · [Rank 37 · JAVA-025](#java-025) · [Rank 42 · JAVA-026](#java-026)

## JAVA-027

Two threads update a `ConcurrentHashMap<String, Integer>` with `counts.put(k, counts.getOrDefault(k, 0) + 1)`. Why can counts be lost, and how would you fix it?

*Rank 3 · Concurrency and shared state · Debug · Hard*

> [!success]- Interview answer
>
> The map protects each operation. It can’t see that my read, addition and write form one logical update. If both callers read 7, both write 8 and we lose one request. For an integer frequency map I’d use `counts.merge(k, 1, Integer::sum)`. ConcurrentHashMap makes that change atomic for the key. I’d keep the function short because competing updates can wait. If two keys must change together I need a wider coordination boundary.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Identify exactly where another thread can intervene. Reproduce the ordering before trying a load test. A barrier forces each worker to finish its read before either can write.
>
> ~~~java
> import java.util.concurrent.*;
>
> class LostUpdate {
>     public static void main(String[] args) throws Exception {
>         var counts = new ConcurrentHashMap<String, Integer>();
>         var ready = new CyclicBarrier(2);
>         Callable<Void> update = () -> {
>             int old = counts.getOrDefault("paid", 0);
>             ready.await();
>             counts.put("paid", old + 1);
>             counts.merge("fixed", 1, Integer::sum);
>             return null;
>         };
>         try (var pool = Executors.newFixedThreadPool(2)) {
>             var a = pool.submit(update);
>             var b = pool.submit(update);
>             a.get();
>             b.get();
>         }
>         System.out.println(counts.get("paid"));
>         System.out.println(counts.get("fixed"));
>     }
> }
> ~~~
>
> **Expected:** `1` then `2`. Both blind writes store 1. The first merge installs 1 for the absent key. The next combines that value with 1. Repeating this test exercises a specific interleaving. Removing the barrier can hide the defect.
>
> **How does the map coordinate updates?** A normal OpenJDK 21 get reads the table and traverses published nodes without taking a bin lock. A read overlapping a write can still see the previous value. On the ordinary put path a thread can claim an empty bucket with compare-and-set. Occupied buckets can require synchronization on the bin head and a check that it is still current. Even distinct keys can contend. Fixed segment locks are an outdated explanation for this version.

> [!question]- Interviewer follow-ups
>
> **Would putIfAbsent fix the increment?** It handles the first insertion. Once a mapping exists it leaves it unchanged. Use merge for a sum or compute for a more general transition.
>
> **What if one hot key dominates?** For telemetry, `counts.computeIfAbsent(k, key -> new LongAdder()).increment()` on a map of adders spreads contention. A sum during writes need not be an atomic snapshot. If entries can be removed between lookup and increment, an update can land on a detached adder.
>
> **Could I reserve stock and update a second balance with two merges?** Other readers could see half the transfer. Use one aggregate with one atomic update or a transaction covering both records.

> [!hint]- Quick revision
>
> Draw two reads before either write. Make the entire per-key transition atomic. Check deletion and multi-key requirements.
>
> **Search terms** · atomicity, ConcurrentHashMap, merge, computeIfAbsent, contention
>
> [ConcurrentHashMap contract](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ConcurrentHashMap.html) · [OpenJDK 21 implementation](https://github.com/openjdk/jdk21u/blob/master/src/java.base/share/classes/java/util/concurrent/ConcurrentHashMap.java)
>
> [Related question JAVA-021](<02 - Java Concurrency and Shared State.md#java-021>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-021

How do `volatile`, `synchronized` and `AtomicInteger` differ? Which would you use for a shared stop flag and for an exact request counter?

*Rank 4 · Concurrency and shared state · Compare · Medium*

> [!success]- Interview answer
>
> For a stop flag that workers poll, I’d use a volatile boolean. A write is visible to subsequent reads of that field. For an exact count shared by threads in one JVM, I’d use AtomicInteger.incrementAndGet if the range is sufficient. A volatile increment still has a read and a write that can interleave. If I also have to enforce a capacity limit and record the accepted request together, I’d guard that whole decision with the same lock.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Visibility answers “can I observe the write?” Atomicity answers “can another operation slip into my decision?” A monitor gives exclusion and a visibility guarantee when the next thread acquires it.
>
> Suppose two workers each need one of the last available slots. A separate `if (accepted.get() < limit)` and `incrementAndGet()` can let both through. Protect the check and the list change together.
>
> ~~~java
> import java.util.ArrayList;
> import java.util.concurrent.atomic.AtomicInteger;
>
> class Gate {
>     private final AtomicInteger attempts = new AtomicInteger();
>     private final ArrayList<String> admitted = new ArrayList<>();
>     private volatile boolean stopping;
>
>     boolean enter(String id) {
>         attempts.incrementAndGet();
>         synchronized (this) {
>             if (stopping || admitted.size() >= 1) return false;
>             admitted.add(id);
>             return true;
>         }
>     }
>
>     void requestStop() { stopping = true; }
>
>     public static void main(String[] args) {
>         var gate = new Gate();
>         System.out.println(gate.enter("A"));
>         System.out.println(gate.enter("B"));
>         System.out.println(gate.attempts.get());
>         var closed = new Gate();
>         closed.requestStop();
>         System.out.println(closed.enter("C"));
>     }
> }
> ~~~
>
> **Expected:** `true`, `false`, `2`, `false`. A rejection still counts as an attempt. The last check uses an empty gate to isolate shutdown from capacity. The example allows an in-flight admission that already passed the flag check to finish. For a strict cutoff, synchronize requestStop on the same monitor too. If all flag access then takes that lock, volatile becomes redundant.

> [!question]- Interviewer follow-ups
>
> **Does volatile wake a worker waiting on a queue?** No. Arrange interruption or another wakeup supported by the blocking API and handle it in the worker’s shutdown path.
>
> **Why not use LongAdder for ticket numbers?** It optimizes contended updates. Its concurrent sum does not assign a unique next value. Use an atomic increment with adequate range for one process. A restart or another JVM requires a different ID strategy.
>
> **What does a volatile write publish?** Actions before the write become visible through a subsequent read of that variable by happens-before ordering. Later unsynchronized changes to a published object still need coordination.

> [!hint]- Quick revision
>
> Flag for visibility, atomic operation for one transition, common lock for a shared invariant. Define what happens to in-flight work.
>
> **Search terms** · volatile, synchronized, AtomicInteger, happens-before, LongAdder
>
> [Java memory model](https://docs.oracle.com/javase/specs/jls/se21/html/jls-17.html#jls-17.4.5) · [AtomicInteger](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/atomic/AtomicInteger.html)
>
> [Related question JAVA-027](<02 - Java Concurrency and Shared State.md#java-027>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-022

Two transfers run in opposite directions. Each locks the source account and then the destination. Show an execution that gets stuck and redesign the locking.

*Rank 10 · Concurrency and shared state · Debug · Hard*

> [!success]- Interview answer
>
> Thread one locks A and thread two locks B. Thread one then waits for B while thread two waits for A. Neither can leave its first synchronized block. I’d order the locks by a unique immutable account ID and have every transfer acquire the lower ID first, regardless of the direction of money movement. That removes circular wait. I’d keep both balance changes inside the critical section and avoid remote calls while holding locks.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Separate the order of acquisition from the business direction. If all waits while holding a lock go from smaller to larger IDs, a cycle would require a strictly increasing sequence to end at its starting ID.
>
> ~~~java
> import java.util.concurrent.*;
>
> class Transfer {
>     static final class Account {
>         final int id;
>         long cents = 10000;
>         Account(int id) { this.id = id; }
>     }
>     static void move(Account from, Account to, long amount) {
>         if (amount <= 0 || from.id == to.id) throw new IllegalArgumentException();
>         Account first = from.id < to.id ? from : to;
>         Account second = first == from ? to : from;
>         synchronized (first) {
>             synchronized (second) {
>                 if (from.cents < amount) throw new IllegalStateException();
>                 long next = Math.addExact(to.cents, amount);
>                 from.cents -= amount;
>                 to.cents = next;
>             }
>         }
>     }
>     public static void main(String[] args) throws Exception {
>         var a = new Account(1);
>         var b = new Account(2);
>         try (var pool = Executors.newFixedThreadPool(2)) {
>             var start = new CyclicBarrier(2);
>             var x = pool.submit(() -> {
>                 start.await();
>                 for (int i = 0; i < 1000; i++) move(a, b, 1);
>                 return null;
>             });
>             var y = pool.submit(() -> {
>                 start.await();
>                 for (int i = 0; i < 1000; i++) move(b, a, 1);
>                 return null;
>             });
>             x.get(5, TimeUnit.SECONDS);
>             y.get(5, TimeUnit.SECONDS);
>         }
>         System.out.println(a.cents);
>         System.out.println(b.cents);
>     }
> }
> ~~~
>
> **Expected:** `10000` then `10000`. Initial balances let either worker finish first. Computing the credit before the debit avoids partial mutation if addition overflows. This test checks progress and conservation for one execution. The ordering argument establishes why the two locks cannot form a cycle. Use one shared Account instance per ID and the same synchronization discipline for readers.

> [!question]- Interviewer follow-ups
>
> **What would confirm deadlock in a dump?** For these platform threads, match the monitor each BLOCKED thread wants to the monitor held by the other. A cycle is decisive. Many threads waiting behind one progressing owner indicate contention instead.
>
> **Can I just sleep before taking the second lock?** Sleep keeps the first monitor and changes timing. Timed tries with explicit locks can work if failure releases held locks and retries are bounded with backoff.
>
> **What if accounts live on different JVMs?** Local monitors no longer cover all writers. Use a transactional authority that can update both balances, or design a durable transfer workflow with explicit intermediate states and reconciliation.

> [!hint]- Quick revision
>
> Draw the wait cycle. Order resources consistently. Debit the actual source, then verify progress and conservation.
>
> **Search terms** · deadlock, wait-for graph, lock ordering, transfer, thread dump
>
> [JLS synchronization](https://docs.oracle.com/javase/specs/jls/se21/html/jls-17.html) · [ThreadMXBean](https://docs.oracle.com/en/java/javase/21/docs/api/java.management/java/lang/management/ThreadMXBean.html)
>
> [Related question JAVA-021](<02 - Java Concurrency and Shared State.md#java-021>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-023

One writer sets `data = 42` and then `ready = true` exactly once. Both fields start at their default values and are accessed without synchronization. If a reader sees `ready` as true and then reads `data`, what can it assume? Explain `happens-before` in the Java Memory Model.

*Rank 19 · Concurrency and shared state · Explain · Hard*

> [!success]- Interview answer
>
> Assume one writer runs once and the reader checks ready before reading data. With plain fields the reader can see true and still read zero. It may also fail to observe the flag at all. Happens-before is the memory model’s ordering guarantee that makes earlier writes visible to later actions. Here each thread has program order, but there’s no edge connecting the two threads. Making ready volatile supplies that edge when the reader observes the publication.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Construct a chain of guarantees. With a plain flag, both fields have conflicting accesses across threads without happens-before ordering. Testing a million times and seeing only 42 cannot establish safety.
>
> ~~~java
> class Publish {
>     static int data;
>     static volatile boolean ready;
>
>     public static void main(String[] args) throws InterruptedException {
>         Thread reader = Thread.startVirtualThread(() -> {
>             while (!ready) Thread.onSpinWait();
>             System.out.println(data);
>         });
>         data = 42;
>         ready = true;
>         reader.join();
>     }
> }
> ~~~
>
> **Expected:** `42`. The data write precedes the volatile write in program order. That write synchronizes with the subsequent volatile read of true. The read of data follows it. Transitivity connects the endpoints. The spin is a tiny demonstration. For an actual wait use a latch or completion stage to avoid consuming CPU.

> [!question]- Interviewer follow-ups
>
> **Would sleeping for a second establish the same edge?** No. Timing changes which execution you are likely to see. Sleep provides no publication guarantee.
>
> **Can I read data first, check the volatile flag and use the earlier value?** No. The earlier read can already have obtained zero. Read the payload after observing publication.
>
> **What if the writer later changes data to 99?** The first flag write does not cover that later change. Publish a new immutable snapshot for each version or protect updates and reads with the same lock.

> [!hint]- Quick revision
>
> Write payload, publish signal, observe signal, read payload. Name the synchronization edge and check both program orders.
>
> **Search terms** · happens-before, data race, volatile publication, visibility
>
> [Java Memory Model](https://docs.oracle.com/javase/specs/jls/se21/html/jls-17.html#jls-17.4.5)
>
> [Related question JAVA-021](<02 - Java Concurrency and Shared State.md#java-021>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-024

Implement a bounded producer-consumer buffer using Java concurrency utilities. What should a producer do when it is full, and how can a waiting consumer shut down cleanly?

*Rank 26 · Concurrency and shared state · Code · Hard*

> [!success]- Interview answer
>
> I’d use an ArrayBlockingQueue to put a hard limit on queued work. A producer can block with put when waiting is acceptable, or use timed offer and report overload when the caller has a deadline. A consumer waits in take. For graceful shutdown I’d stop new producers, let accepted submissions finish and enqueue one end marker per consumer behind the remaining jobs. For forced shutdown I’d interrupt waiting tasks and account for any abandoned work.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Work through a full queue during shutdown. A nonblocking offer of the end marker can fail. Dropping that result leaves the consumer waiting forever.
>
> ~~~java
> import java.util.concurrent.*;
>
> class Buffer {
>     enum Job { A, B, END }
>     public static void main(String[] args) throws Exception {
>         var q = new ArrayBlockingQueue<Job>(1);
>         q.put(Job.A);
>         System.out.println(q.offer(Job.B, 5, TimeUnit.MILLISECONDS));
>         try (var pool = Executors.newSingleThreadExecutor()) {
>             var worker = pool.submit(() -> {
>                 int n = 0;
>                 while (q.take() != Job.END) n++;
>                 return n;
>             });
>             q.put(Job.B);
>             q.put(Job.END);
>             System.out.println(worker.get());
>         }
>     }
> }
> ~~~
>
> **Expected:** `false` then `2`. The first attempt to add B expires before a consumer exists. The retry succeeds after A leaves. The final put waits for space while the worker remains active. The fixture assumes one healthy consumer and a producer on a separate thread. Capacity bounds the item count. Large payloads may need a byte budget too.

> [!question]- Interviewer follow-ups
>
> **What if the consumer crashes while the producer is blocked?** Use timed offers with a shutdown deadline and watch the worker result. Escalate to cancellation or durable recovery if it has failed. Never rely on a failed consumer to drain the queue.
>
> **Can producers and consumers share a pool?** If every worker blocks in put while all consumers are queued behind them, no one frees space. Reserve consumer capacity or use separate execution paths.
>
> **Why not a semaphore?** A semaphore limits permits. It carries no payload and supplies no FIFO job storage. Use it to limit concurrent access to a separate resource.

> [!hint]- Quick revision
>
> Choose the full-queue policy, stop admissions, drain with workers alive and make the end signal reliable.
>
> **Search terms** · producer consumer, BlockingQueue, backpressure, poison pill, shutdown
>
> [Java 21 BlockingQueue](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/BlockingQueue.html)
>
> [Related question JAVA-032](<07 - Java Executors and Futures.md#java-032>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-028

A pooled worker serves two requests. The second occasionally logs the first request’s user ID. How could a `ThreadLocal` cause this, and how would you reproduce and prevent it?

*Rank 33 · Concurrency and shared state · Debug · Medium*

> [!success]- Interview answer
>
> ThreadLocal attaches a value to the executing thread. A pool reuses that thread across requests. If a request sets a user ID and exits through an exception before clearing it, a later anonymous request can inherit the old ID in its logs. I’d force reuse with a single worker and put remove in a finally block at the request boundary. I’d also clear stale state on entry when that boundary owns the thread context.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** A normal success-only test can miss the leak. Force the first job to fail after setting a fictional identifier. Read the context in separate tasks on the same worker.
>
> ~~~java
> import java.util.concurrent.*;
>
> class Context {
>     static final ThreadLocal<String> user = new ThreadLocal<>();
>     static void request(boolean cleanup) {
>         user.set("demo-A");
>         try { throw new IllegalStateException("failed"); }
>         finally { if (cleanup) user.remove(); }
>     }
>     public static void main(String[] args) throws Exception {
>         try (var pool = Executors.newSingleThreadExecutor()) {
>             for (boolean cleanup : new boolean[]{false, true}) {
>                 try { pool.submit(() -> request(cleanup)).get(); }
>                 catch (ExecutionException e) {
>                     if (!(e.getCause() instanceof IllegalStateException)) throw e;
>                 }
>                 System.out.println(pool.submit(user::get).get());
>             }
>         }
>     }
> }
> ~~~
>
> **Expected:** `demo-A` then `null`. Submit captures the failure without killing the worker. The second failing task removes its value. Removing on the caller’s thread would affect a different slot. In production always clean up. The flag exists only to demonstrate the failure.

> [!question]- Interviewer follow-ups
>
> **What if this is a nested scope?** An inner helper must restore the previous binding in finally. Blind removal can erase a valid outer context. Define who owns the outer cleanup.
>
> **What happens after an async handoff?** Another worker has different storage. Pass the required context explicitly or use a scoped task wrapper that installs and restores it. Do not rely on inheritance in a reused pool.
>
> **Can this retain memory too?** A long-lived worker can keep a large value reachable long after the request. Remove it deterministically and store only the minimum required context.

> [!hint]- Quick revision
>
> Identify the worker, force its reuse, fail the first request and inspect the second. Clean up on the owning thread.
>
> **Search terms** · ThreadLocal, pooled worker, context propagation, remove, finally
>
> [Java 21 ThreadLocal](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/ThreadLocal.html)
>
> [Related question JAVA-033](<07 - Java Executors and Futures.md#java-033>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-025

When would you choose `ReentrantLock` over `synchronized`? Show how a worker could give up after waiting 200 ms without releasing a lock it never acquired.

*Rank 37 · Concurrency and shared state · Choose · Medium*

> [!success]- Interview answer
>
> For a short critical section where waiting is fine, I’d use synchronized because leaving the block releases the monitor automatically. Here I need a bounded wait, so I’d use timed tryLock on a ReentrantLock. On false I’d report that no work ran. On success I’d place only the protected work inside try and unlock in finally. Interruption during acquisition should propagate to the caller without an unlock attempt.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Place the cleanup boundary after acquisition. The main thread holds the lock while another thread tries to acquire it. Repeating on the same thread would accidentally test reentrancy.
>
> ~~~java
> import java.util.concurrent.*;
> import java.util.concurrent.locks.*;
>
> class Timed {
>     static final ReentrantLock lock = new ReentrantLock();
>     static boolean update() throws InterruptedException {
>         if (!lock.tryLock(200, TimeUnit.MILLISECONDS)) return false;
>         try {
>             return lock.isHeldByCurrentThread();
>         } finally { lock.unlock(); }
>     }
>     public static void main(String[] args) throws Exception {
>         try (var worker = Executors.newSingleThreadExecutor()) {
>             lock.lock();
>             try { System.out.println(worker.submit(Timed::update).get()); }
>             finally { lock.unlock(); }
>             System.out.println(worker.submit(Timed::update).get());
>             System.out.println(lock.isLocked());
>         }
>     }
> }
> ~~~
>
> **Expected:** `false`, `true`, `false`. The first attempt times out. The second succeeds after release and cleans up. The 200 ms budget covers acquisition only. Scheduling and the protected operation can add to elapsed time. A production caller should not wait for a dependent worker while holding its lock. That arrangement is deliberate in this bounded test.

> [!question]- Interviewer follow-ups
>
> **What if the protected operation throws?** The finally block still executes. It cannot undo partial updates, so validate first or design a rollback.
>
> **Can a fair lock guarantee this worker runs within 200 ms?** No. Fairness favors queued waiters under contention but does not control scheduling. Untimed tryLock can barge even on a fair lock.
>
> **What if the worker already owns the lock?** Successful reentry increases the hold count. Release once for each successful acquisition.

> [!hint]- Quick revision
>
> Acquire, branch, then establish cleanup. Distinguish timeout, interruption and failure after entry.
>
> **Search terms** · ReentrantLock, tryLock, fairness, InterruptedException
>
> [Java 21 ReentrantLock](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/locks/ReentrantLock.html)
>
> [Related question JAVA-022](<02 - Java Concurrency and Shared State.md#java-022>) · [Return to ranked index](<00 - Core Java Interview Index.md>)

## JAVA-026

A thread waits for a condition using `if (!ready) lock.wait();` while holding the monitor. Is it safe to proceed immediately after waking? Explain `wait`, `notifyAll` and `sleep` in this example.

*Rank 42 · Concurrency and shared state · Trace · Hard*

> [!success]- Interview answer
>
> No. Waking only gives the thread a chance to reacquire the monitor. The condition can still be false because of a spurious wakeup, a notification for another condition or another consumer taking the item first. I’d read and update ready under the same monitor and wait in a while loop. Wait releases that monitor while suspended and reacquires it before returning. NotifyAll wakes waiters but the notifier still owns the monitor until it leaves the synchronized region.

> [!example]- Reasoning and worked example
>
> **What the interviewer is checking.** Consider two consumers and one item. Both wake, the first takes the item and resets ready, and the second must go back to sleep. Use one guarded state transition to avoid consuming the same item twice.
>
> ~~~java
> class Signal {
>     private boolean ready;
>     synchronized void give() {
>         ready = true;
>         notifyAll();
>     }
>     synchronized void take() throws InterruptedException {
>         while (!ready) wait();
>         ready = false;
>     }
>     public static void main(String[] args) throws Exception {
>         var slot = new Signal();
>         Thread worker = new Thread(() -> {
>             try { slot.take(); System.out.println("taken"); }
>             catch (InterruptedException e) { Thread.currentThread().interrupt(); }
>         });
>         System.out.println(worker.getState());
>         worker.start();
>         slot.give();
>         worker.join();
>         System.out.println(worker.getState());
>     }
> }
> ~~~
>
> **Expected:** `NEW`, `taken`, `TERMINATED`. Giving before the worker starts waiting is safe because ready retains the signal. This one-bit model coalesces repeated gives. Use a queue or semaphore to count them.
>
> **Possible state trace.** Start makes the worker eligible to run in RUNNABLE. It can be BLOCKED entering the monitor, WAITING in untimed wait and BLOCKED again while reacquiring it. A timed wait or sleep can yield TIMED_WAITING. Completion produces TERMINATED. Intermediate states depend on scheduling.

> [!question]- Interviewer follow-ups
>
> **Can I sleep inside the synchronized block instead?** Sleep retains the monitor. A producer needing it cannot make progress during that sleep. Wait releases only the monitor it is called on.
>
> **What if I call notifyAll outside synchronization?** Without owning that object’s monitor the call throws IllegalMonitorStateException. Use the same monitor for the state and notifications.
>
> **Does interruption mean the condition became true?** No. Wait can throw InterruptedException after reacquiring the monitor. Propagate it or implement a defined cancellation path.

> [!hint]- Quick revision
>
> Check under the lock, wait in a loop, update under that lock and signal. Notification transfers no ownership.
>
> **Search terms** · wait, notifyAll, sleep, spurious wakeup, Thread.State
>
> [Java 21 Object](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/Object.html)
>
> [Related question JAVA-024](<02 - Java Concurrency and Shared State.md#java-024>) · [Return to ranked index](<00 - Core Java Interview Index.md>)
