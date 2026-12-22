# Docker and Kubernetes · Configuration and releases

[Docker and Kubernetes interview index](<00 - Docker and Kubernetes Interview Index.md>)

[Rank 10 · K8S-043](#k8s-043) · [Rank 14 · K8S-044](#k8s-044) · [Rank 23 · K8S-045](#k8s-045) · [Rank 28 · K8S-046](#k8s-046) · [Rank 34 · K8S-047](#k8s-047) · [Rank 39 · K8S-048](#k8s-048) · [Rank 45 · K8S-049](#k8s-049) · [Rank 50 · K8S-050](#k8s-050)

## K8S-043

How do ConfigMaps and Secrets reach a container, and what happens when the values change?

*Rank 10 · Configuration and releases · Compare · Easy*

> [!success]- Interview answer
>
> I’d put ordinary configuration in a ConfigMap and sensitive values in a Secret or a supported external secret integration. Both can supply environment variables or mounted files. A running process does not automatically receive new environment values. Normal projected volume updates propagate eventually, and the application must reopen or reload the data. A subPath mount does not receive those updates.

> [!example]- Reasoning and worked example
>
> A database password rotates. A task still reading its startup environment keeps the old value and fails on the next new connection. Roll the Pods in a controlled way or use projected files with an explicit reload and pool refresh mechanism. Verify new connections using the intended version without printing the credential.

> [!question]- Interviewer follow-ups
>
> **Does base64 make a Kubernetes Secret confidential?** No. Restrict access, protect storage and avoid exposing values in logs or release output.
>
> **Does changing a ConfigMap automatically trigger a Deployment rollout?** Only a change to the Pod template or an additional controller triggers that behavior. A versioned reference is one approach.
>
> **Why might a file update seem ignored?** The process may hold an old descriptor or cache parsed values. Check reload handling and mount type.

> [!hint]- Quick revision
>
> Separate classification, delivery and reload. Verify the process actually uses the new configuration.
>
> **Search terms** · ConfigMap Secret environment volume subPath rotation
>
> [Reference](https://kubernetes.io/docs/concepts/configuration/secret/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-015](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-015>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-044

During a rolling update, which versions serve requests and how do you know the rollout is healthy?

*Rank 14 · Configuration and releases · Trace · Hard*

> [!success]- Interview answer
>
> A rolling Deployment can serve both revisions while replacing Pods. The Service normally selects stable labels shared by both ReplicaSets. Readiness controls ordinary endpoint eligibility. I’d inspect desired, updated, ready and available replicas, then match endpoint addresses to revision digests and check actual error rates. A rollout can be available while the new behavior is wrong.

> [!example]- Reasoning and worked example
>
> ~~~sh
> kubectl -n shop rollout status deployment/orders --timeout=120s
> kubectl -n shop get replicasets -l app=orders
> kubectl -n shop get pods -l app=orders -o wide
> kubectl -n shop get endpointslices -l kubernetes.io/service-name=orders
> ~~~
>
> With four replicas, maxSurge one and maxUnavailable zero, a healthy rollout can create a fifth non-terminating Pod before reducing the old set. Once the new Pod is available, an old one can be removed. Terminating Pods may still consume resources beyond that nominal envelope. If initialization fails, the rollout may stall with old Pods serving.

> [!question]- Interviewer follow-ups
>
> **Why not select the new image version in the Service immediately?** That can cut over before enough new endpoints exist. Use an explicit traffic-switch design if that is intended.
>
> **Does progress deadline expiry automatically restore the old release?** A Deployment can report stalled progress. A separate controller or operator must decide recovery.
>
> **What if users see mixed API behavior?** Keep overlapping versions compatible and test both paths during transition.

> [!hint]- Quick revision
>
> Check old and new ReplicaSets, endpoint eligibility and version-specific client outcomes.
>
> **Search terms** · rolling update maxSurge maxUnavailable rollout status availability
>
> [Reference](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-015](<03 - Docker and Kubernetes Control plane and workloads.md#k8s-015>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-045

How would you roll back a bad Kubernetes release without losing compatible database writes?

*Rank 23 · Configuration and releases · Design · Hard*

> [!success]- Interview answer
>
> I’d pause further promotion, identify the known-good image digest and compare the release’s schema, configuration and emitted event changes with what the previous application understands. A Deployment rollback restores a prior Pod template. It does not reverse database writes, external configuration or message formats. I’d choose a compatible rollback or a forward fix based on those facts.

> [!example]- Reasoning and worked example
>
> Release B adds a nullable column while A still reads the old representation. If B preserves the old values, A can often return safely. If B has begun storing a new status A cannot parse, first restore compatibility through a safe translation or patched reader. Keep both representations until the rollback window closes.

> [!question]- Interviewer follow-ups
>
> **How would you inspect revision history?** Review Deployment rollout history, ReplicaSets, image identities and the source-controlled release record.
>
> **What if a GitOps controller manages the workload?** Update the declared source of truth so reconciliation does not reapply the bad revision.
>
> **How do you prove recovery?** Check serving digests, representative reads of records written during B, new writes and user error rates.

> [!hint]- Quick revision
>
> Roll back only compatible behavior. Inventory durable changes before restoring the old template.
>
> **Search terms** · rollout undo rollback schema compatibility GitOps
>
> [Reference](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-044](<07 - Docker and Kubernetes Configuration and releases.md#k8s-044>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-046

What problem does Helm solve, and how would you review a chart change before deployment?

*Rank 28 · Configuration and releases · Choose · Medium*

> [!success]- Interview answer
>
> Helm packages related Kubernetes resources into a chart and renders templates using supplied values. A release tracks a deployed instance of that chart. I’d review the chart and dependency versions, environment-specific values and the resulting resource changes. Plain manifests or Kustomize can be simpler for a small set of fixed overlays.

> [!example]- Reasoning and worked example
>
> ~~~sh
> helm lint ./orders
> helm template orders ./orders -f values-test.yaml
> ~~~
>
> An environment override changes the Service targetPort from http to api, but the Deployment still exposes a port named http. The template may render successfully. Compare the resulting YAML across resources, inspect selectors and ports and check compatibility against the intended cluster policies before approving rollout.

> [!question]- Interviewer follow-ups
>
> **What does helm lint prove?** It catches chart issues and some structural mistakes. It cannot prove an application will become healthy.
>
> **Why treat rendered output carefully?** Values and rendered Secret resources can contain credentials. Keep sensitive output out of shared logs.
>
> **Does rolling back a release undo every effect?** External writes, schema changes and hook side effects require separate recovery planning.

> [!hint]- Quick revision
>
> Review the rendered resource relationships, then test what static rendering cannot prove.
>
> **Search terms** · Helm chart values template lint release rollback
>
> [Reference](https://helm.sh/docs/chart_template_guide/debugging/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-045](<07 - Docker and Kubernetes Configuration and releases.md#k8s-045>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-047

The same image digest works in staging but fails in production. How would you compare the environments?

*Rank 34 · Configuration and releases · Diagnose · Medium*

> [!success]- Interview answer
>
> I’d verify the running platform-specific image and compare effective Pod specifications after admission. Check command and arguments, configuration versions, mounted paths, workload identity, resource limits, node architecture and sidecars. Then compare dependency addresses, network policies, traffic and data shape. A digest fixes image content, not all runtime inputs.

> [!example]- Reasoning and worked example
>
> Staging and production use the same image. Production admission injects a read-only root filesystem and the application tries to write a temporary file under /app. Logs show a write failure before readiness. Provide a narrowly scoped writable temporary mount, test the production security context in staging and confirm the revised Pod serves traffic.

> [!question]- Interviewer follow-ups
>
> **How do you compare secrets safely?** Compare references, version IDs and access outcomes without dumping contents.
>
> **What if only production load reproduces it?** Compare concurrency, request sizes, connection pool waits and resource pressure under representative traffic.
>
> **Why inspect live Pods as well as Git?** Defaults, mutations and environment-specific overlays can change the effective runtime specification.

> [!hint]- Quick revision
>
> Fix artifact identity, then compare effective configuration, platform and real workload.
>
> **Search terms** · environment drift admission mutation image digest runtime config
>
> [Reference](https://kubernetes.io/docs/tasks/debug/debug-application/debug-running-pod/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-005](<01 - Docker and Kubernetes Images and builds.md#k8s-005>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-048

How do service accounts, Kubernetes RBAC and AWS workload roles differ on EKS?

*Rank 39 · Configuration and releases · Explain · Medium*

> [!success]- Interview answer
>
> A Kubernetes ServiceAccount gives a workload an identity for cluster interactions. RBAC authorizes Kubernetes API operations on resources within its granted scope. AWS permissions come from a separate IAM identity, such as an EKS Pod Identity role associated with the service account or a role through IRSA. Pulling an image can involve another principal before application code starts.

> [!example]- Reasoning and worked example
>
> A reporting Pod can read its ConfigMap through the Kubernetes API but receives AccessDenied on S3. Inspect the effective AWS caller, service account association, supported SDK credential chain and intended IAM resource scope. Granting a Kubernetes ClusterRole will not authorize an AWS object read. Conversely, an S3 role does not grant Kubernetes API access.

> [!question]- Interviewer follow-ups
>
> **What if the Pod only consumes a mounted ConfigMap?** Application code may need no permission to read ConfigMaps through the API. Grant only what it actually calls.
>
> **Who pulls from ECR?** On ordinary EKS EC2 nodes the node-side pull identity commonly needs that access. Fargate uses its Pod execution role.
>
> **How would you test isolation?** Check an allowed and a denied Kubernetes action and separately verify the intended AWS resource boundary.

> [!hint]- Quick revision
>
> Identify the caller, target API and applicable authorization system before changing permissions.
>
> **Search terms** · EKS Pod Identity IRSA ServiceAccount RBAC IAM ECR
>
> [Reference](https://docs.aws.amazon.com/eks/latest/userguide/pod-identities.html) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-032](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-032>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-049

How would you release a new API version to a small share of users and decide whether to expand?

*Rank 45 · Configuration and releases · Design · Medium*

> [!success]- Interview answer
>
> I’d deploy stable and candidate versions behind distinct backend selectors and use a supported gateway or routing layer to control traffic. Define success metrics and rollback thresholds before the change. Start with a small share, compare against stable for similar users and expand only after enough representative traffic. Preserve compatibility while both versions can write data.

> [!example]- Reasoning and worked example
>
> At 2,000 requests per second, a 5% candidate weight gives about 100 requests per second on average, or 60,000 over ten minutes. Measure actual exposure and independent user outcomes. If the candidate shows elevated checkout failures, return its weight to zero, watch existing streams drain and verify that the remaining version can read candidate-written data.

> [!question]- Interviewer follow-ups
>
> **Why not just make one of twenty Pods the canary?** Long-lived connections, request skew and balancing policies can produce a very different traffic split.
>
> **How do you keep users on the same version?** Use a stable cohort assignment where supported and check that caching preserves the cohort boundary.
>
> **What if the feature is rarely exercised?** Count relevant operations and include controlled synthetic checks before expanding.

> [!hint]- Quick revision
>
> Separate capacity share from exposure. Measure the candidate cohort and prove rollback compatibility.
>
> **Search terms** · canary Gateway API traffic weighting stable candidate rollback
>
> [Reference](https://gateway-api.sigs.k8s.io/guides/user-guides/traffic-splitting/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-045](<07 - Docker and Kubernetes Configuration and releases.md#k8s-045>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)

## K8S-050

Design a safe EKS rollout for a Java API that starts slowly, scales under load and talks to RDS.

*Rank 50 · Configuration and releases · Design · Hard*

> [!success]- Interview answer
>
> I’d promote a tested Java image by digest, spread replicas across zones and use a startup probe that covers measured initialization. Readiness reflects safe admission and liveness detects local failure. I’d account for ALB registration, surge Pods, drain time and RDS pool demand before scaling. Release to a small observed cohort, retain compatible rollback and verify real orders as traffic moves.

> [!example]- Reasoning and worked example
>
> ~~~text
> Client → ALB → healthy private Pods across zones → RDS
> Release digest → Deployment → new ReplicaSet → readiness + target health
> Metrics by revision → continue, hold or recover
> ~~~
>
> Suppose the HPA maximum is 12, rollout surge is two and the database budget for this service is 180 connections. Fourteen non-terminating Pods at 12 each can request 168 connections. Two draining Pods still holding 12 each raise that to 192, exceeding budget. With 16 simultaneous pools at ten each, the ceiling falls to 160. Verify the assumed overlap under real termination timing and constrain clients or use a proxy if more overlap is possible.

> [!question]- Interviewer follow-ups
>
> **What if new tasks initialize slowly?** Preserve serving capacity, inspect startup timings and target registration and ensure surge Pods fit the cluster.
>
> **What if a rollout is green but order latency doubles?** Stop expansion, compare revision-specific traces and pool wait and shift traffic to a compatible known-good release if safe.
>
> **How would you test a zone loss?** In a controlled environment verify surviving capacity, endpoint redistribution, database reconnection and one durable outcome per operation.

> [!hint]- Quick revision
>
> Budget cold start, overlap, external health and database concurrency together. Verify a real transaction.
>
> **Search terms** · EKS rollout Java startup ALB RDS pool HPA surge recovery
>
> [Reference](https://kubernetes.io/docs/concepts/workloads/controllers/deployment/) · [Cloud course](<../../../Cloud Infrastructure and Platform Engineering/00.00 - Cloud Infrastructure and Platform Engineering - Reading Index.md>)
>
> [Related question K8S-035](<05 - Docker and Kubernetes Health and diagnosis.md#k8s-035>) · [Return to ranked index](<00 - Docker and Kubernetes Interview Index.md>)
