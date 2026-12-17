/* Phone map: categories, opening hours, job openings and street routes. */
(()=>{
const INFO={SUPERMARKET:['shop',7,22,'market'],'BURGER BARN':['food',7,21,'burger'],'YOUR APARTMENT':['home',0,24],EXCHANGE:['money',9,17],BANK:['money',9,16],BROKERAGE:['money',9,17],OFFICES:['work',8,18],LIBRARY:['service',9,19],CLINIC:['service',0,24],GYM:['service',6,22],BARBER:['service',9,18],DINER:['food',6,23],ELECTRONICS:['shop',9,19],FLATS:['home',0,24]};
const COL={shop:'#5ad17a',food:'#ff7a5c',home:'#ffd23f',money:'#5ab0ff',work:'#c79bff',service:'#ffffff'};
/* opening hours apply to the shop counters */
for(const [i,a,z] of[[1,7,22],[2,9,19]]){const go=ST[i].go;ST[i].go=()=>hr()>=a&&hr()<z?go():toast('Closed. Open '+a+':00 to '+z+':00')}
let way=null;const X=x=>175+x*2.4,street=z=>Math.abs(z)<24?0:Math.sign(z)*28;
function route(){const a=P.position,[x,z]=way,s=street(a.z),t=street(z),pts=[[a.x,a.z],[a.x,s]];
 if(s!=t){const c=Math.abs(a.x-48)+Math.abs(x-48)<Math.abs(a.x+48)+Math.abs(x+48)?48:-48;pts.push([c,s],[c,t])}
 pts.push([x,t],[x,z]);return pts}
function draw(){const c=$('map2');if(!c||$('phone').style.display=='none')return;const g=c.getContext('2d');g.clearRect(0,0,350,350);g.fillStyle='#555';
 for(const z of[-28,0,28])g.fillRect(0,X(z)-8,350,16);for(const x of[-48,48])g.fillRect(X(x)-8,0,16,350);
 g.font='9px sans-serif';g.textAlign='center';for(const [x,z,n] of POI){g.fillStyle=COL[(INFO[n]||['service'])[0]];g.fillRect(X(x)-4,X(z)-4,8,8);g.fillText(n,X(x),X(z)-7)}
 if(way){const p=route();g.strokeStyle='#ffd23f';g.lineWidth=2;g.beginPath();let len=0;p.forEach((q,i)=>{i?g.lineTo(X(q[0]),X(q[1])):g.moveTo(X(q[0]),X(q[1]));if(i)len+=Math.hypot(q[0]-p[i-1][0],q[1]-p[i-1][1])});g.stroke();
  const [,,n]=way,[cat,a,z,job]=INFO[n]||['service',0,24],open=hr()>=a&&hr()<z&&!(cat=='money'&&dow()>4);
  $('wp').innerHTML='<b>'+n+'</b> ('+cat+')<br>'+(a==0&&z==24?'Always open':a+':00 to '+z+':00, '+(open?'open now':'closed'))+'<br>'+Math.round(len)+' m, about '+Math.ceil(len/8)+' s on foot'+Object.values(JOBS).filter(j=>Math.hypot(j.x-way[0],j.z-way[1])<10).map(j=>'<br>Hiring: '+j.name+', '+f$(j.wage)+' a shift').join('')}
 g.fillStyle='#4af';g.beginPath();g.arc(X(P.position.x),X(P.position.z),5,0,7);g.fill()}
const base=renderPhone;
renderPhone=()=>{base();const c=$('mp');if(!c)return;c.id='map2';c.height=350;c.style.width='100%';
 c.onclick=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)*350/r.width,y=(e.clientY-r.top)*350/r.height,d=p=>Math.hypot(X(p[0])-x,X(p[1])-y);way=POI.reduce((a,b)=>d(b)<d(a)?b:a);draw()};
 c.insertAdjacentHTML('afterend','<div id="wp">Tap a place for hours, jobs and a route.</div>');draw()};
setInterval(draw,250);
})();
