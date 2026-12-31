'use strict';

const reasons = [
  '概念不熟', '审题漏信息', '数量关系没找准', '没想到方法', '运算出错',
  '漏写步骤', '字词辨析错误', '答案缺少原文依据', '固定搭配不熟', '词形判断错误', '其他'
];
const intervals = [1, 3, 7, 14, 30];
const reviewRhythms = {
  standard: {label:'标准', days:intervals},
  intensive: {label:'密集', days:[1, 2, 4, 7, 15]},
  relaxed: {label:'舒缓', days:[2, 4, 8, 16, 30]}
};

const subjectNames = Object.fromEntries(Object.entries(courses).map(([id, [name]]) => [id, name]));

const iconPaths = {
  book: '<path d="M12 7v14M12 7C9 4 6 4 3 5v13c3-1 6-1 9 3 3-4 6-4 9-3V5c-3-1-6-1-9 2Z"/>',
  home: '<path d="m3 10 9-7 9 7M5 9v11h14V9M10 20v-6h4v6"/>',
  rotate: '<path d="M3 12a9 9 0 1 1 3 7M3 12V5m0 7h7"/><path d="M12 8v5l3 2"/>',
  chart: '<path d="M3 20h18M6 16v-4m6 4V8m6 8V4"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 11h18m-13 5h2m4 0h2"/>',
  archive: '<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v12h14V8m-10 4h6"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  flame: '<path d="M12 21c-4 0-7-3-7-7 0-3 2-5 4-7 0 2 1 3 2 4-1-4 1-7 3-9 0 4 5 6 5 12 0 4-3 7-7 7Z"/>',
  bulb: '<path d="M9 18h6m-5 3h4M8 14a6 6 0 1 1 8 0l-1 1H9l-1-1Z"/>',
  play: '<path d="M8 5v14l12-7L8 5Z"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="m9 3-.5 2.4-2 1.2-2.4-.7-2 3.5 1.8 1.7v2.3L2.1 15l2 3.5 2.4-.7 2 1.2L9 21h6l.5-2 2-1.2 2.4.7 2-3.5-1.8-1.6v-2.3l1.8-1.7-2-3.5-2.4.7-2-1.2L15 3Z"/>',
  file: '<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>'
};
const htmlIcon = name => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true">' + iconPaths[name] + '</svg>';
const icon = name => '<span data-icon="' + name + '">' + htmlIcon(name) + '</span>';
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[char]));
const pages = {
  home: '学习首页', review: '错题重练', ...subjectNames, analysis: '错题分析',
  variants: '举一反三', plan: '复习计划', settings: '学习偏好', backup: '备份与导出'
};
const key = 'hongren-study-desk.v1';
const dateFormatter = new Intl.DateTimeFormat('en-CA', {timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit'});
const readableDate = new Intl.DateTimeFormat('zh-CN', {timeZone: 'UTC', month: 'long', day: 'numeric', weekday: 'long'});
const dayKey = (date = new Date()) => {
  const parts = Object.fromEntries(dateFormatter.formatToParts(date).map(({type, value}) => [type, value]));
  return parts.year + '-' + parts.month + '-' + parts.day;
};
function plusDays(day, amount) {
  return new Date(Date.parse(day + 'T00:00:00Z') + amount * 86400000).toISOString().slice(0, 10);
}
const dayText = day => readableDate.format(new Date(day + 'T00:00:00Z'));
const isDay = value => typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value)
  && Number.isFinite(Date.parse(value + 'T00:00:00Z')) && plusDays(value, 0) === value;
const textField = (value, limit) => typeof value === 'string' && value.length <= limit;
const photoPattern = /^data:image\/(jpeg|png|webp);base64,[a-zA-Z0-9+/]+=*$/;
const subjectTag = subject => '<span class="subject-tag ' + subject + '">' + subjectNames[subject] + '</span>';
const dueNow = question => question.due <= dayKey();
const mastered = question => question.level >= 3;
const hasSubject = value => Object.hasOwn(subjectNames, value);
const matchesSubject = (q, subject) => subject === 'all' || q.subject === subject;
const originalHistory = q => q.history.filter(event => !event.variant);
const wrongCount = q => originalHistory(q).filter(event => !event.correct).length;
const highFrequency = q => wrongCount(q) >= 2;
const needsWork = q => !mastered(q) && originalHistory(q).at(-1)?.correct === false;
const roundSizes = [0, 5, 10, 15, 20];
const defaultPreferences = {weeklyGoal:12, batch:0, defaultSubject:'all', rhythm:'standard'};

function validPreferences(prefs) {
  return prefs && Number.isInteger(prefs.weeklyGoal) && prefs.weeklyGoal >= 1 && prefs.weeklyGoal <= 200
    && roundSizes.includes(prefs.batch) && (prefs.defaultSubject === 'all' || hasSubject(prefs.defaultSubject))
    && Object.hasOwn(reviewRhythms, prefs.rhythm);
}

function makeSamples() {
  const now = new Date().toISOString();
  return sampleQuestions.map((question, index) => ({
    ...question, source: '预览试练题', sample: true, note: '', photo: '', photoOnly: false,
    level: 0, due: plusDays(dayKey(), index < 4 ? 0 : 1 + index % 2),
    created: now, updated: now, history: [], masterySince:dayKey(), masteryLog:[]
  }));
}

function validQuestion(q) {
  if (!q || !textField(q.id, 80) || !/^[a-zA-Z0-9_-]+$/.test(q.id) || !hasSubject(q.subject)) return false;
  const limits = {topic:42, source:80, question:2500, answer:300, explanation:4000, note:2000, photo:360000};
  if (!Object.entries(limits).every(([name, limit]) => textField(q[name], limit))) return false;
  if (!q.topic.trim() || typeof q.sample !== 'boolean' || typeof q.photoOnly !== 'boolean') return false;
  if (q.photo && !photoPattern.test(q.photo)) return false;
  if (q.photoOnly ? !q.photo : !q.question.trim()) return false;
  if (q.variant !== null && (!Array.isArray(q.variant) || q.variant.length !== 3
    || !q.variant.every((part, i) => textField(part, [2500, 300, 4000][i])) || !q.variant[0].trim())) return false;
  if (![q.created, q.updated].every(s => typeof s === 'string' && s.length <= 30 && Number.isFinite(Date.parse(s)))) return false;
  return reasons.includes(q.reason) && isDay(q.due)
    && Number.isInteger(q.level) && q.level >= 0 && q.level <= intervals.length
    && Array.isArray(q.history) && q.history.every(event => event && isDay(event.day)
      && typeof event.correct === 'boolean' && typeof event.variant === 'boolean')
    && (q.masteryLog === undefined || (isDay(q.masterySince) && Array.isArray(q.masteryLog)
      && q.masteryLog.every(entry => entry && isDay(entry.day) && typeof entry.mastered === 'boolean')));
}
function withMasteryHistory(q) {
  if (q.masteryLog) return q;
  const today = dayKey();
  const alreadyPracticed = q.history.length > 0 || mastered(q);
  return {
    ...q,
    masterySince:alreadyPracticed ? today : dayKey(new Date(q.created)),
    masteryLog:mastered(q) ? [{day:today, mastered:true}] : []
  };
}


function readLocal() {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return {questions:[], preferences:{...defaultPreferences}, error:'', raw};
    const data = JSON.parse(raw);
    const records = Array.isArray(data) ? data : data?.questions;
    const prefs = Array.isArray(data) ? defaultPreferences : data?.preferences;
    if (!Array.isArray(records) || !records.every(validQuestion) || !validPreferences(prefs)
      || new Set(records.map(q => q.id)).size !== records.length) {
      throw new Error('Invalid local records');
    }
    return {questions:records.map(withMasteryHistory), preferences:{...prefs}, error:'', raw};
  } catch {
    return {questions:[], preferences:{...defaultPreferences}, error:'打开浏览器保存的记录失败。你可以导入之前的备份。', raw:undefined};
  }
}
const view = document.querySelector('#view');
const main = document.querySelector('#main');
const editor = document.querySelector('#editor');
const form = document.querySelector('#edit-form');
const detail = document.querySelector('#detail');
const removeDialog = document.querySelector('#remove-dialog');
const toast = document.querySelector('#toast');
let {questions, preferences, error: initialError, raw: storedData} = readLocal();
let page = '';
let session = null;
let removeId = '';
let editContext = null;
let toastTimeout;

const subjectFilters = Object.fromEntries(Object.keys(courses).map(subject =>
  [subject, {status:'all', search:'', sort:'newest', card:0}]
));
const reviewFilter = {subject:preferences.defaultSubject, scope:'due'};
const variantFilter = {subject:preferences.defaultSubject, topic:''};
let homeSubject = 'all';
let showAllHome = false;
const getQuestion = id => questions.find(q => q.id === id);

