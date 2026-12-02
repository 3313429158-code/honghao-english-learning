"use strict";

const machineCanvas = document.getElementById("machine");
const pen = machineCanvas.getContext("2d");
const palette = {ink:"#26203c", metal:"#7b81ae", light:"#d7d7ef", green:"#bfe877", cyan:"#85d9d4", purple:"#a594dd", pink:"#ef96bf", orange:"#f4b36b"};
const {ink,metal,light,green,cyan,purple,pink,orange} = palette;

function box(x,y,w,h,r,fill,weight=3) {
  pen.beginPath();
  pen.roundRect(x,y,w,h,r);
  pen.fillStyle = fill;
  pen.fill();
  if (weight) {
    pen.strokeStyle = ink;
    pen.lineWidth = weight;
    pen.stroke();
  }
}

function oval(x,y,rx,ry,fill,weight=3) {
  pen.beginPath();
  pen.ellipse(x,y,rx,ry,0,0,2*Math.PI);
  pen.fillStyle = fill;
  pen.fill();
  if (weight) {
    pen.strokeStyle = ink;
    pen.lineWidth = weight;
    pen.stroke();
  }
}

function polygon(points,fill,weight=3) {
  pen.beginPath();
  pen.moveTo(...points[0]);
  for (const point of points.slice(1)) pen.lineTo(...point);
  pen.closePath();
  pen.fillStyle = fill;
  pen.fill();
  if (weight) {
    pen.strokeStyle = ink;
    pen.lineWidth = weight;
    pen.stroke();
  }
}

function line(points,color,width) {
  pen.beginPath();
  pen.moveTo(...points[0]);
  for (const point of points.slice(1)) pen.lineTo(...point);
  pen.strokeStyle = color;
  pen.lineWidth = width;
  pen.stroke();
}

function panelFoot() {
  oval(300,233,225,21,"#180e33a0",0);
  box(104,222,392,23,9,"#5c567b");
  line([[125,228],[476,228]],"#9c88af",3);
  for (const x of [130,152,440,464]) oval(x,235,4,3,light,1.6);
}

function rail(t) {
  panelFoot();
  box(103,172,394,36,12,"#867aab");
  box(114,176,371,12,5,light,2);
  for (let x=138; x<473; x+=33) line([[x,190],[x,201]],"#593f69",3);
  box(120,150,47,20,7,green);
  box(433,150,47,20,7,orange);
  const x = 145 + t * 309;
  oval(x-23,177,12,12,"#534260");
  oval(x+24,177,12,12,"#534260");
  box(x-41,145,82,23,7,purple);
  box(x-31,89,61,56,12,cyan);
  box(x-22,97,44,28,6,"#394268",2.5);
  oval(x-10,111,4.5,5.5,green,0);
  oval(x+10,111,4.5,5.5,green,0);
  line([[x,89],[x,73],[x+10,67]],ink,3);
  oval(x+10,67,5,5,pink,2.2);
  line([[x-17,136],[x+18,136]],"#599b9d",3);
}

function lift(t) {
  panelFoot();
  box(193,35,214,189,12,"#373353");
  box(212,47,176,167,8,"#565674");
  for (const py of [77,140,203]) {
    line([[204,py],[393,py]],"#9399bf",4);
    oval(390,py,7,7,py===77 ? green:orange,2.4);
  }
  box(221,44,13,174,5,light,2.3);
  box(366,44,13,174,5,light,2.3);
  const y = 205 - t * 128;
  box(235,y-6,129,19,7,purple);
  box(266,y-45,68,38,9,orange);
  polygon([[266,y-36],[281,y-45],[321,y-45],[334,y-37],[320,y-29],[282,y-29]],light,2);
  line([[282,y-20],[317,y-20]],"#b97777",3);
}

function gate(t) {
  panelFoot();
  box(162,45,276,177,13,metal);
  box(179,58,242,152,10,"#493864");
  pen.save();
  pen.beginPath();
  pen.rect(180,60,240,147);
  pen.clip();
  box(209,65,182,142,5,"#76a8ac",0);
  box(228,88,146,99,7,"#4d6080",0);
  oval(301,137,29,28,"#d8eaba",3);
  oval(290,138,4,6,"#383453",0);
  oval(309,138,4,6,"#383453",0);
  const offset = 92*t;
  box(180-offset,62,120,145,7,"#b4a0ca");
  box(300+offset,62,120,145,7,"#b4a0ca");
  for (const dx of [-1,1]) {
    const edge = 300 + offset*dx;
    box(edge+(dx<0?-22:8),115,14,42,4,orange,2.6);
    for (const y of [76,187]) {
      box(edge+(dx<0?-100:39),y,62,5,1,"#7b6a9a",0);
    }
  }
  pen.restore();
  oval(300,40,12,8,t>.92?green:orange,2.2);
}

