import { challenges, dictionary, pages } from './lexicon.js';

const storageKey = 'miaosang-moon-court-lexicon-v1';
const get = (id) => document.getElementById(id);
const byWord = Object.fromEntries(challenges.map((challenge) => [challenge.word, challenge]));
const mainQueue = challenges.map(({ word }) => ({ word, variant: 0 }));

function newTurn() {
  return {
    page: null,
    word: null,
    sense: null,
    flip: Math.random() < .5,
    hintOpen: false,
    helped: false,
    missed: false,
    feedback: '',
    passed: false,
    independent: false,
  };
}

function newRun(queue) {
  return { queue, index: 0, turn: newTurn() };
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved?.main && saved.marks && saved.pending && saved.nextVariant) return saved;
  } catch {
    // An unavailable or unreadable store should not stop a new round.
  }
  return { mode: 'main', main: newRun(mainQueue), review: null, marks: {}, pending: {}, nextVariant: {} };
}

const state = load();

function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    // Play remains available for this open tab when storage is unavailable.
  }
}

function current() {
  const run = state[state.mode];
  const item = run?.queue[run.index];
  if (!item) return null;
  const challenge = byWord[item.word];
  return { run, turn: run.turn, challenge, note: challenge.notes[item.variant] };
}

function refreshProgress() {
  const pending = Object.keys(state.pending).length;
  get('review-count').textContent = pending;
  get('main-mode').setAttribute('aria-pressed', state.mode === 'main');
  get('review-mode').setAttribute('aria-pressed', state.mode === 'review');
  const run = state[state.mode];
  const total = run?.queue.length ?? 0;
  const printed = Math.min(total, (run?.index ?? 0) + (run?.turn.passed ? 1 : 0));
  get('progress').textContent = state.mode === 'main'
    ? `主线已拓印 ${printed} / ${total}`
    : `本轮回练 ${printed} / ${total}`;

  const stamps = Object.keys(state.marks).sort();
  get('album-count').textContent = `${stamps.length} / ${challenges.length}`;
  get('album-list').innerHTML = stamps.length
    ? stamps.map((word) => `<li><b lang="en">${word}</b><span lang="en">${dictionary[word][byWord[word].sense].definition}</span>${state.pending[word] ? '待换情境巩固' : '已独立拓印'}</li>`).join('')
    : '<li>拓印成功后，释义会收进印册。</li>';
}

function renderSummary() {
  const run = state[state.mode];
  const pending = Object.keys(state.pending).length;
  if (state.mode === 'main') {
    get('summary-title').textContent = '月庭的便签都拓完了';
    get('summary-text').textContent = pending
      ? `还有 ${pending} 个词可以换个情境再练。回练时会收到一张新便签。`
      : '16 张便签都已拓印。展开下面的印册，可以再看一遍词义。';
    get('summary-actions').innerHTML = pending
      ? '<button type="button" class="primary" data-action="review">开始错题回练</button>'
      : '<button type="button" class="primary" data-action="restart">再拓印一轮</button>';
    return;
  }
  get('summary-title').textContent = run ? '本轮回练完成' : '暂时没有需要回练的词';
  get('summary-text').textContent = pending
    ? `还有 ${pending} 个词需要巩固。再开一轮，会换一张便签。`
    : '答错或看过提示的词会收进这里。用新便签独立答对后，就能从这里移出。';
  get('summary-actions').innerHTML = (pending
    ? '<button type="button" class="primary" data-action="review">再换一轮便签</button>'
    : '') + '<button type="button" class="primary" data-action="main">返回主线</button>';
}

function renderFolio(turn, animate) {
  get('page-tabs').innerHTML = pages.map((words, page) => {
    const first = words[0];
    const last = words.at(-1);
    return `<button type="button" class="tab" lang="en" data-action="page" data-value="${page}"
      aria-label="${first} to ${last}" aria-pressed="${turn.page === page}" aria-controls="folio"
      ${turn.passed ? 'disabled' : ''}><span>${first}</span><span>${last}</span></button>`;
  }).join('');

  const folio = get('folio');
  folio.classList.remove('opening');
  if (turn.page === null) {
    folio.innerHTML = '<div class="empty-folio"><p>点上方的页签，翻开词典。</p></div>';
    return;
  }
  const words = pages[turn.page];
  const headwords = words.map((word) => `<button type="button" class="word" lang="en" data-action="word"
    data-value="${word}" aria-pressed="${turn.word === word}" ${turn.passed ? 'disabled' : ''}>${word}</button>`).join('');
  let definitions = '<p class="page-prompt">点页内词条，展开英文释义。</p>';
  if (turn.word) {
    const entries = dictionary[turn.word].map((entry, index) => ({ ...entry, index }));
    if (turn.flip) entries.reverse();
    definitions = `<div class="definition-list" role="group" aria-label="英文释义">${entries.map((entry) =>
      `<button type="button" lang="en" class="sense" data-action="sense" data-value="${entry.index}"
        aria-pressed="${turn.sense === entry.index}" ${turn.passed ? 'disabled' : ''}><span class="word-type">${entry.type}</span>
        <span>${entry.definition}</span></button>`).join('')}</div>`;
  }
  folio.innerHTML = `<p class="page-head" lang="en"><span>${words[0]}</span><span>${words.at(-1)}</span></p>
    <div class="headwords" role="group" aria-label="词条">${headwords}</div>${definitions}`;
  if (animate) {
    // Restart only on a fresh page flip, keeping the paper still when reading it.
    void folio.offsetWidth;
    folio.classList.add('opening');
  }
}

