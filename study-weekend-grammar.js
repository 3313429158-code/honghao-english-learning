/* November 27 homework. The three passages are submitted and graded independently. */
let weekendPassages = null;
let weekendTab = 'A';
let weekendLoading = false;
let weekendLoadError = false;
let weekendDraftTimer;

async function loadWeekendGrammar() {
  if (weekendLoading) return;
  weekendLoading = true;
  weekendLoadError = false;
  try {
    const response = await fetch('study-data/weekend-grammar-1127.json?v=20261203-class');
    if (!response.ok) throw new Error('作业读取失败');
    const passages = await response.json();
    if (passages.length !== 3 || !passages.every(p => p.questions.length === 10)) throw new Error('作业不完整');
    weekendPassages = passages;
  } catch {
    weekendLoadError = true;
  } finally {
    weekendLoading = false;
    if (page === 'english-weekend') render();
  }
}

function weekendKey(passage) {
  return 'weekend-20261127-' + passage.id;
}

function weekendRecord(passage) {
  const empty = {answers: Array(passage.questions.length).fill(''), submitted:false, decision:''};
  try {
    const record = JSON.parse(drafts[weekendKey(passage)] || 'null');
    if (record && typeof record.submitted === 'boolean' && Array.isArray(record.answers)
        && record.answers.length === empty.answers.length
        && record.answers.every(value => typeof value === 'string' && value.length <= 64)
        && (!record.submitted || record.answers.every(value => value.trim()))
        && ['', 'right', 'wrong'].includes(record.decision)) return record;
  } catch { /* An unrelated or outdated draft does not prevent opening this passage. */ }
  return empty;
}

function saveWeekendRecord(passage, record, nextQuestions = questions) {
  const key = weekendKey(passage);
  const encoded = JSON.stringify(record);
  if (drafts[key] === encoded && nextQuestions === questions) return true;
  const previous = drafts;
  drafts = {...drafts, [key]:encoded};
  if (persist(nextQuestions)) return true;
  drafts = previous;
  return false;
}

const normalizeWeekendAnswer = value => value.normalize('NFKC').trim().toLowerCase().replace(/\s+/g, ' ');
const weekendUnknown = value => ['?', '不会', '不知道'].includes(normalizeWeekendAnswer(value));
function weekendGrade(q, value, decision) {
  const answer = normalizeWeekendAnswer(value);
  if (q.answers.includes(answer) || (q.number === 12 && answer === 'promote')) return 'right';
  // The answer key explicitly allows discussion of other verbs after "helped".
  if (q.number === 12 && /^[a-z]+$/.test(answer)) return decision || 'pending';
  return 'wrong';
}

function weekendResults(passage, record = weekendRecord(passage)) {
  return record.submitted ? passage.questions.map((q, i) => ({
    q, passage, answer:record.answers[i], status:weekendGrade(q, record.answers[i], record.decision)
  })) : [];
}

function weekendParagraph(passage, q) {
  return passage.paragraphs.find(text => text.includes('[[' + q.number + ']]'))
    .replace(/\[\[(\d+)\]\]/g, (_, n) => Number(n) === q.number ? '______'
      : passage.questions.find(other => other.number === Number(n)).answers[0]);
}

function weekendWrongQuestions(rows) {
  if (!rows.length) return questions;
  const updated = new Map(questions.map(item => [item.id, item]));
  const today = dayKey();
  const now = new Date().toISOString();
  for (const {passage, q, answer} of rows) {
    const prior = updated.get(q.deskId);
    const marker = 'weekend-20261127-' + q.number;
    if (prior?.history.some(event => event.assignment === marker)) continue;
    const item = prior || {
      id:q.deskId, subject:'english', topic:q.topic, source:'11月27日周末作业 · ' + passage.label,
      originalNumber:passage.id + ' 篇第 ' + q.number + ' 空', question:weekendParagraph(passage,q),
      answer:q.answers.join(' / '), explanation:q.explanation + '\n课堂笔记　' + q.note,
      variant:q.variant || null, reason:'其他', note:'', photo:'', photoOnly:false, sample:false,
      classroom:true, created:now, history:[], masterySince:today, masteryLog:[]
    };
    const event = {day:today, correct:false, variant:false, response:answer, assignment:marker};
    const next = {...item, history:[...item.history, event], updated:now, level:0, due:today};
    if (prior && mastered(prior)) next.masteryLog = [...prior.masteryLog, {day:today, mastered:false}];
    updated.set(q.deskId, next);
  }
  return [...updated.values()];
}

