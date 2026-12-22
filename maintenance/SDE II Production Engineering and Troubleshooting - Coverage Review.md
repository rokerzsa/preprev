# Production Engineering and Troubleshooting coverage and prompt review

[Ranked questions](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

## Selection decisions

Use the locked rank-three checkout scenario and cover the production case inventory. Embed Linux and JVM evidence in customer-facing investigations. Include incident command, recovery, telemetry, load testing, backups, capacity and cost.

## Verification strategy

Check source structure, Linux excerpt coverage and quantitative scenarios offline. Treat excerpts as simulated evidence. Defer website checks to the final audit.

| ID | Rank | Topic | Required demonstration |
| --- | ---: | --- | --- |
| [PROD-001](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-001>) | 1 | Triage and telemetry | Establish impact, ownership, containment and a recovery check. |
| [PROD-002](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-002>) | 2 | Triage and telemetry | Compare matched cohorts and identify the critical span. |
| [PROD-021](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-021>) | 3 | Traffic and releases | Use ALB target evidence, selectors, registrations and a real transaction. |
| [PROD-030](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-030>) | 4 | Data and queues | Quantify aggregate demand and distinguish leaks from slow transactions. |
| [PROD-011](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-011>) | 5 | JVM and Linux | Correlate per-thread CPU with JVM evidence. |
| [PROD-003](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-003>) | 6 | Triage and telemetry | Trace delivery and the first layer that observed the request. |
| [PROD-012](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-012>) | 7 | JVM and Linux | Separate cgroup memory, node pressure and JVM evidence. |
| [PROD-022](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-022>) | 8 | Traffic and releases | Identify status writer, target response and failure phase. |
| [PROD-013](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-013>) | 9 | JVM and Linux | Compare post-GC live sets, retention and bounded workload. |
| [PROD-031](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-031>) | 10 | Data and queues | Compare partition rates, skew, downstream limits and replay safety. |
| [PROD-004](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-004>) | 11 | Triage and telemetry | Choose an actionable user SLI and meaningful windows. |
| [PROD-032](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-032>) | 12 | Data and queues | Calculate fallback demand and prioritize correctness. |
| [PROD-023](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-023>) | 13 | Traffic and releases | Compare previous logs, events, termination reason and rollout change. |
| [PROD-014](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-014>) | 14 | JVM and Linux | Compare runnable work with blocked tasks and I/O evidence. |
| [PROD-015](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-015>) | 15 | JVM and Linux | Compare filesystem usage, visible files and deleted open descriptors. |
| [PROD-033](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-033>) | 16 | Data and queues | Check lock queues, compatibility and migration progress. |
| [PROD-005](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-005>) | 17 | Triage and telemetry | Connect cohort-level signals to a request and its components. |
| [PROD-024](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-024>) | 18 | Traffic and releases | Trace attempts, latency budgets and ambiguous writes. |
| [PROD-039](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-039>) | 19 | Reliability and capacity | Define arrival pattern, representative work and abort criteria. |
| [PROD-045](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-045>) | 20 | Recovery and ownership | Verify backlog, financial outcomes and communications. |
| [PROD-016](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-016>) | 21 | JVM and Linux | Inspect per-process limits, descriptor type and growth over time. |
| [PROD-025](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-025>) | 22 | Traffic and releases | Compare listener scope, routing and connection evidence. |
| [PROD-034](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-034>) | 23 | Data and queues | Separate acquisition, lock, I/O and query execution costs. |
| [PROD-040](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-040>) | 24 | Reliability and capacity | Calculate eligible failures, remaining allowance and burn. |
| [PROD-006](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-006>) | 25 | Triage and telemetry | Measure the end-to-end journey including the browser. |
| [PROD-026](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-026>) | 26 | Traffic and releases | Compare effective settings safely and repair mixed cohorts. |
| [PROD-027](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-027>) | 27 | Traffic and releases | Locate stale credentials, validate fresh connections and phase recovery. |
| [PROD-017](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-017>) | 28 | JVM and Linux | Check inode usage, quotas, mounts and permissions. |
| [PROD-018](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-018>) | 29 | JVM and Linux | Compare runtime identity, parent traversal, mounts and policy evidence. |
| [PROD-035](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-035>) | 30 | Data and queues | Classify uncertain operations and replay through idempotent transitions. |
| [PROD-041](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-041>) | 31 | Reliability and capacity | Use a stable measurement interval and identify the limiting resource. |
| [PROD-046](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-046>) | 32 | Recovery and ownership | Calculate the deficit, prioritize traffic and validate failover. |
| [PROD-047](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-047>) | 33 | Recovery and ownership | Measure data loss and customer recovery independently. |
| [PROD-007](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-007>) | 34 | Triage and telemetry | Trace emission, collection, permissions and ingestion separately. |
| [PROD-019](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-019>) | 35 | JVM and Linux | Use multiple thread dumps and progress counters. |
| [PROD-036](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-036>) | 36 | Data and queues | Calculate net drain and bound downstream concurrency. |
| [PROD-042](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-042>) | 37 | Reliability and capacity | Attribute cost by dimension and validate remedies. |
| [PROD-028](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-028>) | 38 | Traffic and releases | Inspect client versions, response shape and business success. |
| [PROD-008](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-008>) | 39 | Triage and telemetry | Separate command, operations, communications and time-boxed decisions. |
| [PROD-020](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-020>) | 40 | JVM and Linux | Trace signals, in-flight work, evidence and escalation. |
| [PROD-009](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-009>) | 41 | Triage and telemetry | Reconcile populations, windows, retries and missing observations. |
| [PROD-037](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-037>) | 42 | Data and queues | Compare versions across cache, replica, primary and projection. |
| [PROD-043](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-043>) | 43 | Reliability and capacity | Use arrival and completion rates, queue age and latency. |
| [PROD-048](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-048>) | 44 | Recovery and ownership | Rehearse isolated restore, comparison and conditional repair. |
| [PROD-029](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-029>) | 45 | Traffic and releases | Compare actual hostname, chain, endpoint and client trust. |
| [PROD-010](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-010>) | 46 | Triage and telemetry | Capture a safe correlation path with bounded cardinality. |
| [PROD-038](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-038>) | 47 | Data and queues | Trace completion versus offset commits and reconcile effects. |
| [PROD-044](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-044>) | 48 | Reliability and capacity | Challenge workload realism and hidden queueing. |
| [PROD-049](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-049>) | 49 | Recovery and ownership | Connect contributing causes to owners and repeatable tests. |
| [PROD-050](<SDE II Production Engineering and Troubleshooting - Ranked Questions.md#prod-050>) | 50 | Recovery and ownership | Prioritize containment, reconciliation, safe ramp-up and closure. |
