const root = 'AI Engineering/';
export const aiIndex = root + '00.00 - AI Engineering - Reading Index';

function chapter(number, title, lessons) {
  return {
    title: `${number} ${title}`,
    topics: lessons.map(([lesson, name, label]) => ({
      docId: `${root}${number} ${title}/${number}.${lesson} - AI Engineering - ${name}`,
      title: name,
      criteria: [{id: `topic:ai-engineering:${number}.${lesson}:apply`, label}],
    })),
  };
}

export const aiChapters = [
  chapter('01', 'AI Security', [
    ['01', 'Instruction boundaries', 'I separated policy evidence from instructions and named the authorization check the host must enforce.'],
    ['02', 'Intake and privacy', 'I classified the three incoming messages and listed what verified facts the assistant needs from the order record.'],
    ['03', 'Policy decisions', 'I recalculated the miss rate and false-positive rate after changing the intervention threshold.'],
    ['04', 'Source integrity', 'I compared the approved policy with the candidate and named the evidence needed before serving it.'],
    ['05', 'Resource limits', 'I reconciled used, reserved and released tokens before deciding whether to admit the fifth request.'],
    ['06', 'Risk review', 'I chose the evidence that would reveal an unapproved model adapter and traced the source of the displayed policy change.'],
    ['07', 'Defensive assessment', 'I counted affected cases, trials and effects separately and explained which failure blocks the release.'],
    ['99', 'AI Security - Mixed practice', 'I identified which evidence may support the answer and which authority must be rechecked after a team transfer.'],
  ]),
  chapter('02', 'Evaluation', [
    ['01', 'Scoring rubric', 'I scored relevance, faithfulness and correctness separately for the reply that gives only the standard return window.'],
    ['02', 'Evidence quality', 'I computed context precision and recall when only the exception is packed and named which required fact is missing.'],
    ['03', 'Feedback review', 'I used the verified policy and order facts to decide whether a poor rating should change the label.'],
    ['04', 'Release checks', 'I used the regression evidence to decide whether the release can proceed after answer accuracy recovers.'],
    ['99', 'Evaluation - Mixed practice', 'I rescored a case after its label changed and showed which original promise the summary no longer supports.'],
  ]),
  chapter('03', 'Model Gateway', [
    ['01', 'Gateway contract', 'I distinguished a complete text result from a partial action proposal and identified when the host can accept each.'],
    ['02', 'Admission and quotas', 'I recalculated capacity under both request and token limits after changing the reservation.'],
    ['03', 'Provider failover', 'I checked capability compatibility for the fallback and explained which record decides a payment outcome.'],
    ['04', 'Prefix reuse', 'I counted reusable full blocks after moving the mismatch and reconciled the fresh, cached and output charges.'],
    ['05', 'Semantic response cache', 'I applied the tenant, revision and eligibility checks to the cache candidates and explained why changing the similarity threshold is insufficient.'],
    ['99', 'Model Gateway - Mixed practice', 'I decided which repeat request can reuse an answer and justified a fallback based on the capability the request needs.'],
  ]),
  chapter('04', 'Serving Models', [
    ['01', 'PagedAttention', 'I counted pages and unused positions after the sequence grows and identified when a shared page can be freed.'],
    ['02', 'Precision choices', 'I recalculated the quantization scale after adding 14 and showed how the original group changes after rounding.'],
    ['03', 'GPU selection', 'I reserved space for weights, workspace and headroom, then recalculated how many sequences fit when the cache doubles.'],
    ['04', 'Local GGUF run', 'I used the observed input length and fixed precision to distinguish what the local results establish from what needs another run.'],
    ['05', 'vLLM serving', 'I calculated throughput over the common window and identified which timings and usage survive a disconnected stream.'],
    ['06', 'Hosting worksheet', 'I recomputed the break-even point after adding a variable fleet cost and explained the role of verified resolutions.'],
    ['99', 'Serving Models - Mixed practice', 'I chose a capacity measure for the full server and explained why a long report affects live chat differently from an average request.'],
  ]),
  chapter('05', 'Inference Operations', [
    ['01', 'Service objectives', 'I used the original request clock to judge time to first text and verified completion after a retry.'],
    ['02', 'Startup and readiness', 'I calculated the startup time with the stated overlap and explained why warming the wrong model cannot satisfy readiness.'],
    ['03', 'Scaling a burst', 'I calculated the backlog at worker startup and found the capacity needed to drain it before the deadline.'],
    ['04', 'Offline inference', 'I reconciled the manifest with finished and running work, then selected only the eligible item to retry.'],
    ['05', 'Regional recovery', 'I identified which evidence the recovery region can serve and checked that its query encoder matches its index.'],
    ['06', 'Cost dashboard', 'I reconciled the invoice by attempt and quantified how omitting the failed call changes the reported spend.'],
    ['99', 'Inference Operations - Mixed practice', 'I investigated two conflicting signals and identified the evidence that must be ready before moving the launch earlier.'],
  ]),
  chapter('06', 'Retrieval', [
    ['01', 'PostgreSQL vector search', 'I selected eligible passages by tenant and purchase date and compared the returned results with the exact eligible pair.'],
    ['02', 'Contextual retrieval', 'I computed the change in recall and distinguished a contextual description from a source that can support a claim.'],
    ['03', 'Ranking quality', 'I recalculated the ranking measures after moving the exception and described what a better score can leave unresolved.'],
    ['04', 'From documents to a grounded answer', 'I packed current, authorized evidence into the token allowance and revised the answer when the backup exception was unavailable.'],
    ['99', 'Retrieval - Mixed practice', 'I diagnosed a high-scoring result that still lacks decision evidence and checked which revision applies after a policy change.'],
  ]),
  chapter('07', 'Durable Agents', [
    ['01', 'Reasoning budgets', 'I compared solved cases within the time budget and named a release condition the mean score cannot decide.'],
    ['02', 'ReAct', 'I chose the next authorized observation within the remaining call budget and identified when to ask for clarification.'],
    ['03', 'Agentic RAG', 'I decided what can be answered when the remaining search finds an exception from another tenant.'],
    ['04', 'Reflection', 'I calculated the acceptance rate and explained why a score improvement cannot compensate for losing evidence or causing an unintended effect.'],
    ['05', 'Queue-based execution', 'I traced the redelivered refund after the first worker crashed and named the receipt check that precedes any retry.'],
    ['06', 'Framework implementation', 'I reconciled a pending workflow checkpoint with an existing receipt and chose the next transition.'],
    ['99', 'Durable Agents - Mixed practice', 'I identified which run records can prove an effect and traced a safe handoff when two suppliers are involved.'],
  ]),
  chapter('08', 'Advanced Integrations', [
    ['01', 'GraphRAG', 'I traced the two required records and join key, then explained how withdrawing a source changes the answer.'],
    ['02', 'A2A protocol', 'I reconciled a duplicate request with the existing remote task and explained how permission affects use of its result.'],
    ['03', 'Computer use', 'I checked the account, order and view revision before using a read-only observation as evidence.'],
    ['04', 'Design an enterprise knowledge assistant', 'I made a rollout decision using the historical policy errors and the restricted citation, and named evidence needed to resume.'],
    ['99', 'Advanced Integrations - Mixed practice', 'I checked whether a late result still has valid evidence and separated database behavior from failures later in the request.'],
  ]),
  {title: 'Release rehearsal and local practice', topics: [
    {
      docId: root + '09.00 - AI Engineering - Release rehearsal',
      title: 'Release rehearsal',
      criteria: [
        {id: 'topic:ai-engineering:09.00:trace', label: 'I named the first divergent stage and requested the evidence needed to distinguish stale retrieval from a later failure.'},
        {id: 'topic:ai-engineering:09.00:decision', label: 'I defended a release decision using the evidence, current authority and verified effects, and stated what would let the release resume.'},
      ],
    },
    {
      docId: root + '09.01 - AI Engineering - Local policy assistant',
      title: 'Local policy assistant',
      optional: true,
      criteria: [
        {id: 'topic:ai-engineering:09.01:baseline', label: 'I predicted the baseline answer and its citations and compared them with the candidate and packed passages.'},
        {id: 'topic:ai-engineering:09.01:replay', label: 'I compared the same case after changing one condition and identified which evidence or serving limit explains the outcome.'},
      ],
    },
  ]},
];
