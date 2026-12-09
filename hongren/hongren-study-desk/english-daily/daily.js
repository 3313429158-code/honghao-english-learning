'use strict';

const rewards = window.HongrenRewards;
const game = document.querySelector('#game');
const route = document.querySelector('#route');
const balance = document.querySelector('#balance');
const units = ['搬家', '艺术', '保护自己', '力与运动', '发明'];
const names = { choice: '单项选择', fill: '根据提示填空', listen: '听问句选答语', dialogue: '补全对话' };
const byId = new Map(englishDailyQuestions.flat().map((question) => [question[0], question]));
let day;
let questionIds;
let run;
let activeIndex;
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

function renderRoute(answers, current) {
  const stops = units.map((unit, index) => {
    const stop = element('li', '', 'stop');
    stop.append(element('strong', String(index + 1)), element('span', unit));
    if (answers[index]) {
      stop.classList.add(answers[index].correct ? 'correct' : 'review');
      stop.setAttribute('aria-label', unit + (answers[index].correct ? '，答对' : '，已完成，需回练'));
    }
    if (index === current) stop.setAttribute('aria-current', 'step');
    return stop;
  });
  route.replaceChildren(...stops);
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
  const answers = run?.answers ?? [];
  activeIndex = answers.length;
  renderRoute(answers, activeIndex);
  if (activeIndex === questionIds.length) {
    showResults(answers);
    return;
  }

  const [, , type, prompt, answersOrWord, explanation] = byId.get(questionIds[activeIndex]);
  const correctAnswer = Array.isArray(answersOrWord) ? answersOrWord[0] : answersOrWord;
  const heading = title('Unit ' + (activeIndex + 1) + ' · ' + names[type]);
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

  const submit = element('button', '确认答案', 'primary');
  submit.type = 'submit';
  form.append(notice, submit);
  game.replaceChildren(heading, promptNode, form);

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
      renderRoute(run.answers, activeIndex);
      const next = element('button', run.answers.length === questionIds.length ? '看今日成绩' : '下一关', 'primary');
      next.type = 'button';
      next.addEventListener('click', () => {
        render();
        game.querySelector('h2').focus();
      });
      form.replaceWith(feedback(correct, answer, correctAnswer, explanation), next);
      game.querySelector('[role="status"]').focus();
    } catch {
      notice.textContent = '答案暂时没有保存，请再试一次。';
      submit.disabled = false;
    } finally {
      saving = false;
    }
  });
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
  const heading = title('今天过关了', 'result-title');
  const result = element('p', '答对 ' + correct + ' / 5 题，获得 ' + correct * 2 + ' 积分。', 'result-summary');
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
