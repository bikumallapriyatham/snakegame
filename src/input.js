const KEY_TO_DIR = new Map([
  ['ArrowUp',{x:0,y:-1}],
  ['ArrowDown',{x:0,y:1}],
  ['ArrowLeft',{x:-1,y:0}],
  ['ArrowRight',{x:1,y:0}],
  ['w',{x:0,y:-1}],
  ['s',{x:0,y:1}],
  ['a',{x:-1,y:0}],
  ['d',{x:1,y:0}],
]);

export default class Input {
  constructor(element){
    this.queue = [];
    this.bound = this.onKey.bind(this);
    window.addEventListener('keydown', this.bound);
    // allow focus on canvas
    element.setAttribute('tabindex','0');
    element.addEventListener('keydown', this.bound);
  }

  onKey(e){
    const key = e.key;
    if(key === ' '){
      // space: pause handled externally via events, but prevent page scrolling
      e.preventDefault();
      return;
    }
    const d = KEY_TO_DIR.get(key);
    if(d) {
      e.preventDefault();
      this.queue.push(d);
    }
  }

  consumeDirection(){
    return this.queue.shift() || null;
  }

  destroy(){
    window.removeEventListener('keydown', this.bound);
  }
}
