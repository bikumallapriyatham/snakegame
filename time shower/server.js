const express = require('express');
const path = require('path');
const cors = require('cors');
const fetch = global.fetch || require('node-fetch');
const xml2js = require('xml2js');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get('/api/captions', async (req, res) => {
  const videoId = req.query.videoId;
  if(!videoId) return res.status(400).json({ error: 'videoId required' });
  try{
    // First try manually requesting timedtext (auto-generated 'a' parameter tries to fetch auto captions)
    // Try different types: 'en' (human) then 'a.en' (auto)
    const candidates = ["en", "a.en"];
    let xml=null;
    for(const lang of candidates){
      const url = `https://www.youtube.com/api/timedtext?lang=${encodeURIComponent(lang)}&v=${encodeURIComponent(videoId)}&fmt=json3`;
      const r = await fetch(url);
      if(!r.ok) continue;
      const text = await r.text();
      if(text && text.trim().length>0 && !text.includes('No timed text')){ xml=text; break; }
    }
    if(!xml) return res.json({ captions: [] });
    // some endpoints return JSON3 directly, attempt parse
    let parsed=null;
    try{ parsed = JSON.parse(xml); }catch(e){
      // fallback: parse XML
      parsed = await xml2js.parseStringPromise(xml);
    }
    const captions = [];
    if(parsed && parsed.events){
      for(const ev of parsed.events){
        if(ev.segs){
          const text = ev.segs.map(s=>s.t? s.t[0] : (s._ || '') ).join('').trim();
          const start = ev.$ && ev.$.t ? parseFloat(ev.$.t) : (ev.t? parseFloat(ev.t):0);
          if(text) captions.push({ start: formatTime(start), text });
        }
      }
    } else if(parsed && parsed.events){ /* noop */ }
    res.json({ captions });
  }catch(err){
    console.error(err);
    res.status(500).json({ error: 'failed to fetch captions', details: err.message });
  }
});

function formatTime(seconds){
  const s = Math.floor(seconds%60).toString().padStart(2,'0');
  const m = Math.floor((seconds/60)%60).toString().padStart(2,'0');
  const h = Math.floor(seconds/3600).toString().padStart(2,'0');
  return (h>0?`${h}:`:'') + `${m}:${s}`;
}

// static files
app.use(express.static(path.join(__dirname)));

const port = process.env.PORT || 5501;
app.listen(port, ()=> console.log('Server listening on', port));
