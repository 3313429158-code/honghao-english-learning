import { chapters, judge, scrolls } from './scrolls.mjs';

const $ = id => document.getElementById(id);
const storageKey = 'english-mini-games/changan-scroll-fold/1';
const ids = scrolls.map((_, id) => id);

function fresh(id, review = false) {
  return {
    id, review, folded: [], tried: false, hintUsed: false, hintOpen: false,
    done: false, issue: null, peek: false,
  };
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (ids.includes(saved?.page?.id) && Array.isArray(saved.page.folded) &&
        Array.isArray(saved.passed) && Array.isArray(saved.due)) {
      return saved;
    }
  } catch {}
  return { page: fresh(0), draft: null, passed: [], due: [] };
}

const state = load();
const current = () => scrolls[state.page.id][Number(state.page.review)];
let buttons = [];

function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch {}
}

const chapterButtons = chapters.map((chapter, zone) => {
  const button = document.createElement('button');
  const score = document.createElement('small');
  button.type = 'button';
  button.append(chapter, score);
  button.addEventListener('click', () => {
    if (!state.page.review && Math.floor(state.page.id/6) === zone) return;
    const first = zone * 6;
    go(fresh(ids.slice(first, first+6).find(id => !state.passed.includes(id)) ?? first));
  });
  $('chapters').append(button);
  return { button, score };
});

function go(next, resume = false) {
  if (resume) state.draft = null;
  else if (next.review && !state.page.review) state.draft = state.page;
  else if (!next.review) state.draft = null;
  state.page = next;
  render();
  save();
}

function returnToDraft() {
  go(state.draft ?? fresh(ids.find(id => !state.passed.includes(id)) ?? 0), true);
}

function render() {
  const task = current();
  const { id, review } = state.page;
  $('page-number').textContent = `第 ${id + 1} 页${review ? ' · 回练' : ''}`;
  $('topic').textContent = task.topic;
  $('clue').textContent = task.clue;
  $('instructions').textContent = `折起 ${task.count} 句。点按或横划，再点可展开。`;
  $('paragraph').textContent = [task.topic, ...task.lines.filter(line => line.keep).map(line => line.text)].join(' ');
  const rows = task.lines.map(({ text }, index) => {
    const row = document.createElement('li');
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'sheet';
    const number = document.createElement('span');
    number.className = 'number';
    number.textContent = index + 1;
    number.setAttribute('aria-hidden', 'true');
    const sentence = document.createElement('span');
    sentence.className = 'sentence';
    sentence.lang = 'en';
    sentence.textContent = text;
    const caption = document.createElement('span');
    caption.className = 'fold-caption';
    caption.textContent = '已折起 · 点按展开';
    const edge = document.createElement('span');
    edge.className = 'edge';
    edge.setAttribute('aria-hidden', 'true');
    button.append(number, sentence, caption, edge);
    bindFold(button, index);
    row.append(button);
    return row;
  });
  $('sheets').replaceChildren(...rows);
  buttons = rows.map(row => row.firstElementChild);
  update();
}

function bindFold(button, index) {
  let gesture = null;
  let muteClick = false;
  button.addEventListener('pointerdown', event => {
    if (event.button !== 0 || !event.isPrimary || state.page.done) return;
    muteClick = false;
    gesture = { id:event.pointerId, x:event.clientX, y:event.clientY };
    button.setPointerCapture(event.pointerId);
  });
  button.addEventListener('pointerup', event => {
    if (event.pointerId !== gesture?.id) return;
    const dx = Math.abs(event.clientX - gesture.x);
    const dy = Math.abs(event.clientY - gesture.y);
    gesture = null;
    muteClick = true;
    if ((dx < 12 && dy < 12) || (dx >= 38 && dx > dy * 1.2)) flip(index);
  });
  button.addEventListener('pointercancel', () => { gesture = null; });
  button.addEventListener('click', event => {
    if (!muteClick || (event.detail === 0 && !event.pointerType)) flip(index);
    muteClick = false;
  });
}

function flip(index) {
  const page = state.page;
  if (page.done) return;
  const wasFolded = page.folded.includes(index);
  page.folded = wasFolded ? page.folded.filter(n => n !== index) : [...page.folded, index];
  page.issue = null;
  const button = buttons[index];
  button.classList.remove('fold-motion');
  requestAnimationFrame(() => button.classList.add('fold-motion'));
  update();
  save();
}

