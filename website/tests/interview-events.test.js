// Offline rehearsal of session.md. Inputs are synthetic events, never candidate files.
// Outputs describe what a host would be allowed to do. Nothing is sent or launched.
const {randomUUID} = require('node:crypto');
const {isDeepStrictEqual} = require('node:util');
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {installed, inspect, restore, millis, minutesFromMs} = require('./recovery-checks');
const launch = require('../../skills/practice-interview/references/tools/launch.json');
const revision = 'a'.repeat(40);
// Private synthetic prompts mirror the delivery and reservation cases in 02.04.
const delivery = Object.freeze({task:'Trace delivery',open:'Which event?'});
const expiry = Object.freeze({task:'Trace expiry',open:'Which input?'});
const debuggingPrompts = new Map([['U01',delivery],['U02',expiry]]);
// Synthetic transcript kept by the test reader, never supplied by a checkpoint.
const presentedTurns = new Map();
const currentTurns = new Map();
function retireAttempt(session) {
  // A known terminal attempt must never fall back to the missing-history path.
  if (session.attempt) currentTurns.set(session.attempt, null);
  delete session.attempt;
}
function turnEvidence(s,key,question) {
  const {turnId,agreedTask,stage,changesPresented,observations} = s;
  return structuredClone({turnId,key,question,agreedTask,stage,changesPresented,observations});
}
function recordTurn(session,key,question) {
  session.attempt ??= randomUUID();
  const turn = turnEvidence(session.state,key,question);
  presentedTurns.set(turn.turnId,session.attempt);
  currentTurns.set(session.attempt,turn);
}
const proof = key => new Map([[key, {verified:true, matchesTask:true, revision}]]);

function select(round, seen, toolStatus = 'pending') {
  const route = installed.find(r => r.company.id === 'general' &&
    r.round.id === round && r.level.tier === 2);
  return {
    seen: new Set(seen),
    choices: route.keys,
    next: route.keys.find(key => !seen.has(key)),
    state: {
      schema:'practice-interview.state.v2', company:route.company.name, level:route.level.label,
      round, focus:null, replacementTime:'restart', language:'Java', plannedMinutes:route.format.defaultMinutes,
      context:{companyId:'general', levelId:route.level.id, role:route.role.id, format:route.round.guide},
      phase:'source-pending', elapsedMinutes:0, stage:null, agreedTask:null, openQuestion:null,
      observations:[], changesPresented:[], remaining:[], toolStatus, exposure:'unknown',
    },
  };
}

// Only synthetic cue summaries enter this model. Real checkpoints must be redacted.
function setHelp(s, summary) {
  delete s.pendingHelp;
  if (summary === null) s.helpStatus = 'none';
  else if (typeof summary === 'string' && summary.trim() && [...summary].length <= 240) {
    s.helpStatus = 'given';
    s.pendingHelp = {stage:s.stage,turnId:s.turnId,question:s.openQuestion,text:summary};
  } else s.helpStatus = 'redacted';
}

function giveHint(session,text) {
  return event(session,'hint',{turnId:session.state.turnId,text});
}

// Replies are bound when the host asks, never relabelled when they arrive.
const helpReply = (s, fields) => ({
  requestId:s.clarifyHelp.requestId, question:s.state.openQuestion, ...fields,
});
const consent = (s, revision) => ({requestId:s.confirmation?.requestId,revision});

// Selection and proof stay local until the first question has actually been shown.
function verifySelection(session, proof) {
  const found = proof?.get?.(session.next);
  if (found?.verified !== true || found.matchesTask !== true ||
      (found.revision != null && !/^[a-f0-9]{40}$/.test(found.revision))) return false;
  session.verifiedKey = session.next;
  session.revision = found.revision;
  return true;
}

// A pending replacement is still frozen. Its new selection has no valid proof yet.
function requestBudget(session) {
  delete session.rereadState;
  const s = session.state;
  s.replacementTime = 'pending';
  delete s.reviewPending;
  delete session.verifiedKey;
  delete session.revision;
  delete session.confirmation;
  delete session.clarifyHelp;
  session.budgetRequest = {id:randomUUID(), state:structuredClone(s)};
  return ['clarify-budget'];
}

function rememberPresented(session) {
  if (!session.seen) {
    session.partialHistory = true;
    session.restoredInterview = true;
  }
  session.seen ??= new Set();
  for (const key of session.state.recovery.sourceKeys) session.seen.add(key);
}

function resumeBudget(session) {
  // Validate the old attempt and its clock before counting it as presented.
  const state = session.state;
  const decision = inspect(state);
  if (decision !== 'verify-source') return [decision];
  rememberPresented(session);
  return requestBudget(session);
}

const budgetReply = (session, choice) => ({requestId:session.budgetRequest.id,...choice});

function resumeSetup(session, action, data) {
  const s = session.state;
  if (action === 'resume') {
    if (inspect(s) !== 'clarify' || s.context.companyId !== 'general') return ['invalid'];
    if (!session.seen) {
      // A checkpoint deliberately omits the unrevealed choice. Never guess its key.
      s.phase = 'paused';
      session.needsSetup = true;
      return ['clarify-setup'];
    }
    if (s.replacementTime === 'pending') {
      delete session.pausedFrom;
      s.phase = 'source-pending';
      return requestBudget(session);
    }
    if (session.pausedFrom === 'ready') {
      if (!verifySelection(session,data)) return ['wait'];
      s.phase = 'ready';
      delete session.pausedFrom;
      if (s.reviewPending) return ['review-or-replace'];
      return session.askExposure ? ['ask-exposure'] : [];
    }
    delete session.pausedFrom;
    s.phase = 'source-pending';
    return session.next ? ['verify'] : ['offer-review-or-stop'];
  }
  if (action === 'restart-setup' && session.needsSetup) {
    if (inspect(s) !== 'clarify') return ['invalid'];
    const route = installed.find(r => r.company.id === 'general' && r.round.id === s.round &&
      r.level.id === s.context.levelId && r.role.id === s.context.role && r.focus.id === s.focus);
    if (!route) return ['invalid'];
    session.seen = new Set();
    session.partialHistory = true;
    session.restoredInterview = true;
    session.choices = route.keys;
    session.next = route.keys[0];
    delete session.needsSetup;
    delete s.reviewPending;
    s.exposure = 'unknown';
    s.phase = 'source-pending';
    s.elapsedMinutes = 0;
    return s.replacementTime === 'pending' ? requestBudget(session) : ['verify'];
  }
  return [];
}

function cancelDecisions(session) {
  delete session.rereadState;
  delete session.confirmation;
  delete session.clarifyHelp;
  delete session.budgetRequest;
}

const rereadReply = (session, sources) => ({requestId:session.rereadState.id,sources});

function requestReread(session) {
  session.rereadState = {id:randomUUID(),state:structuredClone(session.state)};
  return ['reread'];
}

