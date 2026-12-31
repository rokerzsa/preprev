# Low-Level Design · machine-coding variations

[Back to the 50 ranked questions](<19 Low-Level Design/00 - Low-Level Design Interview Index.md>)

Use these unranked probes after the linked questions. Name the state owner, write one critical operation in Java 21 and give a test that would break a naive implementation.

The Java 21 exercises isolate one decision each. Each check runs even when JVM assertions are disabled. A successful run exits silently. Each instance owns local state. For shared storage, put the same check and mutation in one transaction. Assume validated inputs and unique IDs unless a test deliberately repeats one.

## Hotel

[LLD-009](<19 Low-Level Design/02 - Low-Level Design Reservations and parking.md#lld-009>) · How do you reserve three nights without double booking?

> [!success]- Answer and changed requirement
>
> Use one inventory record per room and local night. Lock the requested nights in date order, check all and commit them together. A stay from Monday to Thursday occupies Monday through Wednesday. Thursday check-in is valid.
>
> **Why expand a stay?** For one room with a short booking list, store one interval and reject overlaps under one lock. A Monday departure and Monday arrival can coexist. Now block only Tuesday for repairs. Nightly records let repairs and bookings compete for the same inventory. A 90-night stay touches 90 rows, so reconsider an indexed interval model if long stays dominate. Either model must protect the check and write together.
>
> **What if Tuesday is sold out?** Release the entire tentative set. Return alternatives without leaving Monday reserved.

**Java exercise.** Can a failed stay consume Monday? Save as `Hotel.java` and run `java Hotel.java`. Predict each check before running it.

> [!example]- Compare your implementation
> Reserve every night or none. The checkout date remains available.
>
> ~~~java
> import java.util.*;
>
> public class Hotel {
>     Set<Integer> busy = new HashSet<>();
>     synchronized boolean stay(int from, int until) {
>         if (from >= until) return false;
>         for (int n=from; n<until; n++) if (busy.contains(n)) return false;
>         for (int n=from; n<until; n++) busy.add(n);
>         return true;
>     }
>
>     static void check(boolean condition) {
>         if (!condition) throw new AssertionError();
>     }
>
>     void test() {
>         check(stay(2,3));
>         check(!stay(1,4));
>         check(stay(1,2) && stay(3,4));
>     }
>
>     public static void main(String[] args) {
>         new Hotel().test();
>     }
> }
> ~~~

## Car rental

[LLD-010](<19 Low-Level Design/02 - Low-Level Design Reservations and parking.md#lld-010>) · How does a future rental differ from current parking occupancy?

> [!success]- Answer and changed requirement
>
> Store a per-vehicle calendar of half-open intervals plus turnaround time. For a return at 14:00 and 30 minutes of cleaning, the next pickup can start at 14:30. Serialize conflict checks per vehicle.
>
> **Can one ready time work?** For walk-ins processed in order, compare pickup with the car’s next ready time. Now book 10:00 first, then request 08:00 to 09:30. The car fits both after cleaning. A single latest timestamp rejects the earlier rental. Keep the calendar when customers can fill gaps. Test the earlier booking second and extend its return by one minute.
>
> **What if the vehicle breaks down?** Block the affected interval and offer a confirmed replacement before releasing the original commitment.

**Java exercise.** Does cleaning occupy the return boundary? Save as `Rental.java` and run `java Rental.java`. Predict each check before running it.

> [!example]- Compare your implementation
> Reject minute 869 and accept 870 after a return at 840.
>
> ~~~java
> import java.util.*;
>
> public class Rental {
>     record Slot(int start, int ready) {}
>     List<Slot> slots = new ArrayList<>();
>     synchronized boolean rent(int start, int end) {
>         if (start >= end) return false;
>         int ready = Math.addExact(end,30);
>         for (var s : slots) if (start < s.ready && s.start < ready) return false;
>         return slots.add(new Slot(start,ready));
>     }
>
>     static void check(boolean condition) {
>         if (!condition) throw new AssertionError();
>     }
>
>     void test() {
>         check(rent(600,840));
>         check(!rent(869,900));
>         check(rent(870,900));
>         check(!rent(480,571));
>         check(rent(480,570));
>     }
>
>     public static void main(String[] args) {
>         new Rental().test();
>     }
> }
> ~~~

## Meeting rooms

[LLD-012](<19 Low-Level Design/02 - Low-Level Design Reservations and parking.md#lld-012>) · How would you book a recurring meeting across several rooms?

> [!success]- Answer and changed requirement
>
> Expand occurrences within a stated horizon. Lock room calendars in stable order. For each room, reject an interval if an existing start precedes its end and its start precedes the existing end.
>
> **Which dates are guaranteed?** Start with one meeting. For three mandatory exams, a clash on date two should leave all three unbooked. For optional study sessions, let the organizer explicitly accept dates one and three after seeing the clash. Recheck those dates when accepting. For an indefinite series, show the last guaranteed date and report each failed extension. A calendar rule alone reserves no future room.
>
> **One occurrence conflicts. What now?** Return the conflicting occurrences (report the later input for a clash inside the series) and commit none under an all-or-nothing contract. Offer explicit partial booking separately.

**Java exercise.** Can a series collide with itself? Save as `Rooms.java` and run `java Rooms.java`. Predict each check before running it.

> [!example]- Compare your implementation
> Check tentative occurrences as well as existing bookings before publishing.
>
> ~~~java
> import java.util.*;
>
> public class Rooms {
>     record Meeting(String room,int start,int end) {}
>     List<Meeting> booked = new ArrayList<>();
>     synchronized List<Meeting> book(Meeting... series) {
>         if (series.length == 0) throw new IllegalArgumentException("empty series");
>         var conflicts = new ArrayList<Meeting>();
>         var next = new ArrayList<>(booked);
>         for (var m : series) {
>             if (m.start >= m.end) throw new IllegalArgumentException("invalid interval");
>             for (var x : next)
>                 if (x.room.equals(m.room) && m.start < x.end && x.start < m.end)
>                     { conflicts.add(m); break; }
>             next.add(m);
>         }
>         if (conflicts.isEmpty()) booked = next;
>         return List.copyOf(conflicts);
>     }
>
>     static void check(boolean condition) {
>         if (!condition) throw new AssertionError();
>     }
>
>     void test() {
>         var a = new Meeting("A",1,3);
>         var clash = new Meeting("A",2,4);
>         check(book(a,clash).equals(List.of(clash)));
>         var b = new Meeting("B",1,3);
>         check(booked.isEmpty() && book(a,new Meeting("A",3,5),b).isEmpty());
>         check(book(clash,b,new Meeting("C",1,2)).equals(List.of(clash,b)));
>         check(booked.size() == 3);
>     }
>
>     public static void main(String[] args) {
>         new Rooms().test();
>     }
> }
> ~~~

## Elevator

[LLD-034](<19 Low-Level Design/05 - Low-Level Design Notifications and scheduling.md#lld-034>) · How do you assign hall calls to several cars?

> [!success]- Answer and changed requirement
>
> A dispatcher owns pending floor and direction pairs. Each car owns its ordered stops and door state. Prefer a car approaching in the requested direction and age waiting calls to avoid starvation.
>
> **Which car reaches five first?** With idle cars at four and seven, choose four. Now the car at four must descend to one before reversing. It travels seven floors to reach five, while the descending car at seven travels two for a down call. Compare pickup times including stops. If fresh calls keep winning, prioritize the oldest feasible overdue call and measure the longest wait. The code tests ownership after selection.
>
> **Two cars claim floor five. Who serves it?** Assign a generation to one car. Requeue on failure and ignore an obsolete completion.

**Java exercise.** Can a delayed arrival clear a new assignment? Save as `Dispatch.java` and run `java Dispatch.java`. Predict each check before running it.

> [!example]- Compare your implementation
> Compare the complete assignment for one hall call.
>
> ~~~java
> import java.util.*;
>
> public class Dispatch {
>     record Claim(int car,long generation) {}
>     Claim active;
>     long generation;
>     synchronized Claim assign(int car) {
>         if (active != null) return null;
>         return active = new Claim(car,++generation);
>     }
>     synchronized Claim replaceFailed(Claim failed, int car) {
>         if (active == null || !active.equals(failed)) return null;
>         return active = new Claim(car,++generation);
>     }
>     synchronized boolean arrive(Claim c) {
>         if (active == null || !active.equals(c)) return false;
>         active = null;
>         return true;
>     }
>
>     static void check(boolean condition) {
>         if (!condition) throw new AssertionError();
>     }
>
>     void test() {
>         var old = assign(1);
>         check(assign(2) == null);
>         var now = replaceFailed(old,2);
>         check(now != null && replaceFailed(old,3) == null);
>         check(!arrive(old) && arrive(now) && !arrive(now));
>         var first = assign(1);
>         var again = replaceFailed(first,1);
>         check(!arrive(first) && arrive(again));
>     }
>
>     public static void main(String[] args) {
>         new Dispatch().test();
>     }
> }
> ~~~

## ATM

[LLD-030](<19 Low-Level Design/04 - Low-Level Design Money and inventory.md#lld-030>) · How do you handle a withdrawal when cash delivery is uncertain?

> [!success]- Answer and changed requirement
>
> Reserve the amount against a withdrawal ID, persist a dispense intent and give the device that identity. Capture after delivery evidence and release on confirmed failure. Keep uncertain outcomes pending.
>
> **What can the device prove?** With an immediate receipt the caller can finish in one visit. Lose the reply after the notes leave. Releasing funds on timeout gives away cash, while dispensing again risks paying twice. Query a durable device journal by ID. If the device has no reliable lookup, keep the reservation visible and escalate for balancing. A missing reply alone proves neither outcome.
>
> **The ATM restarts after dispensing. What do you test?** Replay the same ID against the device journal and assert one debit and no second dispense.

**Java exercise.** What if the same receipt is recovered twice? Save as `Withdrawal.java` and run `java Withdrawal.java`. Predict each check before running it.

> [!example]- Compare your implementation
> Apply a verified device result to one reserved withdrawal once. Persist this transition and the debit together in production.
>
> ~~~java
> import java.util.*;
>
> public class Withdrawal {
>     enum Result { UNKNOWN, DISPENSED, FAILED }
>     Result state = Result.UNKNOWN;
>     int debits;
>     synchronized void reconcile(Result evidence) {
>         if (state != Result.UNKNOWN || evidence == Result.UNKNOWN) return;
>         state = Objects.requireNonNull(evidence);
>         if (state == Result.DISPENSED) debits++;
>     }
>
>     static void check(boolean condition) {
>         if (!condition) throw new AssertionError();
>     }
>
>     void test() {
>         reconcile(Result.UNKNOWN);
>         check(debits == 0 && state == Result.UNKNOWN);
>         reconcile(Result.DISPENSED);
>         reconcile(Result.DISPENSED);
>         check(debits == 1);
>         var failed = new Withdrawal();
>         failed.reconcile(Result.FAILED);
>         failed.reconcile(Result.FAILED);
>         check(failed.state == Result.FAILED && failed.debits == 0);
>     }
>
>     public static void main(String[] args) {
>         new Withdrawal().test();
>     }
> }
> ~~~

## Configurable eviction

[LLD-018](<19 Low-Level Design/03 - Low-Level Design Caches and limits.md#lld-018>) · How do you let a cache switch between LRU and FIFO?

> [!success]- Answer and changed requirement
>
> The cache owns entries and capacity. A policy owns ordering metadata through insert, access, removal and victim selection hooks under the same lock. With capacity two, write A and B, read A and insert C.
>
> **Which entry leaves?** Least recently used (LRU) drops B. First in, first out (FIFO) drops A. For a live switch, rebuild under the cache lock and install the replacement before unlocking. Here the current eviction order becomes the starting order for the new policy. Original insertion order would require extra history.
>
> **Which policy earns its cost?** Read A again after inserting C. LRU keeps A and avoids a reload. Now replay a scan of distinct keys with no repeat reads. Neither policy earns a hit, and FIFO avoids updating order on reads. Measure hit rate and lock wait on a representative trace before switching. During a live switch, decide whether preserving original insertion times is worth maintaining another index.

**Java exercise.** Which victim changes after a hit? Save as `Eviction.java` and run `java Eviction.java`. Predict each check before running it.

> [!example]- Compare your implementation
> Construct separate caches with access order enabled and disabled.
>
> ~~~java
> import java.util.*;
>
> public class Eviction {
>     static String victim(boolean lru) {
>         var cache = new LinkedHashMap<String,Integer>(4,0.75f,lru);
>         cache.put("A",1);
>         cache.put("B",2);
>         cache.get("A");
>         cache.put("C",3);
>         return cache.pollFirstEntry().getKey();
>     }
>
>     static void check(boolean condition) {
>         if (!condition) throw new AssertionError();
>     }
>
>     void test() {
>         check(victim(true).equals("B"));
>         check(victim(false).equals("A"));
>         var live = new LinkedHashMap<String,Integer>(4,0.75f,true);
>         live.put("A",1);
>         live.put("B",2);
>         live.get("A"); // B then A
>         live = new LinkedHashMap<>(live); // Preserve iteration order, switch to FIFO.
>         live.get("B");
>         live.put("C",3);
>         check(live.pollFirstEntry().getKey().equals("B"));
>     }
>
>     public static void main(String[] args) {
>         new Eviction().test();
>     }
> }
> ~~~

## In-memory key-value store and database

[LLD-048](<19 Low-Level Design/07 - Low-Level Design Concurrency and testing.md#lld-048>) · How would you add transactions to a key-value store?

> [!success]- Answer and changed requirement
>
> Store committed rows with versions and a private write set per transaction. For point reads, record the observed version even for an absent key. Keep a deletion version so a create-and-delete cycle cannot appear unchanged. Validate the read versions and any write preconditions under one commit lock before publishing the write set. Rollback discards the private changes.
>
> **Why track versions?** A short in-memory update can read and write entirely under one lock. If an expensive calculation would block unrelated keys, compute privately and validate before publishing. Suppose the price stored at k determines a quote at b. A change to k must invalidate the quote even when only b is written. Include k in the expected versions. If nearly every attempt retries, serialize that hot calculation or shorten it.
>
> **Is that enough for range reads?** No. A new matching row can appear. Track range changes or narrow the isolation guarantee explicitly.

**Java exercise.** Can an absent key change and disappear again? Save as `VersionedStore.java` and run `java VersionedStore.java`. Predict each check before running it.

> [!example]- Compare your implementation
> Keep a version across deletion. Start with one conditional write. Then commit several point writes together, requiring expected versions for all written keys. Here null marks deletion. The small example copies the table to avoid exposing partial writes even on arithmetic failure.
>
> ~~~java
> import java.util.*;
>
> public class VersionedStore {
>     record Row(long version,String value) {}
>     Map<String,Row> rows = new HashMap<>();
>     synchronized Row read(String k) {
>         return rows.getOrDefault(k,new Row(0,null));
>     }
>     synchronized boolean write(String k,long expected,String value) {
>         if (read(k).version != expected) return false;
>         rows.put(k,new Row(Math.incrementExact(expected),value));
>         return true;
>     }
>     synchronized boolean commit(Map<String,Long> expected, Map<String,String> writes) {
>         if (!expected.keySet().containsAll(writes.keySet())) return false;
>         for (var e : expected.entrySet())
>             if (read(e.getKey()).version() != e.getValue()) return false;
>         var next = new HashMap<>(rows);
>         writes.forEach((k,v) -> next.put(k,new Row(Math.incrementExact(expected.get(k)),v)));
>         rows = next;
>         return true;
>     }
>
>     static void check(boolean condition) {
>         if (!condition) throw new AssertionError();
>     }
>
>     void test() {
>         long seen = read("k").version;
>         check(write("k",seen,"x") && write("k",1,null));
>         check(!write("k",seen,"obsolete"));
>         check(!commit(Map.of("b",0L,"k",seen),Map.of("b","old quote")));
>         check(read("b").version()==0);
>         var writes = Map.of("b","first","k","second");
>         check(!commit(Map.of("b",0L,"k",seen),writes));
>         check(read("b").version()==0);
>         check(commit(Map.of("b",0L,"k",2L),writes));
>         check(read("b").value().equals("first") && read("k").value().equals("second"));
>     }
>
>     public static void main(String[] args) {
>         new VersionedStore().test();
>     }
> }
> ~~~

## Logging

[LLD-032](<19 Low-Level Design/05 - Low-Level Design Notifications and scheduling.md#lld-032>) · Design an asynchronous logger that does not exhaust memory.

> [!success]- Answer and changed requirement
>
> Use immutable records, a bounded queue, one writer per ordered sink and a level-based overflow policy. At 1,200 incoming and 1,000 drained each second, 2,000 empty slots fill in ten seconds.
>
> **Can the caller wait?** Use a direct write for a low-rate tool that can wait for its sink. A latency-sensitive service can buffer a short burst. Double the queue here and sustained overload still fills it in twenty seconds. For expendable diagnostics, sample or discard excess records and expose the count. If a business action requires a durable audit entry, save that entry with the action before acknowledging it. A crash immediately after acknowledgement should leave the entry recoverable.
>
> **What happens on shutdown?** Stop producers, drain to a deadline and report loss. Durable audit events need a stronger path than discardable diagnostics.

**Java exercise.** Does shutdown lose track of rejected records? Save as `LogBuffer.java` and run `java LogBuffer.java`. Predict each check before running it.

> [!example]- Compare your implementation
> Close admission before draining. Count overflow and late submissions separately. This models one diagnostic level. A single writer polls with takeNext and writes outside the lock. On shutdown that writer must finish its current record before draining the returned batch. Cap input during formatting too. The limit below bounds retained UTF-16 units, not exact heap bytes.
>
> ~~~java
> import java.util.*;
>
> public class LogBuffer {
>     Queue<String> queue = new ArrayDeque<>();
>     boolean closed;
>     int overflow, late, oversized;
>     synchronized String takeNext() { return queue.poll(); }
>     synchronized void log(String line) {
>         if (closed) late++;
>         else if (line.length() > 1024) oversized++;
>         else if (queue.size() == 2) overflow++;
>         else queue.add(line);
>     }
>     synchronized List<String> close() {
>         closed = true;
>         var batch = List.copyOf(queue);
>         queue.clear();
>         return batch;
>     }
>
>     static void check(boolean condition) {
>         if (!condition) throw new AssertionError();
>     }
>
>     void test() {
>         log("x".repeat(1025));
>         log("first");
>         check(oversized == 1 && "first".equals(takeNext()));
>         log("a"); log("b"); log("c");
>         check(close().equals(List.of("a","b")));
>         log("d");
>         check(overflow == 1 && late == 1);
>     }
>
>     public static void main(String[] args) {
>         new LogBuffer().test();
>     }
> }
> ~~~

## Pub-sub

[LLD-046](<19 Low-Level Design/07 - Low-Level Design Concurrency and testing.md#lld-046>) · Two subscribers must both receive a message. How do you model that?

> [!success]- Answer and changed requirement
>
> Keep independent positions in a retained sequence. If billing has completed through record 18, it saves next position 19. If email has completed through 16, it saves 17 and resumes there. Record progress after the required effect, and expect replay if a worker stops before saving it.
>
> **Who needs record 17?** If two replicas send the same kind of email, one work queue can divide jobs between them. Replace one replica with billing and let it take 17. Email now misses that record. Give each business function a subscription, then share work only among replicas of that function. Separate queues also work if publication to both is recoverable. A retained log lets a new subscriber replay earlier records within retention.
>
> **What if a subscriber falls behind retention?** For derived state, restore a snapshot whose checkpoint connects to retained history. If an email must actually be sent, reconcile the missing events with a durable delivery ledger or archive. A snapshot alone cannot prove delivery. Escalate any uncovered gap.

**Java exercise.** Can an out-of-order completion skip a gap? Save as `Offsets.java` and run `java Offsets.java`. Predict each check before running it.

> [!example]- Compare your implementation
> Only advance a subscriber at its next expected position. Retry a later acknowledgement once the gap closes. Ignore a duplicate below the cursor. A replayed effect needs its own stable identity.
>
> ~~~java
> import java.util.*;
>
> public class Offsets {
>     Map<String,Integer> next = new HashMap<>();
>     synchronized boolean ack(String reader,int position) {
>         if (next.getOrDefault(reader,1) != position) return false;
>         next.put(reader,Math.incrementExact(position));
>         return true;
>     }
>
>     static void check(boolean condition) {
>         if (!condition) throw new AssertionError();
>     }
>
>     void test() {
>         check(!ack("mail",2) && ack("bill",1) && ack("bill",2));
>         check(ack("mail",1) && !ack("mail",1));
>         check(next.get("mail")==2 && next.get("bill")==3);
>         check(ack("mail",2) && !ack("mail",1) && next.get("mail")==3);
>     }
>
>     public static void main(String[] args) {
>         new Offsets().test();
>     }
> }
> ~~~

## Library

[LLD-003](<19 Low-Level Design/01 - Low-Level Design Contracts and modelling.md#lld-003>) · How do you represent several copies of a title and a waiting list?

> [!success]- Answer and changed requirement
>
> A title groups physical copies. Each copy can have one active loan. The title owns ordered reservations and lends a returned copy to the first eligible waiting member through one guarded transition.
>
> **Can any copy satisfy a reservation?** A title count can answer a browsing query. For lending, track each barcode. If Maya queues only for A and B returns first, an interchangeable copy sits idle. Use one title queue when either copy works. If Maya needs large print and B is standard, skip her for B without losing her place for A. Test both return orders with the same waiting list.
>
> **What if the return is scanned twice?** Close by loan ID. A late duplicate cannot release the next member’s loan.

**Java exercise.** What if a return scan repeats after reassignment? Save as `Loans.java` and run `java Loans.java`. Predict each check before running it.

> [!example]- Compare your implementation
> One Loans instance owns a title and a queue of already eligible members. Each handoff gets a fresh loan ID within that title.
>
> ~~~java
> import java.util.*;
>
> public class Loans {
>     Queue<String> waiters = new ArrayDeque<>(List.of("Maya","Ravi"));
>     record Loan(long id,String member) {}
>     Map<String,Loan> active = new HashMap<>(Map.of(
>             "A",new Loan(1,"Ali"),"B",new Loan(2,"Bo")));
>     long last = 2;
>     synchronized boolean giveBack(String copy,long id) {
>         Loan current = active.get(copy);
>         if (current == null || current.id != id) return false;
>         if (waiters.isEmpty()) active.remove(copy);
>         else {
>             last = Math.incrementExact(last);
>             active.put(copy,new Loan(last,waiters.remove()));
>         }
>         return true;
>     }
>
>     static void check(boolean condition) {
>         if (!condition) throw new AssertionError();
>     }
>
>     void test() {
>         check(giveBack("A",1) && !giveBack("A",1));
>         check(giveBack("B",2) && waiters.isEmpty());
>         check(active.get("A").equals(new Loan(3,"Maya")));
>         check(active.get("B").equals(new Loan(4,"Ravi")));
>         check(giveBack("A",3) && !active.containsKey("A"));
>     }
>
>     public static void main(String[] args) {
>         new Loans().test();
>     }
> }
> ~~~

## File system

How would you implement rename and prevent directory cycles?

> [!success]- Answer and changed requirement
>
> Store nodes by stable ID and directories as name-to-child maps. Validate destination uniqueness and walk the proposed parent chain before updating both parent maps under one namespace lock.
>
> **When is the extra index worthwhile?** A three-node tree can scan every node and compare names only under the target parent. If lookups dominate in a large tree, add a child map per directory. Move /a to /c/new and check that /a/b disappears while /c/new/b still reaches node 2. Keeping both old and new names by accident gives one node two paths. Update both indexes under the same lock.
>
> **Can /a move under /a/b?** No. The parent walk reaches the moving node. Verify both original paths remain intact on rejection.

**Java exercise.** Can two valid-looking moves create a cycle? Save as `TreeMove.java` and run `java TreeMove.java`. Predict each check before running it.

> [!example]- Compare your implementation
> Serialize the ancestor walk with the move. Use stable IDs and simple case-sensitive path components. The root is zero. For this small tree scan all nodes for matching siblings instead of maintaining a second index. See [file identity across edits](<../../Design Pattern and System Design/05 Case Studies/05.08 - Design Pattern and System Design - File Synchronization Worked Design.md>).
>
> ~~~java
> import java.util.*;
>
> public class TreeMove {
>     Map<Integer,Integer> parent = new HashMap<>(Map.of(1,0,2,1,3,0));
>     Map<Integer,String> names = new HashMap<>(Map.of(1,"a",2,"b",3,"c"));
>     synchronized boolean move(int node,int to,String name) {
>         if (name.isBlank() || name.contains("/") || name.equals(".") || name.equals("..")) return false;
>         for (int id : parent.keySet())
>             if (id!=node && parent.get(id)==to && names.get(id).equals(name)) return false;
>         if (!parent.containsKey(node) || (to!=0 && !parent.containsKey(to))) return false;
>         for (int p=to; p!=0; p=parent.get(p)) if (p==node) return false;
>         parent.put(node,to);
>         names.put(node,name);
>         return true;
>     }
>
>     static void check(boolean condition) {
>         if (!condition) throw new AssertionError();
>     }
>
>     void test() {
>         check(!move(1,2,"new") && !move(1,0,"c"));
>         check(parent.get(1)==0 && names.get(1).equals("a"));
>         check(move(1,3,"new") && names.get(1).equals("new"));
>         check(!move(3,2,"c") && parent.get(3)==0);
>     }
>
>     public static void main(String[] args) {
>         new TreeMove().test();
>     }
> }
> ~~~

## Cart and inventory

[LLD-006](<19 Low-Level Design/01 - Low-Level Design Contracts and modelling.md#lld-006>) · How would you handle two carts competing for the last unit?

> [!success]- Answer and changed requirement
>
> The cart stores desired quantities. The inventory owner conditionally reserves stock against a checkout ID. With one unit and two checkouts, exactly one succeeds. Expiry releases only the matching reservation.
>
> **What if the first shopper walks away?** A saves the last unit in a cart at tick zero. B checks out at tick one. Under checkout-only reservation B wins. Under a five-tick cart guarantee B must wait or choose another item, even if A never pays. Offer the timer only when the customer needs that guarantee and measure how much stock sits idle.
>
> **Does adding to the cart promise stock?** Only under an explicit cart-hold contract. Otherwise recheck quantity and price at checkout.

**Java exercise.** Can old expiry release a later reservation? Save as `Stock.java` and run `java Stock.java`. Predict each check before running it.

> [!example]- Compare your implementation
> Use a fresh reservation ID per hold and match it on expiry. Pass a controlled clock tick for testing. In service code sample time under the guard. Each reservation lasts five ticks. Failed attempts do not consume an ID.
>
> ~~~java
> import java.util.*;
>
> public class Stock {
>     String held;
>     long until;
>     Set<String> used = new HashSet<>();
>     synchronized boolean reserve(String id,long now) {
>         Objects.requireNonNull(id);
>         if (now >= until) held = null;
>         if (id.equals(held)) return true;
>         if (held != null || used.contains(id)) return false;
>         long deadline = Math.addExact(now,5);
>         used.add(id);
>         until = deadline;
>         held = id;
>         return true;
>     }
>     synchronized void expire(String id,long now) {
>         if (id.equals(held) && now >= until) held=null;
>     }
>
>     static void check(boolean condition) {
>         if (!condition) throw new AssertionError();
>     }
>
>     void test() {
>         check(reserve("a",0) && !reserve("b",1));
>         expire("a",3);
>         check(reserve("a",4) && until==5);
>         check(reserve("b",5));
>         expire("a",6);
>         check(held.equals("b"));
>         expire("b",10);
>         check(held==null && !reserve("a",11));
>         try { reserve("c",Long.MAX_VALUE); throw new AssertionError(); }
>         catch (ArithmeticException expected) { check(!used.contains("c")); }
>     }
>
>     public static void main(String[] args) {
>         new Stock().test();
>     }
> }
> ~~~

## Cab booking

[LLD-014](<19 Low-Level Design/02 - Low-Level Design Reservations and parking.md#lld-014>) · What stops one driver accepting two rides?

> [!success]- Answer and changed requirement
>
> The dispatch owner checks driver availability and ride status in one transition. Assign the pair and offer generation together. When two accepts race, the loser requests another match.
>
> **When does a driver become busy?** These offers are invitations. D can see A and B but accepting A prevents accepting B. If drivers must never see competing offers, reserve D when creating A and release that reservation only on its matching timeout or cancellation. This stronger promise can leave D idle while the invitation waits. In both versions, reject a new offer for an already assigned ride.
>
> **What if an old offer expires after a reassignment?** Expire only the matching pending offer. An acceptance consumes the offer. Even its own timer must leave the accepted ride intact. End an assignment through a separate completion or cancellation decision.

**Java exercise.** Can one driver hold two rides? Save as `Ride.java` and run `java Ride.java`. Predict each check before running it.

> [!example]- Compare your implementation
> Validate the current offer and both sides of the assignment together. The dispatcher supplies fresh generations. The lab ends before completion and keeps accepted ride IDs.
>
> ~~~java
> import java.util.*;
>
> public class Ride {
>     record Offer(String driver,String ride,int generation) {}
>     Map<String,Offer> offers = new HashMap<>();
>     Map<String,Offer> assigned = new HashMap<>();
>     Set<String> taken = new HashSet<>();
>     synchronized boolean offer(Offer o) {
>         return !taken.contains(o.ride) && offers.putIfAbsent(o.ride,o) == null;
>     }
>     synchronized boolean expire(Offer o) { return offers.remove(o.ride,o); }
>     synchronized boolean accept(Offer o) {
>         if (!o.equals(offers.get(o.ride)) || assigned.containsKey(o.driver)) return false;
>         if (!taken.add(o.ride)) return false;
>         offers.remove(o.ride);
>         assigned.put(o.driver,o);
>         return true;
>     }
>
>     static void check(boolean condition) {
>         if (!condition) throw new AssertionError();
>     }
>
>     void test() {
>         var a = new Offer("D","A",2);
>         var b = new Offer("D","B",1);
>         check(offer(a) && offer(b));
>         check(!accept(new Offer("D","A",1)));
>         check(accept(a) && !accept(b) && offers.containsKey("B"));
>         var late = new Offer("E","A",3);
>         check(!offer(late) && !accept(late));
>         check(!expire(a) && expire(b) && assigned.get("D").equals(a));
>         var replacement = new Offer("E","B",4);
>         check(offer(replacement) && !expire(b) && accept(replacement));
>         check(assigned.get("E").equals(replacement) && assigned.get("D").equals(a));
>     }
>
>     public static void main(String[] args) {
>         new Ride().test();
>     }
> }
> ~~~

## Food delivery

[LLD-006](<19 Low-Level Design/01 - Low-Level Design Contracts and modelling.md#lld-006>) · How do you separate restaurant acceptance from courier assignment?

> [!success]- Answer and changed requirement
>
> The order owns preparation and handoff state. Dispatch owns courier offers. A courier cancellation before pickup releases the offer without cancelling a prepared meal.
>
> **When should dispatch start?** A meal takes twelve minutes and the courier needs eight to arrive. Calling at readiness gives pickup at minute twenty. Calling at minute four can align both at twelve. Now let cooking take twenty minutes. The early courier waits eight minutes. Use early dispatch only when the time saved justifies that wait. In either case require verified pickup before transferring custody.
>
> **What if cancellation comes after pickup?** Preserve custody evidence and start a recovery flow. A simple reassignment could create two deliveries.

**Java exercise.** Can cancellation erase evidence of pickup? Save as `Custody.java` and run `java Custody.java`. Predict each check before running it.

> [!example]- Compare your implementation
> Make the cancellation decision against the current custody record.
>
> ~~~java
> import java.util.*;
>
> public class Custody {
>     enum Phase { ASSIGNED, READY_FOR_DISPATCH, PICKED_UP, RECOVERY }
>     // One instance per assignment. Route commands by assignment ID.
>     private Phase phase = Phase.ASSIGNED;
>     private String receipt;
>     synchronized boolean pickup(String evidence) {
>         if (phase != Phase.ASSIGNED || evidence == null || evidence.isBlank()) return false;
>         receipt = evidence;
>         phase = Phase.PICKED_UP;
>         return true;
>     }
>     synchronized void cancelCourier() {
>         phase = switch (phase) {
>             case ASSIGNED -> Phase.READY_FOR_DISPATCH;
>             case PICKED_UP -> Phase.RECOVERY;
>             default -> phase;
>         };
>     }
>
>     static void check(boolean condition) {
>         if (!condition) throw new AssertionError();
>     }
>
>     void test() {
>         cancelCourier();
>         check(phase == Phase.READY_FOR_DISPATCH && !pickup("stale"));
>         var other = new Custody();
>         check(other.pickup("P7"));
>         other.cancelCourier(); other.cancelCourier();
>         check(other.phase == Phase.RECOVERY && other.receipt.equals("P7"));
>     }
>
>     public static void main(String[] args) {
>         new Custody().test();
>     }
> }
> ~~~

## Roles and permissions

[LLD-035](<19 Low-Level Design/05 - Low-Level Design Notifications and scheduling.md#lld-035>) · How would you model a permission change while work is queued?

> [!success]- Answer and changed requirement
>
> A policy evaluator checks actor, tenant, action and resource against current grants. Give grants a version and authorize again at the agreed execution boundary. A revoked editor cannot publish a previously queued draft.
>
> **Does a new grant revive old work?** If access pauses a scheduled report, a fresh authorization check can let it resume after regrant. Publishing an old draft may require fresh approval. Revoke at version 2 and restore access at 3. A current-permission check alone would now publish the version 1 request. Require the original approval version to match for this draft.
>
> **What about inherited roles?** Reject cycles on change and test effective permissions after removing a parent grant.

**Java exercise.** Can an old queued grant survive revocation and regrant? Save as `Publish.java` and run `java Publish.java`. Predict each check before running it.

> [!example]- Compare your implementation
> Check a fresh grant version under the same lock as local publication for one scoped draft.
>
> ~~~java
> import java.util.*;
>
> public class Publish {
>     long version = 1;
>     boolean allowed = true, published;
>     synchronized void grant(boolean value) {
>         version++;
>         allowed = value;
>     }
>     synchronized boolean publish(long queuedVersion) {
>         if (queuedVersion != version || !allowed || published) return false;
>         published = true;
>         return true;
>     }
>
>     static void check(boolean condition) {
>         if (!condition) throw new AssertionError();
>     }
>
>     void test() {
>         grant(false);
>         check(!publish(1) && !publish(2));
>         grant(true);
>         check(!publish(1) && publish(3) && !publish(3));
>     }
>
>     public static void main(String[] args) {
>         new Publish().test();
>     }
> }
> ~~~

## Connection pool

[LLD-049](<19 Low-Level Design/07 - Low-Level Design Concurrency and testing.md#lld-049>) · Design a bounded pool with timed borrowing and safe return.

> [!success]- Answer and changed requirement
>
> Track available, leased and opening connections under one owner. Reserve a slot before opening outside the lock. Use a lease ID so closing a stale handle twice cannot return a connection that is now in use.
>
> **Should a pool exist?** For one nightly report open a connection, finish and close it. For repeated small queries measure time spent opening sessions. If reuse helps, divide the available budget across replicas. With 32 sessions left for this service, four replicas may hold eight each. A fifth would bring the total to 40. Lower the per-replica cap before scaling or coordinate admissions centrally. Measure borrow waits and database saturation before increasing capacity.
>
> **What if opening fails?** Return the reserved slot, signal a waiter and preserve the caller’s deadline.
>
> **What if a returned connection still has an open transaction?** Reset it before making it available. If reset fails or the connection’s state is unknown, discard it and release its slot.

**Java exercise.** Can an old lease return the same slot twice? Save as `PoolSlot.java` and run `java PoolSlot.java`. Predict each check before running it.

> [!example]- Compare your implementation
> Issue distinct handles for one slot. A failed reset removes it from use until replacement. The timed path takes an absolute deadline from System.nanoTime. Waiting releases the monitor. Recheck both readiness and remaining time after each wake. Monitor entry and scheduling can delay return past the deadline. This model controls admission only.
>
> ~~~java
> import java.util.*;
>
> public class PoolSlot {
>     long sequence,leased;
>     boolean healthy = true;
>     synchronized long borrow() {
>         if (!healthy || leased!=0) return 0;
>         sequence = Math.incrementExact(sequence);
>         return leased = sequence;
>     }
>     synchronized long borrowUntil(long deadline) throws InterruptedException {
>         while (true) {
>             long remaining = deadline - System.nanoTime();
>             if (remaining <= 0) return 0;
>             if (healthy && leased==0) return borrow();
>             java.util.concurrent.TimeUnit.NANOSECONDS.timedWait(this,remaining);
>         }
>     }
>     synchronized void replacementReady() {
>         if (healthy || leased!=0) throw new IllegalStateException();
>         healthy = true;
>         notifyAll();
>     }
>     synchronized boolean release(long id,boolean resetOk) {
>         if (id==0 || leased!=id) return false;
>         healthy = resetOk;
>         leased = 0;
>         notifyAll();
>         return true;
>     }
>
>     static void check(boolean condition) {
>         if (!condition) throw new AssertionError();
>     }
>
>     void test() throws InterruptedException {
>         check(borrowUntil(System.nanoTime())==0);
>         long a = borrow();
>         check(borrowUntil(System.nanoTime()+1_000_000)==0);
>         check(release(a,true));
>         long b = borrow();
>         check(b!=0 && !release(a,true) && borrow()==0);
>         check(release(b,false) && borrow()==0);
>         replacementReady();
>         check(borrowUntil(System.nanoTime()+1_000_000_000L)>b);
>     }
>
>     public static void main(String[] args) throws InterruptedException {
>         new PoolSlot().test();
>     }
> }
> ~~~

## Workflow and rule engines

[LLD-008](<19 Low-Level Design/01 - Low-Level Design Contracts and modelling.md#lld-008>) · How would you make approval rules configurable and resumable?

> [!success]- Answer and changed requirement
>
> A versioned rule set maps immutable input to a decision. A workflow instance owns current step, decision version and pending effects. Save the decision and next step together before dispatching effects.
>
> **When is a rule engine excessive?** Start with a threshold comparison. If managers only change the number, store a versioned limit. Add a persisted workflow when a human review can span restarts. For a mandatory policy change, supersede the pending decision before dispatch and record both versions. Once dispatched, reconcile the existing effect first. Two approvals for the same action must share one effect identity.
>
> **A rule changes while approval is pending. Which version wins?** Pin the original unless policy requires an explicit audited re-evaluation. Test both paths.

**Java exercise.** Does replay use the originally approved rules? Save as `Approval.java` and run `java Approval.java`. Predict each check before running it.

> [!example]- Compare your implementation
> Pin the threshold with the immutable request. Record one pending effect for a successful decision.
>
> ~~~java
> import java.util.*;
>
> public class Approval {
>     record Request(int amount,int threshold) {}
>     Request saved;
>     Boolean approved;
>     int effects;
>     synchronized void resume() {
>         if (approved != null) return;
>         approved = saved.amount <= saved.threshold;
>         if (approved) effects++;
>     }
>
>     static void check(boolean condition) {
>         if (!condition) throw new AssertionError();
>     }
>
>     void test() {
>         int limit = 100;
>         saved = new Request(90,limit);
>         limit = 80;
>         resume();
>         resume();
>         check(approved && effects == 1);
>         // Alternative history from before dispatch. The original was superseded while pending.
>         Approval revised = new Approval();
>         revised.saved = new Request(saved.amount,limit);
>         revised.resume();
>         check(!revised.approved && revised.effects == 0);
>     }
>
>     public static void main(String[] args) {
>         new Approval().test();
>     }
> }
> ~~~

## Payments

[LLD-047](<19 Low-Level Design/07 - Low-Level Design Concurrency and testing.md#lld-047>) · How do you design a payment attempt that supports a partial refund?

> [!success]- Answer and changed requirement
>
> Store the capture and separately identified refunds in minor units. Reserve refund capacity atomically. Against a capture of 100, two simultaneous refunds of 70 cannot both be accepted.
>
> **Can one refunded flag suffice?** For a single full refund keep one operation ID and its state. Now issue two legitimate refunds of 30. A repeated 30 might also be the first reply getting lost. Amount alone cannot distinguish them. Give each new refund its own ID and reuse that ID on retries. If a reservation later fails, replay the original admission and read its final status separately.
>
> **What if the first refund times out?** Keep its 70 reserved until reconciliation, leaving at most 30 for a second operation.

**Java exercise.** Can a timeout free money for another refund? Save as `Refunds.java` and run `java Refunds.java`. Predict each check before running it.

> [!example]- Compare your implementation
> Keep unknown reservations charged against the original capture. Reject changed amounts for an admitted ID. Pre-admission refusals do not reserve an ID in this example. A true return means the original reservation was accepted. Never dispatch a second refund on replay. Resolve only from verified final evidence.
>
> ~~~java
> import java.util.*;
>
> public class Refunds {
>     Map<String,Long> reservations = new HashMap<>();
>     long available = 100;
>     Map<String,Boolean> finalResults = new HashMap<>();
>     synchronized void resolve(String id,boolean succeeded) {
>         Long amount = reservations.get(id);
>         if (amount == null) throw new IllegalArgumentException();
>         Boolean prior = finalResults.putIfAbsent(id,succeeded);
>         if (prior != null && prior != succeeded) throw new IllegalStateException();
>         if (prior == null && !succeeded) available += amount;
>     }
>     synchronized boolean reserve(String id,long amount) {
>         if (reservations.containsKey(id)) return reservations.get(id)==amount;
>         if (amount<=0 || amount>available) return false;
>         reservations.put(id,amount);
>         available -= amount;
>         return true;
>     }
>
>     static void check(boolean condition) {
>         if (!condition) throw new AssertionError();
>     }
>
>     void test() {
>         check(reserve("r",70) && reserve("r",70));
>         check(!reserve("r",71) && !reserve("s",70));
>         check(reserve("s",30) && available==0);
>         resolve("s",true);
>         resolve("r",false);
>         resolve("r",false);
>         check(reserve("r",70) && !finalResults.get("r") && available==70);
>         try { resolve("r",true); throw new AssertionError(); }
>         catch (IllegalStateException expected) { check(!finalResults.get("r")); }
>         check(available==70 && reserve("new",70) && available==0);
>     }
>
>     public static void main(String[] args) {
>         new Refunds().test();
>     }
> }
> ~~~
