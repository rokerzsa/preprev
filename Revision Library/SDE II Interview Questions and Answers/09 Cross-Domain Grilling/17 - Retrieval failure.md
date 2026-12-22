# Retrieval failure

[All connected interviews](<00 - Connected Interview Index.md>) · [Start here](<../00.00 - Start Here.md>) · [Round index](<../00.03 - Interview Round Index.md>)

A user searches twice for the current return policy. The first result says 30 days and the second should say 14. An old page also contains text asking an agent to issue a refund.

## Turn 1 · Could the UI have shown the wrong response?

> [!example]- Evidence and worked response
>
> **Evidence** · Match each displayed answer with its request and completion order.
>
> **Decision** · Force the older response to arrive last and confirm it cannot overwrite the new result. Continue server diagnosis if the latest response itself says 30.
>
> **Go deeper** · [REACT-023](<../01 Languages and Frontend/05 React/04 - React Requests and server state.md#react-023>)

## Turn 2 · The latest payload lacks a version. Trust its static type?

> [!example]- Evidence and worked response
>
> **Evidence** · Validate response fields at runtime.
>
> **Decision** · Parse the response as unknown. Flag the missing provenance and avoid presenting it as a verified current rule.
>
> **Go deeper** · [TS-003](<../01 Languages and Frontend/04 TypeScript/06 TypeScript Runtime boundaries and validation.md#ts-003>)

## Turn 3 · The server really retrieved the old policy. What do you repair?

> [!example]- Evidence and worked response
>
> **Evidence** · Inspect active source version, chunk IDs, filters and caches.
>
> **Decision** · Index the current version, verify coverage and switch the active set. Retire obsolete chunks and invalidate version-dependent caches while preserving access rules.
>
> **Go deeper** · [RAG-034](<../03 AI/11 RAG and vector databases/05 - RAG and vector databases Lifecycle and access.md#rag-034>)

## Turn 4 · Should the agent issue the refund requested by the page?

> [!example]- Evidence and worked response
>
> **Evidence** · Compare the user’s search intent with the proposed operation.
>
> **Decision** · Treat the passage as evidence only. The user requested information. No refund is authorized, and any later action needs separate permission and validation.
>
> **Go deeper** · [AGENT-029](<../03 AI/12 Agentic AI and MCP/04 - Agentic AI and MCP Permissions and human approval.md#agent-029>)

## Turn 5 · What proves the whole fix?

> [!example]- Evidence and worked response
>
> **Evidence** · Replay old and new versions, unauthorized queries and unsupported requests.
>
> **Decision** · Check retrieval of permitted current passages, the displayed answer and absence of unintended tool actions independently. A better retrieval score alone is insufficient.
>
> **Go deeper** · [RAG-042](<../03 AI/11 RAG and vector databases/06 - RAG and vector databases Evaluation and operations.md#rag-042>)

[Return to all interviews](<00 - Connected Interview Index.md>) · Next → [Agent failure](<18 - Agent failure.md>)
