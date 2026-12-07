'use strict';

const daily = HongrenMathDaily;
const params = new URLSearchParams(location.search);
const today = params.get('mode') === 'daily';
let restartRequested = today && params.get('restart') === '1';
const day = today ? daily.exerciseDay('quantity') : daily.dayKey();
const letters = 'ABCD';
const questions = quantityBank.flatMap(unit => unit.questions);
const nineUnits = quantityBank.filter(unit => /^[1-9]$/.test(unit.id));
const extraUnits = quantityBank.filter(unit => !nineUnits.includes(unit));
const extraRounds = Math.max(...extraUnits.map(unit => unit.questions.length));
const extras = Array.from({length: extraRounds}, (_, index) =>
  extraUnits.flatMap(unit => unit.questions.slice(index, index + 1))).flat();
const game = document.querySelector('#game');
const sidebar = document.querySelector('.sidebar');
const levels = document.querySelector('#levels');
const title = document.querySelector('#level-title');
const chapterKey = 'hongren.quantity-practice.v2.';
const empty = () => ({answers: [], cursor: 0});
const firstUnit = quantityBank.findIndex(unit => unit.id === params.get('chapter'));
let chapter = Math.max(0, firstUnit);
let savedRound;
let retryRound = null;

function esc(value) {
  return String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}

function formatted(value) {
  return esc(value).replace(/(\d+)\/(\d+)/g, (_, num, den) =>
    '<span class="frac" role="math" aria-label="' + den + '分之' + num +
    '"><span>' + num + '</span><span>' + den + '</span></span>');
}

