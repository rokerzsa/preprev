# High-Level Design · Commerce and booking

[High-Level Design interview index](<00 - High-Level Design Interview Index.md>)

[Rank 1 · HLD-008](#hld-008) · [Rank 7 · HLD-009](#hld-009) · [Rank 11 · HLD-010](#hld-010) · [Rank 20 · HLD-011](#hld-011) · [Rank 27 · HLD-012](#hld-012) · [Rank 42 · HLD-013](#hld-013) · [Rank 50 · HLD-014](#hld-014)

## HLD-008

Design ticket sales for a popular show. How do you keep browsing fast without selling a seat twice?

*Rank 1 · Commerce and booking · Design · Hard*

> [!success]- Interview answer
>
> I’d separate a cacheable event page and approximate seat map from the operation that grants a seat. A waiting room admits buyers at the measured safe reservation rate. One authority per show-seat pair conditionally creates a short hold. Confirmation checks its owner, token and deadline. A durable payment attempt connects the external charge to that hold. A late charge needs reconciliation even if the seat has gone.

> [!example]- Reasoning and worked example
>
> ~~~text
> Fans → CDN → event page and seat projection
> Buyers → waiting room → hold API → seat store
> Checkout → payment provider → callback → booking or refund
> ~~~
>
> Suppose 120,000 buyers arrive in 30 seconds, or 4,000 per second. If testing supports 800 hold attempts per second and each buyer attempts once, 96,000 remain queued after 30 seconds with no abandonment. POST /holds carries the show, seats and request ID. Keep seats for this show in one transactional store. For a group, lock distinct seat rows in ID order, verify the full set and availability at one decision time, and commit one group token and deadline or none. Confirm the whole group under the same guard. A booked B2 must leave free B1 unchanged. Measure the 800/s limit with the expected mix of group sizes. A stale green seat on the map can yield a conflict, never a second booking.
>
> At 300 attempts/s with the same tested mix, use direct guarded holds with an admission cap. During the surge, reject excess attempts with retry guidance if customers accept losing their place. Add the waiting room when preserving turn order matters. If admitted buyers average two attempts, budget about 400 buyers/s before headroom and still meter actual attempts. A queue token grants no seat.

> [!question]- Interviewer follow-ups
>
> **Why not sell from Redis alone?** Losing or evicting a temporary entry cannot safely erase a paid entitlement.
>
> **What if payment succeeds after reassignment?** Preserve the new booking and record one refund or reversal obligation against the old capture.
>
> **How does this differ from LLD?** LLD implements the guarded transition. Here I choose its owner, admission capacity and recovery path.
>
> **If all 120,000 buyers need one attempt, what backlog remains after thirty seconds at 800 per second?** At most 24,000 pass. The remaining 96,000 need another 120 seconds with no arrivals. Expire stale queue entries and show an estimate separately from a seat guarantee.

> [!hint]- Quick revision
>
> Cache browsing, meter entry and serialize ownership. Reconcile money separately.
>
> **Search terms** · ticketing waiting room overselling hold payment
>
> [Reference](https://www.postgresql.org/docs/current/ddl-constraints.html) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-001](<01 - High-Level Design Requirements and capacity.md#hld-001>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-009

Design a payment service that survives timeouts and duplicate callbacks without charging twice.

*Rank 7 · Commerce and booking · Design · Hard*

> [!success]- Interview answer
>
> I’d persist a payment attempt scoped to merchant, order and request identity, including amount and currency. Assume one full payment per order. Serialize admission on the merchant and order. While A7 is pending or captured, a different request key must not start another charge. Test two different keys concurrently and require one dispatch intent. Permit a new attempt only after definitive failure with no possible later capture. Reuse a stable provider key for that operation and record the provider reference. A timeout means unknown. A verified callback or reconciliation worker advances the attempt and posts the matching ledger entry once. I’d expose pending while the outcome is unresolved.

> [!example]- Reasoning and worked example
>
> ~~~text
> POST /payments → attempt store → provider
> Provider callback → verified event → ledger and outbox
> Reconciler → provider status → same transition
> ~~~
>
> At 500 attempts per second, a 0.2% ambiguous-response rate creates one unresolved attempt per second, or 3,600 per hour without recovery. Suppose the provider captures A7, the response disappears and two callbacks arrive. One conditional transaction records the capture and balanced ledger postings under the provider’s capture ID. A callback or reconciliation result for the same capture observes the existing record even if it carries a different event ID.
>
> If split tender is required, replace the single-attempt gate with an atomic amount check against the order total in its fixed currency. Reject a different currency before reserving funds. On an order for 100, reserve 60 before dispatch. A timeout still leaves at most 40 available for a second method. Convert reserved amounts to captured amounts once, release only proven failures and reject 41 while the first 60 is unresolved.

> [!question]- Interviewer follow-ups
>
> **What if the same key carries a different amount?** Reject it against the stored request fingerprint.
>
> **Is provider deduplication permanent?** Respect the provider’s retention window. Resolve old attempts before trying again.
>
> **What if the provider cannot confirm a result?** Keep the uncertainty visible and escalate for reconciliation instead of issuing another blind charge.
>
> **What if the capture callback and a reconciliation file describe the same charge with different message IDs?** Match the provider account, effect type and capture reference. Compare amount and currency. Record one balanced posting or quarantine conflicting details. A refund under the same payment gets its own identity.

> [!hint]- Quick revision
>
> Bind identity to amount, distinguish unknown from declined and book one confirmed capture.
>
> **Search terms** · payments idempotency ledger callback reconciliation
>
> [Reference](https://docs.stripe.com/api/idempotent_requests) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-008](<02 - High-Level Design Commerce and booking.md#hld-008>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-010

How would you design e-commerce checkout across carts, inventory, payment and fulfillment?

*Rank 11 · Commerce and booking · Design · Medium*

> [!success]- Interview answer
>
> I’d treat the cart as editable intent. Checkout creates a durable order from a validated price and inventory snapshot, then requests a time-bounded stock reservation. Authorize payment, confirm inventory and initiate fulfillment through explicit transitions. Every external step has a stable identity and a recovery action. I’d agree on when capture happens before designing compensation.

> [!example]- Reasoning and worked example
>
> ~~~text
> Cart → order → stock hold → payment authorization → durable allocation
>                  ↓ expiry         ↓ decline
>                release       release hold
> Allocation + required payment state → order confirmation → fulfillment outbox → shipment
> ~~~
>
> With 2,000 checkout attempts per minute and a three-minute hold, up to 6,000 one-unit reservations can accumulate if none complete early and stock permits. For a scarce SKU, enforce remaining units atomically. In this example capture after durable allocation and before fulfillment. A definitive capture failure releases the allocation once and resolves any remaining authorization. An unknown capture keeps the order pending and allocation reserved for reconciliation. Test that a timeout creates no shipment and that a confirmed capture with a valid allocation commits one fulfillment intent with order confirmation. If authorization succeeds after the hold expires, do not ship. Void the authorization or initiate a refund if already captured.
>
> Prefer authorization first when supported because a failed allocation can often be handled by releasing an authorization. If the only method debits immediately, secure the allocation before debit where possible. Otherwise explain the refund risk before accepting payment. Replay a successful debit after the hold was lost and require one refund obligation and zero fulfillment intents.

> [!question]- Interviewer follow-ups
>
> **Why not reserve when an item enters the cart?** Idle carts can starve buyers. Short holds near purchase bound the impact.
>
> **What if fulfillment receives the event twice?** Claim a unique shipment identity before creating the external shipment.
>
> **What does the buyer see during recovery?** A stable order ID with an honest pending or compensating status.

> [!hint]- Quick revision
>
> Cart is intent. Reserve scarce inventory, record payment state and fulfill confirmed orders once.
>
> **Search terms** · ecommerce checkout inventory saga fulfillment compensation
>
> [Reference](https://www.postgresql.org/docs/current/tutorial-transactions.html) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-009](<02 - High-Level Design Commerce and booking.md#hld-009>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-011

Design ride matching for a busy city. How do you prevent two riders getting the same driver?

*Rank 20 · Commerce and booking · Design · Hard*

> [!success]- Interview answer
>
> I’d ingest driver positions into a short-lived spatial index and find nearby candidates using adjacent cells. Rank by estimated pickup time and current eligibility. The index is only a hint. An assignment authority conditionally reserves one driver for one active trip and expires unaccepted offers. Use a matching request ID to make repeated accepts safe.

> [!example]- Reasoning and worked example
>
> ~~~text
> Driver GPS → live cell index → nearby candidates
> Ride request → matcher → assignment transaction → offer → accept
> ~~~
>
> With 60,000 active drivers updating every three seconds, the index receives 20,000 updates per second. Two matchers can both find driver D near a cell boundary. One transaction verifies that both the ride and D lack an active offer or assignment, then creates the offer against both. The losing matcher tries another driver only if its ride still needs one. Acceptance must match the current offer and deadline.
>
> For a depot with 40 drivers, scan their latest eligible positions. When that scan misses the pickup-search deadline, build the cell index alongside it. Compare candidates and pickup times on the same fresh positions, especially across borders. Keep the assignment transaction unchanged. If the index falls behind, widen the search only with fresh evidence or report no reliable match.

> [!question]- Interviewer follow-ups
>
> **How do you avoid missing drivers across cell borders?** Search neighboring cells and refine by distance or travel time.
>
> **What if a driver disconnects after receiving the offer?** Expire the offer by its version and reject a late accept after reassignment.
>
> **Should each GPS update touch the trip ledger?** No. Preserve important trip milestones separately from replaceable position updates.

> [!hint]- Quick revision
>
> Use approximate geography for discovery and one guarded assignment for ownership.
>
> **Search terms** · ride matching spatial index driver reservation geolocation
>
> [Reference](https://www.postgresql.org/docs/current/ddl-constraints.html) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-008](<02 - High-Level Design Commerce and booking.md#hld-008>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-012

Design a food delivery platform from restaurant acceptance to live courier tracking.

*Rank 27 · Commerce and booking · Design · Medium*

> [!success]- Interview answer
>
> I’d make the order state authoritative for restaurant acceptance, preparation, pickup and delivery. Dispatch owns courier offers and assignments. Location updates feed a short-lived tracking view and estimated arrival, while durable milestones drive customer promises and payment actions. Coordinate services with versioned events and recovery for expired offers or cancellation races.

> [!example]- Reasoning and worked example
>
> ~~~text
> Order → restaurant acceptance → preparation → handoff → completion
>                       ↘ dispatch → courier assignment
> Courier GPS → live tracking view → customer
> ~~~
>
> At 30,000 couriers sending positions every five seconds, tracking receives 6,000 updates per second. Accept only a newer sequence for the current assignment. A delayed location update from a former courier must not roll the display back or imply delivery. Serialize pickup and pre-pickup cancellation at the order owner against the same active assignment and order version. Dispatch waits for that committed decision before replacing a courier. If a courier cancels before pickup, release that assignment and redispatch. After pickup, keep the custody record and require a verified return or transfer before clearing it. Race both commands in each order. Either cancellation wins and pickup fails, or pickup wins and ordinary redispatch is blocked.

> [!question]- Interviewer follow-ups
>
> **Can I dispatch before acceptance?** Speculative matching can lower latency but wastes courier effort if the restaurant declines.
>
> **What if an acceptance arrives after cancellation?** Check the order version and reject the stale transition, then reconcile any external action.
>
> **What if tracking fails?** Preserve order milestones and display last update time instead of inventing current location.

> [!hint]- Quick revision
>
> Model who owns the order, the assignment and the physical handoff.
>
> **Search terms** · food delivery dispatch restaurant tracking order lifecycle
>
> [Reference](https://aws.amazon.com/builders-library/avoiding-insurmountable-queue-backlogs/) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-011](<02 - High-Level Design Commerce and booking.md#hld-011>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-013

How would you reconcile an internal payment ledger against a provider settlement file?

*Rank 42 · Commerce and booking · Trace · Medium*

> [!success]- Interview answer
>
> I’d import each settlement file with a stable batch identity and retain the original records. Match entries by account, provider transaction ID, event type and currency. Compare gross captures, refunds, fees and net amounts with the internal ledger over the same settlement window. Separate timing differences from genuine mismatches and post reviewed corrections as new entries.

> [!example]- Reasoning and worked example
>
> ~~~text
> Provider file → staged rows → matching and totals ← internal ledger
>                                     ↓
>                            exceptions → review → correction
> ~~~
>
> A batch contains ₹10,000 in captures, ₹1,200 in refunds and ₹200 in fees. Expected net settlement is ₹8,600. A deposit of ₹8,400 leaves a ₹200 difference. Look for a fee, chargeback or timing item before making a correction. Reimporting the identical file must not post anything twice.
>
> Suppose the provider lists 200 as deferred to tomorrow’s payout. Carry the reference forward and close the timing exception only when the later deposit matches. If the provider instead proves a separate unrecorded fee of 200, submit one balanced adjustment for approval. Without evidence keep the difference open. Replay tomorrow’s file to check that neither path posts twice.

> [!question]- Interviewer follow-ups
>
> **Can matching totals prove correctness?** No. A missing payment and a duplicate of equal amount can cancel out. Match individual records too.
>
> **How do you handle partial refunds?** Track each refund identity against its capture and cumulative amount.
>
> **What if a correction runs twice?** Give each approved adjustment a unique operation ID and keep its evidence.
>
> **What if a file replaces capture A for 50 with a second copy of B for 50?** Gross totals still match. Report missing A and duplicate B by reference. Reimport the batch and assert no automatic second posting for B.

> [!hint]- Quick revision
>
> Reconcile individual events and batch totals. Resolve discrepancies without rewriting history.
>
> **Search terms** · settlement ledger reconciliation refund fees discrepancy
>
> [Reference](https://www.postgresql.org/docs/current/ddl-constraints.html) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-009](<02 - High-Level Design Commerce and booking.md#hld-009>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)

## HLD-014

Revisit ticketing for a global sale. What changes when the write region becomes unreachable mid-payment?

*Rank 50 · Commerce and booking · Design · Hard*

> [!success]- Interview answer
>
> I’d keep regional browsing and waiting rooms available while pausing new seat claims wherever write authority is uncertain. Establish which committed reservation and payment intents survived. Promote only under the agreed replication protocol and fence the old owner. Reconcile unresolved provider operations by their stable IDs before accepting conflicting actions. Reopen admission at measured recovery capacity.

> [!example]- Reasoning and worked example
>
> ~~~text
> Regional edges → waiting rooms → current fenced seat authority
> Payment provider → durable outcome intake → reconciliation
> Recovered booking state → confirm, compensate or review
> ~~~
>
> Region A records hold H7 and starts charge P7, then loses connectivity before replying. Region B must verify its committed state and ownership epoch before handling a retry. First replay any proven committed booking for P7. If no booking committed and P7 was captured, confirm only under the exact live H7 guard. When that guard definitively fails, record one refund obligation even if the seat is free after expiry. If the commit history is incomplete, block conflicting work and reconcile before either refunding or reselling. With 24,000 pending checks and 200 spare provider lookups per second, recovery needs at least 120 seconds.

> [!question]- Interviewer follow-ups
>
> **What if B has only an asynchronous replica?** It cannot infer that a missing attempt never existed. Pause affected writes and reconcile the uncertain interval.
>
> **Can a faster regional cache decide availability?** It can support browsing. Only the current authority may grant a seat.
>
> **What proves recovery?** Reconcile unique seat ownership, unsettled captures and refund obligations, then verify successful bookings under gradually restored traffic.

> [!hint]- Quick revision
>
> Preserve admission separately from write authority. Fence, reconcile and reopen gradually.
>
> **Search terms** · global ticket sale failover split brain payment recovery
>
> [Reference](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/business-continuity-plan-bcp.html) · [System case studies](<../../../Design Pattern and System Design/05 Case Studies/05.00 - Design Pattern and System Design - Case Study Index.md>)
>
> [Related question HLD-008](<02 - High-Level Design Commerce and booking.md#hld-008>) · [Return to ranked index](<00 - High-Level Design Interview Index.md>)
