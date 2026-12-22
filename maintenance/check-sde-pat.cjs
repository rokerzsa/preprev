// Execute the actual Java examples embedded in the pattern interviews.
const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const {execFileSync} = require('node:child_process');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..', 'Revision Library/SDE II Interview Questions and Answers/05 Design/18 Design Patterns/');
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'sde-patterns-'));
try {
  const classes = [];
  const patterns = new Set();
  for (const name of fs.readdirSync(root).filter(n => n.endsWith('.md') && !n.startsWith('00'))) {
    const md = fs.readFileSync(path.join(root, name), 'utf8').replaceAll('\r', '');
    for (const [, pattern] of md.matchAll(/\[([A-Za-z ]+) walkthrough\]/g)) patterns.add(pattern);
    const examples = [...md.matchAll(/^> ~~~java\n([\s\S]+?)^> ~~~$/gm)];
    assert.equal(examples.length, (md.match(/~~~java/g) || []).length);
    for (const [,block] of examples) {
      const source = block.replace(/^> ?/gm, '');
      const cls = source.match(/^class (\w+)/m)[1];
      assert(!classes.includes(cls));
      assert.match(source, /\bassert /);
      classes.push(cls);
      fs.writeFileSync(path.join(temp, cls + '.java'), source);
    }
  }
  assert(classes.includes('Checkout'));
  if (process.argv.includes('--complete')) assert.equal(patterns.size, 23);
  const run = (exe,args) => execFileSync(exe, args, {cwd:temp,stdio:'inherit',timeout:30000});
  run('javac', ['--release','21','-encoding','UTF-8', ...classes.map(c=>c+'.java')]);
  for (const cls of classes) run('java',['-ea','-cp','.',cls]);
  console.log('Passed Java 21 examples:',classes.join(', '), 'Patterns linked:',patterns.size);
} finally {
  fs.rmSync(temp,{recursive:true,force:true});
}
