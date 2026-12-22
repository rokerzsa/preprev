# DevOps, CI-CD and Engineering Practices coverage and prompt review

[Ranked questions](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md>) · [Progress](<SDE II Interview Revision - Progress.md>)

## Selection decisions

Cover Git, code review, Maven, Gradle, test selection, SonarQube, CI/CD, Jenkins, GitHub Actions, AWS CodePipeline, artifact identity, progressive delivery, rollback, Terraform, CloudFormation and CDK. The first and last cases share a checkout release.

## Verification strategy

Use a disposable local Git fixture and deterministic release histories to check the worked examples. Match source prompts and links, then defer website rendering until all documents are written. No live deployments or infrastructure changes.

| ID | Rank | Topic | Required demonstration |
| --- | ---: | --- | --- |
| [DEVOPS-001](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-001>) | 1 | Delivery pipelines | Trace checks, immutable artifacts, promotion and business verification. |
| [DEVOPS-002](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-002>) | 2 | Delivery pipelines | Identify what is automated and where a decision remains. |
| [DEVOPS-031](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-031>) | 3 | Release strategies | Compare overlap, capacity, exposure and rollback. |
| [DEVOPS-010](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-010>) | 4 | Git and collaboration | Separate history repair, artifact recovery and data repair. |
| [DEVOPS-032](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-032>) | 5 | Release strategies | Stage expansion, compatible writers, backfill and contraction. |
| [DEVOPS-017](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-017>) | 6 | Builds and dependencies | Compare JDKs, wrappers, resolution graphs and environments. |
| [DEVOPS-023](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-023>) | 7 | Testing and quality | Choose checks by risk, feedback time and confidence. |
| [DEVOPS-011](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-011>) | 8 | Git and collaboration | Trace commit ancestry and shared-history consequences. |
| [DEVOPS-044](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-044>) | 9 | Verification and recovery | Establish impact, isolate the change and verify recovery. |
| [DEVOPS-003](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-003>) | 10 | Delivery pipelines | Bind evidence to an immutable digest and release record. |
| [DEVOPS-024](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-024>) | 11 | Testing and quality | Preserve evidence, classify flakiness and contain risk. |
| [DEVOPS-018](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-018>) | 12 | Builds and dependencies | Separate lifecycle phases, plugin bindings and publication. |
| [DEVOPS-012](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-012>) | 13 | Git and collaboration | Inspect invariants, compatibility, failure paths and observability. |
| [DEVOPS-038](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-038>) | 14 | Infrastructure as code | Trace desired state, execution engine, ownership and change review. |
| [DEVOPS-033](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-033>) | 15 | Release strategies | Budget warm-up, draining and interrupted operations. |
| [DEVOPS-004](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-004>) | 16 | Delivery pipelines | Separate untrusted checks from protected release jobs. |
| [DEVOPS-045](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-045>) | 17 | Verification and recovery | Check reversibility, exposure and compatibility. |
| [DEVOPS-025](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-025>) | 18 | Testing and quality | Preserve behavior and reduce decision complexity with targeted tests. |
| [DEVOPS-039](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-039>) | 19 | Infrastructure as code | Identify the replacement trigger, drift, safeguards and recovery. |
| [DEVOPS-019](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-019>) | 20 | Builds and dependencies | Compare lifecycles, task graphs and conflict selection. |
| [DEVOPS-005](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-005>) | 21 | Delivery pipelines | Separate controller, agents, checkpoints and safe stage retries. |
| [DEVOPS-026](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-026>) | 22 | Testing and quality | Match the substitute to the behavior under test. |
| [DEVOPS-013](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-013>) | 23 | Git and collaboration | Trace branch, index and working tree effects. |
| [DEVOPS-034](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-034>) | 24 | Release strategies | Measure comparable exposure and specify a hold decision. |
| [DEVOPS-046](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-046>) | 25 | Verification and recovery | Version effective configuration and detect divergence. |
| [DEVOPS-006](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-006>) | 26 | Delivery pipelines | Assign artifact flow, service roles and verification ownership. |
| [DEVOPS-040](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-040>) | 27 | Infrastructure as code | Explain state mapping, locking and stale plans. |
| [DEVOPS-020](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-020>) | 28 | Builds and dependencies | Pin tools, dependency inputs and archive generation. |
| [DEVOPS-027](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-027>) | 29 | Testing and quality | Trace a consumer expectation across compatible releases. |
| [DEVOPS-014](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-014>) | 30 | Git and collaboration | Preserve release scope, dependencies and branch convergence. |
| [DEVOPS-007](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-007>) | 31 | Delivery pipelines | Measure queue time, critical path and safe parallelism. |
| [DEVOPS-035](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-035>) | 32 | Release strategies | Separate exposure from deployment and remove stale branches. |
| [DEVOPS-041](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-041>) | 33 | Infrastructure as code | Separate predicted resource changes from execution guarantees. |
| [DEVOPS-047](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-047>) | 34 | Verification and recovery | Reconcile the last observed effect before resuming. |
| [DEVOPS-028](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-028>) | 35 | Testing and quality | Link gates to failure modes and exception handling. |
| [DEVOPS-021](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-021>) | 36 | Builds and dependencies | Distinguish restored dependencies from verified release outputs. |
| [DEVOPS-015](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-015>) | 37 | Git and collaboration | Test the integrated revision and enforce queue ordering. |
| [DEVOPS-042](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-042>) | 38 | Infrastructure as code | Choose between preserving an emergency change and restoring intent. |
| [DEVOPS-008](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-008>) | 39 | Delivery pipelines | Use scoped federation, environment boundaries and log hygiene. |
| [DEVOPS-036](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-036>) | 40 | Release strategies | Verify compatibility in both deployment and replay directions. |
| [DEVOPS-048](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-048>) | 41 | Verification and recovery | Pair delivery velocity with stability and outcome measures. |
| [DEVOPS-029](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-029>) | 42 | Testing and quality | Isolate shared state, timing and resource pressure. |
| [DEVOPS-022](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-022>) | 43 | Builds and dependencies | Trace dependency scopes, packaging and linkage failures. |
| [DEVOPS-016](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-016>) | 44 | Git and collaboration | Use incremental seams, branch-by-abstraction and cleanup evidence. |
| [DEVOPS-043](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-043>) | 45 | Infrastructure as code | Verify synthesized templates, target context and deployment identities. |
| [DEVOPS-009](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-009>) | 46 | Delivery pipelines | Identify desired state, drift recovery and release evidence. |
| [DEVOPS-037](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-037>) | 47 | Release strategies | Combine serialization, freshness checks and explicit rollback. |
| [DEVOPS-030](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-030>) | 48 | Testing and quality | Bound a fault experiment and verify recovery and side effects. |
| [DEVOPS-049](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-049>) | 49 | Verification and recovery | Bound change scope, preserve critical checks and record residual risk. |
| [DEVOPS-050](<SDE II DevOps, CI-CD and Engineering Practices - Ranked Questions.md#devops-050>) | 50 | Verification and recovery | Protect new writes, restore reader compatibility and reconcile before reopening. |
