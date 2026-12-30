const fs=require('node:fs');
const path=require('node:path');
const assert=require('node:assert/strict');

const names=['00.00 - Start Here.md','00.01 - Master Question Index.md','00.02 - Role Based Preparation.md','00.03 - Interview Round Index.md','00.04 - Topic and Symptom Index.md'];
const labels=['Start here','Master index','By role','By round','By topic and symptom'];
const nav=names.map((n,i)=>'['+labels[i]+'](<'+n+'>)').join(' · ');
const save=(file,s)=>{
  if(process.argv.includes('--write'))fs.writeFileSync(file,s);
  assert.equal(fs.readFileSync(file,'utf8').replaceAll('\r',''),s,'Outdated navigation in '+file);
};
function topicNote(note,file,index,reviewed){
  const original=note;
  const [preface,...questions]=note.trimEnd().split(/\n\n(?=## [A-Z0-9]+-\d{3}\n)/);
  const rank=q=>reviewed.get(q.split('\n')[0].slice(3)).rank;
  questions.sort((a,b)=>rank(a)-rank(b));
  note=[preface,...questions].join('\n\n')+'\n';
  const ids=[...note.matchAll(/^## ([A-Z0-9]+-\d{3})$/gm)].map(m=>m[1]);
  const directory=ids.map(id=>'[Rank '+reviewed.get(id).rank+' · '+id+'](#'+id.toLowerCase()+')').join(' · ');
  const updated=note.replace(/\n\n\[Rank [^\n]+(?=\n\n## )/,'')
    .replace('\n\n## ','\n\n'+directory+'\n\n## ')
    .replace(/^(> \[Related question [^\n]+?\.md#java-\d{3}>\)).*$/gm,'$1 · [Return to ranked index](<'+index+'>)');
  if(original!==updated)save(file,updated);
  return updated;
}
function routes(root,folder,rows,index,others=[]){
  const dir=path.relative(root,folder).split(path.sep).join('/')+'/';
  const idLink=(r,title=r.id)=>'['+title+'](<'+dir+r.file+'#'+r.id.toLowerCase()+'>)';
  const question=n=>{
    const r=rows.find(r=>Number(r.id.slice(-3))===n);
    assert(r,'Missing Java route item '+n);
    return idLink(r);
  };
  const chain=(...ids)=>ids.map(question).join(' → ');
  const home='[Core Java bank](<'+dir+index+'>)';
  const page=(n,title,body)=>save(path.join(root,names[n]),['# '+title,nav.split(' · ').filter((_,i)=>i!==n).join(' · '),body,...others.map(b=>b.pages[n])].join('\n\n').trimEnd()+'\n');
  const entry=path.join(root,names[0]);
  const start=fs.readFileSync(entry,'utf8').replaceAll('\r','').replace(/\n\n\[Master index\].*\n/,'\n');
  const more=['[Core Java · '+rows.length+' questions](<'+dir+index+'>)',...others.map(b=>b.pages[0])].join(' · ');
  save(entry,start.replace('\n','\n\n'+nav.split(' · ').slice(1).join(' · ')+'\n').replace(/## By domain[\s\S]+?## By priority/,'## By domain\n\n'+more+'\n\nEach main question has a permanent ID. Follow-ups belong to that question and carry no separate rank. Check the bank index for language versions.\n\n## By priority'));
  const byDomain=new Map();
  for(const bank of [home,...others.map(b=>b.pages[0])]){
    const [,title,url,domain]=bank.match(/^\[(.+?)(?: · \d+ questions| bank)\]\(<(\d+ ([^/]+)\/.+)>\)$/);
    const label=domain.charAt(0)+domain.slice(1).toLowerCase();
    const group=domain==='AI'?'AI':label;
    if(!byDomain.has(group))byDomain.set(group,[]);
    byDomain.get(group).push('['+title+'](<'+url+'>)');
  }
  const directory=[...byDomain].map(([label,links])=>'- **'+label+'** · '+links.join(' · ')).join('\n');
  page(1,'Master question index',directory+'\n\nEach ID opens one question with its own answer, worked example and follow-ups. Use the ID when saving a bookmark. Ranks are relative to each bank.\n\n## Core Java\n\n'+
    rows.map(r=>'**'+r.rank+'.** '+idLink(r)+' · '+r.prompt).join('\n\n'));
  const lookup=new Map([ ...rows.map(r=>[r.id,idLink(r)]), ...others.flatMap(b=>b.rows.map(r=>[r.id,'['+r.id+'](<'+path.relative(root,b.folder).split(path.sep).join('/')+'/'+r.file+'#'+r.id.toLowerCase()+'>)'])) ]);
  const practice=[
    ['Java backend','Trace a checkout from Java 21 concurrency through transaction scope, persistence, query plans and uncertain payments.','JAVA-027 SPRING-014 JPA-017 SQL-018 MS-017 PROJECT-026','01 - Payment timeout'],
    ['Full stack','Trace a browser action through scheduling, validation, rendering, HTTP and authorization.','JS-026 TS-003 REACT-023 NET-034 SPRING-030 PROJECT-027','04 - Employee search'],
    ['Python backend','Explain a wrapper, bound memory during processing and keep slow work outside the request path.','PY-013 PY-050 FASTAPI-001 FASTAPI-040 SQL-033 PROJECT-019','12 - CSV processing'],
    ['AI engineering','Separate generation, retrieval, evaluation and tool authority. Defend the release decision.','GENAI-001 GENAI-038 RAG-001 RAG-042 AGENT-001 AGENT-029','18 - Agent failure'],
    ['Infrastructure and reliability','Draw the network path, release a container and diagnose the user-visible failure.','NET-001 AWS-001 K8S-001 DEVOPS-001 PROD-021 OWN-019','10 - Kubernetes release'],
    ['Distributed systems','State the consistency requirement, handle replay and reconcile an uncertain effect.','DIST-001 DIST-002 KAFKA-001 KAFKA-023 MS-017 REDIS-008','07 - Kafka recovery'],
    ['Generalist SDE II','Open with a project. Move from a code decision to design, operations and follow-through.','PROJECT-001 PAT-008 LLD-009 HLD-008 PROD-001 OWN-023','03 - Seat booking'],
  ].map(([name,desc,ids,scenario])=>'## '+name+'\n\n'+desc+'\n\n'+ids.split(' ').map(id=>{assert(lookup.has(id),id);return lookup.get(id)}).join(' → ')+'\n\n[Apply it in a connected interview](<09 Cross-Domain Grilling/'+scenario+'.md>)'+
    (name==='Java backend' ? '\n\nFor more database work, practise query plans, transactions and recovery in [SQL and PostgreSQL Engineering](<../SQL and PostgreSQL Engineering/00.00 - SQL and PostgreSQL Engineering - Reading Index.md>).' : '')+
    (name==='AI engineering' ? '\n\nContinue with [AI Engineering](<../AI Engineering/00.00 - AI Engineering - Reading Index.md>) to trace an incorrect return policy through retrieval, tool authorization and a release review.' : ''));
  const extra='[HR and recruiter](<08 HR and Managerial Rounds/01 - HR and Recruiter.md>) · [Hiring manager](<08 HR and Managerial Rounds/02 - Hiring Manager.md>) · [21 connected interviews](<09 Cross-Domain Grilling/00 - Connected Interview Index.md>) · [Incident simulations](<06 Cloud and Operations/Incident Simulations/00 - Incident Simulation Index.md>)';
  const prep='[Project fact sheet](<10 Preparation Templates/01 - Project Fact Sheet.md>) · [Engineering story bank](<10 Preparation Templates/02 - Engineering Story Bank.md>) · [Resume defence checklist](<10 Preparation Templates/03 - Resume Defence Checklist.md>)';
  const related='[Data structures and algorithms](<../Data Structures and Algorithm/Start Here.md>) · [Amazon leadership practice](<../Amazon Leadership Principles/00.00 - Amazon Leadership Principles - Reading Index.md>)';
  page(2,'Role based preparation',[
    'Choose a role. Try its six questions aloud, then follow the connected interview. Use the subject sections below for more practice.',
    ...practice, extra, related, '## Java extension exercises',
    'Use these shorter drills from '+home+' to test the same ideas in code.',
    '### Backend concurrency',
    chain(14,27,21,31,32,49,42),
    'Trace a request from a counter update to a slow database. Explain how you would bound work when the dependency slows down.',
    '### Full stack data models',
    chain(3,8,13,39,48,38),
    'Model an employee directory or payment response. Identify the API guarantees that a client can rely on when fields are missing or a request fails.',
    '### Runtime reliability',
    chain(40,41,43,10,42),
    'Draw the memory owners. Given a CPU spike or a latency regression, name the first measurement and the observation that would change your diagnosis.',
    '### General coding',
    chain(11,5,6,45,19,22,9),
    'Explain the contract, write a small implementation and test it against a changed assumption.'
  ].join('\n\n'));
  page(3,'Interview round index',[
    extra, prep, related,
    '## Project and ownership',
    ['PROJECT-001','PROJECT-003','PROJECT-009','OWN-010','OWN-019','OWN-043'].map(id=>lookup.get(id)).join(' → '),
    '## Java practice',
    'Use these short Java rounds with a partner. Read only the question before answering. Let the partner reveal one follow-up at a time. To browse all '+rows.length+' questions by exercise type, open [Core Java · By exercise](<'+dir+index+'#by-exercise>).',
    '## Fundamentals',
    chain(4,1,5,6,7)+'\n\nPredict each result before explaining the language rule.',
    '## Coding',
    chain(18,19,30,45)+'\n\nWrite an example input, implement the method, then test empty input and duplicates. Give the time and space bounds.',
    '## Concurrency and design',
    chain(9,22,24,31,35)+'\n\nState the invariant and draw a failure sequence. Change the deadline or the number of callers.',
    '## Production troubleshooting',
    chain(28,43,42,41)+'\n\nState an immediate mitigation, ask for evidence, then pick a reversible experiment and a recovery signal.',
    '## Self review',
    'Record the ID and the first point where you needed a hint. Retry by explaining the mechanism, applying it to a different input and answering a challenge without reopening the note.'
  ].join('\n\n'));
  page(4,'Topic and symptom index',[
    'For a failure that crosses several services, try a connected interview or incident simulation. For one symptom, find the domain name or search for the visible behavior below.',extra,
    '## By symptom',
    [
      ['A key goes missing while the map size stays the same',14,3],
      ['The request count falls behind under load',27,21],
      ['A job fails but no exception is logged',33,38],
      ['A worker keeps running past a deadline',31,35],
      ['A later request logs the wrong user ID',28,23],
      ['Two transfers never finish',22,25],
      ['Extra workers make the API slower',32,49,20],
      ['A release increases tail latency',42,43,41],
      ['An export consumes too much heap',2,40,41],
      ['The second salary disappears for a department',19,18],
      ['A list changes after its owner has returned',5,8,50],
    ].map(([symptom,...ids])=>'- '+symptom+' → '+chain(...ids)).join('\n'),
    '## By topic',
    ...[...new Set(rows.map(r=>r.topic))].map(t=>'### '+t+'\n\n'+rows.filter(r=>r.topic===t).map(r=>'- '+idLink(r)+' · '+r.body.match(/\*\*Search terms\*\* · (.+)/)[1]).join('\n'))
  ].join('\n\n'));
}
module.exports={topicNote,routes,save};
