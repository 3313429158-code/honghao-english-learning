import {districts, jobs} from './letters.mjs';

const key = 'stretch-post:1';
const byId = id => document.getElementById(id);
const arena = byId('arena');
const handle = byId('handle');
const canvas = byId('elastic');
const brush = canvas.getContext('2d');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const speech = window.speechSynthesis;

function load() {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(key)) || {}; } catch {}
  const valid = id => Number.isInteger(id) && id >= 0 && id < jobs.length;
  const clean = value => Array.isArray(value) ? [...new Set(value.filter(valid))] : [];
  const done = clean(saved.done);
  const due = clean(saved.due);
  const attempt = saved.attempt || {};
  const id = valid(attempt.id) ? attempt.id : (jobs.find(job => !done.includes(job.id))?.id ?? 0);
  const mode = attempt.mode === 'review' && (due.includes(id) || attempt.delivered) ? 'review' : 'main';
  return {
    done, due, sound: saved.sound !== false, seen: clean(saved.seen),
    attempt: {
      id, mode, delivered: attempt.delivered === true && (mode === 'review' || done.includes(id)),
      hinted: attempt.hinted === true, failed: attempt.failed === true,
    },
  };
}

const state = load();
let hintOpen = false;
let gesture = null;
let flying = null;
let frame = 0;
let ticket = 0;
let audio;
let boxes = [];
const job = () => jobs[state.attempt.id];
const form = () => job().forms[state.attempt.mode === 'review' ? 1 : 0];

function save() {
  try { localStorage.setItem(key, JSON.stringify(state)); } catch {}
}

function queue(id) {
  if (!state.due.includes(id)) state.due.push(id);
}

function feedback(title, detail, tone = '') {
  const el = byId('feedback');
  el.dataset.tone = tone;
  const heading = document.createElement('b');
  heading.textContent = title;
  el.replaceChildren(heading, ' ' + detail);
}

function listDistricts() {
  const nav = byId('districts');
  const focused = Number(document.activeElement?.dataset.district);
  nav.replaceChildren(...districts.map((name, index) => {
    const count = state.done.filter(id => jobs[id].district === index).length;
    const button = document.createElement('button');
    const total = document.createElement('span');
    button.type = 'button';
    button.dataset.district = index;
    if (job().district === index && state.attempt.mode === 'main') button.setAttribute('aria-current', 'true');
    total.textContent = count + ' / 6';
    button.append(name, total);
    button.addEventListener('click', () => {
      if (job().district === index && state.attempt.mode === 'main' && !state.attempt.delivered) return;
      const first = jobs.find(item => item.district === index && !state.done.includes(item.id));
      open(first?.id ?? index * 6);
    });
    return button;
  }));
  if (Number.isInteger(focused)) nav.querySelector('[data-district="' + focused + '"]')?.focus();
}

function progress() {
  byId('total').firstChild.nodeValue = state.done.length;
  byId('meter').value = state.done.length;
  byId('review-count').textContent = state.due.length;
  byId('review').disabled = state.due.length === 0 && state.attempt.mode === 'main';
  byId('review').setAttribute('aria-pressed', state.attempt.mode === 'review');
  byId('sound').textContent = state.sound ? '音效开' : '音效关';
  byId('sound').setAttribute('aria-pressed', state.sound);
}

function setPrompt() {
  const [before, after] = form().prompt.split('____');
  const middle = document.createElement('span');
  if (state.attempt.delivered) {
    middle.className = 'answer';
    middle.textContent = form().answer;
  } else {
    middle.className = 'blank';
    middle.setAttribute('role', 'img');
    middle.setAttribute('aria-label', '空格');
  }
  byId('prompt').replaceChildren(before, middle, after);
}

