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

function legacyQuestionsFor(number) {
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

function reduction(n, d, factor) {
  const numerator = n * factor;
  const denominator = d * factor;
  const multiple = n === 1 ? denominator + ' = ' + numerator + ' × ' + d + '，' : '';
  return {kind:'观察约分', fraction:[numerator, denominator], expected:[n, d],
    help:'先看分母是不是分子的整数倍，再用最大公因数一次约到最简。',
    explanation:multiple + '分子、分母同时除以 ' + factor + '。'};
}

function questionsFor(number) {
  const rand = generator(734521 + number * 503);
  const divisors = [[24, 36, 42, 75], [230, 240, 280, 360], [1250, 1350, 2250, 2450]];
  const division = divisors.map(choices => {
    const divisor = choices[rand(0, choices.length - 1)];
    const expected = rand(21, 49);
    const dividend = divisor * expected;
    const scale = divisor % 10 === 0 ? 10 : 100;
    return {kind:'小数除法', expression:dividend / 100 + ' ÷ ' + divisor / 100, expected,
      help:'这题能除尽。先把被除数和除数同时扩大相同的倍数，使除数变成整数。',
      explanation:'被除数和除数同时乘 ' + scale + '，变成 ' + dividend / (100 / scale) + ' ÷ ' + divisor / (100 / scale) + '。'};
  });
  const multiplication = [[3, 9], [12, 19], [21, 38]].map(([min, max]) => {
    const tens = rand(min, max);
    const cents = rand(1, 6) * 100 + rand(11, 89);
    return {kind:'整十数乘小数', expression:tens * 10 + ' × ' + cents / 100, expected:tens * cents / 10,
      help:'先看整十数里有几个十，把小数乘 10，再乘十的个数。',
      explanation:'把 ' + tens * 10 + ' 拆成 ' + tens + ' × 10，先算 ' + cents / 100 + ' × 10，再乘 ' + tens + '。'};
  });
  const multiples = [[17, 3], [16, 4], [23, 3], [24, 5], [27, 4], [32, 3], [35, 4], [45, 5]];
  const observation = [0, 1].map(index => {
    const [factor, denominator] = multiples[(number * 2 + index) % multiples.length];
    return reduction(1, denominator, factor);
  });
  const fractions = [[2, 3, 300], [3, 4, 200], [4, 7, 300], [5, 6, 200], [5, 8, 100], [7, 9, 100]];
  const factors = [[4, 9, 200], [3, 5, 400], [2, 7, 300], [5, 8, 200], [4, 7, 400], [3, 7, 200]];
  const [a, b, factor] = factors[number % factors.length];
  return [...division, ...multiplication, ...observation, reduction(...fractions[number % fractions.length]),
    {kind:'最大公因数', expression:a * factor + ' 和 ' + b * factor, relation:' → ', expected:factor,
      help:'求这两个数的最大公因数。先看能同时除以哪个整百数，再看除完后还能不能一起约。',
      explanation:'两数同时除以 ' + factor + ' 后得到 ' + a + ' 和 ' + b + '，它们只有公因数 1。'}];
}

const bank = questionsFor(dayNumber);

function easyDivisionFor(number) {
  const rand = generator(419317 + number * 271);
  return [[2, 4, 5], [20, 40, 50], [4, 40]].map(choices => {
    const divisor = choices[rand(0, choices.length - 1)];
    const tenths = rand(2, 9);
    const expected = tenths / 10;
    const dividend = divisor * tenths / 10;
    return {kind:'小数除法', expression:dividend + ' ÷ ' + divisor, expected,
      help:divisor >= 10 ? '先除以整十数前面的数字，再除以 10。' : '用乘法口诀找商，留意小数点的位置。',
      explanation:divisor + ' × ' + expected + ' = ' + dividend + '，所以商是 ' + expected + '。'};
  });
}
const easierDivision = easyDivisionFor(dayNumber);

function easyMultiplicationFor(number) {
  const rand = generator(539137 + number * 283);
  const groups = [
    [[20, 0.7], [30, 0.6], [40, 0.3], [50, 0.8], [60, 0.4], [80, 0.5]],
    [[40, 0.8], [50, 0.6], [60, 0.7], [70, 0.4], [80, 0.9], [90, 0.3]],
    [[100, 2.85], [200, 0.24], [300, 0.21], [400, 0.12], [100, 3.46], [200, 0.45]]
  ];
  return groups.map(choices => {
    const [factor, decimal] = choices[rand(0, choices.length - 1)];
    const unit = factor % 100 === 0 ? 100 : 10;
    const scaled = Math.round(decimal * unit);
    const multiplier = factor / unit;
    return {kind:'整十数乘小数', expression:factor + ' × ' + decimal, expected:scaled * multiplier,
      help:multiplier === 1 ? '乘 100，把小数点向右移两位。' : '先把小数乘 ' + unit + '，再乘 ' + multiplier + '。',
      explanation:decimal + ' × ' + unit + ' = ' + scaled + '，' + scaled + ' × ' + multiplier + ' = ' + scaled * multiplier + '。'};
  });
}
const easierMultiplication = easyMultiplicationFor(dayNumber);
function conversionQuestions(number) {
  const groups = [
    [['2.4 平方米','平方分米',240],['3.5 平方米','平方分米',350],['0.7 平方米','平方分米',70],['1.25 平方米','平方分米',125]],
    [['450 平方分米','平方米',4.5],['320 平方厘米','平方分米',3.2],['65 平方厘米','平方分米',0.65],['280 平方分米','平方米',2.8]],
    [['0.3 平方米','平方厘米',3000],['2600 平方厘米','平方米',0.26],['1.25 平方米','平方厘米',12500],['7200 平方厘米','平方米',0.72]],
    [['0.6 公顷','平方米',6000],['3500 平方米','公顷',0.35],['2.4 平方千米','公顷',240],['750 公顷','平方千米',7.5]],
    conversions.filter(([expression, unit]) => !/平方/.test(expression + unit))
  ];
  const hints = [
    '1 平方米 = 100 平方分米。', '相邻的常用面积单位之间，进率是 100。',
    '1 平方米 = 10 000 平方厘米。', '1 公顷 = 10 000 平方米，1 平方千米 = 100 公顷。',
    '先判断是大单位换小单位，还是小单位换大单位，再选择乘或除。'
  ];
  return groups.map((group,index) => {
    const [expression, unit, expected] = group[(number + index * 7) % group.length];
    return {kind:index < 4 ? '面积单位换算' : '单位换算', expression, unit, expected, help:hints[index]};
  });
}
const units = conversionQuestions(dayNumber);
const addends = [[2.4,3.6,6],[4.8,1.2,6],[5.7,2.3,8],[6.4,1.6,8]];
const differences = [[5,2.4,2.6],[8,3.5,4.5],[6.7,1.7,5],[9.3,2.3,7]];
const [addLeft, addRight, sum] = addends[dayNumber % addends.length];
const [subLeft, subRight, difference] = differences[dayNumber % differences.length];
const coreCoverage = {
  2: {kind:'小数加法', expression:addLeft + ' + ' + addRight, expected:sum},
  5: {kind:'小数减法', expression:subLeft + ' − ' + subRight, expected:difference}
};
const semesterBank = semesterMentalQuestions(dayNumber);
const currentBank = currentSemesterMentalQuestions(dayNumber);
const legacyBank = legacyQuestionsFor(dayNumber);
const kinds = Array.from({length: 6}, (_, i) => [i * 2, i * 2 + 1]);

function makePlan(answered) {
  // A running 12-question round keeps the questions the student already answered.
  const selected = new Set(Array.from({length: answered}, (_, i) => i));
  for (const [a, b] of kinds) if (!selected.has(a) && !selected.has(b)) selected.add(a);
  const decimalExtras = Array.from({length: 4}, (_, i) => kinds[(dayNumber + i) % 4][1]);
  for (const index of [...kinds.slice(4).map(pair => pair[1]), ...decimalExtras]) {
    if (selected.size === daily.tasks.mental.count) break;
    selected.add(index);
  }
  return [...selected].sort((a, b) => a - b);
}

function itemList(run) {
  if (run.bankVersion === daily.challengeVersion) return HongrenDailyChallenges.calcSets[daily.challengeIndex(day)];
  if (run.bankVersion === daily.currentMentalBank) return currentBank;
  if (run.bankVersion === daily.previousMentalBank) return semesterBank.slice(0, daily.count('mental', run));
  if (run.bankVersion === daily.mentalBankVersion) {
    const core = bank.map((question, index) => {
      if (index >= run.coreCoverageFrom && coreCoverage[index]) return coreCoverage[index];
      if (index >= run.easyDivisionFrom && easierDivision[index]) return easierDivision[index];
      if (index >= run.easyMultiplicationFrom && easierMultiplication[index - 3]) return easierMultiplication[index - 3];
      return question;
    });
    return run.unitConversions ? [...core, ...units] : core;
  }
  return run.questionIndexes ? run.questionIndexes.map(index => legacyBank[index]) : legacyBank;
}

function validAnswers(answers) {
  return Array.isArray(answers) && answers.every(answer =>
    typeof answer?.text === 'string' && typeof answer.correct === 'boolean');
}

function read() {
  const stored = daily.read('mental', day);
  const total = daily.count('mental', stored);
  const indexes = stored.questionIndexes;
  const fresh = {...empty(), bankVersion:daily.challengeDay(day) ? daily.challengeVersion : daily.currentMentalBank, unitConversions:true};
  if (!daily.isStarted(stored) && !stored.answers.length) return fresh;
  const validPlan = Array.isArray(indexes) && indexes.length === total &&
    new Set(indexes).size === total && indexes.every(index => Number.isInteger(index) && legacyBank[index]);
  if (!validAnswers(stored.answers) || stored.answers.length > total ||
      !Number.isInteger(stored.cursor) || stored.cursor < 0 || stored.cursor > stored.answers.length ||
      (indexes && !validPlan)) return fresh;
  let run = !stored.bankVersion && !indexes && total < legacyBank.length
    ? {...stored, questionIndexes: makePlan(stored.answers.length)} : stored;
  // Keep the original wording and answer key for questions already answered.
  if (run.bankVersion === daily.mentalBankVersion && !Number.isInteger(run.easyDivisionFrom) &&
      !daily.isSubmitted('mental', run)) {
    run = {...run, easyDivisionFrom:run.answers.length};
  }
  if (run.bankVersion === daily.mentalBankVersion && !Number.isInteger(run.easyMultiplicationFrom) &&
      !daily.isSubmitted('mental', run)) {
    run = {...run, easyMultiplicationFrom:run.answers.length};
  }
  if (run.bankVersion === daily.mentalBankVersion && !run.unitConversions && !daily.isSubmitted('mental', run)) {
    return {...run, unitConversions:true, coreCoverageFrom:run.answers.length};
  }
  if (run.answers.length === total && !daily.isSubmitted('mental', run)) return {...run, cursor: total};
  return run;
}

let first = read();
let retry = null;
const esc = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));

