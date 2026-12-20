/* Visual variety: rooftop details, setbacks, awnings, street furniture, a construction site. */
(()=>{
const pick=a=>a[Math.random()*a.length|0],rnd=(a,b)=>a+Math.random()*(b-a);
/* every tall block gets its own roof details */
for(const m of S.children.filter(o=>o.isMesh&&o.geometry.type=='BoxGeometry'&&o.geometry.parameters.height>=6&&o.geometry.parameters.width>=10&&o.position.y>=3)){
 const{width:w,height:h,depth:d}=m.geometry.parameters,x=m.position.x,z=m.position.z,top=m.position.y+h/2,r=Math.random();
 if(r<.35){M(B(w*.6,2.2,d*.6),0x6b6f78,x,top+1.1,z)}                    /* stepped setback */
 else if(r<.7){M(B(2,1.2,1.6),0x9aa0a8,x-w*.25,top+.6,z+d*.15);M(B(1.4,1,1.4),0x9aa0a8,x+w*.2,top+.5,z-d*.2)} /* roof units */
 else{M(new THREE.CylinderGeometry(1.1,1.1,1.8,10),0x7a5a40,x+w*.2,top+1.4,z);for(const a of[-.8,.8])M(B(.1,.8,.1),0x444444,x+w*.2+a,top+.4,z)} /* water tank */
 if(Math.random()<.4)M(B(.12,5,.12),0xcccccc,x-w*.3,top+2.5,z-d*.3)}      /* antenna */
/* shop awnings on named ground-floor buildings */
for(const[x,z]of POI.filter(p=>Math.abs(p[1])==40).map(p=>[p[0],p[1]])){const f=z<0?1:-1;M(B(5,.2,1.4),pick([0xc4473b,0x3b6fb0,0x3d8a5a]),x,3.1,z+f*5.2).rotation.x=f*.25}
/* street furniture along the main sidewalks */
for(let x=-42;x<=42;x+=14){for(const z of[-6.6,6.6]){if(Math.abs(x-20)<4||Math.abs(x+30)<4||Math.abs(x)<3)continue;
 if(Math.random()<.5){M(B(1.6,.12,.5),0x7a5230,x,.5,z);M(B(1.6,.5,.1),0x7a5230,x,.8,z+(z<0?-.2:.2))}else M(new THREE.CylinderGeometry(.3,.3,.9,8),0x3a3f45,x,.45,z)}
 M(new THREE.CylinderGeometry(.12,.14,.6,8),0xc4473b,x+3,.3,-6.6)}                       /* hydrants */
/* construction site at the builder's job */
const sx=-40,sz=14,mat=0xd9a441;
for(const x of[-44,-36]){for(const y of[0,2.4,4.8])M(B(5,.12,.12),mat,x+4,y+.1,sz-7);for(const p of[-2.5,2.5])M(B(.12,5,.12),mat,x+4+p,2.5,sz-7)}
M(B(.12,9,.12),0xe8b330,-48,4.5,sz+6);M(B(9,.2,.2),0xe8b330,-44,9,sz+6);M(B(.2,.2,.2),0x333333,-40,8.8,sz+6);
const cont=M(B(6,2.5,2.4),0x3b6fb0,sx,1.25,sz+7);walls.push({x:sx,z:sz+7,w:6,d:2.4});
for(const[x,z]of[[-33,sz+4],[-46,sz+3]]){M(B(2.4,1,1.4),0x9b8467,x,.5,z);M(B(2.4,.5,1.4),0x8a8f98,x,1.25,z)}
for(let i=0;i<8;i++)M(B(.4,.3,.4),0xff7a2a,sx-6+i*1.7,.15,sz-5);                               /* traffic cones */
})();