function event(session, action, data) {
  const s = session.state;
  if (s.phase === 'closed' || currentTurns.get(session.attempt) === null) return [];
  function close() {
    retireAttempt(session);
    cancelDecisions(session);
    delete s.reviewPending;
    delete s.replacementTime;
    delete s.pendingAvailabilityMinutes;
    delete s.helpStatus;
    delete s.turnId;
    delete s.pendingHelp;
    s.phase = 'closed';
    s.openQuestion = null;
    return [];
  }
  if (action === 'stop-no-feedback') return close();
  // A preference update does not accept or advance any pending choice.
  if (action === 'decline-editor') {
    if (s.toolStatus !== 'declined') {
      delete session.confirmation;
      delete session.clarifyHelp;
      s.toolStatus = 'declined';
      if (session.budgetRequest) return requestBudget(session);
    }
    return [];
  }
  // A change in availability is independent of progress, even during setup or recovery.
  if (action === 'remaining' || action === 'agree-remaining') {
    const duration = millis(data);
    if (duration === 0) return close();
    const elapsed = s.agreedTask === null ? 0 : millis(s.elapsedMinutes);
    const total = millis(s.plannedMinutes);
    if (duration === null || !total) return ['clarify-time'];
    if (elapsed === null || elapsed > total) {
      // A new limit cannot tell us how much of the original clock was used.
      if (s.phase !== 'paused' || inspect(s) === 'invalid') return ['invalid'];
      const ceiling = s.pendingAvailabilityMinutes === undefined ?
        total : millis(s.pendingAvailabilityMinutes);
      if (duration > ceiling && action !== 'agree-remaining') return ['clarify-budget'];
      s.pendingAvailabilityMinutes = minutesFromMs(duration);
      delete session.clarifyHelp;
      delete session.confirmation;
      return ['clarify-time'];
    }
    if (!Number.isSafeInteger(elapsed + duration)) return ['clarify-time'];
    if (duration > total - elapsed && action !== 'agree-remaining') return ['clarify-budget'];
    delete session.clarifyHelp;
    delete session.confirmation;
    s.plannedMinutes = minutesFromMs(elapsed + duration);
    if (s.replacementTime !== 'pending') s.replacementTime = 'remaining';
    else if (session.budgetRequest && !isDeepStrictEqual(s,session.budgetRequest.state))
      return requestBudget(session);
    return [];
  }
  if (action === 'pause') cancelDecisions(session);
  if (action === 'reread') {
    if (!session.rereadState || s.phase !== 'paused') return [];
    if (data?.requestId !== session.rereadState.id) return [];
    if (!isDeepStrictEqual(s,session.rereadState.state)) return requestReread(session);
    data = data.sources;
  }
  if (action === 'replace' && data?.requestId !== undefined &&
      data.requestId !== session.budgetRequest?.id) return [];
  if (s.agreedTask === null) {
    if (s.phase === 'paused' || !session.seen) return resumeSetup(session,action,data);
    if (action === 'pause') {
      session.pausedFrom = s.phase;
      s.phase = 'paused';
      return [];
    }
  }
  if (s.phase !== 'paused' && ['confirm','confirm-help'].includes(action)) return [];
  const answeringBudget = action === 'replace' && session.budgetRequest;
  if (s.phase === 'paused' && !answeringBudget) {
    if (action === 'correct-elapsed' || action === 'correct-remaining') {
      if (inspect(s) === 'invalid') return ['invalid'];
      const planned = millis(s.plannedMinutes);
      const prior = millis(s.elapsedMinutes);
      if (prior !== null && prior <= planned) return [];
      const duration = millis(data);
      if (!planned || duration === null || duration > planned) return ['clarify-time'];
      delete session.confirmation;
      delete session.clarifyHelp;
      const elapsed = action === 'correct-remaining' ? planned - duration : duration;
      const cap = s.pendingAvailabilityMinutes;
      if ((cap !== undefined || action === 'correct-remaining') && s.replacementTime !== 'pending')
        s.replacementTime = 'remaining';
      const available = Math.min(planned - elapsed,cap === undefined ? planned : millis(cap));
      delete s.pendingAvailabilityMinutes;
      s.elapsedMinutes = minutesFromMs(elapsed);
      s.plannedMinutes = minutesFromMs(elapsed + available);
      if (available === 0) return close();
      return s.replacementTime === 'pending' ? resumeBudget(session) : requestReread(session);
    }
    if (action === 'confirm-help' && session.clarifyHelp) {
      if (data?.requestId !== session.clarifyHelp.requestId) return [];
      if (!isDeepStrictEqual(s,session.clarifyHelp.state)) {
        delete session.clarifyHelp;
        return requestReread(session);
      }
      if (data?.question !== s.openQuestion) return ['clarify-help'];
      // A cue with conflicting attribution proves nothing about this answer.
      const cue = s.pendingHelp;
      const conflict = cue && (
        (cue.turnId != null && cue.turnId !== s.turnId) ||
        (cue.question != null && cue.question !== s.openQuestion) ||
        (s.helpStatus != null && s.helpStatus !== 'given'));
      if (conflict && typeof data.assisted !== 'boolean') return ['clarify-help'];
      const known = !conflict && (s.helpStatus === 'redacted' || s.helpStatus === 'given' || !!cue);
      let summary = data.summary;
      if (data.assisted !== undefined && typeof data.assisted !== 'boolean') return ['clarify-help'];
      if (data.assisted === false) {
        if (known || data.declined || summary != null) return ['clarify-help'];
        summary = null;
      } else if (data.declined || summary == null) {
        // Older "clarify" records may mean a delivered cue without retained wording.
        if (!known && data.assisted !== true) return ['clarify-help'];
        summary = 'Assistance given, details unavailable';
      }
      if (summary !== null && (typeof summary !== 'string' || !summary.trim() ||
          [...summary].length > 240)) return ['clarify-help'];
      s.turnId ??= randomUUID();
      setHelp(s,summary);
      delete session.clarifyHelp;
      return requestReread(session);
    }
    let reread;
    if (action === 'resume' || action === 'reread') {
      delete session.rereadState;
      delete session.confirmation;
      delete session.clarifyHelp;
      reread = data instanceof Map ? structuredClone(data) : new Map();
    } else if (action === 'confirm' && session.confirmation &&
               data?.requestId === session.confirmation.requestId &&
               data.revision === session.confirmation.revision) {
      if (!isDeepStrictEqual(s,session.confirmation.state)) {
        delete session.confirmation;
        return requestReread(session);
      }
      reread = session.confirmation.reread;
      delete session.confirmation;
    } else return [];
    // A generic success flag cannot override an independently known task mismatch.
    // Follow-up questions may legitimately differ from the original opening.
    const key = s.recovery?.sourceKeys?.[0];
    const expected = debuggingPrompts.get(key);
    if (expected && expected.task !== s.agreedTask && reread instanceof Map) reread.delete(key);
    const result = restore(structuredClone(s), reread, action === 'confirm');
    // Validate the independent turn before accepting a revision or presenting text.
    if (expected && (result === 'confirm' || typeof result !== 'string')) {
      const turn = currentTurns.get(session.attempt);
      if (!turn || !presentedTurns.has(s.turnId)) return ['clarify-turn'];
      if (!isDeepStrictEqual(turn,turnEvidence(s,key,s.openQuestion)))
        return action === 'reread' ? requestReread(session) : ['paused'];
    }
    if (result === 'paused' && action === 'reread') return requestReread(session);
    if (result === 'expired') {
      s.elapsedMinutes = s.plannedMinutes = minutesFromMs(millis(s.plannedMinutes));
      return close();
    }
    if (result === 'clarify-budget') return resumeBudget(session);
    if (result === 'clarify-help') {
      session.clarifyHelp = {requestId:randomUUID(),state:structuredClone(s)};
    }
    if (result === 'confirm') {
      const first = reread.get(s.recovery.sourceKeys[0]);
      session.confirmation = {requestId:randomUUID(), reread, state:structuredClone(s), revision:first.revision ?? null};
    }
    if (typeof result === 'string') return [result];
    // A transferred record contains only this attempt. Earlier rounds stay unknown.
    rememberPresented(session);
    session.state = result;
    return result.reviewPending ? ['review-or-replace'] : [result.openQuestion];
  }
  if (action === 'switch' || action === 'replace') {
    if (s.replacementTime === 'pending' && (!session.budgetRequest ||
        data?.requestId !== session.budgetRequest.id ||
        !isDeepStrictEqual(s,session.budgetRequest.state))) return requestBudget(session);
    const next = select(action === 'switch' ? data : s.round, session.seen, s.toolStatus);
    if (action === 'replace' || data === s.round || ['remaining','pending'].includes(s.replacementTime)) {
      // A replacement resets evidence and elapsed time. Its budget is a separate decision.
      const explicit = data?.freshMinutes !== undefined;
      const remaining = data?.useRemaining === true;
      const ask = () => requestBudget(session);
      if (data?.uncertain || (explicit && remaining)) return ask();
      const elapsed = millis(s.elapsedMinutes);
      const total = millis(s.plannedMinutes);
      const policy = remaining ? 'remaining' : s.replacementTime;
      if (!explicit && (!total || elapsed === null || elapsed > total ||
          policy === 'pending' || (!policy && elapsed > 0))) return ask();
      const duration = explicit ? millis(data.freshMinutes) :
        policy === 'remaining' ? total - elapsed : total;
      if (duration === null) return ask();
      if (!duration) return close();
      const otherRound = action === 'switch' && data !== s.round;
      next.state.plannedMinutes = otherRound ?
        Math.min(next.state.plannedMinutes,minutesFromMs(duration)) : minutesFromMs(duration);
      if (!explicit && policy === 'remaining') next.state.replacementTime = 'remaining';
    }
    retireAttempt(session);
    delete session.budgetRequest;
    Object.assign(session,next);
    delete session.verifiedKey;
    delete session.revision;
    delete session.askExposure;
    return session.next ? ['verify'] : ['offer-review-or-stop'];
  }
  if (s.replacementTime === 'pending' && action !== 'pause') return [];
  function markReview() {
    // A declaration counts even if the candidate replaces the item before opening.
    session.seen.add(s.phase === 'ready' ? session.next : s.recovery.sourceKeys[0]);
    s.exposure = 'review';
  }
  // A declaration alone does not authorize continuing the interview.
  const keep = action === 'review' || (action === 'exposure' && data === 'review');
  if (keep && (s.phase === 'active' || s.phase === 'ready')) {
    markReview();
    delete s.reviewPending;
    const invite = session.askExposure;
    delete session.askExposure;
    return invite ? ['invite'] : [];
  }
  if (s.reviewPending && action !== 'pause') return [];
  if (action === 'exposure' && (s.phase === 'active' || s.phase === 'ready')) {
    if (data === 'familiar') {
      markReview();
      s.reviewPending = true;
      return ['review-or-replace'];
    }
    if (!['fresh','unknown'].includes(data)) return ['ask-exposure'];
    if (s.exposure !== 'review') s.exposure = data;
    if (session.askExposure) {
      delete session.askExposure;
      return ['invite'];
    }
    return [];
  }
  if (s.phase === 'source-pending') {
    if (!session.next) {
      if (action !== 'review' || !session.choices.includes(data) || !session.seen.has(data))
        return ['offer-review-or-stop'];
      session.next = data;
      s.exposure = 'review';
      return ['verify'];
    }
    if (action !== 'verify') return [];
    if (!verifySelection(session,data)) return ['wait'];
    s.phase = 'ready';
    if (session.partialHistory && s.exposure !== 'review') {
      session.askExposure = true;
      return ['ask-exposure'];
    }
    return ['invite'];
  }
  if (s.phase === 'ready') {
    if (action !== 'ready' || session.askExposure || session.verifiedKey !== session.next) return [];
    const prompt = debuggingPrompts.get(session.verifiedKey);
    if (prompt && (data?.task !== prompt.task || data?.open !== prompt.open)) return [];
    const route = installed.find(r => r.round.id === s.round && r.company.id === 'general');
    s.phase = 'active';
    // Only a candidate's explicit answer establishes exposure.
    if (s.exposure === 'unknown' && !session.partialHistory && ['fresh','review'].includes(data.exposure))
      s.exposure = data.exposure;
    session.seen.add(session.next);
    s.stage = route.format.stages[0];
    s.agreedTask = data.task;
    s.openQuestion = data.open;
    s.turnId = randomUUID();
    setHelp(s,null);
    session.attempt = randomUUID();
    recordTurn(session,session.next,data.open);
    s.recovery = {sourceKeys:[session.next], revision:session.revision};
    const flags = {stopped:false, paused:false, sourceVerified:true, hasTool:!!route.format.practiceTool && s.toolStatus !== 'skipped',
      declined:s.toolStatus === 'declined', ownWorkspace:false,
      alreadyHandled:['opened','link-offered'].includes(s.toolStatus),
      restoring:session.restoredInterview === true, visibleOpener:true};
    const tool = launch.find(rule => Object.entries(rule.when).every(([k,v]) => flags[k] === v));
    return tool.action === 'skip' ? [s.openQuestion] : [tool.action, s.openQuestion];
  }
  switch (action) {
    case 'tick': {
      const delta = millis(data);
      const elapsed = millis(s.elapsedMinutes);
      const budget = millis(s.plannedMinutes);
      if (delta === null || elapsed === null || !budget) throw new RangeError('Invalid time');
      const next = Math.min(budget,elapsed + delta);
      s.elapsedMinutes = minutesFromMs(next);
      if (next >= budget) return close();
      return [];
    }
    case 'hint':
      if (!s.turnId || data?.turnId !== s.turnId || s.helpStatus !== 'none' ||
          typeof data.text !== 'string' || !data.text.trim()) return [];
      setHelp(s,data.text);
      return [data.text];
    case 'trace':
      if (!s.turnId || data.turnId !== s.turnId) return [];
      s.observations.push({stage:s.stage, basis:'candidate_trace', evidence:data.evidence,
        help:s.helpStatus === 'none' ? null : s.pendingHelp?.text ?? 'Assisted, details unconfirmed'});
      setHelp(s,null);
      s.turnId = randomUUID();
      s.stage = data.stage;
      s.openQuestion = data.next;
      recordTurn(session,s.recovery.sourceKeys[0],data.next);
      return [s.openQuestion];
    case 'pause':
      s.phase = 'paused';
      return [];
    default:
      throw new Error('Unexpected event ' + action);
  }
}

test('event replay limits output and preserves only observed work through interruption', () => {
  const s = select('live-debugging', new Set(['U01']));
  const step = (name, input, output = []) => assert.deepEqual(event(s,name,input), output, name);
  assert.equal(s.next,'U02');
  step('decline-editor');
  step('verify',proof('U01'),['wait']);
  step('tick',5);
  assert.equal(s.state.elapsedMinutes,0);
  assert.equal(s.state.openQuestion,null);
  step('verify',proof('U02'),['invite']);
  step('ready',expiry,[expiry.open]);
  step('tick',2);
  step('trace',{turnId:s.state.turnId,evidence:'4 and 6 work for expiry 5.',stage:'diagnosis',next:'What is missing?'},
    ['What is missing?']);
  step('hint',{turnId:s.state.turnId,text:'Try equality.'},['Try equality.']);
  step('hint',{turnId:s.state.turnId,text:'Here is another clue.'});
  step('trace',{turnId:s.state.turnId,evidence:'5 incorrectly succeeds.',stage:'repair',next:'What comparison changes?'},
    ['What comparison changes?']);
  step('remaining',5);
  step('pause');
  const before = structuredClone(s.state);
  step('tick',15);
  step('hint',{turnId:s.state.turnId,text:'No hint while paused.'});
  step('trace',{turnId:s.state.turnId,evidence:'must not be scored'});
  step('resume',new Map(),['paused']);
  step('resume',proof('U01'),['paused']);
  assert.deepEqual(s.state,before);
  step('resume',proof('U02'),['What comparison changes?']);
  assert.equal(s.state.toolStatus,'declined');
  assert.equal(s.state.plannedMinutes - s.state.elapsedMinutes,5);
  assert.deepEqual(s.state.observations.map(o => [o.stage,o.help]),
    [['reproduction',null], ['diagnosis','Try equality.']]);
  step('switch','hiring-manager',['verify']);
  assert.equal(s.state.phase,'source-pending');
  assert.equal(s.state.elapsedMinutes,0);
  assert.equal(s.state.openQuestion,null);
  assert.equal(s.state.recovery,undefined);
  assert.deepEqual(s.state.observations,[]);
  step('verify',proof('U02'),['wait']);
  step('verify',proof(s.next),['invite']);
  step('ready',{task:'Decide on a rollout.',open:'What is the risk?'},['What is the risk?']);
  step('stop-no-feedback');
  const closed = structuredClone(s.state);
  assert.equal(closed.phase,'closed');
  assert.equal(closed.openQuestion,null);
  for (const action of ['hint','resume','tick','ready','feedback','switch']) step(action);
  assert.deepEqual(s.state,closed);
});

function transfer(session) {
  // The host looks up its own attempt separately from the imported state.
  return {attempt:session.attempt,state:JSON.parse(JSON.stringify(session.state))};
}

// Independent test branches can each end the round. A real transfer shares its
// original attempt handle and must observe retirement across all saved copies.
function independentFixture(session) {
  const copy = structuredClone(session);
  if (session.attempt) {
    const evidence = currentTurns.get(session.attempt);
    assert.ok(evidence);
    copy.attempt = randomUUID();
    currentTurns.set(copy.attempt,structuredClone(evidence));
  }
  return copy;
}

test('one trace per open turn, even across a checkpoint, without text deduplication', () => {
  const s = startDebugging();
  giveHint(s,'Try equality.');
  const answer = {turnId:s.state.turnId,evidence:'5 succeeds.',stage:'diagnosis',next:'Why?'};
  assert.deepEqual(event(s,'trace',answer),['Why?']);
  const before = structuredClone(s.state);
  assert.deepEqual(event(s,'trace',answer),[]);
  assert.deepEqual(s.state,before);
  giveHint(s,'Check the comparison.');
  event(s,'pause');
  const copy = transfer(s);
  assert.deepEqual(event(copy,'resume',proof('U02')),['Why?']);
  const resumed = structuredClone(copy.state);
  for (const stale of [answer, {...answer,turnId:undefined}]) {
    assert.deepEqual(event(copy,'trace',stale),[]);
    assert.deepEqual(copy.state,resumed);
  }
  assert.notEqual(copy.state.turnId,answer.turnId);
  event(copy,'trace',{...answer,turnId:copy.state.turnId,stage:'repair',next:'Edit?'});
  assert.deepEqual(copy.state.observations.map(o=>[o.stage,o.help]),
    [['reproduction','Try equality.'],['diagnosis','Check the comparison.']]);
});

