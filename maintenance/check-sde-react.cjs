// Run with npx --offline --package typescript@5.9.3 -- node maintenance/check-sde-react.cjs
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const site=path.resolve(__dirname,'../website');
const root=path.resolve(__dirname,'../Revision Library/SDE II Interview Questions and Answers/01 Languages and Frontend/05 React');
const compiler=process.env.PATH.split(path.delimiter).map(p=>path.resolve(p,'../typescript/bin/tsc')).find(p=>fs.existsSync(p));
assert(compiler,'Use npx as documented above');
const dir=fs.mkdtempSync(path.join(site,'sde-react-'));
try {
  const ids=new Set(), modules={};
  for(const f of fs.readdirSync(root).filter(f=>f.endsWith('.md'))){
    const note=fs.readFileSync(path.join(root,f),'utf8').replaceAll('\r','');
    for(const section of note.split(/^## /m).slice(1)){
      const id=section.split('\n')[0];
      if(!/^REACT-\d{3}$/.test(id))continue;
      assert(!ids.has(id),id);
      ids.add(id);
      const rank=Number(section.match(/\*Rank (\d+) ·/)[1]);
      assert(!modules[rank]);
      modules[rank]=id;
      const samples=[...section.replace(/^> ?/gm,'').matchAll(/~~~tsx\n([\s\S]+?)\n~~~/g)];
      assert.equal(samples.length,1,id);
      fs.writeFileSync(path.join(dir,id+'.tsx'),samples[0][1]);
    }
  }
  assert(ids.size>0);
  fs.writeFileSync(path.join(dir,'tsconfig.json'),JSON.stringify({compilerOptions:{
    strict:true,jsx:'react-jsx',target:'ES2022',module:'ESNext',moduleResolution:'Bundler',
    types:['react'],noUncheckedIndexedAccess:true,exactOptionalPropertyTypes:true,skipLibCheck:true,
    noEmit:!process.argv.includes('--browser')
  },include:['*.tsx']}));
  const result=spawnSync(process.execPath,[compiler,'-p','.'],{cwd:dir,encoding:'utf8'});
  assert.equal(result.status,0,result.stdout||result.stderr);
  console.log(ids.size,'React examples passed strict TSX compilation.');
  if(process.argv.includes('--browser')){
    assert.equal(ids.size,50);
    const imports=Object.entries(modules).map(([rank,id])=>'import * as q'+rank+' from "./'+id+'.js";');
    const registry='const bank=[null,'+Array.from({length:50},(_,i)=>'q'+(i+1)).join(',')+'];';
    fs.writeFileSync(path.join(dir,'main.js'),[...imports,registry,fs.readFileSync(path.join(__dirname,'sde-react-browser.js'),'utf8')].join('\n'));
    const bundle=spawnSync(process.execPath,['-e',`
      require('webpack')({mode:'development',devtool:false,entry:'./main.js',
        output:{path:process.cwd(),filename:'bundle.js'}},(err,stats)=>{
          if(err)throw err;
          if(stats.hasErrors())throw Error(stats.toString({all:false,errors:true}));
        });
    `],{cwd:dir,encoding:'utf8',timeout:60000});
    assert.equal(bundle.status,0,bundle.error||bundle.stderr);
    const file=path.join(dir,'index.html');
    fs.writeFileSync(file,'<!doctype html><meta charset="utf-8"><title>pending</title><div id="app"></div><pre id="report"></pre><script src="bundle.js"></script>');
    const run=spawnSync(process.env.SDE_BROWSER||'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',[
      '--headless','--disable-gpu','--no-first-run','--disable-background-networking','--disable-component-update',
      '--user-data-dir='+path.join(dir,'profile'),'--virtual-time-budget=20000','--dump-dom',require('node:url').pathToFileURL(file).href
    ],{encoding:'utf8',timeout:60000});
    assert.equal(run.status,0,run.error||run.stderr);
    console.log(run.stdout.match(/<pre id="report">([\s\S]*?)<\/pre>/)?.[1]);
    assert(run.stdout.includes('<title>passed</title>'),run.stdout.slice(0,700));
  }
} finally {fs.rmSync(dir,{recursive:true,force:true});}
