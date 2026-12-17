/* Bus timetable, car radio, frame-rate readout. */
(()=>{
const ride=bus;window.bus=n=>{if(G.jail||G.cash<3||hr()<6||hr()>=23)return ride(n);const wait=(30-G.t%30)%30;for(let i=0;i<wait;i++)minute();ride(n);toast('Waited '+wait+' min, arrived: '+n)};
setInterval(()=>{if(started&&!paused&&G.end?.ride==2){const news=G.mk?.news||[];toast('📻 '+(news[Math.random()*news.length|0]||'City FM: quiet day on the markets'))}},45000);
const box=document.createElement('div');box.className='box';box.style.cssText='position:fixed;right:10px;top:70px;display:none;font-size:12px';document.body.insertBefore(box,$('start'));
let frames=0,since=performance.now();(function loop(now){requestAnimationFrame(loop);frames++;if(now-since>1000){box.textContent=Math.round(frames*1000/(now-since))+' fps';frames=0;since=now}})(since);
window.fpsToggle=()=>{box.style.display=box.style.display=='none'?'block':'none'};
const view=renderPhone;renderPhone=()=>{view();const p=$('phone');if(tab=='menu')p.insertAdjacentHTML('beforeend','<button class="a" onclick="fpsToggle()">Show or hide frame rate</button>');if(tab=='map')p.insertAdjacentHTML('beforeend','<div>Buses leave on the hour and half hour.</div>')};
})();
