'use strict';

const rewards = window.HongrenRewards;
const game = document.querySelector('#game');
const route = document.querySelector('#route');
const drivingControls = document.querySelector('#driving-controls');
const drivingStatus = document.querySelector('#driving-status');
const balance = document.querySelector('#balance');
const deliveryCount = document.querySelector('#delivery-count');
const modeButtons = [...document.querySelectorAll('#route-modes button')];
const modeNote = document.querySelector('#mode-note');
const stops = [
  { name: '新邻里', parcel: '入住资料', task: '新邻居等着收资料。核对信封上的英文信息。' },
  { name: '艺术馆', parcel: '展品说明卡', task: '展览快开门了。帮馆员核对展品里的英文信息。' },
  { name: '安全站', parcel: '安全巡查包', task: '值班员要登记安全信息。帮他核对包裹里的英文内容。' },
  { name: '运动工坊', parcel: '测试记录', task: '工坊正在做推拉实验。帮师傅核对记录上的英文。' },
  { name: '发明馆', parcel: '发明展档案', task: '讲解员在准备发明展。帮她核对档案里的英文。' }
];
const names = { choice: '单项选择', fill: '根据提示填空', listen: '听问句选答语', dialogue: '补全对话', order: '步骤排序', sound: '听音选择', spell: '看中文拼写', reorder: '词组排序', picture: '看图填词', initial: '首字母填空', 'picture-listen': '听句子选图片' };
const byId = new Map([
  ...englishDailyQuestions.flat(),
  ...[...vocabularyVariants.values()].flat(),
  ...examInitials.values(),
  ...examPictureBank.flatMap(({ picture, listening }) => [...picture, ...listening])
].map((question) => [question[0], question]));
const cardTypes = { word: '单词', phrase: '词组' };
const legacyCount = 5;
const cardsPerStop = 3;
const carStorageKey = 'hongren.english-daily.car';
let town;
let day;
let questionIds;
let run;
let activeIndex;
let activeQuestion;
let mode = 'unit';
let practice = false;
let practiceRound = 0;
const practicedIds = new Set();
let stopOpen = false;
let showingFeedback = false;
let saving = false;
let vocabularyAudioContext;
let vocabularySource;
let vocabularyPlay = 0;
const vocabularyBuffers = new Map();

function element(tag, value, className) {
  const node = document.createElement(tag);
  node.textContent = value;
  if (className) node.className = className;
  return node;
}

function dayNumber() {
  return Date.parse(day + 'T00:00:00Z') / 86400000;
}

function unitOf(id) {
  return Number(id[1]);
}

function cardsInStop(ids) {
  return ids.length === legacyCount ? 1 : cardsPerStop;
}

function modeOf(ids) {
  return ids.some((id, index) => unitOf(id) !== Math.floor(index / cardsInStop(ids)) + 1) ? 'mixed' : 'unit';
}

function isLexical(id) {
  return Boolean(cardTypes[byId.get(id)?.[1]]);
}

function chooseQuestions(previous) {
  const ordinal = dayNumber();
  return englishDailyQuestions.map((questions, index) => {
    const unit = index + 1;
    const lastIndex = previous?.questionIds.findIndex((id) => unitOf(id) === unit && !isLexical(id));
    const lastId = previous?.questionIds[lastIndex];
    const last = byId.get(lastId);
    const coreSkills = englishDailyCoreSkills[index];
    if (last && coreSkills.includes(last[1]) && previous.answers[lastIndex]?.correct === false) {
      const variation = questions.find((question) => question[1] === last[1] && question[0] !== lastId);
      if (variation) return variation[0];
    }

    const slot = ordinal + index * 2;
    const skill = coreSkills[slot % coreSkills.length];
    const pool = questions.filter((question) => question[1] === skill);
    const available = pool.filter(([id]) => id !== lastId);
    const options = available.length ? available : pool;
    const rotation = Math.floor(slot / coreSkills.length);
    return options[rotation % options.length][0];
  });
}

function pickPracticeCard(pool) {
  const available = pool.filter(([id]) => !practicedIds.has(id));
  if (!available.length) pool.forEach(([id]) => practicedIds.delete(id));
  const options = available.length ? available : pool;
  const [id] = options[Math.floor(Math.random() * options.length)];
  practicedIds.add(id);
  return id;
}

