# DevOps, CI-CD and Engineering Practices — 50 ranked SDE II interview questions

[Coverage review](<SDE II DevOps, CI-CD and Engineering Practices - Coverage Review.md>) · [Ranking notes](#ranking-notes)

Trace one release from source to observed customer outcome. Treat configuration and schema changes as release inputs. IDs stay fixed across rank changes.

## Ranks 1 to 10

### DEVOPS-001

**1.** Walk me through a commit becoming a verified production release for a Java service.

*Delivery pipelines · Trace · Medium*

### DEVOPS-002

**2.** How do continuous integration, continuous delivery and continuous deployment differ?

*Delivery pipelines · Compare · Easy*

### DEVOPS-031

**3.** When would you choose rolling, blue-green or canary deployment?

*Release strategies · Compare · Medium*

### DEVOPS-010

**4.** A faulty change is already on a shared branch. How do you undo it without losing unrelated fixes?

*Git and collaboration · Choose · Medium*

### DEVOPS-032

**5.** How would you change a database column while old and new application versions are live?

*Release strategies · Design · Hard*

### DEVOPS-017

**6.** A dependency works locally but fails in CI. How would you find the selected version and explain the difference?

*Builds and dependencies · Diagnose · Medium*

### DEVOPS-023

**7.** Which tests belong in a pull request pipeline and which would you run later?

*Testing and quality · Design · Medium*

### DEVOPS-011

**8.** What is the difference between merging and rebasing? Which would you use on a team?

*Git and collaboration · Compare · Easy*

### DEVOPS-044

**9.** A deployment is green but customers cannot place orders. What do you do first?

*Verification and recovery · Diagnose · Hard*

### DEVOPS-003

**10.** What does build once and promote mean? How do you prove production received the tested artifact?

*Delivery pipelines · Explain · Easy*

## Ranks 11 to 20

### DEVOPS-024

**11.** A test fails intermittently and passes on rerun. How do you decide whether to block release?

*Testing and quality · Diagnose · Medium*

### DEVOPS-018

**12.** What happens during Maven clean, test, package, verify, install and deploy?

*Builds and dependencies · Trace · Easy*

### DEVOPS-012

**13.** What do you look for when reviewing a pull request that changes payment behavior?

*Git and collaboration · Evaluate · Medium*

### DEVOPS-038

**14.** How do Terraform, CloudFormation and AWS CDK differ? Which would you choose for a new AWS service?

*Infrastructure as code · Compare · Medium*

### DEVOPS-033

**15.** How do you release a new version without dropping in-flight requests?

*Release strategies · Design · Hard*

### DEVOPS-004

**16.** How would you structure a GitHub Actions workflow for pull requests and production promotion?

*Delivery pipelines · Design · Medium*

### DEVOPS-045

**17.** When would you roll forward, roll back or disable a feature flag?

*Verification and recovery · Trace · Hard*

### DEVOPS-025

**18.** SonarQube flags a complex payment method despite high coverage. How would you fix it?

*Testing and quality · Evaluate · Medium*

### DEVOPS-039

**19.** Terraform proposes replacing a live database. What do you inspect before proceeding?

*Infrastructure as code · Diagnose · Hard*

### DEVOPS-019

**20.** How do Maven and Gradle differ in their build models and dependency resolution?

*Builds and dependencies · Compare · Medium*

## Ranks 21 to 30

### DEVOPS-005

**21.** How would you implement a Jenkins pipeline that can recover from an agent failure?

*Delivery pipelines · Design · Medium*

### DEVOPS-026

**22.** When should a test use a mock, a fake or a real database in a container?

*Testing and quality · Compare · Medium*

### DEVOPS-013

**23.** How do git revert, reset and restore differ? What happens to staged and unstaged work?

*Git and collaboration · Trace · Easy*

### DEVOPS-034

**24.** How do you design a canary gate when traffic is low or customers differ by region?

*Release strategies · Evaluate · Hard*

### DEVOPS-046

**25.** A bad configuration reached production without a code change. How would you prevent and recover from it?

*Verification and recovery · Diagnose · Medium*

### DEVOPS-006

**26.** How would you map a release pipeline onto AWS CodePipeline, CodeBuild and a deployment target?

*Delivery pipelines · Trace · Medium*

### DEVOPS-040

**27.** Why does Terraform need state, and how do you prevent two engineers from applying competing changes?

*Infrastructure as code · Explain · Medium*

### DEVOPS-020

**28.** How do you make a Java build reproducible across laptops and disposable CI runners?

*Builds and dependencies · Design · Medium*

### DEVOPS-027

**29.** How do contract tests differ from integration and end-to-end tests for an API change?

*Testing and quality · Compare · Medium*

### DEVOPS-014

**30.** When should you cherry-pick a hotfix instead of merging a branch?

*Git and collaboration · Choose · Medium*

## Ranks 31 to 40

### DEVOPS-007

**31.** A pipeline takes 35 minutes. How would you speed it up without reducing confidence?

*Delivery pipelines · Diagnose · Medium*

### DEVOPS-035

**32.** How should you manage feature flags after a gradual rollout?

*Release strategies · Design · Medium*

### DEVOPS-041

**33.** What does a CloudFormation change set tell you, and what can still fail during execution?

*Infrastructure as code · Trace · Medium*

### DEVOPS-047

**34.** What makes a deployment retry-safe when the previous run stopped halfway?

*Verification and recovery · Design · Hard*

### DEVOPS-028

**35.** How would you choose meaningful quality gates instead of relying on a coverage percentage?

*Testing and quality · Evaluate · Medium*

### DEVOPS-021

**36.** When can a dependency cache hide a broken build or produce stale results?

*Builds and dependencies · Diagnose · Medium*

### DEVOPS-015

**37.** Two pull requests pass individually and break after merge. How would you prevent that?

*Git and collaboration · Trace · Medium*

### DEVOPS-042

**38.** Someone edited a production resource manually. How do you reconcile infrastructure drift safely?

*Infrastructure as code · Design · Hard*

### DEVOPS-008

**39.** How should CI authenticate to AWS and handle secrets without long-lived credentials?

*Delivery pipelines · Design · Medium*

### DEVOPS-036

**40.** How would you change an event schema while older consumers still process a backlog?

*Release strategies · Trace · Hard*

## Ranks 41 to 50

### DEVOPS-048

**41.** How do you measure deployment performance without incentivizing unsafe releases?

*Verification and recovery · Evaluate · Medium*

### DEVOPS-029

**42.** Why might a browser test suite pass locally but fail only in parallel CI?

*Testing and quality · Diagnose · Medium*

### DEVOPS-022

**43.** What happens when a Java library is available at compile time but missing at runtime?

*Builds and dependencies · Choose · Medium*

### DEVOPS-016

**44.** How would you keep a long-running refactor releasable without a large integration branch?

*Git and collaboration · Evaluate · Medium*

### DEVOPS-043

**45.** How do you test and promote a CDK infrastructure change across accounts?

*Infrastructure as code · Design · Hard*

### DEVOPS-009

**46.** What changes when you move from push-based deployment to GitOps reconciliation?

*Delivery pipelines · Compare · Medium*

### DEVOPS-037

**47.** How do you prevent two concurrent pipelines from deploying an older revision over a newer one?

*Release strategies · Diagnose · Hard*

### DEVOPS-030

**48.** How would you test whether the next release can survive dependency latency and partial failures?

*Testing and quality · Design · Hard*

### DEVOPS-049

**49.** An urgent fix must ship while the main pipeline is failing. How do you handle the exception?

*Verification and recovery · Trace · Hard*

### DEVOPS-050

**50.** A schema-incompatible checkout release is live and the previous binary cannot read new orders. How do you recover?

*Verification and recovery · Design · Hard*

## Ranking notes

Editorial SDE II preparation order prioritizes common delivery decisions, then platform-specific follow-ups and compound recovery scenarios. The ranks are not measured company frequencies.
