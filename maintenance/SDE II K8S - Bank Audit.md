# Docker and Kubernetes documentation audit

[Progress](<SDE II Interview Revision - Progress.md>) · [Coverage review](<SDE II Docker and Kubernetes - Coverage Review.md>)

The 50 ranked conversations include a Java 21 multi-stage image, matching Deployment and Service, rollout inspection commands, diagnosis from prior logs and a closing EKS release scenario. Source checks through K8S matched 1,100 neutral prompts in both rank orders and checked 10,767 local links across 191 notes.

The offline checker `node maintenance/check-sde-k8s.cjs --complete` verified the answer sections and three answered follow-ups per entry, compared 12 numerical examples and inspected the Dockerfile stage count, artifact copy, runtime UID, exposed port and Java entrypoint. It extracted the YAML from the answer notes and used kubectl client v1.32.2 with Kustomize v5.5.0 to assemble the local resources. The checks matched labels, selector, named target port, container port and HTTP probe paths.

The manifests illustrate the same orders service with example registry, build inputs and health endpoints. Local assembly does not validate server-side admission or prove runtime behavior. No container image was built, no cluster or cloud account was accessed and no rollout was executed. Website verification remains deferred until all documentation is complete.
