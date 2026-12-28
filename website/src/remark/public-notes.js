const path = require('node:path');
const { createSlugger } = require('@docusaurus/utils');
const courses = require('../courses.json');

const vaultPath = '../Revision Library';
const vaultRoot = path.resolve(__dirname, '../..', vaultPath);
const courseDirectories = courses.map((course) => course.directory);
// Registration admits reader lessons. SQL planning and editorial records stay private.
function publicationRules(directories) {
  const sql = 'SQL and PostgreSQL Engineering';
  const authoringDirectories = ['Sales/Authoring/', 'Marketing/docs/revision plan/'];
  if (!directories.includes(sql)) authoringDirectories.push(sql + '/');
  const excludedNotes = [
    'Distributed Systems/syllabus.md',
    'Interview Preparation/02.02 - Interview Preparation - Coding Mock Facilitator Guide.md',
    ...['Beginner Chapter Plan', 'Intermediate Chapter Plan', 'Advanced Chapter Plan',
      'Case Studies and Evidence', 'Writing and Delivery Plan']
      .map((name, i) => sql + '/00.0' + (i + 1) + ' - ' + sql + ' - ' + name + '.md'),
    ...[
      'End-to-end editorial review',
      'Final quality review',
      'Concept revision review',
      'Companion collection review',
      'Phase 7 review of all 141 chapters',
      'Chapter evidence register',
      'Prioritized expansion plan',
      'Correctness and expansion review',
      'Domain cases and navigation review',
    ].map((name, i) => `${sql}/09 Domain Journeys/09.${String(i + 2).padStart(2, '0')} - ${sql} - ${name}.md`),
  ];
  function isAuthoringNote(relativePath) {
    return authoringDirectories.some(directory => relativePath.startsWith(directory));
  }
  function isPublicNote(relativePath) {
    return relativePath.endsWith('.md') && directories.includes(relativePath.split('/')[0]) &&
      !isAuthoringNote(relativePath) && !excludedNotes.includes(relativePath);
  }
  return {authoringDirectories, isAuthoringNote, excludedNotes, isPublicNote};
}
const {authoringDirectories, isAuthoringNote, excludedNotes, isPublicNote} = publicationRules(courseDirectories);
const problemSolvingDirectory = 'Data Structures and Algorithm/03 Problem Solving';
const problemSolvingEntry = '00.00 - Problem Solving.md';
const interviewIndex = 'Interview Preparation/00.00 - Interview Preparation Index.md';

function notePath(filePath) {
  return path.relative(vaultRoot, filePath).split(path.sep).join('/');
}

function problemSolvingTitle(relativePath) {
  if (path.posix.dirname(relativePath) !== problemSolvingDirectory) return undefined;
  const stem = path.posix.basename(relativePath, '.md');
  return /^\d{2}\.\d{2} - .+/.test(stem) ? stem : undefined;
}

// Module decisions live inside the subject overview. The next file in the
// sidebar would skip the decision, including the final Marketing assessment.
function setMarketingNavigation(relativePath, content, frontMatter) {
  if (!relativePath.startsWith('Marketing/') || frontMatter.pagination_next !== undefined) return;
  const routes = [...content.matchAll(/^\*\*Continue\*\* → \[\[([^\]|#]+)(?:#([^\]|]+))?\|([^\]]+)\]\]/gm)];
  if (routes.length > 1) {
    // A subject has separate paths out of its two decisions and checkpoint.
    // A single Next button here would send returning learners back to lesson 1.
    frontMatter.pagination_next = null;
    return;
  }
  const [, note, heading, title] = routes[0] ?? [];
  if (!heading || !/^M\d{2} decision$/.test(title)) return;
  frontMatter.pagination_next = path.posix.join(path.posix.dirname(relativePath), note);
  frontMatter.marketingDecision = { title, anchor: createSlugger().slug(heading) };
}

async function parseNoteFrontMatter(params) {
  const parsed = await params.defaultParseFrontMatter(params);
  const relativePath = notePath(params.filePath);
  if (!isPublicNote(relativePath)) return parsed;
  const frontMatter = { ...parsed.frontMatter };
  setMarketingNavigation(relativePath, parsed.content, frontMatter);
  const title = problemSolvingTitle(relativePath);
  if (title) frontMatter.title = title;
  // Parentheses in a filename otherwise become route syntax during SSR.
  if (!frontMatter.slug && /[()]/.test(relativePath)) {
    frontMatter.slug = '/' + relativePath.replace(/\.md$/, '').replace(/[()]/g, '');
  }
  return { ...parsed, frontMatter };
}

module.exports = {
  publicationRules,
  authoringDirectories, isAuthoringNote,
  vaultPath, vaultRoot, courseDirectories, interviewIndex, excludedNotes, notePath, isPublicNote, parseNoteFrontMatter,
  problemSolvingDirectory, problemSolvingEntry, problemSolvingTitle,
};
