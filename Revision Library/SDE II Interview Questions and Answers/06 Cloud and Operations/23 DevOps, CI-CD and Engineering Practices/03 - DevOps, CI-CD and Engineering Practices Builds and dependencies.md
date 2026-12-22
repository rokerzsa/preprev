# DevOps, CI-CD and Engineering Practices · Builds and dependencies

[DevOps, CI-CD and Engineering Practices interview index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

[Rank 6 · DEVOPS-017](#devops-017) · [Rank 12 · DEVOPS-018](#devops-018) · [Rank 20 · DEVOPS-019](#devops-019) · [Rank 28 · DEVOPS-020](#devops-020) · [Rank 36 · DEVOPS-021](#devops-021) · [Rank 43 · DEVOPS-022](#devops-022)

## DEVOPS-017

A dependency works locally but fails in CI. How would you find the selected version and explain the difference?

*Rank 6 · Builds and dependencies · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d reproduce the CI invocation on the same commit and compare the JDK, build wrapper, active profiles, repository mirrors and dependency resolution. Classify the failure first. A missing artifact, compilation failure and runtime linkage error suggest different causes. Inspect the selected dependency on the failing classpath rather than relying on the declared version alone.

> [!example]- Reasoning and worked example
>
> ~~~sh
> ./mvnw -version
> ./mvnw dependency:tree -Dincludes=com.example:parser
> ./gradlew dependencyInsight --dependency parser --configuration runtimeClasspath
> ~~~
>
> A library compiled against parser 3 calls a new method, but CI runs parser 2. In Maven inspect the dependency tree and effective POM for managed versions. In Gradle inspect dependencyInsight on runtimeClasspath. A local unpublished artifact can also make the developer build pass. Confirm the correction in an isolated environment with only declared inputs.

> [!question]- Interviewer follow-ups
>
> **Why use the wrapper?** It selects the project’s intended build tool version. The executing JDK and build toolchains still need verification.
>
> **What if CI returns a repository 401?** Check authorized repository credentials and mirror selection without printing secrets. Changing a dependency version will not resolve an access failure.
>
> **When should I exclude a transitive dependency?** Only after identifying the selected replacement and testing binary compatibility across actual consumers.

> [!hint]- Quick revision
>
> Match commit, toolchain and classpath. Ask which version won and why.
>
> **Search terms** · Maven dependency tree Gradle dependencyInsight CI runtime classpath
>
> [Reference](https://docs.gradle.org/current/userguide/viewing_debugging_dependencies.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-001](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-001>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-018

What happens during Maven clean, test, package, verify, install and deploy?

*Rank 12 · Builds and dependencies · Trace · Easy*

> [!success]- Interview answer
>
> Maven clean belongs to its own lifecycle and removes configured build outputs. In the default lifecycle, requesting a phase runs the preceding phases in order with their bound plugin goals. Test runs the configured tests, package creates the artifact, verify checks the packaged result, install places it in the local repository and deploy publishes it to a remote artifact repository.

> [!example]- Reasoning and worked example
>
> For a Java service with Surefire and correctly bound Failsafe goals, ./mvnw clean verify cleans outputs, compiles, runs unit tests, packages the JAR and runs and verifies integration tests. Calling only package can miss the integration verification. Publishing a JAR to a repository still leaves application rollout as a separate decision.

> [!question]- Interviewer follow-ups
>
> **Does verify guarantee integration tests ran?** Only when suitable goals and test discovery are configured. Inspect the reports and test counts.
>
> **Why avoid relying on local install for CI?** A stale locally installed module can mask a missing declared dependency or publication.
>
> **What is a goal?** A plugin’s executable task. A phase provides a point in the lifecycle where goals can be bound.

> [!hint]- Quick revision
>
> Explain the requested lifecycle phase and inspect the actual bound goals and reports.
>
> **Search terms** · Maven clean test package verify install deploy Surefire Failsafe
>
> [Reference](https://maven.apache.org/guides/introduction/introduction-to-the-lifecycle.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-017](<03 - DevOps, CI-CD and Engineering Practices Builds and dependencies.md#devops-017>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-019

How do Maven and Gradle differ in their build models and dependency resolution?

*Rank 20 · Builds and dependencies · Compare · Medium*

> [!success]- Interview answer
>
> Maven organizes a project around lifecycle phases and plugin goals. Gradle builds a task graph from the requested tasks and their dependencies. For ordinary version conflicts Maven generally uses the nearest dependency definition, with declaration order breaking equal-depth ties. Gradle normally prefers the highest competing version of a module subject to constraints and resolution rules. I’d inspect the actual graph instead of relying on defaults.

> [!example]- Reasoning and worked example
>
> A direct dependency selects parser 2 while another library transitively requests parser 3. A typical Maven graph can retain the direct 2. Gradle may select 3 under default conflict resolution. Managed versions, strict constraints, platforms or locks can change that outcome. Test the selected runtime version against both consumers.

> [!question]- Interviewer follow-ups
>
> **Does declaring a Maven version in dependencyManagement add the library?** No. It manages versions when a matching dependency is brought in.
>
> **How do I see why Gradle chose a version?** Use dependencyInsight for the relevant configuration and inspect selection reasons.
>
> **How do you decide between build tools?** Evaluate existing conventions, task customization, maintainability and measured build performance on the actual project.

> [!hint]- Quick revision
>
> Compare execution model and resolution policy separately. Verify the selected runtime graph.
>
> **Search terms** · Maven Gradle task graph nearest version dependency management
>
> [Reference](https://maven.apache.org/guides/introduction/introduction-to-dependency-mechanism.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-017](<03 - DevOps, CI-CD and Engineering Practices Builds and dependencies.md#devops-017>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-020

How do you make a Java build reproducible across laptops and disposable CI runners?

*Rank 28 · Builds and dependencies · Design · Medium*

> [!success]- Interview answer
>
> I’d pin the build wrapper, JDK and toolchain, plugin versions, dependencies and builder environment. Control repository sources and generated inputs. For byte-level reproducibility also normalize archive timestamps and file ordering where the toolchain permits it. Verify with isolated builds and compare outputs, rather than assuming that a lockfile settles every input.

> [!example]- Reasoning and worked example
>
> Two clean runners compile the same commit with the same dependency graph, yet JAR digests differ. Compare archive entries, manifest fields, generated timestamps, locale and paths embedded by code generation. Set a reproducible output timestamp for compatible Maven plugins and compare again. If signing varies, compare the unsigned build payload separately from the signature envelope.

> [!question]- Interviewer follow-ups
>
> **Why avoid mutable snapshots for a release?** The same version name can resolve to different content later.
>
> **Does a dependency cache guarantee reproducibility?** No. It can hide an undeclared input. Include clean builds in verification.
>
> **Why bother if we promote one artifact?** Promotion preserves the tested bytes today. Reproducibility supports investigation and future rebuilding from known inputs.

> [!hint]- Quick revision
>
> Pin all material inputs, normalize generated metadata and compare independent outputs.
>
> **Search terms** · reproducible builds Maven wrapper JDK timestamp artifact digest
>
> [Reference](https://maven.apache.org/guides/mini/guide-reproducible-builds.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-003](<01 - DevOps, CI-CD and Engineering Practices Delivery pipelines.md#devops-003>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-021

When can a dependency cache hide a broken build or produce stale results?

*Rank 36 · Builds and dependencies · Diagnose · Medium*

> [!success]- Interview answer
>
> A dependency cache saves downloads, while a build cache may reuse task outputs for inputs the tool considers equivalent. Either can hide a missing input if configuration is wrong. I’d compare a clean run with a warm run, inspect dependency locks and task inputs and ensure untrusted jobs cannot write caches consumed as trusted release outputs.

> [!example]- Reasoning and worked example
>
> A Gradle task embeds an environment-specific currency setting in generated Java but never declares that setting as an input. A cache hit can reuse output from a different environment. Declare the input or move the setting to runtime, then compare generated files and behavior in clean and warm runs with distinct settings.

> [!question]- Interviewer follow-ups
>
> **Why not clear every cache permanently?** It can diagnose the issue once but does not fix missing inputs or dependency declarations.
>
> **What goes into a dependency cache key?** Include relevant operating platform, toolchain and dependency descriptors or lock data, respecting the tool’s own cache semantics.
>
> **Should the deployment pull from the CI cache?** Promote an authenticated release artifact with recorded identity. Cache entries are disposable accelerators.

> [!hint]- Quick revision
>
> Identify what was reused, what inputs were omitted and who was allowed to produce it.
>
> **Search terms** · Gradle build cache dependency cache task inputs stale CI
>
> [Reference](https://docs.gradle.org/current/userguide/build_cache.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-020](<03 - DevOps, CI-CD and Engineering Practices Builds and dependencies.md#devops-020>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)

## DEVOPS-022

What happens when a Java library is available at compile time but missing at runtime?

*Rank 43 · Builds and dependencies · Choose · Medium*

> [!success]- Interview answer
>
> I’d compare the compile classpath with the runtime classpath of the packaged application. A dependency declared as provided or compileOnly may be available to the compiler while the runtime is expected to supply it. Packaging exclusions, optional dependencies and version conflicts can also change what the process loads. Start with the earliest relevant exception and inspect the actual artifact.

> [!example]- Reasoning and worked example
>
> A Java service compiles using a library marked provided because an old application server supplied it. The new standalone container has no such server. Execution reaches the affected code path and reports a missing class. If the service now owns that library, change its scope and packaging and run the final JAR under the intended runtime.

> [!question]- Interviewer follow-ups
>
> **Is NoClassDefFoundError always a missing JAR?** No. A previous class initialization failure can also cause it. Look for the original exception.
>
> **What about NoSuchMethodError?** The class was found but the expected method is unavailable, often because of incompatible binary versions.
>
> **Why might unit tests pass?** The test runner can include dependencies absent from the final package. Exercise the shipped artifact.

> [!hint]- Quick revision
>
> Inspect the runtime that failed, its selected versions and the packaged contents.
>
> **Search terms** · Maven provided Gradle compileOnly runtime linkage NoClassDefFoundError
>
> [Reference](https://maven.apache.org/guides/introduction/introduction-to-dependency-mechanism.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question DEVOPS-017](<03 - DevOps, CI-CD and Engineering Practices Builds and dependencies.md#devops-017>) · [Return to ranked index](<00 - DevOps, CI-CD and Engineering Practices Interview Index.md>)
