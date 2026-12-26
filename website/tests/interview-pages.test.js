const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { buildRevision, coldDirectory, extractPrompt, interviewPages, readNote, renderPages, verifyExports } = require('../src/interview-pages');
const sources = require('../../skills/practice-interview/references/sources.json');

const revision = 'a'.repeat(40);
const index = readNote(sources.Catalog);
const directory = coldDirectory(index);
const pages = interviewPages(revision);

test('production exports require a trusted full revision, even outside Pages CI', () => {
  const env = {GITHUB_REPOSITORY:'rokerzsa/preprev', GITHUB_REF:'refs/heads/master', GITHUB_SHA:revision};
  assert.equal(buildRevision(env), revision);
  assert.equal(buildRevision({}, revision), revision);
  assert.equal(buildRevision({}), 'preview');
  assert.throws(() => buildRevision(env, 'b'.repeat(40)), /differs/);
  for (const sha of [undefined, '', 'preview', revision.slice(1), revision.toUpperCase()]) {
    assert.throws(() => buildRevision({...env, GITHUB_SHA:sha}), /full production commit/);
  }
});

test('disk verification rejects stale prompts, mismatched parts and leftover continuations', t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'interview-export-'));
  t.after(() => fs.rmSync(dir, {recursive:true, force:true}));
  const sample = new Map([['U01', pages.get('U01')], ...renderPages('G01', 'x'.repeat(12000), revision)]);
  const write = (key, html) => fs.writeFileSync(path.join(dir, key + '.html'), html);
  for (const [key, html] of sample) write(key, html);
  verifyExports(dir, sample);
  for (const [key, before, after] of [
    ['U01', revision, 'preview'], ['U01', revision, 'b'.repeat(40)],
    ['U01', 'PART 1/1', 'PART 2/2'], ['U01', 'END U01', 'END U02'],
    ['G01-p2', revision, 'c'.repeat(40)], ['G01-p2', 'PART 2/3', 'PART 1/3']
  ]) {
    write(key, sample.get(key).replace(before, after));
    assert.throws(() => verifyExports(dir, sample), /mismatched interview export/);
    write(key, sample.get(key));
  }
  write('G01-p4', sample.get('G01-p3'));
  assert.throws(() => verifyExports(dir, sample), /Unexpected interview export/);
  fs.unlinkSync(path.join(dir, 'G01-p4.html'));
  fs.unlinkSync(path.join(dir, 'G01-p2.html'));
  assert.throws(() => verifyExports(dir, sample), /Missing.*G01-p2/);
});

// Model a reader that can see only the first 8,000 characters of each response.
// Compute each request from the original key and check both boundaries.
function readExport(key, responses = pages) {
  let total;
  let text = '';
  for (let i = 1; i <= (total ?? 1); i++) {
    const file = i === 1 ? key : key + '-p' + i;
    const html = responses.get(file)?.slice(0, 8000);
    assert.ok(html, 'Missing ' + file);
    const match = /<p>PREPREV BEGIN ([\w.-]+) master ([a-f0-9]{40}) PART ([1-9]\d*)\/([1-9]\d*)<\/p>\n<pre [^>]+>([\s\S]+?)<\/pre>\n<p>PREPREV END \1 PART \3\/\4<\/p>/.exec(html);
    assert.ok(match, 'Incomplete markers for ' + file);
    const [, actualKey, commit, part, count, body] = match;
    total ??= Number(count);
    assert.equal(actualKey, key);
    assert.equal(commit, revision);
    assert.equal(Number(part), i);
    assert.equal(Number(count), total);
    text += body.replaceAll('&lt;', '<').replaceAll('&gt;', '>').replaceAll('&amp;', '&');
  }
  return text;
}

