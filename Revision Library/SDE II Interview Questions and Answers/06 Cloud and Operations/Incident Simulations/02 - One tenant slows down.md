# One tenant slows down

[All incident simulations](<00 - Incident Simulation Index.md>)

## Opening alert

09:10 UTC. A large merchant reports that search takes twice as long. Global average latency looks normal.

State the blast radius you can confirm, the harm you would contain immediately and your first check. Which comparison isolates a tenant-specific regression from a regional slowdown?

> [!info]- First evidence
>
> The same tenant on the old release has p99 400 ms and on the candidate 820 ms. Other tenants on the same nodes remain near 200 ms. The merchant searches across 80 departments.
>
> **Next decision.** What trace detail would distinguish a slow query from excessive round trips? Predict two outcomes before continuing.

> [!info]- Second evidence
>
> There are 81 sequential database calls averaging 9 ms on the candidate and two calls on the prior version. Pool acquisition is below 5 ms and no matching GC pauses appear.
>
> **Your call.** Name the safest mitigation, a condition that would stop it, a customer recovery test and one prevention action. Give a short stakeholder update with the next checkpoint.

> [!success]- Worked resolution
>
> Pause the candidate for this tenant or restore the compatible batched lookup. The serial calls account for roughly 729 ms. Before widening the change, compare result completeness and access filtering with the original search scope. Stop if the batch changes which records the merchant can see. Verify the SQL call count and p99 at comparable load.
>
> **Example update.** Search is slow for the affected merchant on the new release. We are restoring the prior lookup path and will confirm response times and result accuracy by 09:25 UTC.
>
> **Prevention test.** Add a large-tenant query-count guard and canary comparison using representative department counts.
>
> [Practice the related interview question PROD-002](<../24 Production Engineering and Troubleshooting/01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-002>)

[Next incident](<03 - Upload workers disappear.md>)
