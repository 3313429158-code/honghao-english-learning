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

const availableStations = cityLesson.filter((station) => station.id === 'grammar');
const lessonKey = 'hongren.unit6-city.draft.v1';
const totalMinutes = cityLesson.reduce((total, station) => total + station.minutes, 0);
const requiredQuestions = (station) => [
  ...(station.classwork ?? station.questions.map((question) => question.id)),
  ...(station.guide?.map((field) => field.id) ?? [])
];
const questionIdsFor = (station) => [
  ...station.questions.map((question) => question.id),
  ...(station.guide?.map((field) => field.id) ?? [])
];
const classworkIds = availableStations.flatMap(requiredQuestions);
const unitQuestionIds = availableStations.flatMap(questionIdsFor);
const questionCount = unitQuestionIds.length;
const grammarMinutes = unit6GrammarLesson.reduce((total, phase) => total + phase.minutes, 0);
let local = { writing: {}, clock: { remaining: totalMinutes * 60_000, endsAt: 0 } };
let position = 0;
let activeQuestions = [];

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
  const station = availableStations[position];
  const required = station.grammar ? requiredQuestions(station) : classworkIds;
  const visible = station.grammar ? questionIdsFor(station) : unitQuestionIds;
  const done = visible.filter((id) => solved[id]).length;
  const completedInClass = required.filter((id) => solved[id]).length;
  byId('wallet').textContent = points === '—' ? points : points + ' 积分';
  byId('progress').value = completedInClass;
  byId('progress').max = required.length;
  byId('progress-label').textContent = (station.grammar ? '语法独立练习 ' : '课堂必练 ') + completedInClass + ' / ' + required.length;
  byId('earned').textContent = (station.grammar ? '本专题 +' : '本课 +') + done * 2 + ' 积分';
  for (const node of byId('route').children) {
    const station = availableStations[Number(node.dataset.index)];
    const all = requiredQuestions(station);
    const count = all.filter((id) => solved[id]).length;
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
  if (!ok && !availableStations[position].grammar) {
    showFeedback(line, 'try', '再试一次。' + hint);
    return;
  }
  setBusy(true);
  try {
    if (ok) {
      const credited = await rewards.awardUnit6CityQuestion(id);
      if (credited !== 2 && !getProgress().solved[id]) throw new Error('Unit 6 reward was unavailable');
    } else {
      const deducted = await rewards.deductUnit6GrammarPoint(id);
      if (deducted === false) throw new Error('Unit 6 grammar deduction was unavailable');
      showFeedback(line, 'try', (deducted ? '答错了，扣 1 积分。' : '答错了，积分已是 0。') + hint);
    }
    syncProgress();
  } catch {
    showFeedback(line, 'try', ok ? '答案正确。积分暂时存不下来，请重试。' : '再试一次。' + hint);
  } finally {
    setBusy(false);
  }
}

const writtenQuestionFields = {
  text: { placeholder: '输入英文', check: '核对拼写', limit: 50 },
  blank: { placeholder: '输入空格里的词', check: '核对填空', limit: 60 },
  correction: { placeholder: '输入改正后的整句话', check: '核对改错', limit: 180 },
  sentence: { placeholder: '输入完整句子', check: '核对句子', limit: 180 }
};

function normalizeWrittenAnswer(value, type) {
  const answer = value.trim().toLowerCase().replace(/\s+/g, ' ');
  return type === 'correction' || type === 'sentence' ? answer.replace(/[.。]$/, '') : answer;
}

