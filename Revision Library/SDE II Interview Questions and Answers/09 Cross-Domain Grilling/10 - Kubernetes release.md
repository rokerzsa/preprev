# Kubernetes release

[All connected interviews](<00 - Connected Interview Index.md>) · [Start here](<../00.00 - Start Here.md>) · [Round index](<../00.03 - Interview Round Index.md>)

Version B replaces A behind one service. B needs 45 seconds to initialize. Users report intermittent 503 responses during rollout.

## Turn 1 · Did the service route to B too early?

> [!example]- Evidence and worked response
>
> **Evidence** · Compare readiness timestamps with endpoint membership and first successes.
>
> **Decision** · I would inspect the readiness condition and require initialization before accepting traffic. A startup probe can protect slow startup from premature liveness restarts.
>
> **Go deeper** · [K8S-028](<../06 Cloud and Operations/22 Docker and Kubernetes/05 - Docker and Kubernetes Health and diagnosis.md#k8s-028>)

## Turn 2 · Both versions are present. Is that a fault?

> [!example]- Evidence and worked response
>
> **Evidence** · Compare desired, updated and available replicas and request outcomes by version.
>
> **Decision** · Overlap is expected in a rolling deployment. I would pause expansion if failures track B and check version compatibility while A still serves traffic.
>
> **Go deeper** · [K8S-044](<../06 Cloud and Operations/22 Docker and Kubernetes/07 - Docker and Kubernetes Configuration and releases.md#k8s-044>)

## Turn 3 · Errors continue as A terminates. What do you check?

> [!example]- Evidence and worked response
>
> **Evidence** · Correlate termination, routing removal and active request durations.
>
> **Decision** · I would verify traffic drains and in-flight requests finish before process exit. Test termination during a long request and adjust shutdown coordination within a bounded grace period.
>
> **Go deeper** · [DEVOPS-033](<../06 Cloud and Operations/23 DevOps, CI-CD and Engineering Practices/05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-033>)

## Turn 4 · The rollout says complete. Resume promotion?

> [!example]- Evidence and worked response
>
> **Evidence** · Trace 503 origin and verify real user flows.
>
> **Decision** · I would wait for clean requests through the actual ingress and healthy targets across zones. Deployment status alone cannot demonstrate that checkout works.
>
> **Go deeper** · [PROD-021](<../06 Cloud and Operations/24 Production Engineering and Troubleshooting/03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-021>)

[Return to all interviews](<00 - Connected Interview Index.md>) · Next → [Database migration](<11 - Database migration.md>)
