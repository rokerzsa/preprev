// Offline source checks. No account access or infrastructure changes.
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const dir = path.join(__dirname, '..', 'Revision Library/SDE II Interview Questions and Answers/06 Cloud and Operations/21 AWS and Cloud Fundamentals/');
const answers = new Map();
for (const file of fs.readdirSync(dir).filter(f => f.endsWith('.md') && !f.startsWith('00'))) {
  const md = fs.readFileSync(path.join(dir,file),'utf8').replaceAll('\r','');
  for (const block of md.split(/^## AWS-\d+$/m).slice(1)) {
    const rank = Number(block.match(/^\*Rank (\d+)/m)[1]);
    assert(!answers.has(rank));
    assert.match(block,/\[Reference\]\(https:\/\/(?:docs\.)?aws\.amazon\.com\/[^\s)]+\)/);
    assert.equal((block.match(/\?\*\* /g)||[]).length,3);
    answers.set(rank,block.split('[!example]-')[1].split('[!question]-')[0]);
  }
}
if (process.argv.includes('--complete')) assert.equal(answers.size,50);
for (const hop of ['Route 53','CloudFront','public ALB','private Java task','private RDS'])
  assert(answers.get(1).split('~~~')[1].includes(hop));
let checked = 0;
function verify(rank,value,unit) {
  const expected = value.toLocaleString('en-US') + ' ' + unit;
  assert(answers.get(rank)?.includes(expected), 'Rank '+rank+' expected '+expected);
  checked++;
}
verify(13,3000/150,'tasks');
verify(13,3000/150*25,'database connections');
verify(15,12000-7000,'separately');
verify(22,8000/8,'writes per logical suffix');
verify(30,600-4*100,'per second');
verify(32,36000/(120-100),'seconds');
verify(34,200/.25,'transactions per second');
verify(35,6*5/2,'peering connections');
verify(39,8*.75,'TB per day');
verify(41,20*20,'against a database budget');
verify(48,1200*30,'worker-seconds');
verify(48,90*60,'seconds');
verify(49,20*80-1000,'monthly advantage');
const more = path.resolve(dir,'../../05 Design/00 - Low-Level Design Machine Coding Variations.md');
const variants = fs.readFileSync(more,'utf8');
assert.equal((variants.match(/^## /gm)||[]).length,18);
assert.equal((variants.match(/^> \[!success\]-/gm)||[]).length,18);
console.log(answers.size,'AWS source sections, private path,',checked,'estimates and 18 LLD variations checked.');
