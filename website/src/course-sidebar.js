const fs = require('node:fs');
const path = require('node:path');
const courses = require('./courses.json');
const { problemSolvingDirectory, problemSolvingEntry, problemSolvingTitle, vaultRoot } = require('./remark/public-notes');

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
    const children = isProblemSolving ? buildProblemGroups(chapterNotes) : buildItems(chapterNotes, chapterDirectory);
    const entry = isProblemSolving
      ? chapterNotes.find((note) => note.source === problemSolvingEntry)?.doc
      : children.find((item) => item.type === 'doc');
    if (isProblemSolving && !entry) throw new Error('Missing Problem Solving reading index');
    items.push({
      source: chapter,
      item: {
        type: 'category',
        label: chapter,
        // Classic otherwise shows an implicit first-lesson link during SSR.
        link: entry && { type: 'doc', id: entry.id },
        collapsible: Boolean(entry),
        items: children.filter((item) => item !== entry),
      },
    });
  }
  return items.sort((a, b) => collator.compare(a.source, b.source)).map(({ item }) => item);
}

function courseSidebar({ docs }) {
  return courses.map((course) => {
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
    return {
      type: 'category',
      label: course.label,
      link: { type: 'doc', id: entry.doc.id },
      items: buildItems(notes.filter((note) => note !== entry), course.directory),
    };
  });
}

module.exports = { courseSidebar };
