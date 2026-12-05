import {cylinder, grams, ml} from "./measurement-models.js?v=1";

const white = "#e9f4f6", pale = "#b9d0d8", cyan = "#9df5e6", ink = "#243844";
const defs = `<defs>
  <radialGradient id="labBackground" cx=".48" cy=".49" r=".68"><stop stop-color="#304c60"/><stop offset="1" stop-color="#091723"/></radialGradient>
  <linearGradient id="steelCase" x2="0" y2="1"><stop stop-color="#b9d3dd"/><stop offset=".22" stop-color="#6b899d"/><stop offset=".67" stop-color="#263e50"/><stop offset="1" stop-color="#476578"/></linearGradient>
  <linearGradient id="steelDeck"><stop stop-color="#8faab4"/><stop offset=".5" stop-color="#e1e9e7"/><stop offset="1" stop-color="#7e9ca8"/></linearGradient>
  <linearGradient id="jar"><stop stop-color="#c9e8ee" stop-opacity=".59"/><stop offset=".2" stop-color="#9bd3e2" stop-opacity=".23"/><stop offset=".75" stop-color="#b8dbe5" stop-opacity=".08"/><stop offset="1" stop-color="#cfedf3" stop-opacity=".46"/></linearGradient>
  <linearGradient id="liquid" x2="0" y2="1"><stop stop-color="#5acddc" stop-opacity=".61"/><stop offset="1" stop-color="#156386" stop-opacity=".68"/></linearGradient>
  <linearGradient id="saltLiquid" x2="0" y2="1"><stop stop-color="#70dbd5" stop-opacity=".72"/><stop offset="1" stop-color="#237d85" stop-opacity=".71"/></linearGradient>
  <linearGradient id="brassCase"><stop stop-color="#76522d"/><stop offset=".4" stop-color="#f2d79c"/><stop offset=".68" stop-color="#b88f57"/><stop offset="1" stop-color="#75552f"/></linearGradient>
  <linearGradient id="scalePaper"><stop stop-color="#ccd9dd"/><stop offset=".35" stop-color="#f7fbf8"/><stop offset="1" stop-color="#b7cbd0"/></linearGradient>
  <radialGradient id="stoneShade" cx=".33" cy=".24" r=".8"><stop stop-color="#b4aaa0"/><stop offset=".54" stop-color="#8a7d71"/><stop offset="1" stop-color="#453e42"/></radialGradient>
  <filter id="benchShadow" x="-.3" y="-.8" width="1.6" height="2.6"><feGaussianBlur stdDeviation="5"/></filter>
</defs>`;

