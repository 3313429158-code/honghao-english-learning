"use strict";

function stampInk(ctx,stamp,x,y,size) {
  const { mark,ink } = stamp;
  const radius = size / 2;
  ctx.save();
  ctx.translate(x,y);
  ctx.fillStyle = inks[ink].value;
  ctx.strokeStyle = inks[ink].ink;
  ctx.lineWidth = Math.max(1.2,size * .027);
  ctx.lineJoin = 'round';
  ctx.beginPath();
  if (mark === 0) ctx.arc(0,0,radius,0,Math.PI * 2);
  if (mark === 1) ctx.rect(-radius * .83,-radius * .83,size * .83,size * .83);
  if (mark === 2) { ctx.moveTo(0,-radius); ctx.lineTo(radius,radius * .76); ctx.lineTo(-radius,radius * .76); }
  if (mark === 3) { ctx.moveTo(0,-radius); ctx.lineTo(radius * .78,0); ctx.lineTo(0,radius); ctx.lineTo(-radius * .78,0); }
  if (mark === 4) { ctx.arc(0,radius * .35,radius,Math.PI,Math.PI * 2); }
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
}

function drawPanel(canvas,stamps) {
  const ctx = canvas.getContext('2d');
  ctx.clearRect(0,0,canvas.width,canvas.height);
  stamps.forEach((stamp,index)=>{
    stampInk(ctx,stamp,canvas.width / 2,canvas.height / 2,canvas.width * (index === 0 ? .78 : .47));
  });
}

function drawSleeve(canvas,design) {
  const ctx = canvas.getContext('2d');
  const extent = canvas.width;
  const frame = extent * .068;
  const top = extent * .25;
  const panelWidth = (extent - frame * 2) / 4;
  const panelHeight = extent * .49;
  ctx.clearRect(0,0,extent,extent);
  ctx.fillStyle = '#fff7dd';
  ctx.fillRect(0,0,extent,extent);
  ctx.fillStyle = '#142b61';
  ctx.fillRect(0,0,extent,extent * .14);
  ctx.fillRect(0,extent * .86,extent,extent * .14);
  for (let i = 0; i < 16; i++) {
    ctx.fillStyle = inks[i % inks.length].value;
    ctx.fillRect(extent * i / 16,extent * .14,extent / 16,extent * .036);
  }
  design.forEach((stamps,index)=>{
    const start = frame + panelWidth * index;
    ctx.fillStyle = index % 2 ? '#fffdf3' : '#f8ecd2';
    ctx.strokeStyle = '#223c77';
    ctx.lineWidth = extent * .005;
    ctx.fillRect(start,top,panelWidth,panelHeight);
    ctx.strokeRect(start,top,panelWidth,panelHeight);
    stamps.forEach((stamp,layer)=>stampInk(ctx,stamp,start + panelWidth / 2,top + panelHeight / 2,panelWidth * (layer ? .47 : .78)));
  });
}

function swatchCanvas(width,height = width) {
  const art = document.createElement('canvas');
  art.width = width;
  art.height = height;
  art.setAttribute('aria-hidden','true');
  return art;
}
