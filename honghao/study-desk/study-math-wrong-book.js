import {getNineWrongEntries} from './study-math-nine/practice.js?v=20261204-wrong-book';
import {renderFigure} from './study-math-nine/figures.js?v=20261204-audit';
import {getProofWrongEntries} from './study-geometry/proof-practice.js?v=20261204-wrong-book';
import {renderProofFigure} from './study-geometry/proof-figures.js';

const escape = value => String(value ?? '').replace(/[&<>"']/g, char =>
  ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));

const statusNames = {review:'待重练', done:'已订正', logged:'有错题记录'};
const dateStamp = new Intl.DateTimeFormat('zh-CN', {
  timeZone:'Asia/Shanghai', year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', hour12:false,
});
const present = value => typeof value === 'string' && Boolean(value.trim());
const stamp = value => value && Number.isFinite(Date.parse(value)) ? dateStamp.format(new Date(value)) : '';
const headingFor = (id, title) => '第 ' + Number(id.slice(-2)) + ' 题 · ' + title;
const field = (label, value) => value === '' || value == null ? '' :
  '<div class="wrong-field"><strong>' + label + '</strong><div>' + value + '</div></div>';
const text = value => '<p class="wrong-text">' + escape(value) + '</p>';
function choice(options, position, trusted = false) {
  if (!Number.isInteger(position) || typeof options?.[position] !== 'string') return '';
  const option = options[position].replace(/^[A-D][.．、]\s*/, '');
  return '<b>' + 'ABCD'[position] + '</b>　' + (trusted ? option : escape(option));
}
const stepList = items => items.length ? '<ol class="wrong-steps">' + items.map(item => '<li>' + item + '</li>').join('') + '</ol>' : '';
const block = (content, figure = '', options = '') => '<div class="wrong-stem">' + content + figure + options + '</div>';
const optionList = (options, trusted = false) => options?.length
  ? '<ul class="wrong-options">' + options.map((_, index) => '<li>' + choice(options, index, trusted) + '</li>').join('') + '</ul>' : '';
const sourceText = (name, url) => url && /^https?:\/\//i.test(url)
  ? '<a href="' + escape(url) + '" target="_blank" rel="noopener noreferrer">' + escape(name || '查看题源') + '</a>'
  : escape(name);
const phase = (pending, corrected) => pending ? 'review' : corrected ? 'done' : 'logged';

function nineEntry({question:q, record:r, group, section, source}) {
  const index = letter => typeof letter === 'string' && /^[A-D]$/.test(letter) ? 'ABCD'.indexOf(letter) : -1;
  const wrongChoice = choice(q.options, index(r.lastWrongPick));
  const currentChoice = choice(q.options, index(r.pick));
  return {
    group, id:q.id, title:headingFor(q.id, q.title), topic:section, status:phase(r.status === 'review', r.status === 'done'),
    attempts:r.wrongCount, lastWrong:stamp(r.lastWrongAt), source:sourceText(...(source || [])),
    stem:block(text(q.prompt), renderFigure(q.figure), optionList(q.options)),
    response:field('最近一次错选', wrongChoice)
      + field(wrongChoice ? '当前选项' : '本机保存的选项', currentChoice && r.pick !== r.lastWrongPick ? currentChoice : '')
      + field('宏浩的作答草稿', present(r.draft) ? text(r.draft) : ''),
    solution:field('参考答案', q.options ? choice(q.options, index(q.answer)) : escape(q.answer))
      + field('分步解析', renderFigure(q.solutionFigure) + stepList(q.steps.map(escape))),
    link:'honghao-study-desk.html?practice=math-9a&chapter=' + q.id.slice(0, 2) + '&question=' + q.id + '#math',
  };
}

