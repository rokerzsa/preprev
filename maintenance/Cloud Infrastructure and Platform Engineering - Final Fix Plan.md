# Cloud Infrastructure and Platform Engineering — Final fix plan

## Implementation record · 17 December 2026

All six passes were applied to the 73 pages in the [ordered review](Cloud%20Infrastructure%20and%20Platform%20Engineering%20-%20Ordered%20Review.md). The original findings and proposal below describe the pre-revision baseline. Keep the independent checks as a reader assessment.

| Pass | Result in the revised course |
| --- | --- |
| 1 | A7 evolves from a local counter to an authoritative read. Separate views show processes, network hops, startup order and the writer. |
| 2 | The Deployment, membership and volume sequences distinguish API decisions, local execution and traffic. |
| 3 | The EKS case follows two placement paths and accounts for 16,800 queued reads when steady demand is finally matched. |
| 4 | The release and fleet cases connect configuration ownership, regional limits, retry amplification and missing observations. |
| 5 | Five designs have separate architecture, state and follow-up comparisons. Five incidents have neutral entry questions and staged evidence. |
| 6 | The production build passed. All 73 pages were indexed once and 538 internal references resolved in the rendered articles. The guided route now finishes at Interview Practice and Production Troubleshooting. |

Headless Chromium checks covered 390 px and 1,280 px layouts. All 51 diagrams rendered and all 113 answer controls opened from their initially closed state. Wide figures scroll within their own region. These checks validate the presentation and navigation. Independent understanding still needs a reader attempt.

## Original review and proposed changes

[Open the ordered review of all 73 pages](Cloud%20Infrastructure%20and%20Platform%20Engineering%20-%20Ordered%20Review.md)

## Decision

Keep the 15-module syllabus. Put the next revision effort into **explaining one deployment from start to finish**, then use that model to make the learner defend decisions under failure. A reader should be able to close the notes, redraw the system, predict what changes during a traffic burst and explain why a plausible repair might fail.

The intended reader knows basic Java, HTTP and arithmetic. They should not have to know Kubernetes vocabulary to understand why Kubernetes is useful. The library also serves a second reader who has ten minutes before a Google-style design discussion. Give the first reader a causal explanation and the returning reader a short decision, diagnostic table and an answer they can uncover.

**Scope.** Revision notes only. Keep the diagrams, quantitative examples and paper-based HLD and LLD exercises. No commands, provisioning, executable examples or additional course. These are proposed revisions. The existing lessons have not been changed by this review.

## Evidence and limits

I inspected the seven orientation and practice pages, 15 module overviews and 51 units in sequence. The [page register](Cloud%20Infrastructure%20and%20Platform%20Engineering%20-%20Ordered%20Review.md) records one principal action for each. I also compared the article links with the generated Docusaurus navigation. The findings are a content review, not a learner study or a claim about the frequency of questions in Google interviews.

| Finding | Why it changes the plan |
| --- | --- |
| All 15 modules have overviews and every content unit participates in a reading path. | Keep the structure. Repair the reasoning between existing pages. |
| Of the 26 Mermaid diagrams, two are in orientation, 15 in module overviews and nine in individual lessons. Modules 04–13 have 30 individual lessons and no inline Mermaid diagram. | Put visuals at decisions where learners need a sequence or ownership boundary. Keep good calculations and tables as they are. |
| The strongest exercises include the idle worker, the four infeasible nodes, CPU versus queue scaling, two conflicting schedulers and the regional retry calculation. | Reuse these counterexamples. Do not replace them with general definitions or add duplicate primers. |
| The course often changes the workload at a unit boundary. The shift from a fixed label to a database-backed service, then a worker queue, is rarely named. | Carry one lookup and one clearly identified background job. Label independent numerical examples. |
| Three explicit Continue destinations differ from the generated Next destination. The wrap-up also offers two different exits. | A valid link can still teach the wrong sequence. Compare destinations after rendering. |

**Triage.** 20 pages have a P0 action, 49 have a P1 explanation or practice improvement and four have P2 refinements. P0 includes high-impact pedagogy and navigation, not just technical errors. The register includes good material worth keeping, so these counts should not be read as 73 broken pages.

## The revision pattern to apply

### Module overview

1. Open with a decision the previous module could not answer. Restate the single fact the reader needs to carry forward.
2. Show the relevant portion of the same architecture. Define the actors and what an arrow means. Separate a request, a control change and an observation.
3. List units in order with the question each resolves. Provide a short route for someone revising a symptom.
4. End with an exit problem, a collapsed explanation and one changed assumption. State what the reader should redraw before continuing.

