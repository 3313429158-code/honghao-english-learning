"use strict";

function ink(canvas) {
  const c = canvas.getContext("2d");
  const stroke = "#453134";
  c.lineJoin = "round";
  c.lineCap = "round";
  function round(x,y,w,h,r,fill,weight=2.5) {
    c.beginPath();
    c.roundRect(x,y,w,h,r);
    c.fillStyle = fill;
    c.fill();
    if (weight) {
      c.strokeStyle = stroke;
      c.lineWidth = weight;
      c.stroke();
    }
  }
  function oval(x,y,rx,ry,fill,weight=2.5) {
    c.beginPath();
    c.ellipse(x,y,rx,ry,0,0,Math.PI*2);
    c.fillStyle = fill;
    c.fill();
    if (weight) {
      c.strokeStyle = stroke;
      c.lineWidth = weight;
      c.stroke();
    }
  }
  function shape(points,fill,weight=2.5) {
    c.beginPath();
    c.moveTo(...points[0]);
    for (const point of points.slice(1)) c.lineTo(...point);
    c.closePath();
    c.fillStyle = fill;
    c.fill();
    if (weight) {
      c.strokeStyle = stroke;
      c.lineWidth = weight;
      c.stroke();
    }
  }
  function line(points,color=stroke,width=2.5) {
    c.beginPath();
    c.moveTo(...points[0]);
    for (const point of points.slice(1)) c.lineTo(...point);
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  }
  return {c,round,oval,shape,line};
}

function paintPerformer(canvas, person, active, phase, right) {
  const {c,round,oval,shape,line} = ink(canvas);
  c.setTransform(1,0,0,1,0,0);
  c.clearRect(0,0,canvas.width,canvas.height);
  c.setTransform(2,0,0,2,0,0);
  if (right) {
    c.translate(132,0);
    c.scale(-1,1);
  }
  const child = person.shape === "child";
  const hand = active ? phase % 2 ? -5 : 5 : 0;
  c.translate(0,child ? 12 : 0);
  oval(65,146,36,6,"#30223626",0);
  const upper = child ? 77 : 70;
  round(41,124,17,21,4,"#3f5d60",2.2);
  round(62,124,17,21,4,"#3f5d60",2.2);
  round(35,139,24,10,4,"#3b3b46",2.2);
  round(60,139,25,10,4,"#3b3b46",2.2);
  round(36,upper+1,49,57-(upper-70),11,person.top);
  shape([[39,upper+7],[49,upper+15],[45,126],[38,123]],"#fff4cf44",0);
  round(49,upper-6,18,19,6,person.skin,2.1);
  oval(55,43,27,28,person.hair,2.5);
  oval(32,56,7,10,person.skin,2.1);
  oval(56,52,23,24,person.skin,2.4);
  shape([[33,50],[28,38],[35,19],[53,13],[74,22],[80,34],[72,38],[63,31],[48,30],[38,51]],person.hair,2.1);
  oval(51,49,2.25,3.5,"#453134",0);
  oval(68,49,2.2,3.5,"#453134",0);
  oval(46,57,4,2.5,"#e08c75",0);
  oval(72,57,4,2.5,"#e08c75",0);
  line([[53,62],[58,65],[64,63]],"#573739",2);
  if (person.name === "Grandma" || person.name === "Grandpa") {
    round(43,43,14,12,4,"#fff0af25",1.8);
    round(63,43,14,12,4,"#fff0af25",1.8);
    line([[57,48],[63,48]],"#513d3b",1.7);
  }
  if (active) {
    line([[41,89],[47,108+hand],[71,107+hand]],"#453134",11);
    line([[41,89],[47,108+hand],[71,107+hand]],person.top,7.5);
    line([[79,87],[86,101-hand],[104,103-hand]],"#453134",11);
    line([[79,87],[86,101-hand],[104,103-hand]],person.top,7.5);
    oval(71,107+hand,7,5,person.skin,2);
    oval(104,103-hand,7,5,person.skin,2);
    paintProp(canvas, person.prop, hand);
  } else {
    oval(38,109,6.5,7,person.skin,2.2);
    oval(83,109,6.5,7,person.skin,2.2);
    round(32,81,12,27,5,person.top,2.2);
    round(77,81,12,27,5,person.top,2.2);
  }
}

