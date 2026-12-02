import {jobs, passes, shops, sizes, specs} from './jobs.js';
import {createTrack} from './track.js';

const el = id => document.getElementById(id);
const key = 'tabletop-test-drive-v1';
const handles = {length: el('lengthHandle'), width: el('widthHandle')};
const switches = [...document.querySelectorAll('.segment button')];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const sampleCars = [[1,0], [1,1], [0,0], [0,1], [1,1], [1,0], [0,1], [0,0]];
const newDraft = (id, replay = false) => ({
  id, config: defaultCar(jobs[id]), done: false, replay
});
let progress = readProgress();
let draft = progress.draft;
let options = [];
let mode = 'main';
let reviewJobs = [];
let reviewCursor = 0;
let reviewHelp = false;
let test = null;
let running = false;
let animation = 0;
let drag = null;
let speech = null;
let dialogAction = null;

function defaultCar(job) {
  const [length, width] = job.group === 3 ? sampleCars[job.index] : [0, 1];
  return {length, width};
}

const track = createTrack(el('drawing'), handles, () => {
  const dimensions = {
    length: sizes.length[draft.config.length],
    width: sizes.width[draft.config.width]
  };
  if (drag) dimensions[drag.axis] = drag.live;
  return {dimensions, test};
});

function readProgress() {
  const stored = {done: [], review: [], draft: newDraft(0)};
  try {
    const data = JSON.parse(localStorage.getItem(key));
    if (!data) return stored;
    const knownIds = values => Array.isArray(values)
      ? [...new Set(values.filter(id => Number.isInteger(id) && Boolean(jobs[id])))] : [];
    stored.done = knownIds(data.done);
    stored.review = knownIds(data.review);
    if (!Number.isInteger(data.draft?.id) || !jobs[data.draft.id]) return stored;
    const old = data.draft;
    const recent = newDraft(old.id, old.replay === true);
    recent.config.length = old.config?.length === 1 ? 1 : 0;
    recent.config.width = old.config?.width === 0 ? 0 : 1;
    recent.done = old.done === true && stored.done.includes(old.id)
      && jobs[old.id].checks.every(check => passes(check, recent.config));
    stored.draft = recent;
  } catch { /* An unsupported storage environment can still play. */ }
  return stored;
}

function save() {
  try { localStorage.setItem(key, JSON.stringify(progress)); } catch { /* Keep the current session usable. */ }
  el('count').textContent = `${progress.done.length} / ${jobs.length}`;
  el('reviewCount').textContent = progress.review.length;
  const current = jobs[draft.id];
  options.forEach((button, group) => {
    button.lastElementChild.textContent = `${progress.done.filter(id => jobs[id].group === group).length} / 8 已验收`;
    if (mode === 'main' && current.group === group) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  });
}

function feedback(message, kind = '') {
  const node = el('feedback');
  node.textContent = message;
  node.dataset.kind = kind;
}

function showControls() {
  const editable = !running && !draft.done;
  for (const button of switches) {
    const {axis, value} = button.dataset;
    button.setAttribute('aria-pressed', String(draft.config[axis] === Number(value)));
    button.disabled = !editable;
  }
  for (const handle of Object.values(handles)) handle.hidden = !editable || Boolean(test);
  el('run').hidden = draft.done;
  el('run').disabled = running;
  el('back').hidden = !running && (!test || draft.done);
  el('back').textContent = running ? '停下试车' : '回装配台';
  el('next').hidden = !draft.done;
  el('matLabel').textContent = test
    ? `${specs[test.check].name}${test.t === 1 ? (test.success ? ' · 通过' : ' · 需返工') : ''}`
    : '装配台';
  track.paint();
}

function stopRun() {
  if (animation) cancelAnimationFrame(animation);
  animation = 0;
  running = false;
  test = null;
  drag = null;
}

function changeSize(axis, value) {
  if (running || draft.done) return;
  if (test) stopRun();
  draft.config[axis] = value;
  showControls();
  const length = draft.config.length ? '长' : '短';
  const width = draft.config.width ? '宽' : '窄';
  feedback(`车身现在是${length}、${width}。调好后可以发车试验。`);
  if (mode === 'main') save();
}

