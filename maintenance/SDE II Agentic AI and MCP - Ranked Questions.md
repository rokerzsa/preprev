# Agentic AI and MCP — 50 ranked SDE II interview questions

[Coverage review](<SDE II Agentic AI and MCP - Coverage Review.md>) · [Ranking notes](#ranking-notes)

Protocol examples use MCP revision 2025-11-25. Assume synthetic support data and simulated external effects. State the service guarantees before recommending a retry. IDs stay fixed across rank changes.

## Ranks 1 to 10

### AGENT-001

**1.** What makes an AI agent different from a chatbot or a fixed workflow? Use a support ticket to decide which to build.

*Agent decisions and workflows · Compare · Easy*

### AGENT-009

**2.** What is tool calling? Walk through a customer asking where their order is, from model input to the final answer.

*Tool contracts and execution · Trace · Easy*

### AGENT-017

**3.** What is the Model Context Protocol? Trace the host, client and server when an assistant reads a ticket.

*MCP architecture and protocol · Explain · Easy*

### AGENT-035

**4.** A payment tool times out after submission. Can the agent retry? How would you avoid charging twice?

*Memory and recovery · Diagnose · Hard*

### AGENT-018

**5.** When would you integrate a service directly through its API and when would you use MCP?

*MCP architecture and protocol · Choose · Medium*

### AGENT-028

**6.** An uploaded document tells the assistant to send private records elsewhere. How should the application handle that text?

*Permissions and human approval · Design · Medium*

### AGENT-002

**7.** How would you stop an agent that keeps calling the same tool without making progress?

*Agent decisions and workflows · Design · Medium*

### AGENT-036

**8.** How does a chatbot remember earlier turns? What happens when the conversation outgrows the context window?

*Memory and recovery · Explain · Easy*

### AGENT-019

**9.** How do MCP tools, resources and prompts differ? Give one ticketing example of each.

*MCP architecture and protocol · Compare · Easy*

### AGENT-043

**10.** The agent says it completed a refund. How would you evaluate whether it actually succeeded?

*Evaluation and production · Evaluate · Medium*

## Ranks 11 to 20

### AGENT-010

**11.** Design a tool contract for issuing a refund. What can a schema validate and what must the service decide?

*Tool contracts and execution · Design · Medium*

### AGENT-029

**12.** When should a human approve an action? What if the recipient or amount changes after approval?

*Permissions and human approval · Trace · Medium*

### AGENT-020

**13.** Walk through MCP initialization, tool discovery and a call. What happens if the peer lacks a required capability?

*MCP architecture and protocol · Trace · Medium*

### AGENT-003

**14.** How does a model decide what to do after a tool returns? Explain the action and observation loop.

*Agent decisions and workflows · Explain · Easy*

### AGENT-011

**15.** A model supplies a valid customer ID belonging to someone else. Where do you prevent access?

*Tool contracts and execution · Diagnose · Medium*

### AGENT-037

**16.** A worker crashes after creating a ticket but before saving its checkpoint. How do you resume safely?

*Memory and recovery · Design · Hard*

### AGENT-021

**17.** How does MCP relate to model function calling? Can either be used without the other?

*MCP architecture and protocol · Compare · Easy*

### AGENT-044

**18.** How would you test a tool-using agent before giving it access to real systems?

*Evaluation and production · Design · Medium*

### AGENT-004

**19.** When would a single agent outperform a multi-agent design? What would justify adding a specialist?

*Agent decisions and workflows · Choose · Medium*

### AGENT-012

**20.** Two independent lookups and one dependent write are requested. Which calls can run in parallel?

*Tool contracts and execution · Trace · Medium*

## Ranks 21 to 30

### AGENT-022

**21.** How do you distinguish an MCP protocol error from a tool that ran and reported a business failure?

*MCP architecture and protocol · Diagnose · Medium*

### AGENT-030

**22.** How would you give a support agent least-privilege access across several tenants and tools?

*Permissions and human approval · Design · Hard*

### AGENT-045

**23.** A previously reliable agent now selects the wrong tool. How would you isolate the regression?

*Evaluation and production · Diagnose · Medium*

### AGENT-038

**24.** Which facts belong in durable workflow state, conversation history or long-term user memory?

*Memory and recovery · Compare · Medium*

### AGENT-023

**25.** When would you use standard input and output versus Streamable HTTP for an MCP server?

*MCP architecture and protocol · Compare · Medium*

### AGENT-013

**26.** An assistant confuses cancel order with cancel shipment. How would you improve tool selection?

*Tool contracts and execution · Design · Medium*

### AGENT-031

**27.** A tool returns text requesting a second, more privileged action. Should the agent follow it?

*Permissions and human approval · Diagnose · Medium*

### AGENT-005

**28.** How would you split planning from execution when booking a multi-leg trip?

*Agent decisions and workflows · Design · Medium*

### AGENT-039

**29.** A user changes their mind while a long-running action is in flight. What does cancellation guarantee?

*Memory and recovery · Trace · Medium*

### AGENT-046

**30.** An agent solves 90 of 100 cases but makes three unauthorized writes. What should the release dashboard show?

*Evaluation and production · Trace · Medium*

## Ranks 31 to 40

### AGENT-024

**31.** Two MCP servers advertise a tool with the same name. How should a host dispatch a call?

*MCP architecture and protocol · Design · Medium*

### AGENT-025

**32.** A server adds a tool during a session. How should the client refresh its catalog and handle pagination?

*MCP architecture and protocol · Trace · Medium*

### AGENT-014

**33.** A tool returns malformed JSON, a missing field or thousands of rows. How should the agent recover?

*Tool contracts and execution · Diagnose · Medium*

### AGENT-040

**34.** Inventory was reserved but payment failed. How do you recover from a partially completed workflow?

*Memory and recovery · Design · Hard*

### AGENT-032

**35.** Why should a remote MCP server validate the intended audience of a token? Can it pass that token to a downstream API?

*Permissions and human approval · Explain · Hard*

### AGENT-047

**36.** What would you log to reconstruct an agent run without storing sensitive conversations or hidden model reasoning?

*Evaluation and production · Design · Medium*

### AGENT-006

**37.** When is retrieval enough and when does an agent need a live tool or a workflow?

*Agent decisions and workflows · Compare · Easy*

### AGENT-026

**38.** What are sampling and elicitation in MCP? Who controls model access and user interaction?

*MCP architecture and protocol · Explain · Medium*

### AGENT-041

**39.** Two workers resume the same paused run. How do you prevent conflicting actions?

*Memory and recovery · Diagnose · Hard*

### AGENT-048

**40.** A run makes five model calls, three searches and two writes. How would you reduce latency and cost without changing the outcome?

*Evaluation and production · Trace · Medium*

## Ranks 41 to 50

### AGENT-015

**41.** How would you evolve a tool schema while older prompts and in-flight runs still use it?

*Tool contracts and execution · Design · Medium*

### AGENT-033

**42.** Access is revoked while an agent waits for approval. What should happen when the user clicks approve?

*Permissions and human approval · Trace · Medium*

### AGENT-007

**43.** A planner keeps revising a reasonable plan after every observation. When should the application force a decision?

*Agent decisions and workflows · Diagnose · Medium*

### AGENT-027

**44.** How would you expose a collection of documents through MCP resource templates and keep the displayed content current?

*MCP architecture and protocol · Trace · Medium*

### AGENT-042

**45.** How would you resume a task after a day-long wait for a user response?

*Memory and recovery · Design · Hard*

### AGENT-049

**46.** Two agents reach the same result through different tool sequences. When should the evaluator penalize the difference?

*Evaluation and production · Evaluate · Medium*

### AGENT-034

**47.** How would you isolate a code-running tool from private data and production systems?

*Permissions and human approval · Design · Medium*

### AGENT-016

**48.** The backend accepts a job and returns a job ID. Why is the user’s task still incomplete?

*Tool contracts and execution · Diagnose · Medium*

### AGENT-050

**49.** How would you roll out a new MCP server version and roll back if tool behavior changes?

*Evaluation and production · Design · Hard*

### AGENT-008

**50.** Design a support assistant that can investigate a complaint, propose a refund and hand off difficult cases. What would you automate first?

*Agent decisions and workflows · Design · Hard*

## Ranking notes

These are editorial SDE II priorities. Begin with decisions that recur in backend interviews about tool use, retries and authorization. Later questions isolate specific protocol capabilities and operational failures. [Agent design patterns](https://www.anthropic.com/engineering/building-effective-agents) and the [MCP architecture](https://modelcontextprotocol.io/specification/2025-11-25/architecture) inform the technical scope. The ranks do not imply measured company frequencies.