function weekendFormValues(form, passage) {
  return passage.questions.map(q => form.elements.namedItem('blank-' + q.number).value.trim().slice(0,64));
}

function saveVisibleWeekendDraft() {
  clearTimeout(weekendDraftTimer);
  const form = view.querySelector('#weekend-form');
  if (!form || !weekendPassages) return;
  const passage = weekendPassages.find(p => p.id === form.dataset.passage);
  if (!passage) return;
  const record = weekendRecord(passage);
  if (!record.submitted) saveWeekendRecord(passage, {...record, answers:weekendFormValues(form,passage)});
}

function submitWeekendPassage(form) {
  clearTimeout(weekendDraftTimer);
  const passage = weekendPassages.find(p => p.id === form.dataset.passage);
  if (!passage || weekendRecord(passage).submitted) return;
  const answers = weekendFormValues(form,passage);
  const missing = answers.findIndex(answer => !answer);
  if (missing >= 0) {
    const control = form.elements.namedItem('blank-' + passage.questions[missing].number);
    control.focus();
    notify('第 ' + passage.questions[missing].number + ' 空还没作答。暂时不会可以填 ?。');
    return;
  }
  const record = {answers, submitted:true, decision:''};
  const wrong = weekendResults(passage,record).filter(row => row.status === 'wrong');
  if (!saveWeekendRecord(passage, record, weekendWrongQuestions(wrong))) return;
  render();
  view.querySelector('#weekend-result')?.focus();
}

function decideWeekendAnswer(decision) {
  const passage = weekendPassages.find(p => p.id === 'B');
  const record = weekendRecord(passage);
  const row = weekendResults(passage,record).find(r => r.q.number === 12);
  if (!row || row.status !== 'pending' || !['right','wrong'].includes(decision)) return;
  if (!saveWeekendRecord(passage, {...record, decision}, weekendWrongQuestions(decision === 'wrong' ? [row] : []))) return;
  render();
  view.querySelector('#weekend-result')?.focus();
}

const weekendStatus = {right:'答对', wrong:'需订正', pending:'待课堂确认'};
function weekendTabs() {
  const tabs = weekendPassages.map(p => ({id:p.id, label:p.id + ' · ' + p.label, done:weekendRecord(p).submitted}));
  tabs.push({id:'ERRORS', label:'本次错题汇总', done:false});
  return '<nav class="wk-tabs" aria-label="作业篇目">' + tabs.map(t =>
    '<a href="#english-weekend-' + t.id.toLowerCase() + '"' + (weekendTab === t.id ? ' aria-current="page"' : '') + '>'
    + esc(t.label) + (t.done ? '<small>已批改</small>' : '') + '</a>').join('') + '</nav>';
}

function weekendText(passage, record) {
  const inputs = new Map(passage.questions.map((q,i) => {
    const label = '第 ' + q.number + ' 空';
    const value = record.answers[i];
    const status = record.submitted ? weekendGrade(q,value,record.decision) : '';
    const body = record.submitted
      ? '<span class="wk-fill ' + status + '" aria-label="' + label + '，' + weekendStatus[status] + '">'
        + esc(weekendUnknown(value) ? '暂时不会' : value) + '</span>'
      : '<input name="blank-' + q.number + '" aria-label="' + label
        + '" maxlength="64" autocomplete="off" autocapitalize="off" spellcheck="false" value="' + esc(value) + '">';
    return [q.number, '<span class="wk-blank"><span class="wk-number">(' + q.number + ')</span>' + body + '</span>'];
  }));
  return '<div class="wk-text" lang="en">' + passage.paragraphs.map(p => '<p>' + esc(p)
    .replace(/\[\[(\d+)\]\]/g, (_, n) => inputs.get(Number(n))) + '</p>').join('') + '</div>'
    + '<details class="wk-gloss"><summary>原卷词语提示</summary><p>' + esc(passage.glossary) + '</p></details>';
}