function render() {
  const selected = job();
  const review = state.attempt.mode === 'review';
  listDistricts();
  progress();
  byId('letter-number').textContent = review
    ? '换情境回练'
    : districts[selected.district] + ' · ' + (selected.id % 6 + 1) + ' / 6';
  setPrompt();
  byId('translation').textContent = form().translation;
  byId('translation').hidden = !hintOpen;
  byId('hint').setAttribute('aria-expanded', hintOpen);
  byId('hint').disabled = state.attempt.delivered;
  byId('voice-note').hidden = true;
  boxes = form().options.map(word => {
    const box = document.createElement('button');
    const slot = document.createElement('i');
    const label = document.createElement('b');
    box.type = 'button';
    box.className = 'mailbox';
    box.lang = 'en';
    box.dataset.word = word;
    label.textContent = word;
    slot.setAttribute('aria-hidden', 'true');
    box.append(slot, label);
    box.addEventListener('click', () => launch(box));
    return box;
  });
  byId('mailboxes').replaceChildren(...boxes);
  const next = byId('next');
  next.hidden = !state.attempt.delivered;
  if (state.attempt.delivered) {
    showDelivery();
  } else {
    feedback('等你投信', '找出与原句形成对照的词语。');
  }
  draw();
}

function showDelivery() {
  const review = state.attempt.mode === 'review';
  const next = byId('next');
  setPrompt();
  byId('hint').disabled = true;
  boxes.forEach(box => {
    box.disabled = true;
    box.classList.toggle('correct', box.dataset.word === form().answer);
  });
  if (review) {
    const independent = !state.attempt.hinted && !state.attempt.failed;
    feedback(independent ? '独立投对了！' : '这封信投对了！',
      independent ? job().pair + ' 已完成回练。' : job().pair + ' 稍后还会再练。', 'success');
    next.textContent = state.due.some(id => !state.seen.includes(id)) ? '下一封回练 →' : '返回主练 →';
  } else {
    const finished = state.done.length === jobs.length;
    feedback(finished ? '24 封主练信全部送达！' : '投递成功！', '这封信练的是 ' + job().pair + '。', 'success');
    next.textContent = finished ? state.due.length ? '去回练 →' : '再玩一轮 →' : '下一封 →';
  }
  next.hidden = false;
  draw();
}

function open(id, mode = 'main') {
  stopMotion();
  stopSpeech();
  hintOpen = false;
  state.attempt = {id, mode, hinted: false, failed: false, delivered: false};
  save();
  render();
}

function nextMain() {
  const current = state.attempt.id;
  const ordered = [...jobs.slice(current + 1), ...jobs.slice(0, current + 1)];
  const next = ordered.find(item => !state.done.includes(item.id));
  if (next) open(next.id);
  else if (state.due.length) startReview();
  else open((current + 1) % jobs.length);
}

function startReview() {
  if (!state.due.length) return;
  state.seen = [];
  open(state.due[0], 'review');
}

byId('next').addEventListener('click', () => {
  if (!state.attempt.delivered) return;
  if (state.attempt.mode === 'main') {
    nextMain();
  } else {
    const next = state.due.find(id => !state.seen.includes(id));
    if (next !== undefined) open(next, 'review');
    else open(jobs.find(item => !state.done.includes(item.id))?.id ?? state.attempt.id);
  }
  boxes[0]?.focus({preventScroll: true});
});
byId('review').addEventListener('click', () => {
  if (state.attempt.mode === 'review') open(jobs.find(item => !state.done.includes(item.id))?.id ?? state.attempt.id);
  else startReview();
});
byId('hint').addEventListener('click', () => {
  if (state.attempt.delivered || flying) return;
  hintOpen = !hintOpen;
  if (hintOpen) {
    state.attempt.hinted = true;
    queue(job().id);
    save();
    progress();
  }
  byId('translation').hidden = !hintOpen;
  byId('hint').setAttribute('aria-expanded', hintOpen);
});
byId('sound').addEventListener('click', () => {
  state.sound = !state.sound;
  save();
  progress();
});

function stopSpeech() {
  ticket++;
  speech?.cancel();
  byId('voice-note').hidden = true;
}

function say(rate) {
  stopSpeech();
  const note = byId('voice-note');
  const unavailable = () => {
    note.textContent = '这台设备暂时无法朗读，可看英文原句继续。';
    note.hidden = false;
  };
  if (!speech || typeof SpeechSynthesisUtterance === 'undefined') return unavailable();
  const current = ticket;
  const words = form().prompt.replace('____', state.attempt.delivered ? form().answer : 'blank');
  const utterance = new SpeechSynthesisUtterance(words);
  utterance.lang = 'en-US';
  utterance.rate = rate;
  const voices = speech.getVoices();
  utterance.voice = voices.find(voice => voice.lang === 'en-US') || voices.find(voice => voice.lang.startsWith('en')) || null;
  utterance.onerror = () => { if (current === ticket) unavailable(); };
  try { speech.speak(utterance); } catch { unavailable(); }
}

