import { count, questionFor } from './words.mjs';
import { playWords, stopWords } from './audio.mjs';

const byId = id => document.getElementById(id);
const stoneBox = byId('stones');
const otter = byId('otter');
const brook = stoneBox.parentElement;
const feedback = byId('feedback');
const word = byId('word');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const storageKey = 'miaosang-otter-rhyme-brook-v1';
const rowYs = [75, 55, 35];
const columns = [20, 50, 80];
const start = [50, 96];
const finish = [50, 21];
const freshAttempt = { wrong: [], helped: false };
let busy = false;
let audioRequest = 0;
let state = load();

function freshGame() {
  return {
    seed: Math.floor(Math.random() * 2 ** 32),
    queue: Array.from({ length: count }, (_, id) => ({ id, attempt: 0 })),
    mastered: [],
    marks: [],
    crossing: 1,
    atBank: false,
    ...freshAttempt,
  };
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    const validId = id => Number.isInteger(id) && id >= 0 && id < count;
    const validCol = col => Number.isInteger(col) && col >= 0 && col < 3;
    if (saved && Number.isInteger(saved.seed) && saved.queue.every(
      entry => validId(entry.id) && Number.isSafeInteger(entry.attempt) && entry.attempt >= 0,
    ) && saved.mastered.every(validId) && saved.marks.length <= 3 && saved.marks.every(
      mark => validCol(mark.col) && /^[a-z]+$/.test(mark.word),
    ) && saved.wrong.every(validCol) && Number.isInteger(saved.crossing) &&
    typeof saved.atBank === 'boolean' && typeof saved.helped === 'boolean' &&
    (saved.atBank || saved.marks.length < 3)) return saved;
  } catch {}
  return freshGame();
}

function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch {}
}

function activeQuestion() {
  return state.queue.length ? questionFor(state.queue[0], state.seed) : null;
}

function put(element, x, y) {
  element.style.left = x + '%';
  element.style.top = y + '%';
}

function restingPoint() {
  if (state.atBank) return finish;
  const mark = state.marks.at(-1);
  return mark ? [columns[mark.col], rowYs[state.marks.length - 1]] : start;
}

const stones = rowYs.map((y, row) => columns.map((x, col) => {
  const button = document.createElement('button');
  button.className = 'stone';
  button.type = 'button';
  button.lang = 'en';
  put(button, x, y);
  button.addEventListener('click', event => choose(row, col, event.detail === 0));
  stoneBox.append(button);
  return button;
}));

function tell(message, tone = '') {
  feedback.textContent = message;
  feedback.dataset.tone = tone;
}

function drawStones(question) {
  stones.forEach((row, index) => {
    const active = Boolean(question && !state.atBank && state.marks.length === index);
    const mark = state.marks[index];
    row.forEach((button, col) => {
      const landed = mark?.col === col;
      const option = active ? question.options[col] : landed ? mark.word : '';
      const wrong = active && state.wrong.includes(col);
      button.textContent = option;
      button.disabled = !active || wrong || busy;
      button.toggleAttribute('data-active', active);
      button.toggleAttribute('data-landed', landed);
      button.toggleAttribute('data-wrong', wrong);
      button.toggleAttribute('aria-hidden', !active);
      if (wrong) button.setAttribute('aria-label', option + ' — try another');
      else button.removeAttribute('aria-label');
    });
  });
}

function render() {
  const question = activeQuestion();
  const playing = Boolean(question && !state.atBank);
  const ended = state.atBank && !question;
  byId('crossing').textContent = state.crossing > 4
    ? '回练过溪'
    : `第 ${state.crossing} 段溪流 / 4`;
  byId('mastery').textContent = `独立答对 ${state.mastered.length} / ${count}`;
  byId('instruction').textContent = playing
    ? state.queue[0].attempt ? '再试一次。哪一个词和它押韵？' : '哪块石头上的词，和它押韵？'
    : ended ? '四段溪流和回练都完成了。' : '小水獭跳过了这段溪流。';
  word.textContent = playing ? question.word : ended ? '过溪成功！' : '到对岸啦！';
  if (playing) word.lang = 'en';
  else word.removeAttribute('lang');
  byId('tools').hidden = !playing;
  byId('next').hidden = !state.atBank || ended;
  byId('next').textContent = state.crossing === 4 ? '去回练' : '继续过溪';
  byId('restart').hidden = !ended;
  byId('tip').hidden = true;
  byId('hint').textContent = '词尾提示';
  byId('hint').setAttribute('aria-expanded', 'false');
  brook.toggleAttribute('data-bank', state.atBank);
  drawStones(question);
  put(otter, ...restingPoint());
  if (ended) tell(`小水獭到家啦！${count} 个押韵任务都已独立完成。`, 'good');
  else if (state.atBank) tell(`这段跳过了 ${state.marks.length} 块石头。`, 'good');
  else if (state.wrong.length) tell('刚才那块石头的词尾读音不同，试试另一块。', 'wrong');
  else if (state.marks.length) tell(`跳到了 ${state.marks.at(-1).word}！再听下一组。`, 'good');
  else tell('点一块石头，让小水獭跳过去。');
}

