'use strict';

function createCompleteSquarePractice({onClose}) {
  const {questions, topics, labels} = completeSquareBank;
  const legacyKey = 'hh-geometry-weekend-20261130-v1';
  const recordPrefix = 'honghao-complete-square-v1:';
  const unsaved = new Map();
  const counts = Object.fromEntries(Object.keys(labels).map(id => [id, questions.filter(q => q.topic === id).length]));
  const escapeText = value => String(value).replace(/[&<>"']/g, char =>
    ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[char]));

  function read(key) {
    try {
      return JSON.parse(localStorage.getItem(key) || 'null');
    } catch {
      return null;
    }
  }

  const legacy = read(legacyKey)?.algebra || {};

  function record(q) {
    return unsaved.get(q.id) || read(recordPrefix + q.id) || {
      note: legacy.notes?.[q.id] || '',
      wrong: !!legacy.wrong?.[q.id],
      steps: legacy.seen?.[q.id] || 0,
      choice: legacy.choices?.[q.id] ?? null,
      submitted: !!legacy.submitted?.[q.id],
    };
  }

  const root = document.createElement('section');
  root.id = 'complete-square-practice';
  root.className = 'complete-square-practice';
  root.setAttribute('aria-labelledby', 'complete-square-title');
  root.hidden = true;
  root.innerHTML = `
    <div class="square-practice-heading">
      <div><h3 id="complete-square-title" tabindex="-1">完全平方公式练习</h3>
      <p>原课件 27 题 · 中考真题 13 题 · 模拟与校卷 12 题 · 专项补练 18 题</p></div>
      <button class="back" type="button" data-square-action="close">收起练习</button>
    </div>
    <div class="square-practice-filters">
      <label>练习范围<select data-square-filter="topic"></select></label>
      <label>题型<select data-square-filter="kind"></select></label>
      <label>选题<select data-square-filter="question"></select></label>
    </div>
    <div class="square-practice-toolbar">
      <label class="square-review-filter"><input type="checkbox" data-square-filter="review"> 只练待巩固 <span data-square-count></span></label>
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
      unsaved.delete(q.id);
      return true;
    } catch {
      unsaved.set(q.id, next);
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
      `<li><b>${escapeText(step.title)}</b><div>${step.body}</div><p>${step.why}</p></li>`).join('');
    find('[data-square-solution]').innerHTML = `
      <div class="square-solution-head">
        <h4>分步解析</h4>
        <div class="square-question-actions">
          <button type="button" class="back" data-square-action="step" ${finished ? 'disabled' : ''}>${visibleSteps ? '展开下一步' : '展开第一步'}</button>
          <button type="button" class="back" data-square-action="reveal" ${finished ? 'disabled' : ''}>查看完整解析</button>
          ${visibleSteps ? '<button type="button" class="back" data-square-action="fold">收起解析</button>' : ''}
        </div>
      </div>
      ${visibleSteps ? `<ol class="square-steps">${content}</ol>` : ''}
      ${finished ? `<div class="square-answer"><b>答案</b><div>${q.answer}</div><p>${q.pitfall}</p></div>` : ''}`;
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
    questionPanel.innerHTML = `
      <article class="square-question">
        <div class="square-question-heading">
          <div><p class="square-question-number">${q.id} · ${escapeText(q.kind)} · 第 ${index + 1} / ${pool.length} 题</p>
          <h4 tabindex="-1" data-square-heading>${escapeText(q.title)}</h4></div>
          <button class="back" type="button" data-square-action="review" aria-pressed="${!!data.wrong}">${data.wrong ? '已标待巩固' : '标记待巩固'}</button>
        </div>
        <div class="square-stem">${q.stem}</div>
        <p class="square-source">${escapeText(q.source)}${q.url ? ` · <a href="${escapeText(q.url)}" target="_blank" rel="noopener noreferrer">查看题源</a>` : ''}</p>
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
    const scope = questions.filter(q => topic === 'all' || q.topic === topic);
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
    const file = new Blob(['# 完全平方公式错题与笔记\n\n' + reviewed.join('\n\n')], {type:'text/markdown;charset=utf-8'});
    const url = URL.createObjectURL(file);
    const link = document.createElement('a');
    link.href = url;
    link.download = '完全平方公式错题与笔记.md';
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
        save(current, {wrong: !data.wrong});
        render();
        find('[data-square-action="review"], [data-square-action="reset-filter"]')?.focus({preventScroll: true});
        break;
      case 'grade':
        if (data.submitted || data.choice == null) break;
        save(current, {submitted:true, wrong:data.wrong || data.choice !== current.correct});
        render();
        find('[data-square-feedback]')?.focus({preventScroll: true});
        break;
      case 'retry':
        save(current, {submitted:false, choice:null, steps:0});
        render();
        find('input[name="square-choice"]')?.focus({preventScroll: true});
        break;
      case 'fold':
      case 'step':
      case 'reveal': {
        const steps = action === 'fold' ? 0 : action === 'reveal' ? current.steps.length :
          Math.min((Number(data.steps) || 0) + 1, current.steps.length);
        save(current, {steps});
        renderSolution(current, record(current));
        find(steps === current.steps.length ? '[data-square-action="fold"]' : '[data-square-action="step"]')?.focus({preventScroll: true});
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
      ...Object.entries(labels).map(([id, label]) => [id, label + ' · ' + counts[id] + ' 题'])], topic);
    kind = 'all';
    reviewFilter.checked = false;
    root.hidden = false;
    render(null);
    find('#complete-square-title').focus({preventScroll: true});
    root.scrollIntoView({block: 'start'});
  }

  return {root, open};
}
