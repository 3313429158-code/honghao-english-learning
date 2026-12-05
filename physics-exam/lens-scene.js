import {mountView} from "./apparatus-views.js?v=1";
import {equipment} from "./lens-equipment.js?v=5";
import {node} from "./ui.js?v=4";

const width=1160,height=510,axis=226,origin=580,baseScale=.91,normalScale=11.8;
const tint={ink:"#0b1928",ice:"#a9cadc",white:"#f4f5ef",cyan:"#59e1db",amber:"#ffcc73",rose:"#ffc1d5"};
const names={a:"发光体",b:"凸透镜",c:"光屏"};
export const rail={edge:40,gap:4,objectLimit:40,screenLimit:38};
const shapes={
  F:[[-16,-25],[17,-25],[17,-17],[-7,-17],[-7,-5],[13,-5],[13,3],[-7,3],[-7,25],[-16,25]],
  arrow:[[0,-26],[20,-4],[8,-4],[8,25],[-8,25],[-8,-4],[-20,-4]],
  tree:[[0,-26],[14,-8],[8,-8],[20,7],[14,7],[23,18],[5,18],[5,26],[-5,26],[-5,18],[-23,18],[-14,7],[-20,7],[-8,-8],[-14,-8]],
};

export function lensResult(f,u){
  if(u===f)return {kind:"parallel",label:"出射光平行",v:Infinity,m:0};
  const v=f*u/(u-f),m=-v/u;
  if(v<0)return {kind:"virtual",label:"正立放大虚像",v,m};
  if(u===2*f)return {kind:"equal",label:"倒立等大实像",v,m};
  return u>2*f?{kind:"small",label:"倒立缩小实像",v,m}:{kind:"large",label:"倒立放大实像",v,m};
}
function railPositions(state){
  const lens=state.lensPosition??0;
  return {a:lens-state.u,b:lens,c:lens+state.screen};
}
export function slideApparatus(state,part,position,{lensLimit=rail.edge}={}){
  const {edge,gap,objectLimit,screenLimit}=rail;
  const {a,b,c}=railPositions(state);
  const clamp=(min,max)=>Math.max(min,Math.min(max,Math.round(position*2)/2));
  if(part==="a"){
    state.u=b-clamp(Math.max(-edge,b-objectLimit),b-gap);
  }else if(part==="b"){
    const lens=clamp(Math.max(a+gap,c-screenLimit,-lensLimit),Math.min(c-gap,a+objectLimit,lensLimit));
    state.lensPosition=lens;state.u=lens-a;state.screen=c-lens;
  }else if(part==="c"){
    state.screen=clamp(b+gap,Math.min(edge,b+screenLimit))-b;
  }
}
function geometry(state,dragZoom){
  const result=lensResult(state.f,state.u);
  const observe=state.phase==="observe"||state.phase==="practice";
  const virtual=observe&&state.off&&result.v<0;
  const inkHeight=26*state.size/4;
  const zoom=dragZoom??(virtual?Math.min(1,440/((Math.abs(result.v)+Math.abs(state.lensPosition??0))*normalScale),
    151/Math.max(1,Math.abs(result.m)*(inkHeight+Math.abs(5-state.objectHeight)*10))):1);
  const scale=normalScale*zoom;
  const pos=x=>origin+x*scale;
  const {a,b,c}=railPositions(state);
  const ox=pos(a),lx=pos(b),sx=pos(c);
  const oy=axis+(5-state.objectHeight)*10*zoom,sy=axis+(5-state.screenHeight)*10*zoom;
  const parts=state.phase==="focus"?[[lx,axis,"b"],[sx,sy,"c"]]
    :[[ox,oy,"a"],[lx,axis,"b"],...(state.off?[]:[[sx,sy,"c"]])];
  return {result,observe,virtual,zoom,scale,pos,ox,lx,sx,oy,sy,parts};
}
function line(c,x,y,x1,y1,color,weight=1,dash=[]){
  c.strokeStyle=color;c.lineWidth=weight;c.setLineDash(dash);
  c.beginPath();c.moveTo(x,y);c.lineTo(x1,y1);c.stroke();c.setLineDash([]);
}
function label(c,value,x,y,{size=17,color=tint.white,align="center",weight=600}={}){
  c.fillStyle=color;c.textAlign=align;c.font=weight+" "+size+'px "Microsoft YaHei","PingFang SC",sans-serif';
  c.fillText(value,x,y);
}
function point(c,x,y,color,r=4){
  c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
}
function figure(c,pattern,x,y,scale,color,{blur=0,glow=false,alpha=1}={}){
  c.save();c.translate(x,y);c.scale(scale,scale);
  c.globalAlpha=alpha;c.fillStyle=color;
  if(blur)c.filter="blur("+blur+"px)";
  if(glow){c.shadowBlur=10;c.shadowColor=color;}
  const offset=pattern==="F"?11:0;
  const outline=shapes[pattern];
  c.beginPath();c.moveTo(outline[0][0]+offset,outline[0][1]);
  outline.slice(1).forEach(([px,py])=>c.lineTo(px+offset,py));
  c.closePath();c.fill();c.restore();
}
export function screenProjection(state, result=lensResult(state.f,state.u)){
  const ratio=state.screen/state.u;
  const blur=Math.min(42,74*Math.abs(1-state.screen/result.v));
  const clear=Number.isFinite(result.v)&&result.v>0&&Math.abs(state.screen-result.v)<=.65;
  return {ratio,blur,clear,visible:!state.off&&result.v>0&&Number.isFinite(result.v)};
}

