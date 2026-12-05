const iconColors = {
  helmet: ["#cbedff", "#7face4"],
  battery: ["#ffbd72", "#ce633d"],
  tank: ["#6de7ed", "#328ca8"],
  robot: ["#c5c6ff", "#7468c2"],
  torch: ["#ffe5a6", "#d89b49"],
  case: ["#ff997a", "#bb5144"],
  wrench: ["#a2e0ff", "#567baf"],
  mask: ["#aeeabf", "#548c88"]
};

function cargoIcon(id) {
  const canvas = document.createElement("canvas");
  canvas.width = 112;
  canvas.height = 84;
  canvas.dataset.item = id;
  canvas.setAttribute("aria-hidden", "true");
  const ctx = canvas.getContext("2d");
  const [light, shade] = iconColors[id];
  const outline = "#152644";
  ctx.scale(1.4, 1.4);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  function polygon(points, fill, width = 1.7) {
    ctx.beginPath();
    ctx.moveTo(...points[0]);
    points.slice(1).forEach(point => ctx.lineTo(...point));
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (width) {
      ctx.strokeStyle = outline;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }

  function rounded(x,y,w,h,r,fill,width=1.7) {
    ctx.beginPath();
    ctx.roundRect(x,y,w,h,r);
    ctx.fillStyle = fill;
    ctx.fill();
    if (width) {
      ctx.strokeStyle = outline;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }

  function line(points, color, width = 2) {
    ctx.beginPath();
    ctx.moveTo(...points[0]);
    points.slice(1).forEach(point => ctx.lineTo(...point));
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  ctx.fillStyle = "#0005";
  ctx.beginPath();
  ctx.ellipse(42,52,26,3.5,0,0,Math.PI*2);
  ctx.fill();

  switch (id) {
    case "helmet":
      rounded(14,13,49,36,15,light);
      polygon([[43,14],[56,18],[63,28],[63,40],[55,47],[43,48],[49,35]],shade,0);
      rounded(16,24,39,15,6,"#274767");
      line([[20,30],[31,26],[41,26]],"#88ddf7");
      rounded(47,35,13,9,3,"#6edee4");
      line([[25,44],[34,44]],"#5485b0");
      break;
    case "battery":
      polygon([[21,15],[47,15],[60,20],[60,48],[50,52],[21,49],[18,44],[18,20]],light);
      polygon([[48,16],[59,20],[59,48],[49,51],[49,22]],shade,0);
      rounded(26,10,9,8,2,"#d7edfb");
      rounded(42,10,8,8,2,"#d7edfb");
      rounded(22,24,25,19,3,"#9d4c41");
      polygon([[36,25],[29,34],[35,34],[32,42],[42,31],[36,31]],"#ffe8ad",0);
      break;
    case "tank":
      rounded(27,6,23,8,2,"#a8c2e0");
      rounded(33,11,12,8,2,"#7596b7");
      rounded(20,16,38,35,10,light);
      polygon([[46,17],[54,21],[57,29],[57,42],[51,48],[45,49],[49,40],[49,26]],shade,0);
      rounded(21,27,36,8,2,"#306077");
      line([[25,22],[31,20],[38,20]],"#d9fdff");
      rounded(34,37,11,7,2,"#def7ff",0);
      break;
    case "robot":
      line([[41,14],[41,8],[47,5]],light,2.5);
      rounded(26,29,27,17,5,shade);
      rounded(19,13,40,23,7,light);
      rounded(22,19,31,11,4,"#294073");
      rounded(27,22,6,4,2,"#81f4f2",0);
      rounded(40,22,6,4,2,"#81f4f2",0);
      rounded(17,36,10,11,3,shade);
      rounded(53,36,10,11,3,shade);
      rounded(27,44,11,6,2,light);
      rounded(42,44,11,6,2,light);
      break;
    case "torch":
      polygon([[11,27],[37,26],[47,20],[63,20],[65,42],[48,42],[37,36],[12,38]],light);
      polygon([[11,34],[37,33],[48,39],[63,38],[65,42],[48,42],[37,37],[12,38]],shade,0);
      rounded(56,19,12,24,3,"#8e6946");
      rounded(62,23,6,16,2,"#fff2bc",0);
      rounded(22,23,12,5,2,"#de8257");
      line([[16,29],[16,35]],"#91654a");
      break;
    case "case":
      rounded(32,10,16,12,4,"#fbc8b0");
      polygon([[18,20],[55,19],[66,25],[66,45],[61,50],[18,49],[13,44],[13,25]],light);
      polygon([[54,20],[65,25],[65,44],[60,49],[54,49]],shade,0);
      line([[15,30],[52,30],[65,27]],outline,1.9);
      rounded(24,28,8,10,2,"#ffe0a9");
      rounded(42,28,7,10,2,"#ffe0a9");
      line([[21,43],[49,43]],"#ae5146");
      break;
    case "wrench":
      polygon([[15,37],[22,33],[34,38],[49,24],[48,15],[57,10],[57,18],[63,22],[70,16],[69,27],[61,33],[54,32],[35,48],[25,51],[16,47],[21,42],[15,40]],light);
      line([[23,46],[30,47],[51,29]],shade,2.8);
      break;
    case "mask":
      polygon([[22,24],[15,25],[13,33],[18,40],[24,40],[24,34],[20,32],[24,29]],shade);
      polygon([[58,24],[65,25],[67,33],[62,40],[56,40],[56,34],[60,32],[56,29]],shade);
      polygon([[22,27],[31,18],[49,18],[58,27],[56,42],[46,49],[34,49],[24,42]],light);
      polygon([[28,29],[33,23],[47,23],[53,29],[52,38],[46,44],[34,44],[28,38]],"#376a79");
      line([[32,29],[43,26],[49,29]],"#a4ddbe");
      rounded(36,36,9,8,2,"#d9f4dd",0);
      break;
  }
  return canvas;
}
