# Docker and Kubernetes · Control plane and workloads

[Docker and Kubernetes interview index](<00 - Docker and Kubernetes Interview Index.md>)

[Rank 2 · K8S-014](#k8s-014) · [Rank 5 · K8S-015](#k8s-015) · [Rank 11 · K8S-016](#k8s-016) · [Rank 19 · K8S-017](#k8s-017) · [Rank 29 · K8S-018](#k8s-018) · [Rank 37 · K8S-019](#k8s-019) · [Rank 43 · K8S-020](#k8s-020)

## K8S-014

Walk me from a Java commit to a Kubernetes Pod receiving its first request.

*Rank 2 · Control plane and workloads · Trace · Medium*

> [!success]- Interview answer
>
> CI checks the commit, packages the Java application and pushes an image to a registry. Release automation records the image digest in the Deployment template. The Deployment controller reconciles a ReplicaSet, which creates Pods. The scheduler assigns nodes and each kubelet asks its runtime to start the containers. Readiness and endpoint registration then make a Pod eligible for traffic.

> [!example]- Reasoning and worked example
>
> ~~~text
> Commit → CI → registry digest → Deployment → ReplicaSet → Pod
> Client → load balancer or gateway → Service backend → ready Pod
> ~~~
>
> A commit changes the orders image. New Pods start slowly, so the old ready revision continues serving through the same Service. When new endpoints become ready, both versions can handle requests. I’d trace one normal request through the public route to a response or log carrying the new revision and compare error rates by version.

> [!question]- Interviewer follow-ups
>
> **Does pushing an image automatically change the running Deployment?** No. An update mechanism must change the desired workload or replace Pods.
>
> **Who runs the JVM?** The container runtime starts it on the selected node under kubelet management.
>
> **Can readiness alone prove public access?** External target registration, routing and authorization can still fail. Test the user path.

> [!hint]- Quick revision
>
> Follow artifact, desired state, placed Pod, eligible endpoint and observed request.
>
> **Search terms** · CI registry Deployment ReplicaSet kubelet Service readiness
>
> [Reference](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-015](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-015>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-015

Why use a Deployment instead of creating Pods directly? What does a ReplicaSet do?

*Rank 5 · Control plane and workloads · Explain · Easy*

> [!success]- Interview answer
>
> A bare Pod describes one instance. A ReplicaSet keeps a desired count of matching Pods alive. A Deployment manages ReplicaSets and transitions between Pod templates, giving me rollout control and revision history. I’d use a Deployment for interchangeable long-running API replicas because the application should survive replacement without callers tracking individual Pod identities.

> [!example]- Reasoning and worked example
>
> The orders Deployment wants four Pods. One Pod is deleted and its ReplicaSet creates another with a different UID. Changing the image in the template creates a new revision and the Deployment shifts desired counts across ReplicaSets. Scaling the existing replica count alone does not require a new template revision.

> [!question]- Interviewer follow-ups
>
> **Can a ReplicaSet fix a crash inside a running Pod?** The kubelet handles container restarts. The ReplicaSet maintains Pod count.
>
> **Why does editing a managed Pod fail to make a lasting fix?** Replacements come from the controller template. Change the managed source of desired state.
>
> **What if each instance needs a stable identity?** Consider a StatefulSet with appropriate storage and application-level membership handling.

> [!hint]- Quick revision
>
> Pod runs an instance, ReplicaSet maintains count and Deployment manages revisions.
>
> **Search terms** · Deployment ReplicaSet desired state reconciliation revision
>
> [Reference](https://kubernetes.io/docs/concepts/workloads/controllers/replicaset/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-014](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-014>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-016

What happens in the Kubernetes control plane after you submit a Deployment?

*Rank 11 · Control plane and workloads · Explain · Medium*

> [!success]- Interview answer
>
> The API server handles authentication, authorization, admission and validation before accepted desired state is persisted in etcd. Controllers watch API objects and reconcile the Deployment, ReplicaSet and Pods. The scheduler binds an unscheduled Pod to an eligible node. Its kubelet coordinates volumes, networking and container execution with node components, then reports status. Separate controllers update service discovery.

> [!example]- Reasoning and worked example
>
> The API accepts a Deployment requesting four replicas. The Deployment controller creates a ReplicaSet, which creates four Pod objects. Three are assigned and one has no eligible node. The original API call can still have succeeded. Inspect desired, current, ready and available counts and look for FailedScheduling on the fourth Pod.

> [!question]- Interviewer follow-ups
>
> **Does the scheduler start containers?** It selects the node. The kubelet and runtime perform node-local startup.
>
> **Why use independent controllers?** Each can reconcile observed state after retries or missed changes without requiring a single synchronous creation transaction.
>
> **What if the API server is temporarily unavailable?** Existing processes can continue, while new scheduling and many control-plane updates stall.

> [!hint]- Quick revision
>
> Accepted desired state is only the beginning. Find the first controller whose observed state diverges.
>
> **Search terms** · API server etcd scheduler controller kubelet reconciliation
>
> [Reference](https://kubernetes.io/docs/concepts/overview/components/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-014](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-014>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-017

When would you choose a StatefulSet, DaemonSet, Job or Deployment?

*Rank 19 · Control plane and workloads · Choose · Easy*

> [!success]- Interview answer
>
> I’d use a Deployment for interchangeable long-running replicas, a StatefulSet when each member needs stable identity or persistent storage association, a DaemonSet for a node-local function on eligible nodes and a Job for work with a completion condition. The controller should match the application’s definition of success.

> [!example]- Reasoning and worked example
>
> An orders API runs as a Deployment. A log collector needing one instance on each eligible node fits a DaemonSet. A database member with an ordinal and dedicated claim can use a StatefulSet. A one-time import should finish as a Job rather than be continually restarted by a Deployment.

> [!question]- Interviewer follow-ups
>
> **Does StatefulSet provide database replication?** No. The database or its operator still owns replication and leader election.
>
> **Does a DaemonSet always run on every node?** Eligibility depends on selectors, taints, tolerations and other constraints.
>
> **What if the import must run nightly?** Use a CronJob to create Jobs and make each scheduled business run replay-safe.

> [!hint]- Quick revision
>
> Choose interchangeable replicas, stable members, node coverage or successful completion.
>
> **Search terms** · Deployment StatefulSet DaemonSet Job CronJob workload
>
> [Reference](https://kubernetes.io/docs/concepts/workloads/controllers/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-015](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-015>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-018

When should two containers share a Pod? Compare init containers, sidecars and separate services.

*Rank 29 · Control plane and workloads · Design · Medium*

> [!success]- Interview answer
>
> I’d put containers together when they need the same placement, network namespace and scaling lifetime. A regular init container completes prerequisite work before the application starts. A sidecar provides ongoing support, such as a local proxy. An independently scalable business worker belongs in its own workload. Sharing a Pod couples failure handling and resource placement.

> [!example]- Reasoning and worked example
>
> An init container validates a mounted configuration and writes a generated file into a shared volume. A local proxy runs alongside the JVM and listens on a different port because the network namespace is shared. Report processing needs four times as many workers during month-end, so I would scale it separately.

> [!question]- Interviewer follow-ups
>
> **Can two containers in the Pod see each other’s files automatically?** They need an explicitly shared volume for ordinary file sharing.
>
> **Why avoid a database migration in every replica’s init step?** Parallel starts can race and block rollouts. Use a controlled migration with explicit coordination.
>
> **How are native sidecars represented?** On supported Kubernetes versions a restartable init container with restartPolicy Always can continue for the Pod’s lifetime.

> [!hint]- Quick revision
>
> Share a Pod only for a real lifecycle or locality requirement. Scale independent work separately.
>
> **Search terms** · Pod init container sidecar shared network volume lifecycle
>
> [Reference](https://kubernetes.io/docs/concepts/workloads/pods/sidecar-containers/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-017](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-017>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-019

How do Kubernetes Jobs and CronJobs handle retries, overlapping runs and missed schedules?

*Rank 37 · Control plane and workloads · Trace · Medium*

> [!success]- Interview answer
>
> A Job creates Pods to reach a completion target and applies retry and deadline policies. A CronJob creates Jobs according to a schedule. Its concurrency policy controls whether runs of that CronJob can overlap, be skipped while another runs or replace an active run. I’d still make the work idempotent because scheduling and termination cannot guarantee a business effect happens exactly once.

> [!example]- Reasoning and worked example
>
> A reconciliation job starts every five minutes but takes eight. With Forbid, the next scheduled time can be missed while the prior run is active. Define the acceptable late-start window with startingDeadlineSeconds and identify work by the intended reporting interval. A rerun for the same interval must not post a duplicate adjustment.

> [!question]- Interviewer follow-ups
>
> **Does Forbid serialize different CronJobs?** It applies to Jobs created by that same CronJob. Coordinate shared resources separately.
>
> **What if the controller was unavailable?** Inspect missed schedule times, the deadline and controller events before deciding which intervals need backfill.
>
> **Does Replace undo earlier changes?** Terminating a Job cannot reverse committed effects. Checkpoint and reconcile them.

> [!hint]- Quick revision
>
> Separate schedule, attempt, completion and business identity. State the late-run policy.
>
> **Search terms** · Job CronJob concurrencyPolicy backoffLimit missed schedules
>
> [Reference](https://kubernetes.io/docs/concepts/workloads/controllers/cron-jobs/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-017](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-017>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-020

If Kubernetes uses containerd, can it still run images built with Docker?

*Rank 43 · Control plane and workloads · Explain · Easy*

> [!success]- Interview answer
>
> Yes, when the image format and platform are compatible. Docker can build and publish standard container images. The kubelet talks through the Container Runtime Interface to a runtime such as containerd, which pulls the image and manages containers with lower-level runtime components. Kubernetes does not require the Docker daemon to run those application images.

> [!example]- Reasoning and worked example
>
> CI builds a Linux image for amd64 and publishes it to a registry. A matching containerd node can fetch and run it by digest. A new arm64-only node may fail if that image has no corresponding platform manifest. Publish tested platform variants or schedule on the supported architecture.

> [!question]- Interviewer follow-ups
>
> **What changed when dockershim was removed?** The built-in kubelet integration with Docker Engine was removed. Compatible container images remain usable.
>
> **Can an application assume the Docker socket exists?** No. Depending on a host daemon is a separate runtime requirement and carries significant privilege implications.
>
> **Why might local Docker commands miss cluster containers?** The node runtime and local Docker daemon have different management interfaces and state.

> [!hint]- Quick revision
>
> Separate builder, image format, registry, runtime API and operating system compatibility.
>
> **Search terms** · Docker containerd OCI CRI kubelet image platform
>
> [Reference](https://kubernetes.io/docs/concepts/containers/cri/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-005](<01 - Docker and Kubernetes Images and builds.md#k8s-005>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)
