const fs = require('node:fs');
const path = require('node:path');
const { createSlugger, DEFAULT_PARSE_FRONT_MATTER, parseMarkdownHeadingId } = require('@docusaurus/utils');
const { createProcessor } = require('@mdx-js/mdx');
const { default: gfm } = require('remark-gfm');
const { default: directive } = require('remark-directive');
const { toString } = require('mdast-util-to-string');
const { courseDirectories, excludedNotes, interviewIndex, isPublicNote, notePath, problemSolvingTitle, vaultRoot } = require('./public-notes');

const calloutMarker = /^\[!([a-z]+)\]([+-])?[ \t]*/i;
const calloutTypes = new Set(['abstract', 'example', 'hint', 'important', 'info', 'note', 'question', 'success', 'warning']);
// These notes refer to a historical archive absent from the current vault.
const archivedAuditReferences = new Map([
  ['Data Structures and Algorithm/Overall Roadmap.md', new Set(['Audit Index'])],
  ['Data Structures and Algorithm/Topic Coverage and Outcomes.md', new Set([
    'Audit Index',
    'Audit Summary and Repair Plan',
    '07 Broader DSA Coverage',
  ])],
  ['Data Structures and Algorithm/03 Problem Solving/00.01 - Topic Practice Map.md', new Set(['Audit Index'])],
]);
const textNode = (value) => ({ type: 'text', value });
const wikiPattern = /\[\[([^\]\r\n]+)\]\]/g;
const openWikiPipe = /\[\[[^\]\r\n|]+(?<!\\)\|/;
const parser = createProcessor({ format: 'md', remarkPlugins: [gfm, directive] });

function preprocessMarkdown({ filePath, fileContent }) {
  if (!isPublicNote(notePath(filePath)) || !openWikiPipe.test(fileContent)) {
    return fileContent;
  }
  // GFM identifies the table row even if a wiki label pipe is mistaken for a
  // cell boundary. Use row positions so ordinary prose and fences stay intact.
  const edits = [];
  const codeSpan = '(\x60+)[^\r\n]*?\\1(?!\x60)';
  const rowTokens = new RegExp(codeSpan + '|\\[\\[[^\\]\\r\\n]+\\]\\]', 'g');
  walk(parser.parse(fileContent), (node) => {
    if (node.type !== 'tableRow') return;
    const { start, end } = node.position;
    const raw = fileContent.slice(start.offset, end.offset);
    const escaped = raw.replace(rowTokens, (token) =>
      token.startsWith('[[') ? token.replace(/(?<!\\)\|/, '\\|') : token);
    if (escaped !== raw) edits.push([start.offset, end.offset, escaped]);
  });
  return edits.reverse().reduce(
    (content, [start, end, row]) => content.slice(0, start) + row + content.slice(end),
    fileContent,
  );
}

function walk(node, visit) {
  visit(node);
  node.children?.forEach((child) => walk(child, visit));
}

function restoreLiteralText(node, source) {
  if (node.type === 'html' && /^<[A-Z][A-Za-z0-9]*>$/.test(node.value)) {
    node.type = 'text';
  }
  if (node.type === 'textDirective') {
    node.type = 'text';
    node.value = source.slice(node.position.start.offset, node.position.end.offset);
    delete node.children;
    delete node.name;
    delete node.attributes;
  }
}

function key(value) {
  return value.trim().normalize('NFC').toLowerCase();
}

function addMatch(index, name, target) {
  const normalized = key(name);
  const matches = index.get(normalized) ?? new Set();
  matches.add(target);
  index.set(normalized, matches);
}

async function loadIndex() {
  const notes = new Map();
  const names = new Map();
  await Promise.all(courseDirectories.map(async (course) => {
    const files = await fs.promises.readdir(path.join(vaultRoot, course), {
      recursive: true,
      withFileTypes: true,
    });
    await Promise.all(files.filter((file) => file.isFile()).map(async (file) => {
      const filePath = path.join(file.parentPath, file.name);
      const relativePath = notePath(filePath);
      if (!isPublicNote(relativePath)) return;
      const fileContent = await fs.promises.readFile(filePath, 'utf8');
      const { frontMatter, content } = await DEFAULT_PARSE_FRONT_MATTER({ filePath, fileContent });
      notes.set(key(relativePath), {
        relativePath,
        content: preprocessMarkdown({ filePath, fileContent: content }),
      });
      addMatch(names, path.posix.basename(relativePath, '.md'), relativePath);
      for (const alias of frontMatter.aliases ?? []) {
        addMatch(names, alias, relativePath);
      }
    }));
  }));
  return { notes, names };
}

function findNote(index, from, target) {
  if (!target) return from;
  const name = target.replace(/\.md$/i, '');
  if (name.includes('/')) {
    const candidates = name.startsWith('/') ? [name.slice(1)] : [
      path.posix.join(path.posix.dirname(from), name),
      path.posix.join(from.split('/')[0], name),
      name,
    ];
    for (const candidate of candidates) {
      const match = index.notes.get(key(candidate + '.md'));
      if (match) return match.relativePath;
    }
  } else {
    const matches = index.names.get(key(name));
    if (matches?.size === 1) return matches.values().next().value;
    if (matches?.size > 1) throw new Error('ambiguous note: ' + [...matches].sort().join(', '));
  }
  throw new Error('note not found in the public library: ' + target);
}

function indexHeadings(note) {
  if (note.headings) return note.headings;
  const slugs = createSlugger();
  const headings = new Map();
  walk(parser.parse(note.content), (node) => {
    restoreLiteralText(node, note.content);
    if (node.type !== 'heading') return;
    node.children.forEach((child) => restoreLiteralText(child, note.content));
    const headingNodes = node.children.filter((child) => child.type !== 'html');
    const { id, text } = parseMarkdownHeadingId(toString(headingNodes));
    addMatch(headings, text, id ?? slugs.slug(text));
  });
  note.headings = headings;
  return headings;
}

function resolveWiki(index, from, reference) {
  const [noteName, ...headingParts] = reference.trim().split('#');
  const target = findNote(index, from, noteName);
  let fragment = '';
  if (headingParts.length > 0) {
    const heading = headingParts.join('#');
    const matches = indexHeadings(index.notes.get(key(target))).get(key(heading));
    if (!matches) throw new Error('heading not found in ' + target + ': ' + heading);
    if (matches.size > 1) throw new Error('ambiguous heading in ' + target + ': ' + heading);
    fragment = '#' + encodeURIComponent(matches.values().next().value);
  }
  if (!noteName) return fragment;
  const relative = path.posix.relative(path.posix.dirname(from), target);
  return relative.split('/').map(encodeURIComponent).join('/') + fragment;
}

// Preserve inline formatting within wiki labels, including bold topic numbers.
function transformWikiLinks(parent, resolve) {
  if (!parent.children || parent.type === 'link' || parent.type === 'linkReference') return;
  const children = [];
  let pending = [];
  function flush() {
    if (pending.length === 0) return;
    const inline = [];
    const literal = pending.map((child) => {
      if (child.type === 'text') return child.value;
      const token = '\u0000' + inline.length + '\u0000';
      inline.push(child);
      return token;
    }).join('');
    function phrasing(value) {
      return value.split(/\u0000(\d+)\u0000/).flatMap((piece, i) =>
        i % 2 === 1 ? [inline[Number(piece)]] : piece ? [textNode(piece)] : []);
    }
    let start = 0;
    for (const match of literal.matchAll(wikiPattern)) {
      const [reference, label] = match[1].split(/\|([\s\S]*)/);
      if (reference.includes('\u0000')) continue;
      children.push(...phrasing(literal.slice(start, match.index)));
      const linkLabel = phrasing(label ?? reference);
      const url = resolve(reference, match[0], pending[0]);
      if (url === null) {
        children.push(...linkLabel, textNode(' (unavailable)'));
      } else {
        children.push({ type: 'link', url, children: linkLabel });
      }
      start = match.index + match[0].length;
    }
    children.push(...(start ? phrasing(literal.slice(start)) : pending));
    pending = [];
  }
  for (const child of parent.children) {
    if (['text', 'inlineCode', 'strong', 'emphasis'].includes(child.type)) {
      pending.push(child);
    } else {
      flush();
      children.push(child);
    }
  }
  flush();
  parent.children = children;
}

function htmlElement(tag, children, properties = {}) {
  return { type: 'obsidianElement', data: { hName: tag, hProperties: properties }, children };
}

function transformCallout(node) {
  const paragraph = node.children?.[0];
  const first = paragraph?.children?.[0];
  if (node.type !== 'blockquote' || paragraph?.type !== 'paragraph' || first?.type !== 'text') return;
  const marker = calloutMarker.exec(first.value);
  if (!marker) return;
  const type = marker[1].toLowerCase();
  if (!calloutTypes.has(type)) return;

  first.value = first.value.slice(marker[0].length);
  const title = [];
  while (paragraph.children.length > 0) {
    const child = paragraph.children[0];
    const newline = child.type === 'text' ? child.value.indexOf('\n') : -1;
    if (newline !== -1) {
      title.push(textNode(child.value.slice(0, newline)));
      child.value = child.value.slice(newline + 1);
      break;
    }
    title.push(paragraph.children.shift());
  }
  if (!title.some((child) => child.type !== 'text' || child.value.trim())) {
    title.splice(0, title.length, textNode(type[0].toUpperCase() + type.slice(1)));
  }
  if (paragraph.children.length === 0) node.children.shift();

  const folded = Boolean(marker[2]);
  const properties = { className: ['obsidian-callout', 'obsidian-callout--' + type] };
  if (marker[2] === '+') properties.open = true;
  Object.assign(node, htmlElement(folded ? 'details' : 'aside', [
    htmlElement(folded ? 'summary' : 'p', title, { className: ['obsidian-callout-title'] }),
    htmlElement('div', node.children, { className: ['obsidian-callout-body'] }),
  ], properties));
}

function omitFacilitatorItem(node, currentPath) {
  if (node.type !== 'list' || currentPath !== interviewIndex) return;
  node.children = node.children.filter((item) => {
    let excluded = false;
    walk(item, (child) => {
      if (child.type !== 'link') return;
      const target = path.posix.join(path.posix.dirname(currentPath), decodeURIComponent(child.url));
      if (excludedNotes.includes(target)) excluded = true;
    });
    return !excluded;
  });
}

function obsidianCompatibility() {
  let setup;
  const reportedArchivedAudit = new Set();
  return async (tree, file) => {
    const currentPath = notePath(file.path);
    if (!isPublicNote(currentPath)) return;
    setup ??= loadIndex();
    const index = await setup;
    const resolve = (reference, token, node) => {
      if (archivedAuditReferences.get(currentPath)?.has(reference) &&
          !index.names.has(key(reference))) {
        const reportKey = currentPath + ':' + reference;
        if (!reportedArchivedAudit.has(reportKey)) {
          reportedArchivedAudit.add(reportKey);
          console.warn(currentPath + ': ' + reference + ' is absent from the vault; showing its references as plain text.');
        }
        return null;
      }
      try {
        return resolveWiki(index, currentPath, reference);
      } catch (error) {
        throw new Error(currentPath + ':' + (node.position?.start.line ?? '?') +
          ' ' + token + ': ' + error.message, { cause: error });
      }
    };
    walk(tree, (node) => {
      omitFacilitatorItem(node, currentPath);
      restoreLiteralText(node, String(file.value));
      // Obsidian can link to a full heading using a URL-encoded fragment.
      if (node.type === 'link' && node.url.startsWith('#') && node.url.includes('%20')) {
        const heading = decodeURIComponent(node.url);
        if (indexHeadings(index.notes.get(key(currentPath))).has(key(heading.slice(1)))) {
          node.url = resolve(heading, node.url, node);
        }
      }
    });
    walk(tree, (node) => transformWikiLinks(node, resolve));
    walk(tree, transformCallout);
    const title = problemSolvingTitle(currentPath);
    const heading = tree.children.find((node) => node.type === 'heading' && node.depth === 1);
    if (title && heading && !/^\d{2}\.\d{2} - /.test(toString(heading))) {
      heading.children.unshift(textNode(title.slice(0, 8)));
    }
  };
}

module.exports = { obsidianCompatibility, preprocessMarkdown };
