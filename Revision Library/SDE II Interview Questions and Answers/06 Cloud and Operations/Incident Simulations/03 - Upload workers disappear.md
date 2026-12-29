# Upload workers disappear

[All incident simulations](<00 - Incident Simulation Index.md>)

## Opening alert

14:00 UTC. Several large uploads fail and their workers vanish. The Java heap stays below 60% of its maximum.

State the blast radius you can confirm, the harm you would contain immediately and your first check. How would you distinguish container pressure, node eviction and an ordinary process exit?

> [!info]- First evidence
>
> The last state is OOMKilled. The node reports no pressure. Affected containers approached 1,024 MiB of charged memory while heap stayed near 500 MiB.
>
> **Next decision.** Which measurements would test whether the upload path retains native memory? Predict two outcomes before continuing.

> [!info]- Second evidence
>
> Direct buffers rise from 80 to 360 MiB as concurrent large uploads increase. JVM heap remains stable. A comparable worker with the previous streaming implementation stays below 720 MiB total.
>
> **Your call.** Name the safest mitigation, a condition that would stop it, a customer recovery test and one prevention action. Give a short stakeholder update with the next checkpoint.

> [!success]- Worked resolution
>
> Reduce large-upload concurrency and restore the streaming path where compatible. Preserve multipart session identities. If a replacement worker cannot verify the saved part list, keep the upload pending and check its state before completion. Verify charged memory, successful resumptions and object integrity through a representative burst. Raising the heap limit would leave less headroom for native allocations.
>
> **Example update.** Large uploads are affected. We have limited concurrent processing and are checking saved parts before resuming. Next update at 14:15 UTC.
>
> **Prevention test.** Exercise mixed-size concurrent uploads under the actual memory limit and alert on total memory headroom plus restart counts.
>
> [Practice the related interview question PROD-012](<../24 Production Engineering and Troubleshooting/02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-012>)

[Next incident](<04 - Writes fail after log rotation.md>)