function bindHandle(axis, handle) {
  const coordinate = axis === 'length' ? 'clientX' : 'clientY';
  const values = sizes[axis];
  handle.addEventListener('pointerdown', event => {
    if (test || running || draft.done || drag || !event.isPrimary || event.button !== 0) return;
    const start = values[draft.config[axis]];
    drag = {axis, start, origin: event[coordinate], pointer: event.pointerId, live: start};
    handle.setPointerCapture(event.pointerId);
  });
  handle.addEventListener('pointermove', event => {
    if (drag?.pointer !== event.pointerId || drag.axis !== axis) return;
    const shift = (event[coordinate] - drag.origin) * 2 / track.assemblyUnit();
    drag.live = Math.max(values[0], Math.min(values[1], drag.start + shift));
    track.paint();
  });
  handle.addEventListener('pointerup', event => {
    if (drag?.pointer !== event.pointerId || drag.axis !== axis) return;
    const threshold = (values[0] + values[1]) / 2;
    const offset = event[coordinate] - drag.origin;
    const projected = drag.start + offset * 2 / track.assemblyUnit();
    const size = Math.abs(offset) < 5 ? 1 - draft.config[axis] : Number(projected >= threshold);
    drag = null;
    changeSize(axis, size);
  });
  const cancel = () => {
    if (drag?.axis === axis) {
      drag = null;
      track.paint();
    }
  };
  handle.addEventListener('pointercancel', cancel);
  handle.addEventListener('lostpointercapture', cancel);
  handle.addEventListener('click', event => {
    if (event.detail === 0) changeSize(axis, 1 - draft.config[axis]);
  });
  handle.addEventListener('keydown', event => {
    const increase = axis === 'length' ? 'ArrowRight' : 'ArrowDown';
    const decrease = axis === 'length' ? 'ArrowLeft' : 'ArrowUp';
    if (event.key !== increase && event.key !== decrease) return;
    event.preventDefault();
    changeSize(axis, Number(event.key === increase));
  });
}

function queueReview() {
  if (!progress.review.includes(draft.id)) progress.review.push(draft.id);
  if (mode === 'review') reviewHelp = true;
  save();
}

function stopSpeech() {
  if (!speech) return;
  speech = null;
  window.speechSynthesis?.cancel();
}

function readEnglish() {
  const status = el('speechStatus');
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
    status.textContent = '此浏览器暂时无法朗读，可以直接看试车单。';
    return;
  }
  stopSpeech();
  status.textContent = '';
  const say = new SpeechSynthesisUtterance(el('prompt').textContent);
  say.lang = 'en-US';
  say.rate = .84;
  say.onend = () => { if (speech === say) speech = null; };
  say.onerror = () => {
    if (speech !== say) return;
    speech = null;
    status.textContent = '设备暂时无法朗读，可以直接看试车单。';
  };
  speech = say;
  try { window.speechSynthesis.speak(say); } catch { say.onerror(); }
}

function toggleHint() {
  const clue = el('clue');
  const show = clue.hidden;
  clue.hidden = !show;
  el('hint').setAttribute('aria-expanded', String(show));
  if (!show) return;
  if (!draft.done) queueReview();
  clue.textContent = jobs[draft.id].checks.map(check => specs[check].clue).join(' ');
}

function dispatch() {
  if (running || draft.done) return;
  if (drag) drag = null;
  running = true;
  const {checks} = jobs[draft.id];
  runCheck(checks, 0);
}

function runCheck(checks, index) {
  const check = checks[index];
  const success = passes(check, draft.config);
  test = {check, t: 0, success};
  const started = performance.now();
  const moveTime = reduced.matches ? 0 : 1050;
  const dwell = reduced.matches ? 0 : 250;
  showControls();
  feedback(`第 ${index + 1} 项 · ${specs[check].name}`);
  const tick = now => {
    const elapsed = now - started;
    test.t = moveTime ? Math.min(1, elapsed / moveTime) : 1;
    track.paint();
    if (elapsed < moveTime + dwell) {
      animation = requestAnimationFrame(tick);
      return;
    }
    animation = 0;
    if (!success) {
      running = false;
      showControls();
      queueReview();
      feedback(specs[check].note, 'error');
    } else if (index + 1 < checks.length) {
      runCheck(checks, index + 1);
    } else {
      finish(checks);
    }
  };
  animation = requestAnimationFrame(tick);
}

function finish(checks) {
  running = false;
  draft.done = true;
  if (mode === 'main' && !progress.done.includes(draft.id)) progress.done.push(draft.id);
  if (mode === 'review' && !reviewHelp) progress.review = progress.review.filter(id => id !== draft.id);
  showControls();
  save();
  feedback(`${checks.map(check => specs[check].name).join('、')}全部通过。试车单已验收！`, 'success');
  el('next').focus({preventScroll: true});
}

