const { test } = require('node:test');
const assert = require('node:assert/strict');
const Ajv = require('ajv/dist/2020');
const fs = require('node:fs');
const path = require('node:path');
const { interviewPages, readNote } = require('../src/interview-pages');

const root = path.resolve(__dirname, '../../skills/practice-interview/references');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const resource = file => JSON.parse(read(file));
const { routes, modes, requestOnlyModes } = resource('companies/amazon/process.json');
const profile = resource('companies/amazon/profile.json');
const formats = resource('rounds/index.json');
const revision = 'a'.repeat(40);
const pages = interviewPages(revision);
const ajv = new Ajv({ strict: false });
ajv.addSchema(resource('contracts/v2.schema.json'));
const valid = ajv.compile(resource('contracts/process.schema.json'));

test('Amazon menu offers two numbered choices and keeps grouped practice request-only', () => {
  assert.deepEqual(modes, ['interview', 'drill']);
  assert.deepEqual(requestOnlyModes, ['full']);
  assert.deepEqual([routes['sde-2'].before, ...routes['sde-2'].loop].map(s => s.id),
    ['oa', 'loop-1', 'loop-2', 'loop-3', 'loop-4']);
});

// Scripted public-reader fixtures. The conversation itself is evaluated in interview-scenarios.md.
const scripts = {
  'sde-1': [
    ['C03', 'C12', 'W01 W02 W04 W05', 'S01 S02 S03 S04'],
    ['A18', 'C02'], ['A13', 'C20'], ['A31', 'J01'],
  ],
  'sde-2': [
    ['C05', 'C06', 'D01 D02 D03', 'W01 W02 W03 W04'],
    ['A19 A09', 'C07'], ['A08 A27', 'L01'], ['A20 A31', 'G02'], ['A30 A21', 'J02'],
  ],
  'sde-3': [
    ['A10 A21', 'C08', 'G02'], ['A01 A08', 'C19'], ['A04 A12', 'L03'],
    ['A16 A32', 'G03'], ['A19 A17', 'G04'], ['A29 A30', 'J03'],
  ],
};

for (const [level, script] of Object.entries(scripts)) {
  test('Amazon ' + level + ' complete rehearsal has verified distinct tasks and valid time budgets', () => {
    const { before, loop } = routes[level];
    const stages = [before, ...loop];
    assert.equal(stages.length, script.length);
    assert.equal(before.id, level === 'sde-3' ? 'screen' : 'oa');
    assert.equal(before.minutes, { 'sde-1': 145, 'sde-2': 115, 'sde-3': 60 }[level]);
    assert.equal(before.segments[0].minutes, { 'sde-1': 35, 'sde-2': 45, 'sde-3': 30 }[level]);
    const used = new Set();
    stages.forEach(({ id, minutes, segments }, i) => {
      if (i) {
        assert.equal(id, 'loop-' + i);
        assert.equal(minutes, 55);
        assert.equal(segments[0].round, 'leadership');
      }
      assert.equal(segments.reduce((n, item) => n + item.minutes, i ? 8 : 0), minutes);
      assert.equal(segments.length, script[i].length);
      segments.forEach(({ round, minutes, focus }, j) => {
        assert.ok(minutes > 0 && focus);
        const spec = profile.rounds.find(r => r.id === round);
        assert.ok(spec.levels.includes(level));
        const guide = 'rounds/' + spec.guide + '/';
        const material = read(guide + (round === 'system-design' ? 'focuses/general.md' : 'guide.md'));
        const eligible = new Set(material.match(/\b[A-Z]\d{2}\b/g));
        for (const key of script[i][j].split(' ')) {
          assert.equal(key[0], formats[spec.guide].sources[spec.focuses?.[0].id ?? 'default']);
          assert.ok(eligible.has(key) && !used.has(key), key);
          const html = pages.get(key);
          assert.ok(html.includes('PREPREV BEGIN ' + key + ' master ' + revision + ' PART 1/1'));
          assert.ok(html.includes('PREPREV END ' + key + ' PART 1/1'));
          used.add(key);
        }
        assert.ok([...eligible].some(k => !used.has(k)), 'No replacement for ' + round);
      });
    });
  });
}

test('the 16 leadership lenses partition all 32 registered prompts', () => {
  const rows = read('rounds/leadership/guide.md').split('\n').filter(l => /\| A\d\d A\d\d \|/.test(l));
  assert.equal(rows.length, 16);
  const keys = rows.flatMap(row => row.match(/\bA\d{2}\b/g));
  assert.equal(keys.length, 32);
  assert.deepEqual(keys.sort(), Object.keys(resource('sources.json')).filter(k => /^A\d\d$/.test(k)).sort());
});

test('each private LP choice matches the learner review and its retry', () => {
  const review = readNote('Amazon Leadership Principles/03.03 - Amazon Leadership Principles - Review an Attempt.md');
  const guide = read('rounds/leadership/guide.md');
  const pairs = new Map();
  for (const [, lens, a, b] of guide.matchAll(/^\| ([^|]+) \| A(\d\d) A(\d\d) \|/gm)) {
    pairs.set(Number(a), [lens, Number(b)]);
    pairs.set(Number(b), [lens, Number(a)]);
  }
  const rows = review.split('\n').filter(line => /^\| \d+ \|/.test(line));
  assert.equal(rows.length, 32);
  for (const row of rows) {
    const [, number, link, , , retry] = row.split('|').map(cell => cell.trim());
    const lens = link.match(/^\[([^\]]+)\]/)[1].replace('Backbone;', 'Backbone,');
    assert.deepEqual(pairs.get(Number(number)), [lens, Number(retry)]);
  }
});

