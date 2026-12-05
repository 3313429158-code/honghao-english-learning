const storageKey = 'dream-door-repair-92-v1';
const $ = id => document.getElementById(id);
const totalTasks = chapters.reduce((sum, chapter) => sum + chapter.orders.length, 0);
const machineKeys = ['lamp', 'curtain', 'bell'];

const chapterButtons = chapters.map((chapter, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'chapter';
  const name = document.createElement('span');
  name.textContent = chapter.name;
  const focus = document.createElement('small');
  focus.lang = 'en';
  focus.textContent = chapter.focus;
  button.append(name, focus);
  button.addEventListener('click', () => openChapter(index));
  $('chapters').append(button);
  return button;
});

const machineButtons = mechanisms.map((mechanism, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'machine';
  button.setAttribute('role', 'switch');
  const object = document.createElement('span');
  object.className = 'object ' + machineKeys[index];
  object.setAttribute('aria-hidden', 'true');
  const name = document.createElement('strong');
  name.lang = 'en';
  name.textContent = mechanism.word;
  const state = document.createElement('em');
  state.lang = 'en';
  const chinese = document.createElement('small');
  button.append(object, name, state, chinese);
  button.addEventListener('click', () => toggle(index));
  button.addEventListener('animationend', () => button.classList.remove('ring'));
  $('mechanisms').append(button);
  return { button, object, name, state, chinese };
});

function load() {
  const empty = { current: { chapter: 0, index: 0, review: false }, main: {}, reviews: {}, cleared: {} };
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved || !saved.current || !saved.main || !saved.reviews || !saved.cleared) return empty;
    const { chapter, index, review } = saved.current;
    if (!Number.isInteger(chapter) || !Number.isInteger(index) ||
        !chapters[chapter]?.orders[index] || typeof review !== 'boolean') return empty;
    return saved;
  } catch {
    return empty;
  }
}

let progress = load();
let hintOpen = false;
let narration = null;

function persist() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    // Continue the current session when browser storage is unavailable.
  }
}

function idFor(chapter, index) {
  return chapter + '-' + index;
}

function currentId() {
  return idFor(progress.current.chapter, progress.current.index);
}

function taskForCurrent() {
  const { chapter, index, review } = progress.current;
  const round = review ? progress.reviews[currentId()]?.round ?? 0 : 0;
  return makeTask(chapter, (index + round * 5) % chapters[chapter].orders.length, review);
}

function newEntry(chapter, index, round = 0) {
  const preset = (chapter * 19 + index * 13 + round * 7) % 8;
  const bits = [preset & 1, (preset >> 1) & 1, (preset >> 2) & 1];
  return { bits, usedHint: false, missed: false, done: false, wrong: [], round };
}

function activeEntry() {
  const id = currentId();
  const { chapter, index, review } = progress.current;
  const entries = review ? progress.reviews : progress.main;
  return entries[id] ??= newEntry(chapter, index);
}

function pending() {
  return Object.keys(progress.main).filter(id => {
    const entry = progress.main[id];
    return (entry.missed || entry.usedHint) && !progress.cleared[id];
  }).sort((left, right) => left.localeCompare(right, 'en', { numeric: true }));
}

function updateCounts() {
  const completed = Object.values(progress.main).filter(entry => entry.done).length;
  const remaining = pending().length;
  $('total-count').textContent = completed + ' / ' + totalTasks;
  $('review-count').textContent = remaining;
}

function mechanismSet() {
  return progress.current.chapter === 5 ? bridgeMechanisms : mechanisms;
}

function renderMachines(entry) {
  const set = mechanismSet();
  machineButtons.forEach(({ button, object, name, state, chinese }, index) => {
    const mechanism = set[index];
    object.className = 'object ' + (mechanism.symbol ? 'bridge-symbol' : machineKeys[index]);
    object.textContent = mechanism.symbol ?? '';
    name.textContent = mechanism.word;
    const bit = entry.bits[index];
    button.disabled = entry.done;
    button.setAttribute('aria-checked', Boolean(bit));
    button.setAttribute('aria-label', mechanism.word + ' ' + mechanism.chinese + '，' + mechanism.labels[bit] + ' ' + mechanism.states[bit]);
    button.classList.toggle('mismatch', entry.wrong.includes(index));
    state.textContent = mechanism.labels[bit];
    chinese.textContent = mechanism.chinese + ' · ' + mechanism.states[bit];
    $('scene').dataset[machineKeys[index]] = bit;
  });
  const sequence = $('sequence');
  sequence.hidden = !entry.sequence;
  if (entry.sequence) {
    $('sequence-steps').textContent = entry.sequence.map((i, position) =>
      (position + 1) + '　' + set[i].chinese + ' · ' + set[i].states[entry.bits[i]]).join(' → ') || '操作记录会显示在这里';
    $('reset-sequence').disabled = entry.done || !entry.sequence.length;
  }
}

