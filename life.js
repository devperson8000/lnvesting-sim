/* Stage 2: needs, housing, banking, credit, income tax, bills, events. */
const HOMES=[{n:'Shelter cot',rent:20,util:0,rest:.6,look:-.5,score:0},{n:'Studio',rent:90,util:12,rest:1,look:0,score:0},{n:'1-bed flat',rent:150,util:20,rest:1.15,look:.2,score:600},{n:'Apartment',rent:260,util:35,rest:1.3,look:.4,score:660},{n:'House',rent:520,util:70,rest:1.45,look:.7,score:700},{n:'Luxury home',rent:1200,util:150,rest:1.6,look:1,score:750}];
const lifeDefaults=()=>({v:1,home:1,health:90,mood:70,clean:80,savings:0,loan:0,score:620,late:0,missed:0,wages:0,log:[]});
/* bracketed weekly income tax; 15% is already withheld at each shift */
const incomeTax=w=>[[200,.10],[600,.18],[2000,.28],[Infinity,.37]].reduce((a,[top,r])=>{const part=Math.max(0,Math.min(w,top)-a.low);return{t:a.t+part*r,low:top}},{t:0,low:0}).t;
/* one week of money; rnd is injected so it can be tested */
function settle(G,rnd){const L=G.life,h=HOMES[L.home],say=s=>{L.log.unshift(s);L.log=L.log.slice(0,8)};
 L.savings*=1.001;
 const bill=h.rent+h.util+8;
 if(G.cash>=bill){G.cash-=bill;L.late=0;L.score=Math.min(850,L.score+4);say('Paid rent, utilities and phone: $'+bill)}
 else{L.late++;L.score=Math.max(300,L.score-35);say('Landlord: rent of $'+bill+' is unpaid (warning '+L.late+' of 3)');if(L.late>=3){L.home=0;L.late=0;say('Evicted. You are on a shelter cot.')}}
 if(L.loan>0){L.loan*=1.004;const due=Math.min(L.loan,Math.max(20,L.loan*.08));
  if(G.cash>=due){G.cash-=due;L.loan-=due;L.missed=0;L.score=Math.min(850,L.score+3);if(L.loan<.01)L.loan=0}
  else{L.missed++;L.score=Math.max(300,L.score-45);say('Loan payment missed');if(L.missed>=4){const s=Math.min(L.savings,L.loan);L.savings-=s;L.loan-=s;L.missed=0;say('Collections took $'+s.toFixed(2)+' from savings')}}}
 const adj=L.wages*.15-incomeTax(L.wages);G.cash=Math.max(0,G.cash+adj);if(L.wages)say('Tax return: '+(adj>=0?'refund $':'owed $')+Math.abs(adj).toFixed(2));L.wages=0;
 if(rnd()<.3){const[n,c]=[['Dentist visit',45],['Broken phone screen',60],['Jaywalking fine',30],['Found cash in a jacket',-20]][rnd()*4|0];G.cash=Math.max(0,G.cash-c);say(n+': '+(c<0?'+$':'-$')+Math.abs(c))}}
