/* Walk-in ground floors for job sites, opening camera sweep, wealth perks. */
(()=>{
const rooms=[];
for(const[k,cx,cz,color]of[['warehouse',12,40,0x8a8f98],['office',-4,-40,0xc9b99a],['teller',-36,-40,0x6d8199],['broker',-20,-40,0x8a9a7b],['delivery',-4,40,0xa7a3b5]]){
 const tower=S.children.find(m=>m.isMesh&&m.position.x==cx&&m.position.z==cz&&m.geometry.parameters?.width==11);if(!tower)continue;
 const i=walls.findIndex(w=>w.x==cx&&w.z==cz);if(i>=0)walls.splice(i,1);
 tower.position.y+=3.3;                               /* upper floors stay on the skyline */
 const f=cz<0?1:-1,r={cx,cz,tower,walls:[]};rooms.push(r);
 const wall=(x,z,w,d)=>{r.walls.push(M(B(w,3.3,d),color,x,1.65,z));walls.push({x,z,w,d})};
 wall(cx,cz-f*4.5,11,.3);wall(cx-5.5,cz,.3,9);wall(cx+5.5,cz,.3,9);wall(cx-3.55,cz+f*4.5,3.9,.3);wall(cx+3.55,cz+f*4.5,3.9,.3);
 M(B(11,.06,9),0xd9d4c7,cx,.07,cz).castShadow=false;
 for(const dx of[-3,0,3]){M(B(2,k=='warehouse'?2:1,.9),k=='warehouse'?0xb0854f:0x6b4b32,cx+dx,k=='warehouse'?1:.5,cz-f*3.6);walls.push({x:cx+dx,z:cz-f*3.6,w:2,d:.9})}
 const J=JOBS[k],s=ST.find(s=>s.x==J.x&&s.z==J.z);if(s){S.children.filter(m=>m.geometry?.type=='CylinderGeometry'&&m.position.x==s.x&&m.position.z==s.z).forEach(m=>m.position.set(cx,.12,cz+f*1.5));s.x=cx;s.z=cz+f*1.5}}
let sweep=null;$('start').addEventListener('click',()=>{if(G.t<600)sweep=performance.now()});
const draw=R.render.bind(R);let nested=false;R.render=(s,c)=>{if(nested||s!==S)return draw(s,c);nested=true;
 for(const r of rooms){const inside=Math.abs(P.position.x-r.cx)<5.5&&Math.abs(P.position.z-r.cz)<5.3;r.tower.visible=!inside;for(const m of r.walls){m.scale.y=inside?.4:1;m.position.y=inside?.66:1.65}}
 const t=sweep?(performance.now()-sweep)/6000:1;if(t<1){const e=1-(1-t)**3,a=(1-e)*2.5;c.position.lerp(new THREE.Vector3(P.position.x+Math.sin(a)*45,32,P.position.z+Math.cos(a)*45),1-e);c.lookAt(P.position.x,1.5,P.position.z)}
 draw(s,c);nested=false};
/* perks by wealth */
const ride=bus;window.bus=n=>{const c=G.cash;ride(n);if(nw()>=250000&&G.cash<c){G.cash=c;toast('Tycoon perk: free ride')}};
setInterval(()=>{if(started&&!paused&&nw()>=50000&&G.life){G.life.mood=Math.min(100,G.life.mood+1);if(Math.random()<.08)toast(['A passer-by recognises you','The maître d’ waves you over','A reporter asks for a comment'][Math.random()*3|0])}},15000);
})();
