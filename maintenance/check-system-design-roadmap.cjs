// Run from the repository root with Java 21. Add --rendered after the website build.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { spawnSync } = require('node:child_process');
const vault = path.resolve(__dirname, '../Revision Library');
const design = path.join(vault, 'Design Pattern and System Design');
const cases = path.join(design, '05 Case Studies');
const read = file => fs.readFileSync(file, 'utf8').replaceAll('\r', '');

function find(dir, id) {
  const files = fs.readdirSync(dir).filter(f => f.startsWith(id + ' - ') && f.endsWith('.md'));
  assert.equal(files.length, 1, id + ' in ' + dir);
  return path.join(dir, files[0]);
}

const guide = find(design, '00.06');
const index = find(cases, '05.00');
const entries = [find(design, '00.00'), find(path.join(vault, 'Interview Preparation'), '00.00'),
  find(design, '00.03'), find(path.join(design, '04 System Design Basics'), '04.00'), index];
for (const entry of entries) assert(read(entry).includes(path.basename(guide, '.md')), entry);

// Keep this contract independent of the live table. Each | separates two link columns.
// D design, S distributed systems, M microservices, C cloud, I interview preparation.
const expected = `1. Scalability, availability and reliability => D04.01 S01.04 D04.04 | D04.04#zone-loss-drill HLD-006
2. Latency vs throughput => S03.04 S06.02 | PROD-041
3. CAP and PACELC => D04.08 | D04.08#pacelc-drill DIST-001 DIST-007
4. Back-of-the-envelope estimation => D04.04 | HLD-002
5. Functional and non-functional requirements => D04.01 | HLD-001
6. DNS, TCP/UDP, HTTP and TLS => C03.02 D04.02 | NET-001 NET-009
7. REST, GraphQL and gRPC => D04.17 M02.01 | D04.17#practice-scenario MS-016
8. API gateway => M03.01 D04.03 | MS-010 MS-014
9. WebSockets, SSE and long polling => I08.02 | I08.02#long-polling-drill NET-029
10. Authentication and authorization · JWT, OAuth and sessions => D04.18 D04.03 | SPRING-033 NET-036
11. L4 vs L7 load balancing => C03.03 | AWS-010
12. Reverse proxy => D04.02 | NET-026
13. CDN and edge => D04.07 | NET-038 HLD-034
14. Rate limiting => D04.10 M06.03 | LLD-019 LLD-022
15. Consistent hashing => S05.04 D04.08 | DIST-021
16. SQL vs NoSQL => D04.05 I08.03 | HLD-003 AWS-025
17. Data modeling and indexing => D04.05 I08.03 | HLD-005
18. Replication => D04.08 | DIST-010
19. Sharding and partitioning => S05.04 | DIST-020 HLD-018
20. Transactions and isolation => D04.06 S04.01 | DIST-045
21. Object and blob storage => S05.01 C08.02 | HLD-025
22. Client, CDN, application and database placement => D04.07 I08.03 | REDIS-006 NET-038
23. Cache-aside, read-through, write-through, write-around and write-back => D04.07 | D04.07#write-around-drill REDIS-002
24. Eviction and TTL => D04.07 D04.15 | REDIS-023 REDIS-026
25. Invalidation => D04.07 | REDIS-009
26. Redis and Memcached => D04.15 | D04.15#shard-loss-drill REDIS-003 REDIS-007
27. Consistency models => S04.03 | DIST-002
28. Quorums and leader election => S02.03 | DIST-011 DIST-031
29. Consensus · Raft and Paxos => S02.04 S02.03 | S02.04#paper-drill DIST-030
30. Distributed transactions · 2PC and sagas => S04.02 M04.02 | MS-022
31. Idempotency, retries and deduplication => D04.13 M04.03 | MS-020 MS-023
32. Queues vs publish/subscribe => D04.09 D04.15 | KAFKA-002
33. At-most-once, at-least-once and exactly-once delivery => S03.03 | KAFKA-033
34. Kafka and event streams => D04.16 | KAFKA-001 KAFKA-024
35. Backpressure and dead letters => M06.02 D04.09 | KAFKA-035 KAFKA-041
36. Event-driven architecture => M04.03 | KAFKA-003 KAFKA-050
37. Monolith vs microservices => M01.01 | MS-001
38. Service discovery => M03.02 | MS-013
39. Circuit breaker, timeout and bulkhead => M06.02 | MS-029
40. CQRS and event sourcing => M05.01 M05.03 | MS-040 KAFKA-006
41. Multi-region and active-active => D05.15 C11.02 | HLD-045
42. Observability · logs, metrics and traces => C12.01 M08.02 | PROD-005
43. SLIs, SLOs and error budgets => C12.03 S01.04 | PROD-040
44. Failure modes and graceful degradation => D04.10 S06.05 | MS-032
45. CI/CD, rollouts and rollbacks => C10.02 C10.03 | DEVOPS-002 DEVOPS-045
46. Security, secrets and least privilege => D04.11 I11.02 | DEVOPS-008 PROD-027
47. URL shortener => D05.02 | D05.06 | HLD-015
48. Rate limiter => HLD-016 | M09.03 | REDIS-034
49. Chat and messaging => D05.17 | D05.18 | HLD-023
50. News feed => D05.13 | D05.14 | HLD-029
51. Notifications => D05.03 | D05.07 | HLD-024
52. File storage => D05.04 | D05.08 | D05.08#rename-drill HLD-025
53. Video streaming => D05.19 | D05.20 | HLD-030
54a. Search => D05.11 | D05.12 | HLD-032
54b. Web crawler => D05.23 | D05.24 | HLD-042
55a. Ride-hailing => D05.21 | D05.22 | HLD-011
55b. Payments => HLD-009 | M09.01 | HLD-013`.split('\n').map(line => line.split(' => '));

