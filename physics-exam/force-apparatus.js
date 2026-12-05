import {cm} from "./force-models.js?v=1";

const W=740,H=342;
const tint={white:"#eaf5f7", muted:"#b7d2da", cyan:"#9bf8ed", warm:"#ffd48b", ink:"#213642", red:"#c34b3d"};
const defs=`<defs>
  <radialGradient id="room" cx=".48" cy=".39" r=".76"><stop stop-color="#2c5064"/><stop offset="1" stop-color="#0a1725"/></radialGradient>
  <linearGradient id="steel"><stop stop-color="#435f73"/><stop offset=".2" stop-color="#a4bdc9"/><stop offset=".47" stop-color="#dbe8e8"/><stop offset=".75" stop-color="#6f8d9b"/><stop offset="1" stop-color="#304a5c"/></linearGradient>
  <linearGradient id="paper" x2=".77" y2="1"><stop stop-color="#f3f6ed"/><stop offset="1" stop-color="#afc8ce"/></linearGradient>
  <linearGradient id="gold"><stop stop-color="#705131"/><stop offset=".32" stop-color="#d0ae6b"/><stop offset=".54" stop-color="#e7c98b"/><stop offset="1" stop-color="#8f6a36"/></linearGradient>
  <linearGradient id="wood" x2="0" y2="1"><stop stop-color="#ca9b63"/><stop offset="1" stop-color="#846044"/></linearGradient>
  <linearGradient id="rubber" x2="0" y2="1"><stop stop-color="#637d89"/><stop offset=".43" stop-color="#243845"/><stop offset="1" stop-color="#14232f"/></linearGradient>
  <linearGradient id="glass"><stop stop-color="#badce6" stop-opacity=".28"/><stop offset=".55" stop-color="#a1c5cd" stop-opacity=".06"/><stop offset="1" stop-color="#bcf1ee" stop-opacity=".37"/></linearGradient>
  <linearGradient id="foam" x2="0" y2="1"><stop stop-color="#edc97d"/><stop offset="1" stop-color="#9c783e"/></linearGradient>
  <linearGradient id="card"><stop stop-color="#e0a55c"/><stop offset=".57" stop-color="#e8bf78"/><stop offset="1" stop-color="#ab7847"/></linearGradient>
  <filter id="soft" x="-.3" y="-.8" width="1.6" height="2.6"><feGaussianBlur stdDeviation="6"/></filter>
</defs>`;

function r(x,y,w,h,fill,radius=0,extra="") {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${fill}" ${extra}/>`;
}
function l(x,y,x1,y1,stroke=tint.muted,width=1,extra="") {
  return `<line x1="${x}" y1="${y}" x2="${x1}" y2="${y1}" stroke="${stroke}" stroke-width="${width}" ${extra}/>`;
}
function e(x,y,rx,ry,fill,extra="") {
  return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${extra}/>`;
}
function p(d,fill,stroke="none",extra="") {
  return `<path d="${d}" fill="${fill}" stroke="${stroke}" ${extra}/>`;
}
function label(x,y,text,{size=18,color=tint.white,anchor="middle"}={}) {
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}">${text}</text>`;
}
function ray(x,y,x1,y1,color,width=3) {
  const a=Math.atan2(y1-y,x1-x)*180/Math.PI;
  const transform=`transform="translate(${x1} ${y1}) rotate(${a})"`;
  return l(x,y,x1,y1,"#18303e",width+2.5)+l(x,y,x1,y1,color,width)+
    p("M0 0L-11 -6L-8 0L-11 6Z",color,"#18303e",transform);
}
function backdrop(w,h) {
  return r(0,0,w,h,"url(#room)")+r(0,h-60,w,60,"#132937")+l(0,h-60,w,h-60,"#8cafbb33");
}
function shadow(x,y,rx) {
  return e(x,y,rx,9,"#080e16af",'filter="url(#soft)"');
}
function svg(description,body) {
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${description}">${defs}${backdrop(W,H)}${body}</svg>`;
}

function verticalMeter(x, value) {
  const zero=75, scale=60;
  const level=zero+value*scale;
  const ticks=Array.from({length:31},(_,i)=>{
    const y=zero+scale*i/10;
    return l(x+7,y,x+(i%5===0?29:18),y,tint.ink,i%5===0?1.8:1)+
      (i%5===0?label(x+53,y+5,(i/10).toFixed(1),{size:15,color:tint.ink}):"");
  }).join("");
  return r(x,49,93,228,"url(#paper)",8,'stroke="#9fafb1" stroke-width="2"')+
    ticks+label(x+74,68,"N",{size:15,color:tint.ink})+
    p(`M${x-5} ${level-6}L${x+17} ${level}L${x-5} ${level+6}Z`,tint.red)+
    l(x+17,level,x+35,level,tint.red,2.25);
}

