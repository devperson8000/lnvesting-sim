/* Stage 3: six jobs, interview scene, task shifts, promotions, firing, pay day. */
const interviewScore=(answers,stats,presentation,mood,history)=>answers+stats*8+presentation*8+mood/10+Math.min(10,history*2);
const verdict=(score,need)=>need==0?'hire':score>=need?'hire':score>=need-8?'lower':score>=need-18?'later':'reject';
if(typeof module!='undefined')module.exports={interviewScore,verdict};
else(()=>{
const add=(k,name,wage,skill,x,z,need,tasks)=>JOBS[k]={...JOBS[k],name,wage,skill,x,z,need,tasks,req:JOBS[k]?JOBS[k].req:{}};
add('market','Supermarket assistant',38,'service',24.5,-15.5,32,['stock','change','clean','count']);
add('burger','Burger Barn cook',52,'cooking',24.5,15.5,42,['grill','order','clean','change']);
add('warehouse','Warehouse picker',34,'labor',12,34.2,0,['haul','pick','count']);
add('delivery','Delivery courier',36,'driving',-4,34.2,0,['deliver','deliver','order']);
add('office','Office clerk',62,'office',-4,-34.2,52,['type','count','order']);
add('builder','Construction labourer',48,'labor',-40,14,36,['haul','stock','clean']);
add('teller','Bank teller',80,'finance',-36,-34.2,58,['change','type','change','decide']);
add('broker','Broker assistant',98,'finance',-20,-34.2,64,['type','decide','order']);
add('analyst','Market analyst',125,'finance',5,-11.5,72,['decide','decide','type']);
add('manager','Store manager',140,'management',15,-9.5,76,['decide','count','clean','decide']);
JOBS.broker.min={finance:1};JOBS.analyst.min={finance:2};JOBS.manager.min={service:2};
label('BUILDING SITE',-40,6,14);POI.push([-40,14,'BUILDING SITE']);
for(const k in JOBS){const J=JOBS[k];if(k!='market'&&k!='burger'){ST.push({x:J.x,z:J.z,t:J.name+': interview / start shift',go:()=>jobGo(k)});M(new THREE.CylinderGeometry(1,1,.1,20),0xffd23f,J.x,.1,J.z)}}
const W=()=>G.work||(G.work={level:0,good:0,warn:0,owed:0,hist:[],later:{}}),rand=n=>Math.random()*n|0,day=()=>Math.floor(G.t/1440)+1;
let run=null;
function ask(title,body,options){msg(title,body);$('mb').remove();options.forEach(([text,fn])=>{const b=document.createElement('button');b.textContent=text;b.style.margin='4px';b.onclick=()=>{$('msg').style.display='none';paused=0;fn()};$('msg').appendChild(b)})}
/* interview */
const QS=[['Why this job?',['I want to learn it and stick around.',14],['I need money, fast.',7],['Seems easy.',0]],['A customer starts shouting. You...',['Listen, stay calm, fix what I can.',14],['Fetch a manager straight away.',8],['Shout back.',0]],['You will be late. You...',['Call ahead with an honest arrival time.',14],['Work faster once I arrive.',5],['Hope nobody notices.',0]]];
const clockText=t=>'day '+(Math.floor(t/1440)+1)+' at '+Math.floor(t%1440/60)+':00';
function interview(k){const J=JOBS[k],w=W(),appt=w.appt||(w.appt={}),ref=w.ref||(w.ref={});let late=0;
 const short=Object.entries(J.min||{}).find(([s,v])=>(G.stats[s]||0)<v);if(short)return msg('Not eligible yet','You need '+short[0]+' '+short[1]+'. Build it in a related job.');if((G.life?.clean??100)<35)return msg('Interview cancelled','Shower first. You would not get through the door.');
 if(W().later[k]>=day())return msg('Come back later','They asked you to return tomorrow.');
 if(J.need){const t=appt[k];if(!t||G.t>t+60){appt[k]=(Math.floor(G.t/1440)+1)*1440+600;return msg(t?'You missed it':'Interview booked','Be here on '+clockText(appt[k])+'. Arriving after 10:15 counts against you.')}
  if(G.t<t-30)return toast('Your interview is on '+clockText(t));if(G.t>t+15)late=10;delete appt[k]}
 let total=0;const q=i=>{if(i==QS.length){const score=interviewScore(total,G.stats[J.skill]||0,G.stats.presentation,G.life?.mood??60,G.resume.length)-late+(ref[k]?10:0),v=verdict(score,J.need);
   if(v=='hire'||v=='lower'){if(G.job)end('quit without notice');G.job=k;Object.assign(W(),{level:0,good:0,warn:0,rate:v=='lower'?.85:1,since:day()});msg('You are hired',J.name+(v=='lower'?', on 85% pay until promoted.':'.'))}
   else if(v=='later'){W().later[k]=day();msg('Not today','Come back tomorrow. Smarten up and have a better answer ready.')}
   else msg('Rejected','Scored '+(score|0)+', they need '+J.need+'. Build '+J.skill+' and presentation at another job first.');return}
  const[t,...a]=QS[i];ask(J.name+' interview',t,a.sort(()=>Math.random()-.5).map(([text,p])=>[text,()=>{total+=p;q(i+1)}]))};q(0)}
/* tasks: each calls done(score 0..1.3) */
const DECIDE=[['A client wants to put all their savings into one stock.','Explain the risk and suggest spreading it','Place the order without comment','Tell them it cannot lose'],['Your till is $20 short at close.','Report it and recount with a supervisor','Cover it quietly from your pocket','Change the record'],['Two staff want the same day off.','Check cover, then apply a fair rule','Give it to your friend','Ignore both'],['You spot an error in a report already sent.','Flag it and send a correction','Hope nobody notices','Blame a colleague'],['A friend asks what a client is buying.','Refuse: it is confidential','Give a hint','Tell them everything']];
const EVENTS=[['Rush hour','The queue is out the door.','Prioritise and keep it moving','Skip checks to go faster','Take your break'],['Shoplifter','Someone slips goods into a bag.','Alert security calmly','Chase them outside','Look away'],['Equipment failure','A machine starts smoking.','Cut the power and report it','Keep using it','Kick it'],['VIP visit','An important customer arrives early.','Greet them and do the job properly','Drop everyone else','Stay out of sight']];
const choose=([title,text,best,poor,bad],done)=>ask(title,text,[[best,1.2],[poor,.6],[bad,0]].sort(()=>Math.random()-.5).map(([t,v])=>[t,()=>done(v)]));
const MINI={decide(done){const[t,...a]=DECIDE[rand(DECIDE.length)];choose(['Your call',t,...a],done)},
change(done){const cost=1+rand(18),right=20-cost;ask('Register','The bill is $'+cost+' and they hand you $20. Change?',[right,right+1,right>1?right-1:right+2].sort(()=>Math.random()-.5).map(n=>['$'+n,()=>done(n==right?1.1:0)]))},
count(done){const n=8+rand(10);ask('Inventory','<span style="letter-spacing:4px">'+'▣'.repeat(n)+'</span><br>How many boxes?',[n-1,n,n+1].map(x=>[x,()=>done(x==n?1.1:.2)]))},
grill(done){let t0;ask('Grill','Flip when the patty has cooked for 3 seconds. No timer.',[['Flip',()=>done(Math.max(0,1.3-Math.abs((performance.now()-t0)/1000-3)*.5))]]);t0=performance.now()},
order(done){const items=['Bun','Patty','Cheese','Sauce'].sort(()=>Math.random()-.5);let i=0,miss=0;const next=()=>ask('Assemble the order','Add in this order: '+items.join(', ')+'<br>Added: '+i,[...items].sort().map(x=>[x,()=>{if(x==items[i])i++;else miss++;i<4?next():done(Math.max(0,1.2-miss*.3))}]));next()},
type(done){const code='INV-'+(1000+rand(9000))+'-'+'ABCDXY'[rand(6)],t0=performance.now();msg('Data entry','Type <b>'+code+'</b><br><input id="ty" autocomplete="off">','Submit',()=>done($('ty').value.trim().toUpperCase()==code?Math.max(.7,1.3-(performance.now()-t0)/20000):.2));$('ty').focus()}};
const SPOTS={stock:J=>[[J.x-9,J.z],[J.x+2,J.z]],haul:J=>[[J.x-12,J.z],[J.x+8,J.z]],clean:J=>[[J.x+rand(9)-4,J.z]],pick:J=>[[J.x-10,J.z],[J.x+6,J.z],[J.x-3,J.z]],deliver:()=>[[[-20,6],[30,-6],[30,34],[-36,-34],[12,-34]][rand(5)]]};
const DOOR={market:[20,-10.8],burger:[20,10.8],warehouse:[12,36.8],office:[-4,-36.8],teller:[-36,-36.8],broker:[-20,-36.8]};
const INDOOR={market:[[15,-17.6],[25.5,-17.8]],burger:[[15,17.6],[25.5,17.6]],warehouse:[[8.5,41],[15.5,41]],office:[[-7,-41],[-1,-41]],teller:[[-39,-41],[-33,-41]],broker:[[-23,-41],[-17,-41]]};
const LABEL={change:'go to the register',count:'go to the shelves and count stock',grill:'go to the grill',order:'go to the assembly bench',type:'go to your desk',decide:'report to the manager’s desk'};
const WS={market:{change:[24.5,-15.5],count:[20,-14.6]},burger:{grill:[20,14.6],order:[16,14.4],change:[24.5,15.5]},warehouse:{count:[12,41]},office:{type:[-4,-41],count:[-1,-41],order:[-7,-41],decide:[-4,-38.5]},teller:{change:[-36,-41],type:[-33,-41],decide:[-36,-38.5]},broker:{type:[-20,-41],decide:[-20,-38.5],order:[-23,-41]}};
window.WS=WS;const workstation=(k,task)=>WS[k]?.[task]||(()=>{const s=ST.find(s=>s.t&&s.t.startsWith(JOBS[k].name));return s?[s.x,s.z]:[JOBS[k].x,JOBS[k].z]})();
function next(){const k=run.k,J=JOBS[k];if(run.i==5)return finish();if(run.i==2&&!run.event){run.event=1;if(run.k=='market'&&Math.random()<.3)return chase();if(INDOOR[run.k]&&Math.random()<.2){run.task='equipment failure: reset both switches';run.path=[...INDOOR[run.k]].reverse();run.len=Math.hypot(run.path[1][0]-run.path[0][0],run.path[1][1]-run.path[0][1])+Math.hypot(run.path[0][0]-P.position.x,run.path[0][1]-P.position.z);run.t=0;return aim2()}if(DOOR[run.k]&&Math.random()<.12){run.task='VIP visit: greet them at the door, then escort them to the back';run.path=[DOOR[run.k],...INDOOR[run.k]];run.len=60;run.t=0;return aim2()}
 if(Math.random()<.35)return choose(EVENTS[rand(EVENTS.length)],v=>{run.scores.push(v);next()})}const task=J.tasks[rand(J.tasks.length)];run.task=task;
 if(MINI[task]){run.path=[workstation(k,task)];run.len=Math.hypot(run.path[0][0]-P.position.x,run.path[0][1]-P.position.z);run.t=0;run.task=LABEL[task]||task;run.after=()=>MINI[task](s=>{run.scores.push(s);run.i++;next()});return aim2()}
 run.path=INDOOR[k]?(task=='clean'?[INDOOR[k][rand(2)]]:[...INDOOR[k]]):SPOTS[task](J);run.len=0;let a=[P.position.x,P.position.z];for(const b of run.path){run.len+=Math.hypot(b[0]-a[0],b[1]-a[1]);a=b}run.t=0;aim2()}
function aim2(){const[x,z]=run.path[0];beacon.position.set(x,15,z);beacon.visible=true;$('obj').style.display='block';$('obj').textContent='Task '+(run.i+1)+'/5, '+run.task+': go to the yellow beam'}
/* a shoplifter you have to catch on foot */
function chase(){const thief=M(B(.7,1.8,.5),0xdd2222,20,.9,-10);let t=0,old=performance.now();run.path=[];beacon.visible=false;$('obj').style.display='block';
 (function go(now){const dt=paused?0:Math.max(0,Math.min(.05,(now-old)/1000));old=now;t+=dt;thief.position.x=Math.min(44,thief.position.x+6*dt);thief.position.z=Math.min(-6,thief.position.z+4*dt);
  $('obj').textContent='Shoplifter! Catch them (Shift to run): '+Math.max(0,12-t|0)+'s';const got=Math.hypot(P.position.x-thief.position.x,P.position.z-thief.position.z)<1.8;
  if(!run||got||t>12){S.remove(thief);if(run){run.scores.push(got?1.3:.3);toast(got?'Caught them':'They got away');next()}return}requestAnimationFrame(go)})(old)}
let last=performance.now();(function loop(now){requestAnimationFrame(loop);const dt=Math.min(.05,(now-last)/1000);last=now;if(!run||paused)return;if(G.jail){run=null;return}
 if(!run.path.length)return;run.t+=dt;const[x,z]=run.path[0];if(Math.hypot(P.position.x-x,P.position.z-z)<2.2){run.path.shift();if(run.path.length)aim2();else if(run.after){const f=run.after;run.after=null;beacon.visible=false;f()}else{run.scores.push(Math.max(.4,Math.min(1.3,(run.len/7+3)/run.t)));run.i++;next()}}})(last);
function finish(){const r=run;run=null;beacon.visible=false;$('obj').style.display='none';pay(r.k,r.scores.reduce((a,b)=>a+b,0)/r.scores.length,1)}
function end(why){const J=JOBS[G.job];G.resume.unshift({job:J.name+' ('+why+')',perf:(W().good/3).toFixed(2),day:day()});G.job=null;if(why!='promoted')G.stats.reliability=Math.max(0,G.stats.reliability-(why=='quit with notice'?0:.5))}
function pay(k,perf,cut){const J=JOBS[k],w=W(),L=G.life,f=L?.7+(L.health+L.mood+L.clean)/1000:1,gross=J.wage*(w.rate||1)*(1+w.level*.12)*(.4+.6*perf)*f*cut;w.owed+=gross;
 G.stats[J.skill]=Math.min(5,(G.stats[J.skill]||0)+.2);G.stats.reliability=Math.min(5,G.stats.reliability+.15);G.stats.performance=Math.max(0,Math.min(5,G.stats.performance+(perf-.8)*.3));
 G.en=Math.max(0,G.en-15);if(L){L.mood=Math.max(0,L.mood-6);L.clean=Math.max(0,L.clean-12)}
 G.resume.unshift({job:J.name,perf:perf.toFixed(2),day:day()});G.resume=G.resume.slice(0,20);let note='';
 if(perf>=.95&&Math.random()<.2){const r=['teller','broker','analyst','manager','office'].find(x=>x!=k&&!(w.ref||{})[x]);if(r){(w.ref||(w.ref={}))[r]=1;note+='<br>A contact offers to recommend you for '+JOBS[r].name+'.'}}
 if(perf<.55){note+='<br>Written warning '+(++w.warn)+' of 3.';if(w.warn>=3){end('fired');note+='<br>You are fired.'}}else if(perf>=.85&&++w.good>=3&&w.level<3){w.level++;w.good=0;w.rate=1;note+='<br>Promoted to level '+(w.level+1)+': 12% raise.'}
 for(let i=0;i<180;i++)minute();msg('Shift complete','Rating '+(perf*100|0)+'%. $'+gross.toFixed(2)+' goes on Monday’s paycheck.'+note)}
jobGo=k=>{if(G.jail||run||sh)return toast('Finish what you are doing first');if(G.job!=k)return interview(k);
 if(hr()<7||hr()>=21)return toast('Shifts run 7:00 to 21:00');if(G.en<15)return toast('Too tired to work');const w=W();if(w.last==day())return toast('One shift a day. Come back tomorrow.');if(hr()<8)return toast('Your shift starts at 8:00');w.last=day();
 if(G.t%1440>570){w.lates=(w.lates||0)+1;G.stats.reliability=Math.max(0,G.stats.reliability-.2);if(w.lates%3==0&&++w.warn>=3){end('fired for lateness');return msg('Fired','Too many late starts.')}toast('Late start (after 9:30). It has been noted.')}run={k,i:0,scores:[],path:[]};next()};
window.workAct=a=>{if(a=='quit'&&G.job)end('quit with notice');if(a=='skip'&&G.job&&!run&&W().level>=2&&W().last!=day()&&G.en>=15&&hr()>=7&&hr()<18)(W().last=day(),pay(G.job,.85,.85));renderPhone()};
/* pay day runs before Monday's bills; daily stat history */
const tick=minute;minute=()=>{if((G.t+1)%1440==0){const w=W();if((Math.floor((G.t+1)/1440))%7==0&&w.owed){G.cash+=w.owed*.85;if(G.life)G.life.wages+=w.owed;toast('Payday: $'+(w.owed*.85).toFixed(2));w.owed=0}w.hist.push({...G.stats});w.hist=w.hist.slice(-20)}tick()};
const view=renderPhone;renderPhone=()=>{view();const p=$('phone'),w=W();
 if(tab=='jobs')p.insertAdjacentHTML('beforeend',G.job?'<p>You: '+JOBS[G.job].name+', level '+(w.level+1)+', warnings '+w.warn+'<br>Owed Monday: '+f$(w.owed)+'<br><button class="a r" onclick="workAct(\'quit\')">Quit with notice</button> '+(w.level>=2?'<button class="a" onclick="workAct(\'skip\')">Fast-forward a shift (85%)</button>':'')+'</p>':'<p>Warehouse and delivery hire on the spot. Others book an interview.'+Object.keys(w.ref||{}).map(k=>'<br>Referral: '+JOBS[k].name).join('')+'</p>');
 if(tab=='stats')p.insertAdjacentHTML('beforeend','<h4>Last 20 days</h4>'+Object.keys(G.stats).map(s=>'<div>'+s+' '+w.hist.map(h=>'▁▂▃▄▅▆▇█'[Math.min(7,(h[s]||0)*1.5|0)]).join('')+'</div>').join('')+'<h4>Résumé</h4>'+G.resume.map(r=>'Day '+r.day+': '+r.job+' '+(r.perf*100|0)+'%').join('<br>'))};
})();
