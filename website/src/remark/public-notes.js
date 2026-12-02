const path = require('node:path');

const vaultPath = '../Revision Library';
const vaultRoot = path.resolve(__dirname, '../..', vaultPath);
const courseDirectories = [
  'Core Java - Syntax and Basic Coding',
  'Data Structures and Algorithm',
  'Design Pattern and System Design',
  'Graph Theory',
  'Interview Preparation',
];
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
    !excludedNotes.includes(relativePath);
}

async function parseNoteFrontMatter(params) {
  const parsed = await params.defaultParseFrontMatter(params);
  const relativePath = notePath(params.filePath);
  if (!isPublicNote(relativePath) || parsed.frontMatter.slug || !/[()]/.test(relativePath)) {
    return parsed;
  }
  // Parentheses in a filename otherwise become route syntax during SSR.
  const slug = '/' + relativePath.replace(/\.md$/, '').replace(/[()]/g, '');
  return { ...parsed, frontMatter: { ...parsed.frontMatter, slug } };
}

module.exports = {
  vaultPath, vaultRoot, courseDirectories, interviewIndex, excludedNotes, notePath, isPublicNote, parseNoteFrontMatter,
};
