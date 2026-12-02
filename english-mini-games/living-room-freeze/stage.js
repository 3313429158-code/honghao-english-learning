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
  if (person.prop === "book" || person.prop === "water") {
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
    paintProp(ink(canvas), person.prop, hand);
  } else {
    oval(38,109,6.5,7,person.skin,2.2);
    oval(83,109,6.5,7,person.skin,2.2);
    round(32,81,12,27,5,person.top,2.2);
    round(77,81,12,27,5,person.top,2.2);
  }
}

function paintProp({round,oval,shape,line}, prop, shift) {
  const y = 98 + shift * .3;
  switch (prop) {
    case "towel":
      shape([[68,y+1],[92,y-4],[105,y+1],[103,y+20],[76,y+24]],"#fff0bc",2);
      line([[75,y+7],[100,y+4],[98,y+14],[81,y+17]],"#c9826d",1.75);
      break;
    case "paper":
      shape([[69,y+2],[96,y-3],[109,y+13],[78,y+20]],"#fff6e6",2);
      line([[79,y+10],[87,y+6],[94,y+11],[99,y+8]],"#47939c",2);
      line([[94,y+4],[110,y-10]],"#a36a4a",3);
      break;
    case "books":
      round(68,y+7,38,9,2,"#f0c26b",2);
      round(72,y,31,9,2,"#719e9a",2);
      line([[77,y+4],[99,y+4]],"#fef1cf",2);
      break;
    case "plate":
      oval(89,y+8,22,10,"#f5f7e9",2);
      oval(89,y+8,13,5,"#a6c7b3",1.5);
      break;
    case "book":
      shape([[63,y-7],[82,y-4],[89,y],[97,y-6],[113,y-9],[111,y+10],[90,y+16],[66,y+12]],"#a8c5aa",2);
      line([[90,y],[89,y+14]],"#698970",2);
      break;
    case "water":
      round(76,y,26,17,4,"#70aaa3",2);
      shape([[99,y+4],[116,y-6],[118,y-2],[104,y+15]],"#70aaa3",2);
      oval(86,y,10,3,"#d6e9cf",1.6);
      break;
    case "sandwich":
      shape([[70,y+13],[85,y-3],[108,y+12],[104,y+20],[72,y+19]],"#b17b54",2);
      shape([[71,y+13],[85,y+1],[107,y+13],[91,y+16]],"#b4be63",1.5);
      shape([[71,y+11],[84,y-7],[108,y+10],[91,y+13]],"#f6d295",2);
      break;
    case "bag":
      round(76,y-1,27,26,5,"#d4a65e",2);
      round(85,y-7,10,8,3,"#a77a50",2);
      round(81,y+10,17,11,2,"#ead29b",2);
      break;
  }
}

function paintEvent(canvas, name) {
  const {c,round,oval,shape,line} = ink(canvas);
  c.clearRect(0,0,100,100);
  switch (name) {
    case "bell":
      shape([[32,66],[38,57],[38,43],[44,34],[55,34],[62,42],[63,57],[69,66]],"#f2c165",3);
      oval(51,69,5,4,"#d88e50",1.5);
      line([[28,43],[24,52],[25,57]]); line([[73,44],[77,53],[76,59]]);
      break;
    case "phone":
      round(36,26,29,50,6,"#6f9b96",3);
      round(40,31,21,33,2,"#d6eee1",1.6);
      line([[25,45],[22,53]],"#b16657"); line([[76,44],[79,53]],"#b16657");
      break;
    case "lamp":
      shape([[38,27],[62,27],[73,55],[26,55]],"#f8d982",3);
      line([[50,55],[50,74],[66,74]],"#705345",4);
      line([[46,17],[46,12]],"#d98b4e",3); line([[24,25],[17,20]],"#d98b4e",3); line([[76,25],[83,19]],"#d98b4e",3);
      break;
    case "clock":
      oval(50,51,24,24,"#fff6ce",3);
      line([[50,34],[50,51],[60,56]],"#705345",3);
      line([[24,22],[16,31]],"#b16657",3); line([[76,22],[84,31]],"#b16657",3);
      break;
    case "toast":
      round(25,52,50,20,5,"#77a29c",3);
      round(36,26,28,33,8,"#bc885b",3);
      round(41,31,18,20,5,"#f6d394",0);
      break;
    case "flower":
      line([[50,73],[54,54],[49,44]],"#5d8965",4);
      oval(49,37,12,12,"#e4908e",3);
      oval(49,37,5,5,"#f7ca78",1.5);
      break;
    case "door":
      round(32,22,36,55,1,"#bb8660",3);
      shape([[36,26],[64,21],[64,73],[36,77]],"#dbb183",2.7);
      oval(59,50,3,3,"#f9d879",1.2);
      break;
    case "fan":
      oval(50,46,25,25,"#c5dfd5",2.5);
      oval(45,34,5,10,"#719c95",1.7); oval(40,52,10,4,"#719c95",1.7); oval(58,52,6,10,"#719c95",1.7);
      oval(50,46,5,5,"#f4c46d",1.9);
      line([[50,71],[50,78],[64,78]],"#705345",3);
      break;
    case "mug":
      shape([[28,44],[54,30],[69,59],[43,73]],"#d77f72",3);
      oval(65,44,8,9,"#ffe3bc",2.5);
      line([[68,73],[79,76],[83,73]],"#689995",3);
      break;
  }
}
