'use strict';

const volumes = ['八年级上册', '八年级下册', '九年级全一册'];
const chapterNumbers = '一 二 三 四 五 六 七 八 九 十 十一 十二 十三 十四 十五 十六 十七 十八 十九 二十 二十一 二十二'.split(' ');
const tabNames = ['chapters', 'mind-map', 'mistakes', 'records', 'practice'];
const storageKey = 'sz-physics-practice-v1';
const letters = 'ABCD';
const chapterPracticeSize = 10;
const reviewWeeks = [
  [
    { date: '2026-12-14', chapter: 16 },
    { date: '2026-12-15', chapter: 17 },
    { date: '2026-12-16', chapter: 18 },
  ],
  [
    { date: '2026-12-21', chapter: 19 },
    { date: '2026-12-22', chapter: 20 },
    { date: '2026-12-23', chapter: 21 },
  ],
  [
    { date: '2026-12-28', chapter: 22 },
    { date: '2026-12-29', chapter: 13, note: '接着刷未做题。' },
    { date: '2026-12-30', chapter: 14 },
  ],
  [
    { date: '2027-01-04', title: '综合物理实验题', note: '伏安法测电阻、测小灯泡功率，练连线、读表和故障判断。' },
    { date: '2027-01-05', title: '综合应用题', note: '练电能表、电热和电功率，写完整的计算步骤。' },
    { date: '2027-01-06', title: '非选择题小测', note: '混合填空、作图、简答、实验和应用题。' },
  ],
];
const workedQuestionReviews = {
  ...voltageQuestionReviews,
  ...ohmQuestionReviews,
  ...powerQuestionReviews,
  ...electricalSafetyQuestionReviews,
  ...magnetismQuestionReviews,
  ...informationQuestionReviews,
  ...energyQuestionReviews,
  ...motionQuestionReviews,
  ...soundQuestionReviews,
  ...statesQuestionReviews,
  ...lightQuestionReviews,
  ...lensesQuestionReviews,
  ...densityQuestionReviews,
  ...forceQuestionReviews,
  ...motionForceQuestionReviews,
  ...pressureQuestionReviews,
  ...buoyancyQuestionReviews,
  ...mechanicalEnergyQuestionReviews,
  ...simpleMachinesQuestionReviews,
  ...thermalEnergyQuestionReviews,
  ...heatEngineQuestionReviews,
};
const allQuestions = [...questionBank, ...retiredQuestions];
const lookup = new Map(allQuestions.map(question => [question.id, question]));
const activeQuestionIds = new Set(questionBank.map(question => question.id));
const main = document.querySelector('#main');
const guide = document.querySelector('#guide');
let storageAvailable = true;
let filter = 'all';
let draft = null;
let hintOpen = false;
let keywordSelection = null;
let chapter16Bench = null;
let pendingChapter16Practice = null;

function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && saved.latest && typeof saved.latest === 'object') return saved;
  } catch {
    storageAvailable = false;
  }
  return { latest: {}, session: null };
}

const progressState = loadProgress();

function removeRetiredQuestionsFromSession() {
  const session = progressState.session;
  if (!session || session.completed) return;
  const keep = item => activeQuestionIds.has(item.id) || Object.hasOwn(session.answers, item.id);
  const order = session.order.filter(keep);
  if (order.length === session.order.length) return;
  if (order.length) {
    session.index = session.order.slice(0, session.index).filter(keep).length;
    session.order = order;
    session.completed = session.index >= order.length;
  } else {
    progressState.session = null;
  }
  storeProgress();
}

function storeProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progressState));
    storageAvailable = true;
  } catch {
    storageAvailable = false;
  }
  updateHeader();
}

function safe(text) {
  return String(text).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]);
}

function shuffle(items) {
  const result = [...items];
  for (let index = result.length - 1; index > 0; index--) {
    const other = Math.floor(Math.random() * (index + 1));
    [result[index], result[other]] = [result[other], result[index]];
  }
  return result;
}

function tab() {
  const target = location.hash.slice(1);
  if (/^experiment-(59|60|61|62)$/.test(target)) return 'experiments';
  return tabNames.includes(target) ? target : 'chapters';
}

function navigate(target) {
  if (location.hash === '#' + target) {
    render();
    return;
  }
  location.hash = target;
}

function chapterLabel(id) {
  return '第' + chapterNumbers[id - 1] + '章';
}

function totals(questions = allQuestions) {
  const answered = questions.filter(question => Object.hasOwn(progressState.latest, question.id));
  const correct = answered.filter(question => progressState.latest[question.id] === 0).length;
  return { answered: answered.length, correct, wrong: answered.length - correct };
}

function sessionTotals(session) {
  const values = Object.values(session.answers);
  return { answered: values.length, correct: values.filter(value => value === 0).length };
}