function rect(x, y, w, h, color, r = 0, extra = "") {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}" ${extra}/>`;
}
function ellipse(x, y, rx, ry, color, extra = "") {
  return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}" ${extra}/>`;
}
function line(x, y, x1, y1, color = pale, width = 1, extra = "") {
  return `<line x1="${x}" y1="${y}" x2="${x1}" y2="${y1}" stroke="${color}" stroke-width="${width}" ${extra}/>`;
}
function path(d, fill, stroke = "none", extra = "") {
  return `<path d="${d}" fill="${fill}" stroke="${stroke}" ${extra}/>`;
}
function poly(vertices, color, stroke = "none") {
  return `<polygon points="${vertices.join(" ")}" fill="${color}" stroke="${stroke}"/>`;
}
function label(x, y, value, {color = white, size = 19, anchor = "middle", extra = ""} = {}) {
  return `<text x="${x}" y="${y}" fill="${color}" text-anchor="${anchor}" font-size="${size}" ${extra}>${value}</text>`;
}
function surface(w = 740, h = 340) {
  return rect(0, 0, w, h, "url(#labBackground)") + rect(0, h - 62, w, 63, "#152b3a") +
    line(0, h - 62, w, h - 62, "#abc0c02d");
}
function frame(description, drawing, {w = 740, h = 340} = {}) {
  return `<svg role="img" aria-label="${description}" viewBox="0 0 ${w} ${h}">${defs}${surface(w, h)}${drawing}</svg>`;
}
function shadow(x, y, width) {
  return ellipse(x, y, width, 9, "#070f18ac", 'filter="url(#benchShadow)"');
}
function scale(x, top, mass) {
  return shadow(x, top + 72, 105) +
    poly([[x-100,top],[x+100,top],[x+82,top-12],[x-82,top-12]],"url(#steelDeck)","#b5cbd5") +
    rect(x-100,top,200,13,"url(#steelDeck)",3) +
    rect(x-92,top+13,184,56,"url(#steelCase)",7,'stroke="#809eab"') +
    rect(x-61,top+24,118,34,"#172b32",6) +
    rect(x-57,top+27,110,28,"#c0dbc4",4) +
    label(x-3,top+48,grams(mass),{color:"#203b31",size:19}) +
    ellipse(x+71,top+45,8,7,"#243d4c",'stroke="#96afb3"') +
    ellipse(x-72,top+46,5,5,"#65d99b");
}
function block(x, bottom, s, metal) {
  const left = x - s/2, right = x + s/2, top = bottom - s, d = s * .34;
  const iron = metal === "iron";
  return poly([[left,bottom],[right,bottom],[right,top],[left,top]],iron?"#647a88":"#b7ccd4","#dce3e4") +
    poly([[left,top],[right,top],[right+d,top-d*.52],[left+d,top-d*.52]],iron?"#9babb2":"#dce8e8","#dce3e4") +
    poly([[right,bottom],[right+d,bottom-d*.52],[right+d,top-d*.52],[right,top]],iron?"#354a59":"#708c9a","#a5bdc6") +
    line(left+2,top+4,right-2,top+4,iron?"#7e909b":"#d3e1e6",2);
}
export function balanceFallback(model, sample) {
  const {load, weights, rider, imbalance, nuts, weighing} = model;
  const tilt = Math.max(-20,Math.min(20,imbalance*5));
  const pan = (x, y, object) => {
    const rig = line(x,y-49,x,y-26,"#95b3c0",2)+line(x,y-27,x-50,y,"#99b0bc",2)+line(x,y-27,x+50,y,"#99b0bc",2);
    return rig+ellipse(x,y,66,13,"url(#steelDeck)",'stroke="#94b1bc"')+path(`M${x-65} ${y}q65 28 130 0`,"none","#7290a0",'stroke-width="4"')+object(x,y);
  };
  const left = 190-tilt, right = 190+tilt, riderX = 505 + 35*rider;
  let body = shadow(310,283,217)+rect(108,255,410,20,"url(#steelCase)",6)+
    rect(108,255,410,5,"url(#steelDeck)",2)+rect(286,150,38,112,"url(#steelCase)",7)+
    line(163,left-49,448,right-49,"#6f93a5",14)+line(163,left-51,448,right-51,"#c1d5dc",5)+
    rect(137+3*nuts,left-64,17,25,"url(#brassCase)",4)+
    pan(163,left,(x,y)=>weighing?block(x,y,37,"iron")+label(x,y-53,sample,{size:17}):"")+
    pan(448,right,(x,y)=>weights.map((mass,i)=>rect(x-56+i*22,y-19-(mass>=20?5:0),17,mass>=20?25:19,"url(#brassCase)",3)).join(""))+
    rect(250,64,110,33,"url(#scalePaper)",5)+
    line(305,73,305,92,"#a84236",2.5)+line(305,141,305+tilt*2.3,84,"#f5c575",3)+
    ellipse(305,141,6,6,"url(#brassCase)")+
    label(305,50,"分度盘",{size:18})+label(598,128,"游码标尺 / g",{size:17})+label(448,239,"砝码 "+load+" g",{size:16});
  for(let i=0;i<=25;i++){
    const x=505+7*i;
    body+=line(x,165,x,i%5?171:177,pale,1.3);
    if(i%5===0)body+=label(x,200,String(i/5),{size:15});
  }
  body+=line(503,165,684,165,pale,1.3)+rect(riderX-5,149,10,17,"url(#brassCase)",2);
  return defs+surface(780,306)+body;
}

function plot(rows) {
  const x = value => 431 + value*11.3, y = value => 255-value*1.05;
  let picture = rect(384,30,328,252,"#102636",8,'stroke="#517484"')+
    label(428,53,"质量 / g",{size:16})+label(642,302,"体积 / cm³",{size:15})+
    line(x(0),y(0),x(21),y(0))+line(x(0),y(0),x(0),y(170));
  for (const m of [0, 40, 80, 120, 160]) {
    picture += line(x(0),y(m),x(21),y(m),"#91b3c443")+label(421,y(m)+5,String(m),{size:13,anchor:"end"});
  }
  for (const v of [5, 10, 15, 20]) {
    picture += line(x(v),y(0),x(v),y(164),"#91b3c42b")+label(x(v),274,String(v),{size:13});
  }
  for (const [name, color, index] of [["铝", "#78e9eb", 0], ["铁", "#ffcf81", 1]]) {
    const data = [...new Map(rows.filter(row => row.values[0] === name).map(row =>
      [parseFloat(row.values[1]), parseFloat(row.values[2])])).entries()].sort((a,b)=>a[0]-b[0]);
    if (data.length > 1) picture += path(data.map(([v,m],i)=>(i?"L":"M")+x(v)+" "+y(m)).join(""),"none",color,'stroke-width="2"');
    picture += data.map(([v,m])=>ellipse(x(v),y(m),4.5,4.5,color)).join("") +
      label(621+index*44,53,name,{color,size:15});
  }
  return picture;
}

