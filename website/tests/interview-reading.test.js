// Exercise actual reader conversion without writing altered practice material.
const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const {evaluate} = require('@mdx-js/mdx');
const runtime = require('react/jsx-runtime');
const {renderToStaticMarkup} = require('react-dom/server');
const {obsidianCompatibility,preprocessMarkdown} = require('../src/remark/obsidian-compatibility');
const {vaultRoot} = require('../src/remark/public-notes');
const folder = path.join(vaultRoot,'Interview Preparation');
const transform = obsidianCompatibility();

async function render(number, change) {
  const filePath = path.join(folder,fs.readdirSync(folder).find(name => name.startsWith(number+' - ')));
  const source = fs.readFileSync(filePath,'utf8');
  const fileContent = change(source);
  assert.notEqual(fileContent,source);
  const value = preprocessMarkdown({filePath,fileContent});
  const {default:component} = await evaluate({value,path:filePath},{...runtime,format:'md',
    remarkPlugins:[require('remark-gfm').default,require('remark-directive').default,()=>transform]});
  return renderToStaticMarkup(runtime.jsx(component,{}));
}

test('Q navigation survives emphasis but disappears inside a comment', async () => {
  const link = /\[diagnostic\]\(<[^>]+>\)/;
  for (const style of ['**','*','***','comment']) {
    const html = await render('12.03',s=>s.replace(link,ref=>style === 'comment' ?
      '<!-- '+ref+' -->' : ref.replace('diagnostic',style+'diagnostic'+style)));
    const cell = html.match(/<td>Q<\/td><td>(.*?)<\/td>/s)[1];
    if (style === 'comment') assert.doesNotMatch(cell,/<a\b/);
    else {
      assert.match(decodeURIComponent(cell),/href="[^"]*03\.03 - Short Technical Screen\.md"/);
      assert.match(cell,/<(strong|em)>diagnostic<\/\1>/);
    }
  }
});

test('a quoted Markdown hard break separates the partner policy words', async () => {
  const html = await render('13.01',s=>s.replace('Only the third history',
    'Only the third'+String.fromCharCode(92)+'\n> history'));
  assert.match(html,/Only the third<br\s*\/>\s*history qualifies/);
});

test('nested and intraword emphasis preserve the visible credit rule', async () => {
  for (const word of ['th*ir*d','th**ir**d','**th*ir*d**','***third***','**_third_**',
                       'th_ir_d',String.raw`th\*ir\*d`]) {
    const html = await render('13.01',s=>s.replace('Only the third history','Only the '+word+' history'));
    const phrase = html.match(/Only the (.{1,70}?) history qualifies/)[1];
    const text = phrase.replace(/<\/?(?:em|strong)>/g,'');
    assert.equal(text,word === 'th_ir_d' ? word : word.includes('\\') ? 'th*ir*d' : 'third');
  }
});

test('inactive examples beside Q leave a single working diagnostic link', async () => {
  for (const example of ['[diagnostic]', '`[diagnostic](example)`', '<!-- [diagnostic](example) -->']) {
    for (const first of [true,false]) {
      const html = await render('12.03',s=>s.replace(/\[diagnostic\]\(<[^>]+>\)/,
        ref=>first ? example+ref : ref+example));
      const cell = html.match(/<td>Q<\/td><td>(.*?)<\/td>/s)[1];
      assert.equal((cell.match(/<a\b/g) || []).length,1);
      assert.match(decodeURIComponent(cell),/href="[^"]*03\.03 - Short Technical Screen\.md"/);
    }
  }
});
