'use strict';

const daily = HongrenMathDaily;
const day = daily.exerciseDay('mental');
const dayNumber = daily.dayNumber(day);
const target = document.querySelector('#practice');
const empty = () => ({answers: [], cursor: 0});

const conversions = [
  ['0.6 米','厘米',60], ['2.5 升','毫升',2500],
  ['1.2 千克','克',1200], ['1.5 小时','分钟',90],
  ['0.4 平方米','平方分米',40], ['3500 毫升','升',3.5],
  ['2.4 千米','米',2400], ['750 克','千克',0.75],
  ['120 秒','分钟',2], ['300 平方分米','平方米',3],
  ['35 分米','米',3.5], ['0.8 吨','千克',800],
  ['6 平方分米','平方厘米',600], ['3.5 分钟','秒',210],
  ['1600 米','千米',1.6], ['0.65 升','毫升',650],
  ['0.7 千克','克',700], ['150 分钟','小时',2.5],
  ['250 平方厘米','平方分米',2.5], ['4.5 米','分米',45],
  ['0.3 升','立方分米',0.3], ['520 千克','吨',0.52],
  ['1.25 小时','分钟',75], ['0.25 平方米','平方厘米',2500],
  ['864 厘米','米',8.64], ['3 立方分米','升',3]
];
const simplest = [[1,2],[2,3],[3,4],[2,5],[3,5],[4,5],[1,6],[5,6],[2,7],[3,8],[5,8],[7,10]];

function generator(seed) {
  let state = seed >>> 0;
  return (min, max) => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return min + (state >>> 12) % (max - min + 1);
  };
}

function questionsFor(number) {
  const rand = generator(195713 + number * 307);
  const items = [];
  for (let i = 0; i < 2; i++) {
    const tenths = rand(12, 54) + i * 60;
    const hundredths = rand(12, 87);
    items.push({kind:'小数加法', expression:tenths / 10 + ' + ' + hundredths / 100, expected:(tenths * 10 + hundredths) / 100});
  }
  for (let i = 0; i < 2; i++) {
    const hundredths = (rand(3, 8) + i * 6) * 100 + rand(11, 89);
    const tenths = rand(11, 28);
    items.push({kind:'小数减法', expression:hundredths / 100 + ' − ' + tenths / 10, expected:(hundredths - tenths * 10) / 100});
  }
  const a = rand(2, 19);
  const b = rand(2, 5);
  items.push({kind:'小数乘法', expression:a / 10 + ' × ' + b, expected:a * b / 10});
  const tenths = rand(2, 18);
  const factor = [2,4,5][rand(0,2)];
  items.push({kind:'小数乘法', expression:tenths / 10 + ' × ' + factor / 10, expected:tenths * factor / 100});
  const quotientA = rand(5, 24);
  const divisorA = rand(2, 6);
  items.push({kind:'小数除法', expression:quotientA * divisorA / 10 + ' ÷ ' + divisorA, expected:quotientA / 10});
  const quotientB = rand(3, 15);
  const divisorB = [2,4,5,6][rand(0,3)];
  items.push({kind:'小数除法', expression:quotientB * divisorB / 100 + ' ÷ ' + divisorB / 10, expected:quotientB / 10});
  for (let i = 0; i < 2; i++) {
    const [n, d] = simplest[(number * 2 + i) % simplest.length];
    const factor = rand(2, 5);
    items.push({kind:'分数约分', fraction:[n * factor, d * factor], expected:[n,d]});
  }
  for (let i = 0; i < 2; i++) {
    const [from, unit, expected] = conversions[(number * 2 + i) % conversions.length];
    items.push({kind:'单位换算', expression:from, unit, expected});
  }
  return items;
}

function read() {
  const stored = daily.read('mental', day);
  if (stored.answers.length > items.length || !stored.answers.every(a =>
      typeof a?.text === 'string' && typeof a.correct === 'boolean') ||
      !Number.isInteger(stored.cursor) || stored.cursor < 0 || stored.cursor > stored.answers.length ||
      stored.answers.length - stored.cursor > 1) return empty();
  return stored;
}

const items = questionsFor(dayNumber);
let first = read();
let retry = null;
const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

function normalize(value) {
  return value.normalize('NFKC').trim().replace('。','.');
}

function save() {
  if (!retry) first = daily.save('mental', day, first);
}

function fraction(n, d) {
  return '<span class="frac" aria-label="' + d + '分之' + n + '"><span>' + n + '</span><span>' + d + '</span></span>';
}

function render(focus = false) {
  if (!daily.isStarted(first) && !daily.isSubmitted('mental', first)) {
    target.innerHTML = '<h2 id="practice-title" tabindex="-1">今日口算</h2><p class="score">共 12 题。点「开始」计时，提交本轮后停止。</p>' +
      '<div class="action-row"><button class="button primary" type="button" data-action="start">开始口算</button></div>';
    if (focus) target.querySelector('[data-action="start"]').focus();
    return;
  }
  const active = retry?.run ?? first;
  const set = retry?.items ?? items;
  const submitted = !retry && daily.isSubmitted('mental', active);
  const question = submitted ? null : set[active.cursor];
  target.innerHTML = question ? form(active, set, question) : summary(active, set);
  if (focus) (target.querySelector('input:not([disabled])') ?? target.querySelector('[data-action="next"],[data-action="submit"]') ??
    target.querySelector('#practice-title')).focus();
}

