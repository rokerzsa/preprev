// Local assembly only. No kubeconfig, cluster, image pull or deployment required.
const fs = require('node:fs'), path = require('node:path'), os = require('node:os');
const {execFileSync} = require('node:child_process');
const assert = require('node:assert/strict');
const dir = path.join(__dirname,'..','Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/22 Docker and Kubernetes/');
const answers = new Map();
for (const file of fs.readdirSync(dir).filter(f=>f.endsWith('.md') && !f.startsWith('00'))) {
  const md = fs.readFileSync(path.join(dir,file),'utf8').replaceAll('\r','');
  for (const block of md.split(/^## K8S-\d+$/m).slice(1)) {
    const rank = Number(block.match(/^\*Rank (\d+)/m)[1]);
    assert(!answers.has(rank));
    assert.equal((block.match(/\?\*\* /g)||[]).length,3);
    answers.set(rank,block);
  }
}
function extract(n,language) {
  return answers.get(n).split('~~~'+language+'\n')[1].split('\n> ~~~')[0].replace(/^> ?/gm,'')+'\n';
}
const dockerfile = extract(6,'dockerfile');
assert.equal(dockerfile.match(/^FROM /gm).length,2);
assert.match(dockerfile,/COPY --from=build .+\/app\/orders\.jar\nUSER 10001:10001\nEXPOSE 8080\nENTRYPOINT \["java", "-jar", "\/app\/orders.jar"\]/);
const tmp = fs.mkdtempSync(path.join(os.tmpdir(),'interview-manifests-'));
try {
  fs.writeFileSync(path.join(tmp,'deployment.yaml'),extract(3,'yaml'));
  fs.writeFileSync(path.join(tmp,'service.yaml'),extract(4,'yaml'));
  fs.writeFileSync(path.join(tmp,'kustomization.yaml'),'resources:\n  - deployment.yaml\n  - service.yaml\n');
  const assembled = execFileSync('kubectl',['kustomize',tmp],{encoding:'utf8',timeout:20000}).replaceAll('\r','');
  const resources = assembled.split(/^---$/m);
  assert.equal(resources.length,2);
  const service = resources.find(r=>r.includes('kind: Service'));
  const deployment = resources.find(r=>r.includes('kind: Deployment'));
  assert.match(service,/selector:\n +app: orders/);
  assert.match(service,/port: 80\n +targetPort: http/);
  assert.match(deployment,/matchLabels:\n +app: orders/);
  assert.match(deployment,/labels:\n +app: orders/);
  assert.match(deployment,/containerPort: 8080\n +name: http/);
  for (const [name,route] of Object.entries({startup:'startup',readiness:'ready',liveness:'live'})) {
    const probe = deployment.split(name+'Probe:')[1];
    assert.match(probe.split('httpGet:')[1],new RegExp('^\\n +path: /'+route+'\\n +port: http'));
  }
} finally {
  fs.rmSync(tmp,{recursive:true,force:true});
}
if (process.argv.includes('--complete')) {
  assert.equal(answers.size,50);
  for (const [rank,value,unit] of [
    [3,30*5,'seconds'], [7,5*.5,'cores'], [12,20*20,'. If the database budget'],
    [17,650+180+120+130,'MiB'], [22,400/500*100,'%'],
    [31,60-8,'seconds'], [36,50/2,'milliseconds'], [42,4*100,'requests'],
    [45,2000*.05*600,'over ten minutes'], [50,14*12,'connections'],
    [50,16*12,', exceeding budget'], [50,16*10,'. Verify']
  ]) {
    const text = value.toLocaleString('en-US')+(/^[%,.]/.test(unit)?'':' ')+unit;
    assert(answers.get(rank).includes(text),'Rank '+rank+' expected '+text);
  }
  console.log('12 numerical comparisons passed.');
}
console.log(answers.size,'K8S entries, Dockerfile structure and local Deployment/Service assembly passed.');