function status(message, tone = '') {
  $('feedback').textContent = message;
  $('feedback').dataset.tone = tone;
}

function wrongStatus(entry) {
  if (!entry.wrong.length && entry.sequence) {
    status('三个状态都对了。再看 before、after 或 last，把操作顺序调对。', 'error');
    return;
  }
  const names = entry.wrong.map(index => mechanismSet()[index].chinese).join('、');
  status('再读一遍关于' + names + '的线索。可以重新调整。', 'error');
}

function showDone(entry, animate = false) {
  const { review, chapter, index } = progress.current;
  $('scene').dataset.repaired = 'true';
  $('scene').classList.toggle('celebrate', animate);
  $('door-status').textContent = '梦门已开启';
  $('check').hidden = true;
  $('next').hidden = false;
  const last = index === chapters[chapter].orders.length - 1;
  const others = pending().some(id => id !== currentId());
  const nextLabel = review ? (others ? '下一道回练' : '返回闯关')
    : !last ? '下一扇门' : chapter < chapters.length - 1 ? '去下一站' : '查看修理记录';
  $('next').firstChild.textContent = nextLabel + ' ';
  const assisted = entry.missed || entry.usedHint;
  if (review) {
    status(assisted ? '修好了！这道留在回练里，下次换条线索。' : '独立修好了！这道已从回练移出。', 'success');
  } else {
    const needsReview = assisted && !progress.cleared[currentId()];
    status(needsReview ? '梦门开了！这条线索已记入错题回练。' : '梦门开了！三个装置都调对了。', 'success');
  }
}

function render() {
  const { chapter, index, review } = progress.current;
  const place = chapters[chapter];
  const task = taskForCurrent();
  const entry = activeEntry();
  if (task.sequence && !entry.sequence) {
    entry.sequence = [];
    entry.bits = task.bits.map(bit => 1 - bit);
  }
  chapterButtons.forEach((button, key) => button.setAttribute('aria-current', String(!review && chapter === key)));
  const art = $('scene-art');
  const backdrop = 'assets/' + place.backdrop;
  if (art.getAttribute('src') !== backdrop) {
    art.src = backdrop;
    art.alt = place.imageAlt;
  }
  $('scene-en').textContent = place.english;
  $('scene-cn').textContent = place.name;
  $('task-title').textContent = review ? '换条线索再练' : '修理线索';
  $('task-count').textContent = review ? place.name + ' · 待巩固'
    : '第 ' + (index + 1) + ' / ' + place.orders.length + ' 扇门';
  $('clue').textContent = task.clue;
  $('scene').dataset.weather = task.weather ?? '';
  $('weather').hidden = !task.weather;
  $('weather').textContent = task.weather === 'rainy' ? 'Weather · Rainy' : 'Weather · Clear';
  $('chapter-guide').textContent = place.guide;
  $('speech-status').hidden = true;
  $('hint-text').textContent = (task.weather ? (task.weather === 'rainy' ? '站台在下雨。' : '站台是晴天。') : '') + task.hint;
  $('hint-text').hidden = !hintOpen;
  $('hint').textContent = hintOpen ? '收起提示' : '中文提示';
  $('hint').setAttribute('aria-expanded', String(hintOpen));
  $('scene').dataset.repaired = 'false';
  $('scene').classList.remove('celebrate');
  $('door-status').textContent = '梦门待修';
  $('check').hidden = false;
  $('next').hidden = true;
  renderMachines(entry);
  updateCounts();
  if (entry.done) showDone(entry);
  else if (entry.wrong.length) wrongStatus(entry);
  else status('三个装置调好后，试着开门。');
  persist();
}

function navigate(chapter, index, review = false) {
  stopSpeech();
  progress.current = { chapter, index, review };
  hintOpen = false;
  machineButtons.forEach(({ button }) => button.classList.remove('ring'));
  render();
}

function openChapter(chapter) {
  const orders = chapters[chapter].orders;
  const firstUnsolved = orders.findIndex((_, index) => !progress.main[idFor(chapter, index)]?.done);
  navigate(chapter, firstUnsolved === -1 ? orders.length - 1 : firstUnsolved);
}

function toggle(index) {
  const entry = activeEntry();
  if (entry.done) return;
  entry.bits[index] = 1 - entry.bits[index];
  if (entry.sequence) {
    entry.sequence = entry.sequence.filter(item => item !== index);
    if (entry.bits[index] === taskForCurrent().bits[index]) entry.sequence.push(index);
  }
  entry.wrong = entry.wrong.filter(value => value !== index);
  renderMachines(entry);
  if (!entry.sequence && index === 2 && entry.bits[index]) machineButtons[index].button.classList.add('ring');
  if (entry.wrong.length) wrongStatus(entry);
  else status('调好了吗？可以试开梦门。');
  persist();
}

