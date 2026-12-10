'use strict';

const topics = [
  ['dialogue', '补全对话', '第一遍独立做。讲评时从空格后的答句找线索，再用空格前的话核对。订正时说出为什么选这句。'],
  ['image-word', '看图填词'],
  ['initial', '看图与首字母填词'],
  ['definition', '读释义选词'],
  ['image-match', '读句子选图片'],
  ['image-judge', '看图判断对话'],
  ['image-answer', '看图回答'],
  ['word-form', '词形填空'],
  ['grammar', '单项选择'],
  ['word-bank', '选词并变形'],
  ['cloze', '完形填空'],
  ['reading-match', '阅读配图'],
  ['reading-choice', '阅读选择'],
  ['reading-judge', '阅读判断'],
  ['reading-fill', '阅读填空'],
  ['reading-answer', '阅读问答'],
  ['writing', '书面表达'],
  ['phonics', '语音归类']
];

const u4Topics = {
  5: 'initial', 6: 'word-form', 7: 'image-judge', 8: 'dialogue',
  9: 'word-bank', 10: 'reading-judge', 11: ['reading-fill', 'reading-choice', 'reading-answer'], 12: 'writing'
};
const u5Topics = {
  A5: 'phonics', A6: 'definition', A7: 'image-word', A8: 'grammar', A9: 'image-match',
  A10: 'dialogue', A11: 'word-bank', A12: ['reading-match', 'reading-choice'],
  A13: ['reading-judge', 'reading-answer'], A14: 'writing',
  B5: 'initial', B6: 'word-form', B7: 'image-answer', B8: 'dialogue', B9: 'cloze',
  B10: ['reading-match', 'reading-choice'], B11: ['reading-choice', 'reading-answer'], B12: 'writing'
};
const numerals = ['', '一', '二', '三', '四', '五', '六', '七', '八', '九',
  '十', '十一', '十二', '十三', '十四'];
const app = document.querySelector('#app');
const coverage = document.querySelector('#coverage');
const storageKey = 'hongren.haojuan.written.v1';
let groups = [];
let records = loadRecords();
let topicId = 'dialogue';
let activeGroup;
let notice = '';

function loadRecords() {
  try { return JSON.parse(localStorage.getItem(storageKey)) ?? {}; }
  catch { return {}; }
}

function persist() {
  try { localStorage.setItem(storageKey, JSON.stringify(records)); }
  catch { /* The current tab still holds the answers. */ }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (symbol) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[symbol]));
}

function fetchJson(url) {
  return fetch(url).then((response) => {
    if (!response.ok) throw new Error('Paper source unavailable');
    return response.json();
  });
}

function questionTopic(category, item, index, section) {
  if (!Array.isArray(category)) return category;
  if (section === '4B11') return category[index < 5 ? 0 : index < 7 ? 1 : 2];
  return category[item.label.startsWith('任务一') ? 0 : 1];
}

function bankGroups(u4, u5) {
  const papers = u4.map((source) => ({
    ...source,
    key: '4B' + source.id,
    unit: 4,
    paper: 'B',
    section: Number(source.id),
    topic: u4Topics[source.id]
  }));
  for (const paper of ['A','B']) {
    for (const source of u5[paper]) {
      const topic = u5Topics[source.id];
      if (!topic) continue;
      const section = Number(source.id.slice(1));
      papers.push({ ...source, key: '5' + source.id, unit: 5, paper, section, topic,
        source: '../unit5-paper/?paper=' + paper + '&section=' + section });
    }
  }

  return papers.flatMap((source) => {
    const buckets = new Map();
    source.items.forEach((item, index) => {
      const topic = questionTopic(source.topic, item, index, source.key);
      if (!buckets.has(topic)) buckets.set(topic, []);
      buckets.get(topic).push({
        ...item, index,
        choices: (item.choices ?? []).map(choice =>
          typeof choice === 'string' ? { value: choice, text: choice } : choice)
      });
    });

    return [...buckets].map(([topic, items]) => ({
      ...source, key: source.key + '-' + topic, items, topic
    }));
  });
}

