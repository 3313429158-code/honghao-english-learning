import { tasks, zones } from './tasks.mjs';

const $ = id => document.getElementById(id);
const storage = 'english-mini-games/herb-tag-trail/1';
const ids = tasks.map((_, id) => id);
const canvas = $('cord');
const context = canvas.getContext('2d');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const guide = '拖动手记里的代词到对应药签，或依次点代词和药签。';

function fresh(id, review = false) {
  return { id, review, hintUsed: false, hintOpen: false, missed: false, tag: '', result: '' };
}

function read() {
  try {
    const saved = JSON.parse(localStorage.getItem(storage));
    if (ids.includes(saved?.round?.id) && Array.isArray(saved.passed) && Array.isArray(saved.due)) return saved;
  } catch {}
  return { passed: [], due: [], round: fresh(0), mainDraft: null };
}

const state = read();
const current = () => tasks[state.round.id][Number(state.round.review)];
let source, tags = [];
let active = false;
let drag = null;
let startTime = 0;
let frame = 0;
let speechJob = 0;

function persist() {
  try { localStorage.setItem(storage, JSON.stringify(state)); } catch {}
}

const buttons = zones.map((name, zone) => {
  const button = document.createElement('button');
  const count = document.createElement('small');
  button.type = 'button';
  button.append(name, count);
  button.addEventListener('click', () => {
    if (!state.round.review && Math.floor(state.round.id / 6) === zone) return;
    const first = zone * 6;
    const next = ids.slice(first, first + 6).find(id => !state.passed.includes(id)) ?? first;
    go(fresh(next));
  });
  $('zones').append(button);
  return { button, count };
});

function go(round, restore = false) {
  cancelSpeech();
  if (restore) state.mainDraft = null;
  else if (round.review && !state.round.review) state.mainDraft = state.round;
  else if (!round.review) state.mainDraft = null;
  state.round = round;
  active = false;
  drag = null;
  startTime = 0;
  render();
  persist();
}

function returnToMain() {
  go(state.mainDraft ?? fresh(ids.find(id => !state.passed.includes(id)) ?? 0), true);
}

function render() {
  const { before, word, after, choices, zh } = current();
  const { id, review } = state.round;
  $('chapter').textContent = `${zones[Math.floor(id/6)]}${review ? ' · 回练' : ''} · 第 ${id + 1} 页`;
  $('question').textContent = `“${word}” 指的是谁或什么？`;

  source = document.createElement('button');
  source.className = 'source';
  source.type = 'button';
  source.textContent = word;
  source.setAttribute('aria-pressed', 'false');
  source.addEventListener('pointerdown', startDrag);
  source.addEventListener('pointermove', moveDrag);
  source.addEventListener('pointerup', endDrag);
  source.addEventListener('pointercancel', cancelDrag);
  source.addEventListener('click', () => activate(true));
  $('entry').replaceChildren(before, source, after);

  tags = choices.map(word => {
    const tag = document.createElement('button');
    tag.type = 'button';
    tag.className = 'tag';
    tag.lang = 'en';
    tag.textContent = word;
    tag.dataset.tag = word;
    tag.addEventListener('click', () => {
      if (active) submit(word);
      else if (!state.round.result || state.round.result === 'retry') {
        $('message').textContent = '先点手记里绿色的代词，再点这张药签。';
        source.focus();
      }
    });
    return tag;
  });
  $('options').replaceChildren(...tags);
  $('translation').textContent = zh;
  update();
  requestDrawing();
}

function update() {
  const { id, review, result, tag, hintOpen, missed, hintUsed } = state.round;
  $('progress').textContent = `${state.passed.length} / ${tasks.length}`;
  $('due').textContent = state.due.length;
  $('review').setAttribute('aria-pressed', review);
  $('review').disabled = !review && state.due.length === 0;
  buttons.forEach(({ button, count }, zone) => {
    count.textContent = `${state.passed.filter(i => Math.floor(i / 6) === zone).length}/6`;
    button.setAttribute('aria-current', !review && Math.floor(id / 6) === zone);
  });

  $('translation').hidden = !hintOpen;
  $('hint').setAttribute('aria-expanded', hintOpen);
  $('hint').textContent = hintOpen ? '收起中文' : '中文提示';
  const solved = result === 'okay';
  source.disabled = solved;
  source.setAttribute('aria-pressed', active);
  tags.forEach(button => {
    button.disabled = solved;
    button.dataset.state = button.dataset.tag === tag ? result : '';
  });
  $('message').dataset.state = result;
  $('message').textContent = result === 'retry'
    ? `再读一遍。${current().clue}`
    : solved
      ? missed || hintUsed
        ? '系对了。稍后会换一页手记再练。'
        : review ? '这次独立系对了，已移出回练。' : '药签系好了。'
      : active ? '线头已取下，选一张药签。' : guide;
  $('next').hidden = !solved;
  if (review) {
    $('next').textContent = state.due.some(i => i !== id) ? '下一张回练 →' : '返回主线 →';
  } else if (id === ids.at(-1)) {
    $('next').textContent = state.passed.length < ids.length
      ? '继续未完成手记 →' : state.due.length ? '开始回练 →' : '返回第一页 →';
  } else {
    $('next').textContent = '下一页手记 →';
  }
}

function enqueue(id) {
  if (!state.due.includes(id)) state.due.push(id);
}

function activate(moveFocus = false) {
  if (source.disabled) return;
  active = true;
  update();
  if (moveFocus && document.activeElement === source) tags[0].focus();
}