const sections = [
  ['01 · Foundations', '1 2 3 4 5'],
  ['02 · Networking and APIs', '6 7 8 9 10'],
  ['03 · Traffic and delivery', '11 12 13 14 15'],
  ['04 · Databases and storage', '16 17 18 19 20 21'],
  ['05 · Caching', '22 23 24 25 26'],
  ['06 · Distributed systems', '27 28 29 30 31'],
  ['07 · Messaging and asynchronous work', '32 33 34 35 36'],
  ['08 · Architecture patterns', '37 38 39 40 41'],
  ['09 · Reliability and production', '42 43 44 45 46'],
  ['10 · Classic designs', '47 48 49 50 51 52 53 54a 54b 55a 55b'],
];
const drills = new Map([
  ['D04.04#zone-loss-drill', ['Lose a zone at double load', 'Separate lost capacity from lost availability']],
  ['D04.08#pacelc-drill', ['Compare the same lookup', 'Compare one lookup under both network conditions']],
  ['D04.17#practice-scenario', ['Batch owners', 'Check the count and the boundary']],
  ['I08.02#long-polling-drill', ['Recover a missed event', 'Resume from the last applied event']],
  ['D04.07#write-around-drill', ['Trace a bulk import', 'Follow the version and the acknowledgement']],
  ['D04.15#shard-loss-drill', ['Choose a cache', 'Count the keys that change owner']],
  ['S02.04#paper-drill', ['Recover a ballot', 'Compare what each quorum knows']],
  ['D05.08#rename-drill', ['Race a rename against an edit', 'Follow the file ID through the rename']],
]);

function checkSections(groups) {
  assert.equal(groups.length, sections.length, 'Section count');
  for (const [i, [title, members]] of sections.entries()) {
    const {heading, ids} = groups[i];
    assert.equal(heading, title, 'Wrong heading for section ' + title.slice(0, 2));
    assert.equal(ids.join(' '), members, 'Wrong rows in ' + title);
  }
}
const rowId = text => text.match(/^(\d+[ab]?)\./)?.[1];