test('the cold directory excludes the same numbers in other sections', () => {
  assert.ok(directory.size >= 167);
  assert.equal(directory.get('03.04'), '03.04 - Find the Missing and Repeated Numbers');
  const other = '- **03.04** · [[03.04 - A different task|Other]]';
  assert.deepEqual(coldDirectory([other, index, other].join('\n')), directory);
  const aliases = new Map(Object.entries(sources).filter(([key]) => /^C\d/.test(key))
    .map(([key, file]) => [file.split('/').at(-1).slice(0, -3), key]));
  const topics = readExport('catalog').split('\n');
  assert.ok(topics.includes('catalog-03 | Hashing, duplicates, and missing values'));
  const listing = new Map();
  for (const topic of topics) {
    assert.match(topic, /^catalog-(?!00|99)\d{2} \| [^|]+$/);
    const [key] = topic.split(' | ');
    for (const row of readExport(key).split('\n')) {
      const number = row.slice(0, 5);
      assert.equal(number.slice(0, 2), key.slice(-2));
      assert.ok(!listing.has(number), 'Repeated row ' + number);
      listing.set(number, row);
    }
  }
  assert.equal(listing.size, directory.size);
  for (const [number, name] of directory) {
    const key = aliases.get(name);
    assert.equal(listing.get(number), key ? name + ' | ' + key : name);
    assert.ok(readExport(key || number));
    if (key) assert.ok(!pages.has(number));
  }
  assert.equal(aliases.size, 23);
  const tasks = [...pages.keys()].filter(key => !key.startsWith('catalog') && !key.includes('-p'));
  const otherRounds = Object.keys(sources).filter(key => key !== 'Catalog' && !key.startsWith('C'));
  assert.equal(tasks.length, directory.size + otherRounds.length);
});

test('incomplete, ambiguous and non-local catalog entries cannot become exercise URLs', () => {
  const row = '- **01.01** · [[01.01 - Example|Example]]';
  const start = '## Cold attempt directory\n\n';
  const end = '\n\n## Interview practice flow';
  assert.throws(() => coldDirectory(start + row), /Truncated/);
  for (const bad of [row, row.replace('Example', '../Secret'), row.replace('Example', 'x%2Fy'),
    row.replace('Example', 'https://example.org/'), row.replace('**01.01**', '**02.03**'),
    row.replaceAll('01.01', '99.01'), row.replaceAll('01.01', '01.00')]) {
    assert.throws(() => coldDirectory(start + row + '\n' + bad + end), /Unsafe or ambiguous/);
  }
  assert.throws(() => readNote('Interview Preparation/../README.md'));
  assert.throws(() => readNote('Interview Preparation/02.02 - Interview Preparation - Coding Mock Facilitator Guide.md'));
});

