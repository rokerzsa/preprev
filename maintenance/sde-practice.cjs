// Offline only. Do not add preview keys to the live source map.
const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {load}=require('../website/node_modules/cheerio');
const {extractPrompt,renderPages}=require('../website/src/interview-pages');
const pins=require('../website/src/interview-prompts.json');
const root=path.resolve(__dirname,'../Revision Library/SDE II Interview Questions and Answers');
const read=f=>fs.readFileSync(path.join(root,f),'utf8').replaceAll('\r','');
const registry=new Map();
const ids=new Set();
const reviews=new Map();
const format={mode:'technical-grilling',defaultMinutes:30,stages:['cold prompt','mechanism','application','changed constraint','feedback'],competencies:['correctness','reasoning','application','communication'],live:false};
const master=read('00.01 - Master Question Index.md');
for(const [,id,file,anchor] of master.matchAll(/^\*\*\d+\.\*\* \[([A-Z0-9]+-\d{3})\]\(<([^>]+\.md)#([^>]+)>\)/gm)){
  const bank=id.split('-')[0].toLowerCase();
  if(!reviews.has(bank))reviews.set(bank,require('./sde-'+bank+'-review.json'));
  const {preview:key,hash}=reviews.get(bank)[id];
  assert(!registry.has(key)&&!ids.has(id)&&!Object.hasOwn(pins,key),id);
  assert.equal(anchor,id.toLowerCase());
  registry.set(key,{id,file,hash});
  ids.add(id);
}
assert.equal(registry.size,1300);
assert.equal(reviews.size,26);
const notes=new Map();
function prompt(key){
  const record=registry.get(key);
  assert(record,'Unknown offline source');
  const {id,file,hash}=record;
  if(!notes.has(file))notes.set(file,read(file));
  const parts=notes.get(file).split('\n## '+id+'\n\n');
  assert.equal(parts.length,2,id);
  const match=parts[1].match(/^([^\n]+)\n\n\*Rank \d+ · [^\n]+\*\n\n> \[!success\]- /);
  assert(match,id);
  const start='## '+key+'\n\n', end='\n\n## End', text=match[1];
  const source=start+text+end;
  assert(!Object.hasOwn(pins,key));
  pins[key]=hash;
  try{
    assert.throws(()=>extractPrompt(key,source+'\n'+source));
    assert.throws(()=>extractPrompt(key,start+text));
    assert.throws(()=>extractPrompt(key,start+text.slice(0,-1)+end));
    assert.throws(()=>extractPrompt(key,start+text+'\nAnswer'+end));
    return extractPrompt(key,source);
  }finally{delete pins[key];}
}
if(require.main===module){
  if(process.argv[2]==='--check'){
    assert.throws(()=>prompt('missing'));
    for(const key of registry.keys()){
      const text=prompt(key);
      const pages=renderPages(key,text,'preview');
      assert.equal(pages.size,1,key);
      const $=load(pages.get(key));
      assert.equal($('pre').text(),text,key);
      assert.equal($('main').children().length,3,key);
      assert.equal($('main p').first().text(),'PREPREV BEGIN '+key+' master preview PART 1/1');
      assert.equal($('main p').last().text(),'PREPREV END '+key+' PART 1/1');
      assert(!Object.hasOwn(pins,key));
    }
    console.log('1300 prompt-only preview pages passed boundary, corruption and isolation checks.');
  }else process.stdout.write(prompt(process.argv[2])+'\n');
}
module.exports={format,registry,prompt};