function weekendAnswerLabel(q) {
  return q.answers.join(' / ');
}
function weekendAnalysis(row) {
  const {q, answer, status} = row;
  const answerText = weekendUnknown(answer) ? '暂时不会' : answer;
  let teacher = '';
  if (status === 'pending') {
    teacher = '<p>参考填法是 with。若填动词原形，请把整句读一遍，判断这个动词能否和 the cultural exchanges 搭配。</p>'
      + '<div class="action-row">' + action('采纳这个答案','weekend-decide','right','button primary')
      + action('记为错题','weekend-decide','wrong') + '</div>';
  }
  const reference = q.number === 12 ? 'with（原参考答案），promote 也可' : weekendAnswerLabel(q);
  return '<details class="wk-analysis ' + status + '" id="wk-q-' + q.number + '"' + (status !== 'right' ? ' open' : '') + '>'
    + '<summary><b>第 ' + q.number + ' 空</b><span>' + esc(q.topic) + '</span><em>' + weekendStatus[status] + '</em></summary>'
    + '<div class="wk-explain"><p><b>你的作答</b> ' + esc(answerText) + '　<b>参考答案</b> ' + esc(reference) + '</p>' + teacher
    + '<p><b>圈出线索</b> <span lang="en">' + esc(q.clue) + '</span></p>'
    + '<p><b>怎么判断</b> ' + esc(q.explanation) + '</p>'
    + '<p class="wk-note"><b>笔记抄这句</b> ' + esc(q.note) + '</p></div></details>';
}

function weekendErrorGroups(rows) {
  const groups = new Map();
  for (const row of rows.filter(row => row.status === 'wrong')) {
    if (!groups.has(row.q.topic)) groups.set(row.q.topic, []);
    groups.get(row.q.topic).push(row);
  }
  if (!groups.size) return '<p class="muted">目前没有已判错的空。</p>';
  return [...groups].sort((a,b) => b[1].length - a[1].length).map(([topic, items]) =>
    '<div class="wk-error-group"><h3>' + esc(topic) + ' <small>' + items.length + ' 空</small></h3><ul>'
    + items.map(({q,passage,answer}) => '<li><span class="wk-question-ref">' + passage.id + ' · 第 ' + q.number + ' 空</span> '
      + '<span class="wk-correction">' + esc(weekendUnknown(answer) ? '暂时不会' : answer) + ' → <b>'
      + esc(weekendAnswerLabel(q)) + '</b></span><p>' + esc(q.note) + '</p></li>').join('') + '</ul></div>').join('');
}

function weekendCounts(rows) {
  const count = status => rows.filter(row => row.status === status).length;
  const pending = count('pending');
  return '答对 ' + count('right') + ' / ' + rows.length + ' 空 · 需订正 ' + count('wrong') + ' 空'
    + (pending ? ' · 待课堂确认 ' + pending + ' 空' : '');
}

