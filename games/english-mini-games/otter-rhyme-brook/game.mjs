import { trails, kindFor, lessonFor } from './trails.mjs?v=polish-1';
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
const trailButtons = [...document.querySelectorAll('.trails button')];
const selectedTrailKey = storageKey + '-trail';
const freshAttempt = () => ({ wrong: [], helped: false, pieces: { vowel: '', tail: '' }, buildWrong: false });
let busy = false;
let audioRequest = 0;
let heard = false;
let trail = 'rhyme';
try {
  const savedTrail = localStorage.getItem(selectedTrailKey);
  if (Object.hasOwn(trails, savedTrail)) trail = savedTrail;
} catch {}
const progress = Object.fromEntries(Object.keys(trails).map(name => [name, load(name)]));
let state = progress[trail];

function keyFor(name) {
  return name === 'rhyme' ? storageKey : storageKey + '-' + name;
}

function freshGame(name) {
  return {
    seed: Math.floor(Math.random() * 2 ** 32),
    queue: Array.from({ length: trails[name].count }, (_, id) => ({ id, attempt: 0 })),
    mastered: [],
    marks: [],
    crossing: 1,
    atBank: false,
    ...freshAttempt(),
  };
}

function load(name) {
  try {
    const saved = JSON.parse(localStorage.getItem(keyFor(name)));
    const validId = id => Number.isInteger(id) && id >= 0 && id < trails[name].count;
    const validCol = col => Number.isInteger(col) && col >= 0 && col < 3;
    if (saved && Number.isInteger(saved.seed) && saved.queue.every(
      entry => validId(entry.id) && Number.isSafeInteger(entry.attempt) && entry.attempt >= 0,
    ) && saved.mastered.every(validId) && saved.marks.length <= 3 && saved.marks.every(
      mark => validCol(mark.col) && /^[a-z]+$/.test(mark.word),
    ) && saved.wrong.every(validCol) && Number.isInteger(saved.crossing) &&
    typeof saved.atBank === 'boolean' && typeof saved.helped === 'boolean' &&
    (saved.atBank || saved.marks.length < 3)) {
      const merged = { ...freshAttempt(), ...saved };
      if (kindFor(name,saved.queue[0]) === 'spell' && saved.queue.length && !saved.atBank) {
        const q = lessonFor(name, saved.queue[0], saved.seed);
        merged.pieces = {
          vowel: q.vowels.includes(merged.pieces?.vowel) ? merged.pieces.vowel : '',
          tail: q.tails.includes(merged.pieces?.tail) ? merged.pieces.tail : '',
        };
      }
      return merged;
    }
  } catch {}
  return freshGame(name);
}

function save() {
  try { localStorage.setItem(keyFor(trail), JSON.stringify(state)); } catch {}
}

const activeKind=()=>kindFor(trail,state.queue[0]);

function activeQuestion() {
  return state.queue.length ? lessonFor(trail, state.queue[0], state.seed) : null;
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
    const inRow = Boolean(question && !state.atBank && state.marks.length === index);
    const active = inRow && activeKind() !== 'spell';
    const locked = activeKind() === 'listen' && !heard;
    const mark = state.marks[index];
    row.forEach((button, col) => {
      const landed = mark?.col === col;
      const option = active ? question.options[col] : landed ? mark.word : '';
      const wrong = active && state.wrong.includes(col);
      button.textContent = option;
      button.disabled = !active || wrong || busy || locked;
      button.toggleAttribute('data-active', active);
      button.toggleAttribute('data-landed', landed);
      button.toggleAttribute('data-wrong', wrong);
      button.toggleAttribute('aria-hidden', !active);
      if (wrong) button.setAttribute('aria-label', option + ' — try another');
      else button.removeAttribute('aria-label');
    });
  });
}

function showTrails() {
  trailButtons.forEach(button => {
    const name = button.dataset.trail;
    const { count, name: title } = trails[name];
    const mastered = progress[name].mastered.length;
    button.setAttribute('aria-pressed', String(name === trail));
    button.disabled = busy;
    button.textContent = title;
    const note = document.createElement('small');
    note.textContent = mastered === count ? '已通关' : `${mastered} / ${count}`;
    button.append(note);
  });
}

