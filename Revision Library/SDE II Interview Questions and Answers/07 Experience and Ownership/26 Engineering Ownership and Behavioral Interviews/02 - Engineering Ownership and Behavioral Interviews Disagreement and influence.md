# Engineering Ownership and Behavioral Interviews · Disagreement and influence

[Engineering Ownership and Behavioral Interviews interview index](<00 - Engineering Ownership and Behavioral Interviews Interview Index.md>)

[Rank 2 · OWN-010](#own-010) · [Rank 7 · OWN-011](#own-011) · [Rank 13 · OWN-012](#own-012) · [Rank 22 · OWN-013](#own-013) · [Rank 27 · OWN-014](#own-014) · [Rank 32 · OWN-015](#own-015) · [Rank 38 · OWN-016](#own-016) · [Rank 45 · OWN-017](#own-017)

## OWN-010

Describe a technical disagreement where the other engineer had a strong case.

*Rank 2 · Disagreement and influence · Explain · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I wanted to split notifications into a service so we could scale independently. A colleague argued that a new deployment and on-call surface would cost more than the current bursts justified. I proposed testing an isolated worker pool first. It met our latency target, so I implemented their option and recorded when to revisit the split.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Give the other side its strongest argument. State the shared criterion and how you supported the outcome.
>
> **Worked example** · We replayed the busiest observed interval with notifications slowed down. Checkout stayed within budget after isolating the pool. We kept shared deployment risk visible and scheduled a review if release contention grew.

> [!question]- Interviewer follow-ups
>
> **Who decided?** The service owner accepted our joint recommendation.
>
> **What did you give up?** We still needed coordinated deployments.
>
> **How did you credit the idea?** I named my colleague’s proposal in the decision note and asked them to review the experiment.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “I convinced everyone” with the criterion that changed the decision.
>
> **Private recall** · My view ___, strongest counterargument ___, deciding evidence ___, follow-through ___.
>
> **Search terms** · disagreement, technical judgment, collaboration
>
> [Reference](https://sre.google/sre-book/addressing-cascading-failures/) · [Behavioral story bank](<../../../Interview Preparation/01.01 - Interview Preparation - Behavioral Story Bank.md>)
>
> [Related question OWN-001](<01 - Engineering Ownership and Behavioral Interviews Initiative and judgment.md#own-001>) · [Return to ranked index](<00 - Engineering Ownership and Behavioral Interviews Interview Index.md>)

## OWN-011

Another team was blocking delivery. How did you get unstuck?

*Rank 7 · Disagreement and influence · Trace · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · We needed a partner API whose sandbox was late. I agreed on sample requests and error cases with their engineer and built against a stub. I shared the last date for live verification and asked both leads to reserve a test slot when that date was at risk. We found a timeout mismatch during the slot and fixed it before release.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Show parallel progress, the limit of simulation and a specific ask when escalation becomes necessary.
>
> **Worked example** · Our stub returned an immediate acknowledgement. The live sandbox delayed it beyond our timeout. We adjusted the flow to query status after uncertain responses and reran against the real dependency.

> [!question]- Interviewer follow-ups
>
> **Why escalate then?** Another day of delay would consume our only integration window.
>
> **What stayed blocked?** Real authentication and timing required their environment.
>
> **How did you preserve trust?** I described the missing capability and offered an engineer for the joint test.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “the other team made us late” with the dependency, mitigation and decision needed.
>
> **Private recall** · Dependency ___, parallel task ___, escalation point ___, live finding ___.
>
> **Search terms** · dependency, escalation, integration
>
> [Reference](https://docs.pact.io/getting_started/what_is_pact_good_for) · [Behavioral story bank](<../../../Interview Preparation/01.01 - Interview Preparation - Behavioral Story Bank.md>)
>
> [Related question OWN-010](<02 - Engineering Ownership and Behavioral Interviews Disagreement and influence.md#own-010>) · [Return to ranked index](<00 - Engineering Ownership and Behavioral Interviews Interview Index.md>)

## OWN-012

How did you influence a team you had no authority over?

*Rank 13 · Disagreement and influence · Explain · Hard*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I wanted partner teams to publish contract examples before changing events. They were concerned about maintaining another test suite. I offered a small fixture generator, integrated it with one volunteer team and demonstrated an incompatible change caught before release. A second team adopted it after seeing the example.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Explain why others would choose the change, what friction you removed and how you measured adoption.
>
> **Worked example** · A producer renamed a field consumed by billing. The fixture check failed during review. The producer kept the old field through migration. I documented the setup so another team could install it without my help.

> [!question]- Interviewer follow-ups
>
> **What authority did you have?** I owned the consumer and could offer tooling, but I could not mandate their pipeline.
>
> **Who maintains it?** My team owns the generator and producers own their examples.
>
> **What would make you stop?** Repeated false alarms without meaningful catches would prompt simplification.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “standardized the organization” with two voluntary adopters and one prevented incompatibility.
>
> **Private recall** · Resistance ___, offered help ___, voluntary adopter ___, evidence ___.
>
> **Search terms** · influence, adoption, contract tests
>
> [Reference](https://docs.pact.io/getting_started/what_is_pact_good_for) · [Behavioral story bank](<../../../Interview Preparation/01.01 - Interview Preparation - Behavioral Story Bank.md>)
>
> [Related question OWN-011](<02 - Engineering Ownership and Behavioral Interviews Disagreement and influence.md#own-011>) · [Return to ranked index](<00 - Engineering Ownership and Behavioral Interviews Interview Index.md>)

## OWN-013

When did evidence persuade you to abandon your own proposal?

*Rank 22 · Disagreement and influence · Trace · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · I advocated caching account eligibility to reduce repeated reads. A teammate asked what happened immediately after access was revoked. I built a two-session test and saw the old permission remain effective. I withdrew my proposal for that decision and moved caching to public metadata.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · State a prediction, the counterexample and what you did after your position became untenable.
>
> **Worked example** · Session A reads an allowed result. An administrator revokes access in session B. Session A still passes while the old entry lives. Our requirement was immediate denial on the next check, so even a shorter expiry left a gap.

> [!question]- Interviewer follow-ups
>
> **Why had you missed it?** I benchmarked stable reads and failed to test a state change.
>
> **Who did you inform?** I updated the design thread and credited the reviewer who proposed the test.
>
> **What did you keep?** The load harness and a safe cache for non-sensitive display metadata.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “optimized permissions” with a rejected design and the failure it exposed.
>
> **Private recall** · Prediction ___, counterexample ___, public correction ___, retained lesson ___.
>
> **Search terms** · changing position, evidence, cache
>
> [Reference](https://aws.amazon.com/builders-library/caching-challenges-and-strategies/) · [Behavioral story bank](<../../../Interview Preparation/01.01 - Interview Preparation - Behavioral Story Bank.md>)
>
> [Related question OWN-010](<02 - Engineering Ownership and Behavioral Interviews Disagreement and influence.md#own-010>) · [Return to ranked index](<00 - Engineering Ownership and Behavioral Interviews Interview Index.md>)

## OWN-014

How did you resolve repeated friction with a teammate?

*Rank 27 · Disagreement and influence · Explain · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · A teammate and I kept reopening each other’s changes. I asked for a private conversation and learned they were optimizing consistency while I was protecting small release windows. We agreed to separate blocking issues from follow-up suggestions and bring design questions forward.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Describe both legitimate interests, your contribution to friction and a working agreement you later tested.
>
> **Worked example** · I had treated every suggestion as mandatory and pushed back in long threads. On the next change we labeled a missing access check blocking and moved an unrelated rename to a follow-up. Both decisions were visible to the author.

> [!question]- Interviewer follow-ups
>
> **What if the label was disputed?** We used the user risk and team standard to decide together.
>
> **Did you apologize?** I acknowledged that my public replies had made clarification harder.
>
> **How did you know it helped?** In our next retrospective both of us could name a review resolved without reopening scope.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “fixed a difficult colleague” with the agreement and my changed behavior.
>
> **Private recall** · My contribution ___, their concern ___, joint rule ___, later evidence ___.
>
> **Search terms** · conflict, working agreement, feedback
>
> [Reference](https://google.github.io/eng-practices/review/reviewer/looking-for.html) · [Behavioral story bank](<../../../Interview Preparation/01.01 - Interview Preparation - Behavioral Story Bank.md>)
>
> [Related question OWN-037](<05 - Engineering Ownership and Behavioral Interviews Feedback and growth.md#own-037>) · [Return to ranked index](<00 - Engineering Ownership and Behavioral Interviews Interview Index.md>)

## OWN-015

How did you get two teams to agree on a shared interface?

*Rank 32 · Disagreement and influence · Design · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · Inventory used zero to mean unavailable while checkout needed to distinguish sold out from unknown. I brought both teams together around three example orders. We agreed on explicit availability states and added provider and consumer tests before changing the response.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Expose the conflicting definitions, let both sides explain user consequences and turn agreement into a durable check.
>
> **Worked example** · A missing warehouse reply previously displayed sold out. The new unknown state offered a retry while confirmed zero inventory stayed unavailable. We tested old clients during the transition and retained their conservative behavior.

> [!question]- Interviewer follow-ups
>
> **Who owned the definition?** Inventory owned supply semantics and checkout owned customer messaging.
>
> **Why not decide by majority?** Each team controlled a different part of the promise. A joint example exposed the actual risk.
>
> **What sustained agreement?** Both teams ran the fixtures when changing the contract.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “aligned stakeholders” with the disputed value and resulting behavior.
>
> **Private recall** · Ambiguous value ___, stakeholder views ___, agreed cases ___, enforcement ___.
>
> **Search terms** · shared API, negotiation, contract
>
> [Reference](https://docs.pact.io/getting_started/what_is_pact_good_for) · [Behavioral story bank](<../../../Interview Preparation/01.01 - Interview Preparation - Behavioral Story Bank.md>)
>
> [Related question OWN-011](<02 - Engineering Ownership and Behavioral Interviews Disagreement and influence.md#own-011>) · [Return to ranked index](<00 - Engineering Ownership and Behavioral Interviews Interview Index.md>)

## OWN-016

When did you escalate a disagreement and how did you preserve the relationship?

*Rank 38 · Disagreement and influence · Choose · Hard*

> [!success]- Interview answer · first response
>
> **Fictional answer** · A partner wanted to remove an old API before our monthly client had migrated. After two discussions we agreed on the facts but disagreed about who could accept the outage risk. I proposed a joint escalation to the service owners with options, costs and a decision deadline.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Explain why peers could no longer decide, avoid surprising the other party and preserve cooperation after escalation.
>
> **Worked example** · We offered a one-cycle extension or a temporary adapter. The owners chose the extension and we committed to a witnessed monthly run before retirement. I sent the shared decision record and booked that run with the partner.

> [!question]- Interviewer follow-ups
>
> **Why escalate then?** The retirement notice was due the following day and neither engineer owned the customer commitment.
>
> **How did you represent their concern?** I included the maintenance cost of keeping both versions active.
>
> **How did you repair trust?** We co-authored the retirement checklist and I reported migration progress directly.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “went over their head” with the authority gap and joint decision request.
>
> **Private recall** · Unresolved risk ___, authority needed ___, options ___, joint follow-through ___.
>
> **Search terms** · escalation, disagreement, collaboration
>
> [Reference](https://martinfowler.com/bliki/ParallelChange.html) · [Behavioral story bank](<../../../Interview Preparation/01.01 - Interview Preparation - Behavioral Story Bank.md>)
>
> [Related question OWN-011](<02 - Engineering Ownership and Behavioral Interviews Disagreement and influence.md#own-011>) · [Return to ranked index](<00 - Engineering Ownership and Behavioral Interviews Interview Index.md>)

## OWN-017

How did you get alignment across teams working in different time zones?

*Rank 45 · Disagreement and influence · Explain · Medium*

> [!success]- Interview answer · first response
>
> **Fictional answer** · Our producer and consumer teams had little meeting overlap. I circulated a short decision note with example events, open questions, named reviewers and a deadline spanning both working days. I reserved the shared half-hour for unresolved compatibility risks and recorded explicit approval afterward.

> [!example]- Reasoning and worked example
>
> **Interviewer check and answer structure** · Show how asynchronous work preserved participation, ownership and a clear end to the decision.
>
> **Worked example** · One team annotated an example while the other was offline. The second team added an old-reader failure. We used the overlap to choose a versioned response, then both owners confirmed the fixtures before rollout.

> [!question]- Interviewer follow-ups
>
> **What if someone never replied?** I contacted the designated backup. Silence did not count as approval.
>
> **How did you avoid stale copies?** We kept one decision record with links from the team channels.
>
> **What improved later?** We reused the fixture review before the next version change and needed no live meeting.

> [!hint]- Quick revision
>
> **Overclaim to correct** · Replace “everyone aligned” with the recorded decision, approvers and compatibility example.
>
> **Private recall** · Decision ___, review window ___, unresolved issue ___, signoff ___.
>
> **Search terms** · async collaboration, alignment, decision record
>
> [Reference](https://docs.pact.io/getting_started/what_is_pact_good_for) · [Behavioral story bank](<../../../Interview Preparation/01.01 - Interview Preparation - Behavioral Story Bank.md>)
>
> [Related question OWN-015](<02 - Engineering Ownership and Behavioral Interviews Disagreement and influence.md#own-015>) · [Return to ranked index](<00 - Engineering Ownership and Behavioral Interviews Interview Index.md>)