function groupList(id = topicId) {
  return groups.filter((group) => group.topic === id);
}

function topicInfo() {
  return topics.find(([id]) => id === topicId);
}

function sourceLabel(group) {
  return '《好卷》U' + group.unit + ' ' + group.paper + ' 卷第' + numerals[group.section] + '题';
}

function state() {
  return records[activeGroup.key] ??= {};
}

function selectedItems() {
  const { retry } = state();
  return retry ? activeGroup.items.filter((item) => retry.includes(item.index)) : activeGroup.items;
}

function scan(rect) {
  const [page, x, y, right, bottom] = rect;
  const width = right - x;
  const height = bottom - y;
  return '<div class="scan" style="aspect-ratio:' + width + '/' + height +
    '"><img alt="原卷第 ' + page + ' 页的本题材料" src="../unit5-paper/pages/' + page +
    '.webp" style="width:' + 1060 / width * 100 + '%;left:' + -x / width * 100 + '%;top:' + -y / height * 100 + '%"></div>';
}

function material(group) {
  if (group.clips?.length) return '<div class="material">' + group.clips.map(scan).join('') + '</div>';
  const figure = group.figure ? '<img class="figure" alt="原题配图" src="' + escapeHtml(group.figure) + '">' : '';
  const content = group.material?.map(line => '<p lang="en">' + escapeHtml(line) + '</p>').join('') ?? '';
  const words = group.words ? '<p lang="en">' + group.words.map(escapeHtml).join('　') + '</p>' : '';
  const options = group.options ? '<ul class="sentence-options" lang="en">' +
    group.options.map(choice => '<li>' + escapeHtml(choice) + '</li>').join('') + '</ul>' : '';
  return content || figure || words
    ? '<div class="material">' + (group.materialTitle ? '<h3>' + escapeHtml(group.materialTitle) + '</h3>' : '') +
      figure + content + words + options + '</div>'
    : '';
}

function questionForm(item, entry, value) {
  const tag = 'q-' + item.index;
  const disabled = entry ? ' disabled' : '';
  let control;
  if (item.type === 'choice') {
    control = '<div class="choices">' + item.choices.map(({value: key, text}) =>
      '<label class="choice"><input type="radio" name="' + tag + '" data-item="' + item.index +
      '" value="' + escapeHtml(key) + '"' + (key === value ? ' checked' : '') + disabled +
      '><span>' + escapeHtml(activeGroup.options ? key : text) + '</span></label>').join('') + '</div>';
  } else {
    const attrs = 'class="answer" name="' + tag + '" data-item="' + item.index +
      '" aria-label="第 ' + escapeHtml(item.label) + ' 题答案" autocomplete="off" spellcheck="false"' + disabled;
    control = ['open', 'short'].includes(item.type)
      ? '<textarea rows="' + (topicId === 'writing' ? 6 : 2) + '" maxlength="2500" ' + attrs + '>' +
        escapeHtml(value) + '</textarea>'
      : '<input type="text" maxlength="260" ' + attrs + ' value="' + escapeHtml(value) + '"' +
        (item.type === 'set' ? ' placeholder="用空格或逗号分开，顺序不限"' : '') + '>';
  }
  const answer = item.choices.find(({value}) => value === item.answer)?.text ?? item.answer;
  const rubric = item.checks?.length ? '<p>核对要点　' + item.checks.map(escapeHtml).join('、') + '</p>' : '';
  const manual = entry && (['short','open'].includes(item.type)) ? '<div class="actions">' +
    '<button type="button" class="control" data-mark="correct" data-item="' + item.index + '">老师判对</button>' +
    '<button type="button" class="control" data-mark="wrong" data-item="' + item.index + '">标为需订正</button></div>' : '';
  const feedback = entry ? '<div class="mark ' + entry.status + '"><strong>' +
    ({correct:'答对',wrong:'需订正',check:'等老师核对'})[entry.status] + '</strong><p>' +
    (item.type === 'open' || item.type === 'short' ? '参考表达　' : '正确答案　') + escapeHtml(answer) +
    '</p><p>' + escapeHtml(item.tip) + '</p>' + rubric + manual + '</div>' : '';
  return '<fieldset class="question"><legend>原题 ' + escapeHtml(item.label) + '</legend>' +
    '<p class="prompt">' + escapeHtml(item.prompt) + '</p>' + control + feedback + '</fieldset>';
}

