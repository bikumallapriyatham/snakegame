export default class Renderer {
  constructor(ctx, cellSize, gridSize){
    this.ctx = ctx;
    this.cellSize = cellSize;
    this.gridSize = gridSize;
  }

  clear(){
    const {ctx, cellSize, gridSize} = this;
    ctx.fillStyle = '#071726';
    ctx.fillRect(0,0, cellSize*gridSize, cellSize*gridSize);
  }

  draw(body, food, golden){
    this.clear();
    const {ctx, cellSize} = this;

    // draw grid background subtle
    ctx.fillStyle = '#071726';
    ctx.fillRect(0,0, cellSize*this.gridSize, cellSize*this.gridSize);

    // draw food
    if(food){
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(food.x*cellSize+2, food.y*cellSize+2, cellSize-4, cellSize-4);
    }

    if(golden){
      // golden is larger and bright
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      const cx = golden.x*cellSize + cellSize/2;
      const cy = golden.y*cellSize + cellSize/2;
      const r = Math.max(3, cellSize/2 - 3);
      ctx.arc(cx, cy, r, 0, Math.PI*2);
      ctx.fill();
    }

    // draw snake
    for(let i=0;i<body.length;i++){
      const p = body[i];
      ctx.fillStyle = i===0 ? '#22c55e' : '#16a34a';
      ctx.fillRect(p.x*cellSize+1, p.y*cellSize+1, cellSize-2, cellSize-2);
    }

    // draw grid lines (optional subtle)
    ctx.strokeStyle = 'rgba(255,255,255,0.02)';
    ctx.lineWidth = 1;
    for(let x=0;x<=this.gridSize;x++){
      ctx.beginPath();
      ctx.moveTo(x*cellSize,0);
      ctx.lineTo(x*cellSize, cellSize*this.gridSize);
      ctx.stroke();
    }
    for(let y=0;y<=this.gridSize;y++){
      ctx.beginPath();
      ctx.moveTo(0,y*cellSize);
      ctx.lineTo(cellSize*this.gridSize, y*cellSize);
      ctx.stroke();
    }
  }

  flash(){
    const {ctx, cellSize, gridSize} = this;
    ctx.save();
    ctx.fillStyle = 'rgba(255,0,0,0.08)';
    ctx.fillRect(0,0,cellSize*gridSize,cellSize*gridSize);
    ctx.restore();
  }
}