function feedback(issue) {
  if (issue === 'count') return `先核对折句数量。这一页要折起 ${current().count} 句。`;
  const line = current().lines[issue];
  if (line.keep) {
    return `第 ${issue+1} 句也在说明中心句。先展开，看看它写的动作、原因或结果。`;
  }
  return `再看第 ${issue+1} 句。${line.why}`;
}

function update() {
  const { id, review, folded, hintOpen, hintUsed, tried, done, issue, peek } = state.page;
  $('review').disabled = !review && state.due.length === 0;
  $('review').setAttribute('aria-pressed', review);
  $('progress').textContent = `${state.passed.length} / ${ids.length}`;
  $('due').textContent = state.due.length;
  chapterButtons.forEach(({button, score}, zone) => {
    score.textContent = `${state.passed.filter(id => Math.floor(id/6) === zone).length}/6`;
    button.setAttribute('aria-current', !review && Math.floor(id/6) === zone);
  });
  buttons.forEach((button,index) => {
    const isFolded = folded.includes(index);
    button.setAttribute('aria-pressed', isFolded);
    if (isFolded) button.setAttribute('aria-label', `展开第 ${index+1} 句`);
    else button.removeAttribute('aria-label');
    button.disabled = done;
  });

  $('fold-count').textContent = `已折 ${folded.length} / ${current().count} 句`;
  $('hint').setAttribute('aria-expanded', hintOpen);
  $('hint').textContent = hintOpen ? '收起提示' : '中文提示';
  $('clue').hidden = !hintOpen;
  $('reset').disabled = done || !folded.length;
  $('finished').hidden = !done;
  $('draft').hidden = done && !peek;
  $('instructions').hidden = done;
  $('show-draft').setAttribute('aria-pressed', peek);
  $('show-draft').textContent = peek ? '收起草稿' : '查看折过的草稿';
  $('check').hidden = done;
  $('next').hidden = !done;
  const pending = ids.find(i => !state.passed.includes(i));
  $('next').textContent = review
    ? state.due.some(i => i !== id) ? '下一页回练 →' : '返回游记 →'
    : id < ids.at(-1) ? '下一页游记 →'
      : pending !== undefined ? '继续未完成页 →'
        : state.due.length ? '开始回练 →' : '返回第一页 →';
  const status = $('feedback');
  status.dataset.state = done ? 'okay' : issue !== null ? 'retry' : '';
  if (done) {
    status.textContent = tried || hintUsed ? '装卷成功！稍后会换一篇游记再练。'
      : review ? '这篇已独立装卷，回练已清除。' : '留下的每一句都在说明同一个主题。';
  } else {
    status.textContent = issue !== null ? feedback(issue) : '拿不准时，读读这句话能不能说明中心句。';
  }
}

function enqueue(id) {
  if (!state.due.includes(id)) state.due.push(id);
}

$('hint').addEventListener('click', () => {
  const page = state.page;
  page.hintOpen = !page.hintOpen;
  if (page.hintOpen && !page.done) {
    page.hintUsed = true;
    enqueue(page.id);
  }
  update();
  save();
});

$('reset').addEventListener('click', () => {
  if (state.page.done) return;
  state.page.folded = [];
  state.page.issue = null;
  update();
  save();
});

$('check').addEventListener('click', () => {
  const page = state.page;
  if (page.done) return;
  const task = current();
  const issue = page.folded.length === task.count ? judge(task,page.folded) : 'count';
  page.done = issue === -1;
  page.issue = page.done ? null : issue;
  if (!page.done) {
    page.tried = true;
    enqueue(page.id);
  } else if (page.review) {
    if (!page.tried && !page.hintUsed) state.due = state.due.filter(id => id !== page.id);
  } else if (!state.passed.includes(page.id)) {
    state.passed.push(page.id);
  }
  update();
  save();
  if (page.done) $('finished-title').focus();
});

$('show-draft').addEventListener('click', () => {
  if (!state.page.done) return;
  state.page.peek = !state.page.peek;
  update();
  save();
});

$('review').addEventListener('click', () => {
  if (state.page.review) returnToDraft();
  else if (state.due.length) go(fresh(state.due[0],true));
});

$('next').addEventListener('click', () => {
  const { id, review } = state.page;
  if (review) {
    const other = state.due.find(i => i !== id);
    if (other !== undefined) go(fresh(other,true));
    else returnToDraft();
  } else if (id < ids.at(-1)) {
    go(fresh(id+1));
  } else {
    const pending = ids.find(i => !state.passed.includes(i));
    if (pending !== undefined) go(fresh(pending));
    else if (state.due.length) go(fresh(state.due[0],true));
    else go(fresh(0));
  }
  if (!buttons[0].disabled) buttons[0].focus();
});

render();
