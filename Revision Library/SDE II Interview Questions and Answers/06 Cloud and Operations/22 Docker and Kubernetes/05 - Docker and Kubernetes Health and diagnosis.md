# Docker and Kubernetes · Health and diagnosis

[Docker and Kubernetes interview index](<00 - Docker and Kubernetes Interview Index.md>)

[Rank 3 · K8S-028](#k8s-028) · [Rank 9 · K8S-029](#k8s-029) · [Rank 15 · K8S-030](#k8s-030) · [Rank 17 · K8S-031](#k8s-031) · [Rank 24 · K8S-032](#k8s-032) · [Rank 31 · K8S-033](#k8s-033) · [Rank 40 · K8S-034](#k8s-034) · [Rank 49 · K8S-035](#k8s-035)

## K8S-028

How do startup, readiness and liveness probes differ? Should a slow database cause restarts?

*Rank 3 · Health and diagnosis · Compare · Medium*

> [!success]- Interview answer
>
> A startup probe gives a slow application time to initialize before its liveness and readiness checks begin. A failed container readiness probe makes its Pod unready for ordinary Service traffic. Liveness asks whether restarting that container is likely to repair a local failure. I’d keep a shared database outage out of liveness so restarting the whole fleet does not worsen it.

> [!example]- Reasoning and worked example
>
> ~~~yaml
> apiVersion: apps/v1
> kind: Deployment
> metadata:
>   name: orders
>   namespace: shop
> spec:
>   replicas: 4
>   strategy:
>     type: RollingUpdate
>     rollingUpdate:
>       maxSurge: 1
>       maxUnavailable: 0
>   selector:
>     matchLabels:
>       app: orders
>   template:
>     metadata:
>       labels:
>         app: orders
>     spec:
>       containers:
>         - name: api
>           image: registry.example.com/orders:release-7
>           ports:
>             - name: http
>               containerPort: 8080
>           resources:
>             requests: {cpu: 500m, memory: 512Mi}
>             limits: {cpu: "1", memory: 1Gi}
>           startupProbe:
>             httpGet: {path: /startup, port: http}
>             periodSeconds: 5
>             failureThreshold: 30
>           readinessProbe:
>             httpGet: {path: /ready, port: http}
>             periodSeconds: 5
>           livenessProbe:
>             httpGet: {path: /live, port: http}
>             periodSeconds: 10
> ~~~
>
> The example allows roughly 150 seconds for startup with 30 failures at five-second intervals. After startup, a temporary inability to serve requests can fail readiness without killing the JVM. Only put a dependency in readiness if losing it really makes that instance unable to serve the intended traffic. If all replicas depend on the same database, design an explicit degraded response.

> [!question]- Interviewer follow-ups
>
> **What if startup never succeeds?** Reaching the startup failure threshold triggers container termination and restart according to its restart policy.
>
> **What does a readiness failure do to existing connections?** It changes eligibility for normal routing after propagation. Existing connections may still send work.
>
> **Why separate the paths?** A local deadlock, an unfinished initialization and a shared dependency failure need different responses.

> [!hint]- Quick revision
>
> Startup buys initialization time. Readiness manages routing. Liveness triggers local recovery.
>
> **Search terms** · startupProbe readinessProbe livenessProbe Java health
>
> [Reference](https://kubernetes.io/docs/tasks/configure-pod-container/configure-liveness-readiness-startup-probes/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-014](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-014>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-029

A Pod is in CrashLoopBackOff. What evidence would you collect before changing anything?

*Rank 9 · Health and diagnosis · Diagnose · Medium*

> [!success]- Interview answer
>
> CrashLoopBackOff indicates repeated container failures with delayed restart attempts. I’d capture the Pod UID, container name, last termination reason, exit code, timestamps and events. Inspect the previous container’s logs before another restart obscures the evidence. Compare the failing revision with a healthy one and distinguish a process exit from a kubelet-initiated probe restart.

> [!example]- Reasoning and worked example
>
> ~~~sh
> kubectl -n shop describe pod orders-example
> kubectl -n shop logs orders-example -c api --previous
> kubectl -n shop rollout history deployment/orders
> ~~~
>
> A new image exits in two seconds. Previous logs show a missing required JDBC setting and events show no startup probe kill. Check the Deployment’s configuration reference against the release change. Correct the reference in the release source and verify the new container stays ready, restart count stops rising and a database-backed request succeeds.

> [!question]- Interviewer follow-ups
>
> **Why specify the container?** A failing sidecar or init container can obscure which component produced the symptom.
>
> **Is exit 137 always an out-of-memory kill?** It usually indicates SIGKILL under the usual shell convention. Confirm the recorded reason and node evidence.
>
> **What if logs are empty?** Check startup command, mount errors, last state, runtime events and whether the process ever reached logging initialization.

> [!hint]- Quick revision
>
> Preserve last termination evidence before restarting. Correlate the cause with the revision.
>
> **Search terms** · CrashLoopBackOff kubectl logs previous describe termination
>
> [Reference](https://kubernetes.io/docs/tasks/debug/debug-application/debug-running-pod/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-028](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-028>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-030

A Pod stays Pending while the cluster dashboard shows free CPU. What could block placement?

*Rank 15 · Health and diagnosis · Diagnose · Medium*

> [!success]- Interview answer
>
> Pending covers both unscheduled Pods and Pods waiting for startup work. I’d first check the node assignment and PodScheduled condition. For an unassigned Pod, inspect scheduler events, per-node allocatable resources and existing requests, required labels, taints, topology rules and volume constraints. Actual idle CPU averaged across the fleet is insufficient evidence that one node fits.

> [!example]- Reasoning and worked example
>
> Three nodes each have one CPU of unrequested capacity. A single Pod requests two CPU cores. The cluster has three cores free by that accounting, but the Pod cannot combine nodes. If a larger node becomes available it must also satisfy memory, architecture, zone and persistent volume requirements.

> [!question]- Interviewer follow-ups
>
> **What if a node is already assigned?** Look for image pulls, volume mounts, init containers or sandbox creation problems.
>
> **Why might autoscaling fail to help?** No configured node type or zone may satisfy all constraints, or the node group may be at its maximum.
>
> **What would you change first?** Address the recorded scheduling reason. Revisit oversized requests only with workload measurements.

> [!hint]- Quick revision
>
> Separate unscheduled from assigned-but-waiting. Evaluate feasibility one node at a time.
>
> **Search terms** · Pending FailedScheduling allocatable requests taints affinity
>
> [Reference](https://kubernetes.io/docs/tasks/debug/debug-application/debug-pods/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-016](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-016>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-031

A Java container is OOMKilled despite a healthy heap graph. How do you explain that?

*Rank 17 · Health and diagnosis · Diagnose · Hard*

> [!success]- Interview answer
>
> The Java heap is only one part of container memory. Include metaspace, compiled code, direct buffers, thread stacks, native libraries, mapped pages and other memory charged to the container. Check the termination reason and time-aligned container and node evidence. A cgroup kill can terminate the process without a Java OutOfMemoryError or heap dump.

> [!example]- Reasoning and worked example
>
> With a 1 GiB limit, suppose heap usage reaches 650 MiB, direct buffers 180 MiB, thread stacks 120 MiB and other distinct charged memory 130 MiB. That totals 1,080 MiB, above 1,024 MiB. Verify using non-overlapping measurements around the incident. A sampled heap graph can miss both native growth and the actual peak.

> [!question]- Interviewer follow-ups
>
> **Why not raise Xmx first?** A larger heap can leave even less native headroom.
>
> **What would you inspect in the JVM?** Thread count, buffer pools, garbage collection behavior and native memory tracking when enabled, alongside container accounting.
>
> **How do you validate the fix?** Repeat representative peak load and observe total memory margin, restart counts, allocation pressure and latency.

> [!hint]- Quick revision
>
> Compare total charged memory with the limit, then attribute heap and non-heap growth.
>
> **Search terms** · OOMKilled Java heap native direct buffer cgroup memory
>
> [Reference](https://kubernetes.io/docs/tasks/configure-pod-container/assign-memory-resource/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-036](<06 - Docker and Kubernetes Resources and scaling.md#k8s-036>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-032

What causes ImagePullBackOff, and why might it happen only on newly added nodes?

*Rank 24 · Health and diagnosis · Diagnose · Medium*

> [!success]- Interview answer
>
> ImagePullBackOff means the kubelet is delaying another attempt after an image pull failed. Read the earlier failure event for the actual reason. Check the resolved image name or digest, registry access, pull identity, architecture and connectivity from the node. Compare a working and failing node before assuming application code is responsible.

> [!example]- Reasoning and worked example
>
> An older node starts a cached image under IfNotPresent while a new node tries the registry and gets an authorization error. Check the new node identity or imagePullSecret and its namespace, then verify a clean pull through an authorized test path. An old cache can hide a broken release dependency.

> [!question]- Interviewer follow-ups
>
> **What if the registry reports no matching manifest?** Check the platform list against node architecture and OS.
>
> **What if it times out instead of returning denied?** Inspect node-side DNS, routing, proxy, registry and layer-storage access.
>
> **Will application logs explain it?** The application may never have started. Pod events and runtime pull errors are more useful.

> [!hint]- Quick revision
>
> Find the original pull failure. Compare node identity, platform, network and cache.
>
> **Search terms** · ImagePullBackOff ErrImagePull registry credentials node cache
>
> [Reference](https://kubernetes.io/docs/concepts/containers/images/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-029](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-029>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-033

How would you stop a Pod without dropping in-flight HTTP requests or duplicating a job?

*Rank 31 · Health and diagnosis · Design · Hard*

> [!success]- Interview answer
>
> I’d stop accepting new work, allow routing changes to propagate and finish active operations within a bounded grace period. Endpoint updates and local shutdown can proceed concurrently. Handle the actual termination signal in the application and account for any preStop hook inside the same budget. Queue workers should stop polling and acknowledge only completed durable effects.

> [!example]- Reasoning and worked example
>
> With a 60-second grace period, an eight-second preStop leaves roughly 52 seconds before the normal deadline. Suppose the JVM needs 40 seconds to finish outstanding requests and five to flush final state. That leaves seven seconds of planned margin. Test a long-lived connection as well as new traffic during the drain.

> [!question]- Interviewer follow-ups
>
> **Why isn’t a readiness change sufficient?** Existing connections and upstream routing caches can continue sending requests.
>
> **What if a job is still running at the deadline?** Preserve a checkpoint or allow safe redelivery. Protect the effect using a stable operation identity.
>
> **What if the process never handles termination?** Check the image entrypoint and signal forwarding. Forced termination can bypass cleanup.

> [!hint]- Quick revision
>
> Stop intake, drain within one budget and make interrupted work recoverable.
>
> **Search terms** · graceful shutdown preStop SIGTERM EndpointSlice termination grace
>
> [Reference](https://kubernetes.io/docs/concepts/workloads/pods/pod-lifecycle/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-004](<01 - Docker and Kubernetes Images and builds.md#k8s-004>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-034

How do you distinguish a node-pressure eviction from an application crash or a memory-limit kill?

*Rank 40 · Health and diagnosis · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d reconstruct the event by Pod UID, node and timestamp. A normal process crash may restart a container within the same Pod. A container memory kill can leave OOMKilled in the last state. Node-pressure eviction terminates a Pod to reclaim resources and a controller may create a replacement elsewhere. Check eviction messages, node conditions and resource events alongside logs.

> [!example]- Reasoning and worked example
>
> A dashboard shows the orders replica count recover, but one old Pod ended as Evicted with an ephemeral-storage message. The new Pod has a different UID and zero restarts. Inspect node DiskPressure, writable layers, logs and emptyDir usage. Raising the JVM heap would not address that eviction.

> [!question]- Interviewer follow-ups
>
> **Is OOMKilled always proof the configured memory limit was reached?** Check cgroup and node OOM evidence because broader node pressure can also kill processes.
>
> **Why might the current node look healthy?** Eviction may already have relieved the pressure. Use time-aligned history and retained events.
>
> **How do you reduce recurrence?** Bound temporary storage, rotate logs, set realistic requests and alert on node pressure and evictions.

> [!hint]- Quick revision
>
> Track the old UID and inspect the node at failure time. Replacement can conceal the original cause.
>
> **Search terms** · node pressure eviction OOMKilled DiskPressure ephemeral storage
>
> [Reference](https://kubernetes.io/docs/concepts/scheduling-eviction/node-pressure-eviction/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-031](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-031>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-035

A rollout reports success while customers still get errors. How do you prove the new version actually serves traffic?

*Rank 49 · Health and diagnosis · Trace · Hard*

> [!success]- Interview answer
>
> I’d separate the Deployment’s availability condition from the customer path. Identify the intended digest and observed generation, map the new ReplicaSet to Pod UIDs and ready EndpointSlice addresses, then follow an authenticated request through the actual ingress and load balancer. Correlate the serving revision with success, latency and a real dependency call. Include several zones and existing connections.

> [!example]- Reasoning and worked example
>
> Release 8 has four ready Pods and rollout status succeeds. A stale Service selector still matches release 7, which remains deployed separately. An internal request to a new Pod succeeds, but the public route logs only version 7. Verify the selector and effective backend set, correct routing in the managed configuration and repeat the public request with a trace ID.

> [!question]- Interviewer follow-ups
>
> **What if the new revision serves every request but errors persist?** Check its dependency configuration, database compatibility and actual response contents beyond health checks.
>
> **How do you avoid a cached success?** Use an appropriate uncached diagnostic transaction through the normal client path and verify origin evidence.
>
> **What qualifies as recovery?** Correct revision exposure, expected business outcomes and stable latency and error rates for a representative interval.

> [!hint]- Quick revision
>
> Map revision to endpoints to real traffic. Verify the customer outcome, not just controller status.
>
> **Search terms** · rollout status revision EndpointSlice load balancer verification
>
> [Reference](https://kubernetes.io/docs/concepts/services-networking/endpoint-slices/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-027](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-027>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)
