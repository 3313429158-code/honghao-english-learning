'use strict';

const townWidth = 540;
const townHeight = 382;
const townNodes = [85, 190, 293].flatMap((y) => [88, 270, 452].map((x) => ({ x, y })));
const depotNode = 7;
const townBuildings = [
  { node: 0, roof: '#b75f47', wall: '#ffe0b5', name: '新邻里', shape: 'gable' },
  { node: 2, roof: '#835e88', wall: '#f8d9be', name: '艺术馆', shape: 'striped' },
  { node: 4, roof: '#3a8073', wall: '#eef1cd', name: '安全站', shape: 'cross' },
  { node: 6, roof: '#496f89', wall: '#cddfea', name: '运动工坊', shape: 'gable' },
  { node: 8, roof: '#b97137', wall: '#ffe0a9', name: '发明馆', shape: 'flat' }
];
const depot = { node: depotNode, roof: '#806753', wall: '#f5deb5', name: '快递站', shape: 'striped' };
const streets = [[0, 1], [1, 2], [0, 3], [2, 5], [3, 4], [4, 5], [3, 6], [4, 7], [5, 8], [6, 7], [7, 8]];
const directions = {
  up: { step: -3, angle: 0 },
  right: { step: 1, angle: Math.PI / 2 },
  down: { step: 3, angle: Math.PI },
  left: { step: -1, angle: -Math.PI / 2 }
};