function wordCorrection(question, line, submit, isSolved) {
  const exercise = make('div', 'word-correction');
  const words = make('blockquote', 'english word-correction-words');
  words.lang = 'en';
  const form = make('form', 'row word-correction-form');
  form.hidden = true;
  const input = make('input', 'short-answer');
  input.lang = 'en';
  input.autocomplete = 'off';
  input.spellcheck = false;
  input.maxLength = 35;
  input.placeholder = '只填改好的词';
  input.required = true;
  const check = make('button', 'primary', '检查');
  check.type = 'submit';
  add(form, input, check);
  add(exercise, words, form);

  const tiles = [];
  let selected = null;
  let submittedReplacement;
  let incorrectWordTile;
  for (const part of question.quote.matchAll(/([A-Za-z]+(?:['’][A-Za-z]+)*)([^A-Za-z\s]*)/g)) {
    const [, word, punctuation] = part;
    const tile = button(word + punctuation, () => {
      if (selected !== word.toLowerCase()) input.value = '';
      selected = word.toLowerCase();
      input.setAttribute('aria-label', '把 ' + word + ' 改成什么？');
      for (const other of tiles) other.setAttribute('aria-pressed', String(other === tile));
      line.textContent = '';
      form.hidden = false;
      input.focus();
    }, 'word-correction-tile');
    tile.setAttribute('aria-pressed', 'false');
    if (word.toLowerCase() === question.wrongWord) incorrectWordTile = { tile, word, punctuation };
    tiles.push(tile);
    add(words, tile);
  }
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const replacement = normalizeWrittenAnswer(input.value, 'wordCorrection');
    if (!replacement) {
      showFeedback(line, 'try', '先填一个词再检查。');
      return;
    }
    const correct = selected === question.wrongWord && question.accepted.includes(replacement);
    if (correct) submittedReplacement = replacement;
    return submit(correct);
  });
  activeQuestions.push((records) => {
    if (!isSolved(records)) return;
    form.hidden = true;
    const { tile, word, punctuation } = incorrectWordTile;
    const replacement = submittedReplacement ?? question.accepted[0];
    tile.textContent = (word[0] === word[0].toUpperCase()
      ? replacement[0].toUpperCase() + replacement.slice(1) : replacement) + punctuation;
    for (const other of tiles) other.setAttribute('aria-pressed', 'false');
    tile.classList.add('corrected');
  });
  return exercise;
}

function questionCard(question, index, { review = false, reviewResult, onAttempt } = {}) {
  const card = make('article', 'question');
  const title = make('h3', '', (index + 1) + '. ' + (question.icon ? question.icon + ' ' : '') + question.ask);
  title.id = 'question-' + question.id;
  card.setAttribute('aria-labelledby', title.id);
  if (question.topic) add(card, make('p', 'source-note practice-topic', question.topic));
  add(card, title);
  if (question.quote && question.type !== 'wordCorrection') {
    const quote = make('blockquote', 'english', question.quote);
    quote.lang = 'en';
    add(card, quote);
  }
  const line = feedbackLine();
  const interactive = make('div', 'answer');
  add(card, interactive, line);
  const followup = question.followup ? make('p', 'grammar-followup', question.followup) : null;
  if (followup) add(card, followup);
  let busy = false;
  let solved = false;
  let reviewed = reviewResult === 'clean' || reviewResult === 'corrected';
  let earnedBeforeReview = reviewed;
  const isSolved = (records) => review ? reviewed : Boolean(records[question.id]);
  const refresh = (records) => {
    solved = isSolved(records);
    card.classList.toggle('solved', solved);
    if (followup) followup.hidden = !solved;
    if (solved) {
      const result = earnedBeforeReview ? '✓ 这次答对了。' : '✓ 答对了 · 已记 2 积分。';
      showFeedback(line, 'good', result + question.note);
    }
    for (const control of interactive.querySelectorAll('button,input')) control.disabled = solved || busy;
  };
  activeQuestions.push(refresh);
  const submit = async (ok, feedback = line) => {
    if (busy || solved) return;
    if (!ok) onAttempt?.(false);
    earnedBeforeReview = review && Boolean(getProgress().solved[question.id]);
    if (!ok || !earnedBeforeReview) {
      await award(question.id, ok, question.hint, feedback, (value) => {
        busy = value;
        refresh(getProgress().solved);
      });
    }
    if (ok && getProgress().solved[question.id]) {
      reviewed = true;
      onAttempt?.(true);
      if (review) syncProgress();
    }
  };
  if (question.audio) {
    const audio = make('audio', 'dictation-audio');
    audio.controls = true;
    audio.preload = 'metadata';
    audio.src = question.audio;
    audio.setAttribute('aria-label', '听写词录音');
    add(interactive, audio);
  }
  if (question.type === 'evidence') {
    add(interactive, button('在课本原文里圈句', () => openEvidence(question, submit)));
  } else if (question.type === 'order') {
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
      return submit(sequence.every((value, i) => value === question.correct[i]));
    }, 'primary');
    const actions = make('div', 'row');
    add(actions, reset, check);
    add(interactive, selected, tiles, actions);
    draw();
  } else if (question.type === 'wordCorrection') {
    add(interactive, wordCorrection(question, line, submit, isSolved));
  } else if (Object.hasOwn(writtenQuestionFields, question.type)) {
    const { placeholder, check: checkLabel, limit } = writtenQuestionFields[question.type];
    const form = make('form', question.type === 'correction' || question.type === 'sentence' ? 'row correction-form' : 'row');
    const input = make('input', 'short-answer');
    input.lang = 'en';
    input.setAttribute('aria-labelledby', title.id);
    input.placeholder = placeholder;
    input.autocomplete = 'off';
    input.spellcheck = false;
    input.maxLength = limit;
    input.required = true;
    const check = make('button', 'primary', checkLabel);
    check.type = 'submit';
    add(form, input, check);
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const answer = normalizeWrittenAnswer(input.value, question.type);
      if (!answer) {
        showFeedback(line, 'try', '先填答案再检查。');
        return;
      }
      return submit(question.accepted.includes(answer));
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
      if (isSolved(records)) list.children[question.correct].classList.add('hit');
    });
  }
  return card;
}