byId('listen').addEventListener('click', () => say(.92));
byId('slow').addEventListener('click', () => say(.68));
window.addEventListener('pagehide', stopSpeech);

function prepareAudio() {
  if (!state.sound || speech?.speaking) return;
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  try {
    audio ||= new Audio();
    if (audio.state === 'suspended') audio.resume().catch(() => {});
  } catch {}
}

function chime(success) {
  if (!state.sound || !audio || audio.state !== 'running' || speech?.speaking) return;
  const notes = success ? [523, 659, 784] : [349, 293];
  notes.forEach((frequency, index) => {
    const start = audio.currentTime + index * .085;
    const tone = audio.createOscillator();
    const volume = audio.createGain();
    tone.frequency.value = frequency;
    volume.gain.setValueAtTime(.001, start);
    volume.gain.exponentialRampToValueAtTime(.055, start + .015);
    volume.gain.exponentialRampToValueAtTime(.001, start + .13);
    tone.connect(volume);
    volume.connect(audio.destination);
    tone.start(start);
    tone.stop(start + .14);
  });
}

function geometry() {
  const rect = arena.getBoundingClientRect();
  const width = arena.clientWidth;
  const height = arena.clientHeight;
  const style = getComputedStyle(handle);
  const rest = {x: width / 2, y: height - parseFloat(style.bottom) - handle.offsetHeight / 2};
  return {rect, width, height, rest};
}

function boxPoint(box, g) {
  const slot = box.firstElementChild.getBoundingClientRect();
  return {x: slot.left + slot.width / 2 - g.rect.left - arena.clientLeft,
    y: slot.top + slot.height / 2 - g.rect.top - arena.clientTop};
}

function target(point, g) {
  const pull = point.y - g.rest.y;
  if (pull < 16) return null;
  const arrival = Math.min(g.width - 8, Math.max(8, g.rest.x + (g.rest.x - point.x) / pull * (g.rest.y - 49)));
  return boxes.reduce((best, box) => {
    const distance = Math.abs(boxPoint(box, g).x - arrival);
    return !best || distance < best.distance ? {box, distance} : best;
  }, null)?.box;
}

function draw() {
  if (!brush || !boxes.length) return;
  const g = geometry();
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const width = Math.round(g.width * dpr);
  const height = Math.round(g.height * dpr);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  brush.setTransform(dpr, 0, 0, dpr, 0, 0);
  brush.clearRect(0, 0, g.width, g.height);
  const point = flying?.point || gesture?.point || g.rest;
  const aimed = gesture ? target(point, g) : null;
  boxes.forEach(box => box.classList.toggle('aimed', box === aimed));
  handle.style.translate = (point.x - g.rest.x) + 'px ' + (point.y - g.rest.y) + 'px';
  handle.classList.toggle('dragging', !!gesture);
  handle.classList.toggle('flight', !!flying || state.attempt.delivered);
  const advice = byId('aim-advice');
  arena.dataset.delivered = state.attempt.delivered;
  advice.hidden = !!flying;
  if (state.attempt.delivered) advice.textContent = '✓ 信件已送达';
  else if (aimed) advice.textContent = '松手投向 ' + aimed.dataset.word;
  else advice.textContent = gesture ? '再往下拉一点' : '向下拉 ↓';

  if (!flying && !state.attempt.delivered) {
    brush.beginPath();
    brush.moveTo(g.rest.x - 40, g.rest.y + 7);
    brush.quadraticCurveTo(g.rest.x - 21, point.y + 15, point.x, point.y);
    brush.quadraticCurveTo(g.rest.x + 21, point.y + 15, g.rest.x + 40, g.rest.y + 7);
    brush.lineCap = 'round';
    brush.lineJoin = 'round';
    brush.lineWidth = 11;
    brush.strokeStyle = '#547c34';
    brush.stroke();
    brush.lineWidth = 6;
    brush.strokeStyle = '#acd952';
    brush.stroke();
  }
  if (aimed) {
    const goal = boxPoint(aimed, g);
    brush.beginPath();
    brush.moveTo(point.x, point.y);
    brush.quadraticCurveTo(g.rest.x, g.rest.y - 29, goal.x, goal.y + 18);
    brush.strokeStyle = '#fff3b3';
    brush.lineWidth = 3;
    brush.setLineDash([2, 8]);
    brush.stroke();
    brush.setLineDash([]);
  }
}