### Individual lesson

| Part | Standard for the next edit |
| --- | --- |
| Situation | Begin with an observable problem, who is affected and one constraint. Reuse A7 where the same workload makes sense. |
| Definition | Give the plain-language meaning, owner, scope, lifetime and one common confusion. Expand the acronym on its first required use. Link to the canonical explanation when revisiting it. |
| Mechanism | Walk through what existed before, who observed it, who made the decision, where it was recorded, who enforces it and what the caller can observe. |
| Representation | Use a boundary diagram for placement, a sequence for time, a table for alternatives or state transitions, and arithmetic with units for capacity. A picture must answer a question the text alone makes hard. |
| Evidence | Show a realistic observation, a competing explanation and the next measurement that separates them. Label assumptions and any invented timings. |
| Interview challenge | Ask for a choice and a rejected alternative. Reveal a worked answer after the question. Change one constraint and require a revised decision. |
| Transition | Close with the result just established and the remaining unknown. The opening of the next lesson should resolve that unknown. Keep the existing Continue convention. |

Use these as editorial checks. Avoid seven identical headings on every page. A definition can take two sentences. A contested placement can require a diagram, a state table and a counterexample.

## Repair order and acceptance gates

| Pass | Work in dependency order | Acceptance gate |
| --- | --- | --- |
| 1 · Orientation and prerequisites | Repair 00.01, 00.03 and 00.04. Clarify the fixed lookup, the read owner and the outbox writer in 02.00–02.04. Fold the process and connection definitions into 01 and 03. | A reader can distinguish code, artifact, process, container, socket and durable record before seeing a cluster. |
| 2 · Kubernetes architecture | Redraw 04.00 and 04.02, use one object example through 05, split the planes in 06.00 and repair the label-change case in 06.01. | Trace a binding, a status change, an endpoint update and a customer request as four different events. |
| 3 · Scaling to EKS | Connect 07.00, 07.02 and 07.03 to 08.00 and 09.00–09.03. Add the managed deployment walkthrough below. | Calculate when the first new request finishes. Explain why scaling can fail with free CPU and how to identify the responsible layer. |
| 4 · Release and fleet operations | Assign field ownership in 10, map clusters to cells in 11.00, finish the weighted evacuation in 11.03 and feed outcome evidence from 12 into the rollout. | Defend a deployment during one regional failure using actual capacity and affected users. |
| 5 · Google-focused design practice | Ground 13 in the published designs. Test stale observations in 14, especially 14.02. Make 15.00–15.05 diagnosis-first and close the guided path through the mock. | Complete one unseen variation with a diagram, number, guard, disproof and safe recovery rule. |
| 6 · Editorial and rendered review | Resolve remaining P1 and P2 rows in their existing units. Check old links, glossary ownership, diagram semantics, timing arithmetic, disclosure behavior and pagination. | Re-run the full reading path and the symptom routes on the generated site. No learner must create infrastructure or run code. |

## Worked repair for the managed deployment lesson

### Proposed 09.00 teaching example · Why did adding pods fail to add capacity?

**Carry forward.** A7 is a read served by interchangeable Java replicas. The reservation owner still decides whether the seat can be sold. An asynchronous export is a different workload. Never combine reads/s with jobs/s.

**Definition in context.** A pod is the unit Kubernetes places on a node. A node supplies resources. The scheduler selects a feasible node for an unbound pod and records the assignment through the API. A node provisioner can request more machines when a compatible option exists. The node agent starts the assigned workload. A readiness result is evidence about that copy. The router still needs an eligible destination and traffic that reaches it.

~~~mermaid
flowchart TD
  subgraph control[Control and observation]
    M[Demand metric] --> H[Pod autoscaler]
    H -->|desired count| API[API and stored objects]
    API -->|observed intent| R[Deployment and ReplicaSet controllers]
    R -->|child objects| API
    API -->|unbound pod| S[Scheduler]
    S -->|binding if feasible| API
    API -->|unschedulable demand| N[Node provisioner]
    N -->|request compatible compute| C[Cloud provider]
    C -->|new node registers through its agent| API
    API -->|assignment observed| K[Kubelet and runtime]
    K -->|pod status| API
    API -->|matching pods| E[EndpointSlice controller]
    E -->|publish membership| API
  end
  subgraph traffic[One possible serving path]
    U[Client] --> G[Regional load balancer]
    G --> P[Gateway proxy]
    P --> B[Ready reader pod]
    B --> D[Seat data owner]
  end
  API -. endpoint updates .-> P
  K -. starts .-> B
