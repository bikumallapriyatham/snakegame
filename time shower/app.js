function formatEST(date){
  // Convert to EST (UTC-5) ignoring DST for simplicity; use toLocaleString with America/New_York for accurate DST-aware times
  try{
    return date.toLocaleString('en-US', { timeZone: 'America/New_York', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  }catch(e){
    // Fallback: compute by offset (-5 hours from UTC)
    const utc = date.getTime() + (date.getTimezoneOffset() * 60000);
    const est = new Date(utc - (5 * 60 * 60 * 1000));
    return est.toISOString().substr(11,8);
  }
}

function tick(){
  const el = document.getElementById('time');
  el.textContent = formatEST(new Date()) + ' EST';
}

window.addEventListener('load', ()=>{
  tick();
  setInterval(tick,1000);
});
