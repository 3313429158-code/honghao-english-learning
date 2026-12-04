import { node as h, button } from '../forward-32-41-runtime/player.js';
import { stateNames, rigLabels } from './game.js';

const axes = Object.keys(rigLabels);
const controls = {
  line: [{label:'收一格',value:-1},{label:'放一格',value:1}],
  sail: stateNames.sail.map((label,value)=>({label,value})),
  rudder: stateNames.rudder.map((label,value)=>({label,value}))
};

function ellipse(paint,color,x,y,rx,ry){
  paint.beginPath();
  paint.ellipse(x,y,rx,ry,0,0,2*Math.PI);
  paint.fillStyle=color;
  paint.fill();
}
function polygon(paint,color,points){
  paint.beginPath();
  points.forEach(([x,y],i)=>i?paint.lineTo(x,y):paint.moveTo(x,y));
  paint.closePath();
  paint.fillStyle=color;
  paint.fill();
}
function stroke(paint,color,width,path){
  paint.beginPath();
  path(paint);
  paint.strokeStyle=color;
  paint.lineWidth=width;
  paint.stroke();
}

function rigScene(state,locked,outcome){
  const width=760, height=320;
  const canvas=h('canvas',{width,height,role:'img','aria-label':'风筝预览。'+outcome});
  const p=canvas.getContext('2d');
  if(!p)return canvas;

  function draw(progress){
    const sky=p.createLinearGradient(0,0,0,height);
    sky.addColorStop(0,'#1d274c');
    sky.addColorStop(.7,'#626c88');
    sky.addColorStop(1,'#dea77d');
    p.fillStyle=sky;
    p.fillRect(0,0,width,height);
    const glow=p.createRadialGradient(625,63,9,625,63,97);
    glow.addColorStop(0,'#ffe8b5');glow.addColorStop(1,'#f6c08300');
    ellipse(p,glow,625,63,93,93);
    ellipse(p,'#fff2c6',625,63,26,26);
    polygon(p,'#8090a3',[[0,272],[86,174],[119,203],[178,120],[238,218],[289,185],[373,287]]);
    polygon(p,'#9297a6',[[436,293],[524,180],[554,203],[675,149],[759,227],[760,320]]);
    [[32,104],[613,128],[83,245],[666,242],[461,248]].forEach(([x,y],i)=>{
      ellipse(p,'#dcc4ab7a',x,y,99+i*4,15);
      ellipse(p,'#f5d9b488',x+31,y-11,56,18);
      ellipse(p,'#f5d9b477',x-29,y-4,47,15);
    });

    const onDeck=state.sail===0;
    const spread=[.37+.15*(locked?1-progress:0),.72,1][state.sail];
    const sweep = locked ? 1-Math.pow(1-progress,3) : 0;
    const x=385+(state.rudder-1)*(46+state.line*15+23*sweep);
    const y=onDeck?221+17*sweep:195-state.line*29-17*sweep;
    if(sweep>0 && !onDeck){
      p.setLineDash([7,9]);
      stroke(p,'#f9dca0bc',3,ctx=>{
        ctx.moveTo(384,274);
        ctx.bezierCurveTo(347,183,x-68,y+38,x,y);
      });
      p.setLineDash([]);
      [[x-72,y+32],[x+79,y+5],[x+39,y+64]].forEach(([starX,starY])=>ellipse(p,'#fff2b8',starX,starY,4,4));
    }
    stroke(p,'#ffddad',3,ctx=>{
      ctx.moveTo(380,280);
      ctx.quadraticCurveTo((x+380)/2-23,(y+280)/2+25,x,y+7);
    });

    p.save();
    p.translate(x,y);
    p.rotate((state.rudder-1)*.25);
    p.scale(spread,onDeck?.67:1);
    stroke(p,'#f9a351',8,ctx=>{
      ctx.moveTo(0,15);
      ctx.bezierCurveTo(23,32,-20,52,12,68);
    });
    polygon(p,'#462d27',[[-80,19],[0,-35],[80,19],[0,12]]);
    const cloth=p.createLinearGradient(0,-32,0,26);
    cloth.addColorStop(0,'#f9de8f');cloth.addColorStop(.55,'#eaa460');cloth.addColorStop(1,'#b65a3d');
    polygon(p,cloth,[[-81,14],[0,-37],[81,14],[26,9],[0,29],[-26,9]]);
    polygon(p,'#236e73',[[-72,10],[-40,-10],[-22,8],[-38,12]]);
    polygon(p,'#236e73',[[72,10],[40,-10],[22,8],[38,12]]);
    stroke(p,'#ffebac',2,ctx=>{
      ctx.moveTo(-71,10);ctx.lineTo(0,-34);ctx.lineTo(68,10);
      ctx.moveTo(0,-31);ctx.lineTo(0,26);
    });
    ellipse(p,'#fff2bb',0,-2,8,7);
    ellipse(p,'#925439',0,-2,3,3);
    p.restore();

    polygon(p,'#332f3e',[[233,320],[270,304],[334,298],[409,301],[482,320]]);
    ellipse(p,'#322939',380,303,58,11);
    p.fillStyle='#385b55';
    p.fillRect(357,277,46,23);
    ellipse(p,'#7cad9a',357,287,10,15);
    ellipse(p,'#bce3ac',403,287,12,17);
    ellipse(p,'#4d7b6c',403,287,9,12);
    stroke(p,'#ffd396',4,ctx=>{ctx.moveTo(399,287);ctx.lineTo(421,296);});
    ellipse(p,'#c38458',422,298,6,6);
  }
  const animate=locked&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  draw(animate?0:1);
  if(animate){
    const started=performance.now();
    function step(now){
      if(!canvas.isConnected)return;
      const progress=Math.min((now-started)/680,1);
      draw(progress);
      if(progress<1)requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  return canvas;
}

const changed=(t,d)=>axes.some(axis=>d[axis]!==t.start[axis]);
const operation=(axis,d,value)=>axis==='line'?d.line+value:value;

function drawAxis(axis,d,ctx){
  return h('section',{class:'kite-axis'},
    h('h2',{},rigLabels[axis],h('span',{class:'kite-reading'},stateNames[axis][d[axis]])),
    h('div',{class:'kite-buttons',role:'group','aria-label':rigLabels[axis]},controls[axis].map(({label,value},i)=>{
      const next=operation(axis,d,value);
      return button(label,()=>ctx.change(s=>{s[axis]=next;}),{
        'data-focus':axis+i,
        'aria-pressed':axis==='line'?null:String(d[axis]===next),
        disabled:next<0||next>=stateNames[axis].length
      });
    }))
  );
}
export default {
  action:'试飞',
  initial:t=>({...t.start}),
  ready:changed,
  correct:(t,d)=>axes.every(axis=>d[axis]===t.goal[axis]),
  incomplete:'绳轮、翼帆和尾舵还在起始位置。读口令，至少调好一处再试飞。',
  feedback(t,d){
    const axis=axes.find(key=>d[key]!==t.goal[key]);
    const command=t.instructions.find(key=>key.axis===axis);
    const current=rigLabels[axis]+'现在是「'+stateNames[axis][d[axis]]+'」。';
    return current+(command?command.clue:'这关没有要求调整这里，把它放回起始位置。');
  },
  draw(t,d,ctx){
    const outcome=ctx.locked?(d.sail===0?'翼帆收好，平安回收':'离开崖台，试飞通过'):(d.sail===0?'收帆待命':'展翼预览');
    return h('div',{class:'kite-workbench'},
      h('div',{class:'kite-view','data-flight':ctx.locked&&d.sail>0?'true':'false'},
        rigScene(d,ctx.locked,outcome),
        h('p',{class:'kite-state'},outcome)),
      h('div',{class:'kite-console'},axes.map(axis=>drawAxis(axis,d,ctx))));
  }
};
