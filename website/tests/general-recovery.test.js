const {test} = require('node:test');
const assert = require('node:assert/strict');
const {installed, inspect, restore} = require('./recovery-checks');
const revision = 'a'.repeat(40);
const routeFor = id => installed.find(r => r.round.id === id && r.level.tier === 2);
function paused(r, key = r.keys[0]) {
  return {
    schema: 'practice-interview.state.v2', company: r.company.name, level: r.level.label,
    round: r.round.id, focus: r.focus.id, language: 'Java', plannedMinutes: r.format.defaultMinutes,
    context: {companyId: r.company.id, levelId: r.level.id, role: r.role.id, format: r.round.guide},
    turnId:'turn-1', helpStatus:'none', phase: 'paused', elapsedMinutes: 2, stage: r.format.stages[0],
    ...(r.format.mode === 'question-set'
      ? {presentedQuestions:[{questionId:'q-01', task:r.round.summary}]} : {}),
    agreedTask: r.round.summary, openQuestion: 'What would change your decision?',
    observations: [], changesPresented: [], remaining: ['Check the decision'],
    toolStatus: 'declined', exposure: 'unknown', recovery: {sourceKeys: [key], revision},
  };
}

test('every registered route and key resolves only within its profile and focus', () => {
  assert.equal(installed.length, 57);
  const general = new Set();
  for (const r of installed) {
    assert.ok(r.keys.length);
    for (const key of r.keys) {
      const state = paused(r, key);
      assert.equal(inspect(JSON.parse(JSON.stringify(state))), 'verify-source', key);
      const result = restore(state, new Map([[key, {verified: true, matchesTask: true, revision}]]));
      assert.deepEqual(result, {...state, phase: 'active'});
      if (r.company.id !== 'general') continue;
      general.add(key);
      const card = r.guide.split('### ' + key + '\n')[1]?.split('\n### ')[0];
      assert.ok(card, key);
      for (const field of ['Clarification', 'Check', 'Alternative', 'Change', 'Retry'])
        assert.ok(card.includes('**' + field + '.** '), key + ' ' + field);
    }
  }
  assert.equal(general.size, 12);
});

test('recruiter rejects each inconsistent checkpoint independently', () => {
  const s = paused(routeFor('recruiter'), 'R01');
  const bad = [
    {recovery: {...s.recovery, sourceKeys: ['U01']}},
    {stage: 'testing'}, {round: 'product-architecture'}, {openQuestion: null},
    {recovery: {...s.recovery, sourceKeys: ['R01', 'U01']}},
    {recovery: {...s.recovery, sourceKeys: ['R99']}},
    {recovery: {...s.recovery, sourceKeys: ['catalog:01.01']}},
    {focus: 'general'}, {level: 'Senior'}, {company: 'Google'},
    ...[{role:'manager'}, {format:'product-architecture'}, {levelId:'sde-1'}, {companyId:'amazon'}]
      .map(patch => ({context: {...s.context, ...patch}})),
    {observations:[{stage:'testing', basis:'candidate_statement', evidence:'Example', help:null}]},
  ];
  for (const change of bad)
    assert.equal(inspect({...s, ...change}), 'invalid', JSON.stringify(change));
  const coding = paused(routeFor('coding'));
  coding.recovery.sourceKeys = ['catalog:01.01'];
  assert.equal(inspect(coding), 'invalid');
  assert.equal(inspect(coding, new Set(['catalog:01.01'])), 'verify-source');
  const design = paused(routeFor('system-design'));
  assert.equal(inspect({...design, focus:'platform'}), 'invalid');
});

