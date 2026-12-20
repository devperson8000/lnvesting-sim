/* Stage 5: a real business with sites, staff and prices, then an IPO and quarterly earnings. */
const SITE={cafe:{cost:4000,rent:60,base:40,ticket:14},shop:{cost:9000,rent:120,base:35,ticket:22},factory:{cost:30000,rent:350,base:25,ticket:110}};
/* one day of trading for every site; pure apart from the injected rnd */
function companyDay(co,rnd){let profit=0;const seen={};for(const s of co.sites){const n=seen[s.type]=(seen[s.type]||0)+1,T=SITE[s.type],demand=T.base/(1+.35*(n-1))*Math.max(0,2-s.price)*(.6+rnd()*.8),served=Math.min(demand,s.staff*15);
 profit+=served*T.ticket*(s.price-.55)-s.staff*40-T.rent}if(co.sites.length&&rnd()<.03)profit-=co.sites.reduce((a,s)=>a+SITE[s.type].cost*.08,0);co.cash+=profit;co.q+=profit;co.days++;return profit}
if(typeof module!='undefined')module.exports={companyDay,SITE};
else(()=>{
const val=co=>Math.max(0,co.cash)+co.sites.reduce((a,s)=>a+SITE[s.type].cost*.6,0);
const worth=nw;nw=()=>worth()+(G.co&&!G.co.listed?val(G.co):0);
const tick=minute;minute=()=>{tick();const co=G.co;if(!co||G.t%1440)return;companyDay(co,Math.random);
 if(co.cash<-2000){toast(co.name+' went bankrupt');if(co.listed){delete G.stocks[co.sym];delete G.hold[co.sym]}G.co=null;return}
 if(co.days>=28){const q=co.q;if(co.listed){const s=G.stocks[co.sym],surprise=Math.max(-.3,Math.min(.3,(q-co.expect)/(Math.abs(co.expect)+1000)));s.fair=Math.max(.5,s.fair*(1+surprise));toast(co.sym+' earnings $'+(q|0)+(surprise>=0?' beat':' missed')+' expectations')}
  else toast(co.name+' quarter: $'+(q|0));co.good=q>0?(co.good||0)+1:0;co.expect=q*1.05;co.q=0;co.days=0}};
window.coAct=(a,i)=>{const co=G.co;
 if(a=='found'){const name=$('cn').value.replace(/[<>&'"]/g,'').slice(0,30),sym=$('cs').value.toUpperCase().replace(/[^A-Z]/g,'').slice(0,5);
  if(!name||sym.length<2||G.stocks[sym])return toast('Need a name and a unique ticker');if(G.strikes>0)return toast('Needs a clean record');if(G.stats.finance<1||(G.stats.service||0)<1)return toast('Needs finance 1.0 and service 1.0');if(G.cash<2000)return toast('Registration costs $2,000');
  G.cash-=2000;G.co={name,sym,cash:0,sites:[],q:0,days:0,expect:0,good:0}}
 else if(!co)return;
 else if(a=='put'){const n=Math.min(1000,G.cash);G.cash-=n;co.cash+=n}
 else if(a=='take'){if(co.listed||co.cash<1000)return toast('Only a private firm with $1,000 spare can pay you out');co.cash-=1000;G.cash+=700}
 else if(a=='open'){if(co.sites.length>=12)return toast('12 sites is the limit');if(co.cash<SITE[i].cost)return toast('The company needs $'+SITE[i].cost);co.cash-=SITE[i].cost;co.sites.push({type:i,staff:2,price:1})}
 else if(a=='hire')co.sites[i].staff++;else if(a=='fire')co.sites[i].staff=Math.max(0,co.sites[i].staff-1);
 else if(a=='up')co.sites[i].price=Math.min(1.8,co.sites[i].price+.1);else if(a=='down')co.sites[i].price=Math.max(.6,co.sites[i].price-.1);
 else if(a=='ipo'){if(!co.good||!co.sites.length)return toast('Needs a site and at least one profitable quarter');
  if(Math.random()<.15){co.good=0;return toast('The IPO flopped. Post another good quarter.')}
  const px=Math.max(1,Math.round((val(co)+co.expect*12)/10000*100)/100);co.listed=1;co.lock=G.t+56*1440;co.cash+=4000*px*.93;
  G.stocks[co.sym]={name:co.name,last:px,fair:px,bids:[],asks:[],hist:[px],founder:1,npc:1};G.hold[co.sym]={q:6000,avg:0}}
 renderPhone()};
const view=renderPhone;renderPhone=()=>{view();if(tab!='company')return;const co=G.co,b=(t,a,i)=>'<button class="a" onclick="coAct(\''+a+'\''+(i!==undefined?",'"+i+"'":'')+')">'+t+'</button> ';
 $('phone').insertAdjacentHTML('beforeend',!co?'<h3>Start a company</h3>$2,000, finance 1.0, service 1.0, clean record.<br><input id="cn" placeholder="Name"><input id="cs" placeholder="TICK"><br>'+b('Register','found'):
 '<h3>'+co.name+'</h3>Company cash '+f$(co.cash)+'<br>This quarter '+f$(co.q)+', day '+co.days+' of 28<br>'+b('Invest $1,000','put')+b('Pay myself','take')+(co.listed?'Listed as '+co.sym:b('IPO','ipo'))+'<br>'+Object.keys(SITE).map(k=>b('Open '+k+' $'+SITE[k].cost,'open',k)).join('')+co.sites.map((s,i)=>'<p>'+s.type+': '+s.staff+' staff, price '+Math.round(s.price*100)+'%<br>'+b('Hire','hire',i)+b('Fire','fire',i)+b('Price +','up',i)+b('Price -','down',i)+'</p>').join(''))};
})();