function submit(word) {
  const round = state.round;
  if (round.result === 'okay') return;
  const fromTag = tags.includes(document.activeElement);
  const correct = word === current().answer;
  round.tag = word;
  round.result = correct ? 'okay' : 'retry';
  if (!correct) {
    round.missed = true;
    enqueue(round.id);
  } else if (round.review) {
    if (!round.missed && !round.hintUsed) state.due = state.due.filter(id => id !== round.id);
  } else if (!state.passed.includes(round.id)) {
    state.passed.push(round.id);
  }
  active = !correct;
  startTime = performance.now();
  update();
  persist();
  requestDrawing();
  if (correct && fromTag) $('next').focus();
}

function targetAt(x, y) {
  return document.elementFromPoint(x,y)?.closest('.tag');
}

function startDrag(event) {
  if (!event.isPrimary || source.disabled || event.button !== 0) return;
  drag = { id: event.pointerId, x: event.clientX, y: event.clientY, startX: event.clientX, startY: event.clientY, moved: false };
  source.setPointerCapture(event.pointerId);
}

function moveDrag(event) {
  if (event.pointerId !== drag?.id) return;
  drag.x = event.clientX;
  drag.y = event.clientY;
  drag.moved ||= Math.hypot(drag.x - drag.startX, drag.y - drag.startY) > 6;
  if (!drag.moved) return;
  activate();
  const over = targetAt(drag.x, drag.y);
  tags.forEach(tag => tag.classList.toggle('hovered', tag === over));
  requestDrawing();
}

function cancelDrag() {
  drag = null;
  tags.forEach(tag => tag.classList.remove('hovered'));
  requestDrawing();
}

function endDrag(event) {
  if (event.pointerId !== drag?.id) return;
  const target = drag.moved ? targetAt(event.clientX, event.clientY) : null;
  cancelDrag();
  if (target) submit(target.dataset.tag);
}

function point(element, edge) {
  const area = canvas.getBoundingClientRect();
  const box = element.getBoundingClientRect();
  return { x: box.left + box.width/2 - area.left, y: box[edge] - area.top };
}

function requestDrawing() {
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(draw);
}

function draw(time) {
  if (!context || !source) return;
  const scale = Math.min(2, devicePixelRatio || 1);
  const rect = canvas.getBoundingClientRect();
  const width = Math.round(rect.width * scale), height = Math.round(rect.height * scale);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  context.setTransform(scale,0,0,scale,0,0);
  context.clearRect(0,0,rect.width,rect.height);
  const tag = tags.find(button => button.dataset.tag === state.round.tag);
  const start = point(source, 'bottom');
  const end = drag?.moved ? { x: drag.x - rect.left, y: drag.y - rect.top }
    : tag ? point(tag, 'top') : null;
  if (!end) return;
  const growth = drag?.moved || reduced.matches || startTime === 0 ? 1 : Math.min(1,(time - startTime)/265);
  const y = start.y + (end.y - start.y) * growth;
  const x = start.x + (end.x - start.x) * growth;
  context.strokeStyle = drag?.moved ? '#9b6527' : state.round.result === 'okay' ? '#427351' : '#a56037';
  context.lineWidth = 3.2;
  context.lineCap = 'round';
  context.beginPath();
  context.moveTo(start.x, start.y - 2);
  context.bezierCurveTo(start.x, start.y + 26, x, y - 21, x, y - 3);
  context.stroke();
  if (growth < 1) frame = requestAnimationFrame(draw);
}

$('hint').addEventListener('click', () => {
  const round = state.round;
  round.hintOpen = !round.hintOpen;
  if (round.hintOpen && round.result !== 'okay') {
    round.hintUsed = true;
    enqueue(round.id);
  }
  update();
  persist();
  requestDrawing();
});

$('review').addEventListener('click', () => {
  if (state.round.review) returnToMain();
  else if (state.due.length) go(fresh(state.due[0], true));
});

$('next').addEventListener('click', () => {
  const { id, review } = state.round;
  if (review) {
    const next = state.due.find(i => i !== id);
    if (next === undefined) returnToMain();
    else go(fresh(next, true));
  } else if (id < ids.at(-1)) {
    go(fresh(id + 1));
  } else {
    const next = ids.find(i => !state.passed.includes(i));
    if (next !== undefined) go(fresh(next));
    else if (state.due.length) go(fresh(state.due[0], true));
    else go(fresh(0));
  }
  if (!source.disabled) source.focus();
});

function cancelSpeech() {
  speechJob += 1;
  window.speechSynthesis?.cancel();
  $('audio-status').hidden = true;
}

function listen(rate) {
  cancelSpeech();
  const job = speechJob;
  const status = $('audio-status');
  const fallback = () => {
    status.textContent = '设备暂时无法朗读，可以直接阅读手记。';
    status.hidden = false;
  };
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
    fallback();
    return;
  }
  const { before, word, after } = current();
  const reading = new SpeechSynthesisUtterance(before + word + after);
  reading.lang = 'en-US';
  reading.rate = rate;
  reading.onerror = e => {
    if (job === speechJob && !['interrupted','canceled'].includes(e.error)) fallback();
  };
  window.speechSynthesis.speak(reading);
}
$('read').addEventListener('click', () => listen(.9));
$('slow').addEventListener('click', () => listen(.68));
new ResizeObserver(requestDrawing).observe($('board'));
document.addEventListener('visibilitychange', () => { if (document.hidden) cancelSpeech(); });
render();