function percentage(correct, total) {
  return total ? Math.round(correct / total * 100) + '%' : '—';
}

function wrongQuestions(questions = questionBank) {
  return questions.filter(question => Object.hasOwn(progressState.latest, question.id) && progressState.latest[question.id] !== 0);
}

function roundMistakes(session) {
  return session.order.filter(({ id }) =>
    activeQuestionIds.has(id) && Object.hasOwn(session.answers, id) && session.answers[id] !== 0,
  ).map(({ id }) => lookup.get(id));
}

function updateHeader() {
  const wrong = wrongQuestions().length;
  const count = document.querySelector('#wrong-count');
  count.textContent = wrong || '';
  count.setAttribute('aria-label', wrong ? wrong + ' 道待重练' : '');
  const current = location.hash === '#review-schedule' ? 'review-schedule' : tab() === 'experiments' ? 'chapters' : tab();
  for (const link of document.querySelectorAll('nav a')) {
    if (link.dataset.tab === current) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  document.querySelector('#storage-note').textContent = storageAvailable
    ? '练习记录保存在当前浏览器。'
    : '当前浏览器无法写入练习记录，关闭网页后这次练习可能丢失。';
}

function stat(value, label) {
  return `<div class="stat"><strong>${safe(value)}</strong><span>${safe(label)}</span></div>`;
}

function summaryStats() {
  const result = totals();
  return `<div class="stats">${stat(questionBank.length.toLocaleString('zh-CN'), '题库总题数')}${stat(result.answered, '已做题数')}${stat(percentage(result.correct, result.answered), '累计正确率')}${stat(wrongQuestions().length, '待重练错题')}</div>`;
}

function chapterCard(chapter) {
  const result = totals(chapter.questions);
  const count = Math.min(chapterPracticeSize, chapter.questions.length);
  const topics = chapter.skills.map(skill => skill.split('：')[0]).join(' · ');
  const status = result.answered
    ? `已做 ${result.answered}/${chapter.questions.length} · 正确率 ${percentage(result.correct, result.answered)}`
    : `${chapter.questions.length} 道单选题`;
  const prelab = [16,17].includes(chapter.id);
  const labModule = chapter.id===17 ? chapter17Labs : chapter16Labs;
  const firstLab = chapter.id===17?61:59;
  return `<article class="chapter" id="chapter-${chapter.id}">
    <canvas class="chapter-art" data-apparatus="${chapter.id}" aria-hidden="true"></canvas>
    <p class="chapter-number">${chapterLabel(chapter.id)}</p>
    <h4>${safe(chapter.title)}</h4>
    <p class="topic-list">${formatPhysicsText(topics)}</p>
    <p class="chapter-progress">${safe(status)}</p>
    ${prelab ? '<a class="lab-chapter-entry" href="#experiment-'+firstLab+'">课前实验 '+firstLab+' · '+(firstLab+1)+'</a>' : ''}
    <div class="actions">
      <button class="button" data-action="guide" data-id="${chapter.id}" aria-label="${safe(chapter.title)}考点与考法">考点与考法</button>
      <button class="button start-button" data-action="start" data-id="${chapter.id}" data-short="true" aria-label="${prelab && !labModule.complete() ? '先做实验，再' : ''}随机练习${safe(chapter.title)} ${count} 题">${prelab && !labModule.complete() ? '先实验，再刷题' : `刷 ${count} 题`}</button>
    </div>
  </article>`;
}

function reviewSchedule() {
  const weekdays = ['周一', '周二', '周三'];
  const weeks = reviewWeeks.map((lessons, week) => {
    const rows = lessons.map(({ date, chapter: chapterId, title, note }, day) => {
      const [, month, dateOfMonth] = date.split('-');
      const chapter = chapters.find(item => item.id === chapterId);
      const lesson = chapter
        ? `<a href="#chapter-${chapter.id}">第${chapter.id}章《${safe(chapter.title)}》</a>`
        : `<strong>${safe(title)}</strong>`;
      return `<li>
        <time datetime="${date}">${Number(month)}/${Number(dateOfMonth)} ${weekdays[day]}</time>
        <div>${lesson}${note ? `<p>${safe(note)}</p>` : ''}</div>
      </li>`;
    }).join('');
    return `<div class="review-week"><h3>第 ${week + 1} 周</h3><ul>${rows}</ul></div>`;
  }).join('');
  return `<section id="review-schedule" class="review-schedule" aria-labelledby="review-schedule-title">
    <div class="section-heading">
      <div><h2 id="review-schedule-title" tabindex="-1">物理复习日程</h2>
      <p>每周一、二、三上课，每节 45 分钟。前三周刷章节选择题，每节先做 10 题，讲完错题还有时间就再刷一组。</p></div>
    </div>
    <div class="review-weeks">${weeks}</div>
    <p class="review-note"><a href="#chapter-15">第15章《电流和电路》</a>已做完，抽空回看错题。章节题刷完后再开专项，1 月 11–13 日预留三节课补进度。</p>
  </section>`;
}

function showChapters() {
  const choices = ['全部章节', ...volumes].map((name, i) => {
    const value = i === 0 ? 'all' : String(i - 1);
    return `<button class="filter" data-action="filter" data-id="${value}" aria-pressed="${value === filter}">${name}</button>`;
  }).join('');
  const panels = volumes.map((name, i) => {
    if (filter !== 'all' && Number(filter) !== i) return '';
    const items = chapters.filter(chapter => chapter.volume === i);
    return `<section class="volume" data-volume="${i}"><h3>${name}<span>${items.length} 章</span></h3><div class="grid">${items.map(chapterCard).join('')}</div></section>`;
  }).join('');
  const resume = progressState.session && !progressState.session.completed
    ? '<a class="button secondary" href="#practice">继续上次练习</a>' : '';
  main.innerHTML = `<section class="hero" aria-labelledby="page-title">
    <div class="hero-copy">
      <p class="hero-kicker">人教版修订教材 · ${chapters.length} 章</p>
      <h1 id="page-title">初中物理刷题</h1>
      <p class="hero-lead">按考点刷单选，随时看解析和正确率。</p>
      <div class="actions"><button class="button primary" data-action="mix">全册混刷 12 题</button><button class="button" data-action="start-all">练全部 ${questionBank.length} 道真题与模拟题</button>${resume}</div>
    </div>
    <div class="hero-art" aria-hidden="true">
      <canvas class="scope"></canvas>
    </div>
  </section>
  ${reviewSchedule()}
  ${summaryStats()}
  <section aria-labelledby="chapter-title">
    <div class="section-heading catalog-heading">
      <h2 id="chapter-title">按章节练习</h2>
      <div class="filters" role="group" aria-label="筛选教材册次">${choices}</div>
    </div>
    ${panels}
  </section>`;
  drawScope(main.querySelector('.scope'));
  renderApparatus(main);
}

function drawScope(canvas) {
  const context = canvas?.getContext('2d');
  if (!context) return;
  const width = 600;
  const height = 300;
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = width * scale;
  canvas.height = height * scale;
  context.scale(scale, scale);

  const left = 35;
  const right = 572;
  const top = 25;
  const bottom = 258;
  const middle = (top + bottom) / 2;
  const axis = 75;
  const stepX = 44;
  const stepY = 30;

  function line(x1, y1, x2, y2, color) {
    context.strokeStyle = color;
    context.beginPath();
    context.moveTo(x1, y1);
    context.lineTo(x2, y2);
    context.stroke();
  }

  const background = context.createLinearGradient(0, top, 0, bottom);
  background.addColorStop(0, '#f0f8ff');
  background.addColorStop(1, '#eaf5ff');
  context.fillStyle = background;
  context.fillRect(left, top, right - left, bottom - top);
  context.strokeStyle = '#b4d4eb';
  context.strokeRect(left, top, right - left, bottom - top);
  for (let x = axis; x < right; x += stepX) line(x, top, x, bottom, '#c7e0f2');
  for (let y = middle - 3 * stepY; y < bottom; y += stepY) line(left, y, right, y, '#c7e0f2');
  line(left, middle, right, middle, '#6d9ec4');
  line(axis, top, axis, bottom, '#6d9ec4');
  for (let x = axis; x < right; x += 11) line(x, middle - 3, x, middle + 3, '#6d9ec4');
  for (let y = middle - 3 * stepY; y < bottom; y += 10) line(axis - 3, y, axis + 3, y, '#6d9ec4');

  function trace(color, amplitude, phase, glow) {
    context.save();
    context.strokeStyle = color;
    context.lineWidth = glow ? 2.2 : 1.5;
    context.shadowColor = color;
    context.shadowBlur = glow ? 5 : 0;
    context.beginPath();
    for (let x = left + 1; x < right; x++) {
      const time = (x - axis) / (2 * stepX);
      const y = middle - amplitude * Math.sin(time * Math.PI + phase);
      if (x === left + 1) context.moveTo(x, y);
      else context.lineTo(x, y);
    }
    context.stroke();
    context.restore();
  }

  trace('#b4652c', 37, Math.PI / 3, false);
  trace('#147ab8', 72, 0, true);
  context.fillStyle = '#2f6087';
  context.font = '13px system-ui';
  context.fillText('U', axis + 8, top + 14);
  context.fillText('t', right - 16, middle - 9);
  context.fillStyle = '#147ab8';
  context.fillRect(left, bottom + 16, 14, 2);
  context.fillStyle = '#b4652c';
  context.fillRect(left + 63, bottom + 16, 14, 2);
  context.fillStyle = '#2f6087';
  context.font = '12px ui-monospace, monospace';
  context.fillText('U₁', left + 21, bottom + 21);
  context.fillText('U₂', left + 84, bottom + 21);
}

function showGuide(id) {
  const chapter = chapters[id - 1];
  if (!chapter) return;
  const descriptions = chapter.skills.map(skill => {
    const [heading, ...body] = skill.split('：');
    return `<dt>${formatPhysicsText(heading)}</dt><dd>${formatPhysicsText(body.join('：'))}</dd>`;
  }).join('');
  const basic = chapter.questions.filter(question => question.level === '基础').length;
  const advanced = chapter.questions.length - basic;
  const count = Math.min(chapterPracticeSize, chapter.questions.length);
  guide.innerHTML = `<button class="dialog-x" data-action="close" aria-label="关闭考点">×</button>
    <div class="guide-heading">
      <div><h2 id="guide-title">${safe(chapter.title)}</h2>
      <p>${chapterLabel(chapter.id)} · 考点与考法</p></div>
      <figure class="guide-apparatus">
        <canvas data-apparatus="${id}" aria-hidden="true"></canvas>
        <figcaption>${safe(apparatusNames[id - 1])}</figcaption>
      </figure>
    </div>
    <dl>${descriptions}</dl>
    <div class="actions">
      <button class="button primary" data-action="start" data-id="${id}" data-short="true">刷 ${count} 题</button>
      <button class="button" data-action="start" data-id="${id}">练全部 ${chapter.questions.length} 题</button>
      ${basic ? `<button class="button" data-action="start" data-id="${id}" data-level="基础">基础 ${basic} 题</button>` : ''}
      ${advanced ? `<button class="button" data-action="start" data-id="${id}" data-level="提升">提升 ${advanced} 题</button>` : ''}
    </div>`;
  guide.showModal();
  renderApparatus(guide);
}

function chapterReturnPosition(chapterId) {
  return {
    chapterId, filter, width: window.innerWidth,
    offset: main.querySelector(`#chapter-${chapterId}`)?.getBoundingClientRect().top ?? 24,
  };
}

function previousChapterPosition(session) {
  if (session?.chapterReturn) return session.chapterReturn;
  if (session?.back !== 'chapters') return null;
  const chapterId = lookup.get(session.order[0]?.id)?.chapter;
  if (!chapterId || !session.title.startsWith(chapterLabel(chapterId) + ' · ')) return null;
  const volume = String(chapters[chapterId - 1].volume);
  return { chapterId, filter: filter === 'all' ? filter : volume };
}

function begin(questions, title, { back = 'chapters', chapterReturn = null } = {}) {
  if (!questions.length) return;
  if (guide.open) guide.close();
  progressState.session = {
    title, back, chapterReturn, index: 0, completed: false, answers: {},
    order: shuffle(questions).map(question => ({ id: question.id, options: shuffle([0, 1, 2, 3]) })),
  };
  draft = null;
  hintOpen = false;
  storeProgress();
  navigate('practice');
}

function startChapterPractice(id, level, short, chapterReturn = chapterReturnPosition(id)) {
  const chapter = chapters[id - 1];
  const questions = level ? chapter.questions.filter(question => question.level === level) : chapter.questions;
  const title = chapterLabel(chapter.id) + ' · ' + chapter.title + (level ? ' · ' + level : '');
  begin(short ? pickPracticeQuestions(questions, chapterPracticeSize) : questions, title, { chapterReturn });
}

function drawCurrentFigure() {
  const canvas = main.querySelector('canvas[data-kind]');
  if (canvas) drawFigure(canvas, canvas.dataset.kind);
}

function questionFigure(id) {
  if (!id) return '';
  const rows = questionTables[id];
  if (!rows) {
    const description = safe(figureDescriptions[id]);
    return `<figure class="figure"><canvas data-kind="${safe(id)}" role="img" aria-label="${description}">${formatPhysicsText(figureDescriptions[id])}</canvas></figure>`;
  }
  const header = rows[0].map(value => `<th scope="col">${formatPhysicsText(value)}</th>`).join('');
  const body = rows.slice(1).map(([name, ...values]) =>
    `<tr><th scope="row">${formatPhysicsText(name)}</th>${values.map(value => `<td>${formatPhysicsText(value)}</td>`).join('')}</tr>`,
  ).join('');
  return `<div class="table-frame figure practice-table"><table aria-label="题目数据"><thead><tr>${header}</tr></thead><tbody>${body}</tbody></table></div>`;
}

function pickPracticeQuestions(questions, count) {
  const fresh = questions.filter(question => !Object.hasOwn(progressState.latest, question.id));
  const seen = questions.filter(question => Object.hasOwn(progressState.latest, question.id));
  return [...shuffle(fresh), ...shuffle(seen)].slice(0, count);
}

function explanationParagraphs(explanation) {
  return explanation.split('\n').map(line => `<p>${formatPhysicsText(line)}</p>`).join('');
}

function explainQuestion(question) {
  const walkthrough = workedQuestionReviews[question.id]?.walkthrough ?? circuitWalkthroughs[question.id];
  if (!walkthrough) return explanationParagraphs(question.explanation);
  const [clue, ...steps] = walkthrough;
  const introduction = `<p><b>题干线索</b>　${formatPhysicsText(clue)}</p>`;
  if (steps.length === 1) return introduction + `<p><b>判断过程</b>　${formatPhysicsText(steps[0])}</p>`;
  const items = steps.map(step => `<li>${formatPhysicsText(step)}</li>`).join('');
  return introduction + `<p><b>解题步骤</b></p><ol class="solution-steps">${items}</ol>`;
}

function examSource(source, showLink) {
  if (!source) return '';
  const [, number, subquestion] = /^(\d+)(.*)$/.exec(source.number);
  const reference = `${safe(source.title)} · 原卷第 ${safe(number)} 题${safe(subquestion)}`;
  const url = showLink ? ` <a href="${safe(source.url)}" target="_blank" rel="noopener">查看原卷</a>` : '';
  return `<p class="exam-source"><span class="exam-badge">${safe(source.kind)}</span> ${reference}${url}</p>`;
}

function optionReview(question, choices, answer) {
  const notes = workedQuestionReviews[question.id]?.options ?? circuitOptionNotes[question.id] ?? question.optionNotes;
  if (!notes || notes.length !== question.options.length || !notes.every(Boolean)) return '';
  const items = (choices ?? question.options.keys());
  const review = Array.from(items, (option, index) => {
    const label = choices ? `${letters[index]}. ` : '';
    const correct = option === 0;
    const selected = option === answer;
    return `<li>
      <strong>${label}${formatPhysicsText(question.options[option])}</strong>
      <p><span class="option-verdict ${correct ? 'is-correct' : 'is-wrong'}">${correct ? '正确' : '错误'}${selected && !correct ? ' · 你的选择' : ''}</span>${formatPhysicsText(notes[option])}</p>
    </li>`;
  }).join('');
  return `<section class="option-review" aria-label="逐项解析"><h2>逐项解析</h2><ul>${review}</ul></section>`;
}

function readKeywordSelection() {
  const selection = window.getSelection();
  if (!selection?.rangeCount || selection.isCollapsed) return null;
  const range = selection.getRangeAt(0);
  const ancestor = range.commonAncestorContainer;
  const element = ancestor.nodeType === Node.ELEMENT_NODE ? ancestor : ancestor.parentElement;
  const block = element?.closest('[data-mark-part]');
  if (!block || !main.contains(block)) return null;

  const prefix = document.createRange();
  prefix.selectNodeContents(block);
  prefix.setEnd(range.startContainer, range.startOffset);
  const start = prefix.toString().length;
  const text = range.toString();
  return text.trim() ? { block, start, end: start + text.length } : null;
}

function updateKeywordMark(erase) {
  const picked = readKeywordSelection() ?? keywordSelection;
  const status = main.querySelector('#keyword-status');
  if (!picked || !main.contains(picked.block)) {
    status.textContent = '请先选中题干或题目条件里的文字。';
    return;
  }

  const { block, start, end } = picked;
  const session = progressState.session;
  const questionId = session.order[session.index].id;
  const annotations = session.annotations ??= {};
  const parts = annotations[questionId] ??= {};
  const part = block.dataset.markPart;
  const ranges = parts[part] ?? [];
  if (erase) {
    parts[part] = ranges.flatMap(([left, right]) => {
      if (right <= start || left >= end) return [[left, right]];
      return [
        ...(left < start ? [[left, start]] : []),
        ...(right > end ? [[end, right]] : []),
      ];
    });
  } else {
    const sorted = [...ranges, [start, end]].sort(([left], [right]) => left - right);
    parts[part] = [];
    for (const range of sorted) {
      const last = parts[part].at(-1);
      if (last && range[0] <= last[1]) last[1] = Math.max(last[1], range[1]);
      else parts[part].push([...range]);
    }
  }

  window.getSelection()?.removeAllRanges();
  keywordSelection = null;
  block.innerHTML = formatPhysicsText(lookup.get(questionId)[part], parts[part]);
  status.textContent = erase ? '已擦除选中文字的标记。' : '已标记选中的文字。';
  storeProgress();
}

function showQuiz(session) {
  const canDraw = typeof physicsScratchpad !== 'undefined';
  if (canDraw) physicsScratchpad.unmount();
  keywordSelection = null;
  const item = session.order[session.index];
  const question = lookup.get(item.id);
  const annotations = session.annotations?.[item.id];
  const answer = session.answers[item.id];
  const marked = answer !== undefined;
  const result = sessionTotals(session);
  const right = answer === 0;
  const displayedAnswer = letters[item.options.indexOf(0)];
  const figure = questionFigure(question.figure);
  const options = item.options.map((option, i) => {
    const style = marked ? (option === 0 ? 'correct' : option === answer ? 'wrong' : '') : option === draft ? 'chosen' : '';
    const status = marked && option === 0 ? '正确选项' : marked && option === answer ? '你的选择' : '';
    const checked = option === (marked ? answer : draft);
    return `<label class="option ${style}">
      <input type="radio" name="answer" value="${option}" ${checked ? 'checked' : ''} ${marked ? 'disabled' : ''}>
      <span class="letter">${letters[i]}</span><span class="option-text">${formatPhysicsText(question.options[option])}</span>
      ${status ? `<span class="option-state">${status}</span>` : ''}
    </label>`;
  }).join('');
  const feedback = marked ? `<div id="feedback" class="feedback ${right ? 'is-correct' : 'is-wrong'}" role="status" tabindex="-1">
    <strong>${right ? '答对了' : '这题答错了'} · 正确答案 ${displayedAnswer}</strong>
    ${explainQuestion(question)}
  </div>` : '';
  const review = marked ? optionReview(question, item.options, answer) : '';
  const hint = `<div class="hint-box" id="hint" ${hintOpen && !marked ? '' : 'hidden'}><strong>解题提示</strong><p>${formatPhysicsText(question.hint)}</p></div>`;
  const button = marked
    ? `<button class="button primary" data-action="next">${session.index === session.order.length - 1 ? '查看本轮结果' : '下一题'}</button>`
    : `<button class="button primary" data-action="submit" ${draft === null ? 'disabled' : ''}>提交答案</button>`;
  const hintButton = marked ? '' : `<button class="button" data-action="hint" aria-expanded="${hintOpen}" aria-controls="hint">${hintOpen ? '收起提示' : '看提示'}</button>`;
  main.innerHTML = `<section class="quiz">
    <div class="quiz-head"><a class="button" href="#${session.back}">${session.back === 'mistakes' ? '返回错题本' : '返回章节'}</a><strong>${safe(session.title)}</strong>${canDraw ? '<button class="button scratchpad-jump" type="button" data-scratch-jump>打开草稿板</button>' : ''}</div>
    <div class="quiz-progress">
      <canvas class="quiz-apparatus" data-apparatus="${question.chapter}" aria-hidden="true"></canvas>
      <div class="quiz-meta"><span>第 <b>${session.index + 1}</b> / ${session.order.length} 题</span><span>本轮正确率 <b>${percentage(result.correct, result.answered)}</b>${result.answered ? `（${result.correct}/${result.answered}）` : ''}</span></div>
      <progress value="${result.answered}" max="${session.order.length}" aria-label="本轮已答题目"></progress>
    </div>
    ${canDraw ? '<div class="quiz-workspace">' : ''}<article class="question">
      <div class="level">${safe(question.level)} · ${marked ? formatPhysicsText(question.topic) : '单选题'}</div>
      ${examSource(question.source, marked)}
      <h1 data-mark-part="stem">${formatPhysicsText(question.stem, annotations?.stem)}</h1>
      ${question.conditions ? `<p class="question-conditions" data-mark-part="conditions">${formatPhysicsText(question.conditions, annotations?.conditions)}</p>` : ''}
      <div class="actions keyword-tools" role="group" aria-label="题目关键词标记">
        <button class="button" data-action="highlight" aria-describedby="keyword-status">荧光笔</button>
        <button class="button" data-action="erase-highlight" aria-describedby="keyword-status">擦除</button>
        <span id="keyword-status" role="status">长按或拖选文字，再点荧光笔。</span>
      </div>
      ${figure}
      <fieldset class="options"><legend class="sr-only">请选择一个答案</legend>${options}</fieldset>
      ${hint}
      ${feedback}
      ${review}
      <div class="actions bottom-actions"><div>${hintButton}</div>${button}</div>
    </article>${canDraw ? '<aside class="scratchpad" aria-label="本题手写草稿区"></aside></div>' : ''}
  </section>`;
  drawCurrentFigure();
  renderApparatus(main);
  if (canDraw) physicsScratchpad.mount(main.querySelector('.scratchpad'), item.id, main.querySelector('[data-scratch-jump]'));
}

function showResult(session) {
  const result = sessionTotals(session);
  const wrong = result.answered - result.correct;
  const retry = roundMistakes(session).length ? '<button class="button primary" data-action="retry-round">重练本轮错题</button>' : '';
  main.innerHTML = `<section class="quiz result">
    <h1>本轮练习完成</h1>
    <p>${safe(session.title)} · 共答 ${result.answered} 题</p>
    <div class="stats">${stat(percentage(result.correct, result.answered), '本轮正确率')}${stat(result.correct, '答对')}${stat(wrong, '答错')}${stat(result.answered, '已提交')}</div>
    <div class="actions">${retry}<a class="button" href="#chapters">继续选章节</a><a class="button" href="#mistakes">查看错题本</a></div>
  </section>`;
}

function showMistakes() {
  const wrong = wrongQuestions(allQuestions);
  const head = `<div class="section-heading"><div><h1>错题本</h1><p>最近一次答错的题会留在这里，答对后移出。</p></div>
    ${wrongQuestions().length ? '<button class="button primary" data-action="retry-all">重练全部在库错题</button>' : ''}</div>`;
  if (!wrong.length) {
    main.innerHTML = head + '<div class="list-card empty"><h2>暂时没有错题</h2><p>练习中的错题会自动收录。</p><a class="button primary" href="#chapters">去选章节</a></div>';
    return;
  }
  const entries = wrong.map(question => {
    const answer = progressState.latest[question.id];
    return `<details class="mistake"><summary>${formatPhysicsText(chapterLabel(question.chapter) + ' · ' + question.topic)}</summary>
      ${examSource(question.source, true)}
      <p class="mistake-stem">${formatPhysicsText(question.stem)}${question.figure ? ' <small>图示信息：' + formatPhysicsText(figureDescriptions[question.figure]) + '</small>' : ''}</p>
      ${question.conditions ? `<p class="question-conditions">${formatPhysicsText(question.conditions)}</p>` : ''}
      <p><small>你的选择</small>${formatPhysicsText(question.options[answer])}</p>
      <p><small>正确选项</small>${formatPhysicsText(question.options[0])}</p>
      <div class="mistake-explanation"><small>解析</small>${explainQuestion(question)}</div>
      ${optionReview(question, progressState.latestOptionOrder?.[question.id], answer)}
      ${activeQuestionIds.has(question.id) ? `<p><button class="button" data-action="retry-one" data-id="${question.id}">重练这题</button></p>` : '<p><small>已归档</small></p>'}</details>`;
  }).join('');
  main.innerHTML = head + `<section class="list-card" aria-label="错题列表">${entries}</section>`;
}

function showRecords() {
  const rows = chapters.map(chapter => {
    const result = totals(chapter.questions);
    return `<tr><td>${chapterLabel(chapter.id)} ${safe(chapter.title)}</td><td>${result.answered} / ${chapter.questions.length}</td><td>${percentage(result.correct, result.answered)}</td><td>${result.wrong}</td></tr>`;
  }).join('');
  main.innerHTML = `<div class="section-heading"><div><h1>练习记录</h1><p>累计数据包含旧题的练习记录，章节表统计当前题库。</p></div></div>
    ${summaryStats()}
    <div class="table-frame"><table><thead><tr><th scope="col">章节</th><th scope="col">已做</th><th scope="col">正确率</th><th scope="col">错题</th></tr></thead><tbody>${rows}</tbody></table></div>`;
}

function render({ scroll = true, focus = true, chapterReturn = null } = {}) {
  if (typeof physicsScratchpad !== 'undefined') physicsScratchpad.unmount();
  const page = tab();
  const session = progressState.session;
  chapter16Bench?.destroy();
  chapter16Bench = null;
  if (page !== 'experiments') pendingChapter16Practice = null;
  if (scroll && page === 'chapters') {
    const chapterId = Number(/^#chapter-(\d+)$/.exec(location.hash)?.[1]);
    if (chapters[chapterId - 1]) chapterReturn = { chapterId, filter: 'all' };
  }
  updateHeader();
  if (page === 'mistakes') showMistakes();
  else if (page === 'records') showRecords();
  else if (page === 'mind-map') showPhysicsMindMap(main);
  else if (page === 'experiments') {
    const id = Number(location.hash.slice('#experiment-'.length));
    chapter16Bench = (id>=61?chapter17Labs:chapter16Labs).mount(main, id, () => {
      const start = pendingChapter16Practice;
      pendingChapter16Practice = null;
      if (start) start();
      else startChapterPractice(id>=61?17:16, null, true);
    });
  }
  else if (page === 'practice' && session?.completed) showResult(session);
  else if (page === 'practice' && session) showQuiz(session);
  else {
    if (chapterReturn) filter = chapterReturn.filter;
    showChapters();
  }
  const chapter = chapterReturn && main.querySelector(`#chapter-${chapterReturn.chapterId}`);
  const schedule = location.hash === '#review-schedule' ? main.querySelector('#review-schedule') : null;
  const focusTarget = schedule?.querySelector('h2') ?? chapter?.querySelector('.start-button') ?? main;
  if (focus) focusTarget.focus({ preventScroll: true });
  if (!scroll) return;
  if (schedule) schedule.scrollIntoView();
  else if (!chapter) window.scrollTo(0, 0);
  else {
    const offset = chapterReturn.width === window.innerWidth ? chapterReturn.offset : 24;
    window.scrollTo(0, window.scrollY + chapter.getBoundingClientRect().top - offset);
  }
}

function choose(input) {
  if (!input || input.disabled) return;
  input.checked = true;
  draft = Number(input.value);
  for (const option of main.querySelectorAll('.option')) {
    option.classList.toggle('chosen', option.contains(input));
  }
  main.querySelector('[data-action="submit"]').disabled = false;
}

document.addEventListener('change', event => {
  if (event.target.matches('input[name="answer"]')) choose(event.target);
});

document.addEventListener('selectionchange', () => {
  if (!window.getSelection()?.isCollapsed) keywordSelection = readKeywordSelection();
});

document.addEventListener('pointerdown', event => {
  if (event.target.closest('.keyword-tools button')) {
    if (readKeywordSelection() ?? keywordSelection) event.preventDefault();
  } else {
    keywordSelection = null;
  }
});

document.addEventListener('click', event => {
  const control = event.target.closest('button[data-action]');
  if (!control || control.disabled) return;
  const { action, id, level, short } = control.dataset;
  const session = progressState.session;
  if (action === 'highlight' || action === 'erase-highlight') {
    updateKeywordMark(action === 'erase-highlight');
    return;
  }
  if (action === 'filter') {
    filter = id;
    render({ scroll: false, focus: false });
    main.querySelector(`[data-action="filter"][data-id="${id}"]`)?.focus({ preventScroll: true });
  }
  if (action === 'guide') showGuide(Number(id));
  if (action === 'close') guide.close();
  if (action === 'start') {
    const chapterId = Number(id);
    const labs=chapterId===17?chapter17Labs:chapter16Labs;
    const first=chapterId===17?61:59;
    if ([16,17].includes(chapterId) && !labs.complete()) {
      const position = chapterReturnPosition(chapterId);
      pendingChapter16Practice = () => startChapterPractice(chapterId, level, short, position);
      if (guide.open) guide.close();
      navigate('experiment-'+(labs.done(first)?first+1:first));
    } else {
      startChapterPractice(chapterId, level, short);
    }
  }
  if (action === 'mix') {
    begin(pickPracticeQuestions(questionBank, 12), '全册混刷');
  }
  if (action === 'start-all') begin(questionBank, '中考真题与模拟');
  if (action === 'retry-all') begin(wrongQuestions(), '错题重练', { back: 'mistakes' });
  if (action === 'retry-one' && activeQuestionIds.has(id)) begin([lookup.get(id)], '错题重练', { back: 'mistakes' });
  if (action === 'retry-round' && session) {
    begin(roundMistakes(session), '本轮错题重练', { back: 'mistakes', chapterReturn: previousChapterPosition(session) });
  }
  if (action === 'hint') {
    hintOpen = !hintOpen;
    main.querySelector('#hint').hidden = !hintOpen;
    control.setAttribute('aria-expanded', String(hintOpen));
    control.textContent = hintOpen ? '收起提示' : '看提示';
  }
  if (action === 'submit' && draft !== null && session) {
    const item = session.order[session.index];
    if (Object.hasOwn(session.answers, item.id)) return;
    session.answers[item.id] = draft;
    progressState.latest[item.id] = draft;
    progressState.latestOptionOrder ??= {};
    if (draft === 0) delete progressState.latestOptionOrder[item.id];
    else progressState.latestOptionOrder[item.id] = item.options;
    draft = null;
    hintOpen = false;
    storeProgress();
    showQuiz(session);
    const feedback = main.querySelector('#feedback');
    feedback.focus({ preventScroll: true });
    feedback.scrollIntoView({ block: 'nearest' });
  }
  if (action === 'next' && session) {
    if (session.index + 1 < session.order.length) session.index++;
    else session.completed = true;
    storeProgress();
    render();
  }
});

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') keywordSelection = null;
  if (tab() !== 'practice' || guide.open || event.altKey || event.ctrlKey || event.metaKey) return;
  const keys = ['a', 'b', 'c', 'd'];
  const letter = keys.indexOf(event.key.toLowerCase());
  const index = letter < 0 && /^[1-4]$/.test(event.key) ? Number(event.key) - 1 : letter;
  if (index < 0) return;
  const input = main.querySelectorAll('input[name="answer"]')[index];
  if (!input || input.disabled) return;
  event.preventDefault();
  choose(input);
  input.focus({ preventScroll: true });
});

if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';
window.addEventListener('hashchange', event => {
  draft = null;
  hintOpen = false;
  const chapterReturn = tab() === 'chapters' && new URL(event.oldURL).hash === '#practice'
    ? previousChapterPosition(progressState.session) : null;
  render({ chapterReturn });
});
removeRetiredQuestionsFromSession();
render();