function notify(message, isError = false) {
  clearTimeout(toastTimeout);
  toast.textContent = message;
  toast.classList.toggle('failure', isError);
  toast.hidden = false;
  toastTimeout = setTimeout(() => { toast.hidden = true; }, isError ? 7500 : 3800);
}
function persist(next, {recover = false, prefs = preferences} = {}) {
  if (initialError && !recover) {
    notify('请先导入备份，恢复浏览器里的记录后再保存。', true);
    return false;
  }
  try {
    if (!initialError && localStorage.getItem(key) !== storedData) {
      notify('另一个标签页修改了记录。请先刷新本页，再继续。', true);
      return false;
    }
    const serialized = JSON.stringify({questions:next, preferences:prefs});
    localStorage.setItem(key, serialized);
    storedData = serialized;
  } catch {
    notify('浏览器没有保存这次修改。可以先导出备份，再清理不用的题目或换一张较小的照片。', true);
    return false;
  }
  questions = next;
  preferences = prefs;
  if (recover) initialError = '';
  return true;
}
function updateQuestion(id, fields) {
  return persist(questions.map(q => {
    if (q.id !== id) return q;
    const changed = {...q, ...fields, updated:new Date().toISOString()};
    if (mastered(q) !== mastered(changed)) {
      changed.masteryLog = [...q.masteryLog, {day:dayKey(), mastered:mastered(changed)}];
    }
    return changed;
  }));
}

function statusTag(q) {
  const status = mastered(q) ? '<span class="status-tag complete">已掌握</span>'
    : needsWork(q) ? '<span class="status-tag reinforce">需强化</span>' : '';
  return status + (dueNow(q) ? '<span class="status-tag due">待复习</span>'
    : status ? '' : '<span class="status-tag later">未到期</span>');
}
function changeMastery(q) {
  const wasMastered = mastered(q);
  const interval = reviewRhythms[preferences.rhythm].days[2];
  if (!updateQuestion(q.id, {level:wasMastered ? 0 : 3, due:plusDays(dayKey(), wasMastered ? 0 : interval)})) return;
  if (detail.open) {
    openDetail(q.id);
    detail.querySelector('[data-action=mastery]')?.focus();
  }
  render();
  notify(wasMastered ? '已加入今日待练。' : '已标记掌握，并安排下次复习。');
}
function labelFor(q) {
  return q.photoOnly ? '题目照片' : q.question;
}
function action(label, name, value = '', classes = 'button secondary') {
  return '<button type="button" class="' + classes + '" data-action="' + name + '" data-value="' + esc(value) + '">' + label + '</button>';
}
function heading(title, symbol, extra = '') {
  return '<div class="panel-head"><h2>' + (symbol ? icon(symbol) : '') + title + '</h2>' + extra + '</div>';
}
function href(label, path, css = 'text-button') {
  return '<a class="' + css + '" href="#' + path + '">' + label + '</a>';
}

function sortForReview(list) {
  return [...list].sort((a, b) =>
    Number(dueNow(b)) - Number(dueNow(a))
    || (dueNow(a) && dueNow(b) ? Number(highFrequency(b)) - Number(highFrequency(a)) : 0)
    || a.due.localeCompare(b.due)
    || wrongCount(b) - wrongCount(a));
}
function sortedRecords(list, sort) {
  if (sort === 'due') return sortForReview(list);
  if (sort === 'frequency') return [...list].sort((a,b) => wrongCount(b) - wrongCount(a) || b.created.localeCompare(a.created));
  return [...list].sort((a,b) => (sort === 'oldest' ? 1 : -1) * a.created.localeCompare(b.created));
}
function daysPracticed() {
  return new Set(questions.flatMap(q => q.history.map(event => event.day)));
}
function streak() {
  const days = daysPracticed();
  let date = dayKey();
  let count = 0;
  if (!days.has(date)) date = plusDays(date, -1);
  while (days.has(date)) {
    count++;
    date = plusDays(date, -1);
  }
  return count;
}
function tabs(items, selected, actionName) {
  return '<div class="tabs">' + items.map(([id, name]) =>
    '<button type="button" class="tab" aria-pressed="' + (selected === id) + '" data-action="' + actionName + '" data-value="' + esc(id) + '">' + name + '</button>'
  ).join('') + '</div>';
}
const subjectChoices = [['all','全部学科'], ...Object.entries(subjectNames)];
function options(items, selected) {
  return items.map(([id,label]) => '<option value="' + esc(id) + '"' + (selected === id ? ' selected' : '') + '>' + esc(label) + '</option>').join('');
}
function subjectSelector(label, name, selected) {
  return '<label>' + label + '<select data-control="' + name + '">' + options(subjectChoices, selected) + '</select></label>';
}
function percent(n, total) {
  return total ? Math.round(100 * n / total) : 0;
}
function counts(list) {
  return {
    total:list.length,
    complete:list.filter(mastered).length,
    due:list.filter(dueNow).length,
    strengthen:list.filter(needsWork).length,
    high:list.filter(q => dueNow(q) && highFrequency(q)).length
  };
}
function weekStart(day) {
  const weekday = new Date(day + 'T00:00:00Z').getUTCDay();
  return plusDays(day, -((weekday + 6) % 7));
}
function weekData(start, end) {
  const inRange = date => start <= date && date <= end;
  const practicedDays = new Set();
  let newCount = 0;
  let completed = 0;
  let attempts = 0;
  let correct = 0;
  for (const q of questions) {
    if (inRange(dayKey(new Date(q.created)))) newCount++;
    const thisWeek = q.history.filter(event => inRange(event.day));
    for (const event of thisWeek) practicedDays.add(event.day);
    const originals = thisWeek.filter(event => !event.variant);
    completed += Number(originals.length > 0);
    attempts += originals.length;
    correct += originals.filter(event => event.correct).length;
  }
  return {newCount, completed, days:practicedDays.size, accuracy:attempts ? percent(correct, attempts) : null};
}
function weeks() {
  const today = dayKey();
  const start = weekStart(today);
  return {start, thisWeek:weekData(start,today), lastWeek:weekData(plusDays(start,-7),plusDays(start,-1))};
}
function comparison(current, previous, unit) {
  if (current === null || previous === null) return '上周或本周暂无可比记录';
  const delta = current - previous;
  return delta === 0 ? '与上周持平' : '较上周 ' + (delta > 0 ? '+' : '−') + Math.abs(delta) + ' ' + unit;
}
function masteryAt(day) {
  const existed = questions.filter(q => dayKey(new Date(q.created)) <= day);
  if (existed.some(q => q.masterySince > day)) return null;
  const complete = existed.filter(q => q.masteryLog.filter(entry => entry.day <= day).at(-1)?.mastered).length;
  return {complete, rate:existed.length ? percent(complete,existed.length) : null};
}
function statsMarkup() {
  const tally = counts(questions);
  const {thisWeek,lastWeek,start} = weeks();
  const previousMastery = masteryAt(plusDays(start, -1));
  const hasHistory = daysPracticed().size;
  return '<div class="stat-grid">' + [
    ['layers','累计错题',tally.total,'题', '本周新增 ' + thisWeek.newCount + ' 题 · ' + comparison(thisWeek.newCount,lastWeek.newCount,'题')],
    ['check','已掌握',tally.complete,'题',previousMastery ? comparison(tally.complete,previousMastery.complete,'题') : '上周掌握记录尚未建立'],
    ['flame','连续复习',streak(),'天','累计练习 ' + hasHistory + ' 天'],
    ['target','整体掌握率',tally.total ? percent(tally.complete,tally.total) : '—',tally.total ? '%' : '', comparison(tally.total ? percent(tally.complete,tally.total) : null,previousMastery?.rate ?? null,'个百分点')]
  ].map(([symbol,title,value,unit,sub]) => '<article class="stat"><div class="stat-top">' + icon(symbol) + title + '</div><div class="stat-value">' + value + '<small>' + unit + '</small></div><p>' + sub + '</p></article>').join('') + '</div>';
}
function weeklyProgress() {
  const {thisWeek, lastWeek, start} = weeks();
  const {weeklyGoal} = preferences;
  return '<section class="panel">' + heading('本周复习进度', 'calendar', href('每周目标设置', 'settings'))
    + '<div class="goal-line"><strong>' + percent(Math.min(thisWeek.completed, weeklyGoal), weeklyGoal) + '%</strong><span>已重练 ' + thisWeek.completed + ' / ' + weeklyGoal + ' 道原题</span></div>'
    + '<progress aria-label="本周原题重练目标" max="' + weeklyGoal + '" value="' + Math.min(thisWeek.completed, weeklyGoal) + '"></progress>'
    + '<p class="panel-subtitle">' + dayText(start) + '至' + dayText(plusDays(start,6)) + '。同一道原题本周只计一次。</p>'
    + '<div class="weekly-details">'
    + [
      ['新增错题', thisWeek.newCount + ' 题', comparison(thisWeek.newCount,lastWeek.newCount,'题')],
      ['重练原题', thisWeek.completed + ' 题', comparison(thisWeek.completed,lastWeek.completed,'题')],
      ['学习天数', thisWeek.days + ' 天', comparison(thisWeek.days,lastWeek.days,'天')],
      ['原题重练正确率', thisWeek.accuracy === null ? '暂无' : thisWeek.accuracy + '%', comparison(thisWeek.accuracy,lastWeek.accuracy,'个百分点')]
    ].map(([title,value,sub]) => '<div><span>' + title + '</span><strong>' + value + '</strong><small>' + sub + '</small></div>').join('')
    + '</div></section>';
}
function masteryPanel(list) {
  const {total,complete,due,strengthen} = counts(list);
  const rate = percent(complete,total);
  const {thisWeek} = weeks();
  return '<section class="panel mastery-panel">' + heading('掌握进度', 'target')
    + '<div class="mastery-body"><div class="donut" style="--rate:' + rate + '%" role="img" aria-label="' + (total ? '掌握率 ' + rate + '%' : '暂无错题') + '"><div aria-hidden="true"><strong>' + (total ? rate + '%' : '—') + '</strong><small>掌握率</small></div></div>'
    + '<dl><div><dt>全部错题</dt><dd>' + total + ' 题</dd></div><div><dt>已掌握</dt><dd>' + complete + ' 题</dd></div>'
    + '<div><dt>待复习</dt><dd>' + due + ' 题</dd></div><div><dt>需强化</dt><dd>' + strengthen + ' 题</dd></div></dl></div>'
    + '<div class="panel-subtitle mastery-foot"><span>本周目标 ' + thisWeek.completed + ' / ' + preferences.weeklyGoal + ' 题</span>'
    + href('本周进度与上周对比', 'plan') + '</div></section>';
}
function advicePanel(list, subject = 'all', showStart = true) {
  const due = sortForReview(list.filter(dueNow));
  const repeated = due.filter(highFrequency);
  const group = skillGroups(list).find(item => item.pending);
  const text = due.length
    ? '今天有 ' + due.length + ' 道到期题' + (repeated.length ? '，其中 ' + repeated.length + ' 道原题已经做错至少两次，组题时会优先安排。' : '。先做完这一轮，再挑一个知识点做变式。')
    : '这个范围今天没有到期题。可以提前重练，或换一个学科。';
  const topic = group ? '<p>目前可以先巩固<strong>' + esc(group.topic) + '</strong>，这个知识点还有 ' + group.pending + ' 道题待巩固。</p>' : '';
  const items = group ? '<button class="text-button" type="button" data-action="topic" data-subject="' + group.subject + '" data-value="' + esc(group.topic) + '">针对练 ' + esc(group.topic) + '</button>' : '';
  return '<section class="panel focus-panel">' + heading('复习建议', 'bulb')
    + '<div class="advice"><p>' + text + '</p>' + topic + '</div><div class="action-row">'
    + (showStart && due.length ? action('开始今日重练', 'today', subject, 'button primary') : '') + items
    + '</div><p class="study-tip">先独立重做，再看解析。最后用一句话记下下次该先想哪一步。</p></section>';
}
function courseEntries() {
  return '<div class="course-grid">' + Object.entries(courses).map(([subject, [name, symbol]]) => {
    const {total, due} = counts(questions.filter(q => q.subject === subject));
    return '<a class="subject-entry ' + subject + '" href="#' + subject + '"><span class="symbol" aria-hidden="true">' + symbol
      + '</span><span><strong>' + name + '</strong><small>' + courseSummaries[subject]
      + '</small><small>错题 ' + total + ' 道 · 待练 ' + due + ' 道</small></span></a>';
  }).join('') + '</div>';
}

