# DevOps, CI-CD and Engineering Practices interview index

[Master question index](<../../00.01 - Master Question Index.md>) · [All interview routes](<../../00.00 - Start Here.md>)

Follow a Java 21 service through CI/CD. Distinguish the commit, immutable artifact, configuration, schema and observed production behavior. Try the question before opening the answer. Ranks reflect study priority.

## Ranks 1 to 10

**1.** [DEVOPS-001](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-001>) · Walk me through a commit becoming a verified production release for a Java service.

**2.** [DEVOPS-002](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-002>) · How do continuous integration, continuous delivery and continuous deployment differ?

**3.** [DEVOPS-031](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-031>) · When would you choose rolling, blue-green or canary deployment?

**4.** [DEVOPS-010](<02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md#devops-010>) · A faulty change is already on a shared branch. How do you undo it without losing unrelated fixes?

**5.** [DEVOPS-032](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-032>) · How would you change a database column while old and new application versions are live?

**6.** [DEVOPS-017](<03 - DevOps, CI-CD and Engineering Practices Builds and dependencies.md#devops-017>) · A dependency works locally but fails in CI. How would you find the selected version and explain the difference?

**7.** [DEVOPS-023](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-023>) · Which tests belong in a pull request pipeline and which would you run later?

**8.** [DEVOPS-011](<02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md#devops-011>) · What is the difference between merging and rebasing? Which would you use on a team?

**9.** [DEVOPS-044](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-044>) · A deployment is green but customers cannot place orders. What do you do first?

**10.** [DEVOPS-003](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-003>) · What does build once and promote mean? How do you prove production received the tested artifact?

## Ranks 11 to 25

**11.** [DEVOPS-024](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-024>) · A test fails intermittently and passes on rerun. How do you decide whether to block release?

**12.** [DEVOPS-018](<03 - DevOps, CI-CD and Engineering Practices Builds and dependencies.md#devops-018>) · What happens during Maven clean, test, package, verify, install and deploy?

**13.** [DEVOPS-012](<02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md#devops-012>) · What do you look for when reviewing a pull request that changes payment behavior?

**14.** [DEVOPS-038](<06 - DevOps, CI-CD and Engineering Practices Infrastructure as code.md#devops-038>) · How do Terraform, CloudFormation and AWS CDK differ? Which would you choose for a new AWS service?

**15.** [DEVOPS-033](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-033>) · How do you release a new version without dropping in-flight requests?

**16.** [DEVOPS-004](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-004>) · How would you structure a GitHub Actions workflow for pull requests and production promotion?

**17.** [DEVOPS-045](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-045>) · When would you roll forward, roll back or disable a feature flag?

**18.** [DEVOPS-025](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-025>) · SonarQube flags a complex payment method despite high coverage. How would you fix it?

**19.** [DEVOPS-039](<06 - DevOps, CI-CD and Engineering Practices Infrastructure as code.md#devops-039>) · Terraform proposes replacing a live database. What do you inspect before proceeding?

**20.** [DEVOPS-019](<03 - DevOps, CI-CD and Engineering Practices Builds and dependencies.md#devops-019>) · How do Maven and Gradle differ in their build models and dependency resolution?

**21.** [DEVOPS-005](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-005>) · How would you implement a Jenkins pipeline that can recover from an agent failure?

**22.** [DEVOPS-026](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-026>) · When should a test use a mock, a fake or a real database in a container?

**23.** [DEVOPS-013](<02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md#devops-013>) · How do git revert, reset and restore differ? What happens to staged and unstaged work?

**24.** [DEVOPS-034](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-034>) · How do you design a canary gate when traffic is low or customers differ by region?

**25.** [DEVOPS-046](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-046>) · A bad configuration reached production without a code change. How would you prevent and recover from it?

## Ranks 26 to 50

**26.** [DEVOPS-006](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-006>) · How would you map a release pipeline onto AWS CodePipeline, CodeBuild and a deployment target?

**27.** [DEVOPS-040](<06 - DevOps, CI-CD and Engineering Practices Infrastructure as code.md#devops-040>) · Why does Terraform need state, and how do you prevent two engineers from applying competing changes?

**28.** [DEVOPS-020](<03 - DevOps, CI-CD and Engineering Practices Builds and dependencies.md#devops-020>) · How do you make a Java build reproducible across laptops and disposable CI runners?

**29.** [DEVOPS-027](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-027>) · How do contract tests differ from integration and end-to-end tests for an API change?

**30.** [DEVOPS-014](<02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md#devops-014>) · When should you cherry-pick a hotfix instead of merging a branch?

**31.** [DEVOPS-007](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-007>) · A pipeline takes 35 minutes. How would you speed it up without reducing confidence?

**32.** [DEVOPS-035](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-035>) · How should you manage feature flags after a gradual rollout?

**33.** [DEVOPS-041](<06 - DevOps, CI-CD and Engineering Practices Infrastructure as code.md#devops-041>) · What does a CloudFormation change set tell you, and what can still fail during execution?

**34.** [DEVOPS-047](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-047>) · What makes a deployment retry-safe when the previous run stopped halfway?

**35.** [DEVOPS-028](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-028>) · How would you choose meaningful quality gates instead of relying on a coverage percentage?

**36.** [DEVOPS-021](<03 - DevOps, CI-CD and Engineering Practices Builds and dependencies.md#devops-021>) · When can a dependency cache hide a broken build or produce stale results?

**37.** [DEVOPS-015](<02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md#devops-015>) · Two pull requests pass individually and break after merge. How would you prevent that?

**38.** [DEVOPS-042](<06 - DevOps, CI-CD and Engineering Practices Infrastructure as code.md#devops-042>) · Someone edited a production resource manually. How do you reconcile infrastructure drift safely?

**39.** [DEVOPS-008](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-008>) · How should CI authenticate to AWS and handle secrets without long-lived credentials?

**40.** [DEVOPS-036](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-036>) · How would you change an event schema while older consumers still process a backlog?

**41.** [DEVOPS-048](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-048>) · How do you measure deployment performance without incentivizing unsafe releases?

**42.** [DEVOPS-029](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-029>) · Why might a browser test suite pass locally but fail only in parallel CI?

**43.** [DEVOPS-022](<03 - DevOps, CI-CD and Engineering Practices Builds and dependencies.md#devops-022>) · What happens when a Java library is available at compile time but missing at runtime?

**44.** [DEVOPS-016](<02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md#devops-016>) · How would you keep a long-running refactor releasable without a large integration branch?

**45.** [DEVOPS-043](<06 - DevOps, CI-CD and Engineering Practices Infrastructure as code.md#devops-043>) · How do you test and promote a CDK infrastructure change across accounts?

**46.** [DEVOPS-009](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-009>) · What changes when you move from push-based deployment to GitOps reconciliation?

**47.** [DEVOPS-037](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-037>) · How do you prevent two concurrent pipelines from deploying an older revision over a newer one?

**48.** [DEVOPS-030](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-030>) · How would you test whether the next release can survive dependency latency and partial failures?

**49.** [DEVOPS-049](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-049>) · An urgent fix must ship while the main pipeline is failing. How do you handle the exception?

**50.** [DEVOPS-050](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-050>) · A schema-incompatible checkout release is live and the previous binary cannot read new orders. How do you recover?

## By topic

**Delivery pipelines** · [DEVOPS-001](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-001>) · [DEVOPS-002](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-002>) · [DEVOPS-003](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-003>) · [DEVOPS-004](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-004>) · [DEVOPS-005](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-005>) · [DEVOPS-006](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-006>) · [DEVOPS-007](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-007>) · [DEVOPS-008](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-008>) · [DEVOPS-009](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-009>)

**Release strategies** · [DEVOPS-031](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-031>) · [DEVOPS-032](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-032>) · [DEVOPS-033](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-033>) · [DEVOPS-034](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-034>) · [DEVOPS-035](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-035>) · [DEVOPS-036](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-036>) · [DEVOPS-037](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-037>)

**Git and collaboration** · [DEVOPS-010](<02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md#devops-010>) · [DEVOPS-011](<02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md#devops-011>) · [DEVOPS-012](<02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md#devops-012>) · [DEVOPS-013](<02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md#devops-013>) · [DEVOPS-014](<02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md#devops-014>) · [DEVOPS-015](<02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md#devops-015>) · [DEVOPS-016](<02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md#devops-016>)

**Builds and dependencies** · [DEVOPS-017](<03 - DevOps, CI-CD and Engineering Practices Builds and dependencies.md#devops-017>) · [DEVOPS-018](<03 - DevOps, CI-CD and Engineering Practices Builds and dependencies.md#devops-018>) · [DEVOPS-019](<03 - DevOps, CI-CD and Engineering Practices Builds and dependencies.md#devops-019>) · [DEVOPS-020](<03 - DevOps, CI-CD and Engineering Practices Builds and dependencies.md#devops-020>) · [DEVOPS-021](<03 - DevOps, CI-CD and Engineering Practices Builds and dependencies.md#devops-021>) · [DEVOPS-022](<03 - DevOps, CI-CD and Engineering Practices Builds and dependencies.md#devops-022>)

**Testing and quality** · [DEVOPS-023](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-023>) · [DEVOPS-024](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-024>) · [DEVOPS-025](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-025>) · [DEVOPS-026](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-026>) · [DEVOPS-027](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-027>) · [DEVOPS-028](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-028>) · [DEVOPS-029](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-029>) · [DEVOPS-030](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-030>)

**Verification and recovery** · [DEVOPS-044](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-044>) · [DEVOPS-045](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-045>) · [DEVOPS-046](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-046>) · [DEVOPS-047](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-047>) · [DEVOPS-048](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-048>) · [DEVOPS-049](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-049>) · [DEVOPS-050](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-050>)

**Infrastructure as code** · [DEVOPS-038](<06 - DevOps, CI-CD and Engineering Practices Infrastructure as code.md#devops-038>) · [DEVOPS-039](<06 - DevOps, CI-CD and Engineering Practices Infrastructure as code.md#devops-039>) · [DEVOPS-040](<06 - DevOps, CI-CD and Engineering Practices Infrastructure as code.md#devops-040>) · [DEVOPS-041](<06 - DevOps, CI-CD and Engineering Practices Infrastructure as code.md#devops-041>) · [DEVOPS-042](<06 - DevOps, CI-CD and Engineering Practices Infrastructure as code.md#devops-042>) · [DEVOPS-043](<06 - DevOps, CI-CD and Engineering Practices Infrastructure as code.md#devops-043>)

## By exercise

**Trace** · [DEVOPS-001](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-001>) · [DEVOPS-018](<03 - DevOps, CI-CD and Engineering Practices Builds and dependencies.md#devops-018>) · [DEVOPS-045](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-045>) · [DEVOPS-013](<02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md#devops-013>) · [DEVOPS-006](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-006>) · [DEVOPS-041](<06 - DevOps, CI-CD and Engineering Practices Infrastructure as code.md#devops-041>) · [DEVOPS-015](<02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md#devops-015>) · [DEVOPS-036](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-036>) · [DEVOPS-049](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-049>)

**Compare** · [DEVOPS-002](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-002>) · [DEVOPS-031](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-031>) · [DEVOPS-011](<02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md#devops-011>) · [DEVOPS-038](<06 - DevOps, CI-CD and Engineering Practices Infrastructure as code.md#devops-038>) · [DEVOPS-019](<03 - DevOps, CI-CD and Engineering Practices Builds and dependencies.md#devops-019>) · [DEVOPS-026](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-026>) · [DEVOPS-027](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-027>) · [DEVOPS-009](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-009>)

**Choose** · [DEVOPS-010](<02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md#devops-010>) · [DEVOPS-014](<02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md#devops-014>) · [DEVOPS-022](<03 - DevOps, CI-CD and Engineering Practices Builds and dependencies.md#devops-022>)

**Design** · [DEVOPS-032](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-032>) · [DEVOPS-023](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-023>) · [DEVOPS-033](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-033>) · [DEVOPS-004](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-004>) · [DEVOPS-005](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-005>) · [DEVOPS-020](<03 - DevOps, CI-CD and Engineering Practices Builds and dependencies.md#devops-020>) · [DEVOPS-035](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-035>) · [DEVOPS-047](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-047>) · [DEVOPS-042](<06 - DevOps, CI-CD and Engineering Practices Infrastructure as code.md#devops-042>) · [DEVOPS-008](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-008>) · [DEVOPS-043](<06 - DevOps, CI-CD and Engineering Practices Infrastructure as code.md#devops-043>) · [DEVOPS-030](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-030>) · [DEVOPS-050](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-050>)

**Diagnose** · [DEVOPS-017](<03 - DevOps, CI-CD and Engineering Practices Builds and dependencies.md#devops-017>) · [DEVOPS-044](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-044>) · [DEVOPS-024](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-024>) · [DEVOPS-039](<06 - DevOps, CI-CD and Engineering Practices Infrastructure as code.md#devops-039>) · [DEVOPS-046](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-046>) · [DEVOPS-007](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-007>) · [DEVOPS-021](<03 - DevOps, CI-CD and Engineering Practices Builds and dependencies.md#devops-021>) · [DEVOPS-029](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-029>) · [DEVOPS-037](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-037>)

**Explain** · [DEVOPS-003](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-003>) · [DEVOPS-040](<06 - DevOps, CI-CD and Engineering Practices Infrastructure as code.md#devops-040>)

**Evaluate** · [DEVOPS-012](<02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md#devops-012>) · [DEVOPS-025](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-025>) · [DEVOPS-034](<05 - DevOps, CI-CD and Engineering Practices Release strategies.md#devops-034>) · [DEVOPS-028](<04 - DevOps, CI-CD and Engineering Practices Testing and quality.md#devops-028>) · [DEVOPS-048](<07 - DevOps, CI-CD and Engineering Practices Verification and recovery.md#devops-048>) · [DEVOPS-016](<02 - DevOps, CI-CD and Engineering Practices Git and collaboration.md#devops-016>)