test('each bounded HTML response carries the matching identity and no answer sections', () => {
  for (const [file, html] of pages) {
    const [key, part] = file.split('-p');
    assert.match(key, /^(?:[BCGMPALJWSDRTVUFH]\d{2}|\d{2}\.\d{2}|catalog(?:-\d{2})?)$/);
    assert.ok(Buffer.byteLength(html) <= 6000, file);
    assert.ok(html.includes('PREPREV BEGIN ' + key + ' master ' + revision + ' PART ' + (part ?? 1) + '/'));
    assert.ok(html.includes('PREPREV END ' + key + ' PART ' + (part ?? 1) + '/'));
    assert.doesNotMatch(html, /<script|<a |href=|github\.com|\.md\b|Try first|\[!|~~~java|^## /im);
    assert.ok(html.indexOf('PREPREV END') > html.indexOf('</pre>'));
    assert.ok(html.includes('content="noindex"'));
  }
  for (const key of Object.keys(sources).filter(key => key !== 'Catalog')) assert.ok(readExport(key));
  assert.match(pages.get('C01'), /Integer.MAX_VALUE/);
  assert.match(pages.get('G01'), /can only be confirmed/);
  assert.match(pages.get('M01'), /payment/i);
  assert.match(pages.get('P03'), /processes/);
  assert.match(pages.get('B01'), /Disagreement/);
  assert.ok(pages.get('B01').includes('Failure recovery'));
  assert.doesNotMatch(pages.get('B01'), /Fictional example|Copyable story template/);
});

test('long prompts round-trip across escaped UTF-8 pages without leaking the solution', () => {
  const text = 'First line.\n' + '😊<&> compare values\n'.repeat(450) + '🔎'.repeat(1700) + '\nLast constraint.';
  const note = '## Contract\n' + text + '\n## Try first\nSecret hint';
  const parts = renderPages('C01', extractPrompt('C01', note), revision);
  assert.ok(parts.size >= 3);
  assert.equal(readExport('C01', parts), text);
  assert.deepEqual([...parts.keys()], [...renderPages('C01', text, 'preview').keys()]);
  for (const html of parts.values()) {
    assert.ok(Buffer.byteLength(html) <= 6000);
    assert.doesNotMatch(html, /Secret hint|�|<&>/);
  }
});

test('a growing catalog keeps each lookup row on one page', () => {
  const rows = Array.from({ length: 98 }, (_, i) =>
    '03.' + String(i + 1).padStart(2, '0') + ' - ' + 'Example & '.repeat(10) + 'end');
  const parts = renderPages('catalog-03', rows.join('\n'), revision);
  assert.ok(parts.size > 1);
  assert.equal(readExport('catalog-03', parts), rows.join('\n'));
  for (const html of parts.values()) {
    assert.ok(Buffer.byteLength(html) <= 6000);
    assert.match(html, /<pre [^>]+>03\.\d{2} - /);
    assert.match(html, /end\n?<\/pre>/);
  }
  assert.throws(() => renderPages('catalog-03', 'x'.repeat(6001), revision), /Oversized catalog row/);
  assert.throws(() => renderPages('catalog', 'PREPREV BEGIN catalog', revision), /Invalid page content/);
});

test('a bounded reader rejects gaps, clipping, wrong identities and mixed builds', () => {
  const parts = renderPages('G01', 'a'.repeat(12000), revision);
  const second = parts.get('G01-p2');
  assert.equal(parts.size, 3);
  assert.equal(readExport('G01', parts).length, 12000);
  for (const broken of [undefined, second.slice(0, -100), parts.get('G01'), parts.get('G01-p3'),
    second.replaceAll('G01', 'G02'), second.replaceAll('2/3', '2/4'), second.replace('2/3', '2/1'),
    second.replace(revision, 'b'.repeat(40)), second.replace(revision, 'preview')]) {
    const responses = new Map(parts);
    responses.set('G01-p2', broken);
    assert.throws(() => readExport('G01', responses));
  }
});

test('a truncated contract, leaked hint or malformed revision fails closed', () => {
  const base = '## Contract\n\nAn exercise.\n';
  const boundary = '\n> [!important] Try first\n> hint\n\n## Solution\nPrivate answer';
  assert.equal(extractPrompt('C01', base + boundary), 'An exercise.');
  assert.throws(() => extractPrompt('C01', base));
  assert.throws(() => extractPrompt('C01', base + '> [!hint] Answer' + boundary));
  assert.throws(() => extractPrompt('G01', '## Prompt\nNo end'));
  assert.throws(() => interviewPages('main'));
  assert.ok(interviewPages('preview').get('C01').includes('master preview'));
});

test('Amazon and general exports contain exactly one reviewed prompt and reject drift', () => {
  const pins = require('../src/interview-prompts.json');
  const keys = Object.keys(sources).filter(k => /^[ALJWSDRTVUFH]\d{2}$/.test(k));
  assert.deepEqual(keys.sort(), Object.keys(pins).sort());
  assert.equal(keys.filter(k => /^[ALJWSD]/.test(k)).length, 53);
  assert.equal(keys.filter(k => /^[RTVUFH]/.test(k)).length, 12);
  for (const key of keys) {
    const note = readNote(sources[key]);
    const question = readExport(key);
    assert.ok(note.includes(question));
    assert.doesNotMatch(question, /\n|\[!|##|Ask next|Stronger answer/);
    assert.throws(() => extractPrompt(key, note.replace(question, question + ' extra')));
    assert.throws(() => extractPrompt(key, note + '\n' + note));
  }
  const lp = readNote(sources.A01);
  assert.throws(() => extractPrompt('A02', lp.replace('\n2. ', '\n1. ')));
});
