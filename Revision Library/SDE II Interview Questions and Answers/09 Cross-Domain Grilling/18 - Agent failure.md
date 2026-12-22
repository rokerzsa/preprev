# Agent failure

[All connected interviews](<00 - Connected Interview Index.md>) · [Start here](<../00.00 - Start Here.md>) · [Round index](<../00.03 - Interview Round Index.md>)

A support agent uses an MCP integration to inspect orders and propose refunds. A human approves one exact order and amount. Access can change during the wait.

## Turn 1 · Does an available tool grant permission?

> [!example]- Evidence and worked response
>
> **Evidence** · Identify the requesting principal and the application policy.
>
> **Decision** · Tool discovery describes capabilities. The application must authorize the actual operation and validate the arguments against the current user and order.
>
> **Go deeper** · [AGENT-019](<../03 AI/12 Agentic AI and MCP/03 - Agentic AI and MCP MCP architecture and protocol.md#agent-019>)

## Turn 2 · The amount changes after approval. Execute?

> [!example]- Evidence and worked response
>
> **Evidence** · Compare the approved action with the proposed arguments.
>
> **Decision** · Reject the altered action and require a fresh decision tied to the new amount and destination. Record why the earlier approval no longer applies.
>
> **Go deeper** · [AGENT-029](<../03 AI/12 Agentic AI and MCP/04 - Agentic AI and MCP Permissions and human approval.md#agent-029>)

## Turn 3 · The operator loses access before dispatch. What wins?

> [!example]- Evidence and worked response
>
> **Evidence** · Check current permissions at execution time.
>
> **Decision** · Deny execution even if a previous approval exists. Verify the provider received no call and tell the operator the request needs an authorized owner.
>
> **Go deeper** · [AGENT-033](<../03 AI/12 Agentic AI and MCP/04 - Agentic AI and MCP Permissions and human approval.md#agent-033>)

## Turn 4 · An authorized replacement submits once but the tool times out. Repeat?

> [!example]- Evidence and worked response
>
> **Evidence** · Find the stable operation reference and provider outcome.
>
> **Decision** · Stop automatic repetition. Reconcile the original attempt and use a bounded authorized retry only under a safe idempotency contract. Leave unresolved work visible.
>
> **Go deeper** · [AGENT-035](<../03 AI/12 Agentic AI and MCP/05 - Agentic AI and MCP Memory and recovery.md#agent-035>)

## Turn 5 · The model loops on lookup. What stops it?

> [!example]- Evidence and worked response
>
> **Evidence** · Inspect repeated calls, remaining budget and new evidence.
>
> **Decision** · Bound attempts and elapsed time, detect repeated unchanged observations and hand off the unresolved reference. Verify that no extra refund was issued.
>
> **Go deeper** · [AGENT-002](<../03 AI/12 Agentic AI and MCP/01 - Agentic AI and MCP Agent decisions and workflows.md#agent-002>)

[Return to all interviews](<00 - Connected Interview Index.md>) · Next → [Architecture defence](<19 - Architecture defence.md>)