function route(id, groupKey) {
  topicId = topics.some(([key]) => key === id && groupList(key).length) ? id : 'dialogue';
  const list = groupList();
  activeGroup = list.find((group) => group.key === groupKey) ?? list.find((group) => !records[group.key]?.result) ?? list[0];
  notice = '';
  history.replaceState(null, '', '#' + topicId + '/' + activeGroup.key);
  render();
}

function readRoute() {
  const [id, groupKey] = location.hash.slice(1).split('/');
  route(id, groupKey);
}

function render(moveFocus = false) {
  const [, title, tip] = topicInfo();
  const list = groupList();
  const local = state();
  const items = selectedItems();
  const result = local.draft ? null : local.result;
  const wrong = result ? activeGroup.items.filter((item) => result[item.index]?.status === 'wrong').length : 0;
  const correct = result ? items.filter((item) => result[item.index]?.status === 'correct').length : 0;
  const manual = result ? items.filter((item) => result[item.index]?.status === 'check').length : 0;
  const source = material(activeGroup);
  const menu = topics.filter(([id]) => groupList(id).length).map(([id, label]) => {
    const count = groupList(id).reduce((sum, {items}) => sum + items.length, 0);
    return '<button type="button" class="switch" data-topic="' + id + '" aria-pressed="' + (topicId === id) +
      '"><strong>' + label + '</strong><span>' + count + '</span></button>';
  }).join('');
  const groupMenu = list.map(group => '<option value="' + group.key + '"' +
    (group.key === activeGroup.key ? ' selected' : '') + '>' + escapeHtml(sourceLabel(group)) +
    ' · ' + escapeHtml(group.title) + (records[group.key]?.result ? ' ✓' : '') + '</option>').join('');
  const position = list.indexOf(activeGroup);
  const previous = list[position - 1];
  const next = list[position + 1];
  const displaySource = '<a href="' + escapeHtml(activeGroup.source) + '" target="_blank" rel="noopener">打开原卷课堂页</a>';
  app.innerHTML = '<section class="panel"><h2>选今天的题型</h2><div class="topic-menu">' + menu + '</div>' +
    (tip ? '<p class="lesson-tip">' + tip + '</p>' : '') + '</section>' +
    '<section class="panel"><div class="controls"><label for="group-select">选原题组</label><select id="group-select">' +
    groupMenu + '</select></div><p class="source">本题型第 ' + (position + 1) + ' / ' + list.length +
    ' 组　·　已交 ' + list.filter((g) => records[g.key]?.result).length + ' 组</p>' +
    '<h2 tabindex="-1" id="exercise-title">' + title + ' · ' + escapeHtml(activeGroup.title) + '</h2>' +
    '<p class="source">' + escapeHtml(sourceLabel(activeGroup)) + '　·　' + items.length + ' 个作答位置' +
    (local.retry ? '　·　错题重做' : '') + '</p>' +
    '<div class="exercise' + (source ? '' : ' no-material') + '">' + source +
    '<form id="answer-form" class="bank-questions" novalidate>' + items.map((item) => {
      const entry = result?.[item.index];
      return questionForm(item, entry, entry?.value ?? local.draft?.[item.index] ?? '');
    }).join('') + '</form></div>' +
    (result ? '<p class="summary">本轮答对 ' + correct + ' / ' + items.length + '，待老师核对 ' + manual + '。</p>' : '') +
    '<p class="notice" role="status">' + escapeHtml(notice) + '</p>' +
    '<div class="actions">' + (result
      ? (wrong ? '<button type="button" class="control primary" data-action="retry">只做错题</button>' : '') +
        '<button type="button" class="control" data-action="redo">整组重做</button>'
      : '<button type="submit" form="answer-form" class="control primary">交卷看解析</button>') +
    (previous ? '<button type="button" class="control" data-group="' + previous.key + '">上一组</button>' : '') +
    (next ? '<button type="button" class="control" data-group="' + next.key + '">下一组</button>' : '') +
    displaySource + '</div></section>';
  if (moveFocus) app.querySelector('#exercise-title').focus();
}