function mixedItems(dayNumber) {
  const items = nineUnits.map(unit => unit.questions[dayNumber % unit.questions.length]);
  items.push(extras[dayNumber % extras.length]);
  let seed = dayNumber + 1;
  for (let i = items.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const j = (seed >>> 12) % (i + 1);
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}

function itemsFor(index, run = savedRound ?? empty()) {
  if (!today) return quantityBank[index].questions;
  const dayNumber = daily.dayNumber(day);
  if (daily.count('quantity', run) === daily.tasks.quantity.count) return mixedItems(dayNumber);
  // Older attempts used five consecutive questions. Keep the mapping for answers already in progress.
  return Array.from({length: 5}, (_, i) => questions[(dayNumber * 5 + i) % questions.length]);
}

function loadRound(index) {
  let value = daily.read('quantity', day);
  if (!today) {
    try { value = JSON.parse(localStorage.getItem(chapterKey + quantityBank[index].id)); }
    catch { value = null; }
  }
  const length = itemsFor(index, value ?? empty()).length;
  if (!value || !Array.isArray(value.answers) || value.answers.length > length ||
      !value.answers.every(choice => Number.isInteger(choice) && choice >= 0 && choice <= 3) ||
      !Number.isInteger(value.cursor) || value.cursor < 0 || value.cursor > value.answers.length ||
      value.answers.length - value.cursor > 1) return empty();
  return value;
}

function save() {
  if (retryRound) return;
  if (today) savedRound = daily.save('quantity', day, savedRound);
  else {
    try { localStorage.setItem(chapterKey + quantityBank[chapter].id, JSON.stringify(savedRound)); }
    catch { /* The current session can continue without storage. */ }
  }
}

function nav() {
  const selector = today ? '' : '<label class="chapter-select">选择关卡<select data-chapters>' +
    quantityBank.map((unit, index) => '<option value="' + index + '"' +
      (index === chapter ? ' selected' : '') + '>' + esc(unit.title) + '</option>').join('') +
    '</select></label>';
  const total = daily.count('quantity', today ? savedRound : daily.read('quantity'));
  const todayLink = today ? '?mode=daily&amp;day=' + day : '?mode=daily';
  const restart = today && !restartRequested && (daily.isStarted(savedRound) || savedRound.answers.length) ?
    '<a href="' + todayLink + '&amp;restart=1">重新练</a>' : '';
  const controls = '<div class="modes"><a href="' + todayLink + '"' + (today ? ' aria-current="page"' : '') + '>今日 ' + total + ' 题</a>' +
    '<a href="./"' + (!today ? ' aria-current="page"' : '') + '>全册 96 题</a>' + restart + '</div>';
  sidebar.querySelector('.chapter-select')?.remove();
  sidebar.querySelector('.modes')?.remove();
  title.insertAdjacentHTML('afterend', controls + selector);
  if (today) {
    title.textContent = '每日必做';
    levels.hidden = true;
    return;
  }
  title.textContent = '按章练习';
  levels.innerHTML = quantityBank.map((unit, index) => {
    const progress = (index === chapter ? savedRound : loadRound(index)).answers.length;
    const label = unit.title.split('｜').at(-1);
    return '<li><button class="level" type="button" data-level="' + index + '"' +
      (index === chapter ? ' aria-current="true"' : '') +
      '><span class="number" aria-hidden="true">' + (index + 1) + '</span><span><strong>' + esc(label) +
      '</strong><small>' + progress + ' / ' + unit.questions.length + ' 题</small></span></button></li>';
  }).join('');
}

function render(focus = false) {
  nav();
  if (restartRequested) {
    game.innerHTML = '<h1 id="game-title" tabindex="-1">重新练今日数量关系</h1>' +
      '<p class="result-text">从第 1 题开始做 10 道混合题，点击后重新计时。</p>' +
      '<div class="actions"><button class="primary" type="button" data-action="restart">开始 10 题</button>' +
      '<a href="?mode=daily&amp;day=' + day + '">返回本轮</a></div>';
    if (focus) game.querySelector('[data-action="restart"]').focus();
    return;
  }
  if (today && !daily.isStarted(savedRound) && !daily.isSubmitted('quantity', savedRound)) {
    const total = daily.count('quantity', savedRound);
    const detail = total === daily.tasks.quantity.count ? '九个单元混合练习，另有 1 道轮换题。' : '';
    game.innerHTML = '<h1 id="game-title" tabindex="-1">今日数量关系闯关</h1>' +
      '<p class="result-text">共 ' + total + ' 题。' + detail + '点「开始」计时，提交本轮后停止。</p>' +
      '<div class="actions"><button class="primary" type="button" data-action="start">开始闯关</button></div>';
    if (focus) game.querySelector('[data-action="start"]').focus();
    return;
  }
  const active = retryRound?.run ?? savedRound;
  const items = retryRound?.items ?? itemsFor(chapter);
  const submitted = today && !retryRound && daily.isSubmitted('quantity', active);
  const question = submitted ? null : items[active.cursor];
  game.innerHTML = question ? exercise(active, items, question) : result(active, items);
  if (focus) game.querySelector('#game-title').focus();
}

function exercise(active, items, question) {
  const selected = active.answers[active.cursor];
  const answered = Number.isInteger(selected);
  const stage = today ? '今日数量关系闯关' : quantityBank[chapter].title;
  const part = retryRound ? '错题重练' : stage;
  const buttons = question.choices.map((value, index) => {
    const status = !answered ? '' : index === question.correct ? ' correct' : index === selected ? ' incorrect' : '';
    return '<button class="choice' + status + '" type="button" data-choice="' + index + '"' +
      (answered ? ' disabled' : '') + '><span class="letter">' + letters[index] +
      '</span><span class="formula">' + formatted(value) + '</span></button>';
  }).join('');
  const progress = items.map((q, i) => {
    const status = i < active.answers.length ? (active.answers[i] === q.correct ? 'done' : 'miss') : i === active.cursor ? 'current' : '';
    return '<span class="' + status + '"></span>';
  }).join('');
  const picture = quantityFigures[question.figure];
  const timed = today && !retryRound;
  const final = active.cursor + 1 === items.length;
  return '<div class="card-head"><h1 id="game-title" tabindex="-1">' + esc(part) +
    '</h1><div class="progress">第 ' + (active.cursor + 1) + ' / ' + items.length + ' 题' +
    (timed ? ' <span class="elapsed">用时 <strong data-math-timer>' + daily.elapsed(active) + '</strong></span>' : '') + '</div></div>' +
    '<div class="track" aria-hidden="true">' + progress + '</div>' +
    '<p id="question" class="prompt">' + formatted(question.prompt) + '</p>' +
    (picture ? '<figure class="figure">' + picture + '</figure>' : '') +
    '<p class="direction">选择最符合题意的一项。</p>' +
    '<div class="choices" role="group" aria-labelledby="question">' + buttons + '</div>' +
    (answered ? '<div class="feedback" id="feedback" tabindex="-1"><strong>' +
      (selected === question.correct ? '选对了' : '正确选项是 ' + letters[question.correct]) +
      '</strong><p class="relation">' + formatted(question.choices[question.correct]) + '</p><p>' + formatted(question.explanation) +
      '</p></div><div class="actions"><button class="primary" type="button" data-action="' + (timed && final ? 'submit' : 'next') +
      '">' + (final ? timed ? '提交本轮' : '看本轮结果' : '下一题') + '</button></div>' : '');
}

function result(active, items) {
  const wrong = items.filter((q, i) => active.answers[i] !== q.correct);
  return '<h1 id="game-title" tabindex="-1">' + (retryRound ? '错题重练完成' : today ? '今日数量关系已完成' : '本关完成') +
    '</h1><p class="result-text">本轮答对 <b>' + (items.length - wrong.length) + ' / ' + items.length + '</b> 题。</p>' +
    (today && !retryRound && daily.isStarted(active) ? '<p class="elapsed result-time">本轮用时 <strong>' +
      daily.elapsed(active) + '</strong></p>' : '') +
    '<div class="actions">' +
    (wrong.length ? '<button class="primary" type="button" data-action="retry">重练错题</button>' : '') +
    (today || retryRound ? '' : '<button class="secondary" type="button" data-action="reset">重新练本关</button>') +
    (retryRound ? '<button class="secondary" type="button" data-action="original">查看首轮</button>' : '') +
    (today ? '<a href="../mental-math/">去做每日口算</a>' : '') +
    '<a href="../#home">回工作台首页</a></div>' +
    (wrong.length ? '<ul class="review-list">' + wrong.map(q => '<li><details><summary>' + formatted(q.prompt) +
      '</summary><p>正确选项 <b>' + formatted(q.choices[q.correct]) + '</b></p><p>' + formatted(q.explanation) +
      '</p></details></li>').join('') + '</ul>' : '');
}

function openChapter(index) {
  if (index === chapter) return;
  chapter = index;
  savedRound = loadRound(index);
  retryRound = null;
  history.replaceState(null, '', '?chapter=' + encodeURIComponent(quantityBank[index].id));
  render(true);
}

levels.addEventListener('click', event => {
  const button = event.target.closest('[data-level]');
  if (button) openChapter(Number(button.dataset.level));
});
sidebar.addEventListener('change', event => {
  if (event.target.matches('[data-chapters]')) openChapter(Number(event.target.value));
});
game.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  const active = retryRound?.run ?? savedRound;
  const items = retryRound?.items ?? itemsFor(chapter);
  if (button.hasAttribute('data-choice') && active.cursor === active.answers.length) {
    active.answers.push(Number(button.dataset.choice));
    save();
    render();
    game.querySelector('#feedback')?.focus();
    return;
  }
  const action = button.dataset.action;
  if (action === 'restart') {
    savedRound = daily.restartQuantity(day, savedRound);
    retryRound = null;
    restartRequested = false;
    const url = new URL(location.href);
    url.searchParams.delete('restart');
    url.searchParams.set('day', day);
    history.replaceState(history.state, '', url);
    render(true);
    return;
  }
  if (action === 'start') {
    savedRound = daily.begin('quantity', day, savedRound);
    daily.pinDay(day);
  }
  if (action === 'submit') savedRound = daily.submit('quantity', day, savedRound);
  if (action === 'next') active.cursor++;
  if (action === 'retry') retryRound = {items: items.filter((q, i) => active.answers[i] !== q.correct), run: empty()};
  if (action === 'reset') savedRound = empty();
  if (action === 'original') retryRound = null;
  save();
  render(true);
});

if (today) {
  const back = document.querySelector('#back');
  back.href = '../#home';
  back.textContent = '返回工作台首页';
}
savedRound = loadRound(chapter);
if (today) {
  if (daily.isStarted(savedRound)) daily.pinDay(day);
  daily.timer(game, () => savedRound);
  window.addEventListener('storage', event => {
    if (daily.matches(event.key, 'quantity', day) && !retryRound) {
      savedRound = loadRound(chapter);
      render();
    }
  });
}
render();
