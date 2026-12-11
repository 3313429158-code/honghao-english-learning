'use strict';

const rewards = window.HongrenRewards;
const byId = (id) => document.getElementById(id);
const make = (tag, name, text) => {
  const element = document.createElement(tag);
  if (name) element.className = name;
  if (text !== undefined) element.textContent = text;
  return element;
};
const add = (parent, ...children) => parent.append(...children);
function button(label, handler, variant = 'secondary') {
  const control = make('button', variant, label);
  control.type = 'button';
  control.addEventListener('click', handler);
  return control;
}

const lessonKey = 'hongren.unit6-city.draft.v1';
const totalMinutes = cityLesson.reduce((total, station) => total + station.minutes, 0);
const questionCount = cityLesson.reduce((total, station) => total + station.questions.length + (station.guide?.length ?? 0), 0);
let local = { writing: {}, clock: { remaining: totalMinutes * 60_000, endsAt: 0 } };
let position = 0;
let activeQuestions = [];
let timerMessage = false;

function storageWarning(message) {
  byId('storage-warning').hidden = false;
  byId('storage-warning').textContent = message;
}
try {
  const saved = JSON.parse(localStorage.getItem(lessonKey) ?? 'null');
  if (saved) local = saved;
} catch {
  storageWarning('浏览器无法读取练习草稿。可以继续答题，刷新后草稿可能丢失。');
}
function saveLocal() {
  try {
    localStorage.setItem(lessonKey, JSON.stringify(local));
  } catch {
    storageWarning('浏览器无法保存练习草稿。请把导游词抄下来。');
  }
}
function getProgress() {
  try {
    const { points, unit6CityScores } = rewards.get();
    return { points, solved: unit6CityScores ?? {} };
  } catch {
    storageWarning('积分无法读取。请允许此网站使用浏览器存储，再重新打开此页。');
    return { points: '—', solved: {} };
  }
}
function syncProgress() {
  const { points, solved } = getProgress();
  const done = Object.keys(solved).length;
  byId('wallet').textContent = points === '—' ? points : points + ' 积分';
  byId('progress').value = done;
  byId('progress').max = questionCount;
  byId('progress-label').textContent = '已答对 ' + done + ' / ' + questionCount;
  byId('earned').textContent = '本课 +' + done * 2 + ' 积分';
  for (const node of byId('route').children) {
    const station = cityLesson[Number(node.dataset.index)];
    const all = [...station.questions, ...(station.guide ?? [])];
    const count = all.filter((item) => solved[item.id]).length;
    node.querySelector('.route-count').textContent = count + '/' + all.length;
    node.classList.toggle('complete', count === all.length);
  }
  activeQuestions.forEach((refresh) => refresh(solved));
}

function feedbackLine() {
  const line = make('p', 'feedback');
  line.setAttribute('role', 'status');
  return line;
}
function showFeedback(line, type, text) {
  line.className = 'feedback ' + type;
  line.textContent = text;
}
async function award(id, ok, hint, line, setBusy) {
  if (!ok) {
    showFeedback(line, 'try', '再试一次。' + hint);
    return;
  }
  setBusy(true);
  try {
    const credited = await rewards.awardUnit6CityQuestion(id);
    if (credited !== 2 && !getProgress().solved[id]) throw new Error('Unit 6 reward was unavailable');
    syncProgress();
  } catch {
    showFeedback(line, 'try', '答案正确。积分暂时存不下来，请重试。');
  } finally {
    setBusy(false);
  }
}