function originalVocabularyId(id) {
  return isLexical(id) ? id.replace(/-(sound|spell|reorder|initial)$/, '') : id;
}

function buildLexicalRoute() {
  const serial = dayNumber() + practiceRound;
  const wordPlan = ['picture', 'listening', 'picture', 'listening', 'initial'];
  const candidate = (serial + Math.floor(serial / 10)) % 10;
  const candidateUnit = Math.floor(candidate / 2);
  const bonusSlot = candidate % 2 === 0 && wordPlan[(serial + candidateUnit) % wordPlan.length] === 'initial'
    ? candidate + 1 : candidate;
  return englishDailyVocabulary.map((bank, unit) => Object.keys(cardTypes).map((category, column) => {
    const pool = bank.filter((question) => question[1] === category);
    const slot = serial + unit;
    const format = category === 'word' ? wordPlan[slot % wordPlan.length] : 'initial';
    const rotation = category === 'word' ? Math.floor(slot / wordPlan.length) : serial;
    if (unit * 2 + column === bonusSlot) {
      const original = practice ? pickPracticeCard(pool) : pool[(rotation + unit) % pool.length][0];
      const variants = vocabularyVariants.get(original).filter((question) => question[2] !== 'choice');
      return variants[Math.floor(serial / 10) % variants.length][0];
    }
    if (format === 'initial') {
      const original = practice ? pickPracticeCard(pool) : pool[(rotation + unit * 3) % pool.length][0];
      return examInitials.get(original)[0];
    }
    const pictures = examPictureBank[unit][format];
    return practice ? pickPracticeCard(pictures)
      : pictures[(rotation + Math.floor((slot % wordPlan.length) / 2) + unit) % pictures.length][0];
  }));
}

function buildRoute(previous) {
  const grammar = practice ? englishDailyQuestions.map((bank, unit) =>
    pickPracticeCard(bank.filter((question) => englishDailyCoreSkills[unit].includes(question[1]))))
    : chooseQuestions(previous);
  const lexical = buildLexicalRoute();
  if (mode === 'unit') return grammar.flatMap((id, unit) => [...lexical[unit], id]);

  const order = [2, 4, 0, 3, 1];
  const offset = (dayNumber() + practiceRound) % order.length;
  return order.flatMap((_, station) => {
    const unit = order[(station + offset) % order.length];
    const cards = [lexical[(unit + 1) % order.length][0], lexical[(unit + 2) % order.length][1], grammar[unit]];
    const first = (station + dayNumber() + practiceRound) % cards.length;
    return [...cards.slice(first), ...cards.slice(0, first)];
  });
}

function savedMode() {
  try {
    const saved = JSON.parse(sessionStorage.getItem(carStorageKey));
    if (saved?.day === day && saved.mode === 'mixed') return 'mixed';
  } catch { /* Default to the unit order if session storage is blocked. */ }
  return 'unit';
}

function restoreRun(dailyRun) {
  run = dailyRun;
  if (run) {
    questionIds = run.questionIds;
    mode = modeOf(questionIds);
  }
}

function initialise() {
  day = rewards.dayKey();
  practice = false;
  practiceRound = 0;
  practicedIds.clear();
  const state = rewards.get();
  mode = savedMode();
  restoreRun(state.englishDaily?.[day]);
  if (!run) questionIds = buildRoute(state.englishDaily?.[rewards.shiftDay(day, -1)]);
  balance.textContent = state.points;
  render();
}

function selectMode(nextMode) {
  if (saving || showingFeedback) return;
  if (day !== rewards.dayKey()) initialise();
  const state = rewards.get();
  const dailyRun = state.englishDaily?.[day];
  if (!practice && dailyRun && dailyRun.answers.length < dailyRun.questionIds.length) {
    restoreRun(dailyRun);
    render();
    return;
  }
  if (dailyRun && dailyRun.answers.length === dailyRun.questionIds.length) {
    dailyRun.questionIds.forEach((id) => practicedIds.add(originalVocabularyId(id)));
    practice = true;
    practiceRound += 1;
    mode = nextMode;
    questionIds = buildRoute();
    run = { questionIds, answers: [] };
  } else {
    mode = nextMode;
    questionIds = buildRoute(state.englishDaily?.[rewards.shiftDay(day, -1)]);
  }
  render(practice ? depotNode : undefined);
}

