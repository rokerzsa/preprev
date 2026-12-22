const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');
const root = path.join(__dirname, '../Revision Library/SDE II Interview Questions and Answers/07 Experience and Ownership');
for (const [num, key] of [['25','PROJECT'],['26','OWN']]) {
  const folder = fs.readdirSync(root).find(f => f.startsWith(num+' '));
  if (!folder && key === 'OWN' && !process.argv.includes('--complete')) continue;
  const dir = path.join(root, folder);
  const ids = new Map();
  for (const file of fs.readdirSync(dir).filter(f => /^\d\d - .*\.md$/.test(f) && !f.startsWith('00'))) {
    const sections = fs.readFileSync(path.join(dir,file),'utf8').replaceAll('\r','').split(/^## /m).slice(1);
    for (const section of sections) {
      const id = section.split('\n')[0];
      assert(id.startsWith(key+'-') && !ids.has(id), id);
      ids.set(id,section);
      for (const label of ['Fictional answer','Interviewer check and answer structure','Worked example','Overclaim to correct','Private recall']) {
        assert(section.includes('**'+label+'**'), id+' '+label);
      }
      assert.equal((section.match(/^> \*\*[^\n]+\?\*\* .{12,}/gm)||[]).length,3,id);
      assert((section.match(/Private recall[^\n]+/)?.[0].match(/___/g)||[]).length>=3,id);
    }
  }
  assert.equal(ids.size,50);
  if (key==='PROJECT') {
    for(const [id, terms] of [['009',['36 of 200','30-second','two seconds','18%','staging']],['010',['12,000','20 attempts','85']],['011',['600 jobs']],['012',['500 to 300','40%']]]) {
      for(const term of terms)assert(ids.get('PROJECT-'+id).includes(term), id+' '+term);
    }
  }
  console.log(key,ids.size,'fictional answers, 150 answered challenges, corrections and recall blanks checked.');
}
