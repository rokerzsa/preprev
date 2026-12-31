// Run from the repository root with Node 24 after installing website dependencies.
const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const assert = require('node:assert/strict');
const site = '../website/src/';
const {vaultRoot} = require(site + 'remark/public-notes');
const {createProcessor} = require('../website/node_modules/@mdx-js/mdx');
const {toString: plain} = require('../website/node_modules/mdast-util-to-string');
const parser = createProcessor({
  format: 'md',
  remarkPlugins: [require('../website/node_modules/remark-gfm').default],
});
const registry = 'maintenance/library-ids.jsonl';
const read = (file) =>
  fs
    .readFileSync(file, 'utf8')
    .replace(/^\uFEFF/, '')
    .replaceAll('\r\n', '\n');
const git = (...args) => execFileSync('git', args, {encoding: 'utf8', maxBuffer: 128 * 1024 * 1024});
const codes = {design: 'SD', questions: 'SDE'};
const courses = new Map(
  require(site + 'courses.json').map(({directory, key}) => [directory, codes[key] || key.toUpperCase()]),
);
courses.set('.obsidian', 'VAULT');
assert.equal(new Set(courses.values()).size, courses.size, 'Duplicate course namespace');

// Permanent case numbers are keyed by existing study identities, never by rank.
const cases = {
  'seat-reservation': '001',
  'url-redirection': '002',
  notifications: '003',
  'file-sync': '004',
  'undoable-editor': '005',
  'search-reindexing': '006',
  'real-time-feed': '007',
  'active-active': '008',
  chat: '009',
  'video-streaming': '010',
  'ride-matching': '011',
  crawler: '012',
  'small-team-chat': '013',
  'payments-lifecycle': '014',
  'global-rate-limiter': '015',
};
function catalog() {
  const byPath = new Map();
  function add(p, aliases, anchor, title) {
    const file = p + '.md';
    if (!byPath.has(file)) byPath.set(file, []);
    byPath.get(file).push({aliases, anchor, title});
  }
  const names = fs
    .readdirSync('website/src')
    .filter((f) => f.endsWith('Topics.js'))
    .sort();
  const chapters = names.flatMap((name) =>
    Object.entries(require(site + name))
      .filter(([name]) => name.endsWith('Chapters'))
      .flatMap(([, rows]) => rows),
  );
  chapters.push(...require(site + 'sales-progress-plugin')().loadContent().chapters);
  for (const {topics} of chapters)
    for (const t of topics) {
      const ids = t.criteria.map((c) => c.id);
      const key = ids[0].split(':')[2];
      const pair =
        t.reviewId && ids[0].startsWith('topic:design:') && Object.hasOwn(cases, key)
          ? 'SD-CS-' + cases[key]
          : null;
      add(t.docId, pair ? [...ids, pair, pair + '-P'] : ids, t.anchor, t.title);
      if (t.reviewId) add(t.reviewId, [...ids.map((id) => 'worked:' + id), ...(pair ? [pair + '-W'] : [])]);
    }
  for (const {problems} of require(site + 'problem-progress-plugin')().loadContent().chapters) {
    for (const {id, legacyNumber, docId} of problems) {
      add(
        docId,
        [id, legacyNumber]
          .filter(Boolean)
          .flatMap((key) =>
            ['', ' attempt', ' review'].map((s) => 'problem:dsa:' + key + s.replace(' ', ':')),
          ),
      );
    }
  }
  return byPath;
}

