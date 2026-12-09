'use strict';

const root = document.querySelector('#paper');
const prefix = 'hongren.percent-papers.v1.';
const query = new URLSearchParams(location.search);
const letters = 'ABCD';
const empty = () => ({answers: {}, submitted: false});
let paperId = query.get('paper') === 'B' ? 'B' : 'A';
let part = Math.max(0, Math.min(percentPapers[paperId].sections.length - 1, Number(query.get('part')) || 0));
if (!Number.isInteger(part)) part = 0;
let round = read();
let confirmSubmit = false;

function read() {
  try {
    const stored = JSON.parse(localStorage.getItem(prefix + paperId));
    if (stored?.answers && typeof stored.answers === 'object' && !Array.isArray(stored.answers)) return stored;
  } catch {
    // The worksheet remains usable when storage is unavailable.
  }
  return empty();
}

function save() {
  try {
    localStorage.setItem(prefix + paperId, JSON.stringify(round));
  } catch {
    root.querySelector('#save-note').hidden = false;
  }
}

function esc(value) {
  return String(value).replace(/[&<>"']/g, character =>
    ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
}

function typeset(text, blank = () => '___') {
  return esc(text).replaceAll('〔','<u>').replaceAll('〕','</u>')
    .replaceAll('〖','<span class="wave">').replaceAll('〗','</span>')
    .replace(/\[\[([^|]+)\|([^\]]+)\]\]/g, (_, n, d) => {
      const label = n === '___' ? '' : ' aria-label="' + d + '分之' + n + '"';
      return '<span class="frac"' + label + '><span>' + n + '</span><span>' + d + '</span></span>';
    })
    .replaceAll('___', blank)
    .replaceAll('\n','<br>');
}

function currentPaper() {
  return percentPapers[paperId];
}

function id(sectionIndex, itemIndex, answerIndex) {
  return sectionIndex + '-' + itemIndex + '-' + answerIndex;
}

function fieldValue(key) {
  const value = round.answers[key];
  return typeof value === 'string' ? value : '';
}

function normal(value) {
  return value.normalize('NFKC').trim().replace(/[^\S\n]|[、，,。]/g, '').toLowerCase();
}

function numberValue(value) {
  if (/^\d+(?:\.\d+)?$|^\.\d+$/.test(value)) return Number(value);
  if (/^\d+\/\d+$/.test(value)) {
    const [n, d] = value.split('/').map(Number);
    return d > 0 ? n / d : NaN;
  }
  return NaN;
}

function isCorrect(value, keys, unit) {
  const submitted = normal(value);
  const actual = unit && submitted.endsWith(normal(unit))
    ? submitted.slice(0, -normal(unit).length)
    : submitted;
  return [].concat(keys).some(key => {
    const answer = normal(key);
    if (actual === answer) return true;
    const suffix = answer.endsWith('%') ? '%' : '';
    if (suffix && !actual.endsWith(suffix)) return false;
    const given = suffix ? actual.slice(0, -1) : actual;
    const expected = suffix ? answer.slice(0, -1) : answer;
    if (expected.includes('/') && !given.includes('/')) return false;
    return Math.abs(numberValue(given) - numberValue(expected)) < 1e-10;
  });
}

function regions(key) {
  return fieldValue(key).split(',').filter(Boolean);
}

function isFilled(key, manual) {
  return Boolean(fieldValue(key).trim() || (manual && fieldValue(key + '-work').trim()));
}

function entries(item, sectionIndex, itemIndex) {
  return item.keys.map((answer, answerIndex) => {
    const key = id(sectionIndex, itemIndex, answerIndex);
    const filled = isFilled(key, answer === null);
    const correct = answer !== null && filled &&
      (item.paint ? regions(key).length === Number(answer) : isCorrect(fieldValue(key), answer, item.unit));
    return {answer, filled, correct};
  });
}

function statistics() {
  const all = currentPaper().sections.flatMap((section, s) =>
    section.questions.flatMap((item, q) => entries(item, s, q)));
  return {
    total: all.length,
    filled: all.filter(entry => entry.filled).length,
    gradeable: all.filter(entry => entry.answer !== null).length,
    correct: all.filter(entry => entry.correct).length,
    open: all.filter(entry => entry.answer === null).length
  };
}

function table(item, blank) {
  if (!item.table) return '';
  const [head, ...rows] = item.table;
  return '<div class="table-scroll"><table>' +
    (item.caption ? '<caption>' + esc(item.caption) + '</caption>' : '') +
    '<thead><tr>' + head.map(cell => '<th scope="col">' + typeset(cell, blank) + '</th>').join('') + '</tr></thead><tbody>' +
    rows.map(row => '<tr>' + row.map(cell => '<td>' + typeset(cell, blank) + '</td>').join('') + '</tr>').join('') +
    '</tbody></table></div>';
}

function art(item) {
  const figure = item.figure;
  return figure ? '<img class="figure-' + esc(figure.src) + '" src="figures/' + esc(figure.src) + '.webp" alt="' +
    esc(figure.alt) + '" loading="lazy" decoding="async">' : '';
}

function input(key, label, expected) {
  const width = expected && String([].concat(expected)[0]).length > 6 ? ' wide' : '';
  return '<input class="blank' + width + '" type="text" maxlength="90" autocomplete="off" aria-label="' + esc(label) +
    '" data-answer="' + key + '" value="' + esc(fieldValue(key)) + '"' + (round.submitted ? ' readonly' : '') + '>';
}

function choices(item, key, label) {
  return '<div class="paper-choices" role="radiogroup" aria-label="' + esc(label) + '">' +
    item.choices.map((option, index) => {
      const letter = letters[index];
      return '<label><input type="radio" name="' + key + '" data-answer="' + key + '" value="' + letter + '"' +
        (fieldValue(key) === letter ? ' checked' : '') + (round.submitted ? ' disabled' : '') + '><span>' +
        letter + (option ? '. ' + typeset(option) : '') + '</span></label>';
    }).join('') + '</div>';
}

function point(radius, index, count) {
  const angle = 2 * Math.PI * (index - (count === 6 ? .5 : 0)) / count - Math.PI / 2;
  return [60 + radius * Math.cos(angle), 60 + radius * Math.sin(angle)].map(n => n.toFixed(3)).join(' ');
}

function paintFigure(figure, key) {
  const chosen = regions(key);
  const paths = Array.from({length: figure.count}, (_, index) => {
    const column = index % 4;
    const row = Math.floor(index / 4);
    const shape = figure.shape === 'grid'
      ? 'M' + (8 + 26 * column) + ' ' + (8 + 26 * row) + 'h26v26h-26Z'
      : 'M60 60L' + point(52, index, figure.count) +
        (figure.shape === 'circle' ? 'A52 52 0 0 1 ' : 'L') + point(52, index + 1, figure.count) + 'Z';
    const selected = chosen.includes(String(index));
    return '<path d="' + shape + '" role="button" aria-label="' + figure.label + '第 ' + (index + 1) +
      ' 部分" aria-pressed="' + selected + '" data-region="' + index + '" data-paint="' + key + '"' +
      (round.submitted ? ' aria-disabled="true"' : ' tabindex="0"') + '/>';
  });
  return '<figure><svg viewBox="0 0 120 120" role="group" aria-label="' + figure.label + '，涂 ' + figure.percent +
    '">' + paths.join('') + '</svg><figcaption>' + figure.percent + '</figcaption></figure>';
}

function feedback(item, sectionIndex, itemIndex) {
  if (!round.submitted) return '';
  const graded = entries(item, sectionIndex, itemIndex);
  const missed = graded.some(row => row.answer !== null && !row.correct);
  const modelAnswers = graded.filter(row => row.answer !== null)
    .map(row => esc([].concat(row.answer)[0] + (item.unit ?? '')));
  const title = graded.every(row => row.answer === null) ? '对照参考解法' :
    missed ? '核对这题' : '答对了';
  return '<div class="result"' + (missed ? ' data-missed' : '') + '><strong>' + title + '</strong>' +
    (modelAnswers.length && !item.paint ? '<p>参考答案　' + modelAnswers.join('、') + '</p>' : '') +
    (item.solution ? '<p>' + typeset(item.solution) + '</p>' : '') + '</div>';
}

function question(item, itemIndex) {
  let blankIndex = 0;
  const key = id(part, itemIndex, 0);
  const label = '第 ' + (item.n || itemIndex + 1) + ' 题';
  const blank = () => {
    const idx = blankIndex++;
    return input(id(part, itemIndex, idx), label + '第 ' + (idx + 1) + ' 空', item.keys[idx]);
  };
  const prompt = '<p class="prompt">' + (item.n ? '<strong>' + esc(item.n) + (item.n.includes('（') ? '　' : '. ') + '</strong>' : '') +
    typeset(item.text, blank) + '</p>';
  const image = art(item);
  const grid = table(item, blank);
  const after = item.after ? '<p>' + typeset(item.after, blank) + '</p>' : '';
  const expressions = item.expressions ? '<div class="expressions">' + item.expressions.map(expression =>
    '<span>' + typeset(expression, blank) + '</span>').join('') + '</div>' : '';
  const paint = item.paint ? '<div class="color-figures">' + item.paint.map((figure, idx) =>
    paintFigure(figure, id(part, itemIndex, idx))).join('') + '</div>' : '';
  const reply = item.choices ? choices(item, key, label) :
    item.work && item.keys[0] !== null ? '<p class="result-input">结果　' +
      input(key, label + '结果', item.keys[0]) + ' ' + esc(item.unit ?? '') + '</p>' : '';
  const scratch = item.work ? '<label class="working">' + (item.keys[0] === null ? '作答与理由' : '列式或解题过程') +
    '<textarea rows="2" maxlength="900" data-answer="' + key + '-work"' +
    (round.submitted ? ' readonly' : '') + '>' + esc(fieldValue(key + '-work')) + '</textarea></label>' : '';
  return '<article class="paper-question">' + prompt + (item.figureFirst ? image + grid : grid + image) + after +
    expressions + paint + (item.note ? '<p class="note">' + esc(item.note) + '</p>' : '') +
    reply + scratch + feedback(item, part, itemIndex) + '</article>';
}

function navButton(label, action, value, active = false) {
  return '<button type="button" class="button ' + (active ? 'primary' : 'secondary') + '" data-action="' + action +
    '" data-value="' + esc(value) + '"' + (active && ['paper','section'].includes(action) ? ' aria-current="true"' : '') + '>' + esc(label) + '</button>';
}

function tally() {
  const s = statistics();
  return round.submitted ? '自动核对 ' + s.correct + ' / ' + s.gradeable + ' 项' +
    (s.open ? ' · ' + s.open + ' 道理由题对照参考' : '')
    : '已作答 ' + s.filled + ' / ' + s.total + ' 项';
}

function render(focus = false) {
  const paper = currentPaper();
  const section = paper.sections[part];
  root.innerHTML = '<nav class="paper-nav" aria-label="选择试卷">' +
    Object.entries(percentPapers).map(([id, p]) => navButton(p.title, 'paper', id, id === paperId)).join('') +
    '<p class="paper-count" id="paper-count">' + tally() + '</p></nav>' +
    '<p class="paper-count" id="paper-reward" role="status">交卷后为答对的题计积分。每题只计一次。</p>' +
    '<p class="error" id="save-note" hidden>浏览器无法保存进度，请在关页前完成核对。</p>' +
    '<div class="paper-layout"><nav class="panel paper-sections" aria-label="试卷大题">' +
    paper.sections.map((partSection, i) => navButton(partSection.name, 'section', i, i === part)).join('') +
    '</nav><section class="panel paper-body" aria-labelledby="part-title">' +
    '<h2 id="part-title" tabindex="-1">' + esc(section.title) + '</h2>' +
    (section.intro ? '<p class="section-intro">' + esc(section.intro) + '</p>' : '') +
    section.questions.map(question).join('') +
    '<div class="action-row">' + (part > 0 ? navButton('上一大题', 'section', part - 1) : '') +
    (part < paper.sections.length - 1 ? navButton('下一大题', 'section', part + 1) : '') +
    (round.submitted ? navButton('返回作答', 'edit', '') : navButton('交卷核对', 'submit', '', true)) +
    '</div><div id="submit-confirm" class="message-confirm" hidden role="status">' +
    '<p id="submit-message"></p>' + navButton('现在交卷', 'confirm', '', true) + ' ' +
    navButton('继续作答', 'cancel', '') + '</div></section></div>';
  if (focus) root.querySelector('#part-title').focus();
  if (round.submitted) settlePaperReward();
}

function go() {
  const url = new URL(location.href);
  url.searchParams.set('paper', paperId);
  url.searchParams.set('part', part);
  history.replaceState(null, '', url);
  render(true);
}

function correctPaperQuestions() {
  return currentPaper().sections.flatMap((section, s) => section.questions.flatMap((item, q) => {
    const graded = entries(item, s, q).filter(entry => entry.answer !== null);
    const groupId = 'percent-paper.' + paperId + '.' + s + '.' + q;
    return graded.length && graded.every(entry => entry.correct) ? percentClassroom.scoreIds.get(groupId) : [];
  }));
}

async function settlePaperReward() {
  const notice = root.querySelector('#paper-reward');
  const correct = correctPaperQuestions();
  try {
    const points = await window.HongrenRewards.awardPaperQuestions(correct);
    notice.textContent = points ? '本次获得 ' + points + ' 积分。' : correct.length ?
      '本卷答对的题已计过积分。' : '本次获得 0 积分。';
  } catch {
    notice.textContent = '积分暂未保存，可刷新后重试。';
  }
}

function submit() {
  confirmSubmit = false;
  round.submitted = true;
  render(true);
  save();
}

function toggleRegion(region) {
  if (round.submitted) return;
  const {paint:key, region:index} = region.dataset;
  const selected = new Set(regions(key));
  if (selected.has(index)) selected.delete(index);
  else selected.add(index);
  region.setAttribute('aria-pressed', selected.has(index));
  round.answers[key] = [...selected].join(',');
  root.querySelector('#paper-count').textContent = tally();
  save();
}

function record(event) {
  const field = event.target;
  const key = field.dataset.answer;
  if (!key || round.submitted) return;
  round.answers[key] = field.value;
  root.querySelector('#paper-count').textContent = tally();
  save();
}

root.addEventListener('input', record);
root.addEventListener('keydown', event => {
  const region = event.target.closest('[data-region]');
  if (!region || ![' ','Enter'].includes(event.key)) return;
  event.preventDefault();
  toggleRegion(region);
});
root.addEventListener('click', event => {
  const region = event.target.closest('[data-region]');
  if (region) return toggleRegion(region);
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const {action, value} = button.dataset;
  if (action === 'paper' || action === 'section') {
    if (action === 'paper') {
      if (value === paperId) return;
      paperId = value;
      part = 0;
      round = read();
    } else part = Number(value);
    confirmSubmit = false;
    go();
  } else if (action === 'submit') {
    const {total, filled} = statistics();
    if (total === filled) return submit();
    confirmSubmit = true;
    root.querySelector('#submit-message').textContent = '还有 ' + (total - filled) + ' 项空着，现在交卷吗？';
    root.querySelector('#submit-confirm').hidden = false;
    root.querySelector('[data-action="confirm"]').focus();
  } else if (action === 'confirm' && confirmSubmit) submit();
  else if (action === 'cancel') {
    confirmSubmit = false;
    root.querySelector('#submit-confirm').hidden = true;
    root.querySelector('[data-action="submit"]').focus();
  } else if (action === 'edit') {
    round.submitted = false;
    render(true);
    save();
  }
});

render();
