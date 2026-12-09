'use strict';

const screen = document.querySelector('#classroom');
const labels = {tonight:'今晚选讲', A:'A 卷全题', B:'B 卷全题'};
const params = new URLSearchParams(location.search);
const letters = 'ABCD';
const answers = new Map();
let setId = Object.hasOwn(labels, params.get('set')) ? params.get('set') : 'tonight';
let index = percentClassroom[setId].findIndex(item => item.sourceId === params.get('q'));
if (index < 0) index = 0;

function esc(text) {
  return String(text).replace(/[&<>"']/g, char =>
    ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
}

function math(text) {
  return esc(text).replaceAll('〔','<u>').replaceAll('〕','</u>')
    .replaceAll('〖','<span class="wave">').replaceAll('〗','</span>')
    .replace(/\[\[([^|]+)\|([^\]]+)\]\]/g, (_, n, d) =>
      '<span class="frac" aria-label="' + d + '分之' + n + '"><span>' + n + '</span><span>' + d + '</span></span>')
    .replace(/(?<![\w>])(\d+)\/(\d+)(?!\d)/g, (_, n, d) =>
      '<span class="frac" aria-label="' + d + '分之' + n + '"><span>' + n + '</span><span>' + d + '</span></span>')
    .replaceAll('___','□').replaceAll('\n','<br>');
}

function figure(item) {
  if (!item.figure) return '';
  return '<img class="figure-' + esc(item.figure.src) + '" src="figures/' + esc(item.figure.src) +
    '.webp" alt="' + esc(item.figure.alt) + '">';
}

function table(item) {
  if (!item.table) return '';
  const [head, ...rows] = item.table;
  return '<div class="table-scroll"><table>' + (item.caption ? '<caption>' + esc(item.caption) + '</caption>' : '') +
    '<thead><tr>' + head.map(cell => '<th scope="col">' + math(cell) + '</th>').join('') +
    '</tr></thead><tbody>' + rows.map(row => '<tr>' +
      row.map(cell => '<td>' + math(cell) + '</td>').join('') + '</tr>').join('') + '</tbody></table></div>';
}

function point(index, count) {
  const angle = 2 * Math.PI * (index - (count === 6 ? .5 : 0)) / count - Math.PI / 2;
  return [60 + 52 * Math.cos(angle), 60 + 52 * Math.sin(angle)].map(n => n.toFixed(3)).join(' ');
}

function diagrams(item) {
  if (!item.paint) return '';
  return '<div class="color-figures">' + item.paint.map(({shape,label,percent,count}) => {
    const paths = Array.from({length:count}, (_, i) => {
      const path = shape === 'grid'
        ? 'M' + (8+26*(i%4)) + ' ' + (8+26*Math.floor(i/4)) + 'h26v26h-26Z'
        : 'M60 60L' + point(i,count) + (shape === 'circle' ? 'A52 52 0 0 1 ' : 'L') + point(i+1,count) + 'Z';
      return '<path d="' + path + '"/>';
    });
    return '<figure><svg viewBox="0 0 120 120" role="img" aria-label="' + label + '，分成 ' + count +
      ' 等份">' + paths.join('') + '</svg><figcaption>' + percent + '</figcaption></figure>';
  }).join('') + '</div>';
}

function btn(label, action, value = '', options = {}) {
  const {primary = false, disabled = false, current = false} = options;
  return '<button type="button" class="button ' + (primary ? 'primary' : 'secondary') +
    '" data-action="' + action + '" data-value="' + esc(value) + '"' + (current ? ' aria-current="true"' : '') +
    (disabled ? ' disabled' : '') + '>' + esc(label) + '</button>';
}

function option(item, index, choice, result) {
  const chosen = result?.selection === index;
  const state = result?.checked && index === item.correct ? ' correct' :
    result?.checked && chosen ? ' incorrect' : '';
  return '<button type="button" class="choice' + state + '" data-action="choose" data-value="' + index +
    '" aria-pressed="' + chosen + '"' + (result?.checked ? ' aria-disabled="true"' : '') + '>' +
    '<span class="choice-letter">' + letters[index] + '</span>' +
    (choice ? '<span>' + math(choice) + '</span>' : '<span>图 ' + letters[index] + '</span>') +
    '</button>';
}

function render() {
  const list = percentClassroom[setId];
  const item = list[index];
  const result = answers.get(item.sourceId);
  const groups = new Map();
  list.forEach((question, i) => {
    const label = question.paper + ' 卷 · ' + question.part;
    if (!groups.has(label)) groups.set(label, []);
    groups.get(label).push({question, i});
  });
  const jump = [...groups].map(([label, items]) =>
    '<optgroup label="' + esc(label) + '">' + items.map(({question, i}) =>
      '<option value="' + i + '"' + (i === index ? ' selected' : '') +
        '>' + esc(question.label) + '</option>').join('') + '</optgroup>').join('');
  const image = figure(item);
  const grid = table(item);
  const prompt = item.text.replace(/（\d+★）/g, '').replace('请计算说明。','请选择判断和依据。').replace('请通过计算说明理由。','请选择结论和依据。');
  screen.innerHTML = '<nav class="paper-nav classroom-tabs" aria-label="选择练习">' +
    Object.entries(labels).map(([name,label]) => btn(label,'set',name,{primary:name===setId,current:name===setId})).join('') +
    '<label class="jump">跳题 <select id="jump">' + jump + '</select></label></nav>' +
    '<section class="panel oral-lesson paper-body" aria-labelledby="class-title">' +
    '<header class="class-header"><h2 id="class-title" tabindex="-1">' + item.paper + ' 卷 · ' + item.part + ' · ' + item.label +
    '</h2><span>第 ' + (index+1) + ' / ' + list.length + ' 题</span></header>' +
    '<p class="paper-count">答对一题得 5 积分，同一题只计一次。</p>' +
    '<div class="paper-question question-view"><p>' + math(prompt) + '</p>' +
    (item.figureFirst ? image + grid : grid + image) + (item.after ? '<p>' + math(item.after) + '</p>' : '') + diagrams(item) +
    '<div class="class-choices" role="group" aria-label="选一个答案">' +
    item.choices.map((choice,i) => option(item,i,choice,result)).join('') + '</div>' +
    '<div id="class-feedback" aria-live="polite">' + (result?.checked
      ? '<div class="result"' + (result.selection !== item.correct ? ' data-missed' : '') + '><strong>' +
        (result.selection === item.correct ? '选对了' : '正确选项是 ' + letters[item.correct]) +
        '</strong><p>' + math(item.solution) + '</p><p id="class-reward">' + esc(result.reward ?? '') + '</p></div>' : '') + '</div>' +
    '<div class="action-row class-actions">' + btn('上一题','move',-1,{disabled:index===0}) +
    (result?.checked ? btn('重选本题','retry') : btn('核对答案','check','',{primary:true,disabled:!result})) +
    btn('下一题','move',1,{primary:Boolean(result?.checked),disabled:index+1===list.length}) + '</div></div></section>';
}

function navigate(i, name = setId) {
  setId = name;
  index = i;
  const url = new URL(location.href);
  url.searchParams.set('set', setId);
  url.searchParams.set('q', percentClassroom[setId][index].sourceId);
  history.replaceState(null,'',url);
  render();
  screen.querySelector('#class-title').focus();
}

async function settleQuestionReward(item, result) {
  try {
    const points = await window.HongrenRewards.awardPaperQuestions([item.scoreId]);
    result.reward = points ? '已获得 ' + points + ' 积分。' : '这道题已计过积分。';
  } catch {
    result.reward = '积分暂未保存，可以重选本题后再次核对。';
  }
  if (percentClassroom[setId][index].sourceId === item.sourceId && answers.get(item.sourceId) === result) {
    screen.querySelector('#class-reward').textContent = result.reward;
  }
}

screen.addEventListener('change', event => {
  if (event.target.id === 'jump') navigate(Number(event.target.value));
});

screen.addEventListener('click', event => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const {action,value} = button.dataset;
  const item = percentClassroom[setId][index];
  if (action === 'set') {
    if (value !== setId) navigate(0,value);
    return;
  }
  if (action === 'move') {
    navigate(index + Number(value));
    return;
  }
  const result = answers.get(item.sourceId);
  if (action === 'choose' && !result?.checked) answers.set(item.sourceId,{selection:Number(value)});
  else if (action === 'check' && result && !result.checked) {
    result.checked = true;
    if (result.selection === item.correct) {
      result.reward = '正在记积分…';
      settleQuestionReward(item, result);
    }
  }
  else if (action === 'retry') answers.delete(item.sourceId);
  else return;
  render();
  if (action === 'choose') {
    screen.querySelector('[data-action="choose"][data-value="' + value + '"]').focus({preventScroll:true});
  } else if (action === 'check') {
    const feedback = screen.querySelector('#class-feedback');
    feedback.tabIndex = -1;
    feedback.focus();
  } else {
    screen.querySelector('[data-action="choose"]').focus();
  }
});

render();
