import { getOrder, groups, timeLabel } from './orders.js';

const storageKey = 'miaosang-changan-reschedule-v1';
const element = (id) => document.getElementById(id);
const mainQueue = Array.from({ length: 16 }, (_, id) => ({ id, variant: 0 }));

function shuffle() {
  const list = Array.from({ length: 7 }, (_, i) => i);
  for (let i = list.length - 1; i > 0; i--) {
    const next = Math.floor(Math.random() * (i + 1));
    [list[i], list[next]] = [list[next], list[i]];
  }
  return list;
}

function newTurn() {
  return {
    choice: null, slotted: false, draft: [], tokens: shuffle(),
    hint: false, helped: false, missed: false, passed: false, feedback: '',
  };
}

function newRun(queue) {
  return { queue, index: 0, turn: newTurn() };
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved?.main && saved.pending && saved.variants) return saved;
  } catch {
    // Storage can be unavailable in private sessions.
  }
  return { mode: 'main', main: newRun(mainQueue), review: null, pending: {}, variants: {} };
}

const state = load();

function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    // An unavailable store leaves the current tab playable.
  }
}

function current() {
  const run = state[state.mode];
  const item = run?.queue[run.index];
  return item ? { run, item, order: getOrder(item.id, item.variant), turn: run.turn } : null;
}

function updateProgress() {
  const count = Object.keys(state.pending).length;
  element('pending-count').textContent = count;
  element('mode-main').setAttribute('aria-pressed', state.mode === 'main');
  element('mode-review').setAttribute('aria-pressed', state.mode === 'review');

  const run = state[state.mode];
  const total = run?.queue.length ?? 0;
  const progress = Math.min((run?.index ?? 0) + (run?.turn.passed ? 1 : 0), total);
  element('progress').textContent = `${state.mode === 'main' ? '主线已送出' : '本轮已回练'} ${progress} / ${total}`;
  return count;
}

function showFinish(count) {
  const main = state.mode === 'main';
  const title = main ? '长街的约签都送出了' : state.review ? '本轮回练完成' : '目前没有待回练的约签';
  const body = count ? `还有 ${count} 张约签待巩固。下一轮会换场景、人物和时段。`
    : main ? '16 张改约笺都已送出。' : '答错或用过提示的约签会收进这里，换个场景独立完成后会移出。';
  const extra = count ? '<button type="button" class="primary" data-action="review">换一组约签回练</button>'
    : main ? '<button type="button" class="primary" data-action="restart">再跑一轮</button>' : '';
  element('finish-head').textContent = title;
  element('finish-detail').textContent = body;
  element('finish-actions').innerHTML = extra + (main ? '' : '<button type="button" class="primary" data-action="main">返回主线</button>');
}

const startOfSentence = (order) => `Could we move our ${order.meeting}`;
const tokensFor = (order) => ['from', 'to', timeLabel(order.old), ...order.times.map(timeLabel)];
const targetFor = (order) => [0, 2, 1, order.correct + 3];

function slideTicket(source, destination) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const rail = destination.closest('.rail');
  const area = rail.getBoundingClientRect();
  const target = destination.getBoundingClientRect();
  const tag = document.createElement('span');
  tag.className = 'flying-ticket';
  tag.setAttribute('aria-hidden', 'true');
  tag.textContent = '约签';
  tag.style.left = `${source.left - area.left + 2}px`;
  tag.style.top = `${source.top - area.top + 2}px`;
  rail.append(tag);

  const x = target.left + (target.width - tag.offsetWidth) / 2 - source.left - 2;
  const y = target.top + (target.height - tag.offsetHeight) / 2 - source.top - 2;
  const animation = tag.animate([
    { transform: 'translate(0, 0)', opacity: 1, offset: 0 },
    { transform: `translate(${x}px, ${y}px)`, opacity: 1, offset: .8 },
    { transform: `translate(${x}px, ${y}px)`, opacity: 0, offset: 1 },
  ], { duration: 340, easing: 'ease-in-out' });
  animation.finished.then(() => tag.remove(), () => tag.remove());
}