test('restore enforces time before a question or revision confirmation', () => {
  for (const elapsed of [20,21,null,19]) for (const rev of [revision,'b'.repeat(40)]) {
    const s = startDebugging();
    event(s,'trace',{turnId:s.state.turnId,evidence:'4 is valid.',stage:'diagnosis',next:'Why?'});
    event(s,'pause');
    Object.assign(s.state,{plannedMinutes:20,elapsedMinutes:elapsed});
    const copy = transfer(s);
    const source = new Map([['U02',{verified:true,matchesTask:true,revision:rev}]]);
    const output = event(copy,'resume',source);
    if (elapsed === 20) {
      assert.deepEqual(output,[]);
      assert.equal(copy.state.phase,'closed');
      assert.equal(copy.state.openQuestion,null);
    } else if (elapsed === null || elapsed > 20) {
      assert.deepEqual(output,['clarify-time']);
      assert.deepEqual(copy.state,s.state);
      assert.deepEqual(event(copy,'tick',1),[]);
      assert.deepEqual(giveHint(copy,'Late'),[]);
      assert.equal(copy.state.elapsedMinutes,elapsed);
      assert.deepEqual(event(copy,'correct-elapsed',19),['reread']);
      assert.deepEqual(event(copy,'resume',source),rev === revision ? ['Why?'] : ['confirm']);
    } else {
      assert.deepEqual(output,rev === revision ? ['Why?'] : ['confirm']);
      if (rev !== revision) assert.deepEqual(event(copy,'confirm',consent(copy,rev)),['Why?']);
      event(copy,'tick',1);
      assert.equal(copy.state.phase,'closed');
    }
    assert.equal(copy.state.toolStatus,'declined');
    assert.deepEqual(copy.state.observations,s.state.observations);
    assert.deepEqual(event(copy,'stop-no-feedback'),[]);
    assert.deepEqual(event(copy,'trace',{}),[]);
  }
});

test('a manual checkout followed by the report discussion exhausts fresh technical choices', () => {
  // The partner maps equivalent decisions to the guide keys before selection.
  const s = select('technical-screen',new Set(['T01']));
  assert.equal(s.next,'T02');
  const opening = 'Where would you start?';
  assert.deepEqual(event(s,'verify',proof('T02')),['invite']);
  assert.deepEqual(event(s,'ready',{task:'Locate a report after restart.',open:opening,
    exposure:'fresh'}),[opening]);
  assert.equal(s.state.exposure,'fresh');
  giveHint(s,'Which status was durable?');
  event(s,'pause');
  assert.deepEqual(event(s,'resume',proof('T02')),[opening]);
  assert.equal(s.state.observations.length,0);
  assert.deepEqual(event(s,'switch','hiring-manager'),['verify']);
  assert.deepEqual(event(s,'switch','technical-screen'),['offer-review-or-stop']);
  assert.deepEqual(event(s,'verify',proof('T01')),['offer-review-or-stop']);
  assert.equal(s.state.pendingHelp,undefined);
  assert.equal(s.state.elapsedMinutes,0);
  assert.deepEqual(event(s,'stop-no-feedback'),[]);
  assert.deepEqual(event(s,'resume',proof('T02')),[]);
});

test('a transferred learner can decline familiarity disclosure, replace, review or stop', () => {
  const initial = startDebugging();
  event(initial,'pause');
  const s = transfer(initial);
  event(s,'resume',proof('U02'));
  event(s,'switch','hiring-manager');
  event(s,'switch','live-debugging');
  assert.deepEqual(event(s,'verify',proof('U01')),['ask-exposure']);
  assert.deepEqual(event(s,'ready',{}),[]);
  assert.deepEqual(event(s,'exposure','unknown'),['invite']);
  event(s,'ready',delivery);
  assert.equal(s.state.exposure,'unknown');
  event(s,'tick',2);
  event(s,'trace',{turnId:s.state.turnId,evidence:'tenant',stage:'diagnosis',next:'Why?'});
  giveHint(s,'Consider ownership.');
  assert.deepEqual(event(s,'exposure','familiar'),['review-or-replace']);
  assert.deepEqual(event(s,'replace'),['offer-review-or-stop']);
  assert.deepEqual(event(s,'review','H01'),['offer-review-or-stop']);
  assert.deepEqual(event(s,'review','U01'),['verify']);
  assert.deepEqual(event(s,'verify',new Map()),['wait']);
  assert.deepEqual(event(s,'verify',proof('U01')),['invite']);
  event(s,'ready',{...delivery,exposure:'fresh'});
  assert.equal(s.state.exposure,'review');
  assert.equal(s.state.elapsedMinutes,0);
  assert.deepEqual(s.state.observations,[]);
  assert.equal(s.state.pendingHelp,undefined);
  assert.deepEqual(event(s,'stop-no-feedback'),[]);
});

test('keep the current familiar opening as review without asking it twice', () => {
  const s = startDebugging();
  assert.deepEqual(event(s,'exposure','familiar'),['review-or-replace']);
  assert.deepEqual(event(s,'review'),[]);
  event(s,'exposure','fresh');
  assert.equal(s.state.exposure,'review');
  assert.equal(s.state.openQuestion,'Which input?');
  assert.deepEqual(s.state.observations,[]);
});

test('a familiar opening can be replaced with a verified unused one', () => {
  const s = select('live-debugging',new Set(),'declined');
  event(s,'verify',proof('U01'));
  event(s,'ready',delivery);
  event(s,'exposure','familiar');
  assert.deepEqual(event(s,'replace'),['verify']);
  assert.equal(s.next,'U02');
  assert.deepEqual(event(s,'verify',proof('U02')),['invite']);
  event(s,'ready',expiry);
  event(s,'exposure','fresh');
  assert.equal(s.state.exposure,'fresh');
});

test('a changed checkpoint cannot reuse a pending confirmation', () => {
  for (const patch of [{openQuestion:'Changed?'},{agreedTask:'A different contract'},
                      {changesPresented:['A new rule']},{turnId:'another-turn'}]) {
    const s = startDebugging();
    event(s,'pause');
    const b = 'b'.repeat(40);
    const reread = new Map([['U02',{verified:true,matchesTask:true,revision:b}]]);
    assert.deepEqual(event(s,'resume',reread),['confirm']);
    Object.assign(s.state,patch);
    assert.deepEqual(event(s,'confirm',consent(s,b)),['reread']);
    assert.deepEqual(event(s,'confirm',consent(s,b)),[]);
    assert.equal(s.state.phase,'paused');
  }
});

test('a missing, legacy or oversize hint requires clarification before credit', () => {
  for (const mode of ['missing','legacy','long','question','turn','none','limit']) {
    const s = startDebugging();
    if (mode !== 'none') giveHint(s,mode === 'long' ? 'x'.repeat(241) : 'x'.repeat(240));
    event(s,'pause');
    const copy = transfer(s);
    if (mode === 'missing') delete copy.state.pendingHelp;
    if (mode === 'legacy') {
      delete copy.state.pendingHelp;
      delete copy.state.helpStatus;
      delete copy.state.turnId;
    }
    if (mode === 'question') copy.state.openQuestion = 'New question in same stage?';
    if (mode === 'turn') copy.state.turnId = 'changed';
    if (mode === 'long') assert.equal(copy.state.pendingHelp,undefined);
    if (!['none','limit'].includes(mode)) {
      assert.deepEqual(event(copy,'resume',proof('U02')),['clarify-help'],mode);
      assert.equal(copy.state.phase,'paused');
      assert.deepEqual(event(copy,'confirm-help',helpReply(copy,{assisted:true,summary:'Check equality.'})),['reread']);
    }
    if (mode === 'question') {
      assert.deepEqual(event(copy,'resume',proof('U02')),['paused']);
      copy.state.turnId = randomUUID();
      copy.state.pendingHelp.turnId = copy.state.turnId;
      recordTurn(copy,'U02','New question in same stage?');
    } else if (!presentedTurns.has(copy.state.turnId)) {
      assert.deepEqual(event(copy,'resume',proof('U02')),['clarify-turn']);
      recordTurn(copy,'U02',expiry.open);
    }
    assert.deepEqual(event(copy,'resume',proof('U02')),[copy.state.openQuestion]);
    event(copy,'trace',{turnId:copy.state.turnId,evidence:'5',stage:'diagnosis',next:'Why?'});
    assert.equal(copy.state.observations[0].help,
      mode === 'none' ? null : mode === 'limit' ? 'x'.repeat(240) : 'Check equality.');
  }
});

test('an unavailable cue description cannot erase known assistance', () => {
  for (const mode of ['same','transfer','declined','safe','old-cue','old-unknown','no-reply']) {
    const source = startDebugging();
    const long = 'x'.repeat(241);
    giveHint(source,long);
    event(source,'pause');
    const s = mode === 'same' ? source : transfer(source);
    assert.equal(JSON.stringify(s.state).includes(long),false);
    if (mode.startsWith('old-')) {
      delete s.state.turnId;
      delete s.state.helpStatus;
      if (mode === 'old-cue') s.state.pendingHelp = {stage:s.state.stage,text:'Prior cue'};
    }
    assert.deepEqual(event(s,'resume',proof('U02')),['clarify-help']);
    assert.deepEqual(event(s,'trace',{turnId:s.state.turnId,evidence:'Too soon'}),[]);
    assert.equal(s.state.observations.length,0);
    if (mode === 'no-reply') {
      assert.equal(s.state.phase,'paused');
      continue;
    }
    const reply = helpReply(s,{summary:mode === 'safe' ? 'Check equality.' : null});
    if (mode === 'old-unknown') reply.assisted = false;
    if (mode === 'declined') { delete reply.summary; reply.declined = true; }
    assert.deepEqual(event(s,'confirm-help',reply),['reread']);
    if (!presentedTurns.has(s.state.turnId)) {
      assert.deepEqual(event(s,'resume',proof('U02')),['clarify-turn']);
      recordTurn(s,'U02',expiry.open);
    }
    assert.deepEqual(event(s,'resume',proof('U02')),[expiry.open]);
    event(s,'trace',{turnId:s.state.turnId,evidence:'5 succeeds.',stage:'diagnosis',next:'Why?'});
    const help = s.state.observations[0].help;
    if (mode === 'old-unknown') assert.equal(help,null);
    else if (mode === 'safe') assert.equal(help,'Check equality.');
    else assert.equal(help,'Assistance given, details unavailable',mode);
  }
});

test('clarification cannot follow a different checkpoint even when the wording repeats', () => {
  for (const change of [{turnId:'next-turn'},{agreedTask:'A different contract'},
                         {openQuestion:'A different prompt?'},{changesPresented:['Late change']}]) {
    const s = startDebugging();
    giveHint(s,'x'.repeat(241));
    event(s,'pause');
    assert.deepEqual(event(s,'resume',proof('U02')),['clarify-help']);
    const old = helpReply(s,{summary:'Old cue.'});
    Object.assign(s.state,change);
    const before = structuredClone(s.state);
    assert.deepEqual(event(s,'confirm-help',old),['reread']);
    assert.deepEqual(event(s,'confirm-help',old),[]);
    assert.deepEqual(s.state,before);
  }
});

test('redelivering an earlier hint cannot assist the next turn', () => {
  const s = startDebugging();
  const cue = {turnId:s.state.turnId,text:'Try equality.'};
  assert.deepEqual(event(s,'hint',cue),[cue.text]);
  event(s,'trace',{turnId:s.state.turnId,evidence:'5 fails.',stage:'diagnosis',next:'Why?'});
  event(s,'pause');
  const copy = transfer(s);
  event(copy,'resume',proof('U02'));
  const before = structuredClone(copy.state);
  assert.deepEqual(event(copy,'hint',cue),[]);
  assert.deepEqual(event(copy,'hint',{text:cue.text}),[]);
  assert.deepEqual(copy.state,before);
  assert.deepEqual(event(copy,'hint',{...cue,turnId:copy.state.turnId}),[cue.text]);
  assert.equal(copy.state.pendingHelp.turnId,copy.state.turnId);
});