const progress = (key) => ['attempt', 'review'].map((k) => key + ':' + k);
function extract(file, source) {
  // Keep physical source lines for references, but ignore YAML front matter.
  source = source.replace(/^---\n[\s\S]*?\n---(?=\n|$)/, (s) => s.replace(/[^\n]/g, ''));
  const rows = [];
  const lines = source.split('\n');
  const sde = file.startsWith('SDE II Interview Questions and Answers/');
  const number = /^(\d{2}) - /.exec(path.basename(file))?.[1];
  const heading = [];
  function visit(node, parent) {
    const line = node.position?.start.line;
    const aliases = [];
    let kind, label;
    if (node.type === 'heading') {
      kind = 'h' + node.depth;
      label = plain(node);
      heading.length = node.depth - 1;
      heading.push(label);
      if (sde && node.depth === 2) {
        if (/^[A-Z][A-Z0-9]+-\d{3}$/.test(label))
          aliases.push(label, ...progress('interview-question:' + label.toLowerCase()));
        const turn = /^Turn (\d+) · /.exec(label);
        const question = /^(\d+) · /.exec(label);
        if (number && file.includes('/09 Cross-Domain Grilling/') && turn)
          aliases.push(...progress('interview-question:connected-' + number + '-' + turn[1]));
        if (number && file.includes('/08 HR and Managerial Rounds/') && question)
          aliases.push(...progress('interview-question:conversation-' + number + '-' + question[1]));
        if (number && file.includes('/10 Preparation Templates/') && label === 'Try the worksheet')
          aliases.push(...progress('interview-question:worksheet-' + number));
      }
    } else if (node.type === 'paragraph' && parent.type === 'root' && node.children[0]?.type === 'strong') {
      // Some older lessons use a bold lead instead of a subheading.
      kind = 'lead';
      label = plain(node.children[0]);
    } else if (node.type === 'tableRow' && parent.children[0] !== node) {
      kind = 'row';
      label = plain(node.children[0]) || plain(node);
      if (
        file.includes('/00.07 - Design Pattern and System Design - SDE System Design Revision Index.') &&
        /^\d\d\.\d\d /.test(label)
      )
        aliases.push('SD:' + label.slice(0, 5));
      if (file.includes('/03.03 - Amazon Leadership Principles - Review an Attempt.') && /^\d+$/.test(label))
        aliases.push('leadership-review-' + label);
    } else if (node.type === 'listItem' && node.children[0]?.type === 'paragraph') {
      kind = 'item';
      label = plain(node.children[0]);
      if (
        file.includes('/00.01 - AI Engineering - Topic directory.') &&
        node.children[0].children[0]?.type === 'link' &&
        /^[1-8]\.\d\d · /.test(label)
      )
        aliases.push('AI:' + label.slice(0, 4), 'ai-directory:' + label.slice(0, 4) + ':review');
      if (
        file.includes('/03.02 - Amazon Leadership Principles - Mixed Question Practice.') &&
        parent.ordered
      ) {
        const n = /^\s*(\d+)\./.exec(lines[line - 1])?.[1];
        if (n) aliases.push(...progress('leadership-question:' + n));
      }
    }
    if (kind) {
      const text = label.replace(/\s+/g, ' ').trim();
      const context = heading.slice(0, kind.startsWith('h') ? -1 : undefined).join(' / ');
      rows.push({
        kind,
        line,
        label: text,
        context:
          kind === 'row'
            ? context + JSON.stringify(node.children.map((c) => plain(c)))
            : kind === 'lead'
              ? context + plain(node)
              : context,
        aliases,
      });
    }
    for (const child of node.children || []) visit(child, node);
  }
  // Escape wiki display separators before parsing GFM cells.
  visit(parser.parse(source.replace(/\[\[[^\]\n]+\]\]/g, (s) => s.replace(/(?<!\\)\|/g, '\\|'))));
  return rows;
}