function checkLabel({key, label, question, title}, id) {
  const where = 'Wrong link label in row ' + id + ' for ' + key;
  if (question) {
    if (id === '48' && key === 'HLD-016' && label === 'Gateway limits') return;
    assert.equal(label.split(' · ')[0], key, where);
  } else if (key.includes('#')) {
    assert(drills.has(key), 'Unregistered drill ' + key);
    assert.equal(label, drills.get(key)[0], where);
  } else if (id !== '20' && id !== '55b') {
    // Rows 20 and 55b have their own exact, disambiguating labels below.
    assert.equal(label, title.endsWith(' Worked Design') ? 'Worked design' : title, where);
  }
}

const courses = new Map([
  [path.basename(design), 'D'], ['Distributed Systems', 'S'], ['Microservices Architecture', 'M'],
  ['Cloud Infrastructure and Platform Engineering', 'C'], ['Interview Preparation', 'I'],
]);
const bank = 'SDE II Interview Questions and Answers';
const master = read(path.join(vault, bank, '00.01 - Master Question Index.md'));
const questions = new Map([...master.matchAll(/^\*\*\d+\.\*\* \[([A-Z0-9]+-\d{3})\]\(<([^>]+\.md#[^>]+)>\)/gm)]
  .map(([, id, link]) => [id, link]));

function destination(url) {
  const [name, hash] = url.split('#');
  const file = path.resolve(design, name);
  const relative = path.relative(vault, file).split(path.sep).join('/');
  const course = relative.split('/')[0];
  const page = read(file);
  let key, route = relative.slice(0, -3);
  if (course === bank) {
    key = hash?.toUpperCase();
    assert.equal(questions.get(key), relative.slice(course.length + 1) + '#' + hash, url);
    assert.equal(page.split('\n## ' + key + '\n').length, 2, url);
    route = route.replace(/\/\d+ - ([^/]+)$/, '/$1');
  } else {
    assert(courses.has(course), url);
    key = courses.get(course) + path.basename(file).slice(0, 5);
    if (hash) {
      const headings = [...page.matchAll(/^#{2,3} (.+)$/gm)]
        .filter(([, title]) => title.toLowerCase().replaceAll(' ', '-') === hash);
      assert.equal(headings.length, 1, url);
      key += '#' + hash;
    }
  }
  const title = path.basename(file, '.md').split(' - ').at(-1);
  return {key, title, question: course === bank, url: '/preprev/docs/' + route + (hash ? '#' + hash : '')};
}

// Links before and after the tables are also required in a fresh checkout.
const guideLinks = [
  ['D00.07', 'Full system design index'],
  ['D00.00', 'Design index'], ['I00.00', 'Interview preparation'],
  ['D04.00', 'Basics'], ['D05.00', 'All case studies'],
  ['D04.19', 'Choose a technology'], ['D04.20', 'Measure a critical path'],
  ['D05.25', 'Scale the chat design'], ['I10.03', 'All eleven decisions'],
  ['I04.01', 'Review an Interview Attempt'],
  ['D05.27', 'Payments'], ['D05.29', 'Rate Limiter'],
  ['I10.02', 'Design Interruptions'],
  ['D05.01', 'Seat Reservation'], ['D05.09', 'Undoable Document Editing'],
  ['D05.15', 'Active-Active Multi-Region'],
];
const notes = fs.readdirSync(vault, {recursive: true}).filter(name => name.endsWith('.md'));
function checkNavigation(source) {
  const prose = source.split('\n').filter(line => !line.startsWith('|')).join('\n');
  const pattern = /\[([^\]]+)\]\(<([^>]+)>\)|\[\[([^|\]]+)\|([^\]]+)\]\]/g;
  const links = [...prose.matchAll(pattern)].map(([, label, url, wiki, alias]) => {
    if (wiki) {
      const matches = notes.filter(name => path.basename(name, '.md') === wiki);
      assert.equal(matches.length, 1, 'Expected one prerequisite note for ' + wiki);
      url = path.join(vault, matches[0]);
    }
    return {label: alias ?? label, ...destination(url)};
  });
  assert.deepEqual(links.map(link => [link.key, link.label]), guideLinks, 'Roadmap navigation');
  return links;
}

function checkPrompt(text, id) {
  const prompt = text.replace(/\s+/g, ' ').trim();
  assert(/\p{L}/u.test(prompt), 'Missing recall prompt in row ' + id);
  return prompt;
}

function checkRows(source) {
  const rows = source.split('\n').filter(l => /^\| \d+[ab]?\./.test(l));
  assert.equal(rows.length, expected.length);
  checkSections(source.split(/^## /m).slice(1).map(block => ({
    heading: block.split('\n', 1)[0].trim(),
    ids: [...block.matchAll(/^\| (\d+[ab]?)\./gm)].map(m => m[1]),
  })));
  return rows.map((row, i) => {
    const cells = row.split(' | ');
    const id = row.match(/^\| (\d+[ab]?)\./)[1];
    const [topic, routes] = expected[i];
    assert(row.endsWith('|'), 'Missing final column delimiter in row ' + id);
    const prompt = checkPrompt(cells.at(-1).slice(0, -1), id);
    assert.equal(cells[0].slice(2), topic, 'Wrong topic in row ' + id);
    const columns = cells.slice(1, -1).map(cell =>
      [...cell.matchAll(/\[([^\]]+)\]\(<([^>]+)>\)/g)]
        .map(([, label, url]) => ({label, ...destination(url)})));
    const targets = columns.map(col => col.map(x => x.key).join(' ')).join(' | ');
    assert.equal(targets, routes, 'Wrong destinations in row ' + id);
    for (const link of columns.flat()) checkLabel(link, id);
    if (id === '20' || id === '55b') {
      const labels = columns.flat().map(x => x.label);
      assert.deepEqual(labels, id === '20'
        ? ['Design · Isolation and write skew', 'Distributed systems · Guard the decision', 'DIST-045']
        : ['HLD-009 · Payment attempts', 'Authorization and release', 'HLD-013 · Settlement reconciliation'],
        'Wrong labels in row ' + id);
    }
    return {id, topic, columns, prompt};
  });
}
const source = read(guide);
const navigation = checkNavigation(source);
const rows = checkRows(source);