function proofEntry({question:q, record:r, group}) {
  const copy = q.trustedMarkup ? value => value : escape;
  const figures = (items, auxiliary) => (items || []).map(figure =>
    '<figure class="desk-proof-figure">' + renderProofFigure(figure, auxiliary) + '<figcaption>'
      + escape(figure.title) + '</figcaption></figure>').join('');
  const content = q.stem.map(line => '<p>' + copy(line) + '</p>').join('')
    + stepList(q.asks.map(copy)) + (q.options?.length
      ? '<ul class="wrong-options">' + q.options.map(line => '<li>' + copy(line) + '</li>').join('') + '</ul>' : '');
  return {
    group, id:q.id, title:q.number ? '第 ' + q.number + ' 题 · ' + q.title : q.title,
    status:phase(r.status === 'review', r.status === 'mastered'), source:sourceText(q.source, q.sourceUrl),
    stem:block(content, figures(q.figures, false)),
    response:field('宏浩的证明草稿与笔记', present(r.note) ? text(r.note) : ''),
    solution:field('结论', q.answer ? copy(q.answer) : '')
      + field('分步证明', stepList(q.steps.map(step => '<p>' + copy(step.body) + '</p>'
        + (step.why ? '<p>依据　' + copy(step.why) + '</p>' : '') + figures(step.figures, true))))
      + field('易错点', q.pitfall ? copy(q.pitfall) : ''),
  };
}

function formulaEntry({question:q, record:r, group}) {
  const wrongChoice = r.lastWrongChoice ?? (r.submitted && r.choice !== q.correct ? r.choice : null);
  return {
    group, id:q.id, title:q.id + ' · ' + q.title, topic:q.kind, status:phase(r.wrong, r.mastered),
    attempts:r.wrongCount, lastWrong:stamp(r.lastWrongAt), source:sourceText(q.source, q.url || q.sources?.[0]?.[1]),
    stem:block(q.stem, '', optionList(q.options, true)),
    response:field('最近一次错选', choice(q.options, wrongChoice, true))
      + field('宏浩的作答与笔记', present(r.note) ? text(r.note) : ''),
    solution:field('参考答案', q.answer || choice(q.options, q.correct, true))
      + field('分步解析', stepList(q.steps.map(step => '<b>' + escape(step.title) + '</b>' + step.body
        + (step.why ? '<p>' + step.why + '</p>' : ''))))
      + field('易错点', q.pitfall || ''),
  };
}

function personalEntry({question:q, variant, latest, latestWrong, attempts, figures, photo}) {
  const [question, answer, explanation] = variant ? q.variant : [q.question, q.answer, q.explanation];
  return {
    group:'工作台自录与收录题', id:q.id + (variant ? '-variant' : ''), title:q.topic + (variant ? ' · 变式题' : ''), topic:q.reason,
    status:phase(latest ? !latest.correct : q.level < 3, latest?.correct || q.level >= 3),
    attempts, lastWrong:latestWrong?.day, source:sourceText(q.source),
    stem:block(question ? text(question) : '', variant ? '' : photo + figures),
    response:field('最近一次错答', present(latestWrong?.response) ? text(latestWrong.response) : '')
      + field('宏浩的笔记', present(q.note) ? text(q.note) : ''),
    solution:field('参考答案', answer ? text(answer) : '') + field('解析', explanation ? text(explanation) : ''),
  };
}

function loadScript(path) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = new URL(path, import.meta.url).href;
    script.onload = resolve;
    script.onerror = () => { script.remove(); reject(new Error('练习题库加载失败')); };
    document.head.append(script);
  });
}
const scriptLoads = new Map();
function loadOnce(path) {
  if (!scriptLoads.has(path)) scriptLoads.set(path, loadScript(path).catch(error => {
    scriptLoads.delete(path);
    throw error;
  }));
  return scriptLoads.get(path);
}
async function loadFormulaReader() {
  if (typeof window.getFormulaWrongEntries === 'function') return;
  await Promise.all([
    loadOnce('../math/math-complete-square-bank.js?v=20261204-inline'),
    loadOnce('../math/math-square-difference-bank.js?v=20261204-inline'),
    loadOnce('../math/math-complete-square-ui.js?v=20261204-wrong-book'),
  ]);
}

