# AWS and Cloud Fundamentals · Resilience and recovery

[AWS and Cloud Fundamentals interview index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

[Rank 6 · AWS-038](#aws-038) · [Rank 14 · AWS-039](#aws-039) · [Rank 25 · AWS-040](#aws-040) · [Rank 30 · AWS-041](#aws-041) · [Rank 40 · AWS-042](#aws-042) · [Rank 47 · AWS-043](#aws-043) · [Rank 50 · AWS-044](#aws-044)

## AWS-038

How do RDS Multi-AZ, read replicas and backups solve different problems?

*Rank 6 · Resilience and recovery · Compare · Medium*

> [!success]- Interview answer
>
> I’d separate availability, read scaling and historical recovery. In a conventional RDS Multi-AZ DB instance deployment, AWS maintains a synchronous standby for failover that does not serve application reads. A Multi-AZ DB cluster has readable standby instances. A typical read replica uses asynchronous replication and can lag. Backups and transaction logs support restoring an earlier state within the recovery window.

> [!example]- Reasoning and worked example
>
> A host failure can trigger failover to a healthy standby. A reporting query can move to a replica if seconds of lag are acceptable. A mistaken DELETE committed at noon can propagate to both. Restore a separate database just before noon, identify the lost rows and reconcile valid changes that happened afterward.

> [!question]- Interviewer follow-ups
>
> **Can the application keep every connection during failover?** Expect broken connections. Reconnect using the database endpoint and handle ambiguous writes.
>
> **Why not use a replica for every read?** A user may need to see a just-committed change immediately.
>
> **What proves the backup meets the target?** A timed restore with checks of application behavior and data completeness.

> [!hint]- Quick revision
>
> Fail over for infrastructure loss, scale reads separately and restore history for bad writes.
>
> **Search terms** · RDS Multi-AZ standby read replica PITR recovery
>
> [Reference](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-024](<04 - AWS and Cloud Fundamentals Storage and databases.md#aws-024>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-039

What is the difference between a Region, an Availability Zone and an edge location?

*Rank 14 · Resilience and recovery · Explain · Easy*

> [!success]- Interview answer
>
> A Region is a geographic deployment area containing multiple Availability Zones. Each zone is an independent failure boundary made of one or more data centers with low-latency regional links. Edge locations bring functions such as cached content delivery closer to users. I would choose a Region for residency, latency and service availability, then spread critical resources across zones.

> [!example]- Reasoning and worked example
>
> An API in two zones can survive one zone failing if remaining compute, storage and networking can carry the load. A CloudFront edge may continue serving cached assets, but it cannot complete a new order when the entire regional write path is unavailable. That needs an explicit regional recovery design.

> [!question]- Interviewer follow-ups
>
> **Does two-zone placement prove resilience?** No. A single dependency or insufficient surviving capacity can still take the service down.
>
> **Does multi-region automatically eliminate data loss?** The acknowledgement and replication policy determine what survives.
>
> **Is an edge location a third application zone?** It serves supported edge functions and does not replace a full regional application deployment.

> [!hint]- Quick revision
>
> Separate geographic choice, zonal failure isolation and edge delivery.
>
> **Search terms** · Region Availability Zone edge location blast radius
>
> [Reference](https://docs.aws.amazon.com/global-infrastructure/latest/regions/aws-regions-availability-zones.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-038](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-038>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-040

An operator deleted production rows. How would you restore the missing data safely?

*Rank 25 · Resilience and recovery · Design · Hard*

> [!success]- Interview answer
>
> I’d stop the destructive operation and preserve the incident timeline. Identify the affected records and the latest safe time before the deletion within the available recovery window. Restore a separate RDS instance, validate the data there and compare it with the current production state. Repair the smallest consistent set of records with an audited, repeatable procedure.

> [!example]- Reasoning and worked example
>
> Orders were deleted at 10:04, but new purchases continued until 10:20. A wholesale swap to a 10:03 restore would discard valid later work. Compare restored orders and dependent lines by stable ID, exclude legitimate later removals, validate totals and apply conditional repairs. Reconcile downstream events so restored rows do not trigger duplicate shipments.

> [!question]- Interviewer follow-ups
>
> **Why not fail over to the standby?** The unwanted transaction can be replicated just like any valid update.
>
> **What if the desired time predates retained recovery data?** Check independent snapshots, exports or authoritative event history and document any unrecoverable gap.
>
> **How would you demonstrate recovery?** Verify affected customer workflows, counts, relationships and money totals and measure total elapsed restoration time.

> [!hint]- Quick revision
>
> Recover in isolation, compare with current truth and protect valid later writes.
>
> **Search terms** · RDS point in time recovery deletion restore reconciliation
>
> **After your attempt** · [Walk through recovering corrupted receipts](<../../../SQL and PostgreSQL Engineering/03 Scaling and Recovery/03.08 - SQL and PostgreSQL Engineering - Recovering Corrupted Receipts.md>)
>
> [Reference](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/USER_PIT.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-038](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-038>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-041

Your API spans two zones but fails when one disappears. What was missing?

*Rank 30 · Resilience and recovery · Diagnose · Hard*

> [!success]- Interview answer
>
> Multi-zone placement protects only what is duplicated and usable after a failure. I’d test surviving capacity across compute, egress, address space, database connections, queues and dependencies. Check where healthy targets are actually running. I want the critical path to tolerate the promised failure without depending on immediate successful provisioning in the middle of an outage.

> [!example]- Reasoning and worked example
>
> Two zones each run four tasks at 100 safe requests per second per task. Demand is 600. Normal capacity is 800, but losing one zone leaves 400, a deficit of 200 per second. Six ready tasks per zone are the mathematical minimum for that peak, with no safety margin. Check that both zones also have a working egress path.

> [!question]- Interviewer follow-ups
>
> **Could a healthy target still be unusable?** A shallow health check may miss loss of a critical dependency.
>
> **What if every private route uses one zonal NAT gateway?** Its zone can become a shared egress failure point. Use a resilient routing design and verify actual paths.
>
> **What if spare capacity is too expensive?** Define a degraded mode that preserves critical actions and intentionally sheds optional work.

> [!hint]- Quick revision
>
> Calculate capacity after failure and trace dependencies beyond the load balancer.
>
> **Search terms** · Availability Zone static stability failure capacity NAT redundancy
>
> [Reference](https://docs.aws.amazon.com/wellarchitected/latest/reliability-pillar/rel_withstand_component_failures_static_stability.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-011](<02 - AWS and Cloud Fundamentals Compute and scaling.md#aws-011>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-042

How do RTO and RPO change your choice of backup, pilot light, warm standby or active-active?

*Rank 40 · Resilience and recovery · Design · Hard*

> [!success]- Interview answer
>
> Recovery time objective is the maximum tolerable interruption. Recovery point objective is how far back the recovered data may be. Backup and restore minimizes continuously running infrastructure but rebuilds more during an incident. Pilot light keeps essential state and core components ready. Warm standby runs a smaller working stack. Active-active serves in multiple locations and demands a deliberate conflict and ownership model.

> [!example]- Reasoning and worked example
>
> Assume a 30-minute recovery target with no more than five minutes of lost data. A backup restore measured at 90 minutes fails the time target. A warm standby drill taking 18 minutes with two minutes of measured lag meets both in that drill. Test peak scaling, routing and old-writer fencing before accepting it as the ongoing design.

> [!question]- Interviewer follow-ups
>
> **Does active-active guarantee zero data loss?** No. Acknowledgement and replication rules decide whether a write survives.
>
> **Why retain backups with a warm standby?** Logical corruption or an accidental deletion can replicate.
>
> **How do you choose between pilot light and warm standby?** Measure provisioning time, service dependencies and time to usable capacity against the budget.

> [!hint]- Quick revision
>
> Choose from demonstrated restoration time and data loss, then compare ongoing cost.
>
> **Search terms** · AWS disaster recovery RPO RTO pilot light warm standby active active
>
> [Reference](https://docs.aws.amazon.com/whitepapers/latest/disaster-recovery-workloads-on-aws/disaster-recovery-options-in-the-cloud.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-040](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-040>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-043

What happens to a running application during an RDS failover, and how should it reconnect?

*Rank 47 · Resilience and recovery · Trace · Hard*

> [!success]- Interview answer
>
> In a conventional Multi-AZ DB instance failover, RDS redirects the database endpoint toward the replacement primary. Existing connections may break and clients may keep obsolete DNS answers or dead sockets. Use the documented endpoint, configure appropriate DNS caching, evict failed connections and retry connection establishment with bounded jitter. Treat a lost commit response as an unknown outcome.

> [!example]- Reasoning and worked example
>
> The client sends COMMIT for order A7 and the connection drops. Once a fresh connection reaches the writer, look up A7 by its unique request identity. If recorded, return that order. Otherwise resume through an idempotent transaction under the same identity, with clear handling for unresolved state. A blind replay with a new ID can place two orders.

> [!question]- Interviewer follow-ups
>
> **Why not hard-code the current IP?** It can change during replacement and bypass endpoint redirection.
>
> **What if all application instances reconnect together?** Limit pool refill concurrency and add jitter to protect the recovering primary.
>
> **What would a failover drill measure?** Time to first successful business transaction, error volume, pool recovery and unresolved writes.

> [!hint]- Quick revision
>
> Reconnect to the endpoint, discard stale sockets and resolve uncertain commits before replay.
>
> **Search terms** · RDS Multi-AZ failover DNS JVM connection pool unknown commit
>
> [Reference](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/Concepts.MultiAZ.Failover.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-038](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-038>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)

## AWS-044

Design an AWS order service that remains safe through a zone outage and a delayed payment callback.

*Rank 50 · Resilience and recovery · Design · Hard*

> [!success]- Interview answer
>
> I’d put an internet-facing ALB across zones in front of private ECS tasks. Workload roles authorize only the necessary data and messaging operations. A Multi-AZ relational database owns orders, payment attempts and durable dispatch intent. Queue workers contact the provider through resilient egress using stable attempt IDs. Verify callbacks and apply a guarded transition that creates one fulfillment intent. Expose pending when payment is uncertain.

> [!example]- Reasoning and worked example
>
> ~~~text
> Client → ALB → private ECS tasks A and B → Multi-AZ RDS
> RDS outbox → relay → SQS → worker → payment provider
> Provider → verified callback → conditional order transition
> ~~~
>
> A task in zone A submits P7, then the zone fails before the provider replies. A task in B reads the durable attempt and checks provider status. A delayed verified callback and a polling worker may both see success. The first valid transition records the capture. Create a unique fulfillment intent only after verifying that inventory is allocated to the order. If the hold expired and allocation fails, record one compensation intent for that capture. Exercise both paths during a controlled failure drill.

> [!question]- Interviewer follow-ups
>
> **What would you simplify for a small team?** Keep checkout and reconciliation in one codebase with a worker and a durable outbox. Add workflow infrastructure only when coordination warrants it.
>
> **How do you know zone B can cope?** Test surviving target capacity, egress, database reconnection, queue age and provider limits under peak traffic.
>
> **What tells you the system recovered?** Orders reach known outcomes, no duplicate captures or shipments appear and unresolved payment age returns to its target.

> [!hint]- Quick revision
>
> Design a surviving request path, a durable business identity and one owner for every irreversible effect.
>
> **Search terms** · AWS architecture multi AZ ECS ALB RDS SQS outbox reconciliation
>
> [Reference](https://docs.aws.amazon.com/prescriptive-guidance/latest/cloud-design-patterns/transactional-outbox.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question AWS-043](<06 - AWS and Cloud Fundamentals Resilience and recovery.md#aws-043>) · [Return to ranked index](<00 - AWS and Cloud Fundamentals Interview Index.md>)
