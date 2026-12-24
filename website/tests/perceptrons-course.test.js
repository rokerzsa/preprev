const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const os = require('node:os');
const { writeRedirects } = require('../src/course-redirects');
const redirects = require('../src/course-redirects.json');
const { courseSidebar } = require('../src/course-sidebar');
const { vaultRoot, isPublicNote } = require('../src/remark/public-notes');

test('Perceptrons to LLMs follows five phases and finishes with the project', () => {
  const docs = fs.readdirSync(vaultRoot, { recursive: true })
    .map(file => file.split(path.sep).join('/')).filter(isPublicNote)
    .map(file => ({ source: '/Revision Library/' + file, sourceDirName: path.posix.dirname(file),
      id: file.slice(0, -3), title: path.posix.basename(file, '.md') }));
  const sidebar = courseSidebar({ docs });
  assert.ok(!sidebar.some(item => item.label === 'Matrix and Determinants'));
  const maths = sidebar.find(item => item.label === 'Mathematics for ML');
  assert.match(maths.link.id, /Reading Index$/);
  assert.deepEqual(maths.items.map(item => item.label),
    ['01 Linear Algebra', '02 Calculus and Optimization', '03 Probability and Statistics']);
  const course = sidebar.find(item => item.label === 'Perceptrons to LLMs');
  assert.match(course.link.id, /Reading Index$/);
  const phases = course.items.slice(0, -1);
  assert.deepEqual(phases.map(phase => phase.items.map(group => group.label.slice(0, 2))),
    [['01', '02'], ['03', '04'], ['05', '06'], ['07', '08'], ['09', '10', '11']]);
  assert.deepEqual(phases.at(-1).items.map(group => group.items.length - 1), [7, 6, 6]);
  for (const group of [...maths.items, ...phases.flatMap(phase => phase.items)]) {
    const number = group.label.slice(0, 2);
    assert.ok(path.posix.basename(group.link.id).startsWith(number + '.00 - '));
    assert.ok(path.posix.basename(group.items[0].id).startsWith(number + '.01 - '));
    const practice = group.items.at(-1).id;
    assert.match(practice, /Mixed Practice$/);
    const source = fs.readFileSync(path.join(vaultRoot, practice + '.md'), 'utf8');
    const title = source.match(/^# (.+)$/m)?.[1];
    assert.equal(title, group.label.replace(' ', ' · ') + ' — Mixed Practice', practice);
  }
  assert.match(course.items.at(-1).id, /Implementation Roadmap$/);
});

test('linear algebra review links stay in the third column without website preprocessing', () => {
  const { createProcessor } = require('@mdx-js/mdx');
  const { default: gfm } = require('remark-gfm');
  const file = path.join(vaultRoot, 'Mathematics for ML', '01 Linear Algebra',
    '01.99 - Mathematics for ML - Linear Algebra - Mixed Practice.md');
  const tree = createProcessor({ format: 'md', remarkPlugins: [gfm] }).parse(fs.readFileSync(file, 'utf8'));
  const rows = tree.children.find(node => node.type === 'table').children;
  assert.equal(rows.length, 7);
  let links = 0;
  for (const row of rows.slice(1)) {
    assert.equal(row.children.length, 3);
    const text = row.children[2].children.map(node => node.value).join('');
    links += [...text.matchAll(/\[\[[^\]|]+\|[^\]]+\]\]/g)].length;
  }
  assert.equal(links, 9);
});

test('legacy bookmarks preserve the topic, query and reindexed step', t => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'course-links-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  assert.equal(Object.keys(redirects).length, 136);
  assert.equal(new Set(Object.values(redirects)).size, 136);
  for (const target of Object.values(redirects)) {
    assert.ok(isPublicNote(target + '.md'));
    assert.ok(fs.existsSync(path.join(vaultRoot, target + '.md')), target);
    const file = path.join(root, target + '.html');
    fs.mkdirSync(path.dirname(file), { recursive: true });
    fs.writeFileSync(file, 'lesson');
  }
  writeRedirects(root);
  let steps = 0;
  for (const [source, target] of Object.entries(redirects)) {
    const html = fs.readFileSync(path.join(root, source + '.html'), 'utf8');
    const url = new URL(html.match(/<a href="([^"]+)"/)[1], 'https://example.org/preprev/docs/' + source);
    assert.equal(decodeURIComponent(url.pathname), '/preprev/docs/' + target);
    const code = html.match(/<script>([\s\S]*?)<\/script>/)[1];
    const fragments = [['#practice-and-recall', '#practice-and-recall']];
    if (source.startsWith('Perceptrons') && path.posix.basename(source).includes('.00 - ')) {
      const note = fs.readFileSync(path.join(vaultRoot, target + '.md'), 'utf8');
      for (const [, number] of note.matchAll(/^## Step (\d+) · /gm)) {
        const old = String(Number(number) + (target.startsWith('Mathematics') ? -3 : 4)).padStart(2, '0');
        fragments.push(['#step-' + old + '--topic', '#step-' + number + '--topic']);
        steps++;
      }
    }
    for (const [hash, expected] of fragments) {
      let result;
      vm.runInNewContext(code, {
        document: { querySelector: () => url },
        location: { hash, search: '?review=1', replace: href => { result = href; } },
      });
      assert.equal(result, url.href + '?review=1' + expected);
    }
  }
  assert.equal(steps, 22);
});
