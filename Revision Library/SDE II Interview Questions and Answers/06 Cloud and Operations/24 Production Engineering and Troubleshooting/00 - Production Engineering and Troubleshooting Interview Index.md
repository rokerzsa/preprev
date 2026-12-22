# Production Engineering and Troubleshooting interview index

[Master question index](<../../00.01 - Master Question Index.md>) · [All interview routes](<../../00.00 - Start Here.md>)

These are fictional incidents. State the scope, expected evidence and safe mitigation before opening the worked result. Explain how you would communicate and prevent recurrence. Try the [eight staged incident simulations](<../Incident Simulations/00 - Incident Simulation Index.md>). Try the question before opening the answer. Ranks reflect study priority.

## Ranks 1 to 10

**1.** [PROD-001](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-001>) · Customers report checkout failures after a deployment. What do you do in the first five minutes?

**2.** [PROD-002](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-002>) · Average latency is stable but p99 doubled for one tenant. How do you isolate the cause?

**3.** [PROD-021](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-021>) · Why did checkout start returning 503s?

**4.** [PROD-030](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-030>) · The database pool is exhausted and adding API replicas makes it worse. What next?

**5.** [PROD-011](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-011>) · A Java service is using several cores and requests are slow. How do you find the hot code?

**6.** [PROD-003](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-003>) · Where would you look for logs on AWS if a failing request ID is missing from the application logs?

**7.** [PROD-012](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-012>) · A Java container is killed but its heap graph looks normal. How would you investigate?

**8.** [PROD-022](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-022>) · How would you distinguish a 500, 502, 503 and 504 in a multi-hop request path?

**9.** [PROD-013](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-013>) · Heap usage keeps climbing. What would convince you there is a memory leak?

**10.** [PROD-031](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-031>) · Kafka consumer lag is growing. Would you immediately add consumers?

## Ranks 11 to 25

**11.** [PROD-004](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-004>) · What should wake an on-call engineer, and how would you set an alert for low traffic?

**12.** [PROD-032](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-032>) · Redis fails during peak traffic. How do you protect the database and preserve checkout?

**13.** [PROD-023](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-023>) · A Pod repeatedly restarts after a release. How would you distinguish an application exit from a probe failure?

**14.** [PROD-014](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-014>) · Linux shows a high load average but CPU usage is modest. What does that suggest?

**15.** [PROD-015](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-015>) · A filesystem stays full after a large log was deleted. How do you explain and fix it?

**16.** [PROD-033](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-033>) · A database migration coincides with write timeouts. How would you restore service safely?

**17.** [PROD-005](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-005>) · How do metrics, logs and traces work together during an incident?

**18.** [PROD-024](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-024>) · A dependency times out and retries multiply traffic. How do you contain the cascade?