function lessonLink(lesson, className, contents) {
  return '<a class="' + className + '" href="' + esc(lesson.url) + '" target="_blank" rel="noopener noreferrer">'
    + contents + '</a>';
}

function lessonPanel(title, items, showSubject = false) {
  return '<section class="panel">' + heading(title, 'book') + '<div class="lesson-grid">'
    + items.map(lesson => lessonLink(lesson, 'lesson-entry',
      (showSubject ? subjectTag(lesson.subject) : '') + '<strong>' + esc(lesson.title)
      + '</strong><span class="muted">' + esc(lesson.detail) + '</span>')).join('')
    + '</div></section>';
}

function textbookPanel(subject) {
  const items = Object.entries(classroomBooks).filter(([id]) => !subject || id === subject);
  if (!items.length) return '';
  return '<section class="panel">' + heading('电子课本', 'book') + '<div class="textbook-list">'
    + items.map(([id, book]) => '<a class="textbook-entry" href="books/?book=' + id + '">'
      + '<img src="books/' + id + '-cover.webp" width="50" height="66" alt="">'
      + '<span><strong>' + esc(book.name) + '</strong><small>' + esc(book.edition) + ' · ' + book.sheets + ' 页</small></span>'
      + '<span class="read-book">在线阅读 ›</span></a>').join('') + '</div></section>';
}

const paperInbox = 'hongren.unit5.inbox.1.';
function paperPracticeLink(q) {
  const match = /^u5paper-([ABG])(\d+)-(\d+)$/.exec(q.id);
  return match ? '<a class="text-button" href="unit5-paper/?paper='+match[1]+'&amp;section='+match[2]+'&amp;items='+match[3]+'&amp;practice=1">'+(match[1]==='G'?'重做语法选择题':'看原卷重做')+'</a>' : '';
}

// Each submission is queued separately so a second tab cannot replace another question's result.
function receivePaperResults() {
  if (editor.open || detail.open || removeDialog.open || session || initialError) return false;
  try {
    const keys=Object.keys(localStorage).filter(k=>k.startsWith(paperInbox)).sort();
    if (!keys.length) return false;
    const newest=readLocal();
    if (newest.error) return false;
    if (newest.raw!==storedData) {
      questions=newest.questions; preferences=newest.preferences; storedData=newest.raw;
    }
    const records=new Map(questions.map(q=>[q.id,q])),handled=[];
    for (const k of keys) {
      const e=JSON.parse(localStorage.getItem(k));
      if (!e || typeof e.correct!=='boolean' || !/^u5paper-[ABG]\d+-\d+$/.test(e.id) || !Number.isFinite(Date.parse(e.time))) continue;
      handled.push(k);
      let q=records.get(e.id);
      if (q?.paperEvent>=k || (!q && e.correct)) continue;
      const day=dayKey(new Date(e.time));
      if (!q) {
        q={id:e.id,subject:'english',source:e.source,topic:e.topic,question:e.prompt,answer:e.answer,explanation:e.tip,
          reason:/阅读/.test(e.topic)?'答案缺少原文依据':/词形|比较级|副词/.test(e.topic)?'词形判断错误':/词汇|语音/.test(e.topic)?'字词辨析错误':'其他',
          note:'第一次作答：'+e.value,sample:false,photoOnly:false,photo:'',variant:null,created:e.time,
          level:0,due:day,history:[],masterySince:day,masteryLog:[]};
      }
      const level=e.correct ? (q.due<=day ? Math.min(q.level+1,intervals.length) : q.level) : 0;
      const due=e.correct ? (q.due<=day ? plusDays(day,reviewRhythms[preferences.rhythm].days[Math.max(0,level-1)]) : q.due) : day;
      const next={...q,level,due,updated:e.time,paperEvent:k,history:[...q.history,{day,correct:e.correct,variant:false}]};
      if(mastered(next)!==mastered(q))next.masteryLog=[...q.masteryLog,{day,mastered:mastered(next)}];
      if(validQuestion(next))records.set(e.id,next);
    }
    if (!handled.length || !persist([...records.values()])) return false;
    handled.forEach(k=>localStorage.removeItem(k));
    return true;
  } catch { return false; }
}

function paperErrorCounts() {
  const counts = {wrong:0, check:0};
  try {
    for (let i=0; i<localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key || !key.startsWith('hongren.unit5.paper.1.')) continue;
      const status = JSON.parse(localStorage.getItem(key) || 'null')?.result?.status;
      if (status === 'wrong' || status === 'check') counts[status]++;
    }
  } catch { /* The paper can still open without browser storage. */ }
  return counts;
}

function englishClassPanel() {
  const counts = paperErrorCounts();
  return '<section class="panel english-class">'+heading('英语期末复习与好卷练习','book')
    + '<div class="lesson-grid">'
    + '<a class="lesson-entry" href="final-english-review/?v=final20261231f"><strong>期末全题型挑战 →</strong><span class="muted">479 道笔试 · 前三题型 234 道 · 灵兽园积分</span></a>'
    + '<a class="lesson-entry" href="unit5-paper/?view=grammar"><strong>先复习第五单元语法 →</strong><span class="muted">词形、课本原句与作文句型</span></a>'
    + '<a class="lesson-entry" href="unit5-paper/?paper=A&amp;resume=1"><strong>继续五单元 A 卷 →</strong><span class="muted">从上次进度接着做，做完一大题即可提交</span></a>'
    + '<a class="lesson-entry" href="unit5-paper/?paper=B&amp;section=1"><strong>B 卷 · 素养培优 →</strong><span class="muted">12 道大题，按卷面顺序边讲边练</span></a>'
    + '<a class="lesson-entry" href="unit5-paper/?view=errors"><strong>试卷错题归纳 →</strong><span class="muted" data-paper-count>待巩固 '+counts.wrong+' 项 · 待老师确认 '+counts.check+' 项</span></a>'
    + '<a class="lesson-entry" href="unit5-paper/?view=vocab"><strong>英语生词本 →</strong><span class="muted">查看标黄的单词、中文释义和试卷原句</span></a>'
    + '<a class="lesson-entry" href="unit5-paper/?view=repair"><strong>练我收藏的词 →</strong><span class="muted">用生词本里的单词玩句子修理铺</span></a>'
    + '</div></section>';
}

