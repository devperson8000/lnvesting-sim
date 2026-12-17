/* Stages 6 and 7: rivals, titles, winning, transport, mentor, settings, save export/import. */
(()=>{
const E=()=>G.end||(G.end={rivals:[['Vera Kane',2500000],['Otto Brandt',900000],['Mina Sato',250000],['Luis Ferro',60000],['Dee Walsh',12000],['Sam Pike',2000]],top:0,won:0,ride:0});
G.v=2;
const RIDES=[['On foot',1,0,0],['Bicycle',1.4,150,0],['Used car',2.2,3000,35]];
const rank=()=>1+E().rivals.filter(r=>r[1]>nw()).length;
const hint=()=>!G.job?'Get hired: the warehouse and delivery take anyone.':nw()<500?'Work shifts, eat, and keep $200 back for Monday.':G.stats.finance<1?'Buy a few shares to build finance skill.':!G.co?'Save for a company. It needs $2,000 and a clean record.':!G.co.listed?'Get a profitable quarter, then IPO.':'Grow sites and overtake the rich list.';
const tick=minute;minute=()=>{tick();const e=E();if(G.t%1440)return;
 for(const r of e.rivals)r[1]*=1+.0006+(Math.random()-.5)*.02;
 if(Math.floor(G.t/1440)%7==0&&RIDES[e.ride][3]){if(G.cash>=RIDES[e.ride][3])G.cash-=RIDES[e.ride][3];else{e.ride=0;toast('Car repossessed: running costs unpaid')}}
 e.top=rank()==1?e.top+1:0;if(e.top>=7&&!e.won){e.won=1;msg('You run this city','Richest for a full week, on day '+Math.floor(G.t/1440)+'. You can keep playing.')}
 else if(Math.floor(G.t/1440)%3==0)toast('Mentor: '+hint())};
/* a simple vehicle model follows the player */
const car=new THREE.Group();M(B(2,.6,1.2),0xc4473b,0,.6,0,car);for(const x of[-.7,.7])for(const z of[-.65,.65])M(B(.45,.45,.2),0x111111,x,.3,z,car);P.add(car);car.rotation.y=Math.PI/2;
(function loop(){requestAnimationFrame(loop);const r=E().ride,inside=walls.length&&[[20,-16],[-30,-16],[20,16]].some(([x,z])=>Math.abs(P.position.x-x)<7&&Math.abs(P.position.z-z)<4);window.SPEED=inside?1:RIDES[r][1];car.visible=r==2&&!inside;car.scale.set(1,1,1)})();
window.endAct=(a,v)=>{const e=E();
 if(a=='ride'){const[,,cost]=RIDES[v];if(G.cash<cost)return toast('Not enough cash');G.cash-=cost;e.ride=v}
 if(a=='speed')G.speed=v;if(a=='text')$('phone').style.zoom=v;
 if(a=='export'){const u=document.createElement('a');u.href=URL.createObjectURL(new Blob([JSON.stringify(G)],{type:'application/json'}));u.download='broke-to-boardroom-save.json';u.click()}
 if(a=='new')return msg('Start a new life?','This erases your current save.','Erase and restart',()=>{G=fresh();save();location.reload()});
 renderPhone()};
window.importSave=f=>f&&f.text().then(t=>{const d=JSON.parse(t);if(!d.stocks||!d.stats||typeof d.t!='number')throw 0;G=d;save();location.reload()}).catch(()=>toast('That is not a valid save file'));
addEventListener('keydown',e=>{if(e.code=='KeyP'&&started&&document.activeElement.tagName!='INPUT'){if($('msg').style.display!='block')msg('Paused','Press Resume to carry on.','Resume')}});
const view=renderPhone;renderPhone=()=>{view();const e=E(),p=$('phone'),b=(t,a,v)=>'<button class="a" onclick="endAct(\''+a+'\','+v+')">'+t+'</button> ';
 if(tab=='goals')p.insertAdjacentHTML('beforeend','<h3>Rich list</h3>You are number '+rank()+'<br>'+[...e.rivals,['You',nw()]].sort((a,c)=>c[1]-a[1]).map(r=>r[0]+': '+f$(r[1])).join('<br>')+'<p>'+hint()+'</p><h4>Transport: '+RIDES[e.ride][0]+'</h4>'+b('Walk','ride',0)+b('Bike $150','ride',1)+b('Car $3,000 + $35/week','ride',2));
 if(tab=='menu')p.insertAdjacentHTML('beforeend','<h3>Settings</h3>Clock '+[.5,1,2,4].map(v=>b(v+'x','speed',v)).join('')+'<br>Phone size '+b('Normal','text',1)+b('Large','text',1.25)+'<br>'+b('Export save','export')+b('New life','new')+'<br>Import <input type="file" accept=".json" style="width:100%" onchange="importSave(this.files[0])"><br>P pauses, M mutes.')};
})();
