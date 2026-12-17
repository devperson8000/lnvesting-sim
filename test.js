const assert=require('assert'),{settle,incomeTax,lifeDefaults}=require('./life.js');
let seed=1;const rnd=()=>(seed=seed*48271%2147483647)/2147483647;
assert.strictEqual(incomeTax(200),20);assert(Math.abs(incomeTax(600)-92)<1e-9);
const G={cash:0,life:{...lifeDefaults(),loan:300,savings:50}};
for(let w=0;w<520;w++){if(w>10)G.cash+=200;settle(G,rnd);const L=G.life;assert(G.cash>=0&&L.savings>=0&&L.loan>=0&&L.score>=300&&L.score<=850)}
console.log('life tests passed');
const {interviewScore,verdict}=require('./work.js');
assert.strictEqual(verdict(0,0),'hire');assert.strictEqual(verdict(30,52),'reject');assert.strictEqual(verdict(interviewScore(42,0,1,70,0),42),'hire');
console.log('work tests passed');
