/* Stage 4: more listings, news, stops, halts, dividends, daily candles, commissions, insider rule. */
(()=>{
const X=()=>G.mk||(G.mk={stops:[],candles:{},openPx:{},halt:{},news:[],undo:[]});
const list=(s,n,p)=>{if(!G.stocks[s])G.stocks[s]={name:n,last:p,fair:p,bids:[],asks:[],hist:[p],npc:1}};
[['HRBR','Harbor Freight',18],['VOLT','Volt Energy',31],['MEDI','Medi Labs',44],['BNKR','Union Bank',27],['INDX','City Index Fund',50]].forEach(a=>list(...a));
const NEWS=[['Central bank raises rates',null,-.04],['Central bank cuts rates',null,.04],['Recession fears spread',null,-.06],['Consumer boom reported',null,.05],['wins a major contract','co',.08],['faces a regulator probe','co',-.09],['recalls a product','co',-.07],['is rumoured to be a takeover target','co',.12]];
const move=(k,c)=>{if(k!='INDX'||c)G.stocks[k].fair=Math.max(.5,G.stocks[k].fair*(1+c))};
function news(){const[t,type,c]=NEWS[Math.random()*NEWS.length|0],keys=Object.keys(G.stocks),k=type?keys[Math.random()*keys.length|0]:null,m=X();
 (k?[k]:keys).forEach(s=>move(s,c));const text=(k?G.stocks[k].name+' ':'')+t;m.news.unshift(text);m.news=m.news.slice(0,6);
 if(t.includes('rumoured')&&Math.random()<.5)m.undo.push({k,c,at:G.t+720});toast('News: '+text)}
const tick=minute;minute=()=>{tick();const m=X(),t=G.t%1440,d=Math.floor(G.t/1440);
 if(!open())return;
 if(t==540){m.halt={};for(const k in G.stocks)G.stocks[k].fair*=1.001;for(const k in G.stocks)m.openPx[k]=G.stocks[k].last}
 if(Math.random()<1/240)news();
 m.undo=m.undo.filter(u=>{if(G.t<u.at)return true;move(u.k,1/(1+u.c)-1);m.news.unshift(G.stocks[u.k].name+' denies the takeover rumour');return false});
 if(G.t%15)return;
 for(const k in G.stocks){const s=G.stocks[k],c=m.candles[k]||(m.candles[k]=[]);let b=c[c.length-1];
  if(!b||b.d!=d){c.push(b={d,o:s.last,h:s.last,l:s.last,c:s.last});if(c.length>40)c.shift()}b.h=Math.max(b.h,s.last);b.l=Math.min(b.l,s.last);b.c=s.last;
  if(m.openPx[k]&&!m.halt[k]&&Math.abs(s.last/m.openPx[k]-1)>.15){m.halt[k]=1;toast(k+' halted for the day: circuit breaker')}}
 m.stops=m.stops.filter(x=>{const p=G.stocks[x.sym].last;if(m.halt[x.sym]||(x.kind=='stop'?p>x.px:p<x.px))return true;order(x.sym,'sell',x.qty);return false});
 if(t==540&&d%28==27){let paid=0;for(const k in G.hold)if(k!=G.co?.sym)paid+=G.hold[k].q*G.stocks[k].last*.008;if(paid){G.cash+=paid*.85;toast('Dividends: $'+(paid*.85).toFixed(2)+' after tax')}}};
const trade=order;order=(sym,side,qty,price)=>{const m=X(),co=G.co;if(m.halt[sym])return toast('Trading in '+sym+' is halted');
 if(side=='sell'&&co?.listed&&sym==co.sym&&G.t<co.lock)return toast('Founder shares are locked up');
 const id=G.oid;trade(sym,side,qty,price);if(G.oid==id)return;G.cash=Math.max(0,G.cash-1);
 if(co?.listed&&sym==co.sym&&co.days>=26&&Math.random()<.4)offense('Insider trading before your own earnings report')};
window.addStop=(kind)=>{const q=Math.floor(+$('sq').value),px=+$('sp').value;if(!(q>0&&px>0))return toast('Enter quantity and trigger price');X().stops.push({sym:sel,kind,qty:q,px});renderPhone()};
const view=renderPhone;renderPhone=()=>{view();if(tab!='trade')return;const m=X(),p=$('phone'),c=m.candles[sel]||[];
 p.insertAdjacentHTML('beforeend','<h3>Trading desk</h3>'+Object.keys(G.stocks).map(k=>'<button class="a" onclick="sel=\''+k+'\';renderPhone()">'+k+'</button> ').join('')+'<p>'+sel+' '+f$(G.stocks[sel].last)+'. Daily candles:</p><canvas id="cd" width="320" height="100"></canvas><br>Sell trigger: qty <input id="sq"> price <input id="sp"><br><button class="a" onclick="addStop(\'stop\')">Stop-loss</button> <button class="a" onclick="addStop(\'take\')">Take-profit</button><br>'+m.stops.map(s=>s.kind+' '+s.sym+' '+s.qty+' at '+s.px).join('<br>')+'<h4>News</h4>'+m.news.join('<br>'));
 const g=$('cd').getContext('2d'),lo=Math.min(...c.map(b=>b.l)),hi=Math.max(...c.map(b=>b.h))+.01,y=v=>95-(v-lo)/(hi-lo)*90;
 c.forEach((b,i)=>{g.fillStyle=b.c>=b.o?'#5ab0ff':'#ffa53d';g.fillRect(i*8+2,y(b.h),1,y(b.l)-y(b.h)+1);g.fillRect(i*8,y(Math.max(b.o,b.c)),5,Math.abs(y(b.o)-y(b.c))+1)})};
})();
