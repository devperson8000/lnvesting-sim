/* ===== 3D ===== */
const R=new THREE.WebGLRenderer({antialias:true});R.setSize(innerWidth,innerHeight);R.shadowMap.enabled=true;document.body.appendChild(R.domElement);
const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(60,innerWidth/innerHeight,.1,300),amb=new THREE.HemisphereLight(0xffffff,0x6a8a5a,.8),sun=new THREE.DirectionalLight(0xffffff,.8);
sun.castShadow=true;const sc=sun.shadow.camera;sc.left=sc.bottom=-35;sc.right=sc.top=35;sc.far=160;S.add(amb,sun,sun.target);S.fog=new THREE.Fog(0x9fd3ff,45,120);
const M=(g,c,x,y,z,p)=>{const m=new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:c}));m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;(p||S).add(m);return m},B=(w,h,d)=>new THREE.BoxGeometry(w,h,d);
const gr=M(new THREE.PlaneGeometry(240,240),0x7fb069,0,0,0);gr.rotation.x=-Math.PI/2;const rd=M(new THREE.PlaneGeometry(240,9),0x3d3d42,0,.03,0);rd.rotation.x=-Math.PI/2;
for(let x=-110;x<110;x+=6)M(B(2.5,.02,.3),0xf2f2f2,x,.05,0);
const walls=[],POI=[];
function label(t,x,y,z){const c=document.createElement('canvas');c.width=512;c.height=128;const g=c.getContext('2d');g.fillStyle='rgba(0,0,0,.6)';g.fillRect(0,0,512,128);g.fillStyle='#fff';g.font='bold 56px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,256,64);const s=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(c)}));s.position.set(x,y,z);s.scale.set(8,2,1);S.add(s)}
function bld(x,z,w,d,h,c,n){M(B(w,h,d),c,x,h/2,z);walls.push({x,z,w,d});label(n,x,h+2,z);POI.push([x,z,n])}
bld(0,-18,16,9,14,0x3b6fb0,'EXCHANGE');bld(20,-16,14,8,6,0x4c9a5a,'SUPERMARKET');bld(20,16,14,8,6,0xc4473b,'BURGER BARN');bld(-30,-16,12,8,8,0xe8c872,'YOUR APARTMENT');
const P=new THREE.Group();S.add(P);P.position.set(-30,0,-7);
M(B(.8,1.1,.5),0x2b6cb0,0,1.35,0,P);M(new THREE.SphereGeometry(.33,12,10),0xf1c27d,0,2.15,0,P);
const limb=(x,y,h,c)=>{const g=new THREE.Group();g.position.set(x,y,0);P.add(g);M(B(.28,h,.3),c,0,-h/2,0,g);return g},lL=limb(-.2,.85,.85,0x333344),lR=limb(.2,.85,.85,0x333344),aL=limb(-.55,1.85,.9,0xf1c27d),aR=limb(.55,1.85,.9,0xf1c27d);
const pack=M(B(.6,.45,.5),0xc89b5e,0,1.4,-.4,P);pack.visible=false;
const beacon=M(new THREE.CylinderGeometry(1.4,1.4,30,16),0xffd23f,0,15,0);beacon.material.transparent=true;beacon.material.opacity=.3;beacon.castShadow=false;beacon.visible=false;
