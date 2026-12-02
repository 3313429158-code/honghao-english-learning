import { articleHint, orders, receive, words, zones } from './orders.mjs';

const $ = id => document.getElementById(id);
const storageKey = 'english-mini-games/cloud-harbor-radio/1';
const list = orders.map((_, id) => id);
const wheel = $('wheel');
const radioWords = $('words');
const receipt = $('receipt');

function fresh(id, review = false) {
  return { id, review, tune: '', sent: '', wrong: false, hintOpen: false, hintUsed: false };
}

function restore() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (list.includes(saved?.shift?.id) && Array.isArray(saved.passed) && Array.isArray(saved.due)) return saved;
  } catch {}
  return { shift: fresh(0), draft: null, passed: [], due: [] };
}

const state = restore();
const order = () => orders[state.shift.id][Number(state.shift.review)];
const solved = () => state.shift.sent === order().answer;
let phase = 0;
let gesture = null;
let skipClickUntil = 0;
let speechId = 0;

function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch {}
}

const zoneButtons = zones.map((zone, i) => {
  const button = document.createElement('button');
  button.type = 'button';
  const score = document.createElement('small');
  button.append(zone, score);
  button.addEventListener('click', () => {
    if (!state.shift.review && Math.floor(state.shift.id / 6) === i) return;
    const start = i * 6;
    open(fresh(list.slice(start, start + 6).find(id => !state.passed.includes(id)) ?? start));
  });
  $('zones').append(button);
  return { button, score };
});

const wordButtons = words.map(word => {
  const button = document.createElement('button');
  button.type = 'button';
  button.lang = 'en';
  button.textContent = word;
  button.addEventListener('click', () => tune(word));
  radioWords.append(button);
  return button;
});

function open(next, restoreDraft = false) {
  stopSpeech();
  if (restoreDraft) state.draft = null;
  else if (next.review && !state.shift.review) state.draft = state.shift;
  else if (!next.review) state.draft = null;
  state.shift = next;
  phase = Math.max(0, words.indexOf(next.tune)) * 90;
  gesture = null;
  skipClickUntil = 0;
  receipt.classList.remove('fire');
  render();
  save();
}

function reopenMain() {
  open(state.draft ?? fresh(list.find(id => !state.passed.includes(id)) ?? 0), true);
}

function render() {
  const { id, review, tune, sent, hintUsed, hintOpen, wrong } = state.shift;
  const task = order();
  const done = solved();
  const future = list.find(i => !state.passed.includes(i));

  $('total').textContent = `${state.passed.length} / ${list.length}`;
  $('due').textContent = state.due.length;
  $('review').disabled = !review && state.due.length === 0;
  $('review').setAttribute('aria-pressed', review);
  zoneButtons.forEach(({ button, score }, i) => {
    score.textContent = `${state.passed.filter(n => Math.floor(n / 6) === i).length}/6`;
    button.setAttribute('aria-current', !review && Math.floor(id / 6) === i);
  });
  $('brief-number').textContent = `第 ${id + 1} 班${review ? ' · 回练' : ''}`;
  $('log').textContent = task.log;
  $('goal').textContent = task.goal;
  $('goal').hidden = !hintOpen;
  $('hint-copy').textContent = articleHint(task);
  $('hint-copy').hidden = !hintOpen;
  $('hint').setAttribute('aria-expanded', hintOpen);
  $('hint').textContent = hintOpen ? '收起提示' : '提示';

  const slot = document.createElement('mark');
  slot.textContent = tune || '…';
  $('message').replaceChildren(task.before, slot, ' ' + task.noun + task.after);
  wheel.style.setProperty('--angle', `${phase}deg`);
  $('wheel-mark').textContent = tune || '·';
  wheel.disabled = done;
  wheel.setAttribute('aria-label', tune ? `词轮当前为 ${tune}，转动换词` : '转动词轮选词');
  wordButtons.forEach((button, i) => {
    button.setAttribute('aria-pressed', words[i] === tune);
    button.disabled = done;
  });
  $('send').hidden = done;
  $('send').disabled = !tune || done;

  const signal = $('signal');
  signal.textContent = done ? '已送达' : sent ? '再试一次' : '待发';
  signal.dataset.state = done ? 'okay' : sent ? 'retry' : '';
  const reply = sent ? receive(task, sent) : null;
  receipt.dataset.channel = reply?.channel || '';
  $('reply-title').textContent = reply ? `${sent} · ${reply.title}` : '接收员回执';
  let message = reply?.text || '选好词发报，看看对方听成了什么意思。';
  if (done) {
    if (wrong || hintUsed) message += ' 这班会换情境回练。';
    else if (review) message += ' 已独立通过回练。';
  }
  $('reply').textContent = message;
  $('next').hidden = !done;
  if (review) {
    $('next').textContent = state.due.some(i => i !== id) ? '下一班回练 →' : '返回主线 →';
  } else if (id === list.at(-1)) {
    $('next').textContent = future !== undefined ? '继续未完成任务 →'
      : state.due.length ? '开始回练 →' : '返回第一班 →';
  } else {
    $('next').textContent = '下一班 →';
  }
}

