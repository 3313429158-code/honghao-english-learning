import {reading,densityNumber,fluidSamples} from "./energy-models.js?v=1";

const W=740,H=350;
const ink="#253845", ice="#e2f4f5", muted="#a5c9d1", mint="#9bf1e9", gold="#ffd087";
const defs=`<defs>
  <radialGradient id="room" cx=".53" cy=".43" r=".75"><stop stop-color="#315164"/><stop offset="1" stop-color="#0a1621"/></radialGradient>
  <linearGradient id="steel"><stop stop-color="#445d70"/><stop offset=".28" stop-color="#c1d5da"/><stop offset=".55" stop-color="#e0e9e7"/><stop offset=".83" stop-color="#7a97a3"/><stop offset="1" stop-color="#365163"/></linearGradient>
  <linearGradient id="iron" x2="0" y2="1"><stop stop-color="#7b94a3"/><stop offset=".42" stop-color="#3f5869"/><stop offset="1" stop-color="#223748"/></linearGradient>
  <linearGradient id="glass"><stop stop-color="#c9eff0" stop-opacity=".6"/><stop offset=".2" stop-color="#88c3d0" stop-opacity=".24"/><stop offset=".68" stop-color="#a6ced6" stop-opacity=".09"/><stop offset="1" stop-color="#c0e7e9" stop-opacity=".56"/></linearGradient>
  <linearGradient id="water" x2=".14" y2="1"><stop stop-color="#69d7dc" stop-opacity=".6"/><stop offset="1" stop-color="#1b576e" stop-opacity=".78"/></linearGradient>
  <linearGradient id="brass"><stop stop-color="#896235"/><stop offset=".25" stop-color="#ba945d"/><stop offset=".5" stop-color="#edc993"/><stop offset="1" stop-color="#7b553a"/></linearGradient>
  <linearGradient id="wood" x2="0" y2="1"><stop stop-color="#d8ae76"/><stop offset="1" stop-color="#8c6247"/></linearGradient>
  <linearGradient id="sand" x2=".12" y2="1"><stop stop-color="#deb67d"/><stop offset="1" stop-color="#a37951"/></linearGradient>
  <linearGradient id="dial"><stop stop-color="#f3f4e8"/><stop offset="1" stop-color="#b9cfd3"/></linearGradient>
  <radialGradient id="sphere" cx=".3" cy=".22" r=".8"><stop stop-color="#eef3ed"/><stop offset=".48" stop-color="#a2b4bd"/><stop offset="1" stop-color="#3d5365"/></radialGradient>
  <filter id="shadow" x="-.33" y="-.9" width="1.66" height="2.8"><feGaussianBlur stdDeviation="6"/></filter>
</defs>`;

