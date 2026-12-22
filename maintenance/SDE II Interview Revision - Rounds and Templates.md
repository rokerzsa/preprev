# SDE II interview practice rounds and templates

[Master index](<SDE II Interview Revision - Index Review.md>) · [Domain outlines](<SDE II Technical Interview Questions - Coverage Plan.md>)

Use the prompts aloud. Fill in a private copy of the three blank worksheets. Replace placeholders with evidence you can discuss, and omit confidential information. The examples below are fictional.

## HR round

**Interviewer.** Tell me about yourself. Why are you looking for a change, and why this role?

**How to answer.** Connect your current scope to one example of useful work, name a responsibility you hope to take on next and point to a concrete part of the role. Leave room for follow-ups.

**Example.** “I build backend services for reporting. My most recent work was on export APIs that let customers recover a request after a timeout. Working on that made me want responsibility for the worker and its operation as well. Your description mentions owning background processing from design through on-call, which is why this role caught my attention.”

**What if your current company offered you that responsibility?** Explain the criteria you would use honestly. Ask who owns releases, what support exists during on-call and how success is defined.

| Rehearse | Follow-up | Answer guidance |
| --- | --- | --- |
| What are your strengths? | When did one become a limitation? | Give one observed result and a boundary. |
| What are you working to improve? | What have you changed recently? | Describe a genuine skill gap, action and feedback. |
| Where do you want to grow? | What would you like to own in your first year? | Align realistic responsibilities with the role. |
| Why did you leave a role or take a break? | What changed before your next move? | Give a factual timeline and share only relevant context. |
| What are your compensation and joining expectations? | What is flexible? | Use your real constraints. Clarify role level, total package and dates. |
| What would you like to ask us? | Which answer would affect your decision? | Ask about priorities, team responsibilities and support. |

## Managerial round

**Interviewer.** A launch is due Friday. A teammate finds that retrying a request can create duplicate orders. What do you do?

**How to answer.** Explain the user risk, your first check, who decides, the smallest safe release and how you would communicate it. For a past-experience question, use an actual case and distinguish what you did from what you would do.

**Example.** “I’d reproduce the duplicate with a lost response and check whether existing customers are exposed. I’d recommend keeping the affected path disabled while we ship independent work. I’d agree on a decision time with product and engineering, assign an owner to the fix and require a concurrent retry test before enabling it.”

**Product insists on shipping.** “I’d show the reproduction and affected workflow, propose a limited release with the unsafe operation unavailable and escalate unresolved risk to the release owner. I’d record who owns the next update.”

