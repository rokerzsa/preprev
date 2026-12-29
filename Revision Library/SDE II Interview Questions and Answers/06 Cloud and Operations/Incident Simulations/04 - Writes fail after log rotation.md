# Writes fail after log rotation

[All incident simulations](<00 - Incident Simulation Index.md>)

## Opening alert

02:15 UTC. One worker host reports no space left. A large old log was deleted, yet new jobs cannot save results.

State the blast radius you can confirm, the harm you would contain immediately and your first check. Which filesystem observations would distinguish inode exhaustion from hidden allocated blocks?

> [!info]- First evidence
>
> df reports 98 GiB used on /var. A scoped du accounts for 38 GiB. Inode usage is 45%. The readings refer to the same mount.
>
> **Next decision.** What evidence would identify a process retaining the missing space? Predict two outcomes before continuing.

> [!info]- Second evidence
>
> lsof +L1 reports a deleted 60 GiB log still open by the worker. The current named log is empty.
>
> **Your call.** Name the safest mitigation, a condition that would stop it, a customer recovery test and one prevention action. Give a short stakeholder update with the next checkpoint.

> [!success]- Worked resolution
>
> Drain the affected writer and use its supported log-reopen procedure. Before restarting, confirm that accepted jobs have a durable record or can be safely resumed. Verify that the old descriptor closes, allocated space falls and output reaches the intended log. Reconcile jobs whose saves failed before replaying them.
>
> **Example update.** New results on one host could not be saved. Other workers are taking new work. We are checking affected jobs and will update at 02:30 UTC.
>
> **Prevention test.** Test rotation under sustained writes and monitor both available blocks and inodes. Verify a new record lands in the active file after rotation.
>
> [Practice the related interview question PROD-015](<../24 Production Engineering and Troubleshooting/02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-015>)

[Next incident](<05 - More replicas make checkout slower.md>)
