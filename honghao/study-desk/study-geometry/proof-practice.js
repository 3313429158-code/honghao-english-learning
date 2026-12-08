import {proofGroups, proofQuestions} from './proof-data.js';
import {renderProofFigure} from './proof-figures.js';

const esc = value => String(value ?? '').replace(/[&<>"']/g, char =>
  ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));
const recordPrefix = 'honghao-desk-geometry-v1:';
const groupById = new Map(proofGroups.map(group => [group.id, group]));

function readStorage(key) {
  try {
    return JSON.parse(localStorage.getItem(key) || 'null');
  } catch {
    return null;
  }
}

function loadStyle() {
  if (document.querySelector('#geometry-proof-style')) return;
  const link = document.createElement('link');
  link.id = 'geometry-proof-style';
  link.rel = 'stylesheet';
  link.href = new URL('./proof.css?v=20261204-desk', import.meta.url).href;
  document.head.append(link);
}

const unsavedProofRecords = new Map();

function proofRecordReader() {
  const previous = {
    three: readStorage('honghao_geometry_three_nights_v1') || {},
    quad: readStorage('honghao_quadrilaterals_draft_v1') || {},
    weekend: readStorage('hh-geometry-weekend-20261130-v1') || {},
  };
  return q => {
    const current = unsavedProofRecords.get(q.id) || readStorage(recordPrefix + q.id);
    if (current) return current;
    if (q.legacyKey === 'weekend') {
      return {note: previous.weekend.notes?.[q.number] || '',
        status: previous.weekend.wrong?.[q.number] ? 'review' : '',
        steps: previous.weekend.seen?.[q.number] || 0};
    }
    const legacy = previous[q.legacyKey] || {};
    const item = legacy.progress?.[q.id] || previous.three.progress?.[q.id] || {};
    return {note: item.note || '',
      status: ['review', 'wrong'].includes(item.status) ? 'review' : item.status === 'mastered' ? 'mastered' : '',
      steps: legacy.reading?.counts?.[q.id] || 0};
  };
}

export function getProofWrongEntries() {
  const read = proofRecordReader();
  return proofQuestions.flatMap(question => {
    const record = read(question);
    return record.status === 'review' || record.reviewedBefore
      ? [{question, record, group: '几何证明 · ' + groupById.get(question.group).label}]
      : [];
  });
}