// The forbidden owner still occupies a loader slot. Count input keys, not visible results.
const batching = read(find(path.join(design, '04 System Design Basics'), '04.17'))
  .split(/^## Practice scenario\s*$/m)[1]?.split(/^###? /m)[0];
assert(batching, 'Missing owner-batching scenario');
const [batchPrompt, batchAnswer] = batching.trim().split('\n\n> [!success]- Check the count and the boundary\n> ');
const normalize = text => text.replace(/\s+/g, ' ').trim();
function checkBatching(prompt, answer) {
  const words = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
  const inputs = /see (\d+) owners\. Owner \d+ belongs to another tenant\..*at most (\w+) keys\./.exec(prompt);
  const result = /^With (\d+) distinct input keys and authorization in the batch query, one list read plus (\w+) batches costs (\w+) reads\./.exec(answer);
  assert(inputs && result, 'Missing owner-batching assumptions or result');
  const keys = Number(inputs[1]) + 1;
  const capacity = words.indexOf(inputs[2]);
  assert(capacity > 0, 'Invalid batch capacity');
  const batches = Math.ceil(keys / capacity);
  assert.deepEqual([Number(result[1]), words.indexOf(result[2]), words.indexOf(result[3])],
    [keys, batches, 1 + batches], 'Incorrect owner-batching calculation');
}
checkBatching(batchPrompt, batchAnswer);
for (const [before, after] of [['20 distinct', '19 distinct'], ['three batches', 'two batches'],
  ['four reads', 'nine reads']]) {
  assert.throws(() => checkBatching(batchPrompt, batchAnswer.replace(before, after)), /Incorrect owner-batching/);
}
const links = rows.flatMap(row => row.columns.flat());
const bankIds = links.filter(link => link.question).map(link => link.key);
const uniqueIds = new Set(bankIds);
const named = links.filter(link => drills.has(link.key));
assert.equal(bankIds.length, 78, 'Numbered question links');
assert.equal(uniqueIds.size, 76, 'Distinct question destinations');
assert.equal(named.length, drills.size, 'Named exercise links');
assert.deepEqual(new Set(named.map(link => link.key)), new Set(drills.keys()));
console.log(bankIds.length, 'numbered links to', uniqueIds.size, 'distinct questions and',
  named.length, 'named drills:', bankIds.length + named.length, 'exercise links.');

// A missing link is different from a present link to a missing note.
assert.throws(() => checkNavigation(source.replace(/\[\[04\.19[^\]]+\]\]/, '')), /Roadmap navigation/);
assert.throws(() => checkNavigation(source.replace(/^\[Full system design index\].*$/m, '')), /Roadmap navigation/);
assert.throws(() => checkNavigation(source.replace('[[04.19', '[[missing-04.19')),
  /Expected one prerequisite note for missing-04.19/);
