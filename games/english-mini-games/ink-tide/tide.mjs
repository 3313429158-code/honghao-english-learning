import { hues, measure, missions, zones } from './missions.mjs';

const $ = id => document.getElementById(id);
const storageKey = 'english-mini-games/ink-tide/1';
const ids = missions.map((_, id) => id);
const inputs = { lower: $('lower'), upper: $('upper') };
const sliders = Object.entries(inputs);
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const canvas = $('ink');
const ctx = canvas.getContext('2d');

function readState() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && ids.includes(saved.mainId) && ids.includes(saved.round?.id) &&
        Array.isArray(saved.passed) && Array.isArray(saved.due)) return saved;
  } catch {}
  return { mainId: 0, passed: [], due: [], round: null };
}

const state = readState();
let speechSequence = 0;
let scale = 1;
let animation = 0;
let flashUntil = 0;

function start(id, review = false) {
  const mission = missions[id][Number(review)];
  const starts = [[1, 2], [1, 3], [2, 4], [3, 5], [4, 6]];
  const [lower, upper] = starts.find(([l, u]) => {
    const sample = measure(mission, l, u);
    return mission.clauses.some(item => !item.test(sample));
  });
  return { id, review, lower, upper, hintOpen: false, hintUsed: false, missed: false, status: null };
}

state.round ??= start(state.mainId);
const round = () => state.round;
const current = () => missions[round().id][Number(round().review)];

function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch {}
}

function fillList(list, vals) {
  list.replaceChildren(...vals.map(content => {
    const row = document.createElement('li');
    row.textContent = content;
    return row;
  }));
}

function stopSpeech() {
  speechSequence += 1;
  window.speechSynthesis?.cancel();
  $('audio-status').hidden = true;
}

function go(id, review = false) {
  stopSpeech();
  if (!review) {
    state.mainId = id;
    state.mainDraft = null;
  } else if (!round().review) {
    state.mainDraft = round();
  }
  state.round = start(id, review);
  flashUntil = 0;
  save();
  render();
}

function returnToMain() {
  stopSpeech();
  state.round = state.mainDraft ?? start(state.mainId);
  state.mainDraft = null;
  flashUntil = 0;
  save();
  render();
}

function firstUnfinished() {
  return ids.find(id => !state.passed.includes(id));
}

function getInZone(zone) {
  const first = zone * 6;
  return ids.slice(first, first + 6).find(id => !state.passed.includes(id)) ?? first;
}

const zoneButtons = zones.map((name, zone) => {
  const button = document.createElement('button');
  button.type = 'button';
  const count = document.createElement('small');
  button.append(name, count);
  button.addEventListener('click', () => {
    if (!round().review && Math.floor(round().id / 6) === zone) return;
    go(getInZone(zone));
  });
  $('zones').append(button);
  return { button, count };
});

function renderProgress() {
  const { id, review } = round();
  $('progress').textContent = `${state.passed.length} / ${missions.length}`;
  $('due').textContent = state.due.length;
  $('review').disabled = !review && state.due.length === 0;
  $('review').setAttribute('aria-pressed', review);
  zoneButtons.forEach(({ button, count }, zone) => {
    count.textContent = `${state.passed.filter(id => Math.floor(id / 6) === zone).length}/6`;
    button.setAttribute('aria-current', !review && Math.floor(id / 6) === zone);
  });
}

function render() {
  const mission = current();
  fillList($('order'), mission.clauses.map(item => item.en));
  fillList($('hint-text'), mission.clauses.map(item => item.zh));
  $('round').textContent = round().review ? `第 ${round().id + 1} 张 · 回练` : `第 ${round().id + 1} / 24 张`;
  $('names').replaceChildren(...mission.plumes.map(({ color, height }) => {
    const label = document.createElement('span');
    label.lang = 'en';
    label.textContent = color;
    label.style.color = hues[color].color;
    label.setAttribute('aria-label', `${color} plume, mark ${height}`);
    return label;
  }));
  renderProgress();
  renderHint();
  renderSample();
  renderStatus();
  draw(performance.now());
}

function renderHint() {
  const open = round().hintOpen;
  $('hint-text').hidden = !open;
  $('hint').setAttribute('aria-expanded', open);
  $('hint').textContent = open ? '收起中文' : '中文提示';
}

