# Agentic AI and MCP · Agent decisions and workflows

[Agentic AI and MCP interview index](<00 - Agentic AI and MCP Interview Index.md>)

[Rank 1 · AGENT-001](#agent-001) · [Rank 7 · AGENT-002](#agent-002) · [Rank 14 · AGENT-003](#agent-003) · [Rank 19 · AGENT-004](#agent-004) · [Rank 28 · AGENT-005](#agent-005) · [Rank 37 · AGENT-006](#agent-006) · [Rank 43 · AGENT-007](#agent-007) · [Rank 50 · AGENT-008](#agent-008)

## AGENT-001

What makes an AI agent different from a chatbot or a fixed workflow? Use a support ticket to decide which to build.

*Rank 1 · Agent decisions and workflows · Compare · Easy*

> [!success]- Interview answer
>
> A chatbot describes the interface. Behind it, a workflow follows branches defined by application code. An agent can choose its next action based on a goal and observations from earlier steps. I’d use a fixed workflow when the sequence and decision rules are predictable. If an investigation can take several paths, I’d let a model choose among bounded investigative steps and keep irreversible decisions under explicit application controls.

> [!example]- Reasoning and worked example
>
> For “Where is order 42?” a lookup and a formatted response are enough. For “I paid twice and nothing arrived”, an investigator might inspect payment records first, then check whether two orders exist and whether either shipped. Once it finds a duplicate, the refund workflow checks eligibility and any required approval.

> [!question]- Interviewer follow-ups
>
> **Does using an LLM make a workflow agentic?** A model that only classifies a ticket inside fixed branches has no control over the action sequence.
>
> **Why limit investigation to reads?** That lets the model explore ambiguous evidence without changing customer records.
>
> **How would you justify the extra complexity?** Compare verified resolutions, latency, cost and incorrect actions against the simpler workflow.

> [!hint]- Quick revision
>
> Interface, control flow and permission to act are separate decisions.
>
> **Search terms** · agent, chatbot, deterministic workflow, orchestration
>
> [Reference](https://www.anthropic.com/engineering/building-effective-agents)
>
> [Related question AGENT-009](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-009>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-002

How would you stop an agent that keeps calling the same tool without making progress?

*Rank 7 · Agent decisions and workflows · Design · Medium*

> [!success]- Interview answer
>
> I’d define success and failure conditions in the application before starting the loop. Track the remaining time, steps and spend. Record each tool name, normalized arguments and relevant state version so we can detect repeated requests with no new evidence. If a retry is justified, schedule it under a bounded policy. Otherwise stop, ask for missing information or hand off the unresolved work.

> [!example]- Reasoning and worked example
>
> A shipment lookup returns the same pending status twice. The model proposes a third identical read immediately. With a two-read no-progress limit, pause and offer a later status check. If the user supplies a different tracking number, that changes the state and may justify a fresh lookup, still within the overall budget.
>
> Choose limits from the cost of stale data and another call. A stock display might tolerate a five-minute-old count and one quick refresh within its deadline. A purchase needs a current service-side check. For a refund, stop successfully only after an authoritative receipt matches the intent, order, amount and currency with a completed status. A timeout exhausts an attempt but leaves the effect unknown. Reconcile before any permitted retry.

> [!question]- Interviewer follow-ups
>
> **Why keep an overall limit?** Alternating between two tools or changing arguments can evade simple repetition checks.
>
> **What if polling is expected?** Use scheduled intervals, a deadline and a status transition check instead of a tight model loop.
>
> **What should the user hear at the limit?** Report verified progress, what remains unknown and whether any action is still pending.

> [!hint]- Quick revision
>
> Define progress, compare state, cap resources and exit with an honest status.
>
> **Search terms** · agent loop, stop conditions, budget, no progress
>
> [Reference](https://www.anthropic.com/engineering/building-effective-agents)
>
> [Related question AGENT-001](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-001>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-003

How does a model decide what to do after a tool returns? Explain the action and observation loop.

*Rank 14 · Agent decisions and workflows · Explain · Easy*

> [!success]- Interview answer
>
> The application gives the model the user’s goal, permitted actions and relevant observations. The model can suggest a tool call, ask for clarification or produce a response. The application checks the proposal, executes an allowed call and associates the result with it. It updates task state and tests whether the goal is satisfied before allowing another step. Tool results provide evidence. The application still enforces budgets and stopping rules.

> [!example]- Reasoning and worked example
>
> A user asks why a parcel is late. Order lookup yields a carrier reference but no delay reason. A tracking lookup reports a weather delay and no revised date. The goal is now satisfied as far as the records allow. Explain the delay and the missing estimate. A replacement order would exceed the request.
>
> Try the same loop on the read-only stock task. At 10:03 the first of two attempts returns a 09:40 observation for confirmed part R18 at the east store. The five-minute window starts at 09:58. Keep the part, store and read permission, record one attempt spent and leave the valid count unknown. One refresh remains. The rejected quantity cannot support an answer.

> [!question]- Interviewer follow-ups
>
> **What if the first lookup returns two shipments?** Ask which shipment the user means or report both if the request covers them.
>
> **Should every raw response go into the next prompt?** Provide only relevant permitted fields and retain authoritative state separately.
>
> **What if the model claims success too soon?** Check the completion condition against recorded observations and flag any missing evidence.

> [!hint]- Quick revision
>
> Observe, propose, validate, execute and check whether another step is needed.
>
> **Search terms** · action observation loop, task state, termination
>
> [Reference](https://www.anthropic.com/engineering/building-effective-agents)
>
> [Related question AGENT-002](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-002>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-004

When would a single agent outperform a multi-agent design? What would justify adding a specialist?

*Rank 19 · Agent decisions and workflows · Choose · Medium*

> [!success]- Interview answer
>
> I’d start with one agent when the work shares context, uses a small set of tools and has a single clear objective. Additional agents introduce handoffs, repeated context, coordination delays and more places for authority to become unclear. A specialist earns its place when a distinct capability, isolated permission set or independent parallel investigation improves measured outcomes enough to cover those costs.

> [!example]- Reasoning and worked example
>
> For a missing receipt, one lookup and a clear response are sufficient. For a complex dispute, independent billing and fulfillment investigations may run concurrently. Each returns a small evidence record. A coordinator resolves contradictions and a single authorized workflow owns any refund. Compare this with a single agent using the same tools.
>
> Billing reports two settled USD 25 charges for order 42 and concludes “duplicate”. Fulfillment reports two parcels and concludes “two purchases”. Neither count proves the number of billable purchases. The coordinator matches both charges to one invoice for USD 25 and verifies that the parcel IDs represent a split delivery on that invoice. Escalate the excess USD 25 for approval. Neither worker pays.
>
> Remove the fulfillment response and assume the invoice link is unavailable until that worker returns. Keep the discrepancy open, request the missing evidence within the deadline and route unresolved cases to review. Use a handoff when one owner must take over. Use parallel workers for independent evidence when a coordinator can reconcile it.

> [!question]- Interviewer follow-ups
>
> **Does parallelism require multiple agents?** No. A single orchestrator can schedule independent API calls.
>
> **What makes a handoff reliable?** Pass the task, permitted scope, evidence references, unresolved questions and a clear completion condition.
>
> **What would you measure?** Verified resolutions, conflicting conclusions, duplicated work, tail latency and total cost.

> [!hint]- Quick revision
>
> Split work only for measurable specialization, isolation or independent investigation.
>
> **Search terms** · single agent, multi-agent coordination, delegation, handoff
>
> [Reference](https://www.anthropic.com/engineering/building-effective-agents)
>
> [Related question AGENT-001](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-001>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-005

How would you split planning from execution when booking a multi-leg trip?

*Rank 28 · Agent decisions and workflows · Design · Medium*

> [!success]- Interview answer
>
> I’d let the planner propose routes under explicit constraints such as dates, connection times and maximum total price. A deterministic executor validates availability and prices, obtains approval for a specific itinerary and commits reservations using durable operation IDs. Each leg has its own state. If a later leg fails, recovery depends on whether earlier reservations are reversible and what the traveler approved.

> [!example]- Reasoning and worked example
>
> A two-leg itinerary costs 180 and 220 units. The traveler approves that 400-unit itinerary. Before payment the second leg rises to 260. Even if the traveler originally set a 500-unit search limit, the approved quote changed. Refresh both legs, present the 440 total and wait for a new decision. Release temporary holds on expiry.
>
> Draw the dependencies as `hold A + hold B → check connection and total → approve exact quote → recheck both holds → commit`. Assume both holds are freely releasable and the first purchase is binding. The last safe exit is just before that purchase. Plan both legs before committing either. Another lookup helps only if a prerequisite is missing or stale. For a refund, replace the holds with verified eligibility and a balance reservation. A changed amount invalidates the approved proposal just as a changed fare does.

> [!question]- Interviewer follow-ups
>
> **Why not purchase both legs concurrently?** If one purchase is irreversible, parallel execution can leave a stranded traveler. Prefer a combined booking or reversible holds.
>
> **What if one confirmation is missing?** Look up its operation ID before attempting another booking.
>
> **What can the planner change freely?** It can explore alternatives inside the search scope. Committing a changed itinerary needs valid authority.

> [!hint]- Quick revision
>
> Separate search constraints, exact approval, commitment and partial-failure recovery.
>
> **Search terms** · planning, booking workflow, quote expiry, compensation
>
> [Reference](https://www.anthropic.com/engineering/building-effective-agents)
>
> [Related question AGENT-029](<04 - Agentic AI and MCP Permissions and human approval.md#agent-029>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-006

When is retrieval enough and when does an agent need a live tool or a workflow?

*Rank 37 · Agent decisions and workflows · Compare · Easy*

> [!success]- Interview answer
>
> I’d classify the user’s goal as finding documented evidence, reading live state or changing something. Retrieval suits versioned policy questions with citations. An authorized service lookup supplies current facts about a particular record. When a request changes state or requires several dependent commitments, use a workflow with preconditions, approval and reconciliation. A request may need all three, but access to one does not grant authority for the others.

> [!example]- Reasoning and worked example
>
> For “Can I return this, and has my refund arrived?”, retrieve the applicable return policy and read the order and refund status. Quote the rule separately from the verified transaction state. The user asked about a refund, so no new refund should be initiated. A later request to start one enters the controlled workflow.

> [!question]- Interviewer follow-ups
>
> **Why avoid an indexed payment snapshot?** It may lag the live ledger. Report the authoritative status and timestamp.
>
> **Does a live lookup require an autonomous agent?** A predictable query can use direct application logic.
>
> **What if the policy service is unavailable?** Give the verified order status separately and identify the policy gap.

> [!hint]- Quick revision
>
> Documents establish rules, live reads establish current facts and workflows control changes.
>
> **Search terms** · RAG, live tool, mutation, workflow
>
> [Reference](https://www.anthropic.com/engineering/building-effective-agents)
>
> [Related question AGENT-001](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-001>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-007

A planner keeps revising a reasonable plan after every observation. When should the application force a decision?

*Rank 43 · Agent decisions and workflows · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d define what evidence each decision needs, what changes justify replanning and when the application must stop. If required facts are present and the next step is permitted, execute the validated transition or present the decision for approval. Replan when a precondition changes. If uncertainty remains after a bounded number of attempts, ask a focused question or hand off the task.

> [!example]- Reasoning and worked example
>
> A replacement workflow already has a valid warranty, a stock reservation and a confirmed address. Reordering the checklist because a tracking timestamp updated adds no value. Proceed to the approved next step. If the stock reservation expired, the plan’s feasibility changed and a new stock check is justified.

> [!question]- Interviewer follow-ups
>
> **How do you identify cosmetic changes?** Compare structured prerequisites and versions relevant to the decision instead of comparing generated prose.
>
> **Does a deadline justify skipping approval?** No. Stop with an explicit unresolved action if approval is missing.
>
> **How would you monitor churn?** Count plan revisions without newly satisfied prerequisites and inspect high-cost runs.

> [!hint]- Quick revision
>
> Use explicit prerequisites, material changes and bounded decisions.
>
> **Search terms** · planning loop, state transition, replan budget
>
> [Reference](https://www.anthropic.com/engineering/building-effective-agents)
>
> [Related question AGENT-002](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-002>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-008

Design a support assistant that can investigate a complaint, propose a refund and hand off difficult cases. What would you automate first?

*Rank 50 · Agent decisions and workflows · Design · Hard*

> [!success]- Interview answer
>
> I’d automate read-only investigation first. Resolve the authenticated customer and order, retrieve the applicable policy and check payment and fulfillment records. Let the model propose a resolution with evidence. Keep refund eligibility, limits and required approvals in application code. A durable workflow submits an authorized intent once, reconciles uncertain responses and reports the verified outcome. Hand off conflicting evidence or exceptions with a concise case history.

> [!example]- Reasoning and worked example
>
> A duplicate-charge complaint shows two payment records but one is only an authorization hold. Explain the distinction and check settlement before proposing a refund. If two charges settle, identify the duplicate, show the exact amount for approval and submit with a stable key. If the provider times out, pass the pending intent and lookup history to support so nobody charges or refunds twice.
>
> In a separate R2 handoff, pass tenant A, account A7, order 42, intent I42, USD 25 (2,500 cents), approval reference AP42, one submission of two used, the timeout and the lookup history. Give the recipient scoped status and receipt reads only. They can reconcile and report a matching receipt or flag an unresolved result. They cannot submit a refund, alter approval or reset the counter. Any remaining submission belongs to the authorized workflow.

> [!question]- Interviewer follow-ups
>
> **What does the human receive?** A scoped case reference, verified evidence, unresolved decisions and the status of every attempted effect.
>
> **What would you measure before enabling writes?** Repeated task success, missed handoffs, incorrect proposals, unauthorized operations and recovery from lost replies.
>
> **How would you disable automation during an incident?** Stop new writes, retain authorized status checks and reconcile pending operations before resuming.

> [!hint]- Quick revision
>
> Investigate first, propose with evidence, gate execution, reconcile and hand off unresolved cases.
>
> **Search terms** · support agent design, human handoff, refund workflow, verified outcome
>
> [Reference](https://www.anthropic.com/engineering/building-effective-agents)
>
> [Related question AGENT-049](<06 - Agentic AI and MCP Evaluation and production.md#agent-049>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)
