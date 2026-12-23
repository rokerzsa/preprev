// Offline authoring checks for presented, single-round v2 checkpoints.
// Hosts follow references/core/session.md. This module never retrieves a task.
const path = require('node:path');
const fs = require('node:fs');
const Ajv = require('ajv/dist/2020');
const root = path.resolve(__dirname, '../../skills/practice-interview/references');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const json = file => JSON.parse(read(file));
const validate = new Ajv({strict: false}).compile(json('contracts/v2.schema.json'));
const formats = json('rounds/index.json');
const companies = json('companies/index.json');
const sources = json('sources.json');

function routes() {
  const result = [];
  for (const company of companies) {
    const profile = json('companies/' + company.id + '/profile.json');
    for (const round of profile.rounds) {
      const format = formats[round.guide];
      for (const focus of round.focuses ?? [{id: null}]) {
        const prefix = format.sources[focus.id ?? 'default'];
        const file = focus.id ? 'focuses/' + focus.id + '.md' : 'guide.md';
        const guide = read('rounds/' + round.guide + '/' + file);
        const keys = [...new Set(guide.match(/\b[A-Z]\d{2,}\b/g))]
          .filter(k => k[0] === prefix && Object.hasOwn(sources, k));
        for (const role of profile.roles.filter(r => round.roles.includes(r.id))) {
          for (const level of profile.levels.filter(l => round.levels.includes(l.id))) {
            if (format.tiers.includes(level.tier))
              result.push({ company, round, format, focus, level, role, keys, guide });
          }
        }
      }
    }
  }
  return result;
}

// Build from trusted files only. Never use pasted strings in file paths.
const installed = routes();
function inspect(state, verifiedCatalog = new Set()) {
  if (!validate(state) || state.schema !== 'practice-interview.state.v2') return 'invalid';
  if (state.pendingAvailabilityMinutes !== undefined) {
    const elapsed = millis(state.elapsedMinutes);
    const budget = millis(state.plannedMinutes);
    if (!millis(state.pendingAvailabilityMinutes) || !budget ||
        (elapsed !== null && elapsed <= budget)) return 'invalid';
  }
  const c = state.context;
  const route = installed.find(r =>
    r.company.id === c.companyId && r.company.name === state.company &&
    r.round.id === state.round && r.round.guide === c.format &&
    r.focus.id === state.focus && r.role.id === c.role &&
    r.level.id === c.levelId && r.level.label === state.level);
  if (!route) return 'invalid';
  const { format, keys } = route;
  if (state.stage !== null && !format.stages.includes(state.stage)) return 'invalid';
  if (state.pendingHelp && (!['active','paused'].includes(state.phase) ||
      state.pendingHelp.stage !== state.stage || !state.openQuestion || !state.agreedTask))
    return 'invalid';
  const ids = new Set(state.presentedQuestions?.map(q => q.questionId));
  if (state.presentedQuestions && ids.size !== state.presentedQuestions.length) return 'invalid';
  const questionSet = format.mode === 'question-set';
  if (questionSet && state.agreedTask && !ids.size) return 'invalid';
  for (const o of state.observations) {
    if (questionSet && !o.questionId) return 'invalid';
    if (!format.stages.includes(o.stage) || !format.evidenceBases.includes(o.basis) ||
        o.competencies?.some(k => !format.competencies.includes(k)) ||
        (o.questionId && !ids.has(o.questionId))) return 'invalid';
  }
  if (state.phase === 'closed') return 'closed';
  if (state.phase !== 'paused' || !state.agreedTask || !state.recovery) return 'clarify';
  for (const k of state.recovery.sourceKeys) {
    if (keys.includes(k)) continue;
    if (c.format === 'coding' && /^catalog:(?!00|99)\d{2}\.(?!00)\d{2}$/.test(k) && verifiedCatalog.has(k)) continue;
    return 'invalid';
  }
  return 'verify-source';
}

// Minute values stay portable. Use integer milliseconds at every arithmetic boundary.
const MS_PER_MINUTE = 60000;
function millis(minutes) {
  const value = Math.round(minutes * MS_PER_MINUTE);
  return Number.isFinite(minutes) && minutes >= 0 && Number.isSafeInteger(value) ? value : null;
}
const minutesFromMs = ms => ms / MS_PER_MINUTE;

// The caller supplies independent reread results, never checkpoint-supplied URLs.
// This decision alone is insufficient evidence of a real host or public source.
function restore(state, reread, confirmed = false, verifiedCatalog = new Set()) {
  const decision = inspect(state, verifiedCatalog);
  if (decision !== 'verify-source') return decision;
  const elapsed = millis(state.elapsedMinutes);
  const budget = millis(state.plannedMinutes);
  if (!budget || elapsed === null || elapsed > budget) return 'clarify-time';
  if (elapsed === budget) return 'expired';
  if (state.replacementTime === 'pending') return 'clarify-budget';
  const help = state.pendingHelp;
  if (!state.turnId || !state.helpStatus || ['clarify','redacted'].includes(state.helpStatus) ||
      (state.helpStatus === 'given') !== Boolean(help) ||
      (help && (help.turnId !== state.turnId || help.question !== state.openQuestion)))
    return 'clarify-help';
  const {sourceKeys, revision} = state.recovery;
  const results = sourceKeys.map(k => reread.get(k));
  // Task comparison is an independent reader decision, never a field in the checkpoint.
  if (results.some(x => x?.verified !== true || x.matchesTask !== true)) return 'paused';
  const current = results[0].revision ?? null;
  if (results.some(x => (x.revision ?? null) !== current)) return 'paused';
  if (current !== null && !/^[a-f0-9]{40}$/.test(current)) return 'paused';
  if (confirmed !== true && (!current || current !== revision)) return 'confirm';
  const resumed = structuredClone(state);
  resumed.recovery.revision = current;
  resumed.plannedMinutes = minutesFromMs(budget);
  resumed.elapsedMinutes = minutesFromMs(elapsed);
  resumed.phase = 'active';
  return resumed;
}

module.exports = { installed, inspect, restore, millis, minutesFromMs };
