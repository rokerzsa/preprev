const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const yaml = require('js-yaml');
const Ajv = require('ajv/dist/2020');

const source = path.resolve(__dirname, '../../skills/practice-interview');
const read = (root, file) => fs.readFileSync(path.join(root, file), 'utf8').replaceAll('\r\n', '\n');
const resource = (file, root = source) => JSON.parse(read(root, 'references/' + file));
const metadata = text => yaml.load(text.split(/^---$/m)[1]);
const ajv = new Ajv({ strict: false });
const valid = ajv.compile(resource('contracts/v2.schema.json'));

function checkInstallation(root) {
  const info = metadata(read(root, 'SKILL.md'));
  assert.equal(info.name, path.basename(root));
  assert.match(info.description, /\S/);
  assert.ok(info.description.length <= 1024);
  const formats = resource('rounds/index.json', root);
  const tools = resource('tools/registry.json', root);
  const sources = resource('sources.json', root);
  assert.ok(valid(formats), ajv.errorsText(valid.errors));
  const routed = new Set();
  const combinations = new Set();
  for (const { id } of resource('companies/index.json', root)) {
    const profile = resource('companies/' + id + '/profile.json', root);
    assert.ok(valid(profile), ajv.errorsText(valid.errors));
    for (const round of profile.rounds) {
      const format = formats[round.guide];
      const base = 'references/rounds/' + round.guide;
      const guide = read(root, base + '/guide.md');
      const playbook = metadata(read(root, 'references/knowledge/companies/' + id + '/' + round.playbook + '.md'));
      assert.equal(playbook['x-interview-round'], round.id);
      assert.equal(playbook['x-interview-guide'], round.guide);
      assert.equal(round.practiceTool, format.practiceTool);
      if (round.practiceTool) assert.ok(tools[round.practiceTool]);
      for (const { id: focus } of round.focuses ?? [{ id: 'default' }]) {
        const text = focus === 'default' ? guide : read(root, base + '/focuses/' + focus + '.md');
        const keys = new Set(text.match(/\b[A-Z]\d{2}\b/g));
        assert.ok(keys.size > 0);
        for (const key of keys) {
          assert.equal(key[0], format.sources[focus]);
          assert.ok(sources[key], key);
          routed.add(key);
        }
        for (const role of round.roles) {
          assert.ok(profile.roles.some(item => item.id === role));
          for (const level of round.levels) {
            const selected = profile.levels.find(item => item.id === level);
            assert.ok(format.tiers.includes(selected.tier));
            combinations.add([id, round.id, focus, role, level].join('/'));
          }
        }
      }
    }
  }
  const expected = {
    general: ['recruiter/default', 'technical-screen/default', 'code-review/default',
      'live-debugging/default', 'product-architecture/default', 'hiring-manager/default'],
    google: ['coding/default', 'system-design/general', 'system-design/microservices',
      'system-design/platform', 'googleyness-leadership/default'],
    amazon: ['coding/default', 'low-level-design/default', 'system-design/general',
      'leadership/default', 'project/default', 'design-assessment/default',
      'work-style/default', 'work-simulation/default'],
  };
  const routes = Object.entries(expected).flatMap(([company, rounds]) =>
    rounds.flatMap(round => [1, 2, 3].map(level => company + '/' + round + '/software-engineer/sde-' + level)));
  assert.deepEqual(combinations, new Set(routes));
  assert.deepEqual(routed, new Set(Object.keys(sources).filter(key => key !== 'Catalog')));
}

// Model the folder each client reads. No client executable or checkout is installed.
for (const [agent, directory] of [
  ['Codex', '.agents/skills'], ['Claude Code', '.claude/skills'],
  ['Antigravity', '.agents/skills'], ['Cursor', '.cursor/skills'], ['Kiro', '.kiro/skills'],
]) {
  test(agent + ' package resolves all interview selections outside the repo', t => {
    const temp = fs.mkdtempDisposableSync(path.join(os.tmpdir(), 'interview workspace '));
    t.after(() => temp.remove());
    const root = path.join(temp.path, directory, 'practice-interview');
    fs.cpSync(source, root, { recursive: true, filter: file => path.basename(file) !== 'agents' });
    checkInstallation(root);
  });
}

test('bundled references resolve with exact casing and stay in the skill', () => {
  const files = new Set(fs.readdirSync(source, { recursive: true }).map(file => file.split(path.sep).join('/')));
  for (const file of files) {
    if (!file.endsWith('.md')) continue;
    for (const [, link] of read(source, file).matchAll(/\]\(([^)]+)\)/g)) {
      if (link.startsWith('https://')) continue;
      const [relative, anchor] = link.split('#');
      const target = relative ? path.posix.join(path.posix.dirname(file), relative) : file;
      assert.ok(files.has(target), file + ' links to ' + target);
      if (anchor) {
        const headings = [...read(source, target).matchAll(/^#+ (.+)$/gm)];
        assert.ok(headings.some(([, title]) => title.toLowerCase().replaceAll(' ', '-') === anchor), link);
      }
    }
  }
});