function expandable(title, className, ...content) {
  const detail = make('details', className);
  add(detail, make('summary', '', title), ...content);
  return detail;
}

function renderGrammarCard(card) {
  const body = make('div', 'study-content');
  if (card.icon) {
    const icon = make('div', 'study-icon', card.icon);
    icon.setAttribute('aria-hidden', 'true');
    add(body, icon);
  }
  const heading = make('h3', 'study-title', card.title);
  heading.tabIndex = -1;
  add(body, heading);
  if (card.line) {
    const line = make('p', card.lang ? 'study-line study-english' : 'study-line', card.line);
    if (card.lang) line.lang = card.lang;
    add(body, line);
  }
  if (card.examples) {
    const group = make('div', 'study-examples');
    for (const [label, start, word, end] of card.examples) {
      const item = make('div', 'study-example');
      const sentence = make('p', 'study-english');
      sentence.lang = 'en';
      if (start) add(sentence, start + ' ');
      add(sentence, make('mark', '', word), end.startsWith('.') ? end : ' ' + end);
      add(item, make('span', 'study-example-label', label), sentence);
      add(group, item);
    }
    add(body, group);
  }
  if (card.choices) {
    const choices = make('div', 'study-choices');
    const status = feedbackLine();
    card.choices.forEach((word, index) => {
      const choice = button(word, () => {
        const correct = index === card.correct;
        for (const option of choices.children) {
          option.classList.remove('hit', 'miss');
          option.setAttribute('aria-pressed', String(option === choice));
        }
        choice.classList.add(correct ? 'hit' : 'miss');
        showFeedback(status, correct ? 'good' : 'try', correct ? card.success : '再试一次。' + card.tip);
      }, 'choice');
      choice.lang = 'en';
      choice.setAttribute('aria-pressed', 'false');
      add(choices, choice);
    });
    add(body, choices, status);
  } else {
    const help = make('div', 'study-help');
    if (card.tip) add(help, expandable('小提示', 'study-disclosure', make('p', '', card.tip)));
    if (card.answer) {
      const answer = make('p', 'study-english', card.answer);
      answer.lang = 'en';
      add(help, expandable('核对答案', 'study-disclosure', answer));
    }
    if (help.children.length) add(body, help);
  }
  return body;
}