function scan() {
  const topics = catalog();
  const files = git('ls-files', '--cached', '--others', '--exclude-standard', '-z', '--', 'Revision Library/')
    .split('\0')
    .filter(Boolean)
    .map((p) => p.slice('Revision Library/'.length))
    .sort();
  const result = [];
  for (const file of files) {
    const code = courses.get(file.split('/')[0]);
    assert(code && /^[A-Z][A-Z0-9]*$/.test(code), 'Register course in courses.json: ' + file);
    const aliases = [];
    assert(fs.lstatSync(path.join(vaultRoot, file)).isFile(), 'Missing file: ' + file);
    const rows = /\.mdx?$/i.test(file) ? extract(file, read(path.join(vaultRoot, file))) : [];
    for (const item of topics.get(file) || []) {
      if (item.anchor)
        rows.push({
          kind: 'progress',
          label: item.title,
          aliases: item.aliases,
          context: item.anchor,
          line: 1,
        });
      else aliases.push(...item.aliases);
    }
    topics.delete(file);
    if (file.includes('/Incident Simulations/') && /^0[1-8] - /.test(path.basename(file)))
      aliases.push(...progress('interview-question:incident-' + path.basename(file).slice(0, 2)));
    result.push({file, code, aliases, rows});
  }
  assert(!topics.size, 'Orphan catalog: ' + [...topics.keys()].slice(0, 3));
  return result;
}

const {createHash} = require('node:crypto');
const hash = (s) => createHash('sha256').update(s).digest('hex').slice(0, 16);
function locations(rows) {
  const keys = new Map(),
    counts = new Map();
  for (const row of rows) {
    const text = row.label || '(empty)';
    const short = text.length > 88 ? text.slice(0, 72) + '… ' + hash(text) : text;
    const key = row.kind + ':' + short;
    if (!keys.has(key)) keys.set(key, []);
    keys.get(key).push(row);
    row.key = short;
  }
  for (const group of keys.values())
    if (group.length > 1) {
      for (const row of group) {
        row.key += ' @' + hash(row.context);
        const key = row.kind + ':' + row.key;
        const n = (counts.get(key) || 0) + 1;
        counts.set(key, n);
        if (n > 1) row.key += ' #' + n;
      }
    }
  return rows;
}

