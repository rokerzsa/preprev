const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const courses = require('../src/courses.json');
const { courseSidebar } = require('../src/course-sidebar');
const { vaultRoot, isPublicNote } = require('../src/remark/public-notes');

const directory = 'AI Engineering';
const entry = '00.00 - AI Engineering - Reading Index.md';
const topicDirectory = '00.01 - AI Engineering - Topic directory.md';
const capstone = '09.00 - AI Engineering - Release rehearsal.md';
const localLab = directory + '/09.01 - AI Engineering - Local policy assistant.md';
const notes = fs.readdirSync(path.join(vaultRoot, directory), {recursive: true})
  .filter(name => name.endsWith('.md')).map(name => directory + '/' + name.split(path.sep).join('/')).sort();
const read = name => fs.readFileSync(path.join(vaultRoot, name), 'utf8');

test('AI Engineering has one public entry and every chapter opens on its overview', () => {
  assert.equal(courses.filter(c => c.directory === directory).length, 1);
  const course = courses.find(c => c.directory === directory);
  assert.equal(course.area, 'Artificial Intelligence');
  assert.equal(course.entry, entry);
  assert.equal(notes[1], directory + '/' + topicDirectory);
  assert.deepEqual(notes.slice(-2), [directory + '/' + capstone, localLab]);
  const docs = fs.readdirSync(vaultRoot, {recursive: true})
    .map(name => name.split(path.sep).join('/')).filter(isPublicNote)
    .map(name => ({source: '/Revision Library/' + name, sourceDirName: path.posix.dirname(name),
      id: name.slice(0, -3), title: path.posix.basename(name, '.md')}));
  const item = courseSidebar({docs}).find(node => node.label === directory);
  assert.equal(item.link.id + '.md', directory + '/' + entry);
  const sequence = [item.link.id];
  for (const group of item.items) {
    if (group.type === 'doc') {
      sequence.push(group.id);
      continue;
    }
    const prefix = group.label.slice(0, 2);
    assert.ok(group.link?.id.startsWith(directory + '/' + group.label + '/' + prefix + '.00 - '), group.label);
    sequence.push(group.link.id, ...group.items.map(child => child.id));
  }
  assert.deepEqual(sequence.map(id => id + '.md'), notes);
});

