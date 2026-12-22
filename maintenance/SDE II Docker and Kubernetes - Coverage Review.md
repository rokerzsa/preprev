# Docker and Kubernetes coverage and prompt review

[Ranked questions](<SDE II Docker and Kubernetes - Ranked Questions.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

## Selection decisions

Follow image creation, process behavior, controllers, service discovery, probes, storage, release configuration, scaling and recovery. Use EKS as the AWS setting where a provider-specific choice matters. Revisit a successful rollout through actual client outcomes.

## Verification strategy

Check the Dockerfile and assemble the linked Java API Deployment and Service examples locally using kubectl kustomize. Compare selectors, port names, probe targets and capacity estimates. No cluster access or application deployment is implied. Defer website verification until documentation is complete.

| ID | Rank | Topic | Required demonstration |
| --- | ---: | --- | --- |
| [K8S-001](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-001>) | 1 | Images and builds | Trace layers, process isolation, kernel sharing and lifetime. |
| [K8S-014](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-014>) | 2 | Control plane and workloads | Connect CI, registry, reconciliation, scheduling and routing. |
| [K8S-028](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-028>) | 3 | Health and diagnosis | Separate startup grace, traffic admission and recoverable failures. |
| [K8S-021](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-021>) | 4 | Traffic and discovery | Trace listener, selector, EndpointSlice, port mapping and ingress. |
| [K8S-015](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-015>) | 5 | Control plane and workloads | Trace desired state, replacement and revision ownership. |
| [K8S-002](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-002>) | 6 | Images and builds | Show a multi-stage Dockerfile, non-root runtime and digest promotion. |
| [K8S-036](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-036>) | 7 | Resources and scaling | Distinguish placement, throttling and memory enforcement. |
| [K8S-022](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-022>) | 8 | Traffic and discovery | Separate stable transport endpoints from HTTP routing. |
| [K8S-029](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-029>) | 9 | Health and diagnosis | Use previous logs, exit reasons, events and release history. |
| [K8S-043](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-043>) | 10 | Configuration and releases | Compare environment, volume projection, rotation and access controls. |
| [K8S-016](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-016>) | 11 | Control plane and workloads | Locate API admission, stored state, controllers, scheduler and kubelet. |
| [K8S-037](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-037>) | 12 | Resources and scaling | Check readiness, utilization, connection demand and shared bottlenecks. |
| [K8S-003](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-003>) | 13 | Images and builds | Trace build context, cache invalidation and dependency layers. |
| [K8S-044](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-044>) | 14 | Configuration and releases | Calculate surge and availability, then verify endpoints and traffic. |
| [K8S-030](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-030>) | 15 | Health and diagnosis | Read scheduling events and identify non-CPU constraints. |
| [K8S-008](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-008>) | 16 | Runtime and storage | Map data to the correct lifetime and failure boundary. |
| [K8S-031](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-031>) | 17 | Health and diagnosis | Budget heap, native allocations and container memory. |
| [K8S-023](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-023>) | 18 | Traffic and discovery | Trace DNS, Service identity and endpoint updates. |
| [K8S-017](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-017>) | 19 | Control plane and workloads | Match identity, placement and completion requirements. |
| [K8S-004](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-004>) | 20 | Images and builds | Show argument replacement and signal delivery. |
| [K8S-009](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-009>) | 21 | Runtime and storage | Separate listener binding, EXPOSE and published ports. |
| [K8S-038](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-038>) | 22 | Resources and scaling | Calculate a target from requests, usage and missing observations. |
| [K8S-045](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-045>) | 23 | Configuration and releases | Separate workload rollback from external state and schema. |
| [K8S-032](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-032>) | 24 | Health and diagnosis | Investigate reference, authorization, platform, connectivity and local cache. |
| [K8S-005](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-005>) | 25 | Images and builds | Distinguish mutable references, manifest identities and node caches. |
| [K8S-010](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-010>) | 26 | Runtime and storage | Explain binding, dynamic provisioning, topology and access modes. |
| [K8S-024](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-024>) | 27 | Traffic and discovery | Isolate route matching, controllers, backend health and upstream evidence. |
| [K8S-046](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-046>) | 28 | Configuration and releases | Explain templates, values, releases and validation limits. |
| [K8S-018](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-018>) | 29 | Control plane and workloads | Reason about lifecycle, networking and scaling boundaries. |
| [K8S-039](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-039>) | 30 | Resources and scaling | Trace demand from workload metrics to available node capacity. |
| [K8S-033](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-033>) | 31 | Health and diagnosis | Bound endpoint convergence, graceful shutdown and completion. |
| [K8S-011](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-011>) | 32 | Runtime and storage | Choose by ownership, persistence, portability and memory. |
| [K8S-025](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-025>) | 33 | Traffic and discovery | Apply additive NetworkPolicies with verified enforcement. |
| [K8S-047](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-047>) | 34 | Configuration and releases | Diff effective runtime inputs, identity and platform. |
| [K8S-006](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-006>) | 35 | Images and builds | Reduce privileges, isolate writable paths and handle build credentials. |
| [K8S-040](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-040>) | 36 | Resources and scaling | Correlate burst demand, quota periods and throttling evidence. |
| [K8S-019](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-019>) | 37 | Control plane and workloads | Separate scheduling policy from business idempotency. |
| [K8S-012](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-012>) | 38 | Runtime and storage | Trace storage topology, attachment and data recovery. |
| [K8S-048](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-048>) | 39 | Configuration and releases | Separate API authorization, workload credentials and image pull identity. |
| [K8S-034](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-034>) | 40 | Health and diagnosis | Correlate Pod identity, node conditions and termination details. |
| [K8S-026](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-026>) | 41 | Traffic and discovery | Explain stable names, DNS records and client responsibility. |
| [K8S-041](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-041>) | 42 | Resources and scaling | Distinguish disruption budgets, placement and surviving capacity. |
| [K8S-020](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-020>) | 43 | Control plane and workloads | Separate image format, registry, CRI, runtime and host requirements. |
| [K8S-007](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-007>) | 44 | Images and builds | Inspect layer contributions and compare transfer and runtime trade-offs. |
| [K8S-049](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-049>) | 45 | Configuration and releases | Separate traffic weights from replica counts and define rollback signals. |
| [K8S-027](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-027>) | 46 | Traffic and discovery | Compare instance and IP targets and health registration. |
| [K8S-013](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-013>) | 47 | Runtime and storage | Explain persistence, leadership, backups and operating cost. |
| [K8S-042](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-042>) | 48 | Resources and scaling | Evaluate per-node fit, tolerations and scheduling constraints. |
| [K8S-035](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-035>) | 49 | Health and diagnosis | Trace revision identity through endpoint and user-level telemetry. |
| [K8S-050](<SDE II Docker and Kubernetes - Ranked Questions.md#k8s-050>) | 50 | Configuration and releases | Combine probes, rollout headroom, connections and recovery tests. |