function gravityChart(rows) {
  const x=m=>458+m/.25*214,y=g=>265-g/2.5*181;
  const measured=new Map(rows.map(row=>[Number.parseFloat(row.values[1]),Number.parseFloat(row.values[2])]));
  const points=[...measured].filter(([m,g])=>Number.isFinite(m)&&Number.isFinite(g)).sort(([m],[n])=>m-n);
  let chart=r(405,37,307,258,"#102635",10,'stroke="#769bab67"')+
    label(453,61,"重力 / N",{size:17})+label(650,323,"质量 / kg",{size:17})+
    l(x(0),y(0),x(.267),y(0))+l(x(0),y(0),x(0),y(2.7));
  for(const g of [0,.5,1,1.5,2,2.5]){
    chart+=l(x(0),y(g),x(.25),y(g),"#9fc4d238")+label(446,y(g)+5,String(g),{size:13,anchor:"end"});
  }
  for(const m of [.05,.10,.15,.20,.25]){
    chart+=l(x(m),y(0),x(m),y(2.5),"#9fc4d233")+label(x(m),285,m.toFixed(2),{size:13});
  }
  if(points.length>1)chart+=p(points.map(([m,g],i)=>(i?"L":"M")+x(m)+" "+y(g)).join(""),"none",tint.cyan,'stroke-width="2.6"');
  return chart+points.map(([m,g])=>e(x(m),y(g),4.8,4.8,tint.cyan)).join("");
}

export function gravityScene(model, rows) {
  const {count,weight}=model;
  const hook=123+weight*16;
  const coil=Array.from({length:11},(_,i)=>{
    const a=64+(hook-64)*i/11,b=64+(hook-64)*(i+1)/11;
    return p(`M165 ${a}C192 ${a},192 ${(a+b)/2},165 ${(a+b)/2}S140 ${b},165 ${b}`,
      "none","#b8cfdb",'stroke-width="2.1"');
  }).join("");
  const masses=Array.from({length:count},(_,i)=>{
    const y=hook+34+i*17;
    return l(165,y-11,165,y+6,"#e8d1aa",2)+r(147,y,36,13,"url(#gold)",3)+
      e(165,y,18,3.8,"#dec58b")+l(151,y+8,179,y+8,"#774d37",1);
  }).join("");
  const body=shadow(161,315,104)+r(57,305,222,11,"url(#steel)",4)+r(76,33,10,273,"url(#steel)",3)+
    l(80,34,165,34,"#91b0bc",7)+e(165,37,6,8,"none",'stroke="#c4dce2" stroke-width="3"')+
    r(133,46,64,150,"url(#glass)",9,'stroke="#aecbd2" stroke-width="2"')+
    r(137,49,55,8,"url(#steel)",3)+coil+l(165,hook,165,hook+18,"#e2eced",2)+
    p(`M165 ${hook+17}q-13 11-1 14q9 2 10-8`,"none","#e2eced",'stroke-width="2.5"')+
    masses+verticalMeter(244,weight)+label(164,292,count?"同规格 50 g 钩码":"挂钩空载",{size:18});
  return svg("测力计指针随钩码总质量变化，右侧图线显示已记录的数据",body+gravityChart(rows));
}

export function cartFallback(model) {
  const {rampShare,height,traveled,slopePart,t,surface,distance}=model;
  const start=260-height*7.5, scale=4.34;
  const x=260-(260-start)*(1-rampShare)+scale*traveled, y=206-Math.max(0,260-x)*.43;
  let track=shadow(374,282,307)+
    p("M76 127L260 206H698V228H76Z","url(#wood)","#c0ad84",'stroke-width="1.8"')+
    p(`M260 201H698V208H260Z`,surface.tint,"#d3c3ab",'stroke-width="1.2"')+
    p("M76 125L260 202","none","#cadbdf",'stroke-width="4"');
  const width=surface.name==="毛巾"?6:surface.name==="棉布"?12:33;
  for(let j=265;j<696;j+=width)track+=l(j,203,j+4,207,"#5d605784");
  const wheelDistance=(x-start)/(260-start+100);
  const wagon=`<g transform="translate(${x} ${y}) rotate(${t<slopePart?19:0})">
    ${r(-58,-38,57,29,"url(#rubber)",5,'stroke="#93afbc"')}${r(-53,-37,44,11,"#2a6786",3)}
    ${[-45,-12].map(cx=>e(cx,-9,8,8,"#15222c",'stroke="#91aab7" stroke-width="2"')+
      l(cx,-9,cx+5*Math.cos(wheelDistance*24),-9+5*Math.sin(wheelDistance*24),"#b7ccd1",2)).join("")}
  </g>`;
  let ruler=l(260,250,694,250);
  for(let j=0;j<=100;j+=2){
    const x=260+j*scale;
    ruler+=l(x,250,x,j%10?255:262);
    if(j%10===0)ruler+=label(x,281,String(j),{size:14});
  }
  if(t>=slopePart)ruler+=l(x,y+5,x,249,tint.cyan,2,'stroke-dasharray="5 4"');
  return svg("小车沿斜面滚下，在带刻度的水平面上滑行",
    track+wagon+ruler+label(324,62,surface.name+" · 释放高度 "+height+" cm",{size:23})+
    (t===1?label(x,188,cm(distance),{size:18,color:tint.cyan}):"")+label(696,315,"cm",{size:16}));
}

