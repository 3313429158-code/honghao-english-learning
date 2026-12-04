import {equipment} from "./lens-equipment.js?v=5";
import {node} from "./ui.js?v=4";

const width=1160,height=510,axis=226,origin=580,baseScale=.91,normalScale=11.8;
const tint={ink:"#0b1928",ice:"#a9cadc",white:"#f4f5ef",cyan:"#59e1db",amber:"#ffcc73",rose:"#ffc1d5"};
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
  const outline=shapes[pattern];
  c.beginPath();c.moveTo(...outline[0]);
  outline.slice(1).forEach(p=>c.lineTo(...p));
  c.closePath();c.fill();c.restore();
}
function vector(c,x,y,x1,y1,color){
  const angle=Math.atan2(y1-y,x1-x),mx=x+(x1-x)*.66,my=y+(y1-y)*.66;
  c.fillStyle=color;c.beginPath();c.moveTo(mx+6*Math.cos(angle),my+6*Math.sin(angle));
  c.lineTo(mx-7*Math.cos(angle-.45),my-7*Math.sin(angle-.45));
  c.lineTo(mx-7*Math.cos(angle+.45),my-7*Math.sin(angle+.45));c.fill();
}
function trace(c,coords,color,part){
  const length=coords.slice(1).map(([x,y],i)=>Math.hypot(x-coords[i][0],y-coords[i][1]));
  let available=length.reduce((a,b)=>a+b,0)*part;
  for(let i=0;i<length.length&&available>0;i++){
    const [x,y]=coords[i],[targetX,targetY]=coords[i+1];
    const ratio=Math.min(1,available/length[i]),x1=x+ratio*(targetX-x),y1=y+ratio*(targetY-y);
    line(c,x,y,x1,y1,color,2.7);
    if(ratio>.9&&length[i]>38)vector(c,x,y,x1,y1,color);
    available-=length[i];
  }
}