test('review choices survive replacement and switching on either side of opening', () => {
  for (const transferred of [false,true]) for (const opened of [false,true])
    for (const path of ['replace','switch']) for (const answer of ['review','familiar','keep']) {
      let s;
      if (transferred) {
        const prior = startDebugging();
        event(prior,'pause');
        s = transfer(prior);
        event(s,'resume',proof('U02'));
        event(s,'switch','live-debugging');
      } else s = select('live-debugging',new Set(),'declined');
      assert.equal(s.next,'U01');
      assert.deepEqual(event(s,'verify',proof('U01')),[transferred ? 'ask-exposure' : 'invite']);
      if (opened) {
        if (transferred) event(s,'exposure','unknown');
        event(s,'ready',delivery);
        event(s,'tick',1);
      }
      if (answer === 'keep') event(s,'review');
      else event(s,'exposure',answer);
      assert.equal(s.state.exposure,'review');
      assert.ok(s.seen.has('U01'),JSON.stringify({answer,opened,transferred,path}));
      if (path === 'switch') {
        event(s,'switch','hiring-manager');
        event(s,'switch','live-debugging');
      } else event(s,'replace');
      assert.equal(s.state.elapsedMinutes,0);
      assert.equal(s.state.toolStatus,'declined');
      assert.deepEqual(s.state.observations,[]);
      assert.equal(s.state.recovery,undefined);
      if (transferred) {
        assert.equal(s.next,undefined);
        assert.deepEqual(event(s,'verify',proof('U01')),['offer-review-or-stop']);
        assert.deepEqual(event(s,'review','U01'),['verify']);
        assert.deepEqual(event(s,'verify',proof('U02')),['wait']);
        assert.deepEqual(event(s,'verify',proof('U01')),['invite']);
        event(s,'ready',{...delivery,exposure:'fresh'});
        assert.equal(s.state.exposure,'review');
      } else {
        assert.equal(s.next,'U02');
        event(s,'verify',proof('U02'));
        event(s,'ready',{...expiry,exposure:'fresh'});
        assert.equal(s.state.exposure,'fresh');
      }
      assert.equal(Object.hasOwn(s.state,'seen'),false);
      assert.deepEqual(event(s,'stop-no-feedback'),[]);
    }
});

test('elapsed time closes at the same boundary at every supported tick frequency', () => {
  for (const [step,count] of [[0.2,100],[1,20],[0.1,200],[1/60,1200]]) {
    let s = startDebugging();
    event(s,'remaining',20);
    for (let i = 0; i < count; i++) {
      if (i === count / 2) {
        event(s,'pause');
        s = transfer(s);
        assert.deepEqual(event(s,'resume',proof('U02')),['Which input?']);
      }
      event(s,'tick',step);
    }
    assert.equal(s.state.phase,'closed',String(step));
    assert.equal(s.state.elapsedMinutes,20);
    assert.deepEqual(giveHint(s,'Too late.'),[]);
    assert.deepEqual(event(s,'trace',{}),[]);
    assert.deepEqual(event(s,'resume',proof('U02')),[]);
  }
});

test('legacy rounding, last millisecond and corrected remaining time survive revision checks', () => {
  const source = startDebugging();
  event(source,'remaining',20);
  event(source,'pause');
  const changed = proof('U02');
  const rev = 'b'.repeat(40);
  changed.get('U02').revision = rev;
  for (const elapsed of [19.99999999999996,20.00000000000004]) {
    const s = transfer(independentFixture(source));
    s.state.elapsedMinutes = elapsed;
    assert.deepEqual(event(s,'resume',changed),[]);
    assert.equal(s.state.phase,'closed');
    assert.equal(s.state.elapsedMinutes,20);
  }
  for (const elapsed of [null,21,20 - 1/60000]) {
    const s = transfer(independentFixture(source));
    s.state.elapsedMinutes = elapsed;
    if (elapsed === null || elapsed > 20) {
      assert.deepEqual(event(s,'resume',changed),['clarify-time']);
      assert.deepEqual(event(s,'correct-remaining',21),['clarify-time']);
      assert.deepEqual(event(s,'correct-remaining',1/60000),['reread']);
    }
    assert.deepEqual(event(s,'resume',changed),['confirm']);
    assert.deepEqual(event(s,'confirm',consent(s,rev)),['Which input?']);
    assert.equal(s.state.phase,'active');
    event(s,'tick',1/60000);
    assert.equal(s.state.phase,'closed');
  }
  const zero = transfer(source);
  zero.state.elapsedMinutes = null;
  event(zero,'resume',changed);
  assert.deepEqual(event(zero,'correct-remaining',0),[]);
  assert.equal(zero.state.phase,'closed');
});

function startDebugging() {
  const s = select('live-debugging', new Set(['U01']));
  event(s,'decline-editor');
  assert.deepEqual(event(s,'verify',proof('U02')), ['invite']);
  assert.deepEqual(event(s,'ready',expiry), ['Which input?']);
  return s;
}

test('a hint survives a state-only transfer and counts once, only with the answer', () => {
  const original = startDebugging();
  giveHint(original,'Try equality.');
  event(original,'pause');
  const saved = JSON.stringify(original.state);
  const transferred = transfer(original);
  const local = startDebugging();
  giveHint(local,'Try equality.');
  event(local,'pause');
  for (const s of [transferred, local]) {
    assert.deepEqual(event(s,'resume',new Map()), ['paused']);
    assert.deepEqual(event(s,'resume',proof('U02')), ['Which input?']);
    assert.equal(s.state.observations.length,0);
    assert.deepEqual(giveHint(s,'Extra clue'), []);
    event(s,'trace',{turnId:s.state.turnId,evidence:'5 succeeds.',stage:'diagnosis',next:'Why?'});
    event(s,'trace',{turnId:s.state.turnId,evidence:'Inclusive comparison.',stage:'repair',next:'Edit?'});
    assert.deepEqual(s.state.observations.map(o => [o.stage,o.help]),
      [['reproduction','Try equality.'],['diagnosis',null]]);
    assert.equal(s.state.pendingHelp, undefined);
  }
  const wrongStage = JSON.parse(saved);
  wrongStage.pendingHelp = {stage:'repair',text:'Other task'};
  assert.deepEqual(event({state:wrongStage},'resume',proof('U02')), ['invalid']);
});

test('returning to a round cannot erase prior exposure or carry over evidence', () => {
  const s = startDebugging();
  giveHint(s,'Try equality.');
  event(s,'switch','hiring-manager');
  event(s,'switch','live-debugging');
  assert.equal(s.next,undefined);
  assert.deepEqual(event(s,'verify',proof('U01')), ['offer-review-or-stop']);
  assert.deepEqual(s.state.observations,[]);
  assert.equal(s.state.pendingHelp,undefined);
  assert.equal(s.state.exposure,'unknown');
});

test('an unknown history stays unknown until answered, including after transfer', () => {
  const s = select('live-debugging', new Set());
  event(s,'decline-editor');
  event(s,'verify',proof(s.next));
  event(s,'ready',delivery);
  assert.equal(s.state.exposure,'unknown');
  event(s,'pause');
  const copy = transfer(s);
  event(copy,'resume',proof('U01'));
  event(copy,'switch','hiring-manager');
  event(copy,'switch','live-debugging');
  assert.equal(copy.next,'U02');
  assert.deepEqual(event(copy,'verify',proof('U02')),['ask-exposure']);
  assert.deepEqual(event(copy,'exposure','fresh'),['invite']);
  event(copy,'ready',{...expiry,exposure:'fresh'});
  assert.equal(copy.state.exposure,'fresh');
});

test('confirmation applies only to the most recent verified reread', () => {
  const s = startDebugging();
  event(s,'pause');
  const saved = structuredClone(s.state);
  const b = 'b'.repeat(40);
  const c = 'c'.repeat(40);
  const read = revision => new Map([['U02',{verified:true,matchesTask:true,revision}]]);
  assert.deepEqual(event(s,'confirm',consent(s,b)),[]);
  assert.deepEqual(event(s,'resume',read(b)),['confirm']);
  assert.deepEqual(event(s,'confirm',consent(s,c)),[]);
  assert.deepEqual(event(s,'resume',new Map()),['paused']);
  assert.deepEqual(event(s,'confirm',consent(s,b)),[]);
  assert.deepEqual(s.state,saved);
  assert.deepEqual(event(s,'resume',read(b)),['confirm']);
  assert.deepEqual(event(s,'confirm',consent(s,b)),['Which input?']);
  assert.equal(s.state.recovery.revision,b);
  event(s,'pause');
  assert.deepEqual(event(s,'resume',read(b)),['Which input?']);
  event(s,'pause');
  assert.deepEqual(event(s,'resume',read(c)),['confirm']);
  assert.deepEqual(event(s,'confirm',consent(s,b)),[]);
  assert.equal(s.state.phase,'paused');
  assert.equal(saved.recovery.revision,revision);
});

test('inconsistent preview proof cannot start setup or resume a task', () => {
  const preview = new Map([['U02',{verified:true,matchesTask:true,revision:'preview'}]]);
  const s = select('live-debugging',new Set(['U01']));
  assert.deepEqual(event(s,'verify',preview),['wait']);
  assert.equal(s.state.phase,'source-pending');
  const active = startDebugging();
  event(active,'pause');
  assert.deepEqual(event(active,'resume',preview),['paused']);
});

test('the agreed limit closes the conversation before any further intervention', () => {
  for (const elapsed of [20,25]) {
    const s = startDebugging();
    event(s,'remaining',20);
    event(s,'tick',elapsed);
    assert.equal(s.state.phase,'closed');
    assert.equal(s.state.elapsedMinutes,20);
    assert.equal(s.state.openQuestion,null);
    assert.deepEqual(giveHint(s,'Too late'),[]);
    assert.deepEqual(event(s,'trace',{}),[]);
    assert.deepEqual(s.state.observations,[]);
  }
});

test('no unexposed choice leaves the timer stopped and offers review or stop', () => {
  const session = select('live-debugging', new Set(['U01','U02']));
  assert.deepEqual(event(session,'verify',proof('U02')), ['offer-review-or-stop']);
  assert.equal(session.state.elapsedMinutes,0);
  assert.equal(session.state.agreedTask,null);
});

test('a repeated prompt requires its own help reply, including after transfer', () => {
  for (const move of [false,true]) {
    let s = startDebugging();
    let old;
    for (const cue of ['A','B']) {
      giveHint(s,cue.repeat(241));
      event(s,'pause');
      if (move) s = transfer(s);
      assert.deepEqual(event(s,'resume',proof('U02')),['clarify-help']);
      const reply = helpReply(s,{summary:'Try equality.'});
      assert.ok(reply.requestId);
      if (old) {
        const before = structuredClone(s.state);
        assert.notEqual(reply.requestId,old.requestId);
        assert.deepEqual(event(s,'confirm-help',old),[]);
        assert.deepEqual(event(s,'confirm-help',{question:reply.question,summary:'Old'}),[]);
        assert.deepEqual(s.state,before);
      }
      assert.deepEqual(event(s,'confirm-help',reply),['reread']);
      assert.deepEqual(event(s,'resume',proof('U02')),['Which input?']);
      event(s,'trace',{turnId:s.state.turnId,evidence:cue,stage:'diagnosis',next:'Which input?'});
      old = reply;
    }
    assert.deepEqual(s.state.observations.map(o => o.help),['Try equality.','Try equality.']);
  }
});

test('a new clarification after a changed task rejects the previous reply', () => {
  const s = startDebugging();
  giveHint(s,'A'.repeat(241));
  event(s,'pause');
  event(s,'resume',proof('U02'));
  const old = helpReply(s,{summary:'Old'});
  s.state.agreedTask = 'Another contract';
  event(s,'resume',proof('U02'));
  const current = helpReply(s,{summary:'Current'});
  assert.deepEqual(event(s,'confirm-help',old),[]);
  assert.deepEqual(event(s,'confirm-help',current),['reread']);
  assert.equal(s.state.pendingHelp.text,'Current');
});

