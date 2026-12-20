/* Gap fill: NPC trader styles, splits, short selling, margin, company premises, buses, hall of fame. */
(()=>{
const R2=x=>Math.round(x*100)/100,rnd=Math.random;
const A=()=>G.adv||(G.adv={short:{},loan:0});
/* traders send orders that cross the market maker quotes, so their flow moves the price */
function traders(){for(const k in G.stocks){const s=G.stocks[k],old=s.hist[s.hist.length-8]||s.last,
 send=(side,q)=>{const best=side=='buy'?s.asks[0]:s.bids[0];if(best&&best.owner=='npc')place(s,{id:++G.oid,owner:'npc',sym:k,side,qty:q,price:best.price})};
 if(rnd()<.5)send(rnd()<.5?'buy':'sell',1+rnd()*4|0);                       /* noise */
 if(s.last<s.fair*.98)send('buy',6);else if(s.last>s.fair*1.02)send('sell',6); /* value */
 if(rnd()<.3&&Math.abs(s.last/old-1)>.02)send(s.last>old?'buy':'sell',4);      /* momentum */
 if(rnd()<.01)send(rnd()<.5?'buy':'sell',25)}}                                 /* institution */
function split(k){const s=G.stocks[k],h=G.hold[k],a=A();for(const o of[...s.bids,...s.asks])if(o.owner=='me')cancel(k,o.id);
 s.last=R2(s.last/2);s.fair/=2;s.hist=s.hist.map(v=>v/2);s.bids=[];s.asks=[];if(h){h.q*=2;h.avg/=2}
 if(a.short[k]){a.short[k].q*=2;a.short[k].px/=2}if(G.mk){G.mk.stops.forEach(x=>{if(x.sym==k){x.px/=2;x.qty*=2}});delete G.mk.openPx[k];(G.mk.candles[k]||[]).forEach(b=>{for(const f of'ohlc')b[f]/=2})}
 toast(k+' split 2 for 1')}
const equity=()=>{const a=A();let v=G.cash;for(const k in G.hold)if(G.stocks[k])v+=G.hold[k].q*G.stocks[k].last;for(const k in a.short)if(G.stocks[k]){const p=a.short[k];v+=p.q*(p.px*1.5-G.stocks[k].last)}return v-a.loan};
const worth=nw;nw=()=>{const a=A();let v=worth()-a.loan;for(const k in a.short)if(G.stocks[k])v+=a.short[k].q*(a.short[k].px*1.5-G.stocks[k].last);return v};
function cover(k,forced){const a=A(),p=a.short[k],s=G.stocks[k];if(!p||!s)return;const back=p.q*(p.px*1.5-s.last*1.01),gain=p.q*(p.px-s.last*1.01);
 G.cash=Math.max(0,G.cash+back-(gain>0?gain*.15:0));delete a.short[k];s.fair*=1.005;toast((forced?'Margin call: ':'')+'Covered '+k)}
const tick=minute;minute=()=>{tick();const a=A();if(!open()||G.t%15)return;traders();
 for(const k in G.stocks)if(G.stocks[k].last>150&&!G.stocks[k].founder)split(k);
 for(const k in a.short){if(!G.stocks[k]){delete a.short[k];continue}if(G.stocks[k].last>a.short[k].px*1.3)cover(k,1)}
 if(G.t%1440==540){a.loan*=1.0004}
 if(a.loan>0&&equity()<a.loan*.35){for(const k in G.hold){const h=G.hold[k];if(h.q&&G.stocks[k]){G.cash+=h.q*G.stocks[k].last*.98;h.q=0}}const n=Math.min(G.cash,a.loan);G.cash-=n;a.loan-=n;toast('Margin call: your shares were sold')}};
window.advAct=act=>{const a=A(),s=G.stocks[sel],q=Math.floor(+($('aq')?.value||0));
 if(!open())return toast('Market closed');if(G.mk?.halt[sel])return toast('Halted');
 if(act=='short'){if(G.stats.finance<2)return toast('Short selling needs finance 2.0');if(!(q>0&&q<=200))return toast('Enter 1 to 200 shares');if(a.short[sel])return toast('Cover the open short first');
  const need=q*s.last*.5;if(G.cash<need)return toast('Collateral is '+f$(need));G.cash-=need;a.short[sel]={q,px:s.last};s.fair*=.995}
 if(act=='cover')cover(sel);
 if(act=='borrow'){if(G.stats.finance<1.5)return toast('Margin needs finance 1.5');if(a.loan+500>equity()*.5)return toast('Margin limit reached');a.loan+=500;G.cash+=500}
 if(act=='repay'){const n=Math.min(500,a.loan,G.cash);a.loan-=n;G.cash-=n}
 renderPhone()};
/* premises: each company site is a shopfront on a free lot, with customers walking in */
const lots=[];for(const z of[16,-16,50,-50])for(let x=-40;x<=40;x+=10){if(!walls.some(w=>Math.abs(x-w.x)<w.w/2+5&&Math.abs(z-w.z)<w.d/2+4)&&!ST.some(s=>Math.hypot(s.x-x,s.z-z)<9))lots.push([x,z])}
const shops=[];
function build(site,i){const[x,z]=lots[i],g=new THREE.Group(),front=z>0?-1:1;S.add(g);
 M(B(7,4,5),{cafe:0xd98a4a,shop:0x4a8ad9,factory:0x8a8f98}[site.type],0,2,0,g);M(B(7.4,.4,1.4),0xffd23f,0,2.9,front*3,g);M(B(1.6,2.3,.1),0x22303f,0,1.15,front*2.56,g);
 g.position.set(x,0,z);const box={x,z,w:7,d:5};walls.push(box);label(G.co.name+' '+site.type,x,6,z);
 const people=[0,1,2].map(n=>{const m=M(B(.5,1.6,.4),[0x8e44ad,0x16a085,0xc0392b][n],0,.8,0);return{m,t:n/3}});shops.push({x,z,front,people,site})}
let last=performance.now();(function loop(now){requestAnimationFrame(loop);const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;
 const sites=G.co?.sites||[];while(shops.length<sites.length&&shops.length<lots.length)build(sites[shops.length],shops.length);
 for(const sh of shops){const busy=open()&&sh.site.staff>0;sh.people.forEach((p,n)=>{p.m.visible=busy&&n<Math.ceil((2-sh.site.price)*2.5);p.t=(p.t+dt*.15)%1;p.m.position.set(sh.x+(n-1)*.5,.8,sh.z+sh.front*(3+7*Math.abs(1-2*p.t)))})}})(last);
/* buses and hall of fame */
const STOPS={Home:[-30,-9],Supermarket:[20,-9],'Burger Barn':[20,9],Offices:[-4,-33],Diner:[-4,33],Clinic:[30,-33],Gym:[-36,33]};
window.bus=n=>{if(G.jail||G.cash<3)return toast('A ticket is $3');if(hr()<6||hr()>=23)return toast('Buses run 6:00 to 23:00');G.cash-=3;for(let i=0;i<20;i++)minute();P.position.set(STOPS[n][0],0,STOPS[n][1]);toast('Arrived: '+n)};
const hall=()=>{try{return JSON.parse(localStorage.getItem('b2b-hall'))||[]}catch(e){return[]}};
const act=endAct;endAct=(a,v)=>{if(a!='new')return act(a,v);msg('Start a new life?','Your record goes to the hall of fame and part of your wealth carries over (up to $500).','Start over',()=>{const n=nw(),h=hall();h.push({worth:Math.round(n),days:Math.floor(G.t/1440)+1});h.sort((x,y)=>y.worth-x.worth);try{localStorage.setItem('b2b-hall',JSON.stringify(h.slice(0,10)))}catch(e){}G=fresh();G.cash+=Math.min(500,Math.max(0,n*.01));save();location.reload()})};
const view=renderPhone;renderPhone=()=>{view();const p=$('phone'),a=A(),b=(t,f)=>'<button class="a" onclick="'+f+'">'+t+'</button> ';
 if(tab=='trade'){const s=a.short[sel];p.insertAdjacentHTML('beforeend','<div class="card"><b>Short and margin: '+sel+'</b><br>'+(s?'Short '+s.q+' from '+f$(s.px)+' '+b('Cover',"advAct('cover')"):'Shares <input id="aq"> '+b('Short',"advAct('short')"))+'<br>Margin loan '+f$(a.loan)+'<br>'+b('Borrow $500',"advAct('borrow')")+b('Repay $500',"advAct('repay')")+'</div>')}
 if(tab=='map')p.insertAdjacentHTML('beforeend','<div class="card"><b>Bus, $3, 20 minutes</b><br>'+Object.keys(STOPS).map(n=>b(n,"bus('"+n+"')")).join('')+'</div>');
 if(tab=='goals')p.insertAdjacentHTML('beforeend','<h4>Hall of fame</h4>'+(hall().map(h=>f$(h.worth)+' after '+h.days+' days').join('<br>')||'No past lives yet.'))};
})();