function showBuilder(question) {
  const { pieces } = state;
  byId('build-word').textContent = question.onset + (pieces.vowel || '＿') + (pieces.tail || '＿');
  byId('build-submit').disabled = busy || !pieces.vowel || !pieces.tail;
  for (const [type, group, choices] of [
    ['vowel', byId('vowels'), question.vowels],
    ['tail', byId('tails'), question.tails],
  ]) {
    group.replaceChildren(...choices.map(value => {
      const key = document.createElement('button');
      key.type = 'button';
      key.lang = 'en';
      key.textContent = value;
      key.disabled = busy;
      key.setAttribute('aria-pressed', String(pieces[type] === value));
      key.addEventListener('click', () => {
        if (busy) return;
        pieces[type] = value;
        save();
        showBuilder(question);
        [...group.children].find(button => button.textContent === value)?.focus({ preventScroll: true });
        if (state.buildWrong) tell('改好词尾，就可以再试。');
      });
      return key;
    }));
  }
}

function render() {
  const question = activeQuestion();
  const playing = Boolean(question && !state.atBank);
  const ended = state.atBank && !question;
  const { count, name } = trails[trail];
  const instruction=trails[activeKind()].instruction;
  const legs = Math.ceil(count / rowYs.length);
  byId('crossing').textContent = state.crossing > legs
    ? '回练过溪'
    : `第 ${state.crossing} 段溪流 / ${legs}`;
  byId('mastery').textContent = `独立答对 ${state.mastered.length} / ${count}`;
  byId('instruction').textContent = playing
    ? (state.queue[0].attempt ? '回练 · ' : '') + instruction
    : ended ? name + '的任务都完成了。' : '小水獭跳过了这段溪流。';
  word.textContent = playing
    ? activeKind() === 'listen' ? '听音找词' : question.word
    : ended ? '过溪成功！' : '到对岸啦！';
  if (playing && activeKind() !== 'listen') word.lang = 'en';
  else word.removeAttribute('lang');
  byId('tools').hidden = !playing;
  byId('listen').textContent = activeKind() === 'listen' ? '播放单词' : '听题';
  byId('listen-all').hidden = activeKind() !== 'rhyme';
  byId('builder').hidden = !playing || activeKind() !== 'spell';
  if (playing && activeKind() === 'spell') showBuilder(question);
  byId('next').hidden = !state.atBank || ended;
  byId('next').textContent = state.crossing === legs ? '去回练' : '继续过溪';
  byId('restart').hidden = !ended;
  byId('tip').hidden = true;
  byId('hint').textContent = activeKind() === 'listen' ? '听音提示' : '词尾提示';
  byId('hint').setAttribute('aria-expanded', 'false');
  brook.dataset.trail=activeKind();
  brook.dataset.route=trail;
  brook.toggleAttribute('data-bank', state.atBank);
  drawStones(question);
  showTrails();
  put(otter, ...restingPoint());
  if (ended) tell(`${count} 道题都已独立完成。可以去玩另一条溪流！`, 'good');
  else if (state.atBank) tell(`这段跳过了 ${state.marks.length} 块石头。`, 'good');
  else if (activeKind() === 'listen') tell('点「播放单词」，听完选石头。');
  else if (activeKind() === 'spell') tell('元音和结尾各选一块字母牌。');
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
  if (busy || state.atBank || activeKind() === 'spell' || (activeKind() === 'listen' && !heard) ||
      row !== state.marks.length || state.wrong.includes(col)) return;
  const question = activeQuestion();
  if (!question) return;
  const picked = question.options[col];
  if (picked !== question.answer) {
    state.wrong = [...state.wrong, col];
    save();
    drawStones(question);
    tell(activeKind() === 'listen'
      ? `听到的单词和 ${picked} 不一样。再听一次，留意元音和后面的声音。`
      : `${question.word} 和 ${picked} 的词尾读音不同，再听一听或换一块石头。`, 'wrong');
    if (keyboard) stones[row].find(button => !button.disabled)?.focus({ preventScroll: true });
    return;
  }

  const success = activeKind() === 'listen' ? `你听到了 ${picked}！` : `${question.word} 和 ${picked} 押韵！`;
  await land(col, picked, success, keyboard);
}

