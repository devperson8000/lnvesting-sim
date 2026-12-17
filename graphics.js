/* PBR-style materials, bloom, colour grade, automatic quality. */
(()=>{
const std=m=>m.isMeshLambertMaterial?new THREE.MeshStandardMaterial({color:m.color,map:m.map,emissive:m.emissive,transparent:m.transparent,opacity:m.opacity,roughness:.82,metalness:.04}):m;
S.traverse(o=>{if(o.isMesh)o.material=Array.isArray(o.material)?o.material.map(std):std(o.material)});
R.domElement.style.filter='saturate(1.12) contrast(1.05)';
if(!THREE.UnrealBloomPass)return;
const draw=R.render.bind(R),comp=new THREE.EffectComposer(R),size=new THREE.Vector2(innerWidth,innerHeight);
comp.addPass(new THREE.RenderPass(S,C));comp.addPass(new THREE.UnrealBloomPass(size,.35,.4,.88));
let busy=false,on=true,frames=0,since=performance.now();
R.render=(s,c)=>{if(busy||!on)return draw(s,c);busy=true;comp.render();busy=false;
 frames++;const t=performance.now();if(t-since>4000){if(frames/(t-since)*1000<40&&!document.hidden){on=false;toast('Effects lowered for smoother play')}frames=0;since=t}};
addEventListener('resize',()=>comp.setSize(innerWidth,innerHeight));
})();
