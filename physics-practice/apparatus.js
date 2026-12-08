'use strict';

const apparatusNames = [
  '斜面小车和刻度尺', '音叉和声波', '温度计和加热烧杯', '三棱镜和色散', '凸透镜成像台', '托盘天平和量筒',
  '弹簧测力计', '小车与悬挂砝码', 'U 形管压强计', '溢水杯和悬挂物体', '摆球与摆线', '滑轮组',
  '比较吸热能力的实验装置', '四冲程热机模型', '电池、小灯泡和开关', '滑动变阻器和电压表',
  '伏安法测电阻电路', '电能表和电热丝', '三孔插座与断路器', '通电螺线管与小磁针',
  '卫星通信天线', '光伏板和风力发电机',
];

function renderApparatus(root) {
  for (const canvas of root.querySelectorAll('canvas[data-apparatus]')) {
    drawApparatus(canvas, Number(canvas.dataset.apparatus));
  }
}

function drawApparatus(canvas, chapter) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = 176 * scale;
  canvas.height = 112 * scale;
  ctx.scale(scale, scale);
  ctx.lineWidth = 2;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const ink = '#2163a3';
  const cyan = '#0588b8';
  const faint = '#c8e2f4';
  const blue = '#dfeefa';
  const paper = '#f8fcff';
  const water = '#b2e2f0';
  const amber = '#bc6e29';

  function poly(points, stroke = ink, fill = null) {
    ctx.beginPath();
    points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
    if (fill) {
      ctx.closePath();
      ctx.fillStyle = fill;
      ctx.fill();
    }
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }

  function circle(x, y, radius, fill = paper, stroke = ink) {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }

  function box(x, y, width, height, fill = paper, stroke = ink) {
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, Math.min(4, width * .12, height * .25));
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    ctx.strokeStyle = stroke;
    ctx.stroke();
  }

  function arc(x, y, radius, start, end, color = ink, dashed = false) {
    ctx.save();
    if (dashed) ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.arc(x, y, radius, start, end);
    ctx.strokeStyle = color;
    ctx.stroke();
    ctx.restore();
  }

  function text(value, x, y, color = ink, size = 11) {
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = `600 ${size}px ui-monospace, monospace`;
    ctx.fillText(value, x, y);
  }

  function wave(x, y, width, amplitude, cycles, color = cyan) {
    const samples = Array.from({ length: width + 1 }, (_, i) => [
      x + i, y + Math.sin(i / width * Math.PI * 2 * cycles) * amplitude,
    ]);
    poly(samples, color);
  }

  function spring(x, y, height, width = 5, turns = 6) {
    const points = [[x, y]];
    for (let i = 0; i < turns * 2; i++) {
      points.push([x + (i % 2 ? -width : width), y + (i + 1) * height / (turns * 2 + 1)]);
    }
    points.push([x, y + height]);
    poly(points, cyan);
  }

  function glass(x, y, width, height, liquid = .5) {
    const level = y + height * (1 - liquid);
    poly([[x + 4, level], [x + width - 4, level], [x + width - 4, y + height - 3], [x + 4, y + height - 3]], water, water);
    poly([[x - 4, y], [x, y], [x + 3, y + height], [x + width - 3, y + height], [x + width, y], [x + width + 4, y]]);
    poly([[x + 5, level], [x + width - 5, level]], cyan);
    for (let mark = y + 11; mark < y + height - 4; mark += 9) poly([[x + width - 10, mark], [x + width - 4, mark]], cyan);
  }

  function measure(x, y, letter) {
    circle(x, y, 13, paper);
    text(letter, x, y + .5);
  }

  function cart(x, y, width = 44) {
    box(x, y, width, 12, blue);
    circle(x + 8, y + 15, 4.5, paper);
    circle(x + width - 8, y + 15, 4.5, paper);
  }

  function ground(y = 90) {
    poly([[18, y], [153, y]], faint);
  }

  switch (chapter) {
    case 1:
      poly([[21, 78], [139, 42], [139, 78]], ink, blue);
      ctx.save();
      ctx.translate(104, 36);
      ctx.rotate(-.30);
      cart(-22, -3);
      ctx.restore();
      box(32, 89, 109, 10, paper);
      for (let x = 38; x < 141; x += 7) poly([[x, 90], [x, x % 2 ? 96 : 94]], cyan);
      break;
    case 2:
      poly([[42, 24], [42, 52], [45, 59], [52, 65], [52, 87], [59, 87], [59, 65], [66, 59], [69, 52], [69, 24]]);
      for (let n = 0; n < 3; n++) arc(67, 42, 15 + n * 8, -.91, .93, faint);
      wave(82, 49, 72, 12, 3);
      ground(94);
      break;
    case 3:
      glass(63, 46, 59, 40, .55);
      box(79, 16, 9, 54);
      circle(83.5, 69, 5.7, cyan);
      poly([[84, 69], [84, 30]], cyan);
      for (let y = 25; y < 60; y += 6) poly([[88, y], [94, y]], ink);
      poly([[76, 91], [107, 91], [112, 98], [71, 98]], ink, blue);
      poly([[91, 90], [87, 85], [92, 78], [95, 84], [93, 90]], amber);
      break;
    case 4:
      poly([[17, 63], [65, 59]], ink);
      poly([[87, 21], [57, 80], [120, 80]], ink, blue);
      [[58, '#bd6d54'], [64, '#ad8138'], [70, '#24898d'], [76, '#416eb3']].forEach(([y, color]) => poly([[68, 57], [107, 57], [154, y]], color));
      ground(89);
      break;
    case 5:
      poly([[14, 53], [156, 53]], faint);
      ctx.beginPath();
      ctx.moveTo(86, 20); ctx.quadraticCurveTo(106, 53, 86, 85); ctx.quadraticCurveTo(66, 53, 86, 20);
      ctx.fillStyle = blue; ctx.fill(); ctx.strokeStyle = ink; ctx.stroke();
      poly([[39, 72], [39, 35], [35, 41], [39, 35], [43, 41]]);
      poly([[132, 29], [132, 84], [143, 84]]);
      poly([[39, 35], [86, 35], [132, 73]], cyan);
      poly([[39, 35], [86, 53], [132, 73]], cyan);
      poly([[24, 94], [152, 94]], ink);
      break;
    case 6:
      poly([[64, 31], [64, 86], [39, 86], [88, 86]]);
      poly([[29, 38], [99, 38]]);
      circle(64, 38, 4, cyan);
      for (const x of [32, 96]) {
        poly([[x, 39], [x - 13, 62], [x + 13, 62], [x, 39]], cyan);
        poly([[x - 16, 62], [x + 16, 62], [x + 11, 68], [x - 11, 68]], ink, blue);
      }
      glass(122, 23, 17, 65, .42);
      poly([[115, 90], [147, 90]]);
      break;
    case 7:
      circle(86, 18, 6, paper);
      box(75, 24, 24, 56, blue);
      for (let y = 31; y < 74; y += 7) poly([[78, y], [83, y]], ink);
      spring(91, 30, 36, 3, 5);
      poly([[91, 67], [91, 87], [87, 90], [84, 88]]);
      box(79, 91, 22, 10, blue);
      break;
    case 8:
      poly([[18, 68], [126, 68], [126, 93]]);
      cart(39, 49);
      circle(126, 55, 9, blue);
      poly([[83, 53], [126, 46], [135, 55], [135, 81]], cyan);
      box(128, 81, 14, 14, blue);
      break;
    case 9:
      poly([[37, 28], [37, 65], [41, 78], [50, 84], [63, 84], [72, 77], [76, 65], [76, 28]]);
      poly([[43, 53], [43, 66], [48, 76], [62, 77], [70, 66], [70, 43]], cyan);
      poly([[76, 28], [90, 18], [113, 22], [132, 36], [132, 60]]);
      glass(103, 45, 51, 45, .74);
      box(124, 59, 16, 6, blue);
      for (let y = 33; y < 68; y += 7) poly([[49, y], [65, y]], faint);
      break;
    case 10:
      glass(45, 44, 66, 46, .77);
      poly([[110, 54], [122, 54], [128, 61], [128, 67]], cyan);
      glass(119, 73, 29, 22, .30);
      box(72, 13, 18, 26, blue);
      spring(81, 17, 14, 3, 3);
      poly([[81, 39], [81, 65]]);
      box(72, 66, 18, 14, paper);
      ground(98);
      break;
    case 11:
      circle(85, 20, 4, cyan);
      poly([[42, 20], [128, 20]]);
      for (const [x, y] of [[47, 67], [85, 82], [123, 67]]) {
        poly([[85, 20], [x, y]], x === 85 ? ink : faint);
        circle(x, y, 8, x === 85 ? blue : paper, x === 85 ? ink : faint);
      }
      arc(85, 20, 62, .71, 2.43, cyan, true);
      break;
    case 12:
      poly([[38, 18], [132, 18]]);
      circle(91, 40, 11, blue);
      circle(68, 67, 12, blue);
      poly([[56, 18], [56, 67]], cyan);
      arc(68, 67, 12, 0, Math.PI, cyan);
      poly([[80, 67], [80, 40]], cyan);
      arc(91, 40, 11, Math.PI, 2 * Math.PI, cyan);
      poly([[102, 40], [102, 83]], cyan);
      circle(68, 67, 3, ink);
      circle(91, 40, 3, ink);
      poly([[68, 79], [68, 88]]);
      box(55, 88, 26, 12, blue);
      break;
    case 13:
      glass(34, 45, 42, 35, .55);
      glass(99, 45, 42, 35, .55);
      for (const x of [54, 120]) {
        box(x, 20, 6, 42);
        poly([[x + 3, 30], [x + 3, 58]], amber);
        box(x - 15, 84, 36, 9, blue);
      }
      poly([[30, 98], [147, 98]], faint);
      break;
    case 14:
      box(56, 22, 62, 48, paper);
      poly([[42, 30], [66, 30], [66, 45]], cyan);
      poly([[108, 45], [108, 30], [131, 30]], cyan);
      box(64, 52, 47, 11, blue);
      circle(86, 85, 12, paper);
      poly([[88, 64], [92, 86]]);
      circle(92, 86, 3, cyan);
      poly([[83, 25], [89, 31], [84, 34], [91, 39]], amber);
      break;
    case 15:
      poly([[37, 76], [26, 76], [26, 31], [68, 31]]);
      poly([[94, 31], [145, 31], [145, 76], [92, 76]]);
      poly([[37, 76], [51, 76]]);
      poly([[57, 76], [69, 76], [86, 64]]);
      poly([[91, 76], [93, 76]]);
      poly([[51, 66], [51, 86]]);
      poly([[57, 71], [57, 81]]);
      circle(81, 31, 13, blue);
      poly([[74, 25], [88, 37], [81, 41], [74, 25]], cyan);
      circle(69, 76, 2, cyan);
      circle(91, 76, 2, cyan);
      break;
    case 16:
      box(27, 49, 83, 20, blue);
      for (let x = 38; x < 103; x += 7) poly([[x, 52], [x, 66]], faint);
      poly([[20, 59], [27, 59]]);
      poly([[110, 59], [116, 59]]);
      poly([[34, 38], [108, 38]]);
      poly([[72, 38], [72, 51], [68, 46], [72, 51], [76, 46]], cyan);
      box(32, 72, 71, 8, paper);
      measure(138, 44, 'V');
      break;
    case 17:
      poly([[34, 85], [24, 85], [24, 57], [42, 57]]);
      poly([[68, 57], [84, 57], [84, 24], [97, 24]]);
      poly([[123, 24], [139, 24], [139, 57], [120, 57]]);
      poly([[139, 57], [151, 57], [151, 85], [55, 85]]);
      poly([[84, 57], [92, 57]]);
      box(92, 51, 28, 12, blue);
      poly([[34, 76], [34, 94]]);
      poly([[42, 80], [42, 90]]);
      poly([[42, 85], [55, 85]]);
      measure(55, 57, 'A');
      measure(110, 24, 'V');
      break;
    case 18:
      box(42, 20, 68, 69, blue);
      box(52, 33, 48, 21, paper);
      text('kWh', 76, 44);
      circle(62, 70, 4, cyan);
      circle(89, 70, 4, paper);
      wave(116, 62, 37, 7, 3, amber);
      poly([[116, 62], [116, 85], [109, 85]], cyan);
      break;
    case 19:
      box(28, 31, 56, 56, blue);
      circle(56, 59, 21, paper);
      poly([[56, 45], [56, 50]]);
      poly([[48, 58], [45, 64]]);
      poly([[64, 58], [67, 64]]);
      box(104, 23, 39, 70, blue);
      box(112, 45, 23, 17, paper);
      poly([[117, 50], [130, 50]], cyan);
      for (const y of [30, 86]) circle(124, y, 2.5, paper);
      break;
    case 20:
      box(41, 48, 86, 22, blue);
      for (let x = 47; x < 127; x += 9) {
        ctx.beginPath(); ctx.ellipse(x, 59, 5, 20, -.18, 0, Math.PI * 2);
        ctx.strokeStyle = cyan; ctx.stroke();
      }
      poly([[37, 59], [29, 59], [29, 84], [65, 84]]);
      poly([[127, 59], [139, 59], [139, 84], [101, 84]]);
      circle(84, 86, 13, paper);
      poly([[84, 86], [77, 80], [91, 84], [84, 86]], cyan, blue);
      break;
    case 21:
      const edge = [[36, 25], [96, 85]];
      ctx.beginPath();
      ctx.moveTo(...edge[0]); ctx.quadraticCurveTo(24, 93, ...edge[1]); ctx.closePath();
      ctx.fillStyle = blue; ctx.fill(); ctx.strokeStyle = ink; ctx.stroke();
      poly([[64, 53], [96, 25], [88, 21]]);
      circle(95, 25, 3, cyan);
      arc(91, 31, 21, -.92, .34, cyan);
      arc(91, 31, 31, -.92, .34, cyan);
      arc(91, 31, 41, -.92, .34, faint);
      poly([[58, 77], [58, 96], [101, 96], [82, 96], [70, 79]]);
      break;
    case 22:
      poly([[26, 51], [95, 51], [110, 84], [15, 84]], ink, blue);
      for (const y of [62, 73]) poly([[22, y], [100, y]], cyan);
      for (let x = 43; x < 93; x += 16) poly([[x, 52], [x - 3, 83]], cyan);
      poly([[57, 85], [57, 96], [75, 96]]);
      poly([[130, 38], [126, 94], [135, 94], [132, 38]]);
      poly([[131, 38], [128, 12], [134, 15], [131, 38], [107, 49], [110, 54], [131, 38], [152, 54], [155, 48], [131, 38]], ink, blue);
      circle(131, 38, 3, cyan);
      break;
  }
}