function renderGrammar(station) {
  const panel = make('div', 'grammar-lesson');
  const nav = make('nav', 'study-nav');
  nav.setAttribute('aria-label', '课程环节');
  const counter = make('span', 'study-counter');
  const progress = make('progress', 'study-progress');
  const status = make('div', 'study-status');
  add(status, progress, counter);
  const content = make('section', 'grammar-phase');
  const controls = make('div', 'grammar-controls');
  const previous = button('返回', () => showCard(current - 1, true));
  const next = button('继续', () => {
    if (canContinueReview()) showPractice();
    else showCard(current + 1, true);
  }, 'primary');

  const practicePhase = unit6GrammarLesson.findIndex((phase) => phase.practice);
  const groups = unit6GrammarPracticeSets;
  const questions = new Map(station.questions.map((question) => [question.id, question]));
  const mistakes = local.grammarMistakes ??= {};
  const reviewRounds = local.grammarReviewRounds ??= {};
  const retryGroup = 'mistakes';
  const classGroup = groups[0];
  let groupId = groups.some((group) => group.id === local.grammarSet) || local.grammarSet === retryGroup
    ? local.grammarSet : classGroup.id;
  let practiceCards = [];
  let screens = [];
  let current = 0;
  const pendingCategories = () => unit6GrammarReview.filter((category) =>
    category.sources.some((id) => mistakes['g' + id]));
  const answered = (result) => result === 'clean' || result === 'corrected';
  const finishedPair = (round) => Object.values(round.answers).filter(answered).length === 2;
  const canContinueReview = () => {
    const round = screens[current]?.round;
    return round && finishedPair(round) && screens[current + 1]?.phaseIndex !== practicePhase
      && pendingCategories().length > 0;
  };

  const groupPicker = make('select');
  const pickerLabel = make('label', 'study-select');
  add(pickerLabel, make('span', '', '题组'), groupPicker);
  const practiceToolbar = make('div', 'study-toolbar');
  add(practiceToolbar, pickerLabel, make('small', 'study-scoring', '答错 −1 · 首次答对 +2'));
  for (const group of groups) {
    const option = make('option', '', group.title + ' · ' + group.questions.length + ' 题');
    option.value = group.id;
    add(groupPicker, option);
  }
  const reviewOption = make('option', '', '错题重练');
  reviewOption.value = retryGroup;
  add(groupPicker, reviewOption);
  const showMistakeCount = () => {
    reviewOption.textContent = '错题重练 · ' + pendingCategories().length + ' 类';
  };
  showMistakeCount();

  function makeReviewCards() {
    return pendingCategories().flatMap((category) => {
      let round = reviewRounds[category.id] ??= { pair: 0, answers: {} };
      if (finishedPair(round)) {
        round = reviewRounds[category.id] = { pair: 1 - round.pair, answers: {} };
      }
      const pairStart = round.pair * 2;
      return category.variants.slice(pairStart, pairStart + 2)
        .map((question) => ({ id: question.id, question, category, round }));
    });
  }

  function buildScreens() {
    const group = groups.find((entry) => entry.id === groupId);
    practiceCards = group ? group.questions.map((id) => ({ id: 'g' + id })) : makeReviewCards();
    screens = unit6GrammarLesson.flatMap((phase, phaseIndex) => {
      if (!phase.practice) return phase.cards.map((card, index) => ({ phaseIndex, card, index }));
      if (!practiceCards.length) return [{ phaseIndex, index: 0 }];
      return practiceCards.map((card, index) => ({ ...card, phaseIndex, index }));
    });
  }

  function firstPendingReview() {
    return Math.max(0, practiceCards.findIndex(({ id, round }) => !answered(round.answers[id])));
  }

  function showPractice() {
    buildScreens();
    const first = screens.findIndex((screen) => screen.phaseIndex === practicePhase);
    const solved = getProgress().solved;
    const pending = groupId === retryGroup ? firstPendingReview() : practiceCards.findIndex(({ id }) => !solved[id]);
    showCard(first + Math.max(0, pending), true);
  }
  groupPicker.addEventListener('change', () => {
    groupId = groupPicker.value;
    showPractice();
  });

  function renderPracticeCard(screen) {
    const { id, index, question, category, round } = screen;
    const body = make('div', 'study-content study-practice');
    if (!category) {
      add(body, questionCard(questions.get(id), index, {
        onAttempt(correct) {
          if (correct) return;
          mistakes[id] = true;
          showMistakeCount();
          saveLocal();
        }
      }));
      return body;
    }

    const result = make('p', 'study-result review-result');
    result.setAttribute('role', 'status');
    const showReviewResult = () => {
      if (!finishedPair(round)) return;
      const passed = Object.values(round.answers).every((answer) => answer === 'clean');
      result.textContent = passed ? '这类两题都一次答对了。' : '这类还需巩固，下轮会换两道题。';
    };
    const onAttempt = (correct) => {
      round.answers[id] = correct ? (round.answers[id] === 'wrong' ? 'corrected' : 'clean') : 'wrong';
      if (finishedPair(round) && Object.values(round.answers).every((answer) => answer === 'clean')) {
        for (const source of category.sources) delete mistakes['g' + source];
        reviewRounds[category.id] = { pair: 1 - round.pair, answers: {} };
      }
      showReviewResult();
      showMistakeCount();
      if (screens[current] === screen && canContinueReview()) next.textContent = '再练一轮';
      saveLocal();
    };
    add(body, questionCard({ ...question, topic: '变式练习 · ' + category.title }, index, {
      review: true,
      reviewResult: round.answers[id],
      onAttempt
    }), result);
    showReviewResult();
    return body;
  }

  function showCard(index, focus = false) {
    if (index < 0 || index > screens.length) return;
    current = index;
    activeQuestions = [];
    const screen = screens[index];
    const inPractice = screen?.phaseIndex === practicePhase;
    practiceToolbar.hidden = !inPractice;
    groupPicker.value = groupId;
    if (screen?.id) {
      content.replaceChildren(renderPracticeCard(screen));
    } else if (inPractice) {
      content.replaceChildren(renderGrammarCard({ icon: '✓', title: '暂时没有错题', line: '换一组继续练吧。' }));
    } else if (screen) {
      content.replaceChildren(renderGrammarCard(screen.card));
    } else {
      const card = renderGrammarCard({ icon: '🎉', title: '语法专练完成', line: '可以回到练习，继续做混合题或重练错题。' });
      const result = make('p', 'study-result');
      add(card, result);
      activeQuestions.push((solved) => {
        const classCorrect = classGroup.questions.filter((id) => solved['g' + id]).length;
        const allCorrect = station.questions.filter(({ id }) => solved[id]).length;
        result.textContent = '课堂练习 ' + classCorrect + ' / ' + classGroup.questions.length
          + ' · 全部题组 ' + allCorrect + ' / ' + questions.size;
      });
      content.replaceChildren(card);
    }
    for (const [phaseId, step] of Array.from(nav.children).entries()) {
      if (phaseId === (screen?.phaseIndex ?? unit6GrammarLesson.length - 1)) step.setAttribute('aria-current', 'step');
      else step.removeAttribute('aria-current');
    }
    const currentCount = inPractice ? (screen.id ? screen.index + 1 : 0) : Math.min(index + 1, screens.length);
    const totalCount = inPractice ? practiceCards.length : screens.length;
    progress.max = Math.max(1, totalCount);
    progress.value = currentCount;
    progress.setAttribute('aria-label', inPractice ? '题组进度' : '语法课学习进度');
    counter.textContent = currentCount + ' / ' + totalCount;
    previous.hidden = index === 0;
    next.hidden = !screen;
    next.textContent = inPractice
      ? (screens[index + 1]?.phaseIndex === practicePhase ? '下一题' : canContinueReview() ? '再练一轮' : '去口答')
      : (index === screens.length - 1 ? '完成' : '继续');
    if (focus) {
      local.grammarSet = groupId;
      local.grammarPhase = screen?.phaseIndex ?? unit6GrammarLesson.length - 1;
      local.grammarCard = screen?.index ?? screens[screens.length - 1].index;
      saveLocal();
      syncProgress();
      const heading = content.querySelector('h3');
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
      panel.scrollIntoView({ block: 'nearest' });
    }
  }

  for (const [index, phase] of unit6GrammarLesson.entries()) {
    add(nav, button(phase.title, () => {
      if (phase.practice) showPractice();
      else showCard(screens.findIndex((screen) => screen.phaseIndex === index), true);
    }, 'study-tab'));
  }
  add(controls, previous, next);
  add(panel, nav, practiceToolbar, status, content, controls);
  buildScreens();
  let savedIndex = local.grammarCard ?? 0;
  if (local.grammarPhase === practicePhase && groupId === retryGroup) savedIndex = firstPendingReview();
  if (local.grammarPhase === practicePhase && !local.grammarSet) {
    savedIndex = Math.max(0, practiceCards.findIndex(({ id }) => id === station.classwork[savedIndex]));
  }
  const initial = screens.findIndex((screen) => screen.phaseIndex === (local.grammarPhase ?? 0) && screen.index === savedIndex);
  showCard(Math.max(0, initial));
  return panel;
}