function r(x,y,w,h,color,rx=0,attrs=""){
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${color}" ${attrs}/>`;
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
function shadow(x,y,width){
  return e(x,y,width,9,"#08101bc4",'filter="url(#shadow)"');
}
function svg(desc,drawing){
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${desc}">${defs}
    ${r(0,0,W,H,"url(#room)")}${r(0,300,W,50,"#142837")}${l(0,300,W,300,"#789dae42")}${drawing}</svg>`;
}

export function densityScene(m,phase){
  const floor=307,water=137,scale=10,bottom=water+m.immersion*scale-m.displacement;
  const x=251, top=bottom-177;
  const stable=phase==="observed", known=m.sample!=="unknown";
  const vessel=shadow(265,floor+11,199)+p("M58 91l26 -15h337l-26 15Z","#c1eced42","#b7e0e4")+
    p(`M395 91l26 -15v216l-26 15Z`,"#8ebbc345","#a2d0d4")+
    r(58,91,337,floor-91,"url(#glass)",7,'stroke="#b4dce0" stroke-width="2"');
  const tube=r(x-14,top,28,149,"url(#glass)",8,'stroke="#f3f5e5" stroke-width="2"')+
    p(`M${x-14} ${bottom-40}q-10 6 -10 18v7q0 15 24 15t24-15v-7q0-12-10-18Z`,
      "url(#glass)","#e3ebc8",'stroke-width="1.8"')+
    r(x-15,bottom-21,30,15,"url(#brass)",4)+
    [0,1,2,3,4,5].map(i=>e(x-11+i%3*11,bottom-11-Math.floor(i/3)*6,3.3,3.3,"#493c38")).join("")+
    l(x-8,top+13,x-8,bottom-49,"#edfff1a1",2);
  const liquid=r(61,water,332,floor-water-2,"url(#water)")+
    p("M59 137l25 -13h334l-23 13Z","#75dae449","#a8f3ee8a")+
    l(59,water,395,water,"#b0f5ec",2)+l(66,102,66,299,"#caedf0ab",2.6);
  let ruler=l(158,bottom,158,bottom-17*scale,muted,1.3);
  for(let i=0;i<=17;i++){
    const y=bottom-i*scale;
    ruler+=l(158,y,i%2?170:177,y,muted,i%2?1:1.6);
    if(i%2===0)ruler+=text(143,y+4,String(i),{size:14});
  }
  const marked=[...m.marks].sort(([,a],[,b])=>a-b).map(([id,length])=>{
    const y=bottom-length*scale;
    return l(x-13,y,x+14,y,gold,2.5)+l(x+14,y,327,y,gold,1.5)+
      text(335,y+5,densityNumber(fluidSamples[id].rho),{color:gold,anchor:"start",size:16});
  }).join("");
  const markCount=m.marks.size;
  const right=r(439,79,259,221,"#142b38",12,'stroke="#7ba5b477"')+
    text(568,109,"平视液面",{size:22})+
    l(459,155,675,155,"#599da5",1.5,'stroke-dasharray="6 4"')+
    text(568,147,stable?reading(m.immersion,"cm"):"等待漂稳",{size:24,color:mint})+
    text(568,192,"管底是长度零线",{size:16})+
    text(568,226,"标准刻线 "+markCount+" / 3",{size:18,color:gold})+
    text(568,267,stable&&!known&&m.readingDensity!==null?densityNumber(m.readingDensity)+" g/cm³":m.name,
      {size:18,color:mint});
  return svg("带配重的玻璃密度计在透明液槽中漂浮，金色刻线标出已校准的位置",
    vessel+tube+liquid+ruler+marked+right+
    text(157,77,"浸入长度 / cm",{size:17})+text(249,338,"玻璃管底部配重",{size:17}));
}

function forceGauge(x,y,force){
  const start=y+26,step=7.3,valueY=start+force*step;
  let ticks="";
  for(let i=0;i<=25;i++){
    const yy=start+i*step;
    ticks+=l(x+12,yy,x+(i%5?25:38),yy,ink,i%5?1:1.7);
    if(i%5===0)ticks+=text(x+52,yy+5,String(i),{size:15,color:ink});
  }
  return r(x,y,86,224,"url(#iron)",9,'stroke="#96b6c0" stroke-width="1.7"')+
    r(x+6,y+8,74,207,"url(#dial)",6)+ticks+
    text(x+70,y+21,"N",{size:15,color:ink})+
    p(`M${x+8} ${valueY-5}l14 5l-14 5Z`,"#b8443e")+
    l(x+21,valueY,x+34,valueY,"#b8443e",2.2);
}

function counter(x,y,name,value,unit){
  return r(x,y,175,78,"url(#iron)",9,'stroke="#acccd0" stroke-width="1.3"')+
    r(x+8,y+27,160,39,"#14242c",5)+
    text(x+88,y+21,name,{size:16})+text(x+88,y+55,value+" "+unit,{size:26,color:mint});
}

export function liftScene(m,phase,withTime){
  const x=317,bottom=295,scale=56,y=bottom-m.traveled*scale;
  const currentForce=phase==="ready"?0:m.weight;
  let ruler=l(438,bottom,438,bottom-3*scale);
  for(let i=0;i<=15;i++){
    const yy=bottom-i*scale/5;
    ruler+=l(438,yy,i%5?449:463,yy,muted,i%5?1:1.8);
    if(i%5===0)ruler+=text(481,yy+5,String(i/5),{size:16});
  }
  const frame=shadow(317,318,175)+r(185,306,261,15,"url(#iron)",5)+
    r(200,36,13,279,"url(#steel)",4)+r(202,34,249,13,"url(#steel)",4)+
    r(266,38,98,25,"url(#iron)",7,'stroke="#a5bac5"')+
    e(317,69,19,17,"url(#brass)",'stroke="#d7dabe" stroke-width="2"')+
    e(317,69,5,5,"#293d48")+
    l(318,81,x,y-44,"#bfdbdf",3)+l(329,71,406,126,"#c1dade",2)+
    r(403,120,14,19,"url(#steel)",4);
  const load=p(`M${x-35} ${y-41}l14 -9h67l-13 9Z`,"#d5b77a","#e3ca9a")+
    p(`M${x+32} ${y-41}l13 -9v43l-13 8Z`,"#8b6344","#cba879")+
    r(x-35,y-41,67,41,"url(#brass)",5,'stroke="#ebd1a8"')+
    text(x,y-15,m.weight+" N",{size:18,color:ink})+
    l(x+36,y,438,y,mint,2,'stroke-dasharray="5 4"')+
    l(280,bottom,438,bottom,"#c7eff280",1,'stroke-dasharray="4 4"');
  const right=withTime?counter(522,91,"秒表",m.elapsed.toFixed(2),"s"):
    counter(522,91,"底面上升高度",m.traveled.toFixed(2),"m");
  const status=withTime?counter(522,189,"这一程拉力做功",m.work.toFixed(1),"J"):"";
  return svg("提升装置、重物、竖直刻度尺以及同步读数的弹簧测力计",
    frame+load+ruler+forceGauge(55,54,currentForce)+right+status+
    text(97,41,"竖直拉力",{size:17})+text(477,113,"m",{size:16})+text(315,342,"重物底面对准刻尺",{size:17}));
}

export function kineticScene(m){
  const zero=382,hit=319,foot=303,roof=211,scale=13.8;
  const x0=hit-m.height*7.8;
  const x=x0+(hit-x0)*m.roll*m.roll+m.traveled*scale;
  const base=roof-Math.max(0,foot-x)*.45;
  let ruler=l(zero,251,zero+22*scale,251);
  for(let i=0;i<=22;i++){
    const xx=zero+i*scale;
    ruler+=l(xx,251,xx,i%2?258:263,muted,i%2?1:1.7);
    if(i%2===0)ruler+=text(xx,286,String(i),{size:14});
  }
  const right=zero+m.traveled*scale;
  const rail=shadow(376,246,320)+p("M83 112L303 211H703V227H83Z","url(#wood)","#ccb389",'stroke-width="1.7"')+
    p("M83 110L303 208H705","none","#bacfd0",'stroke-width="4"');
  const sphere=e(x,base-13,13,13,"url(#sphere)",'stroke="#d5e4e4"')+
    e(x-3,base-16,8,11,"none",'stroke="#d9bd7e" stroke-opacity=".68" stroke-width="1.8"');
  const block=p(`M${right-50} 183h50l12 -8h-48Z`,"#dcbb8e","#ddbe93")+
    r(right-50,183,50,27,"url(#wood)",2,'stroke="#b59b78"')+
    l(right,183,right,211,"#e8d6ac",3);
  const marker=l(right,215,right,250,mint,2,'stroke-dasharray="5 3"')+
    (m.t===1?text(right,160,reading(m.distance,"cm"),{size:19,color:mint}):"");
  return svg("同尺寸小球从斜面滚下后撞动木块，木块右边缘对准水平刻尺",
    rail+sphere+block+ruler+marker+
    text(464,63,m.mass+" g 小球 · 释放高度 "+m.height+" cm",{size:20})+
    text(506,93,"木块和水平面保持相同",{size:16})+text(677,318,"cm",{size:15}));
}

export function potentialScene(m,phase){
  const zero=183,scale=6,top=zero+m.pressed*scale,hammer=top-m.gap*scale;
  const sandTop=253;
  const pit=shadow(342,327,197)+p(`M160 ${sandTop}l25 -17h321l-25 17Z`,"#dabb90","#f2d39b")+
    p(`M481 ${sandTop}l25 -17v70l-25 17Z`,"#8f6847","#bf986a")+
    r(160,sandTop,321,70,"url(#sand)",3,'stroke="#e3cb9a"');
  const grain=Array.from({length:108},(_,i)=>e(165+i*47%309,sandTop+4+i*63%62,1+i%4*.35,1.2,i%5?"#73523781":"#fff5bc83")).join("");
  const beam=shadow(246,327,76)+r(216,322,86,14,"url(#iron)",4)+
    r(234,39,11,283,"url(#steel)",4)+r(236,38,100,11,"url(#iron)",3);
  let ruler=r(574,zero-20,88,106,"url(#dial)",7,'stroke="#93adb7"');
  for(let i=0;i<=12;i++){
    const yy=zero+i*scale;
    ruler+=l(582,yy,i%2?594:607,yy,ink,i%2?1:1.5);
    if(i%2===0)ruler+=text(630,yy+5,String(i),{size:13,color:ink});
  }
  const stake=r(326,top,28,76,"url(#brass)",3,'stroke="#e1ca91"')+
    p(`M326 ${top}l9 -6h29l-10 6Z`,"#d5ad79","#d3b080")+
    l(355,top,579,top,mint,2,'stroke-dasharray="5 4"')+
    p(`M574 ${top-5}L586 ${top}L574 ${top+5}Z`,"#b8443d");
  const falling=r(300,hammer-34,79,33,"url(#steel)",5,'stroke="#e3e7de" stroke-width="1.4"')+
    p(`M300 ${hammer-34}l13 -8h76l-10 8Z`,"#b7c9cf","#d1e1e5")+
    text(340,hammer-13,m.mass+" g",{size:18,color:ink});
  const heightLine=phase==="ready"?
    l(424,hammer,424,zero,gold,1.7,'stroke-dasharray="5 3"')+
    l(414,hammer,434,hammer,gold)+l(413,zero,436,zero,gold)+
    text(475,(hammer+zero)/2+6,reading(m.height,"cm"),{size:17,color:gold}):"";
  return svg("重锤从标定高度落下击打木桩，木桩下降的指针对着深度尺",
    beam+pit+grain+stake+falling+heightLine+ruler+
    l(265,zero,573,zero,"#c9f3ef80",1.2,'stroke-dasharray="6 5"')+
    text(619,154,"下陷深度 / cm",{size:16})+text(266,240,"木桩",{size:16})+
    text(416,343,"每次使用复位后的沙层",{size:17}));
}
