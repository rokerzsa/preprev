# Memory leak

[All connected interviews](<00 - Connected Interview Index.md>) · [Start here](<../00.00 - Start Here.md>) · [Round index](<../00.03 - Interview Round Index.md>)

A Java 21 pod restarts after long traffic runs. Heap usage peaks at 700 MB and the container limit is 1 GiB. No cause has been established.

## Turn 1 · Is this a Java heap failure?

> [!example]- Evidence and worked response
>
> **Evidence** · Read termination reason, JVM errors and container memory history.
>
> **Decision** · Distinguish an application exception from a container kill or eviction. Heap peaks alone omit native buffers, thread stacks and other charged memory.
>
> **Go deeper** · [PROD-012](<../06 Cloud and Operations/24 Production Engineering and Troubleshooting/02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-012>)

## Turn 2 · The JVM reports heap exhaustion on a repeat run. What next?

> [!example]- Evidence and worked response
>
> **Evidence** · Compare post-collection live size at equal workload.
>
> **Decision** · I would capture comparable histograms in a safe environment. A growing retained set after collections suggests a retention problem. A single large allocation could also exhaust heap.
>
> **Go deeper** · [PROD-013](<../06 Cloud and Operations/24 Production Engineering and Troubleshooting/02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-013>)

## Turn 3 · A map retains old request objects. What would you change?

> [!example]- Evidence and worked response
>
> **Evidence** · Inspect retaining paths, key cardinality and expected lifetime.
>
> **Decision** · I would remove request-scoped references when their owner finishes or bound a justified cache. Repeat the run and verify old requests become collectible and correctness holds.
>
> **Go deeper** · [JAVA-041](<../01 Languages and Frontend/01 Core Java/05 - Java JVM and Diagnostics.md#java-041>)

## Turn 4 · Would a higher pod limit close the case?

> [!example]- Evidence and worked response
>
> **Evidence** · Check native headroom and repeated-run growth at the proposed limit.
>
> **Decision** · A temporary increase may buy recovery time if the node has capacity. I would require a stable live set and container usage under representative load before closing.
>
> **Go deeper** · [K8S-036](<../06 Cloud and Operations/22 Docker and Kubernetes/06 - Docker and Kubernetes Resources and scaling.md#k8s-036>)

[Return to all interviews](<00 - Connected Interview Index.md>) · Next → [Kubernetes release](<10 - Kubernetes release.md>)