export function cardScene(model) {
  const cx=370+model.shift,cy=170;
  const radians=model.angle*Math.PI/180;
  const hook=(x,y)=>[cx+x*Math.cos(radians)-y*Math.sin(radians),cy+x*Math.sin(radians)+y*Math.cos(radians)];
  const left=hook(-86,0),right=hook(86,model.raised?-33:0);
  const dx=model.pullRight?1:-1;
  const body=shadow(cx,cy+25,115)+
    `<g transform="translate(${cx} ${cy}) rotate(${model.angle})">
      ${r(-101,-54,204,113,"#7a4e34",13)}${r(-101,-58,204,110,"url(#card)",12,'stroke="#ffd59e" stroke-width="2"')}
      ${r(-91,-48,185,90,"none",9,'stroke="#94633f66"')}
      ${e(-86,0,6,6,"#455467",'stroke="#f5e4ab" stroke-width="2.5"')}
      ${e(86,0,5,5,"#7d614a",'stroke="#dfc796"')}
      ${e(86,-33,5,5,"#7d614a",'stroke="#dfc796"')}
      ${e(86,model.raised?-33:0,6,6,"#455467",'stroke="#f5e4ab" stroke-width="2.5"')}
      ${label(0,-20,"轻质卡片",{size:21,color:tint.ink})}
    </g>`;
  const vectors=ray(...left,left[0]-model.left*54,left[1],tint.cyan)+
    ray(...right,right[0]+dx*model.right*54,right[1],tint.warm);
  return svg("光滑平面上俯视小卡片，两支箭头显示两个拉力的方向和作用线",
    r(36,56,670,220,"#43647844",20,'stroke="#abcad257"')+
    l(52,cy,689,cy,"#b5d4da3e",1,'stroke-dasharray="5 7"')+
    body+vectors+label(172,54,"A 点 "+model.left+" N",{color:tint.cyan,size:19})+
    label(561,54,"B 点 "+model.right+" N",{color:tint.warm,size:19})+
    label(370,308,"俯视 · 卡片在光滑水平面上",{size:17}));
}

function horizontalMeter(x,y,reading) {
  const start=x+12, step=4.5;
  const marker=start+reading/.2*step;
  const ticks=Array.from({length:26},(_,i)=>{
    const at=start+i*step;
    return l(at,y+8,at,y+(i%5?14:21),tint.ink,1)+
      (i%5===0?label(at,y+36,String(i/5),{size:12,color:tint.ink}):"");
  }).join("");
  return r(x-5,y-4,150,48,"url(#steel)",9,'stroke="#7898a9" stroke-width="2"')+
    r(x+3,y+4,133,35,"url(#paper)",4)+ticks+
    p(`M${marker-4} ${y+5}h8l-4 11Z`,tint.red)+label(x+132,y+35,"N",{size:12,color:tint.ink})+
    e(x+152,y+21,7,7,"none",'stroke="#c6d8db" stroke-width="2.5"');
}
export function frictionScene(model, active) {
  const {surface,top,surfaceName,distanceShare,friction,pull}=model;
  const textured=surface==="cloth";
  const x=109+distanceShare*239, base=206;
  const panel=shadow(370,239,323)+r(36,base,669,23,textured?"#866f67":"url(#wood)",4)+
    r(36,base,669,5,textured?"#b78172":"#dca971",2);
  let grain="";
  for(let i=0;i<60;i++){
    const gx=48+i*10.8;
    grain+=l(gx,base+8+i%4,gx+(textured?5:21),base+8+i%4+(textured?3:0),textured?"#d1a0929e":"#79573793");
  }
  const block=shadow(x+47,base+3,58)+r(x,base-52,97,51,"url(#wood)",6,'stroke="#dac4a5" stroke-width="1.5"')+
    p(`M${x} ${base-52}l12 -8h93l-8 8Z`,"#d6aa72","#c4a581")+
    p(`M${x+97} ${base-52}l8 -8v50l-8 10Z`,"#846043","#ab885f")+
    label(x+48,base-20,"木块 4 N",{size:16,color:tint.ink})+
    (top?r(x+19,base-91,61,31,"url(#steel)",5)+label(x+49,base-70,"4 N",{size:16,color:tint.ink}):"");
  const gaugeX=x+146, gaugeY=base-58;
  const thread=l(x+102,base-36,gaugeX-6,base-36,"#e0d9ad",3)+e(x+103,base-36,5,5,"none",'stroke="#dce5d5" stroke-width="2"');
  const arrows=active?
    ray(x+39,268,x+39-friction*19,268,tint.cyan)+
    ray(x+57,268,x+57+pull*19,268,tint.warm)+
    label(229,306,"滑动摩擦力",{size:17,color:tint.cyan})+label(509,306,"水平拉力",{size:17,color:tint.warm}):"";
  return svg("木块、可更换表面与水平弹簧测力计，向左和向右的箭头分别表示摩擦力和拉力",
    panel+grain+block+thread+horizontalMeter(gaugeX,gaugeY,active?pull:0)+arrows+
    label(493,83,"测力计量程 0–5 N · 每格 0.2 N",{size:17})+
    label(131,83,"水平面 · "+surfaceName,{size:20})+
    l(74,base+24,650,base+24,"#6c919e5c"));
}

