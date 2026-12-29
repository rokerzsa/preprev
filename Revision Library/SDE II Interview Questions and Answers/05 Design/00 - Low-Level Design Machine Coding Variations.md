# Low-Level Design · machine-coding variations

[Back to the 50 ranked questions](<19 Low-Level Design/00 - Low-Level Design Interview Index.md>)

Use these unranked probes after the linked questions. Name the state owner, write one critical operation in Java 21 and give a test that would break a naive implementation.

## Hotel

[LLD-009](<19 Low-Level Design/02 - Low-Level Design Reservations and parking.md#lld-009>) · How do you reserve three nights without double booking?

> [!success]- Answer and changed requirement
>
> Use one inventory record per room and local night. Lock the requested nights in date order, check all and commit them together. A stay from Monday to Thursday occupies Monday through Wednesday. Thursday check-in is valid.
>
> **What if Tuesday is sold out?** Release the entire tentative set. Return alternatives without leaving Monday reserved.

## Car rental

[LLD-010](<19 Low-Level Design/02 - Low-Level Design Reservations and parking.md#lld-010>) · How does a future rental differ from current parking occupancy?

> [!success]- Answer and changed requirement
>
> Store a per-vehicle calendar of half-open intervals plus turnaround time. For a return at 14:00 and 30 minutes of cleaning, the next pickup can start at 14:30. Serialize conflict checks per vehicle.
>
> **What if the vehicle breaks down?** Block the affected interval and offer a confirmed replacement before releasing the original commitment.

## Meeting rooms

[LLD-012](<19 Low-Level Design/02 - Low-Level Design Reservations and parking.md#lld-012>) · How would you book a recurring meeting across several rooms?

> [!success]- Answer and changed requirement
>
> Expand occurrences within a stated horizon. Lock room calendars in stable order. For each room, reject an interval if an existing start precedes its end and its start precedes the existing end.
>
> **One occurrence conflicts. What now?** Return the conflict list and commit none under an all-or-nothing contract. Offer explicit partial booking separately.

## Elevator

[LLD-034](<19 Low-Level Design/05 - Low-Level Design Notifications and scheduling.md#lld-034>) · How do you assign hall calls to several cars?

> [!success]- Answer and changed requirement
>
> A dispatcher owns pending floor and direction pairs. Each car owns its ordered stops and door state. Prefer a car approaching in the requested direction and age waiting calls to avoid starvation.
>
> **Two cars claim floor five. Who serves it?** Assign a generation to one car. Requeue on failure and ignore an obsolete completion.

## ATM

[LLD-030](<19 Low-Level Design/04 - Low-Level Design Money and inventory.md#lld-030>) · How do you handle a withdrawal when cash delivery is uncertain?

> [!success]- Answer and changed requirement
>
> Reserve the amount against a withdrawal ID, persist a dispense intent and give the device that identity. Capture after delivery evidence and release on confirmed failure. Keep uncertain outcomes pending.
>
> **The ATM restarts after dispensing. What do you test?** Replay the same ID against the device journal and assert one debit and no second dispense.

## Configurable eviction

[LLD-018](<19 Low-Level Design/03 - Low-Level Design Caches and limits.md#lld-018>) · How do you let a cache switch between LRU and FIFO?

> [!success]- Answer and changed requirement
>
> The cache owns entries and capacity. A policy owns ordering metadata through insert, access, removal and victim selection hooks under the same lock. With capacity two, write A and B, read A and insert C.
>
> **Which entry leaves?** LRU drops B. FIFO drops A. Rebuild policy metadata under a defined migration rule before switching a live cache.

## In-memory key-value store and database

[LLD-048](<19 Low-Level Design/07 - Low-Level Design Concurrency and testing.md#lld-048>) · How would you add transactions to a key-value store?

> [!success]- Answer and changed requirement
>
> Store committed rows with versions and a private write set per transaction. For point reads, record the observed version even for an absent key. Keep a deletion version so a create-and-delete cycle cannot appear unchanged. Validate the read versions and any write preconditions under one commit lock before publishing the write set. Rollback discards the private changes.
>
> **Is that enough for range reads?** No. A new matching row can appear. Track range changes or narrow the isolation guarantee explicitly.

## Logging

[LLD-032](<19 Low-Level Design/05 - Low-Level Design Notifications and scheduling.md#lld-032>) · Design an asynchronous logger that does not exhaust memory.

> [!success]- Answer and changed requirement
>
> Use immutable records, a bounded queue, one writer per ordered sink and a level-based overflow policy. At 1,200 incoming and 1,000 drained each second, 2,000 empty slots fill in ten seconds.
>
> **What happens on shutdown?** Stop producers, drain to a deadline and report loss. Durable audit events need a stronger path than discardable diagnostics.

## Pub-sub

[LLD-046](<19 Low-Level Design/07 - Low-Level Design Concurrency and testing.md#lld-046>) · Two subscribers must both receive a message. How do you model that?

> [!success]- Answer and changed requirement
>
> Keep independent positions in a retained sequence. If billing has completed through record 18, it saves next position 19. If email has completed through 16, it saves 17 and resumes there. Record progress after the required effect, and expect replay if a worker stops before saving it.
>
> **What if a subscriber falls behind retention?** Report the gap, rebuild from a snapshot and resume from its checkpoint.

## Library

[LLD-003](<19 Low-Level Design/01 - Low-Level Design Contracts and modelling.md#lld-003>) · How do you represent several copies of a title and a waiting list?

> [!success]- Answer and changed requirement
>
> A title groups physical copies. Each copy can have one active loan. The title owns ordered reservations and lends a returned copy to the first eligible waiting member through one guarded transition.
>
> **What if the return is scanned twice?** Close by loan ID. A late duplicate cannot release the next member’s loan.

## File system

[LLD-040](<19 Low-Level Design/06 - Low-Level Design Editing and history.md#lld-040>) · How would you implement rename and prevent directory cycles?

> [!success]- Answer and changed requirement
>
> Store nodes by stable ID and directories as name-to-child maps. Validate destination uniqueness and walk the proposed parent chain before updating both parent maps under one namespace lock.
>
> **Can /a move under /a/b?** No. The parent walk reaches the moving node. Verify both original paths remain intact on rejection.

## Cart and inventory

[LLD-006](<19 Low-Level Design/01 - Low-Level Design Contracts and modelling.md#lld-006>) · How would you handle two carts competing for the last unit?

> [!success]- Answer and changed requirement
>
> The cart stores desired quantities. The inventory owner conditionally reserves stock against a checkout ID. With one unit and two checkouts, exactly one succeeds. Expiry releases only the matching reservation.
>
> **Does adding to the cart promise stock?** Only under an explicit cart-hold contract. Otherwise recheck quantity and price at checkout.

## Cab booking

[LLD-014](<19 Low-Level Design/02 - Low-Level Design Reservations and parking.md#lld-014>) · What stops one driver accepting two rides?

> [!success]- Answer and changed requirement
>
> The dispatch owner checks driver availability and ride status in one transition. Assign the pair and offer generation together. When two accepts race, the loser requests another match.
>
> **What if an old offer expires after a reassignment?** Compare both ride and generation before clearing the driver.

## Food delivery

[LLD-006](<19 Low-Level Design/01 - Low-Level Design Contracts and modelling.md#lld-006>) · How do you separate restaurant acceptance from courier assignment?

> [!success]- Answer and changed requirement
>
> The order owns preparation and handoff state. Dispatch owns courier offers. A courier cancellation before pickup releases the offer without cancelling a prepared meal.
>
> **What if cancellation comes after pickup?** Preserve custody evidence and start a recovery flow. A simple reassignment could create two deliveries.

## Roles and permissions

[LLD-035](<19 Low-Level Design/05 - Low-Level Design Notifications and scheduling.md#lld-035>) · How would you model a permission change while work is queued?

> [!success]- Answer and changed requirement
>
> A policy evaluator checks actor, tenant, action and resource against current grants. Give grants a version and authorize again at the agreed execution boundary. A revoked editor cannot publish a previously queued draft.
>
> **What about inherited roles?** Reject cycles on change and test effective permissions after removing a parent grant.

## Connection pool

[LLD-049](<19 Low-Level Design/07 - Low-Level Design Concurrency and testing.md#lld-049>) · Design a bounded pool with timed borrowing and safe return.

> [!success]- Answer and changed requirement
>
> Track available, leased and opening connections under one owner. Reserve a slot before opening outside the lock. Use a lease ID so closing a stale handle twice cannot return a connection that is now in use.
>
> **What if opening fails?** Return the reserved slot, signal a waiter and preserve the caller’s deadline.
>
> **What if a returned connection still has an open transaction?** Reset it before making it available. If reset fails or the connection’s state is unknown, discard it and release its slot.

## Workflow and rule engines

[LLD-008](<19 Low-Level Design/01 - Low-Level Design Contracts and modelling.md#lld-008>) · How would you make approval rules configurable and resumable?

> [!success]- Answer and changed requirement
>
> A versioned rule set maps immutable input to a decision. A workflow instance owns current step, decision version and pending effects. Save the decision and next step together before dispatching effects.
>
> **A rule changes while approval is pending. Which version wins?** Pin the original unless policy requires an explicit audited re-evaluation. Test both paths.

## Payments

[LLD-047](<19 Low-Level Design/07 - Low-Level Design Concurrency and testing.md#lld-047>) · How do you design a payment attempt that supports a partial refund?

> [!success]- Answer and changed requirement
>
> Store the capture and separately identified refunds in minor units. Reserve refund capacity atomically. Against a capture of 100, two simultaneous refunds of 70 cannot both be accepted.
>
> **What if the first refund times out?** Keep its 70 reserved until reconciliation, leaving at most 30 for a second operation.