function normalize(value) {
  return value.normalize('NFKC').trim().replace('。','.');
}

function wrongItems() {
  return itemList(first).flatMap((question, index) =>
    first.answers[index]?.correct === false ? [{...question, originalNumber: index + 1}] : []);
}

function restoreReview() {
  const review = first.review;
  const items = review && daily.isSubmitted('mental', first) ? wrongItems() : [];
  retry = items.length && validAnswers(review.answers) && review.answers.length <= items.length &&
    Number.isInteger(review.cursor) && review.cursor >= 0 && review.cursor < items.length &&
    review.cursor <= review.answers.length && (!review.completed || review.answers.length === items.length)
    ? {items, run: review} : null;
}

function save() {
  if (retry) {
    first = daily.saveReview('mental', day, first, retry.run);
    restoreReview();
  } else first = daily.save('mental', day, first);
}

function fraction(n, d) {
  return '<span class="frac" aria-label="' + d + '分之' + n + '"><span>' + n + '</span><span>' + d + '</span></span>';
}

function questionText(question) {
  return esc(question.expression ?? '') + (question.fraction ? fraction(...question.fraction) : '') + esc(question.suffix ?? '');
}

function answerPad(hasFraction) {
  const number = value => `<button type="button" data-key="${value}">${value}</button>`;
  return '<div class="answer-pad" role="group" aria-label="答题数字键盘">' +
    [7, 8, 9].map(number).join('') +
    '<button type="button" class="pad-tool" data-key="delete">删除</button>' +
    [4, 5, 6].map(number).join('') +
    '<button type="button" class="pad-tool" data-key="clear" aria-label="清空当前输入框">清空</button>' +
    [1, 2, 3].map(number).join('') +
    (hasFraction
      ? '<button type="button" class="pad-symbol" data-key="/" aria-label="分数线，切换到分母">/</button>'
      : '<button type="button" class="pad-symbol" data-key="." aria-label="小数点">.</button>') +
    number(0) + '</div>';
}

