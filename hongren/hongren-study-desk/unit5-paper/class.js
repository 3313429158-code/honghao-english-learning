'use strict';
const app = document.getElementById('app');
const bar = document.getElementById('switch');
const zoom = document.getElementById('zoom');
const baseKey = 'hongren.unit5.paper.1.';
const numerals = [
  '一',
  '二',
  '三',
  '四',
  '五',
  '六',
  '七',
  '八',
  '九',
  '十',
  '十一',
  '十二',
  '十三',
  '十四',
];
const names = { A: '能力评价', B: '素养培优' };
const sources = {
  A: 'https://2285232.s.bookln.cn/a/n1/1217CMRLCB8.q',
  B: 'https://2285232.s.bookln.cn/a/n1/1217CMRMB81.q',
};
const esc = (v) =>
  String(v ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const norm = (s) =>
  String(s)
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/[^a-z0-9']+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
const fallback = new Map();
let papers,
  paper,
  section,
  subset = null,
  view = 'paper',
  filter = 'wrong',
  reviewTour = false,
  readingMode = true;
function record(sec, i) {
  const k = baseKey + sec.id + '.' + i;
  try {
    return JSON.parse(localStorage.getItem(k) || 'null') || fallback.get(k) || {};
  } catch {
    return fallback.get(k) || {};
  }
}
function save(sec, i, r) {
  const k = baseKey + sec.id + '.' + i;
  fallback.set(k, r);
  try {
    localStorage.setItem(k, JSON.stringify(r));
  } catch {
    document.getElementById('storage-note').textContent = '浏览器未允许保存，本次作答只保留到关闭此页。';
  }
}
function allEntries() {
  return Object.values(papers).flatMap((secs) =>
    secs.flatMap((sec) => sec.items.map((q, i) => ({ sec, q, i, r: record(sec, i) }))),
  );
}
const bucket = (r) =>
  r.result?.status === 'wrong'
    ? 'wrong'
    : r.result?.status === 'check'
      ? 'check'
      : r.everWrong && r.result?.status === 'correct'
        ? 'fixed'
        : '';
const sectionNo = (sec) => Number(sec.id.slice(1));
const info = (sec) => sec.id.startsWith('G')
  ? '语法复习 · ' + sec.title
  : sec.id[0] + ' 卷 · 第' + numerals[sectionNo(sec) - 1] + '大题';
const itemName = (q) => (/^\d/.test(q.label) ? '第 ' + q.label + ' 题' : q.label);
const ids = () => subset || section.items.map((_, i) => i);
function pushURL(replace = false) {
  const url = new URL(location.href);
  url.search = '';
  url.hash = '';
  if (view === 'grammar') url.searchParams.set('view','grammar');
  else if (view === 'vocab' || view === 'repair') url.searchParams.set('view', view);
  else if (view === 'errors') {
    url.searchParams.set('view', 'errors');
    if (filter !== 'wrong') url.searchParams.set('filter', filter);
  } else {
    url.searchParams.set('paper', paper);
    url.searchParams.set('section', sectionNo(section));
    if (subset) url.searchParams.set('items', subset.map((i) => i + 1).join(','));
    if (reviewTour) url.searchParams.set('review', '1');
  }
  history[replace ? 'replaceState' : 'pushState'](null, '', url);
}
function readRoute() {
  const p = new URLSearchParams(location.search);
  paper = ['B', 'G'].includes(p.get('paper')) ? p.get('paper') : 'A';
  section = papers[paper][Number(p.get('section') || 1) - 1] || papers[paper][0];
  view = ['grammar', 'errors', 'vocab', 'repair'].includes(p.get('view')) ? p.get('view')
    : p.has('section') || p.has('items') || p.has('resume') ? 'paper' : 'grammar';
  if (view === 'paper' && p.has('resume') && paper !== 'G') section = resumeSection(papers[paper]);
  filter = ['wrong', 'check', 'fixed'].includes(p.get('filter')) ? p.get('filter') : 'wrong';
  subset = p.has('items')
    ? [
        ...new Set(
          p
            .get('items')
            .split(',')
            .map((v) => Number(v) - 1)
            .filter((i) => Number.isInteger(i) && i >= 0 && i < section.items.length),
        ),
      ]
    : null;
  if (subset && !subset.length) subset = null;
  reviewTour = p.get('review') === '1';
  if (view === 'paper' && subset && p.get('practice') === '1') {
    for (const i of subset) {
      const r = record(section, i);
      if (r.result && !r.editing) {
        r.editing = true;
        r.draft = '';
        save(section, i, r);
      }
    }
    pushURL(true);
  }
}
function resumeSection(sections) {
  const touched = (sec) => sec.items.some((_, i) => {
    const r = record(sec, i);
    return r.result || String(r.draft ?? '').trim();
  });
  const incomplete = (sec) => sec.items.some((_, i) => {
    const r = record(sec, i);
    return !r.result || r.editing;
  });
  const last = Math.max(0, sections.findLastIndex(touched));
  return sections.slice(last).find(incomplete) || sections.find(incomplete) || sections.at(-1);
}
function go(sec, indices = null, retry = false, tour = false) {
  paper = sec.id[0];
  section = sec;
  view = 'paper';
  subset = indices;
  reviewTour = tour;
  if (retry)
    for (const i of ids()) {
      const r = record(sec, i);
      if (r.editing) continue;
      r.draft = '';
      r.editing = true;
      save(sec, i, r);
    }
  pushURL();
  render();
  window.scrollTo(0, 0);
}
function errors(next = 'wrong') {
  filter = next;
  view = 'errors';
  subset = null;
  reviewTour = false;
  pushURL();
  render();
  window.scrollTo(0, 0);
}
function drawBar() {
  const n = allEntries().filter(({ r }) => bucket(r) === 'wrong').length;
  bar.innerHTML = '<button data-grammar aria-pressed="'+(view==='grammar')+'">考前语法复习</button>' +
    ['A', 'B']
      .map(
        (code) =>
          '<button type="button" data-paper="' +
          code +
          '" aria-pressed="' +
          (view === 'paper' && paper === code) +
          '">' +
          code +
          ' 卷 · ' +
          names[code] +
          '</button>',
      )
      .join('') +
    '<button class="err" data-errors aria-pressed="' +
    (view === 'errors') +
    '">错题归纳' +
    (n ? ' · ' + n : '') +
    '</button><button data-vocab aria-pressed="' +
    (view === 'vocab') +
    '">生词本' +
    (Ink.count() ? ' · ' + Ink.count() : '') +
    '</button><button data-repair aria-pressed="' + (view === 'repair') + '">生词修理铺</button>';
}
function clip(rect, idx, hot = true) {
  const [page, x, y, right, bottom] = rect,
    w = right - x,
    h = bottom - y;
  return (
    '<div class="clip" style="aspect-ratio:' +
    w +
    '/' +
    h +
    '"><img alt="第五单元原卷第 ' +
    page +
    ' 页本题图文" draggable="false" src="pages/' +
    page +
    '.webp" style="width:' +
    (1060 / w) * 100 +
    '%;left:' +
    (-x / w) * 100 +
    '%;top:' +
    (-y / h) * 100 +
    '%">' +
    (hot ? Ink.rectangles(section.id, idx, rect) : '') +
    '</div>'
  );
}
function directory() {
  const secs = papers[paper];
  const complete = (s) => s.items.every((_, i) => !!record(s, i).result);
  const rows = secs
    .map(
      (s, j) =>
        (j === 0 ? '<h3>听力部分</h3>' : j === 4 ? '<h3>笔试部分</h3>' : '') +
        '<button type="button" data-section="' +
        (j + 1) +
        '" ' +
        (s === section ? 'aria-current="step"' : '') +
        '><b>' +
        numerals[j] +
        '</b>' +
        esc(s.title) +
        '<span aria-label="' +
        (complete(s) ? '已提交' : '未完成') +
        '">' +
        (complete(s) ? '✓' : '') +
        '</span></button>',
    )
    .join('');
  return (
    '<aside class="directory"><h2>' +
    paper +
    ' 卷目录</h2><p>' +
    secs.filter(complete).length +
    ' / ' +
    secs.length +
    ' 道大题已提交</p>' +
    rows +
    '</aside>'
  );
}
function listen(sec) {
  if (!sec.transcript) return '';
  return (
    '<div class="audio-box"><div class="audio-label"><strong>本大题听力</strong><a href="' +
    sources[paper] +
    '" target="_blank" rel="noopener">试卷原配音频页 ↗</a></div>' +
    '<audio controls preload="metadata" aria-label="按配套听力原文合成朗读" src="audio/' +
    sec.id +
    '.mp3"></audio><div class="audio-label"><span>按配套听力原文合成朗读</span><button class="minor" data-speed>切换慢速 0.8×</button></div>' +
    '<details><summary>教师查看听力原文</summary>' +
    sec.transcript.map((l) => '<p lang="en">' + Ink.text(l) + '</p>').join('') +
    '</details></div>'
  );
}
function openChecks(q, v) {
  const tokens = norm(v).split(' ').filter(Boolean);
  const sentences = v
    .trim()
    .split(/[.!?。！？]+/)
    .map((t) => t.trim())
    .filter(Boolean);
  const cues = [
    /\b(wheel|lever|ramp|seesaw|slide|machine|pulley|cart|invention|phone|computer|bike|bicycle|plane|light|paper|lamp|robot|car|train|internet|scissors|opener|favourite|favorite|like)\b/i,
    /\b(before|long ago|past|once|used to|without|had to|could not|couldn't|years ago|by hand|was|were)\b/i,
    /\b(now|today|help\w*|can|easi\w*|save\w*|allow\w*)\b/i,
    /\b(like|love|think|because|favourite|favorite|in my opinion)\b/i,
  ];
  const tests =
    q.checks.length === 4
      ? cues
      : [cues[0], /\b(because|helps?|can|makes?|saves?|use\w*|so|fun|enables?)\b/i];
  const mechanics = [];
  if (/^[a-z]/.test(v.trim())) mechanics.push('句首检查大写');
  if (!/[.!?。！？]["”']?$/.test(v.trim())) mechanics.push('句末检查标点');
  if (/\bit\s+(help|make|save)\b/i.test(v)) mechanics.push('检查 it 后动词的第三人称单数');
  return (
    '<p>' +
    tokens.length +
    ' 个英文词 · ' +
    sentences.length +
    ' 个句段' +
    (mechanics.length ? ' · ' + mechanics.join('，') : '') +
    '</p><p>' +
    q.checks
      .map((name, i) => esc(name) + '（' + (tests[i].test(v) ? '检测到相关表达' : '请核对') + '）')
      .join('、') +
    '</p>'
  );
}
function mark(q, v) {
  if (q.type === 'choice' && q.choices.includes(q.answer))
    return [q.answer, ...(q.accept || [])].includes(v) ? 'correct' : 'wrong';
  if (q.type === 'open') return 'check';
  if (q.type === 'set') {
    const words = (v) => norm(v).split(' ').sort().join(' ');
    return words(q.answer) === words(v) ? 'correct' : 'wrong';
  }
  const same = [q.answer, ...(q.accept || [])].some((k) => norm(k) === norm(v));
  return same ? 'correct' : q.type === 'short' ? 'check' : 'wrong';
}
function assessed(sec, i, v, status) {
  const r = record(sec, i);
  const updateNotebook = status === 'wrong' || (status === 'correct' && r.everWrong);
  const changed = r.editing || r.result?.status !== status || r.result?.value !== v;
  if (status === 'wrong') r.everWrong = true;
  r.result = { value: v, status };
  r.draft = v;
  r.editing = false;
  save(sec, i, r);
  if (updateNotebook && changed) {
    const q = sec.items[i],
      stamp = new Date().toISOString();
    const event = {
      id: 'u5paper-' + sec.id + '-' + (i + 1),
      time: stamp,
      correct: status === 'correct',
      source: info(sec) + ' · ' + itemName(q),
      topic: q.topic,
      prompt: sec.title + ' · ' + q.prompt,
      answer: q.answer,
      tip: q.tip,
      value: v.slice(0, 1200),
    };
    try {
      localStorage.setItem(
        'hongren.unit5.inbox.1.' + stamp + '-' + Math.random().toString(36).slice(2),
        JSON.stringify(event),
      );
    } catch {}
  }
}
function feedback(q, r, i) {
  const res = r.result;
  if (!res || r.editing) return '';
  const status = res.status;
  const tag = { correct: '✓ 正确', wrong: '需要订正', check: '待老师确认' }[status];
  let body =
    status === 'correct'
      ? ''
      : '<p>你的作答：' +
        esc(res.value) +
        '</p><p>' +
        (q.type === 'open' || q.type === 'short' ? '参考表达' : '正确答案') +
        '：<strong>' +
        esc(q.answer) +
        '</strong></p>';
  if (q.type === 'set' && status === 'wrong') {
    const expected = norm(q.answer).split(' '),
      actual = norm(res.value).split(' '),
      missing = expected.filter((w) => !actual.includes(w)),
      extra = actual.filter((w) => !expected.includes(w));
    body +=
      '<p>' +
      esc(
        [
          missing.length ? '漏写 ' + missing.join(', ') : '',
          extra.length ? '需移出 ' + extra.join(', ') : '',
          actual.length > new Set(actual).size ? '检查重复词' : '',
        ]
          .filter(Boolean)
          .join(' · '),
      ) +
      '</p>';
  }
  if (q.type === 'open') body += openChecks(q, res.value);
  body += '<p>' + esc(q.tip) + '</p><small class="knowledge">' + esc(q.topic) + '</small>';
  if (q.type === 'short' || q.type === 'open')
    body +=
      '<details class="teacher" ' +
      (status === 'check' ? 'open' : '') +
      '><summary>教师确认</summary><button type="button" data-judge="correct" data-i="' +
      i +
      '">判为正确</button><button type="button" data-judge="wrong" data-i="' +
      i +
      '">加入错题</button></details>';
  return '<div class="fb ' + status + '"><b>' + tag + '</b>' + body + '</div>';
}
function item(q, i, inlineGroup) {
  const r = record(inlineGroup || section, i),
    v = r.draft ?? r.result?.value ?? '',
    locked = !!r.result && !r.editing;
  const key = inlineGroup ? inlineGroup.id + '-' + i : i;
  const label = 'q-label-' + key,
    attr = ' aria-labelledby="' + label + '" data-i="' + i + '"' + (locked ? ' disabled' : '');
  let control = '';
  if (q.type === 'choice')
    control =
      '<div class="choices" role="group" aria-labelledby="' +
      label +
      '">' +
      q.choices
        .map(
          (x) =>
            '<label><input type="radio" name="ans' +
            key +
            '" value="' +
            esc(x) +
            '" ' +
            ' data-i="' + i + '"' + (locked ? ' disabled' : '') +
            (v === x ? ' checked' : '') +
            '><span>' +
            esc({ T: 'T 对', F: 'F 错' }[x] || x) +
            '</span></label>',
        )
        .join('') +
      '</div>';
  else if (q.type === 'open' || q.type === 'short')
    control =
      '<textarea rows="' +
      (q.type === 'open' && q.checks.length === 4 ? 6 : 2) +
      '" maxlength="4000" ' +
      attr +
      ' placeholder="用英语作答">' +
      esc(v) +
      '</textarea>';
  else
    control =
      '<input type="text" autocapitalize="off" spellcheck="false" autocomplete="off" maxlength="220" ' +
      attr +
      ' value="' +
      esc(v) +
      '" placeholder="' +
      (q.type === 'set' ? '用空格或逗号分开，顺序不限' : '写出完整单词或短语') +
      '">';
  let prompt = Ink.text(q.prompt);
  if (q.focus) {
    const start = q.prompt.indexOf(q.focus);
    prompt = Ink.text(q.prompt.slice(0, start)) + '<strong>' + Ink.text(q.focus) +
      '</strong>' + Ink.text(q.prompt.slice(start + q.focus.length));
  }
  return (
    '<div class="item" id="item-' +
    key +
    '"><p class="q" id="' +
    label +
    '"><span class="num">' +
    esc(itemName(q)) +
    '</span>' +
    prompt +
    '</p>' +
    control +
    feedback(q, r, i) +
    '</div>'
  );
}
function summary(sec = section, indices = ids()) {
  const all = indices.map((i) => record(sec, i));
  const checked = all.filter((r) => r.result && !r.editing);
  if (!checked.length) return '';
  const n = (s) => checked.filter((r) => r.result.status === s).length;
  return (
    '<div class="result-summary" role="status">本次 ' +
    checked.length +
    ' / ' +
    all.length +
    ' 项已批改　正确 ' +
    n('correct') +
    '　需订正 ' +
    n('wrong') +
    '　待确认 ' +
    n('check') +
    '</div>'
  );
}
function actions() {
  const indices = ids(),
    done = indices.every((i) => {
      const r = record(section, i);
      return r.result && !r.editing;
    });
  if (!done)
    return (
      '<button class="primary" data-submit>' + (subset ? '提交本次重练' : '提交本大题') + '</button>'
    );
  const wrong = indices.filter((i) => record(section, i).result.status === 'wrong').length;
  return (
    (wrong ? '<button class="primary" data-retry>只重做错题（' + wrong + '）</button>' : '') +
    (reviewTour
      ? '<button class="plain" data-tour>继续练下一组错题 →</button>'
      : sectionNo(section) < papers[paper].length
        ? '<button class="' + (wrong ? 'plain' : 'primary') + '" data-next>下一大题 →</button>'
        : '<button class="primary" data-errors>查看错题归纳 →</button>') +
    '<button class="plain" data-edit>重新作答本组</button>'
  );
}
const diagrams = {
  A1: [[21, 55, 147, 366, 409]],
  A2: [[21, 105, 431, 324, 549]],
  A7: [[21, 384, 658, 691, 707]],
  A9: [[21, 707, 398, 936, 443]],
  A12: [[22, 393, 228, 680, 268]],
  B1: [[23, 58, 188, 366, 250]],
  B5: [[23, 436, 305, 639, 397]],
  B7: [[23, 782, 61, 957, 162]],
  B10: [[24, 373, 154, 680, 195]],
};
function originalContent() {
  if (!readingMode || !Ink.hasText(section.id))
    return '<div class="extract">' + section.clips.map((r, i) => clip(r, i)).join('') + '</div>';
  const pictures = (diagrams[section.id] || []).map((r) => clip(r, 0, false)).join('');
  return (pictures ? '<div class="extract">' + pictures + '</div>' : '') + Ink.reading(section.id);
}
function drawPaper() {
  Ink.setSection(section.id);
  const selected = ids(),
    num = sectionNo(section);
  app.innerHTML =
    '<div class="layout">' +
    directory() +
    '<article class="work"><label class="mobile-select">切换大题 <select id="mobile-section">' +
    papers[paper]
      .map(
        (s, i) =>
          '<option value="' +
          (i + 1) +
          '" ' +
          (s === section ? 'selected' : '') +
          '>' +
          numerals[i] +
          '、' +
          esc(s.title) +
          '</option>',
      )
      .join('') +
    '</select></label>' +
    '<div class="paperhead"><div><small>' +
    info(section) +
    ' · ' +
    (num <= 4 ? '听力' : '笔试') +
    '</small><h2>' +
    esc(section.title) +
    '</h2></div><span class="weight">原卷 ' +
    section.points +
    ' 分</span></div>' +
    '<div class="columns"><div class="original">' +
    listen(section) +
    '<div class="sheet-tools"><b>' +
    (readingMode && Ink.hasText(section.id) ? '点词阅读' : '原卷图文') +
    '</b><span>' +
    (Ink.hasText(section.id)
      ? '<button class="minor" data-reading>' + (readingMode ? '看原卷图文' : '点词排版') + '</button> '
      : '') +
    '<button class="minor" data-zoom>放大原题 ↗</button></span></div><p class="ink-help"><i aria-hidden="true"></i> 点英语词，标黄、看中文，并收进生词本。</p>' +
    originalContent() +
    '</div>' +
    '<div class="answer"><h3>' +
    (subset ? '本次重练' : '作答区') +
    ' · ' +
    selected.length +
    ' 项</h3>' +
    selected.map((i) => item(section.items[i], i)).join('') +
    '<div id="notice" class="msg" role="alert"></div>' +
    summary() +
    '<div class="sect-actions">' +
    actions() +
    '</div></div></div></article></div>';
}
function drawErrors() {
  const all = allEntries(),
    currents = all.filter(({ r }) => bucket(r) === filter);
  const grouped = new Map();
  for (const e of currents) {
    if (!grouped.has(e.q.topic)) grouped.set(e.q.topic, []);
    grouped.get(e.q.topic).push(e);
  }
  const labels = { wrong: '待巩固', check: '待老师确认', fixed: '已订正' };
  app.innerHTML =
    '<section class="error-card"><div class="error-title"><div><p class="kicker">UNIT 05</p><h2>语法复习与试卷错题归纳</h2><span class="status-text">按知识点汇总，每道题保留最近一次提交的答案。</span></div>' +
    (filter === 'wrong' && currents.length
      ? '<button type="button" data-tour>只练待巩固错题 →</button>'
      : '') +
    '</div><div class="error-tabs">' +
    Object.entries(labels)
      .map(
        ([k, v]) =>
          '<button data-filter="' +
          k +
          '" aria-pressed="' +
          (filter === k) +
          '">' +
          v +
          ' ' +
          all.filter(({ r }) => bucket(r) === k).length +
          '</button>',
      )
      .join('') +
    '</div>' +
    ([...grouped.entries()]
      .sort((a, b) => b[1].length - a[1].length)
      .map(
        ([topic, entries]) =>
          '<div class="error-group"><h3>' +
          esc(topic) +
          ' · ' +
          entries.length +
          ' 项</h3><div class="error-list">' +
          entries
            .map(
              ({ sec, q, i, r }) =>
                '<article><small>' +
                info(sec) +
                ' · ' +
                esc(itemName(q)) +
                '</small><p><b>' +
                esc(q.prompt) +
                '</b></p><p>上次作答：' +
                esc(r.result.value) +
                '</p><details><summary>查看参考和讲解</summary><p>' +
                esc(q.answer) +
                '</p><p>' +
                esc(q.tip) +
                '</p></details><button data-open="' +
                sec.id +
                '" data-i="' +
                i +
                '">' +
                (filter === 'check' ? '去讲评' : '重做这道题') +
                '</button></article>',
            )
            .join('') +
          '</div></div>',
      )
      .join('') ||
      '<p>' +
        {
          wrong: '目前没有待巩固的错题。',
          check: '目前没有需要老师确认的作答。',
          fixed: '曾经答错的题订正后会出现在这里。',
        }[filter] +
        '</p>') +
    '</section>';
}
function drawGrammarGroup(sec) {
  const indices = sec.items.map((_, i) => i);
  const records = indices.map((i) => record(sec, i));
  const finished = records.every((r) => r.result && !r.editing);
  const missed = records.filter((r) => r.result?.status === 'wrong').length;
  const controls = finished
    ? (missed ? '<button class="primary" data-redo-group="' + sec.id + '">只重做错题（' + missed + '）</button>' : '') +
      '<button class="plain" data-redo-group="' + sec.id + '" data-all>重做本组</button>'
    : '<button class="primary" data-grade-group="' + sec.id + '">提交本组</button>';
  return '<h4>' + esc(sec.title) + '</h4><p>' + esc(sec.intro) + '</p>' +
    sec.items.map((q, i) => item(q, i, sec)).join('') +
    '<div class="msg" role="alert"></div>' + summary(sec, indices) +
    '<div class="sect-actions">' + controls + '</div>';
}
let reviewMarkup;
function render() {
  drawBar();
  if (view === 'grammar') {
    app.innerHTML=reviewMarkup;
    for (const sec of papers.G) {
      const host = app.querySelector('[data-group="' + sec.id + '"]');
      host.innerHTML = drawGrammarGroup(sec);
    }
    Ink.setSection('G5');
    for (const el of app.querySelectorAll('.review-en')) el.innerHTML=Ink.text(el.textContent);
  } else if (view === 'vocab') {
    app.innerHTML = Ink.notebook();
  } else if (view === 'repair') {
    app.innerHTML = WordRepair.markup();
  } else if (view === 'errors') drawErrors();
  else if (paper === 'G') {
    Ink.setSection('G5');
    app.innerHTML = '<article class="work unit-review grammar-group"><button class="plain" data-grammar>← 返回考前语法复习</button><h2>' +
      esc(section.title) + '</h2><p>' + esc(section.intro) + '</p>' +
      ids().map((i) => item(section.items[i], i)).join('') +
      '<div id="notice" class="msg" role="alert"></div>' + summary() +
      '<div class="sect-actions">' + actions() + '</div></article>';
  } else drawPaper();
  app.removeAttribute('aria-busy');
}
function rewardPaperAnswers(sec, indices) {
  if (!['A', 'B'].includes(sec.id[0])) return;
  const keys = indices.flatMap(i => record(sec, i).result?.status === 'correct'
    ? ['unit5-paper.' + sec.id + '.' + i] : []);
  const notice = document.getElementById('paper-reward');
  window.HongrenRewards.awardPaperQuestions(keys).then(points => {
    notice.textContent = points ? '本次获得 ' + points + ' 积分。' : '本次没有新增积分。';
  }).catch(() => { notice.textContent = '积分暂未保存，可重新提交。'; });
}

function submit(sec = section, indices = ids(), host = app) {
  const inline = host !== app;
  const missing = indices.filter(
    (i) => !String(record(sec, i).draft ?? record(sec, i).result?.value ?? '').trim(),
  );
  if (missing.length) {
    const notice = host.querySelector('.msg');
    notice.textContent =
      '还有 ' + missing.length + ' 项未作答。请先完成 ' + itemName(sec.items[missing[0]]) + '。';
    const key = inline ? sec.id + '-' + missing[0] : missing[0];
    const field = host.querySelector('#item-' + key + ' :is(input, textarea)');
    field?.setAttribute('aria-invalid', 'true');
    field?.focus();
    return;
  }
  let changed = false;
  for (const i of indices) {
    const r = record(sec, i);
    if (r.result && !r.editing) continue;
    changed = true;
    const v = String(r.draft).trim();
    assessed(sec, i, v, mark(sec.items[i], v));
  }
  rewardPaperAnswers(sec, indices);
  if (changed && indices.length === sec.items.length) window.HongrenRewards.markTask('paper').catch(() => {});
  if (inline) {
    host.innerHTML = drawGrammarGroup(sec);
    drawBar();
  } else render();
  host.querySelector('.result-summary')?.scrollIntoView({ block: 'center' });
}
function tour() {
  const list = allEntries().filter(({ r }) => bucket(r) === 'wrong');
  if (!list.length) {
    errors('fixed');
    return;
  }
  const next =
    (view === 'paper' && reviewTour
      ? list.find(
          (e) => e.sec !== section && e.sec.id[0] === paper && sectionNo(e.sec) > sectionNo(section),
        ) || list.find((e) => e.sec !== section)
      : null) || list[0];
  go(
    next.sec,
    list.filter((e) => e.sec === next.sec).map((e) => e.i),
    true,
    true,
  );
}
document.addEventListener('input', (e) => {
  const f = e.target;
  if (!f.matches('.item input,.item textarea')) return;
  const host = f.closest('[data-group]');
  const sec = host ? papers.G[Number(host.dataset.group.slice(1)) - 1] : section;
  const i = Number(f.dataset.i), r = record(sec, i);
  r.draft = f.value;
  save(sec, i, r);
  f.removeAttribute('aria-invalid');
  const n = host ? host.querySelector('.msg') : document.getElementById('notice');
  if (n) n.textContent = '';
});
document.addEventListener('change', (e) => {
  if (e.target.id === 'mobile-section') go(papers[paper][e.target.value - 1]);
});
document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b || !papers) return;
  const d = b.dataset;
  if (Ink.controls(b)) {
    render();
    return;
  }
  if (d.gradeGroup || d.redoGroup) {
    const sec = papers.G[Number((d.gradeGroup || d.redoGroup).slice(1)) - 1];
    const indices = sec.items.map((_, i) => i);
    if (d.gradeGroup) submit(sec, indices, b.closest('[data-group]'));
    else go(sec, 'all' in d ? null : indices.filter((i) => record(sec, i).result?.status === 'wrong'), true);
    return;
  }
  if ('grammar' in d) {view='grammar';pushURL();render();window.scrollTo(0,0);return;}
  if ('vocab' in d || 'repair' in d) {
    view = 'vocab' in d ? 'vocab' : 'repair';
    pushURL();
    render();
    window.scrollTo(0, 0);
    return;
  }
  if (view === 'repair') {
    const draft = document.getElementById('repair-entry')?.value;
    if (WordRepair.controls(b)) {
      render();
      const target = app.querySelector('[data-repair-focus]');
      if ('repairHint' in d && target) target.value = draft ?? '';
      target?.focus();
      return;
    }
  }
  if ('reading' in d) {
    readingMode = !readingMode;
    drawPaper();
    return;
  }
  if ('paper' in d) {
    go(d.paper === 'A' ? resumeSection(papers.A) : papers[d.paper][0]);
    return;
  }
  if ('errors' in d) {
    errors();
    return;
  }
  if ('filter' in d) {
    errors(d.filter);
    return;
  }
  if ('section' in d) {
    go(papers[paper][Number(d.section) - 1]);
    return;
  }
  if ('next' in d) {
    go(papers[paper][sectionNo(section)]);
    return;
  }
  if ('submit' in d) {
    submit();
    return;
  }
  if ('retry' in d) {
    go(
      section,
      ids().filter((i) => record(section, i).result?.status === 'wrong'),
      true,
      reviewTour,
    );
    return;
  }
  if ('edit' in d) {
    go(section, subset, true, reviewTour);
    return;
  }
  if ('tour' in d) {
    tour();
    return;
  }
  if ('open' in d) {
    const s = papers[d.open[0]][Number(d.open.slice(1)) - 1];
    go(s, [Number(d.i)], filter !== 'check');
    return;
  }
  if ('judge' in d) {
    const i = Number(d.i),
      r = record(section, i);
    if (!r.result) return;
    assessed(section, i, r.result.value, d.judge);
    rewardPaperAnswers(section, [i]);
    render();
    document.querySelector('#item-' + i)?.scrollIntoView({ block: 'center' });
    return;
  }
  if ('zoom' in d) {
    document.getElementById('zoom-title').textContent = info(section) + ' · 原卷放大';
    document.getElementById('zoom-content').innerHTML = section.clips.map((r, i) => clip(r, i)).join('');
    zoom.showModal();
    return;
  }
  if ('speed' in d) {
    const a = document.querySelector('audio');
    a.playbackRate = a.playbackRate === 1 ? 0.8 : 1;
    b.textContent = a.playbackRate === 1 ? '切换慢速 0.8×' : '恢复原速 1×';
  }
});
document.getElementById('close').onclick = () => zoom.close();
zoom.addEventListener('click', (e) => {
  if (e.target === zoom) zoom.close();
});
document.addEventListener('submit', (event) => {
  if (event.target.id !== 'repair-answer') return;
  event.preventDefault();
  WordRepair.answer(document.getElementById('repair-entry').value);
  render();
  app.querySelector('[data-repair-focus]')?.focus();
});
window.addEventListener('popstate', () => {
  if (papers) {
    readRoute();
    render();
  }
});
zoom.addEventListener('close', () => Ink.close());
document.addEventListener('ink-count', () => {
  if (papers) drawBar();
});
window.addEventListener('storage', (e) => {
  if (papers && e.key?.startsWith('hongren.english.vocabulary.1.')) {
    Ink.sync();
    drawBar();
    if (view === 'vocab') app.innerHTML = Ink.notebook();
    else
      for (const b of document.querySelectorAll('[data-word]'))
        b.classList.toggle('marked', Ink.learned(b.dataset.word));
  }
  if (papers && e.key?.startsWith(baseKey)) {
    drawBar();
    if (view === 'errors') drawErrors();
  }
});
Promise.all([
  fetch('papers.json').then((r) => {
    if (!r.ok) throw Error();
    return r.json();
  }),
  Ink.init(),
  fetch('grammar-choices.json').then(r => { if (!r.ok) throw Error(); return r.json(); }),
  fetch('review.html?v=choice1').then(r=>{if(!r.ok)throw Error();return r.text();}).then(html=>reviewMarkup=html),
])
  .then(([data, , grammar]) => {
    papers = { ...data, G: grammar };
    readRoute();
    render();
  })
  .catch(() => {
    app.innerHTML = '<p>试卷未能加载。请刷新页面再试。</p>';
    app.removeAttribute('aria-busy');
  });
