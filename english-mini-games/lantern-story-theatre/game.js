"use strict";

const storageKey = 'lantern-story-theatre-91-v1';
const $ = id => document.getElementById(id);
const total = acts.reduce((sum, act) => sum + act.main.length, 0);
const chapters = ['Ⅰ', 'Ⅱ', 'Ⅲ', 'Ⅳ', 'Ⅴ'];
const groups = ['feeling', 'move', 'second'];
const activeGroups = row => row[4] ? groups : groups.slice(0, 2);
let secondCue;
const mobile = window.matchMedia('(max-width: 690px)');

function restore() {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey));
    if (data && data.position && data.main && data.reviews && data.cleared &&
        acts[data.position.act]?.main[data.position.index]) return data;
  } catch {
    // Use a fresh session if storage is blocked or unavailable.
  }
  return { position: { act: 0, index: 0, review: false }, main: {}, reviews: {}, cleared: {} };
}

let game = restore();
let hintOpen = false;
let narration;

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(game));
  } catch {
    // The game still works within the current tab.
  }
}

function keyFor(act, index) {
  return act + '-' + index;
}

function currentKey() {
  return keyFor(game.position.act, game.position.index);
}

function newAnswer(round = 0) {
  return { feeling: '', move: '', usedHint: false, wrong: [], mistakes: [], done: false, round };
}

function currentAnswer() {
  const entries = game.position.review ? game.reviews : game.main;
  return entries[currentKey()] ??= newAnswer();
}

const reviewPool = acts.flatMap((act, index) => act.review.map(row => ({ row, act: index })));

function currentQuestion() {
  const { act, index, review } = game.position;
  const row = acts[act].main[index];
  if (!review) return { row, act };
  if (row[4]) return { row: finaleRow((index + (game.reviews[currentKey()]?.round ?? 0) * 5) % finaleScenes.length, 1), act };
  const original = game.main[currentKey()];
  const moveOnly = original?.mistakes.length === 1 && original.mistakes[0] === 'move';
  const related = reviewPool.filter(example => !example.row[4] && (moveOnly ? example.row[1] === row[1] : example.row[0] === row[0]));
  const variants = related.some(example => example.act === act)
    ? [...related.filter(example => example.act === act), ...related.filter(example => example.act !== act)]
    : related;
  return variants[(game.reviews[currentKey()]?.round ?? 0) % variants.length];
}

function pending() {
  return Object.keys(game.main).filter(key => {
    const answer = game.main[key];
    return (answer.mistakes.length || answer.usedHint) && !game.cleared[key];
  }).sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
}

function counts() {
  $('progress').textContent = Object.values(game.main).filter(answer => answer.done).length + ' / ' + total;
  $('pending').textContent = pending().length;
}

function hash(str) {
  let value = 2166136261;
  for (const char of str) value = Math.imul(value ^ char.charCodeAt(0), 16777619);
  return value >>> 0;
}

function optionsFor(keys, answer, seed) {
  const distractors = keys.filter(value => value !== answer);
  const ordered = distractors.sort((a, b) => hash(seed + a) - hash(seed + b));
  const options = ordered.slice(0, 3);
  options.splice(hash(seed + 'position') % 4, 0, answer);
  return options;
}

const nav = acts.map((act, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'act';
  const number = document.createElement('span');
  number.textContent = chapters[index];
  number.setAttribute('aria-hidden', 'true');
  button.append(number, act.title);
  button.addEventListener('click', () => openAct(index));
  $('acts').append(button);
  return button;
});

function buildOptions(row) {
  const lists = [
    optionsFor(Object.keys(feelings), row[0], row[2] + 'feeling'),
    optionsFor(Object.keys(moves), row[1], row[2] + 'move'),
    row[4] ? optionsFor(Object.keys(moves), row[4], row[2] + 'second') : [],
  ];
  $('second-group').hidden = !row[4];
  $('move-legend').textContent = row[4] ? '第一个动作' : '他接下来做什么？';
  for (const [index, group] of groups.entries()) {
    const buttons = lists[index].map(value => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'option';
      button.lang = 'en';
      button.dataset.value = value;
      button.textContent = group === 'feeling' ? value : moves[value].word;
      button.addEventListener('click', () => select(group, value));
      return button;
    });
    $(group + '-choices').replaceChildren(...buttons);
  }
}

function renderChoices(answer) {
  for (const group of groups) {
    for (const button of $(group + '-choices').children) {
      const selected = answer[group] === button.dataset.value;
      button.setAttribute('aria-pressed', String(selected));
      button.classList.toggle('bad', selected && answer.wrong.includes(group));
      button.classList.toggle('good', selected && answer.done);
      button.disabled = answer.done;
    }
  }
  $('check').disabled = !activeGroups(currentQuestion().row).every(group => answer[group]);
  $('actor').dataset.face = answer.feeling || 'idle';
  if (!answer.done) $('stage-status').textContent = answer.feeling ? '米洛在排练' : '米洛待上场';
}

