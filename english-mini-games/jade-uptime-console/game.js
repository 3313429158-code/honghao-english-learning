import { chapters, getRound, localLength } from './rounds.js';

const storeKey = 'miaosang-jade-uptime-v1';
const get = (id) => document.getElementById(id);
const firstSet = Array.from({ length: 16 }, (_, id) => ({ id, variant: 0 }));

const newTurn = () => ({
  operation: null, anchor: null, span: 0, missed: false,
  helped: false, hint: false, passed: false, feedback: '',
});
const newRun = (queue) => ({ queue, index: 0, turn: newTurn() });

function load() {
  try {
    const state = JSON.parse(localStorage.getItem(storeKey));
    if (state?.main && state.pending && state.variants) return state;
  } catch {
    // The game works for this tab even if local storage is inaccessible.
  }
  return { mode: 'main', main: newRun(firstSet), review: null, pending: {}, variants: {} };
}

const state = load();

function activeRound() {
  const run = state[state.mode];
  const item = run?.queue[run.index];
  return item ? { run, item, round: getRound(item.id, item.variant), turn: run.turn } : null;
}

function ready(turn) {
  return turn.operation === 'since' ? turn.anchor !== null : turn.operation === 'for' && turn.span > 0;
}

function anchorFor(turn, round) {
  if (!ready(turn)) return null;
  return turn.operation === 'since' ? turn.anchor : round.now - turn.span;
}

function progress() {
  const run = state[state.mode];
  const pending = Object.keys(state.pending).length;
  const total = run?.queue.length ?? 0;
  const completed = Math.min(total, (run?.index ?? 0) + (run?.turn.passed ? 1 : 0));
  get('main-mode').setAttribute('aria-pressed', state.mode === 'main');
  get('review-mode').setAttribute('aria-pressed', state.mode === 'review');
  get('review-count').textContent = pending;
  get('progress').textContent = `${state.mode === 'main' ? '主线已核对' : '本轮已回练'} ${completed} / ${total}`;
  return pending;
}

function finish(pending) {
  const main = state.mode === 'main';
  get('finish-title').textContent = main ? '玉枢巡检完成' : state.review ? '本轮回练完成' : '暂时没有待回练的记录';
  get('finish-text').textContent = pending ? `还有 ${pending} 张巡检单待巩固。再开一轮会换设备和时刻。`
    : main ? '16 张巡检单全部核对完毕。' : '答错或看过提示的记录会收进这里。换情境后独立答对即可移出。';
  const action = pending ? '<button type="button" class="primary" data-action="review">换一组记录回练</button>'
    : main ? '<button type="button" class="primary" data-action="restart">再巡检一轮</button>' : '';
  get('finish-actions').innerHTML = action + (main ? '' : '<button type="button" class="primary" data-action="main">返回主线</button>');
}

function renderTimeline(round, turn, start) {
  const { ticks, now, days } = round;
  get('ticks').innerHTML = ticks.map((tick, index) => {
    const current = index === now;
    const future = index > now;
    const lit = start !== null && index >= start && index <= now;
    const pinned = index === turn.anchor && turn.operation === 'since';
    const text = current ? '现在' : pinned ? '起点' : '';
    const classes = ['tick', current && 'now-tick', future && 'future', lit && 'on', pinned && 'pinned'].filter(Boolean).join(' ');
    const label = `${tick.full}${text ? '，' + text : ''}`;
    return `<button class="${classes}" type="button" aria-label="${label}" aria-pressed="${pinned}"
      data-action="tick" data-value="${index}" ${turn.operation === 'since' && !turn.passed && index < now ? '' : 'disabled'}>
      <span></span><i aria-hidden="true"></i><b ${days ? 'lang="en"' : ''}>${tick.short}</b><small>${days ? tick.full + ' ' : ''}${text}</small>
    </button>`;
  }).join('');

  const band = get('band');
  band.hidden = start === null;
  if (start === null) return;
  band.style.setProperty('--start', `${100 * (start + .5) / ticks.length}%`);
  band.style.setProperty('--length', `${100 * (now - start) / ticks.length}%`);
}