async function hop(from, to, time = 460) {
  put(otter, ...to);
  if (reducedMotion.matches) return;
  const frame = brook.getBoundingClientRect();
  const dx = (from[0] - to[0]) * frame.width / 100;
  const dy = (from[1] - to[1]) * frame.height / 100;
  const jump = Math.min(70, frame.height * 0.16);
  const position = (x, y) => `translate(-50%,-95%) translate(${x}px,${y}px)`;
  await otter.animate([
    { transform: position(dx, dy) },
    { transform: position(dx * 0.5, dy * 0.50 - jump), offset: 0.48 },
    { transform: position(0, 0) },
  ], { duration: time, easing: 'cubic-bezier(.24,.52,.66,.97)' }).finished;
}

async function choose(row, col, keyboard) {
  if (busy || state.atBank || row !== state.marks.length || state.wrong.includes(col)) return;
  const question = activeQuestion();
  if (!question) return;
  const picked = question.options[col];
  if (picked !== question.answer) {
    state.wrong = [...state.wrong, col];
    save();
    drawStones(question);
    tell(`${question.word} 和 ${picked} 的词尾读音不同，再听一听或换一块石头。`, 'wrong');
    if (keyboard) stones[row].find(button => !button.disabled)?.focus({ preventScroll: true });
    return;
  }

  busy = true;
  audioRequest++;
  stopWords();
  const from = restingPoint();
  const to = [columns[col], rowYs[row]];
  const entry = state.queue.shift();
  const review = state.helped || state.wrong.length > 0;
  if (review) state.queue.push({ id: entry.id, attempt: entry.attempt + 1 });
  else state.mastered.push(entry.id);
  state.marks.push({ col, word: picked });
  state.atBank = state.marks.length === 3 || state.queue.length === 0;
  Object.assign(state, freshAttempt);
  save();
  stones[row].forEach(button => {
    button.disabled = true;
    delete button.dataset.active;
  });
  byId('hint').disabled = true;
  byId('listen').disabled = true;
  byId('listen-all').disabled = true;
  tell(review
    ? `${question.word} 和 ${picked} 押韵。稍后会换一组单词再练。`
    : `${question.word} 和 ${picked} 押韵！`, 'good');
  try {
    await hop(from, to);
    const stone = stones[row][col];
    stone.dataset.landed = '';
    stone.dataset.splash = '';
    stone.addEventListener('animationend', () => { delete stone.dataset.splash; }, { once: true });
    if (state.atBank) await hop(to, finish, 370);
  } finally {
    busy = false;
    byId('hint').disabled = false;
    byId('listen').disabled = false;
    byId('listen-all').disabled = false;
    render();
  }
  if (review && !state.atBank) tell('跳对了！这组词的押韵会在后面再出现。', 'good');
  if (keyboard) {
    if (state.atBank) byId(state.queue.length ? 'next' : 'restart').focus();
    else word.focus({ preventScroll: true });
  }
}

function nextCrossing(reset = false) {
  if (reset) state = freshGame();
  else {
    state.atBank = false;
    state.crossing++;
    state.marks = [];
  }
  save();
  render();
  word.focus();
}

async function listen(all) {
  if (busy || state.atBank) return;
  const question = activeQuestion();
  if (!question) return;
  const request = ++audioRequest;
  try {
    await playWords(all ? [question.word, ...question.options] : [question.word]);
  } catch {
    if (request === audioRequest) tell('这次声音没能播放，可以再点一次，或先读石头上的词。');
  }
}

byId('listen').addEventListener('click', () => listen(false));
byId('listen-all').addEventListener('click', () => listen(true));
byId('hint').addEventListener('click', () => {
  if (busy || state.atBank) return;
  const { ending } = activeQuestion();
  const tip = byId('tip');
  tip.hidden = !tip.hidden;
  byId('hint').textContent = tip.hidden ? '词尾提示' : '收起提示';
  byId('hint').setAttribute('aria-expanded', String(!tip.hidden));
  if (!tip.hidden) {
    const suffix = document.createElement('b');
    suffix.lang = 'en';
    suffix.textContent = '-' + ending;
    tip.replaceChildren('听听 ', suffix, ' 的读音，找同样结尾的词。');
    state.helped = true;
    save();
  }
});
byId('next').addEventListener('click', () => nextCrossing());
byId('restart').addEventListener('click', () => nextCrossing(true));
window.addEventListener('pagehide', stopWords);
render();