function feedback(value, tone = '') {
  $('feedback').dataset.tone = tone;
  $('feedback').textContent = value;
}

function showPrompt(answer) {
  const messages = {
    feeling: '再找一找描述米洛心情的线索。',
    move: currentQuestion().row[4] ? '再看哪个动作先做。' : '再读一遍他最后做了什么。',
    second: '再核对第二个动作。',
  };
  if (answer.wrong.length) feedback(answer.wrong.map(group => messages[group]).join(''), 'wrong');
  else feedback($('check').disabled ? '各选一项，再让米洛演出来。' : '都选好了，让米洛试演吧。');
}

function playMove(move) {
  const actor = $('actor');
  delete actor.dataset.move;
  void actor.offsetWidth;
  actor.dataset.move = move;
}

function playPerformance(answer) {
  clearTimeout(secondCue);
  playMove(answer.move);
  if (!answer.second) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    playMove(answer.second);
    return;
  }
  secondCue = setTimeout(() => playMove(answer.second), 1200);
}

function showSuccess(answer) {
  const { act, index, review } = game.position;
  const otherReviews = pending().some(key => key !== currentKey());
  const label = review ? (otherReviews ? '下一道回练' : '返回剧目')
    : index < acts[act].main.length - 1 ? '下一场'
      : act < acts.length - 1 ? '去下一幕' : '查看演出记录';
  $('next').firstChild.textContent = label + ' ';
  $('stage-next').textContent = label + ' →';
  $('stage').dataset.done = 'yes';
  $('stage-status').textContent = answer.second
    ? moves[answer.move].word + ' → ' + moves[answer.second].word : '演出成功';
  $('replay').hidden = false;
  $('stage-next').hidden = false;
  $('next').hidden = false;
  $('check').hidden = true;
  const explanation = '米洛' + feelings[answer.feeling].replace(/的$/, '') + '，接着' + moves[answer.move].meaning +
    (answer.second ? '，再' + moves[answer.second].meaning : '') + '。';
  const reviewText = answer.mistakes.length || answer.usedHint ? '这题留在回练里。' : '独立答对，已移出回练。';
  feedback(explanation + (review ? reviewText : ''), 'success');
}

function render() {
  clearTimeout(secondCue);
  const question = currentQuestion();
  const answer = currentAnswer();
  const [,, story, explanation] = question.row;
  const scene = acts[question.act];
  const { index, review } = game.position;
  nav.forEach((button, index) => button.setAttribute('aria-current', String(question.act === index)));
  $('stage').dataset.act = question.act;
  $('stage').dataset.done = '';
  const backdrop = 'assets/' + scene.asset + '.webp';
  if ($('backdrop').getAttribute('src') !== backdrop) $('backdrop').src = backdrop;
  $('backdrop').alt = scene.imageAlt;
  $('act-english').textContent = scene.english;
  $('act-title').textContent = scene.title;
  $('script-title').textContent = review ? '换个故事再练' : '英文剧本';
  $('question-count').textContent = review ? '错题回练' : (index + 1) + ' / ' + scene.main.length + ' 场';
  $('story').textContent = story;
  $('hint-text').textContent = explanation;
  $('hint-text').hidden = !hintOpen;
  $('hint').textContent = hintOpen ? '收起提示' : '读题提示';
  $('hint').setAttribute('aria-expanded', String(hintOpen));
  $('speech-status').hidden = true;
  $('replay').hidden = true;
  $('stage-next').hidden = true;
  $('next').hidden = true;
  $('check').hidden = false;
  delete $('actor').dataset.move;
  buildOptions(question.row);
  renderChoices(answer);
  if (answer.done) showSuccess(answer);
  else showPrompt(answer);
  counts();
  save();
}

function select(group, value) {
  const answer = currentAnswer();
  if (answer.done) return;
  answer[group] = value;
  answer.wrong = answer.wrong.filter(item => item !== group);
  renderChoices(answer);
  showPrompt(answer);
  save();
}

