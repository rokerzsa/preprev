# Agentic AI and MCP audit

[Ranked questions](<SDE II Agentic AI and MCP - Ranked Questions.md>) · [Coverage](<SDE II Agentic AI and MCP - Coverage Review.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

The 50 ranked questions each include a spoken answer, worked example, three answered follow-ups and a recall cue. The closing support case combines investigation, approval, payment reconciliation and a human handoff.

## Technical checks

Protocol examples use [MCP revision 2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle). Review the distinction between [ordinary and task cancellation](https://modelcontextprotocol.io/specification/2025-11-25/basic/utilities/cancellation), [catalog refresh](https://modelcontextprotocol.io/specification/2025-11-25/server/tools) and [individual resource updates](https://modelcontextprotocol.io/specification/2025-11-25/server/resources).

Run `uv run --offline --no-project --python 3.13 python maintenance/check-sde-agent.py` from the repository root. Eleven deterministic tests passed. They check lost responses, loop limits, refund reporting, approval and balance rules, recovery, parallel dependencies, overlapping violations, catalog routing, ownership versions, latency and ordering. These teaching fixtures simulate state transitions. They do not perform live payments, run a model or establish protocol interoperability.

Offline verification matched 600 prompts in both rank orders and checked 5,765 local links across 114 notes. The website suite passed 25 tests.

## Rendered verification

After the website build, run this command from the repository root.

~~~powershell
node maintenance/check-sde.cjs --complete --complete-PY --complete-JS --complete-TS --complete-REACT --complete-SPRING --complete-FASTAPI --complete-JPA --complete-SQL --complete-GENAI --complete-RAG --complete-AGENT --rendered
~~~

Production build and postbuild passed. The separate practice page generator emitted 270 pages. The interview verifier checked 6,709 rendered navigation targets across twelve banks, including question text, anchors, closed answer groups and return links. Existing missing DSA references appeared as plain text outside this bank.
