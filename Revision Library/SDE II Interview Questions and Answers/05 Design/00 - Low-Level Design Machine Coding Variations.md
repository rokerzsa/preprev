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
> **One occurrence conflicts. What now?** Return the conflict list and commit none under an all-or-nothing contract. Offer explicit partial booking separately.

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
>     synchronized boolean book(Meeting... series) {
>         var next = new ArrayList<>(booked);
>         for (var m : series) {
>             if (m.start >= m.end) return false;
>             for (var x : next)
>                 if (x.room.equals(m.room) && m.start < x.end && x.start < m.end)
>                     return false;
>             next.add(m);
>         }
>         booked = next;
>         return true;
>     }
>
>     static void check(boolean condition) {
>         if (!condition) throw new AssertionError();
>     }
>
>     void test() {
>         var a = new Meeting("A",1,3);
>         check(!book(a,new Meeting("A",2,4)));
>         check(booked.isEmpty() && book(a,new Meeting("A",3,5)));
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
>         var now = assign(2);
>         check(!arrive(old) && arrive(now) && !arrive(now));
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
> **Which entry leaves?** LRU drops B. FIFO drops A. Rebuild policy metadata under a defined migration rule before switching a live cache.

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
> **Is that enough for range reads?** No. A new matching row can appear. Track range changes or narrow the isolation guarantee explicitly.

**Java exercise.** Can an absent key change and disappear again? Save as `VersionedStore.java` and run `java VersionedStore.java`. Predict each check before running it.

> [!example]- Compare your implementation
> Keep a version across deletion. This exercise commits one conditional write.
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
>
>     static void check(boolean condition) {
>         if (!condition) throw new AssertionError();
>     }
>
>     void test() {
>         long seen = read("k").version;
>         check(write("k",seen,"x") && write("k",1,null));
>         check(!write("k",seen,"obsolete"));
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
> **What happens on shutdown?** Stop producers, drain to a deadline and report loss. Durable audit events need a stronger path than discardable diagnostics.

**Java exercise.** Does shutdown lose track of rejected records? Save as `LogBuffer.java` and run `java LogBuffer.java`. Predict each check before running it.

> [!example]- Compare your implementation
> Close admission before draining. Count overflow and late submissions separately.
>
> ~~~java
> import java.util.*;
>
> public class LogBuffer {
>     Queue<String> queue = new ArrayDeque<>();
>     boolean closed;
>     int overflow, late;
>     synchronized void log(String line) {
>         if (closed) late++;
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
> **What if a subscriber falls behind retention?** Report the gap, rebuild from a snapshot and resume from its checkpoint.

**Java exercise.** Can an out-of-order completion skip a gap? Save as `Offsets.java` and run `java Offsets.java`. Predict each check before running it.

> [!example]- Compare your implementation
> Only advance a subscriber at its next expected position. Retry refused acknowledgements after the gap closes.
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
> **What if the return is scanned twice?** Close by loan ID. A late duplicate cannot release the next member’s loan.

**Java exercise.** What if a return scan repeats after reassignment? Save as `Loans.java` and run `java Loans.java`. Predict each check before running it.

> [!example]- Compare your implementation
> Allocate a fresh loan ID on every handoff of this copy.
>
> ~~~java
> import java.util.*;
>
> public class Loans {
>     Queue<String> waiters = new ArrayDeque<>(List.of("Maya","Ravi"));
>     record Loan(long id,String member) {}
>     Loan current = new Loan(1,"Ali");
>     synchronized boolean giveBack(long id) {
>         if (current == null || current.id != id) return false;
>         current = waiters.isEmpty() ? null : new Loan(id+1,waiters.remove());
>         return true;
>     }
>
>     static void check(boolean condition) {
>         if (!condition) throw new AssertionError();
>     }
>
>     void test() {
>         check(giveBack(1) && !giveBack(1));
>         check(current.equals(new Loan(2,"Maya")) && waiters.size()==1);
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
> **Can /a move under /a/b?** No. The parent walk reaches the moving node. Verify both original paths remain intact on rejection.

**Java exercise.** Can two valid-looking moves create a cycle? Save as `TreeMove.java` and run `java TreeMove.java`. Predict each check before running it.

> [!example]- Compare your implementation
> Serialize the ancestor walk with the move. IDs double as immutable unique names in this simplified tree rooted at zero.
>
> ~~~java
> import java.util.*;
>
> public class TreeMove {
>     Map<Integer,Integer> parent = new HashMap<>(Map.of(1,0,2,1,3,0));
>     synchronized boolean move(int node,int to) {
>         if (!parent.containsKey(node) || (to!=0 && !parent.containsKey(to))) return false;
>         for (int p=to; p!=0; p=parent.get(p)) if (p==node) return false;
>         parent.put(node,to);
>         return true;
>     }
>
>     static void check(boolean condition) {
>         if (!condition) throw new AssertionError();
>     }
>
>     void test() {
>         check(!move(1,2) && parent.get(1)==0);
>         check(move(1,3) && !move(3,2));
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
> **Does adding to the cart promise stock?** Only under an explicit cart-hold contract. Otherwise recheck quantity and price at checkout.

**Java exercise.** Can old expiry release a later reservation? Save as `Stock.java` and run `java Stock.java`. Predict each check before running it.

> [!example]- Compare your implementation
> Use a fresh reservation ID per hold and match it on expiry.
>
> ~~~java
> import java.util.*;
>
> public class Stock {
>     String held;
>     Set<String> used = new HashSet<>();
>     synchronized boolean reserve(String id) {
>         Objects.requireNonNull(id);
>         if (id.equals(held)) return true;
>         if (held != null || !used.add(id)) return false;
>         held = id;
>         return true;
>     }
>     synchronized void expire(String id) {
>         if (id.equals(held)) held=null;
>     }
>
>     static void check(boolean condition) {
>         if (!condition) throw new AssertionError();
>     }
>
>     void test() {
>         check(reserve("a") && !reserve("b"));
>         expire("a");
>         check(reserve("b"));
>         expire("a");
>         check(held.equals("b") && !reserve("a"));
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
> **What if an old offer expires after a reassignment?** Compare both ride and generation before clearing the driver.

**Java exercise.** Can one driver hold two rides? Save as `Ride.java` and run `java Ride.java`. Predict each check before running it.

> [!example]- Compare your implementation
> Validate the current offer and both sides of the assignment together.
>
> ~~~java
> import java.util.*;
>
> public class Ride {
>     record Offer(String driver,String ride,int generation) {}
>     Map<String,Offer> offers = new HashMap<>();
>     Map<String,Offer> assigned = new HashMap<>();
>     synchronized boolean accept(Offer o) {
>         if (!o.equals(offers.get(o.ride)) || assigned.containsKey(o.driver)) return false;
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
>         offers.put("A",a); offers.put("B",b);
>         check(!accept(new Offer("D","A",1)));
>         check(accept(a) && !accept(b) && offers.containsKey("B"));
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
>     Phase phase = Phase.ASSIGNED;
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
>         check(phase == Phase.READY_FOR_DISPATCH);
>         phase = Phase.PICKED_UP;
>         cancelCourier(); cancelCourier();
>         check(phase == Phase.RECOVERY);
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
>         check(!publish(1));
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
> **What if opening fails?** Return the reserved slot, signal a waiter and preserve the caller’s deadline.
>
> **What if a returned connection still has an open transaction?** Reset it before making it available. If reset fails or the connection’s state is unknown, discard it and release its slot.

**Java exercise.** Can an old lease return the same slot twice? Save as `PoolSlot.java` and run `java PoolSlot.java`. Predict each check before running it.

> [!example]- Compare your implementation
> Issue distinct handles for one slot. A failed reset removes it from use until replacement.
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
>     synchronized boolean release(long id,boolean resetOk) {
>         if (id==0 || leased!=id) return false;
>         healthy = resetOk;
>         leased = 0;
>         return true;
>     }
>
>     static void check(boolean condition) {
>         if (!condition) throw new AssertionError();
>     }
>
>     void test() {
>         long a = borrow();
>         check(release(a,true));
>         long b = borrow();
>         check(b!=0 && !release(a,true) && borrow()==0);
>         check(release(b,false) && borrow()==0);
>     }
>
>     public static void main(String[] args) {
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
>         // An explicit re-evaluation creates a separate decision.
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
> **What if the first refund times out?** Keep its 70 reserved until reconciliation, leaving at most 30 for a second operation.

**Java exercise.** Can a timeout free money for another refund? Save as `Refunds.java` and run `java Refunds.java`. Predict each check before running it.

> [!example]- Compare your implementation
> Keep unknown reservations charged against the original capture. Reject changed amounts for a reused ID.
>
> ~~~java
> import java.util.*;
>
> public class Refunds {
>     Map<String,Long> reservations = new HashMap<>();
>     long available = 100;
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
>     }
>
>     public static void main(String[] args) {
>         new Refunds().test();
>     }
> }
> ~~~
