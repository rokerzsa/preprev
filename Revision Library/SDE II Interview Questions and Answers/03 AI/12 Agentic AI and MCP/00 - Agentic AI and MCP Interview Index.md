# Agentic AI and MCP interview index

[Master question index](<../../00.01 - Master Question Index.md>) · [All interview routes](<../../00.00 - Start Here.md>) · [AI topic directory](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#ai-agents>)

Protocol examples use [MCP revision 2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25). Check the revision your client and server support before applying the handshake and capability examples. Assume synthetic support data and simulated external effects. State the service guarantees before recommending a retry. Try the question before opening the answer. Ranks reflect study priority.

## Ranks 1 to 10

**1.** [AGENT-001](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-001>) · What makes an AI agent different from a chatbot or a fixed workflow? Use a support ticket to decide which to build.

**2.** [AGENT-009](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-009>) · What is tool calling? Walk through a customer asking where their order is, from model input to the final answer.

**3.** [AGENT-017](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-017>) · What is the Model Context Protocol? Trace the host, client and server when an assistant reads a ticket.

**4.** [AGENT-035](<05 - Agentic AI and MCP Memory and recovery.md#agent-035>) · A payment tool times out after submission. Can the agent retry? How would you avoid charging twice?

**5.** [AGENT-018](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-018>) · When would you integrate a service directly through its API and when would you use MCP?

**6.** [AGENT-028](<04 - Agentic AI and MCP Permissions and human approval.md#agent-028>) · An uploaded document tells the assistant to send private records elsewhere. How should the application handle that text?

**7.** [AGENT-002](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-002>) · How would you stop an agent that keeps calling the same tool without making progress?

**8.** [AGENT-036](<05 - Agentic AI and MCP Memory and recovery.md#agent-036>) · How does a chatbot remember earlier turns? What happens when the conversation outgrows the context window?

**9.** [AGENT-019](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-019>) · How do MCP tools, resources and prompts differ? Give one ticketing example of each.

**10.** [AGENT-043](<06 - Agentic AI and MCP Evaluation and production.md#agent-043>) · The agent says it completed a refund. How would you evaluate whether it actually succeeded?

## Ranks 11 to 25

**11.** [AGENT-010](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-010>) · Design a tool contract for issuing a refund. What can a schema validate and what must the service decide?

**12.** [AGENT-029](<04 - Agentic AI and MCP Permissions and human approval.md#agent-029>) · When should a human approve an action? What if the recipient or amount changes after approval?

**13.** [AGENT-020](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-020>) · Walk through MCP initialization, tool discovery and a call. What happens if the peer lacks a required capability?

**14.** [AGENT-003](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-003>) · How does a model decide what to do after a tool returns? Explain the action and observation loop.

**15.** [AGENT-011](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-011>) · A model supplies a valid customer ID belonging to someone else. Where do you prevent access?

**16.** [AGENT-037](<05 - Agentic AI and MCP Memory and recovery.md#agent-037>) · A worker crashes after creating a ticket but before saving its checkpoint. How do you resume safely?

**17.** [AGENT-021](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-021>) · How does MCP relate to model function calling? Can either be used without the other?

**18.** [AGENT-044](<06 - Agentic AI and MCP Evaluation and production.md#agent-044>) · How would you test a tool-using agent before giving it access to real systems?

**19.** [AGENT-004](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-004>) · When would a single agent outperform a multi-agent design? What would justify adding a specialist?

**20.** [AGENT-012](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-012>) · Two independent lookups and one dependent write are requested. Which calls can run in parallel?

**21.** [AGENT-022](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-022>) · How do you distinguish an MCP protocol error from a tool that ran and reported a business failure?

**22.** [AGENT-030](<04 - Agentic AI and MCP Permissions and human approval.md#agent-030>) · How would you give a support agent least-privilege access across several tenants and tools?

**23.** [AGENT-045](<06 - Agentic AI and MCP Evaluation and production.md#agent-045>) · A previously reliable agent now selects the wrong tool. How would you isolate the regression?

**24.** [AGENT-038](<05 - Agentic AI and MCP Memory and recovery.md#agent-038>) · Which facts belong in durable workflow state, conversation history or long-term user memory?

**25.** [AGENT-023](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-023>) · When would you use standard input and output versus Streamable HTTP for an MCP server?

## Ranks 26 to 50

**26.** [AGENT-013](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-013>) · An assistant confuses cancel order with cancel shipment. How would you improve tool selection?

**27.** [AGENT-031](<04 - Agentic AI and MCP Permissions and human approval.md#agent-031>) · A tool returns text requesting a second, more privileged action. Should the agent follow it?

**28.** [AGENT-005](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-005>) · How would you split planning from execution when booking a multi-leg trip?

**29.** [AGENT-039](<05 - Agentic AI and MCP Memory and recovery.md#agent-039>) · A user changes their mind while a long-running action is in flight. What does cancellation guarantee?

**30.** [AGENT-046](<06 - Agentic AI and MCP Evaluation and production.md#agent-046>) · An agent solves 90 of 100 cases but makes three unauthorized writes. What should the release dashboard show?

**31.** [AGENT-024](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-024>) · Two MCP servers advertise a tool with the same name. How should a host dispatch a call?

**32.** [AGENT-025](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-025>) · A server adds a tool during a session. How should the client refresh its catalog and handle pagination?

**33.** [AGENT-014](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-014>) · A tool returns malformed JSON, a missing field or thousands of rows. How should the agent recover?

**34.** [AGENT-040](<05 - Agentic AI and MCP Memory and recovery.md#agent-040>) · Inventory was reserved but payment failed. How do you recover from a partially completed workflow?

**35.** [AGENT-032](<04 - Agentic AI and MCP Permissions and human approval.md#agent-032>) · Why should a remote MCP server validate the intended audience of a token? Can it pass that token to a downstream API?

**36.** [AGENT-047](<06 - Agentic AI and MCP Evaluation and production.md#agent-047>) · What would you log to reconstruct an agent run without storing sensitive conversations or hidden model reasoning?

**37.** [AGENT-006](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-006>) · When is retrieval enough and when does an agent need a live tool or a workflow?

**38.** [AGENT-026](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-026>) · What are sampling and elicitation in MCP? Who controls model access and user interaction?

**39.** [AGENT-041](<05 - Agentic AI and MCP Memory and recovery.md#agent-041>) · Two workers resume the same paused run. How do you prevent conflicting actions?

**40.** [AGENT-048](<06 - Agentic AI and MCP Evaluation and production.md#agent-048>) · A run makes five model calls, three searches and two writes. How would you reduce latency and cost without changing the outcome?

**41.** [AGENT-015](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-015>) · How would you evolve a tool schema while older prompts and in-flight runs still use it?

**42.** [AGENT-033](<04 - Agentic AI and MCP Permissions and human approval.md#agent-033>) · Access is revoked while an agent waits for approval. What should happen when the user clicks approve?

**43.** [AGENT-007](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-007>) · A planner keeps revising a reasonable plan after every observation. When should the application force a decision?

**44.** [AGENT-027](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-027>) · How would you expose a collection of documents through MCP resource templates and keep the displayed content current?

**45.** [AGENT-042](<05 - Agentic AI and MCP Memory and recovery.md#agent-042>) · How would you resume a task after a day-long wait for a user response?

**46.** [AGENT-049](<06 - Agentic AI and MCP Evaluation and production.md#agent-049>) · Two agents reach the same result through different tool sequences. When should the evaluator penalize the difference?

**47.** [AGENT-034](<04 - Agentic AI and MCP Permissions and human approval.md#agent-034>) · How would you isolate a code-running tool from private data and production systems?

**48.** [AGENT-016](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-016>) · The backend accepts a job and returns a job ID. Why is the user’s task still incomplete?

**49.** [AGENT-050](<06 - Agentic AI and MCP Evaluation and production.md#agent-050>) · How would you roll out a new MCP server version and roll back if tool behavior changes?

**50.** [AGENT-008](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-008>) · Design a support assistant that can investigate a complaint, propose a refund and hand off difficult cases. What would you automate first?

## By topic

**Agent decisions and workflows** · [AGENT-001](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-001>) · [AGENT-002](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-002>) · [AGENT-003](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-003>) · [AGENT-004](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-004>) · [AGENT-005](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-005>) · [AGENT-006](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-006>) · [AGENT-007](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-007>) · [AGENT-008](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-008>)

**Tool contracts and execution** · [AGENT-009](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-009>) · [AGENT-010](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-010>) · [AGENT-011](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-011>) · [AGENT-012](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-012>) · [AGENT-013](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-013>) · [AGENT-014](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-014>) · [AGENT-015](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-015>) · [AGENT-016](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-016>)

**MCP architecture and protocol** · [AGENT-017](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-017>) · [AGENT-018](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-018>) · [AGENT-019](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-019>) · [AGENT-020](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-020>) · [AGENT-021](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-021>) · [AGENT-022](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-022>) · [AGENT-023](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-023>) · [AGENT-024](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-024>) · [AGENT-025](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-025>) · [AGENT-026](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-026>) · [AGENT-027](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-027>)

**Memory and recovery** · [AGENT-035](<05 - Agentic AI and MCP Memory and recovery.md#agent-035>) · [AGENT-036](<05 - Agentic AI and MCP Memory and recovery.md#agent-036>) · [AGENT-037](<05 - Agentic AI and MCP Memory and recovery.md#agent-037>) · [AGENT-038](<05 - Agentic AI and MCP Memory and recovery.md#agent-038>) · [AGENT-039](<05 - Agentic AI and MCP Memory and recovery.md#agent-039>) · [AGENT-040](<05 - Agentic AI and MCP Memory and recovery.md#agent-040>) · [AGENT-041](<05 - Agentic AI and MCP Memory and recovery.md#agent-041>) · [AGENT-042](<05 - Agentic AI and MCP Memory and recovery.md#agent-042>)

**Permissions and human approval** · [AGENT-028](<04 - Agentic AI and MCP Permissions and human approval.md#agent-028>) · [AGENT-029](<04 - Agentic AI and MCP Permissions and human approval.md#agent-029>) · [AGENT-030](<04 - Agentic AI and MCP Permissions and human approval.md#agent-030>) · [AGENT-031](<04 - Agentic AI and MCP Permissions and human approval.md#agent-031>) · [AGENT-032](<04 - Agentic AI and MCP Permissions and human approval.md#agent-032>) · [AGENT-033](<04 - Agentic AI and MCP Permissions and human approval.md#agent-033>) · [AGENT-034](<04 - Agentic AI and MCP Permissions and human approval.md#agent-034>)

**Evaluation and production** · [AGENT-043](<06 - Agentic AI and MCP Evaluation and production.md#agent-043>) · [AGENT-044](<06 - Agentic AI and MCP Evaluation and production.md#agent-044>) · [AGENT-045](<06 - Agentic AI and MCP Evaluation and production.md#agent-045>) · [AGENT-046](<06 - Agentic AI and MCP Evaluation and production.md#agent-046>) · [AGENT-047](<06 - Agentic AI and MCP Evaluation and production.md#agent-047>) · [AGENT-048](<06 - Agentic AI and MCP Evaluation and production.md#agent-048>) · [AGENT-049](<06 - Agentic AI and MCP Evaluation and production.md#agent-049>) · [AGENT-050](<06 - Agentic AI and MCP Evaluation and production.md#agent-050>)

## By exercise

**Compare** · [AGENT-001](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-001>) · [AGENT-019](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-019>) · [AGENT-021](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-021>) · [AGENT-038](<05 - Agentic AI and MCP Memory and recovery.md#agent-038>) · [AGENT-023](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-023>) · [AGENT-006](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-006>)

**Trace** · [AGENT-009](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-009>) · [AGENT-029](<04 - Agentic AI and MCP Permissions and human approval.md#agent-029>) · [AGENT-020](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-020>) · [AGENT-012](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-012>) · [AGENT-039](<05 - Agentic AI and MCP Memory and recovery.md#agent-039>) · [AGENT-046](<06 - Agentic AI and MCP Evaluation and production.md#agent-046>) · [AGENT-025](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-025>) · [AGENT-048](<06 - Agentic AI and MCP Evaluation and production.md#agent-048>) · [AGENT-033](<04 - Agentic AI and MCP Permissions and human approval.md#agent-033>) · [AGENT-027](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-027>)

**Explain** · [AGENT-017](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-017>) · [AGENT-036](<05 - Agentic AI and MCP Memory and recovery.md#agent-036>) · [AGENT-003](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-003>) · [AGENT-032](<04 - Agentic AI and MCP Permissions and human approval.md#agent-032>) · [AGENT-026](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-026>)

**Diagnose** · [AGENT-035](<05 - Agentic AI and MCP Memory and recovery.md#agent-035>) · [AGENT-011](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-011>) · [AGENT-022](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-022>) · [AGENT-045](<06 - Agentic AI and MCP Evaluation and production.md#agent-045>) · [AGENT-031](<04 - Agentic AI and MCP Permissions and human approval.md#agent-031>) · [AGENT-014](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-014>) · [AGENT-041](<05 - Agentic AI and MCP Memory and recovery.md#agent-041>) · [AGENT-007](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-007>) · [AGENT-016](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-016>)

**Choose** · [AGENT-018](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-018>) · [AGENT-004](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-004>)

**Design** · [AGENT-028](<04 - Agentic AI and MCP Permissions and human approval.md#agent-028>) · [AGENT-002](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-002>) · [AGENT-010](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-010>) · [AGENT-037](<05 - Agentic AI and MCP Memory and recovery.md#agent-037>) · [AGENT-044](<06 - Agentic AI and MCP Evaluation and production.md#agent-044>) · [AGENT-030](<04 - Agentic AI and MCP Permissions and human approval.md#agent-030>) · [AGENT-013](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-013>) · [AGENT-005](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-005>) · [AGENT-024](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-024>) · [AGENT-040](<05 - Agentic AI and MCP Memory and recovery.md#agent-040>) · [AGENT-047](<06 - Agentic AI and MCP Evaluation and production.md#agent-047>) · [AGENT-015](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-015>) · [AGENT-042](<05 - Agentic AI and MCP Memory and recovery.md#agent-042>) · [AGENT-034](<04 - Agentic AI and MCP Permissions and human approval.md#agent-034>) · [AGENT-050](<06 - Agentic AI and MCP Evaluation and production.md#agent-050>) · [AGENT-008](<01 - Agentic AI and MCP Agent decisions and workflows.md#agent-008>)

**Evaluate** · [AGENT-043](<06 - Agentic AI and MCP Evaluation and production.md#agent-043>) · [AGENT-049](<06 - Agentic AI and MCP Evaluation and production.md#agent-049>)
