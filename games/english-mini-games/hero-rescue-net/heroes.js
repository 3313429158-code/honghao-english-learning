"use strict";

const colorInk = {
  blue: ["#5998ff", "#2f56cb"],
  pink: ["#ff7bc9", "#c8297d"],
  yellow: ["#ffda5f", "#e9962b"]
};
const faces = [
  ["#ffd49d","#dc9665"], ["#b87951","#875036"], ["#f6b889","#d98468"], ["#91604e","#603a38"]
];

function heroArt(hero) {
  const canvas = document.createElement("canvas");
  canvas.width = 192;
  canvas.height = 208;
  canvas.setAttribute("aria-hidden", "true");
  const ctx = canvas.getContext("2d");
  ctx.scale(2,2);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  const ink = "#28203f";
  const [cape, shade] = colorInk[hero.color];
  const [skin, skinShade] = faces[hero.id % faces.length];

  function shape(points, fill, stroke = 2.5) {
    ctx.beginPath();
    ctx.moveTo(...points[0]);
    points.slice(1).forEach(p => ctx.lineTo(...p));
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.lineWidth = stroke;
      ctx.strokeStyle = ink;
      ctx.stroke();
    }
  }

  function oval(x,y,rx,ry,fill,stroke = 0) {
    ctx.beginPath();
    ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = ink;
      ctx.lineWidth = stroke;
      ctx.stroke();
    }
  }

  function rect(x,y,w,h,r,fill,stroke = 2.5) {
    ctx.beginPath();
    ctx.roundRect(x,y,w,h,r);
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = ink;
      ctx.lineWidth = stroke;
      ctx.stroke();
    }
  }

  oval(49,94,31,5,"#29185329");
  shape([[31,47],[64,46],[71,57],[87,88],[72,86],[55,93],[39,87],[11,90],[24,59]],cape);
  shape([[60,48],[67,53],[83,85],[70,84],[59,89],[48,79]],shade,0);
  shape([[30,57],[23,74],[16,85],[27,84],[37,63]],"#fff4f299",0);
  rect(30,69,16,22,6,"#5341a6");
  rect(51,69,16,22,6,"#5341a6");
  rect(26,84,20,10,5,"#32276c");
  rect(51,84,20,10,5,"#32276c");
  rect(22,54,14,21,6,"#6254b8");
  rect(61,54,14,21,6,"#6254b8");
  oval(27,73,7,6,"#f8efee",2);
  oval(70,73,7,6,"#f8efee",2);
  rect(31,51,36,31,9,"#5b49a2");
  rect(31,72,36,7,2,"#3d3373",1.8);
  oval(49,63,13,13,"#fff6e9",2.3);

  if (hero.badge === "star") {
    const star = Array.from({length:10},(_,i) => {
      const angle = i * Math.PI / 5 - Math.PI / 2;
      const radius = i % 2 ? 4.1 : 9;
      return [49 + Math.cos(angle)*radius,63 + Math.sin(angle)*radius];
    });
    shape(star,"#ffd34e",1.5);
  } else if (hero.badge === "heart") {
    shape([[40,61],[41,57],[45,55],[49,58],[53,55],[57,57],[58,61],[49,70]],"#f05e80",1.5);
  } else {
    shape([[50,54],[43,64],[48,64],[46,73],[56,60],[51,60],[54,54]],"#2bb9cf",1.5);
  }

  oval(48,30,29,24,hero.helmet ? "#94e8eb" : ink,2.8);
  oval(24,36,6.5,8,hero.helmet ? "#62b9cd" : skinShade,2);
  oval(72,36,6.5,8,hero.helmet ? "#62b9cd" : skinShade,2);
  oval(48,34,22,19,skinShade,2.1);
  oval(46,32,20,17,skin);
  if (hero.helmet) {
    shape([[21,27],[24,18],[34,9],[49,6],[65,11],[73,20],[76,29],[69,30],[64,23],[36,23],[27,31]],"#91e4e8");
    rect(33,14,30,6,3,"#d4ffff",0);
    rect(44,8,8,12,3,"#fff6e9",1.6);
  } else {
    shape([[23,27],[26,15],[37,7],[50,8],[58,5],[73,14],[75,25],[69,30],[66,22],[54,26],[43,20],[32,30]],ink);
    shape([[32,16],[41,11],[50,13],[58,11],[65,15],[52,16],[45,15]],"#4e3e64",0);
  }
  oval(39,34,2.5,3.7,ink);
  oval(58,34,2.5,3.7,ink);
  oval(32,41,4.2,2.4,"#f0788777");
  oval(63,41,4.2,2.4,"#f0788777");
  shape([[42,42],[56,42],[52,47],[47,48]],ink,0);
  shape([[44,42],[54,42],[52,44],[46,44]],"#fff8ef",0);
  return canvas;
}