function renderDates(turn, order, move) {
  const source = move ? element('ticket').getBoundingClientRect() : null;
  element('ticket').classList.toggle('moved', turn.slotted);
  element('ticket').innerHTML = `<span>${turn.slotted ? '原约签已移走' : '原时段'}</span> <b lang="en">${timeLabel(order.old)}</b>`;
  element('slots').innerHTML = order.times.map((time, index) => {
    const selected = turn.choice === index;
    const placed = selected && turn.slotted;
    const [clock, period] = timeLabel(time).split(' ');
    const sub = placed ? '约签已移入' : selected ? '待核对' : '候选';
    return `<button type="button" class="slot${placed ? ' confirmed' : ''}${placed && move ? ' land' : ''}"
      data-action="slot" data-value="${index}" aria-pressed="${selected}" ${turn.slotted ? 'disabled' : ''}>
      <b lang="en"><span>${clock}</span> <span>${period}</span></b><small>${sub}</small></button>`;
  }).join('');
  element('check-slot').disabled = turn.choice === null || turn.slotted;
  element('schedule-actions').hidden = turn.slotted;
  if (source) slideTicket(source, element('slots').querySelector('.confirmed'));
}

function renderDraft(turn, order) {
  element('reply').hidden = !turn.slotted;
  element('send').disabled = turn.draft.length !== 4 || turn.passed;
  if (!turn.slotted) return;
  element('reply-help').hidden = turn.passed;

  const choices = tokensFor(order);
  element('stem').textContent = startOfSentence(order) + ' ';
  element('sentence-slots').innerHTML = Array.from({ length: 4 }, (_, index) => {
    const id = turn.draft[index];
    return id === undefined ? '<span class="blank" aria-hidden="true">…</span>'
      : `<button type="button" class="placed" aria-label="取回 ${choices[id]}" data-action="remove" data-value="${index}" ${turn.passed ? 'disabled' : ''}>${choices[id]}</button>`;
  }).join('');
  element('tokens').hidden = turn.passed;
  element('tokens').innerHTML = turn.tokens.map((id) => `<button type="button" class="token${id < 2 ? ' connector' : ''}" lang="en"
    data-action="token" data-value="${id}" aria-disabled="${turn.draft.includes(id) || turn.draft.length === 4}">${choices[id]}</button>`).join('');
  element('send').hidden = turn.passed;
}

function renderFeedback(turn, order) {
  const field = element('feedback');
  let className = 'feedback';
  let html = '';
  if (turn.feedback === 'availability') {
    const people = order.people.filter((person) => !person.allowed.includes(turn.choice));
    className += ' error';
    html = `<strong>这个时段还不能改约</strong>${people.map((person) =>
      `<p>${person.name} 这时不能开始。再看这句 <b lang="en">${person.text}</b></p>`).join('')}`;
  } else if (turn.feedback === 'sentence') {
    const slot = targetFor(order).findIndex((id, index) => turn.draft[index] !== id);
    const notes = [
      '先用 from 引出原时段。',
      'from 后面接原约签的时间。',
      '再用 to 引出新时段。',
      'to 后接约签移入的时段。',
    ];
    className += ' error';
    html = `<strong>改约笺退回修改</strong><p>${notes[slot]}</p>`;
  } else if (turn.passed) {
    const parts = tokensFor(order);
    const sentence = `${startOfSentence(order)} ${turn.draft.map((id) => parts[id]).join(' ')}?`;
    className += ' success';
    html = `<strong>改约成功，约笺已送出</strong><p lang="en">${sentence}</p>
      <p>${turn.helped || turn.missed ? '这张约签已收进待回练。' : '两位留言人都能在新时段开始。'}</p>`;
  } else if (turn.slotted) {
    className += ' success';
    html = '<strong>这个时段两人都能开始</strong>';
  }
  field.className = className;
  if (field.innerHTML !== html) field.innerHTML = html;
}

