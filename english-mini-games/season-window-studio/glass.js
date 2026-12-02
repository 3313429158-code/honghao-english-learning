"use strict";

function outline(shape) {
  const border = new Path2D();
  switch (shape) {
    case 0:
      border.moveTo(0,-35);
      border.bezierCurveTo(16,-28,29,-8,24,12);
      border.bezierCurveTo(18,33,-17,38,-24,13);
      border.bezierCurveTo(-29,-7,-16,-27,0,-35);
      break;
    case 1:
      border.moveTo(0,-36);
      border.bezierCurveTo(20,-21,26,4,6,24);
      border.lineTo(-2,32);
      border.lineTo(-10,26);
      border.bezierCurveTo(-30,4,-17,-21,0,-36);
      break;
    case 2:
      border.moveTo(0,-35);
      border.lineTo(27,-4);
      border.lineTo(10,-4);
      border.lineTo(10,29);
      border.lineTo(-10,29);
      border.lineTo(-10,-4);
      border.lineTo(-27,-4);
      break;
    default:
      border.moveTo(0,-36);
      border.bezierCurveTo(3,-18,24,-1,24,13);
      border.bezierCurveTo(24,38,-24,38,-24,13);
      border.bezierCurveTo(-24,-2,-3,-18,0,-36);
  }
  border.closePath();
  return border;
}

function paintGlass(canvas, piece, direction, flipped = false, dotted = false) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0,0,canvas.width,canvas.height);
  if (!piece) return;
  const palette = colors[piece.color];
  const unit = Math.min(canvas.width,canvas.height) / 87;
  ctx.save();
  ctx.translate(canvas.width / 2,canvas.height / 2);
  ctx.scale((flipped ? -1 : 1) * unit,unit);
  ctx.rotate(direction * Math.PI / 2);
  const border = outline(piece.shape);
  const color = ctx.createLinearGradient(-22,-24,22,28);
  color.addColorStop(0,palette.light);
  color.addColorStop(.34,palette.light);
  color.addColorStop(1,palette.dark);
  ctx.fillStyle = color;
  ctx.strokeStyle = palette.ink;
  ctx.lineWidth = 1.75;
  ctx.lineJoin = 'round';
  ctx.fill(border);
  ctx.stroke(border);
  ctx.save();
  ctx.clip(border);
  ctx.strokeStyle = '#fff9e6b9';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-1,-29);
  ctx.bezierCurveTo(-7,-8,-27,2,-13,20);
  ctx.stroke();
  ctx.strokeStyle = palette.ink + '80';
  ctx.lineWidth = .95;
  ctx.beginPath();
  ctx.moveTo(3,25);
  ctx.quadraticCurveTo(14,2,5,-21);
  ctx.stroke();
  if (piece.shape === 1) {
    ctx.beginPath();
    ctx.moveTo(8,0);
    ctx.quadraticCurveTo(0,-1,-9,-11);
    ctx.moveTo(8,9);
    ctx.quadraticCurveTo(14,6,16,0);
    ctx.stroke();
  }
  if (dotted) {
    ctx.fillStyle = '#253b3d';
    ctx.strokeStyle = '#fff7d5';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(-5,12,3.7,0,Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
  ctx.restore();
}
