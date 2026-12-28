# 06 · Cloud infrastructure and platform engineering

**Before the edits** · Evidence, line numbers and recommendations describe the original files. The links open today’s notes. See [changes and manual checks](manual-checks.md).

[Overview](README.md#file-review) · [Findings](findings.md) · [Previous course](05-ms.md) · [Next course](07-graph.md)

74 files reviewed · 74 site articles · 0 vault only · 24 used directly in the two directories

**Decision.** Preserve the thread from the request path to the fleet and the incident retrospectives. The 15 modules have a useful sequence of operational decisions. The main opportunity is to connect more general directory prompts to the right depth.

**Extend 02.03 and 03.03 together.** Send a second request to a different replica. Which state is still accessible, what happens on a drain and how does connection-level routing affect the outcome? Use one example for SD01.08, SD01.12 and AI1.20. Add one declining queue gauge to 12.01 and require an alert decision in 12.03.

**Rehearsal.** Give the A7 operator an unhealthy zone and a growing queue. Ask for surviving capacity, evidence for pausing the rollout and the signal for returning traffic. Then reuse the same demand curve with model startup delay.

## Ordered file review

The first column gives review order. File numbers in the links remain unchanged. Each row shows a source line or question to inspect and the result of the applicable checks. A partial route can need another reference even when this file works well. See the [review method](verification.md) for scope.

### Course pages

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 001 | [00.01 - Start Here](<../../Revision Library/Cloud Infrastructure and Platform Engineering/00.01 - Cloud Infrastructure and Platform Engineering - Start Here.md>)<br>Index or route | L10 · You deploy the same seat lookup twice. Both copies say they handled request 1. Both report process ID 1. Did a request run twice? | 5 linked notes | Retain the entry path. |
| 002 | [00.00 - Reading Index](<../../Revision Library/Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)<br>Index or route | L11 · First pass | 40 linked notes | Retain the entry path. |
| 003 | [00.02 - Course Intent](<../../Revision Library/Cloud Infrastructure and Platform Engineering/00.02 - Cloud Infrastructure and Platform Engineering - Course Intent.md>)<br>Index or route | L11 · What does a good answer sound like? | 16 linked notes | Retain the entry path. |
| 004 | [00.03 - Overall Roadmap](<../../Revision Library/Cloud Infrastructure and Platform Engineering/00.03 - Cloud Infrastructure and Platform Engineering - Overall Roadmap.md>)<br>Index or route | L52 · Choose a second pass | 28 linked notes | Retain the entry path. |
| 005 | [00.04 - Syllabus](<../../Revision Library/Cloud Infrastructure and Platform Engineering/00.04 - Cloud Infrastructure and Platform Engineering - Syllabus.md>)<br>Index or route | L13 · 01–02 · From a process to a replaceable service | 58 linked notes | Retain the entry path. |
| 006 | [00.05 - Interview Practice](<../../Revision Library/Cloud Infrastructure and Platform Engineering/00.05 - Cloud Infrastructure and Platform Engineering - Interview Practice.md>)<br>Rehearsal | L20 · B. Eight new readers are pending. Cluster CPU is 35% and queue age is climbing. Which observation would you request before… | 18 folded · 2 tables · diagram | Retain |
| 007 | [00.06 - Production Troubleshooting](<../../Revision Library/Cloud Infrastructure and Platform Engineering/00.06 - Cloud Infrastructure and Platform Engineering - Production Troubleshooting.md>)<br>Rehearsal | L50 · Retrospective · What did the rollback actually restore? | 3 folded · 2 tables · diagram | Retain |

### 01 Linux and Compute Fundamentals

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 008 | [01.00 - Linux and Compute Fundamentals](<../../Revision Library/Cloud Infrastructure and Platform Engineering/01 Linux and Compute Fundamentals/01.00 - Cloud Infrastructure and Platform Engineering - Linux and Compute Fundamentals.md>)<br>Module | L9 · What exactly starts when you run Java? | 1 folded · diagram | Retain |
| 009 | [01.01 - Processes Threads and Sockets](<../../Revision Library/Cloud Infrastructure and Platform Engineering/01 Linux and Compute Fundamentals/01.01 - Cloud Infrastructure and Platform Engineering - Processes Threads and Sockets.md>)<br>Lesson | L48 · Recall · If all four workers wait on storage, what does a low CPU reading tell you about available workers? | 1 folded · 1 table · diagram | Retain |
| 010 | [01.02 - CPU Time and Memory Limits](<../../Revision Library/Cloud Infrastructure and Platform Engineering/01 Linux and Compute Fundamentals/01.02 - Cloud Infrastructure and Platform Engineering - CPU Time and Memory Limits.md>)<br>Lesson | L21 · Which memory ran out? | 2 folded · 2 tables | Partial route · [SD09.01](system-design.md#group-9) |
| 011 | [01.03 - Isolation and Shutdown](<../../Revision Library/Cloud Infrastructure and Platform Engineering/01 Linux and Compute Fundamentals/01.03 - Cloud Infrastructure and Platform Engineering - Isolation and Shutdown.md>)<br>Lesson | L5 · Which machine does a process see? | 1 folded · 1 table · diagram | Retain |
| 012 | [01.04 - File Descriptors and Page Faults](<../../Revision Library/Cloud Infrastructure and Platform Engineering/01 Linux and Compute Fundamentals/01.04 - Cloud Infrastructure and Platform Engineering - File Descriptors and Page Faults.md>)<br>Lesson | L34 · How would you distinguish the two failures without restarting? | 1 folded · diagram | Retain |

### 02 Docker and Containerization

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 013 | [02.00 - Docker and Containerization](<../../Revision Library/Cloud Infrastructure and Platform Engineering/02 Docker and Containerization/02.00 - Cloud Infrastructure and Platform Engineering - Docker and Containerization.md>)<br>Module | L7 · To run the reader on a second machine, ship its code and compatible runtime together. Keep host settings and changing seat… | 1 folded · diagram | Retain |
| 014 | [02.01 - Build a Java Image](<../../Revision Library/Cloud Infrastructure and Platform Engineering/02 Docker and Containerization/02.01 - Cloud Infrastructure and Platform Engineering - Build a Java Image.md>)<br>Lesson | L31 · Why did a one-line change trigger a slow build? | 1 folded · 1 table · diagram | Retain |
| 015 | [02.02 - Run and Inspect a Container](<../../Revision Library/Cloud Infrastructure and Platform Engineering/02 Docker and Containerization/02.02 - Cloud Infrastructure and Platform Engineering - Run and Inspect a Container.md>)<br>Lesson | L52 · Recall · Two copies are reachable. Which copy gets the next request if the client still has an open connection to A? | 1 table · diagram | Strengthen · [SD09.02](system-design.md#group-9) |
| 016 | [02.03 - Replace a Running Service](<../../Revision Library/Cloud Infrastructure and Platform Engineering/02 Docker and Containerization/02.03 - Cloud Infrastructure and Platform Engineering - Replace a Running Service.md>)<br>Lesson | L30 · Interview follow-up · Can A actually stop? | 1 folded · 2 tables | Contrast surviving bytes with the ability of another replica to continue a session.<br>Partial route · [SD01.08](system-design.md#group-1) |
| 017 | [02.04 - Compose and Persistent Dependencies](<../../Revision Library/Cloud Infrastructure and Platform Engineering/02 Docker and Containerization/02.04 - Cloud Infrastructure and Platform Engineering - Compose and Persistent Dependencies.md>)<br>Lesson | L47 · Redis disappears and database demand quadruples. Should all instances restart? | 1 folded · 1 table · diagram | Retain |

### 03 Infrastructure Networking

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 018 | [03.00 - Infrastructure Networking](<../../Revision Library/Cloud Infrastructure and Platform Engineering/03 Infrastructure Networking/03.00 - Cloud Infrastructure and Platform Engineering - Infrastructure Networking.md>)<br>Module | L25 · A direct request to the backend succeeds. What did it bypass? | 1 folded · diagram | Retain |
| 019 | [03.01 - Subnets Bridges and Routes](<../../Revision Library/Cloud Infrastructure and Platform Engineering/03 Infrastructure Networking/03.01 - Cloud Infrastructure and Platform Engineering - Subnets Bridges and Routes.md>)<br>Lesson | L35 · New outbound connections fail during a burst while existing connections work. Is CPU the first suspect? | 1 folded · diagram | Retain |
| 020 | [03.02 - DNS TCP and TLS](<../../Revision Library/Cloud Infrastructure and Platform Engineering/03 Infrastructure Networking/03.02 - Cloud Infrastructure and Platform Engineering - DNS TCP and TLS.md>)<br>Lesson | L34 · Why can a new address work in a browser while a service still fails after the TTL? | 1 folded · 1 table · diagram | Retain for [SD01.09](system-design.md#group-1), [SD01.10](system-design.md#group-1) |
| 021 | [03.03 - Proxies and Connection Pools](<../../Revision Library/Cloud Infrastructure and Platform Engineering/03 Infrastructure Networking/03.03 - Cloud Infrastructure and Platform Engineering - Proxies and Connection Pools.md>)<br>Lesson | L30 · Which queue owns the missing time? | 1 folded · 1 table · diagram | Add a client bound to one backend and test a drain while the same HTTP/2 connection stays open.<br>Strengthen · [SD01.12](system-design.md#group-1) |

### 04 Kubernetes Architecture

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 022 | [04.00 - Kubernetes Architecture](<../../Revision Library/Cloud Infrastructure and Platform Engineering/04 Kubernetes Architecture/04.00 - Cloud Infrastructure and Platform Engineering - Kubernetes Architecture.md>)<br>Module | L33 · The Deployment exists but there are zero Pod objects. Should you inspect image pull logs first? | 1 folded · diagram | Retain |
| 023 | [04.01 - API Admission and Desired State](<../../Revision Library/Cloud Infrastructure and Platform Engineering/04 Kubernetes Architecture/04.01 - Cloud Infrastructure and Platform Engineering - API Admission and Desired State.md>)<br>Lesson | L42 · Two editors read the same resource and submit different full updates. Who wins? | 1 folded · 2 tables | Retain |
| 024 | [04.02 - Controllers Scheduling and Startup](<../../Revision Library/Cloud Infrastructure and Platform Engineering/04 Kubernetes Architecture/04.02 - Cloud Infrastructure and Platform Engineering - Controllers Scheduling and Startup.md>)<br>Lesson | L54 · What happens to existing work when controllers can no longer reach the API? | 1 folded · 1 table · diagram | Strengthen · [SD09.03](system-design.md#group-9) |
| 025 | [04.03 - Control Plane and Node Failure](<../../Revision Library/Cloud Infrastructure and Platform Engineering/04 Kubernetes Architecture/04.03 - Cloud Infrastructure and Platform Engineering - Control Plane and Node Failure.md>)<br>Lesson | L35 · Why not replace a node after one missed heartbeat? | 1 folded · 1 table · diagram | Retain |

### 05 Workload Management

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 026 | [05.00 - Workload Management](<../../Revision Library/Cloud Infrastructure and Platform Engineering/05 Workload Management/05.00 - Cloud Infrastructure and Platform Engineering - Workload Management.md>)<br>Module | L31 · An export worker stores a report and dies before its Job records success. Which layer prevents a duplicate report? | 1 folded · 1 table · diagram | Retain |
| 027 | [05.01 - Choose a Workload Controller](<../../Revision Library/Cloud Infrastructure and Platform Engineering/05 Workload Management/05.01 - Cloud Infrastructure and Platform Engineering - Choose a Workload Controller.md>)<br>Lesson | L17 · Should the proxy move with the reader? | 1 folded · 1 table · diagram | Retain for [SD06.15](system-design.md#group-6) |
| 028 | [05.02 - Configuration and Probes](<../../Revision Library/Cloud Infrastructure and Platform Engineering/05 Workload Management/05.02 - Cloud Infrastructure and Platform Engineering - Configuration and Probes.md>)<br>Lesson | L39 · The process is healthy but its optional recommendation service fails. Should it leave rotation? | 1 folded · 1 table · diagram | Retain for [SD07.15](system-design.md#group-7) |
| 029 | [05.03 - Rollouts Drains and Disruptions](<../../Revision Library/Cloud Infrastructure and Platform Engineering/05 Workload Management/05.03 - Cloud Infrastructure and Platform Engineering - Rollouts Drains and Disruptions.md>)<br>Lesson | L32 · A drain waits forever with three replicas and minAvailable three. What can you change? | 1 folded · 1 table | Retain |

### 06 Cluster Networking and Storage

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 030 | [06.00 - Cluster Networking and Storage](<../../Revision Library/Cloud Infrastructure and Platform Engineering/06 Cluster Networking and Storage/06.00 - Cloud Infrastructure and Platform Engineering - Cluster Networking and Storage.md>)<br>Module | L32 · A pod responds at its IP. Why might the public URL still return an error? | 1 folded · diagram | Retain |
| 031 | [06.01 - Pod Addresses and Service Discovery](<../../Revision Library/Cloud Infrastructure and Platform Engineering/06 Cluster Networking and Storage/06.01 - Cloud Infrastructure and Platform Engineering - Pod Addresses and Service Discovery.md>)<br>Lesson | L28 · The selector is fixed but one client keeps calling the old backend. Why? | 1 folded · 1 table | Retain |
| 032 | [06.02 - Gateways Policies and Meshes](<../../Revision Library/Cloud Infrastructure and Platform Engineering/06 Cluster Networking and Storage/06.02 - Cloud Infrastructure and Platform Engineering - Gateways Policies and Meshes.md>)<br>Lesson | L35 · Would you add a mesh just to canary public reads? | 1 folded · 1 table · diagram | Retain for [SD06.16](system-design.md#group-6) |
| 033 | [06.03 - Volumes Claims and Topology](<../../Revision Library/Cloud Infrastructure and Platform Engineering/06 Cluster Networking and Storage/06.03 - Cloud Infrastructure and Platform Engineering - Volumes Claims and Topology.md>)<br>Lesson | L42 · Zone A is unavailable for an hour. Can a new claim in B restore the seat database? | 1 folded · 1 table · diagram | Retain |

### 07 Scheduling and Autoscaling

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 034 | [07.00 - Scheduling and Autoscaling](<../../Revision Library/Cloud Infrastructure and Platform Engineering/07 Scheduling and Autoscaling/07.00 - Cloud Infrastructure and Platform Engineering - Scheduling and Autoscaling.md>)<br>Module | L42 · Why can the dashboard show 20 desired replicas, 12 running and only eight serving? | 1 folded · 1 table · diagram | Retain |
| 035 | [07.01 - Resource Fit and Placement](<../../Revision Library/Cloud Infrastructure and Platform Engineering/07 Scheduling and Autoscaling/07.01 - Cloud Infrastructure and Platform Engineering - Resource Fit and Placement.md>)<br>Lesson | L38 · Which constraint may change? | 2 folded · 2 tables | Retain |
| 036 | [07.02 - Pod Scaling and Queue Demand](<../../Revision Library/Cloud Infrastructure and Platform Engineering/07 Scheduling and Autoscaling/07.02 - Cloud Infrastructure and Platform Engineering - Pod Scaling and Queue Demand.md>)<br>Lesson | L40 · Why can queue depth fall while customers wait longer? | 1 folded · diagram | Retain |
| 037 | [07.03 - Node Provisioning and Stability](<../../Revision Library/Cloud Infrastructure and Platform Engineering/07 Scheduling and Autoscaling/07.03 - Cloud Infrastructure and Platform Engineering - Node Provisioning and Stability.md>)<br>Lesson | L36 · Would you scale to zero for a 200 ms interactive deadline? | 1 folded · 1 table | Retain |

### 08 Cloud Infrastructure

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 038 | [08.00 - Cloud Infrastructure](<../../Revision Library/Cloud Infrastructure and Platform Engineering/08 Cloud Infrastructure/08.00 - Cloud Infrastructure and Platform Engineering - Cloud Infrastructure.md>)<br>Module | L34 · Change one assumption. Both zones are healthy but the data owner now depends on one zonal gateway. How many independent paths exist? | 1 folded · diagram | Retain |
| 039 | [08.01 - Regions Subnets and Traffic](<../../Revision Library/Cloud Infrastructure and Platform Engineering/08 Cloud Infrastructure/08.01 - Cloud Infrastructure and Platform Engineering - Regions Subnets and Traffic.md>)<br>Lesson | L31 · Why can one zone run out with 25 unused addresses elsewhere? | 1 folded · 1 table | Strengthen · [SD09.13](system-design.md#group-9) |
| 040 | [08.02 - Compute Identity and Storage](<../../Revision Library/Cloud Infrastructure and Platform Engineering/08 Cloud Infrastructure/08.02 - Cloud Infrastructure and Platform Engineering - Compute Identity and Storage.md>)<br>Lesson | L38 · A machine replacement fixes an image pull but application reads still fail. What do you compare? | 1 folded · 1 table · diagram | Retain for [SD05.07](system-design.md#group-5) |
| 041 | [08.03 - Capacity Cost and Interruption](<../../Revision Library/Cloud Infrastructure and Platform Engineering/08 Cloud Infrastructure/08.03 - Cloud Infrastructure and Platform Engineering - Capacity Cost and Interruption.md>)<br>Lesson | L21 · Should a batch queue consume every idle machine? | 1 folded | Retain |

### 09 Amazon EKS

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 042 | [09.00 - Amazon EKS](<../../Revision Library/Cloud Infrastructure and Platform Engineering/09 Amazon EKS/09.00 - Cloud Infrastructure and Platform Engineering - Amazon EKS.md>)<br>Module | L11 · Why did adding pods fail to add capacity? | 3 folded · 2 tables · diagram | Retain |
| 043 | [09.01 - Managed Clusters and Compute Choices](<../../Revision Library/Cloud Infrastructure and Platform Engineering/09 Amazon EKS/09.01 - Cloud Infrastructure and Platform Engineering - Managed Clusters and Compute Choices.md>)<br>Lesson | L28 · A team wants less maintenance but needs a custom node image. What is your first question? | 1 folded · 1 table | Retain |
| 044 | [09.02 - Pod Networking and Identity](<../../Revision Library/Cloud Infrastructure and Platform Engineering/09 Amazon EKS/09.02 - Cloud Infrastructure and Platform Engineering - Pod Networking and Identity.md>)<br>Lesson | L44 · How would you transfer this diagnosis to GKE? | 1 folded · 1 table · diagram | Retain |
| 045 | [09.03 - Provisioning and Upgrades](<../../Revision Library/Cloud Infrastructure and Platform Engineering/09 Amazon EKS/09.03 - Cloud Infrastructure and Platform Engineering - Provisioning and Upgrades.md>)<br>Lesson | L43 · All new machines join but requests still time out. Is scaling successful? | 1 folded · diagram | Retain |

### 10 Infrastructure and Delivery

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 046 | [10.00 - Infrastructure and Delivery](<../../Revision Library/Cloud Infrastructure and Platform Engineering/10 Infrastructure and Delivery/10.00 - Cloud Infrastructure and Platform Engineering - Infrastructure and Delivery.md>)<br>Module | L29 · The Git commit is reverted. Which outcomes may remain? | 1 folded · diagram | Retain |
| 047 | [10.01 - Terraform State and Drift](<../../Revision Library/Cloud Infrastructure and Platform Engineering/10 Infrastructure and Delivery/10.01 - Cloud Infrastructure and Platform Engineering - Terraform State and Drift.md>)<br>Lesson | L27 · Two teams both manage desired node count. Why does it oscillate? | 1 folded · 1 table | Retain for [SD09.18](system-design.md#group-9) |
| 048 | [10.02 - Manifests Artifacts and GitOps](<../../Revision Library/Cloud Infrastructure and Platform Engineering/10 Infrastructure and Delivery/10.02 - Cloud Infrastructure and Platform Engineering - Manifests Artifacts and GitOps.md>)<br>Lesson | L63 · After overhead, 100 eligible CPUs remain. Reserve 20 for recovery, budget 50 for Seats and 30 for Reports. Reports has requested… | 2 folded · 1 table · diagram | Retain for [SD08.14](system-design.md#group-8), [SD09.07](system-design.md#group-9) |
| 049 | [10.03 - Progressive Delivery and Recovery](<../../Revision Library/Cloud Infrastructure and Platform Engineering/10 Infrastructure and Delivery/10.03 - Cloud Infrastructure and Platform Engineering - Progressive Delivery and Recovery.md>)<br>Lesson | L29 · What remains after reversal? | 1 folded · 1 table · diagram | Strengthen · [SD09.05](system-design.md#group-9) |

### 11 Fleets and Regions

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 050 | [11.00 - Fleets and Regions](<../../Revision Library/Cloud Infrastructure and Platform Engineering/11 Fleets and Regions/11.00 - Cloud Infrastructure and Platform Engineering - Fleets and Regions.md>)<br>Module | L31 · A configuration publisher is unavailable. Must every cell stop? | 1 folded · diagram | Retain |
| 051 | [11.01 - Cells and Failure Domains](<../../Revision Library/Cloud Infrastructure and Platform Engineering/11 Fleets and Regions/11.01 - Cloud Infrastructure and Platform Engineering - Cells and Failure Domains.md>)<br>Lesson | L28 · Would you give every tenant a separate cluster? | 1 folded · 1 table | Retain for [SD07.04](system-design.md#group-7) |
| 052 | [11.02 - Discovery and Regional Routing](<../../Revision Library/Cloud Infrastructure and Platform Engineering/11 Fleets and Regions/11.02 - Cloud Infrastructure and Platform Engineering - Discovery and Regional Routing.md>)<br>Lesson | L36 · DNS or a request proxy? | 1 folded · diagram | Strengthen · [SD10.09](system-design.md#group-10) |
| 053 | [11.03 - Rollout Waves and Evacuation](<../../Revision Library/Cloud Infrastructure and Platform Engineering/11 Fleets and Regions/11.03 - Cloud Infrastructure and Platform Engineering - Rollout Waves and Evacuation.md>)<br>Lesson | L36 · What if the dashboard averages every region together? | 1 folded · 1 table | Retain |

### 12 Production Reliability

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 054 | [12.00 - Production Reliability](<../../Revision Library/Cloud Infrastructure and Platform Engineering/12 Production Reliability/12.00 - Cloud Infrastructure and Platform Engineering - Production Reliability.md>)<br>Module | L27 · A collector loses one zone. The reported success rate improves. How should a rollout controller respond? | 1 folded · diagram | Retain |
| 055 | [12.01 - Metrics Traces and Coverage](<../../Revision Library/Cloud Infrastructure and Platform Engineering/12 Production Reliability/12.01 - Cloud Infrastructure and Platform Engineering - Metrics Traces and Coverage.md>)<br>Lesson | L36 · Can a sampled trace prove the failure rate? | 2 folded · 1 table | Show a falling queue gauge alongside a rising arrival counter. Reuse this in both directories.<br>Partial route · [SD05.16](system-design.md#group-5), [AI1.19](ai-engineering.md#group-1) |
| 056 | [12.02 - Diagnose the Limiting Resource](<../../Revision Library/Cloud Infrastructure and Platform Engineering/12 Production Reliability/12.02 - Cloud Infrastructure and Platform Engineering - Diagnose the Limiting Resource.md>)<br>Lesson | L34 · Which queue grew first, and what would weaken the storage hypothesis? | 2 folded · 2 tables | Strengthen · [SD09.11](system-design.md#group-9) |
| 057 | [12.03 - Alerting and Incident Reconstruction](<../../Revision Library/Cloud Infrastructure and Platform Engineering/12 Production Reliability/12.03 - Cloud Infrastructure and Platform Engineering - Alerting and Incident Reconstruction.md>)<br>Lesson | L27 · A7 release decision · Sign or hold? | 5 folded · 3 tables | Retain for [SD07.03](system-design.md#group-7), [SD07.11](system-design.md#group-7) |

### 13 Google Scale Cluster Management

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 058 | [13.00 - Google Scale Cluster Management](<../../Revision Library/Cloud Infrastructure and Platform Engineering/13 Google Scale Cluster Management/13.00 - Cloud Infrastructure and Platform Engineering - Google Scale Cluster Management.md>)<br>Module | L31 · A scheduler improves average utilization but doubles high-percentile latency. Which constraints were missing? | 1 folded · 1 table · diagram | Retain |
| 059 | [13.01 - Borg Jobs and Cells](<../../Revision Library/Cloud Infrastructure and Platform Engineering/13 Google Scale Cluster Management/13.01 - Cloud Infrastructure and Platform Engineering - Borg Jobs and Cells.md>)<br>Lesson | L35 · Why can a job pass admission but wait for a long time? | 1 folded · diagram | Retain |
| 060 | [13.02 - Omega and Concurrent Scheduling](<../../Revision Library/Cloud Infrastructure and Platform Engineering/13 Google Scale Cluster Management/13.02 - Cloud Infrastructure and Platform Engineering - Omega and Concurrent Scheduling.md>)<br>Lesson | L24 · Which other changes really conflict? | 1 folded · 1 table | Retain |
| 061 | [13.03 - Reclamation and Maintenance](<../../Revision Library/Cloud Infrastructure and Platform Engineering/13 Google Scale Cluster Management/13.03 - Cloud Infrastructure and Platform Engineering - Reclamation and Maintenance.md>)<br>Lesson | L13 · Can a safe final total hide a deadline miss? | 1 folded · 1 table | Retain |

### 14 Worked Designs

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 062 | [14.00 - Worked Designs](<../../Revision Library/Cloud Infrastructure and Platform Engineering/14 Worked Designs/14.00 - Cloud Infrastructure and Platform Engineering - Worked Designs.md>)<br>Module | L106 · A controller crashes after recording intent and before receiving a provider response. What must the next process find? | 10 folded · 1 table · diagram | Retain |
| 063 | [14.01 - Orchestration and Placement](<../../Revision Library/Cloud Infrastructure and Platform Engineering/14 Worked Designs/14.01 - Cloud Infrastructure and Platform Engineering - Orchestration and Placement.md>)<br>Lesson | L49 · Desired count drops to two while a launch is in flight. Can you immediately reallocate its CPUs? | 3 folded · 1 table · diagram | Retain |
| 064 | [14.02 - Autoscaling and Provisioning](<../../Revision Library/Cloud Infrastructure and Platform Engineering/14 Worked Designs/14.02 - Cloud Infrastructure and Platform Engineering - Autoscaling and Provisioning.md>)<br>Lesson | L51 · Demand falls to zero while the four machines boot. Cancel all four? | 3 folded · 2 tables · diagram | Compare the scale-up delay with the inference burst in AI 05.03. |
| 065 | [14.03 - Deployment and Fleet Controllers](<../../Revision Library/Cloud Infrastructure and Platform Engineering/14 Worked Designs/14.03 - Cloud Infrastructure and Platform Engineering - Deployment and Fleet Controllers.md>)<br>Lesson | L55 · Your controller restarts after sending a wave but before storing acknowledgements. What happens? | 3 folded · 2 tables · diagram | Retain |
| 066 | [14.04 - Discovery and Traffic Distribution](<../../Revision Library/Cloud Infrastructure and Platform Engineering/14 Worked Designs/14.04 - Cloud Infrastructure and Platform Engineering - Discovery and Traffic Distribution.md>)<br>Lesson | L46 · A proxy selects E just before drain and increments later. What invariant broke? | 3 folded · 1 table · diagram | Retain |
| 067 | [14.05 - Tenant Capacity and Regional Failover](<../../Revision Library/Cloud Infrastructure and Platform Engineering/14 Worked Designs/14.05 - Cloud Infrastructure and Platform Engineering - Tenant Capacity and Regional Failover.md>)<br>Lesson | L45 · C loses contact after accepting a reservation. Can B lend the same tenant capacity immediately? | 3 folded · 1 table · diagram | Transfer the second-tenant test to an inference quota and a cost ledger. |
| 068 | [14.06 - When Does Owning Infrastructure Pay](<../../Revision Library/Cloud Infrastructure and Platform Engineering/14 Worked Designs/14.06 - Cloud Infrastructure and Platform Engineering - When Does Owning Infrastructure Pay.md>)<br>Lesson | L63 · When does control justify a premium? | 3 folded · 2 tables | Retain for [SD09.14](system-design.md#group-9) |

### 15 Incident Retrospectives

| Order | Source and purpose | Evidence | Format or path | Decision |
|---:|---|---|---|---|
| 069 | [15.00 - Incident Retrospectives](<../../Revision Library/Cloud Infrastructure and Platform Engineering/15 Incident Retrospectives/15.00 - Cloud Infrastructure and Platform Engineering - Incident Retrospectives.md>)<br>Module | L25 · An incident ends immediately after a restart. What can the review claim? | 2 folded · diagram | Retain |
| 070 | [15.01 - Readiness Removes Every Endpoint](<../../Revision Library/Cloud Infrastructure and Platform Engineering/15 Incident Retrospectives/15.01 - Cloud Infrastructure and Platform Engineering - Readiness Removes Every Endpoint.md>)<br>Incident | L12 · Which test did those otherwise healthy processes fail? | 5 folded | Retain for [SD07.18](system-design.md#group-7) |
| 071 | [15.02 - The Node Pool Cannot Grow](<../../Revision Library/Cloud Infrastructure and Platform Engineering/15 Incident Retrospectives/15.02 - Cloud Infrastructure and Platform Engineering - The Node Pool Cannot Grow.md>)<br>Incident | L5 · Initial report. Eight new readers are pending. Cluster CPU is 35% and queue age is climbing. Which observation would you request… | 5 folded | Retain |
| 072 | [15.03 - Database Saturation During Rollout](<../../Revision Library/Cloud Infrastructure and Platform Engineering/15 Incident Retrospectives/15.03 - Cloud Infrastructure and Platform Engineering - Database Saturation During Rollout.md>)<br>Incident | L38 · Should a CPU autoscaler add more replicas during the incident? | 6 folded | Retain |
| 073 | [15.04 - GitOps Reverts a Repair](<../../Revision Library/Cloud Infrastructure and Platform Engineering/15 Incident Retrospectives/15.04 - Cloud Infrastructure and Platform Engineering - GitOps Reverts a Repair.md>)<br>Incident | L5 · Initial report. An emergency change improves the service briefly. Fresh processes later report the old value. The image digest… | 5 folded | Retain |
| 074 | [15.05 - Failover Overloads the Survivor](<../../Revision Library/Cloud Infrastructure and Platform Engineering/15 Incident Retrospectives/15.05 - Cloud Infrastructure and Platform Engineering - Failover Overloads the Survivor.md>)<br>Incident | L9 · Initial report. After a regional interruption, users recover briefly and then time out again. What evidence separates a shared… | 6 folded | Preserve the gradual return to A as a check that evacuation alone is incomplete. |