function loadJob(focus = true) {
  stopRun();
  stopSpeech();
  reviewHelp = false;
  const job = jobs[draft.id];
  if (draft.done) test = {check: job.checks.at(-1), success: true, t: 1};
  el('title').textContent = mode === 'review' ? '回练试车单' : job.title;
  el('jobNo').textContent = mode === 'review' ? `${reviewCursor + 1} / ${reviewJobs.length}` : `${job.index + 1} / 8`;
  el('prompt').textContent = mode === 'review' ? job.variant : job.main;
  el('clue').hidden = true;
  el('hint').setAttribute('aria-expanded', 'false');
  el('speechStatus').textContent = '';
  showControls();
  save();
  const instruction = job.group === 3 ? '手上有一辆样车。照着新试车单看一看，哪些尺寸需要改？'
    : '拖黄把手改车身，或直接点下方长短、宽窄按钮。';
  feedback(draft.done ? '这一张试车单已经验收。' : instruction, draft.done ? 'success' : '');
  if (focus) el('title').focus();
}

function enterJob(job, replay = false) {
  mode = 'main';
  draft = progress.draft = newDraft(job.id, replay);
  loadJob();
}

function openShop(group) {
  const list = jobs.filter(job => job.group === group);
  const pending = list.find(job => !progress.done.includes(job.id));
  const current = jobs[progress.draft.id];
  if (current.group === group &&
      (!progress.draft.done || pending || (progress.draft.replay && current.index < list.length - 1))) {
    if (mode === 'review') {
      mode = 'main';
      draft = progress.draft;
      loadJob();
    }
    return;
  }
  enterJob(pending ?? list[0], !pending);
}

function startReview() {
  if (mode === 'review') return;
  if (!progress.review.length) {
    showDialog('暂时没有待回练的试车单', '试车失败或用过线索的订单，会换一段英文放进这里。');
    return;
  }
  mode = 'review';
  reviewJobs = [...progress.review];
  reviewCursor = 0;
  draft = newDraft(reviewJobs[reviewCursor]);
  loadJob();
}

function advance() {
  if (!draft.done) return;
  if (mode === 'review') {
    reviewCursor += 1;
    if (reviewCursor < reviewJobs.length) {
      draft = newDraft(reviewJobs[reviewCursor]);
      loadJob();
    } else {
      draft = progress.draft;
      mode = 'main';
      loadJob();
      showDialog('本轮回练已结束', progress.review.length
        ? `还有 ${progress.review.length} 张订单待独立完成。` : '待回练的试车单都已独立验收。');
    }
    return;
  }
  const current = jobs[draft.id];
  const group = jobs.filter(job => job.group === current.group);
  const next = draft.replay ? group[current.index + 1]
    : group.find(job => job.index > current.index && !progress.done.includes(job.id))
      ?? group.find(job => !progress.done.includes(job.id));
  if (next) {
    enterJob(next, draft.replay);
    return;
  }
  const pending = jobs.find(job => !progress.done.includes(job.id));
  if (pending) {
    showDialog('这一工位验收完了', '这个工位的 8 张试车单都已通过。', '去下一工位', () => enterJob(pending));
  } else {
    showDialog('试车厂全部验收', '32 张试车单都已验收。还想试车，可以点上面的工位重新开始。',
      progress.review.length ? '换情境回练' : '', startReview);
  }
}

function showDialog(title, summary, label = '', action = null) {
  el('dialogTitle').textContent = title;
  el('dialogText').textContent = summary;
  el('continue').textContent = label;
  el('continue').hidden = !label;
  dialogAction = action;
  el('dialog').showModal();
}

options = shops.map((shop, group) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'shop';
  button.dataset.shop = group;
  button.append(shop.name, document.createElement('span'));
  button.addEventListener('click', () => openShop(group));
  el('shops').append(button);
  return button;
});
for (const [axis, handle] of Object.entries(handles)) bindHandle(axis, handle);
for (const button of switches) button.addEventListener('click', () => changeSize(button.dataset.axis, Number(button.dataset.value)));
el('run').addEventListener('click', dispatch);
el('back').addEventListener('click', () => {
  stopRun();
  showControls();
  feedback('已回到装配台，可以继续改车。');
});
el('hint').addEventListener('click', toggleHint);
el('say').addEventListener('click', readEnglish);
el('review').addEventListener('click', startReview);
el('next').addEventListener('click', advance);
el('dismiss').addEventListener('click', () => el('dialog').close());
el('continue').addEventListener('click', () => {
  el('dialog').close();
  dialogAction?.();
});
loadJob(false);
