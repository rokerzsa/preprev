# Docker and Kubernetes — 50 ranked SDE II interview questions

[Coverage review](<SDE II Docker and Kubernetes - Coverage Review.md>) · [Ranking notes](#ranking-notes)

Follow one Java API from a container image to a serving endpoint. State what you would observe before making a change. IDs stay fixed across rank changes.

## Ranks 1 to 10

### K8S-001

**1.** How do a Docker image, a container and a virtual machine differ? What does a container actually isolate?

*Images and builds · Compare · Easy*

### K8S-014

**2.** Walk me from a Java commit to a Kubernetes Pod receiving its first request.

*Control plane and workloads · Trace · Medium*

### K8S-028

**3.** How do startup, readiness and liveness probes differ? Should a slow database cause restarts?

*Health and diagnosis · Compare · Medium*

### K8S-021

**4.** A Pod is Running and localhost works, but the API is unreachable. How do you find the broken hop?

*Traffic and discovery · Diagnose · Hard*

### K8S-015

**5.** Why use a Deployment instead of creating Pods directly? What does a ReplicaSet do?

*Control plane and workloads · Explain · Easy*

### K8S-002

**6.** How would you package a Java 21 service so the same small image runs in every environment?

*Images and builds · Design · Medium*

### K8S-036

**7.** How do Kubernetes CPU and memory requests and limits affect scheduling and runtime behavior?

*Resources and scaling · Explain · Medium*

### K8S-022

**8.** When would you use ClusterIP, NodePort, LoadBalancer, Ingress or Gateway API?

*Traffic and discovery · Compare · Easy*

### K8S-029

**9.** A Pod is in CrashLoopBackOff. What evidence would you collect before changing anything?

*Health and diagnosis · Diagnose · Medium*

### K8S-043

**10.** How do ConfigMaps and Secrets reach a container, and what happens when the values change?

*Configuration and releases · Compare · Easy*

## Ranks 11 to 20

### K8S-016

**11.** What happens in the Kubernetes control plane after you submit a Deployment?

*Control plane and workloads · Explain · Medium*

### K8S-037

**12.** The HPA added Pods but API latency rose. What would you inspect and calculate?

*Resources and scaling · Diagnose · Hard*

### K8S-003

**13.** Why does changing one Java file cause Docker to download every dependency again?

*Images and builds · Diagnose · Medium*

### K8S-044

**14.** During a rolling update, which versions serve requests and how do you know the rollout is healthy?

*Configuration and releases · Trace · Hard*

### K8S-030

**15.** A Pod stays Pending while the cluster dashboard shows free CPU. What could block placement?

*Health and diagnosis · Diagnose · Medium*

### K8S-008

**16.** What survives a container restart, Pod replacement or node loss? Compare writable layers, emptyDir and persistent volumes.

*Runtime and storage · Compare · Medium*

### K8S-031

**17.** A Java container is OOMKilled despite a healthy heap graph. How do you explain that?

*Health and diagnosis · Diagnose · Hard*

### K8S-023

**18.** How does one Pod find another service by name, and what happens when the backing Pods change?

*Traffic and discovery · Trace · Easy*

### K8S-017

**19.** When would you choose a StatefulSet, DaemonSet, Job or Deployment?

*Control plane and workloads · Choose · Easy*

### K8S-004

**20.** How do CMD, ENTRYPOINT, shell form and exec form change container behavior?

*Images and builds · Compare · Medium*

## Ranks 21 to 30

### K8S-009

**21.** A Docker container listens on port 8080. Why does opening localhost:8080 on the host fail?

*Runtime and storage · Diagnose · Easy*

### K8S-038

**22.** How does the Horizontal Pod Autoscaler calculate a replica count, and what can distort the result?

*Resources and scaling · Trace · Medium*

### K8S-045

**23.** How would you roll back a bad Kubernetes release without losing compatible database writes?

*Configuration and releases · Design · Hard*

### K8S-032

**24.** What causes ImagePullBackOff, and why might it happen only on newly added nodes?

*Health and diagnosis · Diagnose · Medium*

### K8S-005

**25.** How do image tags, digests and pull policies affect reproducibility?

*Images and builds · Explain · Medium*

### K8S-010

**26.** Walk me through a PersistentVolumeClaim from creation to a mounted filesystem.

*Runtime and storage · Trace · Medium*

### K8S-024

**27.** An Ingress returns 503 although the Service works inside the cluster. How do you investigate?

*Traffic and discovery · Diagnose · Hard*

### K8S-046

**28.** What problem does Helm solve, and how would you review a chart change before deployment?

*Configuration and releases · Choose · Medium*

### K8S-018

**29.** When should two containers share a Pod? Compare init containers, sidecars and separate services.

*Control plane and workloads · Design · Medium*

### K8S-039

**30.** How do horizontal scaling, vertical scaling and node autoscaling interact?

*Resources and scaling · Compare · Medium*

## Ranks 31 to 40

### K8S-033

**31.** How would you stop a Pod without dropping in-flight HTTP requests or duplicating a job?

*Health and diagnosis · Design · Hard*

### K8S-011

**32.** When would you choose a Docker bind mount, named volume or tmpfs mount?

*Runtime and storage · Compare · Easy*

### K8S-025

**33.** How would you restrict traffic so only an API can reach the database and still allow DNS?

*Traffic and discovery · Design · Hard*

### K8S-047

**34.** The same image digest works in staging but fails in production. How would you compare the environments?

*Configuration and releases · Diagnose · Medium*

### K8S-006

**35.** How would you harden a container image and its runtime without breaking Java startup?

*Images and builds · Evaluate · Medium*

### K8S-040

**36.** A container has high latency but low average CPU. Could CPU throttling still be responsible?

*Resources and scaling · Diagnose · Medium*

### K8S-019

**37.** How do Kubernetes Jobs and CronJobs handle retries, overlapping runs and missed schedules?

*Control plane and workloads · Trace · Medium*

### K8S-012

**38.** A stateful Pod cannot start after moving to another zone. Is the volume lost?

*Runtime and storage · Diagnose · Hard*

### K8S-048

**39.** How do service accounts, Kubernetes RBAC and AWS workload roles differ on EKS?

*Configuration and releases · Explain · Medium*

### K8S-034

**40.** How do you distinguish a node-pressure eviction from an application crash or a memory-limit kill?

*Health and diagnosis · Diagnose · Medium*

## Ranks 41 to 50

### K8S-026

**41.** What changes when a Service is headless, and when would you want direct Pod discovery?

*Traffic and discovery · Compare · Medium*

### K8S-041

**42.** How would you keep an API available through a node drain and a zone failure?

*Resources and scaling · Design · Hard*

### K8S-020

**43.** If Kubernetes uses containerd, can it still run images built with Docker?

*Control plane and workloads · Explain · Easy*

### K8S-007

**44.** A production image is several times larger than its JAR. How do you locate and remove unnecessary bytes?

*Images and builds · Diagnose · Medium*

### K8S-049

**45.** How would you release a new API version to a small share of users and decide whether to expand?

*Configuration and releases · Design · Medium*

### K8S-027

**46.** On EKS, how can an AWS load balancer route to a Pod, and why do target health and Pod readiness disagree?

*Traffic and discovery · Trace · Hard*

### K8S-013

**47.** How would you run a database on Kubernetes, and when would you choose managed RDS instead?

*Runtime and storage · Evaluate · Medium*

### K8S-042

**48.** Why can adding nodes fail to schedule a workload with affinity, taints or oversized requests?

*Resources and scaling · Diagnose · Medium*

### K8S-035

**49.** A rollout reports success while customers still get errors. How do you prove the new version actually serves traffic?

*Health and diagnosis · Trace · Hard*

### K8S-050

**50.** Design a safe EKS rollout for a Java API that starts slowly, scales under load and talks to RDS.

*Configuration and releases · Design · Hard*

## Ranking notes

The editorial order favors common deployment, debugging and capacity decisions. It does not measure employer-specific question frequency.
