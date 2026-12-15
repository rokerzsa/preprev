const path = require('node:path');
const courses = require('../courses.json');

const vaultPath = '../Revision Library';
const vaultRoot = path.resolve(__dirname, '../..', vaultPath);
const courseDirectories = courses.map((course) => course.directory);
const authoringDirectory = 'Sales/Authoring/';
const problemSolvingDirectory = 'Data Structures and Algorithm/03 Problem Solving';
const problemSolvingEntry = '00.00 - Problem Solving.md';
const interviewIndex = 'Interview Preparation/00.00 - Interview Preparation Index.md';
const excludedNotes = [
  'Interview Preparation/02.02 - Interview Preparation - Coding Mock Facilitator Guide.md',
];

function notePath(filePath) {
  return path.relative(vaultRoot, filePath).split(path.sep).join('/');
}

function isPublicNote(relativePath) {
  return relativePath.endsWith('.md') &&
    courseDirectories.includes(relativePath.split('/')[0]) &&
    !relativePath.startsWith(authoringDirectory) &&
    !excludedNotes.includes(relativePath);
}

function problemSolvingTitle(relativePath) {
  if (path.posix.dirname(relativePath) !== problemSolvingDirectory) return undefined;
  const stem = path.posix.basename(relativePath, '.md');
  return /^\d{2}\.\d{2} - .+/.test(stem) ? stem : undefined;
}

async function parseNoteFrontMatter(params) {
  const parsed = await params.defaultParseFrontMatter(params);
  const relativePath = notePath(params.filePath);
  if (!isPublicNote(relativePath)) return parsed;
  const frontMatter = { ...parsed.frontMatter };
  const title = problemSolvingTitle(relativePath);
  if (title) frontMatter.title = title;
  // Parentheses in a filename otherwise become route syntax during SSR.
  if (!frontMatter.slug && /[()]/.test(relativePath)) {
    frontMatter.slug = '/' + relativePath.replace(/\.md$/, '').replace(/[()]/g, '');
  }
  return { ...parsed, frontMatter };
}

module.exports = {
  authoringDirectory,
  vaultPath, vaultRoot, courseDirectories, interviewIndex, excludedNotes, notePath, isPublicNote, parseNoteFrontMatter,
  problemSolvingDirectory, problemSolvingEntry, problemSolvingTitle,
};
