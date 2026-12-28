# DevOps, CI-CD and Engineering Practices · Delivery pipelines

[DevOps, CI-CD and Engineering Practices interview index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

[Rank 1 · DEVOPS-001](#devops-001) · [Rank 2 · DEVOPS-002](#devops-002) · [Rank 10 · DEVOPS-003](#devops-003) · [Rank 16 · DEVOPS-004](#devops-004) · [Rank 21 · DEVOPS-005](#devops-005) · [Rank 26 · DEVOPS-006](#devops-006) · [Rank 31 · DEVOPS-007](#devops-007) · [Rank 39 · DEVOPS-008](#devops-008) · [Rank 46 · DEVOPS-009](#devops-009)

## DEVOPS-001

Walk me through a commit becoming a verified production release for a Java service.

*Rank 1 · Delivery pipelines · Trace · Medium*

> [!success]- Interview answer
>
> I’d run fast compilation, tests and review checks on the proposed change, then verify the integrated commit in a trusted build. Publish the tested artifact once under an immutable digest. Record the digest, source revision, configuration and schema expectations together. Promote that artifact through staging and a limited production rollout. Expand only after the right revision handles real requests and key business outcomes remain healthy.

> [!example]- Reasoning and worked example
>
> ~~~text
> Reviewed commit C7 → protected build → tests → registry D7
> D7 + staging config → compatibility checks
> D7 + production config → canary → verify → expand or stop
> ~~~
>
> Checkout commit C7 produces image D7. Staging and production reference D7 with different approved configuration versions. A synthetic checkout using a controlled test path confirms one durable order. During a canary I compare authorization failures, pending payments and order completion with the stable cohort. An HTTP 200 alone cannot prove the payment workflow finished.

> [!question]- Interviewer follow-ups
>
> **Where do credentials enter?** The protected deployment job obtains short-lived environment-specific access. Untrusted changes do not receive production credentials.
>
> **What if configuration changes without a build?** Version and validate it as a release with its own rollback path.
>
> **What evidence would you keep?** Commit, artifact digest, test run, approved configuration, migration version, deployment target and verification results.

> [!hint]- Quick revision
>
> Trace one artifact through trusted checks, controlled exposure and verified business outcomes.
>
> **Search terms** · CI/CD Java 21 release artifact digest promotion verification
>
> [Reference](https://sre.google/sre-book/release-engineering/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-002](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-002>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-002

How do continuous integration, continuous delivery and continuous deployment differ?

*Rank 2 · Delivery pipelines · Compare · Easy*

> [!success]- Interview answer
>
> Continuous integration means integrating small changes frequently against a shared mainline with automated feedback. Continuous delivery keeps a passing revision ready for a production release, which can still require a human decision. Continuous deployment takes eligible changes into production automatically after the agreed checks pass. I’d ask which decision remains manual and why.

> [!example]- Reasoning and worked example
>
> A team merges a pricing fix, verifies it and publishes a release candidate. Staging deploys automatically. An operator chooses the production window and promotes the same artifact. That is continuous delivery if the candidate is genuinely ready. Automatically starting and evaluating a production canary after those checks would take the process toward continuous deployment.

> [!question]- Interviewer follow-ups
>
> **Is running a nightly build enough for CI?** It gives feedback, but long-lived branches and delayed integration leave conflicts undiscovered.
>
> **Does continuous deployment remove review?** Human review can happen before merge. Automated production promotion still needs stop conditions.
>
> **Can deployment and release happen separately?** A disabled feature can be deployed before it is exposed to customers.
>
> **A prompt revision improves average relevance but exposes a restricted document in one required evaluation. Promote it?** Block promotion at the access-control check. Retain the passing revision and the failing case, then evaluate the corrected prompt with its exact model and retrieval configuration.

> [!hint]- Quick revision
>
> Identify when code integrates, when it becomes releasable and who initiates production change.
>
> **Search terms** · continuous integration delivery deployment approval feature flags
>
> [Reference](https://martinfowler.com/articles/continuousIntegration.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> **After your attempt** · [Identify the artifact that reaches production](<../../../Cloud Infrastructure and Platform Engineering/10 Infrastructure and Delivery/10.02 - Cloud Infrastructure and Platform Engineering - Manifests Artifacts and GitOps.md#promote-the-same-bytes>) · [AI 1.17](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#backend>) · [Design 09.07](<../../../Design Pattern and System Design/00.07 - Design Pattern and System Design - SDE System Design Revision Index.md#09-infrastructure-and-production>)
>
> [Related question DEVOPS-001](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-001>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-003

What does build once and promote mean? How do you prove production received the tested artifact?

*Rank 10 · Delivery pipelines · Explain · Easy*

> [!success]- Interview answer
>
> I’d create one immutable release artifact in a trusted build, record its digest and associate tests and provenance with it. Environments select the same digest and supply their own reviewed runtime configuration. Before promotion I’d check the evidence for that artifact. After deployment I’d compare what actually ran with the expected release record.

> [!example]- Reasoning and worked example
>
> Commit C7 becomes image D7 in CI. A staging contract test records D7 and configuration S4. Production deploys D7 with configuration P9. If production reports D8 under the same release tag, stop and inspect tag resolution and platform identity. Rebuilding C7 can pick up a different base image, dependency or build tool.

> [!question]- Interviewer follow-ups
>
> **Is a digest sufficient to prove trust?** It identifies content. Verify the expected producer and trusted build evidence separately.
>
> **What if front-end settings are compiled into the bundle?** Externalize safe runtime settings when feasible. Otherwise treat each variant as a distinct artifact requiring its own evidence.
>
> **What else must survive rollback?** Keep the original artifact, compatible configuration references, schema expectations and release instructions.

> [!hint]- Quick revision
>
> Match tested digest, approved provenance and running identity. Track environment configuration separately.
>
> **Search terms** · artifact promotion immutable digest provenance configuration
>
> [Reference](https://slsa.dev/spec/v1.0/provenance) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-001](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-001>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-004

How would you structure a GitHub Actions workflow for pull requests and production promotion?

*Rank 16 · Delivery pipelines · Design · Medium*

> [!success]- Interview answer
>
> I’d separate pull request validation from trusted publication and deployment. PR jobs run with minimal read permissions and no production identity. A protected mainline run verifies the integrated commit, publishes one immutable artifact and records its digest. A production job depends on successful evidence, uses a protected environment and obtains temporary credentials only after the configured checks pass.

> [!example]- Reasoning and worked example
>
> ~~~text
> Pull request → checks with minimal permissions
> Protected merge → build and verify → publish digest
> Staging evidence → production environment gate → deploy digest → verify
> ~~~
>
> An external PR changes a test script. It may run in an isolated check job, but it must never execute with production permissions. After review and merge, the trusted workflow builds D7, checks staging and passes D7 to the release job. The release job validates the source revision and digest and verifies the running service after promotion.

> [!question]- Interviewer follow-ups
>
> **What does needs establish?** A job dependency and normal success ordering. It cannot by itself establish that an artifact is trustworthy.
>
> **How would you avoid concurrent production changes?** Use environment-scoped concurrency and a freshness check before changing the target.
>
> **Why pin external actions?** A reviewed immutable revision reduces unexpected changes to code running inside the workflow.

> [!hint]- Quick revision
>
> Separate trust boundaries, make job dependencies explicit and promote a verified digest.
>
> **Search terms** · GitHub Actions workflow jobs needs environment permissions OIDC
>
> [Reference](https://docs.github.com/en/actions/concepts/workflows-and-actions/workflows) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-003](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-003>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-005

How would you implement a Jenkins pipeline that can recover from an agent failure?

*Rank 21 · Delivery pipelines · Design · Medium*

> [!success]- Interview answer
>
> I’d keep the pipeline definition in a reviewed Jenkinsfile, run builds on disposable agents and keep orchestration on the controller. Publish durable artifacts and test reports before crossing failure boundaries. If an agent disappears, retry a safe build stage on a fresh agent. For a deployment, query the target and recorded operation identity first because the external action may already have succeeded.

> [!example]- Reasoning and worked example
>
> An agent publishes D7 and loses connectivity after requesting a deployment. The next agent retrieves the release record and checks whether the target already runs D7. If yes, run verification. If deployment is in progress, follow that operation. Only resubmit when it is safe. A workspace path on the lost machine cannot be the sole record of release state.

> [!question]- Interviewer follow-ups
>
> **Why not retry the whole pipeline?** A migration or external notification could run twice. Set retry boundaries around repeatable operations.
>
> **When would you use stash?** For bounded intermediate files shared within a run. Keep durable release artifacts in a repository with appropriate retention.
>
> **What if the controller restarts?** Check the pipeline’s durability and step resumability, then reconcile external effects before resuming.

> [!hint]- Quick revision
>
> Agents are replaceable. Persist artifacts, operation identities and evidence beyond the workspace.
>
> **Search terms** · Jenkinsfile controller agent pipeline retry artifacts recovery
>
> [Reference](https://www.jenkins.io/doc/book/pipeline/jenkinsfile/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-003](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-003>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-006

How would you map a release pipeline onto AWS CodePipeline, CodeBuild and a deployment target?

*Rank 26 · Delivery pipelines · Trace · Medium*

> [!success]- Interview answer
>
> I’d use CodePipeline to coordinate source, verification, approval and deployment actions. CodeBuild runs the project’s defined build and test commands in a configured environment. For a containerized service I’d publish the image to ECR and pass the digest and release metadata to the deployment action. Separate the orchestration, build and deployment permissions and verify the actual target after rollout.

> [!example]- Reasoning and worked example
>
> A protected source revision triggers CodeBuild. It runs the project wrapper and tests, publishes D7 and passes a deployment descriptor to staging. The production action promotes the same image through a supported ECS deployment path after staging and required approval. A verification step checks the task image and a representative request. Keep execution IDs for audit.

> [!question]- Interviewer follow-ups
>
> **Why pass a descriptor instead of rebuilding the image?** It binds the next stage to the tested artifact and records the intended target configuration.
>
> **What if the build can write the registry but the service cannot pull?** Inspect the runtime launch identity and network path separately from the build role.
>
> **Where should a failed verification appear?** In the pipeline’s release outcome and operational alert, with a defined stop or recovery action.

> [!hint]- Quick revision
>
> Pipeline orchestrates, build produces evidence, registry stores and target serves. Verify the actual revision.
>
> **Search terms** · CodePipeline CodeBuild ECR ECS AWS deployment artifact
>
> [Reference](https://docs.aws.amazon.com/codepipeline/latest/userguide/welcome.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-004](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-004>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-007

A pipeline takes 35 minutes. How would you speed it up without reducing confidence?

*Rank 31 · Delivery pipelines · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d measure queue delay, runner startup, dependency restoration, compilation, test suites and artifact transfer separately. Draw the dependency graph and shorten the longest required path. Parallelize independent checks, reuse verified outputs and balance test shards by duration. I’d watch time to first useful failure as well as total duration and infrastructure cost.

> [!example]- Reasoning and worked example
>
> A run spends five minutes queued, four building, eight on unit tests, twelve on integration tests and six on packaging and verification. That totals 35 minutes. If the two suites can safely share read-only build outputs and run independently, the critical path becomes 5 + 4 + 12 + 6 = 27 minutes. Extra runner queueing or shared database contention could erase the saving.

> [!question]- Interviewer follow-ups
>
> **Why not skip integration tests on every documentation-only change?** Use a verified dependency map for selective checks and retain a complete safety run for unexpected coupling.
>
> **How do you avoid parallel test interference?** Give workers isolated data and resource namespaces and cap load on shared services.
>
> **Which statistic matters?** Track median and tail feedback times plus escaped failures and compute minutes per accepted change.

> [!hint]- Quick revision
>
> Optimize the longest dependency path and measure the new queue and failure behavior.
>
> **Search terms** · pipeline critical path parallel CI test sharding latency
>
> [Reference](https://martinfowler.com/articles/continuousIntegration.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-023](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-023>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-008

How should CI authenticate to AWS and handle secrets without long-lived credentials?

*Rank 39 · Delivery pipelines · Design · Medium*

> [!success]- Interview answer
>
> I’d use workload identity federation so a trusted CI job can exchange a short-lived identity token for an AWS role session. Restrict the role trust to the expected provider, audience and specific repository and deployment context. Give the role only its release actions. Keep privileged deployment separate from untrusted pull request execution and avoid exposing secrets in logs, caches or artifacts.

> [!example]- Reasoning and worked example
>
> A GitHub Actions production job uses a protected production environment and needs permission to request an OIDC token. AWS validates the configured identity claims before issuing a role session. A pull request job has no equivalent production access. Verify the expected account and role before the deployment and correlate the session with the release run.

> [!question]- Interviewer follow-ups
>
> **Does id-token write grant AWS permissions?** It lets the job request an identity token. AWS trust and the role’s permissions determine access.
>
> **Why check environment rules as well as the role?** An environment-scoped subject needs appropriate protection around who can run that environment and which revisions qualify.
>
> **What if a credential appears in logs?** Treat it as exposed, restrict access, revoke or rotate where applicable and investigate use before resuming.

> [!hint]- Quick revision
>
> Limit the trusted job identity and its AWS permissions independently. Keep tokens short-lived.
>
> **Search terms** · GitHub Actions OIDC AWS IAM role temporary CI credentials
>
> [Reference](https://docs.github.com/en/actions/how-tos/secure-your-work/security-harden-deployments/oidc-in-aws) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-004](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-004>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-009

What changes when you move from push-based deployment to GitOps reconciliation?

*Rank 46 · Delivery pipelines · Compare · Medium*

> [!success]- Interview answer
>
> In a push model, the delivery system directly requests changes to a target. In GitOps, a controller pulls versioned desired state and continuously reconciles it with the actual environment. CI can still build, test and publish artifacts. Promotion changes a reviewed reference. I’d verify the controller’s observed revision, resource health and a real customer operation separately.

> [!example]- Reasoning and worked example
>
> The environment repository references image D7. An operator manually rolls back the Deployment to D6 while automatic reconciliation is enabled. The controller may restore D7. For a durable recovery, change the declared digest through the emergency review path and confirm that the controller has applied D6 and the workload is healthy.

> [!question]- Interviewer follow-ups
>
> **Does a merged configuration change prove deployment?** No. The controller can be delayed, blocked or unhealthy.
>
> **Does GitOps eliminate privileged credentials?** It changes where they live. The reconciler needs scoped access and protected source inputs.
>
> **How do you handle an incident requiring immediate manual action?** Follow a controlled exception procedure, record any reconciliation pause and reconcile the intended state before resuming automation.

> [!hint]- Quick revision
>
> Git records intent. The controller reconciles. Client evidence verifies the outcome.
>
> **Search terms** · GitOps desired state reconciliation push deployment drift
>
> [Reference](https://opengitops.dev/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-042](<06 - DevOps, CI-CD and Engineering Practices Infrastructure as code.md#devops-042>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)