**19.** [PROD-039](<05 - Production Engineering and Troubleshooting Reliability and capacity.md#prod-039>) · How would you load-test an API before a tenfold morning surge?

**20.** [PROD-045](<06 - Production Engineering and Troubleshooting Recovery and ownership.md#prod-045>) · The graphs are green again but orders remain pending. Can you close the incident?

**21.** [PROD-016](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-016>) · A service reports too many open files. How do you distinguish leaks from legitimate concurrency?

**22.** [PROD-025](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-025>) · The process is alive but clients see connection refused or timeouts. How do you narrow it down?

**23.** [PROD-034](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-034>) · Database CPU is low but query latency is high. What evidence would you seek?

**24.** [PROD-040](<05 - Production Engineering and Troubleshooting Reliability and capacity.md#prod-040>) · How do you turn a 99.9% SLO into an error budget and a release decision?

**25.** [PROD-006](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-006>) · Users say the page is slow but the API dashboard looks healthy. What could the dashboard miss?

## Ranks 26 to 50

**26.** [PROD-026](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-026>) · A deployment succeeds but only some instances use the new configuration. How would you prove drift?

**27.** [PROD-027](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-027>) · Database authentication failures start after secret rotation. How do you recover without a restart storm?

**28.** [PROD-017](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-017>) · The disk has free bytes but the application cannot create files. What else can run out?

**29.** [PROD-018](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-018>) · A Linux service gets permission denied after deployment. How do you debug it without broadening access blindly?

**30.** [PROD-035](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-035>) · A payment timed out and the reconciliation job failed. How do you recover the actual outcomes?

**31.** [PROD-041](<05 - Production Engineering and Troubleshooting Reliability and capacity.md#prod-041>) · How would you estimate safe capacity from throughput, latency and concurrency?

**32.** [PROD-046](<06 - Production Engineering and Troubleshooting Recovery and ownership.md#prod-046>) · How would you handle an Availability Zone outage when surviving capacity is insufficient?

**33.** [PROD-047](<06 - Production Engineering and Troubleshooting Recovery and ownership.md#prod-047>) · How would you meet a five-minute RPO and thirty-minute RTO after losing a Region?

**34.** [PROD-007](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-007>) · Logs disappear from CloudWatch while the service still handles requests. What do you inspect?

**35.** [PROD-019](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-019>) · The Java service has low CPU and no throughput. How do you distinguish a deadlock from a saturated executor?

**36.** [PROD-036](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-036>) · How do you drain a large queue without causing a second incident?

**37.** [PROD-042](<05 - Production Engineering and Troubleshooting Reliability and capacity.md#prod-042>) · Cloud spend spikes overnight without more successful requests. How do you triage it?

**38.** [PROD-028](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-028>) · A release breaks old clients but server status codes look normal. How would you isolate and mitigate it?

**39.** [PROD-008](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-008>) · How do you lead a major incident and communicate while the cause is unknown?

**40.** [PROD-020](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-020>) · How do you stop a Java process gracefully on Linux, and what if it will not exit?

**41.** [PROD-009](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-009>) · Two dashboards disagree about the error rate. Which would you trust?

**42.** [PROD-037](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-037>) · Customers see stale data after a successful update. How do you find the stale layer?

**43.** [PROD-043](<05 - Production Engineering and Troubleshooting Reliability and capacity.md#prod-043>) · How do you distinguish a brief burst from sustained capacity exhaustion?

**44.** [PROD-048](<06 - Production Engineering and Troubleshooting Recovery and ownership.md#prod-048>) · How would you restore accidentally deleted records without overwriting valid later orders?

**45.** [PROD-029](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-029>) · One region sees intermittent TLS failures after a certificate renewal. How do you narrow the fault?

**46.** [PROD-010](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-010>) · What telemetry would you add when a single customer report cannot be reproduced?

**47.** [PROD-038](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-038>) · How would you detect and repair duplicate events after a consumer restart?

**48.** [PROD-044](<05 - Production Engineering and Troubleshooting Reliability and capacity.md#prod-044>) · A load test passed, but production saturated at half the tested throughput. Why?

**49.** [PROD-049](<06 - Production Engineering and Troubleshooting Recovery and ownership.md#prod-049>) · What should a useful post-incident review contain, and how do you prove prevention work helped?

**50.** [PROD-050](<06 - Production Engineering and Troubleshooting Recovery and ownership.md#prod-050>) · An outage combines rising latency, retries, failed payments and a growing backlog. Walk through recovery in order.

## By topic

**Triage and telemetry** · [PROD-001](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-001>) · [PROD-002](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-002>) · [PROD-003](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-003>) · [PROD-004](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-004>) · [PROD-005](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-005>) · [PROD-006](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-006>) · [PROD-007](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-007>) · [PROD-008](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-008>) · [PROD-009](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-009>) · [PROD-010](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-010>)

**Traffic and releases** · [PROD-021](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-021>) · [PROD-022](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-022>) · [PROD-023](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-023>) · [PROD-024](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-024>) · [PROD-025](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-025>) · [PROD-026](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-026>) · [PROD-027](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-027>) · [PROD-028](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-028>) · [PROD-029](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-029>)

**Data and queues** · [PROD-030](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-030>) · [PROD-031](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-031>) · [PROD-032](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-032>) · [PROD-033](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-033>) · [PROD-034](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-034>) · [PROD-035](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-035>) · [PROD-036](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-036>) · [PROD-037](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-037>) · [PROD-038](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-038>)

**JVM and Linux** · [PROD-011](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-011>) · [PROD-012](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-012>) · [PROD-013](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-013>) · [PROD-014](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-014>) · [PROD-015](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-015>) · [PROD-016](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-016>) · [PROD-017](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-017>) · [PROD-018](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-018>) · [PROD-019](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-019>) · [PROD-020](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-020>)

**Reliability and capacity** · [PROD-039](<05 - Production Engineering and Troubleshooting Reliability and capacity.md#prod-039>) · [PROD-040](<05 - Production Engineering and Troubleshooting Reliability and capacity.md#prod-040>) · [PROD-041](<05 - Production Engineering and Troubleshooting Reliability and capacity.md#prod-041>) · [PROD-042](<05 - Production Engineering and Troubleshooting Reliability and capacity.md#prod-042>) · [PROD-043](<05 - Production Engineering and Troubleshooting Reliability and capacity.md#prod-043>) · [PROD-044](<05 - Production Engineering and Troubleshooting Reliability and capacity.md#prod-044>)

**Recovery and ownership** · [PROD-045](<06 - Production Engineering and Troubleshooting Recovery and ownership.md#prod-045>) · [PROD-046](<06 - Production Engineering and Troubleshooting Recovery and ownership.md#prod-046>) · [PROD-047](<06 - Production Engineering and Troubleshooting Recovery and ownership.md#prod-047>) · [PROD-048](<06 - Production Engineering and Troubleshooting Recovery and ownership.md#prod-048>) · [PROD-049](<06 - Production Engineering and Troubleshooting Recovery and ownership.md#prod-049>) · [PROD-050](<06 - Production Engineering and Troubleshooting Recovery and ownership.md#prod-050>)

## By exercise

**Diagnose** · [PROD-001](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-001>) · [PROD-002](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-002>) · [PROD-021](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-021>) · [PROD-030](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-030>) · [PROD-011](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-011>) · [PROD-012](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-012>) · [PROD-013](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-013>) · [PROD-031](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-031>) · [PROD-032](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-032>) · [PROD-023](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-023>) · [PROD-014](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-014>) · [PROD-015](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-015>) · [PROD-033](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-033>) · [PROD-024](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-024>) · [PROD-016](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-016>) · [PROD-034](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-034>) · [PROD-006](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-006>) · [PROD-026](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-026>) · [PROD-027](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-027>) · [PROD-017](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-017>) · [PROD-007](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-007>) · [PROD-019](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-019>) · [PROD-042](<05 - Production Engineering and Troubleshooting Reliability and capacity.md#prod-042>) · [PROD-028](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-028>) · [PROD-037](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-037>) · [PROD-029](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-029>) · [PROD-038](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-038>)

**Trace** · [PROD-003](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-003>) · [PROD-045](<06 - Production Engineering and Troubleshooting Recovery and ownership.md#prod-045>) · [PROD-025](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-025>) · [PROD-018](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-018>) · [PROD-035](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-035>) · [PROD-008](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-008>) · [PROD-048](<06 - Production Engineering and Troubleshooting Recovery and ownership.md#prod-048>)

**Compare** · [PROD-022](<03 - Production Engineering and Troubleshooting Traffic and releases.md#prod-022>) · [PROD-043](<05 - Production Engineering and Troubleshooting Reliability and capacity.md#prod-043>)

**Design** · [PROD-004](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-004>) · [PROD-039](<05 - Production Engineering and Troubleshooting Reliability and capacity.md#prod-039>) · [PROD-046](<06 - Production Engineering and Troubleshooting Recovery and ownership.md#prod-046>) · [PROD-047](<06 - Production Engineering and Troubleshooting Recovery and ownership.md#prod-047>) · [PROD-036](<04 - Production Engineering and Troubleshooting Data and queues.md#prod-036>) · [PROD-010](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-010>) · [PROD-049](<06 - Production Engineering and Troubleshooting Recovery and ownership.md#prod-049>) · [PROD-050](<06 - Production Engineering and Troubleshooting Recovery and ownership.md#prod-050>)

**Explain** · [PROD-005](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-005>) · [PROD-020](<02 - Production Engineering and Troubleshooting JVM and Linux.md#prod-020>)

**Evaluate** · [PROD-040](<05 - Production Engineering and Troubleshooting Reliability and capacity.md#prod-040>) · [PROD-041](<05 - Production Engineering and Troubleshooting Reliability and capacity.md#prod-041>) · [PROD-009](<01 - Production Engineering and Troubleshooting Triage and telemetry.md#prod-009>) · [PROD-044](<05 - Production Engineering and Troubleshooting Reliability and capacity.md#prod-044>)
