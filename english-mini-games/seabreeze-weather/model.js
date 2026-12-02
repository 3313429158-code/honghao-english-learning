export function installModel(scene, canvas, getWeather) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const drops = Array.from({length: 126}, (_, index) => ({
    x: ((index * 137 + 63) % 401) / 401,
    y: ((index * 69 + 31) % 373) / 373,
    speed: 0.75 + (index % 11) / 16
  }));
  let width = 0;
  let height = 0;
  let visible = true;
  let frame = 0;
  let previousFrame = 0;

  function resize() {
    const {width: w, height: h} = canvas.getBoundingClientRect();
    const ratio = Math.min(devicePixelRatio || 1, 2);
    width = w;
    height = h;
    canvas.width = Math.round(w * ratio);
    canvas.height = Math.round(h * ratio);
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    refresh();
  }

  function rain(time, level, wind) {
    if (!level) return;
    const count = [0, 24, 60, 126][level];
    const speed = [0, 90, 210, 335][level];
    const length = [0, 5, 12, 21][level] * Math.max(.72, height / 390);
    const angle = [.09, .15, .28, .5][wind];
    ctx.fillStyle = ['','#40758d12','#2c69882b','#24506c52'][level];
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = ['','#eafdffeb','#e5f9ffd9','#def6ffe0'][level];
    ctx.lineWidth = [0, 1.15, 1.45, 2][level];
    ctx.lineCap = 'round';
    ctx.beginPath();
    for (let index = 0; index < count; index += 1) {
      const drop = drops[index];
      const distance = time * speed * drop.speed;
      const x = (drop.x * (width + 36) + distance * angle) % (width + 36) - 20;
      const y = (drop.y * (height + 26) + distance) % (height + 26) - 23;
      ctx.moveTo(x, y);
      ctx.lineTo(x + length * angle, y + length);
    }
    ctx.stroke();
  }

  function fog(time, level) {
    if (!level) return;
    const opacity = [0, .29, .68, .97][level];
    const veil = ctx.createLinearGradient(width * .22, height * .9, width * .86, height * .28);
    veil.addColorStop(0, 'rgba(232,246,244,0)');
    veil.addColorStop(.48, `rgba(231,243,244,${opacity * .64})`);
    veil.addColorStop(1, `rgba(228,242,242,${opacity})`);
    ctx.fillStyle = veil;
    ctx.fillRect(0, 0, width, height);
    const lowCloud = ctx.createRadialGradient(width * (.76 + Math.sin(time * .7) * .075), height * .65, 0, width * .8, height * .61, width * .61);
    lowCloud.addColorStop(0, `rgba(238,246,244,${opacity * .85})`);
    lowCloud.addColorStop(1, 'rgba(238,246,244,0)');
    ctx.fillStyle = lowCloud;
    ctx.fillRect(0, 0, width, height);
  }

  function windsock(time, wind) {
    const scale = Math.max(.69, Math.min(1.45, height / 285));
    const x = width * .64;
    const foot = height * .87;
    const y = foot - 66 * scale;
    const pulse = (1 + Math.sin(time * 2.8)) / 2;
    const angle = [1.48, .56 + Math.sin(time * 3.3) * .16, .68 - pulse * .62, -.08 + Math.sin(time * 8) * .12][wind];
    const stretch = [20, 30, 30 + pulse * 13, 47][wind];
    const flutter = wind ? Math.sin(time * (5 + wind * 2)) * (2 + wind) : 1.5;
    ctx.save();
    ctx.fillStyle = '#66473140';
    ctx.beginPath();
    ctx.ellipse(x + 3 * scale, foot + 2 * scale, 10 * scale, 3 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#523d32';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(0, 66);
    ctx.lineTo(0, 0);
    ctx.stroke();
    ctx.strokeStyle = '#bf8e5c';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-1, 66);
    ctx.lineTo(-1, 0);
    ctx.stroke();
    ctx.fillStyle = '#eead58';
    ctx.beginPath();
    ctx.arc(0, 0, 4.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.translate(4, 6);
    ctx.rotate(angle);
    const cloth = ctx.createLinearGradient(0, -9, 0, 16);
    cloth.addColorStop(0, '#f5a473');
    cloth.addColorStop(.43, '#d8664c');
    cloth.addColorStop(1, '#aa4838');
    ctx.fillStyle = cloth;
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.quadraticCurveTo(stretch * .55, -7, stretch, flutter - 3);
    ctx.lineTo(stretch, flutter + 4);
    ctx.quadraticCurveTo(stretch * .5, 8, 0, 11);
    ctx.closePath();
    ctx.fill();
    ctx.save();
    ctx.clip();
    ctx.strokeStyle = '#fff1c9';
    ctx.lineWidth = 6.5;
    for (const fraction of [.26, .58, .88]) {
      ctx.beginPath();
      ctx.moveTo(stretch * fraction + 1, -18);
      ctx.lineTo(stretch * fraction - 1, 22);
      ctx.stroke();
    }
    ctx.restore();
    ctx.strokeStyle = '#854536';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0, 0, 2.8, 10.4, 0, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.restore();
  }

  function draw(time) {
    if (!width || !height) return;
    const {wind, rain: rainLevel, temp, fog: fogLevel} = getWeather();
    if (scene.dataset.temp !== String(temp)) scene.dataset.temp = temp;
    ctx.clearRect(0, 0, width, height);
    fog(time, fogLevel);
    rain(time, rainLevel, wind);
    windsock(time, wind);
  }

  function tick(now) {
    frame = 0;
    if (!visible || motion.matches || document.hidden) return;
    if (now - previousFrame >= 30) {
      previousFrame = now;
      draw(now / 1000);
    }
    frame = requestAnimationFrame(tick);
  }

  function refresh() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    draw(motion.matches ? 0.5 : performance.now() / 1000);
    const {wind, rain: rainLevel, fog: fogLevel} = getWeather();
    if (visible && !motion.matches && !document.hidden && (wind || rainLevel || fogLevel)) {
      frame = requestAnimationFrame(tick);
    }
  }

  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    refresh();
  }).observe(scene);
  motion.addEventListener('change', refresh);
  document.addEventListener('visibilitychange', refresh);
  return refresh;
}