test('revision consent belongs to one reread even if its revision is unknown', () => {
  for (const rev of [null,'b'.repeat(40)]) {
    let s = startDebugging();
    const read = proof('U02');
    read.get('U02').revision = rev;
    event(s,'pause');
    assert.deepEqual(event(s,'resume',read),['confirm']);
    const old = consent(s,rev);
    assert.ok(old.requestId);
    assert.ok(!JSON.stringify(s.state).includes(old.requestId));
    if (rev === null) {
      event(s,'confirm',old);
      event(s,'trace',{turnId:s.state.turnId,evidence:'A',stage:'diagnosis',next:'Why?'});
      event(s,'pause');
    }
    s = transfer(s);
    assert.deepEqual(event(s,'resume',read),['confirm']);
    const current = consent(s,rev);
    assert.notEqual(old.requestId,current.requestId);
    assert.deepEqual(event(s,'confirm',old),[]);
    assert.deepEqual(event(s,'confirm',rev),[]);
    assert.equal(s.state.phase,'paused');
    assert.deepEqual(event(s,'confirm',current),[rev === null ? 'Why?' : 'Which input?']);
  }
});

test('uncertain help needs an explicit answer, never just a missing description', () => {
  for (const shape of ['clarify','unknown','old-cue','redacted']) {
    for (const assisted of [true,false]) {
      const source = startDebugging();
      giveHint(source,'x'.repeat(241));
      event(source,'pause');
      const s = transfer(source);
      if (shape === 'clarify') s.state.helpStatus = 'clarify';
      if (shape === 'unknown' || shape === 'old-cue') {
        delete s.state.turnId;
        delete s.state.helpStatus;
      }
      if (shape === 'old-cue') s.state.pendingHelp = {stage:s.state.stage,text:'Earlier cue'};
      const known = ['redacted','old-cue'].includes(shape);
      assert.deepEqual(event(s,'resume',proof('U02')),['clarify-help']);
      const before = structuredClone(s.state);
      const uncertain = [{assisted:false,summary:'A cue'},{assisted:'false'},{declined:true,assisted:false}];
      if (known) uncertain.push({assisted:false});
      else uncertain.push({summary:null},{declined:true},{},{summary:''});
      for (const fields of uncertain) {
        assert.deepEqual(event(s,'confirm-help',helpReply(s,fields)),['clarify-help']);
        assert.deepEqual(s.state,before);
      }
      const reply = known && !assisted ? {declined:true} : {assisted,summary:null};
      assert.deepEqual(event(s,'confirm-help',helpReply(s,reply)),['reread']);
      if (!presentedTurns.has(s.state.turnId)) {
        assert.deepEqual(event(s,'resume',proof('U02')),['clarify-turn']);
        recordTurn(s,'U02',expiry.open);
      }
      assert.deepEqual(event(s,'resume',proof('U02')),[expiry.open]);
      event(s,'trace',{turnId:s.state.turnId,evidence:'5 fails',stage:'diagnosis',next:'Why?'});
      assert.equal(s.state.observations[0].help,known || assisted ?
        'Assistance given, details unavailable' : null);
    }
  }
});

test('reporting familiarity holds the attempt until an explicit choice', () => {
  for (const transferred of [false,true]) for (const opened of [false,true]) {
    for (const choice of ['review','exposure','stop-no-feedback']) {
      let s;
      if (transferred) {
        const prior = startDebugging();
        event(prior,'pause');
        s = transfer(prior);
        event(s,'resume',proof('U02'));
        event(s,'switch','live-debugging');
      } else s = select('live-debugging',new Set(),'declined');
      event(s,'verify',proof('U01'));
      const ready = delivery;
      if (opened) {
        if (transferred) event(s,'exposure','unknown');
        event(s,'ready',ready);
        event(s,'tick',1);
      }
      assert.deepEqual(event(s,'exposure','familiar'),['review-or-replace']);
      if (opened) {
        event(s,'pause');
        if (transferred) s = transfer(s);
        assert.deepEqual(event(s,'resume',proof('U01')),['review-or-replace']);
      }
      const before = structuredClone(s.state);
      for (const [action,data] of [['ready',ready],['tick',1],['exposure','fresh'],
        ['hint',{turnId:s.state.turnId,text:'Wait'}],
        ['trace',{turnId:s.state.turnId,evidence:'Early',stage:'diagnosis',next:'Why?'}]]) {
        assert.deepEqual(event(s,action,data),[]);
        assert.deepEqual(s.state,before);
      }
      const out = event(s,choice,'review');
      if (choice === 'stop-no-feedback') {
        assert.deepEqual(out,[]);
        assert.equal(s.state.phase,'closed');
        assert.equal(s.state.reviewPending,undefined);
        continue;
      }
      assert.deepEqual(out,!opened && transferred ? ['invite'] : []);
      assert.deepEqual(event(s,choice,'review'),[]);
      if (!opened) assert.deepEqual(event(s,'ready',ready),['Which event?']);
      assert.equal(s.state.exposure,'review');
      assert.equal(s.state.reviewPending,undefined);
      event(s,'tick',1);
      assert.equal(s.state.elapsedMinutes,opened ? 2 : 1);
    }
  }
});

test('a replacement resets evidence without extending a hard stop', () => {
  for (const move of [false,true]) for (const fresh of [false,true]) {
    let s = select('live-debugging',new Set(),'declined');
    event(s,'verify',proof('U01'));
    event(s,'ready',delivery);
    event(s,'tick',10);
    event(s,'remaining',5);
    giveHint(s,'Old cue');
    event(s,'trace',{turnId:s.state.turnId,evidence:'Old answer',stage:'diagnosis',next:'Why?'});
    event(s,'exposure','familiar');
    if (move) {
      event(s,'pause');
      s = transfer(s);
      assert.deepEqual(event(s,'resume',proof('U01')),['review-or-replace']);
    }
    assert.deepEqual(event(s,'replace',fresh ? {freshMinutes:15} : undefined),['verify']);
    const limit = fresh ? 15 : 5;
    assert.equal(s.state.plannedMinutes,limit);
    assert.equal(s.state.elapsedMinutes,0);
    assert.deepEqual(s.state.observations,[]);
    assert.equal(s.state.pendingHelp,undefined);
    assert.equal(s.state.toolStatus,'declined');
    assert.deepEqual(event(s,'verify',proof('U02')),[move ? 'ask-exposure' : 'invite']);
    if (move) event(s,'exposure','fresh');
    event(s,'ready',expiry);
    event(s,'tick',5);
    if (fresh) {
      assert.equal(s.state.phase,'active');
      event(s,'tick',10);
    }
    assert.equal(s.state.phase,'closed');
  }
});

test('an unclear replacement budget waits through recovery for an explicit agreement', () => {
  for (const legacy of [false,true]) for (const fresh of [false,true]) {
    let s = select('live-debugging',new Set(),'declined');
    event(s,'verify',proof('U01'));
    event(s,'ready',delivery);
    event(s,'tick',10);
    event(s,'remaining',5);
    if (legacy) delete s.state.replacementTime;
    assert.deepEqual(event(s,'replace',legacy ? undefined : {uncertain:true}),['clarify-budget']);
    event(s,'pause');
    s = transfer(s);
    assert.deepEqual(event(s,'resume',proof('U01')),['clarify-budget']);
    const before = structuredClone(s.state);
    for (const action of ['tick','trace','hint','ready','verify']) assert.deepEqual(event(s,action,1),[]);
    assert.deepEqual(s.state,before);
    for (const reply of [undefined,{freshMinutes:-1},{useRemaining:true,freshMinutes:15}])
      assert.deepEqual(event(s,'replace',reply),['clarify-budget']);
    assert.deepEqual(event(s,'replace',budgetReply(s,fresh ? {freshMinutes:15} : {useRemaining:true})),['verify']);
    assert.equal(s.state.plannedMinutes,fresh ? 15 : 5);
    assert.equal(s.next,'U02');
  }
});

test('repeated replacement keeps the final millisecond and zero closes', () => {
  const s = select('live-debugging',new Set(),'declined');
  event(s,'verify',proof('U01'));
  event(s,'ready',delivery);
  event(s,'remaining',1);
  event(s,'tick',1 - 1/60000);
  for (let i=0; i<2; i++) {
    assert.deepEqual(event(s,'replace'),['verify']);
    assert.equal(millis(s.state.plannedMinutes),1);
    assert.equal(s.next,'U02');
  }
  event(s,'verify',proof('U02'));
  event(s,'ready',expiry);
  event(s,'tick',1/60000);
  assert.equal(s.state.phase,'closed');
  const zero = startDebugging();
  assert.deepEqual(event(zero,'replace',{freshMinutes:0}),[]);
  assert.equal(zero.state.phase,'closed');
});

test('help, revision, familiarity and time keep separate decisions across transfers', () => {
  let s = select('live-debugging',new Set(),'declined');
  event(s,'verify',proof('U01'));
  event(s,'ready',delivery);
  event(s,'tick',10);
  giveHint(s,'A'.repeat(241));
  event(s,'exposure','familiar');
  // Updating availability is allowed while scored work and the clock are held.
  event(s,'remaining',5);
  event(s,'pause');
  s = transfer(s);
  const changed = proof('U01');
  changed.get('U01').revision = null;
  assert.deepEqual(event(s,'resume',changed),['clarify-help']);
  const stale = helpReply(s,{summary:'Old answer'});
  assert.deepEqual(event(s,'resume',changed),['clarify-help']);
  assert.deepEqual(event(s,'confirm-help',stale),[]);
  assert.deepEqual(event(s,'confirm-help',helpReply(s,{declined:true})),['reread']);
  assert.deepEqual(event(s,'resume',changed),['confirm']);
  const previous = consent(s,null);
  assert.deepEqual(event(s,'resume',changed),['confirm']);
  assert.deepEqual(event(s,'confirm',previous),[]);
  assert.deepEqual(event(s,'confirm',consent(s,null)),['review-or-replace']);
  assert.equal(s.state.pendingHelp.text,'Assistance given, details unavailable');
  assert.deepEqual(event(s,'tick',3),[]);
  assert.deepEqual(event(s,'replace'),['verify']);
  assert.equal(s.state.plannedMinutes,5);
  assert.deepEqual(event(s,'verify',proof('U02')),['ask-exposure']);
  event(s,'exposure','fresh');
  event(s,'ready',expiry);
  assert.equal(s.state.pendingHelp,undefined);
  assert.deepEqual(s.state.observations,[]);
  for (let i=0;i<24;i++) event(s,'tick',0.2);
  event(s,'pause');
  s = transfer(s);
  assert.deepEqual(event(s,'resume',proof('U02')),['Which input?']);
  event(s,'tick',0.2);
  assert.equal(s.state.phase,'closed');
  assert.deepEqual(event(s,'stop-no-feedback'),[]);
});

test('corrected availability also limits a replacement and pending choices cannot conflict', () => {
  const s = select('live-debugging',new Set(),'declined');
  event(s,'verify',proof('U01'));
  event(s,'ready',delivery);
  event(s,'pause');
  s.state.elapsedMinutes = null;
  assert.deepEqual(event(s,'correct-remaining',3),['reread']);
  for (const invalid of [{reviewPending:true,exposure:'fresh'},
    {reviewPending:true,exposure:'review',replacementTime:'pending'},
    {replacementTime:'invalid'}]) {
    const bad = transfer(s);
    Object.assign(bad.state,invalid);
    assert.deepEqual(event(bad,'resume',proof('U01')),['invalid']);
  }
  assert.deepEqual(event(s,'resume',proof('U01')),[delivery.open]);
  assert.deepEqual(event(s,'replace'),['verify']);
  assert.equal(s.state.plannedMinutes,3);
});

test('conflicting cue attribution waits for an explicit answer about this turn', () => {
  for (const conflict of ['turn','question','status','combined']) {
    for (const assisted of [false,true]) {
      const source = startDebugging();
      giveHint(source,'Other task detail');
      event(source,'pause');
      const s = transfer(source);
      if (conflict === 'turn' || conflict === 'combined') s.state.pendingHelp.turnId = 'earlier';
      if (conflict === 'question') s.state.pendingHelp.question = 'Another question?';
      if (conflict === 'status' || conflict === 'combined') s.state.helpStatus = 'none';
      assert.deepEqual(event(s,'resume',proof('U02')),['clarify-help']);
      const before = structuredClone(s.state);
      for (const ambiguous of [{},{summary:null},{declined:true},{summary:'Unattributed'},
          {assisted:false,summary:'Contradictory'}]) {
        assert.deepEqual(event(s,'confirm-help',helpReply(s,ambiguous)),['clarify-help']);
        assert.deepEqual(event(s,'trace',{turnId:s.state.turnId,evidence:'Early'}),[]);
        assert.deepEqual(s.state,before);
      }
      assert.deepEqual(event(s,'confirm-help',helpReply(s,{assisted})),['reread']);
      assert.deepEqual(event(s,'resume',proof('U02')),['Which input?']);
      event(s,'trace',{turnId:s.state.turnId,stage:'diagnosis',evidence:'5 fails',next:'Why?'});
      assert.equal(s.state.observations[0].help,assisted ? 'Assistance given, details unavailable' : null);
      assert.ok(!JSON.stringify(s.state).includes('Other task detail'));
    }
  }
});