function form(active, set, question) {
  const mark = active.answers[active.cursor];
  const editor = question.fraction
    ? fraction(...question.fraction) + ' = <span class="frac edit"><span><input name="numerator" aria-label="分子" inputmode="numeric" autocomplete="off" maxlength="5"></span>' +
      '<span><input name="denominator" aria-label="分母" inputmode="numeric" autocomplete="off" maxlength="5"></span></span>'
    : esc(question.expression) + ' = <input name="value" aria-label="答案" inputmode="decimal" autocomplete="off" maxlength="12">' +
      (question.unit ? '<span>' + esc(question.unit) + '</span>' : '');
  const solved = question.fraction ? fraction(...question.fraction) + ' = ' + fraction(...question.expected) :
    esc(question.expression) + ' = ' + esc(question.expected) + (question.unit ? ' ' + esc(question.unit) : '');
  const final = active.cursor + 1 === set.length;
  return '<h2 id="practice-title" tabindex="-1">' + (retry ? '口算错题重练' : '今日口算') + '</h2><p class="progress"><span>' +
    esc(question.kind) + '</span><span>第 ' + (active.cursor + 1) + ' / ' + set.length +
    ' 题</span>' + (retry ? '' : '<span class="elapsed">用时 <strong data-math-timer>' + daily.elapsed(active) + '</strong></span>') +
    '</p><progress aria-label="本轮口算进度" value="' + active.answers.length + '" max="' + set.length + '"></progress>' +
    (mark ? '<p class="exercise">' + solved + '</p><p id="feedback" role="status" class="message' + (mark.correct ? '' : ' wrong') + '">' +
      (mark.correct ? '算对了。' : '你答的是 ' + esc(mark.text) + '。上面是正确结果。') +
      '</p><div class="action-row"><button class="button primary" type="button" data-action="' + (!retry && final ? 'submit' : 'next') + '">' +
      (final ? retry ? '看本轮结果' : '提交本轮' : '下一题') + '</button></div>' :
      '<form id="answer-form" novalidate><p class="help">' + (question.fraction ? '把分数约成最简分数。' : '口算后填写答案。') +
      '</p><div class="exercise">' + editor + '</div><p id="error" role="alert" class="error" hidden></p>' +
      '<div class="action-row"><button class="button primary" type="submit">' + (retry ? '提交答案' : '确认本题') + '</button></div></form>');
}

function summary(active, set) {
  const wrong = set.filter((_, i) => !active.answers[i].correct);
  return '<h2 id="practice-title" tabindex="-1">' + (retry ? '口算错题重练完成' : '今日口算已完成') +
    '</h2><p class="score">本轮答对 <b>' + (set.length - wrong.length) + ' / ' + set.length + '</b> 题。</p>' +
    (!retry && daily.isStarted(active) ? '<p class="elapsed score">本轮用时 <strong>' + daily.elapsed(active) + '</strong></p>' : '') +
    (wrong.length ? '<ul class="wrong-list">' + set.map((q, i) => active.answers[i].correct ? '' :
      '<li>' + (q.fraction ? fraction(...q.fraction) : esc(q.expression)) + '。你答的是 ' + esc(active.answers[i].text) +
      '，正确答案 ' + (q.fraction ? fraction(...q.expected) : esc(q.expected) + (q.unit ? ' ' + esc(q.unit) : '')) + '。</li>').join('') +
      '</ul>' : '') +
    '<div class="action-row">' +
    (wrong.length ? '<button class="button primary" type="button" data-action="retry">重练错题</button>' : '') +
    (retry ? '<button class="button secondary" type="button" data-action="first">查看首轮</button>' : '') +
    '<a class="button secondary" href="../quantity-relations/?mode=daily">去做今日数量关系题</a><a class="button secondary" href="../#home">回工作台首页</a></div>';
}

function response(form, question) {
  if (question.fraction) {
    const n = normalize(form.elements.numerator.value);
    const d = normalize(form.elements.denominator.value);
    if (!/^\d+$/.test(n) || !/^\d+$/.test(d) || Number(d) === 0) return null;
    return {text:n + '/' + d, correct:Number(n) === question.expected[0] && Number(d) === question.expected[1]};
  }
  const text = normalize(form.elements.value.value);
  if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(text)) return null;
  return {text, correct:Number(text) === question.expected};
}

target.addEventListener('submit', event => {
  if (event.target.id !== 'answer-form') return;
  event.preventDefault();
  const active = retry?.run ?? first;
  if (active.answers.length !== active.cursor) return;
  const question = (retry?.items ?? items)[active.cursor];
  const answer = response(event.target, question);
  if (!answer) {
    const error = target.querySelector('#error');
    error.textContent = question.fraction ? '请填整数分子和分母，分母要大于 0。' : '请填写一个数，小数用小数点。';
    error.hidden = false;
    return;
  }
  active.answers.push(answer);
  save();
  render(true);
});

target.addEventListener('click', event => {
  const action = event.target.closest('[data-action]')?.dataset.action;
  if (!action) return;
  const active = retry?.run ?? first;
  const set = retry?.items ?? items;
  if (action === 'start') {
    first = daily.begin('mental', day, first);
    daily.pinDay(day);
  }
  if (action === 'submit') first = daily.submit('mental', day, first);
  if (action === 'next') active.cursor++;
  if (action === 'retry') retry = {items:set.filter((_, i) => !active.answers[i].correct), run:empty()};
  if (action === 'first') retry = null;
  save();
  render(true);
});
if (daily.isStarted(first)) daily.pinDay(day);
daily.timer(target, () => first);
window.addEventListener('storage', event => {
  if (daily.matches(event.key, 'mental', day) && !retry) {
    first = read();
    render();
  }
});
render();