const style = `
  .math-wrong-book{--wrong-ink:#193a30;color:var(--wrong-ink);line-height:1.65;overflow-wrap:anywhere}
  .wrong-summary{margin:.6rem 0;color:#405f53}
  .wrong-group{margin:1.15rem 0}
  .wrong-group h3{margin:0 0 .45rem;font-size:1.03rem}
  .wrong-card{border:1px solid #d4ded4;border-radius:10px;margin:.48rem 0;background:#fff}
  .wrong-card>summary,.wrong-report-card>summary{cursor:pointer;padding:.62rem .78rem}
  .wrong-card h4{margin:0 0 .28rem;font-size:1.04rem}
  .wrong-meta{display:flex;gap:.34rem .64rem;align-items:center;flex-wrap:wrap;font-size:.88rem;color:#405f53}
  .wrong-status{background:#e9f0e7;padding:.12rem .47rem;border-radius:.42rem;font-weight:650}
  .wrong-status[data-status=review]{background:#fff0eb;color:#7d3129}
  .wrong-content{padding:.15rem .78rem .78rem}
  .wrong-stem{background:#f4f7f1;padding:.58rem .72rem;border-radius:.55rem;margin:.5rem 0}
  .wrong-stem p,.wrong-field p{margin:.3rem 0}
  .wrong-text{white-space:pre-wrap}
  .wrong-field{margin:.62rem 0}
  .wrong-field>strong{display:block;margin-bottom:.16rem}
  .wrong-options,.wrong-steps{padding-inline-start:1.5rem;margin:.35rem 0}
  .wrong-options{list-style:none;padding-inline-start:.15rem}
  .wrong-steps li+li{margin-top:.48rem}
  .math-wrong-book img,.math-wrong-book svg{display:block;max-width:100%;height:auto}
  .math-wrong-book figure{margin:.5rem 0}
  .math-wrong-book figure svg{width:min(100%,410px)}
  .math-wrong-book figure .nine-diagram-svg{width:min(100%,320px)}
  .math-wrong-book figcaption{color:#405f53;font-size:.86rem}
  .math-wrong-book .nine-diagram-svg :is(line,circle,polygon,polyline){stroke:#3f6953;stroke-width:1.8;fill:none}
  .math-wrong-book .nine-diagram-svg polygon,.math-wrong-book .nine-sector,.math-wrong-book .nine-block{stroke:#3f6953;fill:#dcebdc}
  .math-wrong-book .nine-dashed{stroke-dasharray:5 4}
  .math-wrong-book .nine-fold{stroke:#965036!important;stroke-width:2.5;stroke-dasharray:6 4}
  .math-wrong-book .nine-diagram-svg .nine-dot,.math-wrong-book .nine-even{fill:#627e64;background:#dcebdc}
  .math-wrong-book .nine-empty-block{stroke:#9cad9f;stroke-dasharray:3 2;fill:none}
  .math-wrong-book .nine-diagram-svg text{font:14px system-ui,sans-serif;fill:#193a30}
  .math-wrong-book .nine-small-table table{border-collapse:collapse;width:auto}
  .math-wrong-book .nine-small-table :is(th,td){border:1px solid #d4ded4;padding:.23rem .4rem;text-align:center}
  .math-wrong-book .nine-small-table caption{font-size:.88rem;font-weight:650}
  .math-wrong-book .desk-proof-figure .geo-line{stroke:#254638;fill:none;stroke-width:2.4}
  .math-wrong-book .desk-proof-figure .geo-accent{stroke:#468b61;fill:none;stroke-width:3.5}
  .math-wrong-book .desk-proof-figure .aux{stroke:#af6254;fill:none;stroke-width:2.3;stroke-dasharray:7 5}
  .math-wrong-book .desk-proof-figure .point{fill:#30513e}
  .math-wrong-book .desk-proof-figure text{font:18px system-ui,sans-serif}
  .math-wrong-book .desk-proof-figure :is(.geo-mark,.geo-angle){stroke:#3f6953;fill:none}
  .math-wrong-book a{color:#215641}
`;
function loadStyle() {
  if (document.querySelector('[data-math-wrong-style]')) return;
  const sheet = document.createElement('style');
  sheet.dataset.mathWrongStyle = '';
  sheet.textContent = style;
  document.head.append(sheet);
}