export function drawSolid(model, rows) {
  const {name, material, volume, onScale, mass} = model;
  const blockSize = 43 * Math.cbrt(volume / 5);
  const x = onScale ? 234 : 71;
  return frame("电子秤、可更换体积和材料的实心方块、记录点折线图",
    scale(234,206,mass)+
    shadow(76,219,55)+rect(20,212,117,7,"#6d8a96",3)+
    block(x,onScale?196:211,blockSize,material)+
    label(x+7,(onScale?182:197)-blockSize,name+"块",{size:18,color:cyan})+
    label(234,310,"已归零的电子秤",{size:20})+
    plot(rows));
}

const beakerOutline = "M115 157H259L248 166L241 244Q240 251 235 251H135Q130 251 129 245L121 166Z";

function beaker(volume, tint = "url(#saltLiquid)") {
  const top = 246 - volume*.61;
  return path(beakerOutline,
    "url(#jar)","#c5e4ec",'stroke-width="2.1"')+
    (volume>0?path(`M127 ${top}Q184 ${top+3} 244 ${top}L241 244Q240 249 234 249H136Q131 249 130 243Z`,tint,"none"):"")+
    line(132,164,139,241,"#d2edf193",3)+ellipse(185,157,63,6,"none",'stroke="#d6f1f3" stroke-width="2"')+
    [20, 40, 60, 80, 100].map(n=>line(210,246-n*.61,234,246-n*.61,"#cae5ea8c",1)).join("");
}

function column(x, volume, tint = "url(#liquid)", insert = "", options = {}) {
  const {base, step} = cylinder;
  const top = base-100*step-17, level = base-volume*step, half=63;
  const left=x-half,right=x+half;
  const back = path(`M${left} ${top}V${base}Q${x} ${base+21} ${right} ${base}V${top}Z`,"url(#jar)","#cae6e9",'stroke-width="2"');
  const fill = volume>0 ? path(`M${left+2} ${level-5}Q${x} ${level+4} ${right-2} ${level-5}V${base-2}Q${x} ${base+16} ${left+2} ${base-2}Z`,tint,"none") : "";
  const topEdge = volume>0 ? path(`M${left+2} ${level-5}Q${x} ${level+5} ${right-2} ${level-5}`,"none","#a7f3eff2",'stroke-width="2"')+
    line(x,level,x+half+7,level,"#a0e6e2",.9,'stroke-dasharray="4 5"') : "";
  const marks = Array.from({length:51},(_,i)=>{
    const y=base-i*2*step;
    return line(right-1,y,right+(i%5?8:17),y,"#c6e0e8",i%5?1:1.6)+
      (i%5?"":label(right+23,y+5,String(i*2),{size:13,anchor:"start"}));
  }).join("");
  const foot = shadow(x,base+25,86)+ellipse(x,base+17,75,9,"#415c6a",'stroke="#92afb9"')+
    ellipse(x,base+12,72,8,"url(#steelDeck)");
  const rim = ellipse(x,top,half,7,"none",'stroke="#e1f3f5" stroke-width="2"')+
    line(left+9,top+10,left+9,base-8,"#b4e9e974",3);
  return foot+back+(options.behindLiquid?insert:"")+fill+(!options.behindLiquid?insert:"")+topEdge+rim+marks+
    label(right+48,top-13,"mL",{size:16})+
    label(options.readX??x-103,options.readY??level+5,ml(volume),{size:15,color:cyan});
}

export function drawSalt(model) {
  const {poured, left, scale: scaleMass, onScale, stage} = model;
  const tilt = "translate(240 -153) rotate(60 182 205)";
  const tiltedFill = `<defs><clipPath id="tilted-beaker"><path d="${beakerOutline}" transform="${tilt}"/></clipPath></defs>`+
    rect(277,113-left*.57,253,94,"url(#saltLiquid)",0,'clip-path="url(#tilted-beaker)"');
  const pourDrawing = onScale ? beaker(left) : tiltedFill+`<g transform="${tilt}">${beaker(0)}</g>`;
  const reach = cylinder.base - poured*cylinder.step;
  const pouring = stage === "flow" ?
    path(`M501 94Q527 102 532 ${Math.min(reach-18,160)}T534 ${reach}`,"none","#8ee9e0a6",'stroke-width="7" stroke-linecap="round"') : "";
  return frame("烧杯、电子秤和量筒，弯月面最低处对应量筒读数",
    scale(184,262,scaleMass)+
    label(184,132,onScale?"装盐水的烧杯":"烧杯已离开秤盘",{size:18})+
    column(534,poured,"url(#saltLiquid)","",{readX:432,readY:289})+
    pouring+pourDrawing+
    label(534,56,"量筒",{size:20})+
    label(184,351,"电子秤",{size:19}),{h:370});
}

