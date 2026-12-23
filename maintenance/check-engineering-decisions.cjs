// Run with Node 24 from the checkout. Add --site after the website build.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {createSlugger} = require('../website/node_modules/@docusaurus/utils');
const root = path.resolve(__dirname, '..', 'Revision Library');
const files = fs.readdirSync(root, {recursive:true}).filter(f => f.endsWith('.md'));
const notes = new Map();
for (const file of files) {
  const key = path.basename(file,'.md');
  if (!notes.has(key)) notes.set(key,[]);
  notes.get(key).push(file);
}
const titles = [
  "04.19 - Design Pattern and System Design - Choosing Technology a Team Can Operate",
  "04.20 - Design Pattern and System Design - Latency and Bottlenecks",
  "05.25 - Design Pattern and System Design - Scaling Chat with a Small Team",
  "05.26 - Design Pattern and System Design - Scaling Chat with a Small Team Worked Design",
  "14.06 - Cloud Infrastructure and Platform Engineering - When Does Owning Infrastructure Pay",
  "04.05 - SQL and PostgreSQL Engineering - Scaling PostgreSQL at Figma",
  "10.03 - Engineering Decision Practice",
  "12.03 - Cloud Infrastructure and Platform Engineering - Alerting and Incident Reconstruction",
  "00.05 - Distributed Systems - Incident Review",
  "01.01 - Microservices Architecture - Reasons to Split",
  "02.03 - Microservices Architecture - Compatible Contract Changes",
  "04.04 - SQL and PostgreSQL Engineering - Discord Message Storage"
];
const read = f => fs.readFileSync(path.resolve(root,f),'utf8').replaceAll('\r','');
function unique(title) {
  const matches = notes.get(title) || [];
  assert.equal(matches.length,1,title);
  return matches[0];
}
const pages = titles.map(unique);
let checked = 0;
for(const file of pages) {
  const source = read(file);
  const number = path.basename(file).slice(0,5);
  assert.equal(files.filter(f => path.dirname(f) === path.dirname(file) &&
    path.basename(f).startsWith(number+' - ')).length,1,file);
  const headings = [...source.matchAll(/^#+ (.+)$/gm)].map(m=>createSlugger().slug(m[1]));
  assert.equal(new Set(headings).size,headings.length,'Repeated heading in '+file);
  for(const [,name] of source.matchAll(/\[\[([^|\]#\n]+)(?:#[^\]|]+)?(?:\|[^\]]*)?\]\]/g)) {
    unique(name.replace(/\\$/,''));
    checked++;
  }
  for (const [,target] of source.matchAll(/\]\(<([^>]+)>\)/g)) {
    if (!target) continue;
    const [dest,fragment] = target.split('#');
    const text=read(path.resolve(root,path.dirname(file),dest));
    if(fragment) assert.ok(text.split('\n').some(l => /^#+ /.test(l) &&
      createSlugger().slug(l.replace(/^#+ /,'')) === fragment),target);
    checked++;
  }
}
const [tech, latency, prompt, chat, cost, figma, guide, reliability,
  incident, modules, contracts] = pages;
const topics = [
  ['Netflix', reliability, 'a-controlled-delay--google-sre-and-netflix-chap'],
  ['Google SRE', reliability, 'can-the-survivors-absorb-the-traffic'],
  ['Stripe', contracts, 'stripe--can-one-client-upgrade-alone'],
  ['Cloudflare', incident, 'cloudflare--did-the-repair-hold'],
  ['Discord', guide, 'live-copy'],
  ['Figma', guide, 'one-hot-owner'],
  ['Shopify', modules, 'shopify--who-may-depend-on-what'],
  ['WhatsApp', chat], ['Zerodha', tech], ['37signals', cost], ['Jeff Dean', latency]
];
const labels = topics.map(([name], i) => (i+1)+' · '+name);
const rows = text => text.split('\n')
  .filter(line => /^(> )?\|/.test(line))
  .map(line => line.split('|').slice(1,-1).map(cell => cell.trim()));
const fmt = n => n.toLocaleString('en-US');
function values(text, pattern, file) {
  const match = text.match(pattern);
  assert.ok(match, file+' missing inputs for '+pattern);
  return match.slice(1).map(v => Number(v.replaceAll(',','')));
}
function expect(file, text, ...parts) {
  for (const part of parts) assert.ok(text.includes(part), file+' expected '+part);
}

function practicePanels(text, heading, kind) {
  const section = text.split('## '+heading+'\n')[1]?.split('\n## ')[0];
  assert.ok(section,guide+' missing '+heading);
  const items = [...section.matchAll(/^> \[!(question|success)\]- (.+)\n> (.+)$/gm)];
  assert.deepEqual(items.map(m=>[m[1],m[2]]),labels.map(label=>[kind,label]),heading+' hidden panels');
  return items.map(m=>m[3]);
}

function checkMerchant(text, file) {
  const [capacity] = values(text,/([\d,]+) writes\/s(?: together|\. Demand)/,file);
  const [writes] = values(text,/([\d,]+)(?: distinct writes\/s|\/s\. Compare two balanced)/,file);
  const [share] = values(text,/(?:contributes|supplies) (\d+)%/,file);
  const hot = writes*share/100;
  assert.ok(writes/2 < capacity && hot > capacity,file+' merchant overload conclusion');
  const unit = file===guide ? '/s' : ' writes/s';
  expect(file,text,fmt(writes/2)+(file===guide ? ' writes/s per shard' : unit),fmt(hot)+unit);
}

function checkRoutes(text) {
  const decisions = rows(text).slice(2);
  assert.deepEqual(decisions.map(r => r[0].split('. ')[0]), labels, guide+' topic IDs and names');
  for (const [i, row] of decisions.entries()) {
    const [,file,anchor] = topics[i];
    const dest = file === guide ? '' : path.relative(path.dirname(guide),file).split(path.sep).join('/');
    const link = dest+(anchor ? '#'+anchor : '');
    assert.equal(row.length,3,labels[i]+' should conceal the follow-up');
    assert.ok(row[2].endsWith(dest ? '](<'+link+'>)' : ']('+link+')'),guide+' destination for '+labels[i]);
  }
  const questions = practicePanels(text,'Second attempts','question');
  const scores = practicePanels(text,'Scoring checks','success');
  questions.forEach((body,i)=>assert.ok(body.includes('?'),labels[i]+' question'));
  expect(guide,questions[2],'single live snapshot destination','A and B are API clients');
  expect(guide,questions[9],'undiscounted second-pass worksheet','Exclude the separate control drill','month 18 to month 30');
  expect(guide,questions[7],'100,000 requests/s','seven online devices','one group down','some capacity left');
  expect(guide,questions[8],'fee falls by half','ten hours a month','exact history requirement');
  expect(guide,questions[10],'in sequence','original pool wait','halving the profile lookup');
  checkMerchant(text,guide);
  for(const id of ['live-copy','one-hot-owner'])
    assert.ok(text.split('\n').some(l=>l.startsWith('## ') && createSlugger().slug(l.slice(3))===id),guide+' #'+id);
}

// Calculate from the monthly cost rows. Compare each row of the printed answer.
function checkCosts(text) {
  const table = rows(text);
  const inputs = (name,unit="") => {
    const row = table.find(r=>r[0]===name);
    assert.ok(row, cost+' missing '+name);
    return row.slice(1).map(cell=>{
      assert.ok(cell.endsWith(unit),cost+' unit for '+name);
      return Number(cell.slice(0,cell.length-unit.length));
    });
  };
  const sum = names => [0,1,2].map(i => names.reduce((n,name)=>n+inputs(name)[i],0));
  const initial = sum(['Hardware at month 0','Migration and parallel operation at month 0']);
  const running = sum(['Compute and managed services','Rack and power','Transit','Backups','Support']
    .map(x=>x+' per month'));
  const replacement = inputs('Replacement in month 18');
  const cash = m => initial.map((v,i)=>v+m*running[i]+(m>=18 ? replacement[i] : 0));
  const answers = table.filter(r=>/^\d+$/.test(r[0])).map(r=>r.map(Number));
  assert.deepEqual(answers.map(r=>r[0]),[17,18,26,27,36],cost+' comparison months');
  for(const [m,...shown] of answers) assert.deepEqual(shown,cash(m),cost+' month '+m);
  const [cloud,owned,hybrid] = cash(36);
  const hours = inputs('Existing engineer hours per month');
  const extra = (hours[2]-hours[0])*36;
  const months = Array.from({length:36},(_,i)=>i+1);
  // Compute feasibility before trusting the printed choice, including the independent control drill.
  const [available] = values(text,/spare (\d+) hours\/month/,cost);
  const restore = inputs('Last restoration drill', ' min');
  expect(cost,text,'restore from backup within one hour','All three meet the data-loss target');
  const eligible = restore.map((minutes,i)=>minutes<=60 && hours[i]<=available);
  assert.deepEqual(eligible,[true,false,true],cost+' restore and staffing eligibility');
  assert.ok(restore[1]>60 && hours[1]>available && hybrid<cloud,cost+' baseline decision');
  expect(cost,text,'Ownership fails the restore and staffing gates. Choose hybrid on cash');
  const [limit,cloudTime,hybridTime,ownedTime,cap] = values(text,
    /within (\d+) minutes\. A fictional drill takes (\d+) minutes on cloud.*?(\d+) on hybrid.*?(\d+) on owned.*?at most USD ([\d,]+) extra/,cost);
  const [discount] = values(text,/A (\d+)% discount on the entire cloud bill/,cost);
  const premium = Math.round((hybrid-cloud*(1-discount/100))*1000);
  const extraCash = [0,Math.round((owned-cloud*(1-discount/100))*1000),premium];
  const qualifies = (times,budget) => times.map((t,i)=>eligible[i] && t<=limit && extraCash[i]<=budget);
  const times = [cloudTime,ownedTime,hybridTime];
  assert.deepEqual(qualifies(times,cap),[false,false,true],cost+' promotion eligibility');
  assert.deepEqual(qualifies(times,15000),[false,false,false],cost+' tighter premium ceiling');
  assert.ok(qualifies([12,ownedTime,hybridTime],cap)[0] && premium>0,cost+' faster cloud promotion');
  expect(cost,text,'USD '+fmt(premium)+' premium fits the USD '+fmt(cap)+' limit, with USD '+fmt(cap-premium)+' left',
    '12-minute independent promotion at the same price, choose cloud','USD 15,000 before that, no option passes');
  const later = m => initial[2]+running[2]*m+(m>=30 ? replacement[2] : 0);
  const score = practicePanels(read(guide),'Scoring checks','success')[9];
  expect(guide,score,'tie in month '+months.find(m=>later(m)===cash(m)[0]),
    'first saves in month '+months.find(m=>later(m)<cash(m)[0]),
    'hybrid to '+later(30)+' versus '+cash(30)[0],'grows to '+(cloud-later(36))+' by month 36');
  for(const col of [1,2]) {
    const first = months.find(m=>cash(m)[col]<cash(m)[0]);
    expect(cost,text,'first save cash at month '+first);
  }
  const [rent,upfront,monthly] = values(text,/USD ([\d,]+) every month.*USD ([\d,]+).*USD ([\d,]+) per month/,cost);
  expect(cost,text,'tie at month '+upfront/(rent-monthly),'USD '+fmt(36*rent),
    'USD '+fmt(upfront+36*monthly),'USD '+fmt(upfront+36*(monthly+2000)),
    'tie to month '+upfront/(rent-monthly-2000),
    fmt((cloud-hybrid)*1000)+' saving consumes '+extra+' additional',
    ((cloud-hybrid)*1000/extra).toFixed(2)+' per hour',
    'totals '+(36*10), 'brings it to '+cloud*0.9,'total reaches '+(hybrid+30),
    'full total to '+(owned+36*2));
}

function checkChat(question,answer) {
  const [readPct,sendPct] = values(question,/history page (\d+)%.*message send (\d+)%/,prompt);
  const [eligible,hit,partial] = values(question,/(\d+)% of history page requests are eligible.*?(\d+)% of eligible pages.*?only (\d+)% eligible/,prompt);
  assert.deepEqual([readPct,sendPct,eligible,hit,partial],[90,10,100,95,80],prompt+' mix and cache assumptions');
  expect(prompt,question,'four 1 KiB delivery attempts','A page returns 20 KiB','30 seconds');
  const [initial,initialSends] = values(question,/Original database \| ([\d,]+) source history reads and ([\d,]+) sends/,prompt);
  const [expanded,expandedSends] = values(question,/Expanded managed database per partition \| ([\d,]+) source reads and ([\d,]+) sends/,prompt);
  const [worker] = values(question,/Delivery worker group \| ([\d,]+) attempts/,prompt);
  const [ordered] = values(question,/One ordered channel on expanded database \| ([\d,]+) sends/,prompt);
  assert.deepEqual([initial,initialSends,expanded,expandedSends,worker,ordered],
    [2000,1500,8000,15000,8000,2000],prompt+' capacity limits');
  const table = rows(answer).filter(r=>/^\d/.test(r[0]));
  const rates = [100,1000,10000,100000,1000000];
  assert.equal(table.length,8,chat+' expected five baseline rows and three bypass rows');
  const misses = (pages,share) => pages*(10000-share*hit)/10000;
  for(const [i,r] of rates.entries()) {
    const reads=r*readPct/100, writes=r*sendPct/100;
    assert.deepEqual(table[i].slice(0,5),[r,reads,misses(reads,i<2?0:eligible),writes,writes*4].map(fmt),
      chat+' baseline at '+fmt(r));
    if(i<2) continue;
    const demand=misses(reads,partial), cap=[initial,expanded,8*expanded][i-2];
    assert.deepEqual(table[i+3],[r,demand,cap,demand-cap].map(fmt),chat+' bypass at '+fmt(r));
  }
  const source=misses(900000,eligible), sends=100000, deliveries=sends*4;
  const [groups] = values(table[4][5],/^Eight expanded partitions, (\d+) groups$/,chat);
  const [budget,baseHours] = values(question,/at most (\d+) operator hours.*the (\d+) already committed/,prompt);
  expect(prompt,question,'worker pool adds two hours','expansion adds four hours','drills add six more',
    'two additional operator hours','first request for that revision must fetch a page from the source');
  const staffed = baseHours+2+4+2;
  const finalHours = staffed+6;
  assert.ok(staffed<=budget && finalHours>budget,chat+' staffing decision');
  expect(chat,answer,'= '+staffed+' operator hours','to '+finalHours+' at the last stage',
    "exceeds the team's "+budget+' hours. Do not launch');
  const spare = (count,attempts)=>count*worker-attempts;
  assert.equal(spare(5,40000),0,'Matching demand gives no spare capacity');
  assert.ok(spare(groups,deliveries)>0,chat+' worker capacity');
  expect(chat,answer,'Five groups exactly match demand, so choose six');
  const pages = rates[3]*readPct/100, fills = rates[3]*sendPct/100;
  const ceiling = (1-fills/pages)*100;
  const attempts = fills*7;
  const provision = Math.floor(attempts/worker)+2; // One unavailable, strictly positive spare capacity.
  expect(guide,practicePanels(read(guide),'Scoring checks','success')[7],
    fmt(attempts)+' attempts/s','Provision '+provision+' groups',fmt((provision-1)*worker)+' attempts/s',
    fmt(spare(provision-1,attempts))+'/s spare');
  assert.ok(ceiling<hit && fills>expanded,chat+' revision pressure');
  const revision = answer.split('## What if every revision needs a fresh page?')[1]?.split('\n## ')[0] || '';
  expect(chat,revision,fmt(fills)+' sends and '+fmt(pages)+' page requests',
    fmt(pages-fills)+' / '+fmt(pages)+' = '+ceiling.toFixed(1)+'%',
    fmt(misses(pages,eligible))+' misses/s', 'shortfall of at least '+fmt(fills-expanded)+' reads/s');
  const allowed=5*worker-80000/20-2000;
  expect(chat,answer,fmt(expanded*8-source)+' reads, '+fmt(expandedSends*8-sends)+' sends and '+fmt(spare(groups,deliveries))+' attempts/s',
    ((900000*20+deliveries)/1024**2).toFixed(2)+' GiB/s',
    ((1-8*expanded/900000)*10000/hit).toFixed(2)+'% eligibility',
    fmt((3000-ordered)*600)+' in ten minutes',fmt(allowed)+'/s',fmt(allowed/4)+' new sends/s',
    (80000/(6*worker-40000-2000)).toFixed(2)+' seconds',
    (80000/(6*worker)).toFixed(2)+' seconds');
}

function checkLatency(text) {
  const [start,auth,fork,profile,join,end] = values(text,/time \(ms\)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)\s+(\d+)/,latency);
  const trace = (wait,history) => auth-start+wait+Math.max(profile-fork,history)+end-join;
  const wait=fork-auth, history=join-fork;
  const serial=auth-start+wait+(profile-fork)+history+end-join;
  const saved=(profile-fork)/2;
  expect(guide,practicePanels(read(guide),'Scoring checks','success')[10],
    '= '+serial+' ms','gives '+(serial-saved)+' ms','saves '+saved+' ms');
  expect(latency,text,wait+' + max('+(profile-fork)+', '+history+') + '+(end-join)+' = '+trace(wait,history)+' ms',
    'finishes at '+profile+' ms', 'to '+trace(wait,history-6)+' ms', 'give '+trace(3,history)+' ms',
    'is '+trace(3,30)+' ms', (.99**100*100).toFixed(1)+'%');
  assert.ok(text.replace(/\s+/g,' ').includes((join-profile)+' ms join'),latency+' idle interval');
  for(const j of [0,1]) {
    const samples=Array.from({length:100},(_,i)=>2+100*(i===0)+100*(i===j));
    const p99=samples.sort((a,b)=>a-b)[98];
    expect(latency,text,'End-to-end p99 is '+p99+' ms');
  }
}
function checkReliability(text,practice=read(guide)) {
  const groups=rows(text).filter(r=>['Delay','Control','Other traffic to this point'].includes(r[0]))
    .map(r=>r.slice(1).map(v=>Number(v.replaceAll(',',''))));
  assert.equal(groups.length,3,reliability+' cohort inputs');
  const total=i=>groups.reduce((n,row)=>n+row[i],0);
  const [d,c]=groups.map(([size,bad])=>bad/size);
  const [moved,x,maxX,y,maxY]=values(text,/moving (\d+) attempts.*handles (\d+) of a safe ([\d,]+).*handles (\d+) of (\d+)/,reliability);
  const [objective]=values(text,/30-day target is ([\d.]+)%/,reliability);
  const [retry]=values(practicePanels(practice,'Second attempts','question')[1],/retries add (\d+)%/,guide);
  const [admitX,admitY]=[maxX-x,maxY-y].map(n=>Math.floor(n*100/(100+retry)));
  expect(guide,practicePanels(practice,'Scoring checks','success')[1],
    'rounded down to '+admitX,'rounded down to '+admitY,(admitX+admitY)+' new attempts/s','defer '+(moved-admitX-admitY));
  const burn=rate=>Number((rate*100/(100-objective)).toFixed(2));
  const [minimum]=values(text,/at least (\d+) eligible lookups per group per window/,reliability);
  const [threshold] = values(text,/In each group require at least ([\d.]+)% correct/,reliability);
  const oneMiss = 100*(minimum-1)/minimum;
  assert.ok(threshold===objective && oneMiss<threshold,reliability+' recovery threshold');
  expect(reliability,text,'One miss in '+minimum+' yields '+oneMiss+'% and fails',
    'Cap each group at 1,000 original lookups','A is inconclusive about the fallback',
    'Stop on lost telemetry','A single wrong-account response stops either run immediately');
  const trials = rows(text).filter(r=>r[0]==='A'||r[0]==='B');
  assert.deepEqual(trials.map(r=>r[0]),['A','B'],'fallback trials');
  for (const [name,...r] of trials) {
    const [n,injected,attempts,completed,good]=r.map(Number);
    assert.ok(n===500 && n===injected && good===n && completed===attempts && attempts<=injected &&
      (name==='A' ? attempts===0 : attempts>0),reliability+' fallback trial '+name);
    if(name==='B') expect(reliability,text,attempts+' of '+n+' delayed lookups','all '+completed+' succeeded',
      'other '+(good-completed)+' succeeded on the primary');
  }
  expect(reliability,text,'Zero misses in '+(minimum-1)+' is insufficient',
    fmt(total(1))+' of '+fmt(total(0)),'That is '+burn(total(1)/total(0))+'× burn',
    'misses '+d*100+'%, or '+burn(d)+'×','against '+c*100+'%, or '+burn(c)+'×',
    ((d-c)*100).toFixed(1)+' percentage points','falls short by '+(moved-(maxX-x)-(maxY-y)),
    'overload Y by '+(moved/2-(maxY-y)),'One miss in '+minimum+' yields '+((minimum-1)/minimum*100)+'%');
}
function checkSearch(text) {
  const options=rows(text).slice(2,4);
  const cash=options.reduce((n,r)=>n+Number(r[4].replace(/[^\d]/g,'')),0);
  const hours=options.reduce((n,r)=>n+Number(r[5]),0);
  const restore=options.reduce((n,r)=>n+parseInt(r[3],10),0);
  const [available]=values(text,/spare (\d+) hours\/month/,tech);
  const reduced=cash-Number(options[1][4].replace(/[^\d]/g,''))/2;
  const revisedHours=Number(options[0][5])+10;
  assert.ok(revisedHours>available,tech+' revised staffing decision');
  expect(guide,practicePanels(read(guide),'Scoring checks','success')[8],
    'USD '+fmt(reduced)+'/month',revisedHours+' hours against '+available);
  expect(tech,text,'= USD '+fmt(cash)+'.','= '+hours+' hours','needs '+(hours+2)+' hours',
    '= '+restore+' minutes exceeds');
}

const checks = new Map([[guide,checkRoutes],[cost,checkCosts],[latency,checkLatency],
  [reliability,checkReliability],[tech,checkSearch]]);
for(const [file,check] of checks) check(read(file));
checkChat(read(prompt),read(chat));
checkMerchant(read(figma),figma);
console.log(pages.length+' lessons, '+checked+' references, 11 routes and numerical examples passed');

// Negative tests run against strings only. A missing fixture must fail the test itself.
let rejected=0;
function rejectChange(text,from,to,check,reason) {
  assert.ok(text.includes(from),'Missing negative-test fixture '+from);
  assert.throws(()=>check(text.replace(from,to)),reason,'Accepted incorrect '+to);
  rejected++;
}
function testEdits() {
  rejectChange(read(cost),'| 36 | 432 | 384 | 408 |','| 36 | 432 | 384 | 804 |',checkCosts,/month 36/);
  rejectChange(read(prompt),'95% of eligible pages','65% of eligible pages',s=>checkChat(s,read(chat)),/cache assumptions/);
  rejectChange(read(reliability),'or 30×','or 300×',checkReliability,/expected misses/);
  rejectChange(read(latency),'= 38 ms','= 83 ms',checkLatency,/expected .*max/);
  rejectChange(read(guide),'| 2 · Google SRE','| 1 · Google SRE',checkRoutes,/topic IDs/);
  rejectChange(read(chat),'| 10,000 | 9,000 | 450 |','| 10,000 | 9,000 | 900 |',s=>checkChat(read(prompt),s),/baseline at 10,000/);
  rejectChange(read(guide),'#stripe--can-one-client-upgrade-alone','#incorrect-anchor',checkRoutes,/destination for 3/);
  rejectChange(read(guide),'#live-copy','#one-hot-owner',checkRoutes,/destination for 5/);
  rejectChange(read(chat),'| 10,000 | 2,160 |','| 10,000 | 2,610 |',s=>checkChat(read(prompt),s),/bypass at 10,000/);
  rejectChange(read(cost),'74 min | 52 min','74 min | 72 min',checkCosts,/restore and staffing eligibility/);
  rejectChange(read(cost),'11 on hybrid','21 on hybrid',checkCosts,/promotion eligibility/);
  rejectChange(read(prompt),'at most 24 operator hours','at most 30 operator hours',s=>checkChat(s,read(chat)),/staffing decision/);
  rejectChange(read(chat),'Eight expanded partitions, 60 groups','Eight expanded partitions, 40 groups',s=>checkChat(read(prompt),s),/worker capacity/);
  rejectChange(read(chat),'cap new attempts at 34,000/s','cap new attempts at 38,000/s',s=>checkChat(read(prompt),s),/expected 34,000/);
  rejectChange(read(reliability),'at least 99.9% correct','at least 99.0% correct',checkReliability,/recovery threshold/);
  rejectChange(read(figma),'contributes 75%','contributes 25%',s=>checkMerchant(s,figma),/merchant overload/);
  rejectChange(read(guide),'one merchant supplies 75%','one merchant supplies 25%',checkRoutes,/merchant overload/);
  rejectChange(read(latency),'3 ms wait would give 29 ms','3 ms wait would give 35 ms',checkLatency,/expected give 29/);
  rejectChange(read(chat),'= 88.9%','= 98.9%',s=>checkChat(read(prompt),s),/expected 80,000/);
  rejectChange(read(reliability),'120 | 120 | 500','120 | 119 | 500',checkReliability,/fallback trial B/);
  rejectChange(read(guide),'undiscounted second-pass','discounted second-pass',checkRoutes,/expected undiscounted/);
  rejectChange(read(guide),'defer 56','defer 55',s=>checkReliability(read(reliability),s),/expected defer 56/);
}
testEdits();

function checkSite() {
  const {load} = require('../website/node_modules/cheerio');
  const {isPublicNote} = require('../website/src/remark/public-notes');
  const base = path.resolve(__dirname,'../website/build');
  const hub = unique('00.00 - Interview Preparation Index');
  const slash = file=>file.split(path.sep).join('/');
  const url = file=>'/preprev/docs/'+slash(file).replace(/\.md$/,'');
  const address = (file,href)=>{
    const u = new URL(href,'https://local.invalid'+encodeURI(url(file)));
    return u.origin==='https://local.invalid' ? decodeURIComponent(u.pathname+u.hash) : null;
  };
  const articles = new Map();
  const fresh = (file,modified,built)=>assert.ok(built>=modified,'Stale HTML for '+file+'. Run npm run build in website.');
  const ids=new Map();
  function checkArticleLink(file,href) {
    const prefix='/preprev/docs/';
    if (!href?.startsWith(prefix)) return;
    const [route,fragment]=href.slice(prefix.length).split('#');
    const dest=path.join(base,'docs',route+'.html');
    assert.ok(fs.existsSync(dest), file+' missing destination '+href);
    if (!fragment) return;
    if (!ids.has(dest)) {
      const target=load(fs.readFileSync(dest,'utf8'));
      ids.set(dest,new Set(target('[id]').toArray().map(el=>el.attribs.id)));
    }
    assert.ok(ids.get(dest).has(fragment),file+' missing anchor '+href);
  }
  for (const file of [...pages,hub]) {
    if(!isPublicNote(slash(file))) {
      assert.ok([figma,pages[11]].includes(file),'Required public page excluded '+file);
      continue;
    }
    const target=path.join(base,'docs',file.replace(/\.md$/,'.html'));
    assert.ok(fs.existsSync(target),'Missing site page '+file);
    fresh(file,fs.statSync(path.join(root,file)).mtimeMs,fs.statSync(target).mtimeMs);
    const html=fs.readFileSync(target,'utf8');
    const $=load(html);
    assert.equal($('article').length,1,file+' article');
    const hrefs=$('article a[href]').toArray().map(a=>address(file,$(a).attr('href')));
    for (const href of hrefs) checkArticleLink(file,href);
    if(file!==guide) assert.ok(hrefs.includes(url(guide)),file+' lacks a practice link');
    articles.set(file,$);
  }

  const normalize = text=>text.replace(/\s+/g,' ').trim();
  function checkPanels($,id,heading,kind) {
    const panels = $('article #'+id).nextUntil('h2').filter('details');
    const bodies = practicePanels(read(guide),heading,kind);
    assert.deepEqual(panels.toArray().map(el=>$(el).children('summary').text().trim()),labels,
      'Missing or reordered '+heading);
    assert.equal(panels.filter('[open]').length,0,heading+' must start closed');
    panels.each((i,el)=>{
      const body = $(el).find('.obsidian-callout-body');
      assert.equal(normalize(body.text()),normalize(bodies[i]),heading+' body for '+labels[i]);
    });
  }

  // Match plain paragraphs within their own section, not a duplicate elsewhere on the page.
  function checkParagraph($,file,heading,startsWith) {
    const id = createSlugger().slug(heading);
    const section = read(file).split('## '+heading+'\n')[1]?.split('\n## ')[0];
    const source = section?.split('\n').map(line=>line.replace(/^> /,'')).find(s=>s.startsWith(startsWith));
    assert.ok(source,file+' missing paragraph '+startsWith);
    const body = $('article #'+id).nextUntil('h2').find('p').addBack('p');
    assert.ok(body.toArray().some(el=>normalize($(el).text())===normalize(source)),file+' rendered paragraph '+startsWith);
  }
  const checkPremium = $=>checkParagraph($,cost,'When does control justify a premium?','Discounted cloud costs');
  checkPremium(articles.get(cost));
  checkParagraph(articles.get(chat),chat,'What if every revision needs a fresh page?','At 100,000 requests/s');
  checkParagraph(articles.get(chat),chat,'A capacity plan the team cannot yet operate','The fourth stage costs');
  checkParagraph(articles.get(reliability),reliability,'Did the fallback run?','In B, 120');

  function checkGuide($) {
    const trs=$('article table tbody tr');
    assert.equal(trs.length,11,'Rendered topic count');
    topics.forEach(([name,file,anchor],i)=>{
      const cells=trs.eq(i).find('td');
      assert.equal(cells.length,3,name+' visible follow-up');
      assert.equal(cells.first().text().split('. ')[0],labels[i],name+' topic order');
      const href=cells.eq(2).find('a').attr('href');
      const expected=url(file)+(anchor?'#'+anchor:'');
      assert.ok(href && address(guide,href)===expected,'Wrong rendered destination for '+name);
      if(!anchor) return;
      const target=file===guide ? $ : articles.get(file);
      const heading=target('article h2,article h3').filter((_,el)=>el.attribs.id===anchor);
      assert.equal(heading.length,1,'Missing rendered heading #'+anchor);
      if(file===guide) {
        const panel=heading.nextUntil('h2').filter('details');
        assert.equal(panel.length,1,name+' answer panel');
        assert.ok(!panel.is('[open]') && panel.children('summary').length===1,name+' answer should be collapsed');
        assert.ok(panel.text().includes(name==='Discord'?'revision 4':'2,400/s'),name+' missing answer');
      }
    });
    checkPanels($,'second-attempts','Second attempts','question');
    checkPanels($,'scoring-checks','Scoring checks','success');
    assert.ok(trs.eq(7).find('td').eq(1).find('a').toArray()
      .some(el=>address(guide,$(el).attr('href'))===url(prompt)),'Missing chat prerequisite');
  }
  const $=articles.get(guide);
  checkGuide($);
  const html=$.html();
  rejectChange(html,'id="live-copy"','id="broken-live-copy"',s=>checkGuide(load(s)),/Missing rendered heading/);
  rejectChange(html,'href="#one-hot-owner"','href="#live-copy"',s=>checkGuide(load(s)),/Wrong rendered destination/);
  rejectChange(html,'<details ','<details open ',s=>checkGuide(load(s)),/answer should be collapsed/);
  rejectChange(html,'With no retries, how many groups meet demand with one group down and some capacity left?','',
    s=>checkGuide(load(s)),/Second attempts body for 8/);
  rejectChange(html,'defer 56 of 300','defer 55 of 300',s=>checkGuide(load(s)),/Scoring checks body for 2/);
  rejectChange(articles.get(cost).html(),'USD 19,200 premium','USD 91,200 premium',
    s=>checkPremium(load(s)),/rendered paragraph Discounted cloud/);
  assert.throws(()=>fresh(guide,2,1),/Stale HTML/);
  rejected++;
  console.log(articles.size+' generated articles checked for freshness, links, headings and hidden answers');
}
if(process.argv.includes('--site')) checkSite();
console.log(rejected+' negative tests rejected incorrect examples and routes');
