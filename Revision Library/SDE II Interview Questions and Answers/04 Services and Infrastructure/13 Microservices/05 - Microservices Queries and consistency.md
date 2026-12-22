# Microservices · Queries and consistency

[Microservices interview index](<00 - Microservices Interview Index.md>)

[Rank 12 · MS-037](#ms-037) · [Rank 20 · MS-038](#ms-038) · [Rank 27 · MS-039](#ms-039) · [Rank 33 · MS-040](#ms-040) · [Rank 39 · MS-041](#ms-041) · [Rank 45 · MS-042](#ms-042)

## MS-037

Payment says settled but the order page says unpaid. How do you distinguish a stale cache, a delayed projection and an unresolved payment?

*Rank 12 · Queries and consistency · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d trace the same order and payment attempt across the provider, Payments, the order projection and the response cache. Verify whether settlement is authoritative, then compare event IDs and source versions at each hop. If the projection has caught up but the normal read differs, investigate the cache. If the projection is behind, inspect publication and consumption. While the evidence is unresolved, prevent a second charge.

> [!example]- Reasoning and worked example
>
> Payments records capture C9 at payment version 12. The order page uses version 10. A direct projection read shows version 12 and paid, so refresh the cached response and check invalidation. If the projection itself shows version 10, trace event 12 through the outbox and consumer. If Payments only has a pending attempt, reconcile that attempt with the provider.

> [!question]- Interviewer follow-ups
>
> **Why avoid comparing order version 10 with payment version 12 directly?** Independent counters measure different histories. Compare the last applied payment version with its source.
>
> **What should a user see during catch-up?** Show verified payment status separately from pending order confirmation when possible.
>
> **Would a shorter cache lifetime fix consumer lag?** No. Refreshing from a stale projection reproduces the stale answer.

> [!hint]- Quick revision
>
> Follow one attempt through its source version, event, projection and cache.
>
> **Search terms** · stale read, projection lag, payment status, cache invalidation
>
> [Reference](https://microservices.io/patterns/data/cqrs.html)
>
> [Related question MS-017](<03 - Microservices Transactions and recovery.md#ms-017>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-038

How would you show one order history page when order, payment and shipment data have different owners?

*Rank 20 · Queries and consistency · Design · Medium*

> [!success]- Interview answer
>
> For a modest page I’d fetch a page of orders first, then batch payment and shipment lookups by those order IDs in parallel. Join by ID and handle missing results explicitly. For a high-volume dashboard that filters or sorts across owners, I’d maintain a dedicated read model from their changes. That reduces request fan-out at the cost of propagation delay, reconciliation and rebuild work.

> [!example]- Reasoning and worked example
>
> A history page lists 20 orders. One Orders request plus two batch requests uses three calls instead of one plus 40 individual lookups. If shipment lookup fails, preserve the order list and label tracking unavailable. For “all unpaid orders sorted by shipment date”, filtering after fetching 20 arbitrary orders gives incorrect pagination. Query a projection that supports the complete filter and sort.

> [!question]- Interviewer follow-ups
>
> **How do you avoid mixing customers?** Apply account scope to every batch and validate each returned ID against the requested set.
>
> **What if payment must be current?** Read the authoritative payment service for the selected order before taking a consequential action.
>
> **How do you repair a projection?** Rebuild from an authoritative snapshot and catch up changes with version checks.

> [!hint]- Quick revision
>
> Compose small bounded pages. Materialize cross-owner filtering and sorting when the read path demands it.
>
> **Search terms** · API composition, read model, batch lookup, pagination
>
> [Reference](https://microservices.io/patterns/data/api-composition.html)
>
> [Related question MS-037](<05 - Microservices Queries and consistency.md#ms-037>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-039

What is eventual consistency from the customer’s perspective? How would you offer read-your-writes after checkout?

*Rank 27 · Queries and consistency · Explain · Medium*

> [!success]- Interview answer
>
> Eventual consistency means a successful write can be visible at the owner before it reaches a customer-facing copy. If updates stop and replication succeeds, the copies converge. For read-your-writes, return the committed order ID and version. On the next read, require a projection that has applied at least that version, wait briefly or consult the owner. If none is available, show the acknowledged state with an explicit refresh status.

> [!example]- Reasoning and worked example
>
> Checkout creates O8 at version 4, while the history view is at version 3. The application shows the receipt from the write and requests O8 with minimum version 4. If the view catches up to 5, return it. If it stays at 3 past the deadline, read Orders directly or show that history is updating. Never invite another purchase because a projection omitted O8.

> [!question]- Interviewer follow-ups
>
> **Does this make every customer’s view current?** It provides a minimum version for the relevant read. Other clients can still see older data.
>
> **Can I compare versions from two services?** Only with a defined mapping. Track the relevant source version per entity.
>
> **Why bound the wait?** A stalled consumer must not turn a freshness preference into an indefinite request.

> [!hint]- Quick revision
>
> Return a write receipt, carry its version and define a bounded fallback for stale reads.
>
> **Search terms** · eventual consistency, read-your-writes, projection version
>
> [Reference](https://microservices.io/patterns/data/cqrs.html)
>
> [Related question MS-037](<05 - Microservices Queries and consistency.md#ms-037>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-040

Does CQRS require event sourcing or separate databases? Apply it to an order dashboard.

*Rank 33 · Queries and consistency · Compare · Easy*

> [!success]- Interview answer
>
> CQRS separates the model used to decide and apply changes from the model used to answer queries. Both can initially use one database. Event sourcing is a different choice about storing the history of changes as the authoritative record. A CQRS command handler can simply update current state. Separate read storage is useful when query shape or scale justifies its synchronization cost.

> [!example]- Reasoning and worked example
>
> An order cancellation command verifies ownership and dispatch state before updating the order. The dashboard query returns a flattened summary with the latest payment label and tracking reference. Start with a SQL view over owned data. If other services supply those fields, a local projection can consume their updates and expose its freshness.

> [!question]- Interviewer follow-ups
>
> **Can a dashboard decide whether cancellation is legal?** It can suggest the action. The command owner must recheck current state.
>
> **Does separation require asynchronous updates?** No. Two models can read and write the same transactional store.
>
> **When would you avoid CQRS?** Simple CRUD with similar reads and writes often gains little from maintaining separate models.

> [!hint]- Quick revision
>
> CQRS separates decisions from views. Event sourcing determines how history is stored.
>
> **Search terms** · CQRS, query model, command handler, event sourcing
>
> [Reference](https://martinfowler.com/bliki/CQRS.html)
>
> [Related question MS-038](<05 - Microservices Queries and consistency.md#ms-038>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-041

An order projection receives version 12 before version 11. How do you handle duplicates and gaps?

*Rank 39 · Queries and consistency · Trace · Hard*

> [!success]- Interview answer
>
> I’d check what version means and whether the event carries complete state or a delta. If the projection is at 10 and a complete authoritative snapshot at 12 arrives, it can replace the older view if intermediate transitions have no required effects. For deltas, applying 12 while missing 11 may corrupt the result. Buffer the gap, request the missing history or rebuild from a verified snapshot. Persist projection changes and progress together.

> [!example]- Reasoning and worked example
>
> At version 10 a balance is 100. Version 11 adds 30 and 12 subtracts 20. Applying only 12 gives 80. Applying both once in order gives 110. A complete version-12 snapshot of 110 can repair this balance view. A delayed version 11 must then be ignored for this view.

> [!question]- Interviewer follow-ups
>
> **Can version 12 trigger a shipment while skipping 11?** Not safely if 11 represents a required business transition. State replacement and effect processing have different requirements.
>
> **What if versions skip by design?** Use the producer’s sequencing contract or explicit predecessor IDs before declaring a gap.
>
> **How do you bound buffering?** Set size and age limits and start a controlled rebuild when they are exceeded.

> [!hint]- Quick revision
>
> Snapshots can supersede older views. Deltas need their prerequisites and duplicate guards.
>
> **Search terms** · projection gap, snapshot, delta, replay
>
> [Reference](https://microservices.io/patterns/data/transactional-outbox.html)
>
> [Related question MS-037](<05 - Microservices Queries and consistency.md#ms-037>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-042

A finance report must agree with the payment ledger at a cutoff. Can it use an eventually consistent read model?

*Rank 45 · Queries and consistency · Design · Hard*

> [!success]- Interview answer
>
> An eventually consistent view can serve a cutoff report if I can prove it includes all required ledger entries through that cutoff and excludes later entries. Define the accounting rule and timezone, capture a consistent source boundary and track contiguous progress for each input. Reconcile counts and totals by currency and transaction type against the authoritative ledger. If the evidence is incomplete, delay finalization or report directly from the ledger.

> [!example]- Reasoning and worked example
>
> At closing, partition A must be complete through position 120 and B through 95. A has reached 120. B has seen 97 but is missing 94. The report is incomplete. Repair that gap and calculate from records within the captured boundary, excluding B’s later entries 96 and 97. Preserve the report version for review.

> [!question]- Interviewer follow-ups
>
> **Why not compare only net totals?** A missed charge and refund of the same amount can cancel numerically. Reconcile identifiers and gross totals too.
>
> **What about a late adjustment?** Apply the agreed accounting rule and record an explicit correction or restatement with lineage.
>
> **Does a recent refresh timestamp prove completeness?** No. It does not show whether every required entry was applied.

> [!hint]- Quick revision
>
> Define the cutoff, prove contiguous coverage and reconcile against the ledger.
>
> **Search terms** · financial projection, cutoff, watermark, reconciliation
>
> [Reference](https://microservices.io/patterns/data/cqrs.html)
>
> [Related question MS-041](<05 - Microservices Queries and consistency.md#ms-041>) · [Return to ranked index](<00 - Microservices Interview Index.md>)
