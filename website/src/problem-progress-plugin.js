const fs = require('node:fs');
const path = require('node:path');
const {coldDirectory, readProblemChapterTitles} = require('./problem-sequence');
const {vaultRoot, problemSolvingDirectory, problemSolvingEntry} = require('./remark/public-notes');
const problemIds = require('./dsaProblemIds');

module.exports = function problemProgressPlugin() {
  const indexPath = path.join(vaultRoot, problemSolvingDirectory, problemSolvingEntry);

  return {
    name: 'preprev-problem-progress',
    getPathsToWatch: () => [indexPath],
    loadContent() {
      const index = fs.readFileSync(indexPath, 'utf8');
      const chapterTitles = readProblemChapterTitles(index);
      const problems = coldDirectory(index);
      const byTitle = new Map();
      const legacyNumbers = new Set();
      for (const [id, {title, legacyNumber}] of Object.entries(problemIds)) {
        if (byTitle.has(title) || (legacyNumber && legacyNumbers.has(legacyNumber))) {
          throw new Error('Ambiguous problem progress ID: ' + id);
        }
        if (legacyNumber) legacyNumbers.add(legacyNumber);
        byTitle.set(title, {id, legacyNumber});
      }
      for (const number of problems.keys()) {
        if (!chapterTitles.has(number.slice(0, 2))) throw new Error('Missing problem chapter for ' + number);
      }
      const chapters = Array.from(chapterTitles, ([chapter, title]) => ({
        number: chapter,
        title: chapter + ' · ' + title,
        problems: Array.from(problems)
          .filter(([number]) => number.startsWith(chapter + '.'))
          .map(([, filename]) => {
            const title = filename.slice(8);
            const identity = byTitle.get(title);
            if (!identity) throw new Error('Missing progress ID for ' + filename);
            return {...identity, title, docId: problemSolvingDirectory + '/' + filename};
          }),
      })).filter(chapter => chapter.problems.length);
      return {
        indexId: problemSolvingDirectory + '/' + path.basename(problemSolvingEntry, '.md'),
        chapters,
      };
    },
    contentLoaded({content, actions}) {
      actions.setGlobalData(content);
    },
  };
};
