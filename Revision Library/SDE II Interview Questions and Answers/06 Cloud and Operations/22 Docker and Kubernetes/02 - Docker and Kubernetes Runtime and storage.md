# Docker and Kubernetes · Runtime and storage

[Docker and Kubernetes interview index](<00 - Docker and Kubernetes Interview Index.md>)

[Rank 16 · K8S-008](#k8s-008) · [Rank 21 · K8S-009](#k8s-009) · [Rank 26 · K8S-010](#k8s-010) · [Rank 32 · K8S-011](#k8s-011) · [Rank 38 · K8S-012](#k8s-012) · [Rank 47 · K8S-013](#k8s-013)

## K8S-008

What survives a container restart, Pod replacement or node loss? Compare writable layers, emptyDir and persistent volumes.

*Rank 16 · Runtime and storage · Compare · Medium*

> [!success]- Interview answer
>
> A container’s writable layer is disposable when Kubernetes creates a replacement container. An emptyDir belongs to the Pod and can survive a container restart within that Pod. A replacement Pod gets a new emptyDir. A PersistentVolumeClaim can let a replacement mount the same external storage, subject to its backend, topology, reclaim policy and attachment rules.

> [!example]- Reasoning and worked example
>
> An import writes intermediate chunks to emptyDir. The process crashes and is restarted under the same Pod UID, so the chunks may still be reused. A node failure leads to a new Pod on another node and those local chunks are unavailable. Persist completed chunk identities and durable outputs outside the Pod if replay costs matter.

> [!question]- Interviewer follow-ups
>
> **Does memory-backed emptyDir use no resources?** Its contents consume memory and must be included in capacity planning.
>
> **Is a persistent volume automatically a backup?** No. A bad write can persist too. Test independent restore paths.
>
> **What if the volume is local to a failed node?** A PVC does not turn local storage into replicated storage. Recovery depends on the actual backend.

> [!hint]- Quick revision
>
> Name the lifetime that owns each byte and the failure the data must survive.
>
> **Search terms** · writable layer emptyDir PVC Pod restart storage lifecycle
>
> [Reference](https://kubernetes.io/docs/concepts/storage/volumes/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-015](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-015>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-009

A Docker container listens on port 8080. Why does opening localhost:8080 on the host fail?

*Rank 21 · Runtime and storage · Diagnose · Easy*

> [!success]- Interview answer
>
> I’d identify which network namespace localhost refers to. The process must listen on a reachable container interface and the host needs an appropriate published port. EXPOSE is image metadata. It does not publish a host port. I’d check the running mapping and distinguish the host port from the application’s internal port.

> [!example]- Reasoning and worked example
>
> A JVM listens on 0.0.0.0:8080 inside the container. With a host mapping of 127.0.0.1:9090 to container port 8080, the host client must call localhost:9090. A listener bound only to the container’s loopback can still fail through that mapping. Binding the published host port to loopback keeps this local example off other host interfaces.

> [!question]- Interviewer follow-ups
>
> **How do two containers on a user-defined bridge communicate?** Use their network name or alias and the container port. Host publication is normally unnecessary for that path.
>
> **What if the process exits immediately?** Inspect container status, exit information and application logs before debugging ports.
>
> **Does Kubernetes containerPort publish a host port?** No. A Service or another explicit routing mechanism usually provides access.

> [!hint]- Quick revision
>
> Locate the caller’s localhost, the process bind address and the actual host mapping.
>
> **Search terms** · Docker EXPOSE publish bridge localhost port mapping
>
> [Reference](https://docs.docker.com/engine/network/port-publishing/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-021](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-021>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-010

Walk me through a PersistentVolumeClaim from creation to a mounted filesystem.

*Rank 26 · Runtime and storage · Trace · Medium*

> [!success]- Interview answer
>
> A PersistentVolumeClaim describes requested storage size, access mode and usually a StorageClass. Kubernetes can bind it to an existing matching PersistentVolume or a provisioner can create storage dynamically. With delayed binding, scheduling constraints help determine topology. The node and storage driver arrange attachment if needed and mount the volume for the consuming Pod.

> [!example]- Reasoning and worked example
>
> An orders importer requests 20 GiB of zonal block storage. A StorageClass using WaitForFirstConsumer lets the scheduler consider where the importer can run before provisioning. Once bound in zone A, future Pods using that volume need compatible placement. Inspect the claim, bound volume, StorageClass and consumer events if a mount stalls.

> [!question]- Interviewer follow-ups
>
> **Does ReadWriteOnce mean one Pod only?** It describes read-write mounting by one node. Multiple Pods on that node may share it. ReadWriteOncePod provides a stricter supported option.
>
> **What happens when the claim is deleted?** The volume’s reclaim policy and backend behavior determine whether data is retained or removed.
>
> **What if several nodes need concurrent file access?** Choose a backend and access mode that support that sharing model.

> [!hint]- Quick revision
>
> Follow claim, class, provisioning, binding, topology and mount as distinct steps.
>
> **Search terms** · PVC PV StorageClass CSI WaitForFirstConsumer access modes
>
> [Reference](https://kubernetes.io/docs/concepts/storage/persistent-volumes/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-008](<02 - Docker and Kubernetes Runtime and storage.md#k8s-008>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-011

When would you choose a Docker bind mount, named volume or tmpfs mount?

*Rank 32 · Runtime and storage · Compare · Easy*

> [!success]- Interview answer
>
> A bind mount exposes a specific host path, which is useful for a development source tree but ties the container to that host layout. A named volume is managed by Docker and can outlive a container. A tmpfs mount on a supported Linux setup provides temporary memory-backed storage. I’d select by persistence, sharing and the cost of recreating the contents.

> [!example]- Reasoning and worked example
>
> For local development, bind the source directory read-only where possible, use a named volume for database files across container replacements and put disposable scratch output on a bounded tmpfs. Removing the application container should leave the named data volume intact unless it is explicitly removed. A fresh host still needs a migration or restore plan.

> [!question]- Interviewer follow-ups
>
> **What if I mount over an existing image directory?** Existing contents are obscured while the mount is present. Account for Docker’s initialization behavior on empty volumes.
>
> **Is tmpfs a guaranteed never-on-disk secret store?** Host swap and system configuration matter. Use appropriate secret delivery and memory controls.
>
> **Can two containers safely write one volume?** The filesystem may be shared but the application must coordinate writes.

> [!hint]- Quick revision
>
> Bind for a host path, volume for independently managed data and tmpfs for bounded temporary use.
>
> **Search terms** · Docker volume bind mount tmpfs persistence
>
> [Reference](https://docs.docker.com/engine/storage/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-008](<02 - Docker and Kubernetes Runtime and storage.md#k8s-008>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-012

A stateful Pod cannot start after moving to another zone. Is the volume lost?

*Rank 38 · Runtime and storage · Diagnose · Hard*

> [!success]- Interview answer
>
> I’d avoid treating a failed mount as proof of data loss. Inspect the claim and bound volume, storage class, node affinity, attachment state and CSI events. A zonal disk may be intact but unavailable to a node in another zone. Verify the original writer is safely stopped before changing attachment or promoting a replacement.

> [!example]- Reasoning and worked example
>
> An EBS-backed volume belongs to zone A. The replacement workload can only find compute in zone B. With correct topology constraints it may stay Pending because no eligible node can use the volume. Restore compatible capacity in A, or use a tested cross-zone recovery mechanism such as restoring a snapshot into B and validating its recovery point.

> [!question]- Interviewer follow-ups
>
> **Does WaitForFirstConsumer move a bound disk?** It helps select topology at initial provisioning. It does not relocate existing data.
>
> **Why avoid immediately deleting the PVC?** The reclaim policy may delete the backing volume or complicate recovery.
>
> **What if the original node returns later?** Fence the old writer and ensure only the chosen primary accepts writes.

> [!hint]- Quick revision
>
> Distinguish scheduling, attachment, mount and data health. Protect the old writer boundary.
>
> **Search terms** · CSI EBS zone affinity PersistentVolume attach mount recovery
>
> [Reference](https://kubernetes.io/docs/concepts/storage/storage-classes/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-010](<02 - Docker and Kubernetes Runtime and storage.md#k8s-010>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-013

How would you run a database on Kubernetes, and when would you choose managed RDS instead?

*Rank 47 · Runtime and storage · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d start with the database’s replication and recovery requirements. Stable StatefulSet identities and dedicated persistent claims help manage members. A proven database operator or equivalent procedures must still coordinate leadership, failover, upgrades, fencing and backup restoration. I’d choose RDS when its supported engine and operating model meet the requirements and the team would otherwise have to build those capabilities.

> [!example]- Reasoning and worked example
>
> A three-member database has one member per zone and one zonal volume per member. If the primary’s zone disappears, the database protocol must select a safe replacement and prevent writes from the old primary. Recreating the failed Pod alone does not guarantee either. A managed alternative still needs tested client reconnect behavior and independent restore exercises.

> [!question]- Interviewer follow-ups
>
> **Why not put all writers on one shared disk?** Shared storage cannot supply the database’s concurrency and failover guarantees by itself.
>
> **When might self-management be justified?** Required extensions, engine customization or operating constraints that a supported managed option cannot satisfy.
>
> **Which comparison matters?** Cost and staffing for the same recovery objectives, including on-call incidents and rehearsed upgrades.

> [!hint]- Quick revision
>
> Stateful infrastructure supplies identity and storage. Database correctness needs its own operating model.
>
> **Search terms** · StatefulSet database operator leader fencing RDS backup
>
> [Reference](https://kubernetes.io/docs/concepts/workloads/controllers/statefulset/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-012](<02 - Docker and Kubernetes Runtime and storage.md#k8s-012>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)