function createTownMap(canvas, controls, arrived) {
  const context = canvas.getContext('2d');
  context.scale(canvas.width / townWidth, canvas.height / townHeight);
  const scenery = document.createElement('canvas');
  scenery.width = canvas.width;
  scenery.height = canvas.height;
  const background = scenery.getContext('2d');
  background.scale(scenery.width / townWidth, scenery.height / townHeight);
  const buttons = [...controls.querySelectorAll('button')];
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let node = depotNode;
  let angle = 0;
  let target = 0;
  let delivered = 0;
  let driving = true;
  let frame = 0;
  let moving = false;
  let heldPointer = null;
  let repeat = 0;

  function rect(ctx, x, y, width, height, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.roundRect(x, y, width, height, radius);
    ctx.fill();
  }

  function circle(ctx, x, y, radius, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();
  }

  function polygon(ctx, points, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(...points[0]);
    for (const point of points.slice(1)) ctx.lineTo(...point);
    ctx.closePath();
    ctx.fill();
  }

  function strokeRoad(ctx, color, width, dash = []) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.setLineDash(dash);
    for (const [a, b] of streets) {
      ctx.beginPath();
      ctx.moveTo(townNodes[a].x, townNodes[a].y);
      ctx.lineTo(townNodes[b].x, townNodes[b].y);
      ctx.stroke();
    }
    ctx.setLineDash([]);
  }

  function tree(ctx, x, y, size) {
    circle(ctx, x + 3, y + 5, size, '#8c986142');
    rect(ctx, x - 2, y + 3, 4, size, 1, '#856745');
    circle(ctx, x, y, size, '#438460');
    circle(ctx, x - size * .22, y - size * .25, size * .67, '#71a66f');
  }

  function label(ctx, text, x, y, color) {
    ctx.font = 'bold 19px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const width = Math.max(64, Math.ceil(ctx.measureText(text).width) + 16);
    rect(ctx, x - width / 2, y - 12, width, 24, 6, color);
    ctx.fillStyle = '#fffdf5';
    ctx.fillText(text, x, y + 1);
  }

  function building(ctx, place) {
    const x = townNodes[place.node].x;
    const y = [0, 2, 4].includes(place.node) ? townNodes[place.node].y - 48 : townNodes[place.node].y + 48;
    rect(ctx, x - 39, y - 22, 83, 41, 6, '#496a493b');
    rect(ctx, x - 38, y - 21, 76, 34, 4, place.wall);
    if (place.shape === 'gable') {
      polygon(ctx, [[x - 44, y - 19], [x, y - 36], [x + 44, y - 19]], place.roof);
    } else {
      rect(ctx, x - 43, y - 33, 86, 13, 4, place.roof);
      if (place.shape === 'striped') {
        for (const offset of [-27, -9, 9, 27]) rect(ctx, x + offset - 4, y - 32, 8, 11, 1, '#fff5d6a8');
      }
    }
    rect(ctx, x - 7, y - 14, 14, 27, 2, place.roof);
    rect(ctx, x - 27, y - 13, 12, 10, 2, '#688787');
    rect(ctx, x + 15, y - 13, 12, 10, 2, '#688787');
    if (place.shape === 'cross') {
      rect(ctx, x - 8, y - 30, 16, 4, 1, '#fff9e8');
      rect(ctx, x - 2, y - 34, 4, 12, 1, '#fff9e8');
    }
    label(ctx, place.name, x, y + 15, place.roof);
  }

  function drawScenery() {
    const ctx = background;
    rect(ctx, 0, 0, townWidth, townHeight, 0, '#d4e5b6');
    for (const [x, y, w, h, color] of [
      [114, 109, 125, 52, '#b9d6a1'],
      [306, 108, 120, 49, '#bbd99c'],
      [114, 218, 130, 52, '#c2dca5'],
      [297, 218, 127, 52, '#adcfa0']
    ]) rect(ctx, x, y, w, h, 15, color);
    rect(ctx, 316, 222, 90, 39, 17, '#8fc4bc');
    rect(ctx, 326, 228, 69, 24, 12, '#a9d6ce');
    strokeRoad(ctx, '#a9b4a0', 36);
    strokeRoad(ctx, '#52635e', 27);
    strokeRoad(ctx, '#f3e7a7', 1.5, [5, 6]);
    for (const [x, y, size] of [
      [20, 67, 14], [27, 141, 10], [25, 246, 13], [20, 337, 10], [511, 64, 11],
      [511, 145, 14], [516, 243, 10], [518, 333, 13], [185, 126, 14], [219, 140, 11],
      [369, 126, 15], [404, 142, 10], [155, 242, 13], [206, 238, 11],
      [164, 32, 12], [215, 44, 14], [281, 30, 12], [340, 43, 17], [402, 27, 10],
      [167, 347, 14], [209, 353, 10], [339, 345, 11], [378, 351, 12]
    ]) tree(ctx, x, y, size);
    for (const place of [...townBuildings, depot]) building(ctx, place);
  }

  function drawCar({ x, y }) {
    const ctx = context;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    rect(ctx, -13, -21, 27, 44, 8, '#152c2945');
    for (const side of [-13, 9]) {
      rect(ctx, side, -13, 5, 10, 2, '#1a2f30');
      rect(ctx, side, 7, 5, 10, 2, '#1a2f30');
    }
    rect(ctx, -10, -20, 20, 40, 6, '#d3523d');
    rect(ctx, -7, -16, 14, 9, 2, '#e4f4ef');
    rect(ctx, -8, -4, 16, 20, 3, '#fff2cf');
    rect(ctx, -4, 1, 8, 10, 1, '#ba804b');
    rect(ctx, -1, 1, 2, 10, 0, '#e5b878');
    circle(ctx, -6, -19, 2, '#ffe89f');
    circle(ctx, 6, -19, 2, '#ffe89f');
    ctx.restore();
  }

  function paint(position = townNodes[node]) {
    context.drawImage(scenery, 0, 0, townWidth, townHeight);
    if (townBuildings[target]) {
      const { x, y } = townNodes[townBuildings[target].node];
      circle(context, x, y, 17, '#ffe18b');
      circle(context, x, y, 11, '#997326');
      circle(context, x, y, 8, '#fff0bc');
    }
    for (const place of townBuildings.slice(0, delivered)) {
      const point = townNodes[place.node];
      const y = [0, 2, 4].includes(place.node) ? point.y - 60 : point.y + 39;
      circle(context, point.x + 42, y, 12, '#f8fff4');
      circle(context, point.x + 42, y, 10, '#20805d');
      context.fillStyle = 'white';
      context.font = 'bold 13px sans-serif';
      context.textBaseline = 'middle';
      context.textAlign = 'center';
      context.fillText('✓', point.x + 42, y);
    }
    drawCar(position);
  }

  function move(direction) {
    if (!driving || moving) return;
    const choice = directions[direction];
    const next = node + choice.step;
    const street = streets.some(([a, b]) => (a === node && b === next) || (b === node && a === next));
    if (!street) return;

    const start = townNodes[node];
    const end = townNodes[next];
    angle = choice.angle;
    moving = true;

    function finish() {
      node = next;
      moving = false;
      frame = 0;
      paint();
      arrived(node);
    }

    if (reducedMotion.matches) {
      finish();
      return;
    }

    const duration = Math.hypot(end.x - start.x, end.y - start.y) * 1.65;
    const started = performance.now();
    function advance(now) {
      const progress = Math.min(1, (now - started) / duration);
      if (progress >= 1) finish();
      else {
        paint({ x: start.x + (end.x - start.x) * progress, y: start.y + (end.y - start.y) * progress });
        frame = requestAnimationFrame(advance);
      }
    }
    frame = requestAnimationFrame(advance);
  }

  function release(pointerId) {
    if (pointerId !== undefined && pointerId !== heldPointer) return;
    heldPointer = null;
    window.clearInterval(repeat);
  }

  for (const button of buttons) {
    const direction = button.dataset.direction;
    button.addEventListener('pointerdown', (event) => {
      if (event.button !== 0 || !driving) return;
      release();
      heldPointer = event.pointerId;
      button.setPointerCapture(event.pointerId);
      move(direction);
      if (heldPointer === event.pointerId) repeat = window.setInterval(() => move(direction), 100);
    });
    for (const event of ['pointerup', 'pointercancel', 'lostpointercapture']) {
      button.addEventListener(event, (pointerEvent) => release(pointerEvent.pointerId));
    }
    button.addEventListener('click', (event) => {
      if (event.detail === 0) move(direction);
    });
  }
  window.addEventListener('blur', () => release());
  window.addEventListener('keydown', (event) => {
    const key = event.key;
    if (!driving || !['ArrowUp', 'ArrowRight', 'ArrowDown', 'ArrowLeft'].includes(key) ||
        event.altKey || event.ctrlKey || event.metaKey ||
        event.target.matches?.('input, textarea, [contenteditable="true"]')) return;
    event.preventDefault();
    move(key.slice(5).toLowerCase());
  });

  drawScenery();
  return {
    get node() { return node; },
    setTrip({ position, nextStop, completed, canDrive }) {
      cancelAnimationFrame(frame);
      moving = false;
      frame = 0;
      node = position;
      target = nextStop;
      delivered = completed;
      driving = canDrive;
      if (!driving) release();
      for (const button of buttons) button.disabled = !driving;
      paint();
    },
    parcelDestination(index) {
      const place = townBuildings[index];
      const { x, y } = townNodes[place.node];
      const box = canvas.getBoundingClientRect();
      const doorY = y + ([0, 2, 4].includes(place.node) ? -33 : 63);
      return { x: box.left + x * box.width / townWidth, y: box.top + doorY * box.height / townHeight };
    }
  };
}