function renderSample() {
  const { lower, upper } = round();
  const sample = measure(current(), lower, upper);
  for (const [key, input] of sliders) {
    const value = sample[key];
    input.value = value;
    input.setAttribute('aria-valuetext', `第 ${value} 格`);
    $(`${key}-value`).textContent = value;
    $(`${key}-line`).style.bottom = `${value / 6 * 100}%`;
    const plumes = current().plumes.filter(({ index }) => sample[key + 'Hits'][index]);
    const container = $(`${key}-sample`);
    const names = plumes.map(({ color }) => hues[color].cn + '色');
    container.textContent = `取到 ${plumes.length} 股`;
    container.setAttribute('aria-label', `取到 ${plumes.length} 股墨潮${names.length ? '，' + names.join('、') : ''}`);
    for (const { color } of plumes) {
      const drop = document.createElement('i');
      drop.setAttribute('aria-hidden', 'true');
      drop.style.setProperty('--pigment', hues[color].color);
      container.append(drop);
    }
  }
}

function renderStatus() {
  const active = round();
  const feedback = $('feedback');
  const result = active.status;
  feedback.dataset.kind = result?.kind || '';
  $('scene').dataset.state = result?.kind || '';
  feedback.textContent = result?.text || '拖动测线手柄，也可以使用下方滑杆。';
  const done = result?.kind === 'okay';
  for (const [, input] of sliders) input.disabled = done;
  $('submit').hidden = done;
  $('next').hidden = !done;
  const lastMain = active.id === ids.at(-1);
  if (active.review) {
    const more = state.due.some(id => id !== active.id);
    $('next').textContent = more ? '下一张回练单 →' : '返回主线 →';
  } else {
    $('next').textContent = lastMain
      ? finalMainButton()
      : '下一张观测单 →';
  }
}

function finalMainButton() {
  if (firstUnfinished() !== undefined) return '继续未完成观测 →';
  return state.due.length ? '开始回练 →' : '返回第 1 张 →';
}

function move(key, value) {
  if (round().status?.kind === 'okay' || round()[key] === value) return;
  round()[key] = value;
  round().status = null;
  save();
  renderSample();
  renderStatus();
}

for (const [key, input] of sliders) {
  input.setAttribute('aria-label', key === 'lower' ? '下线高度' : '上线高度');
  input.addEventListener('input', () => move(key, Number(input.value)));
  const handle = $(`${key}-line`).querySelector('.grab');
  handle.addEventListener('pointerdown', event => {
    if (!input.disabled && event.isPrimary) handle.setPointerCapture(event.pointerId);
  });
  handle.addEventListener('pointermove', event => {
    if (!handle.hasPointerCapture(event.pointerId)) return;
    const { bottom, height } = $('plot').getBoundingClientRect();
    const mark = Math.round((bottom - event.clientY) / height * 6);
    move(key, Math.max(Number(input.min), Math.min(Number(input.max), mark)));
  });
}

function enqueue(id) {
  if (!state.due.includes(id)) state.due.push(id);
}

$('hint').addEventListener('click', () => {
  const active = round();
  active.hintOpen = !active.hintOpen;
  if (active.hintOpen && active.status?.kind !== 'okay') {
    active.hintUsed = true;
    enqueue(active.id);
    renderProgress();
  }
  renderHint();
  save();
});

$('review').addEventListener('click', () => {
  if (round().review) returnToMain();
  else if (state.due.length) go(state.due[0], true);
});

$('submit').addEventListener('click', () => {
  const active = round();
  if (active.status?.kind === 'okay') return;
  if (active.lower >= active.upper) {
    active.status = { kind: 'retry', text: '先让下线低于上线，再取样。' };
    renderStatus();
    save();
    return;
  }
  const sample = measure(current(), active.lower, active.upper);
  const failed = current().clauses.findIndex(item => !item.test(sample));
  if (failed !== -1) {
    active.missed = true;
    enqueue(active.id);
    active.status = {
      kind: 'retry',
      text: `第 ${failed + 1} 条还没满足。看看两条线的位置和取到的墨潮，再调整一次。`,
    };
  } else {
    if (!active.review && !state.passed.includes(active.id)) state.passed.push(active.id);
    if (active.review && !active.missed && !active.hintUsed) {
      state.due = state.due.filter(id => id !== active.id);
    }
    const text = active.hintUsed || active.missed
      ? '取样正确。稍后换一组墨潮再练这条观测规则。'
      : active.review ? '独立完成，这张观测单已移出回练。' : '取样正确。两条线都满足观测单。';
    active.status = { kind: 'okay', text };
    flashUntil = performance.now() + 850;
  }
  const originalFocus = document.activeElement === $('submit');
  save();
  renderProgress();
  renderStatus();
  if (originalFocus && active.status.kind === 'okay') $('next').focus();
});

$('next').addEventListener('click', () => {
  const { id, review } = round();
  if (review) {
    const next = state.due.find(i => i !== id);
    if (next !== undefined) go(next, true);
    else returnToMain();
  } else if (id + 1 < missions.length) {
    go(id + 1);
  } else if (firstUnfinished() !== undefined) {
    go(firstUnfinished());
  } else if (state.due.length) {
    go(state.due[0], true);
  } else {
    go(0);
  }
  inputs.lower.focus();
});

