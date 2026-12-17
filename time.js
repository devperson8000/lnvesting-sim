/* ===== time ===== */
function minute(){G.t++;G.en=Math.max(0,G.en-(G.hu<15?.09:.05));G.hu=Math.max(0,G.hu-.04);const h=hr(),m=G.t%60;
if(m%15==0&&open())npcTick();
if(m==0&&h==9&&open())for(const k in G.stocks){const s=G.stocks[k];s.fair=Math.max(.5,s.fair*(1+(Math.random()-.5)*.04))}
if(m==0&&h==0&&dow()==0){G.cash-=RENT;toast('Rent paid: '+f$(RENT))}
if(m==0&&h==18&&dow()==6)for(const k in G.stocks){const s=G.stocks[k],c=(Math.random()-.45)*.12;s.fair=Math.max(.5,s.fair*(1+c));G.news.unshift(s.name+' earnings: '+(c>0?'beat':'missed')+' expectations');G.news=G.news.slice(0,6)}}
