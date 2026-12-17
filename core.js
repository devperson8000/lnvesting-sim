const $=i=>document.getElementById(i),r2=x=>Math.round(x*100)/100,f$=n=>(n<0?'-':'')+'$'+Math.abs(n).toFixed(2);
const TS=2,RENT=90,SAVE='bwr-save-v1'; /* TS = game minutes per real second: 1 game hour = 30 real s, 1 week = 84 real min */
const JOBS={market:{name:'Supermarket stocker',wage:38,req:{presentation:1},skill:'service',x:20,z:-9,pu:[12,-6],dr:[28,-6],pl:'Pallet',dl:'Shelf'},
burger:{name:'Burger Barn cook',wage:52,req:{reliability:2,presentation:1.5},skill:'cooking',x:20,z:9,pu:[12,6],dr:[28,6],pl:'Patties',dl:'Grill'}};
function fresh(){const G={t:7*60,cash:60,en:100,hu:80,stats:{reliability:1,performance:1,service:0,cooking:0,finance:0,presentation:1},job:null,resume:[],strikes:0,jail:0,hold:{},stocks:{},oid:0,news:[]};
[['BRGR','Barn Burgers',12],['GRCR','Greenfield Grocers',8],['NOVA','Nova Tech',25]].forEach(([s,n,p])=>G.stocks[s]={name:n,last:p,fair:p,bids:[],asks:[],hist:[p],npc:1});return G}
let G;try{G=JSON.parse(localStorage.getItem(SAVE))}catch(e){}if(!G)G=fresh();
const save=()=>{try{localStorage.setItem(SAVE,JSON.stringify(G))}catch(e){}};setInterval(save,8000);
const hr=()=>Math.floor(G.t%1440/60),dow=()=>Math.floor(G.t/1440)%7,DN=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const open=()=>dow()<5&&hr()>=9&&hr()<17;
