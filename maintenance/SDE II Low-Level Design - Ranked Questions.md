# Low-Level Design — 50 ranked SDE II interview questions

[Coverage review](<SDE II Low-Level Design - Coverage Review.md>) · [Ranking notes](#ranking-notes)

Start with a contract and an invariant. Trace a Java 21 operation before changing the requirement. IDs stay fixed across rank changes.

## Ranks 1 to 10

### LLD-009

**1.** How would you implement a movie seat hold when two customers select the same seat?

*Reservations and parking · Design · Hard*

### LLD-010

**2.** Design a parking lot that assigns a suitable spot and issues a ticket. How would you add EV charging?

*Reservations and parking · Design · Medium*

### LLD-018

**3.** Implement a bounded LRU cache. How would you add TTL and thread safety?

*Caches and limits · Design · Medium*

### LLD-001

**4.** You have 45 minutes for a machine-coding round. How do you take a vague requirement to working code?

*Contracts and modelling · Explain · Easy*

### LLD-025

**5.** Design expense sharing for unequal splits. How do you handle rounding and duplicate submissions?

*Money and inventory · Design · Hard*

### LLD-019

**6.** Implement a rate limiter that lets each tenant burst and then refill gradually.

*Caches and limits · Design · Medium*

### LLD-026

**7.** Design a vending machine. What happens if payment succeeds but dispensing fails?

*Money and inventory · Design · Medium*

### LLD-032

**8.** Design notifications with channel preferences and retries. How would you avoid duplicate sends?

*Notifications and scheduling · Design · Medium*

### LLD-033

**9.** Build a job scheduler. How would cancellation interact with a running attempt and a queued retry?

*Notifications and scheduling · Design · Hard*

### LLD-039

**10.** How would you implement undo and redo in a document editor?

*Editing and history · Design · Medium*

## Ranks 11 to 20

### LLD-011

**11.** A hold expires just as confirmation and another hold arrive. Which operation wins?

*Reservations and parking · Trace · Hard*

### LLD-002

**12.** What would you put in a UML class diagram and a sequence diagram for booking a seat?

*Contracts and modelling · Explain · Easy*

### LLD-044

**13.** When would you use synchronized, a concurrent map or a database constraint to protect an invariant?

*Concurrency and testing · Compare · Medium*

### LLD-003

**14.** Which parts of a booking system are entities, value objects and services?

*Contracts and modelling · Choose · Easy*

### LLD-012

**15.** How would you reserve multiple seats together without partial success or deadlock?

*Reservations and parking · Design · Hard*

### LLD-027

**16.** Two friends settle a balance while another expense is added. How do you keep the ledger correct?

*Money and inventory · Trace · Medium*

### LLD-013

**17.** Parking fees now depend on time bands and vehicle type. Where should pricing live?

*Reservations and parking · Choose · Medium*

### LLD-004

**18.** How would you design a public API that distinguishes invalid requests, business conflicts and infrastructure failures?

*Contracts and modelling · Design · Medium*

### LLD-045

**19.** How would you test a race condition without relying on sleeps?

*Concurrency and testing · Diagnose · Hard*

### LLD-020

**20.** Your LRU uses a concurrent hash map and a separate linked list. Is it thread-safe?

*Caches and limits · Evaluate · Medium*

## Ranks 21 to 30

### LLD-034

**21.** How would a scheduler select the next due job when an earlier job arrives during a wait?

*Notifications and scheduling · Trace · Medium*

### LLD-028

**22.** How would you return exact change from a limited set of coins?

*Money and inventory · Design · Medium*

### LLD-005

**23.** When would you use a Java record, an enum, a sealed hierarchy or a regular class in LLD?

*Contracts and modelling · Compare · Easy*

### LLD-046

**24.** How do you persist an order change and notify listeners without losing an event after a crash?

*Concurrency and testing · Design · Hard*

### LLD-014

**25.** Two parking exits scan the same paid ticket. How do you prevent duplicate release or charging?

*Reservations and parking · Trace · Medium*

### LLD-021

**26.** How would you coalesce concurrent cache misses without holding a lock during a slow load?

*Caches and limits · Design · Hard*

### LLD-035

**27.** When a user opts out after a message is queued, should the worker still send it?

*Notifications and scheduling · Evaluate · Medium*

### LLD-040

**28.** How would you support a million-character document without copying the whole text on every edit?

*Editing and history · Choose · Medium*

### LLD-029

**29.** How would you simplify expense settlements without changing anyone’s net balance?

*Money and inventory · Design · Medium*

### LLD-006

**30.** How would you decide which classes own rules and which belong in a service layer?

*Contracts and modelling · Evaluate · Easy*

## Ranks 31 to 40

### LLD-047

**31.** A payment call times out while an order lock is held. How would you redesign the operation?

*Concurrency and testing · Diagnose · Hard*

### LLD-022

**32.** How would you change a burst-friendly limiter to enforce a strict rolling quota?

*Caches and limits · Compare · Medium*

### LLD-015

**33.** A customer wants to move a confirmed booking to another show. How do you preserve the original on failure?

*Reservations and parking · Design · Hard*

### LLD-036

**34.** How would you schedule a daily reminder across daylight saving time changes?

*Notifications and scheduling · Design · Medium*

### LLD-030

**35.** A vending machine restarts between commanding its motor and recording delivery. How can it recover?

*Money and inventory · Trace · Hard*

### LLD-048

**36.** How would you introduce persistence behind an in-memory repository without changing domain behavior?

*Concurrency and testing · Choose · Medium*

### LLD-041

**37.** How would you group a sequence of editor commands into one undoable action?

*Editing and history · Trace · Medium*

### LLD-007

**38.** How do you prevent callers from mutating internal state through getters or constructor arguments?

*Contracts and modelling · Design · Easy*

### LLD-037

**39.** A notification provider sends duplicated and out-of-order callbacks. How do you update delivery status?

*Notifications and scheduling · Diagnose · Medium*

### LLD-023

**40.** What changes when a cache is bounded by bytes instead of entry count?

*Caches and limits · Evaluate · Medium*

## Ranks 41 to 50

### LLD-016

**41.** How would you find the nearest eligible parking spot without scanning every floor?

*Reservations and parking · Choose · Medium*

### LLD-049

**42.** Who owns the executor, connections and shutdown sequence in a machine-coding solution?

*Concurrency and testing · Evaluate · Medium*

### LLD-031

**43.** Expense sharing now supports multiple currencies. What changes in the model and tests?

*Money and inventory · Design · Medium*

### LLD-042

**44.** Two users edit the same document version. Can you still apply a local undo stack?

*Editing and history · Diagnose · Hard*

### LLD-038

**45.** How do fixed-rate and fixed-delay jobs behave when execution takes longer than the interval?

*Notifications and scheduling · Compare · Medium*

### LLD-024

**46.** Millions of inactive tenants leave rate-limit state behind. When can you safely remove a bucket?

*Caches and limits · Diagnose · Hard*

### LLD-008

**47.** How would you add a new payment channel without scattering conditionals or building an unnecessary framework?

*Contracts and modelling · Evaluate · Medium*

### LLD-050

**48.** What test suite would convince you that an in-memory implementation is correct beyond the happy path?

*Concurrency and testing · Design · Medium*

### LLD-043

**49.** How would you autosave an editor while typing continues and writes finish out of order?

*Editing and history · Design · Hard*

### LLD-017

**50.** A customer paid after the seat hold expired and someone else booked it. How would you finish the workflow?

*Reservations and parking · Design · Hard*

## Ranking notes

This editorial SDE II order emphasizes machine coding and recurring design decisions before narrower extensions. It does not estimate employer-specific frequency.
