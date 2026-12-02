import {chapters, instruments} from './orders.js';
import {installModel} from './model.js';

const select = id => document.getElementById(id);
const saveKey = 'seabreeze-weather-v1';
const orders = chapters.flatMap((chapter, group) => chapter.orders.map(
  ([title, targets, main, variant], index) => ({id: `${chapter.key}-${index}`, group, index, title, targets, main, variant})
));
const orderById = new Map(orders.map(order => [order.id, order]));
const emptyDraft = (id, replay = false) => ({id, settings: {}, sealed: false, replay});
let saved = readProgress();
let mode = 'main';
let reviewRound = [];
let reviewIndex = 0;
let draft = saved.draft;
let meterControls = {};
let speaking = null;
let summaryAction = null;

const model = select('scene');
const refreshModel = installModel(model, select('effects'), () => Object.fromEntries(
  Object.entries(instruments).map(([key, instrument]) => [key, draft.settings[key] ?? instrument.neutral])
));

function readProgress() {
  const fresh = {completed: [], review: [], draft: emptyDraft(orders[0].id)};
  try {
    const stored = JSON.parse(localStorage.getItem(saveKey));
    if (!stored) return fresh;
    const completed = Array.isArray(stored.completed) ? [...new Set(stored.completed.filter(id => orderById.has(id)))] : [];
    const review = Array.isArray(stored.review) ? [...new Set(stored.review.filter(id => orderById.has(id)))] : [];
    const order = orderById.get(stored.draft?.id);
    if (!order) return {completed, review, draft: fresh.draft};
    const settings = Object.fromEntries(Object.keys(order.targets).flatMap(key => {
      const level = stored.draft.settings?.[key];
      return Number.isInteger(level) && level >= 0 && level <= 3 ? [[key, level]] : [];
    }));
    const sealed = Boolean(stored.draft.sealed && completed.includes(order.id) &&
      Object.entries(order.targets).every(([key, level]) => settings[key] === level));
    return {completed, review, draft: {id: order.id, settings, sealed, replay: stored.draft.replay === true}};
  } catch {
    return fresh;
  }
}

function save() {
  try { localStorage.setItem(saveKey, JSON.stringify(saved)); } catch { /* The current session can still be played. */ }
  select('count').textContent = `${saved.completed.length} / ${orders.length}`;
  select('reviewCount').textContent = saved.review.length;
}

function make(tag, className, label) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (label) element.textContent = label;
  return element;
}

function feedback(message, kind = '') {
  const box = select('feedback');
  box.textContent = message;
  box.dataset.kind = kind;
}

function renderChapters() {
  const group = orderById.get(draft.id).group;
  select('chapters').replaceChildren(...chapters.map((chapter, index) => {
    const button = make('button', 'chapter', chapter.name);
    button.type = 'button';
    button.dataset.chapter = chapter.key;
    const completed = orders.filter(order => order.group === index && saved.completed.includes(order.id)).length;
    button.append(make('span', '', `${completed} / ${chapter.orders.length} 已盖章`));
    if (mode === 'main' && group === index) button.setAttribute('aria-current', 'step');
    button.addEventListener('click', () => openChapter(index));
    return button;
  }));
}

function renderReadings() {
  const active = Object.keys(orderById.get(draft.id).targets);
  select('readings').replaceChildren(...active.map(key => {
    const instrument = instruments[key];
    const entry = make('span', 'reading');
    entry.append(make('i', '', instrument.name), instrument.steps[draft.settings[key] ?? instrument.neutral]);
    return entry;
  }));
}

function syncMeter(key) {
  const instrument = instruments[key];
  const level = draft.settings[key];
  const shown = level ?? instrument.neutral;
  const control = meterControls[key];
  control.input.value = shown;
  control.input.disabled = draft.sealed;
  control.input.setAttribute('aria-valuetext', instrument.steps[shown]);
  control.output.value = level === undefined ? '待调节' : instrument.steps[level];
  control.buttons.forEach((button, index) => {
    button.setAttribute('aria-pressed', String(level === index));
    button.disabled = draft.sealed;
  });
}

function setWeather(key, level) {
  if (draft.sealed) return;
  draft.settings[key] = level;
  meterControls[key].row.removeAttribute('data-check');
  syncMeter(key);
  renderReadings();
  refreshModel();
  if (mode === 'main') save();
  const allSet = Object.keys(meterControls).every(key => draft.settings[key] !== undefined);
  feedback(allSet ? '看看模型，再盖章交单。' : '还有一项仪表待调节。');
}