function renderMode() {
  for (const button of modeButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.mode === mode));
    button.disabled = activeQuestion > 0 && activeQuestion < questionIds.length;
  }
  if (activeIndex === stops.length) {
    modeNote.textContent = '点「按单元」或「混合刷」再练一轮。加练不重复加分。';
  } else if (practice) {
    modeNote.textContent = '加练中 · 每站 3 张练习卡';
  } else {
    modeNote.textContent = mode === 'mixed' ? '单词、词组和语法跨单元穿插。' : '五站依次练 U1–U5。';
  }
}

function startingPosition() {
  if (practice) return town.node;
  try {
    const saved = JSON.parse(sessionStorage.getItem(carStorageKey));
    if (saved?.day === day && Number.isInteger(saved.node) && townNodes[saved.node]) return saved.node;
  } catch { /* The daily answers can still determine the starting point. */ }
  return townBuildings[activeIndex - 1]?.node ?? depotNode;
}

function setRoute(position) {
  town.setTrip({
    position,
    nextStop: activeIndex,
    completed: activeIndex,
    canDrive: !stopOpen && activeIndex < stops.length
  });
}

function reachPosition(node, focus = true) {
  if (!practice) {
    try {
      sessionStorage.setItem(carStorageKey, JSON.stringify({ day, node, mode }));
    } catch { /* Driving still works when the browser blocks session storage. */ }
  }
  const destination = stops[activeIndex];
  if (!destination) return;
  const place = townBuildings.find((building) => building.node === node);
  if (place === townBuildings[activeIndex]) {
    stopOpen = true;
    setRoute(node);
    drivingStatus.textContent = '已到达' + destination.name;
    renderQuestion();
    if (focus) game.querySelector('h2').focus();
  } else if (place) {
    drivingStatus.textContent = '这里是' + place.name + '。请开往' + destination.name + '。';
  } else {
    drivingStatus.textContent = '开往' + destination.name + '，在黄色停车点停靠。';
  }
}

function showParcel() {
  const current = stops[activeIndex];
  const heading = title('待送件 · ' + (mode === 'mixed' ? '转运包裹' : current.parcel));
  const parcel = element('div', '', 'shipping-ticket');
  const icon = element('span', '📦', 'parcel-icon');
  icon.setAttribute('aria-hidden', 'true');
  const info = element('div', '', 'parcel-info');
  info.append(heading, element('p', '送往' + current.name + '。到站后核对英文标签。'));
  parcel.append(icon, info);
  game.replaceChildren(parcel);
}

function title(text, className) {
  const heading = element('h2', text, className);
  heading.id = 'question-title';
  heading.tabIndex = -1;
  return heading;
}

function listenControls(prompt, promptNode, error) {
  const controls = element('div', '', 'controls');
  const play = element('button', '播放问句');
  const reveal = element('button', '显示问句');
  play.type = 'button';
  reveal.type = 'button';
  play.addEventListener('click', () => {
    if (!('speechSynthesis' in window)) {
      error.textContent = '当前浏览器无法播放，可点「显示问句」继续。';
      return;
    }
    const utterance = new SpeechSynthesisUtterance(prompt);
    utterance.lang = 'en-GB';
    utterance.rate = 0.85;
    utterance.onerror = (event) => {
      if (!['interrupted', 'canceled'].includes(event.error)) {
        error.textContent = '问句暂时无法播放，可点「显示问句」继续。';
      }
    };
    error.textContent = '';
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utterance);
  });
  reveal.addEventListener('click', () => {
    promptNode.textContent = prompt;
    promptNode.lang = 'en';
    error.textContent = '';
    reveal.disabled = true;
  });
  controls.append(play, reveal);
  return controls;
}

function stopVocabularyAudio() {
  vocabularyPlay += 1;
  if (vocabularySource) {
    vocabularySource.stop();
    vocabularySource = null;
  }
}

