const fs = require('node:fs');
const path = require('node:path');
const courses = require('./courses.json');
const { courseDirectories, isAuthoringNote, isPublicNote, problemSolvingDirectory, problemSolvingEntry, problemSolvingTitle, vaultRoot } = require('./remark/public-notes');

const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

function buildProblemGroups(notes) {
  const index = fs.readFileSync(path.join(vaultRoot, problemSolvingDirectory, problemSolvingEntry), 'utf8');
  const sequence = index.split(/^## Numbered reading sequence\r?$/m)[1]?.split(/^## /m)[0];
  if (!sequence) throw new Error('Missing numbered reading sequence in Problem Solving index');
  const chapterNames = new Map([...sequence.matchAll(/^### (\d{2}) · (.+)$/gm)]
    .map(([, number, title]) => [number, title.trim()]));
  const groups = new Map();
  const items = [];
  for (const { doc, source } of notes.toSorted((a, b) => collator.compare(a.source, b.source))) {
    const title = problemSolvingTitle(problemSolvingDirectory + '/' + source);
    if (!title) throw new Error('Expected a numbered Problem Solving filename: ' + source);
    const number = title.slice(0, 2);
    const item = { type: 'doc', id: doc.id, label: title };
    if (number === '00') {
      if (source !== problemSolvingEntry) items.push(item);
      continue;
    }
    const name = chapterNames.get(number);
    if (!name) throw new Error('Missing Problem Solving index heading for ' + source);
    let group = groups.get(number);
    if (!group) {
      group = { type: 'category', label: `${number} · ${name}`, items: [] };
      groups.set(number, group);
      items.push(group);
    }
    if (title.startsWith(number + '.00 - ')) group.link = { type: 'doc', id: doc.id };
    else group.items.push(item);
  }
  return items;
}

function buildItems(notes, directory) {
  const items = [];
  const chapters = new Map();
  for (const { doc, source } of notes) {
    const slash = source.indexOf('/');
    if (slash === -1) {
      items.push({ source, item: { type: 'doc', id: doc.id } });
      continue;
    }
    const chapter = source.slice(0, slash);
    const chapterNotes = chapters.get(chapter) ?? [];
    chapterNotes.push({ doc, source: source.slice(slash + 1) });
    chapters.set(chapter, chapterNotes);
  }
  for (const [chapter, chapterNotes] of chapters) {
    const chapterDirectory = directory + '/' + chapter;
    const isProblemSolving = chapterDirectory === problemSolvingDirectory;
    const numberedCourse = ['Microservices Architecture', 'Distributed Systems',
      'Cloud Infrastructure and Platform Engineering', 'Mathematics for ML',
      'Perceptrons to LLMs', 'AI Engineering'].includes(directory);
    const entry = isProblemSolving
      ? chapterNotes.find((note) => note.source === problemSolvingEntry)?.doc
      : numberedCourse
        ? chapterNotes.find(({ source }) => source.startsWith(chapter.slice(0, 2) + '.00 - '))?.doc
        : undefined;
    if (isProblemSolving && !entry) throw new Error('Missing Problem Solving reading index');
    const children = isProblemSolving
      ? buildProblemGroups(chapterNotes)
      : buildItems(chapterNotes.filter(({ doc }) => doc !== entry), chapterDirectory);
    items.push({
      source: chapter,
      item: {
        type: 'category',
        label: chapter,
        ...(entry ? { link: { type: 'doc', id: entry.id } } : {}),
        items: children,
      },
    });
  }
  return items.sort((a, b) => collator.compare(a.source, b.source)).map(({ item }) => item);
}

// Keep the study groups in reading order, followed by the project reference.
function orderByPhase(items, phases) {
  if (!phases) return items;
  const remaining = new Set(items);
  const ordered = phases.map(({ label, groups }) => ({
    type: 'category',
    label,
    items: groups.map(number => {
      const chapter = items.find(item => item.type === 'category' && item.label.startsWith(number + ' '));
      if (!chapter || !remaining.delete(chapter)) throw new Error('Missing or repeated reading group ' + number);
      // A group with just a syllabus can open directly, without an extra submenu.
      return chapter.items.length === 1 && chapter.items[0].type === 'doc' && !chapter.link
        ? chapter.items[0] : chapter;
    }),
  }));
  return [...ordered, ...remaining];
}

function checkCoverage(docs, files) {
  const sources = new Set(docs.map(doc => doc.source.split('/Revision Library/').at(-1)));
  const missing = new Set();
  for (const file of files) {
    const relative = file.split(path.sep).join('/');
    if (isAuthoringNote(relative) || !relative.endsWith('.md') || relative.startsWith('.') || !relative.includes('/')) continue;
    const directory = relative.split('/')[0];
    if (!courseDirectories.includes(directory)) missing.add(directory + ' (register in courses.json)');
    else if (isPublicNote(relative) && !sources.has(relative)) missing.add(relative);
  }
  if (missing.size) throw new Error('Missing from the course library:\n' + [...missing].join('\n'));
}

function courseSidebar({ docs }) {
  checkCoverage(docs, fs.readdirSync(vaultRoot, { recursive: true }));
  return courses.flatMap((course, index) => {
    const prefix = '/' + course.directory + '/';
    const notes = docs.flatMap((doc) => {
      if (doc.sourceDirName !== course.directory &&
          !doc.sourceDirName.startsWith(course.directory + '/')) return [];
      const at = doc.source.indexOf(prefix);
      if (at === -1) return [];
      return [{ doc, source: doc.source.slice(at + prefix.length) }];
    });
    const entry = notes.find((note) => note.source === course.entry);
    if (!entry) throw new Error('Missing course entry: ' + course.directory + '/' + course.entry);
    const heading = courses[index - 1]?.area === course.area ? [] : [
      {type: 'html', value: course.area, className: 'subjectArea'},
    ];
    return [...heading, {
      type: 'category',
      label: course.label,
      link: { type: 'doc', id: entry.doc.id },
      items: orderByPhase(buildItems(notes.filter((note) => note !== entry), course.directory), course.readingPhases),
    }];
  });
}

module.exports = { courseSidebar, checkCoverage };
