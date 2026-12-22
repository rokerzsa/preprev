const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');
const {registry}=require('./sde-practice.cjs');
const root=path.resolve(__dirname,'../Revision Library/SDE II Interview Questions and Answers');
const read=file=>fs.readFileSync(path.join(root,file),'utf8').replaceAll('\r','');
const notes=folder=>fs.readdirSync(path.join(root,folder)).filter(f=>/^\d\d - .*\.md$/.test(f)&&!f.startsWith('00')).map(f=>read(path.join(folder,f)));
const count=(s,r)=>(s.match(r)||[]).length;
const banks=new Set([...registry.values()].map(q=>path.dirname(q.file)));
assert.equal(banks.size,26);
for(const bank of banks){
  const index=read(path.join(bank,fs.readdirSync(path.join(root,bank)).find(f=>f.startsWith('00 - '))));
  const [first,second,rest]=index.split(/^#{2,3} Ranks .+$/m).slice(1);
  const ranks=s=>[...s.matchAll(/^\*\*(\d+)\.\*\* /gm)].map(m=>+m[1]);
  assert.equal(ranks(first).length,10,bank);
  assert.equal(ranks(second).length,15,bank);
  assert.deepEqual(ranks(first+second+rest),Array.from({length:50},(_,i)=>i+1));
  assert(index.includes('## By topic')&&index.includes('## By exercise'),bank);
}
const rounds=notes('08 HR and Managerial Rounds');
assert.equal(rounds.length,2);
rounds.forEach((s,i)=>{
  for(const type of ['success','question'])assert.equal(count(s,new RegExp('^> \\[!'+type+'\\]-','gm')),[12,8][i]);
});
const incidents=notes('06 Cloud and Operations/Incident Simulations');
assert.equal(incidents.length,8);
for(const s of incidents)assert(count(s,/^> \[!info\]-/gm)>=2);
const sheets=notes('10 Preparation Templates');
assert.equal(sheets.length,3);
for(const sheet of sheets){
  const blank=sheet.split('~~~text\n')[1].split('\n~~~')[0].split('\n');
  assert(blank.length>=10&&blank.every(line=>line.endsWith('___')));
  const copy=blank.map((line,i)=>line.replace('___',['Fictional export','200 staging requests','Completion unknown'][i%3]));
  assert(!copy.join('').includes('___')&&sheet.includes('Fictional export rehearsal'));
}
const scenes=notes('09 Cross-Domain Grilling');
assert.equal(scenes.length,21);
let turns=0;
for(const s of scenes){
  const blocks=s.split(/^## Turn \d+ · /m).slice(1);
  assert(blocks.length>=4);
  for(const turn of blocks){
    assert(turn.includes('**Evidence**')&&turn.includes('**Decision**')&&turn.includes('**Go deeper** · ['));
    turns++;
  }
}
assert.equal(turns,91);
assert.equal(count(read('00.02 - Role Based Preparation.md'),/Apply it in a connected interview/g),7);
console.log('26 Top 10, Top 25 and full rank routes, 20 round prompts, 3 worksheets, 8 simulations, 7 roles and 21 interviews with 91 turns passed.');
