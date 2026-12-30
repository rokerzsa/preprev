// Extend this catalog in approved delivery order. Only register available answer notes.
const fs=require('node:fs');
const path=require('node:path');
const {spawnSync}=require('node:child_process');
const os=require('node:os');
const assert=require('node:assert/strict');
const {createHash}=require('node:crypto');
const {load}=require('../website/node_modules/cheerio');
const {extractPrompt,renderPages}=require('../website/src/interview-pages');
const pins=require('../website/src/interview-prompts.json');
const {topicNote,save}=require('./sde-navigation.cjs');
const read=f=>fs.readFileSync(f,'utf8').replaceAll('\r','');
const python={
  name:'Python', key:'PY',dir:'01 Languages and Frontend/02 Python',
  preview:n=>'W'+String(n+5).padStart(2,'0'),
  roles:'Python backend · Language behavior {#python-backend-1}', intro:'Explain evaluation time, object sharing and how a request makes progress.',
  version:'Use CPython 3.13 with the GIL enabled unless a question specifies another environment.',
  symptoms:[['A timer records a failure incorrectly',13],['A later call contains earlier input',1],
    ['A second pass has no records',18],['One slow request stalls other callers',32],
    ['Every callback returns the same value',12],['A request logs success after cancellation',34],
    ['Resident memory rises after every batch',37],['The test fails only when the whole suite runs',44],
    ['Two machines import different versions',41],['An array update silently changes its source',47],
    ['Customer joins inflate order totals',49],['Results change when the CSV chunk size changes',50]]
};
const javascript={
  name:'JavaScript',key:'JS',dir:'01 Languages and Frontend/03 JavaScript',
  preview:n=>'S'+String(n+5).padStart(2,'0'),
  roles:'JavaScript fundamentals',intro:'Predict observable behavior before proposing a change to scheduling, receiver binding or browser state.',
  version:'Assume modern JavaScript in strict mode. Run standalone examples as ES modules. Browser-specific scenarios state their host assumptions.',
  symptoms:[['A promise runs before a timer',26],['Every callback observes the final index',1],
    ['A pending search survives navigation',33],['A method loses its receiver',6],['One widget failure hides the dashboard',27],
    ['An older response replaces newer suggestions',35],['Clicking an icon misses the action',38],
    ['A cross-origin call fails only in the browser',43],['A request times out but its body is still loading',36],
    ['A resize handler keeps running after navigation',40],['A stale page survives a new deployment',47],
    ['A progress indicator freezes during computation',37],['A monetary sum fails an equality check',14]]
};
const typescript={
  name:'TypeScript',key:'TS',dir:'01 Languages and Frontend/04 TypeScript',
  preview:n=>'D'+String(n+5).padStart(2,'0'),
  roles:'TypeScript contracts',intro:'Model valid data, preserve relationships through APIs and name the point where runtime validation is still required.',
  version:'Use TypeScript 5.9 with strict, noUncheckedIndexedAccess and exactOptionalPropertyTypes enabled unless a prompt states otherwise.',
  symptoms:[['Untrusted API payload compiles and later crashes',3],['A typed setter accepts the wrong value',9],
    ['A new state reaches no render branch',10],['A generic key returns an overbroad type',7],
    ['A handler table misses a status',18],['A patch can erase required fields',8],
    ['A dictionary lookup is undefined at runtime',43],['A JavaScript dependency has an inaccurate contract',35],
    ['Two string IDs are accidentally interchanged',44],['A callback is unsafe for a broader API',40],
    ['An overload loses the useful return type',12],['A type-only import changes runtime loading',38]]
};
function runJS(row){
  const text=row.body.replace(/^> ?/gm,'');
  const samples=[...text.matchAll(/~~~js\n([\s\S]+?)\n~~~\n\n\*\*Expected:\*\* (.+?)\. /g)];
  assert.equal(samples.length,(text.match(/~~~js/g)||[]).length,row.id);
  for(const [,code,expect] of samples){
    const result=spawnSync(process.execPath,['--input-type=module'],{input:code,encoding:'utf8',timeout:10000});
    assert.equal(result.status,0,row.id+' '+(result.error||result.stderr));
    assert.deepEqual(result.stdout.trim().split(/\r?\n/),[...expect.matchAll(/\x60([^\x60]*)\x60/g)].map(m=>m[1]),row.id);
    console.log(row.id,'passed');
  }
}
function runTypeScript(rows){
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'sde-ts-'));
  try{
    const examples=[];
    for(const row of rows){
      const text=row.body.replace(/^> ?/gm,'');
      const samples=[...text.matchAll(/~~~ts\n([\s\S]+?)\n~~~\n\n\*\*Expected:\*\* (.+?)\. /g)];
      assert.equal(samples.length,(text.match(/~~~ts/g)||[]).length,row.id);
      assert.equal(samples.length,1,row.id+' needs one worked TypeScript example');
      const [,code,expect]=samples[0];
      const file=path.join(dir,row.id+'.mts');
      let consumer=code;
      if(row.id==='TS-029'){
        const files=code.split('// consumer.mts\n');
        assert.equal(files.length,2,'Augmentation requires a separate consumer');
        fs.writeFileSync(path.join(dir,'plugin.mts'),files[0]);
        consumer=files[1];
      }
      fs.writeFileSync(file,'export {};\n'+consumer);
      examples.push({row,file,expect});
    }
    const npm=process.platform==='win32'?'npx.cmd':'npx';
    const compile=spawnSync(npm,[
      '--yes','--package=typescript@5.9.3','--','tsc','--strict',
      '--noUncheckedIndexedAccess','--exactOptionalPropertyTypes',
      '--target','ES2022','--module','NodeNext','--moduleResolution','NodeNext',
      '--lib','ES2022,DOM','--skipLibCheck','--noEmit',...examples.map(x=>x.file)
    ],{cwd:dir,encoding:'utf8',timeout:120000,shell:process.platform==='win32'});
    assert.equal(compile.status,0,'TypeScript bank check failed: '+(compile.error||compile.stdout||compile.stderr));
    for(const {row,file,expect} of examples){
      const result=spawnSync(process.execPath,['--experimental-strip-types',file],{cwd:dir,encoding:'utf8',timeout:10000});
      assert.equal(result.status,0,row.id+' runtime example failed: '+(result.error||result.stderr));
      const actual=result.stdout.trim().split(/\r?\n/);
      const expected=[...expect.matchAll(/\x60([^\x60]*)\x60/g)].map(m=>m[1]);
      assert.deepEqual(actual,expected,row.id);
      console.log(row.id,'strict TypeScript and runtime example passed');
    }
  }finally{fs.rmSync(dir,{recursive:true,force:true});}
}
function runExamples(row){
  const clean=row.body.replace(/^> ?/gm,'');
  const examples=[...clean.matchAll(/~~~python\n([\s\S]+?)\n~~~\n\n\*\*Expected:\*\* (.+?)\. /g)];
  assert.equal(examples.length,(clean.match(/~~~python/g)||[]).length,row.id);
  const dir=fs.mkdtempSync(path.join(os.tmpdir(),'sde-py-'));
  try {
    for(const [,code,expect] of examples){
      const file=path.join(dir,'example.py');
      fs.writeFileSync(file,code);
      const data=/^(from|import) (pandas|numpy|pytest)\b/m.test(code);
      const pytest=/^def test_/m.test(code);
      const cmd=data?'python':'uv';
      const prefix=data?[]:['run','--offline','--no-project','--python','3.13','python'];
      const args=pytest?['-m','pytest','-q',file]:[file];
      const result=spawnSync(cmd,[...prefix,...args],{cwd:dir,encoding:'utf8',timeout:20000,env:{...process.env,PYTHONUTF8:'1',PYTEST_DISABLE_PLUGIN_AUTOLOAD:'1'}});
      assert.equal(result.status,0,row.id+' '+(result.error||result.stderr||result.stdout));
      const lines=[...expect.matchAll(/\x60([^\x60]*)\x60/g)].map(m=>m[1]);
      if(pytest)assert(result.stdout.includes(lines[0]),result.stdout);
      else assert.deepEqual(result.stdout.trim().split(/\r?\n/),lines,row.id);
      if(row.id==='PY-030'){
        assert.doesNotMatch(code,/assert\s+entered\.wait/);
        const optimized=spawnSync(cmd,[...prefix,'-O',file],{cwd:dir,encoding:'utf8',timeout:10000});
        assert.equal(optimized.status,0,optimized.stderr);
        assert.deepEqual(optimized.stdout.trim().split(/\r?\n/),['sending','completed','sent']);
      }
      if(row.id==='PY-015'){
        const cancellation=code.replace('asyncio.run(main())',[
          'async def verify_cancel():',
          '    times = iter([10, 14])',
          '    samples = []',
          '    entered = asyncio.Event()',
          '    @timed(lambda: next(times), samples)',
          '    async def pause():',
          '        entered.set()',
          '        await asyncio.Event().wait()',
          '    worker = asyncio.create_task(pause())',
          '    await asyncio.wait_for(entered.wait(), timeout=2)',
          '    assert samples == []',
          '    worker.cancel()',
          '    try: await worker',
          '    except asyncio.CancelledError: pass',
          '    assert samples == [4] and worker.cancelled()',
          'asyncio.run(verify_cancel())',
        ].join('\n'));
        fs.writeFileSync(file,cancellation);
        const cancelled=spawnSync(cmd,[...prefix,file],{cwd:dir,encoding:'utf8',timeout:10000});
        assert.equal(cancelled.status,0,cancelled.stderr);
        console.log(row.id,'controlled suspension and cancellation passed');
      }
      console.log(row.id,'passed');
    }
  }finally{fs.rmSync(dir,{recursive:true,force:true});}
}
function bank(root,cfg){
  const {name,key,dir}=cfg;
  const folder=path.join(root,dir);
  const index='00 - '+name+' Interview Index.md';
  const review=read(path.join(__dirname,'SDE II '+name+' - Ranked Questions.md'));
  const map=read(path.join(__dirname,'SDE II '+name+' - Coverage Review.md'));
  const approved=new Map();
  for(const [,id,r,prompt,topic,format,difficulty] of review.matchAll(/^### ([A-Z0-9]+-\d{3})\n\n\*\*(\d+)\.\*\* (.+)\n\n\*(.+?) · (.+?) · (.+?)\*$/gm)){
    assert(id.startsWith(key+'-')&&!approved.has(id),id);
    assert(map.includes('#'+id.toLowerCase()+'>) | '+r+' |'),id);
    approved.set(id,{id,rank:Number(r),prompt,topic,format,difficulty});
  }
  assert.equal(approved.size,50);
  assert.equal(new Set([...approved.values()].map(q=>q.prompt)).size,50);
  const hashes={};
  for(const [id,q] of [...approved].sort(([a],[b])=>a.localeCompare(b))){
    const preview=cfg.preview(Number(id.slice(-3)));
    assert(!Object.hasOwn(pins,preview),preview);
    hashes[id]={preview,hash:createHash('sha256').update(q.prompt).digest('hex')};
  }
  const pinFile=path.join(__dirname,'sde-'+key.toLowerCase()+'-review.json');
  if(process.argv.includes('--pin-'+key))fs.writeFileSync(pinFile,JSON.stringify(hashes,null,2)+'\n',{flag:'wx'});
  assert.deepEqual(hashes,JSON.parse(read(pinFile)));
  const rows=[];
  for(const file of fs.readdirSync(folder).filter(f=>f.endsWith('.md')&&f!==index)){
    const full=path.join(folder,file);
    const note=topicNote(read(full),full,index,approved);
    const [front,...sections]=note.split(/^## /m);
    assert(front.includes('](<'+index+'>)')&&sections.length,file);
    for(const section of sections){
      const [id,prompt,meta,...folds]=section.trim().split('\n\n');
      const q=approved.get(id);
      assert(q&&!rows.some(r=>r.id===id),id);
      assert.equal(prompt,q.prompt,id);
      assert.equal(meta,'*Rank '+q.rank+' · '+q.topic+' · '+q.format+' · '+q.difficulty+'*');
      assert.equal(folds.length,4,id);
      if(['SQL-003','SQL-011'].includes(id))
        assert(folds[1].includes('SQL Interview Index.md#sample-database'),id);
      if(id==='REACT-042') assert.equal((folds[1].match(/<button type="button"/g)||[]).length,2);
      if(id==='SPRING-049'){
        assert.match(folds[1],/237.*reply.*37 effects/);
        assert.match(folds[1],/original key/);
      }
      ['success','example','question','hint'].forEach((type,i)=>{
        assert(folds[i].startsWith('> [!'+type+']- ')&&folds[i].length>70,id);
        assert(folds[i].split('\n').every(l=>/^>( |$)/.test(l)),id);
      });
      assert((folds[2].match(/\?\*\* \S/g)||[]).length>=2,id);
      assert(folds[3].includes('**Search terms**')&&folds[3].includes('](https://')&&folds[3].includes('[Return to ranked index]'),id);
      const body=folds.join('\n\n');
      const {preview:k,hash}=hashes[id];
      pins[k]=hash;
      try{
        const h='## '+k+'\n\n',end='\n\n## End';
        const clean=extractPrompt(k,h+prompt+end);
        assert.equal(clean,prompt);
        for(const bad of [h+prompt,h+prompt.slice(1)+end,h+prompt+end+'\n'+h+prompt+end,h+prompt+'\n'+body+end]){
          assert.throws(()=>extractPrompt(k,bad));
        }
        assert.equal([...renderPages(k,clean,'preview').values()].map(html=>load(html)('pre').text()).join(''),prompt);
      }finally{delete pins[k];}
      rows.push({...q,file,body});
    }
  }
  rows.sort((a,b)=>a.rank-b.rank);
  assert.deepEqual([...approved.values()].map(r=>r.rank).sort((a,b)=>a-b),Array.from({length:50},(_,i)=>i+1));
  if(process.argv.includes('--complete-'+key))assert.equal(rows.length,50);
  assert.equal(new Set(rows.map(r=>r.body.split('\n\n')[0])).size,rows.length);
  if(key==='TS'&&process.argv.includes('--examples-TS')){
    const first=Number(process.env.SDE_FROM_RANK||1);
    runTypeScript(rows.filter(row=>row.rank>=first));
  }
  for(const row of rows){
    const m=row.body.match(/\[Related question (.+?)\]\(<(.+?)#(.+?)>\)/);
    assert(m&&rows.some(r=>r.id!==row.id&&r.id===m[1]&&r.file===m[2]&&r.id.toLowerCase()===m[3]),row.id);
    if(process.argv.includes('--examples-'+key)&&row.rank>=Number(process.env.SDE_FROM_RANK||1)){
      if(key==='JS')runJS(row);
      else if(key==='PY')runExamples(row);
      else if(key==='TS')continue;
      else throw new Error('Missing example runner for '+key);
    }
  }
  const link=(q,prefix='')=>'['+q.id+'](<'+prefix+q.file+'#'+q.id.toLowerCase()+'>)';
  const ranked=(q,prefix='')=>'**'+q.rank+'.** '+link(q,prefix)+' · '+q.prompt;
  const links=rows.map(q=>ranked(q,dir+'/')).join('\n\n');
  const home='['+name+' · '+rows.length+' questions](<'+dir+'/'+index+'>)';
  const out=['# '+name+' interview index','[Master question index](<../../00.01 - Master Question Index.md>) · [All interview routes](<../../00.00 - Start Here.md>)',cfg.version+' Try the question before opening the answer. Ranks reflect study priority.'];
  const aiSection = {GENAI: 'llm', RAG: 'rag', AGENT: 'ai-agents'}[key];
  if (aiSection) {
    out[1] += ' · [AI topic directory](<../../../AI Engineering/00.01 - AI Engineering - Topic directory.md#' + aiSection + '>)';
  }
  const extension = {
    KAFKA: ['04.21', 'Revenue with Kafka Streams and Schema Registry'],
    HLD: ['04.22', 'Elasticsearch Catalog Search'],
  }[key];
  if (extension) {
    const [number, title] = extension;
    const file = number+' - Design Pattern and System Design - '+title+'.md';
    out.splice(1, 0, '**Worked extension** · ['+title+'](<../../../Design Pattern and System Design/04 System Design Basics/'+file+'>)');
  }
  if(key==='SQL'){
    const fixture=read(path.join(__dirname,'sde-sql','fixture.sql')).trim();
    out.splice(2, 0,
      'Open **Study progress** under a question to record its attempt and review. Each question saves its own checks in this browser.',
      'To study the concepts in order, start with the [SQL and PostgreSQL Engineering reading index](<../../../SQL and PostgreSQL Engineering/00.00 - SQL and PostgreSQL Engineering - Reading Index.md>). Return here to practice the same decisions under interview conditions.');
    out.push('## Sample database',
      'Use a fresh, empty PostgreSQL practice database. Run this setup once before trying the order and payment queries. Start over in a new database if an exercise changes the sample rows.',
      '> [!example]- Copy the PostgreSQL setup\n>\n> ~~~sql\n'+fixture.replace(/^/gm,'> ')+'\n> ~~~');
    const transactions=read(path.join(__dirname,'sde-sql','transactions.sql')).trim();
    out.push('## Transaction practice data',
      'Run this in the same disposable database for the [transactions and locking questions](<05 - SQL Transactions and locking.md>). Open a second connection to that database for the concurrency walkthroughs. Reset any affected rows between examples so each starts with the values below.',
      '> [!example]- Copy the transaction setup\n>\n> ~~~sql\n'+transactions.replace(/^(.+)$/gm,'> $1').replace(/^$/gm,'>')+'\n> ~~~');
  }
  for(const [lo,hi] of [[1,10],[11,25],[26,50]]){
    const group=rows.filter(q=>q.rank>=lo&&q.rank<=hi);
    if(group.length)out.push('## Ranks '+lo+' to '+hi,...group.map(q=>ranked(q)));
  }
  for(const [title,field] of [['By topic','topic'],['By exercise','format']]){
    out.push('## '+title,...[...new Set(rows.map(q=>q[field]))].map(t=>'**'+t+'** · '+rows.filter(q=>q[field]===t).map(q=>link(q)).join(' · ')));
  }
  save(path.join(folder,index),out.join('\n\n')+'\n');
  const choose=n=>link(rows.find(q=>Number(q.id.slice(-3))===n),dir+'/');
  const pages=[
    home,
    '## '+name+'\n\n'+home+'\n\n'+links,
    '## '+cfg.roles+'\n\n'+cfg.intro+'\n\n'+rows.slice(0,5).map(q=>link(q,dir+'/')).join(' → '),
    '## '+name+' technical discussion\n\n'+home+'\n\n'+[...new Set(rows.map(q=>q.format))].map(t=>'- **'+t+'** · '+rows.filter(q=>q.format===t).map(q=>link(q,dir+'/')).join(' · ')).join('\n'),
    '## '+name+' symptoms\n\n'+cfg.symptoms.map(([title,n])=>'- '+title+' → '+choose(n)).join('\n')+'\n\n## '+name+' topics\n\n'+[...new Set(rows.map(q=>q.topic))].map(t=>'### '+t+'\n\n'+rows.filter(q=>q.topic===t).map(q=>'- '+link(q,dir+'/')+' · '+q.body.match(/\*\*Search terms\*\* · (.+)/)[1]).join('\n')).join('\n\n')
  ];
  console.log(name,rows.length,'answers, coverage mapping, hash-pinned previews and related links passed.');
  return {rows,folder,pages,hashes};
}
const react={
  name:'React',key:'REACT',dir:'01 Languages and Frontend/05 React',
  preview:n=>'L'+String(n+4).padStart(2,'0'),
  roles:'React UI engineering',intro:'Trace one interaction through state ownership, rendering and cleanup.',
  version:'Use React 19 and strict TypeScript. Each TSX block is a separate module.',
  symptoms:[['A draft moves to the wrong customer',3],['A room stays connected after navigation',8],
    ['A theme change renders the avatar',17],['A timer stalls at one',9],['Old search results win',23],
    ['Selecting a row renders the whole table',29],['Reset leaves old form data',35]]
};
const spring={
  name:'Spring Boot',key:'SPRING',dir:'02 Backend and Persistence/06 Spring Boot',
  preview:n=>n<=46?'J'+(53+n):'W'+(9+n),
  roles:'Spring Boot backend',intro:'Trace startup, injected collaborators and the transaction that owns a write.',
  version:'Assume Java 21, Spring Boot 4.0.6, servlet MVC and one relational database with default proxy-based transaction rules.',
  symptoms:[['Checkout fails but an order remains',14],['The application starts without an HTTP port',1],['A dependency is null during construction',2]]
};
const fastapi={
  name:'FastAPI',key:'FASTAPI',dir:'02 Backend and Persistence/07 FastAPI',
  preview:n=>'QFASTAPI-'+String(n).padStart(3,'0'),
  roles:'Python backend · FastAPI {#python-backend-2}',intro:'Follow an ASGI request from validation through execution and resource cleanup.',
  version:'Use FastAPI 0.135.2, Pydantic 2.11.1 and a single asyncio worker unless stated otherwise.',
  symptoms:[['A partner request freezes unrelated routes',1],['The same user lookup runs twice',21],['A numeric string fails validation',13],['A stream reads from a closed session',22]]
};
const jpa={
  name:'JPA and Hibernate',key:'JPA',dir:'02 Backend and Persistence/08 JPA and Hibernate',
  preview:n=>'QJPA-'+String(n).padStart(3,'0'),
  roles:'Java persistence',intro:'Predict the SQL, follow entity state and verify the committed rows in a fresh context.',
  version:'Assume Java 21, Jakarta Persistence 3.2, Hibernate ORM 7.2.12.Final and Spring Data JPA 4.0.5. Examples use resource-local transactions and H2 unless stated otherwise.',
  symptoms:[['Mapping a list triggers extra selects',17],['A changed field saves without a repository call',4],
    ['A child has a null foreign key',9],['One of two edits fails at flush',37],['A page loses parent orders',31]]
};
const sql={
  name:'SQL',key:'SQL',dir:'02 Backend and Persistence/09 SQL',
  preview:n=>'QSQL-'+String(n).padStart(3,'0'),
  roles:'Relational databases',intro:'Predict the rows first, then verify the result and inspect the access path.',
  version:'Use PostgreSQL 19. Amounts are integer units. Customer IDs are unique in customers, names can repeat and a null order customer_id means a guest. Known customers have non-null IDs.',
  symptoms:[['Customers with zero payments disappear',1],['A guest order breaks an exclusion query',2],
    ['Split payments inflate the total',3],['The optimizer ignores an index',19],['Two buyers reserve one item',28]]
};
const genai={
  name:'GenAI and LLM fundamentals',key:'GENAI',dir:'03 AI/10 GenAI and LLM fundamentals',
  preview:n=>'QGENAI-'+String(n).padStart(3,'0'),
  roles:'Applied AI · Language models {#applied-ai}',intro:'Trace one prediction, explain what evidence it used and show how you would test it.',
  version:'Assume a causal text transformer unless stated otherwise. Numerical examples illustrate the mechanism and do not predict a particular model’s output.',
  symptoms:[['Short identifiers consume the context budget',2],['A search finds an expired policy',6],
    ['A later word cannot influence an earlier position',7],['An order balance is missing',25],['A reply quotes the wrong deadline',38]]
};
const rag={
  name:'RAG and vector databases',key:'RAG',dir:'03 AI/11 RAG and vector databases',
  preview:n=>'QRAG-'+String(n).padStart(3,'0'),
  roles:'Applied AI · Retrieval {#applied-ai-1}',intro:'Follow the evidence from the original source to the final claim. Identify the first stage that loses a required fact.',
  version:'Use a versioned support knowledge base. Search only documents available to the caller. Treat numerical examples as illustrative unless the question specifies a benchmark.',
  symptoms:[['A citation needs a source location',1],['A table loses its exception',9],
    ['A small corpus needs a search baseline',15],['Search misses an error code',24],['The right policy yields a wrong answer',41]]
};
const agent={
  name:'Agentic AI and MCP',key:'AGENT',dir:'03 AI/12 Agentic AI and MCP',
  preview:n=>'QAGENT-'+String(n).padStart(3,'0'),
  roles:'Applied AI · Agent actions {#applied-ai-2}',intro:'Trace the proposed call to a verified effect and explain who can authorize each step.',
  version:'Protocol examples use [MCP revision 2025-11-25](https://modelcontextprotocol.io/specification/2025-11-25). Check the revision your client and server support before applying the handshake and capability examples. Assume synthetic support data and simulated external effects. State the service guarantees before recommending a retry.',
  symptoms:[['A fixed workflow feels too rigid',1],['The model proposes an order lookup',9],
    ['A host needs ticket data',17],['Several clients need one integration',18],['Payment confirmation is missing',35]]
};
const ms={
  name:'Microservices',key:'MS',dir:'04 Services and Infrastructure/13 Microservices',
  preview:n=>'QMS-'+String(n).padStart(3,'0'),
  roles:'Service design',intro:'Follow checkout across owners and explain how each failure changes the customer-visible result.',
  version:'Use checkout as a running example. State which service owns each decision and what the caller can safely conclude after a timeout.',
  symptoms:[['The team is considering a split',1],['Two buyers want the last unit',2],
    ['An email outage delays checkout',9],['A payment reply is missing',17],['Reserved stock needs releasing',18]]
};
const kafka={
  name:'Kafka and event-driven architecture',key:'KAFKA',dir:'04 Services and Infrastructure/14 Kafka and event-driven architecture',
  preview:n=>'QKAFKA-'+String(n).padStart(3,'0'),
  roles:'Event-driven systems',intro:'Trace one event from append to business effect. Explain which progress survives a crash.',
  version:'Assume Apache Kafka 4.1, ordinary consumer groups using subscription-based assignment and Java 21 for client examples. State any additional assumptions about retention, isolation and offset gaps.',
  symptoms:[['Two subscribers need the same order',1],['Dispatch overtakes an address change',9],
    ['A database credit is replayed',23],['Eight consumers share six partitions',24],['A charge may repeat',33]]
};
const dist={
  name:'Distributed systems',key:'DIST',dir:'04 Services and Infrastructure/15 Distributed systems',
  preview:n=>'QDIST-'+String(n).padStart(3,'0'),
  roles:'System design · Distributed guarantees {#system-design}',intro:'Trace the failure, identify who can still act and test the guarantee against a concrete history.',
  version:'Assume crash and network faults unless stated otherwise. Name the invariant, the operation that can stop making progress and the assumptions needed for recovery.',
  symptoms:[['Two regions sell the last seat',1],['A reader sees an old profile',2],
    ['A promoted replica loses an order',10],['Two quorum reads disagree',11],['A merchant dominates traffic',20]]
};
const net={
  name:'Networking and HTTP',key:'NET',dir:'04 Services and Infrastructure/16 Networking and HTTP',
  preview:n=>'QNET-'+String(n).padStart(3,'0'),
  roles:'Full stack · HTTP and networking {#full-stack-1}',intro:'Trace the request one hop at a time and distinguish observed evidence from assumptions.',
  version:'Assume a browser calling an HTTPS API through a reverse proxy. State the HTTP version and identify the connection or component responsible for each observation.',
  symptoms:[['A repeat visit is faster',1],['The handshake succeeds but the request fails',7],
    ['A retry returns a different status',15],['A gateway reports an upstream error',16],['The caller times out',42]]
};
const redis={
  name:'Redis and caching',key:'REDIS',dir:'04 Services and Infrastructure/17 Redis and caching',
  preview:n=>'QREDIS-'+String(n).padStart(3,'0'),
  roles:'System design · Redis and caching {#system-design-1}',intro:'Choose the access pattern and test it against a miss, an overlapping write and an outage.',
  version:'Assume Redis is a disposable cache in front of an authoritative database unless the question changes that role. State the topology and freshness budget.',
  symptoms:[['A database read succeeds but the fill fails',1],['A popular entry expires',8],
    ['An old price returns after an update',9],['A query needs ordered scores',16],['A key disappears before its TTL',23]]
};
const pat={
  name:'Design Patterns',key:'PAT',dir:'05 Design/18 Design Patterns',
  preview:n=>'QPAT-'+String(n).padStart(3,'0'),
  roles:'Java · Design patterns {#java}',intro:'Start with a working design, change one requirement and explain which part must change.',
  version:'Use Java 21 and fake external dependencies. Explain the simpler alternative and the cost of extending each design.',
  symptoms:[['Another payment method arrives',8],['A checkout contract changes',1],
    ['Related products must match',15],['Shared state races',16],['A customer switches plans',2]]
};
const lld={
  name:'Low-Level Design',key:'LLD',dir:'05 Design/19 Low-Level Design',
  preview:n=>'QLLD-'+String(n).padStart(3,'0'),
  roles:'Java · Low-level design {#java-1}',intro:'Name the invariant, show who owns it and walk through the first failing interleaving.',
  version:'Java 21. Assume one process unless the question changes that boundary. Run examples with assertions enabled and state which effects need durable coordination. Try the [machine-coding variations](<../00 - Low-Level Design Machine Coding Variations.md>) after the ranked cases.',
  symptoms:[['Two customers select one seat',9],['An EV needs a charger',10],
    ['A cache entry expires',18],['The coding round is time-boxed',1],['An expense does not split evenly',25]]
};
const hld={
  name:'High-Level Design',key:'HLD',dir:'05 Design/20 High-Level Design',
  preview:n=>'QHLD-'+String(n).padStart(3,'0'),
  roles:'System design · Capacity and architecture {#system-design-2}',intro:'Draw the busiest path, quantify the constraint and explain how the design behaves when a component fails.',
  version:'Treat numbers as illustrative workloads. State the consistency requirement and what evidence would change the design.',
  symptoms:[['Popular seats sell out',8],['A link goes viral',15],['The prompt is vague',1],
    ['Gateways disagree about quota',16],['Chat reconnects after a gap',23]]
};
const aws={
  name:'AWS and Cloud Fundamentals',key:'AWS',dir:'06 Cloud and Operations/21 AWS and Cloud Fundamentals',
  preview:n=>'QAWS-'+String(n).padStart(3,'0'),
  roles:'Infrastructure · Cloud services {#infrastructure}',intro:'Trace the application path, justify each managed service and test what fails under load.',
  version:'AWS is the primary provider. Figures are illustrative. State the required outcome and the signal that would change your choice.',
  symptoms:[['A browser calls a private API tier',1],['A workload changes shape',9],
    ['S3 works but payments time out',2],['A workload needs one bucket',17],['An upload outlives its container',24]]
};
const k8s={
  name:'Docker and Kubernetes',key:'K8S',dir:'06 Cloud and Operations/22 Docker and Kubernetes',
  preview:n=>'QK8S-'+String(n).padStart(3,'0'),
  roles:'Infrastructure · Containers and Kubernetes {#infrastructure-1}',intro:'Trace the container, the controller and the request separately. Verify the serving revision from a client.',
  version:'Assume Linux containers and a Java 21 service. The example manifests use an illustrative registry and health paths. Verify the actual platform and controller behavior.',
  symptoms:[['The container is replaced',1],['A commit needs to serve its first request',14],
    ['A slow dependency triggers restarts',28],['Localhost works but users cannot connect',21],['A deleted Pod reappears',15]]
};
const devops={
  name:'DevOps, CI-CD and Engineering Practices',key:'DEVOPS',dir:'06 Cloud and Operations/23 DevOps, CI-CD and Engineering Practices',
  preview:n=>'QDEVOPS-'+String(n).padStart(3,'0'),
  roles:'Infrastructure · Delivery and rollback {#infrastructure-2}',intro:'Defend each release gate and explain which effects survive a rollback.',
  version:'Follow a Java 21 service through CI/CD. Distinguish the commit, immutable artifact, configuration, schema and observed production behavior.',
  symptoms:[['A commit needs release evidence',1],['Production requires a decision',2],
    ['Two versions serve together',31],['A shared commit is faulty',10],['A column changes while traffic continues',32]]
};
const prod={
  name:'Production Engineering and Troubleshooting',key:'PROD',dir:'06 Cloud and Operations/24 Production Engineering and Troubleshooting',
  preview:n=>'QPROD-'+String(n).padStart(3,'0'),
  roles:'Infrastructure · Incident diagnosis {#infrastructure-3}',intro:'Name your next check, predict what it would distinguish and verify recovery from the customer’s perspective.',
  version:'These are fictional incidents. State the scope, expected evidence and safe mitigation before opening the worked result. Explain how you would communicate and prevent recurrence. Try the [eight staged incident simulations](<../Incident Simulations/00 - Incident Simulation Index.md>).',
  symptoms:[['Checkouts fail after a release',1],['One tenant sees slow requests',2],
    ['The load balancer responds with 503',21],['Database waits rise after scaling',30],['A JVM uses several cores',11]]
};
const project={
  name:'Project Deep Dive and Resume Defence',key:'PROJECT',dir:'07 Experience and Ownership/25 Project Deep Dive and Resume Defence',
  preview:n=>'QPROJECT-'+String(n).padStart(3,'0'),
  roles:'Project deep dive',intro:'Open with user impact. Trace one request and defend the evidence behind one claim.',
  version:'Each answer is a fictional rehearsal. Use your own evidence privately and keep confidential information out of shared notes. Cases are independent unless explicitly linked.',
  symptoms:[['Opening a walkthrough',1],['Separating team and personal work',2],['Drawing the request path',3],['Challenging a speed claim',9],['Defending a design choice',18]]
};
const own={
  name:'Engineering Ownership and Behavioral Interviews',key:'OWN',dir:'07 Experience and Ownership/26 Engineering Ownership and Behavioral Interviews',
  preview:n=>'QOWN-'+String(n).padStart(3,'0'),
  roles:'Engineering ownership',intro:'Name the choice you made, who it affected and what changed afterward.',
  version:'These independent fictional answers illustrate how to discuss evidence. Rehearse with your own experiences privately. Protect colleague and customer identities.',
  symptoms:[['Taking initiative',1],['Disagreeing fairly',10],['Owning a mistake',18],['Clarifying a vague goal',2],['Responding to an outage',19]]
};
module.exports=root=>[python,javascript,typescript,react,spring,fastapi,jpa,sql,genai,rag,agent,ms,kafka,dist,net,redis,pat,lld,hld,aws,k8s,devops,prod,project,own].map(cfg=>bank(root,cfg));