function wordAudioBuffer(unit) {
  if (!vocabularyBuffers.has(unit)) {
    const url = unit === 'exam' ? 'exam-sentences.mp3' : '../word-post/audio/unit-' + unit + '.mp3';
    const loading = fetch(url)
      .then((response) => {
        if (!response.ok) throw new Error('Word audio unavailable');
        return response.arrayBuffer();
      })
      .then((file) => vocabularyAudioContext.decodeAudioData(file))
      .catch((failure) => {
        vocabularyBuffers.delete(unit);
        throw failure;
      });
    vocabularyBuffers.set(unit, loading);
  }
  return vocabularyBuffers.get(unit);
}

function vocabularyListenControls(id, details) {
  const panel = document.createElement('div');
  const controls = element('div', '', 'controls');
  const isSentence = Boolean(details.sentence);
  const play = element('button', isSentence ? '播放句子' : '播放读音');
  const reveal = element('button', isSentence ? '显示句子' : '看中文提示');
  const status = element('p', '', 'notice');
  status.setAttribute('role', 'status');
  play.type = 'button';
  reveal.type = 'button';
  function showAudioFallback() {
    status.textContent = isSentence ? '音频暂时无法播放，可以点「显示句子」。' : '读音暂时无法播放，可以看中文提示。';
    if (isSentence && !reveal.isConnected) controls.append(reveal);
  }
  play.addEventListener('click', async () => {
    stopVocabularyAudio();
    window.speechSynthesis?.cancel();
    const request = vocabularyPlay;
    status.textContent = '正在载入读音…';
    try {
      if (!vocabularyAudioContext) {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) throw new Error('AudioContext unavailable');
        vocabularyAudioContext = new Audio();
      }
      await vocabularyAudioContext.resume();
      const buffer = await wordAudioBuffer(isSentence ? 'exam' : unitOf(id));
      if (request !== vocabularyPlay || !panel.isConnected) return;
      const source = vocabularyAudioContext.createBufferSource();
      source.buffer = buffer;
      source.connect(vocabularyAudioContext.destination);
      source.start(0, ...details.clip);
      vocabularySource = source;
      source.onended = () => {
        if (vocabularySource === source) vocabularySource = null;
        source.disconnect();
      };
      status.textContent = '';
    } catch {
      if (request !== vocabularyPlay || !panel.isConnected) return;
      if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
        showAudioFallback();
        return;
      }
      const spoken = new SpeechSynthesisUtterance(details.sentence ?? details.headword);
      spoken.lang = 'en-GB';
      spoken.rate = .85;
      spoken.onerror = (event) => {
        if (!['interrupted', 'canceled'].includes(event.error) && panel.isConnected) {
          showAudioFallback();
        }
      };
      window.speechSynthesis.speak(spoken);
      status.textContent = '';
    }
  });
  reveal.addEventListener('click', () => {
    status.textContent = isSentence ? details.sentence : '中文提示：' + details.meaning;
    status.lang = isSentence ? 'en' : 'zh-Hans';
  });
  controls.append(play);
  if (!isSentence) controls.append(reveal);
  panel.append(controls, status);
  return panel;
}

function render(positionOverride) {
  stopVocabularyAudio();
  showingFeedback = false;
  stopOpen = false;
  const answers = run?.answers ?? [];
  activeQuestion = answers.length;
  activeIndex = Math.floor(activeQuestion / cardsInStop(questionIds));
  const position = positionOverride ?? startingPosition();
  renderMode();
  deliveryCount.textContent = '已送达 ' + activeIndex + ' / ' + stops.length;
  setRoute(position);
  if (activeQuestion === questionIds.length) {
    drivingStatus.textContent = practice ? '加练路线已走完' : '今日路线已走完';
    showResults(answers);
  } else {
    showParcel();
    reachPosition(position, false);
  }
}

