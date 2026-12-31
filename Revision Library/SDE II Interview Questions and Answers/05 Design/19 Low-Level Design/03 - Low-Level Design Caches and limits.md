# Low-Level Design · Caches and limits

[Low-Level Design interview index](<00 - Low-Level Design Interview Index.md>)

[Rank 3 · LLD-018](#lld-018) · [Rank 6 · LLD-019](#lld-019) · [Rank 20 · LLD-020](#lld-020) · [Rank 26 · LLD-021](#lld-021) · [Rank 32 · LLD-022](#lld-022) · [Rank 40 · LLD-023](#lld-023) · [Rank 46 · LLD-024](#lld-024)

## LLD-018

Implement a bounded LRU cache. How would you add TTL and thread safety?

*Rank 3 · Caches and limits · Design · Medium*

> [!success]- Interview answer
>
> I’d use a hash index and an access-ordered list so a hit moves the entry to the most recent end. Java’s access-order LinkedHashMap supplies both. Even a successful get changes order, so reads and writes share a lock. I’d define expiry independently of recency and check it before returning a value.

> [!example]- Reasoning and worked example
>
> Save as `Cache.java` and run `java -ea Cache.java` on Java 21. A passing run is silent. Without `-ea`, Java skips the assertions.
>
> ~~~java
> import java.util.*;
> import java.util.function.LongSupplier;
> class Cache {
>     record Entry(int value, long until) {}
>     private final LinkedHashMap<String,Entry> data = new LinkedHashMap<>(16,.75f,true);
>     private final int capacity;
>     private final LongSupplier clock;
>     Cache(int capacity, LongSupplier clock) {
>         if (capacity < 1) throw new IllegalArgumentException();
>         this.capacity = capacity;
>         this.clock = clock;
>     }
>     synchronized void put(String key, int value) {
>         long now = clock.getAsLong();
>         data.values().removeIf(e -> e.until() <= now);
>         data.put(key, new Entry(value, Math.addExact(now, 5)));
>         if (data.size() > capacity) data.pollFirstEntry();
>     }
>     synchronized OptionalInt get(String key) {
>         Entry e = data.get(key);
>         if (e == null) return OptionalInt.empty();
>         if (clock.getAsLong() >= e.until()) {
>             data.remove(key);
>             return OptionalInt.empty();
>         }
>         return OptionalInt.of(e.value());
>     }
>     public static void main(String[] args) {
>         long[] tick = {0};
>         var rewrite = new Cache(1, () -> tick[0]);
>         rewrite.put("A", 1);
>         tick[0] = 4;
>         rewrite.put("A", 2);
>         tick[0] = 5;
>         assert rewrite.get("A").orElseThrow() == 2;
>         tick[0] = 9;
>         assert rewrite.get("A").isEmpty();
>
>         tick[0] = 0;
>         var c = new Cache(2, () -> tick[0]);
>         c.put("A", 1); c.put("B", 2);
>         tick[0] = 2;
>         assert c.get("A").orElseThrow() == 1;
>         c.put("C", 3);
>         assert c.get("B").isEmpty();
>         tick[0] = 5;
>         assert c.get("A").isEmpty() && c.get("C").orElseThrow() == 3;
>         tick[0] = 10;
>         c.put("A", 1);
>         tick[0] = 12;
>         c.put("C", 3);
>         assert c.get("A").isPresent();
>         tick[0] = 15;
>         c.put("D", 4);
>         assert c.get("C").isPresent() && c.get("D").isPresent();
>         assert c.get("A").isEmpty();
>     }
> }
> ~~~
>
> At capacity two, accessing A after inserting A and B makes B the eviction candidate. Adding C evicts B. At tick five A is expired despite the earlier hit. This implementation uses fixed lifetime from write, expected constant-time lookup and a linear expiry sweep on writes. Keep the sweep while writes meet their latency target. If profiling shows it dominates lock time, maintain a second ordered index of deadline and key under the same lock. Remove the old pair on overwrite or eviction to bound memory. In a separate run, rewrite A at tick 4. The old deadline at 5 must leave A readable until the new cutoff at 9.

> [!question]- Interviewer follow-ups
>
> **Does TTL refresh on read?** Only if the contract asks for sliding expiry. Here it stays fixed.
>
> **Why sweep before eviction?** Otherwise an expired recent entry could displace a live least-recent entry.
>
> **Can you call an expensive loader inside the lock?** That blocks unrelated keys. Coordinate loads separately.

> [!hint]- Quick revision
>
> A hit mutates recency. Define expiry and price the cleanup work.
>
> **Search terms** · LRU LinkedHashMap TTL access order cache synchronization
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedHashMap.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-009](<02 - Low-Level Design Reservations and parking.md#lld-009>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-019

Implement a rate limiter that lets each tenant burst and then refill gradually.

*Rank 6 · Caches and limits · Design · Medium*

> [!success]- Interview answer
>
> I’d keep one token bucket per authenticated tenant. Capacity sets the maximum burst. Elapsed time replenishes credit up to capacity and each admitted request spends one token. Read the clock, refill and consume atomically. Use elapsed monotonic time for a local bucket and specify the units so frequent requests do not lose fractional credit.

> [!example]- Reasoning and worked example
>
> ~~~java
> import java.util.*;
> import java.util.function.LongSupplier;
> class Limiter {
>     record Bucket(long credit, long at) {}
>     private final Map<String,Bucket> buckets = new HashMap<>();
>     private final LongSupplier clock;
>     Limiter(LongSupplier clock) { this.clock = clock; }
>     synchronized boolean allow(String tenant) {
>         long now = clock.getAsLong();
>         var b = buckets.getOrDefault(tenant, new Bucket(30, now));
>         if (now < b.at()) throw new IllegalStateException("clock");
>         long credit = Math.min(30, b.credit() + Math.min(30, now - b.at()));
>         boolean ok = credit >= 10;
>         buckets.put(tenant, new Bucket(ok ? credit - 10 : credit, now));
>         return ok;
>     }
>     public static void main(String[] args) {
>         long[] tick = {0};
>         var l = new Limiter(() -> tick[0]);
>         for (int i = 0; i < 3; i++) assert l.allow("A");
>         assert !l.allow("A") && l.allow("B");
>         tick[0] = 9;
>         assert !l.allow("A");
>         tick[0] = 10;
>         assert l.allow("A") && !l.allow("A");
>         tick[0] = 110;
>         for (int i = 0; i < 3; i++) assert l.allow("A");
>         assert !l.allow("A");
>     }
> }
> ~~~
>
> Save the example as `Limiter.java`. Run `javac Limiter.java` and then `java -ea Limiter`. A passing run is silent. Without `-ea`, Java skips the assertions and the calls to `allow` inside them.
>
> The example uses nonnegative elapsed ticks and allows a burst of three, refilling one token per ten ticks. At tick nine tenant A is still blocked. At ten it earns exactly one permit. B has its own allowance. A single monitor makes ownership clear here. At higher concurrency use one atomic operation per tenant. For a fixed plan, remove an idle bucket under the same guard only once elapsed credit would refill it completely. Recreating a partially spent bucket as full grants extra requests.
>
> Ask whether the tenant may start three at zero and another at ten. This bucket allows it. A contract of at most three starts in every rolling 30 ticks forbids it. For that rule keep the last three accepted timestamps per tenant, expire entries at or before now minus 30 and test that the fourth start waits until 30.

> [!question]- Interviewer follow-ups
>
> **Why store ticks of credit?** Nine ticks plus one tick must eventually make a token even if a client polls frequently.
>
> **What if two processes serve one tenant?** Independent full buckets can double the burst. Partition ownership or use a shared atomic authority.
>
> **How would you change capacity by plan?** Look up a validated tenant policy and cap existing credit when the plan changes.

> [!hint]- Quick revision
>
> Choose a burst and rate. Refill, clamp and spend under one owner.
>
> **Search terms** · token bucket per tenant burst monotonic clock
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/System.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-018](<03 - Low-Level Design Caches and limits.md#lld-018>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-020

Your LRU uses a concurrent hash map and a separate linked list. Is it thread-safe?

*Rank 20 · Caches and limits · Evaluate · Medium*

> [!success]- Interview answer
>
> A concurrent map protects its own operations. The LRU invariant spans the index and recency list. Each live key must map to exactly one linked node, the stored size must match membership and eviction must remove the actual oldest entry. I’d start with one lock protecting both structures, including reordering on a hit.

> [!example]- Reasoning and worked example
>
> At capacity one, thread A reads node X from the map and pauses. B inserts Y and evicts X from both structures. A resumes and promotes the obsolete X node to the head. The list now contains a ghost that has no matching map entry. A single protected operation prevents that interleaving.

> [!question]- Interviewer follow-ups
>
> **Could I use a read lock for get?** Exact LRU promotes on hits, so those reads mutate ordering.
>
> **What if contention is too high?** Segment the cache and explain that eviction becomes local rather than globally exact.
>
> **How would you detect corruption?** Compare map keys, unique list nodes, head and tail links and size after randomized operations.

> [!hint]- Quick revision
>
> Protect membership and recency as one invariant. A hit is a write to ordering.
>
> **Search terms** · LRU concurrent map linked list ghost node invariant
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedHashMap.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-018](<03 - Low-Level Design Caches and limits.md#lld-018>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-021

How would you coalesce concurrent cache misses without holding a lock during a slow load?

*Rank 26 · Caches and limits · Design · Hard*

> [!success]- Interview answer
>
> I’d keep an in-flight map keyed by cache key and generation. On a miss each caller offers a new future with putIfAbsent. The winner rechecks the cache and loads outside the map operation. Other callers await the existing future with individual deadlines. Complete it on success or failure and remove only that same future in cleanup.

> [!example]- Reasoning and worked example
>
> A and B miss product 7 at generation 3. A wins and starts a read. B joins. An update advances the generation to 4. A compares and publishes atomically with respect to invalidation. When generation 3 is obsolete, it completes the shared future with a retry outcome and discards the old value. If B pauses after a successful fill and resumes after invalidation, B must recheck the generation at handoff too. Test both orderings. Neither may leave B waiting indefinitely or serving the known obsolete value. Bound any retry under generation 4 by the original deadline. If generation 4 can still read a lagging replica, require a minimum committed source revision or read the primary before publishing.
>
> Measure overlapping misses first. At 20 distinct keys with capacity for 30 reads, bounded independent loads may suffice. If 100 callers miss the same product together, one shared load saves up to 99 reads. Give the origin call its own deadline. If the loader ignores cancellation, let callers time out but count the running load against capacity until it exits. Verify that a follower timing out leaves the other waiters intact.

> [!question]- Interviewer follow-ups
>
> **Why not cancel the underlying load on one timeout?** Other waiting callers may still need it.
>
> **What if loading fails?** Complete all followers exceptionally and clear the exact in-flight entry so a later request can retry.
>
> **What about a million distinct misses?** Bound loader concurrency as well as coalescing identical work.

> [!hint]- Quick revision
>
> Claim a future quickly, load outside the lock and guard publication by generation.
>
> **Search terms** · singleflight CompletableFuture cache stampede invalidation
>
> **After your attempt** · [Trace a late cache fill and a lagging replica](<../../04 Services and Infrastructure/17 Redis and caching/02 - Redis and caching Freshness and concurrency.md#redis-009>)
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/CompletableFuture.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-020](<03 - Low-Level Design Caches and limits.md#lld-020>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-022

How would you change a burst-friendly limiter to enforce a strict rolling quota?

*Rank 32 · Caches and limits · Compare · Medium*

> [!success]- Interview answer
>
> A token bucket can permit a full burst and newly earned tokens within the same minute. For a strict rolling count I’d keep a deque of admitted timestamps per tenant. Under one tenant lock, remove timestamps at or before now minus the window, deny if the count still equals the limit, otherwise append now. Use monotonic time and retain equal timestamps separately.

> [!example]- Reasoning and worked example
>
> Allow three admissions per sixty seconds in the interval open at the left and closed at the right. Admit two at second zero and one at second 30. Reject at 59. At 60 both zero entries expire and two more calls may pass. Rejected calls consume no entries in this contract.
>
> Do not start with an empty deque on a live tenant. Mirror accepted starts for a full minute under the same guard before switching. If more than three starts are still in the window, pause new admissions until the count is at most three before advertising compliance. The latest three timestamps suffice to decide when another start is safe. Without history, pause admissions for a full window after fencing old grants or delay the new promise.

> [!question]- Interviewer follow-ups
>
> **What is the space cost?** At most the limit per active tenant plus indexing overhead.
>
> **What is the runtime?** A call can remove many entries, but each admitted timestamp enters and leaves once, giving amortized constant work.
>
> **Can I aggregate into minute buckets?** That changes behavior near boundaries unless the contract permits approximation.

> [!hint]- Quick revision
>
> Define the interval precisely. Prune, count and append as one operation.
>
> **Search terms** · rolling window rate limiter deque timestamp boundary
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/ArrayDeque.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-019](<03 - Low-Level Design Caches and limits.md#lld-019>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-023

What changes when a cache is bounded by bytes instead of entry count?

*Rank 40 · Caches and limits · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d define a weight function, track total resident weight and update it under the same lock as membership and recency. On replacement subtract the old weight once, add the new weight and evict least-recent entries until the budget holds. Reject oversized replacements before mutating the existing entry if the contract preserves previous values.

> [!example]- Reasoning and worked example
>
> With a ten-unit budget, A weighs four and B weighs five. Replacing A with weight eight promotes it and makes the total thirteen. Evict B and finish at eight. An attempted replacement of A with weight eleven is rejected and A stays at eight under this policy.
>
> Keep a count cap for uniformly sized pages. When thumbnails and full images share the cache, measure their sizes and reweigh existing entries under the owner lock before enabling the byte limit. Evict oldest entries until the total fits. Require positive weights or keep a count cap too, since empty payloads still consume metadata.

> [!question]- Interviewer follow-ups
>
> **Is put still constant time?** A large insertion can evict many entries. Charge the work to actual removals.
>
> **What if a cached object grows after insertion?** Cache immutable snapshots or require mutations to reweigh through the same owner.
>
> **Can this promise an exact JVM heap limit?** Only the declared weight is bounded. Object overhead and shared references complicate actual memory.
>
> **What if the replacement alone exceeds capacity?** For a reject-without-change policy, check weight before unlinking the old entry. Replace a four-unit value with eleven under a ten-unit cap. Assert the original value, recency order and total weight survive.

> [!hint]- Quick revision
>
> Subtract replaced weight once, evict in a loop and define oversized behavior.
>
> **Search terms** · weighted LRU cache byte capacity eviction replacement
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/LinkedHashMap.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-018](<03 - Low-Level Design Caches and limits.md#lld-018>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-024

Millions of inactive tenants leave rate-limit state behind. When can you safely remove a bucket?

*Rank 46 · Caches and limits · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d remove a bucket only if reconstructing it yields the same decision. For a token bucket initialized full, that means sufficient idle time for full refill and no additional debt or penalty. Calculate refill and removal under the same per-tenant coordination used by requests. A stale cleanup task must never discard a newly spent token.

> [!example]- Reasoning and worked example
>
> Capacity is three with one token every ten seconds. An empty bucket at second zero is still short of full at 29. Removing it would grant an extra request. At 30 it can be replaced by a fresh full bucket if no request intervened. If a request spends a token first, the cleanup must see that updated state.
>
> Start with a paced scan. If a full pass takes longer than the memory budget permits, schedule one indexed cleanup deadline per tenant at its projected full-refill time. Treat it as a hint. At 30, a spend just before cleanup leaves two tokens, so recheck under the key guard and move the deadline to 40. The index saves scans but adds work on spends.

> [!question]- Interviewer follow-ups
>
> **Why not remove by last access alone?** The required refill duration depends on remaining credit and policy.
>
> **How do you avoid two independent live buckets?** Serialize updates and deletion through the same key operation and do not hand out mutable bucket references.
>
> **What if tenant IDs are unbounded?** Admit valid tenants only, pace cleanup and cap memory without silently resetting active quotas.

> [!hint]- Quick revision
>
> Evict only when reconstructed state is equivalent and removal cannot race spending.
>
> **Search terms** · rate limiter cleanup idle bucket compute refill
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/ConcurrentHashMap.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-019](<03 - Low-Level Design Caches and limits.md#lld-019>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)
