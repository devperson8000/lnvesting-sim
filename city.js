/* Stage 1: district, traffic, pedestrians, weather, audio, map. Uses globals from index.html. */
(()=>{
const rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.random()*a.length|0];
const flat=(w,d,c,x,z,y=.04)=>{const m=M(new THREE.PlaneGeometry(w,d),c,x,y,z);m.rotation.x=-Math.PI/2;m.castShadow=false;return m};
/* streets and sidewalks */
for(const z of[-28,28])flat(150,7,0x3d3d42,0,z);
for(const x of[-48,48])flat(7,150,0x3d3d42,x,0,.045);
for(const z of[-6,6,-32.8,-23.6,23.6,32.8])flat(88,2.4,0xb8b5ad,0,z,.05);
/* windowed buildings */
function facade(c,w,h){const v=document.createElement('canvas');v.width=v.height=64;const g=v.getContext('2d');
g.fillStyle=c;g.fillRect(0,0,64,64);g.fillStyle='#24384d';g.fillRect(14,12,36,36);g.fillStyle='#9cc4e4';g.fillRect(17,15,14,30);
const t=new THREE.CanvasTexture(v);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(Math.round(w/3),Math.round(h/3));return new THREE.MeshLambertMaterial({map:t})}
function tower(x,z,w,d,h,c,n){const m=M(B(w,h,d),0xffffff,x,h/2,z),side=facade(c,w,h),top=new THREE.MeshLambertMaterial({color:0x55585e});
m.material=[side,side,top,top,side,side];walls.push({x,z,w,d});if(n){label(n,x,h+2,z);POI.push([x,z,n])}}
const C1=['#b5654a','#c9b99a','#6d8199','#8a9a7b','#a7a3b5'];
[['BANK',-36,-40],['BROKERAGE',-20,-40],['OFFICES',-4,-40],['LIBRARY',12,-40],['CLINIC',30,-40],['GYM',-36,40],['BARBER',-20,40],['DINER',-4,40],['ELECTRONICS',12,40],['FLATS',30,40]]
.forEach(([n,x,z])=>tower(x,z,11,9,z<0?rnd(10,22):rnd(6,10),pick(C1),n));
for(const x of[-62,62])for(let z=-56;z<=56;z+=16)if(Math.abs(z)>12&&Math.abs(Math.abs(z)-28)>9)tower(x,z,12,10,rnd(6,18),pick(C1));
for(let x=-32;x<=32;x+=16)for(const z of[-58,58])tower(x,z,12,10,rnd(8,24),pick(C1));
/* street lamps and trees */
for(let x=-42;x<=42;x+=12)for(const z of[-7.4,7.4]){if(x==18||x==30||x==-30)continue;M(B(.15,3.6,.15),0x333333,x,1.8,z);M(new THREE.SphereGeometry(.3,8,6),0xfff1b0,x,3.7,z).material.emissive.set(0x806a20);
M(new THREE.ConeGeometry(.9,2.4,8),0x2f7a43,x+6,2,z<0?-24.2:24.2)}
/* crossing with traffic light at x=-12 */
for(let z=-3.6;z<4;z+=1.2)flat(3,.6,0xf2f2f2,-12,z,.07);
M(B(.2,4,.2),0x222222,-14,2,-5);const lamp=M(B(.6,.6,.6),0x22cc55,-14,4.2,-5);
let red=false,clock=0;
/* cars */
const cars=[];
for(let i=0;i<10;i++){const dir=i%2?1:-1,g=new THREE.Group();S.add(g);M(B(3.4,.8,1.7),pick([0xc4473b,0x3b6fb0,0xeeeeee,0x222831,0xffc23f]),0,.8,0,g);M(B(1.8,.7,1.6),0x9cc4e4,-.2,1.5,0,g);
for(const a of[-1.1,1.1])for(const b of[-.85,.85])M(B(.7,.7,.25),0x111111,a,.4,b,g);
const lane=i<6?0:(i<8?-28:28);g.position.set(-70+(i>>1)*27%140,0,lane+dir*2);g.rotation.y=dir<0?Math.PI:0;cars.push({g,dir,v:0,top:rnd(7,11),lane})}
/* pedestrians */
const peds=[];
for(let i=0;i<22;i++){const g=new THREE.Group();S.add(g);M(B(.6,1,.4),pick([0x8e44ad,0x16a085,0xd35400,0x2c3e50,0xc0392b]),0,1.2,0,g);M(new THREE.SphereGeometry(.28,8,6),pick([0xf1c27d,0xc68642,0x8d5524]),0,2,0,g);
M(B(.45,.7,.3),0x333344,0,.35,0,g);g.position.set(rnd(-42,42),0,pick([-6,6,-23.6,23.6])+rnd(-.7,.7));peds.push({g,v:pick([-1,1])*rnd(1,2.2),t:rnd(0,9)})}
/* weather */
const W=['clear','clear','clear','rain','fog'];let weather='clear',wt=60;
const dg=new THREE.BufferGeometry(),dp=new Float32Array(3600);for(let i=0;i<3600;i+=3){dp[i]=rnd(-30,30);dp[i+1]=rnd(0,25);dp[i+2]=rnd(-30,30)}
dg.setAttribute('position',new THREE.BufferAttribute(dp,3));const rain=new THREE.Points(dg,new THREE.PointsMaterial({color:0xaaccff,size:.12}));rain.visible=false;S.add(rain);
function setWeather(k){weather=k;rain.visible=k=='rain';S.fog.near=k=='fog'?8:k=='rain'?25:45;S.fog.far=k=='fog'?45:k=='rain'?85:150;toast('Weather: '+k)}
/* audio (synthesised, no asset files) */
let ac,amb2,mute=false,step=0;
function noise(freq,vol,loop){const b=ac.createBuffer(1,ac.sampleRate,ac.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=b;s.loop=loop;f.type='lowpass';f.frequency.value=freq;g.gain.value=vol;s.connect(f).connect(g).connect(ac.destination);s.start();if(!loop)s.stop(ac.currentTime+.05);return g}
$('start').addEventListener('click',()=>{ac=new AudioContext();amb2=noise(350,.05,true)});
addEventListener('keydown',e=>{if(e.code=='KeyM'&&ac&&document.activeElement.tagName!='INPUT'){mute=!mute;mute?ac.suspend():ac.resume()}});
/* loop */
let last=performance.now();
(function run(now){requestAnimationFrame(run);const dt=Math.max(0,Math.min(.05,(now-last)/1000));last=now;if(paused||!started)return;
clock=(clock+dt)%20;red=clock>13;lamp.material.color.set(red?0xdd2222:0x22cc55);
for(const c of cars){const p=c.g.position,ahead=o=>Math.abs(o.z-p.z)<1.6&&(o.x-p.x)*c.dir>0&&(o.x-p.x)*c.dir<5.5;
const stop=(red&&c.lane==0&&(-12-p.x)*c.dir>2.5&&(-12-p.x)*c.dir<6)||ahead(P.position)||cars.some(o=>o!=c&&ahead(o.g.position));
c.v=stop?0:Math.min(c.top,c.v+dt*6);p.x+=c.v*c.dir*dt;if(Math.abs(p.x)>74)p.x=-74*c.dir}
for(const q of peds){const p=q.g.position;p.x+=q.v*dt*(weather=='rain'?1.6:1);if(Math.abs(p.x)>43)q.v*=-1;q.g.rotation.y=q.v>0?1.57:-1.57;q.t+=dt*9;p.y=Math.abs(Math.sin(q.t))*.08}
if((wt-=dt)<0){wt=rnd(90,200);setWeather(pick(W))}
if(rain.visible){rain.position.set(P.position.x,0,P.position.z);for(let i=1;i<3600;i+=3){dp[i]-=30*dt;if(dp[i]<0)dp[i]+=25}dg.attributes.position.needsUpdate=true}
if(amb2){amb2.gain.value=weather=='rain'?.18:.05;if(walk&&(step-=dt)<0){step=.3;noise(900,.15,false)}}
})(last);
})();