// Each line is a permanent allocation or an explicit amendment to a previous allocation.
const referenceId = /^[A-Z][A-Z0-9]*-[FT]-\d{6}$/;
function ledger(text) {
  const records = new Map(),
    names = new Map(),
    counters = new Map();
  for (const line of text.trimEnd().split('\n').filter(Boolean)) {
    const record = JSON.parse(line);
    assert(Array.isArray(record) && [5, 6].includes(record.length), 'Malformed registry row');
    const [id, parent, kind, key, aliases, previous] = record;
    assert(Array.isArray(aliases) && aliases.every((a) => typeof a === 'string' && a.length), id);
    assert(
      typeof key === 'string' && key.length && /^(file|retired|h[1-6]|row|item|lead|progress)$/.test(kind),
      id,
    );
    const old = records.get(id);
    assert(
      kind === 'retired' || (kind === 'file' ? parent === null : records.get(parent)?.kind === 'file'),
      'Bad parent for ' + id,
    );
    assert(typeof id === 'string' && referenceId.test(id), 'Invalid reference ID');
    const prefix = id.slice(0, -6);
    assert(!aliases.some((a) => referenceId.test(a.toUpperCase())), 'Reserved alias: ' + id);
    if (old) {
      assert(
        old.kind !== 'retired' && previous === hash(JSON.stringify(old)),
        'Duplicate or invalid amendment: ' + id,
      );
      assert(
        old.aliases.every((a) => aliases.includes(a)),
        'Lost alias: ' + id,
      );
    } else {
      assert(
        record.length === 5 &&
          kind !== 'retired' &&
          !names.has(id) &&
          Number(id.slice(-6)) === (counters.get(prefix) || 0) + 1,
        'Invalid allocation: ' + id,
      );
      counters.set(prefix, Number(id.slice(-6)));
    }
    assert(kind === 'retired' || (kind === 'file') === prefix.endsWith('-F-'), id);
    assert(new Set(aliases).size === aliases.length, id);
    for (const name of [id, ...aliases]) {
      assert(name && (!names.has(name) || names.get(name) === id), 'Duplicate alias: ' + name);
      names.set(name, id);
    }
    records.set(id, {id, parent, kind, key, aliases, amended: Boolean(previous)});
  }
  return {records, names, counters};
}
function reconcile(files, text, moves = {}) {
  const {records, counters} = ledger(text);
  const destinations = new Set();
  const index = new Map(),
    used = new Set(),
    additions = [],
    active = [];
  const target = (p, k, s) => JSON.stringify([p, k, s]);
  const explicit = new Map();
  assert(moves && typeof moves === 'object' && !Array.isArray(moves), 'Invalid moves file');
  for (const [id, dest] of Object.entries(moves)) {
    assert(records.has(id) && records.get(id).kind !== 'retired', 'Unknown ID: ' + id);
    if (dest !== null) {
      assert(!explicit.has(dest), 'Conflicting move: ' + dest);
      explicit.set(dest, id);
    }
  }
  for (const r of records.values()) {
    if (r.kind === 'retired' || Object.hasOwn(moves, r.id)) continue;
    const k = target(r.parent, r.kind, r.key);
    assert(!index.has(k), 'Duplicate destination: ' + k);
    index.set(k, r);
  }
  function bind(file, parent, kind, key, aliases, where, label) {
    assert(!destinations.has(where), 'Ambiguous source location: ' + where);
    destinations.add(where);
    const mapped = explicit.get(where);
    const old = mapped ? records.get(mapped) : index.get(target(parent, kind, key));
    const prefix = (parent ? parent.split('-')[0] : file.code) + (parent ? '-T-' : '-F-');
    let id = old?.id;
    if (!old) {
      const n = (counters.get(prefix) || 0) + 1;
      counters.set(prefix, n);
      id = prefix + String(n).padStart(6, '0');
      additions.push([id, parent, kind, key, aliases]);
    } else {
      assert(!used.has(id), 'Repeated ID: ' + id);
      assert(
        (mapped || id.startsWith(prefix) || old.amended) && Boolean(parent) === Boolean(old.parent),
        'Wrong namespace: ' + where,
      );
      if (mapped) {
        assert(
          old.aliases.every((a) => aliases.includes(a)),
          'Preserve existing aliases for ' + id,
        );
        assert(!index.has(target(parent, kind, key)), 'Occupied destination: ' + where);
        additions.push([
          id,
          parent,
          kind,
          key,
          [...new Set([...old.aliases, ...aliases])],
          hash(JSON.stringify(old)),
        ]);
      } else
        assert(
          aliases.every((a) => old.aliases.includes(a)) && old.aliases.length === aliases.length,
          'Changed aliases for ' + id + ' at ' + where,
        );
    }
    used.add(id);
    active.push({id, where, label, aliases});
    return id;
  }
  for (const f of files) {
    const parent = bind(f, null, 'file', f.file, f.aliases, f.file, f.file);
    for (const t of locations(f.rows)) {
      const where = f.file + ':' + (t.kind === 'progress' ? t.context : t.line) + ':' + t.kind;
      bind(f, parent, t.kind, t.key, t.aliases, where, t.label);
    }
  }
  const missing = [];
  for (const r of records.values())
    if (r.kind !== 'retired' && !used.has(r.id)) {
      if (moves[r.id] === null)
        additions.push([r.id, r.parent, 'retired', r.key, r.aliases, hash(JSON.stringify(r))]);
      else missing.push(r.id + ' ' + r.key);
    }
  if (missing.length) {
    const proposed = active.filter((x) => !records.has(x.id));
    throw Error(
      'Missing or moved IDs. Supply explicit moves or retirements:\n' +
        missing.slice(0, 20).join('\n') +
        '\nNew destinations:\n' +
        proposed
          .slice(0, 20)
          .map((x) => x.where + ' ' + x.label.slice(0, 60))
          .join('\n'),
    );
  }
  const delta = additions.map((row) => JSON.stringify(row) + '\n').join('');
  if (delta) ledger(text + delta);
  return {active, delta};
}
module.exports = {extract, scan, ledger, reconcile, locations};

