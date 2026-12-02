import {specs} from './jobs.js';

export function createTrack(canvas, handles, readView) {
  const ctx = canvas.getContext('2d');
  let width = 0;
  let height = 0;
  let benchUnit = 1;

  function fit() {
    const bounds = canvas.getBoundingClientRect();
    const pixelRatio = Math.min(devicePixelRatio || 1, 2);
    width = bounds.width;
    height = bounds.height;
    canvas.width = Math.round(width * pixelRatio);
    canvas.height = Math.round(height * pixelRatio);
    ctx.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
    benchUnit = Math.min(width / 9.85, height / 6.92);
    paint();
  }

  function rounded(x, y, w, h, radius, fill, stroke, border = 1) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, Math.max(0, Math.min(radius, w / 2, h / 2)));
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = border; ctx.stroke(); }
  }

  function toy(x, y, length, breadth, unit) {
    const left = x - length / 2;
    const top = y - breadth / 2;
    ctx.save();
    ctx.shadowOffsetY = unit * .11;
    ctx.shadowBlur = unit * .23;
    ctx.shadowColor = '#0d263fcc';
    rounded(left, top + unit * .15, length, breadth, unit * .3, '#10364d');
    ctx.restore();
    for (const offset of [unit * .50, length - unit * 1.02]) {
      for (const edge of [top, top + breadth - unit * .29]) {
        rounded(left + offset, edge, unit * .58, unit * .29, unit * .07, '#263035', '#0c1b21');
      }
    }
    const paint = ctx.createLinearGradient(x, top, x, top + breadth);
    paint.addColorStop(0, '#86cbf5');
    paint.addColorStop(.17, '#4b9cd6');
    paint.addColorStop(.68, '#216cae');
    paint.addColorStop(1, '#154d7d');
    rounded(left + unit * .08, top + unit * .13, length - unit * .16, breadth - unit * .26, unit * .25, paint, '#154f83', Math.max(1, unit * .04));
    rounded(left + unit * .2, top + unit * .25, length - unit * .95, breadth - unit * .50, unit * .19, '#91c7dd', '#27688f');
    rounded(left + unit * .3, top + unit * .33, length - unit * 1.15, breadth - unit * .66, unit * .12, '#5699b1');
    ctx.strokeStyle = '#619eb5';
    ctx.lineWidth = Math.max(.7, unit * .028);
    for (let step = left + unit * .41; step < x + length / 2 - unit * .82; step += unit * .23) {
      ctx.beginPath(); ctx.moveTo(step, top + unit * .39); ctx.lineTo(step,y + breadth / 2 - unit * .39); ctx.stroke();
    }
    rounded(x + length / 2 - unit * .82, top + unit * .16, unit * .72, breadth - unit * .32, unit * .19, '#ecae33', '#965522');
    rounded(x + length / 2 - unit * .67, top + unit * .39, unit * .37, breadth - unit * .78, unit * .10, '#294a64', '#fff0a760');
    for (const offset of [unit * .27, breadth - unit * .50]) {
      rounded(x + length / 2 - unit * .22, top + offset, unit * .14, unit * .23, unit * .04, '#fff6cd');
      rounded(left + unit * .09, top + offset, unit * .10, unit * .23, unit * .04, '#fa7955');
    }
  }

  function grid() {
    const color = ctx.createLinearGradient(0, 0, width, height);
    color.addColorStop(0, '#174b62');
    color.addColorStop(1, '#225e70');
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = '#9dc9d01d';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 10; x < width; x += 17) { ctx.moveTo(x, 0); ctx.lineTo(x, height); }
    for (let y = 10; y < height; y += 17) { ctx.moveTo(0, y); ctx.lineTo(width, y); }
    ctx.stroke();
  }

  function dashed(x1, y1, x2, y2, color) {
    ctx.save();
    ctx.setLineDash([5, 5]);
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.restore();
  }

  function assembly(dimensions) {
    const u = benchUnit;
    const x = width * .46;
    const y = height * .46;
    const length = dimensions.length * u;
    const breadth = dimensions.width * u;
    const widthGrip = y + breadth / 2 + 28;
    const lengthGrip = x + length / 2 + 28;
    dashed(x - length / 2, y + breadth / 2, x + length / 2, y + breadth / 2, '#ffdc93a8');
    dashed(x, y + breadth / 2, x, widthGrip, '#ffdc93');
    dashed(x + length / 2, y - breadth / 2, x + length / 2, y + breadth / 2, '#ffdc93a8');
    dashed(x + length / 2, y, lengthGrip, y, '#ffdc93');
    toy(x, y, length, breadth, u);
    handles.width.style.left = `${x}px`;
    handles.width.style.top = `${widthGrip}px`;
    handles.length.style.left = `${lengthGrip}px`;
    handles.length.style.top = `${y}px`;
  }

  function crate(x, y, w, h, u, color) {
    ctx.save();
    ctx.shadowColor = '#11293d88';
    ctx.shadowBlur = u * .1;
    ctx.shadowOffsetY = u * .09;
    rounded(x - w / 2, y - h / 2, w, h, u * .09, color, '#623d1c', u * .046);
    ctx.restore();
    rounded(x - w / 2 + u * .08, y - h / 2 + u * .07, w - u * .16, h - u * .14, u * .05, null, '#fff6cf9e', u * .04);
    rounded(x - u * .07, y - h / 2, u * .14, h, u * .01, '#fcdfa4dd');
  }

  function course(dimensions, {check, t, success}) {
    const u = Math.min(width / 19.6, height / 7.4);
    const y = height * .56;
    const length = dimensions.length * u;
    const breadth = dimensions.width * u;
    const roadDepth = Math.max(u * 4.95, height * .46);
    const travel = 1 - (1 - t) ** 2;
    rounded(8, y - roadDepth / 2, width - 16, roadDepth, 10, '#214555', '#80adbe', 1.2);
    dashed(14, y, width - 14, y, '#a0b9bb83');
    const start = u * 3.02;

    if (check === 'gate') {
      const center = width * .62;
      const opening = specs.gate.boundary * u;
      const depth = u * .56;
      const wallHeight = (roadDepth - opening) / 2;
      const finish = success ? width - u * 3.13 : center - depth / 2 - length / 2 - 2;
      for (const top of [y - roadDepth / 2, y + opening / 2]) {
        rounded(center - depth / 2, top, depth, wallHeight, 4, '#d3a051', '#754b27', 1.4);
        rounded(center - depth / 2 + 2, top + 3, depth - 4, wallHeight - 6, 2, '#dfb278');
      }
      toy(start + (finish - start) * travel, y, length, breadth, u);
      return;
    }
    if (check === 'bay') {
      const end = width - u * 1.43;
      const bayLength = specs.bay.boundary * u;
      const bayWidth = u * 3.8;
      const finish = end - length / 2 - u * .07;
      rounded(end - bayLength, y - bayWidth / 2, bayLength, bayWidth, 3, '#47695b', t === 1 && !success ? '#ff9e78' : '#f7d995', 2);
      toy(start + (finish - start) * travel, y, length, breadth, u);
      return;
    }
    const dock = width * .60;
    const takeoff = Math.min(1, t / .39);
    const unload = Math.max(0, (t - .39) / .61);
    const car = start + (dock - start) * (1 - (1 - takeoff) ** 2);
    toy(car, y, length, breadth, u);
    const frontDeck = dock + length / 2 - u * .76;
    for (const [index, color] of ['#db9c5c', '#e4bb78'].entries()) {
      const endX = check === 'side' ? dock - length * .12 : frontDeck - u * (.86 + 1.92 * index);
      const endY = check === 'side' ? y + u * (.7 * (2 * index - 1)) : y;
      const fromX = dock + u * (1.02 - 2 * index);
      const fromY = y - roadDepth * .68;
      const eased = unload * unload * (3 - 2 * unload);
      crate(fromX + (endX - fromX) * eased, fromY + (endY - fromY) * eased,
        u * (check === 'side' ? 1.21 : 1.72), u * (check === 'side' ? 1.2 : 1.05), u, color);
    }
  }

  function paint() {
    if (!width || !height) return;
    const {dimensions, test} = readView();
    grid();
    if (test) course(dimensions, test);
    else assembly(dimensions);
  }

  new ResizeObserver(fit).observe(canvas);
  return {paint, assemblyUnit: () => benchUnit};
}