function switchButton() {
  return daily.canSwitch('mental', day, first) && !retry
    ? '<button class="button secondary" type="button" data-action="switch-challenge">做新版计算题</button>' : '';
}

function render(focus = false) {
  if (!daily.isStarted(first) && !daily.isSubmitted('mental', first)) {
    target.innerHTML = '<h2 id="practice-title" tabindex="-1">今日口算</h2><p class="score">共 ' +
      itemList(first).length + ' 题。点「开始」计时，做完后统一提交。</p>' +
      '<div class="action-row"><button class="button primary" type="button" data-action="start">开始口算</button></div>';
    if (focus) target.querySelector('[data-action="start"]').focus();
    return;
  }
  const active = retry?.run ?? first;
  const set = retry?.items ?? itemList(first);
  if (!retry && !daily.isSubmitted('mental', first) && active.cursor === set.length) {
    target.innerHTML = '<h2 id="practice-title" tabindex="-1">还有一步，提交口算</h2><p class="score">' +
      set.length + ' 道题的答案都已记录。</p><p id="error" class="error" role="alert" hidden></p>' +
      '<div class="action-row"><button class="button secondary" type="button" data-action="check-last">检查最后一题</button>' +
      '<button class="button primary" type="button" data-action="submit-round">提交本轮</button>' + switchButton() + '</div>';
    if (focus) target.querySelector('[data-action="submit-round"]').focus();
    return;
  }
  const question = active.completed || (!retry && daily.isSubmitted('mental', active)) ? null : set[active.cursor];
  target.innerHTML = question ? form(active, set, question) : summary();
  if (!question && !retry) daily.showReward(target, 'mental', day);
  if (focus) (target.querySelector('input') ?? target.querySelector('#practice-title')).focus();
}