function verifyHistory(text, base) {
  assert(text.startsWith(base), 'Registry history changed. Append allocations and amendments only.');
}
function main([command = 'check', arg]) {
  process.chdir(path.resolve(__dirname, '..'));
  const text = fs.existsSync(registry) ? read(registry) : '';
  assert(!text || text.endsWith('\n'), 'Missing final newline');
  const {records, names} = ledger(text);
  if (command === 'find' || command === 'search' || command === 'list') {
    assert(arg, 'Pass a reference or search phrase');
    const entry = records.get(names.get(arg));
    const ids =
      command === 'find'
        ? [entry?.id]
        : command === 'list'
          ? [...records.values()]
              .filter((r) => entry && r.kind !== 'retired' && r.parent === (entry.parent || entry.id))
              .map((r) => r.id)
          : [...records.values()]
              .filter(
                (r) =>
                  r.kind !== 'retired' &&
                  [r.key, ...r.aliases].some((s) => s.toLowerCase().includes(arg.toLowerCase())),
              )
              .map((r) => r.id);
    assert(ids.length && ids[0], 'Unknown reference: ' + arg);
    const cache = new Map();
    const output = [];
    for (const id of ids) {
      const r = records.get(id);
      if (r.kind === 'retired') {
        console.log(id, 'retired');
        continue;
      }
      const file = r.parent ? records.get(r.parent).key : r.key;
      assert(fs.existsSync(path.join(vaultRoot, file)), 'Stale file reference: ' + id);
      let loc = file,
        label = r.parent ? r.key : '';
      if (r.parent && r.kind !== 'progress') {
        if (!cache.has(file)) cache.set(file, locations(extract(file, read(path.join(vaultRoot, file)))));
        const row = cache.get(file).find((t) => t.kind === r.kind && t.key === r.key);
        assert(row, 'Stale reference: ' + id);
        loc += ':' + row.line;
        label = row.label;
      }
      output.push({id, loc, label, aliases: r.aliases, line: Number(loc.slice(file.length + 1)) || Infinity});
    }
    if (command === 'list') output.sort((a, b) => a.line - b.line);
    for (const {id, loc, label, aliases} of output) console.log(id, 'Revision Library/' + loc, label, ...aliases);
    return;
  }
  assert(['check', 'update', 'browse'].includes(command), 'Use check, update, find, list, browse or search');
  const base = process.env.LIBRARY_BASE || 'HEAD';
  if (!/^0+$/.test(base)) {
    assert(base === 'HEAD' || /^[a-f0-9]{40}$/.test(base), 'Invalid base revision');
    if (git('ls-tree', '--name-only', base, '--', registry).trim()) {
      verifyHistory(text, git('show', base + ':' + registry).replaceAll('\r\n', '\n'));
    }
  }
  const files = scan();
  const moves = arg && command === 'update' ? JSON.parse(read(arg)) : {};
  const {delta, active} = reconcile(files, text, moves);
  if (delta && command !== 'update')
    throw Error('Unregistered content. Run node maintenance/library-ids.cjs update\n' + delta.slice(0, 400));
  const aliases = new Set(active.flatMap((x) => x.aliases));
  for (const {id} of require('./ai-engineering-coverage.json')) assert(aliases.has('AI:' + id), id);
  assert([...aliases].filter((a) => /^[A-Z][A-Z0-9]+-\d{3}$/.test(a)).length >= 1300, 'Missing question IDs');
  if (delta) fs.appendFileSync(registry, delta);
  if (command === 'browse') require('./library-browser.cjs')(active);
  console.log(
    files.length,
    'files,',
    active.length - files.length,
    'topic and structural references,',
    aliases.size,
    'aliases',
  );
}
module.exports.verifyHistory = verifyHistory;
if (require.main === module) main(process.argv.slice(2));