if(typeof module!='undefined')module.exports={settle,incomeTax,lifeDefaults};
else(()=>{
 const clamp=v=>Math.max(0,Math.min(100,v)),ensure=()=>G.life||(G.life=lifeDefaults());ensure();
 const tickBase=minute;minute=()=>{tickBase();const L=ensure();
  L.clean=clamp(L.clean-.02);L.mood=clamp(L.mood-(G.hu<20||G.en<20||L.clean<30?.03:.004));L.health=clamp(L.health+(G.hu<10||G.en<10?-.03:.003));
  if(L.health<=0){G.cash=Math.max(0,G.cash-150);L.health=50;toast('You collapsed. Hospital bill: up to $150')}
  if(G.t%1440==0){if(L.health<50&&Math.random()<.3){G.en=Math.min(G.en,40);L.mood=clamp(L.mood-15);toast('You woke up sick. Visit the clinic.')}if(dow()==0){settle(G,Math.random);toast(L.log[0])}}};
 /* shifts: condition changes pay, wages are recorded for tax */
 const shift=endShift;endShift=()=>{const before=G.cash;shift();const L=ensure(),gross=(G.cash-before)/.85,
  f=.7+(L.health+L.mood+L.clean)/1000+HOMES[L.home].look*.03,extra=gross*(f-1)*.85;G.cash+=extra;L.wages+=gross*f;L.mood=clamp(L.mood-6);L.clean=clamp(L.clean-12);
  L.log.unshift('Shift condition bonus: '+(extra<0?'-':'+')+'$'+Math.abs(extra).toFixed(2))};
 const apply=jobGo;jobGo=k=>{if(G.job!=k&&ensure().clean<35)return msg('Interview: rejected','You need a shower before anyone will hire you.');apply(k)};
 const sleep=ST[0].go;ST[0].go=()=>{const t=G.t;sleep();if(G.t>t){const L=ensure(),r=HOMES[L.home].rest;G.en=Math.min(100,G.en*r);L.mood=clamp(L.mood+10*r)}};
 function spot(x,z,t,cost,fn){const go=()=>{if(G.cash<cost)return toast('Not enough cash');G.cash-=cost;fn(ensure());toast('Done')};ST.push({x,z,t:t+' ($'+cost+')',go});M(new THREE.CylinderGeometry(1,1,.1,20),0xffd23f,x,.1,z)}
 spot(30,-34,'See a doctor',60,L=>L.health=100);
 spot(-36,34,'Work out',12,L=>{L.health=clamp(L.health+12);L.mood=clamp(L.mood+10);L.clean=clamp(L.clean-25);G.en=clamp(G.en-12)});
 spot(-20,34,'Haircut',25,L=>{L.clean=clamp(L.clean+20);L.mood=clamp(L.mood+8);G.stats.presentation=Math.min(3,G.stats.presentation+.2)});
 window.lifeAct=(a,i)=>{const L=ensure();
  if(a=='wash'){if(Math.hypot(P.position.x+30,P.position.z+16)>6)return toast('Go home to shower');L.clean=100}
  if(a=='dep'&&G.cash>=50){G.cash-=50;L.savings+=50}
  if(a=='wd'){const n=Math.min(50,L.savings);L.savings-=n;G.cash+=n}
  if(a=='borrow'){if(L.loan+100>(L.score-500)*4)return toast('Declined: your credit limit is reached');L.loan+=100;G.cash+=100}
  if(a=='repay'){const n=Math.min(100,L.loan,G.cash);L.loan-=n;G.cash-=n}
  if(a=='move'){const h=HOMES[i],dep=h.rent*2;if(L.score<h.score)return toast('Needs credit score '+h.score);if(G.cash<dep)return toast('Deposit is $'+dep);G.cash-=dep;L.home=i;L.late=0}
  renderPhone()};
 const view=renderPhone;renderPhone=()=>{view();if(tab!='life')return;const L=ensure(),btn=(t,a)=>'<button class="a" onclick="lifeAct('+a+')">'+t+'</button> ';
  $('phone').insertAdjacentHTML('beforeend','<h3>Life</h3>Health '+bar(L.health)+'<br>Mood '+bar(L.mood)+'<br>Hygiene '+bar(L.clean)+'<br>'+btn('Shower',"'wash'")+
  '<h4>Money</h4>Savings '+f$(L.savings)+'<br>'+btn('Save $50',"'dep'")+btn('Withdraw $50',"'wd'")+'<br>Loan '+f$(L.loan)+', credit score '+L.score+'<br>'+btn('Borrow $100',"'borrow'")+btn('Repay $100',"'repay'")+
  '<h4>Home: '+HOMES[L.home].n+'</h4>'+HOMES.map((h,i)=>i&&i!=L.home?h.n+', $'+(h.rent+h.util)+'/week '+btn('Move',"'move',"+i)+'<br>':'').join('')+'<h4>Messages</h4>'+(L.log.join('<br>')||'Bills arrive Monday.'))};
})();
