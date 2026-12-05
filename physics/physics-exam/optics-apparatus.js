const W = 740, H = 344;
const amber = "#ffc76e", teal = "#87eee2";
const defs = `<defs>
  <radialGradient id="room" cx="52%" cy="40%" r="72%"><stop stop-color="#294a5e"/><stop offset="1" stop-color="#0a1724"/></radialGradient>
  <linearGradient id="floor" x2="0" y2="1"><stop stop-color="#263e4b"/><stop offset="1" stop-color="#0d1e2b"/></linearGradient>
  <linearGradient id="metal" x2="0" y2="1"><stop stop-color="#97adba"/><stop offset=".15" stop-color="#e1eced"/><stop offset=".39" stop-color="#849eae"/><stop offset=".72" stop-color="#344d5f"/><stop offset="1" stop-color="#7595a8"/></linearGradient>
  <linearGradient id="body" x2="0" y2="1"><stop stop-color="#556976"/><stop offset=".18" stop-color="#263845"/><stop offset=".67" stop-color="#121e2b"/><stop offset="1" stop-color="#40596b"/></linearGradient>
  <linearGradient id="water" x2="0" y2="1"><stop stop-color="#51cadf" stop-opacity=".46"/><stop offset="1" stop-color="#27748e" stop-opacity=".4"/></linearGradient>
  <linearGradient id="glass" x2="1" y2=".3"><stop stop-color="#caeff5" stop-opacity=".66"/><stop offset=".31" stop-color="#64bace" stop-opacity=".23"/><stop offset=".71" stop-color="#93d7e5" stop-opacity=".12"/><stop offset="1" stop-color="#a7e3ee" stop-opacity=".52"/></linearGradient>
  <linearGradient id="paper" x2="1" y2="1"><stop stop-color="#fffefa"/><stop offset="1" stop-color="#cbd9dc"/></linearGradient>
  <radialGradient id="eye"><stop stop-color="#b46156" stop-opacity=".4"/><stop offset=".77" stop-color="#d18573" stop-opacity=".47"/><stop offset="1" stop-color="#fac0a0" stop-opacity=".71"/></radialGradient>
  <linearGradient id="iris" x2="1" y2="0"><stop stop-color="#d6f6f6" stop-opacity=".79"/><stop offset=".5" stop-color="#7ed7e2" stop-opacity=".35"/><stop offset="1" stop-color="#f0ffff" stop-opacity=".68"/></linearGradient>
  <filter id="shadow" x="-.3" y="-.6" width="1.6" height="2.2"><feGaussianBlur stdDeviation="6"/></filter>
  <filter id="glow" x="-.3" y="-.6" width="1.6" height="2.2"><feGaussianBlur stdDeviation="2.6"/></filter>
</defs>`;

const f = number => number.toFixed(2);
function line(a,b,color,width=1,dash="") {
  return `<path d="M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}" fill="none" stroke="${color}" stroke-width="${width}" stroke-dasharray="${dash}"/>`;
}
function ray(a,b,color="#fff6d9",width=2.6,direction=true) {
  const dx=b[0]-a[0],dy=b[1]-a[1],length=Math.hypot(dx,dy);
  if(length<.1)return "";
  const x=a[0]+dx*.58,y=a[1]+dy*.58,angle=Math.atan2(dy,dx)*180/Math.PI;
  const arrow=direction&&length>18?`<path d="M7 0L-6 -4.6L-3 0L-6 4.6Z" transform="translate(${f(x)} ${f(y)}) rotate(${f(angle)})" fill="${color}"/>`:"";
  return `<g>${line(a,b,color,width*2.3).replace("/>",' opacity=".34" filter="url(#glow)"/>')}${line(a,b,color,width)}${arrow}</g>`;
}
function label(x,y,value,color="#eaf7fa",anchor="middle") {
  return `<text x="${x}" y="${y}" fill="${color}" text-anchor="${anchor}">${value}</text>`;
}
function ellipse(x,y,rx,ry,color,extra="") {
  return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}" ${extra}/>`;
}
function rect(x,y,w,h,color,r=0,extra="") {
  return `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${color}" ${extra}/>`;
}
function poly(vertices,color,stroke="none",extra="") {
  return `<polygon points="${vertices.join(" ")}" fill="${color}" stroke="${stroke}" ${extra}/>`;
}
function floor() {
  return rect(0,0,W,H,"url(#room)") + poly([[0,270],[W,270],[W,H],[0,H]],"url(#floor)") +
    line([0,270],[W,270],"#77b6c129");
}
function pedestal(x,y,top,width=106) {
  return ellipse(x,y+9,width*.55,10,"#030c16",'filter="url(#shadow)"') +
    rect(x-5,top,10,y-top,"url(#metal)",3) +
    poly([[x-width*.45,y-9],[x+width*.45,y-9],[x+width*.5,y],[x-width*.5,y]],"#78909c") +
    rect(x-width*.5,y,width,9,"url(#body)",3,'stroke="#68818d"');
}
function emitter([x,y],angle,color,active=true,size=1) {
  return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(angle)}) scale(${size})">
  ${rect(-66,-15,59,30,"url(#body)",6,'stroke="#8da9b5"')}
  ${rect(-51,-10,26,4,"#8197a4",2)}${rect(-68,-12,7,24,"#272f38",2)}
  ${rect(-15,-16,14,32,"url(#metal)",3)}
  ${ellipse(-.5,0,4,12,"#111e2c",'stroke="#b5d6dc"')}
  ${ellipse(0,0,2.1,6,active?color:"#4f6068")}
  ${active?ellipse(-34,7,3,3,color):""}</g>`;
}
function svg(description,content) {
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${description}">${defs}${floor()}${content}</svg>`;
}
function arc(center,radius,start,end,color) {
  if(Math.abs(end-start)<.001)return "";
  const at = angle => [center[0]+radius*Math.cos(angle),center[1]+radius*Math.sin(angle)];
  return `<path d="M${at(start).join(" ")} A${radius} ${radius} 0 0 1 ${at(end).join(" ")}" fill="none" stroke="${color}" stroke-width="2"/>`;
}