function normalize(value) {
  return value.normalize('NFKC').toLowerCase().replace(/[’‘]/g, "'").replace(/[^a-z0-9'/-]+/g, ' ').trim();
}

function grade(item, answer) {
  if (item.type === 'open') return 'check';
  const matches = [item.answer, ...(item.accept ?? [])];
  if (item.type === 'choice') return matches.includes(answer) ? 'correct' : 'wrong';
  const sorter = (value) => normalize(value).split(' ').sort().join(' ');
  if (item.type === 'set') return matches.some(value => sorter(value) === sorter(answer)) ? 'correct' : 'wrong';
  if (matches.some(value => normalize(value) === normalize(answer))) return 'correct';
  return item.type === 'short' ? 'check' : 'wrong';
}

function saveAnswer(event) {
  const input = event.target;
  if (input.dataset.item === undefined || input.disabled) return;
  const local = state();
  local.draft ??= {};
  local.draft[input.dataset.item] = input.value;
  persist();
}

function submit(event) {
  if (event.target.id !== 'answer-form') return;
  event.preventDefault();
  const local = state();
  const items = selectedItems();
  const unanswered = items.find(item => !local.draft?.[item.index]?.trim());
  if (unanswered) {
    app.querySelector('.notice').textContent = '请先完成原题 ' + unanswered.label + '。';
    app.querySelector('input[data-item="' + unanswered.index + '"], textarea[data-item="' + unanswered.index + '"]')?.focus();
    return;
  }
  if (topicId === 'dialogue' && !local.retry && new Set(items.map(item => local.draft[item.index])).size < items.length) {
    app.querySelector('.notice').textContent = '补全对话中每个选项只能用一次，请检查重复使用的选项。';
    return;
  }
  local.result ??= {};
  for (const item of items) {
    const value = local.draft[item.index].trim();
    local.result[item.index] = { value, status: grade(item, value) };
  }
  delete local.draft;
  notice = '';
  persist();
  render(true);
}

app.addEventListener('input', saveAnswer);
app.addEventListener('change', (event) => {
  if (event.target.id === 'group-select') {
    route(topicId, event.target.value);
    app.querySelector('#group-select').focus({ preventScroll:true });
  }
});
app.addEventListener('submit', submit);
app.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!button) return;
  const { topic, group, action, mark, item } = button.dataset;
  if (topic) {
    route(topic);
    app.querySelector('[data-topic="' + topic + '"]').focus({preventScroll:true});
  }
  if (group) {
    route(topicId, group);
    app.querySelector('#exercise-title').focus();
  }
  if (action === 'retry' || action === 'redo') {
    const local = state();
    local.retry = action === 'retry'
      ? activeGroup.items.filter((q) => local.result[q.index]?.status === 'wrong').map(q => q.index)
      : null;
    local.draft = {};
    persist();
    render(true);
  }
  if (mark && state().result?.[item]) {
    state().result[item].status = mark;
    persist();
    render();
    app.querySelector('[data-mark="' + mark + '"][data-item="' + item + '"]').focus({preventScroll:true});
  }
});
window.addEventListener('hashchange', readRoute);

Promise.all([fetchJson('unit4-data.json'), fetchJson('../unit5-paper/papers.json')]).then(([u4, u5]) => {
  groups = bankGroups(u4,u5);
  const count = groups.reduce((sum, group) => sum + group.items.length, 0);
  coverage.textContent = '已收录 U4 B 卷、U5 A 卷和 B 卷　·　' +
    topics.filter(([id]) => groupList(id).length).length + ' 类题型，共 ' + count + ' 个笔试作答位置';
  readRoute();
}).catch(() => {
  coverage.textContent = '原卷暂时载入失败。';
  app.innerHTML = '<p class="panel"><button type="button" class="control primary" onclick="location.reload()">刷新重试</button></p>';
});
