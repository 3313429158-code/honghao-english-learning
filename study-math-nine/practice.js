import {chapters, typeNames, levelNames, sourceNames, sources} from './chapters.js';
import {questions as originalQuestions} from './questions.js?v=20261204-audit';
import {papers, sourcedQuestions} from './sourced-questions.js?v=20261204-audit';
import {renderFigure} from './figures.js?v=20261204-audit';

const storageKey = 'honghao-math-9a.v1';
const statusNames = {review: '待重练', done: '已掌握'};
const chapterNames = '一二三四五六';
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const questions = Object.fromEntries(chapters.map(({id}) => [id, [...originalQuestions[id], ...sourcedQuestions[id]]]));
const sourceLabels = {
  real: '中考真题选编',
  school: '校卷选编',
  mock: '模拟试卷选编',
  practice: '同步或专题题',
  exam: sourceNames.exam,
  original: sourceNames.original,
};
const sourceKind = question => {
  if (question.paper) return papers[question.paper].kind;
  if (!question.source) return 'original';
  if (sources[question.source][0].endsWith('真题简写')) return 'real';
  return question.source.startsWith('sz') ? 'exam' : 'practice';
};
const passPractice = new Set([
  '51-03','51-07','51-10','51-12','51-15',
  '52-07','52-08','52-10','52-13','52-15','52-16',
  '53-07','53-08','53-12','53-17',
  '54-04','54-06','54-13','54-14','54-15',
  '55-02','55-05','55-06','55-10','55-11','55-14','55-16',
  '56-04','56-05','56-06','56-07','56-14','56-15',
]);
function questionSource(question) {
  if (!question.paper) return sources[question.source];
  const {title, url} = papers[question.paper];
  const match = /^(\d+)(.*)$/.exec(question.paperNumber);
  const label = match ? '第 ' + match[1] + ' 题' + match[2] : question.paperNumber;
  return [title + ' · ' + label, url];
}

const isPass = question => question.difficulty === 1 || passPractice.has(question.id);
const allQuestions = Object.values(questions).flat();
const cssUrl = new URL('./practice.css?v=20261204-audit', import.meta.url).href;
let sessionRecords;

function loadStyles() {
  if (document.querySelector('link[data-nine-style]')) return;
  const sheet = document.createElement('link');
  sheet.rel = 'stylesheet';
  sheet.href = cssUrl;
  sheet.dataset.nineStyle = '';
  document.head.append(sheet);
}

function readStoredRecords() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
    return saved && typeof saved === 'object' && !Array.isArray(saved) ? saved : {};
  } catch {
    return {};
  }
}

function loadRecords() {
  return sessionRecords ??= readStoredRecords();
}

const unsavedRecords = new Map();

export function getNineWrongEntries() {
  const stored = readStoredRecords();
  return chapters.flatMap((chapter, index) => questions[chapter.id].flatMap(question => {
    const record = unsavedRecords.get(question.id) ?? stored[question.id];
    if (!record || (record.status !== 'review' && !record.wrongCount && !record.reviewedBefore)) return [];
    return [{
      question, record, source: questionSource(question), section: chapter.sections[question.section - 1],
      group: '九上第' + chapterNames[index] + '章 ' + chapter.name,
    }];
  }));
}

function select(label, name, choices, selected) {
  return '<label>' + label + '<select data-nine-filter="' + name + '">'
    + choices.map(([value, title])=>'<option value="' + value + '"' + (String(value) === selected ? ' selected' : '') + '>'
      + escape(title) + '</option>').join('') + '</select></label>';
}

const button = (text, action, value = '', options = {}) =>
  '<button type="button" class="nine-button' + (options.primary ? ' nine-primary' : '') + '" data-nine-action="' + action
  + '" data-nine-value="' + value + '"' + (options.active === undefined ? '' : ' aria-pressed="' + options.active + '"')
  + (options.disabled ? ' disabled' : '') + '>' + text + '</button>';

