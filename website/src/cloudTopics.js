const root = 'Cloud Infrastructure and Platform Engineering/';
export const cloudIndex = root + '00.00 - Cloud Infrastructure and Platform Engineering - Reading Index';

function topic(path, key, evidence, optional = false) {
  return {
    docId: root + path,
    title: path.split('/').at(-1).slice('01.00 - Cloud Infrastructure and Platform Engineering - '.length),
    optional,
    criteria: evidence.map(([criterion, label]) => ({id: `topic:cloud-platform:${key}:${criterion}`, label})),
  };
}

export const cloudChapters = [
  {title: 'Linux and compute', topics: [
    topic('01 Linux and Compute Fundamentals/01.00 - Cloud Infrastructure and Platform Engineering - Linux and Compute Fundamentals', 'linux-checkpoint', [
      ['apply', 'I traced one request from the socket through the worker to its dependency.'],
      ['explain', 'I named the first exhausted resource and the evidence that rules out high CPU as the cause.'],
    ]),
    topic('01 Linux and Compute Fundamentals/01.01 - Cloud Infrastructure and Platform Engineering - Processes Threads and Sockets', 'processes-sockets', [
      ['apply', 'I traced a listening socket and an accepted connection to the owning process.'],
      ['explain', 'I explained why starting a second JVM on the same address and port can fail.'],
    ]),
    topic('01 Linux and Compute Fundamentals/01.02 - Cloud Infrastructure and Platform Engineering - CPU Time and Memory Limits', 'cpu-memory', [
      ['apply', 'I distinguished runnable work waiting for CPU from a process that has exhausted usable memory.'],
      ['explain', 'I named the observation that would distinguish a JVM allocation failure from a container memory limit.'],
    ]),
    topic('01 Linux and Compute Fundamentals/01.03 - Cloud Infrastructure and Platform Engineering - Isolation and Shutdown', 'isolation-shutdown', [
      ['apply', 'I drew which system resources are visible from the process’s namespace.'],
      ['explain', 'I traced a stop request and identified which data survives the process restart.'],
    ]),
    topic('01 Linux and Compute Fundamentals/01.04 - Cloud Infrastructure and Platform Engineering - File Descriptors and Page Faults', 'descriptors-faults', [
      ['apply', 'I identified whether a scenario exhausted file descriptors or waited on a page fault.'],
      ['explain', 'I chose a separate observation to confirm each cause before increasing a limit.'],
    ]),
  ]},
  {title: 'Docker and containerization', topics: [
    topic('02 Docker and Containerization/02.00 - Cloud Infrastructure and Platform Engineering - Docker and Containerization', 'docker-checkpoint', [
      ['apply', 'I explained how two instances with the same image can return different answers.'],
      ['explain', 'I drew which settings are applied at launch and which state survives replacement.'],
    ]),
    topic('02 Docker and Containerization/02.01 - Cloud Infrastructure and Platform Engineering - Build a Java Image', 'java-image', [
      ['apply', 'I traced a source change through the build layers to the image selected for deployment.'],
      ['explain', 'I explained why a build step reran and identified which artifact evidence proves what launched.'],
    ]),
    topic('02 Docker and Containerization/02.02 - Cloud Infrastructure and Platform Engineering - Run and Inspect a Container', 'container-listener', [
      ['apply', 'I traced the mapping from a host port to the listener inside a container.'],
      ['explain', 'I explained why two containers can listen on the same internal port and when their host mappings conflict.'],
    ]),
    topic('02 Docker and Containerization/02.03 - Cloud Infrastructure and Platform Engineering - Replace a Running Service', 'replace-service', [
      ['apply', 'I separated data stored in a volume from changes made inside one container.'],
      ['explain', 'I drew how to start a replacement, shift traffic and remove the old instance without losing the required state.'],
    ]),
    topic('02 Docker and Containerization/02.04 - Cloud Infrastructure and Platform Engineering - Compose and Persistent Dependencies', 'compose-dependencies', [
      ['apply', 'I predicted which data survives recreation and which depends on a persistent volume.'],
      ['explain', 'I explained how the service recovers when a dependency starts late or becomes unavailable.'],
    ]),
  ]},
  {title: 'Infrastructure networking', topics: [
    topic('03 Infrastructure Networking/03.00 - Cloud Infrastructure and Platform Engineering - Infrastructure Networking', 'network-checkpoint', [
      ['apply', 'I identified the first network boundary where a request stopped progressing.'],
      ['explain', 'I used separate evidence for routing, connection setup and upstream processing.'],
    ]),
    topic('03 Infrastructure Networking/03.01 - Cloud Infrastructure and Platform Engineering - Subnets Bridges and Routes', 'subnet-route', [
      ['apply', 'I followed a packet from the process through a bridge or subnet to the next hop.'],
      ['explain', 'I identified which route changes when the destination moves to another network.'],
    ]),
    topic('03 Infrastructure Networking/03.02 - Cloud Infrastructure and Platform Engineering - DNS TCP and TLS', 'connection-timings', [
      ['apply', 'I labeled DNS lookup, TCP connection, TLS handshake and application time in a trace.'],
      ['explain', 'I predicted which step a reused connection avoids and what it leaves unchanged.'],
    ]),
    topic('03 Infrastructure Networking/03.03 - Cloud Infrastructure and Platform Engineering - Proxies and Connection Pools', 'proxy-pools', [
      ['apply', 'I traced one request waiting for an upstream connection despite a healthy listener.'],
      ['explain', 'I explained how to move a session between replicas or identify pool exhaustion from queue evidence.'],
    ]),
  ]},
  {title: 'Kubernetes architecture', topics: [
    topic('04 Kubernetes Architecture/04.00 - Cloud Infrastructure and Platform Engineering - Kubernetes Architecture', 'kube-checkpoint', [
      ['apply', 'I ordered the steps from an accepted deployment update to one new pod serving traffic.'],
      ['explain', 'I identified the next controller or worker to inspect when progress stops.'],
    ]),
    topic('04 Kubernetes Architecture/04.01 - Cloud Infrastructure and Platform Engineering - API Admission and Desired State', 'admission-state', [
      ['apply', 'I distinguished a desired replica count from the currently observed status.'],
      ['explain', 'I explained what admission proves and what still has to happen before a pod serves.'],
    ]),
    topic('04 Kubernetes Architecture/04.02 - Cloud Infrastructure and Platform Engineering - Controllers Scheduling and Startup', 'controller-scheduler-startup', [
      ['apply', 'I ordered controller creation, scheduling and kubelet startup observations.'],
      ['explain', 'I identified which component owns the next decision at each handoff.'],
    ]),
    topic('04 Kubernetes Architecture/04.03 - Cloud Infrastructure and Platform Engineering - Control Plane and Node Failure', 'control-node-failure', [
      ['apply', 'I compared a control-plane interruption with a node no longer reporting.'],
      ['explain', 'I explained which existing traffic can continue and which replacement decisions must wait.'],
    ]),
  ]},
  {title: 'Workload management', topics: [
    topic('05 Workload Management/05.00 - Cloud Infrastructure and Platform Engineering - Workload Management', 'workload-checkpoint', [
      ['apply', 'I chose a controller for a stated workload and explained what it is responsible for.'],
      ['explain', 'I drew a drain that preserves serving capacity while a node is replaced.'],
    ]),
    topic('05 Workload Management/05.01 - Cloud Infrastructure and Platform Engineering - Choose a Workload Controller', 'workload-controller', [
      ['apply', 'I chose a Deployment, StatefulSet, DaemonSet or Job based on a workload’s needs.'],
      ['explain', 'I explained whether two cooperating containers need a shared pod lifetime.'],
    ]),
    topic('05 Workload Management/05.02 - Cloud Infrastructure and Platform Engineering - Configuration and Probes', 'config-probes', [
      ['apply', 'I chose separate startup, readiness and liveness checks for a service.'],
      ['explain', 'I traced how a probe or configuration change can remove healthy capacity from service.'],
    ]),
    topic('05 Workload Management/05.03 - Cloud Infrastructure and Platform Engineering - Rollouts Drains and Disruptions', 'rollouts-drains', [
      ['apply', 'I traced a rollout and a drain using the available replica count.'],
      ['explain', 'I distinguished controller rollout limits from the disruption budget used during voluntary eviction.'],
    ]),
  ]},
  {title: 'Cluster networking and storage', topics: [
    topic('06 Cluster Networking and Storage/06.00 - Cloud Infrastructure and Platform Engineering - Cluster Networking and Storage', 'network-storage-checkpoint', [
      ['apply', 'I followed a Service name to an available pod and checked whether the needed volume can attach there.'],
      ['explain', 'I distinguished a missing endpoint from a placement restriction.'],
    ]),
    topic('06 Cluster Networking and Storage/06.01 - Cloud Infrastructure and Platform Engineering - Pod Addresses and Service Discovery', 'service-discovery', [
      ['apply', 'I resolved the example service name from another namespace and traced the endpoint choice.'],
      ['explain', 'I named the readiness evidence that explains why a rollout can leave a Service without usable endpoints.'],
    ]),
    topic('06 Cluster Networking and Storage/06.02 - Cloud Infrastructure and Platform Engineering - Gateways Policies and Meshes', 'gateway-policies', [
      ['apply', 'I explained where the gateway, network policy and mesh make their decisions.'],
      ['explain', 'I traced the allowed request path and identified which defensive policy blocked the wrong connection.'],
    ]),
    topic('06 Cluster Networking and Storage/06.03 - Cloud Infrastructure and Platform Engineering - Volumes Claims and Topology', 'volume-placement', [
      ['apply', 'I drew the binding relationship among the pod, claim and volume.'],
      ['explain', 'I explained why spare compute in another zone may not help a workload with a zonal volume.'],
    ]),
  ]},
  {title: 'Scheduling and autoscaling', topics: [
    topic('07 Scheduling and Autoscaling/07.00 - Cloud Infrastructure and Platform Engineering - Scheduling and Autoscaling', 'scaling-checkpoint', [
      ['apply', 'I counted capacity as replicas move from desired to eligible, started and serving.'],
      ['explain', 'I identified which stage limits actual throughput before adding replicas.'],
    ]),
    topic('07 Scheduling and Autoscaling/07.01 - Cloud Infrastructure and Platform Engineering - Resource Fit and Placement', 'placement-fit', [
      ['apply', 'I filtered candidates using requests and required placement constraints before scoring the rest.'],
      ['explain', 'I named which constraint can change and the operational cost of changing it.'],
    ]),
    topic('07 Scheduling and Autoscaling/07.02 - Cloud Infrastructure and Platform Engineering - Pod Scaling and Queue Demand', 'queue-demand', [
      ['apply', 'I estimated the rate needed to drain a backlog within a deadline while new work arrives.'],
      ['explain', 'I explained why CPU can remain low while the queue grows and chose a useful scaling signal.'],
    ]),
    topic('07 Scheduling and Autoscaling/07.03 - Cloud Infrastructure and Platform Engineering - Node Provisioning and Stability', 'node-provisioning', [
      ['apply', 'I traced a shortfall through node provisioning, pod startup and endpoint readiness.'],
      ['explain', 'I adjusted a control delay or threshold to avoid scaling repeatedly before new capacity can serve.'],
    ]),
  ]},
  {title: 'Cloud infrastructure', topics: [
    topic('08 Cloud Infrastructure/08.00 - Cloud Infrastructure and Platform Engineering - Cloud Infrastructure', 'cloud-checkpoint', [
      ['apply', 'I drew a public request through the regional network and identified its failure domains.'],
      ['explain', 'I counted address and compute headroom needed to evacuate one zone.'],
    ]),
    topic('08 Cloud Infrastructure/08.01 - Cloud Infrastructure and Platform Engineering - Regions Subnets and Traffic', 'regions-subnets', [
      ['apply', 'I traced the public read across routes, subnets and the load balancer.'],
      ['explain', 'I counted address headroom before moving a workload out of one zone.'],
    ]),
    topic('08 Cloud Infrastructure/08.02 - Cloud Infrastructure and Platform Engineering - Compute Identity and Storage', 'compute-identity', [
      ['apply', 'I identified which actor launches compute, which workload reads data and which storage service owns it.'],
      ['explain', 'I stated which identity needs each permission and which evidence confirms it was used.'],
    ]),
    topic('08 Cloud Infrastructure/08.03 - Cloud Infrastructure and Platform Engineering - Capacity Cost and Interruption', 'capacity-cost', [
      ['apply', 'I calculated a serving floor for work that must continue during an interruption.'],
      ['explain', 'I placed resumable work on interruptible capacity and described the cost of interruption.'],
    ]),
  ]},
  {title: 'Amazon EKS', topics: [
    topic('09 Amazon EKS/09.00 - Cloud Infrastructure and Platform Engineering - Amazon EKS', 'eks-capacity', [
      ['apply', 'I followed an EKS scale-out and located the first constraint that kept desired replicas from serving.'],
      ['explain', 'I calculated what capacity remains during a burst or replacement using the serving count.'],
    ]),
    topic('09 Amazon EKS/09.01 - Cloud Infrastructure and Platform Engineering - Managed Clusters and Compute Choices', 'eks-compute', [
      ['apply', 'I chose a compute option by identifying workload requirements that rule out alternatives.'],
      ['explain', 'I named which responsibilities stay with the team and which are managed.'],
    ]),
    topic('09 Amazon EKS/09.02 - Cloud Infrastructure and Platform Engineering - Pod Networking and Identity', 'eks-networking-identity', [
      ['apply', 'I distinguished a node or scheduler failure from a pod failing to obtain an address.'],
      ['explain', 'I identified when workload identity becomes relevant and what evidence separates that failure from startup.'],
    ]),
    topic('09 Amazon EKS/09.03 - Cloud Infrastructure and Platform Engineering - Provisioning and Upgrades', 'eks-upgrades', [
      ['apply', 'I traced a pending workload through both scheduling and node provisioning.'],
      ['explain', 'I planned node replacement during traffic and showed which capacity must remain ready.'],
    ]),
  ]},
  {title: 'Infrastructure and delivery', topics: [
    topic('10 Infrastructure and Delivery/10.00 - Cloud Infrastructure and Platform Engineering - Infrastructure and Delivery', 'delivery-checkpoint', [
      ['apply', 'I traced a change from infrastructure plan or manifest to serving traffic.'],
      ['explain', 'I explained what can be reverted and what state needs a separate recovery plan.'],
    ]),
    topic('10 Infrastructure and Delivery/10.01 - Cloud Infrastructure and Platform Engineering - Terraform State and Drift', 'terraform-state', [
      ['apply', 'I explained how to move a resource address without recreating the subnet it represents.'],
      ['explain', 'I inspected a proposed replacement and chose a safe batch given available spare subnet capacity.'],
    ]),
    topic('10 Infrastructure and Delivery/10.02 - Cloud Infrastructure and Platform Engineering - Manifests Artifacts and GitOps', 'artifact-gitops', [
      ['apply', 'I traced how the same artifact is promoted while rendering environment-specific settings.'],
      ['explain', 'I drew the control that prevents a second tenant from gaining cluster-wide authority.'],
    ]),
    topic('10 Infrastructure and Delivery/10.03 - Cloud Infrastructure and Platform Engineering - Progressive Delivery and Recovery', 'progressive-recovery', [
      ['apply', 'I chose a canary denominator and a stop threshold tied to a user outcome.'],
      ['explain', 'I identified a persistent effect that survives reversal and described a recovery action for it.'],
    ]),
  ]},
  {title: 'Fleets and regions', topics: [
    topic('11 Fleets and Regions/11.00 - Cloud Infrastructure and Platform Engineering - Fleets and Regions', 'fleet-checkpoint', [
      ['apply', 'I chose a rollout wave and named the failure domain it may affect.'],
      ['explain', 'I recalculated serving capacity before allowing a regional evacuation.'],
    ]),
    topic('11 Fleets and Regions/11.01 - Cloud Infrastructure and Platform Engineering - Cells and Failure Domains', 'cells', [
      ['apply', 'I partitioned seat traffic into cells and identified the dependencies still shared across cells.'],
      ['explain', 'I explained how one tenant proceeds during an issuer outage within the stated trust policy.'],
    ]),
    topic('11 Fleets and Regions/11.02 - Cloud Infrastructure and Platform Engineering - Discovery and Regional Routing', 'regional-routing', [
      ['apply', 'I drew a traffic move between two regions and accounted for existing connections.'],
      ['explain', 'I compared DNS steering with a request proxy using change speed and scope.'],
    ]),
    topic('11 Fleets and Regions/11.03 - Cloud Infrastructure and Platform Engineering - Rollout Waves and Evacuation', 'waves-evacuation', [
      ['apply', 'I spaced a rollout across regions and computed the capacity available after removing one region.'],
      ['explain', 'I chose when to pause rollout or change traffic weights rather than overload the survivor.'],
    ]),
  ]},
  {title: 'Production reliability', topics: [
    topic('12 Production Reliability/12.00 - Cloud Infrastructure and Platform Engineering - Production Reliability', 'reliability-checkpoint', [
      ['apply', 'I defined evidence that a repair restores the user-facing promise.'],
      ['explain', 'I stated which observation would justify holding the release despite a healthy dashboard.'],
    ]),
    topic('12 Production Reliability/12.01 - Cloud Infrastructure and Platform Engineering - Metrics Traces and Coverage', 'trace-metric-coverage', [
      ['apply', 'I counted one logical user request even when the trace has retries.'],
      ['explain', 'I explained why averaging two percentiles is misleading and chose an aggregate with the intended coverage.'],
    ]),
    topic('12 Production Reliability/12.02 - Cloud Infrastructure and Platform Engineering - Diagnose the Limiting Resource', 'resource-diagnosis', [
      ['apply', 'I placed the observed symptoms in order and located the first constrained resource.'],
      ['explain', 'I named observations that can distinguish waiting on a dependency from CPU exhaustion.'],
    ]),
    topic('12 Production Reliability/12.03 - Cloud Infrastructure and Platform Engineering - Alerting and Incident Reconstruction', 'release-evidence', [
      ['apply', 'I compared incident windows and separated observations from inferences.'],
      ['explain', 'I made a sign-or-hold decision and named the bounded-delay evidence that would change it.'],
    ]),
  ]},
  {title: 'Cluster management at scale', topics: [
    topic('13 Google Scale Cluster Management/13.00 - Cloud Infrastructure and Platform Engineering - Google Scale Cluster Management', 'cluster-management-checkpoint', [
      ['apply', 'I compared a single scheduler decision with concurrent scheduling in a worked example.'],
      ['explain', 'I named evidence that demonstrates reclamation can finish before a higher-priority deadline.'],
    ]),
    topic('13 Google Scale Cluster Management/13.01 - Cloud Infrastructure and Platform Engineering - Borg Jobs and Cells', 'borg-cells', [
      ['apply', 'I assigned the published cell components their responsibilities using the course diagram.'],
      ['explain', 'I explained how aggressive packing can remove placement choices for a later workload.'],
    ]),
    topic('13 Google Scale Cluster Management/13.02 - Cloud Infrastructure and Platform Engineering - Omega and Concurrent Scheduling', 'omega-conflicts', [
      ['apply', 'I traced two schedulers proposing changes against shared state.'],
      ['explain', 'I identified what conflicts and explained which decision must retry.'],
    ]),
    topic('13 Google Scale Cluster Management/13.03 - Cloud Infrastructure and Platform Engineering - Reclamation and Maintenance', 'reclaim-maintenance', [
      ['apply', 'I drew a reclamation timeline and compared its deadline with the final capacity total.'],
      ['explain', 'I sequenced maintenance so the required work still has enough serving machines.'],
    ]),
  ]},
  {title: 'Worked designs', topics: [
    topic('14 Worked Designs/14.00 - Cloud Infrastructure and Platform Engineering - Worked Designs', 'shared-platform-design', [
      ['apply', 'I drew an independent deployment platform design and stated its limits for teams and environments.'],
      ['explain', 'I compared the answer with the review and changed one decision based on a failure or scale requirement.'],
    ]),
    topic('14 Worked Designs/14.01 - Cloud Infrastructure and Platform Engineering - Orchestration and Placement', 'orchestration-placement', [
      ['apply', 'I assigned the placement decision to the correct component and traced a failed candidate.'],
      ['explain', 'I explained which constraints remain hard and what changes when one becomes negotiable.'],
    ]),
    topic('14 Worked Designs/14.02 - Cloud Infrastructure and Platform Engineering - Autoscaling and Provisioning', 'autoscale-provision', [
      ['apply', 'I separated workload demand estimation from node provisioning delay.'],
      ['explain', 'I calculated when new capacity becomes useful and chose a protective action in the meantime.'],
    ]),
    topic('14 Worked Designs/14.03 - Cloud Infrastructure and Platform Engineering - Deployment and Fleet Controllers', 'fleet-controllers', [
      ['apply', 'I traced the desired release state through fleet and per-cluster controllers.'],
      ['explain', 'I explained how a rollout gate limits impact without applying the same update twice unintentionally.'],
    ]),
    topic('14 Worked Designs/14.04 - Cloud Infrastructure and Platform Engineering - Discovery and Traffic Distribution', 'traffic-distribution', [
      ['apply', 'I drew discovery and request routing through a membership change.'],
      ['explain', 'I explained how old routes or existing connections drain after a new target becomes ready.'],
    ]),
    topic('14 Worked Designs/14.05 - Cloud Infrastructure and Platform Engineering - Tenant Capacity and Regional Failover', 'tenant-failover', [
      ['apply', 'I allocated tenant capacity and checked what the surviving region can absorb.'],
      ['explain', 'I chose a fair admission or shedding rule for a failover when demand exceeds capacity.'],
    ]),
    topic('14 Worked Designs/14.06 - Cloud Infrastructure and Platform Engineering - When Does Owning Infrastructure Pay', 'ownership-cost', [
      ['apply', 'I compared cloud, owned and hybrid capacity for the same workload and stated the assumptions.'],
      ['explain', 'I separated recurring costs from forecasts and identified a load or time change that reverses the decision.'],
    ]),
  ]},
  {title: 'Incident retrospectives', topics: [
    topic('15 Incident Retrospectives/15.00 - Cloud Infrastructure and Platform Engineering - Incident Retrospectives', 'incident-checkpoint', [
      ['apply', 'I wrote the trigger, the failure mechanism and the evidence for recovery as separate facts.'],
      ['explain', 'I named an observation that would show the same problem is recurring.'],
    ]),
    topic('15 Incident Retrospectives/15.01 - Cloud Infrastructure and Platform Engineering - Readiness Removes Every Endpoint', 'readiness-incident', [
      ['apply', 'I traced how readiness removed every endpoint even though processes were running.'],
      ['explain', 'I proposed a recovery action and confirmed its success with endpoint and user-request evidence.'],
    ]),
    topic('15 Incident Retrospectives/15.02 - Cloud Infrastructure and Platform Engineering - The Node Pool Cannot Grow', 'node-growth-incident', [
      ['apply', 'I followed a pending workload through autoscaling to the first infrastructure constraint.'],
      ['explain', 'I explained why requesting more nodes was insufficient and named evidence that provisioning resumed.'],
    ]),
    topic('15 Incident Retrospectives/15.03 - Cloud Infrastructure and Platform Engineering - Database Saturation During Rollout', 'database-rollout-incident', [
      ['apply', 'I traced the rollout’s additional demand to the saturated database resource.'],
      ['explain', 'I distinguished a green rollout indicator from successful user requests during recovery.'],
    ]),
    topic('15 Incident Retrospectives/15.04 - Cloud Infrastructure and Platform Engineering - GitOps Reverts a Repair', 'gitops-incident', [
      ['apply', 'I traced a manual repair being reverted by reconciliation.'],
      ['explain', 'I showed how to make the recovery durable in the desired state and verify the reconciler’s outcome.'],
    ]),
    topic('15 Incident Retrospectives/15.05 - Cloud Infrastructure and Platform Engineering - Failover Overloads the Survivor', 'survivor-incident', [
      ['apply', 'I estimated demand that moved to the surviving region and compared it with usable capacity.'],
      ['explain', 'I chose what to shed or delay and checked that admitted requests recovered.'],
    ]),
  ]},
  {title: 'Final practice', topics: [
    topic('00.05 - Cloud Infrastructure and Platform Engineering - Interview Practice', 'interview-practice', [
      ['cold-round', 'I attempted a cold incident round and explained which observation drove the next diagnostic step.'],
      ['queue-mock', 'I attempted the replicas-and-queue mock and quantified the useful serving capacity.'],
      ['replacement-mock', 'I attempted the missing-replacement mock and identified which stage had stopped.'],
      ['combined-mock', 'I traced the scheduled export after a lost reply and explained which service and deployment evidence supports the recovery decision.'],
    ], true),
    topic('00.06 - Cloud Infrastructure and Platform Engineering - Production Troubleshooting', 'troubleshooting', [
      ['container', 'I traced a running container that could not answer and located the first boundary that failed.'],
      ['no-traffic', 'I separated an observation from an inference while tracing a healthy process that received no traffic.'],
    ], true),
  ]},
];
