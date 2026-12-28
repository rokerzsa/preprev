# 06 · Cloud infrastructure and platform engineering

[Inventory](06-cloud.md) · [Goal](goal-review-plan.md) · [Manual checks](manual-checks.md)

Source findings follow the inventory order. All reader and diagram checks await manual verification.

| Order | Topic | Finding and disposition | Manual check |
|---:|---|---|---|
| 001 | 00.01 Start Here | Local IDs and operation identity are separated. Retained. | Replay A,A,B,replace A,A,B and expect 1,2,1,1,2. |
| 002 | 00.00 Reading Index | The 15-module route includes a separate symptom index. Retained. | Follow the missing address path after binding. |
| 003 | 00.02 Course Intent | The rubric asks for competing explanations. Retained. | Separate restart from a first request on another replica. |
| 004 | 00.03 Overall Roadmap | Control and serving paths are distinct. Retained. | Trace a live request while a new node registers. |
| 005 | 00.04 Syllabus | Exit tasks cover placement through incident assessment. Retained. | Pick the regional failure exercise before opening its comparison. |
| 006 | 00.05 Interview Practice | Zone recovery and export retry estimates agree with the workloads. Retained. | After 30 seconds with 15 workers, derive 7,250 remaining exports and 17 required workers. |
| 007 | 00.06 Production Troubleshooting | Moved the diagram revealing the listener fault into the answer. | Keep the hint closed and predict why loopback can pass while forwarding fails. |
| 008 | 01.00 Linux and Compute Fundamentals | Separates worker time and CPU time. Retained. | Four occupied workers can finish 20/s using 10% of one CPU. |
| 009 | 01.01 Processes Threads and Sockets | Connection and response order can diverge. Retained. | Reuse descriptor 4 and explain why counter 2 can arrive first. |
| 010 | 01.02 CPU Time and Memory Limits | Supplied the 60% utilization assumption before the sizing question. | Derive two CPU-seconds/s and round up to four cores. |
| 011 | 01.03 Isolation and Shutdown | Drain limits and counter lifetime are separate. Retained. | Compare 2 and 5 seconds for a response needing 2.5 seconds. |
| 012 | 01.04 File Descriptors and Page Faults | Proxy limits and major faults have different signals. Retained. | Compare 450 dedicated pairs with 860 pooled client sockets. |
| 013 | 02.00 Docker and Containerization | The contract changes from a fixed label to an observed version. Retained. | Explain how matching images return different answers. |
| 014 | 02.01 Build a Java Image | Layer and container lifetimes are distinguished. Retained. | Move a tag, restart A, then replace A and compare its file. |
| 015 | 02.02 Run and Inspect a Container | Port mapping and internal listener scopes agree. Retained. | Route to B via 18081 then bind only its loopback. |
| 016 | 02.03 Replace a Running Service | Handoff checks capacity as well as readiness. Retained. | At 120/s with one 80/s reader identify the 40/s shortfall and follow the session link. |
| 017 | 02.04 Compose and Persistent Dependencies | Replaced a mislabeled startup diagram and aligned runtime calls with the optional cache and outbox. | Remove the broker. The relay waits while the writer can still commit bounded work. Remove Redis and trace a database read. |
| 018 | 03.00 Infrastructure Networking | Retained the request path and bypass comparison. | Name the DNS, TLS and proxy stages skipped by a direct backend call. |
| 019 | 03.01 Subnets Bridges and Routes | Retained the subnet split and translation example. | Place 10.4.8.149 in the upper /25 and reverse the port mapping from 61000 to 51000. |
| 020 | 03.02 DNS TCP and TLS | Retained the cold and warm timing comparison. | Recover 160 ms and 65 ms. Explain why TTL expiry leaves an open connection intact. |
| 021 | 03.03 Proxies and Connection Pools | Retained session recovery and pool saturation. | Reauthorize the shared cart on another replica. At 260/s against 200/s, expect 300 waiting after five seconds without shedding. |
| 022 | 04.00 Kubernetes Architecture | Retained the missing Pod investigation. | Inspect the replica target, ReplicaSet and admission before seeking container logs. |
| 023 | 04.01 API Admission and Desired State | Added a folded answer distinguishing the Git author, controller and impersonated identity. | Change the submitting identity. Identify the permissions needed for impersonation and for the operation. |
| 024 | 04.02 Controllers Scheduling and Startup | Retained the distinction between scheduled and serving capacity. | At 12 seconds count only one routed replica at 80/s. |
| 025 | 04.03 Control Plane and Node Failure | Retained the partition and fencing example. | After installing epoch 9, explain why storage rejects a write from epoch 8. |
| 026 | 05.00 Workload Management | Separated controller choice from proxy placement in the exercise. | Pair the scheduled export with a CronJob and Job. Place the local proxy beside the app. |
| 027 | 05.01 Choose a Workload Controller | Retained stable identity and sidecar cost examples. | Compare 5,000 MiB with the 4,096 MiB allowance. Explain why a stable name cannot fence a writer. |
| 028 | 05.02 Configuration and Probes | Retained probe timeline and configuration reload. | Recover at 150 s without restarting. Contrast the deadlock at 200 s. |
| 029 | 05.03 Rollouts Drains and Disruptions | Retained distinct rollout and eviction budgets. | Compare 130 connections with 110 allowed and block a voluntary eviction at nine healthy pods. |
| 030 | 06.00 Cluster Networking and Storage | Retained routing and storage paths. | Distinguish membership updates from packets and identify which pod mounts the disk. |
| 031 | 06.01 Pod Addresses and Service Discovery | Retained selector failure and cached connection contrast. | Explain how R8 can be ready and absent from the endpoints while DNS still works. |
| 032 | 06.02 Gateways Policies and Meshes | Added a folded answer separating connectivity, route permissions and listener acceptance. | Permit HTTPRoute creation but exclude the namespace at the listener. Inspect the parent status. |
| 033 | 06.03 Volumes Claims and Topology | Retained the topology and recovery distinction. | Reject eight available CPUs in B for the A disk. Identify the missing data on a fresh volume. |
| 034 | 07.00 Scheduling and Autoscaling | Retained the capacity funnel. | Account for each drop from 20 desired to eight receiving requests. |
| 035 | 07.01 Resource Fit and Placement | Retained eligibility before scoring. | Switch weights to move the winner from A4 to A5 without admitting B1. |
| 036 | 07.02 Pod Scaling and Queue Demand | Retained the difference between metric target and deadline. | Derive six from visible depth, nine with immediate readiness and eleven with delayed capacity. |
| 037 | 07.03 Node Provisioning and Stability | Moved the warm minimum behind a separate attempt. | With new capacity late, derive nine total. Separately drain 36,000 units at 100/s in six minutes. |
| 038 | 08.00 Cloud Infrastructure | Retained the single egress dependency. | Remove A. Compare a warm private lookup with a public image pull in B. |
| 039 | 08.01 Regions Subnets and Traffic | Retained subnet and machine ceilings. | Derive 96 remaining subnet slots and reduce to 80 under the attachment limit. |
| 040 | 08.02 Compute Identity and Storage | Retained three identities and storage choices. | Separate a registry pull from object publication and identify the denied actor. |
| 041 | 08.03 Capacity Cost and Interruption | Supplied successful output counts and a folded cost comparison. | Compare 0.022 with 0.020 per success despite lower hourly spend. |
| 042 | 09.00 Amazon EKS | Added a placement and delayed recovery check to the A7 burst. | Count fourteen original slots. After a 30-second recovery delay, compare 1,167/s required with 1,120/s available. |
| 043 | 09.01 Managed Clusters and Compute Choices | Retained host collector constraints and cost crossover. | Derive 120 billable pod-hours and reconsider if every export needs a node collector. |
| 044 | 09.02 Pod Networking and Identity | Added a folded check for the caller on a denied object read. | Compare the observed role session with the intended application identity. |
| 045 | 09.03 Provisioning and Upgrades | Retained group fit and single attachment caveat. | Reject four CPUs in B and eight in A. Add eight in B and explain the remaining storage interruption. |
| 046 | 10.00 Infrastructure and Delivery | Corrected the diagram so the gateway controller configures the proxy and the proxy carries requests. | Trace a client read without crossing the controller. Reverse routing while leaving the image deployed. |
| 047 | 10.01 Terraform State and Drift | Retained the subnet overlap calculation. | Keep 30 serving in 45 slots. With two held back, replace in batches of 13, 13 and 4. |
| 048 | 10.02 Manifests Artifacts and GitOps | Retained separate route, admission, quota and workload checks. | At 28 of 30 requested CPUs, admit two more one-CPU pods and inspect the third refusal. |
| 049 | 10.03 Progressive Delivery and Recovery | Retained the canary denominator and stop gate. | Compare 1.2% and 0.2% despite a 0.25% aggregate and pause R8. |
| 050 | 11.00 Fleets and Regions | Separated the passing fleet pilot from the paused A7 trial. | Lose one region and count twenty clusters. Keep the A7 pause in effect. |
| 051 | 11.01 Cells and Failure Domains | Corrected the outage heading to name the failed identity issuer. | At 12:02 distinguish an existing valid token from a client needing issuance. |
| 052 | 11.02 Discovery and Regional Routing | Retained the saved result across ownership transfer. | Reject epoch 27 after activation of 28 and return K at position 99. |
| 053 | 11.03 Rollout Waves and Evacuation | Retained weighted evacuation and A7 retry examples. | With extra attempts, B exceeds its regional limit by 55/s. In the separate zonal case the excess is 28/s. |
| 054 | 12.00 Production Reliability | Retained the independent admissions check. | With 60,000 outcomes for 80,000 admissions, hold the wave at 75% coverage. |
| 055 | 12.01 Metrics Traces and Coverage | Added a previous minute so rising demand is measurable. | Recover 1.5 then 2 jobs/s while waiting drops to 30. Separate 90% timely outcomes from queue health. |
| 056 | 12.02 Diagnose the Limiting Resource | Named the three load patterns before the question. | On paper separate a ramp, a brief spike and a soak losing 16 slots. |
| 057 | 12.03 Alerting and Incident Reconstruction | Marked the 400/s zones as a separate exercise. | Distinguish the 20× and 5× burn windows from the controlled delay. Abort at a 2.8-point gap. |
| 058 | 13.00 Google Scale Cluster Management | Retained the boundary between historical evidence and invented workloads. | Identify why high utilization cannot justify a tail latency regression. |
| 059 | 13.01 Borg Jobs and Cells | Retained separate admission, placement and execution decisions. | Pack both four-CPU tasks, then repeat with independent replica placement. |
| 060 | 13.02 Omega and Concurrent Scheduling | Supplied the missing slot state for the placement exercise. | Keep generation 12 and epoch 8 while machine revision 7 advances to 8. Reject four CPUs against two free. |
| 061 | 13.03 Reclamation and Maintenance | Retained the time-dependent reclaim comparison. | At five seconds compare 925 gradual units to 1,050 sudden units. |
| 062 | 14.00 Worked Designs | Moved the local rollback costs and commitments into the question. | With four discretionary units choose a two-unit cohort over a six-unit parallel rollback. |
| 063 | 14.01 Orchestration and Placement | Supplied both competing node proposals before the comparison. | Reject N at revision 8 and leave M with two CPUs after the grant. Reject the old epoch. |
| 064 | 14.02 Autoscaling and Provisioning | Retained the uncertain launch and changed-delay comparisons. | Without L3 expect 2,250 jobs left. At 40 seconds require six machines, then recompute AI with its own rates. |
| 065 | 14.03 Deployment and Fleet Controllers | Retained the permit and freshness guards. | Reject a window straddling activation and accept the next qualifying window only once. |
| 066 | 14.04 Discovery and Traffic Distribution | Retained atomic acquisition and separate expiry and drain clocks. | Stop new admissions at 18 and close remaining requests by 23. |
| 067 | 14.05 Tenant Capacity and Regional Failover | Retained disjoint grants and protected reserves. | Admit 3,000/s and defer 250/s per export tenant. Keep a silent region charged. |
| 068 | 14.06 When Does Owning Infrastructure Pay | Retained independent cash and recovery worksheets. | Check first savings at month 27, reject the 74-minute restore and compare the hybrid premium with the cap. |
| 069 | 15.00 Incident Retrospectives | Retained the folded reference list and neutral practice entry. | Use 00.05 first and predict two causes before opening the named case. |
| 070 | 15.01 Readiness Removes Every Endpoint | Moved demand and per-copy limits into the mitigation question. | Require eight for normal demand and nine to survive one loss. |
| 071 | 15.02 The Node Pool Cannot Grow | Retained the distinction between pool limit and unsuitable shape. | Fit two pods per machine and expect the first useful result at 11:09:35. |
| 072 | 15.03 Database Saturation During Rollout | Moved the proposed mitigation out of the diagnostic reveal. | At step three choose your own intervention. Then compare 240 proposed with 210 allowed and repeat with one A7 trial draining. |
| 073 | 15.04 GitOps Reverts a Repair | Retained the audit timeline and second reconciliation. | Distinguish a retained ten from a fresh write of ten. Verify eight on replacement after generation 45. |
| 074 | 15.05 Failover Overloads the Survivor | Retained the retry and reserve transfer. | Compare 3,100/s deferred without retries with 5,728/s under both constraints. Return to the neutral mock. |