export function createChapterPractice(close, {showChapters = false, onChapterChange = () => {}} = {}) {
  loadStyles();
  const root = document.createElement('section');
  root.className = 'nine-practice';
  root.setAttribute('aria-label', '九年级上册数学练习');
  const records = loadRecords();
  let chapter;
  let current;
  let answerStep = 0;
  let resultMessage = '';
  let storageWarning = '';
  let filters;

  function save(id) {
    const value = records[id];
    try {
      const stored = readStoredRecords();
      stored[id] = value;
      localStorage.setItem(storageKey, JSON.stringify(stored));
      unsavedRecords.delete(id);
      Object.assign(records, stored, Object.fromEntries(unsavedRecords));
      storageWarning = '';
    } catch {
      unsavedRecords.set(id, value);
      storageWarning = '浏览器暂时无法保存进度，可以先导出本次错题。';
    }
    root.querySelector('[data-nine-storage]').textContent = storageWarning;
  }

  function visibleQuestions() {
    const range = filters.mode === 'review' && showChapters ? allQuestions : questions[chapter.id];
    return range.filter(q => (!filters.section || String(q.section) === filters.section)
      && (!filters.level || String(q.difficulty) === filters.level)
      && (!filters.source || sourceKind(q) === filters.source)
      && (!filters.kind || q.kind === filters.kind)
      && (filters.mode !== 'new' || q.paper)
      && (filters.mode !== 'review' || records[q.id]?.status === 'review')
      && (filters.mode !== 'pass' || isPass(q)));
  }

  function open(chapterId, {focus = true, mode = 'all', questionId = ''} = {}) {
    chapter = chapters.find(item => item.id === chapterId);
    if (!chapter) return;
    onChapterChange(chapterId);
    filters = {section: '', level: '', source: '', kind: '', mode};
    current = questions[chapter.id].find(q=>q.id === (questionId || records['last-' + chapter.id])) ?? questions[chapter.id][0];
    answerStep = 0;
    resultMessage = '';
    render(focus, 'heading');
  }

  function go(question) {
    if (!question) return;
    current = question;
    records['last-' + question.id.slice(0, 2)] = question.id;
    answerStep = 0;
    resultMessage = '';
    render(true, 'question');
    save('last-' + question.id.slice(0, 2));
  }

  function options(question) {
    if (!question.options) return '';
    const pick = records[question.id]?.pick;
    return '<div class="nine-choices" role="group" aria-label="请选择一个选项">'
      + question.options.map((option,i)=>button(escape(option), 'option', 'ABCD'[i], {active:pick === 'ABCD'[i]})).join('') + '</div>';
  }

  function renderQuestion(list) {
    if (!current) return '<article class="nine-card"><h4>这个范围没有题目</h4><p>请选择其他小节、难度或题源。标记待重练后可在「重练错题」集中查看。</p></article>';
    const question = current;
    const questionChapter = chapters.find(ch=>ch.id === question.id.slice(0, 2));
    const record = records[question.id] ?? {};
    const questionNumber = Number(question.id.slice(-2));
    const index = list.indexOf(question);
    const source = questionSource(question);
    const notes = !question.options ? '<label class="nine-work">写下答案或证明思路<textarea data-nine-draft rows="3" maxlength="2500"'
      + ' placeholder="也可以在纸上作答，做完再核对">' + escape(record.draft || '') + '</textarea></label>' : '';
    return '<article class="nine-card" aria-labelledby="nine-q-' + question.id + '">'
      + '<div class="nine-question-meta"><span>' + escape(questionChapter.sections[question.section - 1]) + '</span>'
      + '<span>' + typeNames[question.kind] + '</span><span>' + levelNames[question.difficulty] + '</span>'
      + '<span>' + sourceLabels[sourceKind(question)] + '</span></div>'
      + '<h4 id="nine-q-' + question.id + '" data-nine-question-heading tabindex="-1">第 ' + questionNumber + ' 题 · ' + escape(question.title) + '</h4>'
      + '<p class="nine-prompt">' + escape(question.prompt) + '</p>' + renderFigure(question.figure) + options(question) + notes
      + '<div class="nine-controls">'
      + (question.options ? button('核对选择', 'check', '', {disabled:!record.pick}) : '')
      + button('看提示', 'hint', '', {active:answerStep === 1})
      + button('看完整解析', 'answer', '', {active:answerStep === 2}) + '</div>'
      + '<p class="nine-result" data-nine-result role="status">' + escape(resultMessage) + '</p>'
      + (answerStep === 1 ? '<div class="nine-solution"><strong>先做这一步</strong><p>' + escape(question.steps[0]) + '</p></div>' : '')
      + (answerStep === 2 ? '<div class="nine-solution"><strong>分步解析</strong>' + renderFigure(question.solutionFigure) + '<ol>'
        + question.steps.map(step=>'<li>' + escape(step) + '</li>').join('')
        + '</ol><p><strong>答案</strong> ' + escape(question.answer) + '</p></div>' : '')
      + '<footer class="nine-footer"><div class="nine-controls">'
      + button('标记待重练', 'status', 'review', {active:record.status === 'review'})
      + button('记为已掌握', 'status', 'done', {active:record.status === 'done'}) + '</div>'
      + '<div class="nine-controls">' + button('上一题', 'previous', '', {disabled:index <= 0})
      + button('下一题', 'next', '', {disabled:index >= list.length - 1, primary:true}) + '</div></footer>'
      + (source ? '<details class="nine-source"><summary>题目出处</summary><a href="' + escape(source[1])
        + '" target="_blank" rel="noopener noreferrer">' + escape(source[0]) + '</a></details>' : '') + '</article>';
  }

  function render(focus = false, target = '') {
    const list = visibleQuestions();
    if (!list.includes(current)) current = list[0];
    const bank = questions[chapter.id];
    const reviewRange = showChapters ? allQuestions : bank;
    const done = bank.filter(q=>records[q.id]?.status === 'done').length;
    const review = reviewRange.filter(q=>records[q.id]?.status === 'review').length;
    const title = '第' + chapterNames[chapters.indexOf(chapter)] + '章 ' + chapter.name;
    const chapterControls = chapters.map(ch=>button(ch.name, 'chapter', ch.id, {active:ch === chapter})).join('');
    const sectionChoices = (showChapters && filters.mode === 'review') ? [['','全部章节']] :
      [['','全部小节'], ...chapter.sections.map((name,i)=>[i+1,name])];
    const sourceRange = filters.mode === 'review' ? reviewRange.filter(q=>records[q.id]?.status === 'review')
      : filters.mode === 'new' ? sourcedQuestions[chapter.id] : filters.mode === 'pass' ? bank.filter(isPass) : bank;
    const sourceChoices = Object.entries(sourceLabels).flatMap(([id, label]) => {
      const count = sourceRange.filter(q => sourceKind(q) === id).length;
      return count || filters.source === id ? [[id, label + ' · ' + count + ' 题']] : [];
    });
    const selectors = select('小节', 'section', sectionChoices, filters.section)
      + select('难度', 'level', [['','全部难度'], ...Object.entries(levelNames)], filters.level)
      + select('题型', 'kind', [['','全部题型'], ...Object.entries(typeNames)], filters.kind)
      + select('题源', 'source', [['','全部题源'], ...sourceChoices], filters.source);
    root.innerHTML = '<div class="nine-head"><div><h3 tabindex="-1" data-nine-heading>' + title + '</h3>'
      + '<p>' + bank.length + ' 题 · 已掌握 ' + done + ' 题</p></div>' + button('收起练习', 'close') + '</div>'
      + (showChapters ? '<nav class="nine-controls nine-chapter-nav" aria-label="九上章节">' + chapterControls + '</nav>' : '')
      + '<div class="nine-controls nine-modes">' + button('全部题目', 'mode', 'all', {active:filters.mode === 'all'})
      + button('新增题 · ' + sourcedQuestions[chapter.id].length, 'mode', 'new', {active:filters.mode === 'new'})
      + button('及格先练', 'mode', 'pass', {active:filters.mode === 'pass'})
      + button('重练错题 · ' + review, 'mode', 'review', {active:filters.mode === 'review'}) + '</div>'
      + (filters.mode === 'pass' ? '<p class="nine-result">先做基础题和常见中考题的前置练习。</p>' : '')
      + '<div class="nine-filters">' + selectors + '</div>'
      + '<p class="nine-storage" data-nine-storage role="status">' + escape(storageWarning) + '</p>'
      + '<div class="nine-grid"><nav class="nine-index" aria-label="题号选择"><strong>题目目录 · ' + list.length + ' 题</strong>'
      + '<div class="nine-number-grid">' + list.map(q=>{
        const itemStatus = records[q.id]?.status;
        const text = filters.mode === 'review' && showChapters ? (Number(q.id[1]) + '·' + q.id.slice(-2)) : q.id.slice(-2);
        const label = q.title + (itemStatus ? '，' + statusNames[itemStatus] : '');
        return '<button type="button" class="nine-button" data-nine-action="question" data-nine-value="' + q.id
          + '" aria-label="' + escape(label) + '" aria-pressed="' + (q === current) + '" data-nine-status="' + (itemStatus || '') + '">' + text + '</button>';
      }).join('') + '</div></nav>' + renderQuestion(list) + '</div>';
    if (!focus) return;
    if (target === 'heading') root.querySelector('[data-nine-heading]')?.focus();
    if (target === 'question') {
      const qHeading = root.querySelector('[data-nine-question-heading]');
      if (qHeading) {
        qHeading.focus({preventScroll:true});
        if (qHeading.getBoundingClientRect().top > innerHeight - 100 || qHeading.getBoundingClientRect().top < 60) {
          qHeading.scrollIntoView({block:'start'});
        }
      }
    }
  }

  root.addEventListener('change', event=>{
    const input = event.target.closest('[data-nine-filter]');
    if (!input) return;
    filters[input.dataset.nineFilter] = input.value;
    answerStep = 0;
    resultMessage = '';
    render();
    root.querySelector('[data-nine-filter="' + input.dataset.nineFilter + '"]')?.focus();
  });

  root.addEventListener('input', event=>{
    if (!event.target.matches('[data-nine-draft]') || !current) return;
    records[current.id] ??= {};
    records[current.id].draft = event.target.value;
    save(current.id);
  });

  root.addEventListener('click', event=>{
    const control = event.target.closest('[data-nine-action]');
    if (!control) return;
    const {nineAction:action, nineValue:value} = control.dataset;
    const focusControl = () => root.querySelector('[data-nine-action="' + action + '"][data-nine-value="' + value + '"]')?.focus({preventScroll:true});
    if (action === 'close') return close();
    if (action === 'chapter') return open(value, {mode: filters.mode === 'new' ? 'new' : 'all'});
    if (action === 'mode') {
      filters = {section:'', level:'', source:'', kind:'', mode:value};
      answerStep = 0;
      resultMessage = '';
      render();
      return focusControl();
    }

    const list = visibleQuestions();
    if (action === 'question') return go(list.find(q=>q.id === value));
    if (action === 'previous') return go(list[list.indexOf(current)-1]);
    if (action === 'next') return go(list[list.indexOf(current)+1]);
    if (!current) return;
    const record = (records[current.id] = {...records[current.id]});
    const checkedQuestion = current.id;
    if (action === 'option') {
      if (record.status === 'review' && record.pick && record.pick !== current.answer && !record.lastWrongPick) {
        record.lastWrongPick = record.pick;
      }
      if (record.pick !== value) record.checkedPick = '';
      record.pick = value;
      resultMessage = '';
    }
    if (action === 'check' && record.pick) {
      const right = record.pick === current.answer;
      if (right && record.status === 'review') record.reviewedBefore = true;
      if (!right && record.checkedPick !== record.pick) {
        record.wrongCount = (record.wrongCount || 0) + 1;
        record.lastWrongPick = record.pick;
        record.lastWrongAt = new Date().toISOString();
      }
      record.checkedPick = record.pick;
      record.status = right ? 'done' : 'review';
      resultMessage = right ? '选对了，已记为掌握。' : '这次选错了，已加入待重练。可以展开解析看依据。';
      // Keep the current review visible until the learner moves to another question.
      if (right && filters.mode === 'review') filters.mode = 'all';
      if (right && !questions[chapter.id].includes(current)) {
        chapter = chapters.find(ch=>ch.id === current.id.slice(0,2));
        onChapterChange(chapter.id);
      }
    }
    if (action === 'hint') answerStep = answerStep === 1 ? 0 : 1;
    if (action === 'answer') answerStep = answerStep === 2 ? 0 : 2;
    if (action === 'status') {
      if (value === 'done' && record.status === 'review') record.reviewedBefore = true;
      record.status = record.status === value ? '' : value;
      resultMessage = record.status ? '已记录为' + statusNames[record.status] + '。' : '已取消标记。';
      if (filters.mode === 'review' && record.status !== 'review') {
        answerStep = 0;
        resultMessage = '';
      }
    }
    if (['option', 'check', 'status'].includes(action)) save(checkedQuestion);
    if (action === 'check' || action === 'status') window.dispatchEvent(new Event('math-wrong-book:change'));
    render();
    focusControl();
  });
  return {root, open};
}