function render(move = false) {
  const count = updateProgress();
  const active = current();
  element('game').hidden = !active;
  element('finish').hidden = Boolean(active);
  if (!active) return showFinish(count);

  const { run, turn, order } = active;
  element('order-title').textContent = order.title;
  element('order-subject').textContent = `Could we move our ${order.meeting}?`;
  element('letters').innerHTML = order.people.map((person) =>
    `<article class="letter" lang="en"><b>${person.name}</b><p>${person.text}</p></article>`).join('');
  element('hint').hidden = turn.passed;
  element('hint').textContent = turn.hint ? '收起提示' : '线索提示';
  element('hint').setAttribute('aria-expanded', turn.hint);
  element('hint-text').hidden = !turn.hint || turn.passed;
  element('hint-text').textContent = turn.slotted ? '用 from 说原时段，用 to 说新时段。' : order.tip;
  const instruction = turn.slotted ? '核对约笺上的原时段和新时段。' : '先找双方都能开始的时间。';
  element('stage').textContent = `${groups[order.kind]} · 约签 ${run.index + 1} / ${run.queue.length}。${instruction}`;

  renderDates(turn, order, move);
  renderDraft(turn, order);
  renderFeedback(turn, order);
  element('next').hidden = !turn.passed;
  element('next').textContent = run.index + 1 === run.queue.length ? '查看本轮结果' : '下一张约签';
}

function update(focus, animation = false) {
  persist();
  render(animation);
  if (focus) document.querySelector(focus)?.focus();
}

function changeMode(mode) {
  state.mode = mode;
  if (mode === 'review' && !current()) {
    const queue = mainQueue.filter(({ id }) => state.pending[id]).map(({ id }) => {
      const variant = state.variants[id] ?? 1;
      state.variants[id] = variant === 1 ? 2 : 1;
      return { id, variant };
    });
    if (queue.length) state.review = newRun(queue);
  }
  update(current() ? '#order-title' : '#finish');
}

function markMiss(active, reason) {
  active.turn.missed = true;
  active.turn.feedback = reason;
  state.pending[active.item.id] = true;
  update();
  element('feedback').scrollIntoView({ block: 'nearest' });
}

element('mode-main').addEventListener('click', () => changeMode('main'));
element('mode-review').addEventListener('click', () => changeMode('review'));

element('hint').addEventListener('click', () => {
  const active = current();
  if (!active || active.turn.passed) return;
  const { turn, item } = active;
  turn.hint = !turn.hint;
  if (turn.hint) {
    turn.helped = true;
    state.pending[item.id] = true;
  }
  update();
});

element('check-slot').addEventListener('click', () => {
  const active = current();
  if (!active) return;
  const { turn, order } = active;
  if (turn.choice === null || turn.slotted) return;
  if (turn.choice !== order.correct) return markMiss(active, 'availability');
  turn.slotted = true;
  turn.feedback = '';
  turn.hint = false;
  update('#reply-title', true);
});

element('send').addEventListener('click', () => {
  const active = current();
  if (!active) return;
  const { turn, order, item } = active;
  if (turn.passed || !turn.slotted || turn.draft.length !== 4) return;
  if (!targetFor(order).every((value, index) => turn.draft[index] === value)) return markMiss(active, 'sentence');
  turn.passed = true;
  turn.feedback = '';
  if (!turn.missed && !turn.helped) delete state.pending[item.id];
  update('#next');
});

element('next').addEventListener('click', () => {
  const active = current();
  if (!active?.turn.passed) return;
  active.run.index++;
  active.run.turn = newTurn();
  update(current() ? '#order-title' : '#finish');
});

document.querySelector('main').addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button) return;
  const { action, value } = button.dataset;
  if (action === 'main' || action === 'review') return changeMode(action);
  if (action === 'restart') {
    state.main = newRun(mainQueue);
    return changeMode('main');
  }
  const active = current();
  if (!active || active.turn.passed) return;

  const { turn } = active;
  let focus = action;
  let selected = Number(value);
  if (action === 'slot' && !turn.slotted) {
    turn.choice = selected;
  } else if (action === 'token' && turn.slotted && turn.draft.length < 4 && !turn.draft.includes(selected)) {
    turn.draft.push(selected);
  } else if (action === 'remove' && turn.slotted) {
    [selected] = turn.draft.splice(selected, 1);
    focus = 'token';
  } else {
    return;
  }
  turn.feedback = '';
  update(`[data-action="${focus}"][data-value="${selected}"]`);
});

render();