function appendOrdering(form, steps, isPhrase) {
  const value = document.createElement('input');
  value.type = 'hidden';
  value.name = 'answer';
  const selected = [];
  const list = element('ol', '', 'order-list');
  list.setAttribute('aria-label', isPhrase ? '已选词块' : '已选择的步骤');
  if (isPhrase) list.classList.add('phrase-list');
  const choices = element('div', '', 'options order-options');
  const undo = element('button', isPhrase ? '撤回一个词块' : '撤回上一步', 'order-undo');
  undo.type = 'button';
  const indices = steps.map((_, index) => index).reverse();
  if (isPhrase) {
    const offset = (dayNumber() + activeQuestion + practiceRound) % indices.length;
    if (indices.length > 2) indices.push(...indices.splice(0, offset));
    choices.classList.add('phrase-options');
  }
  const rows = (isPhrase ? indices : [2, 0, 3, 1]).map((index) => {
    const button = element('button', steps[index], 'option order-option');
    button.type = 'button';
    button.lang = 'en';
    button.addEventListener('click', () => {
      selected.push(index);
      updateOrder();
      const next = rows.find((row) => !row.button.disabled)?.button ?? form.querySelector('[type="submit"]');
      next?.focus({ preventScroll: true });
    });
    return { index, button };
  });

  function updateOrder() {
    value.value = selected.join(',');
    list.replaceChildren(...selected.map((index) => {
      const step = element('li', steps[index]);
      step.lang = 'en';
      return step;
    }));
    for (const row of rows) row.button.disabled = selected.includes(row.index);
    undo.disabled = !selected.length;
  }

  undo.addEventListener('click', () => {
    const last = selected.pop();
    updateOrder();
    rows.find((row) => row.index === last)?.button.focus({ preventScroll: true });
  });
  choices.append(...rows.map(({ button }) => button));
  form.append(value, choices, list, undo);
  updateOrder();
}

function orderText(answer, steps, type) {
  return answer.split(',').map((index) => steps[Number(index)]).join(type === 'reorder' ? ' ' : ' → ');
}

function pictureTile(id) {
  const { description, column, row } = examPictures.get(id);
  const tile = element('span', '', 'exam-picture');
  tile.setAttribute('role', 'img');
  tile.setAttribute('aria-label', description);
  tile.style.backgroundPosition = column * 100 / 3 + '% ' + row * 25 + '%';
  return tile;
}

function feedbackAnswer(answer, options, type) {
  if (type === 'picture-listen') return examPictures.get(answer).description;
  return type === 'order' || type === 'reorder' ? orderText(answer, options, type) : answer;
}

function expectedText(options, type) {
  if (type === 'picture-listen') return examPictures.get(options[0]).description;
  if (type === 'order' || type === 'reorder') return options.join(type === 'reorder' ? ' ' : ' → ');
  return Array.isArray(options) ? options[0] : options;
}

function normaliseAnswer(value) {
  return value.normalize('NFKC').trim().toLowerCase().replace(/[‘’]/g, "'").replace(/\s+/g, ' ');
}

