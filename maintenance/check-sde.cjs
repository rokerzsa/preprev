// Run node maintenance/check-sde.cjs [--write] [--examples] [--complete].
// --write updates generated indexes. Run --examples only on reviewed local source.
const assert = require('node:assert/strict');
const {load}=require('../website/node_modules/cheerio');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const { spawnSync } = require('node:child_process');
const { createHash } = require('node:crypto');
const { extractPrompt, renderPages } = require('../website/src/interview-pages');
const pins = require('../website/src/interview-prompts.json');
const {topicNote,routes} = require('./sde-navigation.cjs');
const root = path.resolve(__dirname, '../Revision Library/SDE II Interview Questions and Answers');
const folder = path.join(root, '01 Languages and Frontend/01 Core Java');
const index = '00 - Core Java Interview Index.md';
const read = file => fs.readFileSync(file, 'utf8').replaceAll('\r', '');
const draft = read(path.join(__dirname, 'SDE II Core Java - Ranked Questions.md'));
const reviewed = new Map();
for (const [, id, rank, prompt, meta] of draft.matchAll(/^### (JAVA-\d+)\n\n\*\*(\d+)\.\*\* (.+)\n\n\*(.+)\*$/gm)) {
  assert(!reviewed.has(id), id);
  reviewed.set(id, {rank: Number(rank), prompt, meta});
}
assert.equal(reviewed.size, 50);
const approvedPath=path.join(__dirname,'sde-java-review.json');
const approvals=Object.fromEntries([...reviewed].sort(([a],[b])=>a.localeCompare(b)).map(([id,{prompt}])=>[id,{
  preview:'J'+String(Number(id.slice(-3))+3).padStart(2,'0'),
  hash:createHash('sha256').update(prompt).digest('hex')
}]));
if(process.argv.includes('--pin-reviewed'))fs.writeFileSync(approvedPath,JSON.stringify(approvals,null,2)+'\n',{flag:'wx'});
assert.deepEqual(approvals,JSON.parse(read(approvedPath)),'Prompt review required');
assert.deepEqual([...reviewed.values()].map(r=>r.rank).sort((a,b)=>a-b), Array.from({length:50},(_,i)=>i+1));
assert.equal(new Set([...reviewed.values()].map(r=>r.prompt)).size,50);
const rows = [];
for (const file of fs.readdirSync(folder).filter(f=>f.endsWith('.md') && f!==index)) {
  const note = topicNote(read(path.join(folder,file)),path.join(folder,file),index,reviewed);
  assert(note.includes('](<'+index+'>)'), file);
  const [head,...sections] = note.split(/^## /m);
  assert(sections.length && !head.includes('[!'),file);
  for (const section of sections) {
    const [id,prompt,metadata,...rest] = section.trim().split('\n\n');
    assert(reviewed.has(id) && !rows.some(r=>r.id===id), id);
    const review = reviewed.get(id);
    assert.equal(prompt,review.prompt,id);
    assert.equal(metadata,'*Rank '+review.rank+' · '+review.meta+'*',id);
    const body = rest.join('\n\n');
    const folds = body.split('\n\n');
    assert.equal(folds.length,4,id);
    ['success','example','question','hint'].forEach((type,i)=>{
      assert(folds[i].startsWith('> [!'+type+']- '), id);
      assert(folds[i].split('\n').every(l=>/^>( |$)/.test(l)),id);
      assert(folds[i].length>70,id);
    });
    assert((folds[2].match(/\?\*\* \S/g)||[]).length>=2,id);
    assert(folds[3].includes('**Search terms**') && folds[3].includes('](https://'),id);
    const [topic,format,difficulty]=review.meta.split(' · ');
    rows.push({id,file,prompt,topic,format,difficulty,rank:review.rank,body});
  }
}
assert(rows.length);
if(process.argv.includes('--complete')) assert.equal(rows.length,50);
function preview(row) {
  // Exercise the existing extractor with temporary keys in this process only.
  const key=approvals[row.id].preview;
  assert(!Object.hasOwn(pins,key),key);
  pins[key]=approvals[row.id].hash;
  try {
    const header='## '+key+'\n\n';
    const section=header+row.prompt+'\n\n## End';
    const clean=extractPrompt(key,section);
    assert.equal(clean,row.prompt);
    for(const bad of [section+'\n'+section,header+row.prompt,header+row.prompt.slice(1)+'\n## End',header+row.prompt+'\n'+row.body+'\n## End']) {
      assert.throws(()=>extractPrompt(key,bad));
    }
    const pages=[...renderPages(key,clean,'preview')];
    assert.equal(pages.map(([,html])=>load(html)('pre').text()).join(''),row.prompt);
    return pages;
  } finally {delete pins[key];}
}
for(const row of rows){
  const match=row.body.match(/\[Related question (JAVA-\d+)\]\(<(.+?)#(.+?)>\)/);
  assert(match && rows.some(r=>r.id===match[1] && r.id!==row.id && r.file===match[2] && r.id.toLowerCase()===match[3]), row.id);
  assert.deepEqual(preview(row),preview({...row,rank:51-row.rank}));
}
rows.sort((a,b)=>a.rank-b.rank);
const link=r=>'['+r.id+'](<'+r.file+'#'+r.id.toLowerCase()+'>)';
const out=['# Core Java interview index','','[Master question index](<../../00.01 - Master Question Index.md>) · [All interview routes](<../../00.00 - Start Here.md>)','',
  'Try each question aloud before opening the answer. Ranks reflect study priority across SDE II interviews. Company-specific frequency is unknown. Use Java 21 unless the prompt specifies a different baseline.','',
  '[First 10](#ranks-1-to-10) · [Through 25](#ranks-11-to-25) · [Through 50](#ranks-26-to-50) · [Topics](#by-topic) · [Exercises](#by-exercise)','',
  '## By priority',''];
for (const [lo,hi] of [[1,10],[11,25],[26,50]]) {
  const group=rows.filter(r=>r.rank>=lo && r.rank<=hi);
  if(!group.length)continue;
  out.push('### Ranks '+lo+' to '+hi,'');
  for(const r of group) out.push('**'+r.rank+'.** '+link(r)+' · '+r.prompt,'');
}
for(const [title,field] of [['By topic','topic'],['By exercise','format']]){
  out.push('## '+title,'');
  for(const key of new Set(rows.map(r=>r[field]))) out.push('- **'+key+'** · '+rows.filter(r=>r[field]===key).map(link).join(' · '));
  out.push('');
}
const target=path.join(folder,index);
if(process.argv.includes('--write'))fs.writeFileSync(target,out.join('\n'));
assert.equal(read(target),out.join('\n'),'Outdated index. Rebuild with --write');
const others=require('./sde-banks.cjs')(root);
const allRows=[...rows,...others.flatMap(group=>group.rows)];
// Read real neighboring sections in both rank orders. No practice files are published.
const previewKeys=new Set();
for(const group of [{rows,hashes:approvals},...others]){
  const {rows:questions,hashes}=group;
  const section=q=>'## '+hashes[q.id].preview+'\n\n'+q.prompt+'\n\n';
  const forward=questions.map(section).join('')+'## End';
  const reverse=questions.slice().reverse().map(section).join('')+'## End';
  assert.equal(new Set(questions.map(q=>hashes[q.id].preview)).size,questions.length);
  for(const q of questions){
    const {preview:key,hash}=hashes[q.id];
    assert(!previewKeys.has(key),'Duplicate preview key '+key);
    previewKeys.add(key);
    if(key.startsWith('Q'))assert.throws(()=>extractPrompt(key,forward),/Unreviewed prompt/);
    assert(!Object.hasOwn(pins,key),key);
    pins[key]=hash;
    try{
      assert.equal(extractPrompt(key,forward),q.prompt);
      assert.equal(extractPrompt(key,reverse),q.prompt);
      assert.throws(()=>extractPrompt(key,forward.replace(section(q),'')));
    }finally{delete pins[key];}
  }
}
console.log(allRows.length+' neutral prompts matched in forward and reverse rank order.');
for(const field of ['id','prompt']){
  assert.equal(new Set(allRows.map(r=>r[field])).size,allRows.length,'Duplicate '+field+' across banks');
}
routes(root,folder,rows,index,others);
// A malformed generator can drop every link before the general link walker sees it.
const symptomIds=[[14,3],[27,21],[33,38],[31,35],[28,23],[22,25],[32,49,20],
  [42,43,41],[2,40,41],[19,18],[5,8,50]].map(group=>group.map(n=>'java-'+String(n).padStart(3,'0')));
const symptoms=read(path.join(root,'00.04 - Topic and Symptom Index.md'))
  .split('## By symptom\n')[1].split('\n## By topic')[0].trim().split('\n');
assert.deepEqual(symptoms.map(line=>{
  assert.match(line,/^- .+ → \[JAVA-/);
  return [...line.matchAll(/#(java-\d{3})>/g)].map(m=>m[1]);
}),symptomIds);
const {createSlugger}=require('../website/node_modules/@docusaurus/utils');
const {isPublicNote,notePath}=require('../website/src/remark/public-notes');
const notes=fs.readdirSync(root,{recursive:true}).filter(f=>f.endsWith('.md')).map(f=>path.join(root,f));
const headings=new Map();
let links=0;
for(const note of notes){
  const content=read(note);
  const prose=content.replace(/^> ~~~\w+\n[\s\S]*?^> ~~~$/gm,'').replace(/\x60[^\x60\n]*\x60/g,'');
  assert(!/\[\[[^\]\n]+\]\]/.test(prose),note+' contains an unquoted wiki-link pattern. Mark code expressions as inline code.');
  for(const [,dest] of content.matchAll(/\]\((<[^>\n]+>|#[^)]+)\)/g)){
    const [rel,anchor]=dest.replace(/^<|>$/g,'').split('#');
    const file=rel?path.resolve(path.dirname(note),rel):note;
    assert(isPublicNote(notePath(file)) && fs.existsSync(file),note+' missing '+dest);
    if(anchor){
      if(!headings.has(file)){
        const slug=createSlugger();
        headings.set(file,new Set([...read(file).matchAll(/^#+ (.+)$/gm)].map(m=>slug.slug(m[1]))));
      }
      assert(headings.get(file).has(anchor),note+' unknown anchor '+dest);
    }
    links++;
  }
}
assert.equal(rows.filter(r=>r.body.includes('[Return to ranked index]')).length,rows.length);
assert.equal(new Set(rows.map(row=>row.body.split('\n\n')[0])).size,rows.length);
console.log(notes.length+' notes and '+links+' local links checked.');
console.log(rows.length+' answers, links, rank-independent preview and invalid prompt checks passed.');
if(process.argv.includes('--examples')){
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'sde-examples-'));
  try {
    for(const row of rows){
      if(process.env.SDE_FROM_RANK && row.rank < Number(process.env.SDE_FROM_RANK)) continue;
      const clean=row.body.replace(/^> ?/gm,'');
      const examples=[...clean.matchAll(/~~~java\n([\s\S]+?)\n~~~\n\n\*\*Expected[^*]*\*\* (.+?)\. /g)];
      assert.equal(examples.length,(clean.match(/~~~java/g)||[]).length,row.id);
      for(const [,code,expect] of examples){
        const file=path.join(dir,row.id+'.java');
        fs.writeFileSync(file,code);
        const result=spawnSync('java',['--source','21',file],{encoding:'utf8',timeout:15000});
        assert.equal(result.status,0,row.id+' '+(result.error||result.stderr));
        assert.deepEqual(result.stdout.trim().split(/\r?\n/),[...expect.matchAll(/\x60([^\x60]*)\x60/g)].map(m=>m[1]),row.id);
        console.log(row.id,'passed');
        if(row.id==='JAVA-006'){
          const bare=code.replace('System.out.println(x.f("hi"));','x.f("hi");');
          fs.writeFileSync(file,bare);
          const direct=spawnSync('java',['--source','21',file],{encoding:'utf8',timeout:15000});
          assert.equal(direct.status,0,direct.stderr);
          assert.deepEqual(direct.stdout.trim().split(/\r?\n/),['B string','B object','A']);
        }
        if(row.id==='JAVA-029'){
          const sealed=code.replace('@FunctionalInterface\n    interface Rule {',
            'abstract static non-sealed class Base implements Rule {}\n    sealed interface Rule permits Base {');
          fs.writeFileSync(file,sealed);
          const reject=spawnSync('javac',['-J-Duser.language=en','--release','21',file],{encoding:'utf8',timeout:15000});
          assert.equal(reject.status,1);
          assert.match(reject.stderr,/Rule is not a functional interface/);
        }
        const failures={
          'JAVA-007':['@Override public String label() { return Email.super.label(); }','','inherits unrelated defaults'],
          'JAVA-029':['long count = names.stream().filter(valid::accept).count();','int n = 0; names.forEach(s -> n++); long count = n;','effectively final'],
          'JAVA-046':['class Processing {','class Processing { void process(List<String> a) {} void process(List<Integer> b) {}','same erasure'],
          'JAVA-050':['System.out.println(ROLES);','ROLES = new ArrayList<>();','final variable'],
          'JAVA-006':['String f(Object o) { return "A object"; }','final String f(Object o) { return "A object"; }','overridden method is final']
        };
        if(failures[row.id]){
          const [from,to,reason]=failures[row.id];
          assert(code.includes(from),row.id);
          fs.writeFileSync(file,code.replace(from,to));
          const invalid=spawnSync('javac',['-J-Duser.language=en','--release','21',file],{encoding:'utf8',timeout:15000});
          assert.equal(invalid.status,1,invalid.stderr);
          assert(invalid.stderr.includes(reason),invalid.stderr);
          console.log(row.id,reason,'confirmed');
        }
        if(row.id==='JAVA-048'){
          const older=code.slice(0,code.indexOf('    static String action'))+
            code.slice(code.indexOf('    static String older')).replaceAll('action(p)','older(p)');
          fs.writeFileSync(file,older);
          const legacy=spawnSync('javac',['--release','17',file],{encoding:'utf8',timeout:15000});
          assert.equal(legacy.status,0,legacy.stderr);
          const run=spawnSync('java',['-cp',dir,'Payments'],{encoding:'utf8',timeout:15000});
          assert.equal(run.status,0,run.stderr);
          assert.equal(run.stdout,result.stdout);
          console.log(row.id,'Java 17 alternative matched');
        }
        if(row.id==='JAVA-047'){
          const compile=spawnSync('javac',['--release','17',file],{encoding:'utf8',timeout:15000});
          assert.equal(compile.status,0,compile.stderr);
          const old=spawnSync('javac',['--release','8',file],{encoding:'utf8',timeout:15000});
          assert.equal(old.status,1,old.stderr);
          console.log(row.id,'release 17 compiled and 8 rejected');
        }
        if(row.id==='JAVA-045'){
          fs.writeFileSync(file,code.replace('append(List.of(1, 2), dst);','append(List.of(1), new ArrayList<String>());'));
          const bad=spawnSync('javac',['-J-Duser.language=en','--release','21',file],{encoding:'utf8',timeout:15000});
          assert.equal(bad.status,1);
          assert.match(bad.stderr,/incompatible bounds/);
          console.log(row.id,'incompatible list correctly rejected');
        }
      }
    }
  } finally { fs.rmSync(dir,{recursive:true,force:true}); }
}
if(process.argv.includes('--rendered') || process.argv.includes('--pilot')){
  const built=path.join(__dirname,'../website/build/docs',path.basename(root));
  const topic=load(read(path.join(built,'00.04 - Topic and Symptom Index.html')));
  const items=topic('#by-symptom').nextUntil('#by-topic').find('li').toArray();
  assert.deepEqual(items.map(item=>topic(item).find('a').toArray().map(a=>{
    const anchor=topic(a).attr('href').split('#')[1];
    assert.equal(topic(a).text().toLowerCase(),anchor);
    return anchor;
  })),symptomIds);
  console.log('All 11 rendered Java symptoms and 26 ordered question links passed.');
  const bank=path.join(built,path.relative(root,folder));
  const entry=read(path.join(built,'00.00 - Start Here.html'));
  const htmlIndex=read(path.join(bank,'Core Java Interview Index.html'));
  assert(decodeURI(entry).includes('Core Java Interview Index#by-topic'));
  const selection=process.argv.includes('--pilot')?rows.filter(r=>[1,2,3,4,5,21,24,34].includes(r.rank)):rows;
  for(const row of selection){
    const name=row.file.replace(/^\d+ - /,'').slice(0,-3);
    const anchor=row.id.toLowerCase();
    assert(decodeURI(htmlIndex).includes(name+'#'+anchor+'"'),row.id+' missing from rank index');
    const html=read(path.join(bank,name+'.html'));
    const sections=html.split('id="'+anchor+'"');
    assert.equal(sections.length,2,row.id);
    const region=sections[1].split(/<h2 |<\/article>/)[0];
    const folds=region.match(/<details [^>]*obsidian-callout--[a-z]+[^>]*>/g)||[];
    assert.equal(folds.length,4,row.id);
    assert(folds.every(line=>line.includes('data-collapsed="true"')&&!line.includes(' open')),row.id);
    assert(region.split('<details')[0].includes('Rank '+row.rank+' ·'),row.id);
    if(row.body.includes('~~~java'))assert(region.includes('language-java'),row.id);
  }
  console.log(selection.length+' rendered prompts, anchors and closed answer groups passed.');
  if(process.argv.includes('--rendered')){
    const cache=new Map();
    function dom(f){
      if(!cache.has(f))cache.set(f,load(read(f)));
      return cache.get(f);
    }
    let actual=0;
    for(const note of notes){
      const rel=path.relative(root,note).replace(/(^|[\\/])\d+ - /g,'$1').replace(/\.md$/,'.html');
      const file=path.join(built,rel);
      const $=dom(file);
      assert($('article').length,file);
      for(const a of $('article a[href]').toArray()){
        const href=decodeURIComponent($(a).attr('href'));
        if(/^(https?:|mailto:)/.test(href)) continue;
        const [route,hash]=href.split('#');
        if(route && !route.includes('/docs/'))continue;
        const doc=route?path.resolve(built,'..',route.split('/docs/').at(-1)+'.html'):file;
        assert(fs.existsSync(doc),href);
        if(hash)assert(dom(doc)('[id="'+hash+'"]').length===1,href);
        actual++;
      }
    }
    for(const group of [{rows,folder},...others])for(const row of group.rows){
      const $=dom(path.join(built,path.relative(root,group.folder),row.file.replace(/^\d+ - /,'').slice(0,-3)+'.html'));
      const h=$('h2[id="'+row.id.toLowerCase()+'"]');
      assert.equal(h.next('p').text(),row.prompt.replaceAll('\x60',''),row.id);
      const folds=h.nextUntil('h2').filter('details');
      assert.equal(folds.length,4,row.id);
      assert.equal(folds.find('a').filter((_,a)=>$(a).text()==='Return to ranked index').length,1,row.id);
      assert.equal(folds.find('pre').length,(row.body.match(/~~~[a-z]+/g)||[]).length,row.id);
      assert.equal(folds.filter('[data-collapsed="true"]:not([open])').length,4,row.id);
    }
    console.log(actual+' rendered navigation targets, exact question text and return links checked.');
  }
}
