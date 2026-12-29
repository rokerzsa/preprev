# Orders stop reaching fulfillment

[All incident simulations](<00 - Incident Simulation Index.md>)

## Opening alert

16:10 UTC. Orders are accepted but fulfillment is delayed. Consumer lag keeps growing after a restart.

State the blast radius you can confirm, the harm you would contain immediately and your first check. Which observations distinguish a stalled partition from fleet-wide saturation?

> [!info]- First evidence
>
> Eleven partitions are current. Partition 7 has stopped advancing, and the group already has twelve active members for twelve partitions.
>
> **Next decision.** What would separate a poison event from slow downstream work or a lost acknowledgement? Predict two outcomes before continuing.

> [!info]- Second evidence
>
> The same event is retried at one offset. A shipment exists for that operation, but the new consumer rejects an older event field during a post-write audit step.
>
> **Your call.** Name the safest mitigation, a condition that would stop it, a customer recovery test and one prevention action. Give a short stakeholder update with the next checkpoint.

> [!success]- Worked resolution
>
> Prevent a second shipment by reconciling the existing operation first. Restore reader compatibility and finish the missing audit step before committing progress through normal processing. Keep this partition paused if the carrier outcome remains unknown or a later shipment depends on the failed record. Verify one shipment per affected order, falling oldest age and progress across the partition.
>
> **Example update.** Fulfillment is delayed for a subset of orders. We are verifying existing shipments before replay. Next update at 16:25 UTC.
>
> **Prevention test.** Test retained payloads against candidate consumers and simulate failure between a durable effect and acknowledgement.
>
> [Practice the related interview question PROD-031](<../24 Production Engineering and Troubleshooting/04 - Production Engineering and Troubleshooting Data and queues.md#prod-031>)

[Next incident](<07 - New database sessions fail.md>)