function stopMotion() {
  if (frame) cancelAnimationFrame(frame);
  frame = 0;
  if (gesture && handle.hasPointerCapture(gesture.pointer)) handle.releasePointerCapture(gesture.pointer);
  gesture = null;
  flying = null;
  handle.style.scale = '';
  boxes.forEach(box => { box.disabled = false; });
}

function receive(box) {
  flying = null;
  frame = 0;
  handle.style.scale = '';
  const selected = job();
  const correct = box.dataset.word === form().answer;
  chime(correct);
  if (!correct) {
    state.attempt.failed = true;
    queue(selected.id);
    save();
    progress();
    boxes.forEach(element => { element.disabled = false; });
    box.classList.add('incorrect');
    feedback('这封退回了。', '你投的是 ' + box.dataset.word + '。再看看句子里' + selected.cue + '。', 'wrong');
    box.focus({preventScroll: true, focusVisible: false});
    draw();
    return;
  }
  state.attempt.delivered = true;
  if (state.attempt.mode === 'main') {
    if (!state.done.includes(selected.id)) state.done.push(selected.id);
  } else {
    if (!state.seen.includes(selected.id)) state.seen.push(selected.id);
    if (!state.attempt.failed && !state.attempt.hinted) state.due = state.due.filter(id => id !== selected.id);
  }
  save();
  progress();
  listDistricts();
  showDelivery();
  byId('next').focus({preventScroll: true, focusVisible: false});
}

function launch(box, startingPoint) {
  if (flying || gesture || state.attempt.delivered) return;
  prepareAudio();
  boxes.forEach(element => {
    element.classList.remove('incorrect');
    element.disabled = true;
  });
  const g = geometry();
  const goal = boxPoint(box, g);
  const start = startingPoint || g.rest;
  if (motionPreference.matches) return receive(box);
  flying = {point: start};
  const started = performance.now();
  const step = now => {
    const t = Math.min(1, (now - started) / 360);
    const along = 1 - (1 - t) ** 2;
    const remaining = 1 - along;
    flying.point = {
      x: remaining ** 2 * start.x + 2 * remaining * along * g.rest.x + along ** 2 * goal.x,
      y: remaining ** 2 * start.y + 2 * remaining * along * (g.rest.y - 43) + along ** 2 * goal.y,
    };
    handle.style.scale = String(1 - t * .74);
    draw();
    if (t < 1) frame = requestAnimationFrame(step);
    else receive(box);
  };
  frame = requestAnimationFrame(step);
}

// The envelope owns its touch gesture. Keep native swipes for the surrounding page.
handle.addEventListener('touchstart', event => event.preventDefault(), {passive: false});
handle.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0 || state.attempt.delivered || flying || gesture) return;
  handle.setPointerCapture(event.pointerId);
  gesture = {pointer: event.pointerId, x: event.clientX, y: event.clientY, point: geometry().rest};
  draw();
});
handle.addEventListener('pointermove', event => {
  if (gesture?.pointer !== event.pointerId) return;
  const g = geometry();
  const x = g.rest.x + event.clientX - gesture.x;
  const y = g.rest.y + event.clientY - gesture.y;
  gesture.point = {x: Math.max(18, Math.min(g.width - 18, x)),
    y: Math.max(g.rest.y - 16, Math.min(g.height - 22, y))};
  draw();
});
handle.addEventListener('pointerup', event => {
  if (gesture?.pointer !== event.pointerId) return;
  const point = gesture.point;
  const aimed = target(point, geometry());
  gesture = null;
  if (aimed) launch(aimed, point);
  draw();
});
for (const reason of ['pointercancel', 'lostpointercapture']) {
  handle.addEventListener(reason, event => {
    if (gesture?.pointer !== event.pointerId) return;
    gesture = null;
    draw();
  });
}
new ResizeObserver(draw).observe(arena);
render();
