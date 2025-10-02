document.getElementById('url-form').addEventListener('submit', e => {
  e.preventDefault();
  const url = document.getElementById('youtubeUrl').value.trim();
  try{
    const u = new URL(url);
    // basic validation: ensure hostname contains youtube or youtu.be
    if(!/youtube\.com|youtu\.be/.test(u.hostname)) throw new Error('Not a YouTube URL');
    // redirect
    window.location.href = url;
  }catch(err){
    const results = document.getElementById('results');
    results.textContent = 'Please enter a valid YouTube URL';
  }
});
