const root = 'Interview Preparation/';
export const interviewIndex = root + '00.00 - Interview Preparation Index';

function topic(key, name, attempt, review, {title = name, round, optional = false} = {}) {
  return {
    docId: root + key + ' - ' + name,
    title,
    optional,
    ...(round && {anchor: 'progress-' + round}),
    criteria: [
      {id: `topic:interview:${key}${round ? ':' + round : ''}:attempt`, label: attempt},
      {id: `topic:interview:${key}${round ? ':' + round : ''}:review`, label: review},
    ],
  };
}

function rounds(key, name, choices) {
  return choices.map(([round, title, attempt, review]) =>
    topic(key, name, attempt, review, {round, title, optional: true}));
}

const scenarioGroups = [
  ['L', 'Backend object design', 4],
  ['J', 'Project discussion', 3],
  ['W', 'Working preference', 5],
  ['S', 'System design', 5],
  ['D', 'Coding', 4],
  ['R', 'Recruiter', 2],
  ['T', 'Technical discussion', 2],
  ['V', 'Code review', 2],
  ['U', 'Live debugging', 2],
  ['F', 'Product architecture', 2],
  ['H', 'Hiring manager', 2],
];

const scenarioRounds = scenarioGroups.flatMap(([prefix, label, count]) =>
  Array.from({length: count}, (_, index) => {
    const code = prefix + String(index + 1).padStart(2, '0');
    return [
      code.toLowerCase(), `${code} · ${label}`,
      'I attempted this scenario and recorded the decision or example I used.',
      'I debriefed the attempt and distinguished what I demonstrated, what needed help and what I would retry.',
    ];
  }));

