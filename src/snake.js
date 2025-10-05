export default class Snake {
  constructor(start){
    this.body = [start];
    this.dir = {x:1,y:0};
    this.nextDir = null;
    this.growPending = 0;
  }

  head(){
    return this.body[0];
  }

  setDirection(dir){
    // prevent reversing
    if(this.dir.x + dir.x === 0 && this.dir.y + dir.y === 0) return;
    this.nextDir = dir;
  }

  move(){
    if(this.nextDir) { this.dir = this.nextDir; this.nextDir = null; }
    const newHead = {x: this.head().x + this.dir.x, y: this.head().y + this.dir.y};
    this.body.unshift(newHead);
    if(this.growPending>0){
      this.growPending--;
    } else {
      this.body.pop();
    }
  }

  grow(){
    this.growPending += 1;
  }

  includes(pos){
    return this.body.some(p => p.x === pos.x && p.y === pos.y);
  }

  selfCollision(){
    const [head, ...rest] = this.body;
    return rest.some(p => p.x === head.x && p.y === head.y);
  }
}
