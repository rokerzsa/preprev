// Verify fictional examples, source navigation and the order of incident reveals.
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const dir = path.join(__dirname,'..','Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/24 Production Engineering and Troubleshooting/');
const read = f=>fs.readFileSync(f,'utf8').replaceAll('\r','');
const answers = new Map();
for (const file of fs.readdirSync(dir).filter(f=>f.endsWith('.md') && !f.startsWith('00'))) {
  const md = read(path.join(dir,file));
  for (const block of md.split(/^## PROD-/m).slice(1)) {
    const rank = Number(block.match(/^\*Rank (\d+)/m)[1]);
    assert(!answers.has(rank));
    assert.equal((block.match(/\?\*\* /g)||[]).length,3);
    assert(block.includes('Evidence and worked resolution'));
    answers.set(rank,block);
  }
}
assert.equal(answers.size,50);
assert(answers.get(3).startsWith('021\n\nWhy did checkout start returning 503s?'));
const examples = [...answers.values()].join('\n');
for(const cmd of ['ps','top','free','df','du','ss','lsof','journalctl','jcmd'])
  assert(examples.includes('$ '+cmd+' '),cmd);
const estimates = [
  [1,180/200*100,'%'],[4,20*20,' connections'],[10,(4000-2500)*60,' per minute'],
  [12,20000-1000,' reads'],[18,3**3*500,' attempts'],[19,(2000-1400)*30,' requests'],
  [20,240-210,' until'],[24,1e6*.001,' bad'],[31,800*.25,' in-flight'],
  [32,1000-2*400,' requests'],[36,180000/(500-400),' seconds'],[37,500000*60000/1e9,' GB'],
  [41,Math.round(10/109*1000)/10,'%'],[43,200*30,' requests'],[44,500-20,' candidates'],
  [48,500/.2,' per second'],[50,90000/100,' seconds']
];
for(const [n,x,unit] of estimates) assert(answers.get(n).includes(x.toLocaleString('en-US')+unit),'rank '+n);
assert(answers.get(5).includes('nid=0x'+(4312).toString(16)));
const drills=path.join(dir,'../Incident Simulations');
const files=fs.readdirSync(drills).filter(f=>/^0[1-8] - .*\.md$/.test(f)).sort();
assert.equal(files.length,8);
const index=read(path.join(drills,'00 - Incident Simulation Index.md'));
const ranks=[3,2,7,15,4,10,27,50];
for (const [i,f] of files.entries()){
  const s=read(path.join(drills,f));
  assert(index.includes('(<'+f+'>)'));
  assert.deepEqual([...s.matchAll(/^> \[!\w+\]- (.*)$/gm)].map(m=>m[1]),['First evidence','Second evidence','Worked resolution']);
  assert(s.includes('PROD-'+answers.get(ranks[i]).slice(0,3)+']'));
  assert(s.includes('**Example update.**') && s.includes('**Prevention test.**'));
  if(i<7) assert(s.includes('(<'+files[i+1]+'>)'));
}
console.log('50 answers, 9 diagnostic commands, 17 estimates, thread ID and 8 staged incident sources passed.');
