function readProblemChapterTitles(markdown) {
  const sequence = markdown.split(/^## Numbered reading sequence\r?$/m)[1]?.split(/^## /m)[0];
  if (!sequence) throw new Error('Missing numbered reading sequence in Problem Solving index');
  return new Map([...sequence.matchAll(/^### (\d{2}) · (.+)$/gm)]
    .map(([, number, title]) => [number, title.trim()]));
}

function coldDirectory(markdown) {
  const parts = markdown.split(/^## Cold attempt directory[ \t]*\r?$/m);
  if (parts.length !== 2) throw new Error('Expected one Cold attempt directory');
  const [directory, nextSection] = parts[1].split(/^## /m, 2);
  if (!nextSection) throw new Error('Truncated Cold attempt directory');
  const entries = new Map();
  for (const row of directory.split(/\r?\n/)) {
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

module.exports = {coldDirectory, readProblemChapterTitles};
