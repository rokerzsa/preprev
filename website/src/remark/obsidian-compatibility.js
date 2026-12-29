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
      children.push({ type: 'link', url, children: linkLabel });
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

const interviewBank = 'SDE II Interview Questions and Answers/';
const numberedQuestion = /^[a-z][a-z0-9]+-\d{3}$/;

function addInterviewProgress(tree, currentPath) {
  if (!currentPath.startsWith(interviewBank)) return;
  const relativePath = currentPath.slice(interviewBank.length);
  if (relativePath.endsWith(' Interview Index.md') && relativePath.split('/').length === 3) {
    const ids = new Set();
    walk(tree, node => {
      if (node.type !== 'link') return;
      const id = node.url.split('#')[1];
      if (numberedQuestion.test(id ?? '') && toString(node).toLowerCase() === id) ids.add(id);
    });
    if (ids.size) {
      tree.children.splice(1, 0, htmlElement('interview-bank-progress', [], {'data-question-ids': [...ids].join(',')}));
    }
    return;
  }
  const [directory, filename] = relativePath.split('/');
  const fileNumber = /^(\d{2}) - /.exec(filename ?? '')?.[1];
  const incidentNumber = /^06 Cloud and Operations\/Incident Simulations\/(0[1-8]) - /.exec(relativePath)?.[1];
  const firstEvidence = incidentNumber && tree.children.find(node =>
    node.type === 'obsidianElement' && node.data.hName === 'details' &&
    node.data.hProperties.className?.includes('obsidian-callout--info'));
  const panel = (id, label, kind) => htmlElement('interview-question-progress', [], {
    'data-question-id': id,
    'data-question-label': label,
    'data-question-kind': kind,
  });

  tree.children = tree.children.flatMap((node, index, nodes) => {
    if (node.type === 'heading' && node.depth === 2) {
      const heading = toString(node);
      if (directory === '09 Cross-Domain Grilling' && fileNumber) {
        const turn = /^Turn (\d+) · /.exec(heading)?.[1];
        if (turn) return [node, panel(`connected-${fileNumber}-${turn}`, `Turn ${turn}`, 'spoken')];
      }
      if (directory === '08 HR and Managerial Rounds' && fileNumber) {
        const question = /^(\d+) · /.exec(heading)?.[1];
        if (question) return [node, panel(`conversation-${fileNumber}-${question}`, `Question ${question}`, 'spoken')];
      }
      if (directory === '10 Preparation Templates' && fileNumber && heading === 'Try the worksheet') {
        return [node, panel(`worksheet-${fileNumber}`, 'Private worksheet', 'worksheet')];
      }
    }
    if (node === firstEvidence) {
      return [panel('incident-' + incidentNumber, 'Incident rehearsal', 'incident'), node];
    }
    if (node.type !== 'paragraph') return [node];
    const heading = nodes[index - 2];
    if (heading?.type !== 'heading' || heading.depth !== 2 || nodes[index - 1].type !== 'paragraph') return [node];
    const questionId = toString(heading).toLowerCase();
    if (!numberedQuestion.test(questionId)) return [node];
    return [node, panel(questionId, questionId.toUpperCase(), 'numbered')];
  });
}

function addAiDirectoryProgress(tree, currentPath) {
  if (currentPath !== 'AI Engineering/00.01 - AI Engineering - Topic directory.md') return;
  const seen = new Set();
  tree.children = tree.children.map(node => {
    if (node.type !== 'list') return node;
    const ids = [];
    for (const item of node.children) {
      const paragraph = item.children[0];
      const link = paragraph?.children?.[0];
      if (link?.type !== 'link') continue;
      const label = toString(link);
      const id = /^([1-8]\.\d{2}) · /.exec(label)?.[1];
      if (!id) continue;
      if (seen.has(id)) throw new Error('Duplicate AI Engineering directory cue: ' + id);
      seen.add(id);
      ids.push(id);
      paragraph.children.push(htmlElement('ai-directory-cue', [], {'data-cue-id': id, 'data-cue-label': label}));
    }
    return ids.length ? htmlElement('ai-directory-list', [node], {'data-cue-ids': ids.join(',')}) : node;
  });
}

