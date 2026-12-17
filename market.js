/* ===== exchange ===== */
function place(s,o){const bk=o.side=='buy'?s.asks:s.bids;
while(o.qty>0&&bk.length){const r=bk[0];if(o.side=='buy'?r.price>o.price:r.price<o.price)break;
if(r.owner=='me'&&o.owner=='me'){refund(s,o);return offense('Wash trading (trading with yourself)')}
const q=Math.min(o.qty,r.qty),p=r.price;fill(s,o,q,p);fill(s,r,q,p);o.qty-=q;r.qty-=q;s.last=p;if(r.qty<=0)bk.shift()}
if(o.qty>0){const l=o.side=='buy'?s.bids:s.asks;l.push(o);l.sort((a,b)=>(o.side=='buy'?b.price-a.price:a.price-b.price)||a.id-b.id)}}
function fill(s,o,q,p){if(o.owner!='me')return;const h=G.hold[o.sym]||(G.hold[o.sym]={q:0,avg:0});
if(o.side=='buy'){h.avg=(h.avg*h.q+p*q)/(h.q+q);h.q+=q;G.cash+=(o.price-p)*q}else{const g=(p-h.avg)*q;G.cash+=q*p-(g>0?g*.15:0)}
G.stats.finance=Math.min(5,G.stats.finance+.05);s.fair+=(p-s.fair)*.1}
function refund(s,o){if(o.owner!='me')return;if(o.side=='buy')G.cash+=o.qty*o.price;else G.hold[o.sym].q+=o.qty}
function order(sym,side,qty,price){const s=G.stocks[sym];qty=Math.floor(qty);if(!s||!(qty>=1))return toast('Enter a quantity');if(G.jail)return;if(!open())return toast('Market closed (Mon-Fri 9:00-17:00)');
let lim=price>0?r2(price):null;if(!lim){const b=side=='buy'?s.asks[0]:s.bids[0];if(!b)return toast('No '+(side=='buy'?'sellers':'buyers')+' right now');lim=r2(b.price*(side=='buy'?1.15:.85))}
if(side=='buy'){if(G.cash<qty*lim)return toast('Not enough cash');G.cash-=qty*lim}else{const h=G.hold[sym];if(!h||h.q<qty)return toast('Not enough shares');h.q-=qty}
place(s,{id:++G.oid,owner:'me',sym,side,qty,price:lim});upd()}
function cancel(sym,id){const s=G.stocks[sym];for(const l of[s.bids,s.asks]){const i=l.findIndex(o=>o.id==id);if(i>=0){refund(s,l[i]);l.splice(i,1)}}upd()}
function npcTick(){for(const k in G.stocks){const s=G.stocks[k];s.bids=s.bids.filter(o=>o.owner!='npc');s.asks=s.asks.filter(o=>o.owner!='npc');
for(let i=1;i<=3;i++){const sp=.008*i+Math.random()*.004,q=3+Math.random()*15|0;
place(s,{id:++G.oid,owner:'npc',side:'buy',qty:q,price:r2(s.fair*(1-sp))});place(s,{id:++G.oid,owner:'npc',side:'sell',qty:q,price:r2(s.fair*(1+sp))})}
s.hist.push(s.last);if(s.hist.length>150)s.hist.shift()}}
function found(){const sym=$('f_sym').value.toUpperCase().replace(/[^A-Z]/g,'').slice(0,5),name=$('f_name').value.replace(/[<>&]/g,'').slice(0,30),sh=Math.floor($('f_sh').value),px=r2($('f_px').value);
if(G.stocks[sym]||sym.length<2||!name||!(sh>=100)||!(px>0))return toast('Need unique ticker, name, 100+ shares, price');
if(G.stats.finance<1)return toast('Needs Finance skill 1.0 (trade more)');if(G.cash<500)return toast('Listing fee is $500');
G.cash-=500;G.stocks[sym]={name,last:px,fair:px,bids:[],asks:[],hist:[px],founder:1};G.hold[sym]={q:sh,avg:px};sel=sym;toast('Listed '+sym+'! Now sell shares to the public.');tab='market';renderPhone()}
function nw(){let n=G.cash;for(const k in G.stocks){const s=G.stocks[k],h=G.hold[k];if(h)n+=h.q*s.last;for(const o of[...s.bids,...s.asks])if(o.owner=='me')n+=o.side=='buy'?o.qty*o.price:o.qty*s.last}return n}