export function drawWater(model) {
  const {source,hit,target,emitterRadius,incidence,refraction,readings} = model;
  const x = hit[0],y = hit[1],beam = "#ff7272";
  const tank = ellipse(386,307,221,19,"#07111c",'filter="url(#shadow)"') +
    poly([[147,129],[182,105],[623,105],[601,130]],"#6bafc329","#a9d5e67a") +
    poly([[601,130],[623,105],[623,279],[601,301]],"#7fcad639","#a7e0ed80") +
    rect(147,130,454,171,"#74bfd02a",4,'stroke="#c1e8f3" stroke-opacity=".6" stroke-width="2"') +
    rect(148,y,452,135,"url(#water)",3) +
    poly([[148,y],[175,y-14],[623,y-14],[601,y]],"#80e2ed42","#b8f5ef62") +
    line([148,y],[602,y],"#8debe5",2) + line([156,165],[156,291],"#c5eff269",3) +
    line([151,296],[598,296],"#a4d8e2",3);
  const arm=arc(hit,emitterRadius,-Math.PI/2-1.14,-Math.PI/2,"#a0bfc94a");
  const marks=line([x,19],[x,287],"#ecfbff",1.25,"6 6") +
    arc(hit,43,-Math.PI/2-incidence,-Math.PI/2,amber) +
    arc(hit,49,Math.PI/2-refraction,Math.PI/2,teal);
  return svg("玻璃水槽和可转动的激光笔，光线穿过空气与水的界面，虚线为法线",
    tank+arm+marks+emitter(source,90-incidence*180/Math.PI,beam,true,.78)+
    ray(source,hit,beam,3)+ray(hit,target,beam,3)+ellipse(x,y,3,3,"#fff2e3")+
    label(432,40,"法线")+label(663,149,"空气")+label(663,220,"水")+
    label(512,102,"入射角 "+readings[0],amber)+label(513,263,"折射角 "+readings[1],teal));
}

export function drawPrism(model) {
  const {prism,inserted,screenX,rays,incidentSource,incidentColor,bareSpot,spread}=model;
  const {left,tip,right,entry}=prism;
  const shift=inserted?0:35, depth=inserted?18:12, lift=inserted?0:67;
  const front=[left,tip,right].map(([x,y])=>[x+shift,inserted?y:y*.58+lift+65]);
  const back=front.map(([x,y])=>[x+depth,y-13]);
  const glass=poly([front[1],back[1],back[2],front[2]],"#8ddcf044","#b4f2fb9f")+
    poly([front[0],front[1],front[2]],"url(#glass)","#c2e6ed",'stroke-width="2.4"')+
    line(front[0],front[2],"#b2e5ee",2);
  const screenTop=17,screenBottom=290;
  const screen=pedestal(screenX,317,screenBottom,86)+
    poly([[screenX-27,screenTop+15],[screenX+33,screenTop],[screenX+33,screenBottom-11],[screenX-27,screenBottom]],
      "url(#paper)","#e4eef0",'stroke-width="3"')+
    line([screenX+35,screenTop+1],[screenX+35,screenBottom-11],"#7c939b",4);
  const base=pedestal(340+shift,266,front[0][1]-1)+pedestal(59,297,incidentSource[1]);
  let paths,spot,detail="";
  if(inserted) {
    paths=ray(incidentSource,entry,incidentColor,3)+rays.map((channel,i)=>
      ray(entry,channel.exit,channel.color,1.1,i===0)+ray(channel.exit,channel.target,channel.color,1.8,i%2===0)).join("");
    if(spread) {
      const top=rays[0].target[1]-3,bottom=rays.at(-1).target[1]+3;
      const stops=rays.map(channel=>`<stop offset="${(channel.target[1]-top)/(bottom-top)}" stop-color="${channel.color}"/>`).join("");
      spot=`<defs><linearGradient id="spectrum" x2="0" y2="1">${stops}</linearGradient></defs>`+
        rect(screenX-13,top,27,bottom-top,"url(#spectrum)",3);
      detail=`<defs><linearGradient id="spectrum-detail" x2="1" y2="0">${stops}</linearGradient></defs>`+
        rect(29,27,181,20,"url(#spectrum-detail)",3)+label(120,73,"白屏光带放大");
    } else {
      spot=ellipse(screenX,rays[0].target[1],11,5,rays[0].color);
    }
  } else {
    paths=ray(incidentSource,bareSpot,incidentColor,3);
    spot=ellipse(screenX,bareSpot[1],12,6,incidentColor,'stroke="#bdaa80" stroke-width="1"');
  }
  return svg("狭缝光源、玻璃三棱镜与白屏，带箭头的光线在白屏上形成光斑或光谱",
    base+glass+screen+spot+paths+detail+emitter(incidentSource,-13,incidentColor)+
    label(86,237,"狭缝光源")+label(344+shift,303,inserted?"玻璃三棱镜":"三棱镜已移出")+label(screenX,338,"白屏"));
}