function checkpoint(level) {
  const { before, loop } = routes[level];
  const schedule = [before, ...loop].map(({ id, minutes, segments }) => ({
    id, minutes, segments: segments.map(({ round, minutes }) => ({ round, minutes })),
  }));
  return {
    schema: 'practice-interview.process.v1', company: 'amazon', level, region: 'India',
    route: 'university', mode: 'full', feedback: 'deferred', workspace: 'chat', language: 'Java',
    schedule, phase: 'paused', stageIndex: 0, segmentIndex: 1, elapsedMinutes: 38,
    attempts: [], storyAliases: [],
  };
}

function parked(index, key, elapsed, question) {
  return { stageIndex: 0, segmentIndex: index, state: {
    schema: 'practice-interview.state.v2', company: 'Amazon', level: 'SDE I', round: 'coding',
    context: { companyId: 'amazon', levelId: 'sde-1', role: 'software-engineer', format: 'coding' },
    focus: null, language: 'Java', plannedMinutes: 35, elapsedMinutes: elapsed, phase: 'paused',
    stage: 'testing', agreedTask: 'Check a boundary case.', changesPresented: [],
    openQuestion: question, observations: [], remaining: ['Trace one case'],
    toolStatus: 'declined', exposure: 'unknown', recovery: { sourceKeys: [key], revision },
  } };
}

test('OA transfer retains both unanswered tasks, shared time and language without future keys', () => {
  const saved = checkpoint('sde-1');
  saved.attempts = [parked(0, 'C03', 22, 'Same endpoint?'), parked(1, 'C12', 16, 'Equal ranks?')];
  const copy = JSON.parse(JSON.stringify(saved));
  assert.ok(valid(copy), ajv.errorsText(valid.errors));
  assert.equal(copy.attempts[copy.segmentIndex].state.openQuestion, 'Equal ranks?');
  copy.segmentIndex = 0;
  assert.ok(valid(copy));
  assert.equal(copy.attempts[copy.segmentIndex].state.openQuestion, 'Same endpoint?');
  const allowance = copy.schedule[0].segments.slice(0, 2).reduce((n, s) => n + s.minutes, 0);
  assert.equal(allowance - copy.attempts.reduce((n, a) => n + a.state.elapsedMinutes, 0), 32);
  assert.ok(!valid({ ...copy, nextKey: 'A01' }));
  assert.ok(!valid({ ...copy, language: undefined }));
  assert.ok(!valid({ ...copy, phase: 'closed' }));
  assert.ok(!valid({ ...copy, phase: 'break', elapsedMinutes: 0 }));
  assert.ok(!valid({ ...copy, mode: 'interview' }));
  const foreign = structuredClone(copy);
  foreign.attempts[0].state.round = 'googleyness-leadership';
  assert.ok(!valid(foreign));
  const bad = structuredClone(copy);
  bad.attempts[0].state.context.companyId = 'google';
  assert.ok(!valid(bad));
  bad.attempts = [];
  bad.schedule[0].segments[0].round = '../unknown';
  assert.ok(!valid(bad));
  const between = { ...copy, phase: 'break', stageIndex: 1, segmentIndex: 0, elapsedMinutes: 0 };
  for (const { state } of between.attempts) Object.assign(state, { phase: 'closed', openQuestion: null });
  assert.ok(valid(between), ajv.errorsText(valid.errors));
  assert.ok(!valid({ ...between, elapsedMinutes: 38 }));
  assert.ok(!valid({ ...between, segmentIndex: 1 }));
  assert.ok(valid({ ...between, phase: 'closed' }));
  assert.equal(between.language, 'Java');
});

test('work-style question set retains previously presented IDs across recovery', () => {
  const saved = checkpoint('sde-1');
  saved.segmentIndex = 2;
  saved.elapsedMinutes = 74;
  const item = parked(2, 'W01', 4, 'Which preference is closer?');
  Object.assign(item.state, {
    round: 'work-style', stage: 'choice', plannedMinutes: 15, language: null,
    agreedTask: 'Two preference pairs', remaining: ['Record choice'],
    presentedQuestions: [
      { questionId: 'q-01', task: 'Starting ambiguous work' },
      { questionId: 'q-02', task: 'Responding to interruptions' },
    ],
    recovery: { sourceKeys: ['W01', 'W02'], revision },
  });
  item.state.context.format = 'work-style';
  saved.attempts.push(item);
  const restored = JSON.parse(JSON.stringify(saved));
  assert.ok(valid(restored), ajv.errorsText(valid.errors));
  const state = restored.attempts[0].state;
  const unbound = structuredClone(restored);
  delete unbound.attempts[0].state.presentedQuestions;
  assert.ok(!valid(unbound));
  assert.deepEqual(state.presentedQuestions.map(q => q.questionId), ['q-01', 'q-02']);
  state.presentedQuestions.push(state.presentedQuestions[0]);
  assert.ok(!valid(restored));
});