function renderQuestion() {
  const current = stops[activeIndex];
  const [id, skill, type, prompt, answersOrWord, explanation, details] = byId.get(questionIds[activeQuestion]);
  const ordered = type === 'order' || type === 'reorder';
  const correctAnswer = ordered ? answersOrWord.map((_, index) => index).join(',')
    : Array.isArray(answersOrWord) ? answersOrWord[0] : answersOrWord;
  const heading = title(current.name + ' · ' + (mode === 'mixed' ? '转运包裹' : current.parcel));
  const note = element('p', mode === 'mixed' ? '帮收件人核对转运包裹的英文标签。' : current.task, 'mission-note');
  const cardNumber = activeQuestion % cardsInStop(questionIds) + 1;
  const cardLabel = cardsInStop(questionIds) === 1 ? names[type]
    : cardNumber + ' / ' + cardsInStop(questionIds) + ' · ' + ((cardTypes[skill] ?? '语法') + ' · ' + names[type]) + ' · U' + unitOf(id);
  const typeLabel = element('p', cardLabel, 'task-type');
  const promptNode = element('p', type === 'listen' ? '听完问句，选出合适的答语。' : prompt, 'prompt');
  promptNode.id = 'question-prompt';
  if (!['listen', 'order', 'sound', 'spell', 'reorder', 'picture-listen'].includes(type)) promptNode.lang = 'en';
  const form = document.createElement('form');
  const notice = element('p', '', 'notice');
  notice.setAttribute('role', 'status');

  if (type === 'listen') form.append(listenControls(prompt, promptNode, notice));
  if (type === 'picture') form.append(pictureTile(details.picture));
  if (type === 'sound' || type === 'picture-listen') form.append(vocabularyListenControls(id, details));
  if (ordered) appendOrdering(form, answersOrWord, type === 'reorder');
  else if (Array.isArray(answersOrWord)) {
    const pictorial = type === 'picture-listen';
    const fieldset = element('fieldset', '', pictorial ? 'options image-choices' : 'options');
    fieldset.setAttribute('aria-labelledby', 'question-prompt');
    const seed = dayNumber() + activeQuestion + practiceRound;
    for (let offset = 0; offset < answersOrWord.length; offset++) {
      const option = answersOrWord[(offset + seed) % answersOrWord.length];
      const label = element('label', '', 'option');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'answer';
      radio.value = option;
      radio.required = true;
      const labelText = element('span', pictorial ? String.fromCharCode(65 + offset) : option);
      if (pictorial) {
        labelText.className = 'picture-letter';
        label.append(pictureTile(option));
      } else labelText.lang = 'en';
      label.append(radio, labelText);
      fieldset.append(label);
    }
    form.append(fieldset);
  } else {
    const label = element('label', type === 'initial' ? '填写完整的英文单词或词组' : '填写英文答案', 'answer-label');
    const input = document.createElement('input');
    input.name = 'answer';
    input.lang = 'en';
    input.autocomplete = 'off';
    input.autocapitalize = 'off';
    input.spellcheck = false;
    input.maxLength = 100;
    input.required = true;
    label.append(input);
    form.append(label);
  }

  const submit = element('button', '核对英文', 'primary');
  submit.type = 'submit';
  form.append(notice, submit);
  game.replaceChildren(heading, note, typeLabel, promptNode, form);

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (saving || showingFeedback) return;
    if (day !== rewards.dayKey()) {
      initialise();
      game.querySelector('h2').focus();
      return;
    }
    const answer = new FormData(form).get('answer').trim();
    if (ordered && (!answer || answer.split(',').length !== answersOrWord.length)) {
      notice.textContent = type === 'reorder' ? '请把所有词块都排好。' : '请把四条步骤都选好。';
      return;
    }
    if (!answer) {
      notice.textContent = '请先填上答案。';
      return;
    }
    const correct = [correctAnswer, ...(details?.alternatives ?? [])]
      .some((expected) => normaliseAnswer(answer) === normaliseAnswer(expected));
    saving = true;
    submit.disabled = true;
    try {
      let recorded = true;
      if (practice) run.answers.push({ answer, correct });
      else {
        recorded = await rewards.recordEnglishDailyAnswer(day, questionIds, activeQuestion, answer, correct);
        const state = rewards.get();
        restoreRun(state.englishDaily?.[day]);
        balance.textContent = state.points;
      }
      if (!recorded) {
        render();
        game.querySelector('h2').focus();
        return;
      }
      showingFeedback = true;
      stopVocabularyAudio();
      window.speechSynthesis?.cancel();
      if (['listen', 'sound', 'picture-listen'].includes(type)) {
        promptNode.textContent = details?.sentence ?? details?.headword ?? prompt;
        promptNode.lang = 'en';
      }
      for (const button of modeButtons) button.disabled = true;
      const readyToDeliver = (activeQuestion + 1) % cardsInStop(questionIds) === 0;
      const nextLabel = readyToDeliver ? (correct ? '投递包裹' : '用正确标签投递') : '下一张练习卡';
      const delivery = element('button', nextLabel, 'primary dispatch');
      delivery.type = 'button';
      if (readyToDeliver) {
        const box = element('span', '📦');
        box.setAttribute('aria-hidden', 'true');
        delivery.prepend(box);
      }
      delivery.addEventListener('click', async () => {
        delivery.disabled = true;
        if (readyToDeliver) await flyParcel(delivery, town.parcelDestination(activeIndex)).catch(() => {});
        if (!practice) restoreRun(rewards.get().englishDaily?.[day]);
        render();
        if (!readyToDeliver || activeIndex === stops.length) game.querySelector('h2').focus();
        else {
          drivingControls.querySelector('button').focus({ preventScroll: true });
          document.querySelector('.town').scrollIntoView({ block: 'start' });
        }
      });
      const result = feedback(correct, feedbackAnswer(answer, answersOrWord, type), expectedText(answersOrWord, type), explanation);
      form.replaceWith(result, delivery);
      result.focus();
    } catch {
      notice.textContent = '答案暂时没有保存，请再试一次。';
      submit.disabled = false;
    } finally {
      saving = false;
    }
  });
}

