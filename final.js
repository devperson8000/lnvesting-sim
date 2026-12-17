/* Sessions, queued orders, holidays, watchlist, alerts, timeframes, EMA, staff, reporting, tiers, tutorial, save slots, car costs. */
(()=>{
const F=()=>G.fin||(G.fin={watch:[],alerts:[],queue:[],tut:0});
const holiday=()=>Math.floor(G.t/1440)%63==44,weekday=()=>dow()<5&&!holiday();
const regular=open;open=()=>regular()&&!holiday();
const extended=()=>weekday()&&((hr()>=7&&hr()<9)||(hr()>=17&&hr()<20));
const o0=order;order=(sym,side,qty,px)=>{if(open()||!extended())return o0(sym,side,qty,px);if(!(px>0))return toast('Extended hours take limit orders only');const keep=open;open=()=>true;try{o0(sym,side,qty,px)}finally{open=keep}};
/* candles: minute samples are rebuilt each session, not saved */
const ticks={};let frame=15,ema=true;
const tick=minute;minute=()=>{const co=G.co,d0=co?.days;tick();const f=F(),t=G.t%1440;
 if(open()||extended())for(const k in G.stocks){const a=ticks[k]||(ticks[k]=[]);a.push(G.stocks[k].last);if(a.length>2400)a.shift()}
 if(open()&&(t==540||t==1015)){const due=f.queue.filter(q=>q.when==(t==540?'open':'close'));f.queue=f.queue.filter(q=>!due.includes(q));auction(due)}
 f.alerts=f.alerts.filter(a=>{const p=G.stocks[a.sym]?.last;if(p===undefined)return false;if(a.up?p<a.px:p>a.px)return true;toast('Alert: '+a.sym+' is at '+f$(p));return false});
 if(t==0&&holiday())toast('Market holiday today');
 if(co&&G.co==co){if(t==0){co.morale=Math.max(0,Math.min(100,(co.morale??70)+((co.pay||1)-1)*8+(70-(co.morale??70))*.02));
    for(const s of co.sites)if(s.staff&&Math.random()<(100-co.morale)/1500){s.staff--;toast('An employee quit your '+s.type)}
    const extra=co.sites.reduce((a,s)=>a+s.staff*40*((co.pay||1)-1),0)+(co.salary||0);co.cash-=extra;co.q-=extra;G.cash+=(co.salary||0)*.7}
  if(d0==27&&co.days==0){if(co.cook){co.cook=0;if(co.listed&&G.stocks[co.sym])G.stocks[co.sym].fair*=1.15;if(Math.random()<.35)offense('Faking your company’s earnings')}
    if(co.listed)ask('Shareholder question','“What is your plan for next quarter?”',[['Give honest, cautious guidance',()=>{co.expect*=.9}],['Promise strong growth',()=>{co.expect*=1.3;if(G.stocks[co.sym])G.stocks[co.sym].fair*=1.05}],['Decline to comment',()=>{if(G.stocks[co.sym])G.stocks[co.sym].fair*=.97}]])}}
 if(t==0&&G.end?.ride==2&&Math.floor(G.t/1440)%7==0){G.cash=Math.max(0,G.cash-20);if(Math.random()<.15){G.cash=Math.max(0,G.cash-180);toast('Car repair: $180')}else toast('Car insurance: $20')}};
/* opening auction: one clearing price per stock, shifted by the order imbalance */
function auction(due){for(const sym of new Set(due.map(q=>q.sym))){const s=G.stocks[sym];if(!s)continue;const mine=due.filter(q=>q.sym==sym),net=mine.reduce((a,q)=>a+(q.side=='buy'?q.qty:-q.qty),0),p=r2(s.fair*(1+Math.max(-.03,Math.min(.03,net*.001))));
 s.bids=s.bids.filter(o=>o.owner!='npc');s.asks=s.asks.filter(o=>o.owner!='npc');
 for(const q of mine){place(s,{id:++G.oid,owner:'npc',sym,side:q.side=='buy'?'sell':'buy',qty:q.qty,price:p});order(sym,q.side,q.qty,p)}toast(sym+' auction price '+f$(p))}}
function ask(title,body,opts){msg(title,body);$('mb').remove();opts.forEach(([t,fn])=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{$('msg').style.display='none';paused=0;fn()};$('msg').appendChild(b)})}
/* first-time tutorial and wealth titles */
const TUT=[['You wake up broke','Your landlord texts: rent is due Monday. You have $60.'],['Find work','Follow the Next box. Yellow discs are places you can use: stand on one and press E.'],['Your phone','Press Tab for jobs, bank, market, map and settings.']];
function tutorial(){const f=F();if(f.tut>=TUT.length)return;msg(...TUT[f.tut],'Next',()=>{f.tut++;tutorial()})}
$('start').addEventListener('click',()=>{if(G.t<600)tutorial()});
const TIERS=[[1e6,'Magnate'],[250000,'Tycoon'],[50000,'Investor'],[5000,'Saver'],[0,'Newcomer']];
let tier='';setInterval(()=>{if(!started||paused)return;const t=TIERS.find(x=>nw()>=x[0])?.[1]||'Newcomer';if(tier&&t!=tier){toast('New title: '+t);if(G.life&&t!='Newcomer')G.life.mood=Math.min(100,G.life.mood+20)}tier=t},1000);
window.finAct=(a,v)=>{const f=F(),co=G.co,q=Math.floor(+($('fq')?.value||0)),px=+($('fp')?.value||0);
 if(a=='watch')f.watch=f.watch.includes(sel)?f.watch.filter(x=>x!=sel):[...f.watch,sel];
 if(a=='alert'){if(!(px>0))return toast('Enter an alert price');f.alerts.push({sym:sel,px,up:px>G.stocks[sel].last})}
 if(a=='queue'){if(!(q>0))return toast('Enter a quantity');const[when,side]=v.split('-');f.queue.push({sym:sel,side,qty:q,when})}
 if(a=='frame')frame=+v;if(a=='ema')ema=!ema;
 if(co){if(a=='pay')co.pay=Math.max(.8,Math.min(1.5,(co.pay||1)+ +v));if(a=='salary')co.salary=Math.max(0,Math.min(500,(co.salary||0)+ +v));if(a=='cook'){co.cook=1;co.q+=Math.abs(co.q)*.5+2000}}
 if(a=='slot'){try{localStorage.setItem('b2b-slot'+v,JSON.stringify(G));toast('Saved to slot '+v)}catch(e){toast('Could not save')}}
 if(a=='load'){let d;try{d=JSON.parse(localStorage.getItem('b2b-slot'+v))}catch(e){}if(!d)return toast('Slot '+v+' is empty');G=d;save();location.reload();return}
 renderPhone()};
const view=renderPhone;renderPhone=()=>{view();const p=$('phone'),f=F(),co=G.co,b=(t,a,v)=>'<button class="a" onclick="finAct(\''+a+'\''+(v!==undefined?",'"+v+"'":'')+')">'+t+'</button> ',add=h=>p.insertAdjacentHTML('beforeend','<div class="card">'+h+'</div>');
 if(tab=='trade'){add((open()?'Regular session':extended()?'Extended hours, limit orders only':'Closed')+'<br>'+[1,15,60,480].map((n,i)=>b(['1m','15m','1h','1d'][i],'frame',n)).join('')+b('EMA '+(ema?'on':'off'),'ema')+'<canvas id="tf" width="320" height="100"></canvas>');
  const raw=ticks[sel]||[],c=[];for(let i=Math.max(0,raw.length-frame*40);i<raw.length;i+=frame){const s=raw.slice(i,i+frame);c.push({o:s[0],c:s[s.length-1],h:Math.max(...s),l:Math.min(...s)})}
  const g=$('tf').getContext('2d'),lo=Math.min(...c.map(x=>x.l)),hi=Math.max(...c.map(x=>x.h))+.01,y=v=>95-(v-lo)/(hi-lo)*90;
  c.forEach((k,i)=>{g.fillStyle=k.c>=k.o?'#5ab0ff':'#ffa53d';g.fillRect(i*8+2,y(k.h),1,y(k.l)-y(k.h)+1);g.fillRect(i*8,y(Math.max(k.o,k.c)),5,Math.abs(y(k.o)-y(k.c))+1)});
  if(ema&&c.length){let e=c[0].c;g.strokeStyle='#ffd23f';g.beginPath();c.forEach((k,i)=>{e+=(k.c-e)*.2;g.lineTo(i*8+2,y(e))});g.stroke()}
  add('Watchlist '+b(f.watch.includes(sel)?'Remove '+sel:'Add '+sel,'watch')+'<br>'+f.watch.filter(k=>G.stocks[k]).map(k=>k+' '+f$(G.stocks[k].last)).join('<br>')+'<br>Alert price <input id="fp"> '+b('Set alert','alert')+'<br>Quantity <input id="fq"><br>'+b('Buy at open','queue','open-buy')+b('Sell at open','queue','open-sell')+b('Buy at close','queue','close-buy')+b('Sell at close','queue','close-sell')+'<br>'+f.queue.map(q=>q.side+' '+q.qty+' '+q.sym+' at '+q.when).join('<br>'))}
 if(tab=='company'&&co)add('Staff morale '+Math.round(co.morale??70)+'/100<br>Wages '+Math.round((co.pay||1)*100)+'% '+b('+','pay',.1)+b('-','pay',-.1)+'<br>Your daily salary $'+(co.salary||0)+' '+b('+','salary',50)+b('-','salary',-50)+'<br>'+b('Inflate this quarter’s earnings (illegal)','cook'));
 if(tab=='menu')add('<b>Save slots</b><br>'+[1,2,3].map(n=>b('Save '+n,'slot',n)+b('Load '+n,'load',n)).join('<br>'))};
})();
