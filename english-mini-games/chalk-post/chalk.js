function drawBadge(canvas,piece) {
  const ctx=canvas.getContext("2d");
  const size=72;
  const scale=2;
  canvas.width=size*scale;
  canvas.height=size*scale;
  ctx.scale(scale,scale);
  const ink=colors[piece.color].ink;
  const shape=badgeOutline(piece.shape);
  ctx.fillStyle=ink;
  ctx.globalAlpha=.18;
  ctx.fill(shape);
  ctx.save();
  ctx.clip(shape);
  let seed=630137 + piece.id*8423 + piece.index*213;
  const random=()=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return seed/4294967296;
  };
  ctx.strokeStyle=ink;
  ctx.lineCap="round";
  for(let i=0;i<55;i++){
    const x=random()*75-10;
    const y=random()*85-5;
    const length=9+random()*24;
    ctx.globalAlpha=.06+random()*.15;
    ctx.lineWidth=.9+random()*1.6;
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.lineTo(x+length,y-length*.58+random()*2);
    ctx.stroke();
  }
  for(let i=0;i<160;i++){
    ctx.globalAlpha=.16+random()*.38;
    ctx.fillRect(random()*72,random()*72,.45+random(),.4+random());
  }
  ctx.restore();
  ctx.globalAlpha=.9;
  ctx.lineWidth=2.4;
  ctx.strokeStyle=ink;
  ctx.lineJoin="round";
  ctx.stroke(shape);
  ctx.globalAlpha=.34;
  ctx.lineWidth=4;
  ctx.stroke(shape);
  ctx.globalAlpha=1;
  ctx.fillStyle="#fff3d2";
  ctx.strokeStyle="#fff3d2";
  if(piece.mark==="star"){
    const star=new Path2D();
    for(let i=0;i<10;i++){
      const angle=Math.PI*i/5-Math.PI/2;
      const radius=i%2 ? 5 : 10;
      const x=36+radius*Math.cos(angle);
      const y=37+radius*Math.sin(angle);
      if(i===0) star.moveTo(x,y); else star.lineTo(x,y);
    }
    star.closePath();
    ctx.fill(star);
  }else if(piece.mark==="stripe"){
    ctx.lineWidth=4;
    ctx.beginPath();ctx.moveTo(23,39);ctx.lineTo(49,36);ctx.stroke();
    ctx.globalAlpha=.3;ctx.lineWidth=6;ctx.stroke();
  }else if(piece.mark!=="blank"){
    const count={one:1,two:2,three:3}[piece.mark];
    for(let i=0;i<count;i++){
      ctx.beginPath();
      ctx.arc(36+(i-(count-1)/2)*11,39,3.5,0,Math.PI*2);
      ctx.fill();
    }
  }
}

function badgeOutline(form){
  const p=new Path2D();
  if(form==="circle"){
    p.arc(36,36,23,0,Math.PI*2);
    return p;
  }
  const polygons={
    triangle:[[36,11],[64,60],[8,60]],
    square:[[13,13],[59,13],[59,59],[13,59]],
    diamond:[[36,7],[63,36],[36,65],[9,36]],
    shield:[[12,14],[60,14],[57,46],[36,64],[15,46]],
    hexagon:[[22,13],[50,13],[63,36],[50,59],[22,59],[9,36]]
  };
  polygons[form].forEach(([x,y],i)=>i===0?p.moveTo(x,y):p.lineTo(x,y));
  p.closePath();
  return p;
}