function speak(rate) {
  stopSpeech();
  const engine = window.speechSynthesis;
  const status = $('audio-status');
  const job = speechSequence;
  if (!engine || !window.SpeechSynthesisUtterance) {
    status.textContent = '此设备无法朗读，可以直接读观测单。';
    status.hidden = false;
    return;
  }
  const voice = new SpeechSynthesisUtterance(current().clauses.map(item => item.en).join(' '));
  voice.lang = 'en-US';
  voice.rate = rate;
  voice.onerror = event => {
    if (job !== speechSequence || event.error === 'interrupted' || event.error === 'canceled') return;
    status.textContent = '这个设备暂时无法朗读，可以直接读观测单。';
    status.hidden = false;
  };
  engine.speak(voice);
}

$('read').addEventListener('click', () => speak(.9));
$('slow').addEventListener('click', () => speak(.67));

function resize() {
  scale = Math.min(devicePixelRatio || 1, 2);
  canvas.width = Math.round(canvas.clientWidth * scale);
  canvas.height = Math.round(canvas.clientHeight * scale);
  if (ctx) ctx.setTransform(scale, 0, 0, scale, 0, 0);
  draw(performance.now());
}

function draw(time) {
  if (!ctx || !canvas.clientHeight || !canvas.clientWidth) return;
  const w = canvas.width / scale;
  const h = canvas.height / scale;
  const t = motion.matches ? 0 : time / 1000;
  ctx.clearRect(0, 0, w, h);
  current().plumes.forEach(({ color, height }, index) => {
    const pigment = hues[color];
    const center = (index + .5) * w / 3;
    const top = h * (1 - height / 6);
    const rise = h - top;
    const spread = Math.min(w / 13, 52);
    const sway = Math.sin(t * 1.25 + index * 2) * spread * .22;
    const gradient = ctx.createLinearGradient(0, top, 0, h);
    gradient.addColorStop(0, pigment.color);
    gradient.addColorStop(.36, pigment.deep + 'ee');
    gradient.addColorStop(1, pigment.deep + '5c');

    ctx.save();
    ctx.beginPath();
    ctx.rect(0, top, w, rise);
    ctx.clip();
    ctx.shadowColor = pigment.color;
    ctx.shadowBlur = 15;
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(center - spread * .68, h);
    ctx.bezierCurveTo(center - spread * .34 - sway, h - rise * .35, center - spread * 1.1, top + rise * .38, center + sway, top);
    ctx.bezierCurveTo(center + spread * 1.03 + sway, top + rise * .12, center + spread * .38, h - rise * .35, center + spread * .67, h);
    ctx.fill();
    ctx.shadowBlur = 0;
    for (let particle = 0; particle < 34; particle += 1) {
      const flow = ((particle * .618 + t * (.13 + particle % 3 * .035)) % 1);
      const x = center + Math.sin(particle * 3.1 + flow * 4 + t) * spread * (.2 + (particle % 7) / 10);
      const y = h - flow * rise;
      ctx.globalAlpha = .17 + (particle % 5) * .13;
      ctx.fillStyle = particle % 4 === 0 ? '#ffffff' : pigment.color;
      ctx.beginPath();
      ctx.arc(x, y, 1 + particle % 4 * .48, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
    ctx.fillStyle = pigment.color;
    ctx.fillRect(center - 9, top, 18, 2);
  });
  if (time < flashUntil && !motion.matches) {
    const remaining = (flashUntil - time) / 850;
    const sample = measure(current(), round().lower, round().upper);
    const edge = [w * .04, w * .96];
    [sample.lowerHits, sample.upperHits].forEach((hits, line) => {
      const y = h * (1 - [sample.lower, sample.upper][line] / 6);
      current().plumes.forEach(({ color, index }, i) => {
        if (!hits[index]) return;
        const x = (i + .5) * w / 3;
        ctx.beginPath();
        ctx.fillStyle = hues[color].color;
        ctx.globalAlpha = remaining;
        ctx.arc(edge[line] + (x - edge[line]) * (remaining ** 2), y + 4, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      });
    });
  }
}

function animate(time) {
  draw(time);
  animation = requestAnimationFrame(animate);
}
function updateMotion() {
  cancelAnimationFrame(animation);
  if (!motion.matches && !document.hidden) animation = requestAnimationFrame(animate);
  else draw(performance.now());
}

new ResizeObserver(resize).observe(canvas);
motion.addEventListener('change', updateMotion);
document.addEventListener('visibilitychange', () => {
  if (document.hidden) stopSpeech();
  updateMotion();
});
render();
updateMotion();
