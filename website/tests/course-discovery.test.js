const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { courseSidebar, checkCoverage } = require('../src/course-sidebar');
const { publicationRules, vaultRoot, isPublicNote, courseDirectories, isAuthoringNote } = require('../src/remark/public-notes');

test('authoring series follows publication status while unknown folders still fail', () => {
  const dir = 'SQL and PostgreSQL Engineering';
  const registered = courseDirectories.includes(dir);
  const sample = dir + '/00.00 - SQL and PostgreSQL Engineering - Reading Index.md';
  assert.equal(isPublicNote(sample), registered);
  assert.equal(isAuthoringNote(sample), !registered);
  if (!registered) checkCoverage([], [sample]);
  assert.throws(() => checkCoverage([], [dir + ' extra/01.md']), /register in courses/);
  assert.throws(() => checkCoverage([], ['Interview Preparation/unknown.md']), /unknown.md/);
});

test('the real sidebar accepts every public note in the full vault', () => {
  const docs = fs.readdirSync(vaultRoot, {recursive: true})
    .map(file => file.split(path.sep).join('/')).filter(isPublicNote)
    .map(file => ({source: '/Revision Library/' + file, sourceDirName: path.posix.dirname(file),
      id: file.slice(0, -3), title: path.posix.basename(file, '.md')}));
  const sidebar = courseSidebar({ docs });
  const categories = sidebar.filter(item => item.type === 'category');
  assert.equal(categories.length, courseDirectories.length);
  for (const { directory, label, entry } of require('../src/courses.json')) {
    const course = categories.find(item => item.label === label);
    assert.deepEqual(course?.link, {type: 'doc', id: directory + '/' + entry.slice(0, -3)}, label);
  }
});

test('SQL publication admits the reading index and lessons, never planning briefs', () => {
  const dir = 'SQL and PostgreSQL Engineering';
  const plans = fs.readdirSync(path.join(vaultRoot, dir)).filter(name => /^00\.0[1-5] - /.test(name));
  assert.equal(plans.length, 5);
  for (const registered of [false, true]) {
    const rules = publicationRules(registered ? [dir] : []);
    assert.equal(rules.isPublicNote(dir + '/00.00 - ' + dir + ' - Reading Index.md'), registered);
    assert.equal(rules.isPublicNote(dir + '/01 Building Correct Databases/01.01 - Sample.md'), registered);
    for (const plan of plans) {
      assert.ok(rules.excludedNotes.includes(dir + '/' + plan));
      assert.equal(rules.isPublicNote(dir + '/' + plan), false);
    }
  }
});