function dailyMathPanel() {
  const math = HongrenMathDaily;
  const day = math.dayKey();
  const wallet = window.HongrenRewards;
  let balance;
  try { balance = wallet?.get(); } catch { /* Exercise progress is independent of the wallet. */ }
  const detail = math.challengeDay(day) ? {
    quantity: '反向列式、单位“1”与多步判断',
    mental: '10 道灵活计算与 5 道单位换算'
  } : {
    quantity: '百分数应用与上册其他单元轮练',
    mental: '小数四则、互化、观察约分和单位换算'
  };
  const cards = Object.entries(math.tasks).map(([id, task]) => {
    const run = math.read(id, day);
    const total = math.count(id, run);
    const done = Math.min(run.answers.length, total);
    const submitted = math.isSubmitted(id, run);
    const reviewPending = run.reviewCount > 0 && !run.review?.completed;
    const status = submitted ? (reviewPending ? '待重练错题' : '已完成') : done === total ? '待提交' :
      math.isStarted(run) ? '继续练习' : '开始练习';
    const time = submitted && math.isStarted(run) ? ' · 用时 ' + math.elapsed(run) : '';
    const earned = balance && wallet.mathRewardRecord(balance, id, day);
    if (balance && submitted) math.settleReward(id, day).catch(() => {});
    const reward = '今日已得 ' + math.rewardText(earned?.points ?? 0, earned?.diamonds ?? 0);
    const url = math.link(id, day);
    const restart = id === 'quantity' && (done || math.isStarted(run)) ?
      '<div class="action-row"><a class="text-button" href="' + esc(url + '&restart=1') + '">' +
        (math.canSwitch(id, day, run) ? '做新版数量关系' : '重新练') + '</a></div>' : '';
    return '<div><a class="lesson-entry" data-daily-math="' + id + '" href="' + esc(url) + '"><strong>' + task.title
      + '</strong><span class="muted">' + detail[id] + '</span><span>' + status + ' · '
       + done + ' / ' + total + ' 题' + time + '</span>'
      + (balance ? '<span class="muted">' + reward + '</span>' : '') + '</a>' + restart + '</div>';
  }).join('');
  const rewards = balance ? '<a class="text-button" href="spirit-garden/">灵兽园 · ' +
    esc(balance.points) + ' 积分 · ' + esc(balance.diamonds) + ' 钻石</a>' : '';
  return '<section class="panel" id="daily-math-tasks">' + heading('每日必做', 'calendar', rewards)
    + (balance ? '<p class="panel-subtitle">' + math.rewardRule() + '</p>' : '')
    + '<div class="lesson-grid">' + cards + '</div></section>';
}

function refreshDailyMath() {
  const existing = document.querySelector('#daily-math-tasks');
  if (existing && document.visibilityState === 'visible') existing.outerHTML = dailyMathPanel();
}

function renderHome() {
  const allDue = questions.filter(dueNow);
  const focusDue = sortForReview(allDue.filter(q => matchesSubject(q, homeSubject)));
  const sampleCount = questions.filter(q => q.sample).length;
  const tonight = dayKey() === '2026-12-04';
  const summary = tonight ? '今晚接着做英语第五单元 A 卷，最后练一轮生词本里收藏的词。' : allDue.length
    ? '今天有 ' + allDue.length + ' 道题到期，可以先自己重做一遍。'
    : '这周先练百分数化分数，再用线段图找出单位「1」。';
  const start = tonight ? '<a class="button primary" href="unit5-paper/?paper=A&amp;resume=1">继续五单元 A 卷 →</a>' : allDue.length
    ? action(icon('play') + '开始今日重练', 'today', 'all', 'button primary')
    : lessonLink(lessons.detective, 'button primary', icon('play') + '练习百分数');
  return dailyMathPanel() + '<section class="hero"><div class="hero-copy"><p class="hero-meta">' + icon('calendar') + dayText(dayKey()) + '</p>'
    + '<h2>宏仁，今天复习什么？</h2><p>' + summary + '</p>'
    + '<div class="action-row hero-actions">' + start + '<a class="button secondary" href="spirit-garden/">打卡与灵兽园</a>'
    + '<a class="button secondary" href="swap-x/?v=math-fixes1">把 x 换个位置</a></div>'
    + '</div><div class="sketch" aria-hidden="true"><div class="sketch-back"></div><div class="sketch-paper"><span>A</span><span>B</span><span>C</span><span>D</span><span>E</span></div><div class="sketch-pencil"></div></div></section>'
    + '<section class="panel">' + heading('学科入口', 'book') + courseEntries() + '</section>'
    + textbookPanel()
    + lessonPanel('最近在学', recentLessons, true)
    + (sampleCount ? '<p class="sample-caption">当前统计含 ' + sampleCount + ' 道试练题。' + href('管理试练题', 'backup') + '</p>' : '')
    + statsMarkup()
    + '<div class="home-grid overview-grid">' + masteryPanel(questions) + advicePanel(questions,'all',false) + '</div>'
    + '<section class="panel">' + heading('待复习错题（' + focusDue.length + ' 题）', 'clock', subjectSelector('筛选学科','home-subject',homeSubject))
    + ((showAllHome ? focusDue : focusDue.slice(0, 8)).map(q => renderRecord(q, true)).join('')
      || '<p class="empty">' + (questions.length ? '所选学科今天没有待练题。' : '录入第一道错题后，可在这里查看待复习的题。') + '</p>')
    + (focusDue.length > 8 ? action(showAllHome ? '收起列表' : '展开全部待练题', 'toggle-home', '', 'text-button') : '') + '</section>';
}

function renderRecord(q, showSubject = false) {
  return '<article class="record"><div>'
    + action(esc(labelFor(q)), 'detail', q.id, 'question-link')
    + '<div class="row-meta">' + (showSubject ? subjectTag(q.subject) : '') + statusTag(q)
    + (highFrequency(q) ? '<span class="status-tag reinforce">高频错题</span>' : '') + '<span>' + esc(q.topic)
    + '</span><span>' + esc(q.reason) + '</span>' + (q.source ? '<span>' + esc(q.source) + '</span>' : '')
    + '<span>添加于 ' + dayKey(new Date(q.created)) + '</span></div></div><div class="record-actions">'
    + paperPracticeLink(q) + action('重练', 'single', q.id, 'text-button')
    + (q.variant ? action('练变式', 'variant', q.id, 'text-button') : '')
    + action(mastered(q) ? '取消已掌握' : '标记已掌握', 'mastery', q.id, 'text-button')
    + action('编辑', 'edit', q.id, 'text-button') + action('删除', 'remove', q.id, 'text-button remove-link') + '</div></article>';
}
function stepsPanel(subject, filter) {
  const cards = stepsBySubject[subject];
  const [name, example, steps] = cards[filter.card];
  const cardTabs = cards.length > 1 ? tabs(cards.map(([title],i) => [String(i),title]),String(filter.card),'step-card') : '';
  const title = subject === 'chinese' ? '字词、阅读与习作练习' : '解题步骤卡';
  return '<section class="panel">' + heading(title, 'file')
    + cardTabs + '<h3 class="step-title">' + name + '</h3><p class="step-example">' + example + '</p>'
    + '<ol class="steps">' + steps.map(([title,detail],i) =>
      '<li><details' + (i === 0 ? ' open' : '') + '><summary>' + title + '</summary><p>' + detail + '</p></details></li>'
    ).join('') + '</ol></section>';
}
function renderSubject(subject) {
  const filter = subjectFilters[subject];
  const all = questions.filter(q => q.subject === subject);
  const count = counts(all);
  const states = [['all','全部 ' + count.total], ['due','待复习 ' + count.due], ['complete','已掌握 ' + count.complete], ['reinforce','需强化 ' + count.strengthen]];
  const matches = {all:() => true, due:dueNow, complete:mastered, reinforce:needsWork};
  const query = filter.search.trim().toLowerCase();
  const list = sortedRecords(all.filter(matches[filter.status])
    .filter(q => [q.question,q.topic,q.source,q.reason,q.note].some(t => t.toLowerCase().includes(query))), filter.sort);
  const topicCards = reviewTopics[subject].map(([title,formula,explain]) =>
    '<article class="knowledge"><h3>' + title + '</h3><p class="formula">' + formula + '</p><p class="muted">' + explain + '</p>'
    + (all.some(q => q.topic === title) ? action('练这个知识点', 'topic', title, 'text-button') : '') + '</article>');
  const knowledge = '<section class="panel">' + heading(subjectNames[subject] + '知识角', 'book')
    + '<div class="knowledge-grid">' + topicCards.slice(0,4).join('') + '</div>'
    + (topicCards.length > 4 ? '<details class="note-box"><summary>更多公式和知识点</summary><div class="knowledge-grid">'
      + topicCards.slice(4).join('') + '</div></details>' : '') + '</section>';
  const subjectLessons = Object.values(lessons).filter(lesson => lesson.subject === subject && lesson !== lessons.unitFivePaper);
  return (subject === 'english' ? englishClassPanel() : '') + textbookPanel(subject)
    + (subjectLessons.length ? lessonPanel('课堂与练习', subjectLessons) : '')
    + '<div class="subject-summary">' + [
    ['该科错题', count.total + ' 题'], ['待复习',count.due + ' 题'],
    ['已掌握',count.complete + ' 题'], ['掌握率',count.total ? percent(count.complete,count.total) + '%' : '—']
  ].map(([label,value]) => '<div class="stat"><span class="stat-top">' + label + '</span><strong class="stat-value">' + value + '</strong></div>').join('') + '</div>'
    + advicePanel(all, subject)
    + '<div class="home-grid study-grid">' + knowledge + stepsPanel(subject,filter) + '</div>'
    + '<section class="panel">' + heading('错题列表', 'layers', action('本学科重练', 'course', subject))
    + '<div class="toolbar">' + tabs(states,filter.status,'subject-status')
    + '<form id="search-form" class="search-bar"><input type="search" name="query" aria-label="搜索题目和知识点" placeholder="搜索题目或知识点" maxlength="120" value="' + esc(filter.search) + '"><button class="button secondary" type="submit">搜索</button></form>'
    + '<label>排序<select data-control="subject-sort">' + options([['newest','按添加时间（最新）'],['oldest','按添加时间（最早）'],['due','按复习日期'],['frequency','按出错次数']],filter.sort) + '</select></label></div>'
    + (list.map(q => renderRecord(q)).join('') || '<p class="empty">' + (all.length ? '没有符合当前筛选的题目。' : '还没有错题，录入一道就能开始练习。') + '</p>') + '</section>';
}