function check() {
  const answer = currentAnswer();
  const { row } = currentQuestion();
  const fields = activeGroups(row);
  if (answer.done || !fields.every(group => answer[group])) return;
  const expected = { feeling: row[0], move: row[1], second: row[4] };
  answer.wrong = fields.filter(group => answer[group] !== expected[group]);
  if (answer.wrong.length) {
    answer.mistakes = [...new Set([...answer.mistakes, ...answer.wrong])];
    showPrompt(answer);
  } else {
    answer.done = true;
    if (game.position.review && !answer.usedHint && !answer.mistakes.length) game.cleared[currentKey()] = true;
    showSuccess(answer);
    if (mobile.matches) {
      $('stage').scrollIntoView({ block: 'start' });
      $('stage-next').focus({ preventScroll: true });
    } else {
      $('next').focus({ preventScroll: true });
    }
    playPerformance(answer);
  }
  renderChoices(answer);
  counts();
  save();
}

function navigate(act, index, review = false) {
  stopSpeech();
  hintOpen = false;
  game.position = { act, index, review };
  render();
}

function openAct(act) {
  const questions = acts[act].main;
  const firstOpen = questions.findIndex((_, index) => !game.main[keyFor(act, index)]?.done);
  navigate(act, firstOpen < 0 ? questions.length - 1 : firstOpen);
}

function reviewAt(key) {
  const [act, index] = key.split('-').map(Number);
  const previous = game.reviews[key];
  if (previous?.done && !game.cleared[key]) game.reviews[key] = newAnswer(previous.round + 1);
  navigate(act, index, true);
}

function beginReview() {
  const key = pending()[0];
  if (!key) return feedback('现在没有待回练的故事。');
  if ($('records').open) $('records').close();
  reviewAt(key);
  $('script-title').focus({ preventScroll: !mobile.matches });
}

function next() {
  const { act, index, review } = game.position;
  if (!currentAnswer().done) return;
  if (review) {
    const other = pending().find(id => id !== currentKey());
    if (other) reviewAt(other);
    else openAct(act);
  } else if (index < acts[act].main.length - 1) {
    navigate(act, index + 1);
  } else if (act < acts.length - 1) {
    openAct(act + 1);
  } else {
    openRecords();
    return;
  }
  $('script-title').focus({ preventScroll: !mobile.matches });
}

function openRecords() {
  const done = Object.values(game.main).filter(answer => answer.done);
  const solo = done.filter(answer => !answer.mistakes.length && !answer.usedHint).length;
  const remaining = pending().length;
  $('record-summary').textContent = '已完成 ' + done.length + ' 场，独立答对 ' + solo + ' 场，待回练 ' + remaining + ' 场。';
  $('record-acts').replaceChildren(...acts.map((act, index) => {
    const row = document.createElement('div');
    row.className = 'record-row';
    const name = document.createElement('span');
    name.textContent = act.title;
    const result = document.createElement('strong');
    result.textContent = act.main.filter((_, n) => game.main[keyFor(index, n)]?.done).length + ' / ' + act.main.length;
    row.append(name, result);
    return row;
  }));
  $('review-dialog').disabled = !remaining;
  $('records').showModal();
}

function stopSpeech() {
  if (narration) {
    narration = undefined;
    window.speechSynthesis.cancel();
  }
}

function speechUnavailable() {
  $('speech-status').textContent = '这台设备暂时无法朗读，可以继续看英文剧本。';
  $('speech-status').hidden = false;
}

function read(rate) {
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return speechUnavailable();
  stopSpeech();
  $('speech-status').hidden = true;
  const voice = window.speechSynthesis.getVoices().find(item => item.lang.toLowerCase() === 'en-us');
  const line = new SpeechSynthesisUtterance(currentQuestion().row[2]);
  line.lang = 'en-US';
  line.rate = rate;
  if (voice) line.voice = voice;
  narration = line;
  line.onend = () => { if (narration === line) narration = undefined; };
  line.onerror = () => {
    if (narration === line) {
      narration = undefined;
      speechUnavailable();
    }
  };
  window.speechSynthesis.speak(line);
}

$('hint').addEventListener('click', () => {
  const answer = currentAnswer();
  hintOpen = !hintOpen;
  if (hintOpen && !answer.done) answer.usedHint = true;
  $('hint-text').hidden = !hintOpen;
  $('hint').textContent = hintOpen ? '收起提示' : '读题提示';
  $('hint').setAttribute('aria-expanded', String(hintOpen));
  counts();
  save();
});
$('check').addEventListener('click', check);
$('next').addEventListener('click', next);
$('stage-next').addEventListener('click', next);
$('replay').addEventListener('click', () => playPerformance(currentAnswer()));
$('review-button').addEventListener('click', beginReview);
$('review-dialog').addEventListener('click', beginReview);
$('records-button').addEventListener('click', openRecords);
$('read').addEventListener('click', () => read(.94));
$('slow').addEventListener('click', () => read(.74));
window.addEventListener('storage', event => {
  if (event.key !== storageKey) return;
  stopSpeech();
  game = restore();
  hintOpen = false;
  render();
});
render();
