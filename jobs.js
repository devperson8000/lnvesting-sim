/* ===== stations / jobs ===== */
let sh=null,paused=0,tab='bank',sel='BRGR',near=null,yaw=0,pitch=.38,facing=0,walk=0,acc=0,started=0;
const ST=[
{x:-30,z:-9.5,t:'Sleep until morning',go:()=>{if(G.en>70&&hr()>=7&&hr()<21)return toast('Not tired yet (sleep when energy is low or at night)');let g=0;do{minute();G.en=Math.min(100,G.en+.3);g++}while(!(hr()==7&&G.t%60==0)&&g<2000);toast('Good morning. '+DN[dow()])}},
{x:14,z:-9.5,t:'Buy groceries ($6)',go:()=>{if(G.cash<6)return toast('Not enough cash');G.cash-=6;G.hu=Math.min(100,G.hu+35)}},
{x:26,z:-9.5,t:'Buy thrift clothes ($40, +0.5 presentation)',go:()=>{if(G.cash<40)return toast('Not enough cash');G.cash-=40;G.stats.presentation=Math.min(3,G.stats.presentation+.5);toast('Looking sharper')}},
{x:20,z:-9.5,t:'Supermarket: interview / start shift',go:()=>jobGo('market')},
{x:20,z:9.5,t:'Burger Barn: interview / start shift',go:()=>jobGo('burger')},
{x:0,z:-11,t:'Open brokerage on phone',go:()=>{tab='market';phone(1)}}];
ST.forEach(s=>M(new THREE.CylinderGeometry(1,1,.1,20),0xffd23f,s.x,.08,s.z).castShadow=false);
function jobGo(k){const J=JOBS[k];if(sh)return toast('Finish your shift first');if(G.jail)return;
if(G.job==k){if(hr()<7||hr()>=21)return toast('Closed. Shifts run 7:00-21:00');if(G.en<10)return toast('Too tired to work');sh={k,i:0,ph:0,t0:performance.now()};pack.visible=false;aim()}
else{const miss=Object.entries(J.req).filter(([s,v])=>G.stats[s]<v);if(miss.length)return msg('Interview: rejected','They want '+miss.map(([s,v])=>s+' '+v+' (you have '+G.stats[s].toFixed(1)+')').join(', ')+'.');
if(Math.random()<Math.min(.95,.5+.1*G.stats.performance+.05*G.stats.presentation)){G.job=k;msg('You\'re hired!',J.name+'. Come back to start a shift.')}else msg('Not this time','Your stats were close. Build performance and try again.')}}
function aim(){const J=JOBS[sh.k],t=sh.ph?J.dr:J.pu;beacon.position.set(t[0],15,t[1]);beacon.visible=true;pack.visible=!!sh.ph;$('obj').style.display='block';$('obj').textContent=J.name+' '+(sh.i+1)+'/6: '+(sh.ph?'bring '+J.pl+' to '+J.dl:'pick up '+J.pl)}
function endShift(){const J=JOBS[sh.k],el=(performance.now()-sh.t0)/1000,perf=Math.max(.5,Math.min(1.3,80/el)),gross=J.wage*perf,net=gross*.85;G.cash+=net;G.stats[J.skill]=Math.min(5,G.stats[J.skill]+.25);G.stats.reliability=Math.min(5,G.stats.reliability+.2);G.stats.performance=Math.max(0,Math.min(5,G.stats.performance+(perf-.9)*.3));
G.resume.unshift({job:J.name,perf:perf.toFixed(2),day:Math.floor(G.t/1440)+1});G.resume=G.resume.slice(0,8);G.en=Math.max(0,G.en-15);G.hu=Math.max(0,G.hu-10);
msg('Shift complete','Performance '+(perf*100|0)+'%. Pay '+f$(gross)+', after 15% tax '+f$(net)+'.');sh=null;beacon.visible=false;pack.visible=false;$('obj').style.display='none'}
