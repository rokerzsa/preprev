// Check worked estimates against the actual Markdown. No site build.
const fs = require('node:fs'), path = require('node:path'), assert = require('node:assert/strict');
const dir = path.join(__dirname, '..', 'Revision Library/SDE II Interview Questions and Answers/05 Design/20 High-Level Design/');
const answers = new Map();
for (const file of fs.readdirSync(dir).filter(f => f.endsWith('.md') && !f.startsWith('00'))) {
  const md = fs.readFileSync(path.join(dir,file),'utf8').replaceAll('\r','');
  for (const block of md.split(/^## HLD-\d+$/m).slice(1)) {
    const rank = Number(block.match(/^\*Rank (\d+)/m)[1]);
    assert(!answers.has(rank));
    assert.match(block,/> ~~~text\n> [^\n]*→[\s\S]*?\n> ~~~/);
    answers.set(rank,block.split('[!example]-')[1].split('[!question]-')[0]);
  }
}
if (process.argv.includes('--complete')) assert.equal(answers.size,50);
let checked = 0;
function verify(rank,number,unit) {
  const expected = number.toLocaleString('en-US') + ' ' + unit;
  assert(answers.get(rank)?.includes(expected), 'Rank '+rank+' expected '+expected);
  checked++;
}
verify(1,120000 - 30*800,'remain queued');
verify(2,Math.round(1e9/86400*10*.01),'peak lookups');
verify(4,1000/20,'full grants');
verify(5,20000*4,'deliveries');
verify(6,8.64e6*10/86400*5*.2,'requests are in flight');
verify(6,1e6*2000*30/1e9,'GB');
verify(7,500*.002*3600,'per hour');
verify(8,1e7/(1000*200),'seconds');
verify(9,1e6/500,'seconds');
verify(10,100000*(.1+.9*.01)-3000,'per second');
verify(11,2000*3,'one-unit reservations');
verify(13,100000*4*.05/1000,'Gb/s');
verify(14,100/4,'chunks');
verify(15,40000/8,'each');
verify(16,2e6*10*8/1e6,'MB');
verify(17,1000*3**3,'attempts');
verify(18,2000*50*500*86400/1e12,'TB/day');
verify(19,600000/60,'per second');
verify(20,60000/3,'updates');
verify(21,30000/5,'requests');
verify(24,(1e8/10000)*2000/(7000-2000),'seconds');
verify(26,100*2*99,'peer deliveries');
verify(27,30000/5,'updates');
verify(29,Math.round(100000/30),'saves');
verify(30,8*7*2,'Mb/s');
verify(31,(1500-1000)*600/(1000-800),'seconds');
verify(32,50*8,'requests remain');
verify(33,12e6*768*4/1e9,'GB');
verify(34,2000/2*100000/1e6,'MB/s');
verify(35,2e5/1e4,'allocation calls');
verify(38,Math.round(1e6*32/1024/1024*10)/10,'GiB');
assert(answers.get(36).includes(((1-.99**50)*100).toFixed(1)+'%'));
verify(37,2e6*.001,'bad events');
verify(38,1e6/10,'handshakes');
verify(39,5e8/25000,'seconds');
verify(41,1e6*3*.002/1000,'Gb/s');
assert(answers.get(42).includes('₹'+(10000-1200-200).toLocaleString('en-US')));
checked += 2;
verify(43,5000*4*1.1,'attempts');
verify(46,600*2e6/1e9,'billion rows');
verify(47,10000-6000,'per second');
verify(48,200*1000,'candidate scores');
verify(49,12e6*(10000-2000)/1e9,'GB');
verify(50,24000/200,'seconds');
console.log(answers.size,'HLD diagrams and',checked,'worked estimates checked.');
