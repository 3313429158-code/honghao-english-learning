import {arrow,colors as C,dot,figure,line,plot,text} from "./ui.js?v=4";

const radians=degrees=>degrees*Math.PI/180;

export const scenes={
  7:["冰升温和熔化的温度变化",melting],
  9:["随入射角和镜面变化的反射光路",reflection],
  11:["随介质和入射角变化的反射及折射光路",refraction],
  30:["浸没物体受到的浮力与重力",floating],
  82:["交流电压随时间变化的波形",alternator],
};

export function variableScene(id){
  if(!scenes[id])return null;
  const [label,render]=scenes[id];
  const fig=figure(label,620,275);
  return {wrap:fig.wrap,draw(settings,results){
    fig.clear();render(fig,settings,results);
  }};
}

function melting(fig,[,,initial,now],[warm,plateau]) {
  const xmax=Math.max(5,Math.ceil(Math.max(now,warm+plateau)/5)*5);
  const axes=plot(fig,{xmax,xstep:xmax>20?10:5,ymin:-20,ymax:5,ystep:5,xLabel:"时间 / min",yLabel:"温度 / ℃"},[
    {points:[[0,initial],[warm,0],[warm+plateau,0]],color:C.cyan},
  ]);
  const time=Math.min(now,warm+plateau),temperature=now<warm?initial*(1-now/warm):0;
  dot(fig.picture,axes.X(time),axes.Y(temperature),5.5,C.gold);
}

function reflection({picture:c},[incident,mirror,distance],[,,deflection,shift]){
  const x=310,y=196,l=145,b=radians(mirror),a=radians(incident),exit=radians(incident+2*mirror);
  line(c,x-180*Math.cos(b),y-180*Math.sin(b),x+180*Math.cos(b),y+180*Math.sin(b),C.white,5);
  line(c,x,y,x+128*Math.sin(b),y-128*Math.cos(b),C.muted,1.4,[6,4]);
  arrow(c,x-l*Math.sin(a),y-l*Math.cos(a),x,y,C.gold,3);
  arrow(c,x,y,x+l*Math.sin(exit),y-l*Math.cos(exit),C.cyan,3);
  const normal=radians(incident);
  const sx=x+distance*1.65*Math.sin(normal),sy=y-distance*1.65*Math.cos(normal);
  line(c,sx-80*Math.cos(normal),sy-80*Math.sin(normal),sx+80*Math.cos(normal),sy+80*Math.sin(normal),C.muted,2);
  const offset=shift*1.65;
  dot(c,sx+offset*Math.cos(normal)*Math.sign(mirror),sy+offset*Math.sin(normal)*Math.sign(mirror),4,C.cyan);
  text(c,"原接收屏",sx+84*Math.cos(normal),sy+84*Math.sin(normal),C.muted,15,"left");
  text(c,"入射光",105,85,C.gold);text(c,"反射光",500,85,C.cyan);
  text(c,"反射方向偏转 "+deflection+"°",310,248,C.white);
}

function refraction({picture:c,width},[n1,n2,a],[,refracted]){
  const x=310,y=134,l=105,t=radians(a);
  const medium={1:"空气",1.33:"水",1.5:"玻璃"};
  const fill={1:"#294c63",1.33:"#215d76",1.5:"#36546b"};
  c.fillStyle=fill[n1];c.fillRect(0,0,width,y);
  c.fillStyle=fill[n2];c.fillRect(0,y,width,y+7);
  line(c,0,y,width,y,C.white,1.5);
  line(c,x,15,x,258,C.muted,1.4,[7,5]);
  arrow(c,x-l*Math.sin(t),y-l*Math.cos(t),x,y,C.gold,3);
  arrow(c,x,y,x+l*Math.sin(t),y-l*Math.cos(t),C.coral,2);
  if(typeof refracted==="number"){
    const r=radians(refracted);
    arrow(c,x,y,x+l*Math.sin(r),y+l*Math.cos(r),C.cyan,3);
  }else text(c,"全反射",430,208,C.cyan);
  text(c,medium[n1],35,48);text(c,medium[n2],35,224);
  text(c,"法线",x+13,24,C.muted,14,"left");
  text(c,"入射光",140,89,C.gold);text(c,"反射光",480,89,C.coral);
  if(typeof refracted==="number")text(c,"折射光",490,218,C.cyan);
  dot(c,x,y,4,C.white);
}

function floating({picture:c},[rho,volume],[,buoyancy,gravity,tendency]){
  const x=310,y=142,size=36*Math.cbrt(volume/100);
  c.fillStyle=rho===800?"#5a624e":rho===1200?"#285e7e":"#226583";
  c.fillRect(119,66,382,185);
  line(c,118,44,118,251,C.white);
  line(c,118,251,502,251,C.white);
  line(c,502,251,502,44,C.white);
  line(c,119,66,501,66,C.cyan);
  c.fillStyle="#e2a866";c.fillRect(x-size/2,y-size/2,size,size);
  arrow(c,x,y-10,x,y-30-34*buoyancy,C.cyan,3);
  arrow(c,x,y+10,x,y+30+34*gravity,C.coral,3);
  text(c,"浮力",210,106,C.cyan);text(c,"重力",410,192,C.coral);
  text(c,"松手后 "+tendency,310,35,C.white);
}

function alternator(fig,settings,[frequency,peak]){
  const limit=2**Math.ceil(Math.log2(Math.max(.125,peak)));
  const values=Array.from({length:201},(_,i)=>[i/800,peak*Math.sin(2*Math.PI*frequency*i/800)]);
  plot(fig,{xmax:.25,xstep:.05,ymin:-limit,ymax:limit,ystep:limit/2,xLabel:"时间 / s",yLabel:"电压 / V"},[
    {points:values,color:C.gold,dots:false},
  ]);
}
