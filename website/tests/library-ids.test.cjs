const {test} = require('node:test');
const assert = require('node:assert/strict');
const {extract, ledger, reconcile, verifyHistory} = require('../../maintenance/library-ids.cjs');

function file(name = 'Example.md', content = '## A\n## B', aliases = []) {
  return {file: name, code: 'DEMO', aliases, rows: extract(name, content)};
}
const initial = reconcile([file()], '').delta;
test('Markdown positions exclude metadata, fences and table headers', () => {
  const rows = extract(
    'Example.md',
    '---\ntitle: Ignore\n---\n# Title\n~~~java\n## Fake\n~~~\n- Question\n\n| Title | Value |\n| --- | --- |\n| [[A|B]] | 42 |\n> ### Nested',
  );
  assert.deepEqual(
    rows.map((r) => [r.line, r.kind]),
    [
      [4, 'h1'],
      [8, 'item'],
      [12, 'row'],
      [13, 'h3'],
    ],
  );
});
test('Insertion and order leave prior file and topic IDs unchanged', () => {
  const f = file('Example.md', '## C\n## B\n## A');
  const {active, delta} = reconcile([file('Before.md', ''), f], initial);
  assert.deepEqual(
    active.map((x) => x.id),
    ['DEMO-F-000002', 'DEMO-F-000001', 'DEMO-T-000003', 'DEMO-T-000002', 'DEMO-T-000001'],
  );
  assert.equal(reconcile([f, file('Before.md', '')], initial + delta).delta, '');
});
test('File move and heading rename require explicit decisions and replay cleanly', () => {
  const f = file('Moved.md', '## New\n## B');
  assert.throws(() => reconcile([f], initial), /Missing or moved/);
  const {delta} = reconcile([f], initial, {'DEMO-F-000001': 'Moved.md', 'DEMO-T-000001': 'Moved.md:1:h2'});
  const revised = reconcile([f], initial + delta);
  assert.equal(revised.delta, '');
  assert.equal(revised.active[1].id, 'DEMO-T-000001');
  assert.throws(() => verifyHistory(delta, initial), /history/);
});
test('Retired IDs stay reserved, even if the title returns', () => {
  const {delta} = reconcile([file('Example.md', '## B')], initial, {'DEMO-T-000001': null});
  assert.equal(reconcile([file()], initial + delta).active[1].id, 'DEMO-T-000003');
  assert.throws(() => reconcile([file()], initial + delta, {'DEMO-T-000001': 'Example.md:1:h2'}));
});
test('Reject duplicate records, ambiguous aliases, silent alias loss and invalid mappings', () => {
  assert.throws(() => ledger(initial + initial), /Duplicate/);
  const a = file('A.md', '', ['original']);
  const b = file('B.md', '', ['original']);
  assert.throws(() => reconcile([a, b], ''), /Duplicate alias/);
  assert.throws(() => reconcile([file('A.md', '')], reconcile([a], '').delta), /aliases/);
  assert.throws(() => reconcile([file()], initial, {'DEMO-T-000001': 'Example.md:2:h2'}), /Occupied/);
});
test('Identical headings in different sections remain distinct when sections reorder', () => {
  const a = '## Left\n### Practice\n',
    b = '## Right\n### Practice\n';
  const first = reconcile([file('Test.md', a + b)], '');
  const next = reconcile([file('Test.md', b + a)], first.delta);
  assert.equal(next.delta, '');
  assert.equal(first.active[2].id, next.active[4].id);
});

test('Preserve existing names on amendments and prevent collisions with retired aliases', () => {
  const original = reconcile([file('A.md', '', ['original'])], '').delta;
  assert.throws(() => reconcile([file('B.md', '')], original, {'DEMO-F-000001': 'B.md'}), /Preserve/);
  const retired = reconcile([], original, {'DEMO-F-000001': null}).delta;
  assert.throws(() => reconcile([file('B.md', '', ['original'])], original + retired), /Duplicate alias/);
});
test('Preserve all individual references through a course move', () => {
  const f = {...file('Other/Moved.md'), code: 'OTHER'};
  const {delta} = reconcile([f], initial, {'DEMO-F-000001': f.file});
  assert.equal(reconcile([f], initial + delta).delta, '');
});
test('Heading, table and bold topics do not share identity or reuse an example ID', () => {
  const source =
    '## Payments\n\n**Payments** details\n\n| Name | Other |\n| --- | --- |\n| Payments | more |\n\n~~~text\n## JAVA-001\n~~~';
  const rows = extract('SDE II Interview Questions and Answers/Bank.md', source);
  assert.deepEqual(
    rows.map((r) => r.kind),
    ['h2', 'lead', 'row'],
  );
  assert.deepEqual(
    rows.flatMap((r) => r.aliases),
    [],
  );
});
test('A retirement or amendment cannot allocate a fresh ID', () => {
  const id = 'DEMO-F-000001';
  assert.throws(() => ledger(JSON.stringify([id, null, 'retired', 'A.md', []])), /Invalid allocation/);
  assert.throws(() => ledger(JSON.stringify([id, null, 'file', 'A.md', [], null])), /Invalid allocation/);
});

test('Aliases cannot reserve future permanent IDs', () => {
  for (const alias of ['DEMO-T-000123', 'demo-f-000456']) {
    assert.throws(() => reconcile([file('A.md', '', [alias])], ''), /Reserved alias/);
  }
});

test('Published aliases resolve to the expected records in the central registry', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const {names, records} = ledger(fs.readFileSync(path.resolve(__dirname, '../../maintenance/library-ids.jsonl'), 'utf8'));
  assert.equal(names.get('SD-CS-014-W'), 'SD-F-000100');
  assert.equal(names.get('SD-CS-014-P'), names.get('SD-CS-014'));
  assert.notEqual(names.get('SD-CS-014-P'), names.get('SD-CS-014-W'));
  assert.equal(records.get(names.get('HLD-023')).kind, 'h2');
  assert.equal(names.get('AI:1.01'), names.get('ai-directory:1.01:review'));
  assert.equal(records.get(names.get('SD:01.01')).kind, 'row');
  assert.equal(names.get('problem:dsa:01.01'), names.get('problem:dsa:largest-and-smallest-array-values'));
});