function renderWeekendGrammar() {
  if (!weekendPassages) {
    if (!weekendLoadError && !weekendLoading) loadWeekendGrammar();
    return '<section class="panel">' + (weekendLoadError
      ? '<p role="alert">作业暂时没有加载成功。</p>' + action('重新加载作业','weekend-load')
      : '<p role="status">正在打开周末作业…</p>') + '</section>';
  }
  const tabs = weekendTabs();
  if (weekendTab === 'ERRORS') {
    const completed = weekendPassages.filter(p => weekendRecord(p).submitted);
    const rows = completed.flatMap(p => weekendResults(p));
    const wrong = rows.filter(r => r.status === 'wrong');
    const pending = rows.some(r => r.status === 'pending');
    return tabs + '<section class="panel wk-summary"><h2>本次错题汇总</h2><p>已批改 ' + completed.length + ' / 3 篇'
      + (rows.length ? ' · ' + weekendCounts(rows) : '。每提交一篇，这里就会按考点归纳错题。') + '</p>'
      + (rows.length ? weekendErrorGroups(rows) : '')
      + '<div class="action-row">' + (wrong.some(r => getQuestion(r.q.deskId)) ? action('重练本次错题','weekend-retry','','button primary') : '')
      + (pending ? href('回 B 篇确认第 12 空','english-weekend-b','button secondary') : '')
      + href('返回英语工作台','english','button secondary') + '</div></section>';
  }
  const passage = weekendPassages.find(p => p.id === weekendTab) || weekendPassages[0];
  const record = weekendRecord(passage);
  const rows = weekendResults(passage,record);
  const top = '<div class="wk-heading"><div><h2>' + esc(passage.title) + '</h2><p>' + esc(passage.source)
    + ' · 本册第 ' + passage.questions[0].number + '—' + passage.questions.at(-1).number + ' 空</p></div></div>';
  if (!record.submitted) {
    return tabs + '<section class="panel wk-passage">' + top + '<form id="weekend-form" data-passage="' + passage.id
      + '">' + weekendText(passage,record) + '<div class="wk-submit"><div><b id="wk-progress">已填 '
      + record.answers.filter(s => s.trim()).length + ' / 10 空</b><p>暂时不会的空可填 ?，批改后一起讲。</p></div>'
      + '<button type="submit" class="button primary">提交本篇并批改</button></div></form></section>';
  }
  const nextId = {A:'b', B:'c', C:'errors'}[passage.id];
  return tabs + '<section class="panel wk-passage">' + top + weekendText(passage,record) + '</section>'
    + '<section class="panel wk-summary" id="weekend-result" tabindex="-1"><h2>本篇批改</h2><p class="wk-score">'
    + weekendCounts(rows) + '</p><h3>本篇错题归纳</h3>' + weekendErrorGroups(rows) + '</section>'
    + '<section class="panel wk-details"><div class="wk-details-heading"><h2>逐空讲评与笔记</h2>'
    + action('展开全部解析','weekend-expand') + '</div>' + rows.map(weekendAnalysis).join('')
    + '<div class="action-row">' + href(nextId === 'errors' ? '查看本次错题汇总' : '进入下一篇','english-weekend-' + nextId,'button primary')
    + '</div></section>';
}

Object.assign(handlers, {
  'weekend-load':() => { loadWeekendGrammar(); render(); },
  'weekend-expand':button => {
    const details = [...view.querySelectorAll('.wk-analysis')];
    const open = details.some(item => !item.open);
    for (const item of details) item.open = open;
    button.textContent = open ? '收起全部解析' : '展开全部解析';
  },
  'weekend-decide':(_, decision) => decideWeekendAnswer(decision),
  'weekend-retry':() => {
    const rows = weekendPassages.flatMap(p => weekendResults(p)).filter(r => r.status === 'wrong');
    startRound(rows.map(r => getQuestion(r.q.deskId)).filter(Boolean));
  }
});
document.addEventListener('submit', event => {
  if (event.target.id !== 'weekend-form') return;
  event.preventDefault();
  submitWeekendPassage(event.target);
});
document.addEventListener('input', event => {
  const form = event.target.form;
  if (form?.id !== 'weekend-form') return;
  const passage = weekendPassages.find(p => p.id === form.dataset.passage);
  const count = weekendFormValues(form,passage).filter(Boolean).length;
  document.querySelector('#wk-progress').textContent = '已填 ' + count + ' / 10 空';
  clearTimeout(weekendDraftTimer);
  weekendDraftTimer = setTimeout(saveVisibleWeekendDraft, 200);
});
window.addEventListener('pagehide', () => { if (page === 'english-weekend') saveVisibleWeekendDraft(); });