assert.throws(() => checkNavigation(source.replace('[Basics]', '[Wrong index]')), /Roadmap navigation/);

// Change the heading, membership or label without changing the destination list.
for (const [before, after, error] of [
  [rows[0].prompt, '   ', /Missing recall prompt in row 1/],
  [rows.at(-1).prompt, '   ', /Missing recall prompt in row 55b/],
  ['[Requirements and Quality Goals]', '[Kafka basics]', /Wrong link label in row 1 for D04\.01/],
  ['## 03 · Traffic and delivery', '## 03 · Caching', /Wrong heading for section 03/],
  ['[Recover a missed event]', '[Lose a zone at double load]', /Wrong link label in row 9 for I08.02/],
  ['[HLD-006]', '[HLD-002]', /Wrong link label in row 1 for HLD-006/],
  ['[HLD-006]', '[Gateway limits]', /Wrong link label in row 1 for HLD-006/],
]) assert.throws(() => checkRows(source.replace(before, after)), error);
const shifted = source.replace(/^(\| 5\. .*\n)\n(## 02 · [^\n]+\n)/m, '$2$1');
assert.throws(() => checkRows(shifted), /Wrong rows in 01/);

// Matching source and HTML can still repeat the preceding row's topic.
const duplicate = source.replace('| 3. CAP and PACELC |', '| 3. Latency vs throughput |');
assert.throws(() => checkRows(duplicate), /Wrong topic in row 3/);

// Reproduce the original false positive while keeping the crawler's visible labels.
const search = source.split('\n').find(line => line.startsWith('| 54a.')).match(/\]\(<[^>]+>\)/g);
const swapped = source.replace(/^\| 54b\..+$/m, line =>
  line.replace(/\]\(<[^>]+>\)/g, () => search.shift()));
assert.throws(() => checkRows(swapped), /Wrong destinations in row 54b/);

const pairs = [
  [17, '74 74 60 [a, b, c]', {broken: 'duplicate send', 'skip-gap': 'skipped missing message'}],
  [19, '6 -> 7, switches=1', {broken: 'unavailable segment'}],
  [21, 'accepted O2 once, active=0', {
    broken: 'stale acceptance', 'no-rider': 'rider reserved twice',
    'no-claim': 'double claim', 'no-expiry': 'expired pending offer',
  }],
  [23, 'results=2, intents=[1, 2], indexed=2', {
    broken: 'host paced too early', 'no-fence': 'stale worker committed',
    'no-expiry': 'expired worker committed before takeover',
    'no-dedup': 'duplicate parse intent', reissue: 'completed visit reissued after expiry',
    'no-order': 'old parse won',
  }],
];
const number = n => '05.' + n;
const codeBlock = note => read(note).match(/~~~java\n([\s\S]+?)\n~~~/)[1];

function checkModel(java, output, failures) {
  const file = java.match(/public class (\w+)/)[1] + '.java';
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'revision-design-'));
  try {
    fs.writeFileSync(path.join(dir, file), java);
    for (const [mode, failure] of [['', null], ...Object.entries(failures)]) {
      const run = spawnSync('java', mode ? [file, mode] : [file],
        {cwd: dir, encoding: 'utf8', timeout: 30000});
      if (run.error) throw run.error;
      if (failure) {
        assert.equal(run.status, 1, file + ' ' + mode + ' must fail');
        assert(run.stderr.includes('AssertionError: ' + failure), file + ' ' + mode + ': ' + run.stderr);
      } else {
        assert.equal(run.status, 0, file + ': ' + run.stderr);
        assert.equal(run.stdout.trim(), output, file);
      }
    }
  } finally {
    fs.unlinkSync(path.join(dir, file));
    fs.rmdirSync(dir);
  }
}