export function drawMix(model) {
  const lamps=[[171,76],[171,165],[171,255]], center=[552,159];
  const spots=[[529,138],[575,138],[552,178]];
  const screen=pedestal(551,318,268,122)+rect(413,42,275,229,"url(#paper)",5,'stroke="#93aeb5" stroke-width="4"')+
    rect(425,54,251,204,"#030609",3);
  const lights=model.channels.map(({active,beam,color},i)=>{
    const spot=spots[i],origin=lamps[i],angle=Math.atan2(spot[1]-origin[1],spot[0]-origin[0])*180/Math.PI;
    return pedestal(origin[0]-33,origin[1]+25,origin[1],81)+emitter(origin,angle,beam,active,.89)+
      (active?ray(origin,[center[0]-118,spot[1]],beam,2.8):"")+
      label(65,origin[1]+6,["红灯","绿灯","蓝灯"][i],active?beam:"#b2c4c9")+
      (active?line([center[0]-118,spot[1]],[spot[0]-46,spot[1]],color,1,"3 5"):"");
  }).join("");
  const patches=model.channels.map(({active,color},i)=>active?ellipse(...spots[i],56,50,color,'style="mix-blend-mode:screen"'):"").join("");
  const border=ellipse(...center,9,9,"none",'stroke="#f0f2e9" stroke-dasharray="3 3" stroke-width="1.5"');
  return svg("三盏投射灯照向白屏，白屏中心用虚线圈标出共同照射的位置",
    screen+`<g style="isolation:isolate">${rect(425,54,251,204,"#030609",3)}${patches}</g>`+lights+border+
    label(551,301,"白屏中央"));
}

export function drawEye(model) {
  const {spectacleX,eyeX,retinaX,axis,glasses,rays,focusX,readings}=model;
  const eye=ellipse(416,166,142,107,"url(#eye)",'stroke="#e7aa92" stroke-width="2"')+
    ellipse(419,166,130,96,"#2e3946",'stroke="#f1ad944a"')+
    `<path d="M319 79Q268 103 270 166Q268 229 319 253Q297 218 296 166Q297 115 319 79Z" fill="url(#glass)" stroke="#c4e2e6"/>
    <path d="M512 98Q539 165 512 232" fill="none" stroke="#f79583" stroke-width="6"/>
    <path d="M290 111Q325 165 290 219Q256 165 290 111Z" fill="url(#iris)" stroke="#d0f5f5" stroke-width="1.5"/>`;
  const spectacleShape=glasses==="concave"?"M-14 -66Q2 0 -14 66L14 66Q-2 0 14 -66Z":
    "M0 -66Q28 0 0 66Q-28 0 0 -66Z";
  const spectacle=pedestal(spectacleX,291,224,88)+(glasses==="none"?
    rect(spectacleX-13,105,26,120,"none",12,'stroke="#b0cbd6" stroke-dasharray="4 6"'):
    `<path transform="translate(${spectacleX} ${axis})" d="${spectacleShape}" fill="url(#iris)" stroke="#b6f0f2" stroke-width="2"/>`);
  const path=rays.map((points,i)=>{
    const [source,front,eyePoint,retina,end]=points;
    const incoming=glasses==="none"?ray(source,eyePoint,amber,1.7,i%2===0):
      ray(source,front,amber,1.7,i%2===0)+ray(front,eyePoint,amber,1.7,i%2===0);
    return incoming+ray(eyePoint,retina,amber,1.9,i%2===0)+
      (focusX>retinaX?line(retina,end,"#ffcc78b8",1.5,"5 4"):"");
  }).join("");
  return svg("模型眼剖面，光线通过镜片和眼的屈光系统，亮点标出焦点与视网膜的位置关系",
    pedestal(413,304,251,160)+eye+spectacle+path+
    line([retinaX,218],[retinaX,281],"#fbad9b",1.3)+label(retinaX,305,"视网膜","#ffb6a8")+
    line([focusX,axis-5],[focusX,88],"#ffdfa2",1.2,"4 4")+ellipse(focusX,axis,5,5,"#ffe5a9")+
    label(Math.min(680,focusX),66,"焦点",amber)+label(spectacleX,329,readings[1])+
    label(66,100,"平行光",amber)+label(319,52,"晶状体"));
}