const summarize = entries => '共 ' + entries.length + ' 题 · 待重练 '
  + entries.filter(entry => entry.status === 'review').length + ' 题 · 已订正 '
  + entries.filter(entry => entry.status === 'done').length + ' 题';

function renderGroups(entries, report = false) {
  const groups = new Map();
  for (const entry of entries) {
    if (!groups.has(entry.group)) groups.set(entry.group, []);
    groups.get(entry.group).push(entry);
  }
  const content = entry => entry.stem + entry.response
    + (!entry.response ? '<p class="wrong-summary">这题没有保存作答或笔记。</p>' : '')
    + (entry.source ? '<p class="wrong-summary">题源　' + entry.source + '</p>' : '')
    + (entry.solution ? '<details class="wrong-report-card"' + (report ? ' open' : '') + '><summary>参考答案与解析</summary>'
      + entry.solution + '</details>' : '')
    + (entry.link && !report ? '<p><a href="' + escape(entry.link) + '">回题库重练本题</a></p>' : '');
  const metadata = e => '<div class="wrong-meta"><span class="wrong-status" data-status="' + e.status + '">' + statusNames[e.status] + '</span>'
    + [e.topic, e.attempts > 0 ? '答错 ' + e.attempts + ' 次' : '', e.lastWrong ? '最近答错 ' + e.lastWrong : '']
      .filter(Boolean).map(value => '<span>' + escape(value) + '</span>').join('') + '</div>';
  return [...groups].map(([group, items]) => '<section class="wrong-group"><h3>' + escape(group) + ' · ' + items.length + ' 题</h3>'
    + items.map(entry => {
      const label = escape(entry.title);
      if (report) return '<article class="wrong-card"><div class="wrong-content"><h4>' + label + '</h4>'
        + metadata(entry) + content(entry) + '</div></article>';
      return '<details class="wrong-card"><summary><strong>' + label + '</strong>' + metadata(entry)
        + '</summary><div class="wrong-content">' + content(entry) + '</div></details>';
    }).join('') + '</section>').join('');
}

function reportHtml(entries, now) {
  return '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'
    + `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:">`
    + '<title>宏浩的数学错题本</title><style>' + style + `
    body{background:#f4f6f1;margin:0;font-family:system-ui,sans-serif}
    main{max-width:56rem;margin:auto;padding:clamp(.8rem,4vw,2.2rem)}
    h1{font-size:clamp(1.45rem,4vw,2.15rem);margin:.15rem 0}
    .wrong-card>div{padding:.78rem}
    @media print{body{background:#fff}.wrong-group h3,.wrong-card h4{break-after:avoid}.math-wrong-book figure{break-inside:avoid}}
    </style></head><body><main class="math-wrong-book"><h1>宏浩的数学错题本</h1><p class="wrong-summary">`
    + escape(summarize(entries)) + ' · ' + escape(stamp(now.toISOString())) + ' 导出</p>'
    + renderGroups(entries, true) + '</main></body></html>';
}

export function createMathWrongBook({getPersonalEntries, download, today}) {
  loadStyle();
  const entries = () => [
    ...getNineWrongEntries().map(nineEntry),
    ...getProofWrongEntries().map(proofEntry),
    ...window.getFormulaWrongEntries().map(formulaEntry),
    ...getPersonalEntries().map(personalEntry),
  ];
  return {
    render(host) {
      const all = entries();
      host.classList.add('math-wrong-book');
      host.innerHTML = '<p class="wrong-summary" data-wrong-summary>' + summarize(all) + '</p>'
        + (renderGroups(all) || '<p>当前设备还没有错题。选择题点「核对选择」答错会自动收录，纸上做错的题可手动标记待重练。</p>');
    },
    export() {
      const all = entries();
      if (all.length) download(reportHtml(all, new Date()), 'text/html;charset=utf-8', '宏浩-数学错题本-' + today() + '.html');
      return all.length;
    },
    ready: loadFormulaReader(),
  };
}
