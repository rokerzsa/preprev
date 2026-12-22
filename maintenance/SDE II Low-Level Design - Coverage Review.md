# Low-Level Design coverage and prompt review

[Ranked questions](<SDE II Low-Level Design - Ranked Questions.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

## Selection decisions

The opening cases cover seat holds, parking, cache eviction, expenses, throttling, vending, notifications, scheduling and editing. Revisit them with races, persistence, failures and new policies. Include diagrams and API choices where they change the implementation. Keep fleet capacity in HLD.

## Verification strategy

Extract Java 21 examples from the notes, compile them and run assertions including competing seat callers. Use controlled clocks and fake collaborators. Validate ranked prompts and links offline. Defer rendered checks until all documentation is ready.

| ID | Rank | Topic | Required demonstration |
| --- | ---: | --- | --- |
| [LLD-009](<SDE II Low-Level Design - Ranked Questions.md#lld-009>) | 1 | Reservations and parking | Make acquisition atomic per show and reject expired ownership. |
| [LLD-010](<SDE II Low-Level Design - Ranked Questions.md#lld-010>) | 2 | Reservations and parking | Separate eligibility, allocation and ticket ownership. |
| [LLD-018](<SDE II Low-Level Design - Ranked Questions.md#lld-018>) | 3 | Caches and limits | Test access ordering, eviction and expiration with a controllable clock. |
| [LLD-001](<SDE II Low-Level Design - Ranked Questions.md#lld-001>) | 4 | Contracts and modelling | Demonstrate a scoped contract and vertical slice. |
| [LLD-025](<SDE II Low-Level Design - Ranked Questions.md#lld-025>) | 5 | Money and inventory | Preserve minor units and bind identity to a request. |
| [LLD-019](<SDE II Low-Level Design - Ranked Questions.md#lld-019>) | 6 | Caches and limits | Make refill and consumption atomic with a monotonic clock. |
| [LLD-026](<SDE II Low-Level Design - Ranked Questions.md#lld-026>) | 7 | Money and inventory | Trace stock reservation, delivery, refund and uncertain outcomes. |
| [LLD-032](<SDE II Low-Level Design - Ranked Questions.md#lld-032>) | 8 | Notifications and scheduling | Implement a delivery path and distinguish submission from receipt. |
| [LLD-033](<SDE II Low-Level Design - Ranked Questions.md#lld-033>) | 9 | Notifications and scheduling | Model generations and cooperative cancellation. |
| [LLD-039](<SDE II Low-Level Design - Ranked Questions.md#lld-039>) | 10 | Editing and history | Exercise branching history and verify visible content. |
| [LLD-011](<SDE II Low-Level Design - Ranked Questions.md#lld-011>) | 11 | Reservations and parking | Define the time boundary and reject stale tokens. |
| [LLD-002](<SDE II Low-Level Design - Ranked Questions.md#lld-002>) | 12 | Contracts and modelling | Show multiplicity, ownership and an alternate outcome. |
| [LLD-044](<SDE II Low-Level Design - Ranked Questions.md#lld-044>) | 13 | Concurrency and testing | Match synchronization scope to all writers. |
| [LLD-003](<SDE II Low-Level Design - Ranked Questions.md#lld-003>) | 14 | Contracts and modelling | Separate identity, equality and orchestration. |
| [LLD-012](<SDE II Low-Level Design - Ranked Questions.md#lld-012>) | 15 | Reservations and parking | Specify ordered acquisition and all-or-none updates. |
| [LLD-027](<SDE II Low-Level Design - Ranked Questions.md#lld-027>) | 16 | Money and inventory | Define immutable postings and settlement semantics. |
| [LLD-013](<SDE II Low-Level Design - Ranked Questions.md#lld-013>) | 17 | Reservations and parking | Use versioned rates and precise duration boundaries. |
| [LLD-004](<SDE II Low-Level Design - Ranked Questions.md#lld-004>) | 18 | Contracts and modelling | Define typed outcomes, recovery and error ownership. |
| [LLD-045](<SDE II Low-Level Design - Ranked Questions.md#lld-045>) | 19 | Concurrency and testing | Control scheduling and assert invariant-level outcomes. |
| [LLD-020](<SDE II Low-Level Design - Ranked Questions.md#lld-020>) | 20 | Caches and limits | Interleave membership and recency changes. |
| [LLD-034](<SDE II Low-Level Design - Ranked Questions.md#lld-034>) | 21 | Notifications and scheduling | Wake, recheck and order by deadline and identity. |
| [LLD-028](<SDE II Low-Level Design - Ranked Questions.md#lld-028>) | 22 | Money and inventory | Find a feasible bounded allocation and reserve it atomically. |
| [LLD-005](<SDE II Low-Level Design - Ranked Questions.md#lld-005>) | 23 | Contracts and modelling | Choose representations that exclude invalid states. |
| [LLD-046](<SDE II Low-Level Design - Ranked Questions.md#lld-046>) | 24 | Concurrency and testing | Define a commit boundary and replay contract. |
| [LLD-014](<SDE II Low-Level Design - Ranked Questions.md#lld-014>) | 25 | Reservations and parking | Bind closing and release to the current ticket. |
| [LLD-021](<SDE II Low-Level Design - Ranked Questions.md#lld-021>) | 26 | Caches and limits | Manage shared futures, failures and invalidation. |
| [LLD-035](<SDE II Low-Level Design - Ranked Questions.md#lld-035>) | 27 | Notifications and scheduling | Define consent timing and handle the final race. |
| [LLD-040](<SDE II Low-Level Design - Ranked Questions.md#lld-040>) | 28 | Editing and history | Compare gap buffers, pieces and operation costs. |
| [LLD-029](<SDE II Low-Level Design - Ranked Questions.md#lld-029>) | 29 | Money and inventory | Produce transfers and state the optimization limits. |
| [LLD-006](<SDE II Low-Level Design - Ranked Questions.md#lld-006>) | 30 | Contracts and modelling | Place invariants, policies and coordination deliberately. |
| [LLD-047](<SDE II Low-Level Design - Ranked Questions.md#lld-047>) | 31 | Concurrency and testing | Move remote work outside locks and guard completion. |
| [LLD-022](<SDE II Low-Level Design - Ranked Questions.md#lld-022>) | 32 | Caches and limits | Define interval endpoints and bound per-key history. |
| [LLD-015](<SDE II Low-Level Design - Ranked Questions.md#lld-015>) | 33 | Reservations and parking | Model replacement as one guarded operation. |
| [LLD-036](<SDE II Low-Level Design - Ranked Questions.md#lld-036>) | 34 | Notifications and scheduling | Specify local time, gaps, overlaps and occurrence IDs. |
| [LLD-030](<SDE II Low-Level Design - Ranked Questions.md#lld-030>) | 35 | Money and inventory | Distinguish durable intent from physical evidence. |
| [LLD-048](<SDE II Low-Level Design - Ranked Questions.md#lld-048>) | 36 | Concurrency and testing | Define atomic repository operations and shared tests. |
| [LLD-041](<SDE II Low-Level Design - Ranked Questions.md#lld-041>) | 37 | Editing and history | Specify transaction boundaries, failure and inverses. |
| [LLD-007](<SDE II Low-Level Design - Ranked Questions.md#lld-007>) | 38 | Contracts and modelling | Test aliasing and nested mutability. |
| [LLD-037](<SDE II Low-Level Design - Ranked Questions.md#lld-037>) | 39 | Notifications and scheduling | Guard transitions and deduplicate events. |
| [LLD-023](<SDE II Low-Level Design - Ranked Questions.md#lld-023>) | 40 | Caches and limits | Maintain weight, replacement and oversized entry rules. |
| [LLD-016](<SDE II Low-Level Design - Ranked Questions.md#lld-016>) | 41 | Reservations and parking | Design a searchable index with safe revalidation. |
| [LLD-049](<SDE II Low-Level Design - Ranked Questions.md#lld-049>) | 42 | Concurrency and testing | Bound resource lifetime and drain in-flight work. |
| [LLD-031](<SDE II Low-Level Design - Ranked Questions.md#lld-031>) | 43 | Money and inventory | Separate currency balances and preserve conversion evidence. |
| [LLD-042](<SDE II Low-Level Design - Ranked Questions.md#lld-042>) | 44 | Editing and history | Reject stale edits and define collaboration semantics. |
| [LLD-038](<SDE II Low-Level Design - Ranked Questions.md#lld-038>) | 45 | Notifications and scheduling | Trace timing and choose a missed-run policy. |
| [LLD-024](<SDE II Low-Level Design - Ranked Questions.md#lld-024>) | 46 | Caches and limits | Coordinate reclamation with concurrent requests. |
| [LLD-008](<SDE II Low-Level Design - Ranked Questions.md#lld-008>) | 47 | Contracts and modelling | Separate varying behavior from static data. |
| [LLD-050](<SDE II Low-Level Design - Ranked Questions.md#lld-050>) | 48 | Concurrency and testing | Use model comparisons, boundaries, failures and shared invariants. |
| [LLD-043](<SDE II Low-Level Design - Ranked Questions.md#lld-043>) | 49 | Editing and history | Version immutable snapshots and reject stale writes. |
| [LLD-017](<SDE II Low-Level Design - Ranked Questions.md#lld-017>) | 50 | Reservations and parking | Reconcile payment and booking with one compensation obligation. |