function deliverySetup() {
  const s = select('live-debugging',new Set(),'declined');
  assert.deepEqual(event(s,'verify',proof('U01')),['invite']);
  return s;
}

test('availability updates survive replacement at every point, including zero and late reads', () => {
  for (const point of ['review','budget','source','ready','active']) {
    for (const move of [false,true]) for (const limit of [0,2]) {
      let s = deliverySetup();
      event(s,'ready',delivery);
      event(s,'tick',10);
      event(s,'remaining',5);
      event(s,'exposure','familiar');
      if (point === 'budget') assert.deepEqual(event(s,'replace',{uncertain:true}),['clarify-budget']);
      if (move) {
        event(s,'pause');
        s = transfer(s);
        assert.deepEqual(event(s,'resume',proof('U01')),
          [point === 'budget' ? 'clarify-budget' : 'review-or-replace']);
      }
      if (point === 'review') event(s,'remaining',limit);
      if (point === 'budget') assert.deepEqual(event(s,'remaining',limit),limit ? ['clarify-budget'] : []);
      if (point === 'budget' && limit) {
        assert.deepEqual(event(s,'verify',proof('U02')),[]);
      }
      event(s,'replace',point === 'budget' && limit ? budgetReply(s,{useRemaining:true}) : {useRemaining:true});
      if (point === 'source') {
        assert.deepEqual(event(s,'verify',new Map()),['wait']);
        event(s,'remaining',limit);
      }
      const out = event(s,'verify',proof('U02'));
      if (!limit && ['review','budget','source'].includes(point)) assert.deepEqual(out,[]);
      if (move) event(s,'exposure','fresh');
      if (point === 'ready') event(s,'remaining',limit);
      const opening = event(s,'ready',expiry);
      if (limit || point === 'active') assert.deepEqual(opening,['Which input?']);
      else assert.deepEqual(opening,[]);
      if (point === 'active') event(s,'remaining',limit);
      if (limit) {
        assert.equal(s.state.plannedMinutes,2);
        assert.deepEqual(event(s,'remaining',5),['clarify-budget']);
        assert.equal(s.state.plannedMinutes,2);
        event(s,'tick',2);
      }
      assert.equal(s.state.phase,'closed',point);
      assert.deepEqual(event(s,'verify',proof('U02')),[]);
      assert.deepEqual(event(s,'ready',expiry),[]);
    }
  }
});

test('reselecting the same round preserves the cap unless more time is agreed', () => {
  for (const extend of [false,true]) {
    const s = deliverySetup();
    event(s,'ready',delivery);
    event(s,'tick',10);
    event(s,'remaining',5);
    event(s,'pause');
    event(s,'remaining',2);
    event(s,'resume',proof('U01'));
    if (extend) event(s,'agree-remaining',7);
    assert.deepEqual(event(s,'switch','live-debugging'),['verify']);
    assert.equal(s.next,'U02');
    assert.equal(s.state.plannedMinutes,extend ? 7 : 2);
    assert.equal(s.state.elapsedMinutes,0);
  }
});

test('a setup pause prevents selection, invitation and opening until explicit resume', () => {
  for (const when of ['source','ready','familiar']) for (const partial of [false,true]) {
    const s = select('live-debugging',new Set(),'declined');
    s.partialHistory = partial;
    if (when !== 'source') event(s,'verify',proof('U01'));
    if (when === 'familiar') event(s,'exposure','familiar');
    assert.deepEqual(event(s,'pause'),[]);
    assert.equal(s.state.phase,'paused');
    const before = structuredClone(s.state);
    for (const [action,data] of [['review'],['replace'],['verify',proof('U01')],['ready',delivery],
         ['tick',2],['switch','hiring-manager'],['trace',{}],['hint',{}]]) {
      assert.deepEqual(event(s,action,data),[]);
      assert.deepEqual(s.state,before);
    }
    const stopped = transfer(s);
    assert.deepEqual(event(stopped,'stop-no-feedback'),[]);
    assert.equal(stopped.state.phase,'closed');
    if (when === 'source') {
      assert.deepEqual(event(s,'resume'),['verify']);
      assert.deepEqual(event(s,'verify',proof('U02')),['wait']);
      assert.deepEqual(event(s,'verify',proof('U01')),[partial ? 'ask-exposure' : 'invite']);
    } else {
      assert.deepEqual(event(s,'resume',proof('U02')),['wait']);
      assert.equal(s.state.phase,'paused');
      assert.deepEqual(event(s,'resume',proof('U01')),when === 'familiar' ?
        ['review-or-replace'] : partial ? ['ask-exposure'] : []);
    }
    if (when === 'familiar') {
      assert.deepEqual(event(s,'ready',delivery),[]);
      assert.deepEqual(event(s,'review'),partial ? ['invite'] : []);
      assert.equal(s.state.exposure,'review');
    } else if (partial) event(s,'exposure','unknown');
    assert.deepEqual(event(s,'ready',delivery),[delivery.open]);
    assert.equal(s.state.elapsedMinutes,0);
  }
});

test('a transferred setup cannot recover an unpresented key or silently inherit review', () => {
  for (const phase of ['source','ready','paused']) {
    const original = phase === 'source' ? select('live-debugging',new Set(),'declined') : deliverySetup();
    if (phase !== 'source') event(original,'exposure','familiar');
    if (phase === 'paused') event(original,'pause');
    const s = transfer(original);
    assert.equal(s.state.recovery,undefined);
    assert.equal(JSON.stringify(s.state).includes('U01'),false);
    assert.deepEqual(event(s,'review'),[]);
    assert.deepEqual(event(s,'resume',proof('U01')),['clarify-setup']);
    assert.equal(s.state.phase,'paused');
    if (phase !== 'source') assert.equal(s.state.reviewPending,true);
    assert.deepEqual(event(s,'ready',delivery),[]);
    assert.deepEqual(event(s,'verify',proof('U01')),[]);
    event(s,'remaining',2);
    assert.deepEqual(event(s,'restart-setup'),['verify']);
    assert.equal(s.state.toolStatus,'declined');
    assert.equal(s.state.plannedMinutes,2);
    assert.deepEqual(event(s,'verify',proof('U02')),['wait']);
    assert.deepEqual(event(s,'verify',proof('U01')),['ask-exposure']);
    assert.deepEqual(event(s,'ready',delivery),[]);
    assert.deepEqual(event(s,'exposure','familiar'),['review-or-replace']);
    assert.deepEqual(event(s,'replace'),['verify']);
    assert.equal(s.next,'U02');
    assert.deepEqual(event(s,'verify',proof('U02')),['ask-exposure']);
    assert.deepEqual(event(s,'exposure','fresh'),['invite']);
    assert.deepEqual(event(s,'ready',expiry),[expiry.open]);
    event(s,'tick',2);
    assert.equal(s.state.phase,'closed');
  }
});

test('a paused familiar choice can still be replaced without opening it', () => {
  const s = deliverySetup();
  event(s,'exposure','familiar');
  event(s,'pause');
  assert.deepEqual(event(s,'resume',proof('U01')),['review-or-replace']);
  assert.deepEqual(event(s,'replace'),['verify']);
  assert.equal(s.next,'U02');
  assert.equal(s.state.openQuestion,null);
  assert.equal(s.state.toolStatus,'declined');
});

function unresolvedClock(prior) {
  const s = deliverySetup();
  event(s,'ready',delivery);
  event(s,'pause');
  const paused = transfer(s);
  paused.state.elapsedMinutes = prior;
  assert.deepEqual(event(paused,'resume',proof('U01')),['clarify-time']);
  return paused;
}

test('availability survives unknown or excess history, transfer and replacement', () => {
  for (const prior of [null,21]) for (const replace of [false,true]) {
    let s = unresolvedClock(prior);
    assert.deepEqual(event(s,'remaining',2),['clarify-time']);
    s = transfer(s);
    assert.equal(s.state.plannedMinutes,20);
    assert.equal(s.state.elapsedMinutes,prior);
    assert.deepEqual(event(s,'resume',proof('U01')),['clarify-time']);
    assert.deepEqual(event(s,'correct-elapsed',10),['reread']);
    assert.equal(s.state.plannedMinutes,12);
    assert.equal(s.state.elapsedMinutes,10);
    assert.equal(s.state.pendingAvailabilityMinutes,undefined);
    assert.deepEqual(event(s,'resume',proof('U01')),[delivery.open]);
    if (replace) {
      assert.deepEqual(event(s,'replace'),['verify']);
      assert.equal(s.state.plannedMinutes,2);
      assert.equal(s.state.elapsedMinutes,0);
      event(s,'verify',proof('U02'));
      event(s,'exposure','fresh');
      event(s,'ready',expiry);
    }
    event(s,'tick',2);
    assert.equal(s.state.phase,'closed');
    assert.deepEqual(giveHint(s,'Too late'),[]);
    assert.deepEqual(event(s,'trace',{}),[]);
    assert.deepEqual(event(s,'ready',expiry),[]);
  }
});

test('availability is bounded by both the corrected balance and explicit agreement', () => {
  for (const [action,used,extend,left] of [
    ['correct-elapsed',19,false,1], ['correct-elapsed',10,false,2],
    ['correct-elapsed',10,true,4], ['correct-remaining',3,false,2],
    ['correct-elapsed',20,false,0], ['correct-elapsed',20 - 1/60000,false,1/60000],
  ]) {
    const s = unresolvedClock(null);
    event(s,'remaining',5);
    event(s,'remaining',2);
    assert.deepEqual(event(s,'remaining',4),['clarify-budget']);
    if (extend) assert.deepEqual(event(s,'agree-remaining',4),['clarify-time']);
    event(s,action,used);
    assert.equal(millis(s.state.plannedMinutes)-millis(s.state.elapsedMinutes),millis(left));
    assert.equal(s.state.pendingAvailabilityMinutes,undefined);
    if (!left) assert.equal(s.state.phase,'closed');
  }
  const zero = unresolvedClock(21);
  event(zero,'remaining',2);
  event(zero,'remaining',0);
  assert.equal(zero.state.phase,'closed');
  assert.equal(zero.state.pendingAvailabilityMinutes,undefined);
  const legacy = unresolvedClock(null);
  event(legacy,'correct-remaining',2);
  assert.equal(legacy.state.elapsedMinutes,18);
  assert.equal(legacy.state.plannedMinutes,20);
});

test('availability in a checkpoint requires a valid paused unresolved clock', () => {
  const s = unresolvedClock(null);
  for (const value of [0,-1,'2',null,1e-12,1e16]) {
    const bad = transfer(s);
    bad.state.pendingAvailabilityMinutes = value;
    assert.equal(inspect(bad.state),'invalid');
    assert.deepEqual(event(bad,'correct-elapsed',10),['invalid']);
  }
  for (const patch of [{phase:'active'},{elapsedMinutes:10},{phase:'closed',openQuestion:null}]) {
    const record = {...s.state,pendingAvailabilityMinutes:2,...patch};
    assert.equal(inspect(record),'invalid');
  }
});

test('editor refusal takes effect before and during every setup pause', () => {
  for (const point of ['source','ready','review','transferred','restart']) {
    for (const timing of ['before','during']) for (const replace of [false,true]) {
      let s = select('live-debugging',new Set());
      if (point !== 'source') event(s,'verify',proof('U01'));
      if (point === 'review') event(s,'exposure','familiar');
      if (timing === 'before') event(s,'decline-editor');
      event(s,'pause');
      if (['transferred','restart'].includes(point)) s = transfer(s);
      if (point === 'restart') assert.deepEqual(event(s,'resume'),['clarify-setup']);
      const before = structuredClone(s.state);
      for (let i=0;i<2;i++) assert.deepEqual(event(s,'decline-editor'),[]);
      assert.deepEqual(s.state,{...before,toolStatus:'declined'});
      assert.deepEqual(event(s,'ready',delivery),[]);
      const stopped = transfer(s);
      assert.deepEqual(event(stopped,'stop-no-feedback'),[]);
      assert.equal(stopped.state.toolStatus,'declined');
      let out = point === 'restart' ? ['clarify-setup'] : event(s,'resume',proof('U01'));
      if (out[0] === 'clarify-setup') out = event(s,'restart-setup');
      if (out[0] === 'verify') out = event(s,'verify',proof('U01'));
      if (out[0] === 'ask-exposure') event(s,'exposure','unknown');
      if (replace) {
        if (point !== 'review') event(s,'exposure','familiar');
        assert.deepEqual(event(s,'replace'),['verify']);
        if (event(s,'verify',proof('U02'))[0] === 'ask-exposure') event(s,'exposure','fresh');
      } else if (point === 'review') event(s,'review');
      const prompt = replace ? expiry : delivery;
      assert.deepEqual(event(s,'ready',prompt),[prompt.open]);
      assert.equal(s.state.toolStatus,'declined');
      assert.equal(s.state.elapsedMinutes,0);
      assert.deepEqual(s.state.observations,[]);
    }
  }
});

