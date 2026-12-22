# Low-Level Design interview index

[Master question index](<../../00.01 - Master Question Index.md>) · [All interview routes](<../../00.00 - Start Here.md>)

Java 21. Assume one process unless the question changes that boundary. Run examples with assertions enabled and state which effects need durable coordination. Try the [machine-coding variations](<../00 - Low-Level Design Machine Coding Variations.md>) after the ranked cases. Try the question before opening the answer. Ranks reflect study priority.

## Ranks 1 to 10

**1.** [LLD-009](<02 - Low-Level Design Reservations and parking.md#lld-009>) · How would you implement a movie seat hold when two customers select the same seat?

**2.** [LLD-010](<02 - Low-Level Design Reservations and parking.md#lld-010>) · Design a parking lot that assigns a suitable spot and issues a ticket. How would you add EV charging?

**3.** [LLD-018](<03 - Low-Level Design Caches and limits.md#lld-018>) · Implement a bounded LRU cache. How would you add TTL and thread safety?

**4.** [LLD-001](<01 - Low-Level Design Contracts and modelling.md#lld-001>) · You have 45 minutes for a machine-coding round. How do you take a vague requirement to working code?

**5.** [LLD-025](<04 - Low-Level Design Money and inventory.md#lld-025>) · Design expense sharing for unequal splits. How do you handle rounding and duplicate submissions?

**6.** [LLD-019](<03 - Low-Level Design Caches and limits.md#lld-019>) · Implement a rate limiter that lets each tenant burst and then refill gradually.

**7.** [LLD-026](<04 - Low-Level Design Money and inventory.md#lld-026>) · Design a vending machine. What happens if payment succeeds but dispensing fails?

**8.** [LLD-032](<05 - Low-Level Design Notifications and scheduling.md#lld-032>) · Design notifications with channel preferences and retries. How would you avoid duplicate sends?

**9.** [LLD-033](<05 - Low-Level Design Notifications and scheduling.md#lld-033>) · Build a job scheduler. How would cancellation interact with a running attempt and a queued retry?

**10.** [LLD-039](<06 - Low-Level Design Editing and history.md#lld-039>) · How would you implement undo and redo in a document editor?

## Ranks 11 to 25

**11.** [LLD-011](<02 - Low-Level Design Reservations and parking.md#lld-011>) · A hold expires just as confirmation and another hold arrive. Which operation wins?

**12.** [LLD-002](<01 - Low-Level Design Contracts and modelling.md#lld-002>) · What would you put in a UML class diagram and a sequence diagram for booking a seat?

**13.** [LLD-044](<07 - Low-Level Design Concurrency and testing.md#lld-044>) · When would you use synchronized, a concurrent map or a database constraint to protect an invariant?

**14.** [LLD-003](<01 - Low-Level Design Contracts and modelling.md#lld-003>) · Which parts of a booking system are entities, value objects and services?

**15.** [LLD-012](<02 - Low-Level Design Reservations and parking.md#lld-012>) · How would you reserve multiple seats together without partial success or deadlock?

**16.** [LLD-027](<04 - Low-Level Design Money and inventory.md#lld-027>) · Two friends settle a balance while another expense is added. How do you keep the ledger correct?

**17.** [LLD-013](<02 - Low-Level Design Reservations and parking.md#lld-013>) · Parking fees now depend on time bands and vehicle type. Where should pricing live?

**18.** [LLD-004](<01 - Low-Level Design Contracts and modelling.md#lld-004>) · How would you design a public API that distinguishes invalid requests, business conflicts and infrastructure failures?

**19.** [LLD-045](<07 - Low-Level Design Concurrency and testing.md#lld-045>) · How would you test a race condition without relying on sleeps?

**20.** [LLD-020](<03 - Low-Level Design Caches and limits.md#lld-020>) · Your LRU uses a concurrent hash map and a separate linked list. Is it thread-safe?

**21.** [LLD-034](<05 - Low-Level Design Notifications and scheduling.md#lld-034>) · How would a scheduler select the next due job when an earlier job arrives during a wait?

**22.** [LLD-028](<04 - Low-Level Design Money and inventory.md#lld-028>) · How would you return exact change from a limited set of coins?

**23.** [LLD-005](<01 - Low-Level Design Contracts and modelling.md#lld-005>) · When would you use a Java record, an enum, a sealed hierarchy or a regular class in LLD?

**24.** [LLD-046](<07 - Low-Level Design Concurrency and testing.md#lld-046>) · How do you persist an order change and notify listeners without losing an event after a crash?

**25.** [LLD-014](<02 - Low-Level Design Reservations and parking.md#lld-014>) · Two parking exits scan the same paid ticket. How do you prevent duplicate release or charging?

## Ranks 26 to 50

**26.** [LLD-021](<03 - Low-Level Design Caches and limits.md#lld-021>) · How would you coalesce concurrent cache misses without holding a lock during a slow load?

**27.** [LLD-035](<05 - Low-Level Design Notifications and scheduling.md#lld-035>) · When a user opts out after a message is queued, should the worker still send it?

**28.** [LLD-040](<06 - Low-Level Design Editing and history.md#lld-040>) · How would you support a million-character document without copying the whole text on every edit?

**29.** [LLD-029](<04 - Low-Level Design Money and inventory.md#lld-029>) · How would you simplify expense settlements without changing anyone’s net balance?

**30.** [LLD-006](<01 - Low-Level Design Contracts and modelling.md#lld-006>) · How would you decide which classes own rules and which belong in a service layer?

**31.** [LLD-047](<07 - Low-Level Design Concurrency and testing.md#lld-047>) · A payment call times out while an order lock is held. How would you redesign the operation?

**32.** [LLD-022](<03 - Low-Level Design Caches and limits.md#lld-022>) · How would you change a burst-friendly limiter to enforce a strict rolling quota?

**33.** [LLD-015](<02 - Low-Level Design Reservations and parking.md#lld-015>) · A customer wants to move a confirmed booking to another show. How do you preserve the original on failure?

**34.** [LLD-036](<05 - Low-Level Design Notifications and scheduling.md#lld-036>) · How would you schedule a daily reminder across daylight saving time changes?

**35.** [LLD-030](<04 - Low-Level Design Money and inventory.md#lld-030>) · A vending machine restarts between commanding its motor and recording delivery. How can it recover?

**36.** [LLD-048](<07 - Low-Level Design Concurrency and testing.md#lld-048>) · How would you introduce persistence behind an in-memory repository without changing domain behavior?

**37.** [LLD-041](<06 - Low-Level Design Editing and history.md#lld-041>) · How would you group a sequence of editor commands into one undoable action?

**38.** [LLD-007](<01 - Low-Level Design Contracts and modelling.md#lld-007>) · How do you prevent callers from mutating internal state through getters or constructor arguments?

**39.** [LLD-037](<05 - Low-Level Design Notifications and scheduling.md#lld-037>) · A notification provider sends duplicated and out-of-order callbacks. How do you update delivery status?

**40.** [LLD-023](<03 - Low-Level Design Caches and limits.md#lld-023>) · What changes when a cache is bounded by bytes instead of entry count?

**41.** [LLD-016](<02 - Low-Level Design Reservations and parking.md#lld-016>) · How would you find the nearest eligible parking spot without scanning every floor?

**42.** [LLD-049](<07 - Low-Level Design Concurrency and testing.md#lld-049>) · Who owns the executor, connections and shutdown sequence in a machine-coding solution?

**43.** [LLD-031](<04 - Low-Level Design Money and inventory.md#lld-031>) · Expense sharing now supports multiple currencies. What changes in the model and tests?

**44.** [LLD-042](<06 - Low-Level Design Editing and history.md#lld-042>) · Two users edit the same document version. Can you still apply a local undo stack?

**45.** [LLD-038](<05 - Low-Level Design Notifications and scheduling.md#lld-038>) · How do fixed-rate and fixed-delay jobs behave when execution takes longer than the interval?

**46.** [LLD-024](<03 - Low-Level Design Caches and limits.md#lld-024>) · Millions of inactive tenants leave rate-limit state behind. When can you safely remove a bucket?

**47.** [LLD-008](<01 - Low-Level Design Contracts and modelling.md#lld-008>) · How would you add a new payment channel without scattering conditionals or building an unnecessary framework?

**48.** [LLD-050](<07 - Low-Level Design Concurrency and testing.md#lld-050>) · What test suite would convince you that an in-memory implementation is correct beyond the happy path?

**49.** [LLD-043](<06 - Low-Level Design Editing and history.md#lld-043>) · How would you autosave an editor while typing continues and writes finish out of order?

**50.** [LLD-017](<02 - Low-Level Design Reservations and parking.md#lld-017>) · A customer paid after the seat hold expired and someone else booked it. How would you finish the workflow?

## By topic

**Reservations and parking** · [LLD-009](<02 - Low-Level Design Reservations and parking.md#lld-009>) · [LLD-010](<02 - Low-Level Design Reservations and parking.md#lld-010>) · [LLD-011](<02 - Low-Level Design Reservations and parking.md#lld-011>) · [LLD-012](<02 - Low-Level Design Reservations and parking.md#lld-012>) · [LLD-013](<02 - Low-Level Design Reservations and parking.md#lld-013>) · [LLD-014](<02 - Low-Level Design Reservations and parking.md#lld-014>) · [LLD-015](<02 - Low-Level Design Reservations and parking.md#lld-015>) · [LLD-016](<02 - Low-Level Design Reservations and parking.md#lld-016>) · [LLD-017](<02 - Low-Level Design Reservations and parking.md#lld-017>)

**Caches and limits** · [LLD-018](<03 - Low-Level Design Caches and limits.md#lld-018>) · [LLD-019](<03 - Low-Level Design Caches and limits.md#lld-019>) · [LLD-020](<03 - Low-Level Design Caches and limits.md#lld-020>) · [LLD-021](<03 - Low-Level Design Caches and limits.md#lld-021>) · [LLD-022](<03 - Low-Level Design Caches and limits.md#lld-022>) · [LLD-023](<03 - Low-Level Design Caches and limits.md#lld-023>) · [LLD-024](<03 - Low-Level Design Caches and limits.md#lld-024>)

**Contracts and modelling** · [LLD-001](<01 - Low-Level Design Contracts and modelling.md#lld-001>) · [LLD-002](<01 - Low-Level Design Contracts and modelling.md#lld-002>) · [LLD-003](<01 - Low-Level Design Contracts and modelling.md#lld-003>) · [LLD-004](<01 - Low-Level Design Contracts and modelling.md#lld-004>) · [LLD-005](<01 - Low-Level Design Contracts and modelling.md#lld-005>) · [LLD-006](<01 - Low-Level Design Contracts and modelling.md#lld-006>) · [LLD-007](<01 - Low-Level Design Contracts and modelling.md#lld-007>) · [LLD-008](<01 - Low-Level Design Contracts and modelling.md#lld-008>)

**Money and inventory** · [LLD-025](<04 - Low-Level Design Money and inventory.md#lld-025>) · [LLD-026](<04 - Low-Level Design Money and inventory.md#lld-026>) · [LLD-027](<04 - Low-Level Design Money and inventory.md#lld-027>) · [LLD-028](<04 - Low-Level Design Money and inventory.md#lld-028>) · [LLD-029](<04 - Low-Level Design Money and inventory.md#lld-029>) · [LLD-030](<04 - Low-Level Design Money and inventory.md#lld-030>) · [LLD-031](<04 - Low-Level Design Money and inventory.md#lld-031>)

**Notifications and scheduling** · [LLD-032](<05 - Low-Level Design Notifications and scheduling.md#lld-032>) · [LLD-033](<05 - Low-Level Design Notifications and scheduling.md#lld-033>) · [LLD-034](<05 - Low-Level Design Notifications and scheduling.md#lld-034>) · [LLD-035](<05 - Low-Level Design Notifications and scheduling.md#lld-035>) · [LLD-036](<05 - Low-Level Design Notifications and scheduling.md#lld-036>) · [LLD-037](<05 - Low-Level Design Notifications and scheduling.md#lld-037>) · [LLD-038](<05 - Low-Level Design Notifications and scheduling.md#lld-038>)

**Editing and history** · [LLD-039](<06 - Low-Level Design Editing and history.md#lld-039>) · [LLD-040](<06 - Low-Level Design Editing and history.md#lld-040>) · [LLD-041](<06 - Low-Level Design Editing and history.md#lld-041>) · [LLD-042](<06 - Low-Level Design Editing and history.md#lld-042>) · [LLD-043](<06 - Low-Level Design Editing and history.md#lld-043>)

**Concurrency and testing** · [LLD-044](<07 - Low-Level Design Concurrency and testing.md#lld-044>) · [LLD-045](<07 - Low-Level Design Concurrency and testing.md#lld-045>) · [LLD-046](<07 - Low-Level Design Concurrency and testing.md#lld-046>) · [LLD-047](<07 - Low-Level Design Concurrency and testing.md#lld-047>) · [LLD-048](<07 - Low-Level Design Concurrency and testing.md#lld-048>) · [LLD-049](<07 - Low-Level Design Concurrency and testing.md#lld-049>) · [LLD-050](<07 - Low-Level Design Concurrency and testing.md#lld-050>)

## By exercise

**Design** · [LLD-009](<02 - Low-Level Design Reservations and parking.md#lld-009>) · [LLD-010](<02 - Low-Level Design Reservations and parking.md#lld-010>) · [LLD-018](<03 - Low-Level Design Caches and limits.md#lld-018>) · [LLD-025](<04 - Low-Level Design Money and inventory.md#lld-025>) · [LLD-019](<03 - Low-Level Design Caches and limits.md#lld-019>) · [LLD-026](<04 - Low-Level Design Money and inventory.md#lld-026>) · [LLD-032](<05 - Low-Level Design Notifications and scheduling.md#lld-032>) · [LLD-033](<05 - Low-Level Design Notifications and scheduling.md#lld-033>) · [LLD-039](<06 - Low-Level Design Editing and history.md#lld-039>) · [LLD-012](<02 - Low-Level Design Reservations and parking.md#lld-012>) · [LLD-004](<01 - Low-Level Design Contracts and modelling.md#lld-004>) · [LLD-028](<04 - Low-Level Design Money and inventory.md#lld-028>) · [LLD-046](<07 - Low-Level Design Concurrency and testing.md#lld-046>) · [LLD-021](<03 - Low-Level Design Caches and limits.md#lld-021>) · [LLD-029](<04 - Low-Level Design Money and inventory.md#lld-029>) · [LLD-015](<02 - Low-Level Design Reservations and parking.md#lld-015>) · [LLD-036](<05 - Low-Level Design Notifications and scheduling.md#lld-036>) · [LLD-007](<01 - Low-Level Design Contracts and modelling.md#lld-007>) · [LLD-031](<04 - Low-Level Design Money and inventory.md#lld-031>) · [LLD-050](<07 - Low-Level Design Concurrency and testing.md#lld-050>) · [LLD-043](<06 - Low-Level Design Editing and history.md#lld-043>) · [LLD-017](<02 - Low-Level Design Reservations and parking.md#lld-017>)

**Explain** · [LLD-001](<01 - Low-Level Design Contracts and modelling.md#lld-001>) · [LLD-002](<01 - Low-Level Design Contracts and modelling.md#lld-002>)

**Trace** · [LLD-011](<02 - Low-Level Design Reservations and parking.md#lld-011>) · [LLD-027](<04 - Low-Level Design Money and inventory.md#lld-027>) · [LLD-034](<05 - Low-Level Design Notifications and scheduling.md#lld-034>) · [LLD-014](<02 - Low-Level Design Reservations and parking.md#lld-014>) · [LLD-030](<04 - Low-Level Design Money and inventory.md#lld-030>) · [LLD-041](<06 - Low-Level Design Editing and history.md#lld-041>)

**Compare** · [LLD-044](<07 - Low-Level Design Concurrency and testing.md#lld-044>) · [LLD-005](<01 - Low-Level Design Contracts and modelling.md#lld-005>) · [LLD-022](<03 - Low-Level Design Caches and limits.md#lld-022>) · [LLD-038](<05 - Low-Level Design Notifications and scheduling.md#lld-038>)

**Choose** · [LLD-003](<01 - Low-Level Design Contracts and modelling.md#lld-003>) · [LLD-013](<02 - Low-Level Design Reservations and parking.md#lld-013>) · [LLD-040](<06 - Low-Level Design Editing and history.md#lld-040>) · [LLD-048](<07 - Low-Level Design Concurrency and testing.md#lld-048>) · [LLD-016](<02 - Low-Level Design Reservations and parking.md#lld-016>)

**Diagnose** · [LLD-045](<07 - Low-Level Design Concurrency and testing.md#lld-045>) · [LLD-047](<07 - Low-Level Design Concurrency and testing.md#lld-047>) · [LLD-037](<05 - Low-Level Design Notifications and scheduling.md#lld-037>) · [LLD-042](<06 - Low-Level Design Editing and history.md#lld-042>) · [LLD-024](<03 - Low-Level Design Caches and limits.md#lld-024>)

**Evaluate** · [LLD-020](<03 - Low-Level Design Caches and limits.md#lld-020>) · [LLD-035](<05 - Low-Level Design Notifications and scheduling.md#lld-035>) · [LLD-006](<01 - Low-Level Design Contracts and modelling.md#lld-006>) · [LLD-023](<03 - Low-Level Design Caches and limits.md#lld-023>) · [LLD-049](<07 - Low-Level Design Concurrency and testing.md#lld-049>) · [LLD-008](<01 - Low-Level Design Contracts and modelling.md#lld-008>)