for (const [n, output, failures] of pairs) {
  const question = find(cases, number(n)), answer = find(cases, number(n + 1));
  for (const file of [question, answer]) assert(read(index).includes(path.basename(file, '.md')));
  const prompt = read(question), worked = read(answer);
  assert(prompt.trim().split('\n').at(-1).includes(path.basename(answer)), question);
  assert(!/~~~java|!success|## Sample interview/.test(prompt), question);
  for (const marker of ['~~~mermaid', '[!success]-', '## Sample interview conversation', output])
    assert(worked.includes(marker), answer + ' missing ' + marker);
  checkModel(codeBlock(answer), output, failures);
  console.log(number(n + 1), 'passed:', output, '· rejected:', Object.keys(failures).join(', '));
}
console.log(rows.length, 'recall prompts and', navigation.length, 'links outside tables passed.');
console.log('55 topics, 11 classic designs and 5 entry links passed. Duplicate topic and misdirected crawler rejected.');

if (process.argv.includes('--rendered')) {
  const { load } = require('../website/node_modules/cheerio');
  const build = path.resolve(__dirname, '../website/build');
  function article(file) {
    const relative = path.relative(vault, file).replace(/\.md$/, '.html');
    const $ = load(read(path.join(build, 'docs', relative)));
    assert.equal($('article').length, 1, relative);
    return $('article');
  }
  const table = article(guide);
  const navAnchors = table.find('p a[href]');
  const outsideTables = navAnchors.toArray().map((a, i) =>
    [navAnchors.eq(i).text().trim(), decodeURI(a.attribs.href)]);
  assert.deepEqual(outsideTables, navigation.map(link => [link.label, link.url]), 'Rendered roadmap navigation');
  for (const {url} of navigation) {
    assert(fs.existsSync(path.join(build, url.slice('/preprev/'.length) + '.html')), url);
  }
  const headings = table.find('h2');
  checkSections(headings.toArray().map((_, i) => {
    const heading = headings.eq(i);
    const title = heading.clone();
    title.find('.hash-link').remove();
    const block = heading.nextUntil('h2');
    const tables = block.filter('table').add(block.find('table'));
    assert.equal(tables.length, 1, 'Expected one table in ' + title.text());
    const rows = tables.find('tbody tr');
    const ids = rows.toArray().map((_, j) => rowId(rows.eq(j).children('td').first().text().trim()));
    return {heading: title.text().trim(), ids};
  }));
  const rendered = table.find('tbody tr');
  assert.equal(rendered.length, rows.length);
  for (const entry of entries) {
    const hrefs = article(entry).find('a').map((_, a) => decodeURI(a.attribs.href || '')).get();
    assert(hrefs.some(href => href.includes(path.basename(guide, '.md'))), entry);
  }
  const primary = new Set(['Interview answer', 'Interview answer · first response']);
  function checkExercise(heading, id, key) {
    const where = 'row ' + id + ' ' + key;
    assert.equal(heading.length, 1, where);
    const panels = heading.nextUntil('h1,h2,h3,h4,h5,h6').filter('details');
    const answers = panels.filter(i => {
      const summary = panels.eq(i).children('summary').text().replace(/\s+/g, ' ').trim();
      return drills.has(key) ? summary === drills.get(key)[1] : primary.has(summary);
    });
    assert.equal(answers.length, 1, 'Expected one primary answer for ' + where);
    assert(!panels.is('[open]'), 'Open answer for ' + where);
    const body = answers.clone();
    body.children('summary').remove();
    assert(body.text().trim(), 'Empty answer for ' + where);
    if (key === 'D04.17#practice-scenario') {
      const prompt = normalize(heading.next('p').text());
      const answer = normalize(body.text());
      checkBatching(prompt, answer);
      assert.equal(prompt, normalize(batchPrompt), 'Rendered owner-batching prompt changed');
      assert.equal(answer, normalize(batchAnswer), 'Rendered owner-batching answer changed');
    }
    return answers;
  }

  function testPrimaryAnswer(heading) {
    // Each negative case starts with an untouched copy of the real settlement question.
    const check = h => checkExercise(h, '55b', 'HLD-013');
    const wrongCount = /Expected one primary answer for row 55b HLD-013/;
    for (const [mutate, error] of [
      [(h, answer) => answer.remove(), wrongCount],
      [h => {
        const panels = h.nextUntil('h1,h2,h3,h4,h5,h6').filter('details');
        panels.filter(i => panels.eq(i).children('summary').text().trim() !== 'Quick revision').remove();
        assert.equal(h.nextUntil('h2,h3').filter('details').length, 1);
      }, wrongCount],
      [(h, answer) => answer.html(answer.children('summary').toString()), /Empty answer for row 55b HLD-013/],
      [(h, answer) => answer.attr('open', ''), /Open answer for row 55b HLD-013/],
      [(h, answer) => answer.after(answer.clone()), wrongCount],
    ]) {
      const copy = heading.parent().clone().find('#hld-013');
      mutate(copy, check(copy));
      assert.throws(() => check(copy), error);
    }
    for (const title of primary) {
      const copy = heading.parent().clone().find('#hld-013');
      check(copy).children('summary').text(title);
      check(copy);
    }
  }
  const articles = new Map();
  let count = 0, exercises = 0;
  for (const [i, {id, topic, columns, prompt}] of rows.entries()) {
    const cells = rendered.eq(i).children('td');
    assert.equal(cells.first().text().trim(), topic);
    assert.equal(cells.length, columns.length + 2, topic);
    assert.equal(checkPrompt(cells.last().text(), id), prompt, 'Wrong rendered prompt in row ' + id);
    for (const [j, links] of columns.entries()) {
      const anchors = cells.eq(j + 1).find('a');
      const actual = anchors.toArray().map((a, k) => [anchors.eq(k).text().trim(), decodeURI(a.attribs.href)]);
      assert.deepEqual(actual, links.map(x => [x.label, x.url]), 'Source/site mismatch in ' + topic);
      for (const {url: link, key} of links) {
        const [url, hash] = link.split('#');
        const dest = path.join(build, url.slice('/preprev/'.length) + '.html');
        assert(fs.existsSync(dest), dest);
        count++;
        if (!hash) continue;
        if (!articles.has(dest)) articles.set(dest, load(read(dest))('article'));
        const section = articles.get(dest);
        const heading = section.find('#' + hash);
        checkExercise(heading, id, key);
        if (key === 'HLD-013') testPrimaryAnswer(heading);
        if (id === '7' && hash === 'practice-scenario') {
          const wrong = section.clone().find('#' + hash);
          const paragraph = checkExercise(wrong, id, key).find('p').first();
          paragraph.text(paragraph.text().replace('four reads', 'nine reads'));
          assert.throws(() => checkExercise(wrong, id, key), /Incorrect owner-batching/);
          // Remove only the owner-batching answer. Leave the later retry drill intact.
          const copy = section.clone().find('#' + hash);
          checkExercise(copy, id, key).remove();
          assert.throws(() => checkExercise(copy, id, key),
            /Expected one primary answer for row 7 D04\.17#practice-scenario/);
        }
        exercises++;
      }
    }
  }
  for (const [n] of pairs) {
    const prompt = article(find(cases, number(n)));
    assert(!prompt.find('details').length);
    const answer = find(cases, number(n + 1));
    const worked = article(answer);
    const panels = worked.find('details');
    assert(panels.length && !panels.is('[open]'));
    const blocks = worked.find('pre code');
    const java = blocks.filter(i => blocks.eq(i).text().includes('public class'));
    assert.equal(java.length, 1, answer);
    const lines = java.find('.token-line');
    const renderedCode = lines.toArray().map((_, i) => lines.eq(i).text()).join('\n');
    assert.equal(renderedCode.replace(/[ \t]+$/gm, '').trim(), codeBlock(answer).trim(), answer);
  }
  assert.equal(exercises, bankIds.length + named.length);
  console.log(count, 'rendered destinations match source,', exercises, 'exercise links and four models passed.');
}
