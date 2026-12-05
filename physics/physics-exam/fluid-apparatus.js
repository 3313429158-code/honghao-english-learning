import {force,cm,volume,floatGeometry,cuboidHeight,cuboidSurface,probeScale} from "./fluid-models.js?v=1";

const W=740,H=350;
const ink="#213642", ice="#d5edf1", muted="#a4c4cf", cyan="#93f3e5", gold="#ffd28c";
const defs=`<defs>
  <radialGradient id="room" cx=".51" cy=".39" r=".73"><stop stop-color="#2b5367"/><stop offset="1" stop-color="#091521"/></radialGradient>
  <linearGradient id="metal"><stop stop-color="#476579"/><stop offset=".25" stop-color="#b8cfd8"/><stop offset=".54" stop-color="#e6eae4"/><stop offset=".78" stop-color="#8198a3"/><stop offset="1" stop-color="#365263"/></linearGradient>
  <linearGradient id="case" x2="0" y2="1"><stop stop-color="#839ea9"/><stop offset=".38" stop-color="#405e6e"/><stop offset="1" stop-color="#172d3d"/></linearGradient>
  <linearGradient id="glass"><stop stop-color="#d8f0f1" stop-opacity=".57"/><stop offset=".22" stop-color="#97bfcc" stop-opacity=".19"/><stop offset=".72" stop-color="#a4d9e2" stop-opacity=".08"/><stop offset="1" stop-color="#d2f1f1" stop-opacity=".4"/></linearGradient>
  <linearGradient id="water" x2="0" y2="1"><stop stop-color="#50cbe0" stop-opacity=".54"/><stop offset="1" stop-color="#215473" stop-opacity=".71"/></linearGradient>
  <linearGradient id="salt" x2="0" y2="1"><stop stop-color="#53d9c0" stop-opacity=".52"/><stop offset="1" stop-color="#286257" stop-opacity=".74"/></linearGradient>
  <linearGradient id="brass"><stop stop-color="#8d6333"/><stop offset=".43" stop-color="#d8bb7b"/><stop offset=".69" stop-color="#bc9157"/><stop offset="1" stop-color="#5d422d"/></linearGradient>
  <linearGradient id="dial"><stop stop-color="#d4e3df"/><stop offset=".44" stop-color="#fffdf3"/><stop offset="1" stop-color="#bdcfd0"/></linearGradient>
  <linearGradient id="rose"><stop stop-color="#ffb6b0"/><stop offset=".45" stop-color="#e36c75"/><stop offset="1" stop-color="#a83951"/></linearGradient>
  <filter id="shadow" x="-.3" y="-.8" width="1.6" height="2.6"><feGaussianBlur stdDeviation="6"/></filter>
</defs>`;

