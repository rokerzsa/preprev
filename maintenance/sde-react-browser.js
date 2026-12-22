// Bundled with the actual examples by check-sde-react.cjs --browser.
import {createElement as h, StrictMode, act, useState} from 'react';
import {createRoot} from 'react-dom/client';
globalThis.IS_REACT_ACT_ENVIRONMENT=true;
const app=document.querySelector('#app'),report=document.querySelector('#report');
const one=s=>app.querySelector(s),all=s=>[...app.querySelectorAll(s)];
let root=createRoot(app);
const draw=el=>act(async()=>{root.render(el)});
const mount=(i,p={})=>draw(h(bank[i].default,p));
const click=(el=one('button'))=>act(async()=>{el.click()});
const key=(el,key)=>act(async()=>{el.dispatchEvent(new KeyboardEvent('keydown',{key,bubbles:true,cancelable:true}))});
const type=(value,el=one('input'))=>act(async()=>{
  Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(el,value);
  el.dispatchEvent(new Event('input',{bubbles:true}));
});
const delay=ms=>new Promise(r=>setTimeout(r,ms));
function check(condition,msg=''){if(!condition)throw Error(msg+' DOM '+app.innerHTML.slice(0,350))}
function has(s){check(app.textContent.includes(s),s)}
function deferred(){return Promise.withResolvers()}
async function run(){
  await mount(1); const node=one('input'); await type('AB');await click();check(node===one('input')&&node.value==='AB');
  await mount(2);await click();has('1');await click();has('2');
  await bank[49].verify((room,connect)=>draw(h(StrictMode,null,h(bank[3].default,{room,connect}))),
    ()=>act(async()=>{root.unmount()}));
  root=createRoot(app);
  await mount(4);await type('paid');await click();check(all('input')[1].value==='paid');
  await mount(5,{search:'?id=7',rows:[{id:'7',title:'Green'}]});has('Green');
  for(const name of ['Ana','Bo']){await mount(6,{theme:'light',user:{name}});has(name)}
  await mount(7,{delay:100});await act(async()=>{await delay(325)});check(+one('output').value>=3);
  for(const fails of [false,true]){
    const a=deferred(),b=deferred(),search=q=>q==='ca'?a.promise:b.promise;
    await mount(8,{q:'ca',search});await mount(8,{q:'cat',search});
    await act(async()=>{b.resolve(['Catnip'])});
    await act(async()=>{if(fails)a.reject(Error());else a.resolve(['Car'])});
    check(app.textContent==='Catnip');
    await mount(8,{q:'',search});has('Enter a term');
  }
  await mount(9,{rows:['AB','AC'],q:'A'});await click();check(one('output').value==='AB');
  await mount(10);await type('Delhi');await type('Work',all('input')[1]);await click();
  check(all('input').map(i=>i.value).join()==='Pune,Home');
  report.textContent+='1–10 and 49 passed. ';
  await mount(11,{save:async()=>{throw Error()}});await click();has('discount');await click(all('button')[1]);has('standard');
  let result;await mount(12,{rows:['tea','toast'],query:'ea',download:x=>result=x});await click();check(result.join()==='tea');
  const initial=[{id:'A',qty:1},{id:'B',qty:2}];await mount(13,{initial});await click();await click();has('A 3');check(initial[0].qty===1);
  const live=new Set(),subscribe=f=>{live.add(f);return ()=>live.delete(f)};
  for(const enabled of [false,true,false]){await mount(14,{enabled,subscribe});check(live.size===Number(enabled))}
  await mount(15,{rows:Array.from({length:20000},(_,n)=>String(n)),query:'19999'});check(all('li').length===1);
  await mount(16);await click();has('Enter your name');check(document.activeElement===one('input'));await type('Ana');await click();check(!one('[role=alert]').textContent);
  const calls=[];await bank[17].commit({put:k=>calls.push(k.join('/')),invalidatePrefix:async k=>calls.push(k.join('/'))},'A',async()=>({id:'7',name:'Zoe'}));
  check(calls.join()==='A/customer/7,A/customers');
  await mount(18,{cities:[{id:'1',name:'Pune'},{id:'2',name:'Paris'}]});
  const box=one('input');box.focus();await type('P');await key(box,'ArrowDown');await key(box,'ArrowDown');
  check(document.activeElement===box&&document.getElementById(box.getAttribute('aria-activedescendant')).textContent==='Paris');
  await key(box,'Enter');check(box.value==='Paris'&&one('[name=cityId]').value==='2');await type('P');await key(box,'Escape');check(one('[name=cityId]').disabled&&one('ul').hidden);
  await draw(h(bank[19].Panel,null,h(bank[19].Save,{save:async()=>{throw Error()}})));await click();has('Save failed');
  await mount(20);await type('invoice');await type('call',all('input')[1]);
  for(const id of ['B','A'])await act(async()=>{one('select').value=id;one('select').dispatchEvent(new Event('change',{bubbles:true}));check(all('select')[0].value===id)});
  check(all('input').map(i=>i.value).join()==='invoice,call');
  report.textContent+='11–20 passed. ';
  const log=[],open=({room})=>{log.push(room);return ()=>log.push('-'+room)};
  for(const [room,draft] of [['A',''],['A','hi'],['B','hi']])await mount(21,{room,draft,host:'local',open});
  check(log.join()==='A,-A,B');
  const x={seq:1,name:'Ann'},y={seq:2,name:'Annie'},m={base:{seq:0,name:'Ana'},pending:[x,y]};
  const {settle,visible}=bank[22];check(visible(settle(settle(m,y,true),x,false))==='Annie'&&visible(settle(m,y,false))==='Ann');
  const iso='2026-01-01T00:30:00Z';await mount(23,{iso});check(one('time').dateTime===iso&&app.textContent!==iso);
  let pending;const terms=[];
  const request=q=>{terms.push(q);pending=deferred();return pending.promise};
  function SearchPage(){
    const [query,setQuery]=useState('');
    const [attempt,retry]=useState(0);
    return h('form',{onSubmit:e=>{e.preventDefault();setQuery(e.currentTarget.elements.term.value)}},
      h('label',null,'Search',h('input',{name:'term',type:'search'})),
      h('button',{type:'submit'},'Search'),
      h(bank[8].default,{key:attempt,q:query,search:request}),
      h('button',{type:'button',onClick:()=>retry(n=>n+1)},'Retry'));
  }
  await draw(h(SearchPage));
  await bank[24].exercise({search:async q=>{await type(q);await click()},
    respond:v=>act(async()=>{if(v instanceof Error)pending.reject(v);else pending.resolve(v)}),
    click:label=>click(all('button').find(b=>b.textContent===label)),
    expectStatus:async s=>check(one('output').textContent===s,s)});
  check(terms.join()==='tea,coffee,coffee');
  function Badge(){return h('span',null,String(bank[25].useOnlineStatus()))}
  await draw(h('div',null,h(Badge),h(Badge)));check(all('span').length===2);
  Object.defineProperty(navigator,'onLine',{configurable:true,value:false});
  await act(async()=>{window.dispatchEvent(new Event('offline'))});check(app.textContent==='falsefalse');delete navigator.onLine;
  await mount(26,{rows:['cat','car']});await type('cat');check(all('li').length===1);
  let failure=false;const receipt=await bank[27].buy(async()=>({id:'42'}),async()=>{throw Error()},()=>failure=true);check(failure&&receipt.id==='42');
  let lines=[];for(const [type,qty,want] of [['add',0,1],['add',0,2],['set',4,4],['set',0,4],['remove',0,0]]){
    lines=bank[28].cart(lines,{id:'a',type,qty});check((lines[0]?.qty??0)===want);
  }
  const chart=deferred();let loads=0;
  const Dashboard=bank[29].createDashboard(()=>{loads++;return chart.promise});
  let submissions=0;
  await draw(h('form',{onSubmit:e=>{e.preventDefault(); submissions++;}},h(Dashboard)));
  check(!loads);await click();has('Loading chart');check(submissions===0);
  await act(async()=>{chart.resolve({default:()=>h('p',null,'Chart ready')})});has('Chart ready');
  const profile=id=>mount(30,{customer:{id,name:id}});
  await profile('A');await type('Ann');await profile('B');check(one('input').value==='B');await profile('A');check(one('input').value==='A');
  report.textContent+='21–30 passed. ';
  let intersect;const Original=window.IntersectionObserver;
  window.IntersectionObserver=class {constructor(cb){intersect=()=>cb([{isIntersecting:true}])} observe(){} disconnect(){}};
  let page=deferred();const cursors=[];
  await mount(31,{load:c=>{cursors.push(c);return page.promise}});
  await act(async()=>{intersect();intersect()});check(cursors.length===1);
  await act(async()=>{page.resolve({ids:['A','B'],next:'c2'})});
  page=deferred();await act(async()=>{intersect();page.reject(Error())});has('Retry');
  page=deferred();await click();await act(async()=>{page.resolve({ids:['B','C'],next:null})});
  check(cursors.join()==='start,c2,c2'&&!one('button')&&app.textContent==='ABC');window.IntersectionObserver=Original;
  check(bank[32].windowIds([{id:'A',height:30},{id:'B',height:70},{id:'C',height:40}],40,60,null,0)[0].id==='B');
  await mount(33,{name:'Ana'});has('Ana');await mount(33);has('Sign in');
  await mount(34,{top:10,bottom:32,text:'tip'});check(one('[role=tooltip]').style.top==='36px');
  let saves=0;const save=deferred();await mount(35,{save:()=>{saves++;return save.promise}});
  await click(all('button')[1]);has('Enter a valid email');await type('ana@example.test');
  await act(async()=>{one('form').requestSubmit();one('form').requestSubmit()});check(saves===1);
  await act(async()=>{save.resolve()});has('Sent');
  await mount(36,{session:'anonymous',id:'42'});check(one('a').href.includes('%2Forders%2F42'));
  let pins=0;await mount(37,{id:'42',pin:()=>pins++});await click();check(pins===1&&one('a').getAttribute('href')==='/orders/42');
  app.style.width='320px';await mount(38,{name:'X'.repeat(200)});check(app.scrollWidth<=320);app.style.width='';
  await mount(39,{tabs:['Overview','Orders','Returns'].map(id=>({id,label:id,content:id}))});
  await key(one('button'),'ArrowLeft');check(document.activeElement===all('button')[2]&&one('section').textContent==='Overview');
  await click(document.activeElement);check(one('section:not([hidden])').textContent==='Returns');
  const notices=deferred();const dash=bank[40].dashboard({account:async()=>({id:'A'}),orders:async id=>[id],notices:()=>notices.promise});
  check((await dash.main).orders[0]==='A');notices.reject(Error());check(!(await dash.notices).ok);
  report.textContent+='31–40 passed. ';
  await mount(41);const field=one('input');field.focus();for(const s of ['a','ab','abc'])await type(s);check(document.activeElement===field&&field.value==='abc');
  const subs=new Set();let title='Ana';
  await mount(42,{id:'A',store:{subscribe:f=>{subs.add(f);return ()=>subs.delete(f)},read:()=>({title})}});
  has('Ana');await act(async()=>{title='Bo';subs.forEach(f=>f())});has('Bo');
  check(bank[43].policy('account',false).cache==='private, no-store');
  await mount(44);one('button').focus();await click();check(one('dialog').matches(':modal'));await click(one('dialog button'));check(!one('dialog').open&&document.activeElement===one('button'));
  app.style.width='800px';await mount(45,{titles:['A','B','C']});check(getComputedStyle(one('section')).gridTemplateColumns.split(' ').length===3);
  app.style.width='200px';check(app.scrollWidth<=200);app.style.width='';
  const first=deferred(),last=deferred();
  await mount(46,{check:s=>s==='al'?first.promise:last.promise});await type('al');await delay(300);await type('ali');await delay(300);
  await act(async()=>{last.resolve(true)});await act(async()=>{first.resolve(false)});has('Available');
  const slow=deferred();let polls=0,signal;
  await mount(47,{read:s=>{polls++;signal=s;return slow.promise}});
  await delay(5100);check(polls===1);await draw(null);check(signal.aborted);slow.resolve('late');await delay(5100);check(polls===1);
  await mount(48,{rows:[{id:'1',label:'Pen'},{id:'2',label:'Paper'}]});await type('Pe');check(one('ul').textContent==='Pen');
  const actions=[];await mount(50,{pin:()=>actions.push('pin'),open:()=>actions.push('open'),save:()=>actions.push('save')});
  for(const i of [1,0,2])await click(all('button')[i]);check(actions.join()==='pin,open,save');
  await act(async()=>root.unmount());
  report.textContent+='41–48 and 50 passed.';document.title='passed';
}
run().catch(e=>{report.textContent+=String(e.stack);document.title='failed'});