// A synthetic transcript of state transitions, with no model, network or editor.
test('familiar prompt, shortened repair, hint, interruption, resume, switch and stop', () => {
  const r = routeFor('live-debugging');
  const seen = new Set(['U01']); // Already practised delivery identity offline.
  const replacement = r.keys.find(k => !seen.has(k));
  assert.equal(replacement, 'U02');
  seen.add(replacement);
  assert.equal(r.keys.find(k => !seen.has(k)), undefined); // Offer review or stop.
  const s = paused(r, replacement);
  s.agreedTask = 'Trace a reservation at its deadline without an editor.';
  s.observations.push({stage:'reproduction', basis:'candidate_trace',
    evidence:'With end 5 I tried 4 and 6.', help:null});
  s.plannedMinutes = s.elapsedMinutes + 5; // "I have five minutes left."
  s.stage = 'diagnosis';
  s.observations.push({stage:s.stage, basis:'candidate_trace',
    evidence:'At 5 the current comparison accepts the reservation.', help:'Try equality.'});
  s.stage = 'repair';
  s.openQuestion = 'Which comparison would you change?';
  const saved = JSON.parse(JSON.stringify(s));
  const unresolved = {...saved, recovery:{...saved.recovery, revision:null}};
  const original = new Map([[replacement, {verified:true, matchesTask:true, revision}]]);
  assert.equal(restore(unresolved, original), 'confirm');
  const noKey = structuredClone(saved);
  delete noKey.recovery;
  assert.equal(restore(noKey, original), 'clarify');
  assert.equal(restore(saved, new Map()), 'paused');
  assert.equal(restore(saved, new Map([[replacement, {verified:false, revision}]])), 'paused');
  const changed = new Map([[replacement, {verified:true, matchesTask:true, revision:'b'.repeat(40)}]]);
  assert.equal(restore(saved, changed), 'confirm');
  assert.equal(restore(saved, new Map(), true), 'paused');
  const resumed = restore(saved, changed, true);
  assert.deepEqual(resumed, {...s, phase:'active', recovery:{...s.recovery, revision:'b'.repeat(40)}});
  assert.equal(resumed.observations.find(o => o.help).stage, 'diagnosis');
  assert.equal(resumed.plannedMinutes - resumed.elapsedMinutes, 5);
  assert.equal(resumed.toolStatus, 'declined');
  assert.equal(resumed.observations.some(o => o.stage === 'testing'), false);
  const closed = {...resumed, phase:'closed', openQuestion:null};
  assert.equal(restore(closed, changed, true), 'closed');
  const next = paused(routeFor('hiring-manager'));
  assert.deepEqual(next.observations, []);
  assert.equal(restore(next, changed), 'paused');
  // No verified source for the new round. Keep the choices, without a task or timer.
  const setup = {...next, phase:'source-pending', stage:null, agreedTask:null,
    elapsedMinutes:0, openQuestion:null, remaining:[]};
  delete setup.recovery;
  const beforeRetry = structuredClone(setup);
  assert.equal(restore(setup, new Map()), 'clarify');
  assert.deepEqual(setup, beforeRetry);
  assert.deepEqual(saved, s);
});

const proof = (key, rev = revision, matchesTask = true) =>
  new Map([[key, {verified:true, matchesTask, revision:rev}]]);

test('catalog membership is trusted across both inspection and full restoration', () => {
  const id = 'catalog:01.01';
  const coding = paused(routeFor('coding'), id);
  const catalog = new Set([id]);
  assert.equal(restore(coding, proof(id)), 'invalid');
  assert.equal(restore(coding, proof(id), false, catalog).phase, 'active');
  assert.equal(restore(coding, new Map(), false, catalog), 'paused');
  assert.equal(restore(paused(routeFor('recruiter'), id), proof(id), false, catalog), 'invalid');
  for (const other of ['catalog:01.02', 'catalog:00.01','catalog:99.01','catalog:01.00'])
    assert.equal(restore(paused(routeFor('coding'), other), proof(other), false, catalog), 'invalid');
});

test('same guide and revision cannot override a missing or inconsistent contract', () => {
  const state = paused(routeFor('live-debugging'), 'U02');
  state.agreedTask = 'Accept a delivery ID once per tenant.';
  state.openQuestion = 'Why did the second tenant get rejected?';
  const verifiedExpiry = proof('U02', revision, false);
  assert.equal(restore(state, verifiedExpiry, true), 'paused');
  assert.equal(restore(state, new Map([['U02',{verified:true, revision}]])), 'paused');
});

test('confirmed revisions survive two more pauses while future drift requires confirmation', () => {
  const s = paused(routeFor('recruiter'), 'R01');
  s.observations.push({stage:s.stage, basis:'candidate_statement', evidence:'I owned the rollout.', help:null});
  const b = 'b'.repeat(40);
  const changed = proof('R01', b);
  assert.equal(restore(s, changed), 'confirm');
  let current = restore(s, changed, true);
  assert.equal(s.recovery.revision, revision);
  for (let n = 0; n < 2; n++) {
    assert.equal(current.phase, 'active');
    assert.equal(current.recovery.revision, b);
    assert.deepEqual(current.observations, s.observations);
    current = restore({...current, phase:'paused'}, changed);
  }
  const again = {...current, phase:'paused'};
  assert.equal(restore(again, proof('R01','c'.repeat(40))), 'confirm');
  assert.equal(restore(again, proof('R01','preview'), true), 'paused');
  assert.equal(restore(again, proof('R01',null)), 'confirm');
});

test('question sets require presented IDs and attribution, including the work-style route', () => {
  const state = paused(routeFor('work-style'));
  const key = state.recovery.sourceKeys[0];
  const item = {stage:state.stage, basis:'candidate_statement', evidence:'I chose the first option.',
    help:null, questionId:'q-01'};
  state.observations = [item];
  assert.equal(restore(state, proof(key)).phase, 'active');
  const missing = structuredClone(state);
  delete missing.observations[0].questionId;
  assert.equal(inspect(missing), 'invalid');
  delete missing.presentedQuestions;
  assert.equal(inspect(missing), 'invalid');
  assert.equal(inspect({...state, observations:[{...item, questionId:'q-02'}]}), 'invalid');
  assert.equal(inspect({...state, presentedQuestions:[...state.presentedQuestions,
    {questionId:'q-01', task:'Another question'}]}), 'invalid');
  assert.equal(inspect(paused(routeFor('recruiter'))), 'verify-source');
});
