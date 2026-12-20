/* headless: NPC market plus random player trades; checks cash, shares and book integrity */
const fs=require('fs'),vm=require('vm'),assert=require('assert');
let seed=7;const math=Object.create(Math);math.random=()=>(seed=seed*48271%2147483647)/2147483647;
const c={Math:math,toast(){},upd(){},offense(){},open:()=>true,r2:x=>Math.round(x*100)/100};vm.createContext(c);
c.G={cash:10000,hold:{},oid:0,stats:{finance:0},stocks:{AAA:{last:20,fair:20,bids:[],asks:[],hist:[20]}}};
vm.runInContext(fs.readFileSync('market.js','utf8'),c);
for(let i=0;i<50000;i++){c.npcTick();if(i%5==0){const h=c.G.hold.AAA,sell=h&&h.q>0&&math.random()<.5;c.order('AAA',sell?'sell':'buy',sell?h.q:1+(math.random()*5|0))}
 const s=c.G.stocks.AAA;assert(c.G.cash>=-.01,'cash');assert((c.G.hold.AAA?.q||0)>=0,'shares');assert(Number.isFinite(s.last)&&s.last>0,'price');
 if(s.bids[0]&&s.asks[0])assert(s.bids[0].price<s.asks[0].price,'crossed book')}
console.log('market ok, final price',c.G.stocks.AAA.last);
const {companyDay}=require('./company.js'),co={cash:0,q:0,days:0,sites:[{type:'cafe',staff:2,price:1}]};for(let i=0;i<1000;i++)companyDay(co,math.random);assert(Number.isFinite(co.cash));console.log('company ok, daily profit',(co.cash/1000).toFixed(0));