export const interviewChapters = [
  {title: 'Prepare and debrief', topics: [
    topic('01.01', 'Interview Preparation - Behavioral Story Bank',
      'I recorded an anonymized event privately, including my decision and who depended on it.',
      'I chose one fact to support the result and named a follow-up I can answer honestly.', {title: 'Behavioral Story Bank'}),
    topic('01.02', 'Interview Preparation - Project Walkthrough',
      'I rehearsed a short project opening that names my contribution and an observed result.',
      'I explained how the changed constraint affects my design and identified what I would measure.', {title: 'Project Walkthrough'}),
    topic('04.01', 'Review an Interview Attempt',
      'I recorded one claim, its evidence and the first unsupported step after a round.',
      'I chose a specific retry and separated traced, executed, hinted and unobserved work.'),
    topic('04.02', 'Five Revision Sessions',
      'I chose a decision from the five-session plan and attempted it before consulting the worked material.',
      'I compared my reasoning with the suggested evidence and scheduled a different question.'),
    topic('12.01', 'Select a Role and Level',
      'I confirmed a target role and chose a route based on its expected scope.',
      'I gave two versions of the same decision with different depth and explained which fits the confirmed round.'),
    topic('12.03', 'Plan by Time Available',
      'I picked a session that fits the available time and kept a slot to debrief it.',
      'I matched my next session to a specific weak decision instead of repeating finished material.'),
  ]},
  {title: 'Technical screens and coding choices', topics: [
    topic('02.01', 'Interview Preparation - Java Coding Mock',
      'I chose an unseen contract and used the clock to clarify, solve and trace a case.',
      'I recorded any exposure, help and changed requirement, and distinguished tracing from running code.', {title: 'Java Coding Mock', optional: true}),
    topic('03.01', 'Java Backend Live Screen',
      'I traced the timeout case from the attempt counter through the transaction to the provider result.',
      'I identified my first unsupported claim and explained what the customer can safely be told.', {optional: true}),
    topic('03.03', 'Short Technical Screen',
      'I reproduced the shorter diagnostic using only its opening facts.',
      'I recorded what proves the original job survives the changed request and chose the next exercise.', {optional: true}),
    topic('03.04', 'Order History Screen',
      'I proposed the order-history pagination rule and gave a page with ties and an empty order.',
      'I checked uniqueness, tenant scope and which retrieval step adds extra selects.', {optional: true}),
    ...rounds('06.01', 'Live Coding Choices', [
      ['a', 'Coding A · Login events', 'I clarified the event identity and attempted the distinct threshold calculation.', 'I checked a duplicate or boundary event and explained how to handle crossing only once.'],
      ['b', 'Coding B · Dependencies', 'I attempted the finish-time calculation and included a cycle and an empty input.', 'I explained the evidence for a critical chain and what changes with two workers.'],
      ['c', 'Coding C · Activity feeds', 'I attempted to produce the first k distinct IDs from multiple sorted feeds.', 'I traced duplicates and explained which lower bound is needed when one feed pauses.'],
      ['settings', 'API · Historical settings', 'I designed the lookup for out-of-order writes and same-time replacement.', 'I traced the missing predecessor and justified the storage and lookup cost.'],
      ['membership', 'API · Random membership', 'I designed insert, removal and random selection for distinct IDs.', 'I traced a removal and explained why each remaining member has the same chance.'],
      ['bookings', 'API · Bookings', 'I designed acceptance and cancellation for half-open intervals.', 'I checked adjacency, overlap and cancellation of the exact start.'],
      ['snapshots', 'API · Snapshots', 'I designed set, snapshot and historical query without copying every index.', 'I traced a historical lookup and explained how repeated updates are stored.'],
    ]),
    ...rounds('06.04', 'Coding Changes Under Pressure', [
      ['crossing', 'Changed contract · Threshold crossing', 'I attempted the threshold-change exercise and traced a long gap.', 'I compared the new state with the baseline contract and noted any behavior I did not run.'],
      ['workers', 'Changed contract · Witness and workers', 'I returned a candidate witness and considered the limit on workers.', 'I gave a schedule that demonstrates or disproves the original finish time.'],
      ['stalled', 'Changed contract · Stalled feed', 'I attempted an emission decision when one source stopped responding.', 'I explained which observed bound or explicit deadline justifies emitting another record.'],
    ]),
  ]},
  {title: 'Project and experience conversations', topics: [
    ...rounds('05.01', 'Recruiter and Resume Screens', [
      ['recruiter', 'Recruiter screen', 'I gave a role-specific introduction with one action I personally owned.', 'I prepared a question about the next round and checked that my scope claims are supportable.'],
      ['resume', 'Resume bullet screen', 'I explained the evidence behind an anonymized resume claim.', 'I replaced one vague or unsupported result with a narrower verifiable one.'],
    ]),
    ...rounds('05.02', 'Project and Leadership Conversations', [
      ['project', 'Project walkthrough rehearsal', 'I told the same project at two lengths while keeping the decision and evidence consistent.', 'I explained which detail would justify expanding the answer for a technical follow-up.'],
      ['ownership', 'Behavioral retrieval', 'I selected a truthful event without reading a worked answer first.', 'I identified my role, the viable alternative and a result I can defend.'],
      ['manager', 'Hiring manager rehearsal', 'I named the decision owner and what I would communicate after the constraint changed.', 'I explained what can still ship and what would make me change the plan.'],
    ]),
  ]},
  {title: 'Engineering discussions and labs', topics: [
    topic('07.01', 'Follow a Java Request', 'I traced the request from the Java entry point through the database.', 'I located the first uncertain effect and chose evidence that would confirm it.', {optional: true}),
    topic('07.02', 'Concurrent Operations', 'I traced two callers through a shared resource or permit boundary.', 'I compared ways to bound waiting and identified which observation proves the fix.', {optional: true}),
    topic('07.03', 'Concurrent Failure Lab', 'I reproduced or traced the failing interleaving before reading the debrief.', 'I recorded whether I ran or traced the repair and chose a regression case.', {optional: true}),
    topic('07.04', 'Run a Local Checkout Service', 'I traced the last-unit conflict and the lost-receipt recovery using the same intent.', 'I compared the durable order and receipt after recovery and marked any local or container checks I did not run.', {optional: true}),
    topic('08.01', 'Why More Workers Can Be Slower', 'I predicted where extra workers would wait under the supplied workload.', 'I chose an observation that distinguishes thread contention from useful parallelism.', {optional: true}),
    topic('08.02', 'Browser to Service', 'I traced the request from browser through the connection and service layers.', 'I used the two failures to explain which timing would narrow down the first slow boundary.', {optional: true}),
    topic('08.03', 'Database Decisions', 'I traced a read through its query and indexes and a separate contested write.', 'I explained which isolation or indexing choice addresses each case and which evidence would verify it.', {optional: true}),
    topic('08.04', 'Storage and Recovery', 'I traced which storage changes survive the crash in the example.', 'I defended an engine choice and described the recovery evidence for a changing store.', {optional: true}),
    ...rounds('09.01', 'Live Object Design and Repair', [
      ['seat', 'Object design · Seat operation', 'I drew the transitions with expiry and tested a stale confirmation.', 'I explained the guarantee and chose an input that could break the design.'],
      ['review', 'Object design · Review round', 'I wrote the first actionable review comment before reading the checks.', 'I backed the comment with a test and explained why it comes before the alternatives.'],
      ['repair', 'Object design · Repair round', 'I reproduced the smallest failure before attempting a repair.', 'I chose a regression test and recorded whether I ran it or only traced it.'],
    ]),
    ...rounds('09.03', 'Three Review Diffs', [
      ['save', 'Review diff · Order save', 'I traced the order save and wrote a prioritized comment.', 'I identified the smallest verification that could prove the concern.'],
      ['limit', 'Review diff · Concurrency limit', 'I traced resource ownership through the concurrency limit.', 'I gave a test that would expose a leak after a failed call.'],
      ['shortcut', 'Review diff · Read shortcut', 'I traced what the read shortcut returns under changed input.', 'I identified an evidence-backed reason to keep or reject the change.'],
    ]),
    topic('09.04', 'Lending and Regression Lab', 'I explained the borrowing invariant and reproduced or traced the failing case.', 'I explained what each of the two checks proves and which path remains unobserved.', {optional: true}),
  ]},
  {title: 'Design and recovery interviews', topics: [
    ...rounds('10.01', 'Design One Feed Two Ways', [
      ['product', 'Feed · Product interview', 'I defined the user action and traced a normal interaction and a failure.', 'I explained how I would measure the user experience after the design change.'],
      ['infrastructure', 'Feed · Infrastructure interview', 'I estimated load and traced the storage and fan-out path.', 'I defended the recovery or overload trade-off and named the metric that would change it.'],
    ]),
    ...rounds('10.02', 'Design Interruptions', [
      ['ledger', 'Design interruption · Ledger', 'I traced the first effect that becomes uncertain in the ledger case.', 'I chose the record that decides whether another attempt is safe.'],
      ['dispatch', 'Design interruption · Dispatch', 'I traced an assignment that can reach more than one worker.', 'I explained which guarantee prevents a stale result from taking over.'],
      ['collaboration', 'Design interruption · Collaborative document', 'I walked through conflicting edits under the changed constraint.', 'I explained what remains visible after repair and how to verify convergence.'],
    ]),
    ...rounds('10.03', 'Engineering Decision Practice', [
      ['fault-test', 'Decision 1 · Controlled fault test', 'I chose whether to continue the test using separate control and experiment groups.', 'I named the measurement that would overturn my decision.'],
      ['retry-load', 'Decision 2 · Attempts and capacity', 'I estimated whether the surviving capacity can take the retry load.', 'I identified which attempt rate would change my routing decision.'],
      ['version', 'Decision 3 · Retry across versions', 'I chose the version to apply when a retry crosses a client upgrade.', 'I explained what stable operation evidence makes that choice defensible.'],
      ['repair', 'Decision 4 · Incident repair', 'I chose how to verify the incident response after the service recovers.', 'I separated proof of recovery from proof that the failure cannot recur.'],
      ['live-copy', 'Decision 5 · Live data copy', 'I decided whether to switch readers given the two revisions and the late snapshot.', 'I explained why a matching count is insufficient and proposed one comparison.'],
      ['hot-owner', 'Decision 6 · Hot merchant', 'I compared balanced writers with the observed hot merchant load.', 'I described which work a read cache can remove and which work still needs a writer.'],
      ['api', 'Decision 7 · Internal boundary', 'I decided how to preserve ownership when a module needs another module’s data.', 'I named which change in workload or ownership would make a remote boundary worthwhile.'],
      ['small-team', 'Decision 8 · Chat with a small team', 'I selected what two operators can support and named a feature I would defer.', 'I defended the decision against the stated chat workload and recovery obligation.'],
      ['search', 'Decision 9 · Search technology', 'I decided whether the measured delay justifies a separate search service.', 'I chose the trial result or deadline that would reverse that decision.'],
      ['recovery-cost', 'Decision 10 · Infrastructure cost', 'I compared cumulative cost and the recovery requirements for both options.', 'I identified which cost or recovery assumption would reverse the choice.'],
      ['latency', 'Decision 11 · Critical path', 'I traced serial and parallel work and chose which improvement could reduce user-visible time.', 'I measured the effect against the full critical path instead of one component alone.'],
    ]),
    ...rounds('11.01', 'Distributed Decisions Under Failure', [
      ['leader', 'Distributed decision · Leader unavailable', 'I traced the request through the loss of a leader.', 'I identified what evidence makes the new reply safe to trust.'],
      ['offline', 'Distributed decision · Offline edits', 'I traced what each replica sees and how the changes can be reconciled.', 'I named which conflicting choices need the user’s decision.'],
      ['worker', 'Distributed decision · Worker returns', 'I traced what happens when a paused worker returns after ownership has changed.', 'I explained the check that rejects a stale action and how to observe it.'],
      ['ledger', 'Distributed decision · Mismatched dashboard', 'I reconciled the dashboard against the ledger at a common observation point.', 'I identified the next check before taking action on a mismatch.'],
    ]),
    topic('11.02', 'Booking Across Boundaries', 'I traced the booking across service and authority boundaries.', 'I applied the same reasoning to the independent transfer and identified where the earlier answer stops applying.', {optional: true}),
  ]},
  {title: 'Live rehearsals', topics: [
    ...rounds('13.01', 'Live Interview Rehearsals', [
      ['recruiter', 'Live recruiter rehearsal', 'I chose a specific project contribution for the role and answered a follow-up.', 'I checked my scope and noted one question to ask about the next round.'],
      ['technical', 'Live technical discussion', 'I distinguished a timeout from an observed payment or order state.', 'I identified my first unsupported guarantee and revised the customer response.'],
      ['review', 'Live code review', 'I wrote a concrete review comment before opening the partner prompts.', 'I identified a test for the missed condition and recorded any hint I received.'],
      ['debugging', 'Live pair debugging', 'I isolated a minimal reproduction before editing and recorded what I ran.', 'I tested or traced the repair under simultaneous calls and explained what survives a restart.'],
      ['product', 'Live product architecture', 'I resolved what the shared grocery action means and traced its effects for both users.', 'I tried a conflicting edit or reordered response and explained which user action survives.'],
      ['manager', 'Live hiring manager discussion', 'I explained the harm, decision owner and scope I would accept.', 'I narrowed the plan after losing an engineer and stated what I would tell the other team.'],
      ['assistant', 'Live policy assistant design', 'I drew the path from identity to citation and calculated peak capacity before opening the change.', 'I traced the access change, chose a stop condition and recalculated capacity for the retry.'],
    ]),
  ]},
  {title: 'Scenario catalogue · review after a mock', topics: rounds(
    '02.04', 'Interview Preparation - Engineering Practice Scenarios', scenarioRounds,
  )},
];