function tank(t,motion) {
  panelFoot();
  box(212,45,176,169,20,light);
  box(225,58,150,142,14,"#3b3a61");
  const surface = 192 - t*125;
  if (t>.015) {
    pen.save();
    pen.beginPath();
    pen.roundRect(232,63,136,132,10);
    pen.clip();
    box(232,surface,136,194-surface,0,"#9bc86d",0);
    line([[231,surface+1],[248,surface-2],[273,surface+2],[295,surface],[318,surface-3],[344,surface+2],[368,surface]],"#daef9d",4);
    for (const [x,y,r] of [[265,183,7],[286,169,4],[333,183,8],[317,142,4],[347,98,5]]) {
      if (y>surface+7) oval(x,y,r,r,"#d4efa2b5",1.4);
    }
    pen.restore();
  }
  for (const y of [69,100,131,162,193]) line([[366,y],[385,y]],ink,2);
  box(279,28,42,19,5,purple);
  box(284,213,32,12,4,metal,2.8);
  if (motion>0 && t<.985) line([[301,60],[302,surface-3]],"#c8eb87",5);
  if (motion<0 && t>.015) line([[300,214],[300,229]],"#c8eb87",5);
}

function plug(t) {
  panelFoot();
  const x = 254 + t*98;
  const connected = t>.965;
  pen.beginPath();
  pen.moveTo(126,169);
  pen.bezierCurveTo(185,204,162,126,x,131);
  pen.strokeStyle = ink;
  pen.lineWidth = 17;
  pen.stroke();
  pen.strokeStyle = connected?green:purple;
  pen.lineWidth = 10;
  pen.stroke();
  box(376,71,100,119,17,metal);
  box(361,105,42,54,8,"#4d4a69");
  box(371,114,19,36,6,ink,0);
  box(x-37,107,67,49,9,pink);
  box(x+26,120,32,21,3,light,2.5);
  line([[x-18,121],[x+9,121]],"#ffd4ca",3);
  oval(421,103,12,12,connected?green:orange,2.8);
  for (const y of [131,146,161]) box(411,y,38,5,2,"#524975",0);
}

function thermal(t) {
  panelFoot();
  box(185,174,230,45,13,"#8579a3");
  box(196,168,208,25,10,light);
  oval(301,167,111,23,"#655a88");
  oval(301,166,92,15,"#a9b6da",1.8);
  if (t<.98) {
    const spread = (1-t)*65 + 34;
    oval(301,163,spread,13+(1-t)*8,"#78bbc5",2.6);
    line([[264,160],[292,156],[321,157]],"#caeceb",3);
  }
  if (t>.02) {
    const h = 35 + t*68;
    const w = 31 + t*38;
    const y = 168-h;
    const x = 300-w;
    polygon([[x,y+15],[x+29,y],[x+w*2,y],[x+w*2+12,y+9],[x+w*2+12,153],[x+w*2-11,171],[x-8,171]],cyan);
    polygon([[x,y+15],[x+29,y],[x+w*2,y],[x+w*2+12,y+9],[x+w*2-10,y+22],[x+15,y+23]],"#d8f4f0",2);
    polygon([[x+w*2-10,y+22],[x+w*2+12,y+9],[x+w*2+12,153],[x+w*2-11,171]],"#72abc3",2);
    line([[x+13,y+35],[x+13,156]],"#dbf3f0",4);
  }
}

function crewMember(x,color,head) {
  oval(x,206,45,12,"#231534a0",0);
  box(x-33,156,66,39,15,color);
  oval(x,133,33,33,head);
  oval(x-10,132,4,6,ink,0);
  oval(x+10,132,4,6,ink,0);
  line([[x-6,144],[x,148],[x+7,144]],ink,2.4);
  box(x-27,182,15,13,5,light,2);
  box(x+12,182,15,13,5,light,2);
}

function exchange(t,loan) {
  panelFoot();
  crewMember(136,cyan,"#d2eb9f");
  crewMember(464,purple,"#efb5c8");
  box(190,172,221,38,13,"#776b99");
  line([[205,182],[393,182]],light,3);
  for (let point=218; point<385; point+=28) oval(point,193,3.8,3.8,green,1.4);
  const x = 137+t*326;
  const y = 169 - Math.sin(t*Math.PI)*31;
  if (loan) {
    polygon([[x-31,y+1],[x-14,y-10],[x-4,y-6],[x+10,y+3],[x+20,y-9],[x+28,y-7],[x+31,y+1],[x+25,y+11],[x+12,y+11],[x+1,y+5],[x-16,y+14],[x-29,y+11]],light);
    oval(x-20,y+5,4,4,orange,1.8);
  } else {
    box(x-31,y-12,62,40,7,orange);
    box(x-8,y-23,16,11,4,light,2);
    line([[x-30,y+4],[x+30,y+4]],ink,2);
    box(x-7,y+3,14,10,2,green,2.4);
  }
}