function questionCard(question, index) {
  const card = make('article', 'question');
  const title = make('h3', '', (index + 1) + '. ' + (question.icon ? question.icon + ' ' : '') + question.ask);
  title.id = 'question-' + question.id;
  card.setAttribute('aria-labelledby', title.id);
  add(card, title);
  if (question.quote) {
    const quote = make('blockquote', 'english', question.quote);
    quote.lang = 'en';
    add(card, quote);
  }
  const line = feedbackLine();
  const interactive = make('div', 'answer');
  add(card, interactive, line);
  let busy = false;
  let solved = false;
  const refresh = (records) => {
    solved = Boolean(records[question.id]);
    card.classList.toggle('solved', solved);
    if (solved) showFeedback(line, 'good', '✓ 答对了 · 已记 2 积分。' + question.note);
    for (const control of interactive.querySelectorAll('button,input')) control.disabled = solved || busy;
  };
  activeQuestions.push(refresh);
  const submit = (ok) => {
    if (busy || solved) return;
    return award(question.id, ok, question.hint, line, (value) => {
      busy = value;
      refresh(getProgress().solved);
    });
  };
  if (question.type === 'order') {
    const sequence = [];
    const selected = make('div', 'sequence');
    selected.setAttribute('aria-live', 'polite');
    const tiles = make('div', 'tokens');
    const draw = () => {
      selected.textContent = sequence.length ? sequence.map((i) => question.tokens[i]).join('  ') : '按顺序点击下方词块';
      for (const tile of tiles.children) {
        const used = sequence.includes(Number(tile.dataset.tile));
        tile.setAttribute('aria-pressed', String(used));
      }
    };
    question.tokens.forEach((token, i) => {
      const tile = button(token, () => {
        const previous = sequence.indexOf(i);
        if (previous === -1) sequence.push(i);
        else sequence.splice(previous, 1);
        draw();
      }, 'tile');
      tile.dataset.tile = i;
      add(tiles, tile);
    });
    const reset = button('清空顺序', () => {
      sequence.length = 0;
      draw();
      line.textContent = '';
    });
    const check = button('核对顺序', () => {
      if (sequence.length !== question.correct.length) {
        showFeedback(line, 'try', '把所有词块放进去再核对。');
        return;
      }
      submit(sequence.every((value, i) => value === question.correct[i]));
    }, 'primary');
    const actions = make('div', 'row');
    add(actions, reset, check);
    add(interactive, selected, tiles, actions);
    draw();
  } else if (question.type === 'text') {
    const form = make('form', 'row');
    const input = make('input', 'short-answer');
    input.lang = 'en';
    input.setAttribute('aria-labelledby', title.id);
    input.placeholder = '输入英文';
    input.autocomplete = 'off';
    input.spellcheck = false;
    input.maxLength = 50;
    input.required = true;
    const check = make('button', 'primary', '核对拼写');
    check.type = 'submit';
    add(form, input, check);
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      submit(question.accepted.includes(input.value.trim().toLowerCase()));
    });
    add(interactive, form);
  } else {
    const list = make('div', 'choices');
    question.choices.forEach((choice, i) => {
      const option = button(choice, async () => {
        for (const sibling of list.children) sibling.classList.remove('hit', 'miss');
        const ok = i === question.correct;
        option.classList.add(ok ? 'hit' : 'miss');
        await submit(ok);
      }, 'choice');
      add(list, option);
    });
    add(interactive, list);
    activeQuestions.push((records) => {
      if (records[question.id]) list.children[question.correct].classList.add('hit');
    });
  }
  return card;
}

function renderReading(lines) {
  const panel = make('section', 'reading');
  const title = make('h3', '', '北京课文要点 · 阅读练习用简写');
  add(panel, title);
  const columns = make('div', 'reading-columns');
  for (const [heading, paragraph] of lines) {
    const column = make('section', 'reading-column');
    column.lang = 'en';
    add(column, make('h4', '', heading), make('p', '', paragraph));
    add(columns, column);
  }
  add(panel, columns);
  return panel;
}
function renderAudio(scripts) {
  const section = make('section', 'audio-panel');
  for (const script of scripts) {
    const block = make('div', 'audio-card');
    const heading = make('h3', '', script.title);
    const audio = make('audio');
    audio.controls = true;
    audio.preload = 'metadata';
    audio.src = script.file;
    audio.setAttribute('aria-label', script.title);
    audio.addEventListener('play', () => {
      for (const other of section.querySelectorAll('audio')) {
        if (other !== audio) other.pause();
      }
    });
    const transcript = make('details');
    const scriptText = make('p', '', script.text);
    scriptText.lang = 'en';
    add(transcript, make('summary', '', '核对原稿（听完再看）'), scriptText);
    add(block, heading, audio, transcript);
    add(section, block);
  }
  return section;
}
function renderTimeline(timeline) {
  const strip = make('details', 'timeline');
  const milestones = make('ol');
  for (const [year, event] of timeline) {
    const item = make('li');
    add(item, make('b', '', year), make('p', '', event));
    add(milestones, item);
  }
  add(strip, make('summary', '', '打开课文时间线提示'), milestones);
  return strip;
}
function renderGuide(fields) {
  const panel = make('section', 'guide');
  add(panel, make('h3', '', '我的深圳导游词'),
    make('p', '', '先说一遍，再把三句话写下来。老师听完或看完后，按每句的要求确认。'));
  for (const field of fields) {
    const row = make('article', 'guide-field');
    const label = make('label', '', field.title);
    const input = make('textarea');
    input.id = 'writing-' + field.id;
    input.lang = 'en';
    input.rows = 2;
    input.maxLength = 250;
    input.placeholder = field.cue;
    input.value = local.writing[field.id] ?? '';
    label.htmlFor = input.id;
    input.addEventListener('input', () => {
      local.writing[field.id] = input.value;
      saveLocal();
    });
    const line = feedbackLine();
    const confirm = button('老师确认这句', async () => {
      if (!input.value.trim()) {
        showFeedback(line, 'try', '请先写下宏仁说的完整句。');
        input.focus();
        return;
      }
      await award(field.id, true, '', line, (value) => {
        confirm.disabled = value || Boolean(getProgress().solved[field.id]);
      });
    });
    activeQuestions.push((records) => {
      confirm.disabled = Boolean(records[field.id]);
      if (records[field.id]) showFeedback(line, 'good', '✓ 老师已确认 · 已记 2 积分。');
    });
    add(row, label, input, make('p', 'criteria', field.check), confirm, line);
    add(panel, row);
  }
  return panel;
}