function form(active, set, question) {
  const answer = active.answers[active.cursor]?.text ?? '';
  const [n = '', d = ''] = answer.split('/');
  const hasFractionAnswer = Array.isArray(question.expected);
  const editor = hasFractionAnswer
    ? questionText(question) + (question.relation ?? ' = ') + '<span class="frac edit"><span><input name="numerator" aria-label="分子" placeholder="分子" inputmode="none" autocomplete="off" maxlength="5" data-current value="' + esc(n) +
      '"></span><span><input name="denominator" aria-label="分母" placeholder="分母" inputmode="none" autocomplete="off" maxlength="5" value="' + esc(d) + '"></span></span>'
    : questionText(question) + (question.relation ?? ' = ') + '<input name="value" aria-label="答案" inputmode="none" autocomplete="off" maxlength="12" data-current value="' + esc(answer) + '">' +
      (question.unit ? '<span>' + esc(question.unit) + '</span>' : '');
  const final = active.cursor + 1 === set.length;
  const label = final ? (retry ? '提交错题重练' : '提交本轮') : '下一题';
  return '<h2 id="practice-title" tabindex="-1">' + (retry ? '口算错题重练' : '今日口算') + '</h2><p class="progress"><span>' +
    esc(question.kind) + '</span><span>第 ' + (active.cursor + 1) + ' / ' + set.length +
    ' 题</span>' + (retry ? '' : '<span class="elapsed">用时 <strong data-math-timer>' + daily.elapsed(active) + '</strong></span>') +
    '</p><progress aria-label="本轮口算进度" value="' + active.answers.length + '" max="' + set.length + '"></progress>' +
    '<form id="answer-form" novalidate><p class="help">' + (question.help ?? (hasFractionAnswer ? '写成最简分数。' : '口算后填写答案。')) +
    (hasFractionAnswer ? ' 按「/」跳到分母。' : '') +
    '</p><div class="exercise">' + editor + '</div><p id="error" role="alert" class="error" hidden></p>' +
    answerPad(hasFractionAnswer) + '<div class="action-row">' +
    (active.cursor > 0 ? '<button class="button secondary" type="button" data-action="previous">上一题</button>' : '') +
    '<button class="button primary" type="submit">' + label + '</button>' + switchButton() + '</div></form>';
}

