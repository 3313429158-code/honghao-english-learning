'use strict';

const daily = HongrenMathDaily;
const params = new URLSearchParams(location.search);
const today = params.get('mode') === 'daily';
let restartRequested = today && params.get('restart') === '1';
const day = today ? daily.exerciseDay('quantity') : daily.dayKey();
const letters = 'ABCD';
const originalUnits = quantityBank.filter(unit => unit.id !== '商');
const questions = originalUnits.flatMap(unit => unit.questions);
const nineUnits = originalUnits.filter(unit => /^[1-9]$/.test(unit.id));
const extraUnits = originalUnits.filter(unit => !nineUnits.includes(unit));
const otherDailyUnits = originalUnits.filter(unit => unit.id !== '7');
const byNumber = new Map(quantityBank.flatMap(unit => unit.questions).map(question => [question.number, question]));
const percentTopics = [
  [63, 97, 65, 98, 66, 99, 70, 100, 64],
  [101, 67, 102, 68, 103, 104],
  [105, 106, 69, 107, 108],
  [109, 110, 111, 112],
  [71, 113, 114, 72, 115, 116]
];
const extraRounds = Math.max(...extraUnits.map(unit => unit.questions.length));
const extras = Array.from({length: extraRounds}, (_, index) =>
  extraUnits.flatMap(unit => unit.questions.slice(index, index + 1))).flat();
const game = document.querySelector('#game');
const todayMode = document.querySelector('#mode-daily');
const chapterMode = document.querySelector('#mode-chapters');
const chapterSelect = document.querySelector('#chapter-select');
const restartLink = document.querySelector('#mode-restart');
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
  return shuffle(items, dayNumber);
}

function percentMix(dayNumber) {
  const turn = dayNumber + Math.floor(dayNumber / percentTopics.length);
  const percent = percentTopics.map((group, index) => {
    // From December 10, two of the five slots rotate through common mistakes.
    const focus = dayNumber >= 3 && (index === turn % percentTopics.length ||
      index === (turn + 2) % percentTopics.length);
    return byNumber.get(focus ? 117 + index : group[(dayNumber + index * 2) % group.length]);
  });
  const other = Array.from({length: 5}, (_, index) => {
    const position = dayNumber * 5 + index;
    const unit = otherDailyUnits[position % otherDailyUnits.length];
    const round = Math.floor(position / otherDailyUnits.length);
    return unit.questions[round % unit.questions.length];
  });
  return shuffle([...percent, ...other], dayNumber);
}

function shuffle(items, dayNumber) {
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
  const fresh = !daily.isStarted(run) && !run.answers.length;
  if (run.schedule === daily.challengeVersion || (fresh && daily.challengeDay(day))) {
    return HongrenDailyChallenges.relationSets[daily.challengeIndex(day)];
  }
  if (run.schedule === daily.currentQuantitySchedule || fresh) {
    return percentMix(dayNumber);
  }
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
      (!today && value.answers.length - value.cursor > 1)) return empty();
  if (today && value.cursor === length && !daily.isSubmitted('quantity', value)) {
    return {...value, cursor: length - 1};
  }
  return value;
}

function wrongItems() {
  return itemsFor(chapter).flatMap((question, index) =>
    savedRound.answers[index] !== question.correct ? [{...question, originalNumber: index + 1}] : []);
}

function restoreReview() {
  const review = savedRound.review;
  const items = review && daily.isSubmitted('quantity', savedRound) ? wrongItems() : [];
  retryRound = items.length && Array.isArray(review.answers) && review.answers.length <= items.length &&
    review.answers.every(choice => Number.isInteger(choice) && choice >= 0 && choice <= 3) &&
    Number.isInteger(review.cursor) && review.cursor >= 0 && review.cursor < items.length &&
    review.cursor <= review.answers.length && (!review.completed || review.answers.length === items.length)
    ? {items, run: review} : null;
}

function save() {
  if (today && retryRound) {
    savedRound = daily.saveQuantityReview(day, savedRound, retryRound.run);
    restoreReview();
  } else if (retryRound) return;
  else if (today) savedRound = daily.save('quantity', day, savedRound);
  else {
    try { localStorage.setItem(chapterKey + quantityBank[chapter].id, JSON.stringify(savedRound)); }
    catch { /* The current session can continue without storage. */ }
  }
}

function nav() {
  const total = daily.count('quantity', today ? savedRound : daily.read('quantity'));
  const todayLink = today ? '?mode=daily&day=' + day : '?mode=daily';
  todayMode.href = todayLink;
  todayMode.textContent = '今日 ' + total + ' 题';
  (today ? todayMode : chapterMode).setAttribute('aria-current', 'page');
  restartLink.href = todayLink + '&restart=1';
  restartLink.textContent = today && daily.canSwitch('quantity', day, savedRound) ? '做新版数量关系' : '重新练今日 10 题';
  restartLink.hidden = !today || restartRequested || !(daily.isStarted(savedRound) || savedRound.answers.length);
  if (!today) chapterSelect.value = String(chapter);
}