test('AI Engineering retains the five sessions, public question links and folded practice answers', () => {
  const index = read(directory + '/' + entry);
  assert.match(index, /^## Five revision sessions$/m);
  for (const question of ['AGENT-035', 'HLD-040', 'GENAI-039', 'RAG-049', 'AGENT-048']) {
    assert.ok(index.includes('.md#' + question.toLowerCase() + '>'), question);
  }
  for (const note of notes) {
    const source = read(note);
    for (const [, target] of source.matchAll(/\]\(<([^>]+?\.md)(?:#[^>]*)?>\)/g)) {
      const relative = path.posix.join(path.posix.dirname(note), decodeURIComponent(target));
      assert.ok(isPublicNote(relative) && fs.existsSync(path.join(vaultRoot, relative)), note + ' → ' + target);
    }
    if (path.posix.basename(note) !== topicDirectory && /^\d\d\.(?!00|99)\d\d - /.test(path.posix.basename(note))) {
      assert.match(source, /^## Practice\s*$[\s\S]*?^> \[!success\]- .+/m, note);
    }
  }
});

test('AI Engineering can be revised from the page without downloads or code blocks', () => {
  const index = read(directory + '/' + entry);
  const incident = index.split('**Production incident**')[1]?.split(/^## /m)[0] || '';
  const firstStep = incident.match(/\]\(<([^>#]+\.md)(?:#[^>]*)?>\)/)?.[1];
  assert.equal(firstStep, capstone, 'Start the incident with the rehearsal before suggesting causes');
  for (const note of notes) {
    if (note === localLab) continue;
    const source = read(note);
    assert.doesNotMatch(source, /^(?:\s*>\s*)* {0,3}(?:~{3,}|\x60{3,})/m, note);
    assert.doesNotMatch(source, /\.zip\b|\[[^\]\n]*\bdownload\b[^\]\n]*\]\(|<a\b[^>]*\sdownload\b/i, note);
  }
});

// Opt in immediately after the build, since the regular test command runs before it.
if (process.env.AI_ENGINEERING_SITE === '1') {
  test('AI Engineering is discoverable and its rendered reading order and answers match the notes', () => {
    const build = path.join(__dirname, '../build');
    const searches = fs.readdirSync(build).filter(name => /^search-index-.*\.json$/.test(name));
    assert.equal(searches.length, 1);
    const {documents: titles, index} = JSON.parse(fs.readFileSync(path.join(build, searches[0]), 'utf8'))[0];
    const url = note => '/preprev/docs/' + note.slice(0, -3);
    const home = fs.readFileSync(path.join(build, 'index.html'), 'utf8');
    const main = home.match(/<main\b[\s\S]*?<\/main>/)[0];
    assert.ok(main.includes('href="/preprev/goals/ai-engineer"'), 'AI guide on homepage');
    const guide = fs.readFileSync(path.join(build, 'goals', 'ai-engineer.html'), 'utf8');
    const guideMain = guide.match(/<main\b[\s\S]*?<\/main>/)[0];
    assert.ok([...guideMain.matchAll(/href="([^"]+)"/g)].some(([, href]) =>
      decodeURIComponent(href) === url(notes[0]) + '?goal=ai-engineer'), 'Reading index from AI guide');
    for (const origin of [
      'Interview Preparation/00.00 - Interview Preparation Index',
      'Perceptrons to LLMs/00.00 - Perceptrons to LLMs - Reading Index',
      'SDE II Interview Questions and Answers/00.02 - Role Based Preparation',
    ]) {
      const html = fs.readFileSync(path.join(build, 'docs', origin + '.html'), 'utf8');
      const article = html.match(/<article\b[\s\S]*?<\/article>/)[0];
      assert.ok([...article.matchAll(/href="([^"]+)"/g)].some(([, href]) =>
        decodeURIComponent(href) === url(notes[0])), 'Course entry from ' + origin);
    }
    const searchResults = require('lunr').Index.load(index).search('+ai +engineering +reading +index');
    assert.ok(searchResults.some(({ref}) => titles.some(doc =>
      String(doc.i) === ref && decodeURIComponent(doc.u) === url(notes[0]))), 'Search for the reading index');
    const archives = fs.readdirSync(path.join(build, 'assets'), {recursive: true})
      .filter(file => /^ai-engineering-labs(?:-[\da-f]+)?\.zip$/i.test(path.basename(file)));
    assert.deepEqual(archives, []);
    const stats = {pages: notes.length, links: 0, fragments: 0, archives: archives.length, answers: 0, code: 0, tables: 0};
    const hubLinks = [];
    const timingDownloads = new Set();
    for (const [i, note] of notes.entries()) {
      const source = read(note);
      const matches = titles.filter(doc => decodeURIComponent(doc.u) === url(note));
      assert.deepEqual(matches.map(doc => doc.t), [source.match(/^# (.+)$/m)[1]], note);
      const html = fs.readFileSync(path.join(build, 'docs', note.slice(0, -3) + '.html'), 'utf8');
      const article = html.match(/<article\b[\s\S]*?<\/article>/)[0];
      if (note !== localLab) {
        assert.doesNotMatch(article, /<a\b[^>]*\sdownload\b|<a\b[^>]*>[^<]*\bdownload\b/i, note);
      }
      if (note === notes[1]) {
        const topics = [...article.matchAll(/<a\b[^>]*>([1-8]\.\d\d) · /g)].map(match => match[1]);
        assert.deepEqual(topics, Array.from({length: 160}, (_, i) =>
          (1 + Math.floor(i / 20)) + '.' + String(1 + i % 20).padStart(2, '0')));
      }
      const menu = html.match(/<aside\b[\s\S]*?<\/aside>/)?.[0] || '';
      const sidebar = [...menu.matchAll(/href="([^"]+)"/g)].map(([,href]) => decodeURIComponent(href));
      assert.ok(sidebar.includes(url(notes[0])), 'Sidebar to reading index from ' + note);
      for (const [, href] of article.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
        const target = new URL(href, 'https://localhost' + url(note));
        assert.doesNotMatch(decodeURIComponent(target.pathname), /\.zip$|\/downloads?(?:\/|$)/i, note + ' → ' + href);
        if (target.origin !== 'https://localhost') continue;
        const route = decodeURIComponent(target.pathname);
        const label = note + ' → ' + route + target.hash;
        assert.ok(route.startsWith('/preprev/'), label);
        const file = path.join(build, route.slice('/preprev/'.length));
        const localLabAsset = note === localLab
          && /^\/preprev\/assets\/files\/policy_assistant-[\da-f]+\.py$/i.test(route);
        const timingAsset = path.posix.basename(note) === '04.05 - AI Engineering - vLLM serving.md'
          && /^\/preprev\/assets\/files\/(?:vllm_timing-[\da-f]+\.py|vllm-timing-fixture-[\da-f]+\.csv)$/i.test(route);
        if (localLabAsset || timingAsset) {
          assert.ok(fs.existsSync(file), label);
          if (timingAsset) {
            const name = route.endsWith('.py') ? 'vllm_timing.py' : 'vllm-timing-fixture.csv';
            assert.deepEqual(fs.readFileSync(file), fs.readFileSync(path.join(vaultRoot, path.dirname(note), name)), label);
            timingDownloads.add(name);
          }
          continue;
        }
        const rendered = route.endsWith('/') ? path.join(file, 'index.html') : file + '.html';
        assert.ok(fs.existsSync(rendered), label);
        stats.links++;
        if (target.hash) {
          const anchor = decodeURIComponent(target.hash.slice(1));
          assert.ok(fs.readFileSync(rendered, 'utf8').includes(' id="' + anchor + '"'), label);
          stats.fragments++;
        }
        if (i === 0) hubLinks.push(route + target.hash);
      }
      const code = [...article.matchAll(/<pre\b/g)].length;
      const tables = [...article.matchAll(/<table\b/g)].length;
      if (note !== localLab) assert.equal(code, 0, note);
      // Tables inside collapsed Obsidian answers have a blockquote prefix.
      assert.equal(tables, [...source.matchAll(/^(?:> *)*\|\s*:?-{3,}/gm)].length, note);
      stats.code += code;
      stats.tables += tables;
      // Only Obsidian callouts represent answers. Study progress also uses details.
      const answers = [...article.matchAll(/<details\b([^>]*\sclass="(?:[^"]* )?obsidian-callout(?: [^"]*)?"[^>]*)>([\s\S]*?)<\/details>/g)];
      stats.answers += answers.length;
      assert.equal(answers.length, [...source.matchAll(/^> \[!\w+\]- /gm)].length, note);
      for (const [, attrs, body] of answers) {
        assert.doesNotMatch(attrs, /\bopen\b/, note);
        assert.match(body, /<summary\b[^>]*>.+?<\/summary>/s, note);
        assert.ok(body.split('</summary>').at(-1).replace(/<[^>]*>/g, '').trim(), note);
      }
      for (const [direction, adjacent] of [['prev', notes[i-1]], ['next', notes[i+1]]]) {
        const anchor = html.match(new RegExp('<a [^>]*pagination-nav__link--' + direction + '[^>]*>'))?.[0];
        if (adjacent) assert.ok(anchor && decodeURIComponent(anchor).includes(url(adjacent)), note + ' ' + direction);
        else assert.equal(anchor, undefined, note + ' ' + direction);
      }
    }
    assert.deepEqual(timingDownloads, new Set(['vllm_timing.py', 'vllm-timing-fixture.csv']));
    for (const question of ['agent-035', 'hld-040', 'genai-039', 'rag-049', 'agent-048']) {
      assert.ok(hubLinks.some(link => link.endsWith('#' + question)), question);
    }
    for (const number of ['00.01', '01.00', '02.00', '03.00', '04.00', '05.00', '06.00', '07.00', '08.00',
      '06.03', '06.04', '08.04', '01.01', '07.05', '05.05', '02.04', '05.06', '09.00']) {
      const note = notes.find(file => path.posix.basename(file).startsWith(number + ' - '));
      assert.ok(note && hubLinks.some(link => link.split('#')[0] === url(note)), 'Reading route to ' + number);
    }
    console.log(stats);
  });
}
