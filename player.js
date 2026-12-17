/* ===== input / loop ===== */
const K={};addEventListener('keydown',e=>{K[e.code]=1;if(e.code=='Tab'){e.preventDefault();phone($('phone').style.display!='block')}if(e.code=='Escape')phone(0);if(e.code=='KeyE'&&near&&!paused&&started)near.go()});addEventListener('keyup',e=>K[e.code]=0);
let drag=0;R.domElement.onmousedown=()=>drag=1;onmouseup=()=>drag=0;onmousemove=e=>{if(drag){yaw-=e.movementX*.005;pitch=Math.max(.1,Math.min(1.1,pitch+e.movementY*.004))}};
$('start').onclick=()=>{$('start').style.display='none';started=1};onresize=()=>{R.setSize(innerWidth,innerHeight);C.aspect=innerWidth/innerHeight;C.updateProjectionMatrix()};
let last=performance.now();const sky=new THREE.Color();
function tick(now){requestAnimationFrame(tick);const dt=Math.min(.05,(now-last)/1000);last=now;
if(started&&!paused){acc+=dt*TS*(G.speed||1);while(acc>=1){acc--;minute()}}
if(K.ArrowLeft)yaw+=dt*2;if(K.ArrowRight)yaw-=dt*2;
const typing=document.activeElement&&document.activeElement.tagName=='INPUT';let mx=0,mz=0;
if(started&&!paused&&!typing){const f=(K.KeyW?1:0)-(K.KeyS?1:0),r=(K.KeyD?1:0)-(K.KeyA?1:0);mx=-Math.sin(yaw)*f+Math.cos(yaw)*r;mz=-Math.cos(yaw)*f-Math.sin(yaw)*r}
const mv=Math.hypot(mx,mz);if(mv>0){mx/=mv;mz/=mv;const sp=(window.SPEED||1)*(K.ShiftLeft?13:8)*(G.en<15?.6:1)*dt;let nx=P.position.x+mx*sp,nz=P.position.z+mz*sp;
for(const w of walls){if(Math.abs(nx-w.x)<w.w/2+.6&&Math.abs(P.position.z-w.z)<w.d/2+.6)nx=P.position.x;if(Math.abs(P.position.x-w.x)<w.w/2+.6&&Math.abs(nz-w.z)<w.d/2+.6)nz=P.position.z}
P.position.x=Math.max(-70,Math.min(70,nx));P.position.z=Math.max(-70,Math.min(70,nz));let d=Math.atan2(mx,mz)-facing;d=Math.atan2(Math.sin(d),Math.cos(d));facing+=d*Math.min(1,dt*12);walk+=dt*(K.ShiftLeft?16:11)}else walk=0;
P.rotation.y=facing;const w=mv>0?Math.sin(walk)*.8:0;lL.rotation.x=w;lR.rotation.x=-w;aL.rotation.x=-w;aR.rotation.x=w;
C.position.set(P.position.x+Math.sin(yaw)*11*Math.cos(pitch),2+Math.sin(pitch)*11,P.position.z+Math.cos(yaw)*11*Math.cos(pitch));C.lookAt(P.position.x,1.8,P.position.z);
const hh=G.t%1440/60,x=(hh-6)/12,day=x>0&&x<1?Math.sin(x*Math.PI):0;sky.setHex(0x0b1020).lerp(new THREE.Color(0x9fd3ff),day);S.background=sky;S.fog.color.copy(sky);amb.intensity=.25+.6*day;sun.intensity=.1+.7*day;sun.position.set(P.position.x+25,45,P.position.z+15);sun.target.position.copy(P.position);
near=null;let bd=2.8;for(const s of ST){const d=Math.hypot(P.position.x-s.x,P.position.z-s.z);if(d<bd){bd=d;near=s}}
$('prompt').style.display=near&&!paused&&started?'block':'none';if(near)$('prompt').textContent='E: '+near.t;
if(sh&&!paused){const J=JOBS[sh.k],t=sh.ph?J.dr:J.pu;if(Math.hypot(P.position.x-t[0],P.position.z-t[1])<2.2){if(sh.ph){sh.i++;sh.ph=0;if(sh.i>=6)endShift();else aim()}else{sh.ph=1;aim()}}}
R.render(S,C)}
requestAnimationFrame(tick);
