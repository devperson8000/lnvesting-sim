/* Median game days to reach a net worth, using the real bill and company formulas. */
const {settle,lifeDefaults}=require('./life.js'),{companyDay,SITE}=require('./company.js');
let seed=11;const rnd=()=>(seed=seed*48271%2147483647)/2147483647;
function run(path,goal){const G={cash:60,life:lifeDefaults()},co={cash:0,q:0,days:0,sites:[]};let inv=0;
 for(let d=1;d<=20000;d++){const level=Math.min(3,d/12|0),pay=(d<15?36:62)*(1+level*.12);G.cash+=pay*.85-12;G.life.wages+=pay;
  if(d%7==0)settle(G,rnd);
  if(path!='wages'&&G.cash>300){const n=G.cash-300;G.cash=300;inv+=n}
  inv*=1+(path=='wages'?0:.002+(rnd()-.5)*.03);
  if(path=='company'){if(!co.sites.length&&inv>=6000){inv-=6000}else if(!co.sites.length){if(G.cash+inv<goal)continue}
   if(!co.sites.length)co.sites.push({type:'cafe',staff:3,price:1.2});co.cash+=inv;inv=0;companyDay(co,rnd);
   const type=['shop','factory','shop','factory','factory','shop'][co.sites.length-1];if(type&&co.cash>SITE[type].cost*1.2){co.cash-=SITE[type].cost;co.sites.push({type,staff:type=='factory'?1:3,price:type=='factory'?1.4:1.2})}}
  const worth=G.cash+inv+co.cash+co.sites.reduce((a,s)=>a+SITE[s.type].cost*.6,0);if(worth>=goal)return d}
 return Infinity}
for(const goal of[50000,250000]){const out=['wages','investing','company'].map(p=>{const r=Array.from({length:41},()=>run(p,goal)).sort((a,b)=>a-b);return p+' '+r[20]+' days'});console.log('$'+goal+': '+out.join(', '))}
