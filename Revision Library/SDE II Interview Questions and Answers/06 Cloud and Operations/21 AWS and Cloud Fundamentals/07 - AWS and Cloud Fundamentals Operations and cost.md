# AWS and Cloud Fundamentals · Operations and cost

[AWS and Cloud Fundamentals interview index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

[Rank 15 · AWS-045](#aws-045) · [Rank 20 · AWS-046](#aws-046) · [Rank 31 · AWS-047](#aws-047) · [Rank 39 · AWS-048](#aws-048) · [Rank 46 · AWS-049](#aws-049) · [Rank 49 · AWS-050](#aws-050)

## AWS-045

Cloud spend doubled while successful orders stayed flat. Where would you start?

*Rank 15 · Operations and cost · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d compare matching billing periods and normalize by successful business outcomes. Use Cost Explorer to group by account, service, Region, usage type and activated allocation tags. Separate changes in usage from rates, credits and commitment coverage. Then correlate the largest delta with deployment history and verify savings against the same latency and recovery goals.

> [!example]- Reasoning and worked example
>
> Monthly spend rises from $12,000 to $24,000 while completed orders stay at 600,000. Cost rises from two to four cents per order. If NAT processing accounts for $7,000 of the $12,000 increase, inspect traffic paths before resizing the database. Identify the remaining $5,000 separately.

> [!question]- Interviewer follow-ups
>
> **What if requests increased but orders stayed flat?** Examine retries, polling and failed checkouts that consume resources without producing more successful outcomes.
>
> **How do you decide whether idle compute is waste?** Check failover headroom and startup requirements before removing it.
>
> **What would you verify after a change?** Comparable unit cost, error rate, tail latency and surviving capacity under failure.

> [!hint]- Quick revision
>
> Normalize by useful work, locate the largest spend delta and validate the service after tuning.
>
> **Search terms** · Cost Explorer unit economics NAT logging idle capacity
>
> [Reference](https://docs.aws.amazon.com/cost-management/latest/userguide/ce-what-is.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-011](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-011>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-046

When would you use CloudWatch, CloudTrail and distributed tracing to investigate an outage?

*Rank 20 · Operations and cost · Compare · Easy*

> [!success]- Interview answer
>
> I’d use CloudWatch metrics and logs to establish what changed and when. CloudTrail records supported account API activity such as who modified a policy or service. Distributed traces show how an application request spent its time across components. Start with the user symptom, align timestamps and connect the evidence with request IDs, resource identities and release versions.

> [!example]- Reasoning and worked example
>
> At 14:05 the checkout error rate rises. CloudWatch shows one target group returning errors. A trace reaches the order worker and fails on a storage operation. CloudTrail shows a task definition update at 14:03. Compare the runtime role and failed resource before blaming the release. The timing alone does not establish cause.

> [!question]- Interviewer follow-ups
>
> **Will CloudTrail show every S3 object read by default?** Object-level operations require applicable data-event logging. Check coverage before relying on absence.
>
> **Why not trace every request?** Volume and sensitive data require controlled sampling and redaction. Preserve representative failures.
>
> **What if application logs are missing?** Check log delivery, permissions, region and retention, then compare independent load balancer and service evidence.

> [!hint]- Quick revision
>
> Metrics locate impact, traces locate delay and audit records identify changes.
>
> **Search terms** · CloudWatch CloudTrail X-Ray tracing monitoring audit
>
> [Reference](https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-user-guide.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-018](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-018>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-047

What alarms would you create for a customer-facing checkout service on AWS?

*Rank 31 · Operations and cost · Design · Medium*

> [!success]- Interview answer
>
> I’d start with whether valid checkout attempts reach a durable outcome within the customer promise. Publish rates of accepted, failed and unresolved attempts plus completion latency. Pair those with load balancer errors, unhealthy targets, database waits and queue age for diagnosis. Page the owning team when rapid harm requires action and send slower capacity trends to a planned work queue.

> [!example]- Reasoning and worked example
>
> If 200 out of 10,000 valid submissions time out in five minutes, that is 2%. Compare with normal traffic and the agreed objective. A rise in unresolved payment attempts with healthy HTTP responses can still be urgent. Include the affected Region, recent release, dashboard and first safe mitigation in the alarm notification.

> [!question]- Interviewer follow-ups
>
> **Why not page on CPU above 80% alone?** High utilization can be expected and does not identify user impact by itself.
>
> **What if a quiet service produces no samples?** Define missing-data behavior per metric and use a heartbeat for a signal expected continuously.
>
> **How do you test the alarm?** Exercise a controlled failure, confirm notification routing and verify that recovery clears the alarm.

> [!hint]- Quick revision
>
> Page on actionable customer harm. Keep infrastructure metrics for context and prediction.
>
> **Search terms** · CloudWatch alarm checkout SLO missing data escalation
>
> [Reference](https://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/CloudWatch_Alarms.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-046](<07 - AWS and Cloud Fundamentals Operations and cost.md#aws-046>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-048

NAT gateway costs increased after moving workloads into private subnets. How would you reduce them?

*Rank 39 · Operations and cost · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d break NAT spend into gateway-hours, processed bytes and other transfer charges. Correlate the change with route tables, deployment times and destination traffic. For heavy same-Region S3 or DynamoDB traffic, evaluate gateway endpoints. For other AWS services, compare interface endpoint costs with the existing NAT path. Preserve the outbound route for required public destinations.

> [!example]- Reasoning and worked example
>
> Suppose daily NAT traffic is 8 TB and 75% is eligible S3 traffic. Moving those flows to a correctly associated gateway endpoint can remove about 6 TB per day from NAT processing. Around 2 TB still uses NAT. Verify the byte change and actual billing line items after rollout, including any cross-zone path.

> [!question]- Interviewer follow-ups
>
> **Can I assume a 75% total bill reduction?** No. Fixed gateway costs and other transfer and service charges remain.
>
> **Why not consolidate every workload behind one zonal gateway?** Cross-zone charges and a shared failure point may offset savings.
>
> **What if costs fail to drop?** Check the actual destination Region, subnet route table, endpoint associations and other byte-heavy traffic.

> [!hint]- Quick revision
>
> Attribute processed bytes, change eligible routes and remeasure total cost and availability.
>
> **Search terms** · NAT gateway cost S3 endpoint cross zone transfer
>
> [Reference](https://docs.aws.amazon.com/vpc/latest/userguide/nat-gateway-pricing.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-006](<01 - AWS and Cloud Fundamentals Networking and delivery.md#aws-006>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-049

How would you separate development and production accounts while keeping deployments repeatable?

*Rank 46 · Operations and cost · Design · Medium*

> [!success]- Interview answer
>
> I’d separate development and production into different accounts with explicit deployment roles and centralized audit visibility. AWS Organizations can apply guardrails through service control policies. They set limits on available permissions in member accounts but do not grant access. Deploy the same reviewed infrastructure definitions and immutable application artifact with environment-specific configuration and secrets.

> [!example]- Reasoning and worked example
>
> A pipeline builds one image and records its digest. Development deploys it with the development role. Promotion references the same digest through a separately trusted production role with a reviewed change plan. A development user should be unable to mutate the production stack directly. Check the target account and role before applying a change.

> [!question]- Interviewer follow-ups
>
> **Why not use resource names alone?** A prefix is a convention. Account boundaries reduce accidental cross-environment access when trust is configured correctly.
>
> **What if deployment is allowed by IAM but blocked by an SCP?** The role’s policy cannot override that restriction. Review the intended guardrail and deployment operation.
>
> **How would you detect configuration drift?** Compare deployed state with the approved definitions and investigate out-of-band API changes.

> [!hint]- Quick revision
>
> Separate accounts and authorities. Promote one artifact with reviewed environment configuration.
>
> **Search terms** · AWS Organizations SCP account isolation deployment role IaC
>
> [Reference](https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_policies_scps.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-022](<03 - AWS and Cloud Fundamentals Identity and security.md#aws-022>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-050

How would you prove a managed service is worth its extra cost for a small team?

*Rank 49 · Operations and cost · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d compare the managed service and the simplest self-operated alternative under the same availability, security, recovery and throughput requirements. Include service charges, staffing time, incident response, backups, upgrades, data transfer and migration effort. Validate important assumptions with a small representative trial and restore exercise before committing.

> [!example]- Reasoning and worked example
>
> Suppose a managed option costs $1,000 more per month but saves 20 engineering hours valued internally at $80 each. That releases $1,600 of engineering capacity, leaving a modeled $600 monthly advantage. With $6,000 migration effort, the simple break-even is ten months if assumptions hold. Released engineering time is not automatically a cash saving.

> [!question]- Interviewer follow-ups
>
> **What could reverse the choice?** Expensive transfer, missing extension support or a migration that exceeds the expected lifetime.
>
> **How do you compare reliability?** Test a representative failover and restore against the same customer-facing objectives on both designs.
>
> **How would you reduce switching risk?** Keep portable data exports and a tested recovery process for the critical records.

> [!hint]- Quick revision
>
> Compare equivalent outcomes and separate invoice savings from recovered engineering capacity.
>
> **Search terms** · managed service total cost ownership migration break even
>
> [Reference](https://docs.aws.amazon.com/wellarchitected/latest/framework/cost-optimization.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-045](<07 - AWS and Cloud Fundamentals Operations and cost.md#aws-045>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)