function renderFeedback(round, turn) {
  const feedback = get('feedback');
  feedback.className = turn.passed ? 'feedback success' : 'feedback';
  let html = '';
  if (turn.feedback === 'operation') {
    html = round.mode === 'since'
      ? '<strong>读数动作选错了</strong><p>since 后面说的是开始时刻。把玉钉按在那个刻度上。</p>'
      : '<strong>读数动作选错了</strong><p>for 后面说的是经过了多久。从现在往左量那段时间。</p>';
  } else if (turn.feedback === 'anchor') {
    html = `<strong>起点还没有对齐</strong><p>现在钉在 ${round.ticks[turn.anchor].full}。对照英文的 <b lang="en">since ${round.phrase}</b>，再找一次。</p>`;
  } else if (turn.feedback === 'span') {
    html = `<strong>亮起的长度需要调整</strong><p>你量出的是 ${localLength(turn.span, round.step, round.days)}。回到记录里找 <b lang="en">for ${round.phrase}</b>。</p>`;
  } else if (turn.passed) {
    const start = round.ticks[round.start].full;
    const end = round.ticks[round.now].full;
    html = `<strong>核对成功</strong><p>从 ${start} 到 ${end}，设备持续运行了 ${localLength(round.length, round.step, round.days)}。${turn.missed || turn.helped ? '这张巡检单已收进待回练。' : ''}</p>`;
  }
  if (feedback.innerHTML !== html) feedback.innerHTML = html;
}

function render() {
  const pending = progress();
  const active = activeRound();
  get('game').hidden = !active;
  get('finish').hidden = Boolean(active);
  if (!active) return finish(pending);

  const { run, turn, round } = active;
  const { now, ticks, days, step } = round;
  const start = anchorFor(turn, round);
  const group = chapters[round.chapter];
  get('story').textContent = round.title;
  const end = round.phrase.endsWith('.') ? '' : '.';
  get('sentence').innerHTML = `${round.lead} <strong>${round.mode} ${round.phrase}</strong>${end}`;
  get('hint').textContent = turn.hint ? '收起提示' : '线索提示';
  get('hint').hidden = turn.passed;
  get('hint').setAttribute('aria-expanded', turn.hint);
  get('hint-text').hidden = !turn.hint || turn.passed;
  const extra = round.chapter === 3 ? 'half past 表示过了半小时，a quarter past 表示过了 15 分钟。' : '';
  get('hint-text').textContent = 'since 接开始时刻或日期，for 接经过的时间。先看这条记录给的是哪一种。' + extra;
  get('op-since').setAttribute('aria-pressed', turn.operation === 'since');
  get('op-for').setAttribute('aria-pressed', turn.operation === 'for');
  get('op-since').disabled = turn.passed;
  get('op-for').disabled = turn.passed;
  get('now').textContent = `现在 ${ticks[now].full} · 每格 ${localLength(1, step, days)}`;
  const instruction = turn.passed ? '看亮起的刻度，核对起点和时长。'
    : turn.operation === 'since' ? '点一个过去的刻度，把玉钉放上去。'
    : turn.operation === 'for' ? '用加减键，从现在往左量。'
    : '读记录，选择钉起点或量时长。';
  get('instruction').textContent = `${group} · 第 ${run.index + 1}/${run.queue.length} 张。${instruction}`;
  renderTimeline(round, turn, start);

  get('readout').textContent = start === null ? '续航刻度尚未点亮。'
    : `起点 ${ticks[start].full}，已量出 ${localLength(now - start, step, days)}。`;
  get('reel').hidden = turn.operation !== 'for' || turn.passed;
  get('reel-value').textContent = turn.span ? localLength(turn.span, step, days) : '0 格';
  get('extend').disabled = turn.span >= now || turn.passed;
  get('shorten').disabled = turn.span <= 0 || turn.passed;
  get('check').disabled = !ready(turn) || turn.passed;
  get('check').hidden = turn.passed;
  get('next').hidden = !turn.passed;
  get('next').textContent = run.index + 1 === run.queue.length ? '查看本轮结果' : '下一张巡检单';
  renderFeedback(round, turn);
}