function renderVocabulary() {
  const panel = make('section', 'vocabulary learning-panel');
  add(panel, make('h3', '', '先学词汇和拼读'),
    make('p', '', '课上先读两组拆词，其余词卡可按需展开。每张都有用法、例句、易错点和一题口头检查。'));
  const chains = make('ul', 'word-chains');
  add(chains, make('li', '', '建筑 building → 历史建筑 historic building / 现代建筑 modern building'),
    make('li', '', '一滴 drop → 一滴水 a drop of water → 看起来像一滴水 looks like a drop of water'));
  add(panel, chains);
  for (const group of unit6Vocabulary) {
    const cards = make('div', 'lexicon-cards');
    add(cards, make('p', 'source-note', group.page));
    for (const [term, meaning, usage, example, translation, pitfall, prompt, answerText] of group.entries) {
      const exampleLine = make('p', 'item-example', example);
      exampleLine.lang = 'en';
      const item = make('div', 'lexicon-copy');
      add(item, make('p', '', usage), exampleLine, make('p', 'translation', translation),
        make('p', 'pitfall', '留意：' + pitfall),
        expandable('口头检查｜' + prompt, 'lexicon-check', make('p', '', answerText)));
      add(cards, expandable(term + ' · ' + meaning, 'lexicon-card', item));
    }
    add(panel, expandable(group.title + '（' + group.entries.length + ' 项）', 'lexicon-group', cards));
  }
  const phonics = make('section', 'phonics');
  add(phonics, make('h4', '', 'ear 拼读'),
    make('p', '', '先读起始音 y、n、h，再把它和 ear 连在一起。课本示范词是 year，near 和 hear 用来对照。'));
  const player = make('audio');
  player.preload = 'none';
  const soundStatus = make('p', 'source-note');
  soundStatus.setAttribute('role', 'status');
  const controls = make('div', 'row');
  for (const [word, chunks, meaning] of [
    ['year', 'y + ear', '年'], ['near', 'n + ear', '在附近'], ['hear', 'h + ear', '听见']
  ]) {
    const play = button('▶ ' + word + '　' + chunks + '　' + meaning, async () => {
      player.src = 'sound-' + word + '.mp3';
      try {
        await player.play();
        soundStatus.textContent = '正在播放 ' + word + '。跟读一遍，再盖住单词拼出来。';
      } catch {
        soundStatus.textContent = '录音没能播放，可以请老师读一遍再跟读。';
      }
    });
    add(controls, play);
  }
  add(phonics, controls, soundStatus, player, make('p', 'source-note',
    '这三个词的 ear 听起来相近。遇到 bear、heart 这类词，再按单词本身的读音来拼。'));
  add(panel, phonics);
  return panel;
}

