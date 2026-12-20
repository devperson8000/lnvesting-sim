/* Suburb houses, luxury villas and an industrial yard in free lots; VIP event; radio stations. */
(()=>{
const free=(x,z,r)=>!walls.some(w=>Math.abs(x-w.x)<w.w/2+r&&Math.abs(z-w.z)<w.d/2+r)&&!ST.some(s=>Math.hypot(s.x-x,s.z-z)<r+2);
function house(x,z,w,d,h,wall,roof,front){M(B(w,h,d),wall,x,h/2,z);const r=M(new THREE.ConeGeometry(Math.max(w,d)*.78,h*.55,4),roof,x,h+h*.27,z);r.rotation.y=Math.PI/4;
 M(B(1,1.8,.1),0x3a2a20,x,.9,z+front*(d/2+.05));walls.push({x,z,w,d})}
let n=0;const used=new Set();
const spots=[];for(const z of[50,-50])for(let x=-44;x<=44;x+=11)spots.push([x,z]);
for(const[x,z]of spots){if(!free(x,z,4.5))continue;n++;const fr=z>0?-1:1;
 if(x<-8)house(x,z,6,5,3.2,[0xe8dcc8,0xc9d6c0,0xd8c3b0][n%3],[0x8a3b2d,0x5b4636][n%2],fr);
 else if(x>8)house(x,z,8,6,5,0xf2efe8,0x3d4752,fr);
 else{for(let i=-1;i<=1;i++){M(B(3,2.2,5),[0x8a8f98,0xc4473b,0x3b6fb0][(i+n+3)%3],x+i*3.2,1.1,z);walls.push({x:x+i*3.2,z,w:3,d:5})}}}
label('SUBURB HOMES',-30,7,50);label('LUXURY HILLS',30,9,50);label('FREIGHT YARD',0,5,50);POI.push([-30,50,'SUBURB HOMES'],[30,50,'LUXURY HILLS'],[0,50,'FREIGHT YARD']);
/* VIP event: stand by the door until the visitor has been served */
const W=window,oldChoose=W.chooseVip;
/* radio stations in the car */
const ST_RADIO=['City FM news','Night Jazz','Morning Pop','Classic Hits'];let stn=0;
W.radioNext=()=>{stn=(stn+1)%ST_RADIO.length;toast('📻 '+ST_RADIO[stn])};
addEventListener('keydown',e=>{if(e.code=='KeyR'&&G.end?.ride==2)radioNext()});
const view=renderPhone;renderPhone=()=>{view();if(tab=='goals'&&G.end?.ride==2)$('phone').insertAdjacentHTML('beforeend','<div class="card">Radio: '+ST_RADIO[stn]+' (press R in the car)</div>')};
})();