function r(x,y,w,h,color,radius=0,attrs=""){
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${radius}" fill="${color}" ${attrs}/>`;
}
function l(x,y,x1,y1,color=muted,width=1,attrs=""){
  return `<line x1="${x}" y1="${y}" x2="${x1}" y2="${y1}" stroke="${color}" stroke-width="${width}" ${attrs}/>`;
}
function e(x,y,rx,ry,color,attrs=""){
  return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}" ${attrs}/>`;
}
function p(d,color,stroke="none",attrs=""){
  return `<path d="${d}" fill="${color}" stroke="${stroke}" ${attrs}/>`;
}
function text(x,y,label,{size=18,color=ice,anchor="middle"}={}){
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}">${label}</text>`;
}
function ray(x,y,x1,y1,color){
  const angle=Math.atan2(y1-y,x1-x)*180/Math.PI;
  return l(x,y,x1,y1,"#1b3745",5)+l(x,y,x1,y1,color,2.7)+
    p("M0 0L-10 -5L-7 0L-10 5Z",color,"#1b3745",`transform="translate(${x1} ${y1}) rotate(${angle})"`);
}
function svg(name,content){
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${name}">${defs}
    ${r(0,0,W,H,"url(#room)")}${r(0,297,W,53,"#132935")}${l(0,297,W,297,"#587c8e70")}${content}</svg>`;
}
function shadow(x,y,w){
  return e(x,y,w,8,"#020d17d4",'filter="url(#shadow)"');
}
function fluidFill(fluid){
  return fluid.name==="水"?"url(#water)":"url(#salt)";
}

function tank(x,y,w,h,surface,fluid){
  const bottom=y+h,right=x+w;
  const back=shadow(x+w/2,bottom+11,w*.55)+
    p(`M${x} ${y}l24 -15h${w}l-24 15Z`,"#a1dbe536","#c0edf181")+
    p(`M${right} ${y}l24 -15v${h}l-24 15Z`,"#8fd2d343","#c0edf181")+
    r(x,y,w,h,"url(#glass)",5,'stroke="#bfe4e9" stroke-opacity=".75" stroke-width="2"');
  if(surface>=bottom)return {back,liquid:""};
  const liquid=r(x+2,surface,w-4,Math.max(0,bottom-surface-2),fluidFill(fluid),2)+
    p(`M${x+2} ${surface}l22 -12h${w-2}l-22 12Z`,"#83e2e740","#b5f4f28b")+
    l(x,surface,right,surface,"#a9f5ee",2)+l(x+7,y+11,x+7,bottom-7,"#daf2f19c",2.6)+
    l(x+2,bottom-1,right-2,bottom-1,"#bddee1",2);
  return {back,liquid};
}

export function manometerScene(model){
  const {depth,fluid,face,angle,delta}=model;
  const centerX=236,waterY=110,probeY=waterY+depth*probeScale;
  const left=502,right=653,base=290,scale=9.1;
  const leftY=base-(12-delta/2)*scale,rightY=base-(12+delta/2)*scale;
  const bath=tank(46,83,360,217,waterY,fluid);
  const hose=p(`M${centerX} ${probeY}C${centerX+45} ${probeY-13},302 29,353 34S458 58,${left} 68`,
    "none","#243b45",'stroke-width="12" stroke-linecap="round"')+
    p(`M${centerX} ${probeY-1}C${centerX+45} ${probeY-14},302 28,353 33S458 57,${left} 67`,
      "none","#c8a681",'stroke-width="8" stroke-linecap="round"');
  const curve=(a,b)=>`M${left} ${a}V278Q${left} 310 ${left+29} 310H${right-29}Q${right} 310 ${right} 278V${b}`;
  let ticks="";
  for(let i=0;i<=24;i++){
    const y=base-i*scale;
    ticks+=l(558,y,i%4?564:575,y,"#49606b",1.15);
    if(i%4===0)ticks+=text(593,y+5,String(i),{size:14,color:ink});
  }
  const manometer=shadow(578,325,94)+r(545,64,68,234,"url(#dial)",4)+
    p(curve(67,66),"none","#adc6cf",'stroke-width="17" stroke-linecap="round"')+
    p(curve(67,66),"none","#294353",'stroke-width="10" stroke-linecap="round"')+
    p(curve(leftY,rightY),"none","url(#rose)",'stroke-width="10" stroke-linecap="butt"')+
    l(left-6,leftY,left+6,leftY,"#ffd8cf",2)+l(right-6,rightY,right+6,rightY,"#ffd8cf",2)+
    l(left+10,leftY,560,leftY,"#ffb7b0",1.5,'stroke-dasharray="4 3"')+
    l(608,rightY,right-8,rightY,"#ffb7b0",1.5,'stroke-dasharray="4 3"')+
    ticks+text(578,57,"cm",{size:16})+text(654,51,"开口",{size:15})+text(579,342,"U 形管压强计",{size:17});
  const probe=`<g class="probe-handle" transform="translate(${centerX} ${probeY}) rotate(${angle})">
  ${r(-24,0,48,15,"url(#metal)",5,'stroke="#e4f1ee"')}${e(0,0,24,6,"#785867",'stroke="#ffc4b4" stroke-width="2"')}
  ${l(-17,0,17,0,"#eec7c1",1.2)}${e(0,1,32,25,"transparent")}
  </g>`;
  const far=face==="right"?76:58;
  return svg("玻璃水槽内可移动的膜片探头、软管和红色 U 形管液柱",
    bath.back+bath.liquid+hose+probe+manometer+
    l(110,waterY,110,probeY,"#e7f5ee",1.4,'stroke-dasharray="5 3"')+
    l(101,probeY,centerX-far,probeY,"#e3f6ee82",1.3)+
    text(153,Math.max(136,(waterY+probeY)/2-8),cm(depth),{color:cyan,size:17})+
    text(351,139,fluid.name,{size:19})+text(314,Math.min(295,probeY+38),"膜片探头",{size:17}));
}

function measureVertical(x,y,value,{maximum=4,scale=29,cut=.2}={}){
  const top=y+16,bottom=top+maximum*scale;
  let ticks="";
  for(let i=0;i<=Math.round(maximum/cut);i++){
    const n=i*cut, yy=top+n*scale;
    const big=Math.abs(Math.round(n)-n)<.001;
    ticks+=l(x+10,yy,x+(big?34:23),yy,ink,big?1.8:1);
    if(big)ticks+=text(x+50,yy+5,String(Math.round(n)),{color:ink,size:15});
  }
  const py=top+value*scale;
  return r(x,y,79,bottom-y+17,"url(#case)",10,'stroke="#a1bdc7" stroke-width="1.5"')+
    r(x+6,y+7,66,bottom-y+4,"url(#dial)",6)+ticks+
    text(x+63,y+20,"N",{color:ink,size:15})+
    p(`M${x+6} ${py-6}L${x+21} ${py}L${x+6} ${py+6}Z`,"#c6493f")+
    l(x+20,py,x+34,py,"#c6493f",2.2);
}

export function syringeScene(model,ready){
  const {size,sealed,indicated,travel,length}=model;
  const y=174, thick=size===5?60:87;
  const end=357,start=145, piston=start+18+(ready?52:travel*65);
  const meterX=418+travel*38, meterY=132, met0=meterX+18;
  const face=sealed?r(109,y-9,20,18,"#ad544c",3,'stroke="#ffc4a6" stroke-width="1.6"'):
    (travel>0?ray(50,y,103,y,cyan):"");
  let ruler="",meterTicks="";
  for(let i=0;i<=10;i++){
    const at=start+16+i*17.2;
    ruler+=l(at,y-thick/2+4,at,y-thick/2+(i%2?12:20),"#d6e9eb",1.2);
    if(i%2===0)ruler+=text(at,y-thick/2+37,String(i*size/10),{size:13});
  }
  for(let i=0;i<=25;i++){
    const at=met0+i*7.2;
    meterTicks+=l(at,meterY+13,at,meterY+(i%5?20:28),ink,i%5?1:1.5);
    if(i%5===0)meterTicks+=text(at,meterY+49,String(i),{size:15,color:ink});
  }
  const bar=met0+indicated*7.2;
  const barrel=shadow(259,242,145)+r(start,y-thick/2,end-start,thick,"url(#glass)",11,'stroke="#c7e1e7" stroke-width="2"')+
    e(end,y,13,thick/2,"url(#glass)",'stroke="#b2d4df" stroke-width="1.8"')+
    e(start+1,y,11,thick/2-3,"url(#glass)",'stroke="#c3dce0" stroke-width="1.3"')+
    r(124,y-6,25,12,"url(#metal)",3)+face+
    r(piston-6,y-thick/2+3,13,thick-6,"#203644",4,'stroke="#a7c5c9" stroke-width="1.1"')+
    r(piston+8,y-5,meterX-piston-28,10,"url(#metal)",3)+
    r(meterX-29,y-22,6,44,"url(#metal)",3)+r(end+6,y-thick/2-13,9,thick+26,"url(#metal)",4)+ruler;
  const gauge=r(meterX,meterY,226,64,"url(#metal)",9,'stroke="#b6c9c9" stroke-width="1.5"')+
    r(meterX+9,meterY+7,204,48,"url(#dial)",5)+meterTicks+
    text(meterX+216,meterY+50,"N",{size:14,color:ink})+
    p(`M${bar-5} ${meterY+9}H${bar+5}L${bar} ${meterY+24}Z`,"#b9413b")+
    e(meterX+227,y,7,7,"none",'stroke="#d6e4e3" stroke-width="2"')+
    l(meterX-23,y,meterX,y,"#d0dfe1",2);
  return svg("水平无针注射器、管口与相连的弹簧测力计",
    r(100,234,588,30,"url(#case)",7)+barrel+gauge+
    text(235,78,size+" mL 注射器",{size:22})+text(551,104,"起动拉力",{size:19})+
    text(112,222,sealed?"已堵管口":"管口敞开",{size:17,color:sealed?gold:cyan})+
    l(start+16,282,start+188,282,cyan,1.3)+l(start+16,277,start+16,287,cyan)+l(start+188,277,start+188,287,cyan)+
    text(260,309,"有刻度部分长度 "+length+" cm",{size:18})+
    (ready?text(539,286,"先将活塞推到零刻线",{size:17}):text(549,295,"水平向右拉",{size:16,color:cyan})));
}

function block(x,y,w,h,name=""){
  return p(`M${x} ${y}l12 -8h${w}l-12 8Z`,"#d9b37b","#e0c38e")+
    p(`M${x+w} ${y}l12 -8v${h}l-12 8Z`,"#9b6f40","#d7af6e")+
    r(x,y,w,h,"url(#brass)",5,'stroke="#e3cb93" stroke-width="1.3"')+
    (name?text(x+w/2,y+h*.57,name,{size:16,color:ink}):"");
}
export function buoyancyScene(model){
  const {blockTop,fluid,displaced,tension}=model;
  const bath=tank(253,98,383,211,cuboidSurface,fluid), bx=433,w=77;
  const box=`<g class="block-handle">${block(bx,blockTop,w,cuboidHeight,"金属块")}</g>`;
  const rig=shadow(166,312,124)+r(55,302,243,13,"url(#metal)",4)+
    r(73,25,10,282,"url(#metal)",3)+r(74,26,400,8,"url(#metal)",4)+
    r(460,32,28,26,"url(#glass)",6,'stroke="#adcdd0" stroke-width="1.5"')+
    p("M474 32q12 3 0 6t0 6t0 6t0 6","none","#c6dee1",'stroke-width="1.6"')+
    p(`M474 56V${blockTop-5}q0 5 -7 5`,"none","#d9ebee",'stroke-width="2"')+
    l(217,91,446,60,"#adced277",1,'stroke-dasharray="5 5"');
  return svg("测力计、支架、可调浸入深度的金属块与透明水槽",
    rig+bath.back+box+bath.liquid+
    r(bx,blockTop,w+5,cuboidHeight,"transparent",2,'class="block-handle"')+
    measureVertical(138,83,tension)+
    text(177,66,"测力计",{size:18})+text(180,252,force(tension),{color:cyan,size:22})+
    text(563,130,fluid.name,{size:21})+text(575,283,"排开 "+volume(displaced),{size:18,color:cyan}));
}

export function overflowScene(model,running){
  const surface=150, by=surface-62+model.penetration*62;
  const tank1=tank(204,113,233,186,surface,model.fluid);
  const cupY=211,cupHeight=77,cupSurface=cupY+cupHeight-58*model.submersion;
  const cup=tank(500,cupY,90,cupHeight,cupSurface,model.fluid);
  const overflow=p("M434 151Q467 153 516 194L554 202","none","#c6e2e6",'stroke-width="12" stroke-linecap="round"')+
    p("M434 152Q467 154 516 195L554 202","none","#486877",'stroke-width="7" stroke-linecap="round"')+
    (running&&model.submersion>0?p(`M554 203Q550 233 548 ${Math.min(cupSurface,275)}`,"none","#92ebe4",'stroke-width="4"'):"");
  return svg("溢水杯、金属块、测力计与接液杯，排出的液体流入右侧杯中",
    shadow(556,324,78)+r(480,289,132,36,"url(#case)",5)+r(493,299,106,20,"url(#dial)",3)+
    text(546,314,force(model.cup),{color:ink,size:16})+
    l(99,320,99,35,muted,7)+l(99,36,318,36,muted,6)+
    l(317,36,317,by,ice,2)+measureVertical(106,78,model.tension)+
    tank1.back+block(288,by,59,62,"物块")+tank1.liquid+overflow+cup.back+cup.liquid+
    text(322,333,"溢水杯",{size:18})+text(553,182,"接液杯",{size:18})+
    text(143,254,force(model.tension),{size:18,color:cyan}));
}

export function floatScene(model){
  const {surface,bottom,height}=floatGeometry;
  const bath=tank(60,93,385,bottom-93,surface,{name:"水"});
  const settle=shadow(257,bottom+9,104)+r(102,bottom,300,8,"url(#case)",3)+
    Array.from({length:18},(_,i)=>l(107+i*16,bottom+6,114+i*16,bottom+1,"#aecaD1",1.1)).join("");
  const mid=162,xG=608,xF=515,xN=683,px=255;
  const forcePane=r(476,66,236,219,"#152b38",12,'stroke="#82aaba70"')+
    text(596,98,"盒子的当前受力",{size:20})+
    ray(xF,mid,xF,mid-52*model.buoyancy,cyan)+
    ray(xG,mid,xG,mid+52*model.gravity,gold)+
    (model.support>0?ray(xN,mid,xN,mid-52*model.support,"#ffc6bb"):"")+
    text(xF,251,"浮力",{size:15,color:cyan})+text(xG,251,"重力",{size:15,color:gold})+
    (model.support>0?text(xN,251,"支持",{size:14,color:"#ffc6bb"}):"");
  return svg("同一盒子从水下释放，右侧箭头显示浮力、重力以及沉底后的支持力",
    bath.back+settle+block(px-44,model.y,88,height,model.mass+" g")+bath.liquid+forcePane+
    l(61,surface,445,surface,"#adecfa",2)+text(360,114,"水面",{size:18,color:cyan})+
    text(241,319,"100 cm³ 密封盒 · 水槽",{size:18}));
}