function renderBreakdown() {
  const panel = make('section', 'learning-panel breakdown');
  add(panel, make('h3', '', '课文拆句讲解'));
  const models = [
    ['主系表 · p.64', 'Beijing is a mix of old and new.', 'Beijing 是主语，is 是系动词，a mix of old and new 是表语。先问“在说谁？”，再问“它是什么样？”'],
    ['主谓宾＋时间 · p.64', 'People built it thousands of years ago.', 'People 是主语，built 是谓语，it 是宾语，指长城。先保留 People built it，再加回“几千年前”。'],
    ['主系表 · p.65', "It looks like a big bird's nest!", 'It 指国家体育场，looks 是系动词，like a big bird’s nest 这一块说明“像什么”。先找到 It 指谁，再拆 big、bird’s、nest。'],
    ['主谓宾＋时间、地点 · p.65', 'After walking around the city, you can enjoy a meal at a restaurant.', '先读 you can enjoy a meal。you 是主语，can enjoy 是谓语，a meal 是宾语。逗号前说“什么时候”，at a restaurant 说明“在哪里”。']
  ];
  for (const [label, sentence, description] of models) {
    const english = make('p', 'item-example', sentence);
    english.lang = 'en';
    add(panel, expandable(label, 'breakdown-card', english, make('p', '', description)));
  }
  return panel;
}

function renderReading(onPick) {
  const article = make('article', 'reading passage');
  const title = make('h3', '', beijingReading.title);
  title.lang = 'en';
  add(article, title, make('p', 'source-note', '课本原文 · 第 64–65 页'));
  for (const page of beijingReading.pages) {
    const block = make('section', 'reading-page');
    add(block, make('div', 'page-tag', 'p.' + page.page));
    for (const section of page.sections) {
      if (section.title) {
        const heading = make('h4', 'passage-subtitle', section.title);
        heading.lang = 'en';
        add(block, heading);
      }
      for (const group of section.groups) {
        const paragraph = make('p', 'english passage-paragraph');
        paragraph.lang = 'en';
        for (const [id, text] of group) {
          if (paragraph.childNodes.length) paragraph.append(' ');
          if (onPick) {
            const pick = button(text, () => {
              const pressed = pick.getAttribute('aria-pressed') === 'true';
              if (onPick(id, !pressed)) pick.setAttribute('aria-pressed', String(!pressed));
            }, 'evidence-sentence');
            pick.setAttribute('aria-pressed', 'false');
            add(paragraph, pick);
          } else paragraph.append(text);
        }
        add(block, paragraph);
      }
    }
    add(article, block);
  }
  return article;
}

