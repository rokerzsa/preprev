# AWS and Cloud Fundamentals coverage and prompt review

[Ranked questions](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

## Selection decisions

Start with a private application and revisit its compute, routing, identity, persistence, scaling, event delivery, failure domains and cost. Separate cloud service decisions from Kubernetes mechanics and incident command. End with a combined outage and payment scenario.

## Verification strategy

Check service claims against the linked official references. Recompute example capacity and cost figures and verify source navigation and practice prompts. No account access, deployments or live charges are needed. Defer rendered verification until the documents are complete.

| ID | Rank | Topic | Required demonstration |
| --- | ---: | --- | --- |
| [AWS-001](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-001>) | 1 | Networking and delivery | Trace DNS, edge, load balancer, application, database and evidence. |
| [AWS-009](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-009>) | 2 | Compute and scaling | Separate EC2, ECS, EKS, Fargate and Lambda responsibilities. |
| [AWS-002](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-002>) | 3 | Networking and delivery | Distinguish endpoints from NAT and check the return path. |
| [AWS-017](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-017>) | 4 | Identity and security | Use temporary workload credentials and prefix-scoped permissions. |
| [AWS-024](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-024>) | 5 | Storage and databases | Map object, block, file and transactional semantics to persistence. |
| [AWS-038](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-038>) | 6 | Resilience and recovery | Separate failover, read throughput and recovery after deletion. |
| [AWS-003](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-003>) | 7 | Networking and delivery | Trace IPv4 routing, addressing and filtering. |
| [AWS-032](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-032>) | 8 | Messaging and events | Separate buffering, fan-out, routing and replay. |
| [AWS-018](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-018>) | 9 | Identity and security | Identify the actual principal and evaluate all relevant policy layers. |
| [AWS-010](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-010>) | 10 | Compute and scaling | Match routing, protocol and API management needs. |
| [AWS-004](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-004>) | 11 | Networking and delivery | Explain state tracking and return ports. |
| [AWS-025](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-025>) | 12 | Storage and databases | Compare transactions, key design and query flexibility. |
| [AWS-011](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-011>) | 13 | Compute and scaling | Calculate usable capacity, startup delay and connection limits. |
| [AWS-039](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-039>) | 14 | Resilience and recovery | Identify independent failure boundaries and shared dependencies. |
| [AWS-045](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-045>) | 15 | Operations and cost | Attribute unit costs to service usage and test savings. |
| [AWS-033](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-033>) | 16 | Messaging and events | Trace visibility, acknowledgements and idempotency. |
| [AWS-019](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-019>) | 17 | Identity and security | Separate trust, permissions and principal lifetime. |
| [AWS-012](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-012>) | 18 | Compute and scaling | Reason about duration, initialization, concurrency and downstream limits. |
| [AWS-026](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-026>) | 19 | Storage and databases | Use scoped upload sessions, multipart completion and verification. |
| [AWS-046](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-046>) | 20 | Operations and cost | Correlate resource metrics, API activity and request spans. |
| [AWS-005](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-005>) | 21 | Networking and delivery | Define origin routing, cache keys and cache eligibility. |
| [AWS-027](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-027>) | 22 | Storage and databases | Investigate hot keys, indexes and request reasons. |
| [AWS-020](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-020>) | 23 | Identity and security | Coordinate secret versions, pools and new connections. |
| [AWS-034](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-034>) | 24 | Messaging and events | Explain message groups, deduplication and throughput trade-offs. |
| [AWS-040](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-040>) | 25 | Resilience and recovery | Choose a recovery point, isolate the restore and reconcile later changes. |
| [AWS-013](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-013>) | 26 | Compute and scaling | Separate launch identity, dependencies, connectivity and runtime failures. |
| [AWS-006](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-006>) | 27 | Networking and delivery | Trace destination routes, private DNS, policies and cost. |
| [AWS-028](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-028>) | 28 | Storage and databases | Separate origin consistency, caches and multi-object publication. |
| [AWS-021](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-021>) | 29 | Identity and security | Check object and key authorization independently. |
| [AWS-041](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-041>) | 30 | Resilience and recovery | Calculate surviving capacity and trace hidden zonal dependencies. |
| [AWS-047](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-047>) | 31 | Operations and cost | Tie business signals to diagnosis, urgency and ownership. |
| [AWS-035](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-035>) | 32 | Messaging and events | Isolate causes and pace replay against spare capacity. |
| [AWS-014](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-014>) | 33 | Compute and scaling | Separate interruptibility, steady demand and capacity guarantees. |
| [AWS-029](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-029>) | 34 | Storage and databases | Relate function concurrency, pooling, proxy limits and backpressure. |
| [AWS-007](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-007>) | 35 | Networking and delivery | Distinguish routed connectivity from service exposure. |
| [AWS-022](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-022>) | 36 | Identity and security | Trace cross-account role assumption, trust and resource permissions. |
| [AWS-030](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-030>) | 37 | Storage and databases | Use retrieval time, object age, recovery needs and total cost. |
| [AWS-036](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-036>) | 38 | Messaging and events | Protect object versions and publish results conditionally. |
| [AWS-048](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-048>) | 39 | Operations and cost | Attribute bytes, compare endpoint paths and preserve resilience. |
| [AWS-042](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-042>) | 40 | Resilience and recovery | Evaluate recovery targets against measured restoration behavior. |
| [AWS-015](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-015>) | 41 | Compute and scaling | Distinguish placement, readiness and downstream saturation. |
| [AWS-023](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-023>) | 42 | Identity and security | Allocate patching, application, data and configuration responsibilities. |
| [AWS-037](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-037>) | 43 | Messaging and events | Compare coordination, compensation and observability. |
| [AWS-008](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-008>) | 44 | Networking and delivery | Use load balancer and target evidence to locate the failing hop. |
| [AWS-031](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-031>) | 45 | Storage and databases | Identify cacheable work, invalidation and fallback limits. |
| [AWS-049](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-049>) | 46 | Operations and cost | Define account isolation, deployment identities and controlled configuration. |
| [AWS-043](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-043>) | 47 | Resilience and recovery | Handle stale pools, DNS changes and uncertain commits. |
| [AWS-016](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-016>) | 48 | Compute and scaling | Quantify parallelism and retry-safe work units. |
| [AWS-050](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-050>) | 49 | Operations and cost | Compare operating effort, support, migration and measured reliability. |
| [AWS-044](<SDE II AWS and Cloud Fundamentals - Ranked Questions.md#aws-044>) | 50 | Resilience and recovery | Integrate private routing, identity, durability, recovery and cost. |
