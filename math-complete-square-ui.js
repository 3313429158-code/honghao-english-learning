'use strict';

const unsavedFormulaRecords = new Map();

function formulaRecordReader(formula) {
  const difference = formula === 'square-difference';
  const legacyKey = difference ? 'honghao-square-difference-v1' : 'hh-geometry-weekend-20261130-v1';
  const recordPrefix = 'honghao-' + formula + '-v1:';

  function read(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || 'null');
    } catch {
      return null;
    }
  }

  const previous = read(legacyKey) || {};
  const legacy = previous.algebra || {};

  return q => {
    const key = recordPrefix + q.id;
    const current = unsavedFormulaRecords.get(key) || read(key);
    if (current) return current;
    if (difference) {
      const entry = previous.records?.[q.legacyId];
      return {note: entry?.note || '', wrong: entry?.status === 'wrong', mastered: entry?.status === 'mastered', steps: 0};
    }
    return {
      note: legacy.notes?.[q.id] || '',
      wrong: !!legacy.wrong?.[q.id],
      steps: legacy.seen?.[q.id] || 0,
      choice: legacy.choices?.[q.id] ?? null,
      submitted: !!legacy.submitted?.[q.id],
    };
  };
}

function getFormulaWrongEntries() {
  return [
    ['complete-square', '完全平方公式', completeSquareBank.questions],
    ['square-difference', '平方差公式', squareDifferenceData.practice.questions],
  ].flatMap(([formula, group, questions]) => {
    const read = formulaRecordReader(formula);
    return questions.flatMap(question => {
      const record = read(question);
      return record.wrong || record.reviewedBefore || record.wrongCount
        ? [{question, record, group: '七下乘法公式 · ' + group}] : [];
    });
  });
}