function available(scope = reviewFilter.scope, subject = reviewFilter.subject) {
  const list = questions.filter(q => matchesSubject(q,subject));
  const scopeTests = {due:dueNow, all:() => true, reinforce:needsWork, high:highFrequency};
  return sortForReview(list.filter(scopeTests[scope]));
}
function pickRound(items, variant = false) {
  startRound(preferences.batch ? items.slice(0, preferences.batch) : items, variant);
}
function renderReviewMenu() {
  const list = available();
  return '<div class="home-grid study-grid"><section class="panel">' + heading('选择复习范围', 'target')
    + '<div class="review-options"><fieldset><legend>学科</legend>'
    + tabs(subjectChoices, reviewFilter.subject, 'review-subject')
    + '</fieldset><fieldset><legend>范围</legend>' + tabs([
      ['due','今日到期 ' + available('due').length], ['all','全部错题 ' + available('all').length],
      ['reinforce','需强化 ' + available('reinforce').length], ['high','高频错题 ' + available('high').length]
    ], reviewFilter.scope, 'review-scope') + '</fieldset></div>'
    + '<p class="muted">当前范围 ' + list.length + ' 题，本轮安排 ' + (preferences.batch ? Math.min(list.length,preferences.batch) : list.length) + ' 题。</p>'
    + '<div class="action-row"><button type="button" class="button primary" data-action="start"' + (list.length ? '' : ' disabled') + '>' + icon('play') + '开始一轮</button>'
    + href('进入举一反三', 'variants', 'button secondary') + '</div></section>' + advicePanel(questions.filter(q => matchesSubject(q, reviewFilter.subject)),reviewFilter.subject) + '</div>'
    + weeklyProgress();
}
function variantList() {
  return sortForReview(questions.filter(q => q.variant && matchesSubject(q,variantFilter.subject)
    && (!variantFilter.topic || q.topic === variantFilter.topic)));
}
function renderVariants() {
  const candidates = questions.filter(q => q.variant && matchesSubject(q,variantFilter.subject));
  const topics = [...new Set(candidates.map(q => q.topic))].sort((a,b) => a.localeCompare(b,'zh-CN'));
  const list = variantList();
  return '<section class="panel">' + heading('按知识点练变式', 'layers') + '<p class="panel-subtitle">每道变式都关联它的原题。变式练习单独记录，原题复习日期按原题表现安排。</p>'
    + '<div class="toolbar">' + subjectSelector('学科','variant-subject',variantFilter.subject)
    + '<label>知识点<select data-control="variant-topic">' + options([['','全部知识点'],...topics.map(topic => [topic,topic])],variantFilter.topic)
    + '</select></label></div><p>找到 ' + list.length + ' 道变式题。</p>'
    + (list.length ? '<div class="action-row">' + action('开始变式练习','start-variants','','button primary') + '</div>' : '<p class="empty">编辑一道错题，就能为它添加变式。</p>') + '</section>'
    + (list.length ? '<section class="panel">' + heading('变式题清单','file') + list.map(q => '<article class="record"><div><strong class="text-block">' + esc(q.variant[0]) + '</strong>'
    + '<div class="row-meta">' + subjectTag(q.subject) + '<span>' + esc(q.topic) + '</span></div></div><div class="record-actions">'
    + action('查看原题','detail',q.id,'text-button') + action('练这道变式','variant',q.id,'text-button') + '</div></article>').join('') + '</section>' : '');
}
function renderPhoto(q) {
  return q.photo ? '<img class="practice-photo" src="' + esc(q.photo) + '" alt="题目照片">' : '';
}
function renderSolution(answer, explanation) {
  return '<div class="solution" tabindex="-1"><p><strong>参考答案</strong></p><p class="text-block">' + esc(answer || '还没有录入答案。') + '</p>'
    + (explanation ? '<p><strong>解析</strong></p><p class="text-block">' + esc(explanation) + '</p>' : '') + '</div>';
}
function renderNotes(q) {
  return '<details class="note-box"' + (q.note ? ' open' : '') + '><summary>我的笔记</summary><form class="note-form" data-id="' + esc(q.id)
    + '"><textarea rows="2" name="note" aria-label="我的笔记" maxlength="2000" placeholder="记下下一次要先想到的步骤">' + esc(q.note)
    + '</textarea><button class="text-button" type="submit">保存笔记</button></form></details>';
}
function renderPractice() {
  const {items, index, correct, missed, variant, revealed, answer} = session;
  const size = items.length;
  if (index >= size) {
    return '<section class="panel">' + heading('这一轮练完了', 'check') + '<p>完成 ' + size + ' 题，做对 ' + correct + ' 题，还需巩固 ' + missed.length + ' 题。</p>'
      + '<div class="action-row">' + (missed.length ? action('一键重练本轮错题', 'retry', '', 'button primary') : '')
      + action('再练这一轮', 'repeat') + action('重新选题', 'end') + '</div></section>';
  }
  const q = getQuestion(items[index]);
  const chapter = variant ? q.variant : [q.photoOnly ? '请看题目照片。' : q.question, q.answer, q.explanation];
  return '<section class="panel practice-panel">' + heading(variant ? '举一反三' : '原题重练', 'target', action('结束本轮', 'end', '', 'text-button'))
    + '<div class="practice-progress"><span class="nowrap">第 ' + (index + 1) + ' / ' + size + ' 题</span><progress aria-label="本轮进度" max="' + size + '" value="' + index + '"></progress></div>'
    + '<div class="row-meta">' + subjectTag(q.subject) + '<span>' + esc(q.topic) + '</span>' + (q.sample ? '<span>试练题</span>' : '') + '</div>'
    + '<p class="practice-question text-block">' + esc(chapter[0]) + '</p>' + (variant ? '' : renderPhoto(q) + paperPracticeLink(q))
    + '<label>我的作答<textarea id="practice-answer" rows="3" maxlength="2500" placeholder="可以在这里写，也可以先在纸上做"'
    + (revealed ? ' readonly' : '') + '>' + esc(answer) + '</textarea></label>'
    + (revealed ? renderSolution(chapter[1], chapter[2])
      + '<div class="action-row">' + action('我做对了', 'grade', 'correct', 'button primary')
      + action('还要再练', 'grade', 'missed', 'button negative') + '</div>'
      : '<div class="action-row">' + action('看答案和解析', 'reveal', '', 'button primary') + '</div>')
    + renderNotes(q) + '</section>';
}
function skillGroups(list) {
  const groups = new Map();
  for (const q of list) {
    const id = q.subject + '|' + q.topic;
    const group = groups.get(id) || {subject:q.subject, topic:q.topic, pending:0, errors:0, overdue:0, strengthen:0};
    group.pending += Number(!mastered(q));
    group.errors += wrongCount(q);
    group.overdue += Number(dueNow(q));
    group.strengthen += Number(needsWork(q));
    groups.set(id, group);
  }
  return [...groups.values()].sort((a,b) => b.strengthen - a.strengthen || b.errors - a.errors
    || b.overdue - a.overdue || b.pending - a.pending || a.topic.localeCompare(b.topic, 'zh-CN'));
}
function renderAnalysis() {
  const allEntries = questions.flatMap(originalHistory);
  const accuracy = allEntries.length ? percent(allEntries.filter(event => event.correct).length, allEntries.length) + '%' : '暂无记录';
  const countRows = reasons.map(reason => [reason, questions.filter(q => q.reason === reason).length])
    .filter(([,n]) => n).sort((a,b) => b[1] - a[1]);
  const topics = skillGroups(questions).filter(group => group.pending || group.errors);
  return '<div class="home-grid study-grid"><section class="panel">' + heading('错因分布', 'chart')
    + '<p class="panel-subtitle">按录入时标记的错因统计。原题重练正确率为 <strong>' + accuracy + '</strong>。</p>'
    + (countRows.map(([name,count]) => '<div class="stat-row"><span>' + name + '</span><progress aria-label="' + name
      + '" max="' + questions.length + '" value="' + count + '"></progress><span class="muted">' + count + ' 题</span></div>').join('')
      || '<p class="empty">录入错题后，就能看到错因分布。</p>') + '</section>'
    + '<section class="panel">' + heading('需要巩固的知识点', 'target') + '<p class="panel-subtitle">优先显示需强化和反复出错的知识点。</p>'
    + (topics.map(group => '<div class="plan-row"><div><strong class="text-block">' + esc(group.topic) + '</strong><p class="plan-topic">'
      + subjectNames[group.subject] + ' · ' + group.pending + ' 题待巩固 · 重练错 ' + group.errors + ' 次</p></div>'
      + '<button class="text-button nowrap" type="button" data-action="topic" data-subject="' + group.subject + '" data-value="' + esc(group.topic) + '">针对练</button></div>').join('')
      || '<p class="empty">暂时没有需要巩固的知识点。</p>') + '</section></div>'
    + '<section class="panel">' + heading('各科掌握情况', 'book') + courseEntries() + '</section>';
}
function renderPlan() {
  const today = dayKey();
  const due = sortForReview(questions.filter(dueNow));
  const upcoming = new Map();
  for (const q of sortForReview(questions.filter(q => !dueNow(q)))) {
    if (!upcoming.has(q.due)) upcoming.set(q.due, []);
    upcoming.get(q.due).push(q);
  }
  const practicedToday = questions.filter(q => originalHistory(q).some(event => event.day === today)).length;
  const timeline = [...upcoming].map(([date,items]) =>
    '<details class="agenda"><summary><strong>' + dayText(date) + '</strong><span class="status-tag later">' + items.length + ' 题</span></summary>'
    + items.map(q => '<div class="agenda-item">' + subjectTag(q.subject) + action(esc(labelFor(q)),'detail',q.id,'question-link') + '</div>').join('') + '</details>'
  ).join('');
  return '<div class="stack"><section class="panel">' + heading('今日复习提醒', 'calendar')
    + '<p>今天练过 ' + practicedToday + ' 道原题，还有 ' + due.length + ' 道到期题待练。日期按北京时间计算。</p>'
    + (due.length ? '<div class="action-row">' + action('开始今日重练', 'today', 'all', 'button primary') + '</div>' : '')
    + '</section>' + weeklyProgress() + '<section class="panel">' + heading('接下来的复习', 'clock')
    + '<p class="panel-subtitle">点开日期查看题目。在「编辑错题」中可以调整单题的下次复习日期。</p>'
    + (timeline || '<p class="empty">安排下次复习后，这里会显示日期。</p>') + '</section></div>';
}
function renderSettings() {
  const schedule = reviewRhythms[preferences.rhythm].days.join('、');
  return '<section class="panel settings-panel">' + heading('设置学习偏好', 'settings')
    + '<form id="settings-form"><div class="settings-fields">'
    + '<label>每周原题重练目标<input name="weeklyGoal" type="number" min="1" max="200" step="1" required value="' + preferences.weeklyGoal + '"><small>同一道原题一周只计一次。</small></label>'
    + '<label>每轮题量<select name="batch">' + options(roundSizes.map(n => [n,n ? n + ' 题' : '当前范围全部题目']),preferences.batch) + '</select><small>适用于按范围开始的原题和变式练习。</small></label>'
    + '<label>重练默认学科<select name="defaultSubject">' + options(subjectChoices,preferences.defaultSubject) + '</select><small>进入错题重练和举一反三时的默认范围。</small></label>'
    + '<label>间隔复习节奏<select name="rhythm">' + options(Object.entries(reviewRhythms).map(([id,spec]) => [id,spec.label + '（' + spec.days.join('/') + ' 天）']),preferences.rhythm)
    + '</select><small>用于下一次作答排期，已有的日期仍可在错题里调整。</small></label></div>'
    + '<p class="panel-subtitle">当前复习节奏为 ' + schedule + ' 天。做错安排次日重练。</p>'
    + '<button class="button primary" type="submit">保存偏好</button></form></section>';
}
function saveSettings(form) {
  const data = new FormData(form);
  const prefs = {
    weeklyGoal:Number(data.get('weeklyGoal')), batch:Number(data.get('batch')),
    defaultSubject:data.get('defaultSubject'), rhythm:data.get('rhythm')
  };
  if (!validPreferences(prefs)) {
    notify('请填写 1 到 200 之间的目标题数，并检查各项选项。', true);
    return;
  }
  if (!persist(questions, {prefs})) return;
  reviewFilter.subject = preferences.defaultSubject;
  variantFilter.subject = preferences.defaultSubject;
  variantFilter.topic = '';
  render();
  view.querySelector('button[type=submit]')?.focus();
  notify('学习偏好已保存。');
}
function renderBackup() {
  const examples = questions.filter(q => q.sample).length;
  return '<section class="panel">' + heading('保存和转移练习记录', 'archive')
    + '<p class="muted">错题、照片、笔记和复习记录保存在当前浏览器。换设备时先下载 JSON 备份，再在新设备导入。</p>'
    + '<div class="download-list"><div class="download-row"><div><strong>备份全部数据</strong><p class="muted">包含题目照片、变式题、复习记录和偏好，可以重新导入。</p></div>'
    + action('下载 JSON', 'export-json') + '</div><div class="download-row"><div><strong>导入备份</strong><p class="muted">与已有记录合并，相同题目保留较新版本。新浏览器直接恢复备份。</p></div>'
    + '<input type="file" id="import-file" accept=".json,application/json" hidden>' + action('选择文件', 'import') + '</div><div class="download-row"><div><strong>导出错题清单</strong><p class="muted">包含题目、错因、答案、笔记和下次复习日期，可用 Excel 打开。</p></div>'
    + action('下载 CSV', 'export-csv') + '</div>'
    + '<div class="download-row"><div><strong>试练题</strong><p class="muted">'
    + (examples ? '已载入 ' + examples + ' 道试练题。可以一次移除。' : '加载四道例题，体验三科错题重练、变式题和进度统计。')
    + '</p></div>' + (examples ? action('移除试练题', 'remove-samples', '', 'button negative')
      : action('载入试练题', 'load-samples')) + '</div>'
    + '</div></section>';
}
function render() {
  const dueCount = questions.filter(dueNow).length;
  const navCount = document.querySelector('#nav-count');
  navCount.hidden = !dueCount;
  navCount.textContent = dueCount;
  document.querySelectorAll('[data-page]').forEach(link => {
    if (link.dataset.page === page) link.setAttribute('aria-current','page');
    else link.removeAttribute('aria-current');
  });
  document.querySelector('#page-title').textContent = pages[page];
  const subtitles = {
    home: '课堂练习、错题重练与复习进度', review: '先独立作答，再看解析', ...courseSummaries,
    analysis: '按错因和知识点回看练习', variants: '按学科和知识点集中练习',
    plan: '回看今天的任务和下次复习日期', settings:'每周目标、题量和复习节奏',
    backup: '下载记录，或把记录带到另一台设备'
  };
  document.querySelector('#page-subtitle').textContent = subtitles[page] || '错题、知识角与解题步骤';
  const pagesToRender = {
    home:renderHome, review:() => session ? renderPractice() : renderReviewMenu(), analysis:renderAnalysis,
    variants:() => session ? renderPractice() : renderVariants(), plan:renderPlan, settings:renderSettings, backup:renderBackup
  };
  const markup = hasSubject(page) ? renderSubject(page) : pagesToRender[page]();
  view.innerHTML = (initialError ? '<p class="panel error" role="alert">' + esc(initialError) + '</p>' : '') + markup;
}
function route() {
  const hash = location.hash.slice(1);
  const next = Object.hasOwn(pages, hash) ? hash : 'home';
  if (next === page) return;
  const previous = page;
  receivePaperResults();
  page = next;
  if (session && page !== (session.variant ? 'variants' : 'review')) session = null;
  render();
  if (previous) {
    window.scrollTo(0, 0);
    main.focus({preventScroll:true});
  }
}
function startRound(items, variant = false) {
  if (!items.length) {
    notify('这个范围目前没有可以重练的题目。');
    return;
  }
  session = {items:items.map(q => q.id), index:0, correct:0, missed:[], variant, revealed:false, answer:''};
  const destination = variant ? 'variants' : 'review';
  if (page === destination) {
    render();
    main.focus();
  } else {
    location.hash = destination;
  }
}
function reveal() {
  if (!session || session.revealed || session.index >= session.items.length) return;
  session.revealed = true;
  render();
  view.querySelector('.solution').focus();
}
function grade(result) {
  if (!session?.revealed || session.index >= session.items.length) return;
  const q = getQuestion(session.items[session.index]);
  const today = dayKey();
  const correct = result === 'correct';
  const fields = {history:[...q.history, {day:today, correct, variant:session.variant}]};
  if (!session.variant && (!correct || dueNow(q))) {
    fields.level = correct ? Math.min(q.level + 1, intervals.length) : 0;
    const schedule = reviewRhythms[preferences.rhythm].days;
    fields.due = plusDays(today, correct ? schedule[fields.level - 1] : 1);
  }
  if (!updateQuestion(q.id, fields)) return;
  if (!session.variant && !q.sample) window.HongrenRewards.markTask('review').catch(() => {});
  if (correct) session.correct++;
  else session.missed.push(q.id);
  session.index++;
  session.revealed = false;
  session.answer = '';
  render();
  view.querySelector('h2')?.setAttribute('tabindex', '-1');
  view.querySelector('h2')?.focus();
}

