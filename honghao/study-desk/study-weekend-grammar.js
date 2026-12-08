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

const notebookQuiz = [
  ['固定搭配','I stayed home instead ___ going out.','from|of|with',1,'instead of 后接名词、代词或动词的 -ing 形式。instead 也能独立使用：I stayed home instead.'],
  ['固定搭配','She can not only sing ___ also dance.','and|or|but',2,'not only … but also … 表示“不仅……而且……”，这里连接 sing 和 dance。'],
  ['固定搭配','我要的是水，不是茶。I want ___ tea but water.','not|no|never',0,'not A but B 表示“不是 A，而是 B”。记得 not 末尾的 t。'],
  ['固定搭配','Can you help me ___ my homework?','of|with|from',1,'help sb. with sth. 表示“在某事上帮助某人”。'],
  ['固定搭配','She comes ___ Shenzhen.','from|at|to',0,'come from 表示“来自”。主语是 she，所以用 comes。'],
  ['固定搭配','She plays ___ piano. Her brother plays ___ football.','the / the|不填 / the|the / 不填',2,'弹钢琴用 play the piano，踢足球用 play football。'],
  ['冠词和时间介词','I saw ___ bird in ___ old tree. ___ bird was singing.','an / a / The|a / an / The|a / the / An',1,'bird 以辅音音素开头，用 a。old 以元音音素开头，用 an。再次提到同一只鸟，用 the。'],
  ['冠词和时间介词','___ Monday morning；___ June；___ 2026','on / in / in|in / on / in|on / on / in',0,'具体某天的早晨用 on，月份、年份前用 in。'],
  ['冠词和时间介词','We stayed there ___ two days.','on|at|for',2,'two days 是一段时间，for two days 表示“持续两天”。'],
  ['连词','Tea ___ coffee? / She sings ___ dances. / It was cold, ___ he went out. / It rained, ___ we stayed in.','and / or / so / but|or / and / but / so|or / but / and / so',1,'依次是选择、并列、转折、结果。第三句也可以用 yet 表示转折。'],
  ['连词','哪一句正确表达“虽然天气冷，他还是出门了”？','Although it was cold, but he went out.|It was cold, so he stayed in.|Though it was cold, he still went out.',2,'though 和 although 都表示“虽然”。也可以说 It was cold, but he went out.'],
  ['序数词','第一、第二、第三依次怎么拼？','first / second / third|one / two / three|first / twoth / threeth',0,'one → first，two → second，three → third。第三首曲子是 the third piece。'],
  ['序数词','第五、第八、第九、第十二，哪组全部拼对？','fiveth / eighth / ninth / twelfth|fifth / eighth / ninth / twelfth|fifth / eightth / nineth / twelveth',1,'five、twelve 去 ve 加 fth；eight 已有 t，只加 h；nine 去 e 加 th。'],
  ['序数词','“在她十一岁生日那天”怎么说？','on her eleven birthday|on her the eleventh birthday|on her eleventh birthday',2,'eleven → eleventh。有 her 表示“她的”，直接接 eleventh birthday。']
];
const notebookKey = 'honghao-notebook-choice-v1';
let notebookRound = {ids:notebookQuiz.map((_,i)=>i), picks:{}, graded:false};
try {
  const old = JSON.parse(localStorage.getItem(notebookKey));
  if (old && Array.isArray(old.ids) && old.ids.length && old.picks && typeof old.graded === 'boolean'
      && old.ids.every(i => Number.isInteger(i) && notebookQuiz[i] && (old.picks[i] === undefined ? !old.graded : [0,1,2].includes(old.picks[i])))) notebookRound = old;
} catch {}
function saveNotebook() {
  try { localStorage.setItem(notebookKey, JSON.stringify(notebookRound)); } catch { notify('当前浏览器无法保存进度，本页仍可继续作答。'); }
}
function notebookWrong() {
  return notebookRound.ids.filter(i=>notebookRound.picks[i] !== notebookQuiz[i][3]);
}
function notebookBody() {
  const {ids,picks,graded} = notebookRound;
  const wrong = notebookWrong();
  const filled = ids.filter(i=>picks[i] !== undefined).length;
  const score = graded ? '<p role="status"><b>答对 ' + (ids.length-wrong.length) + ' / ' + ids.length + ' 题</b> · ' + (wrong.length ? '错题 ' + wrong.map(i=>i+1).join('、') : '全部答对，可以做语法填空了。') + '</p>' : '';
  return score + ids.map(i=>{
    const [topic,prompt,choices,key,note] = notebookQuiz[i];
    return '<fieldset style="margin:.8rem 0;padding:.65rem;border:1px solid var(--line);border-radius:.5rem"><legend><b>第 '+(i+1)+' 题 · '+topic+'</b></legend><p>'+esc(prompt)+'</p>'
      + choices.split('|').map((option,j)=>'<label style="display:inline-flex;align-items:center;gap:.4rem;padding:.55rem .8rem;cursor:pointer"><input type="radio" style="width:auto" name="wk-choice-'+i+'" data-wk-choice="'+i+'" value="'+j+'" '+(picks[i]===j?'checked ':'')+(graded?'disabled':'')+'> '+String.fromCharCode(65+j)+'. '+esc(option)+'</label>').join('')
      + (graded?'<p class="wk-note"><b>'+(picks[i]===key?'✓ 答对':'需订正 · 正确答案 '+String.fromCharCode(65+key))+'</b>　'+esc(note)+'</p>':'')+'</fieldset>';
  }).join('') + '<div class="action-row">'+(graded ? (wrong.length?action('只重练错题','notebook-retry','','button primary'):'') + action('重新做全部 14 题','notebook-all') : '<span id="wk-choice-count">已选 '+filled+' / '+ids.length+' 题</span>'+action('提交复习并批改','notebook-grade','','button primary'))+'</div>';
}
function weekendNotebookReview() {
  return '<details class="panel wk-passage" '+(weekendTab==='A'&&!weekendRecord(weekendPassages[0]).submitted?'open':'')+'><summary><strong>课前复习 · 笔记选择题</strong></summary><p>每题选一项，全部选好后提交，再看解析。</p><div id="wk-choice-body" tabindex="-1">'+notebookBody()+'</div></details>';
}
function refreshNotebook() {
  saveNotebook();
  const host = view.querySelector('#wk-choice-body');
  host.innerHTML = notebookBody();
  host.focus();
}
document.addEventListener('change', event=>{
  const input = event.target.closest?.('input[data-wk-choice]');
  if (!input || notebookRound.graded) return;
  notebookRound.picks[input.dataset.wkChoice] = Number(input.value);
  saveNotebook();
  view.querySelector('#wk-choice-count').textContent = '已选 '+notebookRound.ids.filter(i=>notebookRound.picks[i]!==undefined).length+' / '+notebookRound.ids.length+' 题';
});
Object.assign(handlers,{
  'notebook-grade':()=>{
    const missing = notebookRound.ids.find(i=>notebookRound.picks[i]===undefined);
    if (missing !== undefined) {view.querySelector('[name="wk-choice-'+missing+'"]').focus(); notify('第 '+(missing+1)+' 题还没选。');return;}
    notebookRound.graded=true;refreshNotebook();
  },
  'notebook-retry':()=>{const ids=notebookWrong();if(ids.length){notebookRound={ids,picks:{},graded:false};refreshNotebook();}},
  'notebook-all':()=>{notebookRound={ids:notebookQuiz.map((_,i)=>i),picks:{},graded:false};refreshNotebook();}
});

