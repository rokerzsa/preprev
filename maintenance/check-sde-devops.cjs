// Local examples only. All Git operations run in a newly created disposable repository.
const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const {execFileSync} = require('node:child_process');
const assert = require('node:assert/strict');
const dir = path.join(__dirname,'..','Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/23 DevOps, CI-CD and Engineering Practices/');
const answers = new Map();
for (const file of fs.readdirSync(dir).filter(f=>f.endsWith('.md') && !f.startsWith('00'))) {
  const md = fs.readFileSync(path.join(dir,file),'utf8').replaceAll('\r','');
  for (const block of md.split(/^## DEVOPS-\d+$/m).slice(1)) {
    const rank = Number(block.match(/^\*Rank (\d+)/m)[1]);
    assert(!answers.has(rank));
    assert.equal((block.match(/\?\*\* /g)||[]).length,3);
    answers.set(rank,block);
  }
}
const temp = fs.mkdtempSync(path.join(os.tmpdir(),'interview-git-'));
try {
  const env = {...process.env, GIT_CONFIG_GLOBAL:process.platform==='win32'?'NUL':'/dev/null',
    GIT_CONFIG_NOSYSTEM:'1', GIT_TERMINAL_PROMPT:'0'};
  for (const k of Object.keys(env)) if (/^GIT_(?:DIR|WORK_TREE|INDEX_FILE|OBJECT_DIRECTORY|COMMON_DIR|CONFIG_COUNT|CONFIG_PARAMETERS)$/.test(k)) delete env[k];
  const git = (...args)=>execFileSync('git',['-c','user.name=Example','-c','user.email=example@example.invalid',
    '-c','core.autocrlf=false','-c','core.hooksPath='+path.join(temp,'empty-hooks'),...args],
    {cwd:temp,env,encoding:'utf8',timeout:15000}).trim();
  git('init','--quiet','--initial-branch=main');
  assert.equal(fs.realpathSync(git('rev-parse','--show-toplevel')),fs.realpathSync(temp));
  const commit = (name,file,value)=>{
    fs.writeFileSync(path.join(temp,file),value+'\n');
    git('add','--',file);
    git('commit','-qm',name);
    return git('rev-parse','HEAD');
  };
  commit('A','price','100');
  const bad = commit('B','price','999');
  const good = commit('C','receipt','corrected');
  assert(answers.get(4).includes('git revert <faulty-commit>'));
  git('revert','--no-edit',bad);
  assert.equal(git('show','HEAD:price'),'100');
  assert.equal(git('show','HEAD:receipt'),'corrected');
  assert.equal(git('rev-parse','HEAD^'),good);
  assert.equal(git('status','--porcelain'),'');
  if (answers.has(23)) {
    fs.writeFileSync(path.join(temp,'price'),'110\n');
    git('add','price');
    fs.writeFileSync(path.join(temp,'price'),'120\n');
    assert.equal(git('show',':price'),'110');
    git('restore','--staged','--','price');
    assert.equal(git('show',':price'),'100');
    assert.equal(fs.readFileSync(path.join(temp,'price'),'utf8'),'120\n');
  }
} finally {
  fs.rmSync(temp,{recursive:true,force:true});
}
if (process.argv.includes('--complete')) {
  assert.equal(answers.size,50);
  for (const [rank,value,unit] of [
    [3,2000*.05,' requests per second'], [15,60-8-40-5,' seconds'],
    [24,Math.round(100*.9**10),'%'], [31,5+4+Math.max(8,12)+6,' minutes'],
    [41,100*4/40,'% change failure'], [41,100*2/40,'% rework']
  ]) assert(answers.get(rank).includes(value+unit),'Check rank '+rank+' expected '+value+unit);
  // Replay fixtures for semantic compatibility and ordered release decisions.
  const oldReader = event=>({currency:'INR',amount:event.amount});
  const compatible = event=>({currency:event.currency ?? 'INR',amount:event.amount});
  const legacy = {amount:100}, fresh = {amount:100,currency:'USD'};
  assert.deepEqual(compatible(legacy),oldReader(legacy));
  assert.notDeepEqual(compatible(fresh),oldReader(fresh));
  const target = {decision:42,digest:'D42'};
  const apply = (decision,digest)=>{
    if(decision<=target.decision) return false;
    Object.assign(target,{decision,digest});
    return true;
  };
  assert.equal(apply(41,'D41'),false);
  assert.equal(target.digest,'D42');
  assert.equal(apply(43,'D41'),true);
  assert.deepEqual(target,{decision:43,digest:'D41'});
  const readable = new Set(['PAID','DECLINED']);
  assert.equal(readable.has('PENDING'),false);
  readable.add('PENDING');
  const intents = new Map();
  let status='PENDING';
  const confirm = id=>{
    assert(readable.has(status));
    if(status!=='PENDING') return;
    status='PAID';
    intents.set(id,(intents.get(id)??0)+1);
  };
  confirm('A7'); confirm('A7');
  assert.equal(intents.get('A7'),1);
  console.log('Six estimates, Git unstaging, event compatibility, release ordering and duplicate confirmation models passed.');
}
console.log(answers.size,'DevOps entries and isolated Git revert history checked.');
