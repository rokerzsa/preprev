const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { courseSidebar } = require('../src/course-sidebar');
const { vaultRoot, isPublicNote } = require('../src/remark/public-notes');

test('Perceptrons to LLMs follows five phases and finishes with the project', () => {
  const docs = fs.readdirSync(vaultRoot, { recursive: true })
    .map(file => file.split(path.sep).join('/')).filter(isPublicNote)
    .map(file => ({ source: '/Revision Library/' + file, sourceDirName: path.posix.dirname(file),
      id: file.slice(0, -3), title: path.posix.basename(file, '.md') }));
  const course = courseSidebar({ docs }).find(item => item.label === 'Perceptrons to LLMs');
  assert.match(course.link.id, /Reading Index$/);
  const phases = course.items.slice(0, -1);
  assert.deepEqual(phases.map(phase => phase.items.map(group => group.label.slice(0, 2))),
    [['01', '02'], ['03', '04'], ['05', '06'], ['07', '08'], ['09', '10']]);
  for (const group of phases.flatMap(phase => phase.items)) {
    const number = group.label.slice(0, 2);
    assert.ok(path.posix.basename(group.link.id).startsWith(number + '.00 - '));
    assert.ok(path.posix.basename(group.items[0].id).startsWith(number + '.01 - '));
    assert.match(group.items.at(-1).id, /Mixed Practice$/);
  }
  assert.match(course.items.at(-1).id, /Implementation Roadmap$/);
});