function openDetail(id) {
  const q = getQuestion(id);
  if (!q) return;
  document.querySelector('#detail-content').innerHTML = '<div class="dialog-heading"><h2 id="detail-title">' + esc(q.topic)
    + '</h2><button type="button" class="icon-button" aria-label="关闭" data-action="close">' + icon('close') + '</button></div>'
    + '<div class="row-meta">' + subjectTag(q.subject) + statusTag(q) + '<span>' + esc(q.reason) + '</span>'
    + (q.source ? '<span>' + esc(q.source) + '</span>' : '') + '</div>'
    + (q.question ? '<p class="practice-question text-block">' + esc(q.question) + '</p>' : '') + renderPhoto(q) + paperPracticeLink(q)
    + '<p class="muted">下次复习：' + dayText(q.due) + ' · 已连续通过 ' + q.level + ' 次到期复习（最多累计 5 次）</p>'
    + '<details class="note-box"><summary>答案和解析</summary>' + renderSolution(q.answer,q.explanation) + '</details>' + renderNotes(q)
    + '<div class="action-row">' + action('重练原题', 'single', q.id, 'button primary')
    + (q.variant ? action('练变式', 'variant', q.id) : '') + action(mastered(q) ? '取消已掌握' : '标记已掌握', 'mastery', q.id)
    + action('编辑', 'edit', q.id) + action('删除', 'remove', q.id, 'button negative') + '</div>';
  if (!detail.open) detail.showModal();
}
function fillTopics(subject) {
  const topics = new Set([...reviewTopics[subject].map(([topic]) => topic), ...questions.filter(q => q.subject === subject).map(q => q.topic)]);
  document.querySelector('#topics').innerHTML = [...topics].map(topic => '<option value="' + esc(topic) + '"></option>').join('');
}
function refreshPhotoEditor() {
  const photo = editContext.photo;
  const active = Boolean(form.elements.photo.files.length || photo);
  if (!active) form.elements.photoOnly.checked = false;
  form.elements.photoOnly.disabled = !active;
  form.elements.question.required = !form.elements.photoOnly.checked;
  document.querySelector('#photo-current').innerHTML = photo ? '<img src="' + esc(photo) + '" alt="当前题目照片">'
    + action('移除原照片', 'clear-photo', '', 'text-button') : '';
}
function openEditor(q) {
  if (detail.open) detail.close();
  editContext = {id:q?.id, photo:q?.photo || ''};
  form.reset();
  form.elements.subject.value = q?.subject || (hasSubject(page) ? page : (preferences.defaultSubject === 'all' ? 'math' : preferences.defaultSubject));
  form.elements.due.value = q?.due || dayKey();
  fillTopics(form.elements.subject.value);
  form.elements.reason.value = q?.reason || reasons[0];
  for (const name of ['topic','source','question','answer','explanation','note']) form.elements[name].value = q?.[name] || '';
  form.elements.photoOnly.checked = Boolean(q?.photoOnly);
  form.elements.variantQuestion.value = q?.variant?.[0] || '';
  form.elements.variantAnswer.value = q?.variant?.[1] || '';
  form.elements.variantExplanation.value = q?.variant?.[2] || '';
  form.querySelector('.variant-form').open = Boolean(q?.variant);
  document.querySelector('#editor-title').textContent = q ? '编辑错题' : '录入错题';
  document.querySelector('#form-error').textContent = '';
  refreshPhotoEditor();
  editor.showModal();
}
async function compressPhoto(file) {
  if (!/^image\/(png|jpeg|webp|gif)$/.test(file.type) || file.size > 16 * 1024 * 1024) {
    throw new Error('请选择 16 MB 以内的 JPG、PNG、WebP 或 GIF 图片。');
  }
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    for (const [maxSide,quality] of [[1500,.79],[1250,.69],[1000,.6],[800,.55]]) {
      const scale = Math.min(1, maxSide / Math.max(image.width, image.height));
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      const context = canvas.getContext('2d');
      context.fillStyle = 'white';
      context.fillRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const data = canvas.toDataURL('image/jpeg', quality);
      if (data.length <= 360000) return data;
    }
    throw new Error('这张照片压缩后仍太大，请先裁剪到题目范围。');
  } finally {
    URL.revokeObjectURL(url);
  }
}
async function saveEditor(event) {
  event.preventDefault();
  const error = document.querySelector('#form-error');
  const save = form.querySelector('[type=submit]');
  const current = editContext;
  const data = new FormData(form);
  const field = key => String(data.get(key) ?? '').trim();
  error.textContent = '';
  if (!field('topic') || (!data.has('photoOnly') && !field('question'))) {
    error.textContent = '请填写知识点和题目，或用照片作题干。';
    return;
  }
  const variant = ['variantQuestion', 'variantAnswer', 'variantExplanation'].map(field);
  if (!variant[0] && (variant[1] || variant[2])) {
    error.textContent = '请填写变式题目。';
    return;
  }
  save.disabled = true;
  try {
    let photo = current.photo;
    const file = data.get('photo');
    if (file?.size) photo = await compressPhoto(file);
    if (current !== editContext || !editor.open) return;
    const fields = {
      subject:field('subject'), topic:field('topic'), reason:field('reason'), source:field('source'),
      question:field('question'), answer:field('answer'), explanation:field('explanation'), note:field('note'),
      variant:variant[0] ? variant : null, photo, photoOnly:data.has('photoOnly'), due:field('due')
    };
    if (fields.photoOnly && !photo) {
      error.textContent = '请先上传原题照片。';
      return;
    }
    if (!isDay(fields.due)) {
      error.textContent = '请选择有效的下次复习日期。';
      return;
    }
    const now = new Date().toISOString();
    const saved = current.id ? updateQuestion(current.id, fields) : persist([{
      ...fields, id:globalThis.crypto?.randomUUID?.() || 'q-' + Date.now() + '-' + Math.random().toString(36).slice(2),
      sample:false, level:0, created:now, updated:now, history:[], masterySince:dayKey(), masteryLog:[]
    }, ...questions]);
    if (!saved) {
      error.textContent = toast.textContent;
      return;
    }
    editor.close();
    render();
    notify('错题已保存。');
  } catch (failure) {
    error.textContent = failure instanceof Error && /^(这张|请选择)/.test(failure.message)
      ? failure.message : '无法读取这张照片，请换一张清晰的 JPG、PNG 或 WebP 图片。';
  } finally {
    save.disabled = false;
  }
}
function exportFile(content, type, name) {
  const url = URL.createObjectURL(new Blob([content], {type}));
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.hidden = true;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 3000);
}
function exportCSV() {
  const rows = [['学科','知识点','题目','答案','解析','错因','来源','笔记','掌握状态','下次复习']];
  for (const q of questions) {
    rows.push([subjectNames[q.subject],q.topic,q.question || '题目照片见 JSON 备份',q.answer,q.explanation,q.reason,q.source,q.note,
      mastered(q) ? '已掌握' : needsWork(q) ? '需强化' : '待巩固',q.due]);
  }
  const csvCell = value => {
    const safe = /^[\t\r\n]|^[\s\u3000]*[=+@-]/.test(value) ? "'" + value : value;
    return '"' + safe.replaceAll('"', '""') + '"';
  };
  exportFile('\ufeff' + rows.map(row => row.map(csvCell).join(',')).join('\r\n'), 'text/csv;charset=utf-8', 'hongren-wrong-questions-' + dayKey() + '.csv');
}
async function importBackup(file) {
  if (file.size > 9 * 1024 * 1024) {
    notify('备份文件太大，请选择 9 MB 以内的 JSON 文件。', true);
    return;
  }
  try {
    const data = JSON.parse(await file.text());
    if (!data || data.app !== 'hongren-study-desk' || data.version !== 1
      || (data.preferences !== undefined && !validPreferences(data.preferences))
      || !Array.isArray(data.questions) || !data.questions.every(validQuestion)
      || new Set(data.questions.map(q => q.id)).size !== data.questions.length) {
      throw new Error('Invalid backup');
    }
    const existingQuestions = storedData === null ? [] : questions;
    const merged = new Map(existingQuestions.map(q => [q.id, q]));
    let changed = 0;
    for (const q of data.questions) {
      const existing = merged.get(q.id);
      if (!existing || Date.parse(q.updated) > Date.parse(existing.updated)) {
        merged.set(q.id, withMasteryHistory(q));
        changed++;
      }
    }
    if (persist([...merged.values()], {recover:true, prefs:data.preferences || preferences})) {
      reviewFilter.subject = preferences.defaultSubject;
      variantFilter.subject = preferences.defaultSubject;
      variantFilter.topic = '';
      render();
      notify('已导入备份，新增或更新 ' + changed + ' 道题。');
    }
  } catch {
    notify('无法导入。请选择从这个工作台下载的完整 JSON 备份。', true);
  }
}
function openRemoval(id) {
  if (detail.open) detail.close();
  removeId = id;
  const sampleRemoval = id === 'samples';
  removeDialog.querySelector('h2').textContent = sampleRemoval ? '移除全部试练题？' : '删除这道错题？';
  removeDialog.querySelector('p').textContent = sampleRemoval ? '试练题及其笔记和练习记录会一起移除。' : '题目、笔记和它的练习记录会一起删除。';
  removeDialog.querySelector('[data-action=confirm-remove]').textContent = sampleRemoval ? '移除试练题' : '删除错题';
  removeDialog.showModal();
}
function updateFilter(button, apply) {
  apply();
  render();
  [...view.querySelectorAll('.tab')].find(element =>
    element.dataset.action === button.dataset.action && element.dataset.value === button.dataset.value)?.focus();
}

