/* Visual and feel polish: exposure, HUD objective, minimap, phone design, job board, sounds. */
(()=>{
const css=document.createElement('style');css.textContent=`
body{font-family:system-ui,Segoe UI,sans-serif}
.box{background:rgba(14,20,32,.86);border:1px solid #ffffff1f;border-radius:14px;box-shadow:0 8px 28px #0006;backdrop-filter:blur(8px)}
#phone{width:min(400px,94vw);border:6px solid #05070c;border-radius:30px;padding:14px;line-height:1.45;font-size:14px}
#phone nav{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-bottom:10px}
#phone nav button{margin:0;padding:7px 2px;font-size:11px;border-radius:12px}
#phone nav button i{display:block;font-size:19px;font-style:normal}
#phone nav button:hover,#phone button.a:hover{filter:brightness(1.25)}
#phone button.a{margin:2px 0;border-radius:9px}
.card{background:#ffffff0f;border-radius:12px;padding:10px;margin:8px 0}
#goal{position:fixed;left:10px;top:150px;max-width:240px;padding:8px 12px;font-size:13px;border-left:4px solid #ffd23f}
#mini{position:fixed;left:10px;bottom:10px;width:150px;height:150px;border-radius:50%;padding:0}
#msg{padding:22px}#msg h2{margin-top:0}#msg button{margin:4px;border-radius:10px}
@media(max-width:600px){#help,#mini{display:none}}`;document.head.appendChild(css);
/* tone down the lighting just for the draw call */
let inside=false;const draw=R.render.bind(R);R.render=(s,c)=>{if(inside||s!==S)return draw(s,c);inside=true;
 const lights=S.children.filter(o=>o.isLight),was=lights.map(l=>l.intensity);lights.forEach(l=>l.intensity*=.68);draw(s,c);lights.forEach((l,i)=>l.intensity=was[i]);inside=false};
const el=(tag,id)=>{const e=document.createElement(tag);e.id=id;e.className='box';document.body.insertBefore(e,$('start'));return e};
const goal=el('div','goal'),mini=el('canvas','mini');mini.width=mini.height=150;
const objective=()=>!G.job?'Find work. The warehouse (Electronics) hires on the spot.':G.life&&G.life.clean<40?'Go home and shower (phone, Life).':G.hu<35?'Eat: buy groceries at the supermarket.':G.en<25?'Sleep at your apartment.':nw()<600?'Work a shift and save for rent.':G.stats.finance<1?'Try the market to build finance skill.':!G.co?'Save up and register your own company.':!G.co.listed?'Grow the company toward an IPO.':'Climb to the top of the rich list.';
/* sounds */
let ac;addEventListener('pointerdown',()=>ac||(ac=new AudioContext()));
function beep(f,d=.08,v=.05,at=0){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;o.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+d)}
addEventListener('click',e=>{if(e.target.tagName=='BUTTON')beep(520,.05)});
let cash=G.cash;
setInterval(()=>{if(!started)return;goal.style.top=$('hud').offsetHeight+18+'px';goal.innerHTML='<b>Next</b><br>'+objective();
 if(G.cash-cash>5){beep(660,.15);beep(990,.2,.05,.09)}cash=G.cash;
 const g=mini.getContext('2d'),p=P.position,X=x=>75+(x-p.x)*2,Z=z=>75+(z-p.z)*2;g.clearRect(0,0,150,150);g.fillStyle='#59606e';
 for(const z of[-28,0,28])g.fillRect(0,Z(z)-7,150,14);for(const x of[-48,48])g.fillRect(X(x)-7,0,14,150);
 g.font='9px system-ui';g.textAlign='center';for(const[x,z,n]of POI){g.fillStyle='#ffd23f';g.fillRect(X(x)-3,Z(z)-3,6,6);g.fillStyle='#fff';g.fillText(n,X(x),Z(z)-6)}
 g.fillStyle='#4aa8ff';g.beginPath();g.arc(75,75,5,0,7);g.fill()},150);
/* phone: icons and a clearer job board */
const ICON={trade:'📈',company:'🏢',goals:'🏆',menu:'⚙️',life:'❤️',bank:'🏦',stats:'📊',jobs:'💼',market:'💹',map:'🗺️'};
const view=renderPhone;renderPhone=()=>{view();const p=$('phone');
 p.querySelectorAll('nav button').forEach(b=>{const k=b.textContent.trim().toLowerCase();if(ICON[k])b.innerHTML='<i>'+ICON[k]+'</i>'+k});
 if(tab!='jobs')return;const nav=p.querySelector('nav');if(!nav)return;
 [...nav.parentNode.childNodes].forEach(n=>{if(n!=nav&&!(n.textContent||'').match(/You: |hire on the spot/))n.remove()});
 p.insertAdjacentHTML('beforeend','<h3>Job board</h3>'+Object.values(JOBS).map(j=>'<div class="card"><b>'+j.name+'</b> '+(G.job&&JOBS[G.job]===j?'(your job)':'')+'<br>About '+f$(j.wage)+' a shift, uses '+j.skill+'<br>'+(j.need?'Interview must be booked':'Hires on the spot')+Object.entries(j.min||{}).map(([s,v])=>'<br>Requires '+s+' '+v).join('')+'<br>'+Math.round(Math.hypot(j.x-P.position.x,j.z-P.position.z))+' m away</div>').join(''))};
})();