function tune(word, direction) {
  if (solved() || state.shift.tune === word) return;
  const raw = words.indexOf(word) * 90;
  if (direction) phase += direction * 90;
  else phase = raw + Math.round((phase - raw) / 360) * 360;
  state.shift.tune = word;
  render();
  save();
}

function step(direction) {
  const position = words.indexOf(state.shift.tune);
  const next = position < 0 ? (direction > 0 ? 0 : words.length - 1)
    : (position + direction + words.length) % words.length;
  tune(words[next], position < 0 ? undefined : direction);
}

function pointerAngle(event, x, y) {
  return Math.atan2(event.clientY - y, event.clientX - x);
}

wheel.addEventListener('pointerdown', event => {
  if (!event.isPrimary || event.button !== 0 || solved()) return;
  const bounds = wheel.getBoundingClientRect();
  const x = bounds.left + bounds.width / 2;
  const y = bounds.top + bounds.height / 2;
  gesture = { id: event.pointerId, x, y, radius: bounds.width * .15, angle: pointerAngle(event, x, y), arc: 0, moved: false };
  skipClickUntil = 0;
  wheel.setPointerCapture(event.pointerId);
});

wheel.addEventListener('pointermove', event => {
  if (event.pointerId !== gesture?.id) return;
  if (Math.hypot(event.clientX - gesture.x, event.clientY - gesture.y) < gesture.radius) return;
  const angle = pointerAngle(event, gesture.x, gesture.y);
  const turn = angle - gesture.angle;
  gesture.angle = angle;
  gesture.arc += Math.atan2(Math.sin(turn), Math.cos(turn));
  if (Math.abs(gesture.arc) >= .85) {
    const direction = Math.sign(gesture.arc);
    gesture.arc -= direction * .85;
    gesture.moved = true;
    step(direction);
  }
});

function pointerEnd(event) {
  if (event.pointerId !== gesture?.id) return;
  if (gesture.moved) skipClickUntil = performance.now() + 500;
  gesture = null;
}

wheel.addEventListener('pointerup', pointerEnd);
wheel.addEventListener('pointercancel', pointerEnd);
wheel.addEventListener('click', e => {
  if (e.detail === 0 || performance.now() > skipClickUntil) step(1);
});
wheel.addEventListener('keydown', event => {
  const actions = {
    ArrowLeft: () => step(-1), ArrowDown: () => step(-1),
    ArrowRight: () => step(1), ArrowUp: () => step(1),
    Home: () => tune(words[0]), End: () => tune(words.at(-1)),
  };
  const action = actions[event.key];
  if (!action) return;
  event.preventDefault();
  action();
});

function enqueue() {
  if (!state.due.includes(state.shift.id)) state.due.push(state.shift.id);
}

$('hint').addEventListener('click', () => {
  const shift = state.shift;
  shift.hintOpen = !shift.hintOpen;
  if (shift.hintOpen && !solved()) {
    shift.hintUsed = true;
    enqueue();
  }
  render();
  save();
});

$('send').addEventListener('click', () => {
  const shift = state.shift;
  if (!shift.tune || solved()) return;
  const recommendedFocus = document.activeElement === $('send');
  shift.sent = shift.tune;
  if (!solved()) {
    shift.wrong = true;
    enqueue();
  } else if (shift.review) {
    if (!shift.wrong && !shift.hintUsed) state.due = state.due.filter(i => i !== shift.id);
  } else if (!state.passed.includes(shift.id)) {
    state.passed.push(shift.id);
  }
  render();
  save();
  receipt.classList.remove('fire');
  requestAnimationFrame(() => {
    if (shift === state.shift) receipt.classList.add('fire');
  });
  if (solved() && recommendedFocus) $('next').focus();
});

$('next').addEventListener('click', () => {
  const { id, review } = state.shift;
  if (review) {
    const next = state.due.find(i => i !== id);
    if (next !== undefined) open(fresh(next,true));
    else reopenMain();
  } else if (id < list.at(-1)) {
    open(fresh(id + 1));
  } else {
    const pending = list.find(i => !state.passed.includes(i));
    if (pending !== undefined) open(fresh(pending));
    else if (state.due.length) open(fresh(state.due[0],true));
    else open(fresh(0));
  }
  if (!wheel.disabled) wheel.focus();
});

$('review').addEventListener('click', () => {
  if (state.shift.review) reopenMain();
  else if (state.due.length) open(fresh(state.due[0],true));
});

function stopSpeech() {
  speechId += 1;
  window.speechSynthesis?.cancel();
  $('audio-note').hidden = true;
}

$('listen').addEventListener('click', () => {
  stopSpeech();
  const turn = speechId;
  const fallback = () => {
    $('audio-note').textContent = '当前设备无法朗读，可以先用文字继续。';
    $('audio-note').hidden = false;
  };
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
    fallback();
    return;
  }
  const voice = new SpeechSynthesisUtterance(order().noun);
  voice.lang = 'en-US';
  voice.rate = .76;
  voice.onerror = e => {
    if (turn === speechId && !['interrupted','canceled'].includes(e.error)) fallback();
  };
  window.speechSynthesis.speak(voice);
});
document.addEventListener('visibilitychange', () => { if (document.hidden) stopSpeech(); });

phase = Math.max(0, words.indexOf(state.shift.tune)) * 90;
render();