function renderMeters(active) {
  meterControls = {};
  select('meters').replaceChildren(...active.map(key => {
    const instrument = instruments[key];
    const row = make('div', 'meter');
    row.dataset.instrument = key;
    row.style.setProperty('--instrument', instrument.color);
    const name = make('label', 'meter-name', instrument.name);
    name.htmlFor = `meter-${key}`;
    const output = make('output');
    name.append(output);
    const scale = make('div', 'scale');
    const input = make('input');
    input.id = name.htmlFor;
    input.type = 'range';
    input.min = '0';
    input.max = '3';
    input.step = '1';
    input.addEventListener('input', () => setWeather(key, Number(input.value)));
    input.addEventListener('click', () => setWeather(key, Number(input.value)));
    scale.append(input);
    const buttons = instrument.steps.map((step, index) => {
      const button = make('button', 'level', step);
      button.type = 'button';
      button.setAttribute('aria-label', `${instrument.name}：${step}`);
      button.addEventListener('click', () => setWeather(key, index));
      scale.append(button);
      return button;
    });
    row.append(name, scale);
    meterControls[key] = {row, input, output, buttons};
    syncMeter(key);
    return row;
  }));
}

function stopVoice() {
  if (speaking) {
    speaking = null;
    window.speechSynthesis?.cancel();
  }
}

function readEnglish() {
  const status = select('voiceStatus');
  if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
    status.textContent = '这台设备无法朗读，可以直接读天气单。';
    return;
  }
  stopVoice();
  const utterance = new SpeechSynthesisUtterance(select('english').textContent);
  utterance.lang = 'en-US';
  utterance.rate = .85;
  utterance.onend = () => {
    if (speaking === utterance) speaking = null;
  };
  utterance.onerror = () => {
    if (speaking !== utterance) return;
    speaking = null;
    status.textContent = '暂时无法朗读，可以直接读天气单。';
  };
  speaking = utterance;
  status.textContent = '';
  try {
    window.speechSynthesis.speak(utterance);
  } catch {
    utterance.onerror();
  }
}

function formatEnglish(sentence) {
  return sentence.split(/【([^】]+)】/g).map((part, index) => index % 2
    ? make('mark', '', part) : document.createTextNode(part));
}

function successMessage(order) {
  const conditions = Object.entries(order.targets).map(([key, level]) => {
    const instrument = instruments[key];
    return `${instrument.words[level]}（${instrument.steps[level]}）`;
  });
  return `盖章成功！${conditions.join(' ＋ ')}。`;
}

function refreshSeal() {
  select('stamp').hidden = draft.sealed;
  select('next').hidden = !draft.sealed;
  model.dataset.sealed = draft.sealed;
}

function render(focus = false) {
  stopVoice();
  const order = orderById.get(draft.id);
  const active = Object.keys(order.targets);
  const chapter = chapters[order.group];
  const text = mode === 'main' ? order.main : order.variant;
  select('ticketTitle').textContent = mode === 'main' ? order.title : '换一张天气单';
  select('ticketKind').textContent = mode === 'main' ? chapter.name : '换情境回练';
  select('ticketNumber').textContent = mode === 'main'
    ? `${order.index + 1} / ${chapter.orders.length}`
    : `${reviewIndex + 1} / ${reviewRound.length}`;
  select('english').replaceChildren(...formatEnglish(text));
  select('hintText').hidden = true;
  select('hint').setAttribute('aria-expanded', 'false');
  select('voiceStatus').textContent = '';
  select('metersRequired').textContent = `本单调节${active.map(key => instruments[key].name).join('、')}`;
  renderChapters();
  renderMeters(active);
  renderReadings();
  refreshModel();
  refreshSeal();
  if (draft.sealed) {
    feedback(successMessage(order), 'success');
  } else {
    feedback('先读天气单，再拨动仪表。');
  }
  save();
  if (focus) select('ticketTitle').focus();
}

function queueReview(id) {
  if (!saved.review.includes(id)) saved.review.push(id);
  if (mode === 'review') draft.usedHelp = true;
  save();
}

function toggleHint() {
  const box = select('hintText');
  const open = box.hidden;
  box.hidden = !open;
  select('hint').setAttribute('aria-expanded', String(open));
  if (!open) return;
  const order = orderById.get(draft.id);
  if (!draft.sealed) queueReview(order.id);
  box.replaceChildren(...Object.entries(order.targets).map(([key, level]) => {
    const instrument = instruments[key];
    return make('p', '', `${instrument.name} · ${instrument.words[level]}（${instrument.steps[level]}）${instrument.clues[level]}`);
  }));
}