function refresh(focus) {
  try {
    localStorage.setItem(storeKey, JSON.stringify(state));
  } catch {
    // In-memory progress remains available until the tab closes.
  }
  render();
  if (focus) document.querySelector(focus)?.focus();
}

function changeMode(mode) {
  state.mode = mode;
  if (mode === 'review' && !activeRound()) {
    const queue = firstSet.filter(({ id }) => state.pending[id]).map(({ id }) => {
      const variant = state.variants[id] ?? 1;
      state.variants[id] = variant === 1 ? 2 : 1;
      return { id, variant };
    });
    if (queue.length) state.review = newRun(queue);
  }
  refresh(activeRound() ? '#story' : '#finish');
}

function operate(operation) {
  const active = activeRound();
  if (!active || active.turn.passed || active.turn.operation === operation) return;
  Object.assign(active.turn, { operation, anchor: null, span: 0, feedback: '' });
  refresh();
}

function stretch(step) {
  const active = activeRound();
  if (!active || active.turn.passed || active.turn.operation !== 'for') return;
  const length = active.turn.span + step;
  if (length < 0 || length > active.round.now) return;
  active.turn.span = length;
  active.turn.feedback = '';
  refresh();
}

get('main-mode').addEventListener('click', () => changeMode('main'));
get('review-mode').addEventListener('click', () => changeMode('review'));
get('op-since').addEventListener('click', () => operate('since'));
get('op-for').addEventListener('click', () => operate('for'));
get('shorten').addEventListener('click', () => stretch(-1));
get('extend').addEventListener('click', () => stretch(1));

get('hint').addEventListener('click', () => {
  const active = activeRound();
  if (!active || active.turn.passed) return;
  const { turn, item } = active;
  turn.hint = !turn.hint;
  if (turn.hint) {
    turn.helped = true;
    state.pending[item.id] = true;
  }
  refresh();
});

get('check').addEventListener('click', () => {
  const active = activeRound();
  if (!active) return;
  const { turn, round, item } = active;
  if (turn.passed || !ready(turn)) return;
  let error = '';
  if (turn.operation !== round.mode) error = 'operation';
  else if (turn.operation === 'since' && turn.anchor !== round.start) error = 'anchor';
  else if (turn.operation === 'for' && turn.span !== round.length) error = 'span';

  turn.feedback = error;
  if (error) {
    turn.missed = true;
    state.pending[item.id] = true;
    refresh();
    get('feedback').scrollIntoView({ block: 'nearest' });
    return;
  }
  turn.passed = true;
  if (!turn.helped && !turn.missed) delete state.pending[item.id];
  refresh('#next');
});

get('next').addEventListener('click', () => {
  const active = activeRound();
  if (!active?.turn.passed) return;
  active.run.index++;
  active.run.turn = newTurn();
  refresh(activeRound() ? '#story' : '#finish');
});

document.querySelector('main').addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button || button.disabled) return;
  const { action, value } = button.dataset;
  if (action === 'main' || action === 'review') return changeMode(action);
  if (action === 'restart') {
    state.main = newRun(firstSet);
    return changeMode('main');
  }
  const active = activeRound();
  if (!active || active.turn.passed || active.turn.operation !== 'since') return;
  const index = Number(value);
  if (index < 0 || index >= active.round.now) return;
  active.turn.anchor = index;
  active.turn.feedback = '';
  refresh(`[data-action="tick"][data-value="${index}"]`);
});

render();
