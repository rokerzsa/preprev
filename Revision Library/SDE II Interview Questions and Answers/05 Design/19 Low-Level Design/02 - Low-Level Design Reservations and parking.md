# Low-Level Design · Reservations and parking

[Low-Level Design interview index](<00 - Low-Level Design Interview Index.md>)

[Rank 1 · LLD-009](#lld-009) · [Rank 2 · LLD-010](#lld-010) · [Rank 11 · LLD-011](#lld-011) · [Rank 15 · LLD-012](#lld-012) · [Rank 17 · LLD-013](#lld-013) · [Rank 25 · LLD-014](#lld-014) · [Rank 33 · LLD-015](#lld-015) · [Rank 41 · LLD-016](#lld-016) · [Rank 50 · LLD-017](#lld-017)

## LLD-009

How would you implement a movie seat hold when two customers select the same seat?

*Rank 1 · Reservations and parking · Design · Hard*

> [!success]- Interview answer
>
> I’d give each show and seat pair one authoritative state. An available seat can acquire a hold containing an owner, unique token and deadline. Confirmation requires that exact live hold. Within one JVM I’d sample time and check and update the state under the same monitor. Across processes I’d move that condition into the shared store.

> [!example]- Reasoning and worked example
>
> Save as `Seat.java` and run `java -ea Seat.java` on Java 21. A passing run is silent. Without `-ea`, Java skips the assertions.
>
> ~~~java
> import java.util.concurrent.*;
> import java.util.concurrent.atomic.AtomicLong;
> import java.util.function.LongSupplier;
>
> class Seat {
>     record Hold(long id, String owner, long until) {}
>     private final LongSupplier clock;
>     private Hold current;
>     private long sequence;
>     private boolean booked;
>     Seat(LongSupplier clock) { this.clock = clock; }
>
>     synchronized Hold acquire(String owner) {
>         if (owner == null || owner.isBlank()) throw new IllegalArgumentException("owner");
>         long now = clock.getAsLong();
>         if (booked || current != null && now < current.until()) return null;
>         return current = new Hold(++sequence, owner, Math.addExact(now, 10));
>     }
>     synchronized boolean confirm(String owner, long id) {
>         if (booked || current == null || current.id() != id ||
>             !current.owner().equals(owner) || clock.getAsLong() >= current.until())
>             return false;
>         booked = true;
>         current = null;
>         return true;
>     }
>     public static void main(String[] args) throws Exception {
>         var time = new AtomicLong();
>         var seat = new Seat(time::get);
>         var ready = new CountDownLatch(2);
>         var go = new CountDownLatch(1);
>         try (var pool = Executors.newFixedThreadPool(2)) {
>             Callable<Hold> attempt = () -> {
>                 ready.countDown();
>                 go.await();
>                 return seat.acquire(Thread.currentThread().getName());
>             };
>             var a = pool.submit(attempt);
>             var b = pool.submit(attempt);
>             try {
>                 if (!ready.await(5, TimeUnit.SECONDS))
>                     throw new IllegalStateException("workers did not start");
>             } finally {
>                 go.countDown();
>             }
>             Hold x = a.get(5, TimeUnit.SECONDS), y = b.get(5, TimeUnit.SECONDS);
>             assert (x == null) != (y == null);
>             Hold old = x == null ? y : x;
>             time.set(10);
>             assert !seat.confirm(old.owner(), old.id());
>             Hold fresh = seat.acquire("new");
>             assert !seat.confirm(old.owner(), old.id());
>             assert !seat.confirm("new", old.id());
>             assert !seat.confirm("wrong", fresh.id());
>             assert seat.confirm("new", fresh.id());
>             assert seat.acquire("late") == null;
>         }
>     }
> }
> ~~~
>
> A single Seat instance represents show 8, seat B4. The gate releases two contenders together. Exactly one gets a token. At tick 10 the winning hold expires, a new buyer takes it, and the stale token cannot book the new buyer’s seat. The injected clock and IDs are local to this demonstration. Owners come from authenticated context.

> [!question]- Interviewer follow-ups
>
> **Why include the show?** B4 can be booked independently at two screenings.
>
> **Why check expiry on access?** A delayed cleanup task must never extend the customer’s right to confirm.
>
> **Could two Seat objects protect the same row?** Separate monitors would race. Ensure canonical ownership or use one conditional database update.

> [!hint]- Quick revision
>
> One show-seat owner. Compare identity and deadline in the transition.
>
> **Search terms** · movie booking seat hold concurrency token expiry
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/CountDownLatch.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-010](<02 - Low-Level Design Reservations and parking.md#lld-010>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-010

Design a parking lot that assigns a suitable spot and issues a ticket. How would you add EV charging?

*Rank 2 · Reservations and parking · Design · Medium*

> [!success]- Interview answer
>
> I’d keep the lot responsible for assigning one eligible free spot and recording its active ticket as one operation. A spot describes capabilities such as charging. A vehicle request specifies requirements. Eligibility filters candidates, an allocation policy orders them and a separate pricing policy computes fees. Adding EV support changes eligibility and possibly selection priority.

> [!example]- Reasoning and worked example
>
> Save as `Parking.java` and run `java -ea Parking.java` on Java 21. A passing run is silent. Without `-ea`, Java skips the assertions.
>
> ~~~java
> import java.util.*;
> class Parking {
>     record Spot(int id, boolean charger) {}
>     record Ticket(long id, Spot spot) {}
>     private final List<Spot> spots = List.of(new Spot(1,false), new Spot(2,true));
>     private final Map<Spot,Ticket> active = new HashMap<>();
>     private long seq;
>     synchronized Optional<Ticket> enter(boolean needsCharge) {
>         for (var s : spots) {
>             if ((needsCharge && !s.charger()) || active.containsKey(s)) continue;
>             var t = new Ticket(++seq, s);
>             active.put(s, t);
>             return Optional.of(t);
>         }
>         return Optional.empty();
>     }
>     synchronized boolean exit(Ticket t) { return active.remove(t.spot(), t); }
>     public static void main(String[] args) {
>         var overflow = new Parking();
>         overflow.enter(false).orElseThrow();
>         var second = overflow.enter(false);
>         assert second.orElseThrow().spot().charger();
>         var chargingFirst = new Parking();
>         var first = chargingFirst.enter(true).orElseThrow();
>         assert first.spot().charger();
>         var deniedCharge = chargingFirst.enter(true);
>         var spareRegular = chargingFirst.enter(false);
>         assert deniedCharge.isEmpty() && spareRegular.isPresent();
>         var lot = new Parking();
>         var regular = lot.enter(false).orElseThrow();
>         assert !regular.spot().charger();
>         var ev = lot.enter(true).orElseThrow();
>         var full = lot.enter(true);
>         assert ev.spot().charger() && full.isEmpty();
>         boolean released = lot.exit(ev);
>         assert released;
>         var next = lot.enter(true).orElseThrow();
>         boolean stale = lot.exit(ev);
>         var blocked = lot.enter(true);
>         assert !stale && blocked.isEmpty();
>         boolean done = lot.exit(next);
>         assert done;
>     }
> }
> ~~~
>
> The example prefers the ordinary spot but lets a second regular car take the last charger. That improves occupancy at the cost of turning away the next charging request. If chargers are reserved, reject a charger for a noncharging request in the eligibility check and change the overflow test to expect an empty result. Releasing a ticket checks both spot and ticket identity. A delayed duplicate exit therefore cannot free a spot that has already been reassigned. Scanning the ordered list is linear and adequate for the small lot.

> [!question]- Interviewer follow-ups
>
> **What if two entrances race?** Both call the same synchronized allocation boundary. Separate servers need a shared claim.
>
> **Is every EV a charging request?** Ask the driver. An EV without a charging requirement can use a regular spot.
>
> **Where do rates belong?** Capture a rate version and entry time on the ticket and let an independent calculator quote at exit.

> [!hint]- Quick revision
>
> Filter, choose, claim and bind release to the ticket.
>
> **Search terms** · parking lot allocation EV ticket ownership
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Map.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-009](<02 - Low-Level Design Reservations and parking.md#lld-009>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-011

A hold expires just as confirmation and another hold arrive. Which operation wins?

*Rank 11 · Reservations and parking · Trace · Hard*

> [!success]- Interview answer
>
> Define the hold as valid from acquisition up to but excluding its deadline. Each operation checks the authoritative time inside the same atomic decision as the state change. Confirmation must match the current token and owner. Expiry can release only that same generation. A scheduled cleanup is an optimization, so its arrival order cannot decide ownership.

> [!example]- Reasoning and worked example
>
> A holds until tick 10. A confirmation checked at 9 can book the seat and B must fail. At 10, A is already ineligible even if B has not arrived. If B acquires at 10, a delayed expiry event for A must compare the old token and leave B alone.
>
> If the business promises priority at admission, record commands with trusted time and sequence at one durable seat owner and process them in order. A valid confirmation admitted at 9 but processed at 11 must precede B’s admission at 10. This queues B behind earlier work. Keep the simpler decision-time rule if that wait is unacceptable and explain it to buyers.

> [!question]- Interviewer follow-ups
>
> **Does starting a request at tick 9 reserve priority?** Under this contract the guarded decision time counts.
>
> **What if the client clock differs?** Only the owner’s clock decides. Client timers are advisory.
>
> **How would you test the race?** Exercise both serialization orders at ticks 9 and 10 and assert a single final owner.

> [!hint]- Quick revision
>
> Choose the exact cutoff and compare the token on every delayed action.
>
> **Search terms** · deadline expiry linearization stale token booking
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/Clock.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-009](<02 - Low-Level Design Reservations and parking.md#lld-009>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-012

How would you reserve multiple seats together without partial success or deadlock?

*Rank 15 · Reservations and parking · Design · Hard*

> [!success]- Interview answer
>
> I’d reject duplicate seat IDs, establish a canonical order and claim all requested seats in one atomic boundary. For a small local implementation a show-level monitor is enough. For shared storage lock the relevant rows in the same order across operations, recheck availability at one decision time and write one group hold or roll back everything.

> [!example]- Reasoning and worked example
>
> A asks for B1 and B2 while B asks for B2 and B1. Both acquire locks in B1 then B2 order. If A wins, B observes both held and gets a conflict. If B2 had already been booked, A must leave B1 free. Compare the locked show-seat IDs with the entire requested set before changing any row. If B1 exists and B9 is missing, the query may return only free B1. Reject the group and verify B1 remains free. Give the successful group one deadline and release it as a unit.

> [!question]- Interviewer follow-ups
>
> **Why sort even if callers supply an order?** Opposite lock acquisition can form a cycle.
>
> **Does sorted locking eliminate all database deadlocks?** Other resources may participate. Use bounded transaction retries for confirmed aborts.
>
> **What if customers can accept a subset?** Make partial allocation a separate explicit contract with an accepted-seat list.

> [!hint]- Quick revision
>
> Canonicalize, lock, recheck and commit the group or none.
>
> **Search terms** · multi-seat reservation all or none lock ordering deadlock
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/concurrent/locks/ReentrantLock.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-044](<07 - Low-Level Design Concurrency and testing.md#lld-044>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-013

Parking fees now depend on time bands and vehicle type. Where should pricing live?

*Rank 17 · Reservations and parking · Choose · Medium*

> [!success]- Interview answer
>
> I’d let the ticket own entry time, vehicle category and the applicable rate plan version. A pure pricing policy receives that snapshot and the exit instant and returns an itemized quote. Clarify grace periods, started versus completed intervals, rounding, caps and how rate changes affect existing tickets.

> [!example]- Reasoning and worked example
>
> Assume the first 60 minutes cost ₹40 and each additional started 30 minutes costs ₹15. Exactly 60 minutes costs ₹40, 61 costs ₹55 and 91 costs ₹70. For a vehicle charged double, 91 minutes costs ₹140 if the multiplier applies to the full fee. Keep charger usage as a separately metered line.

> [!question]- Interviewer follow-ups
>
> **How do you avoid rounding twice?** Work in integer duration units and apply the specified ceiling once per band.
>
> **What if the plan changes mid-stay?** Pinning the entry plan makes the quote predictable. If new tariffs apply to future bands, retain effective intervals. Suppose the extra band rises to ₹20 exactly at minute 60. A 91-minute stay then costs ₹80 instead of ₹70. Define which rate covers a band that straddles the change before implementing it.
>
> **Which clock handles daylight saving?** Measure elapsed time between instants. Apply a zone only for local tariff rules.
>
> **How do you catch started-band rounding errors?** Test stays of 59, 60 and 61 minutes. Only the last enters the second band. At 90 the total is still ₹55. At 91 it rises to ₹70 under the entry plan. Use exact elapsed units before rounding once.

> [!hint]- Quick revision
>
> Capture plan version and test both sides of every billing boundary.
>
> **Search terms** · parking tariff rate plan rounding Duration EV
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/time/Duration.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-010](<02 - Low-Level Design Reservations and parking.md#lld-010>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-014

Two parking exits scan the same paid ticket. How do you prevent duplicate release or charging?

*Rank 25 · Reservations and parking · Trace · Medium*

> [!success]- Interview answer
>
> I’d separate payment, gate actuation and spot release. A paid ticket can claim an exit attempt exactly once through a guarded state transition. Only a matching active ticket can release a spot, and a duplicate scan returns the recorded outcome. I’d release on confirmed departure if the business requires physical vacancy.

> [!example]- Reasoning and worked example
>
> Ticket T7 owns spot 12. Exit A claims T7 and B sees an exit already in progress. Departure confirmation clears the assignment only if it still points to T7. A new car gets T8. A delayed T7 sensor message now affects zero assignments and cannot free T8’s spot.
>
> At a staffed gate, an attendant can confirm departure against the pending attempt. Add a sensor for unattended exits and route both confirmations through the same conditional close. A scan alone would make a jammed lane look vacant. Drop the sensor event and verify that the spot stays occupied until an attendant verifies departure.

> [!question]- Interviewer follow-ups
>
> **Can the second scan trigger another charge?** A settled ticket returns its existing payment reference.
>
> **What if the barrier never opens?** Keep exit pending and reconcile the device state or involve an attendant.
>
> **Why is spot ID alone insufficient?** The spot is reused. The ticket identifies which occupancy may end.

> [!hint]- Quick revision
>
> Tie exit to the paid ticket, the physical departure and the current assignment.
>
> **Search terms** · parking ticket duplicate scan exit idempotent release
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/Map.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-010](<02 - Low-Level Design Reservations and parking.md#lld-010>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-015

A customer wants to move a confirmed booking to another show. How do you preserve the original on failure?

*Rank 33 · Reservations and parking · Design · Hard*

> [!success]- Interview answer
>
> I’d treat a move as a request tied to the original booking version and the specific target seat. In one shared store, secure both resources in a consistent order, verify the source is still transferable and the destination is available, then change both assignments in one transaction. Any conflict leaves the original intact.

> [!example]- Reasoning and worked example
>
> A has show 1 seat B4 and wants show 2 seat C8. B wins C8 before A’s update. The move returns unavailable while B4 remains confirmed for A. If a surcharge requires a remote call, hold C8 temporarily while preserving B4, then exchange only after rechecking both and handling payment outcome. If a captured surcharge is confirmed after C8 expires, first resolve any uncertain move commit by its command ID. On definitive failure, persist the failed move and a unique refund intent for that charge together. Replay the callback and verify B4 is unchanged, no later C8 holder is disturbed and only one refund intent exists.

> [!question]- Interviewer follow-ups
>
> **What if the same move is submitted twice?** Persist the command identity and return its previous result.
>
> **Can I release B4 before attempting the new booking?** That violates the preserve-on-failure guarantee.
>
> **What if the stores cannot commit together?** Expose a pending transfer with reservations and recovery, or restrict the guarantee to one transactional scope.

> [!hint]- Quick revision
>
> Keep the original until the destination and all move conditions are secured.
>
> **Search terms** · booking change atomic transfer conditional move reservation
>
> [Reference](https://www.postgresql.org/docs/current/tutorial-transactions.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-012](<02 - Low-Level Design Reservations and parking.md#lld-012>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-016

How would you find the nearest eligible parking spot without scanning every floor?

*Rank 41 · Reservations and parking · Choose · Medium*

> [!success]- Interview answer
>
> I’d define nearest relative to a particular entrance and eligible relative to the vehicle’s requirements. With fixed entrances, maintain ordered sets of free candidates by distance and spot ID for each entrance and capability class. Before issuing a ticket, recheck eligibility and ownership and remove the chosen spot from every affected index atomically.

> [!example]- Reasoning and worked example
>
> Spot 12 is closest to the north entrance and also appears in the south entrance’s EV index. Two attendants select it. The first successful claim makes its ticket authoritative. The second must skip the stale candidate and retry. A release reinserts it only if the matching ticket still owns it.

> [!question]- Interviewer follow-ups
>
> **What does the index cost?** For E entrances, maintaining a sorted set per entrance can take O(E log N) work per change and O(E × N) references before extra capability indexes.
>
> **What if there is only one small floor?** A simple scan can be easier and fast enough.
>
> **What if distance changes with blocked ramps?** Refresh the affected ranking before promising the nearest spot, or compare current routes for all eligible candidates under a consistent map version. If spot 12 moves from 20 to 70 metres and 14 stays at 30, choose 14 even though 12 is still reachable. Recheck the map version at claim time.
>
> **Can equal distances produce unstable allocation tests?** Define a secondary order by spot ID. Insert two equidistant eligible spots in reversed orders and require the same winner from both indexes.

> [!hint]- Quick revision
>
> Index for lookup, validate against ownership and update every view on release.
>
> **Search terms** · parking nearest spot TreeSet eligibility indexing
>
> [Reference](https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/TreeSet.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-010](<02 - Low-Level Design Reservations and parking.md#lld-010>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)

## LLD-017

A customer paid after the seat hold expired and someone else booked it. How would you finish the workflow?

*Rank 50 · Reservations and parking · Design · Hard*

> [!success]- Interview answer
>
> I’d separate payment outcome from seat entitlement. A successful charge does not override a later valid booking. Apply the payment confirmation once, then try to confirm the exact live hold. If it no longer belongs to this buyer, record one compensation obligation tied to the charge. Tell the customer that the seat was unavailable and report refund progress separately.

> [!example]- Reasoning and worked example
>
> A holds B4 until 10:05. B books it at 10:06. At 10:07 A’s payment confirmation arrives. With one shared database, record A’s provider reference, reject the obsolete hold and enqueue a refund intent unique to that capture in one transaction. Across separate stores, persist the capture first and have a durable workflow record the guarded seat decision before creating the refund intent. A repeated callback finds the same intent. After a timeout, reconcile by the original refund identity. Resend the same payload and key only under provider coverage for both attempts or after definitive proof the prior request cannot take effect and has not succeeded. An inconclusive lookup outside coverage leaves the refund pending for review without a second send. B remains booked.

> [!question]- Interviewer follow-ups
>
> **Can we give A a different seat?** Only under an agreed substitution policy or explicit consent. Reserve the alternative first.
>
> **What if the charge is only authorized?** Void an uncaptured authorization when supported. Refund a settled capture.
>
> **What final assertions matter?** One seat owner, one recorded charge outcome, at most one refund obligation per capture and visible recovery until resolved.

> [!hint]- Quick revision
>
> Validate the exact hold, preserve the new owner and reconcile each charge once.
>
> **Search terms** · seat booking payment expiry refund compensation idempotency
>
> [Reference](https://www.postgresql.org/docs/current/tutorial-transactions.html) · [LLD walkthroughs](<../../../Design Pattern and System Design/03 Low-Level Design/03.00 - Design Pattern and System Design - LLD Reading Index.md>)
>
> [Related question LLD-011](<02 - Low-Level Design Reservations and parking.md#lld-011>) · [Return to ranked index](<00 - Low-Level Design Interview Index.md>)