export function drawScreenCamera(canvas,state,result){
  const c=canvas.getContext("2d"),{width,height}=canvas;
  const {ratio,blur,clear,visible}=screenProjection(state,result);
  c.clearRect(0,0,width,height);
  const paper=c.createLinearGradient(0,0,width,height);
  paper.addColorStop(0,"#fff");paper.addColorStop(1,"#e5ebed");
  c.fillStyle=paper;c.fillRect(0,0,width,height);
  if(state.off)return;
  if(visible){
    figure(c,state.pattern,width/2,height/2,-ratio*state.size/4*1.12,"#8c3b13",
      {blur:clear?0:Math.max(1,blur),alpha:clear?.94:.64});
  }else{
    const light=c.createRadialGradient(width/2,height/2,3,width/2,height/2,width*.53);
    light.addColorStop(0,"#edb24e77");light.addColorStop(1,"#edb24e00");
    c.fillStyle=light;c.fillRect(0,0,width,height);
  }
}

function vector(c,x,y,x1,y1,color){
  const angle=Math.atan2(y1-y,x1-x),mx=x+(x1-x)*.66,my=y+(y1-y)*.66;
  c.fillStyle=color;c.beginPath();c.moveTo(mx+6*Math.cos(angle),my+6*Math.sin(angle));
  c.lineTo(mx-7*Math.cos(angle-.45),my-7*Math.sin(angle-.45));
  c.lineTo(mx-7*Math.cos(angle+.45),my-7*Math.sin(angle+.45));c.fill();
}
function trace(c,coords,color,part,weight=2.7){
  const length=coords.slice(1).map(([x,y],i)=>Math.hypot(x-coords[i][0],y-coords[i][1]));
  let available=length.reduce((a,b)=>a+b,0)*part;
  for(let i=0;i<length.length&&available>0;i++){
    const [x,y]=coords[i],[targetX,targetY]=coords[i+1];
    const ratio=Math.min(1,available/length[i]),x1=x+ratio*(targetX-x),y1=y+ratio*(targetY-y);
    line(c,x,y,x1,y1,color,weight);
    if(weight>=2.4&&ratio>.9&&length[i]>38)vector(c,x,y,x1,y1,color);
    available-=length[i];
  }
}

