/* Rival strategies, endings, legacy and hall of fame. */
(()=>{
const E=()=>G.end,rnd=Math.random;
const KINDS={'Vera Kane':'steady','Otto Brandt':'gambler','Mina Sato':'steady','Luis Ferro':'scandal','Dee Walsh':'gambler','Sam Pike':'indexer'};
const news=t=>{if(G.mk){G.mk.news.unshift(t);G.mk.news=G.mk.news.slice(0,6)}};
const tick=minute;minute=()=>{const before=G.t;tick();if(G.t%1440||!E())return;
 for(const r of E().rivals){const k=KINDS[r[0]];
  if(k=='gambler'){const m=1+(rnd()-.47)*.07;r[1]*=m;if(m<.95)news(r[0]+' takes a heavy loss on a bad bet');if(m>1.04)news(r[0]+' doubles down and wins big')}
  if(k=='steady')r[1]*=1.0008;
  if(k=='indexer'&&G.stocks.INDX){const s=G.stocks.INDX;r[1]*=1+Math.max(-.02,Math.min(.03,s.last/(s.hist[s.hist.length-2]||s.last)-1))}
  if(k=='scandal'&&rnd()<.004){r[1]*=.7;news(r[0]+' is fined in a regulator investigation')}
  r[1]=Math.max(500,r[1])}
 checkEnd()};
const ask=(title,body,opts)=>{msg(title,body);$('mb').remove();opts.forEach(([t,fn])=>{const b=document.createElement('button');b.textContent=t;b.onclick=()=>{$('msg').style.display='none';paused=0;fn()};$('msg').appendChild(b)})};
const hall=()=>{try{return JSON.parse(localStorage.getItem('b2b-hall'))||[]}catch(e){return[]}};
function record(title){const n=Math.round(nw()),h=hall();h.push({worth:n,days:Math.floor(G.t/1440)+1,end:title});h.sort((a,b)=>b.worth-a.worth);try{localStorage.setItem('b2b-hall',JSON.stringify(h.slice(0,10)))}catch(e){}return n}
function newLife(title){const n=record(title);const bonus=Math.min(5000,Math.max(0,n*.02)),boost=title=='Richest in the city'?.4:.1;
 G=fresh();G.cash+=bonus;for(const k of['finance','management','service'])G.stats[k]=Math.min(1,(G.stats[k]||0)+boost);G.fin={watch:[],alerts:[],queue:[],tut:3};save();location.reload()}
window.newLife=newLife;
let shown=false;
function checkEnd(){if(shown||!E())return;const worth=nw();
 if(E().won&&!E().asked){E().asked=1;shown=true;ask('You are the richest person in the city','Held for a full week. Retire now and your name goes into the hall of fame with a bonus for your next life, or keep building.',[['Retire and start a new life',()=>newLife('Richest in the city')],['Keep playing',()=>{shown=false}]])}
 else if(G.strikes>=4){shown=true;ask('Game over','Your record caught up with you: repeated serious offences end your career for good.',[['Start a new life',()=>newLife('Convicted')]])}
 else if(worth<-1500){shown=true;ask('Game over: bankrupt','Your debts outgrew everything you own.',[['Start a new life',()=>newLife('Bankrupt')]])}}
/* the old new-life button goes through the same path so legacy always applies */
const act=endAct;endAct=(a,v)=>{if(a=='new')return ask('Start a new life?','Your record goes to the hall of fame and you keep a small legacy bonus.',[['Start over',()=>newLife('Retired')],['Cancel',()=>{}]]);return act(a,v)};
/* hall of fame shows endings */
const view=renderPhone;renderPhone=()=>{view();if(tab!='goals')return;const p=$('phone');[...p.querySelectorAll('h4')].filter(h=>h.textContent=='Hall of fame').forEach(h=>{let n=h.nextSibling;while(n){const d=n.nextSibling;n.remove();n=d}h.remove()});
 p.insertAdjacentHTML('beforeend','<h4>Hall of fame</h4>'+(hall().map(h=>f$(h.worth)+', '+(h.end||'retired')+' after '+h.days+' days').join('<br>')||'No past lives yet.'))};
/* VIP lounge for the very rich */
ST.push({x:56,z:38,t:'VIP lounge (free for Tycoons, $200 otherwise)',go:()=>{if(nw()<250000){if(G.cash<200)return toast('Not enough cash');G.cash-=200}if(G.life){G.life.mood=100;G.life.health=Math.min(100,G.life.health+15)}toast('You relax in the VIP lounge')}});
})();
