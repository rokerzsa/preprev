# Docker and Kubernetes · Images and builds

[Docker and Kubernetes interview index](<00 - Docker and Kubernetes Interview Index.md>)

[Rank 1 · K8S-001](#k8s-001) · [Rank 6 · K8S-002](#k8s-002) · [Rank 13 · K8S-003](#k8s-003) · [Rank 20 · K8S-004](#k8s-004) · [Rank 25 · K8S-005](#k8s-005) · [Rank 35 · K8S-006](#k8s-006) · [Rank 44 · K8S-007](#k8s-007)

## K8S-001

How do a Docker image, a container and a virtual machine differ? What does a container actually isolate?

*Rank 1 · Images and builds · Compare · Easy*

> [!success]- Interview answer
>
> An image packages a filesystem and execution defaults in immutable layers and metadata. A container is an instance of that image with process state, runtime settings and a writable layer. On Linux, namespaces isolate views of resources such as processes and networking, while control groups account for and constrain resource use. Containers generally share the host kernel. A virtual machine boots its own guest kernel on virtualized hardware.

> [!example]- Reasoning and worked example
>
> Start two containers from one image. They share read-only image content, but writing /tmp/report in one writable layer does not put the file in the other. Restarting the same Docker container can retain that layer. Removing and recreating the container starts with a fresh one unless the data lives on a mount.

> [!question]- Interviewer follow-ups
>
> **What if Docker runs Linux containers on a Mac?** A Linux VM provides the kernel those containers share.
>
> **Does a separate process namespace guarantee resource limits?** No. Configure and verify CPU and memory controls separately.
>
> **When would a VM make sense?** A different guest kernel or a required virtualization boundary can outweigh extra startup and memory cost.

> [!hint]- Quick revision
>
> Image describes the package. Container adds runtime state. Identify which kernel runs the process.
>
> **Search terms** · Docker image container VM namespaces cgroups writable layer
>
> [Reference](https://docs.docker.com/learn/content/what-is-a-container/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> **After your attempt** · [Predict what survives container replacement](<../../../Cloud Infrastructure and Platform Engineering/02 Docker and Containerization/02.03 - Cloud Infrastructure and Platform Engineering - Replace a Running Service.md#replace-an-image-and-keep-the-data>) · [AI 1.16](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#backend>)
>
> [Related question K8S-014](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-014>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-002

How would you package a Java 21 service so the same small image runs in every environment?

*Rank 6 · Images and builds · Design · Medium*

> [!success]- Interview answer
>
> I’d compile and test in a builder stage, then copy only the executable artifact into a compatible Java 21 runtime stage. Keep the build context small, run with a non-root identity and inject environment-specific settings at runtime. Publish the image once and promote its verified digest across environments. A rebuild from the same commit can still pull different dependencies.

> [!example]- Reasoning and worked example
>
> ~~~dockerfile
> FROM maven:3.9-eclipse-temurin-21 AS build
> WORKDIR /src
> COPY pom.xml .
> RUN mvn -B dependency:go-offline
> COPY src ./src
> RUN mvn -B verify
>
> FROM eclipse-temurin:21-jre
> WORKDIR /app
> COPY --from=build --chown=10001:10001 /src/target/orders.jar /app/orders.jar
> USER 10001:10001
> EXPOSE 8080
> ENTRYPOINT ["java", "-jar", "/app/orders.jar"]
> ~~~
>
> This sketch assumes a single-module Maven project with a pinned build configuration producing an executable target/orders.jar. The image tags make the example readable. For reproducible releases pin approved base digests, lock build inputs and record the final image digest. Test that UID 10001 can read the JAR and write only to required locations.

> [!question]- Interviewer follow-ups
>
> **Why not copy the full build directory?** It can include source, caches and tools the runtime does not need.
>
> **How do you provide private build credentials?** Use a scoped build secret mount and keep credentials out of image layers and command history.
>
> **What would you test in the final image?** JVM startup, health paths, certificate trust, signal handling and permissions under the intended runtime restrictions.

> [!hint]- Quick revision
>
> Build once, promote the digest and test the runtime identity with its real filesystem permissions.
>
> **Search terms** · Dockerfile multi-stage Java 21 Maven non-root digest
>
> [Reference](https://docs.docker.com/build/building/multi-stage/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-001](<01 - Docker and Kubernetes Images and builds.md#k8s-001>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-003

Why does changing one Java file cause Docker to download every dependency again?

*Rank 13 · Images and builds · Diagnose · Medium*

> [!success]- Interview answer
>
> Docker build cache reuse depends on the instruction and its inputs. If I copy the entire repository before resolving Maven dependencies, changing a source file invalidates that copy and subsequent dependent steps. I’d copy stable dependency descriptors first, resolve dependencies, then copy changing sources. Keep the build context small with a targeted .dockerignore.

> [!example]- Reasoning and worked example
>
> In the orders Dockerfile, editing OrderController.java changes COPY src and the verification step. An unchanged pom.xml can leave the dependency step reusable on a builder with that cache. In a multi-module build I’d include relevant parent and module descriptors before dependency resolution. A persistent Maven cache mount can also save downloads when a step reruns.

> [!question]- Interviewer follow-ups
>
> **What if CI uses a fresh builder?** Use a supported external build cache or managed cache strategy. A correct layer order alone cannot recover a discarded cache.
>
> **What belongs in .dockerignore?** Exclude local targets, repository metadata and private files that the build does not need.
>
> **Does cache reuse prove repeatable dependencies?** No. Pin build inputs and verify artifacts. A mutable remote dependency can still change a clean build.

> [!hint]- Quick revision
>
> Put stable inputs before volatile ones and distinguish a layer hit from a package cache hit.
>
> **Search terms** · Docker build cache .dockerignore BuildKit Maven layers
>
> [Reference](https://docs.docker.com/build/cache/optimize/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-002](<01 - Docker and Kubernetes Images and builds.md#k8s-002>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-004

How do CMD, ENTRYPOINT, shell form and exec form change container behavior?

*Rank 20 · Images and builds · Compare · Medium*

> [!success]- Interview answer
>
> ENTRYPOINT defines the executable or fixed invocation and CMD can supply defaults. With an exec-form entrypoint, arguments after the Docker image name replace CMD and are appended to the entrypoint. Shell form introduces shell interpretation and can interfere with passing signals to the application. I’d use exec form for a JVM unless a wrapper is necessary and deliberately forwards signals.

> [!example]- Reasoning and worked example
>
> ~~~dockerfile
> ENTRYPOINT ["java", "-jar", "/app/orders.jar"]
> CMD ["--profile=local"]
> ~~~
>
> For the example below, running the image normally passes the default profile to the application. Supplying --profile=prod replaces that default. A JVM option such as -Xmx belongs before -jar or in a supported JVM configuration mechanism. Putting it after the JAR sends it to the application.

> [!question]- Interviewer follow-ups
>
> **Does exec form expand environment variables automatically?** It does not invoke a shell for expansion. Use application configuration or an intentional wrapper.
>
> **Why does PID 1 matter?** The container stop signal reaches the main process. A shell that fails to forward it can prevent graceful termination.
>
> **How does Kubernetes override these?** The container command field corresponds to entrypoint and args corresponds to default arguments.

> [!hint]- Quick revision
>
> Trace the actual argument vector and identify which process receives shutdown signals.
>
> **Search terms** · Docker ENTRYPOINT CMD shell exec PID 1 Java
>
> [Reference](https://docs.docker.com/reference/dockerfile/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-002](<01 - Docker and Kubernetes Images and builds.md#k8s-002>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-005

How do image tags, digests and pull policies affect reproducibility?

*Rank 25 · Images and builds · Explain · Medium*

> [!success]- Interview answer
>
> A tag is a name that can be reassigned. A digest identifies specific image content or a multi-platform index. For release promotion I’d record and deploy the tested digest and retain the source revision as metadata. Pull policy determines when the kubelet resolves or retrieves an image. It cannot turn a mutable tag into a stable release identity.

> [!example]- Reasoning and worked example
>
> Two nodes use orders:stable under IfNotPresent. One already has yesterday’s build and the other downloads today’s. Both Pod templates look identical, but behavior differs. Pin a verified digest and compare reported runtime image identities with the expected platform-specific manifest. Retain that artifact for rollback.

> [!question]- Interviewer follow-ups
>
> **Does Always download every layer on every start?** It resolves the image reference on launch and can reuse matching cached layers.
>
> **Will reassigning the tag restart existing Pods?** No. Running containers are not automatically replaced by a registry tag change.
>
> **What if a digest refers to an image index?** Different architectures may select distinct child manifests from the same pinned index.

> [!hint]- Quick revision
>
> Tags aid naming. Digests pin artifacts. Pull policy controls launch behavior.
>
> **Search terms** · image tag digest imagePullPolicy Always IfNotPresent registry
>
> [Reference](https://kubernetes.io/docs/concepts/containers/images/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-032](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-032>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-006

How would you harden a container image and its runtime without breaking Java startup?

*Rank 35 · Images and builds · Evaluate · Medium*

> [!success]- Interview answer
>
> I’d start with a maintained minimal runtime image, pin and review dependencies and exclude build-only tools and credentials from the final stage. At runtime use a non-root UID, disable privilege escalation, drop unnecessary capabilities and make the root filesystem read-only where feasible. Give the application explicit writable locations and only the identity permissions it needs.

> [!example]- Reasoning and worked example
>
> A Java service needs to read /app/orders.jar and create temporary files under /tmp. Keep the JAR readable by the application UID, mount a size-limited emptyDir at /tmp and run with a read-only root. Exercise startup, TLS, uploads and memory pressure before rollout. An image that starts only as root has a permissions problem to investigate.

> [!question]- Interviewer follow-ups
>
> **How do you supply build secrets?** Use temporary build secret mounts and ensure tools do not copy credentials into outputs or logs.
>
> **What if the image has no shell for troubleshooting?** Use logs, metrics and authorized platform debugging tools rather than adding production utilities by default.
>
> **Does using a non-root image user enforce every runtime restriction?** The workload security context and admission policy must also prevent unintended overrides.

> [!hint]- Quick revision
>
> Minimize the artifact, constrain execution and test required writes and trust stores.
>
> **Search terms** · non-root securityContext readOnlyRootFilesystem capabilities Java temp
>
> [Reference](https://kubernetes.io/docs/concepts/security/pod-security-standards/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-002](<01 - Docker and Kubernetes Images and builds.md#k8s-002>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-007

A production image is several times larger than its JAR. How do you locate and remove unnecessary bytes?

*Rank 44 · Images and builds · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d inspect the image’s layer history and compare the final filesystem with the build context. Large costs often come from a JDK, dependency cache, copied source tree or unnecessary tools. Removing a file in a later layer can hide it without removing bytes from earlier layers. A clean runtime stage avoids carrying the build history into the release image.

> [!example]- Reasoning and worked example
>
> ~~~sh
> docker image history orders:release-7
> docker image inspect orders:release-7
> ~~~
>
> A builder downloads 600 MB of dependencies and outputs a 75 MB JAR. Copying only that JAR into the runtime stage avoids shipping the Maven cache as part of the application layer. Compare registry transfer size and unpacked node storage separately. Shared base layers can make later pulls cheaper than the total image size suggests.

> [!question]- Interviewer follow-ups
>
> **Why not just switch to the smallest possible base?** Check certificates, native dependencies, fonts, time zones and troubleshooting requirements before accepting the trade-off.
>
> **Does .dockerignore alone shrink every image?** It limits context inputs. The final layers still depend on the Dockerfile instructions.
>
> **What would you measure after shrinking it?** Cold-node pull time, startup latency, runtime compatibility and operating effort.

> [!hint]- Quick revision
>
> Find the expensive layer and prevent unnecessary bytes from entering the final stage.
>
> **Search terms** · Docker history image size layers JDK JRE multi stage
>
> [Reference](https://docs.docker.com/build/building/best-practices/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-002](<01 - Docker and Kubernetes Images and builds.md#k8s-002>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)