function render(focus = false) {
  nav();
  if (restartRequested) {
    game.innerHTML = '<h2 id="game-title" tabindex="-1">重新练今日数量关系</h2>' +
      '<p class="result-text">从第 1 题开始做 10 道混合题，点击后重新计时。</p>' +
      '<div class="action-row"><button class="button primary" type="button" data-action="restart">开始 10 题</button>' +
      '<a class="button secondary" href="?mode=daily&amp;day=' + day + '">返回本轮</a></div>';
    if (focus) game.querySelector('[data-action="restart"]').focus();
    return;
  }
  if (today && !daily.isStarted(savedRound) && !daily.isSubmitted('quantity', savedRound)) {
    const total = daily.count('quantity', savedRound);
    const detail = daily.challengeDay(day) ? '先判断单位“1”、数量变化和列式顺序。' : total === daily.tasks.quantity.count ? '5 道百分数应用，5 道上册其他单元轮换。' : '';
    game.innerHTML = '<h2 id="game-title" tabindex="-1">今日数量关系闯关</h2>' +
      '<p class="result-text">共 ' + total + ' 题。' + detail + '做完后统一提交，再重练错题。</p>' +
      '<div class="action-row"><button class="button primary" type="button" data-action="start">开始闯关</button></div>';
    if (focus) game.querySelector('[data-action="start"]').focus();
    return;
  }
  const active = retryRound?.run ?? savedRound;
  const items = retryRound?.items ?? itemsFor(chapter);
  const submitted = today && !retryRound && daily.isSubmitted('quantity', active);
  const question = submitted || (today && active.completed) ? null : items[active.cursor];
  game.innerHTML = question ? exercise(active, items, question) : today ? dailyResult() : result(active, items);
  if (submitted) daily.showReward(game, 'quantity', day);
  if (focus) game.querySelector('#game-title').focus();
}

function exercise(active, items, question) {
  const selected = active.answers[active.cursor];
  const answered = Number.isInteger(selected);
  const stage = today ? '今日数量关系闯关' : quantityBank[chapter].title;
  const part = retryRound ? '错题重练' : stage;
  const buttons = question.choices.map((value, index) => {
    const status = today || !answered ? '' : index === question.correct ? ' correct' : index === selected ? ' incorrect' : '';
    return '<button class="choice' + status + '" type="button" data-choice="' + index + '"' +
      (today ? ' aria-pressed="' + (index === selected) + '"' : answered ? ' disabled' : '') +
      '><span class="letter">' + letters[index] +
      '</span><span class="formula">' + formatted(value) + '</span></button>';
  }).join('');
  const progress = items.map((q, i) => {
    const status = i < active.answers.length
      ? (today ? 'answered' : active.answers[i] === q.correct ? 'done' : 'miss')
      : i === active.cursor ? 'current' : '';
    return '<span class="' + status + '"></span>';
  }).join('');
  const picture = quantityFigures[question.figure];
  const timed = today && !retryRound;
  const final = active.cursor + 1 === items.length;
  return '<div class="card-head"><h2 id="game-title" tabindex="-1">' + esc(part) +
    '</h2><div class="progress">第 ' + (active.cursor + 1) + ' / ' + items.length + ' 题' +
    (today ? ' <span>已答 ' + active.answers.length + ' 题</span>' : '') +
    (timed ? ' <span class="elapsed">用时 <strong data-math-timer>' + daily.elapsed(active) + '</strong></span>' : '') + '</div></div>' +
    '<div class="track" aria-hidden="true">' + progress + '</div>' +
    '<p id="question" class="prompt">' + formatted(question.prompt) + '</p>' +
    (picture ? '<figure class="figure">' + picture + '</figure>' : '') +
    '<p class="direction">选择最符合题意的一项。</p>' +
    '<div class="choices" role="group" aria-labelledby="question">' + buttons + '</div>' +
    (today ? batchActions(active, items, answered, final) :
    answered ? '<div class="feedback' + (selected === question.correct ? '' : ' answer-missed') + '" id="feedback" tabindex="-1"><strong>' +
      (selected === question.correct ? '选对了' : '正确选项是 ' + letters[question.correct]) +
      '</strong><p class="relation">' + formatted(question.choices[question.correct]) + '</p><p>' + formatted(question.explanation) +
      '</p></div><div class="action-row"><button class="button primary" type="button" data-action="next">' +
      (final ? '看本轮结果' : '下一题') + '</button></div>' : '');
}

function batchActions(active, items, answered, final) {
  const action = final ? 'submit' : 'next';
  const label = final ? (retryRound ? '提交错题重练' : '提交本轮') : '下一题';
  const ready = final ? active.answers.length === items.length : answered;
  return '<div class="action-row">' +
    (active.cursor > 0 ? '<button class="button secondary" type="button" data-action="previous">上一题</button>' : '') +
    '<button class="button primary" type="button" data-action="' + action + '"' +
    (ready ? '' : ' disabled') + '>' + label + '</button></div>';
}