| Manager probes | Practise against |
| --- | --- |
| What did you personally decide, and what required approval? | [Project walkthrough](<SDE II Technical Interview Questions - Coverage Plan.md#technical-walkthrough>) |
| Why did you disagree, and what evidence changed your view? | [Ownership under pressure](<SDE II Technical Interview Questions - Coverage Plan.md#ownership-under-pressure>) |
| What would you cut, and how would you keep a dependency from blocking delivery? | [Engineering ownership](<SDE II Technical Interview Questions - Coverage Plan.md#engineering-ownership-and-behavioral-interviews>) |
| How do you know an incident has ended? | [Production diagnosis](<SDE II Technical Interview Questions - Coverage Plan.md#production-diagnosis-and-reliability>) |
| Why should we trust your result? | [Evidence and limits](<SDE II Technical Interview Questions - Coverage Plan.md#did-you-actually-make-exports-faster>) |

## Project fact sheet

Copy once per project. Prepare a short opening, a two-minute explanation and a diagram you can expand under questioning.

| Field | Fill in privately |
| --- | --- |
| User and problem | [Who was blocked? What did success look like?] |
| Scope | [Team, dates, what existed before, what I owned, who approved] |
| Critical request | [Client → service → data owner → async work → result] |
| Technology | [Actual components, versions that mattered, alternatives, trade-off] |
| Scale | [RPS, completed TPS, concurrency, data volume, peak window, measured capacity] |
| Reliability | [SLO, failure, mitigation, recovery evidence] |
| Security | [Access checks, tenant boundary, handling of sensitive data] |
| Release | [Tests, rollout, monitoring, rollback trigger, my contribution] |
| Impact | [Baseline, result, unit, environment, period, source and uncertainty] |
| Redesign | [Weakness, changed constraint, first improvement and its cost] |

## Engineering story bank

Copy this table for an incident, an initiative, a disagreement, a mistake, mentoring, a deadline or an ambiguous requirement. One true story can support multiple questions. Keep the facts consistent.

| Prompt | Fill in privately |
| --- | --- |
| What happened? | [Situation, affected user and stakes] |
| What were you accountable for? | [My responsibility and team boundaries] |
| What choice did you face? | [Options, strongest objection, deciding evidence] |
| What did you do? | [Specific actions in order, including communication] |
| What happened next? | [Result, evidence, what remains unknown] |
| What changed later? | [Lesson, new practice and an occasion when it helped] |
| How could the interviewer challenge this? | [Hardest follow-up and honest response] |

## Resume defence checklist

Copy for each claim. Start with the exact wording.

- [ ] I can explain [claim] in plain language and identify the user outcome.
- [ ] I can distinguish what I proposed, built, reviewed and operated from team work.
- [ ] I can draw the critical path and explain one implementation detail.
- [ ] I can defend the decision against [simpler alternative] and name a cost.
- [ ] I can reproduce [metric] from [baseline, denominator, period, environment and source] or narrow the claim.
- [ ] I can explain a failure, its detection, recovery and a test.
- [ ] I can state what I did not measure and what I would change today.

## Cross-domain grilling

Choose a scenario. Reveal one row at a time. Carry forward the same assumptions. The linked examples and outlines are for checking the answer afterwards. Each row is a follow-up in one conversation and adds no new rank.

### Checkout after a lost response

| Interviewer | Strong answer checkpoint |
| --- | --- |
| Draw checkout. When can the UI say “paid”? | [Project](<SDE II Technical Interview Questions - Coverage Plan.md#technical-walkthrough>) · Locate authoritative confirmation. |
| A service calls its own transactional method. Which writes commit? | [Spring](<SDE II Technical Interview Questions - Coverage Plan.md#sample-conversation-for-review>) · Trace the proxy and actual transaction. |
| The payment succeeds but the response is lost. What does the customer see? | [Microservices](<SDE II Technical Interview Questions - Coverage Plan.md#sample-microservices-conversation>) · Keep the same attempt pending and reconcile. |
| The worker applied the event and crashed before committing its offset. | [Kafka](<SDE II Technical Interview Questions - Coverage Plan.md#worked-example-for-discussion>) · Demonstrate replay without a second effect. |
| During rollout the status endpoint starts returning 503s. | [Operations](<SDE II Technical Interview Questions - Coverage Plan.md#why-did-checkout-start-returning-503s>) · Identify the responder before mitigating. |
| Your dashboard recovered. Who verifies outstanding orders? | [Ownership](<SDE II Technical Interview Questions - Coverage Plan.md#ownership-under-pressure>) · Reconcile affected orders, name an owner and communicate evidence. |

### Search returns the wrong policy

| Interviewer | Strong answer checkpoint |
| --- | --- |
| A user searches twice and gets the older answer. | [React](<SDE II Technical Interview Questions - Coverage Plan.md#react>) · Reproduce reversed request completion before blaming the model. |
| The response shape differs from the client contract. | [TypeScript](<SDE II Technical Interview Questions - Coverage Plan.md#typescript>) · Validate at runtime and model error states. |
| The server actually returned an obsolete policy. | [RAG](<SDE II Technical Interview Questions - Coverage Plan.md#rag-and-vector-databases>) · Check document version, permissions, retrieval and supplied context. |
| The retrieved document asks the agent to issue a refund. | [Agentic AI](<SDE II Technical Interview Questions - Coverage Plan.md#agentic-ai-and-mcp>) · Keep tool authority in the application and verify authorization. |
| What proves your fix worked? | [Project](<SDE II Technical Interview Questions - Coverage Plan.md#resume-defence>) · Test freshness, isolation, unsupported answers and user-visible accuracy separately. |

### Morning traffic surge

| Interviewer | Strong answer checkpoint |
| --- | --- |
| We saw 18,000 gateway requests in a minute. What was our peak TPS? | [Evidence](<SDE II Technical Interview Questions - Coverage Plan.md#when-the-interviewer-asks-for-a-number-you-do-not-have>) · Explain the 300 RPS average and missing transaction data. |
| A popular key expires across the fleet. | [Redis](<SDE II Technical Interview Questions - Coverage Plan.md#redis-and-caching>) · Estimate concurrent misses and limit database work. |
| Autoscaling adds replicas and latency increases. | [Kubernetes](<SDE II Technical Interview Questions - Coverage Plan.md#docker-and-kubernetes>) · Calculate aggregate connection demand, including rollout surge. |
| What would you change before the next peak? | [HLD](<SDE II Technical Interview Questions - Coverage Plan.md#high-level-design>) · Identify the limiting dependency and demonstrate a representative load test. |
| Who agreed to defer a feature to do that work? | [Ownership](<SDE II Technical Interview Questions - Coverage Plan.md#ownership-under-pressure>) · Explain the risk, alternative, decision owner and follow-through. |