function paintProp(canvas, name, shift) {
  const tools = ink(canvas);
  tools.c.save();
  tools.c.translate(57,76 + shift * .35);
  tools.c.scale(.58,.58);
  drawSymbol(tools,name);
  tools.c.restore();
}

function paintEvent(canvas, name) {
  const tools = ink(canvas);
  tools.c.clearRect(0,0,100,100);
  drawSymbol(tools,name);
}

function drawSymbol({round,oval,shape,line}, name) {
  const cream = "#fff0bc";
  const gold = "#e9b669";
  const teal = "#80b8aa";
  const blue = "#92bfd3";
  const pink = "#e29188";
  switch (name) {
    case "puzzle":
      shape([[25,28],[43,28],[43,20],[55,20],[60,28],[74,28],[74,42],[81,42],[81,55],[74,59],[74,73],[58,73],[58,65],[43,65],[43,73],[25,73],[25,56],[33,56],[33,43],[25,43]],teal,3);
      break;
    case "button":
      oval(50,50,23,23,gold,3);
      oval(50,50,15,15,cream,1.6);
      for (const y of [45,55]) for (const x of [45,55]) oval(x,y,2.5,2.5,"#805349",0);
      break;
    case "tower":
      round(26,63,48,16,3,blue,2.8);
      round(34,47,33,16,3,pink,2.8);
      round(41,31,20,16,3,gold,2.8);
      shape([[42,31],[51,15],[62,31]],teal,2.8);
      break;
    case "coin":
      oval(50,50,23,23,gold,3);
      oval(50,50,16,16,cream,1.8);
      line([[49,39],[53,36],[53,61]],"#a47451",3);
      break;
    case "car":
      shape([[21,59],[25,49],[37,47],[43,37],[63,37],[74,49],[82,53],[82,68],[21,68]],pink,2.9);
      shape([[44,40],[62,40],[69,48],[39,48]],blue,2.1);
      oval(34,68,6,6,"#635563",2); oval(69,68,6,6,"#635563",2);
      break;
    case "train":
      round(21,58,59,16,4,teal,2.8);
      round(32,40,38,21,4,pink,2.8);
      round(57,34,9,10,2,gold,2.4);
      round(38,44,12,10,2,cream,2);
      oval(35,72,7,7,"#79626a",2);
      oval(65,72,7,7,"#79626a",2);
      break;
    case "cat":
    case "dog": {
      const cat = name === "cat";
      const fur = cat ? "#e5a581" : "#c38e6b";
      oval(49,54,23,20,fur,3);
      if (cat) {
        shape([[28,48],[25,28],[44,38]],fur,2.4);
        shape([[58,38],[73,26],[72,48]],fur,2.4);
        line([[29,53],[13,49]]); line([[29,59],[16,62]]);
        line([[69,53],[84,49]]); line([[69,59],[82,62]]);
      } else {
        oval(27,46,9,15,"#a87353",2.5);
        oval(71,46,9,15,"#a87353",2.5);
        oval(49,59,13,10,cream,1.6);
      }
      oval(41,50,3,3,"#493134",0); oval(58,50,3,3,"#493134",0);
      oval(49,57,4,3,"#6a4842",0);
      break;
    }
    case "paper":
      shape([[19,49],[83,27],[65,74],[49,58],[36,65],[39,54]],cream,3);
      line([[39,54],[72,34],[49,58]],"#8c705c",2.5);
      break;
    case "boat":
      shape([[20,53],[80,53],[66,73],[34,73]],blue,2.8);
      shape([[30,52],[50,22],[71,52]],cream,2.8);
      line([[50,24],[50,50]],"#a07c65",2.2);
      break;
    case "ball":
      oval(50,50,25,25,pink,3);
      line([[28,51],[41,38],[61,36],[74,44]],"#ffe5b9",6);
      line([[43,27],[53,40],[58,59],[57,73]],"#7b5b81",2.7);
      break;
    case "pencil":
      shape([[26,66],[62,29],[73,41],[38,76],[24,78]],gold,2.8);
      shape([[24,78],[28,64],[39,75]],cream,2);
      line([[35,65],[65,35]],"#b77551",2.2);
      break;
    case "card":
      round(22,32,56,42,5,blue,2.8);
      round(27,37,31,31,3,cream,1.8);
      line([[62,46],[71,46]],"#477a76",2);
      line([[62,53],[71,53]],"#477a76",2);
      break;
    case "gift":
      round(25,39,50,37,3,teal,2.9);
      round(22,34,56,11,3,pink,2.7);
      round(45,34,11,42,1,gold,1.9);
      oval(43,29,9,6,pink,2); oval(58,29,9,6,pink,2);
      break;
    case "top":
      oval(50,40,23,9,gold,2.7);
      shape([[28,41],[72,41],[66,55],[50,70],[35,55]],pink,2.8);
      line([[50,38],[50,22]],"#79584c",4);
      line([[36,52],[63,52]],"#ffe1a0",3);
      break;
    case "bowl":
      shape([[20,50],[80,50],[70,70],[56,78],[42,78],[28,70]],teal,2.9);
      oval(50,51,30,9,cream,2.8);
      line([[55,51],[74,26]],"#79584c",4);
      oval(54,52,8,5,blue,1.8);
      break;
    case "jar":
      round(32,34,36,42,9,pink,2.9);
      round(31,29,38,12,3,gold,2.6);
      round(36,52,27,13,3,cream,1.6);
      break;
    case "plate":
      oval(50,55,33,17,cream,3);
      oval(50,55,24,10,teal,2);
      break;
    case "berry":
      shape([[28,39],[38,31],[50,35],[63,31],[74,40],[68,58],[51,75],[34,62]],"#d77c76",3);
      shape([[38,33],[47,29],[43,20],[54,28],[61,20],[60,31],[68,31],[55,39]],teal,2.2);
      for (const [x,y] of [[40,47],[56,46],[61,55],[47,57],[50,65]]) oval(x,y,2,2.3,cream,0);
      break;
    case "juice":
      shape([[38,28],[75,28],[67,61],[44,61]],blue,2.6);
      shape([[45,42],[69,42],[65,59],[47,59]],gold,0);
      round(30,58,48,17,6,teal,2.9);
      oval(63,67,3,3,pink,1.2);
      break;
    case "jug":
      oval(69,52,10,15,"#fdf1d7",2.5);
      shape([[30,32],[62,32],[67,73],[34,73]],blue,2.9);
      shape([[35,50],[62,50],[64,69],[37,69]],gold,1.9);
      break;
    case "flour":
      shape([[36,32],[65,32],[60,39],[70,51],[73,75],[28,75],[30,52],[41,39]],cream,2.9);
      line([[36,35],[64,35]],"#bc8562",3);
      oval(51,57,11,5,gold,1.8);
      oval(51,21,8,5,"#fff8e0",1.8);
      break;
    case "bubble":
      oval(43,53,21,21,blue,2.5);
      oval(70,35,10,10,"#c6e2da",2);
      line([[29,50],[33,42],[41,38]],"#f5faf3",3);
      break;
    case "cup":
      shape([[28,35],[62,35],[58,72],[34,72]],cream,3);
      oval(47,36,17,5,teal,2.7);
      oval(67,50,10,9,"#f8ddb4",2.6);
      break;
    case "dough":
      oval(47,57,29,17,cream,2.7);
      round(32,39,42,13,6,gold,2.5);
      line([[27,45],[20,44]],"#80564c",4);
      line([[77,45],[84,44]],"#80564c",4);
      break;
    case "toast":
      round(29,29,42,44,12,"#c99762",2.7);
      round(35,35,30,32,8,cream,1.6);
      break;
    case "cheese":
      shape([[23,46],[63,30],[78,47],[78,70],[23,70]],gold,2.8);
      line([[24,48],[78,48]],"#815c52",2);
      oval(44,59,6,5,"#c99555",1.6); oval(65,57,4,4,"#c99555",1.6);
      break;
    case "cucumber":
      oval(43,52,27,15,teal,2.8);
      oval(61,53,14,14,"#d8e8a8",2.5);
      oval(61,53,8,7,cream,1.5);
      break;
    case "lemon":
      shape([[22,56],[28,43],[38,35],[53,32],[68,36],[73,43],[80,45],[75,52],[69,65],[54,71],[40,69],[30,65],[24,66]],gold,3);
      line([[38,41],[51,37],[60,39]],"#fff4c2",2.8);
      break;
    case "biscuit":
      oval(49,51,24,22,gold,3);
      for (const [x,y] of [[39,42],[54,40],[60,54],[44,55],[49,63]]) oval(x,y,3.1,3.2,"#9b6955",0);
      break;
    case "butterfly":
      oval(36,44,15,18,pink,2.7);
      oval(63,44,15,18,blue,2.7);
      oval(39,61,11,11,gold,2.5);
      oval(61,61,11,11,gold,2.5);
      oval(50,50,4,17,"#63516b",2);
      line([[49,38],[43,28],[39,26]]); line([[51,38],[58,28],[63,27]]);
      break;
    case "bug":
      oval(50,55,21,20,gold,2.9);
      oval(50,34,9,7,"#74616c",2.4);
      line([[50,39],[50,72]],"#785564",2.2);
      for (const [x,y] of [[40,47],[59,46],[39,58],[60,58]]) oval(x,y,3.4,3.5,pink,1.5);
      break;
    case "bee":
      oval(48,38,10,10,blue,2.2);
      oval(62,36,10,10,blue,2.2);
      oval(49,55,24,14,gold,2.9);
      line([[43,44],[43,65]],"#76545a",4);
      line([[53,43],[54,67]],"#76545a",4);
      oval(66,51,3,3,"#493134",0);
      break;
    case "leaf":
    case "dryleaf":
      shape([[24,67],[29,49],[42,35],[62,28],[76,29],[74,44],[64,60],[45,69]],name === "leaf" ? teal : "#cf9a65",2.8);
      line([[24,73],[44,57],[63,42]],"#4e7867",2.6);
      break;
    case "drop":
      shape([[50,19],[62,37],[70,51],[71,64],[65,74],[55,79],[44,78],[34,72],[29,63],[31,52],[39,38]],blue,3);
      line([[37,59],[42,70],[51,73]],"#deefeb",3);
      break;
    case "snail":
      oval(46,52,21,20,gold,2.9);
      line([[41,50],[45,44],[54,45],[58,53],[54,60],[46,61]],"#98644f",2.5);
      shape([[24,68],[58,65],[69,56],[78,57],[82,65],[78,74],[31,75]],teal,2.7);
      line([[70,57],[69,49]]); line([[77,58],[79,48]]);
      break;
    case "bird":
      oval(47,55,23,17,blue,2.6);
      oval(62,45,14,13,teal,2.6);
      shape([[73,44],[85,49],[73,53]],gold,2);
      oval(66,42,2.8,2.8,"#4d3437",0);
      line([[43,70],[40,78],[33,78]],"#81594b",2.4);
      break;
    case "clip":
      shape([[30,28],[40,25],[60,44],[77,68],[70,75],[48,53]],gold,2.8);
      shape([[70,28],[62,25],[40,45],[24,67],[30,74],[53,53]],teal,2.8);
      oval(51,51,7,6,cream,2.2);
      break;
    case "glove":
      shape([[34,76],[29,56],[21,47],[25,39],[36,48],[35,30],[41,25],[45,42],[46,24],[52,24],[54,42],[57,29],[63,28],[62,45],[66,37],[72,40],[68,62],[60,76]],pink,2.9);
      line([[37,66],[63,66]],"#ad6b65",2.5);
      break;
    case "plant":
      shape([[29,48],[71,48],[65,75],[35,75]],pink,2.8);
      round(25,43,50,9,3,gold,2.4);
      line([[49,46],[50,23]],"#4e7867",3);
      shape([[50,38],[33,35],[28,24],[41,24],[49,29]],teal,2.2);
      shape([[51,29],[58,20],[72,19],[67,29],[54,35]],teal,2.2);
      break;
    case "water":
      round(30,43,35,27,7,teal,2.8);
      shape([[61,51],[81,34],[85,39],[65,61]],blue,2.4);
      oval(46,40,12,6,cream,2.2);
      break;
    case "chime":
      line([[29,29],[70,29]],"#795b4e",4);
      for (const [x,h] of [[35,23],[47,29],[61,20]]) {
        line([[x,29],[x,42]],"#795b4e",1.7);
        round(x-3,42,7,h,3,gold,1.8);
      }
      break;
    case "bus":
      round(19,34,61,38,8,gold,3);
      for (const x of [25,43,61]) round(x,40,13,13,2,blue,1.8);
      oval(33,72,6,6,"#65525d",2); oval(67,72,6,6,"#65525d",2);
      break;
    case "board":
      shape([[20,60],[35,60],[68,46],[77,41],[81,46],[75,53],[35,67],[20,65]],teal,2.8);
      oval(37,69,6,6,pink,2); oval(68,57,6,6,pink,2);
      break;
    case "umbrella":
      shape([[18,52],[26,39],[37,28],[49,24],[63,28],[74,39],[82,52],[66,48],[50,54],[33,48]],pink,3);
      line([[50,54],[50,72],[54,78],[60,77],[62,73]],"#755447",3.2);
      break;
    case "bag":
      round(29,34,43,44,8,teal,2.8);
      round(38,26,22,10,4,cream,2.4);
      round(37,51,26,19,5,gold,2.3);
      line([[42,56],[58,56]],"#886651",2);
      break;
    case "key":
      oval(36,42,15,13,gold,2.8);
      oval(36,42,5,5,cream,2);
      shape([[47,47],[77,60],[74,69],[64,65],[61,69],[54,66],[56,61],[45,58]],gold,2.8);
      break;
    case "shoe":
      shape([[29,38],[48,38],[51,51],[65,58],[76,58],[80,65],[76,73],[25,73],[20,65],[23,51]],blue,2.8);
      line([[35,47],[47,47],[43,51],[52,52]],"#cfeced",2.5);
      line([[25,66],[76,66]],"#596a7c",2.5);
      break;
    case "boot":
      shape([[29,29],[51,29],[51,57],[65,59],[73,64],[72,74],[27,74],[25,65]],blue,2.9);
      line([[30,35],[49,35]],"#c2e1de",3);
      line([[27,67],[71,67]],"#596a7c",2.6);
      break;
    case "hat":
      oval(50,63,30,12,gold,2.8);
      shape([[31,59],[34,44],[40,35],[60,35],[67,44],[69,59]],pink,2.6);
      line([[36,53],[63,53]],"#763f48",2.9);
      break;
    case "cloth":
      shape([[29,26],[70,26],[70,40],[45,40],[45,75],[29,75]],pink,2.8);
      line([[31,64],[43,64]],"#f7c480",3);
      break;
    case "lift":
      round(27,25,46,54,3,blue,2.8);
      line([[50,27],[50,76]],"#657d89",2.5);
      shape([[45,20],[50,14],[55,20]],gold,2.2);
      break;
    case "broom":
      shape([[29,58],[47,62],[43,77],[22,70]],gold,2.5);
      line([[38,62],[65,23]],"#8b6550",4);
      break;
    case "soil":
      shape([[29,51],[45,47],[51,61],[38,77],[30,73],[22,65]],teal,2.6);
      line([[43,54],[67,24]],"#8b6550",4);
      oval(37,63,10,5,"#9d725a",1.4);
      break;
    case "coat":
      shape([[33,29],[45,25],[50,35],[55,25],[68,29],[80,48],[68,55],[63,48],[64,76],[36,76],[37,48],[32,55],[20,48]],blue,2.7);
      line([[50,36],[50,75]],"#557987",2);
      break;
  }
}