async function flyParcel(button, end) {
  if (!button.animate || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const start = button.getBoundingClientRect();
  const x = start.left + start.width / 2;
  const y = start.top + start.height / 2;
  const dx = end.x - x;
  const dy = end.y - y;
  const parcel = element('span', '📦', 'flying-parcel');
  parcel.setAttribute('aria-hidden', 'true');
  parcel.style.left = x + 'px';
  parcel.style.top = y + 'px';
  document.body.append(parcel);
  try {
    await parcel.animate([
      { transform: 'translate(-50%, -50%) scale(.9)', opacity: 1 },
      { transform: 'translate(calc(-50% + ' + dx + 'px), calc(-50% + ' + dy + 'px)) scale(.55)', opacity: .75 }
    ], { duration: 300, easing: 'cubic-bezier(.2, .75, .3, 1)' }).finished;
  } finally {
    parcel.remove();
  }
}

function feedback(correct, answer, expected, explanation) {
  const box = element('div', '', 'feedback ' + (correct ? 'correct' : 'review'));
  box.setAttribute('role', 'status');
  box.tabIndex = -1;
  box.append(element('p', correct ? (practice ? '答对了。' : '答对了，+2 积分。') : '你的答案：' + answer + '。正确答案：' + expected + '。'),
    element('p', explanation));
  return box;
}

function showResults(answers) {
  const correct = answers.filter((answer) => answer.correct).length;
  const heading = title(practice ? '加练完成' : '今日派送完成', 'result-title');
  const score = practice ? ' 题。' : ' 题，获得 ' + correct * 2 + ' 积分。';
  const result = element('p', '5 件包裹全部送达。答对 ' + correct + score, 'result-summary');
  const review = answers.flatMap(({ answer, correct }, index) => {
    if (correct) return [];
    const [id, skill, type, prompt, options, explanation, details] = byId.get(questionIds[index]);
    const detail = document.createElement('details');
    const line = element('p', details?.sentence ?? (type === 'sound' ? details.headword : prompt), 'prompt');
    if (!['order', 'reorder', 'spell'].includes(type)) line.lang = 'en';
    detail.append(element('summary', 'U' + unitOf(id) + ' · ' + (cardTypes[skill] ?? '语法') + ' · 看解析'), line);
    if (type === 'picture' || type === 'picture-listen') {
      detail.append(pictureTile(type === 'picture' ? details.picture : options[0]));
    }
    detail.append(feedback(false, feedbackAnswer(answer, options, type), expectedText(options, type), explanation));
    return [detail];
  });
  const home = element('a', '回工作台', 'action primary');
  home.href = '../#english';
  const again = element('button', '再混刷一轮', 'primary');
  again.type = 'button';
  again.addEventListener('click', () => {
    selectMode('mixed');
    drivingControls.querySelector('button').focus({ preventScroll: true });
    document.querySelector('.town').scrollIntoView({ block: 'start' });
  });
  const actions = element('div', '', 'controls');
  actions.append(again, home);
  game.replaceChildren(heading, result, ...review, actions);
}

try {
  town = createTownMap(route, drivingControls, reachPosition);
  initialise();
  for (const button of modeButtons) button.addEventListener('click', () => selectMode(button.dataset.mode));
  window.addEventListener(rewards.event, () => {
    const state = rewards.get();
    balance.textContent = state.points;
    const latest = state.englishDaily?.[day];
    if (!practice && !saving && !showingFeedback && latest && latest.answers.length !== activeQuestion) {
      restoreRun(latest);
      render();
    }
  });
} catch {
  game.replaceChildren(title('今日练习暂时无法打开'), element('p', '请刷新页面后再试。'));
}
