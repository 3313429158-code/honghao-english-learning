'use strict';

const rewards = window.HongrenRewards;
const game = document.querySelector('#game');
const route = document.querySelector('#route');
const drivingControls = document.querySelector('#driving-controls');
const drivingStatus = document.querySelector('#driving-status');
const balance = document.querySelector('#balance');
const deliveryCount = document.querySelector('#delivery-count');
const stops = [
  { name: '新邻里', parcel: '入住资料', task: '新邻居等着收资料。核对信封上的英文信息。' },
  { name: '艺术馆', parcel: '展品说明卡', task: '展览快开门了。帮馆员核对展品里的英文信息。' },
  { name: '安全站', parcel: '安全巡查包', task: '值班员要登记安全信息。帮他核对包裹里的英文内容。' },
  { name: '运动工坊', parcel: '测试记录', task: '工坊正在做推拉实验。帮师傅核对记录上的英文。' },
  { name: '发明馆', parcel: '发明展档案', task: '讲解员在准备发明展。帮她核对档案里的英文。' }
];
const names = { choice: '单项选择', fill: '根据提示填空', listen: '听问句选答语', dialogue: '补全对话' };
const byId = new Map(englishDailyQuestions.flat().map((question) => [question[0], question]));
const carStorageKey = 'hongren.english-daily.car';
let town;
let day;
let questionIds;
let run;
let activeIndex;
let stopOpen = false;
let showingFeedback = false;
let saving = false;

function element(tag, value, className) {
  const node = document.createElement(tag);
  node.textContent = value;
  if (className) node.className = className;
  return node;
}

function chooseQuestions(previous) {
  const ordinal = Date.parse(day + 'T00:00:00Z') / 86400000;
  return englishDailyQuestions.map((questions, index) => {
    const lastId = previous?.questionIds[index];
    const last = byId.get(lastId);
    if (last && previous.answers[index]?.correct === false) {
      const variation = questions.find((question) => question[1] === last[1] && question[0] !== lastId);
      if (variation) return variation[0];
    }
    const position = (ordinal + index * 2) % questions.length;
    const question = questions[position];
    return question[0] === lastId ? questions[(position + 1) % questions.length][0] : question[0];
  });
}

function initialise() {
  day = rewards.dayKey();
  const state = rewards.get();
  run = state.englishDaily?.[day];
  questionIds = run?.questionIds ?? chooseQuestions(state.englishDaily?.[rewards.shiftDay(day, -1)]);
  balance.textContent = state.points;
  render();
}

