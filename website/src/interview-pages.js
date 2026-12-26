// Build short, title-free views from the same public Markdown as the course site.
// These pages are for read-only clients. No question generation or session data here.
const { createHash } = require('node:crypto');
const pins = require('./interview-prompts.json');
const fs = require('node:fs');
const path = require('node:path');
const {
  vaultRoot, isPublicNote, problemSolvingDirectory, problemSolvingEntry,
} = require('./remark/public-notes');
const sources = require('../../skills/practice-interview/references/sources.json');

function readNote(file) {
  if (!isPublicNote(file) || path.posix.normalize(file) !== file || /[\\:%?#]/.test(file)) {
    throw new Error('Unexpected interview source ' + file);
  }
  return fs.readFileSync(path.join(vaultRoot, file), 'utf8').replaceAll('\r\n', '\n');
}

function coldDirectory(markdown) {
  const parts = markdown.split(/^## Cold attempt directory[ \t]*$/m);
  if (parts.length !== 2) throw new Error('Expected one Cold attempt directory');
  const [directory, nextSection] = parts[1].split(/^## /m, 2);
  if (!nextSection) throw new Error('Truncated Cold attempt directory');
  const entries = new Map();
  for (const row of directory.split('\n')) {
    if (!row.startsWith('- ')) continue;
    const match = /^- \*\*((?!00|99)\d{2}\.(?!00)\d{2})\*\* · \[\[(\1 - [^\]|]+)\|[^\]]+\]\]$/.exec(row);
    if (!match || /[\\/:?#%]|\.\./.test(match[2]) || entries.has(match[1])) {
      throw new Error('Unsafe or ambiguous Cold attempt row ' + row);
    }
    entries.set(match[1], match[2]);
  }
  if (!entries.size) throw new Error('Empty Cold attempt directory');
  return entries;
}

function extractPrompt(key, note) {
  // Require known boundaries so a change in note format cannot publish the solution.
  let match;
  // Offline banks use stable Q-prefixed IDs. Public source keys remain restricted below.
  if (/^(?:[ALJWSDRTVUFH]\d{2}|Q[A-Z0-9]+-\d{3})$/.test(key)) {
    // Pin reviewed prompt text so reordering or editing cannot silently remap an exercise.
    const section = key.startsWith('A') ? 'Prompts' : key;
    const blocks = note.split(new RegExp('^## ' + section + '$', 'm'));
    if (blocks.length !== 2 || !/^## /m.test(blocks[1])) throw new Error('Invalid boundary for ' + key);
    let prompt = blocks[1].split(/^## /m)[0].trim();
    if (key.startsWith('A')) {
      const rows = prompt.split('\n');
      if (rows.length !== 32 || rows.some((row, i) => !row.startsWith((i + 1) + '. '))) {
        throw new Error('Invalid practice numbering');
      }
      prompt = rows[Number(key.slice(1)) - 1]?.replace(/^\d+\. /, '');
    }
    if (!prompt || createHash('sha256').update(prompt).digest('hex') !== pins[key]) {
      throw new Error('Unreviewed prompt for ' + key);
    }
    match = [null, prompt];
  } else if (/^[C0-9]/.test(key)) {
    match = /^## (?:Contract|Prompt)\n([\s\S]*?)^(?:> \[!important\]|##) Try first$/m.exec(note);
  } else if (key.startsWith('G')) {
    match = /^## Prompt\n([\s\S]*?)^## /m.exec(note);
  } else if (key.startsWith('M')) {
    match = /^\[\[09\.00 - [^\n]+\n\n([^\n]+)\n\n## HLD /m.exec(note);
  } else if (key.startsWith('P')) {
    match = /^\*\*(?:Prompt|Initial report)\.\*\* ([^\n]+)$/m.exec(note);
  } else if (key === 'B01') {
    match = /^## Choose a story\n([\s\S]*?)^## Copyable story template$/m.exec(note);
  }
  const prompt = match?.[1].trim();
  if (!prompt || /^(?:#|>|~~~(?!text$|$)|---)|https?:\/\/|\[\[[^\n]*\||PREPREV (BEGIN|END)/m.test(prompt)) {
    throw new Error('Missing or unsafe public prompt for ' + key);
  }
  return prompt;
}

// Leave room for reader formatting within an 8 KB preview. Reserve the same
// space for markup and markers in preview and production so page breaks agree.
const pageBudget = 6000;
const bodyBudget = pageBudget - 400;
const escapeHtml = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');

function splitPages(key, text) {
  const parts = [];
  let body = '';
  let bytes = 0;
  // Count escaped UTF-8 bytes, but split the original text at a code point.
  for (const character of text) {
    const size = Buffer.byteLength(escapeHtml(character));
    while (bytes + size > bodyBudget) {
      let end = body.lastIndexOf('\n') + 1;
      if (!end && key.startsWith('catalog')) throw new Error('Oversized catalog row in ' + key);
      if (!end) end = body.lastIndexOf(' ') + 1 || body.length;
      parts.push(body.slice(0, end));
      body = body.slice(end);
      bytes = Buffer.byteLength(escapeHtml(body));
    }
    body += character;
    bytes += size;
  }
  parts.push(body);
  return parts;
}

function renderPages(key, text, revision) {
  if (!text.trim() || /PREPREV (BEGIN|END)/.test(text)) throw new Error('Invalid page content for ' + key);
  const parts = splitPages(key, text);
  const pages = new Map();
  parts.forEach((part, index) => {
    const file = index === 0 ? key : key + '-p' + (index + 1);
    const position = ' PART ' + (index + 1) + '/' + parts.length;
    const html = [
      '<!doctype html><html lang="en"><meta charset="utf-8"><title>Interview practice</title>',
      '<meta name="robots" content="noindex"><main>',
      '<p>PREPREV BEGIN ' + key + ' master ' + revision + position + '</p>',
      '<pre style="white-space:pre-wrap">' + escapeHtml(part) + '</pre>',
      '<p>PREPREV END ' + key + position + '</p></main></html>',
    ].join('\n');
    if (Buffer.byteLength(html) > pageBudget) throw new Error('Interview page exceeds budget: ' + file);
    pages.set(file, html);
  });
  return pages;
}

function interviewPages(revision) {
  if (revision !== 'preview' && !/^[0-9a-f]{40}$/.test(revision)) throw new Error('Invalid build revision');
  if (sources.Catalog !== problemSolvingDirectory + '/' + problemSolvingEntry) {
    throw new Error('Unexpected coding catalog');
  }
  const index = readNote(sources.Catalog);
  const cold = coldDirectory(index);
  const pages = new Map();
  function add(key, text) {
    for (const [file, html] of renderPages(key, text, revision)) pages.set(file, html);
  }
  const aliases = new Map();
  for (const [key, file] of Object.entries(sources)) {
    if (key === 'Catalog') continue;
    if (!/^[CGMPBALJWSDRTVUFH]\d{2}$/.test(key)) throw new Error('Unknown source key ' + key);
    if (key.startsWith('C')) {
      const number = path.posix.basename(file).slice(0, 5);
      if (aliases.has(number) || file !== problemSolvingDirectory + '/' + cold.get(number) + '.md') {
        throw new Error('Coding key must identify one Cold attempt: ' + key);
      }
      aliases.set(number, key);
    }
    add(key, extractPrompt(key, readNote(file)));
  }
  const chapters = new Map();
  for (const [number, name] of cold) {
    const chapter = number.slice(0, 2);
    if (!chapters.has(chapter)) chapters.set(chapter, []);
    const key = aliases.get(number);
    chapters.get(chapter).push(key ? name + ' | ' + key : name);
    if (key) continue;
    const note = readNote(problemSolvingDirectory + '/' + name + '.md');
    add(number, extractPrompt(number, note));
  }
  // The reading sequence supplies topic labels only. All exercise numbers,
  // filenames and aliases must still come from the Cold attempt directory.
  const sequence = index.split(/^## Numbered reading sequence[ \t]*$/m)[1]?.split(/^## /m)[0] ?? '';
  const topics = new Map();
  for (const [, chapter, label] of sequence.matchAll(/^### (\d{2}) · ([^|\n]+)$/gm)) {
    if (topics.has(chapter)) throw new Error('Ambiguous catalog topic ' + chapter);
    topics.set(chapter, label);
  }
  const listing = [];
  for (const [chapter, rows] of chapters) {
    if (!topics.has(chapter)) throw new Error('Missing catalog topic ' + chapter);
    const key = 'catalog-' + chapter;
    listing.push(key + ' | ' + topics.get(chapter));
    add(key, rows.join('\n'));
  }
  add('catalog', listing.join('\n'));
  return pages;
}

function buildRevision(env, expected) {
  const production = env.GITHUB_REPOSITORY === 'rokerzsa/preprev' && env.GITHUB_REF === 'refs/heads/master';
  if (production && expected !== undefined && expected !== env.GITHUB_SHA) {
    throw new Error('Expected revision differs from the Pages commit');
  }
  if (!production && expected === undefined) return 'preview';
  const sha = production ? env.GITHUB_SHA : expected;
  if (!/^[0-9a-f]{40}$/.test(sha)) throw new Error('Expected a full production commit');
  return sha;
}

function verifyExports(output, pages) {
  // Compare against a fresh render from source, never a revision inferred from the files.
  const files = new Set(fs.readdirSync(output).filter(name => name.endsWith('.html')));
  for (const [key, expected] of pages) {
    const file = key + '.html';
    if (!files.delete(file) || fs.readFileSync(path.join(output, file), 'utf8') !== expected) {
      throw new Error('Missing or mismatched interview export: ' + file);
    }
  }
  if (files.size) throw new Error('Unexpected interview export: ' + [...files].join(', '));
}

if (require.main === module) {
  const [mode, folder, expected] = process.argv.slice(2);
  if (mode !== undefined && (mode !== '--check' || !folder || process.argv.length > 5)) {
    throw new Error('Usage: interview-pages.js [--check directory [commit]]');
  }
  const pages = interviewPages(buildRevision(process.env, expected));
  const output = folder || path.resolve(__dirname, '../build/interview');
  if (!mode) {
    fs.mkdirSync(output, { recursive: true });
    for (const [key, html] of pages) fs.writeFileSync(path.join(output, key + '.html'), html);
  }
  verifyExports(output, pages);
  console.log((mode ? 'Verified ' : 'Generated and verified ') + pages.size + ' interview pages.');
}

module.exports = { buildRevision, coldDirectory, extractPrompt, interviewPages, readNote, renderPages, verifyExports };