async function build(event) {
  const q = activeQuestion();
  const { vowel, tail } = state.pieces;
  if (busy || state.atBank || activeKind() !== 'spell' || !q || !vowel || !tail) return;
  if (vowel !== q.vowel || tail !== q.tail) {
    state.buildWrong = true;
    save();
    const part = vowel !== q.vowel && tail !== q.tail ? '元音和结尾' : vowel !== q.vowel ? '元音' : '结尾';
    tell('再听一遍 ' + q.word + '，换一下' + part + '。', 'wrong');
    return;
  }
  await land(q.tails.indexOf(tail), q.answer, `拼出了 ${q.answer}！`, event.detail === 0);
}

function quiet() {
  audioRequest++;
  stopWords();
  heard = false;
}

async function land(col, picked, success, keyboard) {
  busy = true;
  quiet();
  const row = state.marks.length;
  const from = restingPoint();
  const to = [columns[col], rowYs[row]];
  const kind=activeKind();
  const entry = state.queue.shift();
  const review = state.helped || state.buildWrong || state.wrong.length > 0;
  if (review) state.queue.push({ id: entry.id, attempt: entry.attempt + 1 });
  else state.mastered.push(entry.id);
  state.marks.push({ col, word: picked });
  state.atBank = state.marks.length === 3 || state.queue.length === 0;
  Object.assign(state, freshAttempt());
  save();
  stones[row].forEach(button => {
    button.disabled = true;
    delete button.dataset.active;
  });
  byId('hint').disabled = true;
  byId('listen').disabled = true;
  byId('listen-all').disabled = true;
  byId('build-submit').disabled = true;
  for (const key of document.querySelectorAll('.builder button')) key.disabled = true;
  showTrails();
  tell(review ? success + ' 稍后会换词再练。' : success, 'good');
  if (kind === 'spell') playWords([picked]).catch(() => {});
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
  if (!state.atBank) {
    const nextStep = activeKind() === 'listen' ? '再点「播放单词」，听下一题。' : '接着挑战下一题。';
    tell(review ? '过关了！刚才这一题稍后会换词回练。' : success + ' ' + nextStep, 'good');
  }
  if (keyboard) {
    if (state.atBank) byId(state.queue.length ? 'next' : 'restart').focus();
    else word.focus({ preventScroll: true });
  }
}

function nextCrossing(reset = false) {
  quiet();
  if (reset) state = progress[trail] = freshGame(trail);
  else {
    state.atBank = false;
    state.crossing++;
    state.marks = [];
  }
  save();
  render();
  word.focus();
}

function selectTrail(name) {
  if (busy || name === trail) return;
  quiet();
  trail = name;
  state = progress[name];
  try { localStorage.setItem(selectedTrailKey, name); } catch {}
  render();
}

async function listen(all) {
  if (busy || state.atBank) return;
  const question = activeQuestion();
  if (!question) return;
  const request = ++audioRequest;
  try {
    await playWords(all && activeKind() === 'rhyme' ? [question.word, ...question.options] : [question.word]);
    if (request === audioRequest && activeKind() === 'listen') {
      heard = true;
      drawStones(question);
      tell('听见的是哪个词？点石头作答。');
    }
  } catch {
    if (request === audioRequest) tell(activeKind() === 'listen'
      ? '这次声音没能播放，请再点一下「播放单词」。'
      : '这次声音没能播放，可以再点一次，或先读题。');
  }
}

trailButtons.forEach(button => button.addEventListener('click', () => selectTrail(button.dataset.trail)));
byId('build-submit').addEventListener('click', build);
byId('listen').addEventListener('click', () => listen(false));
byId('listen-all').addEventListener('click', () => listen(true));
byId('hint').addEventListener('click', () => {
  if (busy || state.atBank) return;
  const question = activeQuestion();
  if (!question) return;
  const tip = byId('tip');
  tip.hidden = !tip.hidden;
  byId('hint').textContent = tip.hidden ? (activeKind() === 'listen' ? '听音提示' : '词尾提示') : '收起提示';
  byId('hint').setAttribute('aria-expanded', String(!tip.hidden));
  if (!tip.hidden) {
    const suffix = document.createElement('b');
    suffix.lang = 'en';
    suffix.textContent = '-' + question.ending;
    if (activeKind() === 'listen') tip.textContent = question.hint;
    else tip.replaceChildren('听听 ', suffix, ' 的读音，找同样结尾的词。');
    state.helped = true;
    save();
  }
});
byId('next').addEventListener('click', () => nextCrossing());
byId('restart').addEventListener('click', () => nextCrossing(true));
window.addEventListener('pagehide', stopWords);
render();
