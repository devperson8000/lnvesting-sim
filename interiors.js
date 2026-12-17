/* Walk-in interiors for the supermarket and your apartment. */
(()=>{
const rooms=[];
function room(cx,cz,w,d,color,floor,f=1){
 /* remove the old solid block and its collision box */
 S.children.filter(m=>m.isMesh&&m.geometry.type=='BoxGeometry'&&m.position.x==cx&&m.position.z==cz).forEach(m=>S.remove(m));
 const i=walls.findIndex(o=>o.x==cx&&o.z==cz);if(i>=0)walls.splice(i,1);
 const r={cx,cz,w,d,walls:[]};rooms.push(r);
 const wall=(x,z,ww,dd)=>{r.walls.push(M(B(ww,3.2,dd),color,x,1.6,z));walls.push({x,z,w:ww,d:dd})};
 wall(cx,cz-f*d/2,w,.3);wall(cx-w/2,cz,.3,d);wall(cx+w/2,cz,.3,d);
 const side=(w-3.2)/2;wall(cx-1.6-side/2,cz+f*d/2,side,.3);wall(cx+1.6+side/2,cz+f*d/2,side,.3);
 M(B(w,.06,d),floor,cx,.07,cz).castShadow=false;
 r.roof=M(B(w+.4,.3,d+.4),color,cx,3.35,cz);
}
const solid=(x,z,w,d,h,c)=>{M(B(w,h,d),c,x,h/2,z);walls.push({x,z,w,d})};
room(20,-16,14,8,0x4c9a5a,0xd9d4c7);
room(-30,-16,12,8,0xe8c872,0x9b6b43);
/* supermarket: shelving with stock, checkout, stockroom pallet */
for(const x of[18,22]){solid(x,-17,1,2.6,1.5,0x8a8f98);for(let z=-18;z<-15.6;z+=.6)M(B(1.1,.35,.4),[0xc4473b,0xffc23f,0x3b6fb0][(z*5&3)%3],x,1.7,z)}
solid(24.5,-13.2,2.4,.8,1,0x6b4b32);M(B(.6,.4,.5),0x222222,24.5,1.2,-13.2);
M(B(1.6,.25,1.4),0xc89b5e,14.5,.2,-18.8);M(B(1.1,.8,1),0xb0854f,14.5,.75,-18.8);
/* apartment: bed, fridge, table, desk */
solid(-34.4,-18,2,3.2,.6,0x5b6fa8);M(B(1.6,.25,.7),0xffffff,-34.4,.75,-19.1);
solid(-25,-19,1.2,1,2,0xe8edf0);solid(-26,-14.5,1.8,1.2,.9,0x7a5230);solid(-29,-19.3,2.4,.8,1,0x55413a);M(B(.9,.6,.1),0x111111,-29,1.35,-19.4);
/* burger barn kitchen: door faces the street */
room(20,16,14,8,0xc4473b,0xe6e0d2,-1);
for(const x of[18,22]){solid(x,17,1,2.6,1,0xb8bcc2);M(B(.9,.08,2.2),0x222222,x,1.05,17)}
solid(24.5,13.2,2.4,.8,1,0x6b4b32);solid(14.5,19,1.6,1,2.2,0xe8edf0);solid(25.5,19.2,2,.9,1,0x444850);
/* move interaction spots and their floor markers indoors */
function move(i,x,z){const s=ST[i];S.children.filter(m=>m.isMesh&&m.geometry.type=='CylinderGeometry'&&m.position.x==s.x&&m.position.z==s.z).forEach(m=>m.position.set(x,.12,z));s.x=x;s.z=z}
move(0,-32,-17);move(1,15.5,-14.5);move(3,24.5,-15.5);move(4,24.5,15.5);
Object.assign(JOBS.market,{pu:[15,-17.6],dr:[25.5,-17.8]});
Object.assign(JOBS.burger,{pu:[15,17.6],dr:[25.5,17.6]});
/* cut away roof and lower walls while you are inside */
(function run(){requestAnimationFrame(run);for(const r of rooms){const inside=Math.abs(P.position.x-r.cx)<r.w/2&&Math.abs(P.position.z-r.cz)<r.d/2+1;
 r.roof.visible=!inside;for(const m of r.walls){m.scale.y=inside?.4:1;m.position.y=inside?.64:1.6}}})();
})();
