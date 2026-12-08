/* English word practice shares the study desk's saved records and backups. */
let wordProgress = {};
let wordContexts = null;
let wordContextLoading = false;
let wordContextError = false;
let drillGroup = 1;
let drillFeedback = null;
const drillRoundSize = 8;

function validWordProgress(data) {
  if (!data || typeof data !== 'object' || Array.isArray(data)) return false;
  return Object.entries(data).every(([group, record]) =>
    /^[1-9]\d*$/.test(group) && Number(group) <= 50 && record &&
    Number.isSafeInteger(record.run) && record.run >= 0 &&
    record.marks && typeof record.marks === 'object' && !Array.isArray(record.marks) &&
    Object.entries(record.marks).every(([slot, mark]) =>
      /^(0|[1-9]\d*)$/.test(slot) && Number(slot) < 32 &&
      (mark === 'ok' || (Number.isSafeInteger(mark) && mark > 0))));
}

function mergeWordProgress(current, incoming) {
  const merged = {...current};
  for (const [group, record] of Object.entries(incoming)) {
    const existing = current[group];
    if (!existing || record.run > existing.run) {
      merged[group] = record;
    } else if (record.run === existing.run) {
      const marks = {...existing.marks};
      for (const [slot, mark] of Object.entries(record.marks)) {
        if (marks[slot] !== 'ok') marks[slot] = mark === 'ok' ? mark : Math.max(marks[slot] || 0, mark);
      }
      merged[group] = {run:record.run, marks};
    }
  }
  return merged;
}

function writeWordRecord(record) {
  const previous = wordProgress;
  wordProgress = {...previous, [drillGroup]:record};
  if (persist(questions)) return true;
  wordProgress = previous;
  return false;
}

async function loadWordContexts() {
  if (wordContextLoading) return;
  wordContextLoading = true;
  wordContextError = false;
  try {
    const response = await fetch('study-data/english-word-contexts.json?v=20261203-full-group');
    if (!response.ok) throw new Error();
    const data = await response.json();
    const parsed = new Map();
    for (const {word, meaning} of englishVocabulary.entries) {
      const prompts = data[word];
      if (!Array.isArray(prompts) || !prompts.length) throw new Error();
      parsed.set(word, prompts.map(([sentence, cue]) => {
        const match = /^([^\[\]]*)\[([^\[\]]+)\]([^\[\]]*)$/.exec(sentence);
        if (!match) throw new Error();
        return {before:match[1], answer:match[2], after:match[3],
          cue:cue || meaning.replace(/（[^）]*[A-Za-z][^）]*）/g, '').trim()};
      }));
    }
    wordContexts = parsed;
  } catch {
    wordContextError = true;
  } finally {
    wordContextLoading = false;
    if (page === 'english-drill') render();
  }
}

function wordRoundState(entries, marks) {
  const passed = entries.filter((_, i) => marks[i] === 'ok').length;
  const seen = entries.filter((_, i) => marks[i] !== undefined).length;
  const firstOpen = entries.findIndex((_, i) => marks[i] !== 'ok');
  if (firstOpen < 0) return {passed, seen, slot:-1};
  const round = Math.floor(firstOpen / drillRoundSize);
  const start = round * drillRoundSize;
  const end = Math.min(start + drillRoundSize, entries.length);
  const slots = Array.from({length:end - start}, (_, i) => start + i);
  const unseen = slots.find(i => marks[i] === undefined);
  const retry = slots.filter(i => typeof marks[i] === 'number').sort((a, b) => marks[a] - marks[b])[0];
  return {passed, seen, round, start, end, slot:unseen ?? retry};
}

