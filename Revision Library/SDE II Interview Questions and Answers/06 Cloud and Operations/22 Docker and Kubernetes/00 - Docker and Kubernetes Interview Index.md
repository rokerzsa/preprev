# Docker and Kubernetes interview index

[Master question index](<../../00.01 - Master Question Index.md>) · [All interview routes](<../../00.00 - Start Here.md>)

Assume Linux containers and a Java 21 service. The example manifests use an illustrative registry and health paths. Verify the actual platform and controller behavior. Try the question before opening the answer. Ranks reflect study priority.

## Ranks 1 to 10

**1.** [K8S-001](<01 - Docker and Kubernetes Images and builds.md#k8s-001>) · How do a Docker image, a container and a virtual machine differ? What does a container actually isolate?

**2.** [K8S-014](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-014>) · Walk me from a Java commit to a Kubernetes Pod receiving its first request.

**3.** [K8S-028](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-028>) · How do startup, readiness and liveness probes differ? Should a slow database cause restarts?

**4.** [K8S-021](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-021>) · A Pod is Running and localhost works, but the API is unreachable. How do you find the broken hop?

**5.** [K8S-015](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-015>) · Why use a Deployment instead of creating Pods directly? What does a ReplicaSet do?

**6.** [K8S-002](<01 - Docker and Kubernetes Images and builds.md#k8s-002>) · How would you package a Java 21 service so the same small image runs in every environment?

**7.** [K8S-036](<06 - Docker and Kubernetes Resources and scaling.md#k8s-036>) · How do Kubernetes CPU and memory requests and limits affect scheduling and runtime behavior?

**8.** [K8S-022](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-022>) · When would you use ClusterIP, NodePort, LoadBalancer, Ingress or Gateway API?

**9.** [K8S-029](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-029>) · A Pod is in CrashLoopBackOff. What evidence would you collect before changing anything?

**10.** [K8S-043](<07 - Docker and Kubernetes Configuration and releases.md#k8s-043>) · How do ConfigMaps and Secrets reach a container, and what happens when the values change?

## Ranks 11 to 25

**11.** [K8S-016](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-016>) · What happens in the Kubernetes control plane after you submit a Deployment?

**12.** [K8S-037](<06 - Docker and Kubernetes Resources and scaling.md#k8s-037>) · The HPA added Pods but API latency rose. What would you inspect and calculate?

**13.** [K8S-003](<01 - Docker and Kubernetes Images and builds.md#k8s-003>) · Why does changing one Java file cause Docker to download every dependency again?

**14.** [K8S-044](<07 - Docker and Kubernetes Configuration and releases.md#k8s-044>) · During a rolling update, which versions serve requests and how do you know the rollout is healthy?

**15.** [K8S-030](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-030>) · A Pod stays Pending while the cluster dashboard shows free CPU. What could block placement?

**16.** [K8S-008](<02 - Docker and Kubernetes Runtime and storage.md#k8s-008>) · What survives a container restart, Pod replacement or node loss? Compare writable layers, emptyDir and persistent volumes.

**17.** [K8S-031](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-031>) · A Java container is OOMKilled despite a healthy heap graph. How do you explain that?

**18.** [K8S-023](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-023>) · How does one Pod find another service by name, and what happens when the backing Pods change?

**19.** [K8S-017](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-017>) · When would you choose a StatefulSet, DaemonSet, Job or Deployment?

**20.** [K8S-004](<01 - Docker and Kubernetes Images and builds.md#k8s-004>) · How do CMD, ENTRYPOINT, shell form and exec form change container behavior?

**21.** [K8S-009](<02 - Docker and Kubernetes Runtime and storage.md#k8s-009>) · A Docker container listens on port 8080. Why does opening localhost:8080 on the host fail?

**22.** [K8S-038](<06 - Docker and Kubernetes Resources and scaling.md#k8s-038>) · How does the Horizontal Pod Autoscaler calculate a replica count, and what can distort the result?

**23.** [K8S-045](<07 - Docker and Kubernetes Configuration and releases.md#k8s-045>) · How would you roll back a bad Kubernetes release without losing compatible database writes?

**24.** [K8S-032](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-032>) · What causes ImagePullBackOff, and why might it happen only on newly added nodes?

**25.** [K8S-005](<01 - Docker and Kubernetes Images and builds.md#k8s-005>) · How do image tags, digests and pull policies affect reproducibility?

## Ranks 26 to 50

**26.** [K8S-010](<02 - Docker and Kubernetes Runtime and storage.md#k8s-010>) · Walk me through a PersistentVolumeClaim from creation to a mounted filesystem.

**27.** [K8S-024](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-024>) · An Ingress returns 503 although the Service works inside the cluster. How do you investigate?

**28.** [K8S-046](<07 - Docker and Kubernetes Configuration and releases.md#k8s-046>) · What problem does Helm solve, and how would you review a chart change before deployment?

**29.** [K8S-018](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-018>) · When should two containers share a Pod? Compare init containers, sidecars and separate services.

**30.** [K8S-039](<06 - Docker and Kubernetes Resources and scaling.md#k8s-039>) · How do horizontal scaling, vertical scaling and node autoscaling interact?

**31.** [K8S-033](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-033>) · How would you stop a Pod without dropping in-flight HTTP requests or duplicating a job?

**32.** [K8S-011](<02 - Docker and Kubernetes Runtime and storage.md#k8s-011>) · When would you choose a Docker bind mount, named volume or tmpfs mount?

**33.** [K8S-025](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-025>) · How would you restrict traffic so only an API can reach the database and still allow DNS?

**34.** [K8S-047](<07 - Docker and Kubernetes Configuration and releases.md#k8s-047>) · The same image digest works in staging but fails in production. How would you compare the environments?

**35.** [K8S-006](<01 - Docker and Kubernetes Images and builds.md#k8s-006>) · How would you harden a container image and its runtime without breaking Java startup?

**36.** [K8S-040](<06 - Docker and Kubernetes Resources and scaling.md#k8s-040>) · A container has high latency but low average CPU. Could CPU throttling still be responsible?

**37.** [K8S-019](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-019>) · How do Kubernetes Jobs and CronJobs handle retries, overlapping runs and missed schedules?

**38.** [K8S-012](<02 - Docker and Kubernetes Runtime and storage.md#k8s-012>) · A stateful Pod cannot start after moving to another zone. Is the volume lost?

**39.** [K8S-048](<07 - Docker and Kubernetes Configuration and releases.md#k8s-048>) · How do service accounts, Kubernetes RBAC and AWS workload roles differ on EKS?

**40.** [K8S-034](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-034>) · How do you distinguish a node-pressure eviction from an application crash or a memory-limit kill?

**41.** [K8S-026](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-026>) · What changes when a Service is headless, and when would you want direct Pod discovery?

**42.** [K8S-041](<06 - Docker and Kubernetes Resources and scaling.md#k8s-041>) · How would you keep an API available through a node drain and a zone failure?

**43.** [K8S-020](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-020>) · If Kubernetes uses containerd, can it still run images built with Docker?

**44.** [K8S-007](<01 - Docker and Kubernetes Images and builds.md#k8s-007>) · A production image is several times larger than its JAR. How do you locate and remove unnecessary bytes?

**45.** [K8S-049](<07 - Docker and Kubernetes Configuration and releases.md#k8s-049>) · How would you release a new API version to a small share of users and decide whether to expand?

**46.** [K8S-027](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-027>) · On EKS, how can an AWS load balancer route to a Pod, and why do target health and Pod readiness disagree?

**47.** [K8S-013](<02 - Docker and Kubernetes Runtime and storage.md#k8s-013>) · How would you run a database on Kubernetes, and when would you choose managed RDS instead?

**48.** [K8S-042](<06 - Docker and Kubernetes Resources and scaling.md#k8s-042>) · Why can adding nodes fail to schedule a workload with affinity, taints or oversized requests?

**49.** [K8S-035](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-035>) · A rollout reports success while customers still get errors. How do you prove the new version actually serves traffic?

**50.** [K8S-050](<07 - Docker and Kubernetes Configuration and releases.md#k8s-050>) · Design a safe EKS rollout for a Java API that starts slowly, scales under load and talks to RDS.

## By topic

**Images and builds** · [K8S-001](<01 - Docker and Kubernetes Images and builds.md#k8s-001>) · [K8S-002](<01 - Docker and Kubernetes Images and builds.md#k8s-002>) · [K8S-003](<01 - Docker and Kubernetes Images and builds.md#k8s-003>) · [K8S-004](<01 - Docker and Kubernetes Images and builds.md#k8s-004>) · [K8S-005](<01 - Docker and Kubernetes Images and builds.md#k8s-005>) · [K8S-006](<01 - Docker and Kubernetes Images and builds.md#k8s-006>) · [K8S-007](<01 - Docker and Kubernetes Images and builds.md#k8s-007>)

**Control plane and workloads** · [K8S-014](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-014>) · [K8S-015](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-015>) · [K8S-016](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-016>) · [K8S-017](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-017>) · [K8S-018](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-018>) · [K8S-019](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-019>) · [K8S-020](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-020>)

**Health and diagnosis** · [K8S-028](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-028>) · [K8S-029](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-029>) · [K8S-030](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-030>) · [K8S-031](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-031>) · [K8S-032](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-032>) · [K8S-033](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-033>) · [K8S-034](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-034>) · [K8S-035](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-035>)

**Traffic and discovery** · [K8S-021](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-021>) · [K8S-022](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-022>) · [K8S-023](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-023>) · [K8S-024](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-024>) · [K8S-025](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-025>) · [K8S-026](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-026>) · [K8S-027](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-027>)

**Resources and scaling** · [K8S-036](<06 - Docker and Kubernetes Resources and scaling.md#k8s-036>) · [K8S-037](<06 - Docker and Kubernetes Resources and scaling.md#k8s-037>) · [K8S-038](<06 - Docker and Kubernetes Resources and scaling.md#k8s-038>) · [K8S-039](<06 - Docker and Kubernetes Resources and scaling.md#k8s-039>) · [K8S-040](<06 - Docker and Kubernetes Resources and scaling.md#k8s-040>) · [K8S-041](<06 - Docker and Kubernetes Resources and scaling.md#k8s-041>) · [K8S-042](<06 - Docker and Kubernetes Resources and scaling.md#k8s-042>)

**Configuration and releases** · [K8S-043](<07 - Docker and Kubernetes Configuration and releases.md#k8s-043>) · [K8S-044](<07 - Docker and Kubernetes Configuration and releases.md#k8s-044>) · [K8S-045](<07 - Docker and Kubernetes Configuration and releases.md#k8s-045>) · [K8S-046](<07 - Docker and Kubernetes Configuration and releases.md#k8s-046>) · [K8S-047](<07 - Docker and Kubernetes Configuration and releases.md#k8s-047>) · [K8S-048](<07 - Docker and Kubernetes Configuration and releases.md#k8s-048>) · [K8S-049](<07 - Docker and Kubernetes Configuration and releases.md#k8s-049>) · [K8S-050](<07 - Docker and Kubernetes Configuration and releases.md#k8s-050>)

**Runtime and storage** · [K8S-008](<02 - Docker and Kubernetes Runtime and storage.md#k8s-008>) · [K8S-009](<02 - Docker and Kubernetes Runtime and storage.md#k8s-009>) · [K8S-010](<02 - Docker and Kubernetes Runtime and storage.md#k8s-010>) · [K8S-011](<02 - Docker and Kubernetes Runtime and storage.md#k8s-011>) · [K8S-012](<02 - Docker and Kubernetes Runtime and storage.md#k8s-012>) · [K8S-013](<02 - Docker and Kubernetes Runtime and storage.md#k8s-013>)

## By exercise

**Compare** · [K8S-001](<01 - Docker and Kubernetes Images and builds.md#k8s-001>) · [K8S-028](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-028>) · [K8S-022](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-022>) · [K8S-043](<07 - Docker and Kubernetes Configuration and releases.md#k8s-043>) · [K8S-008](<02 - Docker and Kubernetes Runtime and storage.md#k8s-008>) · [K8S-004](<01 - Docker and Kubernetes Images and builds.md#k8s-004>) · [K8S-039](<06 - Docker and Kubernetes Resources and scaling.md#k8s-039>) · [K8S-011](<02 - Docker and Kubernetes Runtime and storage.md#k8s-011>) · [K8S-026](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-026>)

**Trace** · [K8S-014](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-014>) · [K8S-044](<07 - Docker and Kubernetes Configuration and releases.md#k8s-044>) · [K8S-023](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-023>) · [K8S-038](<06 - Docker and Kubernetes Resources and scaling.md#k8s-038>) · [K8S-010](<02 - Docker and Kubernetes Runtime and storage.md#k8s-010>) · [K8S-019](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-019>) · [K8S-027](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-027>) · [K8S-035](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-035>)

**Diagnose** · [K8S-021](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-021>) · [K8S-029](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-029>) · [K8S-037](<06 - Docker and Kubernetes Resources and scaling.md#k8s-037>) · [K8S-003](<01 - Docker and Kubernetes Images and builds.md#k8s-003>) · [K8S-030](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-030>) · [K8S-031](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-031>) · [K8S-009](<02 - Docker and Kubernetes Runtime and storage.md#k8s-009>) · [K8S-032](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-032>) · [K8S-024](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-024>) · [K8S-047](<07 - Docker and Kubernetes Configuration and releases.md#k8s-047>) · [K8S-040](<06 - Docker and Kubernetes Resources and scaling.md#k8s-040>) · [K8S-012](<02 - Docker and Kubernetes Runtime and storage.md#k8s-012>) · [K8S-034](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-034>) · [K8S-007](<01 - Docker and Kubernetes Images and builds.md#k8s-007>) · [K8S-042](<06 - Docker and Kubernetes Resources and scaling.md#k8s-042>)

**Explain** · [K8S-015](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-015>) · [K8S-036](<06 - Docker and Kubernetes Resources and scaling.md#k8s-036>) · [K8S-016](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-016>) · [K8S-005](<01 - Docker and Kubernetes Images and builds.md#k8s-005>) · [K8S-048](<07 - Docker and Kubernetes Configuration and releases.md#k8s-048>) · [K8S-020](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-020>)

**Design** · [K8S-002](<01 - Docker and Kubernetes Images and builds.md#k8s-002>) · [K8S-045](<07 - Docker and Kubernetes Configuration and releases.md#k8s-045>) · [K8S-018](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-018>) · [K8S-033](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-033>) · [K8S-025](<04 - Docker and Kubernetes Traffic and discovery.md#k8s-025>) · [K8S-041](<06 - Docker and Kubernetes Resources and scaling.md#k8s-041>) · [K8S-049](<07 - Docker and Kubernetes Configuration and releases.md#k8s-049>) · [K8S-050](<07 - Docker and Kubernetes Configuration and releases.md#k8s-050>)

**Choose** · [K8S-017](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-017>) · [K8S-046](<07 - Docker and Kubernetes Configuration and releases.md#k8s-046>)

**Evaluate** · [K8S-006](<01 - Docker and Kubernetes Images and builds.md#k8s-006>) · [K8S-013](<02 - Docker and Kubernetes Runtime and storage.md#k8s-013>)