function summary() {
  const wrong = wrongItems();
  const review = retry?.run;
  const done = Boolean(review?.completed);
  const title = done ? '口算错题重练完成' : '本轮已提交';
  const total = itemList(first).length;
  const score = '首轮答对 <b>' + (total - wrong.length) + ' / ' + total + '</b> 题。';
  const detail = done ? ' 已订正 <b>' + review.answers.filter(answer => answer.correct).length + ' / ' + wrong.length + '</b> 题。' :
    wrong.length ? ' 有 <b>' + wrong.length + '</b> 道错题，集中重练一遍。' : ' 全部答对。';
  const reviewList = done ? '<ul class="wrong-list">' + wrong.map((question, index) => {
    const answer = review.answers[index];
    const correct = Array.isArray(question.expected) ? fraction(...question.expected) : esc(question.expected);
    return '<li><strong>原第 ' + question.originalNumber + ' 题 · ' + (answer.correct ? '已订正' : '仍需订正') + '</strong><br>' +
      questionText(question) + (question.relation ?? ' = ') + '<b>' + correct + (question.unit ? ' ' + esc(question.unit) : '') + '</b>。' +
      (question.explanation ? ' ' + esc(question.explanation) : '') + ' 重练填写：' + esc(answer.text) + '。</li>';
  }).join('') + '</ul>' : '';
  return '<h2 id="practice-title" tabindex="-1">' + title + '</h2><p class="score">' + score + detail + '</p>' +
    '<p class="score" data-math-reward role="status"></p>' +
    (daily.isStarted(first) ? '<p class="elapsed score">本轮用时 <strong>' + daily.elapsed(first) + '</strong></p>' : '') +
    '<div class="action-row">' +
    (day === daily.dayKey() && first.bankVersion === daily.mentalBankVersion && !first.unitConversions
      ? '<button class="button primary" type="button" data-action="add-units">补做 5 道单位换算</button>' : '') +
    switchButton() + (wrong.length && !done ? '<button class="button primary" type="button" data-action="retry">重练错题</button>' : '') +
    '<a class="button secondary" href="../quantity-relations/?mode=daily">去做今日数量关系题</a><a class="button secondary" href="../#home">回工作台首页</a></div>' +
    reviewList;
}