const handlers = {
  add:() => openEditor(),
  close:button => button.closest('dialog')?.close(),
  detail:(_, id) => openDetail(id),
  edit:(_, id) => openEditor(getQuestion(id)),
  remove:(_, id) => openRemoval(id),
  'load-samples':() => {
    const samples = makeSamples().filter(sample => !getQuestion(sample.id));
    if (!samples.length || !persist([...questions, ...samples])) return;
    render();
    notify('已载入 ' + samples.length + ' 道试练题。');
  },
  'remove-samples':() => openRemoval('samples'),
  'confirm-remove':() => {
    const removingSamples = removeId === 'samples';
    if (!persist(questions.filter(q => removingSamples ? !q.sample : q.id !== removeId))) return;
    removeDialog.close();
    render();
    notify(removingSamples ? '已移除试练题。' : '错题已删除。');
  },
  'clear-photo':() => { editContext.photo = ''; refreshPhotoEditor(); },
  today:(_, subject = 'all') => {
    Object.assign(reviewFilter, {scope:'due', subject:subject || 'all'});
    pickRound(available());
  },
  mastery:(_, id) => changeMastery(getQuestion(id)),
  'toggle-home':() => {
    showAllHome = !showAllHome;
    render();
    view.querySelector('[data-action=toggle-home]')?.focus();
  },
  course:(_, subject) => {
    Object.assign(reviewFilter, {scope:'due', subject});
    location.hash = 'review';
  },
  topic:(button, topic) => {
    const subject = button.dataset.subject || page;
    pickRound(sortForReview(questions.filter(q => q.subject === subject && q.topic === topic)));
  },
  single:(_, id) => {
    if (detail.open) detail.close();
    startRound([getQuestion(id)]);
  },
  variant:(_, id) => {
    if (detail.open) detail.close();
    startRound([getQuestion(id)], true);
  },
  'subject-status':(button, status) => updateFilter(button, () => { subjectFilters[page].status = status; }),
  'review-subject':(button, subject) => updateFilter(button, () => { reviewFilter.subject = subject; }),
  'review-scope':(button, scope) => updateFilter(button, () => { reviewFilter.scope = scope; }),
  'step-card':(button, index) => updateFilter(button, () => { subjectFilters[page].card = Number(index); }),
  start:() => pickRound(available()),
  'start-variants':() => pickRound(variantList(), true),
  reveal,
  grade:(_, result) => grade(result),
  retry:() => startRound(session.missed.map(getQuestion), session.variant),
  repeat:() => startRound(session.items.map(getQuestion), session.variant),
  end:() => { session = null; render(); main.focus(); },
  'export-json':() => exportFile(JSON.stringify({app:'hongren-study-desk',version:1, questions, preferences}, null, 2),
    'application/json', 'hongren-study-backup-' + dayKey() + '.json'),
  'export-csv':exportCSV,
  import:() => document.querySelector('#import-file').click()
};

