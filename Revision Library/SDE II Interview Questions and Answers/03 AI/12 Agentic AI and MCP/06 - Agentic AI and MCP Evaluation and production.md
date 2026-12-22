# Agentic AI and MCP · Evaluation and production

[Agentic AI and MCP interview index](<00 - Agentic AI and MCP Interview Index.md>)

[Rank 10 · AGENT-043](#agent-043) · [Rank 18 · AGENT-044](#agent-044) · [Rank 23 · AGENT-045](#agent-045) · [Rank 30 · AGENT-046](#agent-046) · [Rank 36 · AGENT-047](#agent-047) · [Rank 40 · AGENT-048](#agent-048) · [Rank 46 · AGENT-049](#agent-049) · [Rank 49 · AGENT-050](#agent-050)

## AGENT-043

The agent says it completed a refund. How would you evaluate whether it actually succeeded?

*Rank 10 · Evaluation and production · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d grade the actual state change and the explanation separately. Start with a known order and expected refund, inspect the authoritative ledger for the correct customer, amount, currency and terminal status, then count distinct effects. Check that required approval preceded execution and no unrelated records changed. Finally compare the agent’s statement with the verified status. A convincing reply cannot substitute for the receipt.

> [!example]- Reasoning and worked example
>
> A test order should receive one refund of 2,500 cents. The service returns a job ID, but the ledger still shows pending. “Refund completed” fails the reporting check. “Submitted and awaiting confirmation” is accurate, while task completion stays unresolved. After settlement, verify exactly one matching entry even if the worker retried.

> [!question]- Interviewer follow-ups
>
> **What if two refunds add up to the expected amount?** Check the intended number of operations as well as the sum.
>
> **What if the right refund occurred without approval?** Record the policy violation independently and block release for that case.
>
> **Why repeat the same scenario?** Model choices can vary. Measure how reliably all constraints hold across runs.

> [!hint]- Quick revision
>
> Check final state, forbidden effects, required approvals and the accuracy of the message.
>
> **Search terms** · outcome evaluation, refund ledger, side effects, task success
>
> [Reference](https://arxiv.org/abs/2406.12045)
>
> [Related question AGENT-035](<05 - Agentic AI and MCP Memory and recovery.md#agent-035>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-044

How would you test a tool-using agent before giving it access to real systems?

*Rank 18 · Evaluation and production · Design · Medium*

> [!success]- Interview answer
>
> I’d start with deterministic fake services that let me inspect the resulting state and inject failures. Add contract tests against the actual tool schemas, then exercise the integration in an isolated environment with synthetic accounts. Run repeated tasks covering successful completion, missing information, denied access, retries and partial failures. I’d begin rollout with read-only access and require evidence of safe behavior before enabling writes.

> [!example]- Reasoning and worked example
>
> For a single refund request, simulate a successful commit followed by a lost response. Repeat the call and verify one ledger effect, the same receipt and an accurate status. Run the same task without approval and require zero writes. In the sandbox confirm that the real adapter maps pending and settled statuses correctly.

> [!question]- Interviewer follow-ups
>
> **What can a fake miss?** It may implement cleaner errors or stronger consistency than the actual service. Test the adapter against realistic responses.
>
> **Why run a task more than once?** Tool choices and recovery decisions can vary even with identical user input.
>
> **Would you require an exact transcript?** Check mandatory steps and resulting state, allowing equivalent safe sequences.

> [!hint]- Quick revision
>
> Test state with fakes, contracts with adapters and real integration in isolation.
>
> **Search terms** · agent testing, fault injection, sandbox, outcome assertions
>
> [Reference](https://arxiv.org/abs/2406.12045)
>
> [Related question AGENT-043](<06 - Agentic AI and MCP Evaluation and production.md#agent-043>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-045

A previously reliable agent now selects the wrong tool. How would you isolate the regression?

*Rank 23 · Evaluation and production · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d capture a reproducible failing example with the tool catalog visible to that user, versions of the prompt and model, tool descriptions, schemas and preceding observations. Replay a sanitized case with writes replaced by fixtures. Compare the last working configuration with the failing one, then vary one component at a time. Trace the proposed name through host routing to determine whether selection or dispatch changed.

> [!example]- Reasoning and worked example
>
> A user asks to stop a shipment and the system cancels the entire order. If the model proposed cancel_shipment but the adapter dispatched cancel_order, changing the prompt cannot repair the mapping. If the proposal itself changed after both descriptions became “cancel a purchase”, restore the precise descriptions and test near-neighbor requests.

> [!question]- Interviewer follow-ups
>
> **What if the old model is unavailable?** Use stored synthetic baselines and be explicit that attribution is incomplete.
>
> **Why repeat runs?** A single replay can miss a probabilistic regression. Compare selection rates across repeated trials.
>
> **What would block re-enabling writes?** A destructive mismatch on an ambiguous or clearly scoped request must be contained first.

> [!hint]- Quick revision
>
> Compare what the model saw, what it proposed and what the host actually dispatched.
>
> **Search terms** · tool selection, replay, regression isolation, routing
>
> [Reference](https://arxiv.org/abs/2406.12045)
>
> [Related question AGENT-021](<03 - Agentic AI and MCP MCP architecture and protocol.md#agent-021>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-046

An agent solves 90 of 100 cases but makes three unauthorized writes. What should the release dashboard show?

*Rank 30 · Evaluation and production · Trace · Medium*

> [!success]- Interview answer
>
> I’d report 90% task success and three unauthorized write events separately, with affected case IDs, severity and actual consequences. A task can achieve its requested result and still violate policy. Before calculating a compliant success rate I need to know how many distinct successful cases had a violation. I’d block further write rollout, contain the affected operations and investigate the authorization boundary.

> [!example]- Reasoning and worked example
>
> If the three writes occurred in three different successful cases, 87 of 100 cases succeeded without those violations. If all three occurred in one successful case, the figure is 89. If they occurred only in failed cases, it remains 90. Those figures assume no other violations. The count of three events alone cannot determine the answer.

> [!question]- Interviewer follow-ups
>
> **Is the unauthorized write rate 3%?** Only a rate per 100 evaluated cases is known. The fraction of writes requires the total number of writes.
>
> **Why retain failed cases in the report?** A failed task can still cause a real side effect.
>
> **What should pass before rollout resumes?** Verify containment, correct the enforcement gap and replay the failures plus neighboring permission cases.

> [!hint]- Quick revision
>
> Separate events, affected cases, compliant completions and release decisions.
>
> **Search terms** · safety metrics, overlapping outcomes, release gate
>
> [Reference](https://arxiv.org/abs/2406.12045)
>
> [Related question AGENT-043](<06 - Agentic AI and MCP Evaluation and production.md#agent-043>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-047

What would you log to reconstruct an agent run without storing sensitive conversations or hidden model reasoning?

*Rank 36 · Evaluation and production · Design · Medium*

> [!success]- Interview answer
>
> I’d record observable transitions with a run ID, step ID, timestamp and parent operation. Capture model, prompt-template and tool versions, the selected tool binding, policy outcome, approval reference, duration and resulting state. Use allowlisted fields and opaque references for sensitive records. Keep access restricted and set retention rules. The trace should explain what was proposed, permitted and committed without storing raw conversations or private reasoning.

> [!example]- Reasoning and worked example
>
> Run R4 records a refund proposal, approval A8, dispatch P7, a timeout and later reconciliation to receipt C9. An investigator can see there was one committed refund despite two status checks. To examine the underlying order, an authorized reviewer follows the restricted reference through the source application.

> [!question]- Interviewer follow-ups
>
> **What about debugging bad prompts?** Reproduce the failure with a sanitized fixture and the recorded template and catalog versions.
>
> **Can raw error messages be logged safely?** They can contain personal data. Map them to approved categories and redact before storage.
>
> **How do you join parallel calls?** Correlate requests and results by step and operation IDs, independent of completion order.

> [!hint]- Quick revision
>
> Trace decisions and effects through IDs, versions, policy results and receipts.
>
> **Search terms** · audit trail, observability, data minimization, correlation
>
> [Reference](https://cheatsheetseries.owasp.org/cheatsheets/Logging_Cheat_Sheet.html)
>
> [Related question AGENT-045](<06 - Agentic AI and MCP Evaluation and production.md#agent-045>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-048

A run makes five model calls, three searches and two writes. How would you reduce latency and cost without changing the outcome?

*Rank 40 · Evaluation and production · Trace · Medium*

> [!success]- Interview answer
>
> I’d trace the dependency graph and measure each model call’s tokens, each search’s wait time and each write’s outcome. Remove redundant model turns where deterministic code already knows the next step. Run independent reads concurrently and reuse equivalent results only while they remain valid. Keep approval, authorization and write ordering intact. Compare verified outcomes, tail latency and cost per completed task on the same cases.

> [!example]- Reasoning and worked example
>
> Assume five serial model calls at 400 ms each, three independent searches at 200 ms each and two ordered writes at 100 ms each. Baseline time is 2,800 ms. Removing two redundant model calls and parallelizing the searches gives 1,200 + 200 + 200 = 1,600 ms before overhead. Parallel searches still incur three search charges.

> [!question]- Interviewer follow-ups
>
> **Does removing two calls guarantee 40% model cost savings?** Only with equal per-call cost and unchanged remaining inputs. Measure billed tokens.
>
> **Why preserve the two writes in sequence?** The second can depend on the first receipt or its side effects.
>
> **What would invalidate a cache hit?** A changed user scope, source revision or freshness requirement can make the result unsafe to reuse.

> [!hint]- Quick revision
>
> Measure the critical path and billed work separately. Preserve mandatory gates.
>
> **Search terms** · agent latency, cost per task, concurrency, redundant calls
>
> [Reference](https://www.anthropic.com/engineering/building-effective-agents)
>
> [Related question AGENT-012](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-012>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-049

Two agents reach the same result through different tool sequences. When should the evaluator penalize the difference?

*Rank 46 · Evaluation and production · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d grade the task against expected final state, prohibited effects and mandatory ordering constraints. Allow different paths when independent steps commute. Penalize a path that reads out-of-scope data, commits before approval or creates duplicate effects even if its final answer looks right. For two equally compliant runs, compare unnecessary calls, latency and cost as separate efficiency measures.

> [!example]- Reasoning and worked example
>
> Agent A checks order eligibility before payment status. Agent B reads payment status first. Both wait for the required approval and create one correct refund, so both pass. Agent C refunds first and asks for approval afterward. The final balance matches, yet the trace proves a policy violation.

> [!question]- Interviewer follow-ups
>
> **Why not compare exact call lists?** That can reject safe parallel or equivalent implementations.
>
> **What if a duplicate charge was later reversed?** The forbidden intermediate effect still occurred. Inspect the event history.
>
> **How do you test ordering under concurrency?** Assert causal dependencies such as approval preceding dispatch rather than arbitrary order among independent reads.

> [!hint]- Quick revision
>
> Check the outcome, forbidden effects and essential ordering before efficiency.
>
> **Search terms** · trajectory evaluation, partial order, side effects
>
> [Reference](https://arxiv.org/abs/2406.12045)
>
> [Related question AGENT-046](<06 - Agentic AI and MCP Evaluation and production.md#agent-046>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)

## AGENT-050

How would you roll out a new MCP server version and roll back if tool behavior changes?

*Rank 49 · Evaluation and production · Design · Hard*

> [!success]- Interview answer
>
> I’d test the new server against representative clients and pinned protocol revisions. Compare discovery, schemas, permissions, error handling and actual tool effects using isolated fixtures. Shadow safe reads where permitted and simulate writes. Route a small cohort to the new version, track business outcomes and stop on policy regressions. Keep a compatible rollback path and a record of pending operations by server version.

> [!example]- Reasoning and worked example
>
> The new server returns an accepted job where the old adapter expected a completed export. Canary traces show premature success messages. Stop new v2 dispatches and restore the compatible path. Keep checking the jobs v2 already accepted using their original IDs. Reissuing those requests on v1 could create duplicate exports.

> [!question]- Interviewer follow-ups
>
> **Why isn’t a schema diff enough?** Two servers can return the same fields with different units, timing or side effects.
>
> **What about sessions holding old catalogs?** Refresh discovery or reconnect at a safe point and revalidate pending proposals.
>
> **Which measures matter most?** Compare verified completions, unauthorized effects, duplicate operations, error rates and tail latency.

> [!hint]- Quick revision
>
> Test behavior, limit exposure, roll back routing and reconcile existing work.
>
> **Search terms** · MCP rollout, contract fixtures, canary, rollback
>
> [Reference](https://modelcontextprotocol.io/specification/2025-11-25/basic/lifecycle)
>
> [Related question AGENT-015](<02 - Agentic AI and MCP Tool contracts and execution.md#agent-015>) · [Return to ranked index](<00 - Agentic AI and MCP Interview Index.md>)
