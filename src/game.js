import Snake from './snake.js';
import Input from './input.js';
import Renderer from './render.js';

export default class Game {
  constructor(canvas, options = {}){
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.gridSize = options.gridSize || 20; // number of cells per side
  this.baseSpeed = options.speed || 8; // base updates per second
  this.speed = this.baseSpeed;
    this.cellSize = Math.floor(Math.min(canvas.width, canvas.height) / this.gridSize);

    this.snake = new Snake({x: Math.floor(this.gridSize/2), y: Math.floor(this.gridSize/2)});
    this.input = new Input(canvas);
    this.renderer = new Renderer(this.ctx, this.cellSize, this.gridSize);

    this.lastTime = 0;
    this.acc = 0;
    this.interval = 1000 / this.speed;
    this.running = false;

    this.score = 0;
    this.highScore = Number(localStorage.getItem('snake_high') || 0);

  this.golden = null; // golden food position when present
  this.goldenTimer = 0; // ticks remaining for golden

    this.listeners = new Map();

    this.spawnFood();
  }

  on(event, fn){
    this.listeners.set(event, fn);
  }

  emit(event, payload){
    const fn = this.listeners.get(event);
    if(fn) fn(payload);
  }

  spawnFood(){
    // Normal food
    while(true){
      const pos = {x: Math.floor(Math.random()*this.gridSize), y: Math.floor(Math.random()*this.gridSize)};
      if(!this.snake.includes(pos) && !(this.golden && this.golden.x===pos.x && this.golden.y===pos.y)){
        this.food = pos;
        break;
      }
    }

    // Maybe spawn golden food with small chance (10%) if none exists
    if(!this.golden && Math.random() < 0.10){
      // spawn golden at a different empty cell
      for(let i=0;i<100;i++){
        const pos = {x: Math.floor(Math.random()*this.gridSize), y: Math.floor(Math.random()*this.gridSize)};
        if(!this.snake.includes(pos) && (pos.x!==this.food.x || pos.y!==this.food.y)){
          this.golden = pos;
          this.goldenTimer = Math.floor(this.speed * 8); // visible for some seconds based on current speed
          break;
        }
      }
    }
  }

  start(){
    if(this.running) return;
    this.running = true;
    this.prevTime = performance.now();
    this.emit('state', this.getState());
    this.loop(this.prevTime);
  }

  pause(){
    this.running = false;
    this.emit('state', this.getState());
  }

  reset(){
    this.snake = new Snake({x: Math.floor(this.gridSize/2), y: Math.floor(this.gridSize/2)});
    this.score = 0;
    this.speed = this.baseSpeed;
    this.interval = 1000 / this.speed;
    this.spawnFood();
    this.emit('state', this.getState());
    this.renderer.clear();
  }

  getState(){
    return {score:this.score, highScore:this.highScore, speed: this.speed};
  }

  gameOver(){
    this.running = false;
    if(this.score > this.highScore){
      this.highScore = this.score;
      localStorage.setItem('snake_high', String(this.highScore));
    }
    this.emit('state', this.getState());
    // emit a gameover event with the final score for UI to show modal
    this.emit('gameover', { score: this.score });
    // small flash
    this.renderer.flash();
  }

  loop(ts){
    if(!this.running) return;
    const diff = ts - this.prevTime;
    if(diff >= this.interval){
      this.prevTime = ts;
      this.update();
      this.render();
    }
    requestAnimationFrame(this.loop.bind(this));
  }

  update(){
    const dir = this.input.consumeDirection();
    if(dir) this.snake.setDirection(dir);

    this.snake.move();

    // collisions
    const head = this.snake.head();
    // wrap-around walls (teleport to opposite side)
    if(head.x < 0) head.x = this.gridSize - 1;
    if(head.x >= this.gridSize) head.x = 0;
    if(head.y < 0) head.y = this.gridSize - 1;
    if(head.y >= this.gridSize) head.y = 0;
    // self collision
    // self collision - ensure reliable detection by comparing head to rest of body
    const headPos = this.snake.head();
    const bodyRest = this.snake.body.slice(1);
    const collided = bodyRest.some(p => p.x === headPos.x && p.y === headPos.y);
    if(collided){
      this.gameOver();
      return;
    }

    // eat food
    if(head.x === this.food.x && head.y === this.food.y){
      this.snake.grow();
      this.score += 1;
      this.adjustSpeed();
      this.spawnFood();
      this.emit('state', this.getState());
    }

    // golden food eat: bigger reward
    if(this.golden && head.x === this.golden.x && head.y === this.golden.y){
      // golden gives extra growth and points
      this.snake.grow();
      this.snake.grow();
      this.score += 5;
      this.adjustSpeed();
      this.golden = null;
      this.spawnFood();
      this.emit('state', this.getState());
    }

    // golden timer count down
    if(this.golden){
      this.goldenTimer--;
      if(this.goldenTimer <= 0) this.golden = null;
    }
  }

  adjustSpeed(){
    // increase speed by 1 for every 5 points, cap at +10 over base
    const bonus = Math.floor(this.score / 5);
    this.speed = Math.min(this.baseSpeed + bonus, this.baseSpeed + 10);
    this.interval = 1000 / this.speed;
  }

  render(){
    this.renderer.draw(this.snake.body, this.food, this.golden);
  }
}
