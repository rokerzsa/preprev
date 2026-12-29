const fs = require('node:fs');
const path = require('node:path');
const {isPublicNote, vaultRoot} = require('./remark/public-notes');

function salesTopic(docId, key, title, labels, placement = {}) {
  return {
    docId,
    title,
    ...placement,
    criteria: labels.map(([criterion, label]) => ({id: `topic:sales:${key}:${criterion}`, label})),
  };
}

function readSubject(root, folder) {
  const prefix = 'Sales/' + folder + '/';
  const filenames = fs.readdirSync(path.join(root, folder)).filter(file => isPublicNote(prefix + file));
  const overview = filenames.find(file => /^\d{2}\.00 - Sales - /.test(file));
  if (!overview) throw new Error('Missing Sales subject overview: ' + folder);
  const subjectId = prefix + overview.slice(0, -3);
  const source = fs.readFileSync(path.join(root, folder, overview), 'utf8').replaceAll('\r\n', '\n');
  const lessonFiles = new Set(filenames.filter(file => /^\d{2}\.(?!00)\d{2} - Sales - /.test(file)));
  const topics = [];

  for (const [, moduleId, name, body] of source.matchAll(/^## (M\d{2}) · (.+)\n([\s\S]*?)(?=^## |(?![\s\S]))/gm)) {
    const [reading, exercise] = body.split(new RegExp('^### Apply ' + moduleId + '\\s*$', 'm'));
    if (!exercise) throw new Error('Missing Sales module exercise: ' + moduleId);
    const links = new Set([...reading.matchAll(/\[\[(\d{2}\.\d{2} - Sales - [^|#\]\n]+)/g)].map(match => match[1]));
    for (const note of links) {
      if (!filenames.includes(note + '.md')) continue;
      if (!lessonFiles.delete(note + '.md')) throw new Error('Repeated Sales lesson: ' + note);
      const title = note.slice('00.00 - Sales - '.length);
      topics.push(salesTopic(prefix + note, note.slice(0, 5), title, [
        ['recall', 'I answered the recall and transfer questions before reviewing the example and explained which fact supports my decision.'],
      ]));
    }
    const key = moduleId.toLowerCase();
    const exerciseNote = /^\*\*Practice\*\* — Finish the \[\[([^#|\]\n]+)#Complete the M\d{2} case exercise\|/m.exec(exercise)?.[1];
    topics.push(salesTopic(subjectId, key, `${moduleId} · ${name}`, [
      ['attempt', 'I completed the module practice output and recorded my decision with the evidence it uses.'],
      ['review', 'I compared my result with the exercise criteria and explained what would change the decision.'],
    ], {
      inline: true, anchor: 'progress-' + key,
      ...(exerciseNote ? {reviewId: prefix + exerciseNote} : {}),
    }));
  }
  if (lessonFiles.size) throw new Error('Unassigned Sales lessons: ' + [...lessonFiles].join(', '));
  if (!/^## (?:Mixed practice and subject checkpoint|Subject checkpoint)$/m.test(source)) {
    throw new Error('Missing Sales checkpoint: ' + folder);
  }
  const key = 'checkpoint-' + folder.slice(0, 2);
  topics.push(salesTopic(subjectId, key, 'Subject checkpoint', [
    ['deliverable', 'I completed the checkpoint and used the evidence carried forward from this subject.'],
    ['review', 'I checked the numbers or claims against their sources and named the next decision, owner or gap.'],
  ], {inline: true, anchor: 'progress-' + key}));
  return {title: folder, topics};
}

module.exports = function salesProgressPlugin() {
  const root = path.join(vaultRoot, 'Sales');
  return {
    name: 'preprev-sales-progress',
    getPathsToWatch: () => [path.join(root, '[0-9][0-9] */*.md')],
    loadContent() {
      const folders = fs.readdirSync(root, {withFileTypes: true})
        .filter(entry => entry.isDirectory() && /^\d{2} /.test(entry.name))
        .map(entry => entry.name).sort();
      return {
        indexId: 'Sales/00.00 - Sales - Reading Index',
        chapters: folders.map(folder => readSubject(root, folder)),
      };
    },
    contentLoaded({content, actions}) {
      actions.setGlobalData(content);
    },
  };
};