~~~

The dotted arrows are changes to the serving path. A live request follows the solid arrows in the lower group. This example assumes an endpoint-aware gateway. Other implementations may forward through a Service virtual IP or a cloud target group. Draw the selected path explicitly. Use a second, small placement sketch for two availability zones, one subnet per zone, node interfaces, pod IPs and the shared data owner. Keep the geographical view separate from the control sequence.

**Numerical trace.** Assume ten ready readers, 70 sustainable requests/s each at the chosen operating point and demand of 980/s. Four additional readers are required. Two can fit now. Two require one new node. Use a constant workload, no retries, no shedding and an ideal queue for this calculation. The timeline is illustrative.

| Interval | Evidence | What follows |
| --- | --- | --- |
| 0–20 s | Ten serving, desired rises to fourteen | 280/s deficit adds 5,600 waits. A changed target adds no throughput by itself. |
| 20–80 s | Twelve serving, two unbound | 140/s deficit adds 8,400 waits. Inspect feasible node types, zones and provisioning. |
| 80–100 s | New node registers, both pods bind, no new endpoints yet | 140/s deficit adds 2,800 waits. Inspect IP allocation, image, initialization and readiness. |
| At 100 s | Fourteen receive traffic | Capacity equals demand. The accumulated 16,800 requests have no drain capacity. |
| Recovery | Require the queue empty within a further 120 seconds | Add 140/s useful capacity, two more ready readers at the same rate, provided the data owner can sustain 1,120/s and the extra readers are available immediately. |

**Follow-up.** If the client deadline is 200 ms, which assumption became untenable? Most queued reads would expire. Bound admission, discard expired work, control retries and measure successful responses within deadline. For a durable job queue, instead preserve work and include the time needed to bring the next two workers online.

**Second follow-up.** If every pod is bound but network setup fails, contrast subnet exhaustion with a missing registry permission. The former fails sandbox creation. The latter concerns image retrieval and the pull identity. A new node in the same exhausted subnet may consume more addresses. Check observations before requesting a larger pool.

