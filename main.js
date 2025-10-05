import Game from './src/game.js';

const canvas = document.getElementById('game');
const scoreEl = document.getElementById('score');
const highEl = document.getElementById('high');
const speedEl = document.getElementById('speed');
const startBtn = document.getElementById('startBtn');
const restartBtn = document.getElementById('restartBtn');

const game = new Game(canvas, {
  gridSize: 20,
  speed: 8,
});

function updateUI(state){
  scoreEl.textContent = state.score;
  highEl.textContent = state.highScore;
  if(typeof state.speed !== 'undefined') speedEl.textContent = state.speed;
}

startBtn.addEventListener('click', ()=>{
  if(game.running) {
    game.pause();
    startBtn.textContent = 'Start';
    startBtn.classList.remove('primary');
  } else {
    game.start();
    startBtn.textContent = 'Pause';
    startBtn.classList.add('primary');
  }
});
restartBtn.addEventListener('click', ()=>{
  game.reset();
  game.start();
  startBtn.textContent = 'Pause';
  startBtn.classList.add('primary');
});

game.on('state', updateUI);

// modal elements
const modal = document.getElementById('modal');
const finalScore = document.getElementById('finalScore');
const newGameBtn = document.getElementById('newGameBtn');
const closeModalBtn = document.getElementById('closeModalBtn');

game.on('gameover', ({score})=>{
  if(finalScore) finalScore.textContent = score;
  if(modal) modal.setAttribute('aria-hidden','false');
});

// focus canvas to capture keyboard
canvas.addEventListener('click', ()=>canvas.focus());
canvas.focus();

// modal button handlers
if(newGameBtn){
  newGameBtn.addEventListener('click', ()=>{
    if(modal) modal.setAttribute('aria-hidden','true');
    game.reset();
    game.start();
    startBtn.textContent = 'Pause';
    startBtn.classList.add('primary');
  });
}
if(closeModalBtn){
  closeModalBtn.addEventListener('click', ()=>{
    if(modal) modal.setAttribute('aria-hidden','true');
  });
}

// small auto-start
// game.start();
// allow Space to toggle pause/start
window.addEventListener('keydown', (e)=>{
  if(e.code === 'Space' || e.key === ' ') {
    e.preventDefault();
    if(game.running) {
      game.pause();
      startBtn.textContent = 'Start';
      startBtn.classList.remove('primary');
    } else {
      game.start();
      startBtn.textContent = 'Pause';
      startBtn.classList.add('primary');
    }
  }
});