test('workspace launches respect all combinations of source, host and candidate preferences', () => {
  const registry = resource('tools/registry.json');
  assert.equal(registry['coding-editor'].url, 'https://cryptpad.fr/code/');
  assert.equal(registry['design-whiteboard'].url, 'https://excalidraw.com/');
  const rules = resource('tools/launch.json');
  const flags = ['stopped', 'paused', 'sourceVerified', 'hasTool', 'declined', 'ownWorkspace',
    'alreadyHandled', 'restoring', 'visibleOpener'];
  for (let mask = 0; mask < 2 ** flags.length; mask++) {
    const state = Object.fromEntries(flags.map((flag, i) => [flag, Boolean(mask & (1 << i))]));
    const match = rules.find(rule => Object.entries(rule.when).every(([key, value]) => state[key] === value));
    let expected;
    if (state.stopped) expected = 'close';
    else if (state.paused || !state.sourceVerified) expected = 'wait';
    else if (!state.hasTool || state.declined || state.ownWorkspace || state.restoring) expected = 'skip';
    else if (state.alreadyHandled) expected = 'reuse';
    else expected = state.visibleOpener ? 'open' : 'offer-link';
    assert.equal(match?.action, expected, JSON.stringify(state));
  }
});

test('general screens preserve their open question and have a distinct replacement prompt', () => {
  const profile = resource('companies/general/profile.json');
  const formats = resource('rounds/index.json');
  const sources = resource('sources.json');
  const pins = require('../src/interview-prompts.json');
  for (const round of profile.rounds) {
    const format = formats[round.guide];
    const keys = Object.keys(sources).filter(key => key.startsWith(format.sources.default));
    assert.equal(keys.length, 2);
    assert.notEqual(pins[keys[0]], pins[keys[1]]);
    const checkpoint = {
      schema: 'practice-interview.state.v2', company: 'General practice', level: 'SDE II',
      round: round.id, focus: null, language: 'Java', plannedMinutes: format.defaultMinutes,
      context: { companyId: 'general', levelId: 'sde-2', role: 'software-engineer', format: round.guide },
      phase: 'paused', elapsedMinutes: 2, stage: format.stages[0],
      agreedTask: round.summary, openQuestion: 'What observation would change your answer?',
      observations: [], changesPresented: [], remaining: ['Check one decision'],
      toolStatus: 'declined', exposure: 'unknown', recovery: { sourceKeys: [keys[0]], revision: null },
    };
    const restored = JSON.parse(JSON.stringify(checkpoint));
    assert.ok(valid(restored), ajv.errorsText(valid.errors));
    assert.deepEqual(restored, checkpoint);
    assert.ok(!valid({ ...restored, openQuestion: null }));
  }
});

test('a paused checkpoint survives JSON transfer and rejects malformed recovery data', () => {
  const saved = {
    schema: 'practice-interview.state.v2', company: 'Google', level: 'SDE 2', round: 'coding',
    context: { companyId: 'google', levelId: 'sde-2', role: 'software-engineer', format: 'coding' },
    focus: null, language: 'Java', plannedMinutes: 30, elapsedMinutes: null, phase: 'paused',
    stage: 'testing', agreedTask: 'Find the first eligible entry.', changesPresented: [],
    openQuestion: 'How do you handle an empty list?', observations: [], remaining: ['Test a boundary'],
    toolStatus: 'declined', exposure: 'unknown', recovery: { sourceKeys: ['C01'], revision: null },
  };
  const restored = JSON.parse(JSON.stringify(saved));
  assert.ok(valid(restored), ajv.errorsText(valid.errors));
  assert.deepEqual(restored, saved);
  const check = changes => valid({ ...restored, ...changes });
  assert.ok(check({ recovery: { sourceKeys: ['catalog:01.01'], revision: 'a'.repeat(40) } }));
  assert.ok(!check({ phase: 'ready' }));
  assert.ok(!check({ phase: 'closed' }));
  assert.ok(!check({ openQuestion: null }));
  assert.ok(!check({ recovery: { sourceKeys: ['https://example.invalid/'], revision: null } }));
  assert.ok(!check({ recovery: { sourceKeys: ['C01'], revision: '../master' } }));
  assert.ok(!check({ recovery: { sourceKeys: ['C01', 'C01'], revision: null } }));
  assert.ok(!check({ schema: 'practice-interview.state.v99' }));
});

test('example handoff conforms to the portable contract', () => {
  const example = read(source, 'references/core/handoff.md').match(/json\n(\{[\s\S]*?\n\})\n/)[1];
  assert.ok(valid(JSON.parse(example)), ajv.errorsText(valid.errors));
});
