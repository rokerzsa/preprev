# More replicas make checkout slower

[All incident simulations](<00 - Incident Simulation Index.md>)

## Opening alert

11:30 UTC. Checkout latency climbs after a scale-out. The API nodes have low CPU.

State the blast radius you can confirm, the harm you would contain immediately and your first check. How would you distinguish an application queue from a downstream connection bottleneck?

> [!info]- First evidence
>
> Pool acquisition p99 exceeds two seconds. Twenty replicas permit 20 connections each. The database budget for this workload is 240. Useful order throughput is flat.
>
> **Next decision.** What evidence would separate connection leaks from lock contention? Predict two outcomes before continuing.

> [!info]- Second evidence
>
> Most database sessions wait on the same row lock. A reporting job has held the blocking transaction for eleven minutes. Completed requests normally return their connections.
>
> **Your call.** Name the safest mitigation, a condition that would stop it, a customer recovery test and one prevention action. Give a short stakeholder update with the next checkpoint.

> [!success]- Worked resolution
>
> Bound new work and resolve the blocking transaction with its owner. If the transaction’s effects or rollback cost are uncertain, keep admission limited while the owner checks them. Verify that the lock queue clears, acquisition p99 recovers and outstanding checkouts reach known outcomes. Size pools below the shared ceiling, including overlap.
>
> **Example update.** Checkout is delayed by database contention. We are limiting extra load and clearing the blockage. Please check order status before resubmitting. Next update at 11:45 UTC.
>
> **Prevention test.** Alert on long blockers and test replica overlap against the total connection budget during a representative reporting job.
>
> [Practice the related interview question PROD-030](<../24 Production Engineering and Troubleshooting/04 - Production Engineering and Troubleshooting Data and queues.md#prod-030>)

[Next incident](<06 - Orders stop reaching fulfillment.md>)
