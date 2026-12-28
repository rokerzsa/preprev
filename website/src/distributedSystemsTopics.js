const root = 'Distributed Systems/';
export const distributedSystemsIndex = root + '00.00 - Distributed Systems - Reading Index';

function topic(path, key, evidence, optional = false) {
  return {
    docId: root + path,
    title: path.split('/').at(-1).slice('01.00 - Distributed Systems - '.length),
    optional,
    criteria: evidence.map(([criterion, label]) => ({id: `topic:distributed-systems:${key}:${criterion}`, label})),
  };
}

export const distributedSystemsChapters = [
  {title: 'System characterization and mutual exclusion', topics: [
    topic('01 System Characterization and Mutual Exclusion/01.00 - Distributed Systems - System Characterization and Mutual Exclusion', 'two-managers', [
      ['apply', 'I traced two managers acting on incomplete observations and identified the rule their local decisions can violate.'],
      ['explain', 'I showed which evidence the destination needs before accepting a launch from the new manager.'],
    ]),
    topic('01 System Characterization and Mutual Exclusion/01.01 - Distributed Systems - System Models and Partial Failure', 'partial-failure', [
      ['apply', 'I separated the facts each process knows from the global quota the system must enforce.'],
      ['explain', 'I drew a partial failure and identified a user group whose failed requests could be hidden by the aggregate.'],
    ]),
    topic('01 System Characterization and Mutual Exclusion/01.02 - Distributed Systems - Logical Time and Causal Order', 'logical-time', [
      ['apply', 'I assigned logical clocks to events and identified which events are causally ordered.'],
      ['explain', 'I showed which events remain concurrent and explained what must be recorded for a consistent snapshot.'],
    ]),
    topic('01 System Characterization and Mutual Exclusion/01.03 - Distributed Systems - Mutual Exclusion, Tokens and Leases', 'mutual-exclusion', [
      ['apply', 'I compared a coordinator, a token and lease-based entry under a missed heartbeat.'],
      ['explain', 'I traced a paused worker resuming and identified the destination check that rejects a stale grant.'],
    ]),
    topic('01 System Characterization and Mutual Exclusion/01.04 - Distributed Systems - Measuring What Users Experience', 'user-experience', [
      ['apply', 'I calculated a percentile and stated which requests and failures the denominator includes.'],
      ['explain', 'I traced where a failed request’s time went instead of adding latency percentiles from different paths.'],
    ], true),
  ]},
  {title: 'Deadlocks and agreement', topics: [
    topic('02 Deadlocks and Agreement/02.00 - Distributed Systems - Deadlocks and Agreement', 'deadlock-or-stop', [
      ['apply', 'I distinguished a circular wait from participants deliberately waiting to preserve agreement.'],
      ['explain', 'I named an observation that separates the two cases and chose a response based on it.'],
    ]),
    topic('02 Deadlocks and Agreement/02.01 - Distributed Systems - Resource and Communication Deadlocks', 'wait-for-model', [
      ['apply', 'I drew the waits for a resource case and a communication case.'],
      ['explain', 'I explained how waiting for either input changes what a cycle proves compared with waiting for both.'],
    ]),
    topic('02 Deadlocks and Agreement/02.02 - Distributed Systems - Distributed Deadlock Detection', 'distributed-deadlock', [
      ['apply', 'I drew how delayed wait reports can produce a cycle that never existed at one time.'],
      ['explain', 'I identified the evidence to recheck before aborting a victim.'],
    ]),
    topic('02 Deadlocks and Agreement/02.03 - Distributed Systems - Agreement, Elections and Quorums', 'agreement-quorums', [
      ['apply', 'I traced a Raft election during a partition and identified who can form a majority.'],
      ['explain', 'I explained why intersecting voter sets alone do not establish agreement on one value.'],
    ]),
    topic('02 Deadlocks and Agreement/02.04 - Distributed Systems - Paxos and Raft', 'paxos-raft', [
      ['apply', 'I traced an accepted value through a lost announcement and a later proposal.'],
      ['explain', 'I identified what a proposer or leader needs to preserve before making progress.'],
    ], true),
  ]},
  {title: 'Objects and remote invocation', topics: [
    topic('03 Objects and Remote Invocation/03.00 - Distributed Systems - Objects and Remote Invocation', 'upload-outcomes', [
      ['apply', 'I separated uploading bytes, committing a record, delivering a reply and publishing an event.'],
      ['explain', 'I drew one successful operation with a missing reply and one event delivered twice.'],
    ]),
    topic('03 Objects and Remote Invocation/03.01 - Distributed Systems - Remote Objects and RPC', 'remote-call-cost', [
      ['apply', 'I traced a remote call and explained what a timeout can leave unknown.'],
      ['explain', 'I compared a batch with several required calls and explained the effect on tail latency.'],
    ]),
    topic('03 Objects and Remote Invocation/03.02 - Distributed Systems - Timeouts and Safe Retries', 'safe-retries', [
      ['apply', 'I drew three histories that look like a timeout to the caller and traced one retry with the same operation identity.'],
      ['explain', 'I divided a single time budget across attempts and showed what happens when two retries race.'],
    ]),
    topic('03 Objects and Remote Invocation/03.03 - Distributed Systems - Messages, Events and Group Communication', 'message-delivery', [
      ['apply', 'I chose recipients for a command, an event and a work queue.'],
      ['explain', 'I placed a crash before and after a durable update and explained the effect on message recovery.'],
    ]),
    topic('03 Objects and Remote Invocation/03.04 - Distributed Systems - Queues and Tail Latency', 'queues-and-tail', [
      ['apply', 'I distinguished time spent waiting from time spent executing.'],
      ['explain', 'I explained why many required calls increase tail failure risk and stated one cost of hedging.'],
    ], true),
  ]},
  {title: 'Transactions, shared memory, and CORBA', topics: [
    topic('04 Transactions, Shared Memory and CORBA/04.00 - Distributed Systems - Transactions, Shared Memory and CORBA', 'commit-and-read', [
      ['apply', 'I identified what committed and what evidence a reader has about that outcome.'],
      ['explain', 'I traced a stale read after a successful write and specified the read promise needed to avoid it.'],
    ]),
    topic('04 Transactions, Shared Memory and CORBA/04.01 - Distributed Systems - Transactions and Concurrent Writes', 'transactions', [
      ['apply', 'I drew a cross-row rule violated by two concurrent writes.'],
      ['explain', 'I placed the guard at the transaction decision and explained why locking a different row does not protect the rule.'],
    ]),
    topic('04 Transactions, Shared Memory and CORBA/04.02 - Distributed Systems - Commit and Crash Recovery', 'crash-recovery', [
      ['apply', 'I put log, commit, acknowledgement and replay in order for the recovery example.'],
      ['explain', 'I traced recovery after a crash and checked what a repeated write or failover must preserve.'],
    ]),
    topic('04 Transactions, Shared Memory and CORBA/04.03 - Distributed Systems - Shared Memory and Consistency Models', 'consistency-models', [
      ['apply', 'I drew a history of reads and writes and checked whether it fits the stated consistency promise.'],
      ['explain', 'I explained what a missing invalidation acknowledgement leaves uncertain.'],
    ]),
  ]},
  {title: 'File and name services', topics: [
    topic('05 File and Name Services/05.00 - Distributed Systems - File and Name Services', 'file-name-version', [
      ['apply', 'I distinguished a file’s name, metadata and stored bytes during a rename.'],
      ['explain', 'I traced one scenario where name resolution succeeds but the request still returns the wrong version or fails.'],
    ]),
    topic('05 File and Name Services/05.01 - Distributed Systems - File Services and Metadata', 'file-metadata', [
      ['apply', 'I traced the metadata and byte requests in a download.'],
      ['explain', 'I described which records an interrupted upload leaves and how the system decides what can be cleaned up.'],
    ]),
    topic('05 File and Name Services/05.02 - Distributed Systems - Caching, Replication and Disconnected Work', 'disconnected-work', [
      ['apply', 'I traced a cached or disconnected update through reconnection.'],
      ['explain', 'I explained how a delayed cache fill can return an old value and which freshness rule addresses it.'],
    ]),
    topic('05 File and Name Services/05.03 - Distributed Systems - Name Services and Stale Routes', 'stale-routes', [
      ['apply', 'I distinguished a DNS answer, a resolved route and a connection failure.'],
      ['explain', 'I used observations from a stale-route case to identify which boundary needs investigation.'],
    ]),
    topic('05 File and Name Services/05.04 - Distributed Systems - Shard Placement and Handoff', 'shard-handoff', [
      ['apply', 'I traced a range moving from an old owner to a new owner while clients are live.'],
      ['explain', 'I identified when the new owner is caught up and how requests with an old route are handled.'],
    ], true),
  ]},
  {title: 'Scheduling and load balancing', topics: [
    topic('06 Scheduling and Load Balancing/06.00 - Distributed Systems - Scheduling and Load Balancing', 'zone-rebalance', [
      ['apply', 'I drew placement, readiness and traffic routing after a zone failure.'],
      ['explain', 'I chose an observation that distinguishes reported recovery from recovered user traffic.'],
    ]),
    topic('06 Scheduling and Load Balancing/06.01 - Distributed Systems - Scheduling and Placement Policies', 'scheduling', [
      ['apply', 'I compared two placement policies for the same work and stated who starts the search.'],
      ['explain', 'I estimated when moving work stops being worth the transfer cost.'],
    ]),
    topic('06 Scheduling and Load Balancing/06.02 - Distributed Systems - Finding the Bottleneck', 'bottleneck', [
      ['apply', 'I converted each resource limit to a common unit and found the bottleneck.'],
      ['explain', 'I estimated how much work is in flight and explained what changes if arrival rate exceeds capacity.'],
    ]),
    topic('06 Scheduling and Load Balancing/06.03 - Distributed Systems - Routing and Scaling Workers', 'ready-workers', [
      ['apply', 'I traced the difference between desired, started, ready and serving workers.'],
      ['explain', 'I explained why equal request counts can mean unequal work and how retries affect recovery.'],
    ]),
    topic('06 Scheduling and Load Balancing/06.04 - Distributed Systems - When Adding Servers Reduces Capacity', 'capacity-feedback', [
      ['apply', 'I reproduced the two-server calculation and showed why adding a server can reduce usable capacity.'],
      ['explain', 'I changed one assumption and identified spare capacity needed for a restart.'],
    ], true),
    topic('06 Scheduling and Load Balancing/06.05 - Distributed Systems - Protecting an Overloaded Service', 'overload-protection', [
      ['apply', 'I identified the feedback loop that sustains overload after its trigger is fixed.'],
      ['explain', 'I chose which traffic to admit during recovery and described a signal that the chosen control works.'],
    ], true),
  ]},
  {title: 'Incident and interview practice', topics: [
    topic('00.05 - Distributed Systems - Incident Review', 'incident-review', [
      ['diagnose', 'I traced why one configuration or network incident kept affecting requests after its trigger was reversed.'],
      ['verify', 'I compared an attempted repair with later evidence and named the signal that confirmed recovery.'],
    ], true),
    topic('00.06 - Distributed Systems - Interview Practice', 'interview-practice', [
      ['frames', 'I traced which frame could safely be released and named the evidence the sender needed.'],
      ['permits', 'I traced who can spend the final permit after a delayed or lost message.'],
      ['deleted-photo', 'I explained how an old photo could return and drew the order that produces that result.'],
      ['upload', 'I separated upload success from slow model processing and stated what the client can rely on.'],
    ], true),
  ]},
];
