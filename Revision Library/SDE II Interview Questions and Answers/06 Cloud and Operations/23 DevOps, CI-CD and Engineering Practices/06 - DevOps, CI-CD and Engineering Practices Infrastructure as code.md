# DevOps, CI-CD and Engineering Practices · Infrastructure as code

[DevOps, CI-CD and Engineering Practices interview index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

[Rank 14 · DEVOPS-038](#devops-038) · [Rank 19 · DEVOPS-039](#devops-039) · [Rank 27 · DEVOPS-040](#devops-040) · [Rank 33 · DEVOPS-041](#devops-041) · [Rank 38 · DEVOPS-042](#devops-042) · [Rank 45 · DEVOPS-043](#devops-043)

## DEVOPS-038

How do Terraform, CloudFormation and AWS CDK differ? Which would you choose for a new AWS service?

*Rank 14 · Infrastructure as code · Compare · Medium*

> [!success]- Interview answer
>
> Terraform uses provider integrations and state to plan changes against managed resources. CloudFormation manages AWS stacks from templates and offers change sets. AWS CDK lets me express infrastructure with programming-language constructs and synthesize CloudFormation templates for the usual AWS deployment path. I’d choose based on the existing ownership model, platform scope, review process and team skills.

> [!example]- Reasoning and worked example
>
> For an AWS-only Java team already operating CloudFormation stacks, CDK can package a standard queue, alarm and access policy behind a tested construct. For shared multi-provider infrastructure with an established Terraform backend and review process, Terraform may be simpler operationally. I would avoid giving two tools control over the same queue.

> [!question]- Interviewer follow-ups
>
> **Is CDK a separate provisioning engine in this design?** It synthesizes the template and CloudFormation performs stack operations.
>
> **What should reviewers read?** Source changes plus the effective infrastructure diff, identity changes and any resource replacements.
>
> **Does infrastructure as code eliminate manual drift?** No. Access control, detection and reconciliation still matter.

> [!hint]- Quick revision
>
> Distinguish authoring language, change engine and resource ownership.
>
> **Search terms** · Terraform CloudFormation CDK IaC stack state diff
>
> [Reference](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-001](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-001>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-039

Terraform proposes replacing a live database. What do you inspect before proceeding?

*Rank 19 · Infrastructure as code · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d stop that apply and identify the exact resource address and attribute requiring replacement. Confirm account, workspace, variable inputs, provider version and state mapping. Compare current infrastructure with the last approved configuration and check for manual drift or a refactor that changed the resource address. Decide whether the change can be expressed without replacing data-bearing infrastructure.

> [!example]- Reasoning and worked example
>
> A module rename makes the existing production database look removed and a differently addressed one look new. If it is the same resource and the tool supports the move, record an explicit address migration and review a fresh plan. If replacement is genuinely required, prepare a separately verified migration with restore, synchronization, cutover and fallback criteria.

> [!question]- Interviewer follow-ups
>
> **Does create-before-destroy guarantee data migration?** No. Creating another database does not copy live records or redirect clients safely.
>
> **What evidence would allow a planned replacement?** A tested backup restore, current replication or migration evidence, approved downtime and a rehearsed recovery plan.
>
> **Why regenerate the plan?** The old plan may reflect stale inputs or state. Review the actual candidate to be applied.

> [!hint]- Quick revision
>
> Treat replacement as a data migration until the identity and change cause are understood.
>
> **Search terms** · Terraform plan replacement state moved block drift database
>
> [Reference](https://developer.hashicorp.com/terraform/cli/commands/plan) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-038](<06 - DevOps, CI-CD and Engineering Practices Infrastructure as code.md#devops-038>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-040

Why does Terraform need state, and how do you prevent two engineers from applying competing changes?

*Rank 27 · Infrastructure as code · Explain · Medium*

> [!success]- Interview answer
>
> Terraform state connects resource addresses in configuration to remote objects and records information needed to plan changes. I’d store shared state in a protected, versioned backend with locking support enabled. Serialize applies for the same scope and require fresh review when a previous plan is stale. Restrict state access because values can contain sensitive data.

> [!example]- Reasoning and worked example
>
> Two engineers plan changes against the same state version. The first apply updates the database settings and state. The second must re-evaluate its saved plan against the updated state. A lock guards supported state operations, but it does not stop someone editing the remote database directly through another tool.

> [!question]- Interviewer follow-ups
>
> **What if a lock looks abandoned?** Verify no operation is active and identify the lock owner before following the backend recovery procedure.
>
> **Does state locking remove the need for pipeline coordination?** No. Separate state files can target overlapping resources and approvals can become stale.
>
> **Why keep smaller state boundaries?** They can reduce unrelated contention and impact when ownership is clear. Too many boundaries complicate dependencies.

> [!hint]- Quick revision
>
> State maps identity. Locks serialize supported writers. Recheck stale intent and external drift.
>
> **Search terms** · Terraform state backend locking concurrency plan drift
>
> [Reference](https://developer.hashicorp.com/terraform/language/state/locking) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-039](<06 - DevOps, CI-CD and Engineering Practices Infrastructure as code.md#devops-039>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-041

What does a CloudFormation change set tell you, and what can still fail during execution?

*Rank 33 · Infrastructure as code · Trace · Medium*

> [!success]- Interview answer
>
> A CloudFormation change set previews proposed stack changes for a specific template and parameters. I’d inspect additions, modifications, removals and possible replacements, including dependent resources and permissions. Execution can still fail because of quotas, permissions, conflicting names, service constraints or changed conditions. I’d verify recovery before approving changes to stateful resources.

> [!example]- Reasoning and worked example
>
> A small CDK edit changes a logical ID and the change set shows a database addition and deletion. Compare synthesized templates and resource identities before assuming an in-place update. If deletion would detach or remove production data, stop and redesign the migration. A successful preview cannot establish that clients will reconnect to the correct database.

> [!question]- Interviewer follow-ups
>
> **What if replacement is conditional?** Identify the unresolved property dependencies and plan for the higher-impact outcome until verified.
>
> **Does stack rollback undo every side effect?** External actions and data mutations may survive. Verify actual state and recovery options.
>
> **What evidence would you keep?** The template, parameters or safe references, target account and Region, reviewed changes and final stack events.

> [!hint]- Quick revision
>
> Review resource identity and replacement risk. A change set is a prediction with execution dependencies.
>
> **Search terms** · CloudFormation change set stack replacement rollback CDK
>
> [Reference](https://docs.aws.amazon.com/AWSCloudFormation/latest/UserGuide/using-cfn-updating-stacks-changesets.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-039](<06 - DevOps, CI-CD and Engineering Practices Infrastructure as code.md#devops-039>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-042

Someone edited a production resource manually. How do you reconcile infrastructure drift safely?

*Rank 38 · Infrastructure as code · Design · Hard*

> [!success]- Interview answer
>
> I’d capture the live change, intended configuration, owner, time and reason before reconciling. Determine whether it was an emergency repair, a temporary exception or an accidental deviation. If it is required, encode it in the managed configuration and review the plan. Otherwise restore the approved setting through a controlled change and verify the service afterward.

> [!example]- Reasoning and worked example
>
> During an incident an operator raises a queue worker limit from 10 to 30. The next Terraform plan proposes returning to 10. Check current backlog and downstream capacity first. If 30 is necessary, update the reviewed configuration. If temporary, reduce in steps and monitor queue age. An automatic revert at peak could recreate the incident.

> [!question]- Interviewer follow-ups
>
> **Does refreshing state permanently adopt the new value?** Configuration still declares the desired setting. A future normal plan can propose changing it back.
>
> **When is ignoring changes reasonable?** Only for a clearly delegated attribute owned by another controller, with explicit monitoring and boundaries.
>
> **How do you prevent repeated drift?** Restrict manual changes, record emergency interventions and require timely reconciliation to managed intent.

> [!hint]- Quick revision
>
> Understand the reason for drift before applying a plan that removes it.
>
> **Search terms** · Terraform drift refresh configuration emergency change reconcile
>
> [Reference](https://developer.hashicorp.com/terraform/tutorials/state/resource-drift) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-039](<06 - DevOps, CI-CD and Engineering Practices Infrastructure as code.md#devops-039>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-043

How do you test and promote a CDK infrastructure change across accounts?

*Rank 45 · Infrastructure as code · Design · Hard*

> [!success]- Interview answer
>
> I’d test important synthesized resource properties, then review the target-specific template and effective infrastructure diff. Verify account, Region, context lookups, asset versions, bootstrap prerequisites and deployment roles. Promote reviewed source and controlled inputs, inspect differences that legitimately vary across accounts and confirm the deployed service works after the change.

> [!example]- Reasoning and worked example
>
> A CDK construct creates a processing queue, a dead-letter queue and a worker role. Assert the redrive relationship and minimum required actions. Staging and production use different resource identifiers, so review the production change set for unexpected replacement or broader permissions. After promotion, verify a controlled message can be processed and observed in the intended account.

> [!question]- Interviewer follow-ups
>
> **Are snapshot tests sufficient?** A regenerated snapshot can hide an incorrect change. Keep focused assertions for invariants reviewers care about.
>
> **Why could the same code synthesize different templates?** Account context, Region, environment values or looked-up resources can differ.
>
> **What if a construct rename replaces a stateful resource?** Inspect logical IDs and prepare a safe migration or retain the intended identity before deployment.

> [!hint]- Quick revision
>
> Verify synthesized intent, target-specific changes and the live outcome independently.
>
> **Search terms** · AWS CDK assertions synth diff CloudFormation cross account
>
> [Reference](https://docs.aws.amazon.com/cdk/v2/guide/testing.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-041](<06 - DevOps, CI-CD and Engineering Practices Infrastructure as code.md#devops-041>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)
