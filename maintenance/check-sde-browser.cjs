// Run reviewed HTML examples in a local headless Chromium page.
const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
const {spawnSync}=require('node:child_process');
const assert=require('node:assert/strict');
const {pathToFileURL}=require('node:url');

const root=path.resolve(__dirname,'../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/03 JavaScript');
const examples=[];
for(const name of fs.readdirSync(root).filter(x=>x.endsWith('.md')&&x.startsWith('0'))){
  const note=fs.readFileSync(path.join(root,name),'utf8').replaceAll('\r','');
  for(const section of note.split(/^## /m)){
    const id=section.split('\n')[0];
    const body=section.replace(/^> ?/gm,'');
    const sample=body.match(/~~~html\n([\s\S]+?)\n~~~\n\n\*\*Expected:\*\* (.+?)\. /);
    if(!sample)continue;
    assert(/^JS-\d{3}$/.test(id)&&!examples.some(x=>x.id===id),id);
    examples.push({id,markup:sample[1],expected:[...sample[2].matchAll(/\x60([^\x60]*)\x60/g)].map(x=>x[1])});
  }
}
assert.equal(examples.length,6);
const frames=examples.map(({id,markup,expected},i)=>{
  const init='<script>window.__result=[];console.log=(...xs)=>window.__result.push(xs.join(" "));window.onerror=e=>window.__result.push("ERROR "+String(e));</script>';
  const report='<script>setTimeout(()=>parent.postMessage({id:'+JSON.stringify(id)+',actual:window.__result},"*"),500);</script>';
  const inner=init+markup+report;
  const encoded=inner.replaceAll('&','&amp;').replaceAll('"','&quot;');
  const expectation=Buffer.from(JSON.stringify(expected)).toString('base64');
  return '<li>'+id+'<pre id="result'+i+'">pending</pre><iframe id="frame'+i+'" data-expected="'+expectation+'" srcdoc="'+encoded+'"></iframe></li>';
});
const html='<!doctype html><meta charset="utf-8"><title>SDE browser fixtures</title><ul>'+frames.join('')+'</ul><script>'+
'let received=0, failed=0; addEventListener("message",event=>{'+
'const frame=[...document.querySelectorAll("iframe")].find(f=>f.contentWindow===event.source);'+
'if(!frame)return; const expected=JSON.parse(atob(frame.dataset.expected));'+
'const result=frame.previousElementSibling; const ok=JSON.stringify(event.data.actual)===JSON.stringify(expected);'+
'result.textContent=ok?"PASS "+JSON.stringify(event.data.actual):"FAIL expected "+JSON.stringify(expected)+" got "+JSON.stringify(event.data.actual);'+
'if(!ok)failed++; if(++received===document.querySelectorAll("iframe").length)document.title=failed?"FAILED":"ALL PASSED";'+
'});</script>';

const dir=fs.mkdtempSync(path.join(os.tmpdir(),'sde-browser-'));
try{
  const file=path.join(dir,'fixtures.html');
  fs.writeFileSync(file,html);
  const browser=process.env.SDE_BROWSER||'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const run=spawnSync(browser,['--headless','--disable-gpu','--no-first-run','--no-default-browser-check',
    '--disable-background-networking','--disable-component-update','--disable-background-timer-throttling',
    '--disable-renderer-backgrounding','--virtual-time-budget=5000','--timeout=5000',
    '--user-data-dir='+path.join(dir,'profile'),'--dump-dom',pathToFileURL(file).href],
    {encoding:'utf8',timeout:30000});
  assert.equal(run.status,0,run.error||run.stderr);
  const title=run.stdout.match(/<title>([^<]+)<\/title>/)?.[1];
  const status=[...run.stdout.matchAll(/<pre id="result\d+">([^<]*)<\/pre>/g)].map(x=>x[1]);
  assert.equal(title,'ALL PASSED','title='+title+' results='+JSON.stringify(status)+' browser='+run.stderr.slice(-1000));
  assert.equal(status.filter(x=>x.startsWith('PASS ')).length,examples.length,JSON.stringify(status));
  console.log(examples.map(x=>x.id).join(', ')+' passed in local headless Chrome.');
}finally{fs.rmSync(dir,{recursive:true,force:true});}
