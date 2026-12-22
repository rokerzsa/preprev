# Docker and Kubernetes · Resources and scaling

[Docker and Kubernetes interview index](<00 - Docker and Kubernetes Interview Index.md>)

[Rank 7 · K8S-036](#k8s-036) · [Rank 12 · K8S-037](#k8s-037) · [Rank 22 · K8S-038](#k8s-038) · [Rank 30 · K8S-039](#k8s-039) · [Rank 36 · K8S-040](#k8s-040) · [Rank 42 · K8S-041](#k8s-041) · [Rank 48 · K8S-042](#k8s-042)

## K8S-036

How do Kubernetes CPU and memory requests and limits affect scheduling and runtime behavior?

*Rank 7 · Resources and scaling · Explain · Medium*

> [!success]- Interview answer
>
> Requests tell the scheduler how much resource demand to account for when placing a Pod. CPU requests also influence relative CPU allocation under contention. A CPU limit can throttle work even on an otherwise idle node. Memory limits are enforced reactively and exceeding available memory can lead to an OOM kill. I’d size from observed usage and the latency target.

> [!example]- Reasoning and worked example
>
> Each orders container requests 500m CPU and 512 MiB memory and has limits of one CPU and 1 GiB. Four replicas request two CPU cores and 2 GiB in total before overhead. A fifth surge replica raises that to 2.5 cores and 2.5 GiB. Even when current usage is low, a node must have room for the new request.

> [!question]- Interviewer follow-ups
>
> **Does a CPU request pin a dedicated core?** Ordinary scheduling does not guarantee exclusive cores. Specialized CPU manager configurations can change that.
>
> **Can actual memory exceed the request?** Yes. A request is used for scheduling and pressure decisions. The limit and node conditions also matter.
>
> **Why avoid guessing low requests?** The scheduler can pack too many memory-hungry workloads together and distort autoscaling signals.

> [!hint]- Quick revision
>
> Requests govern fit. CPU limits can throttle. Memory pressure can terminate a container.
>
> **Search terms** · requests limits CPU millicores memory OOM scheduling
>
> [Reference](https://kubernetes.io/docs/concepts/configuration/manage-resources-containers/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-028](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-028>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-037

The HPA added Pods but API latency rose. What would you inspect and calculate?

*Rank 12 · Resources and scaling · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d inspect whether desired replicas became scheduled, started, ready and included in actual traffic. Then check request distribution and downstream saturation. More application replicas can amplify concurrency against a fixed-capacity database. I’d compare queue wait, connection acquisition, query latency and completed requests per second before changing the HPA target.

> [!example]- Reasoning and worked example
>
> Eight Pods with a 20-connection pool can request 160 database connections. Scaling to twenty raises the ceiling to 400. If the database budget is 240, twelve connections per Pod at twenty replicas already consume the entire budget before rollout overlap. Reduce or share pools, protect admission and measure useful throughput.

> [!question]- Interviewer follow-ups
>
> **What if new Pods remain Pending?** The HPA changed the desired count. Check scheduling constraints and whether suitable nodes can be provisioned.
>
> **Why can old Pods still receive most requests?** Existing long-lived connections may stay on earlier targets. Compare per-Pod traffic and connection lifetimes.
>
> **What would demonstrate improvement?** Better end-to-end p99 and completions without rising connection waits, errors or backlog.

> [!hint]- Quick revision
>
> Track desired through serving replicas and recalculate every shared downstream ceiling.
>
> **Search terms** · HPA scale out database connection pool latency saturation
>
> [Reference](https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-036](<06 - Docker and Kubernetes Resources and scaling.md#k8s-036>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-038

How does the Horizontal Pod Autoscaler calculate a replica count, and what can distort the result?

*Rank 22 · Resources and scaling · Trace · Medium*

> [!success]- Interview answer
>
> For a simple utilization target, the HPA estimates desired replicas by multiplying current replicas by the observed-to-target ratio and rounding up. CPU utilization uses CPU requests as the denominator. The controller also accounts for tolerance, readiness, missing metrics, stabilization and scaling policies, so raw arithmetic is a starting point.

> [!example]- Reasoning and worked example
>
> Four identical Pods each request 500m CPU and average 400m. That is 80% utilization. With a target of 50%, the raw recommendation is ceiling of four times 80 divided by 50, or seven replicas. Doubling requests without changing consumption drops measured utilization to 40%, changing the scaling signal without making requests cheaper.

> [!question]- Interviewer follow-ups
>
> **What if relevant containers lack CPU requests?** The utilization metric can be undefined for affected Pods and prevent a useful recommendation from that metric.
>
> **Why might it keep extra replicas after traffic falls?** Downscale stabilization can retain a higher recent recommendation to limit oscillation.
>
> **What if the service waits mostly on I/O?** Consider a relevant per-replica demand metric and verify that scaling actually improves throughput.

> [!hint]- Quick revision
>
> Calculate usage divided by request, apply the target ratio and check real controller conditions.
>
> **Search terms** · HPA utilization requests desired replicas stabilization
>
> [Reference](https://kubernetes.io/docs/concepts/workloads/autoscaling/horizontal-pod-autoscale/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-037](<06 - Docker and Kubernetes Resources and scaling.md#k8s-037>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-039

How do horizontal scaling, vertical scaling and node autoscaling interact?

*Rank 30 · Resources and scaling · Compare · Medium*

> [!success]- Interview answer
>
> Horizontal scaling changes the number of workload replicas. Vertical scaling changes the resources allocated to an instance, sometimes requiring a restart or replacement depending on platform support. Node autoscaling changes cluster capacity when eligible workloads cannot fit or nodes can be consolidated. These loops observe different signals and act at different speeds.

> [!example]- Reasoning and worked example
>
> An HPA asks for twelve replicas instead of six. Each new Pod requests 500m CPU, so the six additions need three cores before overhead. If only two additional Pods fit, four stay Pending until suitable nodes are ready. Increasing CPU requests can improve per-Pod headroom but also change HPA utilization and placement.

> [!question]- Interviewer follow-ups
>
> **Can node autoscaling fix an overloaded database?** No. Additional clients can increase database pressure.
>
> **Why be careful when combining vertical and horizontal controllers?** Changing the request changes the denominator for utilization-based autoscaling and can cause competing corrections.
>
> **What matters for a predictable launch?** Measure image pull, provisioning, JVM startup and target registration together. Pre-scale if that delay exceeds the burst window.

> [!hint]- Quick revision
>
> Replica count, per-Pod size and available nodes are separate control loops.
>
> **Search terms** · HPA VPA node autoscaling scheduling capacity startup
>
> [Reference](https://kubernetes.io/docs/concepts/cluster-administration/node-autoscaling/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-038](<06 - Docker and Kubernetes Resources and scaling.md#k8s-038>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-040

A container has high latency but low average CPU. Could CPU throttling still be responsible?

*Rank 36 · Resources and scaling · Diagnose · Medium*

> [!success]- Interview answer
>
> Yes. A CPU limit can constrain a burst within a short quota period even when a minute-long utilization average looks low. I’d align throttling duration and throttled periods with tail latency, runnable threads and workload bursts. Compare with garbage collection pauses, pool waits and host contention before deciding that the CPU limit is causal.

> [!example]- Reasoning and worked example
>
> Assume a cgroup budget of 50 milliseconds of CPU time per 100 milliseconds of wall time. Two busy threads on separate cores can consume that budget in about 25 milliseconds. They may then wait for replenishment even when the rest of the minute is quiet. Compare a controlled workload with a carefully adjusted limit and adequate node capacity.

> [!question]- Interviewer follow-ups
>
> **Does higher CPU request automatically remove throttling?** A request influences placement and shares. It does not remove a configured quota.
>
> **Why look at percentiles?** Short pauses can disproportionately affect requests in the tail while averages remain healthy.
>
> **What would make you reject this hypothesis?** No matching throttling and traces dominated by database or network waits would shift attention elsewhere.

> [!hint]- Quick revision
>
> Compare burst demand with quota periods. Correlate throttling with user latency.
>
> **Search terms** · CPU throttling quota CFS burst p99 requests limits
>
> [Reference](https://kubernetes.io/docs/tasks/configure-pod-container/assign-cpu-resource/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-036](<06 - Docker and Kubernetes Resources and scaling.md#k8s-036>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-041

How would you keep an API available through a node drain and a zone failure?

*Rank 42 · Resources and scaling · Design · Hard*

> [!success]- Interview answer
>
> I’d define the minimum ready capacity and spread replicas across nodes and zones using appropriate topology rules. A PodDisruptionBudget can restrict voluntary evictions through the eviction API during a drain. It cannot prevent a zone failure. I’d size surviving capacity separately and ensure new replicas can actually be scheduled before starting maintenance.

> [!example]- Reasoning and worked example
>
> Six ready Pods across three zones means two in each if placement is balanced. At 100 requests per second per Pod, losing a zone leaves 400 requests per second of safe capacity. For demand of 350, the remaining margin is 50. If another Pod is drained at the same time, capacity drops to 300. A budget of minAvailable four helps gate voluntary eviction once four are healthy, but cannot undo an earlier disruption.

> [!question]- Interviewer follow-ups
>
> **Does a PDB control a Deployment’s rolling update?** The workload controller uses its own rollout settings. A PDB is not a replacement for maxUnavailable.
>
> **What if a drain stalls?** Check allowed disruptions, unhealthy replicas and whether a replacement can fit before relaxing any protection.
>
> **How do you verify recovery?** Inspect placement and ready endpoints by zone and compare successful load and tail latency under the planned failure.

> [!hint]- Quick revision
>
> Spread replicas, price simultaneous failures and distinguish voluntary eviction from outage.
>
> **Search terms** · PodDisruptionBudget zone drain topology spread capacity
>
> [Reference](https://kubernetes.io/docs/concepts/workloads/pods/disruptions/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-044](<07 - Docker and Kubernetes Configuration and releases.md#k8s-044>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-042

Why can adding nodes fail to schedule a workload with affinity, taints or oversized requests?

*Rank 48 · Resources and scaling · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d read the scheduler’s reasons per node and reconstruct the complete eligibility test. Required affinity, node selectors, volume topology, resource requests and taints all apply together. A matching toleration permits consideration of a tainted node but does not attract the Pod there. Adding more nodes of an incompatible shape cannot solve an impossible constraint.

> [!example]- Reasoning and worked example
>
> A workload requests 6 GiB memory and requires a zone A node. The autoscaler can create 4 GiB nodes in A or 16 GiB nodes in B. Neither fits. Even several small nodes cannot host the same Pod. Add a suitable node type in A or change the requirement only after validating the storage and availability assumptions.

> [!question]- Interviewer follow-ups
>
> **Why might a nominally 8 GiB node still fail?** Allocatable memory excludes reservations and other Pods have requests, including required node agents.
>
> **What changes with preferred affinity?** It influences scoring after hard constraints are satisfied. Required affinity can exclude a node entirely.
>
> **Could preemption solve this?** Only if removing eligible lower-priority work would make a node satisfy all remaining hard constraints.

> [!hint]- Quick revision
>
> Intersect every hard constraint with the provisionable node shapes. Toleration is permission, not placement.
>
> **Search terms** · node affinity taints tolerations allocatable preemption
>
> [Reference](https://kubernetes.io/docs/concepts/scheduling-eviction/assign-pod-node/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-030](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-030>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)