function renderFeedback(turn, challenge, note) {
  const feedback = get('feedback');
  feedback.className = 'feedback';
  let markup = '';
  if (turn.feedback === 'word') {
    feedback.classList.add('error');
    markup = `<strong>拓错了词条</strong><p>便签标出的是 <b lang="en">${challenge.word}</b>。再按字母顺序找一页。</p>`;
  } else if (turn.feedback === 'sense') {
    feedback.classList.add('error');
    markup = `<strong>这个词义和便签对不上</strong><p>回到句子里读读 <b lang="en">${note.evidence}</b>，再对照两条释义。</p>`;
  } else if (turn.passed) {
    feedback.classList.add('success');
    const definition = dictionary[challenge.word][challenge.sense].definition;
    const ending = turn.independent ? '已收进印册。' : '这枚印已收下，之后会用新便签回练。';
    markup = `<strong><span class="imprint" lang="en">${challenge.word}</span> 拓印成功</strong>
      <p lang="en">${definition}</p><p>${note.reason}${ending}</p>`;
  }
  if (feedback.innerHTML !== markup) feedback.innerHTML = markup;
}

function render(animate = false) {
  refreshProgress();
  const active = current();
  get('workbench').hidden = !active;
  get('summary').hidden = Boolean(active);
  if (!active) return renderSummary();

  const { run, turn, challenge, note } = active;
  get('scene-tag').textContent = note.place;
  const from = note.sentence.indexOf(challenge.word);
  const to = from + challenge.word.length;
  get('sentence').innerHTML = `${note.sentence.slice(0, from)}<mark>${challenge.word}</mark>${note.sentence.slice(to)}`;
  get('instruction').textContent = state.mode === 'main'
    ? `便签 ${run.index + 1} / ${run.queue.length}。查词典，把紫色单词在这里的意思拓下来。`
    : `换情境 ${run.index + 1} / ${run.queue.length}。用新句子里的线索判断词义。`;
  get('hint').hidden = turn.passed;
  get('hint').setAttribute('aria-expanded', turn.hintOpen);
  get('hint').textContent = turn.hintOpen ? '收起提示' : '提示';
  get('hint-text').hidden = !turn.hintOpen || turn.passed;
  get('hint-text').innerHTML = `先比较 <b lang="en">${challenge.word}</b> 的字母找页签，再读 <b lang="en">${note.evidence}</b>。${note.reason}`;

  renderFolio(turn, animate);
  get('press-row').hidden = turn.passed;
  get('selection-label').textContent = turn.sense === null ? '还没有选释义' : `已选 ${turn.word} 的释义`;
  get('press').disabled = turn.sense === null || turn.passed;
  get('press').hidden = turn.passed;
  get('next').hidden = !turn.passed;
  get('next').textContent = run.index + 1 === run.queue.length ? '查看本轮结果' : '下一张便签';
  renderFeedback(turn, challenge, note);
}

function update(focus, animate = false) {
  persist();
  render(animate);
  if (focus) document.querySelector(focus)?.focus();
}

function changeMode(mode) {
  state.mode = mode;
  if (mode === 'review' && !current()) {
    const queue = [];
    for (const { word } of challenges) {
      if (!state.pending[word]) continue;
      const variant = state.nextVariant[word] ?? 1;
      queue.push({ word, variant });
      state.nextVariant[word] = variant === 1 ? 2 : 1;
    }
    if (queue.length) state.review = newRun(queue);
  }
  update(current() ? '#sentence' : '#summary');
}

function press(active) {
  const { turn, challenge } = active;
  if (turn.sense === null || turn.passed) return;
  if (turn.word !== challenge.word || turn.sense !== challenge.sense) {
    turn.feedback = turn.word === challenge.word ? 'sense' : 'word';
    turn.missed = true;
    state.pending[challenge.word] = true;
    update('#press');
    get('feedback').scrollIntoView({ block: 'nearest' });
    return;
  }
  turn.feedback = '';
  turn.passed = true;
  turn.independent = !turn.helped && !turn.missed;
  state.marks[challenge.word] = true;
  if (turn.independent) delete state.pending[challenge.word];
  update('#next');
}

get('main-mode').addEventListener('click', () => changeMode('main'));
get('review-mode').addEventListener('click', () => changeMode('review'));
get('hint').addEventListener('click', () => {
  const active = current();
  if (!active || active.turn.passed) return;
  const { turn, challenge } = active;
  turn.hintOpen = !turn.hintOpen;
  if (turn.hintOpen) {
    turn.helped = true;
    state.pending[challenge.word] = true;
  }
  update();
});

document.querySelector('main').addEventListener('click', (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button || button.disabled) return;
  const { action, value } = button.dataset;
  if (action === 'main' || action === 'review') return changeMode(action);
  if (action === 'restart') {
    state.main = newRun(mainQueue);
    return changeMode('main');
  }

  const active = current();
  if (!active) return;
  const { run, turn } = active;
  if (action === 'next' && turn.passed) {
    run.index += 1;
    run.turn = newTurn();
    get('guide').open = false;
    update(current() ? '#sentence' : '#summary');
    return;
  }
  if (turn.passed) return;
  if (action === 'press') return press(active);
  if (action === 'page' && turn.page !== Number(value)) {
    turn.page = Number(value);
    turn.word = null;
    turn.sense = null;
  } else if (action === 'word' && turn.word !== value) {
    turn.word = value;
    turn.sense = null;
  } else if (action === 'sense') {
    turn.sense = Number(value);
  } else {
    return;
  }
  turn.feedback = '';
  update(`[data-action="${action}"][data-value="${value}"]`, action === 'page');
});

render();
