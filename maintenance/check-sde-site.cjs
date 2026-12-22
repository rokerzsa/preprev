// Check the production output with local, isolated Chrome profiles.
const fs=require('node:fs');
const path=require('node:path');
const os=require('node:os');
const http=require('node:http');
const assert=require('node:assert/strict');
const {spawn}=require('node:child_process');
let receive;
const {registry}=require('./sde-practice.cjs');
const root=path.resolve(__dirname,'../website/build');
const course='SDE II Interview Questions and Answers';
const search=JSON.parse(fs.readFileSync(path.join(root,fs.readdirSync(root).find(f=>/^search-index-.*json$/.test(f)))));
const titles=search[0].documents.filter(d=>d.u.includes('/docs/'+course+'/'));
const headings=new Set(search[1].documents.map(d=>d.t));
for(const {id} of registry.values())assert(headings.has(id),id+' missing from search');
assert.equal(titles.length,256);
assert(fs.readFileSync(path.join(root,'index.html'),'utf8').includes(course));
console.log('Course in homepage, 256 pages and 1300 ID headings in search.');
const probe=`<script>
window.addEventListener('load',()=>setTimeout(()=>{
  const article=document.querySelector('article');
  const finish=result=>fetch('/result',{method:'POST',body:JSON.stringify(result)});
  const q=document.getElementById('project-009');
  const result={width:innerWidth,scroll:document.documentElement.scrollWidth,
    hydrated:document.documentElement.dataset.hasHydrated,article:!!article,
    sidebar:!!document.querySelector('aside a[href*="SDE"]'),menu:!!document.querySelector('button.navbar__toggle')};
  if(q){
    const first=q.nextElementSibling.nextElementSibling.nextElementSibling;
    result.closed=first.tagName==='DETAILS'&&!first.open;
    first.scrollIntoView();
    setTimeout(()=>first.querySelector('summary')?.click(),250);
    setTimeout(()=>{result.open=first.open;result.revealed=first.open&&first.innerText.includes('staging');
      if(!result.revealed)result.visible=first.innerText.slice(0,300);
      finish(result)},2200);
  }else finish(result);
},1200));
</script>`;
const server=http.createServer((req,res)=>{
  try{
    const u=new URL(req.url,'http://localhost');
    if(u.pathname==='/result'&&req.method==='POST'){
      let body='';
      req.on('data',chunk=>body+=chunk);
      req.on('end',()=>{res.end('ok');receive(JSON.parse(body));});
      return;
    }
    if(u.pathname==='/mobile'){
      const src=u.searchParams.get('page');
      assert(src.startsWith('/preprev/docs/')&&!/[<>"&]/.test(src));
      res.setHeader('Content-Type','text/html; charset=utf-8');
      res.end('<!doctype html><iframe width="390" height="820" src="'+src+'"></iframe>');
      return;
    }
    if(!u.pathname.startsWith('/preprev/'))throw Error('path');
    let f=path.resolve(root,decodeURIComponent(u.pathname.slice(9)));
    if(!f.startsWith(root+path.sep))throw Error('root');
    if(!fs.existsSync(f))f+='.html';
    const type=path.extname(f);
    const data=fs.readFileSync(f);
    res.setHeader('Content-Type',({'.js':'text/javascript','.html':'text/html; charset=utf-8','.css':'text/css','.svg':'image/svg+xml','.json':'application/json','.woff2':'font/woff2'})[type]||'application/octet-stream');
    res.end(type==='.html'?data.toString().replace('</body>',probe+'</body>'):data);
  }catch{res.writeHead(404);res.end();}
});
async function check(){
  const browser=process.env.SDE_BROWSER||'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const project=[...registry.values()].find(r=>r.id==='PROJECT-009').file.replace(/\d+ - /g,'').slice(0,-3);
  for(const [width,route] of [[1366,'00.00 - Start Here'],[390,project],[390,'00.02 - Role Based Preparation']]){
    const dir=fs.mkdtempSync(path.join(os.tmpdir(),'sde-layout-'));
    try{
      const page='/preprev/docs/'+course+'/'+route;
      const url='http://127.0.0.1:'+server.address().port+(width===390?'/mobile?page='+encodeURIComponent(page):encodeURI(page));
      const chrome=spawn(browser,['--headless','--disable-gpu','--no-first-run','--no-default-browser-check','--disable-background-networking','--disable-component-update','--disable-background-timer-throttling','--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1','--user-data-dir='+dir,'--window-size='+width+',850',url],{stdio:'ignore'});
      let r,timer;
      try{
        r=await new Promise((resolve,reject)=>{
          receive=resolve;
          chrome.once('error',reject);
          timer=setTimeout(()=>reject(Error('Browser probe timed out')),25000);
        });
      }finally{
        clearTimeout(timer);
        if(chrome.pid&&chrome.exitCode===null){
          const exited=new Promise(resolve=>chrome.once('exit',resolve));
          chrome.kill();
          await exited;
        }
      }
      console.log(route,r);
      assert(r.article&&r.hydrated==='true'&&r.scroll<=r.width+1);
      if(width===390)assert(r.menu&&r.width===390);
      else assert(r.sidebar);
      if(route===project)assert(r.closed&&r.revealed);
    }finally{fs.rmSync(dir,{force:true,recursive:true,maxRetries:3});}
  }
}
server.listen(0,'127.0.0.1',()=>check().catch(e=>{console.error(e);process.exitCode=1;}).finally(()=>server.close()));