function stone(x,y,size,sample) {
  const r=size/2;
  const vertices = [[-.68,-.81],[.34,-1],[.83,-.49],[.98,.29],[.21,1],[-.68,.75],[-.98,.15]];
  const points=vertices.map(([u,v])=>[x+u*r,y+v*r]);
  return poly(points,"url(#stoneShade)","#c2b9ab")+
    poly([points[0],points[1],[x+r*.34,y-r*.28],[x-r*.52,y+r*.14]],"#ded2ba5d")+
    poly([points[3],points[4],points[5],[x-r*.52,y+r*.14],[x+r*.34,y-r*.28]],"#514b4498")+
    label(x,y+5,sample,{color:"#f5ede0",size:16});
}

export function drawStone(model) {
  const {mass, sample, reading, size, y, stage} = model;
  const lifted=stage === "weighed", x=535;
  const hanger = lifted ? line(x,29,x,y-size/2+4,"#e4ddc6",1.7)+stone(x,y,size,sample) : "";
  return frame("软线吊石块、电子秤和量筒，量筒液面随浸入程度升高",
    scale(184,248,lifted?0:mass)+
    (lifted?"":stone(184,236-size/2,size,sample))+
    label(184,127,lifted?"石块移至量筒":"石块在秤盘上",{size:19})+
    column(x,reading,"url(#liquid)",hanger,{behindLiquid:true})+
    label(506,64,"量筒",{size:19}),{h:342});
}

export const springScale = {zeroY: 104, spacing: 7};
export function drawSpring(model) {
  const {zeroY,spacing}=springScale;
  const pointerY=zeroY+spacing*model.level, bottom=zeroY+spacing*25;
  const springEnd=132+model.divisions*3.15, hookY=springEnd+54;
  const coil = Array.from({length:12},(_,i)=>{
    const start=67+(springEnd-67)*i/12,end=67+(springEnd-67)*(i+1)/12;
    return path(`M211 ${start}C236 ${start},236 ${(start+end)/2},211 ${(start+end)/2} S184 ${end},211 ${end}`,"none","#526b78",'stroke-width="3"')+
      path(`M211 ${start}C236 ${start},236 ${(start+end)/2},211 ${(start+end)/2}`,"none","#d9e6e8",'stroke-width="2"');
  }).join("");
  const ruler = Array.from({length:26},(_,i)=>{
    const y=zeroY+i*spacing;
    return line(468,y,i%5?487:511,y,ink,i%5?1.4:2.3)+
      (i%5===0?label(532,y+6,String(i/5),{color:ink,size:17}):"");
  }).join("");
  const spring = shadow(331,324,155)+rect(151,32,144,265,"url(#steelCase)",17,'stroke="#aac8d4" stroke-width="2"')+
    rect(175,54,83,216,"#263e4c",10,'stroke="#89a3ad" stroke-width="2"')+
    rect(177,59,78,205,"url(#jar)",8)+coil+
    ellipse(214,34,22,8,"url(#brassCase)",'stroke="#92764c" stroke-width="2"')+
    rect(198,42,32,12,"url(#brassCase)",5)+line(211,springEnd,211,hookY-10,"#cfdee0",3)+
    path(`M211 ${hookY-10}v7q-17 8-8 25q9 12 23 0l3-8`,"none","#d4e3e4",'stroke-width="4"')+
    `<circle data-hook-hit="" cx="212" cy="${hookY+1}" r="30" fill="transparent"/>`+
    label(216,21,"校零旋钮",{size:18});
  const meter = rect(447,66,126,bottom-54,"url(#scalePaper)",10,'stroke="#88a5ad" stroke-width="2"')+
    ruler+label(537,87,"N",{color:ink,size:16})+
    path(`M452 ${pointerY-7}L475 ${pointerY}L452 ${pointerY+7}Z`,"#bb3f32")+
    line(476,pointerY,510,pointerY,"#bd4535",2.2)+
    label(513,42,"刻度放大",{size:19})+label(518,317,"每格 0.2 N",{size:17});
  const marker = model.checked ? "" : label(642,93,"先对零点",{size:16,color:cyan});
  return frame("可拉动的弹簧挂钩和 0 至 5 N 的放大刻度，红色指针表示当前读数",spring+meter+marker);
}