export function pressureScene(model) {
  const {wide,weight,gap,indent}=model;
  const baseY=166, bodyDepth=indent*6, topY=baseY+bodyDepth-gap;
  const half=wide?79:41, x=322,left=x-half,right=x+half;
  const profile=`M89 ${baseY}H${left-34}Q${left-20} ${baseY} ${left} ${baseY+bodyDepth}H${right}
    Q${right+20} ${baseY} ${right+34} ${baseY}H557V292H89Z`;
  const pad=shadow(325,298,236)+p("M89 166l27 -17h470l-29 17Z","#f2cf86","#d2a65f")+
    p("M557 166l29 -17v121l-29 22Z","#997344","#b78d56")+
    p(profile,"url(#foam)","#e5bd76",'stroke-width="2"');
  const texture=`<defs><clipPath id="foam-clip">${p(profile,"white")}</clipPath></defs>
    <g clip-path="url(#foam-clip)">${Array.from({length:145},(_,i)=>
      e(90+(i*47)%467,170+(i*67)%120,i%7===0?3:1+(i%3)*.4,i%11===0?2.9:1.3,
        i%5===0?"#ffe1a480":"#926b3c70")).join("")}</g>`;
  const h=wide?48:78,y=topY-h;
  const block=r(left,y,half*2,h,"url(#steel)",4,'stroke="#d1dfe0" stroke-width="1.5"')+
    p(`M${left} ${y}l18 -12h${2*half}l-18 12Z`,"#afcad0","#d0e2e2")+
    p(`M${right} ${y}l18 -12v${h}l-18 12Z`,"#64828e","#9fb7bf")+
    l(left,topY,right,topY,"#eac680",2.6)+label(x,y+h*.60,wide?"宽面朝下":"窄面朝下",{color:tint.ink,size:17})+
    (weight===8?r(x-25,y-37,56,26,"url(#gold)",3)+e(x+3,y-37,27,6,"#e0ca96")+
      label(x+3,y-19,"+4 N",{color:tint.ink,size:15}):"");
  let markers=r(604,baseY-17,86,121,"url(#paper)",8,'stroke="#90a8b3" stroke-width="2"')+
    label(650,131,"凹陷 / mm",{size:16});
  for(let i=0;i<=15;i++){
    const yy=baseY+i*6;
    markers+=l(613,yy,i%3===0?637:625,yy,tint.ink)+
      (i%3===0?label(661,yy+5,String(i),{size:14,color:tint.ink}):"");
  }
  const ruler=l(64,baseY,601,baseY,"#9fece3",1.5,'stroke-dasharray="7 5"');
  const marker=gap===0?l(right,topY,613,baseY+bodyDepth,tint.warm,1.6,'stroke-dasharray="5 5"')+
    p(`M601 ${baseY+bodyDepth-6}L615 ${baseY+bodyDepth}L601 ${baseY+bodyDepth+6}Z`,tint.red):"";
  return svg("同一块海绵、可翻转的压块与凹陷标尺，虚线标出未受压的位置",
    pad+texture+ruler+block+markers+marker+label(132,143,"原表面",{size:17,color:tint.cyan})+
    label(328,324,"同一块海绵",{size:18}));
}