function openEvidence(question, submit) {
  const dialog = byId('evidence-dialog');
  const body = byId('evidence-content');
  const picked = new Set();
  const target = question.evidence.length;
  const title = make('h3', '', question.ask);
  title.id = 'evidence-title';
  const status = feedbackLine();
  const count = make('span', 'evidence-count', '已选 0 / ' + target + ' 句');
  const report = () => { count.textContent = '已选 ' + picked.size + ' / ' + target + ' 句'; };
  const close = button('返回题目', () => dialog.close());
  const header = make('header', 'evidence-header');
  add(header, title, close);
  const article = renderReading((id, selected) => {
    if (selected && picked.size >= target) {
      showFeedback(status, 'try', '已选满。再点一次已选句可以取消。');
      return false;
    }
    if (selected) picked.add(id);
    else picked.delete(id);
    status.textContent = '';
    report();
    return true;
  });
  const confirm = button('核对所选原句', async () => {
    if (picked.size !== target) {
      showFeedback(status, 'try', '请先选够 ' + target + ' 句。');
      return;
    }
    const correct = question.evidence.every((group) => group.some((id) => picked.has(id)));
    confirm.disabled = true;
    await submit(correct, status);
    if (getProgress().solved[question.id]) dialog.close();
    confirm.disabled = false;
  }, 'primary');
  const footer = make('footer', 'evidence-footer');
  const actions = make('div', 'row');
  add(actions, count, confirm);
  add(footer, actions, status);
  body.replaceChildren(header, article, footer);
  dialog.showModal();
}

function renderQuestions(questions, classwork, optionalLabel = '课后巩固') {
  const first = classwork ? classwork.map((id) => questions.find((question) => question.id === id)) : questions;
  const core = make('div', 'question-stack');
  first.forEach((question, index) => add(core, questionCard(question, index)));
  if (!classwork) return { core };
  const optional = questions.filter((question) => !classwork.includes(question.id));
  if (!optional.length) return { core };
  const stack = make('div', 'question-stack optional-content');
  optional.forEach((question, index) => add(stack, questionCard(question, index + first.length)));
  return { core, extra: expandable(optionalLabel + '（' + optional.length + ' 题）', 'optional-questions', stack) };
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
    make('p', '', '给自己一点时间想，然后自己说完整三句。老师听完后逐句确认。'),
    make('p', 'source-note', '建议用时：想 2 分钟，说 5 分钟，换个地点或活动再说 3 分钟。'));
  for (const field of fields) {
    const row = make('article', 'guide-field');
    const label = make('label', '', field.title);
    const input = make('textarea');
    input.id = 'writing-' + field.id;
    input.lang = 'en';
    input.rows = 2;
    input.maxLength = 250;
    input.placeholder = '说完后，可以把自己说的句子写在这里。';
    input.value = local.writing[field.id] ?? '';
    label.htmlFor = input.id;
    input.addEventListener('input', () => {
      local.writing[field.id] = input.value;
      saveLocal();
    });
    const line = feedbackLine();
    const confirm = button('老师确认已说出这句', async () => {
      await award(field.id, true, '', line, (value) => {
        confirm.disabled = value || Boolean(getProgress().solved[field.id]);
      });
    });
    activeQuestions.push((records) => {
      confirm.disabled = Boolean(records[field.id]);
      if (records[field.id]) showFeedback(line, 'good', '✓ 老师已确认 · 已记 2 积分。');
    });
    const writing = expandable('说完再记下来', 'guide-writing', input);
    const cue = make('p', 'item-example', field.cue);
    cue.lang = 'en';
    add(row, label, make('p', 'criteria', field.check),
      expandable('卡住了再看句首提示', 'guide-cue', cue), writing, confirm, line);
    add(panel, row);
  }
  return panel;
}