function dailyResult() {
  const total = itemsFor(chapter).length;
  const wrong = wrongItems();
  const review = retryRound?.run;
  const done = Boolean(review?.completed);
  const corrected = done ? wrong.filter((q, i) => review.answers[i] === q.correct).length : 0;
  const title = done ? '错题重练完成' : '本轮已提交';
  const score = '首轮答对 <b>' + (total - wrong.length) + ' / ' + total + '</b> 题。';
  const detail = done ? '已订正 <b>' + corrected + ' / ' + wrong.length + '</b> 题。' +
    (corrected < wrong.length ? ' 还有 ' + (wrong.length - corrected) + ' 题可以看解析。' : '') :
    wrong.length ? ' 有 <b>' + wrong.length + '</b> 道错题，集中重练一遍。' : ' 全部答对。';
  const reviewList = done ? '<ul class="review-list">' + wrong.map((q, i) => {
    const correct = review.answers[i] === q.correct;
    return '<li><details' + (correct ? '' : ' open') + '><summary>原第 ' + q.originalNumber + ' 题 · ' +
      (correct ? '已订正' : '仍需订正') + ' · ' + formatted(q.prompt) + '</summary>' +
      '<p>重练答案 <b>' + formatted(q.choices[review.answers[i]]) + '</b></p>' +
      '<p>正确答案 <b>' + formatted(q.choices[q.correct]) + '</b></p><p>' +
      formatted(q.explanation) + '</p></details></li>';
  }).join('') + '</ul>' : '';
  return '<h2 id="game-title" tabindex="-1">' + title + '</h2><p class="result-text">' + score + detail + '</p>' +
    (done ? '' : '<p class="result-text" data-math-reward role="status"></p>') +
    (daily.isStarted(savedRound) ? '<p class="elapsed result-time">本轮用时 <strong>' +
      daily.elapsed(savedRound) + '</strong></p>' : '') +
    '<div class="action-row">' +
    (wrong.length && !done ? '<button class="button primary" type="button" data-action="retry">重练错题</button>' : '') +
    '<a class="button secondary" href="../mental-math/">去做每日口算</a>' +
    '<a class="button secondary" href="../#home">回工作台首页</a></div>' + reviewList;
}

function result(active, items) {
  const wrong = items.filter((q, i) => active.answers[i] !== q.correct);
  return '<h2 id="game-title" tabindex="-1">' + (retryRound ? '错题重练完成' : '本关完成') +
    '</h2><p class="result-text">本轮答对 <b>' + (items.length - wrong.length) + ' / ' + items.length + '</b> 题。</p>' +
    '<div class="action-row">' +
    (wrong.length ? '<button class="button primary" type="button" data-action="retry">重练错题</button>' : '') +
    (retryRound ? '' : '<button class="button secondary" type="button" data-action="reset">重新练本关</button>') +
    (retryRound ? '<button class="button secondary" type="button" data-action="original">查看首轮</button>' : '') +
    '<a class="button secondary" href="../#home">回工作台首页</a></div>' +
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

if (!today) {
  chapterSelect.closest('label').hidden = false;
  chapterSelect.replaceChildren(...quantityBank.map((unit, index) => new Option(unit.title, index)));
}
chapterSelect.addEventListener('change', () => openChapter(Number(chapterSelect.value)));
game.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button || button.disabled) return;
  const active = retryRound?.run ?? savedRound;
  const items = retryRound?.items ?? itemsFor(chapter);
  if (button.hasAttribute('data-choice') && (today || active.cursor === active.answers.length)) {
    active.answers[active.cursor] = Number(button.dataset.choice);
    save();
    render();
    if (today) game.querySelector('[data-choice="' + button.dataset.choice + '"]')?.focus();
    else game.querySelector('#feedback')?.focus();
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
  if (action === 'submit' && active.answers.length === items.length) {
    if (retryRound) active.completed = true;
    else savedRound = daily.submit('quantity', day, {...savedRound, reviewCount: wrongItems().length});
  }
  if (action === 'previous') active.cursor--;
  if (action === 'next') active.cursor++;
  if (action === 'retry') {
    const wrong = today ? wrongItems() : items.filter((q, i) => active.answers[i] !== q.correct);
    retryRound = {items: wrong, run: empty()};
  }
  if (action === 'reset') savedRound = empty();
  if (action === 'original') retryRound = null;
  save();
  render(true);
});

document.querySelector('#nav-quiz').href = today ? '?mode=daily&day=' + day : './';
savedRound = loadRound(chapter);
if (today) {
  restoreReview();
  if (daily.isStarted(savedRound)) daily.pinDay(day);
  daily.timer(game, () => savedRound);
  window.addEventListener('storage', event => {
    if (daily.matches(event.key, 'quantity', day)) {
      savedRound = loadRound(chapter);
      restoreReview();
      render();
    }
  });
}
render();