function createFormulaPractice({onClose, formula = 'complete-square'}) {
  const difference = formula === 'square-difference';
  const {questions, topics, labels, classRoute} = difference ? squareDifferenceData.practice : completeSquareBank;
  const title = difference ? '平方差公式练习' : '完全平方公式练习';
  const recordPrefix = 'honghao-' + formula + '-v1:';
  const exportTitle = difference ? '平方差公式错题与笔记' : '完全平方公式错题与笔记';
  const record = formulaRecordReader(formula);
  const counts = Object.fromEntries(Object.keys(labels).map(id => [id, questions.filter(q => q.topic === id).length]));
  const escapeText = value => String(value).replace(/[&<>"']/g, char =>
    ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));

  const root = document.createElement('section');
  root.id = formula + '-practice';
  root.className = 'complete-square-practice';
  const headingId = formula + '-title';
  root.setAttribute('aria-labelledby', headingId);
  root.hidden = true;
  root.innerHTML = `
    <div class="square-practice-heading">
      <div><h3 id="${headingId}" tabindex="-1">${title}</h3>
      <p>${difference ? '中考真题 8 题 · 模拟题 7 题 · 深圳校卷 2 题 · 专项练习 5 题' : '原课件 27 题 · 中考真题 13 题 · 模拟与校卷 12 题 · 专项补练 18 题'}</p></div>
      <button class="back" type="button" data-square-action="close">收起练习</button>
    </div>
    ${difference ? `<details class="square-method square-difference-guide">
      <summary>公式与面积图解</summary>
      <p><b>(a + b)(a − b) = a² − b²</b></p>
      <div class="difference-proof-figures" role="img" aria-label="从边长为 a 的正方形右下角剪去边长为 b 的小正方形，再把剩下的下方长条转到右侧，拼成长为 a 加 b、宽为 a 减 b 的长方形">
        <div><div class="difference-proof-cut" aria-hidden="true"><span>a² − b²</span><span>b²</span></div><span>剪去小正方形</span></div>
        <div><div class="difference-proof-rectangle" aria-hidden="true"><span>(a + b)(a − b)</span></div><span>旋转长条，拼成长方形</span></div>
      </div>
      <p>当 a &gt; b &gt; 0 时，两种图形的面积相等。新长方形的长是 a + b，宽是 a − b。</p>
    </details>` : ''}
    <div class="square-practice-filters">
      <label>练习范围<select data-square-filter="topic"></select></label>
      <label>题型<select data-square-filter="kind"></select></label>
      <label>选题<select data-square-filter="question"></select></label>
    </div>
    <div class="square-practice-toolbar">
      <label class="square-review-filter"><input type="checkbox" data-square-filter="review"> 只练待巩固 <span data-square-count></span></label>
      ${difference ? '<span class="square-message" data-square-mastered-count></span>' : ''}
      <button class="back" type="button" data-square-action="export">导出错题与笔记</button>
      <span class="square-message" aria-live="polite" data-square-message></span>
    </div>
    <div data-square-question></div>`;

  const find = selector => root.querySelector(selector);
  const topicFilter = find('[data-square-filter="topic"]');
  const kindFilter = find('[data-square-filter="kind"]');
  const questionFilter = find('[data-square-filter="question"]');
  const reviewFilter = find('[data-square-filter="review"]');
  const questionPanel = find('[data-square-question]');
  const message = find('[data-square-message]');
  let topic = 'all';
  let kind = 'all';
  let current = null;
  let pool = [];

  function save(q, patch) {
    const next = {...record(q), ...patch};
    try {
      localStorage.setItem(recordPrefix + q.id, JSON.stringify(next));
      unsavedFormulaRecords.delete(recordPrefix + q.id);
      return true;
    } catch {
      unsavedFormulaRecords.set(recordPrefix + q.id, next);
      message.textContent = '浏览器暂时无法保存，可导出本次记录。';
      return false;
    }
  }

  function setOptions(select, values, selected) {
    const options = values.map(([value, label]) => {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = label;
      return option;
    });
    select.replaceChildren(...options);
    select.value = selected;
  }

  function renderSolution(q, data) {
    const visibleSteps = Math.max(0, Math.min(q.steps.length, Number(data.steps) || 0));
    const finished = visibleSteps === q.steps.length;
    const content = q.steps.slice(0, visibleSteps).map(step =>
      `<li><b>${escapeText(step.title)}</b><div>${step.body}</div>${step.why ? '<p>' + step.why + '</p>' : ''}</li>`).join('');
    find('[data-square-solution]').innerHTML = `
      <div class="square-solution-head">
        <h4>分步解析</h4>
        <div class="square-question-actions">
          ${difference ? `<button type="button" class="back" data-square-action="step" ${visibleSteps > 0 ? 'disabled' : ''}>想一想</button>
            <button type="button" class="back" data-square-action="key-step" ${visibleSteps >= 2 ? 'disabled' : ''}>看关键一步</button>` :
            `<button type="button" class="back" data-square-action="step" ${finished ? 'disabled' : ''}>${visibleSteps ? '展开下一步' : '展开第一步'}</button>`}
          <button type="button" class="back" data-square-action="reveal" ${finished ? 'disabled' : ''}>${difference ? '完整解答' : '查看完整解析'}</button>
          ${visibleSteps ? '<button type="button" class="back" data-square-action="fold">收起解析</button>' : ''}
        </div>
      </div>
      ${finished && q.answer ? `<div class="square-answer"><b>答案</b><div>${q.answer}</div></div>` : ''}
      ${visibleSteps ? `<ol class="square-steps">${content}</ol>` : ''}
      ${finished && q.pitfall ? `<p class="square-method"><b>易错提醒</b> ${q.pitfall}</p>` : ''}`;
  }

  function renderQuestion(q) {
    if (!q) {
      questionPanel.innerHTML = `<p class="square-empty">${reviewFilter.checked ? '这个范围内暂时没有待巩固的题。' : '这个题型暂时没有练习。'}</p>
        <button type="button" class="back" data-square-action="reset-filter">查看全部题目</button>`;
      return;
    }

    const data = record(q);
    const index = pool.indexOf(q);
    const [methodTitle, identity, explanation] = topics[q.topic].kinds[q.kind];
    const choices = q.options.map((option, position) => {
      let feedback = '';
      if (data.submitted && position === q.correct) feedback = ' square-choice-correct';
      else if (data.submitted && position === data.choice) feedback = ' square-choice-incorrect';
      return `<label class="square-choice${feedback}"><input type="radio" name="square-choice" value="${position}"
        ${data.choice === position ? 'checked' : ''} ${data.submitted ? 'disabled' : ''}> <span>${option}</span></label>`;
    }).join('');
    const sources = q.sources || (q.url ? [['查看题源', q.url]] : []);
    const sourceLinks = sources.map(([label, href]) =>
      `<a href="${escapeText(href)}" target="_blank" rel="noopener noreferrer">${escapeText(label)}</a>`).join(' · ');
    questionPanel.innerHTML = `
      <article class="square-question">
        <div class="square-question-heading">
          <div><p class="square-question-number">${q.id} · ${escapeText(q.kind)} · 第 ${index + 1} / ${pool.length} 题</p>
          <h4 tabindex="-1" data-square-heading>${escapeText(q.title)}</h4></div>
          <div class="square-question-actions">
            <button class="back" type="button" data-square-action="review" aria-pressed="${!!data.wrong}">${data.wrong ? '已标待巩固' : '标记待巩固'}</button>
            ${difference ? `<button class="back square-mastered" type="button" data-square-action="mastered" aria-pressed="${!!data.mastered}">${data.mastered ? '已掌握' : '记为已掌握'}</button>` : ''}
          </div>
        </div>
        <div class="square-stem">${q.stem}</div>
        <p class="square-source">${escapeText(q.source)}${sourceLinks ? ' · ' + sourceLinks : ''}</p>
        ${choices ? `<fieldset class="square-choices"><legend>选择答案</legend>${choices}</fieldset>
          <div class="square-question-actions">${data.submitted ?
            `<span tabindex="-1" data-square-feedback>${data.choice === q.correct ? '答对了' : '这题需要再巩固'}</span>
              <button type="button" class="back" data-square-action="retry">重答本题</button>` :
            `<button type="button" class="back square-primary" data-square-action="grade" ${data.choice == null ? 'disabled' : ''}>确认答案</button>`}
          </div>` : ''}
        <details class="square-method"><summary>查看题型提示</summary><b>${escapeText(methodTitle)}</b>
          <p>${identity}</p><p>${explanation}</p></details>
      </article>
      <section class="square-solution" data-square-solution></section>
      <label class="square-note">作答与笔记<textarea rows="3" data-square-note placeholder="记下解题过程、容易错的地方或自己的答案"></textarea></label>
      <div class="square-practice-navigation">
        <button type="button" class="back" data-square-action="previous" ${index === 0 ? 'disabled' : ''}>上一题</button>
        <button type="button" class="back square-primary" data-square-action="next" ${index === pool.length - 1 ? 'disabled' : ''}>下一题</button>
      </div>`;
    find('[data-square-note]').value = data.note || '';
    renderSolution(q, data);
  }

  function render(id = current?.id) {
    const scope = topic === 'class' && classRoute
      ? classRoute.map(id => questions.find(q => q.id === id))
      : questions.filter(q => topic === 'all' || q.topic === topic);
    const kinds = [...new Set(scope.map(q => q.kind))];
    if (!kinds.includes(kind)) kind = 'all';
    setOptions(kindFilter, [['all','全部题型'], ...kinds.map(name => [name, name])], kind);
    pool = scope.filter(q => (kind === 'all' || q.kind === kind) && (!reviewFilter.checked || record(q).wrong));
    current = pool.find(q => q.id === id) || pool[0] || null;
    setOptions(questionFilter,
      pool.length ? pool.map(q => [q.id, q.id + '　' + q.title]) : [['','没有符合条件的题目']],
      current?.id || '');
    questionFilter.disabled = !current;
    find('[data-square-count]').textContent = '（' + questions.filter(q => record(q).wrong).length + '）';
    if (difference) find('[data-square-mastered-count]').textContent = '已掌握 ' + questions.filter(q => record(q).mastered).length + ' / ' + questions.length;
    renderQuestion(current);
  }

  function focusQuestion() {
    const heading = find('[data-square-heading]');
    heading?.focus({preventScroll: true});
    heading?.scrollIntoView({block: 'nearest'});
  }

  function exportNotes() {
    const reviewed = questions.flatMap(q => {
      const data = record(q);
      if (!data.wrong && !data.note?.trim()) return [];
      return ['## ' + q.id + '　' + q.title, q.source, data.wrong ? '待巩固' : '', data.note].filter(Boolean).join('\n\n');
    });
    if (!reviewed.length) {
      message.textContent = '写下笔记或标记待巩固后，即可导出。';
      return;
    }
    const file = new Blob(['# ' + exportTitle + '\n\n' + reviewed.join('\n\n')], {type:'text/markdown;charset=utf-8'});
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = exportTitle + '.md';
    root.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    message.textContent = '已导出错题与笔记。';
  }

  root.addEventListener('change', event => {
    const target = event.target;
    if (target === topicFilter) {
      topic = target.value;
      kind = 'all';
      render();
    } else if (target === kindFilter) {
      kind = target.value;
      render();
    } else if (target === reviewFilter) {
      render();
    } else if (target === questionFilter) {
      render(target.value);
    } else if (target.name === 'square-choice' && current) {
      save(current, {choice: Number(target.value)});
      find('[data-square-action="grade"]').disabled = false;
    }
  });

  root.addEventListener('input', event => {
    if (current && event.target.matches('[data-square-note]')) {
      if (save(current, {note: event.target.value})) message.textContent = '笔记已保存在当前浏览器。';
    }
  });

  root.addEventListener('click', event => {
    const action = event.target.closest('[data-square-action]')?.dataset.squareAction;
    if (!action) return;
    if (action === 'close') {
      root.hidden = true;
      onClose();
      return;
    }
    if (action === 'export') {
      exportNotes();
      return;
    }
    if (action === 'reset-filter') {
      open('all');
      return;
    }
    if (!current) return;
    const data = record(current);
    switch (action) {
      case 'review':
        save(current, {wrong: !data.wrong, mastered: false});
        render();
        find('[data-square-action="review"], [data-square-action="reset-filter"]')?.focus({preventScroll: true});
        break;
      case 'mastered':
        save(current, {mastered: !data.mastered, wrong: false,
          reviewedBefore: data.reviewedBefore || data.wrong});
        render();
        find('[data-square-action="mastered"], [data-square-action="review"], [data-square-action="reset-filter"]')?.focus({preventScroll: true});
        break;
      case 'grade':
        if (data.submitted || data.choice == null) break;
        if (data.choice === current.correct) {
          save(current, {submitted:true, wrong:false, mastered:true,
            reviewedBefore: data.reviewedBefore || data.wrong});
        } else {
          save(current, {submitted:true, wrong:true, mastered:false,
            lastWrongChoice: data.choice, wrongCount:(data.wrongCount || 0) + 1,
            lastWrongAt: new Date().toISOString()});
        }
        render();
        find('[data-square-feedback]')?.focus({preventScroll: true});
        break;
      case 'retry':
        save(current, {submitted:false, choice:null, steps:0,
          lastWrongChoice: data.lastWrongChoice ?? (data.submitted && data.choice !== current.correct ? data.choice : null)});
        render();
        find('input[name="square-choice"]')?.focus({preventScroll: true});
        break;
      case 'fold':
      case 'step':
      case 'key-step':
      case 'reveal': {
        const steps = action === 'fold' ? 0 : action === 'reveal' ? current.steps.length :
          action === 'key-step' ? 2 : Math.min((Number(data.steps) || 0) + 1, current.steps.length);
        save(current, {steps});
        renderSolution(current, record(current));
        const nextAction = steps === current.steps.length ? 'fold' :
          difference && steps === 1 ? 'key-step' : difference && steps === 2 ? 'reveal' : 'step';
        find('[data-square-action="' + nextAction + '"]')?.focus({preventScroll: true});
        break;
      }
      case 'previous':
      case 'next': {
        const direction = action === 'previous' ? -1 : 1;
        const next = pool[pool.indexOf(current) + direction];
        if (next) {
          render(next.id);
          focusQuestion();
        }
        break;
      }
    }
  });

  function open(category) {
    topic = Object.hasOwn(labels, category) ? category : 'all';
    setOptions(topicFilter, [['all', '全部 ' + questions.length + ' 题'],
      ...Object.entries(labels).map(([id, label]) => [id, label + ' · ' + (id === 'class' ? classRoute.length : counts[id]) + ' 题'])], topic);
    kind = 'all';
    reviewFilter.checked = false;
    root.hidden = false;
    render(null);
    find('#' + headingId).focus({preventScroll: true});
    root.scrollIntoView({block: 'start'});
  }

  return {root, open};
}
