# Agentic AI and MCP · Memory and recovery

[Agentic AI and MCP interview index](<00 - Agentic AI and MCP Interview Index.md>)

[Rank 4 · AGENT-035](#agent-035) · [Rank 8 · AGENT-036](#agent-036) · [Rank 16 · AGENT-037](#agent-037) · [Rank 24 · AGENT-038](#agent-038) · [Rank 29 · AGENT-039](#agent-039) · [Rank 34 · AGENT-040](#agent-040) · [Rank 39 · AGENT-041](#agent-041) · [Rank 45 · AGENT-042](#agent-042)

## AGENT-035

A payment tool times out after submission. Can the agent retry? How would you avoid charging twice?

*Rank 4 · Memory and recovery · Diagnose · Hard*

> [!success]- Interview answer
>
> A timeout means I don’t know the outcome. The service might have charged the customer and lost the response. Before submitting I’d persist an operation ID tied to this payment intent and its exact parameters. On timeout mark it pending and reconcile through a provider lookup or verified event. Retry only under the provider’s documented deduplication guarantees, with the same key and parameters. If I can’t establish a safe retry, escalate the unresolved operation.

> [!example]- Reasoning and worked example
>
> The application records operation P7 for 2,500 cents. The provider commits charge C9, but the connection closes before the reply. A status lookup for P7 finds C9. Store that receipt and report one charge. A new model-generated call ID must still resolve to P7 for that same intent.

> [!question]- Interviewer follow-ups
>
> **What if lookup says missing?** The read may lag. Follow the provider’s consistency and retry contract before submitting again.
>
> **Can the amount change under P7?** Reject a mismatched payload. A changed amount requires a newly authorized intent.
>
> **What if the deduplication window expired?** Reconcile against durable transaction records or request manual review before another submission.

> [!hint]- Quick revision
>
> Unknown outcome → reconcile by intent → reuse the same key only within its guarantee.
>
> **Search terms** · idempotency, lost response, payment reconciliation, retry
>
> [Reference](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
>
> [Related question AGENT-009](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-009>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-036

How does a chatbot remember earlier turns? What happens when the conversation outgrows the context window?

*Rank 8 · Memory and recovery · Explain · Easy*

> [!success]- Interview answer
>
> A chat application typically builds the next request from recent messages and selected context. Older turns may be summarized or retrieved when relevant. I’d store critical workflow facts separately, such as the selected order and the provider’s receipt. Long-term preferences need a clear retention policy and user scope. When context fills up, reconstruct the task from verified state and recent corrections before relying on a lossy summary.

> [!example]- Reasoning and worked example
>
> Turn two mentions order 42. Turn thirty corrects it to 43. An earlier summary still says 42. Update the structured selection to 43, invalidate any proposal tied to 42 and include the correction in the next context. Confirm the target before making a consequential change.
>
> For turn 31, send `{"order":43,"source_turn":30,"mode":"read_only","proposal":null}` after validating access to 43. Drop order 42’s cached facts and pending proposal from the active request. The selection lasts until the next correction or session end. Preserve any actual receipt in the original workflow ledger. Never transfer approval to 43.
>
> Now compress these source turns. T2 says “Check order 42.” T18 says “Explain only. Do not cancel anything.” T30 says “Correction, I meant order 43.” Remove the intervening greetings and draft a summary.
>
> “Check 43 (T30 replaces T2). Explain only, no cancellation (T18).” Compare the target with T30, the prohibition with T18 and the available tools with the current host policy. “Cancel 43” keeps the new ID but reverses the instruction. Reject that summary and rebuild from the turns before reuse.

> [!question]- Interviewer follow-ups
>
> **Does a long conversation update model weights?** Ordinary inference uses the supplied context and fixed weights.
>
> **Why keep original references?** A summary can drop a negation or exception. Reopen permitted evidence when detail matters.
>
> **Can two accounts share memory because their email addresses match?** Scope reads to the authenticated account and tenant, with explicit authorized sharing only.

> [!hint]- Quick revision
>
> Recent history aids continuity. Durable state carries decisions. Summaries can lose detail.
>
> **Search terms** · context window, durable state, summarization, memory isolation
>
> [Reference](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html)
>
> [Related question AGENT-002](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-002>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-037

A worker crashes after creating a ticket but before saving its checkpoint. How do you resume safely?

*Rank 16 · Memory and recovery · Design · Hard*

> [!success]- Interview answer
>
> I’d persist the intent to create the ticket before contacting the external service. Give the operation a stable key that survives worker restarts. On recovery, inspect the intent and reconcile with the ticket service using that key. If a ticket already exists, save its ID and continue from there. If the outcome is uncertain, retry only under a valid idempotency guarantee or route it for reconciliation.

> [!example]- Reasoning and worked example
>
> Run R8 records intent R8-create before sending the request. The service creates ticket T91 and the worker crashes before checkpointing. The next worker finds R8-create pending, resolves it to T91 and records the completed step. It can now notify the customer without creating a second ticket.

> [!question]- Interviewer follow-ups
>
> **Why isn’t a local transaction enough?** The external service can commit independently of the local checkpoint.
>
> **What if lookup by key is unavailable?** Reuse a supported idempotency key within its retention window. Otherwise preserve the uncertainty for review.
>
> **Does an outbox guarantee one external ticket?** It durably records delivery work. A receiving service must still deduplicate repeated delivery.

> [!hint]- Quick revision
>
> Record intent before dispatch. Reconcile effects before resuming orchestration.
>
> **Search terms** · durable intent, workflow replay, crash recovery, outbox
>
> [Reference](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
>
> [Related question AGENT-035](<05 - Agentic AI and MCP Memory and recovery.md#agent-035>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-038

Which facts belong in durable workflow state, conversation history or long-term user memory?

*Rank 24 · Memory and recovery · Compare · Medium*

> [!success]- Interview answer
>
> Workflow state holds authoritative progress such as the chosen order, intent ID, approval status and receipt. Conversation history captures what was said and helps resolve references. Long-term memory can hold a durable user preference when the user expects it to persist and retention rules allow it. Each store needs an owner, a correction path and a lifetime. An old preference cannot authorize a new action.

> [!example]- Reasoning and worked example
>
> A user prefers email receipts but asks for a download this time. Keep email as a default, record download for the current request and store the completed document ID in workflow state. After a restart, consult the document record before generating another copy. Don’t infer that the temporary choice permanently changed the preference.
>
> Later the user says “Make download my default for future receipts.” If permitted, replace the email preference for that account. Read it only when offering receipt delivery and no current override is present. For this exercise expire the default after 90 days or earlier on deletion. A change replaces the active value and invalidates cached copies. On expiry ask again. Sending a receipt still requires authority.

> [!question]- Interviewer follow-ups
>
> **What if a summary claims a refund succeeded?** Verify the provider record before updating workflow status.
>
> **How would you handle a correction?** Update the authoritative field and invalidate dependent summaries or pending proposals.
>
> **What if a user clears chat history?** Apply the stated retention policy to derived memory and explain any independently retained transaction records.

> [!hint]- Quick revision
>
> Progress belongs to the workflow, context to the conversation and reusable preferences to scoped memory.
>
> **Search terms** · workflow state, preference memory, retention, corrections
>
> [Reference](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html)
>
> [Related question AGENT-036](<05 - Agentic AI and MCP Memory and recovery.md#agent-036>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-039

A user changes their mind while a long-running action is in flight. What does cancellation guarantee?

*Rank 29 · Memory and recovery · Trace · Medium*

> [!success]- Interview answer
>
> I’d stop scheduling new work, record the cancellation request and ask the executing service to stop if supported. Ending the local wait cannot undo a remote effect. In this MCP revision an ordinary in-flight request can receive notifications/cancelled, while a task-augmented request uses tasks/cancel. I’d inspect the underlying business operation before telling the user whether it was stopped, completed or still needs reconciliation.

> [!example]- Reasoning and worked example
>
> A user withdraws a shipping-label request after dispatch. The worker stops waiting, yet the carrier has already created label L7. Look up the original operation and report the label’s actual state. Voiding L7 is a separate authorized operation with its own outcome. If the carrier is unreachable, report cancellation requested and status unconfirmed.

> [!question]- Interviewer follow-ups
>
> **Does a cancellation notification guarantee a response?** No. An ordinary notification has no response and can race with completion.
>
> **Can the client cancel initialization this way?** The pinned protocol forbids cancelling initialize.
>
> **What if a late result arrives?** Keep the workflow stopped and reconcile any external effect through the durable operation record.

> [!hint]- Quick revision
>
> Cancel scheduling, request remote interruption and confirm business state before promising reversal.
>
> **Search terms** · MCP cancellation, in-flight action, reconciliation
>
> [Reference](https://modelcontextprotocol.io/specification/2025-11-25/basic/utilities/cancellation)
>
> [Related question AGENT-037](<05 - Agentic AI and MCP Memory and recovery.md#agent-037>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-040

Inventory was reserved but payment failed. How do you recover from a partially completed workflow?

*Rank 34 · Memory and recovery · Design · Hard*

> [!success]- Interview answer
>
> I’d persist reservation and payment as separate steps. First distinguish a confirmed decline from an unknown payment outcome. For a definitive failure, release the reservation through an idempotent compensating action and record its result. For a timeout, reconcile payment before choosing between fulfillment and release. If compensation fails, keep a visible pending state with bounded retries and an escalation path.

> [!example]- Reasoning and worked example
>
> Reservation R7 holds two units. Payment P9 is definitively declined. The release request succeeds but its response is lost. On recovery query R7 or repeat a release supported by the same operation key. The inventory must increase by two units only once. A pending cleanup stays visible until the reservation is verified as released.

> [!question]- Interviewer follow-ups
>
> **Why not just roll back the database transaction?** Inventory and payment services may commit independently.
>
> **What if the hold expires before payment settles?** Check availability again and apply an approved recovery policy if payment succeeded without stock.
>
> **Can compensation always restore the original situation?** No. A notification may already have been read or stock reallocated. Report residual effects.

> [!hint]- Quick revision
>
> Confirm failure, compensate once, verify cleanup and surface unresolved work.
>
> **Search terms** · saga, compensating action, reservation, partial failure
>
> [Reference](https://learn.microsoft.com/en-us/azure/architecture/patterns/compensating-transaction)
>
> [Related question AGENT-035](<05 - Agentic AI and MCP Memory and recovery.md#agent-035>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-041

Two workers resume the same paused run. How do you prevent conflicting actions?

*Rank 39 · Memory and recovery · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d store a versioned run record and atomically claim the transition from waiting to running. Only one worker can update the expected version. A lease allows recovery if it dies, but an old worker can return after the lease expires. Use an increasing ownership generation and have the receiving store reject stale writes. Keep a stable business operation ID across retries so a replacement worker can reconcile an earlier effect.

> [!example]- Reasoning and worked example
>
> Workers A and B both read waiting version 7. A claims version 8 and B’s conditional update affects zero rows. After A stalls, B takes over at version 9. A’s later checkpoint carrying 8 must fail. If A already submitted the payment, B looks up the same payment intent rather than creating another.

> [!question]- Interviewer follow-ups
>
> **Is a lease alone sufficient?** A paused worker may resume after expiry. The resource receiving the write must enforce ownership or another safe deduplication contract.
>
> **Should the payment key include the new worker version?** No. Ownership changed while the business intent remained the same.
>
> **What if a remote service supports neither fencing nor deduplication?** Serialize dispatch where possible and reconcile unknown results before another irreversible submission.

> [!hint]- Quick revision
>
> Claim one transition, fence stale workers and deduplicate the business effect.
>
> **Search terms** · optimistic concurrency, fencing token, lease, idempotency
>
> [Reference](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
>
> [Related question AGENT-037](<05 - Agentic AI and MCP Memory and recovery.md#agent-037>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-042

How would you resume a task after a day-long wait for a user response?

*Rank 45 · Memory and recovery · Design · Hard*

> [!success]- Interview answer
>
> I’d persist the run ID, pending question, expected respondent, workflow version, completed effects and expiry before releasing the worker. On reply, authenticate the user, match the response to the open question and claim the waiting transition once. Reload authoritative state, recheck access and refresh time-sensitive dependencies. If the proposal changed, present the new terms before committing.

> [!example]- Reasoning and worked example
>
> A customer chooses express shipping the day after a quote was created. The old quote expired overnight. Refresh price and availability. If shipping rose from 8 to 12 units, show the revised quote and wait for a new decision. A repeated callback for the original question must not create another shipment.

> [!question]- Interviewer follow-ups
>
> **Why not keep a worker asleep for a day?** A durable waiting record survives restarts and releases compute capacity.
>
> **What if two browser tabs respond differently?** Accept only one valid transition for the current version and report the newer state to the other tab.
>
> **What if the task expired?** Reject the stale callback and offer a new request with fresh terms.

> [!hint]- Quick revision
>
> Persist the question and effects, correlate one reply and revalidate changed facts.
>
> **Search terms** · durable pause, resume, expiration, callback
>
> [Reference](https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/)
>
> [Related question AGENT-041](<05 - Agentic AI and MCP Memory and recovery.md#agent-041>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)