function openStation(index, focus = false) {
  const { id, title, pages, goal, minutes, questions, reading, scripts, timeline, guide } = cityLesson[index];
  position = index;
  if (location.hash.slice(1) !== id) history.replaceState(null, '', '#' + id);
  activeQuestions = [];
  byId('station-title').textContent = title;
  byId('station-source').textContent = pages;
  byId('station-goal').textContent = goal;
  byId('station-time').textContent = minutes + ' 分钟';
  const body = byId('station-body');
  body.replaceChildren();
  if (reading) add(body, renderReading(reading));
  if (scripts) add(body, renderAudio(scripts));
  if (timeline) add(body, renderTimeline(timeline));
  const stack = make('div', 'question-stack');
  questions.forEach((question, i) => add(stack, questionCard(question, i)));
  add(body, stack);
  if (guide) add(body, renderGuide(guide));
  for (const node of byId('route').children) {
    if (Number(node.dataset.index) === index) node.setAttribute('aria-current', 'step');
    else node.removeAttribute('aria-current');
  }
  byId('previous').hidden = index === 0;
  byId('next').textContent = index === cityLesson.length - 1 ? '查看课堂总结' : '下一站';
  syncProgress();
  if (focus) byId('station-title').focus();
}

function showSummary() {
  activeQuestions = [];
  const { solved } = getProgress();
  const done = Object.keys(solved).length;
  byId('station-source').textContent = '课后检查';
  byId('station-title').textContent = '城市探险总结';
  byId('station-goal').textContent = '完成 ' + done + '/' + questionCount + ' 项 · 已记 ' + done * 2 + ' 灵兽园积分';
  byId('station-time').textContent = 'Unit 6';
  const panel = make('section', 'summary-panel');
  add(panel, make('p', '', '先抽查两个词组的意思，再合上课本，试着换一个地点或活动说一句。'));
  const links = make('div', 'row');
  const garden = make('a', 'primary', '去灵兽园喂灵兽');
  garden.href = '../spirit-garden/';
  add(links, garden, button('回到第一站', () => openStation(0, true)));
  add(panel, links);
  byId('station-body').replaceChildren(panel);
  byId('next').hidden = true;
  byId('previous').textContent = '回到小导游';
  byId('station-title').focus();
}

for (const [index, station] of cityLesson.entries()) {
  const link = button('', () => openStation(index, true), 'route-stop');
  link.dataset.index = index;
  const icon = make('span', 'stop-icon', station.icon);
  icon.setAttribute('aria-hidden', 'true');
  add(link, icon, make('span', 'stop-name', station.title), make('span', 'route-count'));
  add(byId('route'), link);
}
const resetNav = () => {
  byId('next').hidden = false;
  byId('previous').textContent = '上一站';
};
byId('previous').addEventListener('click', () => {
  const summary = byId('next').hidden;
  resetNav();
  openStation(summary ? cityLesson.length - 1 : Math.max(0, position - 1), true);
});
byId('next').addEventListener('click', () => {
  if (position + 1 < cityLesson.length) openStation(position + 1, true);
  else showSummary();
});
byId('route').addEventListener('click', resetNav);
window.addEventListener(rewards.event, syncProgress);
window.addEventListener('pageshow', syncProgress);

function showClock() {
  const { remaining, endsAt } = local.clock;
  const seconds = Math.max(0, Math.ceil((endsAt ? endsAt - Date.now() : remaining) / 1000));
  byId('clock').textContent = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  if (seconds === 0 && !timerMessage) {
    timerMessage = true;
    byId('clock-toggle').textContent = '重新计时';
  }
}
byId('clock-toggle').addEventListener('click', () => {
  const timer = local.clock;
  if (timer.endsAt > Date.now()) {
    timer.remaining = timer.endsAt - Date.now();
    timer.endsAt = 0;
    byId('clock-toggle').textContent = '继续计时';
  } else {
    if (timer.endsAt || timer.remaining <= 0) timer.remaining = totalMinutes * 60_000;
    timer.endsAt = Date.now() + timer.remaining;
    timerMessage = false;
    byId('clock-toggle').textContent = '暂停计时';
  }
  saveLocal();
  showClock();
});
if (local.clock.endsAt > Date.now()) byId('clock-toggle').textContent = '暂停计时';
else if (!local.clock.endsAt && local.clock.remaining < totalMinutes * 60_000) byId('clock-toggle').textContent = '继续计时';
setInterval(showClock, 300);
showClock();
const initial = cityLesson.findIndex((station) => '#' + station.id === location.hash);
openStation(Math.max(0, initial));
