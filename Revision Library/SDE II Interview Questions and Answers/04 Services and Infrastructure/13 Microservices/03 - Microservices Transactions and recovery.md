# Microservices · Transactions and recovery

[Microservices interview index](<00 - Microservices Interview Index.md>)

[Rank 2 · MS-017](#ms-017) · [Rank 4 · MS-018](#ms-018) · [Rank 6 · MS-019](#ms-019) · [Rank 11 · MS-020](#ms-020) · [Rank 14 · MS-021](#ms-021) · [Rank 18 · MS-022](#ms-022) · [Rank 24 · MS-023](#ms-023) · [Rank 29 · MS-024](#ms-024) · [Rank 35 · MS-025](#ms-025) · [Rank 41 · MS-026](#ms-026) · [Rank 49 · MS-027](#ms-027)

## MS-017

Checkout sent a payment request and timed out. What does the customer see, and how do you prevent a second charge?

*Rank 2 · Transactions and recovery · Diagnose · Hard*

> [!success]- Interview answer
>
> A read timeout leaves the payment outcome unknown. I’d show payment pending with an order reference and a way to check status. Before dispatch, Payments records a durable attempt and a provider idempotency key. After a timeout, reconcile that attempt using a verified callback or provider status lookup. Retry only with the same parameters and key within the provider’s guarantee and our deadline. Keep fulfilment blocked until payment is confirmed.

> [!example]- Reasoning and worked example
>
> Payments submits attempt P7 for 2,500 cents. The provider captures it and the response is lost. A verified callback confirms capture C9 before the timeout handler runs. The callback conditionally marks P7 captured and writes an outbox event in the same transaction. The timeout handler can update only an unresolved attempt, so it cannot overwrite success. A duplicate callback creates no second fulfilment request.

> [!question]- Interviewer follow-ups
>
> **What if the lookup reports no record?** Check the provider’s visibility guarantees. A delayed record can look absent, so keep the attempt unresolved if necessary.
>
> **Can we create a new key after the retry window expires?** First establish the original outcome or escalate for reconciliation. A new key could cause another charge.
>
> **Does captured mean shipped?** No. Orders must still verify the reservation and fulfilment prerequisites.

> [!hint]- Quick revision
>
> Timeout means unknown. Persist intent, reconcile one attempt and guard the transition to fulfilment.
>
> **Search terms** · payment timeout, idempotency key, callback race, reconciliation
>
> [Reference](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
>
> [Related question MS-018](<03 - Microservices Transactions and recovery.md#ms-018>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-018

What is a saga? Walk through an order where stock is reserved but payment is declined.

*Rank 4 · Transactions and recovery · Trace · Medium*

> [!success]- Interview answer
>
> A saga coordinates a business operation through a sequence of local transactions. Each participant commits its own change. If a later step fails, earlier steps may need compensating business actions. Those actions can fail too, so I’d persist the workflow state, make each operation safe to repeat and assign an owner for repair. Other requests may observe intermediate states while the saga runs.

> [!example]- Reasoning and worked example
>
> Orders records O8 as pending. Inventory reserves two units under R7. Payments returns a definitive decline. The coordinator requests release of R7 and records cancellation after release is confirmed. If the release reply is lost, mark cleanup pending and check R7. Replaying release must never add another two units after the reservation is already released.

> [!question]- Interviewer follow-ups
>
> **Why not roll back the original SQL transaction?** Each service already committed locally. Releasing the reservation is a new transaction.
>
> **What changes for a payment timeout?** Resolve the payment outcome before treating it as a decline. A successful charge may require a different recovery path.
>
> **What if compensation fails repeatedly?** Retain the reservation ID and failure history, alert the owning team and expose a guarded repair action.

> [!hint]- Quick revision
>
> Local commits, explicit intermediate states, compensations and verified repair.
>
> **Search terms** · saga, local transaction, compensation, pending cleanup
>
> [Reference](https://microservices.io/patterns/data/saga.html)
>
> [Related question MS-017](<03 - Microservices Transactions and recovery.md#ms-017>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-019

How do you commit an order and publish its event reliably if the process can die between the two operations?

*Rank 6 · Transactions and recovery · Diagnose · Medium*

> [!success]- Interview answer
>
> Committing the order first risks losing the event if the process dies before publishing. Publishing first risks announcing an order that later rolls back. I’d write the order and an outbox row with a stable event ID in one local database transaction. A relay polls committed rows or reads the database change stream and publishes them. Since a relay can publish twice, consumers need a duplicate-safe way to apply the effect.

> [!example]- Reasoning and worked example
>
> Order O8 and event E7 commit together. The relay publishes E7 and crashes before recording completion. On restart it publishes E7 again. Fulfilment inserts E7 into its inbox under a unique constraint and creates the dispatch job in the same local transaction. A repeated E7 cannot create another job. An external carrier call still needs its own stable operation key.

> [!question]- Interviewer follow-ups
>
> **What if the order transaction aborts?** Both rows roll back, leaving no committed event to publish.
>
> **Why not mark sent before publishing?** A crash after marking but before sending would silently lose the event.
>
> **How do you detect a stuck relay?** Track the oldest unpublished row, failure counts and downstream processing delay.

> [!hint]- Quick revision
>
> Commit the fact and delivery intent together. Expect replay and protect the receiving effect.
>
> **Search terms** · transactional outbox, inbox, duplicate delivery, change data capture
>
> [Reference](https://microservices.io/patterns/data/transactional-outbox.html)
>
> [Related question MS-009](<02 - Microservices Contracts and communication.md#ms-009>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-020

How would you make create-order idempotent when two identical requests arrive concurrently?

*Rank 11 · Transactions and recovery · Design · Hard*

> [!success]- Interview answer
>
> I’d require a client-generated key for one purchase intent and scope it to the authenticated account and operation. In the order database, enforce uniqueness on that scope and key. In one transaction claim the key, store the normalized request fingerprint, create the order and record its ID. A concurrent duplicate resolves the existing claim and returns the same order for an equivalent request. Reject changed parameters under the same key.

> [!example]- Reasoning and worked example
>
> Two requests arrive for account A with key K7 and basket B. Both could pass an ordinary existence check. A unique insert instead gives one transaction the claim. It commits order O8 and its outbox row. The other request resolves O8 after the conflict. If the winner rolls back, the remaining request can create the order. External payment processing uses a separate stable payment intent.

> [!question]- Interviewer follow-ups
>
> **What if waiting for the winner exceeds the deadline?** Return a retryable status under the same key and allow a status lookup.
>
> **Why not use basket contents as the key?** Two intentional purchases can have identical contents. The key expresses caller intent.
>
> **How long should the record live?** Cover the documented retry and replay period, and define the behavior of expired keys explicitly.

> [!hint]- Quick revision
>
> One intent, one scoped unique claim, one committed result. Reject mismatched reuse.
>
> **Search terms** · idempotency key, concurrent insert, unique constraint, replay
>
> [Reference](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
>
> [Related question MS-017](<03 - Microservices Transactions and recovery.md#ms-017>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-021

Would you orchestrate or choreograph a saga across Orders, Inventory and Payments?

*Rank 14 · Transactions and recovery · Compare · Medium*

> [!success]- Interview answer
>
> Choreography lets each service react to events and publish its own outcomes. It works well for a few independent reactions. Orchestration gives a durable coordinator responsibility for sequencing commands, recording progress and deciding recovery. I’d favor orchestration for checkout when reservations expire, payments can be uncertain and support needs a single view of progress. Each participant still owns its own business rules.

> [!example]- Reasoning and worked example
>
> Orders records a pending checkout. The coordinator asks Inventory to reserve and waits for reservation R7 before requesting payment. On a definite decline it commands release of R7. On a timeout it records reconciliation pending. Once the order is confirmed, email and analytics can react independently to the confirmation event.

> [!question]- Interviewer follow-ups
>
> **Is the orchestrator a single point of failure?** A single in-memory coordinator would be fragile. Persist progress and allow another worker to resume safely.
>
> **Can choreography compensate?** Yes. Inventory can react to a decline event, and Orders can own a durable timer for the missing payment event. For example, when accepting R7, save a check due in 30 seconds or before reservation expiry, whichever comes first. If the event is absent, query Payments by the original attempt ID and reconcile against Inventory. An unknown payment remains unresolved. Under orchestration the coordinator owns this timer.
>
> **What belongs outside the coordinator?** Inventory alone decides whether a reservation is valid and Payments owns charge transitions.

> [!hint]- Quick revision
>
> Choose who tracks progress and owns timeouts. Keep business rules with participants.
>
> **Search terms** · saga orchestration, choreography, coordinator, domain events
>
> [Reference](https://microservices.io/patterns/data/saga.html)
>
> [Related question MS-018](<03 - Microservices Transactions and recovery.md#ms-018>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-022

When would you use a local transaction, two-phase commit or a saga for a cross-service operation?

*Rank 18 · Transactions and recovery · Compare · Hard*

> [!success]- Interview answer
>
> I’d prefer a local transaction when one owner can enforce the invariant in one database. Two-phase commit can coordinate an atomic decision across compatible transactional participants. They prepare first, then follow the coordinator’s commit or rollback decision. A prepared participant can retain locks while waiting for recovery. A saga uses visible local commits and business compensation, so it fits longer operations with independent services that can tolerate intermediate states.

> [!example]- Reasoning and worked example
>
> Debiting one account and crediting another within one ledger can use one transaction. Two managed transactional stores with a recovery coordinator might support two-phase commit. A card provider and a warehouse API generally expose business operations rather than prepare and commit. Reserve stock, authorize payment and record progress with explicit release or void actions.

> [!question]- Interviewer follow-ups
>
> **Can I just put a Spring transaction around two HTTP calls?** Ordinary HTTP services do not automatically enlist in the caller’s database transaction.
>
> **Does a saga provide isolation?** Intermediate changes can be visible. Use reservations or guarded state transitions where needed.
>
> **What if a prepared transaction remains unresolved?** Recover the coordinator’s durable decision before resolving the participant. Guessing can break atomicity.

> [!hint]- Quick revision
>
> Identify the invariant and participants. Compare atomic commitment with visible steps and repair.
>
> **Search terms** · local transaction, two-phase commit, prepared transaction, saga
>
> [Reference](https://www.postgresql.org/docs/current/sql-prepare-transaction.html)
>
> [Related question MS-018](<03 - Microservices Transactions and recovery.md#ms-018>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-023

The outbox relay publishes an event and crashes before marking it sent. How do you stop duplicate fulfilment?

*Rank 24 · Transactions and recovery · Trace · Medium*

> [!success]- Interview answer
>
> The relay cannot know whether its publish succeeded if it crashes before recording that fact. I’d assume redelivery and keep the original event ID. Fulfilment claims the pair of consumer identity and event ID under a unique constraint, creates the fulfilment job in the same local transaction and acknowledges delivery after commit. A duplicate finds the claim already committed and skips that job. Protect the external shipment separately.

> [!example]- Reasoning and worked example
>
> Event E7 arrives twice. The first transaction writes the inbox row and job J4 but the consumer dies before acknowledging. The next delivery sees the inbox claim and acknowledges without another job. If the original transaction had failed after inserting the claim but before creating J4, rollback would have removed both changes so the next delivery could succeed.

> [!question]- Interviewer follow-ups
>
> **Why include consumer identity?** Billing and Fulfilment may each need to process E7 once.
>
> **What if two different events request the same shipment?** Also enforce the business invariant with an order and shipment-part key. Event IDs alone cover redelivery.
>
> **Can we call the carrier inside the transaction?** A database rollback cannot undo a carrier’s accepted request. Use a stable dispatch ID and reconcile uncertain replies.

> [!hint]- Quick revision
>
> Claim the event and create the job atomically. Acknowledge afterward and protect external effects separately.
>
> **Search terms** · inbox, at-least-once delivery, duplicate fulfilment
>
> [Reference](https://microservices.io/patterns/communication-style/idempotent-consumer.html)
>
> [Related question MS-019](<03 - Microservices Transactions and recovery.md#ms-019>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-024

Payment succeeded but the order failed. When do you retry confirmation, void a hold or issue a refund?

*Rank 29 · Transactions and recovery · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d establish the provider’s actual payment state and whether the order can still be completed. If confirmation failed transiently and the reservation remains valid, retry the order transition using the existing payment reference. If fulfilment is impossible, release an uncaptured authorization using the provider’s cancellation flow or request a refund for captured funds. Track recovery as pending until the provider confirms the result.

> [!example]- Reasoning and worked example
>
> A captured payment C9 belongs to order O8. The database connection dropped while saving confirmation. First read O8 because the commit may have succeeded. If it is pending, have Inventory confirm the original reservation under its current hold ID and expiry check. Orders records confirmation once it has a durable receipt for that allocation. If the seat was reassigned, start one refund tied to C9 and block fulfilment. Keep the customer informed of refund progress.

> [!question]- Interviewer follow-ups
>
> **What if the payment result is still unknown?** Reconcile the original attempt before selecting an action.
>
> **Can the late payment callback reopen a cancelled order?** Guard transitions by current order state. Route late captures to recovery instead.
>
> **What if a refund response is lost?** Look up the same refund intent before submitting another request.

> [!hint]- Quick revision
>
> Verify payment state and remaining fulfilment options before choosing confirmation, release or refund.
>
> **Search terms** · payment authorization, capture, refund, reconciliation
>
> [Reference](https://microservices.io/patterns/data/saga.html)
>
> [Related question MS-017](<03 - Microservices Transactions and recovery.md#ms-017>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-025

A cancellation races with shipment dispatch. Which service decides what happened?

*Rank 35 · Transactions and recovery · Design · Hard*

> [!success]- Interview answer
>
> I’d put the decisive transition at the service owning the dispatch commitment. Orders records a cancellation request and asks Fulfilment to stop the shipment. Fulfilment serializes cancellation and dispatch against the same shipment state and version. Only one can move a ready shipment out of that state. Until the outcome is known, show cancellation requested. If dispatch is already committed, use the applicable intercept or return process.

> [!example]- Reasoning and worked example
>
> Shipment S7 is ready at version 4. A cancellation and a dispatch command both require ready version 4. Cancellation wins and records cancelled version 5. The stale dispatch transition changes zero rows and must not enqueue a carrier job. If dispatch wins first, inspect the carrier commitment before promising cancellation.
>
> In a scratch PostgreSQL database, run this example once. The outbox row is inserted only if the guarded transition updates the shipment. Swap the order of the two statements that change the shipment to explore the dispatch-first outcome on a clean fixture.
>
> ~~~sql
> BEGIN;
> CREATE TEMP TABLE shipment_race (
>     id text PRIMARY KEY,
>     status text NOT NULL,
>     version integer NOT NULL
> );
> CREATE TEMP TABLE dispatch_outbox (
>     shipment_id text PRIMARY KEY
> );
> INSERT INTO shipment_race VALUES ('S7', 'ready', 4);
>
> UPDATE shipment_race
> SET status = 'cancelled', version = version + 1
> WHERE id = 'S7' AND status = 'ready' AND version = 4;
>
> WITH claimed AS (
>     UPDATE shipment_race
>     SET status = 'dispatch_pending', version = version + 1
>     WHERE id = 'S7' AND status = 'ready' AND version = 4
>     RETURNING id
> )
> INSERT INTO dispatch_outbox (shipment_id)
> SELECT id FROM claimed;
>
> SELECT status, version FROM shipment_race;
> SELECT shipment_id FROM dispatch_outbox;
> ROLLBACK;
> ~~~

> [!question]- Interviewer follow-ups
>
> **What if the carrier call timed out?** Keep a distinct dispatch-pending state and reconcile the external operation before declaring either outcome.
>
> **Can timestamps at two services settle the race?** Clock order alone cannot establish which guarded transition committed.
>
> **What if a cancellation message repeats?** Return the recorded decision for that intent and avoid repeating inventory or refund effects.

> [!hint]- Quick revision
>
> One owner arbitrates dispatch. Record the request separately from its confirmed outcome.
>
> **Search terms** · cancellation race, conditional transition, shipment state
>
> [Reference](https://microservices.io/patterns/data/saga.html)
>
> [Related question MS-024](<03 - Microservices Transactions and recovery.md#ms-024>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-026

A compensation keeps failing after the original request has returned. Who owns the repair and what does support see?

*Rank 41 · Transactions and recovery · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d make the workflow owner responsible for reaching a resolved business outcome. The service owning the affected resource exposes an idempotent repair operation. Persist the blocked step, original references, last verified state, retry history and next action. Retry transient failures within limits, then route persistent failures to an owned queue with an age alert. Support needs an accurate status and a controlled way to request repair.

> [!example]- Reasoning and worked example
>
> A cancelled order still holds stock under reservation R7. Three release attempts time out. Support sees cancellation confirmed, stock release unverified and a named recovery owner. The repair worker queries R7. If already released, it records completion. Otherwise it repeats the same release operation with the original key and verifies the result.

> [!question]- Interviewer follow-ups
>
> **Why avoid direct table edits?** They can bypass inventory invariants, audit records and events needed by other services.
>
> **What if the reservation expired naturally?** Verify its terminal state and record the resulting cleanup without adding stock again.
>
> **How do you prove the queue is healthy?** Track oldest unresolved case, successful repairs, repeated failures and reconciliation discrepancies.

> [!hint]- Quick revision
>
> Own the unresolved outcome, persist repair context and verify the destination state.
>
> **Search terms** · compensation, repair queue, operational ownership
>
> [Reference](https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction)
>
> [Related question MS-018](<03 - Microservices Transactions and recovery.md#ms-018>) · [Return to ranked index](<00 - Microservices Interview Index.md>)

## MS-027

Two buyers select the last seat. How do you enforce one confirmed booking if payment arrives after a hold expires?

*Rank 49 · Transactions and recovery · Trace · Hard*

> [!success]- Interview answer
>
> The invariant is at most one confirmed booking per seat and performance. The booking owner atomically claims an available or expired seat with a unique hold ID and expiry. Confirmation must match the active hold and pass the expiry check at the authoritative store. Payment callbacks are deduplicated. A successful payment for an expired hold goes to reconciliation if it cannot be applied safely.

> [!example]- Reasoning and worked example
>
> Buyer A holds seat 7 under H1 until 10:05. At 10:06 buyer B obtains H2. At 10:07 a capture for H1 arrives. The update requiring active H1 affects zero rows. Keep H2 intact, record A’s unmatched capture and start one refund or an explicitly accepted alternative. Only a valid confirmation for H2 can now claim the seat.

> [!question]- Interviewer follow-ups
>
> **What if both buyers initially see available?** Availability is advisory. The conditional claim determines who wins.
>
> **What if an expiry job is delayed?** Check the expiry in the ownership transition itself using a consistent clock.
>
> **How do you handle a repeated capture callback?** Reuse its operation identity and return the recorded booking or recovery outcome without a second refund.

> [!hint]- Quick revision
>
> Guard the seat by performance, hold ID, state and time. Reconcile money separately.
>
> **Search terms** · seat booking, hold expiry, late capture, concurrency
>
> [Reference](https://microservices.io/patterns/data/saga.html)
>
> [Related question MS-025](<03 - Microservices Transactions and recovery.md#ms-025>) · [Return to ranked index](<00 - Microservices Interview Index.md>)