function grip(t) {
  panelFoot();
  box(187,39,227,29,9,metal);
  for (const x of [207,227,373,393]) oval(x,54,4,4,light,1.5);
  box(186,200,228,22,8,purple);
  box(209,195,182,11,6,light,2.5);
  const clawY = 145 - Math.max(0,t-.5)*89;
  const spread = 17 + Math.max(0,.5-t)*37;
  const sampleY = t < .5 ? 193 - t*70 : clawY+12;
  box(285,66,30,clawY-60,7,cyan);
  box(272,clawY-17,56,18,6,pink);
  line([[285,clawY],[300-spread,clawY+10],[300-spread,clawY+21]],ink,7);
  line([[315,clawY],[300+spread,clawY+10],[300+spread,clawY+21]],ink,7);
  box(285,sampleY-12,30,24,6,orange);
  line([[292,sampleY-5],[308,sampleY-5]],light,2.6);
}

function visor(t) {
  panelFoot();
  box(99,160,130,42,13,metal);
  box(120,152,88,14,6,cyan,2.5);
  box(320,163,110,57,19,purple);
  oval(375,123,47,50,"#dae7a2");
  line([[365,77],[366,63],[378,54]],ink,3);
  oval(378,54,6,6,orange,2.4);
  oval(359,123,5,8,ink,0);
  oval(391,123,5,8,ink,0);
  line([[366,143],[376,147],[387,143]],ink,3);
  const x = 165+t*210;
  const y = 125 + (1-t)*12;
  box(x-46,y-16,92,34,13,cyan);
  box(x-35,y-10,29,20,8,"#c9f6eb",2);
  box(x+6,y-10,29,20,8,"#c9f6eb",2);
  line([[x-24,y+5],[x-12,y-5]],"#639c9d",2.3);
  line([[x+15,y+5],[x+27,y-5]],"#639c9d",2.3);
}

function fan(t) {
  panelFoot();
  box(188,62,224,150,18,metal);
  oval(300,135,71,67,"#403956",3);
  oval(300,135,63,59,"#625978",2.6);
  pen.save();
  pen.translate(300,135);
  pen.rotate(t*15);
  for (let blade=0;blade<3;blade++) {
    pen.rotate(Math.PI*2/3);
    polygon([[-7,-5],[-24,-31],[-12,-48],[7,-51],[21,-41],[21,-25],[9,-7]],cyan,2.8);
  }
  pen.restore();
  oval(300,135,13,13,purple,3);
  box(197,81,28,25,7,"#51445f");
  oval(211,93,8,7,t>.9?green:orange,2.4);
  if (t>.88) {
    line([[252,181],[273,192],[296,196]],"#c9ecd0",3);
    line([[349,89],[327,78],[303,75]],"#c9ecd0",3);
  }
}

function bolt(t) {
  panelFoot();
  box(387,52,49,154,10,metal);
  box(409,79,31,103,5,purple,2.6);
  oval(411,68,5,5,light,2);
  oval(411,195,5,5,light,2);
  box(125,124,264,28,8,light);
  for (let x=145;x<386;x+=14) line([[x-6,150],[x+3,126]],"#8f82ac",2.4);
  const x = 178+t*166;
  pen.save();
  pen.translate(x,139);
  pen.rotate(t*8);
  const hex = Array.from({length:6},(_,i)=>{
    const angle = Math.PI*i/3;
    return [48*Math.cos(angle),48*Math.sin(angle)];
  });
  polygon(hex,orange);
  oval(0,0,22,22,"#705984",3);
  oval(0,0,13,13,light,2);
  line([[8,-32],[23,-25]],"#ffe6b8",4);
  pen.restore();
}

function drawMachine(id,value,motion=0,flipped=false) {
  pen.setTransform(flipped ? -2 : 2,0,0,2,flipped ? 1200 : 0,0);
  pen.clearRect(0,0,600,270);
  pen.lineJoin = "round";
  pen.lineCap = "round";
  switch (id) {
    case "rail": rail(value); break;
    case "lift": lift(value); break;
    case "gate": gate(value); break;
    case "tank": tank(value,motion); break;
    case "plug": plug(value); break;
    case "thermal": thermal(value); break;
    case "delivery": exchange(value,false); break;
    case "loan": exchange(value,true); break;
    case "grip": grip(value); break;
    case "visor": visor(value); break;
    case "fan": fan(value); break;
    case "bolt": bolt(value); break;
  }
}