export function createLensScene(){
  const canvas=node("canvas","lens-canvas");
  canvas.setAttribute("role","img");
  const view=node("div","lens-scene");
  view.append(canvas);
  let state=null,started=0,animation=0;
  const context=canvas.getContext("2d");
  const reduced=matchMedia("(prefers-reduced-motion: reduce)");
  const assets=Object.fromEntries(Object.entries(equipment).map(([name,asset])=>{
    const image=new Image();image.onload=()=>invalidate();image.src="data:image/webp;base64,"+asset.src;
    return [name,image];
  }));
  const observer=new ResizeObserver(()=>invalidate());observer.observe(canvas);
  return {view,canvas,set(next,{animate=false}={}){
    state=next;started=animate&&!reduced.matches?performance.now():0;
    invalidate();
  }};

  function invalidate(){
    if(!animation&&state)animation=requestAnimationFrame(draw);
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
    const {f,u,screen,objectHeight,screenHeight,size,pattern,off,phase,rays}=state;
    const result=lensResult(f,u);
    const observe=phase==="observe"||phase==="practice";
    const virtual=observe&&off&&result.v<0;
    const zoom=virtual?Math.min(1,440/(Math.abs(result.v)*normalScale),151/Math.max(1,result.m*size*6.3)):1;
    const scale=normalScale*zoom;
    const pos=x=>origin+x*scale,ox=pos(-u),sx=pos(screen);
    const oy=axis+(5-objectHeight)*10*zoom,sy=axis+(5-screenHeight)*10*zoom;
    const mark=size/4*zoom;
    const gradient=c.createRadialGradient(557,205,82,582,266,720);
    gradient.addColorStop(0,"#1c3a50");gradient.addColorStop(1,"#0a1727");
    c.fillStyle=gradient;c.fillRect(0,0,width,height);
    for(let x=54;x<width;x+=58)line(c,x,54,x,452,"#87b4c013");
    for(let y=53;y<455;y+=44)line(c,44,y,width-44,y,"#87b4c018");
    line(c,48,axis,width-48,axis,"#a6cada77",1.3,[8,8]);
    const room=assets.room;
    if(room.naturalWidth)c.drawImage(room,46,421,1068,67);
    else line(c,54,447,1106,447,tint.ice,7);
    const tick=zoom<.45?20:zoom<.72?10:5;
    for(let d=-Math.floor(510/scale/tick)*tick;d<=Math.floor(510/scale/tick)*tick;d+=tick){
      const x=pos(d);
      line(c,x,445,x,455,"#d7dfd4a5",1.2);
      label(c,d===0?"O":Math.abs(d),x,480,{size:15,color:tint.white});
    }
    label(c,"cm",1121,480,{size:14,color:tint.ice});
    if(phase==="focus")label(c,"平行光",104,198,{color:tint.amber});
    const sprScale=baseScale*Math.max(.45,zoom),tail=3;
    const parts=phase==="focus"?[[origin,axis,"b","凸透镜"],[sx,sy,"c","光屏"]]
      :[[ox,oy,"a","发光体"],[origin,axis,"b","凸透镜"],...(off?[]:[[sx,sy,"c","光屏"]])];
    for(const [x,y,k] of parts){
      const baseY=virtual?431-(318-164.7+88)*sprScale:axis+tail;
      if(virtual){
        line(c,x,y+82*sprScale,x,428,"#657d8b",6);
        line(c,x-1,y+82*sprScale,x-1,428,"#aebcc0",1.4);
      }
      sprite(c,"base",x,baseY,sprScale);
      sprite(c,k,x,y,sprScale);
    }
    for(const [x,y,key,name] of parts){
      const textX=virtual&&origin-ox<83?x+(key==="a"?-45:45):x;
      line(c,textX,96,x,y-77*sprScale,"#9cbdcf79",1.2);
      label(c,name,textX,82,{size:18,color:tint.white});
    }
    if(phase==="focus"){
      const normResult=axis;
      for(const offset of [-52,-26,0,26,52]){
        const at=axis+offset,t=normResult+offset*(1-screen/f);
        trace(c,[[60,at],[origin,at],[sx,t]],tint.amber,1);
        point(c,sx,t,tint.amber,2.8);
      }
    }else{
      figure(c,pattern,ox,oy,mark,tint.amber,{glow:true});
      if(observe&&!off&&result.v>0&&Number.isFinite(result.v)){
        const mismatch=Math.abs(screen-result.v),observedY=axis+(oy-axis)*(-screen/u);
        const projection=-screen/u*mark;
        if(mismatch<Math.max(13,result.v*.45)||screen>=result.v*.5){
          c.save();c.beginPath();c.rect(sx-67*sprScale,sy-78*sprScale,134*sprScale,154*sprScale);c.clip();
          figure(c,pattern,sx,observedY,projection,"#c25616",{blur:Math.min(13,mismatch*1.8),alpha:mismatch<.65?1:.62});
          c.restore();
        }
      }
      if(rays||virtual){
        for(const d of [-2*f,-f,f,2*f]){
          const x=pos(d);
          point(c,x,axis,tint.cyan,4);line(c,x,axis+6,x,axis+19,"#8fe0df77");
          label(c,Math.abs(d)===f?"F":"2F",x,axis+39,{size:18,color:tint.cyan});
        }
        const imageX=pos(result.v),aTop=oy-16*mark,aMid=oy+14*mark;
        const exit=off?width-58:sx;
        const points=[[aTop,tint.amber],[aMid,tint.rose]];
        points.slice(0,rays>=3?2:1).forEach(([y,color],i)=>{
          const end=(x,lensY,slope)=>[x,lensY+(x-origin)*slope];
          const firstSlope=(axis-y)/(f*scale),middleSlope=(axis-y)/(u*scale);
          const travel=i?Math.max(0,(progress-.16)/.84):progress;
          trace(c,[[ox,y],[origin,y],end(exit,y,firstSlope)],color,travel);
          if(rays>=2||virtual)trace(c,[[ox,y],[origin,axis],end(exit,axis,middleSlope)],i?tint.rose:tint.cyan,travel);
          if(virtual){
            const imageY=axis+(y-axis)*result.m;
            line(c,origin,y,imageX,imageY,color,1.7,[6,6]);
            line(c,origin,axis,imageX,imageY,i?tint.rose:tint.cyan,1.7,[6,6]);
            point(c,imageX,imageY,tint.rose);
          }
        });
      }
      if(virtual){
        const ix=pos(result.v),iy=axis+(oy-axis)*result.m;
        figure(c,pattern,ix,iy,mark*result.m,tint.rose,{alpha:.46});
        label(c,"虚像",ix,Math.max(45,iy-mark*result.m*26-15),{size:18,color:tint.rose});
        label(c,"观察方向 ←",width-126,350,{size:17,color:tint.white});
        label(c,zoom<1?"缩小视图 · 刻度同步变化":"沿虚线反向看",78,38,{align:"left",size:15,color:tint.ice});
      }
    }
    canvas.setAttribute("aria-label",virtual?"反向延长线相交，显示物体一侧的直立虚像":phase==="focus"
      ?"平行光通过凸透镜和可移动光屏"
      :"光具座上的发光体、凸透镜及"+(off?"撤去的光屏":"可移动光屏"));
    if(progress<1)invalidate();
  }
}
