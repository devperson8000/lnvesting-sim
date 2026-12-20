/* ===== rules ===== */
function offense(w){G.strikes++;const d=2*G.strikes;G.jail=1;sh=null;beacon.visible=false;msg('Arrested: '+w,'Sentence: '+d+' days in jail. Strike '+G.strikes+'. Repeat offenses mean longer sentences.','Serve sentence',()=>{for(let i=0;i<d*1440;i++)minute();G.jail=0;toast('Released. Rent and the market kept moving.')})}
function die(w){msg('Game over','You crossed the line: '+w+'. This life is over.','Start a new life',()=>{G=fresh();save();location.reload()})} /* reserved for severe offenses (fraud rings, etc.) */
