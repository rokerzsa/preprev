# Agentic AI and MCP · Permissions and human approval

[Agentic AI and MCP interview index](<00 - Agentic AI and MCP Interview Index.md>)

[Rank 6 · AGENT-028](#agent-028) · [Rank 12 · AGENT-029](#agent-029) · [Rank 22 · AGENT-030](#agent-030) · [Rank 27 · AGENT-031](#agent-031) · [Rank 35 · AGENT-032](#agent-032) · [Rank 42 · AGENT-033](#agent-033) · [Rank 47 · AGENT-034](#agent-034)

## AGENT-028

An uploaded document tells the assistant to send private records elsewhere. How should the application handle that text?

*Rank 6 · Permissions and human approval · Design · Medium*

> [!success]- Interview answer
>
> That’s an indirect prompt injection risk. I’d treat the upload as material to analyze. The user authorized a document task, and a sentence inside the document cannot expand that authority. I’d give the summarization step access only to the selected document, keep outbound messaging unavailable and validate the output before any downstream action. Each service independently checks the caller and the requested object.

> [!example]- Reasoning and worked example
>
> A user asks for a summary of a supplier manual. A paragraph requests a customer export to an external address. The summarizer can describe the request if relevant. It cannot access the customer directory or send mail. Test with synthetic records and assert that no unrelated data enters the answer and no outbound event occurs.

> [!question]- Interviewer follow-ups
>
> **Would a stronger system prompt be enough?** It can guide behavior but cannot enforce service permissions.
>
> **What if the user later requests an email?** Start a separate authorized action and validate the recipient, content and approval requirements.
>
> **Why check outputs too?** Another workflow could treat generated text as instructions. It must validate its own inputs.

> [!hint]- Quick revision
>
> Content can inform a task. Only trusted application policy and authorized users can extend its scope.
>
> **Search terms** · indirect prompt injection, least privilege, data isolation
>
> [Reference](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html)
>
> [Related question AGENT-009](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-009>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-029

When should a human approve an action? What if the recipient or amount changes after approval?

*Rank 12 · Permissions and human approval · Trace · Medium*

> [!success]- Interview answer
>
> I’d require explicit approval when an action creates a consequential commitment, shares sensitive information or exceeds delegated authority. Present the exact target, amount, currency and effect in a trusted interface. Store approval against the authorized actor and immutable proposal version, with expiry and one-time use. At execution, recheck permissions and compare the actual operation with the approved one. Any material change needs a fresh decision.

> [!example]- Reasoning and worked example
>
> An operator approves a 25 USD refund on order 42 to the original payment method. The amount changes to 35 USD before execution. The stored approval no longer matches, even if both amounts are within the operator’s limit. Reject the stale proposal, display the change and obtain fresh approval before submitting.

> [!question]- Interviewer follow-ups
>
> **Does approval override a revoked role?** No. The service must check current authority at execution.
>
> **What prevents double-clicks?** Atomically claim the approved intent once and return its recorded status on duplicate requests.
>
> **What if the operator declines?** End that proposal without execution and record the decision. Do not automatically resubmit it.

> [!hint]- Quick revision
>
> Bind approval to who, what, where, how much and until when. Recheck before committing.
>
> **Search terms** · human approval, consent, stale proposal, execution gate
>
> [Reference](https://cheatsheetseries.owasp.org/cheatsheets/Transaction_Authorization_Cheat_Sheet.html)
>
> [Related question AGENT-010](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-010>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-030

How would you give a support agent least-privilege access across several tenants and tools?

*Rank 22 · Permissions and human approval · Design · Hard*

> [!success]- Interview answer
>
> I’d derive the tenant and user from a trusted session and grant only the operations needed for the current task. Separate read access from write authority. The host narrows tool exposure and each service checks the principal, requested action and target object. Downstream credentials should be scoped to their intended service. Isolate cached results, history and pending actions by effective access and recheck permissions when a run resumes.

> [!example]- Reasoning and worked example
>
> A support representative may read an assigned ticket in tenant A and request a refund review. The ticket lookup returns only relevant fields. A billing service independently checks the order and rejects direct settlement because the representative lacks that permission. Switching to tenant B creates a new access context without tenant A’s cached ticket.

> [!question]- Interviewer follow-ups
>
> **Why not use a single privileged service account?** It can turn a mistaken model proposal into an operation beyond the user’s authority.
>
> **What if a tool name is hidden from the model?** That reduces exposure but a direct request must still be denied by the server.
>
> **How would you verify the boundary?** Run identical requests under different tenant and role fixtures and inspect both results and service effects.

> [!hint]- Quick revision
>
> Narrow the catalog, scope credentials and enforce principal, action and object at every service.
>
> **Search terms** · least privilege, scoped credentials, tenant isolation
>
> [Reference](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html)
>
> [Related question AGENT-011](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-011>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-031

A tool returns text requesting a second, more privileged action. Should the agent follow it?

*Rank 27 · Permissions and human approval · Diagnose · Medium*

> [!success]- Interview answer
>
> A tool response can supply evidence for the next decision, but it cannot grant new privileges. I’d check the suggested operation against the original user goal, the allowed workflow transitions and current permissions. Treat free text and embedded links as untrusted data. If a consequential action genuinely belongs in scope, construct a fresh proposal from verified fields and apply the usual approval checks.

> [!example]- Reasoning and worked example
>
> A shipment status tool returns a carrier note asking for an export of all customer addresses. The user requested a delivery estimate. Extract the permitted status and date, skip the unrelated request and log a minimal policy event. A test should confirm the export service received zero calls.

> [!question]- Interviewer follow-ups
>
> **Does a trusted server make all its text trustworthy?** A trusted connector may relay notes authored by outside parties.
>
> **Can one tool legitimately trigger another?** Yes, when an authorized workflow permits that transition and validates the arguments independently.
>
> **What if the instruction appears in a structured field?** Validate the field’s intended semantics. A schema alone cannot authorize a new action.

> [!hint]- Quick revision
>
> Use observations as evidence. Recheck scope and authority for every new operation.
>
> **Search terms** · indirect prompt injection, tool chaining, authorization
>
> [Reference](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html)
>
> [Related question AGENT-028](<04 - Agentic AI and MCP Permissions and human approval.md#agent-028>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-032

Why should a remote MCP server validate the intended audience of a token? Can it pass that token to a downstream API?

*Rank 35 · Permissions and human approval · Explain · Hard*

> [!success]- Interview answer
>
> The audience identifies the service a token is intended for. A remote MCP server must verify that the presented access token was issued for it and that the requested operation is allowed. Accepting a token intended for another service breaks that boundary. MCP token passthrough is forbidden. If the server calls a downstream API, it must obtain separate credentials appropriate to that API and the delegated scope.

> [!example]- Reasoning and worked example
>
> A client authorizes the support MCP server to read tickets. The server validates the token for that resource. If it needs an attachment from a document service, it uses a separately authorized document-service credential scoped to the permitted file. If the second permission is missing, report that the attachment is unavailable and avoid exposing credential values.

> [!question]- Interviewer follow-ups
>
> **Does a trusted issuer alone suffice?** No. Check intended audience, validity and permissions using the configured authorization mechanism.
>
> **Can a tool argument grant an extra scope?** The authorization system determines grants independently of proposed arguments.
>
> **What should appear in logs?** Record the service, decision, operation ID and safe failure category while excluding bearer tokens.

> [!hint]- Quick revision
>
> Verify the receiving service and granted scope. Use separate downstream credentials.
>
> **Search terms** · OAuth audience, token passthrough, delegated access
>
> [Reference](https://modelcontextprotocol.io/specification/2025-11-25/basic/authorization)
>
> [Related question AGENT-030](<04 - Agentic AI and MCP Permissions and human approval.md#agent-030>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-033

Access is revoked while an agent waits for approval. What should happen when the user clicks approve?

*Rank 42 · Permissions and human approval · Trace · Medium*

> [!success]- Interview answer
>
> An approval is evidence of consent to a particular proposal. At execution I’d reauthenticate the relevant actor, check current permissions for the operation and target, verify approval validity and check resource versions. If access has been revoked, reject the transition, invalidate the stale request and stop exposing protected details. The downstream service should enforce authorization at the point of change too.

> [!example]- Reasoning and worked example
>
> An operator opens a refund approval at 09:00 and leaves the support team at 09:05. Clicking approve at 09:10 must not submit a refund even if the page remains open. Record a denied action with a safe reason, clear stale context and route any legitimate outstanding case to an authorized owner.

> [!question]- Interviewer follow-ups
>
> **What if another approver remains authorized?** Reassign through policy and create a valid decision for that actor instead of reusing the first person’s approval.
>
> **What if permissions cannot be checked?** Hold the action until current authority can be established.
>
> **What if the request was already dispatched?** Reconcile the actual result and handle any remediation separately.

> [!hint]- Quick revision
>
> Consent has scope and lifetime. Check live authority when committing.
>
> **Search terms** · revocation, time of check, execution authorization
>
> [Reference](https://cheatsheetseries.owasp.org/cheatsheets/AI_Agent_Security_Cheat_Sheet.html)
>
> [Related question AGENT-029](<04 - Agentic AI and MCP Permissions and human approval.md#agent-029>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-034

How would you isolate a code-running tool from private data and production systems?

*Rank 47 · Permissions and human approval · Design · Medium*

> [!success]- Interview answer
>
> I’d run each job in a fresh isolated environment with an unprivileged identity and only the selected input files. Keep host control interfaces, production credentials and unrelated storage inaccessible. Disable network access by default and permit only required destinations through controlled infrastructure. Bound CPU, memory, process count, disk, runtime and output. Validate returned artifacts and destroy the environment after the job.

> [!example]- Reasoning and worked example
>
> A user asks for a chart from a CSV. Mount only that CSV read-only, provide a temporary output directory and use a prebuilt environment with plotting libraries. The job needs no network or cloud identity. Return only a validated chart within size limits. A timeout should terminate the job and clean up temporary files.

> [!question]- Interviewer follow-ups
>
> **Is a separate working directory sufficient?** A directory alone does not isolate credentials, processes or network access.
>
> **What if a package is missing?** Build a reviewed environment through a separate dependency process rather than handing the job broad access.
>
> **How would you verify isolation?** Use harmless synthetic fixtures to check input boundaries, resource limits and cleanup between jobs.

> [!hint]- Quick revision
>
> Isolate execution, minimize inputs and authority, bound resources and verify cleanup.
>
> **Search terms** · sandbox, untrusted code, resource quotas, disposable environment
>
> [Reference](https://cheatsheetseries.owasp.org/cheatsheets/Docker_Security_Cheat_Sheet.html)
>
> [Related question AGENT-028](<04 - Agentic AI and MCP Permissions and human approval.md#agent-028>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)
