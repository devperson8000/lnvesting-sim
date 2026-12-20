/* "Run tests" button: self-check that restores your game afterwards, plus test shortcuts. */
(()=>{
const btn=document.createElement('button');btn.textContent='🧪 Test';btn.style.cssText='position:fixed;right:10px;bottom:10px;z-index:5;padding:8px 14px;border:0;border-radius:10px;background:#ffd23f;font-weight:bold;cursor:pointer';
const panel=document.createElement('div');panel.className='box';panel.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(460px,94vw);max-height:85vh;overflow:auto;display:none;z-index:6;font-size:13px';
document.body.append(btn,panel);
function reachable(){const free=(x,z)=>Math.abs(x)<=70&&Math.abs(z)<=70&&!walls.some(w=>Math.abs(x-w.x)<w.w/2+.6&&Math.abs(z-w.z)<w.d/2+.6),seen=new Set(),q=[[-60,-14]];
 while(q.length){const[a,b]=q.pop(),k=a+','+b;if(seen.has(k))continue;seen.add(k);for(const[c,d]of[[a+1,b],[a-1,b],[a,b+1],[a,b-1]])if(!seen.has(c+','+d)&&free(c/2,d/2))q.push([c,d])}
 const pts=Object.entries(window.WS||{}).flatMap(([k,o])=>Object.entries(o).map(([t,[x,z]])=>({x,z,t:k+' '+t+' workstation'})));return[...ST,...pts].filter(s=>{for(let a=-5;a<=5;a++)for(let b=-5;b<=5;b++)if(Math.hypot(a,b)<=5&&seen.has(Math.round(s.x*2+a)+','+Math.round(s.z*2+b)))return false;return true}).map(s=>s.t)}
function checks(){const snap=JSON.stringify(G),oldTab=tab,oldSel=sel,shown=$('phone').style.display,out=[];
 const check=(name,fn)=>{try{const bad=fn();out.push([!bad,name,bad||''])}catch(e){out.push([false,name,e.message])}};
 check('Every place can be walked to',()=>reachable().join(', '));
 check('Every phone tab opens',()=>{const bad=[];phone(1);for(const t of['trade','company','goals','menu','life','bank','stats','jobs','market','map']){try{tab=t;renderPhone()}catch(e){bad.push(t+': '+e.message)}}return bad.join(', ')});
 check('Market holds up for 3,000 price rounds',()=>{for(let i=0;i<3000;i++){npcTick();for(const k in G.stocks){const s=G.stocks[k];if(!(s.last>0&&isFinite(s.last)))return k+' has a bad price';if(s.bids[0]&&s.asks[0]&&s.bids[0].price>=s.asks[0].price)return k+' order book crossed'}}});
 check('A year of weekly bills stays valid',()=>{G.life=lifeDefaults();for(let w=0;w<52;w++){G.cash+=200;settle(G,Math.random)}if(!(G.cash>=0&&G.life.score>=300))return 'negative cash or bad credit score'});
 check('Company sites run without errors',()=>{const co={cash:50000,q:0,days:0,sites:Object.keys(SITE).map(type=>({type,staff:2,price:1.2}))};for(let i=0;i<28;i++)companyDay(co,Math.random);if(!isFinite(co.cash))return 'company cash is not a number'});
 check('Save data survives a round trip',()=>{if(JSON.stringify(JSON.parse(JSON.stringify(G)))!=JSON.stringify(G))return 'data changes when saved'});
 check('No script errors since loading',()=>ERRS.slice(0,5).join(' | '));
 G=JSON.parse(snap);tab=oldTab;sel=oldSel;renderPhone();$('phone').style.display=shown;upd();return out}
function frameRate(){return new Promise(done=>{let n=0,t0=performance.now();(function f(t){n++;t-t0<4000?requestAnimationFrame(f):done(Math.round(n*1000/(t-t0)))})(t0)})}
let report='';
async function run(){panel.innerHTML='Testing. Keep this tab visible for a few seconds.';const res=checks(),fps=await frameRate();
 res.push([fps>=50,'Frame rate (with the game paused behind this panel)',fps+' fps']);
 report=res.map(([ok,n,d])=>(ok?'PASS ':'FAIL ')+n+(d?': '+d:'')).join('\n')+'\nScreen '+innerWidth+'x'+innerHeight+', '+navigator.userAgent;show()}
function show(){panel.innerHTML='<h3>Test results</h3>'+(report?report.split('\n').map(l=>'<div style="color:'+(l.startsWith('FAIL')?'#ffa53d':'#fff')+'">'+l.replace(/</g,'&lt;')+'</div>').join(''):'')+
 '<p><button data-a="run">Run tests again</button> <button data-a="copy">Copy report</button></p><h4>Shortcuts for playtesting</h4><p>These change your game. A backup is made first.</p><button data-a="cash">+$10,000</button> <button data-a="skill">Raise all skills</button> <button data-a="day">Skip one day</button> <button data-a="needs">Refill needs</button> <button data-a="undo">Restore backup</button> <p><button data-a="close">Close</button></p>'}
const backup=()=>{if(!sessionStorage.getItem('b2b-backup'))sessionStorage.setItem('b2b-backup',JSON.stringify(G))};
panel.onclick=e=>{const a=e.target.dataset?.a;if(!a)return;
 if(a=='close'){panel.style.display='none';paused=0;return}if(a=='run')return run();
 if(a=='copy')return navigator.clipboard.writeText(report).then(()=>toast('Report copied'),()=>toast('Select the text and copy it'));
 if(a=='undo'){const s=sessionStorage.getItem('b2b-backup');if(!s)return toast('No backup yet');G=JSON.parse(s);sessionStorage.removeItem('b2b-backup');save();upd();return toast('Restored')}
 backup();if(a=='cash')G.cash+=10000;if(a=='skill')for(const k of['service','cooking','driving','labor','office','finance','management','presentation','reliability'])G.stats[k]=3;
 if(a=='day')for(let i=0;i<1440;i++)minute();if(a=='needs'){G.en=G.hu=100;if(G.life)G.life.health=G.life.mood=G.life.clean=100}upd();toast('Done')};
btn.onclick=e=>{e.stopPropagation();if(!started)return toast('Click to wake up first');if($('msg').style.display=='block')return toast('Close the message first');paused=1;panel.style.display='block';run()};
})();