function startingPosition() {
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
  try {
    sessionStorage.setItem(carStorageKey, JSON.stringify({ day, node }));
  } catch { /* Driving still works when the browser blocks session storage. */ }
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
  const heading = title('待送件 · ' + current.parcel);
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

function render() {
  showingFeedback = false;
  stopOpen = false;
  const answers = run?.answers ?? [];
  activeIndex = answers.length;
  const position = startingPosition();
  deliveryCount.textContent = '已送达 ' + activeIndex + ' / ' + stops.length;
  setRoute(position);
  if (activeIndex === questionIds.length) {
    drivingStatus.textContent = '今日路线已走完';
    showResults(answers);
  } else {
    showParcel();
    reachPosition(position, false);
  }
}

function renderQuestion() {
  const current = stops[activeIndex];
  const [, , type, prompt, answersOrWord, explanation] = byId.get(questionIds[activeIndex]);
  const correctAnswer = Array.isArray(answersOrWord) ? answersOrWord[0] : answersOrWord;
  const heading = title(current.name + ' · ' + current.parcel);
  const note = element('p', current.task, 'mission-note');
  const typeLabel = element('p', names[type], 'task-type');
  const promptNode = element('p', type === 'listen' ? '听完问句，选出合适的答语。' : prompt, 'prompt');
  promptNode.id = 'question-prompt';
  if (type !== 'listen') promptNode.lang = 'en';
  const form = document.createElement('form');
  const notice = element('p', '', 'notice');
  notice.setAttribute('role', 'status');

  if (type === 'listen') form.append(listenControls(prompt, promptNode, notice));
  if (Array.isArray(answersOrWord)) {
    const fieldset = element('fieldset', '', 'options');
    fieldset.setAttribute('aria-labelledby', 'question-prompt');
    const seed = Date.parse(day + 'T00:00:00Z') / 86400000 + activeIndex;
    for (let offset = 0; offset < answersOrWord.length; offset++) {
      const option = answersOrWord[(offset + seed) % answersOrWord.length];
      const label = element('label', '', 'option');
      const radio = document.createElement('input');
      radio.type = 'radio';
      radio.name = 'answer';
      radio.value = option;
      radio.required = true;
      const labelText = element('span', option);
      labelText.lang = 'en';
      label.append(radio, labelText);
      fieldset.append(label);
    }
    form.append(fieldset);
  } else {
    const label = element('label', '填写英文答案', 'answer-label');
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
    if (!answer) {
      notice.textContent = '请先填上答案。';
      return;
    }
    const correct = answer.toLowerCase().replace(/\s+/g, ' ') === correctAnswer.toLowerCase();
    saving = true;
    submit.disabled = true;
    try {
      const recorded = await rewards.recordEnglishDailyAnswer(day, questionIds, activeIndex, answer, correct);
      const state = rewards.get();
      run = state.englishDaily?.[day];
      balance.textContent = state.points;
      if (!recorded) {
        render();
        game.querySelector('h2').focus();
        return;
      }
      showingFeedback = true;
      window.speechSynthesis?.cancel();
      if (type === 'listen') promptNode.textContent = prompt;
      promptNode.lang = 'en';
      const delivery = element('button', correct ? '投递包裹' : '用正确标签投递', 'primary dispatch');
      delivery.type = 'button';
      const box = element('span', '📦');
      box.setAttribute('aria-hidden', 'true');
      delivery.prepend(box);
      delivery.addEventListener('click', async () => {
        delivery.disabled = true;
        await flyParcel(delivery, town.parcelDestination(activeIndex)).catch(() => {});
        run = rewards.get().englishDaily?.[day];
        render();
        if (activeIndex === stops.length) game.querySelector('h2').focus();
        else {
          drivingControls.querySelector('button').focus({ preventScroll: true });
          document.querySelector('.town').scrollIntoView({ block: 'start' });
        }
      });
      const result = feedback(correct, answer, correctAnswer, explanation);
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
  box.append(element('p', correct ? '答对了，+2 积分。' : '你的答案：' + answer + '。正确答案：' + expected + '。'),
    element('p', explanation));
  return box;
}

function showResults(answers) {
  const correct = answers.filter((answer) => answer.correct).length;
  const heading = title('今日派送完成', 'result-title');
  const result = element('p', '5 件包裹全部送达。答对 ' + correct + ' 题，获得 ' + correct * 2 + ' 积分。', 'result-summary');
  const review = answers.flatMap(({ answer, correct }, index) => {
    if (correct) return [];
    const [, , , prompt, options, explanation] = byId.get(questionIds[index]);
    const detail = document.createElement('details');
    const line = element('p', prompt, 'prompt');
    line.lang = 'en';
    detail.append(element('summary', 'Unit ' + (index + 1) + ' · 看解析'), line,
      feedback(false, answer, Array.isArray(options) ? options[0] : options, explanation));
    return [detail];
  });
  const home = element('a', '回工作台', 'action primary');
  home.href = '../#english';
  game.replaceChildren(heading, result, ...review, home);
}

try {
  town = createTownMap(route, drivingControls, reachPosition);
  initialise();
  window.addEventListener(rewards.event, () => {
    const state = rewards.get();
    balance.textContent = state.points;
    const latest = state.englishDaily?.[day];
    if (!saving && !showingFeedback && latest && latest.answers.length !== activeIndex) {
      run = latest;
      questionIds = latest.questionIds;
      render();
    }
  });
} catch {
  game.replaceChildren(title('今日练习暂时无法打开'), element('p', '请刷新页面后再试。'));
}