export function createProofPractice(onClose) {
  loadStyle();
  const record = proofRecordReader();
  const root = document.createElement('div');
  root.className = 'desk-proof';
  root.setAttribute('role', 'region');
  root.setAttribute('aria-label', '几何证明练习');
  root.innerHTML = `
    <div class="desk-proof-header">
      <h3 tabindex="-1" data-proof-title>几何证明练习</h3>
      <button type="button" class="button secondary" data-proof-action="close">收起练习</button>
    </div>
    <div class="desk-proof-filters">
      <label>练习组<select data-proof-filter="group"></select></label>
      <label>题目<select data-proof-filter="question"></select></label>
    </div>
    <div class="desk-proof-toolbar">
      <label><input type="checkbox" data-proof-review> 只看待回练 <span data-proof-review-count></span></label>
      <button type="button" class="button secondary" data-proof-action="export">导出错题与笔记</button>
      <span class="desk-proof-status" aria-live="polite" data-proof-status></span>
    </div>
    <div data-proof-problem></div>`;
  const find = selector => root.querySelector(selector);
  const groupPicker = find('[data-proof-filter="group"]');
  const questionPicker = find('[data-proof-filter="question"]');
  const review = find('[data-proof-review]');
  const panel = find('[data-proof-problem]');
  const status = find('[data-proof-status]');
  let group = 'triangle';
  let current = null;
  let available = [];
  let showAuxiliary = false;

  function save(q, changes) {
    const value = {...record(q), ...changes};
    try {
      localStorage.setItem(recordPrefix + q.id, JSON.stringify(value));
      unsavedProofRecords.delete(q.id);
      return true;
    } catch {
      unsavedProofRecords.set(q.id, value);
      status.textContent = '浏览器暂时无法保存，可以导出本次笔记。';
      return false;
    }
  }

  function options(select, entries, choice) {
    const items = entries.map(([value, name]) => {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = name;
      return option;
    });
    select.replaceChildren(...items);
    select.value = choice;
  }

  function printFigures(figures, auxiliary) {
    return figures.map(figure => `<figure class="desk-proof-figure">
      ${renderProofFigure(figure, auxiliary)}
      <figcaption>${esc(figure.title)}${figure.caption ? '<p>' + esc(figure.caption) + '</p>' : ''}</figcaption>
    </figure>`).join('');
  }

  function renderSolution(q, saved) {
    const copy = value => q.trustedMarkup ? value : esc(value);
    const visible = Math.max(0, Math.min(q.steps.length, Number(saved.steps) || 0));
    const finished = visible === q.steps.length;
    find('[data-proof-solution]').innerHTML = `
      <div class="desk-proof-section-title">
        <h4>分步证明 <span class="muted">${visible} / ${q.steps.length}</span></h4>
        <div class="desk-proof-actions">
          <button type="button" class="button secondary" data-proof-action="step" ${finished ? 'disabled' : ''}>${visible ? '展开下一步' : '展开第一步'}</button>
          <button type="button" class="button secondary" data-proof-action="reveal" ${finished ? 'disabled' : ''}>完整解答</button>
          ${visible ? '<button type="button" class="button secondary" data-proof-action="fold">收起解答</button>' : ''}
        </div>
      </div>
      ${visible ? `<ol class="desk-proof-steps">${q.steps.slice(0, visible).map(step => `<li>
        ${step.title && !/^第 \d+ 步$/.test(step.title) ? '<b>' + esc(step.title) + '</b>' : ''}
        <div>${copy(step.body)}</div>
        ${step.why ? `<p class="desk-proof-reason">依据 ${copy(step.why)}</p>` : ''}
        ${step.figures?.length ? `<details><summary>展开本步图解</summary><div class="desk-proof-figures">${printFigures(step.figures, true)}</div></details>` : ''}
      </li>`).join('')}</ol>` : ''}
      ${finished && (q.answer || q.pitfall) ? `<div class="desk-proof-result">
        ${q.answer ? '<p><b>结论</b>　' + copy(q.answer) + '</p>' : ''}
        ${q.pitfall ? '<p><b>易错点</b>　' + copy(q.pitfall) + '</p>' : ''}
      </div>` : ''}`;
  }

  function renderQuestion(q) {
    if (!q) {
      panel.innerHTML = '<p>这一组暂时没有待回练的题。</p><button type="button" class="button secondary" data-proof-action="show-all">查看本组全部题目</button>';
      return;
    }
    const copy = value => q.trustedMarkup ? value : esc(value);
    const saved = record(q);
    const index = available.indexOf(q);
    const hasAux = q.figures.some(figure => figure.data.aux?.length);
    panel.innerHTML = `
      <article class="desk-proof-question">
        <div class="desk-proof-section-title">
          <div><p class="muted desk-proof-index">${q.number ? '原作业第 ' + q.number + ' 题 · ' : ''}${esc(q.source)}</p>
          <h4 tabindex="-1" data-proof-question-title>${esc(q.title)}</h4></div>
          <div class="desk-proof-actions">
            <button type="button" class="button secondary" data-proof-action="mark" aria-pressed="${saved.status === 'review'}">${saved.status === 'review' ? '已标待回练' : '标记待回练'}</button>
            <button type="button" class="button secondary" data-proof-action="master" aria-pressed="${saved.status === 'mastered'}">${saved.status === 'mastered' ? '已掌握' : '记为已掌握'}</button>
          </div>
        </div>
        <div class="desk-proof-reading ${q.figures.length ? 'desk-proof-with-figure' : ''}">
          <div>
            ${q.stem.map(line => `<p>${copy(line)}</p>`).join('')}
            ${q.asks.length ? `<ol>${q.asks.map(line => `<li>${copy(line)}</li>`).join('')}</ol>` : ''}
            ${q.options?.length ? `<ul>${q.options.map(line => `<li>${copy(line)}</li>`).join('')}</ul>` : ''}
            ${q.note ? `<p class="muted">${esc(q.note)}</p>` : ''}
            ${q.sourceUrl ? `<a class="desk-proof-source" href="${esc(q.sourceUrl)}" target="_blank" rel="noopener noreferrer">查看题源</a>` : ''}
            ${q.animation ? `<a class="desk-proof-source" href="${esc(q.animation)}" target="_blank" rel="noopener noreferrer">查看原题动画</a>` : ''}
          </div>
          ${q.figures.length ? `<div class="desk-proof-figure-area">
            <div class="desk-proof-figures" data-proof-figures>${printFigures(q.figures, showAuxiliary)}</div>
            ${hasAux ? '<button class="button secondary" type="button" data-proof-action="aux" aria-pressed="false">显示辅助线</button>' : ''}
          </div>` : ''}
        </div>
        ${q.hint.length ? `<details class="desk-proof-hint"><summary>思路提示</summary>${q.hint.map(hint => `<p>${copy(hint)}</p>`).join('')}</details>` : ''}
      </article>
      <section class="desk-proof-solution" data-proof-solution></section>
      ${q.derivations?.length ? `<details class="desk-proof-hint"><summary>展开相关定理推导</summary>${q.derivations.map(item =>
        `<section><h4>${esc(item.title)}</h4><p>${copy(item.body)}</p>${item.figure ? printFigures([item.figure], true) : ''}</section>`).join('')}</details>` : ''}
      <label class="desk-proof-note">证明草稿与笔记<textarea rows="4" data-proof-note placeholder="先写已知和求证，再列条件与依据"></textarea></label>
      <div class="desk-proof-footer">
        <button type="button" class="button secondary" data-proof-action="previous" ${index === 0 ? 'disabled' : ''}>上一题</button>
        <span class="muted">第 ${index+1} / ${available.length} 题</span>
        <button type="button" class="button primary" data-proof-action="next" ${index === available.length-1 ? 'disabled' : ''}>下一题</button>
      </div>`;
    find('[data-proof-note]').value = saved.note || '';
    renderSolution(q, saved);
  }

  function render(id = current?.id) {
    const scoped = proofQuestions.filter(q => q.group === group);
    available = scoped.filter(q => !review.checked || record(q).status === 'review');
    current = available.find(q => q.id === id) || available[0] || null;
    options(questionPicker, available.length ? available.map(q =>
      [q.id, (scoped.indexOf(q) + 1) + '. ' + q.title]) : [['', '暂无待回练题目']], current?.id || '');
    questionPicker.disabled = !current;
    find('[data-proof-review-count]').textContent = '（' + scoped.filter(q => record(q).status === 'review').length + '）';
    showAuxiliary = false;
    renderQuestion(current);
  }

  function exportNotes() {
    const entries = proofQuestions.flatMap(q => {
      const saved = record(q);
      if (!saved.note?.trim() && saved.status !== 'review') return [];
      return ['## ' + q.title, q.source, saved.status === 'review' ? '待回练' : '', saved.note].filter(Boolean).join('\n\n');
    });
    if (!entries.length) {
      status.textContent = '先标记待回练或写一条笔记。';
      return;
    }
    const url = URL.createObjectURL(new Blob(['# 几何证明错题与笔记\n\n' + entries.join('\n\n')], {type:'text/markdown;charset=utf-8'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = '宏浩-几何证明错题与笔记.md';
    root.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = '错题与笔记已导出。';
  }

  root.addEventListener('change', event => {
    if (event.target === groupPicker) {
      group = groupPicker.value;
      render(null);
    } else if (event.target === questionPicker) {
      render(questionPicker.value);
    } else if (event.target === review) {
      render();
    }
  });
  root.addEventListener('input', event => {
    if (current && event.target.matches('[data-proof-note]') && save(current, {note:event.target.value})) {
      status.textContent = '笔记已保存在当前浏览器。';
    }
  });
  root.addEventListener('click', event => {
    const button = event.target.closest('[data-proof-action]');
    const action = button?.dataset.proofAction;
    if (action === 'close') { onClose(); return; }
    if (action === 'export') { exportNotes(); return; }
    if (action === 'show-all') { review.checked = false; render(null); questionPicker.focus(); return; }
    if (!action || !current) return;
    const saved = record(current);
    if (action === 'aux') {
      showAuxiliary = !showAuxiliary;
      find('[data-proof-figures]').innerHTML = printFigures(current.figures, showAuxiliary);
      button.textContent = showAuxiliary ? '隐藏辅助线' : '显示辅助线';
      button.setAttribute('aria-pressed', String(showAuxiliary));
    } else if (action === 'step' || action === 'reveal' || action === 'fold') {
      const steps = action === 'fold' ? 0 : action === 'reveal' ? current.steps.length :
        Math.min((Number(saved.steps) || 0) + 1, current.steps.length);
      save(current, {steps});
      renderSolution(current, record(current));
      find(steps === current.steps.length ? '[data-proof-action="fold"]' : '[data-proof-action="step"]')?.focus({preventScroll:true});
    } else if (action === 'mark' || action === 'master') {
      const next = action === 'mark' ? 'review' : 'mastered';
      save(current, {status: saved.status === next ? '' : next,
        reviewedBefore: saved.reviewedBefore || (next === 'mastered' && saved.status === 'review')});
      window.dispatchEvent(new Event('math-wrong-book:change'));
      render();
      find('[data-proof-action="' + action + '"], [data-proof-action="show-all"]')?.focus({preventScroll:true});
    } else if (action === 'previous' || action === 'next') {
      const item = available[available.indexOf(current) + (action === 'previous' ? -1 : 1)];
      if (item) {
        render(item.id);
        const heading = find('[data-proof-question-title]');
        heading.focus({preventScroll:true});
        heading.scrollIntoView({block:'nearest'});
      }
    }
  });

  function open(requested) {
    group = groupById.has(requested) ? requested : 'triangle';
    options(groupPicker, proofGroups.map(g => [g.id, g.label + ' · ' +
      proofQuestions.filter(q => q.group === g.id).length + (g.id === 'theorem' ? ' 组' : ' 题')]), group);
    review.checked = false;
    status.textContent = '';
    render(null);
    find('[data-proof-title]').focus({preventScroll:true});
    root.scrollIntoView({block:'start'});
  }

  return {root, open};
}