document.querySelector('#subject-nav').innerHTML = '<p class="nav-label">学科</p>' + Object.entries(courses)
  .map(([id,[name,symbol]]) => '<a href="#' + id + '" data-page="' + id + '"><span class="letter-icon" aria-hidden="true">' + symbol + '</span>' + name + '</a>').join('');
document.querySelectorAll('[data-icon]').forEach(element => { element.innerHTML = htmlIcon(element.dataset.icon); });
form.elements.subject.innerHTML = options(Object.entries(subjectNames), 'math');
form.elements.reason.innerHTML = reasons.map(reason => '<option>' + reason + '</option>').join('');
form.addEventListener('submit', saveEditor);
form.elements.subject.addEventListener('change', event => fillTopics(event.target.value));
form.elements.photo.addEventListener('change', refreshPhotoEditor);
form.elements.photoOnly.addEventListener('change', refreshPhotoEditor);
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});
document.addEventListener('click', event => {
  const button = event.target.closest('button[data-action]');
  if (button && Object.hasOwn(handlers, button.dataset.action)) handlers[button.dataset.action](button, button.dataset.value || '');
});
document.addEventListener('input', event => {
  if (event.target.id === 'practice-answer' && session && !session.revealed) session.answer = event.target.value;
});
const selectControls = {
  'home-subject':value => {homeSubject = value; showAllHome = false;},
  'subject-sort':value => {subjectFilters[page].sort = value;},
  'variant-subject':value => {variantFilter.subject = value; variantFilter.topic = '';},
  'variant-topic':value => {variantFilter.topic = value;}
};
document.addEventListener('change', event => {
  const control = event.target.dataset.control;
  if (Object.hasOwn(selectControls,control)) {
    selectControls[control](event.target.value);
    render();
    view.querySelector('[data-control="' + control + '"]')?.focus();
  } else if (event.target.id === 'import-file') {
    const file = event.target.files[0];
    if (file) void importBackup(file);
    event.target.value = '';
  }
});
document.addEventListener('submit', event => {
  const target = event.target;
  if (target.id === 'search-form') {
    event.preventDefault();
    subjectFilters[page].search = target.elements.query.value;
    render();
    document.querySelector('#search-form input').focus();
  } else if (target.id === 'settings-form') {
    event.preventDefault();
    saveSettings(target);
  } else if (target.classList.contains('note-form')) {
    event.preventDefault();
    if (updateQuestion(target.dataset.id, {note:target.elements.note.value.trim()})) notify('笔记已保存。');
  }
});
function refreshPaperCount() {
  const target = document.querySelector('[data-paper-count]');
  if (!target) return;
  const count = paperErrorCounts();
  target.textContent = '待巩固 '+count.wrong+' 项 · 待老师确认 '+count.check+' 项';
}
function updatePaperRecords() {
  if (document.visibilityState==='visible' && !(document.activeElement?.matches('input,textarea,select')) && receivePaperResults() && page) render();
  refreshPaperCount();
}
window.addEventListener('pageshow',updatePaperRecords);
window.addEventListener('pageshow',refreshDailyMath);
window.addEventListener('hongren-rewards-change',refreshDailyMath);
view.addEventListener('click', event => {
  const link = event.target.closest('[data-daily-math]');
  if (!link) return;
  const task = link.dataset.dailyMath;
  const day = HongrenMathDaily.dayKey();
  link.href = HongrenMathDaily.link(task, day);
  HongrenMathDaily.begin(task, day);
});
window.addEventListener('focus',updatePaperRecords);
document.addEventListener('visibilitychange',updatePaperRecords);
document.addEventListener('visibilitychange',refreshDailyMath);
window.addEventListener('storage', event => {
  if (HongrenMathDaily.isKey(event.key)) refreshDailyMath();
  if (event.key?.startsWith('hongren.unit5.paper.1.')) refreshPaperCount();
  if (event.newValue && event.key?.startsWith(paperInbox)) updatePaperRecords();
});
window.addEventListener('hashchange', route);
route();