function checkOrder() {
  if (draft.sealed) return;
  const order = orderById.get(draft.id);
  const active = Object.keys(order.targets);
  const untouched = active.filter(key => draft.settings[key] === undefined);
  if (untouched.length) {
    feedback(`请先调一下${untouched.map(key => instruments[key].name).join('、')}。也可以点仪表下的刻度。`, 'error');
    meterControls[untouched[0]].input.focus({preventScroll: true});
    return;
  }
  const wrong = active.filter(key => draft.settings[key] !== order.targets[key]);
  if (wrong.length) {
    queueReview(order.id);
    wrong.forEach(key => { meterControls[key].row.dataset.check = 'true'; });
    const details = wrong.map(key => {
      const instrument = instruments[key];
      return `${instrument.name}现在是「${instrument.steps[draft.settings[key]]}」，再对照英文。`;
    });
    feedback(details.join(' '), 'error');
    return;
  }
  draft.sealed = true;
  if (mode === 'main' && !saved.completed.includes(order.id)) saved.completed.push(order.id);
  if (mode === 'review' && !draft.usedHelp) saved.review = saved.review.filter(id => id !== order.id);
  active.forEach(syncMeter);
  refreshSeal();
  feedback(successMessage(order), 'success');
  renderChapters();
  save();
  select('next').focus({preventScroll: true});
}

function openChapter(group) {
  const options = orders.filter(order => order.group === group);
  const pending = options.find(order => !saved.completed.includes(order.id));
  const isReplaying = draft.replay && orderById.get(draft.id).index < options.length - 1;
  if (mode === 'main' && orderById.get(draft.id).group === group && (!draft.sealed || pending || isReplaying)) return;
  mode = 'main';
  if (orderById.get(saved.draft.id).group === group) {
    draft = saved.draft;
    if (!draft.sealed || pending) {
      render(true);
      return;
    }
  }
  startMain(pending ?? options[0], !pending);
}

function startMain(order, replay = false) {
  mode = 'main';
  draft = saved.draft = emptyDraft(order.id, replay);
  render(true);
}

function nextOrder() {
  if (!draft.sealed) return;
  const order = orderById.get(draft.id);
  if (mode === 'review') {
    reviewIndex += 1;
    if (reviewIndex < reviewRound.length) {
      draft = emptyDraft(reviewRound[reviewIndex]);
      render(true);
    } else {
      mode = 'main';
      draft = saved.draft;
      render(true);
      showSummary('本轮回练完成', saved.review.length
        ? `还有 ${saved.review.length} 张天气单待独立完成。下次可以从「回练」进入。`
        : '待回练的天气单都已独立完成。');
    }
    return;
  }
  const chapterOrders = orders.filter(candidate => candidate.group === order.group);
  const unsealed = draft.replay ? chapterOrders[order.index + 1]
    : chapterOrders.find(candidate => candidate.index > order.index && !saved.completed.includes(candidate.id))
      ?? chapterOrders.find(candidate => !saved.completed.includes(candidate.id));
  if (unsealed) {
    startMain(unsealed, draft.replay);
    return;
  }
  const nextChapter = orders.find(candidate => !saved.completed.includes(candidate.id));
  if (nextChapter) {
    showSummary('这站天气单已送齐', `${chapters[order.group].name}的 8 张天气单都盖好章了。`, '去下一站', () => startMain(nextChapter));
  } else {
    showSummary('海湾气象台开张了', '32 张天气单都盖好章了。可以从上方选择分站，或再练一练还没掌握的天气描述。',
      saved.review.length ? '换情境回练' : '', startReview);
  }
}

function startReview() {
  if (mode === 'review') return;
  if (!saved.review.length) {
    showSummary('暂时没有待回练题', '答错或使用词义提示的天气单会放进这里。');
    return;
  }
  mode = 'review';
  reviewRound = [...saved.review];
  reviewIndex = 0;
  draft = emptyDraft(reviewRound[0]);
  render(true);
}

function showSummary(title, message, label = '', action = null) {
  select('summaryTitle').textContent = title;
  select('summaryText').textContent = message;
  select('summaryAction').hidden = !label;
  select('summaryAction').textContent = label;
  summaryAction = action;
  select('summary').showModal();
}

select('hint').addEventListener('click', toggleHint);
select('read').addEventListener('click', readEnglish);
select('stamp').addEventListener('click', checkOrder);
select('next').addEventListener('click', nextOrder);
select('review').addEventListener('click', startReview);
select('summaryClose').addEventListener('click', () => select('summary').close());
select('summaryAction').addEventListener('click', () => {
  select('summary').close();
  summaryAction?.();
});
render();
