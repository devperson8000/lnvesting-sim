/* Remaining spec items: settlement, intraday charts, corporate actions, abuse detection, company finance, property, card, travel, districts, music, touch. */
(()=>{
const M2=()=>G.more||(G.more={pend:[],intra:{},bid:null,trades:{},cancels:0,card:0,owned:{},music:false});
const day=()=>Math.floor(G.t/1440),rnd=Math.random,keys=()=>Object.keys(G.stocks);
/* T+1: sale money arrives the next day */
const f0=fill;fill=(s,o,q,p)=>{const was=G.cash;f0(s,o,q,p);if(o.owner=='me'&&o.side=='sell'&&G.cash>was){M2().pend.push({amt:G.cash-was,d:day()+1});G.cash=was}};
const w0=nw;nw=()=>{const m=M2();return w0()+m.pend.reduce((a,x)=>a+x.amt,0)-m.card+Object.values(m.owned).reduce((a,v)=>a+v,0)};
/* pump-and-dump and spoofing checks */
const o0=order;order=(sym,side,qty,px)=>{const id=G.oid;o0(sym,side,qty,px);if(G.oid==id)return;const m=M2(),t=m.trades[sym]||(m.trades[sym]={d:day(),n:0,p:G.stocks[sym].last});if(t.d!=day())Object.assign(t,{d:day(),n:0,p:G.stocks[sym].last});
 if(++t.n>=6&&Math.abs(G.stocks[sym].last/t.p-1)>.1){t.n=0;if(rnd()<.5)offense('Pump and dump in '+sym);else toast('The regulator is watching your '+sym+' trading')}};
const c0=cancel;cancel=(sym,id)=>{c0(sym,id);const m=M2();if(++m.cancels==4)toast('Regulator: repeated cancellations look like spoofing');if(m.cancels>7&&rnd()<.4){m.cancels=0;offense('Spoofing the order book')}};
/* company inventory */
const run=companyDay;companyDay=(co,r)=>{if(co.stock===undefined)co.stock=14;const need=co.sites.length*150;
 if(co.auto!==false&&co.stock<3&&co.cash>=need*.8){co.cash-=need*.8;co.stock+=14}
 if(!co.sites.length)return run(co,r);if(co.stock<=0){const loss=co.sites.reduce((a,s)=>a+s.staff*40+SITE[s.type].rent,0);co.cash-=loss;co.q-=loss;co.days++;return -loss}co.stock--;return run(co,r)};
const tick=minute;minute=()=>{tick();const m=M2();
 if(open()&&G.t%5==0)for(const k of keys()){const a=m.intra[k]||(m.intra[k]=[]),p=G.stocks[k].last,b=Math.floor(G.t/15);let c=a[a.length-1];if(!c||c.b!=b){a.push(c={b,o:p,h:p,l:p,c:p});if(a.length>40)a.shift()}c.h=Math.max(c.h,p);c.l=Math.min(c.l,p);c.c=p}
 if(G.t%1440)return;const d=day();m.cancels=0;m.pend=m.pend.filter(x=>{if(x.d>d)return true;G.cash+=x.amt;return false});m.bid=null;
 const npc=keys().filter(k=>!G.stocks[k].founder&&k!='INDX');
 if(rnd()<.12){const k=npc[rnd()*npc.length|0],s=G.stocks[k],r=rnd();
  if(r<.4){s.fair*=1.04;toast(k+' announces a share buyback')}else if(r<.75){s.fair*=.94;toast(k+' issues new shares, diluting holders')}else{m.bid={k,px:r2(s.last*1.3)};s.fair*=1.2;toast('Takeover bid for '+k)}}
 for(const r of G.end?.rivals||[])if(r[1]>50000&&G.stocks.INDX){const s=G.stocks.INDX;r[1]*=1+Math.max(-.02,Math.min(.02,s.last/(s.hist[0]||s.last)-1))*.02}
 if(d%7==0){if(m.card>0){m.card*=1.02;const due=Math.min(m.card,Math.max(10,m.card*.1));if(G.cash>=due){G.cash-=due;m.card-=due}else if(G.life){G.life.score=Math.max(300,G.life.score-30);toast('Card payment missed')}}
  for(const i in m.owned){const h=HOMES[i];G.cash=Math.max(0,G.cash-m.owned[i]*.001);if(G.life?.home==i)G.cash+=h.rent}}
 if(G.end?.ride==2){G.cash=Math.max(0,G.cash-4);if(rnd()<.05){G.cash=Math.max(0,G.cash-35);toast('Parking fine: $35')}}};
window.moreAct=(a,v)=>{const m=M2(),co=G.co;
 if(a=='tender'&&m.bid){const h=G.hold[m.bid.k];if(h?.q){G.cash+=h.q*m.bid.px-Math.max(0,h.q*(m.bid.px-h.avg))*.15;h.q=0}m.bid=null}
 if(a=='charge'){const limit=Math.max(0,((G.life?.score||600)-550)*6);if(m.card+100>limit)return toast('Over your card limit');m.card+=100;G.cash+=100}
 if(a=='pay'){const n=Math.min(100,m.card,G.cash);m.card-=n;G.cash-=n}
 if(a=='buy'){const i=G.life.home,price=HOMES[i].rent*150;if(!i||m.owned[i])return toast('Nothing to buy here');if(G.cash<price)return toast('This home costs $'+price);G.cash-=price;m.owned[i]=price}
 if(a=='sub'){if(G.cash<2)return toast('A fare is $2');G.cash-=2;for(let i=0;i<10;i++)minute();P.position.set(v,0,0)}
 if(a=='music')m.music=!m.music;
 if(co){if(a=='auto')co.auto=co.auto===false;
  if(a=='div'){if(!co.listed||co.cash<1000)return toast('Needs a listed firm with $1,000');co.cash-=1000;const share=(G.hold[co.sym]?.q||0)/(co.shares||10000);G.cash+=1000*share*.85;G.stocks[co.sym].fair*=1.02}
  if(a=='offer'){if(!co.listed)return toast('List first');const s=G.stocks[co.sym];co.cash+=1000*s.last*.93;co.shares=(co.shares||10000)+1000;s.fair*=.93}
  if(a=='acq'){const s=G.stocks[v],cost=s.last*1300;if(co.cash<cost)return toast('Company needs '+f$(cost));if(G.hold[v]?.q)return toast('Sell your own '+v+' shares first');if(co.sites.length>=12)return toast('12 sites is the limit');co.cash-=cost;co.sites.push({type:'shop',staff:3,price:1.2});delete G.stocks[v];delete G.hold[v];delete G.adv?.short[v];if(G.mk)G.mk.stops=G.mk.stops.filter(x=>x.sym!=v);if(sel==v)sel=keys()[0];toast('Acquired '+v)}}
 renderPhone()};
/* districts on the outer blocks */
for(const [n,x,z] of[['INDUSTRIAL YARD',-55,-40],['NIGHTLIFE STRIP',55,40],['SUBURBS',-55,40],['CAR DEALER',55,-40]]){label(n,x,14,z);POI.push([x,z,n])}
ST.push({x:54,z:40,t:'Drinks and music ($15, lifts mood)',go:()=>{if(G.cash<15)return toast('Not enough cash');if(hr()<18&&hr()>2)return toast('Opens at 18:00');G.cash-=15;if(G.life)G.life.mood=Math.min(100,G.life.mood+25)}});
/* music and job sounds */
let ac,n=0;addEventListener('pointerdown',()=>ac||(ac=new AudioContext()));
const note=(f,v,d)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime;o.type='triangle';o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start();o.stop(t+d)};
setInterval(()=>{if(!ac||!started||!M2().music||paused)return;const base=(hr()>18||hr()<6?165:220)*(nw()>50000?1.5:1);note(base*[1,1.25,1.5,2,1.5,1.25][n++%6],.025,.6)},450);
addEventListener('click',e=>{if(e.target.closest?.('#msg')&&ac)note(380+rnd()*200,.05,.15)});
/* touch controls */
if('ontouchstart'in window){const pad=document.createElement('div');pad.style.cssText='position:fixed;right:10px;bottom:10px;display:grid;grid-template-columns:repeat(3,52px);gap:6px;touch-action:none';
 for(const[t,code]of[['E','KeyE'],['▲','KeyW'],['📱','Tab'],['◀','KeyA'],['▼','KeyS'],['▶','KeyD']]){const b=document.createElement('button');b.textContent=t;b.style.cssText='height:52px;border-radius:12px;border:0;background:#0e1420cc;color:#fff';
  const send=type=>e=>{e.preventDefault();dispatchEvent(new KeyboardEvent(type,{code}))};b.ontouchstart=send('keydown');b.ontouchend=send('keyup');pad.appendChild(b)}document.body.insertBefore(pad,$('start'))}
const view=renderPhone;renderPhone=()=>{view();const p=$('phone'),m=M2(),co=G.co,b=(t,a,v)=>'<button class="a" onclick="moreAct(\''+a+'\''+(v!==undefined?",'"+v+"'":'')+')">'+t+'</button> ',add=h=>p.insertAdjacentHTML('beforeend','<div class="card">'+h+'</div>');
 if(tab=='trade'){add((m.bid?'Takeover offer for '+m.bid.k+' at '+f$(m.bid.px)+' '+b('Accept','tender')+'<br>':'')+'Unsettled cash '+f$(m.pend.reduce((a,x)=>a+x.amt,0))+'<br>15-minute candles, yellow is the 10-period average<br><canvas id="in" width="320" height="100"></canvas><div id="rsi"></div>');
  const c=m.intra[sel]||[],g=$('in').getContext('2d'),lo=Math.min(...c.map(x=>x.l)),hi=Math.max(...c.map(x=>x.h))+.01,y=v=>95-(v-lo)/(hi-lo)*90;
  c.forEach((k,i)=>{g.fillStyle=k.c>=k.o?'#5ab0ff':'#ffa53d';g.fillRect(i*8+2,y(k.h),1,y(k.l)-y(k.h)+1);g.fillRect(i*8,y(Math.max(k.o,k.c)),5,Math.abs(y(k.o)-y(k.c))+1)});
  g.strokeStyle='#ffd23f';g.beginPath();for(let i=9;i<c.length;i++)g.lineTo(i*8+2,y(c.slice(i-9,i+1).reduce((a,x)=>a+x.c,0)/10));g.stroke();
  let up=0,dn=0;c.slice(-15).forEach((x,i,a)=>{if(i){const d=x.c-a[i-1].c;d>0?up+=d:dn-=d}});$('rsi').textContent='RSI: '+(up+dn?Math.round(100*up/(up+dn)):50)}
 if(tab=='company'&&co){co.shares=co.shares||10000;add('Inventory: '+(co.stock??14)+' days '+b('Auto restock: '+(co.auto===false?'off':'on'),'auto')+'<br>'+b('Pay dividend','div')+b('Sell new shares','offer')+'<br>Acquire: '+keys().filter(k=>!G.stocks[k].founder&&k!='INDX').map(k=>b(k,'acq',k)).join(''))}
 if(tab=='bank')add('Credit card '+f$(m.card)+', 2% a week<br>'+b('Borrow $100','charge')+b('Repay $100','pay'));
 if(tab=='life'&&G.life)add(m.owned[G.life.home]?'You own this home. Property tax applies weekly.':b('Buy this home ($'+HOMES[G.life.home].rent*150+')','buy'));
 if(tab=='map')add('<b>Subway, $2, 10 minutes</b><br>'+b('West','sub',-45)+b('Central','sub',0)+b('East','sub',45));
 if(tab=='menu')add(b('Music: '+(m.music?'on':'off'),'music'))};
})();