const weekendTokens = /([A-Za-z]+(?:['’-][A-Za-z]+)*)/g;

function weekendSentences(paragraph) {
  // A question inside a quotation can be followed by the rest of the same sentence.
  return paragraph.replace(/([.!?][”’]?)\s+(?=[“‘]?[A-Z])/g, '$1\n').split('\n');
}

function weekendWords(fragment, before, after, saved) {
  let offset = 0;
  return fragment.split(weekendTokens).map((token, i) => {
    const start = offset;
    offset += token.length;
    if (i % 2 === 0) return esc(token);
    const word = classroomWordbook.normalize(token);
    if (!Object.hasOwn(weekendWordMeanings, word)) return esc(token);
    const context = before + fragment.slice(0, start) + '|' + token + '|' + fragment.slice(offset) + after;
    const [pos, meaning] = weekendWordSense(word, context);
    return '<button type="button" class="wk-word' + (saved.has(word) ? ' is-saved' : '')
      + '" tabindex="-1" data-action="weekend-word" data-value="' + esc(word)
      + '" data-pos="' + esc(pos) + '" data-meaning="' + esc(meaning) + '">' + esc(token) + '</button>';
  }).join('');
}

function weekendBlank(q, record, index, before, after, saved) {
  const label = '第 ' + q.number + ' 空';
  const value = record.answers[index];
  let body;
  if (record.submitted) {
    const status = weekendGrade(q, value, record.decision);
    const accepted = q.answers.includes(normalizeWeekendAnswer(value)) || (q.number === 12 && normalizeWeekendAnswer(value) === 'promote');
    const contents = accepted ? weekendWords(value, before, after, saved)
      : esc(weekendUnknown(value) ? '暂时不会' : value);
    body = '<span class="wk-fill ' + status + '" aria-label="' + label + '，' + weekendStatus[status] + '">' + contents + '</span>';
  } else {
    body = '<input name="blank-' + q.number + '" aria-label="' + label
      + '" maxlength="64" autocomplete="off" autocapitalize="off" spellcheck="false" value="' + esc(value) + '">';
  }
  return '<span class="wk-blank"><span class="wk-number">(' + q.number + ')</span>' + body + '</span>';
}

function weekendSentence(text, id, passage, record, saved) {
  const original = text.replace(/\[\[(\d+)\]\]/g, (_, n) => {
    if (!record.submitted) return '______';
    const i = passage.questions.findIndex(q => q.number === Number(n));
    const q = passage.questions[i];
    const answer = normalizeWeekendAnswer(record.answers[i]);
    return q.answers.includes(answer) || (q.number === 12 && answer === 'promote') ? answer : q.answers[0];
  });
  let offset = 0;
  const content = text.split(/(\[\[\d+\]\])/g).map((part, i) => {
    const before = text.slice(0, offset);
    offset += part.length;
    const after = text.slice(offset);
    if (i % 2 === 0) return weekendWords(part, before, after, saved);
    const n = Number(part.slice(2, -2));
    const index = passage.questions.findIndex(q => q.number === n);
    return weekendBlank(passage.questions[index], record, index, before, after, saved);
  }).join('');
  return '<span data-wk-sentence="' + esc(id) + '" data-original="' + esc(original) + '">' + content + '</span>';
}

function weekendText(passage, record, saved) {
  return '<div class="wk-text" lang="en">' + passage.paragraphs.map((paragraph, p) => '<p>'
    + weekendSentences(paragraph).map((sentence, i) => weekendSentence(sentence, p + '-' + i, passage, record, saved)).join(' ')
    + '</p>').join('') + '</div>'
    + '<details class="wk-gloss"><summary>原卷词语提示</summary><p>' + esc(passage.glossary) + '</p></details>';
}

let weekendOpenWord = null;

function positionWeekendDefinition() {
  if (!weekendOpenWord?.isConnected) { weekendOpenWord = null; return; }
  const panel = view.querySelector('#wk-definition');
  if (!panel || panel.hidden) return;
  const anchor = weekendOpenWord.getBoundingClientRect();
  if (anchor.bottom < 0 || anchor.top > window.innerHeight) { closeWeekendDefinition(); return; }
  const box = panel.getBoundingClientRect();
  panel.style.left = Math.max(8, Math.min(anchor.left, window.innerWidth - box.width - 8)) + 'px';
  const below = anchor.bottom + 7;
  panel.style.top = (below + box.height < window.innerHeight - 8 ? below : Math.max(8, anchor.top - box.height - 7)) + 'px';
}

function closeWeekendDefinition() {
  if (!weekendOpenWord) return;
  const panel = view.querySelector('#wk-definition');
  if (panel) panel.hidden = true;
  weekendOpenWord.removeAttribute('aria-describedby');
  weekendOpenWord = null;
}

function weekendWordFocus(button) {
  const previous = view.querySelector('.wk-word[tabindex="0"]');
  if (previous && previous !== button) previous.tabIndex = -1;
  button.tabIndex = 0;
}

function updateWeekendMarks() {
  const saved = new Set(classroomWordbook.list().map(item => item.word));
  for (const item of view.querySelectorAll('.wk-word')) item.classList.toggle('is-saved', saved.has(item.dataset.value));
  const count = view.querySelector('#wk-word-count');
  if (count) count.textContent = saved.size;
}

function markWeekendWord(button, word) {
  const passage = weekendPassages.find(p => p.id === weekendTab);
  const context = button.closest('[data-wk-sentence]');
  if (!passage || !context) return;
  closeWeekendDefinition();
  weekendWordFocus(button);
  const saved = classroomWordbook.save({
    word, display: ['人名', '专有名词', '缩写'].includes(button.dataset.pos) || word === 'i' ? button.textContent : word,
    meaning:button.dataset.meaning, part_of_speech:button.dataset.pos,
    passage:passage.id, source:'周末语法填空 ' + passage.id + ' · ' + passage.label,
    sentenceId:context.dataset.wkSentence, sentence:context.dataset.original
  });
  if (saved) updateWeekendMarks();
  const panel = view.querySelector('#wk-definition');
  panel.querySelector('strong').textContent = button.textContent;
  panel.querySelector('.wk-definition-meaning').textContent = button.dataset.pos + ' · ' + button.dataset.meaning;
  panel.querySelector('small').textContent = saved ? '已收入生词本' : '浏览器未能保存这个词';
  panel.hidden = false;
  button.setAttribute('aria-describedby', 'wk-definition');
  weekendOpenWord = button;
  positionWeekendDefinition();
}

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') { closeWeekendDefinition(); return; }
  if (!event.target.matches?.('.wk-word') || !['ArrowLeft','ArrowRight'].includes(event.key)) return;
  const words = [...view.querySelectorAll('.wk-word')];
  const next = words[words.indexOf(event.target) + (event.key === 'ArrowRight' ? 1 : -1)];
  if (next) { event.preventDefault(); weekendWordFocus(next); next.focus(); }
});
function dismissWeekendWord(event) {
  if (weekendOpenWord && !event.target.closest?.('.wk-word, #wk-definition')) closeWeekendDefinition();
}
document.addEventListener('click', dismissWeekendWord);
document.addEventListener('focusin', event => {
  if (weekendOpenWord && event.target !== weekendOpenWord && !event.target.closest?.('#wk-definition')) closeWeekendDefinition();
});
window.addEventListener('scroll', positionWeekendDefinition, true);
window.addEventListener('resize', positionWeekendDefinition);
window.addEventListener('hashchange', closeWeekendDefinition);
window.addEventListener('storage', event => {
  if (page === 'english-weekend' && classroomWordbook.isStorageKey(event.key)) updateWeekendMarks();
});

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
  const tabs = (weekendTab === 'ERRORS' ? '' : weekendNotebookReview()) + weekendTabs();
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
  const saved = new Set(classroomWordbook.list().map(item => item.word));
  const title = weekendSentence(passage.title, 'title', passage, record, saved).replace('tabindex="-1"', 'tabindex="0"');
  const top = '<div class="wk-heading"><div><h2 lang="en">' + title + '</h2><p>' + esc(passage.source)
    + ' · 本册第 ' + passage.questions[0].number + '—' + passage.questions.at(-1).number + ' 空</p></div>'
    + '<a class="wk-book-link" href="../english/vocabulary.html?v=20261203-wordbook#weekend-' + passage.id.toLowerCase()
    + '">' + icon('book') + ' 生词本 <span id="wk-word-count" title="本机课堂生词数">' + saved.size + '</span></a></div>'
    + '<p class="wk-word-help" title="键盘可用左右方向键选词，回车查看释义">点英文单词看中文，标黄的词会收进生词本。</p>'
    + '<aside id="wk-definition" class="wk-definition" lang="zh-CN" role="status" hidden>'
    + '<strong lang="en"></strong><span class="wk-definition-meaning"></span><small></small></aside>';
  if (!record.submitted) {
    return tabs + '<section class="panel wk-passage">' + top + '<form id="weekend-form" data-passage="' + passage.id
      + '">' + weekendText(passage,record,saved) + '<div class="wk-submit"><div><b id="wk-progress">已填 '
      + record.answers.filter(s => s.trim()).length + ' / 10 空</b><p>暂时不会的空可填 ?，批改后一起讲。</p></div>'
      + '<button type="submit" class="button primary">提交本篇并批改</button></div></form></section>';
  }
  const nextId = {A:'b', B:'c', C:'errors'}[passage.id];
  return tabs + '<section class="panel wk-passage">' + top + weekendText(passage,record,saved) + '</section>'
    + '<section class="panel wk-summary" id="weekend-result" tabindex="-1"><h2>本篇批改</h2><p class="wk-score">'
    + weekendCounts(rows) + '</p><h3>本篇错题归纳</h3>' + weekendErrorGroups(rows) + '</section>'
    + '<section class="panel wk-details"><div class="wk-details-heading"><h2>逐空讲评与笔记</h2>'
    + action('展开全部解析','weekend-expand') + '</div>' + rows.map(weekendAnalysis).join('')
    + '<div class="action-row">' + href(nextId === 'errors' ? '查看本次错题汇总' : '进入下一篇','english-weekend-' + nextId,'button primary')
    + '</div></section>';
}

Object.assign(handlers, {
  'weekend-word':markWeekendWord,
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