function response(form, question) {
  if (Array.isArray(question.expected)) {
    const n = normalize(form.elements.numerator.value);
    const d = normalize(form.elements.denominator.value);
    if (!/^\d+$/.test(n) || !/^\d+$/.test(d) || Number(d) === 0) return null;
    return {text:n + '/' + d, correct:Number(n) === question.expected[0] && Number(d) === question.expected[1]};
  }
  const value = normalize(form.elements.value.value);
  const text = question.unit === '%' ? value.replace(/%$/, '') : value;
  if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(text)) return null;
  return {text, correct:Number(text) === question.expected};
}

function enterKey(form, key) {
  if (key === '/') {
    form.elements.denominator.focus({preventScroll: true});
    return;
  }
  const field = form.querySelector('[data-current]');
  const start = field.selectionStart;
  const end = field.selectionEnd;
  if (key === 'clear') field.value = '';
  else if (key === 'delete') field.setRangeText('', start === end ? Math.max(0, start - 1) : start, end, 'end');
  else if (field.value.length - (end - start) < field.maxLength) field.setRangeText(key, start, end, 'end');
}

function submitRound() {
  first = daily.submit('mental', day, {...first, reviewCount: wrongItems().length});
  render(true);
  if (!daily.isSubmitted('mental', first)) {
    const error = target.querySelector('#error');
    error.textContent = '提交暂未完成，请再点一次「提交本轮」。';
    error.hidden = false;
  }
}

target.addEventListener('focusin', event => {
  const field = event.target;
  if (!field.matches('.exercise input')) return;
  field.form.querySelector('[data-current]').removeAttribute('data-current');
  field.setAttribute('data-current', '');
});

target.addEventListener('mousedown', event => {
  if (event.target.closest('[data-key]')) event.preventDefault();
});

target.addEventListener('keydown', event => {
  if (event.key === '/' && event.target.matches('.frac.edit input')) {
    event.preventDefault();
    enterKey(event.target.form, '/');
  }
});

target.addEventListener('submit', event => {
  if (event.target.id !== 'answer-form') return;
  event.preventDefault();
  const active = retry?.run ?? first;
  const set = retry?.items ?? itemList(first);
  const question = set[active.cursor];
  const answer = response(event.target, question);
  if (!answer) {
    const error = target.querySelector('#error');
    error.textContent = Array.isArray(question.expected) ? '请填整数分子和分母，分母要大于 0。' : '请填写一个数，小数用小数点。';
    error.hidden = false;
    return;
  }
  active.answers[active.cursor] = answer;
  if (active.cursor + 1 < set.length) active.cursor++;
  else if (retry) active.completed = true;
  else {
    first.cursor = set.length;
    save();
    submitRound();
    return;
  }
  save();
  render(true);
});

target.addEventListener('click', event => {
  const button = event.target.closest('button');
  const key = button?.dataset.key;
  if (key) {
    enterKey(button.form, key);
    return;
  }
  const action = button?.dataset.action;
  if (!action) return;
  if (action === 'submit-round') {
    submitRound();
    return;
  }
  if (action === 'check-last') first.cursor = itemList(first).length - 1;
  if (action === 'start') {
    first = daily.begin('mental', day, first);
    daily.pinDay(day);
  }
  if (action === 'switch-challenge') {
    first = daily.startMentalChallenge(day);
    daily.pinDay(day);
    retry = null;
  }
  if (action === 'add-units') {
    first = daily.extendMentalUnits(day);
    retry = null;
  }
  if (action === 'previous') {
    const active = retry?.run ?? first;
    const set = retry?.items ?? itemList(first);
    const answer = response(button.form, set[active.cursor]);
    if (answer) active.answers[active.cursor] = answer;
    active.cursor--;
  }
  if (action === 'retry') retry = {items:wrongItems(), run:empty()};
  save();
  render(true);
});

if (daily.isStarted(first)) {
  daily.pinDay(day);
  if (!daily.isSubmitted('mental', first)) save();
}
restoreReview();
daily.timer(target, () => first);
window.addEventListener('storage', event => {
  if (daily.matches(event.key, 'mental', day)) {
    first = read();
    restoreReview();
    render();
  }
});
render();
