/* Accessibility and performance settings, kept separately from the save. */
(()=>{
let o={keys:{},cb:false,calm:false,low:false};try{o={...o,...JSON.parse(localStorage.getItem('b2b-options'))}}catch(e){}
const keep=()=>{try{localStorage.setItem('b2b-options',JSON.stringify(o))}catch(e){}};
const NAMES={KeyW:'Forward',KeyS:'Back',KeyA:'Left',KeyD:'Right',ShiftLeft:'Run'};let waiting=null;
const style=document.createElement('style');document.head.appendChild(style);
function apply(){style.textContent=(o.cb?'.up,#hud b{color:#69b7ff!important}.dn{color:#ffa53d!important}':'')+(o.calm?'*{transition:none!important;animation:none!important}':'');
 window.LOW=o.low||o.calm;R.shadowMap.autoUpdate=true;R.setPixelRatio(o.low?.75:Math.min(devicePixelRatio,1.5));R.setSize(innerWidth,innerHeight);
 S.traverse(m=>{if(m.isPoints)m.material.visible=!o.calm;if(m.isLight&&m.shadow)m.castShadow=!o.low})}
/* rebinding: a custom key drives the original action, and the replaced key stops doing it */
function remap(e,down){const hit=Object.keys(o.keys).find(a=>o.keys[a]==e.code);if(o.keys[e.code]&&o.keys[e.code]!=e.code)K[e.code]=0;if(hit)K[hit]=down}
addEventListener('keydown',e=>{if(waiting){e.preventDefault();if(!['Tab','Escape','KeyE','KeyP','KeyM'].includes(e.code)){o.keys[waiting]=e.code;keep()}waiting=null;renderPhone();return}remap(e,1)});
addEventListener('keyup',e=>remap(e,0));
window.optAct=(a,v)=>{if(a=='bind'){waiting=v;toast('Press a key for '+NAMES[v])}else if(a=='reset'){o.keys={};keep();renderPhone()}else{o[a]=!o[a];keep();apply();renderPhone()}};
const view=renderPhone;renderPhone=()=>{view();if(tab!='menu')return;const b=(t,a,v)=>'<button class="a" onclick="optAct(\''+a+'\''+(v?",'"+v+"'":'')+')">'+t+'</button> ';
 $('phone').insertAdjacentHTML('beforeend','<h3>Accessibility and speed</h3>'+b('Colorblind colors: '+(o.cb?'on':'off'),'cb')+b('Reduced motion: '+(o.calm?'on':'off'),'calm')+b('Low graphics: '+(o.low?'on':'off'),'low')+'<h4>Movement keys</h4>'+Object.entries(NAMES).map(([k,n])=>b(n+': '+(o.keys[k]||k).replace('Key',''),'bind',k)).join('')+b('Reset keys','reset'))};
apply();
})();
