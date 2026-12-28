const root = 'Microservices Architecture/';
export const microservicesIndex = root + '00.00 - Microservices Architecture - Reading Index';

function topic(path, key, evidence, optional = false) {
  return {
    docId: root + path,
    title: path.split('/').at(-1).slice('01.00 - Microservices Architecture - '.length),
    optional,
    criteria: evidence.map(([criterion, label]) => ({id: `topic:microservices:${key}:${criterion}`, label})),
  };
}

export const microservicesChapters = [
  {title: 'First exercise', topics: [
    topic('00.01 - Microservices Architecture - Start Here', 'upload-setting', [
      ['apply', 'I predicted why two healthy servers can disagree on the same upload and identified the revision each used.'],
      ['explain', 'I traced old, conflicting and invalid updates and explained when the publisher can acknowledge a fleet-wide change.'],
    ], true),
  ]},
  {title: 'Service boundaries and ownership', topics: [
    topic('01 Service Boundaries and Ownership/01.00 - Microservices Architecture - Service Boundaries and Ownership', 'boundary-checkpoint', [
      ['apply', 'I named which service owns the limit when a slow provider occupies all available workers.'],
      ['explain', 'I explained where I would bound work and what failure the caller should observe.'],
    ]),
    topic('01 Service Boundaries and Ownership/01.01 - Microservices Architecture - Reasons to Split', 'reasons-to-split', [
      ['apply', 'I named a scaling, ownership or release pressure that might justify extracting a capability.'],
      ['explain', 'I compared the improvement with the operational cost of the split and gave one reason to keep the capability together.'],
    ]),
    topic('01 Service Boundaries and Ownership/01.02 - Microservices Architecture - Model the Domain', 'model-domain', [
      ['apply', 'I drew a context map for one user action and marked which context owns each state.'],
      ['explain', 'I showed where a term or event needs translation across the boundary.'],
    ]),
    topic('01 Service Boundaries and Ownership/01.03 - Microservices Architecture - Private Data and Public Contracts', 'private-data', [
      ['apply', 'I chose an API or a projection for a query without giving the caller direct access to another service’s tables.'],
      ['explain', 'I traced how an internal schema change can roll out while consumers keep their existing contracts.'],
    ]),
  ]},
  {title: 'Contracts that survive a release', topics: [
    topic('02 Contracts That Survive a Release/02.00 - Microservices Architecture - Contracts That Survive a Release', 'paid-contract-checkpoint', [
      ['apply', 'I drew a paid confirmation interaction with an older client and a newer service.'],
      ['explain', 'I identified which deployment order and rollback combination must be safe.'],
    ]),
    topic('02 Contracts That Survive a Release/02.01 - Microservices Architecture - Operation Shape', 'operation-shape', [
      ['apply', 'I chose a synchronous operation or an admission receipt using the caller’s time and evidence needs.'],
      ['explain', 'I stated what the response proves and showed how to get an eventual result when it only confirms admission.'],
    ]),
    topic('02 Contracts That Survive a Release/02.02 - Microservices Architecture - Failure Contracts and Operation Identity', 'operation-identity', [
      ['apply', 'I distinguished a rejection, an unknown outcome and a committed result after a caller cancels.'],
      ['explain', 'I stated what identity a retry must reuse and when to look up the result instead of retrying.'],
    ]),
    topic('02 Contracts That Survive a Release/02.03 - Microservices Architecture - Compatible Contract Changes', 'compatible-changes', [
      ['apply', 'I filled the old/new client and server combinations for a contract change.'],
      ['explain', 'I identified which changes need an expansion step and kept existing wire identifiers meaningful during rollback.'],
    ]),
  ]},
  {title: 'Routing and trust', topics: [
    topic('03 Routing and Trust Across Services/03.00 - Microservices Architecture - Routing and Trust Across Services', 'screen-checkpoint', [
      ['apply', 'I drew the booking screen’s calls and chose what it may return if a dependency is late.'],
      ['explain', 'I named where deadline enforcement and the final authorization decision belong.'],
    ]),
    topic('03 Routing and Trust Across Services/03.01 - Microservices Architecture - Edge Composition and Fan-out', 'edge-fanout', [
      ['apply', 'I allocated a single caller deadline across the booking screen’s dependencies.'],
      ['explain', 'I marked which partial data is safe to return and what the client should be told about missing data.'],
    ]),
    topic('03 Routing and Trust Across Services/03.02 - Microservices Architecture - Discovery and Endpoint Selection', 'discovery', [
      ['apply', 'I traced how a stale endpoint can stay selected after the process stops being ready.'],
      ['explain', 'I counted attempts across the path and identified one owner for retries.'],
    ]),
    topic('03 Routing and Trust Across Services/03.03 - Microservices Architecture - Workload Identity and Tenant Trust', 'tenant-trust', [
      ['apply', 'I distinguished a workload’s identity from a user’s authority to act.'],
      ['explain', 'I showed where the data owner rechecks tenant and operation scope after an access change.'],
    ]),
  ]},
  {title: 'Workflows across data owners', topics: [
    topic('04 Workflows Across Data Owners/04.00 - Microservices Architecture - Workflows Across Data Owners', 'payment-workflow-checkpoint', [
      ['apply', 'I traced an order that spans Booking and Payment and named each owner’s final local decision.'],
      ['explain', 'I explained which intermediate state the customer sees if only one side has committed.'],
    ]),
    topic('04 Workflows Across Data Owners/04.01 - Microservices Architecture - Choose a Transaction Boundary', 'transaction-boundary', [
      ['apply', 'I placed the last-seat invariant inside one owner’s transaction.'],
      ['explain', 'I modeled intermediate states and an expiry when payment lives outside that transaction.'],
    ]),
    topic('04 Workflows Across Data Owners/04.02 - Microservices Architecture - Coordinate a Saga', 'saga', [
      ['apply', 'I drew legal saga transitions for cancellation racing with authorization.'],
      ['explain', 'I explained which compensation is a new business action and what happens if it fails.'],
    ]),
    topic('04 Workflows Across Data Owners/04.03 - Microservices Architecture - Recover Unfinished Work', 'recover-work', [
      ['apply', 'I put an outgoing event into the same transaction as the source change.'],
      ['explain', 'I replayed a duplicate and an uncertain external effect and identified when reconciliation is needed.'],
    ]),
  ]},
  {title: 'Queries and event history', topics: [
    topic('05 Queries and Event History/05.00 - Microservices Architecture - Queries and Event History', 'summary-checkpoint', [
      ['apply', 'I separated receipt freshness from summary freshness in a customer response.'],
      ['explain', 'I stated what evidence the caller can use while the summary catches up.'],
    ]),
    topic('05 Queries and Event History/05.01 - Microservices Architecture - Compose or Project a Query', 'query-composition', [
      ['apply', 'I chose composition or projection using the query’s latency and freshness requirements.'],
      ['explain', 'I explained what to show when the receipt is newer than the summary.'],
    ]),
    topic('05 Queries and Event History/05.02 - Microservices Architecture - Keep a Projection Trustworthy', 'projection-progress', [
      ['apply', 'I traced a duplicate event and saved the projection effect with its checkpoint.'],
      ['explain', 'I explained how to catch up from a snapshot without skipping a concurrent update.'],
    ]),
    topic('05 Queries and Event History/05.03 - Microservices Architecture - Choose the Source of Truth', 'source-of-truth', [
      ['apply', 'I chose a current-state record or an event history based on the required decisions and retention.'],
      ['explain', 'I traced two commands racing against one history and stated how to rebuild a derived view.'],
    ]),
  ]},
  {title: 'Capacity and failure isolation', topics: [
    topic('06 Capacity and Failure Isolation/06.00 - Microservices Architecture - Capacity and Failure Isolation', 'zone-capacity-checkpoint', [
      ['apply', 'I computed what is still available to serve requests after losing a zone.'],
      ['explain', 'I named what to shed first so the agreed critical operation remains usable.'],
    ]),
    topic('06 Capacity and Failure Isolation/06.01 - Microservices Architecture - Size a Dependency Graph', 'dependency-sizing', [
      ['apply', 'I converted one user operation into demand on each dependency using consistent units.'],
      ['explain', 'I estimated concurrent work and recalculated the bottleneck after a zone loss.'],
    ]),
    topic('06 Capacity and Failure Isolation/06.02 - Microservices Architecture - Bound the Damage', 'backpressure', [
      ['apply', 'I traced a cancelled client wait to the downstream work that may still use a slot.'],
      ['explain', 'I chose where to apply backpressure and explained how to avoid synchronised retries.'],
    ]),
    topic('06 Capacity and Failure Isolation/06.03 - Microservices Architecture - Share a Scarce Resource', 'resource-fairness', [
      ['apply', 'I distinguished a hard global cap from a fair distribution of capacity.'],
      ['explain', 'I drew a safe transfer of unused quota and what each region can still spend during a partition.'],
    ]),
  ]},
  {title: 'Extraction and safe rollout', topics: [
    topic('07 Extraction Testing and Safe Rollout/07.00 - Microservices Architecture - Extraction Testing and Safe Rollout', 'extract-payment-checkpoint', [
      ['apply', 'I drew the old and new paths for moving one tenant’s Payment traffic.'],
      ['explain', 'I named the evidence needed before moving writes and what would make rollback unsafe.'],
    ]),
    topic('07 Extraction Testing and Safe Rollout/07.01 - Microservices Architecture - Introduce a Boundary Gradually', 'shadow-read', [
      ['apply', 'I planned a shadow read compared at a common source version.'],
      ['explain', 'I explained how to keep the comparison away from the live response and interpret a mismatch.'],
    ]),
    topic('07 Extraction Testing and Safe Rollout/07.02 - Microservices Architecture - Move Write Authority', 'write-authority', [
      ['apply', 'I drew a cutover and guarded the write when an old worker resumes.'],
      ['explain', 'I described which data must move back before returning write authority to the original owner.'],
    ]),
    topic('07 Extraction Testing and Safe Rollout/07.03 - Microservices Architecture - Prove Release Safety', 'release-evidence', [
      ['apply', 'I chose a canary signal and a stop rule based on the user outcome at risk.'],
      ['explain', 'I traced a lost commit acknowledgement during the canary and decided what evidence permits continuing.'],
    ]),
  ]},
  {title: 'Operating a changing fleet', topics: [
    topic('08 Operating a Changing Fleet/08.00 - Microservices Architecture - Operating a Changing Fleet', 'restore-fleet-checkpoint', [
      ['apply', 'I separated accepting new work from draining the backlog in the restore plan.'],
      ['explain', 'I named a user signal that reveals delayed work after servers look healthy.'],
    ]),
    topic('08 Operating a Changing Fleet/08.01 - Microservices Architecture - Separate Control from Serving', 'control-serving', [
      ['apply', 'I drew desired state, observed state and the reconciler that connects them.'],
      ['explain', 'I explained what the serving plane can keep doing during a control-plane outage.'],
    ]),
    topic('08 Operating a Changing Fleet/08.02 - Microservices Architecture - Observe a User Outcome', 'user-outcome', [
      ['apply', 'I defined a user-facing outcome measure and calculated the allowed failures for a stated window.'],
      ['explain', 'I traced an operation across an async hop and explained why an improving error rate can hide old work.'],
    ]),
    topic('08 Operating a Changing Fleet/08.03 - Microservices Architecture - Respond and Restore', 'restore', [
      ['apply', 'I compared rollback, roll-forward and containment under a concrete failure.'],
      ['explain', 'I separated restoring traffic from safely draining the queue and named evidence for each.'],
    ]),
  ]},
  {title: 'Worked designs', topics: [
    topic('09 Worked Designs/09.01 - Microservices Architecture - Paid Booking', 'paid-booking', [
      ['apply', 'I planned Payment cutover while Booking retains authority over the seat.'],
      ['explain', 'I replayed one paid confirmation and explained where its final decision is recorded.'],
    ], true),
    topic('09 Worked Designs/09.02 - Microservices Architecture - Distributed Job Scheduler', 'job-scheduler', [
      ['apply', 'I drew how a scheduled occurrence is recorded and dispatched durably.'],
      ['explain', 'I distinguished its launch identity from a worker’s authority to finish it.'],
    ], true),
    topic('09 Worked Designs/09.03 - Microservices Architecture - Global Tenant Quota', 'global-quota', [
      ['apply', 'I allocated disjoint tenant rights that remain safe while a region is unreachable.'],
      ['explain', 'I traced a repeat of the same spend and showed why it cannot consume the quota twice.'],
    ], true),
    topic('09 Worked Designs/09.04 - Microservices Architecture - Configuration Distribution', 'configuration', [
      ['apply', 'I drew how each instance serves from an installed configuration without waiting for the publisher.'],
      ['explain', 'I traced a crash between staging and activation and explained which revision the server should use afterward.'],
    ], true),
    topic('09 Worked Designs/09.05 - Microservices Architecture - Partitioned Key-Value Store', 'partitioned-store', [
      ['apply', 'I moved both key data and saved operation results during a range handoff.'],
      ['explain', 'I replayed a conditional write after the move and explained why a retry must recover its previous decision.'],
    ], true),
    topic('09 Worked Designs/09.06 - Microservices Architecture - Reliable Message Delivery', 'reliable-delivery', [
      ['apply', 'I separated message intake progress from the progress of applying its business effects.'],
      ['explain', 'I showed how ordinary processing and repair coordinate authority for one account.'],
    ], true),
    topic('09 Worked Designs/09.07 - Microservices Architecture - Distributed Observability', 'observability-design', [
      ['apply', 'I drew a reporting window and showed how missing measurements are exposed.'],
      ['explain', 'I traced a collector acknowledgement loss and explained what can be stated about a quiet tenant.'],
    ], true),
  ]},
  {title: 'Java integration labs', topics: [
    topic('10 Java Integration Labs/10.01 - Microservices Architecture - Database Contention', 'lab-contention', [
      ['apply', 'I predicted what a timeout and retry can prove while another session holds the row.'],
      ['explain', 'I identified the row count and saved receipt that demonstrate which claimant won.'],
    ], true),
    topic('10 Java Integration Labs/10.02 - Microservices Architecture - Broker Durability', 'lab-durability', [
      ['apply', 'I traced where the broker journal, retry delivery and database effect become durable.'],
      ['explain', 'I identified the message ID and final balance that would demonstrate an unchanged effect after redelivery.'],
    ], true),
    topic('10 Java Integration Labs/10.03 - Microservices Architecture - Provider Failures', 'lab-provider', [
      ['apply', 'I traced a provider accepting a release while its response breaks partway through.'],
      ['explain', 'I compared the evidence from a client error, authoritative lookup and matching replay.'],
    ], true),
    topic('10 Java Integration Labs/10.04 - Microservices Architecture - Replicated Failover', 'lab-failover', [
      ['apply', 'I showed which assignment should survive the loss of an elected leader.'],
      ['explain', 'I named the read and subsequent write that would demonstrate recovery under the new leader.'],
    ], true),
    topic('10 Java Integration Labs/10.05 - Microservices Architecture - Payment Sandbox', 'lab-sandbox', [
      ['apply', 'I traced the order references used to correlate a synthetic sandbox checkout and its cancellation.'],
      ['explain', 'I identified what before-and-after provider evidence would confirm the final test state.'],
    ], true),
  ]},
  {title: 'Interview practice', topics: [
    topic('00.05 - Microservices Architecture - Interview Practice', 'interview-practice', [
      ['frames', 'I traced which frames can be forwarded in order and described what evidence makes that safe.'],
      ['logs', 'I identified which log lines should survive the interruption and why.'],
      ['inference', 'I placed inference in the image service flow and explained what the user sees when a prediction is delayed.'],
      ['publishers', 'I drew how the feed index keeps events from several publishers and explained how to handle progress.'],
      ['expiry', 'I drew the cache and origin behaviour when a popular result expires at noon.'],
      ['sites', 'I traced when the sites first become connected and stated the order in which events must be considered.'],
    ], true),
  ]},
];