export function createLensScene(onMove,{bench=false}={}){
  const canvas=node("canvas","lens-canvas");
  canvas.setAttribute("role","img");
  const view=node("div","lens-scene");
  view.append(canvas);
  let state=null,started=0,animation=0,drag=null;
  let model=mountView(canvas,"lens",width,height,()=>{model=null;invalidate();});
  const context=canvas.getContext("2d");
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const assets=Object.fromEntries(Object.entries(equipment).map(([name,asset])=>{
    const image=new Image();image.onload=()=>invalidate();image.src="data:image/webp;base64,"+asset.src;
    return [name,image];
  }));
  const observer=new ResizeObserver(()=>invalidate());observer.observe(canvas);
  if(onMove){
    canvas.addEventListener("pointerdown",event=>{
      if(!event.isPrimary||(event.pointerType==="mouse"&&event.button!==0))return;
      const part=hit(event);
      if(!part)return;
      const {zoom,scale}=geometry(state);
      drag={id:event.pointerId,part,zoom,scale,start:railPositions(state)[part],point:event.clientX,rect:canvas.getBoundingClientRect()};
      canvas.setPointerCapture(event.pointerId);
      canvas.dataset.dragging=part;delete canvas.dataset.grab;
      invalidate();
    });
    canvas.addEventListener("pointermove",event=>{
      if(drag?.id===event.pointerId){
        const {part,start,point,rect,scale}=drag;
        onMove(part,start+(event.clientX-point)*width/(rect.width*scale));
        return;
      }
      const part=hit(event);
      if(part)canvas.dataset.grab=part;else delete canvas.dataset.grab;
    });
    canvas.addEventListener("pointerleave",()=>{delete canvas.dataset.grab;});
    const finish=event=>{
      if(drag?.id!==event.pointerId)return;
      drag=null;delete canvas.dataset.dragging;invalidate();
    };
    ["pointerup","pointercancel","lostpointercapture"].forEach(name=>canvas.addEventListener(name,finish));
  }
  return {view,canvas,set(next,{animate=false}={}){
    state=next;started=animate&&!reduced.matches?performance.now():0;
    invalidate();
  }};

  function invalidate(){
    if(!animation&&state)animation=requestAnimationFrame(draw);
  }
  function hit(event){
    if(!state||state.phase==="question")return null;
    const rect=canvas.getBoundingClientRect();
    const x=(event.clientX-rect.left)*width/rect.width,y=(event.clientY-rect.top)*height/rect.height;
    if(y<75||y>451)return null;
    const radius={a:58,b:50,c:84},touch=event.pointerType==="touch"?19*width/rect.width:0;
    const {parts,zoom}=geometry(state);
    const candidates=parts.filter(([cx,,key])=>Math.abs(cx-x)<=Math.max(touch,radius[key]*Math.max(.52,zoom)));
    return candidates.sort(([a],[b])=>Math.abs(a-x)-Math.abs(b-x))[0]?.[2];
  }
  function sprite(c,name,x,y,scale){
    const image=assets[name],{left,top}=equipment[name];
    if(!image.naturalWidth)return;
    c.drawImage(image,x+(left-750)*scale,y+(top-164.7)*scale,image.naturalWidth*scale,image.naturalHeight*scale);
  }
  function draw(now){
    animation=0;
    const ratio=Math.min(devicePixelRatio||1,2);
    const cssWidth=canvas.clientWidth||width,cssHeight=canvas.clientHeight||height;
    const w=Math.round(cssWidth*ratio),h=Math.round(cssHeight*ratio);
    if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;}
    const c=context;c.setTransform(w/width,0,0,h/height,0,0);
    const progress=started?Math.min(1,Math.max(0,(now-started)/435)):1;
    const {f,u,screen,size,pattern,off,phase,rays}=state;
    const {result,observe,virtual,zoom,scale,pos,ox,lx,sx,oy,sy,parts}=geometry(state,drag?.zoom);
    const mark=size/4*zoom;
    const gradient=c.createRadialGradient(557,205,82,582,266,720);
    gradient.addColorStop(0,"#1c3a50");gradient.addColorStop(1,"#0a1727");
    c.clearRect(0,0,width,height);
    if(!model){c.fillStyle=gradient;c.fillRect(0,0,width,height);}
    for(let x=54;x<width;x+=58)line(c,x,54,x,452,"#87b4c013");
    for(let y=53;y<455;y+=44)line(c,44,y,width-44,y,"#87b4c018");
    line(c,48,axis,width-48,axis,"#a6cada77",1.3,[8,8]);
    const room=assets.room;
    if(!model){
      if(room.naturalWidth)c.drawImage(room,46,421,1068,67);
      else line(c,54,447,1106,447,tint.ice,7);
    }
    const tick=zoom<.45?20:zoom<.72?10:5;
    for(let d=-Math.floor(510/scale/tick)*tick;d<=Math.floor(510/scale/tick)*tick;d+=tick){
      const x=pos(d);
      line(c,x,445,x,455,"#d7dfd4a5",1.2);
      label(c,bench?d:Math.abs(d),x,480,{size:15,color:tint.white});
    }
    label(c,"cm",1121,480,{size:14,color:tint.ice});
    if(phase==="focus")label(c,"平行光",104,198,{color:tint.amber});
    const sprScale=baseScale*Math.max(.45,zoom),tail=3;
    if(model)model({parts,sprScale});
    for(const [x,y,k] of parts){
      if(drag?.part===k){
        line(c,x,352,x,444,"#ffcc7377",1.8,[4,6]);
        point(c,x,447,tint.amber,5);
      }
      const baseY=virtual?431-(318-164.7+88)*sprScale:axis+tail;
      if(!model&&virtual){
        line(c,x,y+82*sprScale,x,428,"#657d8b",6);
        line(c,x-1,y+82*sprScale,x-1,428,"#aebcc0",1.4);
      }
      if(!model){sprite(c,"base",x,baseY,sprScale);sprite(c,k,x,y,sprScale);}
    }
    for(const [i,[x,y,key]] of parts.entries()){
      const previous=parts[i-1]?.[0]??-Infinity,next=parts[i+1]?.[0]??Infinity;
      const nearbyBefore=x-previous<79,nearbyAfter=next-x<79;
      const textX=x+(nearbyAfter?-30:nearbyBefore?30:0);
      const textY=nearbyBefore&&nearbyAfter?57:82;
      line(c,textX,textY+14,x,y-77*sprScale,"#9cbdcf79",1.2);
      label(c,names[key],textX,textY,{size:bench?30:18,color:drag?.part===key?tint.amber:tint.white});
    }
    if(phase==="focus"){
      const normResult=axis;
      for(const offset of [-52,-26,0,26,52]){
        const at=axis+offset,t=normResult+offset*(1-screen/f);
        trace(c,[[Math.min(60,lx-24),at],[lx,at],[sx,t]],tint.amber,1);
        point(c,sx,t,tint.amber,2.8);
      }
    }else{
      figure(c,pattern,ox,oy,mark,tint.amber,{glow:true});
      if(bench&&!off){
        const paper=c.createLinearGradient(sx-57*sprScale,sy-66*sprScale,sx+57*sprScale,sy+66*sprScale);
        paper.addColorStop(0,"#fbfdf9");paper.addColorStop(1,"#dce4e6");
        c.fillStyle=paper;c.fillRect(sx-55*sprScale,sy-64*sprScale,110*sprScale,128*sprScale);
      }
      if(observe&&!off&&result.v>0&&Number.isFinite(result.v)){
        const mismatch=Math.abs(screen-result.v),observedY=axis+(oy-axis)*(-screen/u);
        const image=screenProjection(state,result);
        const projection=-screen/u*mark;
        if(bench||mismatch<Math.max(13,result.v*.45)||screen>=result.v*.5){
          c.save();c.beginPath();c.rect(sx-(bench?55:67)*sprScale,sy-(bench?64:78)*sprScale,(bench?110:134)*sprScale,(bench?128:154)*sprScale);c.clip();
          figure(c,pattern,sx,observedY,projection,"#c25616",{blur:bench?(image.clear?0:image.blur):Math.min(13,mismatch*1.8),alpha:mismatch<.65?1:.62});
          c.restore();
        }
      }
      if(rays){
        for(const d of [-2*f,-f,0,f,2*f]){
          const x=lx+d*scale;
          if(x<27||x>width-27)continue;
          point(c,x,axis,tint.cyan,4);line(c,x,axis+6,x,axis+19,"#8fe0df77");
          label(c,d===0?"O":Math.abs(d)===f?"F":"2F",x,axis+(bench?50:39),{size:bench?33:18,color:tint.cyan});
        }
        const imageX=lx+result.v*scale;
        const exit=off?width-58:sx;
        const points=[[oy-20*mark,tint.amber],[oy,tint.cyan],[oy+20*mark,tint.rose]];
        points.slice(0,rays>1?3:1).forEach(([y,color],i)=>{
          const hits=rays>1?[axis-37*zoom,axis,axis+37*zoom]:[y,axis];
          const slopeFor=hit=>(hit-y)/(u*scale)-(hit-axis)/(f*scale);
          const travel=Math.max(0,(progress-i*.14)/(1-i*.14));
          if(travel)point(c,ox,y,color,3);
          hits.forEach((hit,j)=>{
            const slope=slopeFor(hit),endY=hit+(exit-lx)*slope;
            trace(c,[[ox,y],[lx,hit],[exit,endY]],color,travel,j===1||bench?2.5:1.7);
            if(virtual&&travel===1)line(c,lx,hit,imageX,axis+(y-axis)*result.m,color,1.4,[6,6]);
          });
          if(virtual&&travel===1)point(c,imageX,axis+(y-axis)*result.m,color,3.2);
        });
      }
      if(rays>1){
        [[tint.amber,"上部"],[tint.cyan,"中部"],[tint.rose,"下部"]].forEach(([color,name],i)=>{
          const x=width-255+i*73;
          point(c,x,37,color,4);label(c,name,x+11,42,{align:"left",size:15,color});
        });
      }
      if(virtual){
        const ix=lx+result.v*scale,iy=axis+(oy-axis)*result.m;
        figure(c,pattern,ix,iy,mark*result.m,tint.rose,{alpha:.46});
        label(c,"虚像",ix,Math.max(45,iy-mark*result.m*26-15),{size:18,color:tint.rose});
        label(c,"观察方向 ←",width-126,350,{size:17,color:tint.white});
        label(c,zoom<1?"缩小视图 · 刻度同步变化":"沿虚线反向看",78,38,{align:"left",size:15,color:tint.ice});
      }
    }
    canvas.setAttribute("aria-label",virtual?(rays?"反向延长线相交，显示物体一侧的直立虚像":"显示物体一侧的直立虚像"):phase==="focus"
      ?"平行光通过凸透镜和可移动光屏"
      :("光具座上的发光体、凸透镜及"+(off?"撤去的光屏":"可移动光屏")+(rays>1?"，显示三个发光点的九条光线":rays?"，显示两条代表光线":"")));
    if(progress<1)invalidate();
  }
}