test('editor refusal invalidates stale requests while normal ready launch remains available', () => {
  const s = select('live-debugging',new Set());
  event(s,'verify',proof('U01'));
  assert.deepEqual(event(s,'ready',delivery),['open',delivery.open]);
  giveHint(s,'A'.repeat(241));
  event(s,'pause');
  event(s,'resume',proof('U01'));
  const old = helpReply(s,{assisted:true});
  assert.deepEqual(event(s,'decline-editor'),[]);
  assert.deepEqual(event(s,'confirm-help',old),[]);
  assert.equal(s.state.phase,'paused');
  assert.equal(s.state.toolStatus,'declined');
  assert.deepEqual(event(s,'resume',proof('U01')),['clarify-help']);
});

test('budget clarification precedes source verification on every recovery route', () => {
  for (const phase of ['source','ready','active']) for (const move of [false,true]) {
    let s = select('live-debugging',new Set(),'declined');
    if (phase !== 'source') event(s,'verify',proof('U01'));
    if (phase === 'active') event(s,'ready',delivery);
    event(s,'remaining',5);
    assert.deepEqual(event(s,'replace',{uncertain:true}),['clarify-budget']);
    const stale = {requestId:s.budgetRequest?.id,freshMinutes:15};
    event(s,'pause');
    event(s,'remaining',2);
    if (move) s = transfer(s);
    let out = event(s,'resume',new Map());
    if (move && phase !== 'active') {
      assert.deepEqual(out,['clarify-setup']);
      out = event(s,'restart-setup');
    }
    assert.deepEqual(out,['clarify-budget'],phase);
    assert.ok(s.budgetRequest.id);
    assert.deepEqual(event(s,'verify',proof('U01')),[]);
    assert.deepEqual(event(s,'replace',stale),[]);
    const choice = {requestId:s.budgetRequest.id,useRemaining:true};
    assert.deepEqual(event(s,'replace',choice),['verify']);
    assert.equal(s.state.plannedMinutes,2);
    assert.deepEqual(event(s,'replace',choice),[]);
    const key = phase === 'active' ? 'U02' : 'U01';
    assert.equal(s.next,key);
    assert.deepEqual(event(s,'verify',new Map()),['wait']);
    assert.deepEqual(event(s,'verify',proof(key)),[move ? 'ask-exposure' : 'invite']);
    assert.deepEqual(event(s,'verify',proof(key)),[]);
    if (move) assert.deepEqual(event(s,'exposure','fresh'),['invite']);
    const chosen = key === 'U01' ? delivery : expiry;
    assert.deepEqual(event(s,'ready',chosen),[chosen.open]);
    event(s,'pause');
    const exported = transfer(s);
    assert.deepEqual(exported.state.recovery.sourceKeys,[key]);
    assert.equal(exported.state.agreedTask,chosen.task);
    assert.equal(exported.state.openQuestion,chosen.open);
    assert.deepEqual(event(exported,'resume',proof(key)),[chosen.open]);
    event(exported,'tick',2);
    assert.equal(exported.state.phase,'closed');
  }
});

test('budget resolution respects repeated pauses, clock correction, exhaustion and stop', () => {
  const s = startDebugging();
  event(s,'replace',{uncertain:true});
  event(s,'pause');
  s.state.elapsedMinutes = null;
  assert.deepEqual(event(s,'resume',new Map()),['clarify-time']);
  event(s,'remaining',2);
  assert.deepEqual(event(s,'correct-elapsed',10),['clarify-budget']);
  const stale = {requestId:s.budgetRequest.id,useRemaining:true};
  event(s,'pause');
  assert.deepEqual(event(s,'replace',stale),[]);
  assert.deepEqual(event(s,'resume',new Map()),['clarify-budget']);
  assert.deepEqual(event(s,'replace',stale),[]);
  assert.deepEqual(event(s,'replace',{requestId:s.budgetRequest.id,useRemaining:true}),
    ['offer-review-or-stop']);
  assert.equal(s.state.plannedMinutes,2);
  assert.deepEqual(event(s,'stop-no-feedback'),[]);
  assert.equal(s.state.phase,'closed');
});


test('combined recovery preserves a paused refusal and a corrected cap through a delayed read', () => {
  let s = select('live-debugging',new Set());
  event(s,'verify',proof('U01'));
  event(s,'ready',delivery);
  event(s,'trace',{turnId:s.state.turnId,evidence:'Prior trace',stage:s.state.stage,next:'Next step?'});
  assert.equal(s.state.observations.length,1);
  assert.deepEqual(event(s,'replace',{uncertain:true}),['clarify-budget']);
  event(s,'pause');
  s = transfer(s);
  s.state.elapsedMinutes = null;
  assert.deepEqual(event(s,'resume',new Map()),['clarify-time']);
  assert.deepEqual(event(s,'remaining',2),['clarify-time']);
  assert.deepEqual(event(s,'decline-editor'),[]);
  s = transfer(s);
  assert.deepEqual(event(s,'correct-elapsed',10),['clarify-budget']);
  assert.equal(s.state.plannedMinutes,12);
  assert.deepEqual(event(s,'replace',budgetReply(s,{useRemaining:true})),['verify']);
  assert.deepEqual(event(s,'verify',new Map()),['wait']);
  assert.deepEqual(event(s,'ready',expiry),[]);
  assert.deepEqual(event(s,'verify',proof('U02')),['ask-exposure']);
  assert.deepEqual(event(s,'verify',proof('U02')),[]);
  assert.deepEqual(event(s,'exposure','fresh'),['invite']);
  assert.deepEqual(event(s,'ready',expiry),[expiry.open]);
  assert.equal(s.state.toolStatus,'declined');
  assert.equal(s.state.plannedMinutes,2);
  assert.equal(s.state.elapsedMinutes,0);
  assert.deepEqual(s.state.observations,[]);
  event(s,'tick',2);
  assert.equal(s.state.phase,'closed');
  const closed = structuredClone(s.state);
  for (const action of ['resume','replace','verify','ready','trace','hint','review','agree-remaining'])
    assert.deepEqual(event(s,action),[]);
  assert.deepEqual(s.state,closed);
});

test('combined setup restart withholds the opening until the budget and exposure are settled', () => {
  for (const choice of ['review','replace','zero','stop']) {
    let s = select('live-debugging',new Set());
    event(s,'remaining',5);
    event(s,'replace',{uncertain:true});
    event(s,'pause');
    event(s,'remaining',2);
    event(s,'decline-editor');
    s = transfer(s);
    assert.doesNotMatch(JSON.stringify(s.state),/U0[12]|Trace delivery/);
    assert.deepEqual(event(s,'resume'),['clarify-setup']);
    assert.deepEqual(event(s,'restart-setup'),['clarify-budget']);
    assert.deepEqual(event(s,'ready',delivery),[]);
    if (choice === 'zero' || choice === 'stop') {
      assert.deepEqual(event(s,choice === 'zero' ? 'remaining' : 'stop-no-feedback',0),[]);
      assert.equal(s.state.phase,'closed');
      assert.equal(s.state.openQuestion,null);
      assert.deepEqual(event(s,'verify',proof('U01')),[]);
      assert.deepEqual(event(s,'ready',delivery),[]);
      continue;
    }
    assert.deepEqual(event(s,'replace',budgetReply(s,{useRemaining:true})),['verify']);
    assert.deepEqual(event(s,'verify',proof('U01')),['ask-exposure']);
    assert.deepEqual(event(s,'exposure','familiar'),['review-or-replace']);
    assert.deepEqual(event(s,'ready',delivery),[]);
    if (choice === 'review') {
      assert.deepEqual(event(s,'review'),['invite']);
      assert.equal(s.state.exposure,'review');
      assert.deepEqual(event(s,'ready',delivery),[delivery.open]);
    } else {
      assert.deepEqual(event(s,'replace'),['verify']);
      assert.deepEqual(event(s,'verify',proof('U02')),['ask-exposure']);
      assert.deepEqual(event(s,'exposure','fresh'),['invite']);
      assert.deepEqual(event(s,'ready',expiry),[expiry.open]);
    }
    assert.equal(s.state.toolStatus,'declined');
    assert.equal(s.state.plannedMinutes,2);
    assert.deepEqual(s.state.observations,[]);
  }
});


test('debugging proof binds both task and opening and survives a legitimate follow-up', () => {
  for (const [key,correct,wrong] of [['U01',delivery,expiry],['U02',expiry,delivery]]) {
    const s = select('live-debugging',new Set(key === 'U01' ? [] : ['U01']),'declined');
    assert.deepEqual(event(s,'verify',proof(key)),['invite']);
    const before = structuredClone(s.state);
    for (const prompt of [wrong,{...correct,task:wrong.task},{...correct,open:wrong.open}]) {
      assert.deepEqual(event(s,'ready',prompt),[]);
      assert.deepEqual(s.state,before);
    }
    assert.deepEqual(event(s,'ready',correct),[correct.open]);
    event(s,'pause');
    const bad = transfer(s);
    bad.state.agreedTask = wrong.task;
    assert.deepEqual(event(bad,'resume',proof(key)),['paused']);
    const copy = transfer(s);
    assert.deepEqual(event(copy,'resume',proof(key)),[correct.open]);
    event(copy,'trace',{turnId:copy.state.turnId,evidence:'Trace',stage:copy.state.stage,next:'And then?'});
    event(copy,'pause');
    assert.deepEqual(event(transfer(copy),'resume',proof(key)),['And then?']);
  }
});


test('an amended budget question is reissued once and answered without another replacement request', () => {
  for (const phase of ['source','ready','active']) for (const move of [false,true]) {
    for (const change of ['remaining','decline-editor']) {
      let s = select('live-debugging',new Set());
      if (phase !== 'source') event(s,'verify',proof('U01'));
      if (phase === 'active') event(s,'ready',delivery);
      event(s,'remaining',5);
      event(s,'replace',{uncertain:true});
      event(s,'pause');
      if (move) s = transfer(s);
      let result = event(s,'resume',new Map());
      if (result[0] === 'clarify-setup') result = event(s,'restart-setup');
      assert.deepEqual(result,['clarify-budget']);
      const old = budgetReply(s,{freshMinutes:15});
      const was = structuredClone(s.state);
      assert.deepEqual(event(s,change,2),['clarify-budget']);
      const answer = budgetReply(s,{useRemaining:true});
      assert.notEqual(answer.requestId,old.requestId);
      assert.equal(s.state.phase,was.phase);
      assert.equal(s.state.elapsedMinutes,was.elapsedMinutes);
      assert.deepEqual(s.state.observations,was.observations);
      assert.deepEqual(event(s,change,2),[]);
      assert.equal(s.budgetRequest.id,answer.requestId);
      assert.deepEqual(event(s,'replace',old),[]);
      assert.deepEqual(event(s,'verify',proof('U01')),[]);
      for (const close of ['remaining','stop-no-feedback']) {
        const stopped = independentFixture(s);
        assert.deepEqual(event(stopped,close,0),[]);
        assert.equal(stopped.state.phase,'closed');
        assert.deepEqual(event(stopped,'replace',answer),[]);
      }
      assert.deepEqual(event(s,'replace',answer),['verify']);
      assert.equal(s.state.plannedMinutes,change === 'remaining' ? 2 : 5);
      assert.deepEqual(event(s,'replace',answer),[]);
      const key = phase === 'active' ? 'U02' : 'U01';
      assert.deepEqual(event(s,'verify',new Map()),['wait']);
      assert.deepEqual(event(s,'verify',proof(key)),[move ? 'ask-exposure' : 'invite']);
      assert.deepEqual(event(s,'verify',proof(key)),[]);
      assert.equal(s.state.toolStatus,change === 'remaining' ? 'pending' : 'declined');
    }
  }
});