function openStation(index, focus = false) {
  const { id, title, pages, goal, minutes, questions, classwork, reading, scripts, timeline, guide, vocabulary, breakdown, grammar } = availableStations[index];
  position = index;
  if (location.hash.slice(1) !== id) history.replaceState(null, '', '#' + id);
  activeQuestions = [];
  document.body.classList.toggle('grammar-mode', Boolean(grammar));
  byId('title').textContent = grammar ? 'Unit 6 · 语法专练' : '城市探险队';
  byId('station-title').textContent = title;
  byId('station-source').textContent = pages;
  byId('station-goal').textContent = goal;
  byId('station-time').textContent = (grammar ? grammarMinutes : minutes) + ' 分钟';
  const body = byId('station-body');
  body.replaceChildren();
  if (grammar) {
    add(body, renderGrammar(availableStations[index]));
  } else {
    if (vocabulary) add(body, renderVocabulary());
    if (breakdown) add(body, renderBreakdown());
    if (scripts) add(body, renderAudio(scripts));
    if (timeline) add(body, renderTimeline(timeline));
    const { core, extra } = renderQuestions(questions, classwork);
    if (reading) {
      const layout = make('div', 'reading-workspace');
      const taskPanel = make('section', 'reading-tasks');
      add(taskPanel, make('h3', '', '原文阅读任务'), core);
      if (extra) add(taskPanel, extra);
      add(layout, renderReading(), taskPanel);
      add(body, layout);
    } else {
      add(body, core);
      if (guide) add(body, renderGuide(guide));
      if (extra) add(body, extra);
    }
  }
  for (const node of byId('route').children) {
    if (Number(node.dataset.index) === index) node.setAttribute('aria-current', 'step');
    else node.removeAttribute('aria-current');
  }
  byId('previous').textContent = '上一站';
  byId('previous').hidden = index === 0 || grammar;
  byId('next').hidden = grammar;
  byId('next').textContent = index === availableStations.length - 1 ? '查看课堂总结' : '下一站';
  syncProgress();
  showClock();
  if (focus) byId('station-title').focus();
}

function showSummary() {
  activeQuestions = [];
  const { solved } = getProgress();
  const done = unitQuestionIds.filter((id) => solved[id]).length;
  byId('station-source').textContent = '课后检查';
  byId('station-title').textContent = '城市探险总结';
  const completedInClass = classworkIds.filter((id) => solved[id]).length;
  byId('station-goal').textContent = '课堂必练 ' + completedInClass + '/' + classworkIds.length
    + ' · 全部任务 ' + done + '/' + questionCount + ' · 已记 ' + done * 2 + ' 灵兽园积分';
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

for (const [index, station] of availableStations.entries()) {
  const link = button('', () => openStation(index, true), 'route-stop');
  link.dataset.index = index;
  const icon = make('span', 'stop-icon', station.icon);
  icon.setAttribute('aria-hidden', 'true');
  add(link, icon, make('span', 'stop-name', station.title), make('span', 'route-count'));
  add(byId('route'), link);
}
byId('previous').addEventListener('click', () => {
  const summary = byId('next').hidden;
  openStation(summary ? availableStations.length - 1 : Math.max(0, position - 1), true);
});
byId('next').addEventListener('click', () => {
  if (position + 1 < availableStations.length) openStation(position + 1, true);
  else showSummary();
});
window.addEventListener(rewards.event, syncProgress);
window.addEventListener('pageshow', syncProgress);

function clockContext() {
  const inGrammar = availableStations[position].grammar;
  const duration = (inGrammar ? grammarMinutes : totalMinutes) * 60_000;
  const key = inGrammar ? 'grammarClock' : 'clock';
  return { timer: local[key] ??= { remaining: duration, endsAt: 0 }, duration };
}
function showClock() {
  const { timer, duration } = clockContext();
  const { remaining, endsAt } = timer;
  const seconds = Math.max(0, Math.ceil((endsAt ? endsAt - Date.now() : remaining) / 1000));
  byId('clock').textContent = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  byId('clock-toggle').textContent = seconds === 0 ? '重新计时'
    : endsAt ? '暂停计时'
    : remaining < duration ? '继续计时'
    : '开始 ' + duration / 60_000 + ' 分钟';
}
byId('clock-toggle').addEventListener('click', () => {
  const { timer, duration } = clockContext();
  if (timer.endsAt > Date.now()) {
    timer.remaining = timer.endsAt - Date.now();
    timer.endsAt = 0;
  } else {
    if (timer.endsAt || timer.remaining <= 0) timer.remaining = duration;
    timer.endsAt = Date.now() + timer.remaining;
  }
  saveLocal();
  showClock();
});
setInterval(showClock, 300);
const initial = availableStations.findIndex((station) => '#' + station.id === location.hash);
openStation(Math.max(0, initial));