function check() {
  const entry = activeEntry();
  if (entry.done) return;
  const task = taskForCurrent();
  entry.wrong = task.bits.flatMap((bit, index) => bit === entry.bits[index] ? [] : [index]);
  const outOfOrder = task.sequence?.some((index, step) => entry.sequence[step] !== index);
  if (entry.wrong.length || outOfOrder) {
    entry.missed = true;
    wrongStatus(entry);
  } else {
    entry.done = true;
    if (progress.current.review && !entry.missed && !entry.usedHint) progress.cleared[currentId()] = true;
    showDone(entry, true);
    $('next').focus({ preventScroll: true });
  }
  renderMachines(entry);
  updateCounts();
  persist();
}

function reviewFrom(id) {
  const [chapter, index] = id.split('-').map(Number);
  const previous = progress.reviews[id];
  if (previous?.done && !progress.cleared[id]) {
    progress.reviews[id] = newEntry(chapter, index, previous.round + 1);
  }
  navigate(chapter, index, true);
}

function beginReview() {
  const id = pending()[0];
  if (id) {
    if ($('records').open) $('records').close();
    reviewFrom(id);
  } else if (!$('records').open) {
    status('目前没有待回练的线索。');
  }
}

function next() {
  const entry = activeEntry();
  if (!entry.done) return;
  const { chapter, index, review } = progress.current;
  if (review) {
    const id = pending().find(value => value !== currentId());
    if (id) reviewFrom(id);
    else openChapter(chapter);
  } else if (index + 1 < chapters[chapter].orders.length) {
    navigate(chapter, index + 1);
  } else if (chapter + 1 < chapters.length) {
    openChapter(chapter + 1);
  } else {
    openRecords();
    return;
  }
  $('task-title').focus({ preventScroll: true });
}

function openRecords() {
  const completed = Object.values(progress.main).filter(entry => entry.done);
  const independent = completed.filter(entry => !entry.missed && !entry.usedHint).length;
  const remaining = pending().length;
  $('record-intro').textContent = '已修 ' + completed.length + ' 扇梦门。首轮独立修好 ' + independent + ' 扇，待回练 ' + remaining + ' 道。';
  $('record-list').replaceChildren(...chapters.map((chapter, index) => {
    const row = document.createElement('div');
    row.className = 'record-row';
    const name = document.createElement('span');
    name.textContent = chapter.name;
    const count = document.createElement('strong');
    const done = chapter.orders.filter((_, key) => progress.main[idFor(index, key)]?.done).length;
    count.textContent = done + ' / ' + chapter.orders.length;
    row.append(name, count);
    return row;
  }));
  $('dialog-review').disabled = !remaining;
  $('records').showModal();
}

function stopSpeech() {
  if (narration) {
    narration = null;
    window.speechSynthesis.cancel();
  }
}

function speak(rate) {
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return speechUnavailable();
  stopSpeech();
  $('speech-status').hidden = true;
  const voice = window.speechSynthesis.getVoices().find(item => item.lang.toLowerCase() === 'en-us');
  const utterance = new SpeechSynthesisUtterance(taskForCurrent().clue);
  utterance.lang = 'en-US';
  utterance.rate = rate;
  if (voice) utterance.voice = voice;
  narration = utterance;
  utterance.onend = () => {
    if (narration === utterance) narration = null;
  };
  utterance.onerror = () => {
    if (narration === utterance) {
      narration = null;
      speechUnavailable();
    }
  };
  window.speechSynthesis.speak(utterance);
}

function speechUnavailable() {
  $('speech-status').textContent = '这台设备暂时无法朗读。可以继续读屏幕上的英文线索。';
  $('speech-status').hidden = false;
}

$('task-title').tabIndex = -1;
$('reset-sequence').addEventListener('click', () => {
  const entry = activeEntry();
  if (entry.done || !entry.sequence) return;
  entry.sequence = [];
  entry.bits = taskForCurrent().bits.map(bit => 1 - bit);
  entry.wrong = [];
  renderMachines(entry);
  status('机关已复位。重新读一遍操作顺序。');
  persist();
});
$('check').addEventListener('click', check);
$('next').addEventListener('click', next);
$('shelf-button').addEventListener('click', openRecords);
$('review-button').addEventListener('click', beginReview);
$('dialog-review').addEventListener('click', beginReview);
$('read').addEventListener('click', () => speak(0.94));
$('slow').addEventListener('click', () => speak(0.73));
$('hint').addEventListener('click', () => {
  const entry = activeEntry();
  hintOpen = !hintOpen;
  if (hintOpen && !entry.done) entry.usedHint = true;
  $('hint').textContent = hintOpen ? '收起提示' : '中文提示';
  $('hint').setAttribute('aria-expanded', String(hintOpen));
  $('hint-text').hidden = !hintOpen;
  updateCounts();
  persist();
});
window.addEventListener('storage', event => {
  if (event.key !== storageKey) return;
  stopSpeech();
  progress = load();
  hintOpen = false;
  render();
});
render();