test('transferred setups never relaunch the editor, including after replacement or a switch', () => {
  for (const status of ['opened','pending','link-offered','skipped','declined']) {
    for (const route of ['restart','replace','switch','active']) {
      let s = select('live-debugging',new Set(),status);
      if (route === 'active') {
        event(s,'verify',proof('U01'));
        event(s,'ready',delivery);
      }
      event(s,'pause');
      s = transfer(s);
      if (route === 'active') {
        assert.deepEqual(event(s,'resume',proof('U01')),[delivery.open]);
        assert.deepEqual(event(s,'replace'),['verify']);
      } else {
        assert.deepEqual(event(s,'resume'),['clarify-setup']);
        assert.deepEqual(event(s,'restart-setup'),['verify']);
        if (route === 'switch') assert.deepEqual(event(s,'switch','live-debugging'),['verify']);
        if (route === 'replace') {
          event(s,'verify',proof('U01'));
          event(s,'exposure','familiar');
          assert.deepEqual(event(s,'replace'),['verify']);
        }
      }
      const prompt = debuggingPrompts.get(s.next);
      assert.deepEqual(event(s,'verify',proof(s.next)),['ask-exposure']);
      assert.deepEqual(event(s,'exposure','fresh'),['invite']);
      assert.deepEqual(event(s,'ready',prompt),[prompt.open]);
      assert.equal(s.state.toolStatus,status);
    }
    const local = select('live-debugging',new Set(),status);
    event(local,'verify',proof('U01'));
    const actions = status === 'pending' ? ['open'] :
      ['opened','link-offered'].includes(status) ? ['reuse'] : [];
    assert.deepEqual(event(local,'ready',delivery),[...actions,delivery.open]);
    assert.equal(local.state.toolStatus,status);
  }
});


test('a corrected clock asks for a reread of the paused task and reserves verify for selection', () => {
  for (const prior of [null,21]) for (const mode of ['correct-elapsed','correct-remaining']) {
    const s = unresolvedClock(prior);
    event(s,'remaining',2);
    let [next] = event(s,mode,10);
    assert.equal(next,'reread');
    assert.equal(s.state.plannedMinutes,12);
    const frozen = structuredClone(s.state);
    for (const missing of [undefined,new Map(),proof('U02')]) {
      [next] = event(s,next,rereadReply(s,missing));
      assert.equal(next,'reread');
      assert.deepEqual(s.state,frozen);
    }
    const stopped = transfer(independentFixture(s));
    event(stopped,'remaining',0);
    assert.deepEqual(event(stopped,next,proof('U01')),[]);
    const changed = proof('U01');
    changed.get('U01').revision = 'b'.repeat(40);
    const interrupted = structuredClone(s);
    event(interrupted,'pause');
    assert.deepEqual(event(interrupted,next,proof('U01')),[]);
    assert.deepEqual(event(transfer(s),next,proof('U01')),[]);
    const revisionCopy = structuredClone(s);
    assert.deepEqual(event(revisionCopy,next,rereadReply(revisionCopy,changed)),['confirm']);
    assert.deepEqual(event(revisionCopy,'confirm',consent(revisionCopy,'b'.repeat(40))),[delivery.open]);
    assert.deepEqual(event(s,next,rereadReply(s,proof('U01'))),[delivery.open]);
    assert.equal(s.state.phase,'active');
    assert.deepEqual(event(s,'replace'),['verify']);
    assert.equal(s.state.plannedMinutes,2);
    assert.deepEqual(event(s,'verify',proof('U02')),['ask-exposure']);
  }
});


test('a changed preference renews the corrected budget before a verified replacement and transfer', () => {
  let s = select('live-debugging',new Set(),'opened');
  event(s,'verify',proof('U01'));
  assert.deepEqual(event(s,'ready',delivery),['reuse',delivery.open]);
  event(s,'replace',{uncertain:true});
  event(s,'pause');
  s = transfer(s);
  s.state.elapsedMinutes = null;
  assert.deepEqual(event(s,'remaining',2),['clarify-time']);
  assert.deepEqual(event(s,'correct-elapsed',10),['clarify-budget']);
  const stale = budgetReply(s,{freshMinutes:15});
  assert.deepEqual(event(s,'decline-editor'),['clarify-budget']);
  const current = budgetReply(s,{useRemaining:true});
  assert.deepEqual(event(s,'replace',stale),[]);
  const [verify] = event(s,'replace',current);
  assert.equal(verify,'verify');
  assert.deepEqual(event(s,verify,new Map()),['wait']);
  assert.deepEqual(event(s,verify,proof('U02')),['ask-exposure']);
  assert.deepEqual(event(s,'exposure','fresh'),['invite']);
  assert.deepEqual(event(s,'ready',delivery),[]);
  assert.deepEqual(event(s,'ready',expiry),[expiry.open]);
  event(s,'tick',1);
  event(s,'pause');
  s = transfer(s);
  assert.equal(s.state.toolStatus,'declined');
  assert.deepEqual(s.state.recovery.sourceKeys,['U02']);
  assert.equal(s.state.agreedTask,expiry.task);
  assert.deepEqual(event(s,'resume',proof('U02')),[expiry.open]);
  event(s,'tick',1);
  assert.equal(s.state.phase,'closed');
  assert.deepEqual(event(s,'reread',proof('U02')),[]);
  assert.deepEqual(s.state.observations,[]);
});


test('a repeated pause cancels all outstanding recovery decisions', () => {
  for (const key of ['U01','U02']) for (const kind of ['revision','unknown','redacted','disputed','budget','read']) {
    const s = select('live-debugging',new Set(key === 'U01' ? [] : ['U01']),'declined');
    event(s,'verify',proof(key));
    event(s,'ready',debuggingPrompts.get(key));
    event(s,'pause');
    const read = proof(key);
    if (kind === 'revision' || kind === 'unknown')
      read.get(key).revision = kind === 'unknown' ? null : 'b'.repeat(40);
    if (kind === 'redacted') s.state.helpStatus = 'redacted';
    if (kind === 'disputed') {
      setHelp(s.state,'Earlier cue');
      s.state.pendingHelp.question = 'Other turn?';
    }
    if (kind === 'budget') s.state.replacementTime = 'pending';
    const ask = () => {
      if (kind === 'read') {
        s.state.elapsedMinutes = null;
        event(s,'correct-elapsed',0);
        return ['reread',rereadReply(s,read)];
      }
      const [next] = event(s,'resume',read);
      if (next === 'confirm') return ['confirm',consent(s,read.get(key).revision)];
      if (next === 'clarify-help') return ['confirm-help',helpReply(s,{assisted:true,summary:'Confirmed'})];
      assert.equal(next,'clarify-budget');
      return ['replace',budgetReply(s,{useRemaining:true})];
    };
    const old = ask();
    const stopped = independentFixture(s);
    event(stopped,'stop-no-feedback');
    assert.deepEqual(event(stopped,...old),[]);
    event(s,'pause');
    const held = structuredClone(s);
    assert.deepEqual(event(s,...old),[],kind);
    assert.deepEqual(s,held);
    const current = ask();
    assert.deepEqual(event(s,...old),[]);
    assert.ok(event(s,...current).length);
    assert.deepEqual(event(s,...current),[]);
  }
});


test('closed or superseded attempts cannot replay a saved turn or pending consent', () => {
  for (const key of ['U01','U02']) for (const action of ['stop-no-feedback','tick','replace','switch']) {
    const s = select('live-debugging',new Set(key === 'U01' ? [] : ['U01']),'declined');
    event(s,'verify',proof(key));
    event(s,'ready',debuggingPrompts.get(key));
    event(s,'pause');
    const saved = transfer(s), reread = transfer(s), consent = transfer(s);
    const changed = proof(key);
    changed.get(key).revision = 'b'.repeat(40);
    reread.state.elapsedMinutes = null;
    assert.deepEqual(event(reread,'correct-elapsed',1),['reread']);
    assert.deepEqual(event(consent,'resume',changed),['confirm']);
    if (action === 'replace') {
      event(s,'resume',proof(key));
      assert.deepEqual(event(s,'replace',{uncertain:true}),['clarify-budget']);
      assert.deepEqual(event(transfer(saved),'resume',proof(key)),[saved.state.openQuestion]);
      event(s,'replace',{requestId:s.budgetRequest.id,freshMinutes:15});
    } else if (action === 'stop-no-feedback') event(s,action);
    else {
      event(s,'resume',proof(key));
      event(s,action,action === 'tick' ? s.state.plannedMinutes : 'hiring-manager');
    }
    assert.equal(s.state.phase, ['replace','switch'].includes(action) ? 'source-pending' : 'closed');
    for (const [copy,kind,reply] of [
      [saved,'resume',proof(key)], [saved,'resume',changed],
      [reread,'reread',rereadReply(reread,proof(key))],
      [consent,'confirm',{requestId:consent.confirmation.requestId,revision:changed.get(key).revision}]
    ]) {
      const before = structuredClone(copy.state);
      assert.deepEqual(event(copy,kind,reply),[]);
      assert.deepEqual(copy.state,before);
    }
  }
});

test('only the independently current unanswered turn can resume', () => {
  for (const key of ['U01','U02']) {
    const start = () => {
      const s = select('live-debugging',new Set(key === 'U01' ? [] : ['U01']),'declined');
      event(s,'verify',proof(key));
      event(s,'ready',debuggingPrompts.get(key));
      return s;
    };
    const s = start(), other = start();
    const old = transfer(s);
    const answer = {stage:'diagnosis',evidence:'Observed',next:'Which boundary now?'};
    for (const t of [s,other]) {
      event(t,'trace',{turnId:t.state.turnId,...answer});
      event(t,'pause');
    }
    old.state.phase = 'paused';
    assert.deepEqual(event(old,'resume',proof(key)),['paused']);
    assert.deepEqual(event({state:structuredClone(s.state)},'resume',proof(key)),['clarify-turn']);
    for (const mode of ['resume','correct','revision']) for (const patch of [
      {turnId:old.state.turnId,openQuestion:old.state.openQuestion},
      {turnId:other.state.turnId}, {stage:old.state.stage},
      {changesPresented:['Never presented']}, {observations:[]}
    ]) {
      const t = transfer(s), read = proof(key);
      Object.assign(t.state,patch);
      if (mode === 'revision') read.get(key).revision = 'b'.repeat(40);
      if (mode === 'correct') {
        t.state.elapsedMinutes = null;
        event(t,'correct-elapsed',1);
      }
      const before = structuredClone(t.state);
      assert.deepEqual(mode === 'correct' ? event(t,'reread',rereadReply(t,read)) :
        event(t,'resume',read),[mode === 'correct' ? 'reread' : 'paused']);
      assert.deepEqual(t.state,before);
      assert.equal(t.confirmation,undefined);
    }
    assert.deepEqual(event(transfer(s),'resume',proof(key)),[answer.next]);
  }
});

test('first questions need independent evidence before restore or revision consent', () => {
  for (const [key,other] of [['U01','U02'],['U02','U01']]) {
    const s = select('live-debugging',new Set(key === 'U01' ? [] : [other]),'declined');
    event(s,'verify',proof(key));
    const prompt = debuggingPrompts.get(key);
    event(s,'ready',prompt);
    event(s,'pause');
    for (const mode of ['resume','correct','revision']) for (const edit of ['question','task','both','key']) {
      const copy = transfer(s);
      const wrong = debuggingPrompts.get(other);
      if (['question','both'].includes(edit)) copy.state.openQuestion = wrong.open;
      if (['task','both'].includes(edit)) copy.state.agreedTask = wrong.task;
      if (edit === 'key') copy.state.recovery.sourceKeys = [other];
      const k = copy.state.recovery.sourceKeys[0];
      const read = proof(k);
      if (mode === 'revision') read.get(k).revision = 'b'.repeat(40);
      if (mode === 'correct') {
        copy.state.elapsedMinutes = null;
        event(copy,'correct-elapsed',1);
      }
      const before = structuredClone(copy.state);
      assert.deepEqual(mode === 'correct' ? event(copy,'reread',rereadReply(copy,read)) :
        event(copy,'resume',read),[mode === 'correct' ? 'reread' : 'paused']);
      assert.deepEqual(copy.state,before);
      assert.equal(copy.confirmation,undefined);
    }
    const unknown = transfer(s);
    unknown.state.turnId = randomUUID();
    assert.deepEqual(event(unknown,'resume',proof(key)),['clarify-turn']);
    const valid = transfer(s);
    event(valid,'resume',proof(key));
    event(valid,'trace',{turnId:valid.state.turnId,evidence:'Boundary',stage:'diagnosis',next:prompt.open});
    event(valid,'pause');
    assert.deepEqual(event(transfer(valid),'resume',proof(key)),[prompt.open]);
  }
});
