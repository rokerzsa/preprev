# Hiring manager interview

[Start here](<../00.00 - Start Here.md>) · [Round index](<../00.03 - Interview Round Index.md>)

For a past event, give your actual role and evidence. For a hypothetical, state assumptions and decision rights. These fictional examples alternate between both styles. Follow the linked ID when the manager wants a deeper technical or behavioral answer.

## 1 · Friday’s launch can duplicate orders on retry. What would you do?

> [!success]- Answer guidance and fictional response
>
> Name the harm, decision owner and smallest safe release.
>
> “I’d reproduce a lost response, check whether existing orders are exposed and recommend disabling the affected operation. I’d ask the release owner to ship independent changes and require a concurrent retry test before enabling orders.”

> [!question]- Product insists on launching. What now?
>
> “I’d show the reproduction and quantify the exposed workflow. If we still disagree, I’d take the options to the accountable release owner and give support a next update time.”
>
> Rehearse next · [OWN-031](<../07 Experience and Ownership/26 Engineering Ownership and Behavioral Interviews/04 - Engineering Ownership and Behavioral Interviews Delivery and quality.md#own-031>) and [PROJECT-026](<../07 Experience and Ownership/25 Project Deep Dive and Resume Defence/04 - Project Deep Dive and Resume Defence Correctness and recovery.md#project-026>)

## 2 · What shows you are ready for SDE II scope?

> [!success]- Answer guidance and fictional response
>
> Give one independently owned decision and one limit to your authority.
>
> “I owned the compatibility plan for two API clients, ran the pilot and stopped expansion when an older reader failed. The service owner approved retirement. My next step is coordinating the same work across product groups.”

> [!question]- What would your lead still review?
>
> “I’d ask for review of irreversible data changes and external commitments, while owning the test plan and progress reporting.”
>
> Rehearse next · [OWN-043](<../07 Experience and Ownership/26 Engineering Ownership and Behavioral Interviews/05 - Engineering Ownership and Behavioral Interviews Feedback and growth.md#own-043>) and [PROJECT-044](<../07 Experience and Ownership/25 Project Deep Dive and Resume Defence/06 - Project Deep Dive and Resume Defence Resume evidence.md#project-044>)

## 3 · Your dependency is two weeks late. What do you tell me today?

> [!success]- Answer guidance and fictional response
>
> Give the decision needed, useful work that can continue and a date to reassess.
>
> “I’d show which milestone depends on live access and which cases we can verify with fixtures. I’d ask you to secure a shared test window or approve moving that integration out of the pilot.”

> [!question]- Can you still commit to the original date?
>
> “Only for the reduced scope, assuming the independent tests pass. I would publish the new dependency checkpoint today.”
>
> Rehearse next · [OWN-011](<../07 Experience and Ownership/26 Engineering Ownership and Behavioral Interviews/02 - Engineering Ownership and Behavioral Interviews Disagreement and influence.md#own-011>) and [OWN-027](<../07 Experience and Ownership/26 Engineering Ownership and Behavioral Interviews/04 - Engineering Ownership and Behavioral Interviews Delivery and quality.md#own-027>)

## 4 · How do you raise the engineering standard outside your own code?

> [!success]- Answer guidance and fictional response
>
> Show a change someone adopted voluntarily and the burden it imposed.
>
> “I piloted consumer examples with one producer team and maintained the fixture generator. A second team adopted it after seeing a breaking rename caught during review. We removed noisy cases with no useful signal.”

> [!question]- How would you handle a team declining it?
>
> “I’d ask what existing safeguards they have and test the risky case against those before proposing more work.”
>
> Rehearse next · [OWN-012](<../07 Experience and Ownership/26 Engineering Ownership and Behavioral Interviews/02 - Engineering Ownership and Behavioral Interviews Disagreement and influence.md#own-012>) and [OWN-039](<../07 Experience and Ownership/26 Engineering Ownership and Behavioral Interviews/05 - Engineering Ownership and Behavioral Interviews Feedback and growth.md#own-039>)

## 5 · How would you evaluate an engineer who delivers quickly but causes repeated regressions?

> [!success]- Answer guidance and fictional response
>
> Use observed impact and a private conversation. Keep responsibility for formal performance decisions clear.
>
> “As a peer I’d bring two regressions to a private discussion, ask where the process failed and offer to pair on a targeted regression test. I’d ask our lead for help if the same risk persisted.”

> [!question]- What if your review missed both?
>
> “I would own that gap, explain what my checks missed and include my next review in the improvement plan.”
>
> Rehearse next · [OWN-024](<../07 Experience and Ownership/26 Engineering Ownership and Behavioral Interviews/03 - Engineering Ownership and Behavioral Interviews Accountability and incidents.md#own-024>) and [OWN-037](<../07 Experience and Ownership/26 Engineering Ownership and Behavioral Interviews/05 - Engineering Ownership and Behavioral Interviews Feedback and growth.md#own-037>)

## 6 · A dashboard is green again. Can we close the incident?

> [!success]- Answer guidance and fictional response
>
> Separate service recovery, affected work and prevention.
>
> “I’d check that new checkouts complete, identify uncertain orders from the failed window and assign reconciliation with a deadline. I’d ask the incident lead to distinguish restored service from outstanding customer remediation.”

> [!question]- Who keeps the customer informed?
>
> “The communications owner updates support using verified counts. I’d supply the remaining uncertain orders and the next review time.”
>
> Rehearse next · [PROD-001](<../06 Cloud and Operations/24 Production Engineering and Troubleshooting/01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-001>) and [OWN-023](<../07 Experience and Ownership/26 Engineering Ownership and Behavioral Interviews/03 - Engineering Ownership and Behavioral Interviews Accountability and incidents.md#own-023>)

## 7 · Why should I believe your performance claim?

> [!success]- Answer guidance and fictional response
>
> Reconstruct both endpoints and isolate attribution.
>
> “In staging all 200 submissions received an ID within two seconds. The previous gateway timed out on 36. To claim users got their exports faster, I’d compare time from submission to a usable download on equivalent reports and account for failures in both runs.”

> [!question]- How would you prove business value?
>
> “Track successful retrieval by eligible account, duplicate submissions and unresolved requests over comparable periods.”
>
> Rehearse next · [PROJECT-009](<../07 Experience and Ownership/25 Project Deep Dive and Resume Defence/02 - Project Deep Dive and Resume Defence Measurement and impact.md#project-009>) and [PROJECT-013](<../07 Experience and Ownership/25 Project Deep Dive and Resume Defence/02 - Project Deep Dive and Resume Defence Measurement and impact.md#project-013>)

## 8 · What would your first ninety days look like here?

> [!success]- Answer guidance and fictional response
>
> Frame this as a proposal that depends on the team’s actual priorities.
>
> “I’d first trace a customer journey with an operator and ship a small reviewed fix. Then I’d own a bounded improvement with a rollback plan. By the third month I’d ask a teammate to operate it from my guide and use their feedback to close gaps.”

> [!question]- What would you ask me first?
>
> “Which outcome is most urgent, who owns the service today and what evidence would make you comfortable handing me that responsibility?”
>
> Rehearse next · [PROJECT-039](<../07 Experience and Ownership/25 Project Deep Dive and Resume Defence/05 - Project Deep Dive and Resume Defence Delivery and operations.md#project-039>) and [OWN-036](<../07 Experience and Ownership/26 Engineering Ownership and Behavioral Interviews/05 - Engineering Ownership and Behavioral Interviews Feedback and growth.md#own-036>)

[Recruiter round](<01 - HR and Recruiter.md>) · [Prepare an ownership story](<../10 Preparation Templates/02 - Engineering Story Bank.md>)