function addLeadershipQuestionProgress(tree, currentPath, source) {
  const root = 'Amazon Leadership Principles/';
  const review = '03.03 - Amazon Leadership Principles - Review an Attempt.md';
  const seen = new Set();
  const register = number => {
    if (!number || seen.has(number)) throw new Error('Invalid leadership question number: ' + number);
    seen.add(number);
  };
  if (currentPath === root + '03.02 - Amazon Leadership Principles - Mixed Question Practice.md') {
    const prompts = tree.children.find(node => node.type === 'list' && node.ordered);
    const lines = source.split(/\r?\n/);
    for (const item of prompts.children) {
      const number = /^\s*(\d+)\./.exec(lines[item.position.start.line - 1])?.[1];
      register(number);
      item.children.push(htmlElement('leadership-question-progress', [{
        type: 'paragraph',
        children: [{type: 'link', url: review + '#leadership-review-' + number, children: [textNode('Open the matching review')]}],
      }], {'data-question-number': number}));
    }
  } else if (currentPath === root + review) {
    const table = tree.children.find(node => node.type === 'table' && toString(node.children[0].children[0]) === 'No.');
    for (const row of table.children.slice(1)) {
      const number = toString(row.children[0]);
      if (!/^\d+$/.test(number)) throw new Error('Invalid leadership review row: ' + number);
      register(number);
      row.children.at(-1).children.push(htmlElement('leadership-review-target', [], {'data-question-number': number}));
    }
  }
}

function addMarketingProgress(tree, currentPath) {
  if (!currentPath.startsWith('Marketing/')) return;
  const subject = /^Marketing\/\d{2} [^/]+\/(\d{2})\.00 - Marketing - /.exec(currentPath)?.[1];
  const independent = {
    'Check A · Who funds the discount?': 'check-a',
    'Check B · Can everyone answer?': 'check-b',
    'Check C · Recover a missed pickup': 'check-c',
    'Compare a stated ceiling with a priced choice': 'check-d',
    'Check E · Reconcile receipts, transfers and real costs': 'check-e',
    'M12 Check F — correct the promise and preserve access': 'check-f-claim',
    'Check F · Keep access and correct the claim': 'check-f-access',
    'Check G · Compare discounted customer cohorts': 'check-g',
    'Check H — campaign return and the total forecast': 'check-h',
    'Independent transfer — regional food producer': 'food-route',
    'How to assess the final strategy': 'final-assessment',
  };
  tree.children = tree.children.flatMap(node => {
    if (node.type !== 'heading') return [node];
    const heading = toString(node);
    const module = subject && /^(M\d{2})(?: module check\b| · Mixed decision$)/.exec(heading)?.[1];
    const key = module?.toLowerCase() ?? (subject && heading === 'Subject project checkpoint' ? 'checkpoint-' + subject : independent[heading]);
    return key ? [node, htmlElement('marketing-progress', [], {'data-progress-anchor': 'progress-' + key})] : [node];
  });
}

function addSalesProgress(tree, currentPath) {
  const note = /^Sales\/\d{2} [^/]+\/(\d{2})\.(\d{2}) - Sales - /.exec(currentPath);
  if (!note) return;
  const [, subject, lesson] = note;
  tree.children = tree.children.flatMap(node => {
    if (node.type !== 'heading') return [node];
    const heading = toString(node);
    const module = lesson === '00'
      ? /^Apply (M\d{2})$/.exec(heading)?.[1]
      : /^Complete the (M\d{2}) case exercise$/.exec(heading)?.[1];
    const checkpoint = lesson === '00' && /^(?:Mixed practice and subject checkpoint|Subject checkpoint)$/.test(heading);
    const key = module?.toLowerCase() ?? (checkpoint ? 'checkpoint-' + subject : undefined);
    return key ? [node, htmlElement('sales-progress', [], {'data-progress-anchor': 'progress-' + key})] : [node];
  });
}

function obsidianCompatibility() {
  let setup;
  return async (tree, file) => {
    const currentPath = notePath(file.path);
    if (!isPublicNote(currentPath)) return;
    setup ??= loadIndex();
    const index = await setup;
    const resolve = (reference, token, node) => {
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
    addInterviewProgress(tree, currentPath);
    addAiDirectoryProgress(tree, currentPath);
    if (currentPath.startsWith('Amazon Leadership Principles/')) addLeadershipQuestionProgress(tree, currentPath, String(file.value));
    addMarketingProgress(tree, currentPath);
    addSalesProgress(tree, currentPath);
    const title = problemSolvingTitle(currentPath);
    const heading = tree.children.find((node) => node.type === 'heading' && node.depth === 1);
    if (title && heading && !/^\d{2}\.\d{2} - /.test(toString(heading))) {
      heading.children.unshift(textNode(title.slice(0, 8)));
    }
  };
}

module.exports = { obsidianCompatibility, preprocessMarkdown };
