# Agentic AI and MCP · Tool contracts and execution

[Agentic AI and MCP interview index](<00 - Agentic AI and MCP Interview Index.md>)

[Rank 2 · AGENT-009](#agent-009) · [Rank 11 · AGENT-010](#agent-010) · [Rank 15 · AGENT-011](#agent-011) · [Rank 20 · AGENT-012](#agent-012) · [Rank 26 · AGENT-013](#agent-013) · [Rank 33 · AGENT-014](#agent-014) · [Rank 41 · AGENT-015](#agent-015) · [Rank 48 · AGENT-016](#agent-016)

## AGENT-009

What is tool calling? Walk through a customer asking where their order is, from model input to the final answer.

*Rank 2 · Tool contracts and execution · Trace · Easy*

> [!success]- Interview answer
>
> Tool calling lets a model propose an operation with structured arguments. The application presents permitted tool definitions and the user’s question. The model may request an order lookup. Application code validates the arguments, supplies the authenticated identity and calls the service, which checks access. The application associates the result with the original call and gives the model enough verified data to answer. A proposed call by itself proves nothing about the order.

> [!example]- Reasoning and worked example
>
> The user asks “Where is order 42?” The model proposes get_order with order_id 42. The service confirms the caller owns the order and returns status DISPATCHED with no delivery estimate. The assistant can say it has shipped and the arrival date is unavailable. It should avoid inventing a delivery day.
>
> Suppose two independent services accept order 42. The host authorizes both reads and dispatches status (`s1`) and delivery estimate (`e2`) together. The estimate times out first. The host sends the model one result per call, using the original IDs even if the protocol requires request order.
>
> `{"call_id":"s1","ok":true,"status":"DISPATCHED"}` and `{"call_id":"e2","ok":false,"error":{"code":"TIMEOUT","retryable":true}}` support “Your order has shipped. I couldn’t verify the delivery date.” Retry only the failed read if time and policy allow.

> [!question]- Interviewer follow-ups
>
> **What if the order number is missing?** Ask for it or offer an authorized list of recent orders if appropriate.
>
> **Why correlate a call with its result?** Parallel lookups may finish out of order. Correlation prevents attaching the wrong status to a customer’s question.
>
> **Who provides credentials?** The application supplies scoped credentials through the execution layer. The model need not see them.

> [!hint]- Quick revision
>
> Propose, validate, authorize, execute, correlate and answer from the result.
>
> **Search terms** · function calling, tool result, argument validation, order lookup
>
> [Reference](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)
>
> [Related question AGENT-001](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-001>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-010

Design a tool contract for issuing a refund. What can a schema validate and what must the service decide?

*Rank 11 · Tool contracts and execution · Design · Medium*

> [!success]- Interview answer
>
> I’d expose a narrow issue_refund operation that accepts an order identifier, a positive integer amount in minor units and a reason from an allowed set. Reject unknown fields. The application supplies the authenticated principal and durable intent ID. The service resolves currency and original payment destination from the order, verifies authorization and approval, and checks the remaining refundable balance and reserves the amount in the same transaction that records the unique intent. If two requests each ask for 700 minor units from a balance of 1,000, only one can reserve 700. Keep the reservation while the provider outcome is unknown and reconcile before releasing it. Return a refund ID and explicit status.

> [!example]- Reasoning and worked example
>
> An order in USD has 5,000 cents captured and 3,500 already refunded. A request for 2,000 cents passes the integer and positivity checks but exceeds the available 1,500. Return a business rejection with no new ledger entry. If two requests for 1,000 arrive together, serialize the balance check and reservation so only one succeeds.

> [!question]- Interviewer follow-ups
>
> **Can the model set approved to true?** Exclude that field. Resolve approval from a trusted record bound to the intent.
>
> **Why use minor units?** Integer arithmetic avoids floating-point rounding. Interpret the unit using the authoritative currency.
>
> **What if the provider only acknowledges submission?** Return pending and reconcile before claiming settlement.

> [!hint]- Quick revision
>
> Schema checks shape. The service owns identity, eligibility, balance and execution state.
>
> **Search terms** · tool schema, business validation, concurrency, refund
>
> [Reference](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)
>
> [Related question AGENT-035](<05 - Agentic AI and MCP Memory and recovery.md#agent-035>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-011

A model supplies a valid customer ID belonging to someone else. Where do you prevent access?

*Rank 15 · Tool contracts and execution · Diagnose · Medium*

> [!success]- Interview answer
>
> A customer ID identifies an object. Access depends on the authenticated caller, tenant, requested action and relationship to that object. I’d derive identity outside the model, limit the exposed tools and enforce object-level authorization in the receiving service before returning data. Scope the query and any caches to the caller’s effective permissions. If access cannot be established, return a safe failure without disclosing the record.

> [!example]- Reasoning and worked example
>
> A user signed into tenant A asks about customer 73. The number is valid, but the only matching record belongs to tenant B. The service looks up the record within A’s authorized scope and returns no accessible match. No B fields should appear in the tool result, conversation state or response cache.

> [!question]- Interviewer follow-ups
>
> **Why check in the service if the host already checks?** Other callers can reach the service and permissions can change between checks.
>
> **Can a role alone be enough?** A support role may still be limited to assigned customers. Apply the object rule too.
>
> **How do you test this?** Use two synthetic tenants and two agents with different assignments inside one tenant. Assert both allowed and denied reads.

> [!hint]- Quick revision
>
> Validate the ID, derive the principal and enforce access on the specific object.
>
> **Search terms** · object authorization, tenant scope, authenticated principal
>
> [Reference](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html)
>
> [Related question AGENT-028](<04 - Agentic AI and MCP Permissions and human approval.md#agent-028>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-012

Two independent lookups and one dependent write are requested. Which calls can run in parallel?

*Rank 20 · Tool contracts and execution · Trace · Medium*

> [!success]- Interview answer
>
> I’d draw a dependency graph. If both lookups have their inputs and permissions and neither depends on the other’s result, they can run concurrently within a shared deadline. A write that depends on both must wait for valid results and any required approval. The receiving service should recheck changing conditions at commit because the earlier reads may already be stale.

> [!example]- Reasoning and worked example
>
> Order eligibility takes 180 ms and a payment balance read takes 240 ms. A subsequent refund reservation takes 100 ms. Sequential execution takes 520 ms. Parallel reads followed by the write take 340 ms before overhead. If the balance read times out, the reservation stays blocked even though eligibility passed.

> [!question]- Interviewer follow-ups
>
> **What if the payment ID comes from the order response?** The second lookup now depends on the first, so those reads must be sequenced.
>
> **How do you avoid mixing replies?** Correlate each result with its request, order and run before joining.
>
> **What if another refund intervenes?** Atomically check and reserve the remaining balance during the write or reject the stale request.

> [!hint]- Quick revision
>
> Parallelize independent reads, join verified results and enforce preconditions at commit.
>
> **Search terms** · dependency graph, parallel tool calls, critical path, race condition
>
> [Reference](https://www.anthropic.com/engineering/building-effective-agents)
>
> [Related question AGENT-010](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-010>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-013

An assistant confuses cancel order with cancel shipment. How would you improve tool selection?

*Rank 26 · Tool contracts and execution · Design · Medium*

> [!success]- Interview answer
>
> I’d first determine whether the model chose the wrong operation or the host dispatched the right proposal incorrectly. Give each tool a precise name, scope, required identifier, preconditions and description of side effects. Expose only relevant operations for the current state. If the user’s request could mean two materially different changes, clarify the target before proposing a write. Confirm the effect in business terms.

> [!example]- Reasoning and worked example
>
> Order 42 has shipments S1 and S2. The customer says “Stop the second parcel but keep my order.” Resolve S2 against the order and check whether a shipment cancellation is still possible. If it is, show that only S2 will be affected. If it has shipped, explain available alternatives without silently expanding to an order cancellation.

> [!question]- Interviewer follow-ups
>
> **What if the user says just “cancel it”?** Ask which object they mean when multiple candidates remain.
>
> **Why use different argument names?** Distinct order_id and shipment_id fields help catch contract mismatches, though the service must also check their relationship.
>
> **What would you measure?** Track wrong-target calls, unnecessary clarification and correct refusals on paired requests.

> [!hint]- Quick revision
>
> Disambiguate target and effect before dispatch. Test close alternatives together.
>
> **Search terms** · tool selection, ambiguous intent, action scope
>
> [Reference](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)
>
> **After your attempt** · [Score the effect after the tool is chosen](<../../../AI Engineering/02 Evaluation/02.04 - AI Engineering - Release checks.md#score-a-tool-call-through-its-effect>) · [AI 5.10](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#evals>)
>
> [Related question AGENT-045](<06 - Agentic AI and MCP Evaluation and production.md#agent-045>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-014

A tool returns malformed JSON, a missing field or thousands of rows. How should the agent recover?

*Rank 33 · Tool contracts and execution · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d check the tool’s declared response contract before sending data to the model. Parse structured content when expected and validate required fields and types. A malformed response should produce a controlled failure. For large collections use server-side filters, pagination and a bounded summary with an explicit coverage statement. If the operation may have changed state, reconcile it before retrying just to obtain cleaner output.

> [!example]- Reasoning and worked example
>
> An invoice lookup promises total and currency but returns only 2500. The agent cannot infer dollars or the unit from that number. Ask the service for a valid record or state the missing information. If the first page contains 100 of 4,000 invoices, label any subtotal as page-only unless an authoritative aggregate covers all matches.

> [!question]- Interviewer follow-ups
>
> **Is plain text always an error?** No. It can be valid when the contract permits text.
>
> **What if a write returns malformed confirmation?** Resolve the original operation through a status read before considering another write.
>
> **How would you prevent excessive context use?** Limit pages, fields and bytes before model input, and provide a continuation path.

> [!hint]- Quick revision
>
> Check the contract, preserve uncertainty and state exactly how much was processed.
>
> **Search terms** · structuredContent, output schema, pagination, malformed result
>
> [Reference](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)
>
> [Related question AGENT-022](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-022>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-015

How would you evolve a tool schema while older prompts and in-flight runs still use it?

*Rank 41 · Tool contracts and execution · Design · Medium*

> [!success]- Interview answer
>
> I’d version the tool’s meaning as well as its schema. An optional field with a compatible default may be safe after testing old clients. A changed unit, required field or side effect deserves an explicit new contract. Pin in-flight proposals to the version reviewed and keep the old behavior available during migration if safe. Validate both request and response fixtures before shifting traffic.

> [!example]- Reasoning and worked example
>
> Version one takes amount in whole dollars and version two takes amount_cents. A stored proposal for 25 dollars must never be silently interpreted as 25 cents. Keep the v1 handler or migrate with an explicit conversion, verify currency and obtain renewed approval when the effect cannot be guaranteed equivalent.

> [!question]- Interviewer follow-ups
>
> **Can adding a response field break a client?** Yes. Strict decoders can reject unknown fields. Run old client fixtures.
>
> **How do old prompts find the right version?** Bind the prompt and permitted catalog to compatible tool contracts.
>
> **What if v1 must be disabled immediately?** Pause affected runs, reconcile submitted work and require review before resuming on v2.

> [!hint]- Quick revision
>
> Version meaning, replay old fixtures and protect in-flight approvals.
>
> **Search terms** · schema evolution, tool version, backward compatibility
>
> [Reference](https://modelcontextprotocol.io/specification/2025-11-25/server/tools)
>
> [Related question AGENT-029](<04 - Agentic AI and MCP Permissions and human approval.md#agent-029>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-016

The backend accepts a job and returns a job ID. Why is the user’s task still incomplete?

*Rank 48 · Tool contracts and execution · Diagnose · Medium*

> [!success]- Interview answer
>
> A job ID confirms that the service accepted work. The job may still queue, fail, be cancelled or complete with an unusable result. I’d persist the job ID against the user’s intent and follow progress through authenticated callbacks or bounded status checks. Verify the terminal result and the requested delivery condition before claiming completion. Report intermediate states accurately.

> [!example]- Reasoning and worked example
>
> An export returns job J8. The first status read says running. A completion event later identifies an output file. Verify the file belongs to the requested account, covers the requested dates and is accessible to the intended recipient. If the link is broken, report that generation completed but delivery remains unresolved.

> [!question]- Interviewer follow-ups
>
> **Should a delayed callback cause resubmission?** Check J8 first. A missing notification does not establish that work failed.
>
> **How would you handle duplicate events?** Record processed event identities and allow only valid state transitions.
>
> **What if an earlier running event arrives after success?** Ignore stale transitions and use the authoritative service status if ordering is uncertain.

> [!hint]- Quick revision
>
> Accepted, running, terminal and delivered are different milestones.
>
> **Search terms** · async job, webhook, completion verification, delivery
>
> [Reference](https://learn.microsoft.com/en-us/azure/architecture/patterns/async-request-reply)
>
> [Related question AGENT-043](<06 - Agentic AI and MCP Evaluation and production.md#agent-043>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)
