// Execute the actual Java examples embedded in the LLD interviews.
const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const {execFileSync} = require('node:child_process');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname, '..', 'Revision Library/SDE II Interview Questions and Answers/05 Design/19 Low-Level Design/');
const temp = fs.mkdtempSync(path.join(os.tmpdir(), 'sde-lld-'));
try {
  const classes = [];
  for (const name of fs.readdirSync(root).filter(n => n.endsWith('.md') && !n.startsWith('00'))) {
    const md = fs.readFileSync(path.join(root, name), 'utf8').replaceAll('\r', '');
    const examples = [...md.matchAll(/^> ~~~java\n([\s\S]+?)^> ~~~$/gm)];
    assert.equal(examples.length, (md.match(/~~~java/g) || []).length);
    for (const [,block] of examples) {
      const source = block.replace(/^> ?/gm, '');
      const cls = source.match(/^class (\w+)/m)[1];
      assert(!classes.includes(cls));
      assert.match(source, /\bassert /);
      if (['Parking','Vend'].includes(cls))
        assert.doesNotMatch(source, /assert [^;]*\.(?:enter|exit|begin)\(/);
      classes.push(cls);
      fs.writeFileSync(path.join(temp, cls + '.java'), source);
    }
  }
  assert(classes.includes('Seat'));
  if (process.argv.includes('--complete')) assert.deepEqual(classes.slice().sort(),
    ['Seat','Parking','Cache','Expenses','Limiter','Vend','Delivery','Schedule','Editor'].sort());
  const run = (exe,args) => execFileSync(exe, args, {cwd:temp,stdio:'inherit',timeout:30000});
  run('javac', ['--release','21','-encoding','UTF-8', ...classes.map(c=>c+'.java')]);
  for (const cls of classes) run('java',['-ea','-cp','.',cls]);
  for (const cls of ['Parking','Vend']) if (classes.includes(cls)) run('java',['-cp','.',cls]);
  console.log('Passed Java 21 examples:',classes.join(', '));
} finally {
  fs.rmSync(temp,{recursive:true,force:true});
}