Use the [Kubernetes scheduler description](https://kubernetes.io/docs/concepts/scheduling-eviction/kube-scheduler/) for the binding boundary, the [Service documentation](https://kubernetes.io/docs/concepts/services-networking/service/) for membership, and [EKS address planning](https://docs.aws.amazon.com/eks/latest/best-practices/ip-opt.html) for the provider-specific constraint. Keep these details in their owning units and reuse the example here.

## What must cross each module boundary

Use this as a rewrite checklist for both sides of the handoff. Inside modules, the independent check in each [unit row](Cloud%20Infrastructure%20and%20Platform%20Engineering%20-%20Ordered%20Review.md) supplies the result the following unit may assume.

| Handoff | Ending question and next opening |
| --- | --- |
| 01 → 02 | Which process state belongs in a release? Start from a second machine that needs the same runtime and different local state. |
| 02 → 03 | A Compose name identifies a dependency. After resolution, which interface receives the packet and how does the reply return? |
| 03 → 04 | A proxy cannot create a healthy upstream. Who restores the desired number of backends after a host disappears? |
| 04 → 05 | Kubernetes can create a replacement. Do a reader, a database member and a nightly export need the same identity and retry rule? |
| 05 → 06 | A new reader reports ready. Which selection and network steps must complete before the first customer reaches it? |
| 06 → 07 | A zone-bound volume rules out a machine with spare CPU. Which other constraints remove candidates and how do we choose among the survivors? |
| 07 → 08 | Extra replicas need machines. What addresses, permissions, zone capacity and budget exist before the burst? |
| 08 → 09 | A regional network is available. Which actions are managed by EKS, which belong to the node and which remain application decisions? |
| 09 → 10 | A replacement node can join. Which reviewed artifact and configuration will reach it, and who reconciles drift? |
| 10 → 11 | One cluster passes its gate. How many users and failure domains can the next rollout wave expose? |
| 11 → 12 | The rollout depends on regional evidence. What if the least healthy region stops reporting? |
| 12 → 13 | The service misses latency targets during maintenance. How much batch capacity can the scheduler reclaim before the next deadline? |
| 13 → 14 | Two planners chose the same resource. Draw the decision that rejects the stale proposal and survives a lost acknowledgement. |
| 14 → 15 | A design promised safety. Which production observation would disprove it, and which competing diagnosis would you rule out first? |

## Keep revision fast while making practice independent

**Example for 15.02.** Offer a neutral prompt through the interview page. “Eight readers are pending. Cluster CPU is 35%. Queue age is climbing. What do you inspect first?” Preserve the descriptive incident title in the lookup index. Put the neutral question before the link or disclose the linked explanation only after an attempt.

1. Ask for two predictions. No node assignment suggests a different path from a bound pod that cannot start.
2. Reveal that all eight are unbound and require zone B. Ask whether the known node shape can fit one.
3. Reveal each request of two CPUs and 4 GiB and a template with six CPUs and 10 GiB usable. The limiting dimension is memory, so two fit. Eight need four new machines.
4. Reveal the pool maximum. Ask the learner to justify changing it and to name one reason the change may fail. Then replace the template with only 3 GiB. The earlier remedy no longer works.
5. End with a recovery criterion based on first useful completions and the age of unfinished work. Ask what signal would have detected the failure before the user complained.

Preserve the distinction between original interview exercises, fictional incidents and published research. For real operating context, connect one documented scheduling decision to [Borg](https://research.google/pubs/large-scale-cluster-management-at-google-with-borg/) and one concurrency choice to [Omega](https://research.google/pubs/omega-flexible-scalable-schedulers-for-large-compute-clusters/). For a documented incident, reuse the existing [Distributed Systems incident review](../Revision%20Library/Distributed%20Systems/00.05%20-%20Distributed%20Systems%20-%20Incident%20Review.md) and ask what would change in this deployment. Keep actual numbers from the source separate from the teaching numbers. Use [Google’s design workbook](https://sre.google/workbook/non-abstract-design/) as a public reasoning reference. No claim is made that any mock is a previously asked Google question.

## Avoid duplicating neighboring courses

| Existing home | Keep there | Add here |
| --- | --- | --- |
| Distributed Systems 02.03, 05.03 and 06.01 | Quorum proofs, stale names and placement theory | Observable effect of an API loss, connection reuse and infeasible placement |
| Microservices Architecture 04.03, 07.02 and 08.02 | Durable publication, write ownership and success denominators | Runtime dependencies, rollout overlap and telemetry coverage |
| Platform 03.03, 12.02 and 15.03 | One pool arithmetic example in 03.03 | Diagnosis from measurements in 12.02 and mixed-version recovery in 15.03 |
| Platform 07, 09 and 14 | One definition of each control loop in 07 | EKS implementation choices in 09 and durable controller races in 14 |
| Platform 10.02 and 15.04 | Normal GitOps operation in 10.02 | Unannounced intervention and forensic timeline in 15.04 |

## Verification before calling the revision complete

**Guided route.** Test the rendered page controls, not just filenames.

| Page | What the existing generated site does | Target |
| --- | --- | --- |
| Start Here 00.01 | Continue opens 01.00, Next opens 00.00 | Both open 01.00. Leave the index available as a separate link. |
| Syllabus 00.04 | Continue opens 01.00, Next opens 00.05 | Both open 01.00. Keep the mock as an explicit shortcut. |
| Final incident 15.05 | Continue opens 00.05, Next opens Graph Theory | Both open 00.05 within this track. |
| Troubleshooting 00.06 | Return opens 00.00, Next starts 01.00 | Choose one end-of-review action. Prefer Return to the index and suppress the competing Next. |

Keep the sidebar as a reference index. Scope pagination overrides to these pages. Verify Previous where a forced Next would otherwise produce a confusing reversal. Check local reading links and Docusaurus separately.

**Independent read-through.** Cover the answers. A reader with basic Java and HTTP should be able to do all of the following.

- Draw the request path and provisioning loop separately, identifying the first step that could still fail after each successful observation.
- Calculate the queue accumulated before useful capacity appears. Change one placement constraint and justify a new action.
- Draw the regional plan, remove its busiest failure domain and prove the selected traffic split stays within the stated constraints.
- Show which stale write, duplicate grant or delayed observation must lose in each of the five state tables.
- Diagnose each incident from a neutral symptom, name the next observation and specify a reversible action and a recovery condition.

**Publication checks.** Confirm all lesson references resolve, all existing pages appear once in search, renamed anchors remain reachable, diagrams parse and are legible on a narrow screen, table links render, and answer disclosures do not leak the key result. Rebuild after the future edits. The present review examined the existing source and generated navigation. It did not test a revised implementation.
