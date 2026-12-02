const courses = require('./courses.json');

const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

function buildItems(notes) {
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
    const children = buildItems(chapterNotes);
    const entry = children.find((item) => item.type === 'doc');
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
      items: buildItems(notes.filter((note) => note !== entry)),
    };
  });
}

module.exports = { courseSidebar };