function renderWordDrill() {
  const back = '<div class="action-row">' + href('单词消消乐', 'english-match-' + drillGroup, 'button secondary')
    + href('返回本组词表', 'english-words', 'button secondary') + '</div>';
  if (!englishVocabulary || !wordContexts) {
    const failed = !englishVocabulary ? vocabularyError : wordContextError;
    if (!failed && !englishVocabulary && !vocabularyLoading) loadEnglishVocabulary();
    if (!failed && englishVocabulary && !wordContextLoading) loadWordContexts();
    return '<section class="panel">' + heading('整组语境练习', 'book', back)
      + (failed ? '<p role="alert">练习未能加载。</p>' + action('重试', 'retry-word-drill')
        : '<p role="status">正在加载本组语境…</p>') + '</section>';
  }
  const entries = englishVocabulary.entries.filter(e => e.group === drillGroup);
  const marks = wordProgress[drillGroup]?.marks || {};
  const state = wordRoundState(entries, marks);
  const size = entries.length;
  const header = '<section class="panel vocab-drill">' + heading(esc(englishVocabulary.groupLabels[drillGroup - 1]), 'book', back)
    + '<p class="drill-count">已练 ' + state.seen + '/' + size + ' · 已答对 ' + state.passed + '/' + size
    + ' · 待重练 ' + (state.seen - state.passed) + '</p>'
    + '<progress aria-label="本组已答对词条" max="' + size + '" value="' + state.passed + '"></progress>';
  if (drillFeedback) {
    const {entry, ok, skipped, values} = drillFeedback;
    const feedback = wordContexts.get(entry.word).map(({before, answer, after}, i) =>
      '<p lang="en">' + esc(before) + '<strong>' + esc(answer) + '</strong>' + esc(after) + '</p>'
      + (!ok && values[i] ? '<p class="muted">你的填写 · ' + esc(values[i]) + '</p>' : '')).join('');
    return header + '<div class="drill-card" role="status"><h3>'
      + (ok ? '答对了' : skipped ? '这条留到轮末再练' : '再读一遍，轮末重练') + '</h3>'
      + feedback + '<p>' + esc(entry.word) + ' · ' + esc(entry.meaning) + '</p></div>'
      + action(state.slot === -1 ? '查看本组结果' : '继续练习', 'next-word-drill', '', 'button primary') + '</section>';
  }
  if (state.slot === -1) {
    return header + '<div class="drill-card" role="status"><h3>全组完成</h3><p>'
      + size + ' 个词条都已在语境中答对。</p></div><div class="action-row">'
      + (drillGroup < englishVocabulary.groupLabels.length
        ? href('练下一组', 'english-drill-' + (drillGroup + 1), 'button primary') : '')
      + action('再练一遍本组', 'restart-word-drill') + '</div></section>';
  }
  const entry = entries[state.slot];
  const items = wordContexts.get(entry.word);
  const fields = items.map(({before, answer, after, cue}, i) => {
    const letters = answer.replace(/[^a-z]/gi, '');
    const clue = letters.length > 2 ? ' · ' + letters[0].toUpperCase() + ' 开头，' + letters.length + ' 个字母' : '';
    return '<label class="drill-item"><span class="drill-sentence" lang="en">' + esc(before)
      + '<span class="drill-blank" aria-label="填空">_____</span>' + esc(after) + '</span>'
      + '<span class="muted">' + esc(cue + clue) + '</span><input name="word' + i
      + '" type="text" required maxlength="60" autocomplete="off" autocapitalize="off" spellcheck="false"'
      + ' aria-label="第 ' + (i + 1) + ' 空答案" placeholder="填写英文"></label>';
  }).join('');
  return header + '<form id="word-drill-form" data-number="' + entry.number + '" class="drill-card"><h3>第 '
    + (state.round + 1) + ' / ' + Math.ceil(size / drillRoundSize) + ' 轮 · '
    + (marks[state.slot] === undefined ? '本轮第 ' + (state.slot - state.start + 1) + ' 个词条' : '轮末重练')
    + '</h3>' + fields + '<div class="action-row"><button class="button primary" type="submit">核对答案</button>'
    + action('还不会，稍后再练', 'skip-word-drill') + '</div></form></section>';
}

const wordSpellings = {
  neighbour:'neighbor', humour:'humor', favourite:'favorite', colour:'color', grey:'gray',
  honour:'honor', theatre:'theater', programme:'program', centre:'center', organise:'organize',
  realise:'realize', recognise:'recognize', metre:'meter', kilometre:'kilometer', maths:'math',
  'per cent':'percent', 'a.m.':'am', 'p.m.':'pm'
};

function normalWord(value) {
  const lower = value.trim().normalize('NFKC').toLowerCase().replace(/[’‘]/g, "'").replace(/[‐‑–]/g, '-').replace(/\s+/g, ' ');
  return ['mr.', 'mrs.', 'ms.'].includes(lower) ? lower.slice(0, -1) : lower;
}

function gradeWordDrill(form, skipped) {
  if (!form || drillFeedback || page !== 'english-drill') return;
  const entries = englishVocabulary.entries.filter(e => e.group === drillGroup);
  const record = wordProgress[drillGroup] || {run:0, marks:{}};
  const {slot} = wordRoundState(entries, record.marks);
  const entry = entries[slot];
  if (!entry || entry.number !== Number(form.dataset.number)) return;
  const prompts = wordContexts.get(entry.word);
  const values = prompts.map((_, i) => form.elements['word' + i].value.trim());
  const ok = !skipped && prompts.every(({answer}, i) => {
    const expected = normalWord(answer);
    const given = normalWord(values[i]);
    return given === expected || given === wordSpellings[expected];
  });
  const lastRetry = Math.max(0, ...Object.values(record.marks).filter(v => typeof v === 'number'));
  const marks = {...record.marks, [slot]:ok ? 'ok' : lastRetry + 1};
  if (!writeWordRecord({...record, marks})) return;
  drillFeedback = {entry, ok, skipped, values};
  render();
  view.querySelector('[data-action="next-word-drill"]')?.focus();
}

function advanceWordDrill() {
  drillFeedback = null;
  render();
  (view.querySelector('#word-drill-form input') || view.querySelector('.drill-card + .action-row > *'))?.focus();
}

function restartWordDrill() {
  const current = wordProgress[drillGroup];
  if (!current || !Object.values(current.marks).every(mark => mark === 'ok')) return;
  if (writeWordRecord({run:Math.max(Date.now(), current.run + 1), marks:{}})) advanceWordDrill();
}
