"use strict";

const $ = (id) => document.getElementById(id);
const icons = { bookmark: "❖", leaf: "✳", clock: "◷", berry: "⁕", book: "✦" };
const saveKey = "little-badger-library-v1";
const taskCount = chapters[0].tasks.length;
const newAttempt = () => ({ selection: null, wrong: [], hintShown: false, usedHint: false, done: false });

function newGame() {
  return {
    chapter: 0,
    view: "main",
    seed: Math.floor(Math.random() * 0x100000000),
    main: chapters.map(() => ({ index: 0, attempt: newAttempt() })),
    pending: {},
    lastVersion: {},
    session: null,
    sound: false
  };
}

function readGame() {
  try {
    const saved = JSON.parse(localStorage.getItem(saveKey));
    if (saved && Array.isArray(saved.main) && (saved.main.length === 5 || saved.main.length === chapters.length) &&
        chapters[saved.chapter] && saved.pending && saved.lastVersion) {
      while (saved.main.length < chapters.length) saved.main.push({ index: 0, attempt: newAttempt() });
      return saved;
    }
  } catch {
    // A fresh game remains playable if storage is blocked or invalid.
  }
  return newGame();
}

const state = readGame();
let feedback = null;
let audioContext;
let speechRequest = 0;

function save() {
  try {
    localStorage.setItem(saveKey, JSON.stringify(state));
  } catch {
    document.querySelector(".desk-footer").textContent = "当前浏览器无法保存进度，关闭页面后将重新开始。";
  }
}

const keyFor = (group, index) => `${group}:${index}`;
const progressFor = (group) => {
  const { index, attempt } = state.main[group];
  return Math.min(taskCount, index + Number(attempt.done));
};
const stampCount = () => chapters.filter((_, index) => progressFor(index) === taskCount).length;

function reviewRemaining() {
  return Object.keys(state.pending).sort((a, b) => {
    const [groupA, indexA] = a.split(":").map(Number);
    const [groupB, indexB] = b.split(":").map(Number);
    return groupA - groupB || indexA - indexB;
  });
}

function activeQuestion() {
  if (state.view === "main") {
    const { index, attempt } = state.main[state.chapter];
    if (index === taskCount) return null;
    return { task: makeTask(state.chapter, index, 0), attempt };
  }
  const session = state.session;
  if (!session || session.cursor >= session.queue.length) return null;
  const { group, index, version } = session.queue[session.cursor];
  return { task: makeTask(group, index, version), attempt: session.attempt };
}

function choicesFor(task) {
  const choices = [task.answer, ...task.distractors];
  let seed = state.seed ^ ((task.group + 1) * 15485863) ^ ((task.index + 1) * 104729) ^ (task.version * 36299);
  for (let index = choices.length - 1; index > 0; index--) {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    const target = (seed >>> 0) % (index + 1);
    [choices[index], choices[target]] = [choices[target], choices[index]];
  }
  return choices;
}

function navButtons() {
  const buttons = chapters.map(({ title, tab }, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chapter-tab";
    button.setAttribute("aria-label", title);
    const number = document.createElement("span");
    number.className = "chapter-number";
    number.setAttribute("aria-hidden", "true");
    const label = document.createElement("span");
    label.textContent = tab ?? title;
    button.append(number, label);
    button.addEventListener("click", () => {
      if (state.view === "main" && state.chapter === index) return;
      state.chapter = index;
      state.view = "main";
      changeQuestion(true);
    });
    return button;
  });
  $("chapter-nav").replaceChildren(...buttons);
  return buttons;
}
const nav = navButtons();

function setIcon(element, chapter) {
  element.textContent = icons[chapter.icon];
  element.style.backgroundColor = chapter.color;
}

function renderOverview(group) {
  const chapter = chapters[group];
  const reviewing = state.view === "review";
  const session = state.session;
  const current = activeQuestion();
  nav.forEach((button, index) => {
    button.querySelector(".chapter-number").textContent = progressFor(index) === taskCount ? "✓" : String(index + 1);
    if (index === group && !reviewing) button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
  });
  $("review-toggle").setAttribute("aria-pressed", String(reviewing));
  $("review-total").textContent = reviewRemaining().length;
  $("stamp-total").textContent = stampCount();
  $("sound").setAttribute("aria-pressed", String(state.sound));
  $("sound-label").textContent = state.sound ? "音效开" : "音效关";
  setIcon($("scene-icon"), chapter);
  $("chapter-title").textContent = chapter.title;
  $("chapter-skill").textContent = chapter.skill;
  const progress = $("progress");
  const value = reviewing && session ? session.cursor + Number(current?.attempt.done ?? false) : progressFor(group);
  progress.max = reviewing && session ? session.queue.length : taskCount;
  progress.value = value;
  $("progress-label").textContent = `${value} / ${progress.max} 已完成`;

  const stamped = Boolean(current?.attempt.done || (!reviewing && value === taskCount));
  $("desk-stamp").classList.toggle("is-complete", stamped);
  $("desk-slip").classList.toggle("is-complete", stamped);
  $("desk-slip").querySelector(".slip-status").textContent = stamped ? "已办理" : "待办理";
}

function renderQuestion(current) {
  const { task, attempt } = current;
  const session = state.session;
  $("task-label").textContent = state.view === "main"
    ? `第 ${task.index + 1} / ${taskCount} 位访客`
    : `回练 · 第 ${session.cursor + 1} / ${session.queue.length} 位访客`;
  $("task-heading").textContent = task.operation === null ? "你会怎么回复？" : "先办理哪项业务？";
  $("context").textContent = task.context;
  $("visitor-line").textContent = task.line;
  $("hint-content").textContent = task.hint;
  renderOptions(current);
  renderAttempt(current);
}

function renderOptions(current) {
  const options = choicesFor(current.task).map((line, index) => {
    const button = document.createElement("button");
    button.className = "option";
    button.type = "button";
    const key = document.createElement("span");
    key.className = "option-key";
    key.textContent = "ABC"[index];
    key.setAttribute("aria-hidden", "true");
    const text = document.createElement("span");
    text.className = "answer-line";
    text.lang = "en";
    text.textContent = line;
    button.append(key, text);
    button.addEventListener("click", () => {
      current.attempt.selection = index;
      save();
      renderAttempt(current);
    });
    return button;
  });
  $("options").replaceChildren(...options);
}

function renderAttempt({ task, attempt }) {
  const desk = $("desk-actions");
  const ready = task.operation === null || attempt.operation === task.operation;
  desk.hidden = task.operation === null;
  $("options").hidden = !ready;
  if (!desk.hidden) {
    if (!desk.childElementCount) desk.replaceChildren(...deskActions.map((action, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = action;
      button.lang = "en";
      button.className = "option";
      button.addEventListener("click", () => useDeskAction(index));
      return button;
    }));
    [...desk.children].forEach((button, index) => {
      button.disabled = ready;
      button.setAttribute("aria-pressed", String(attempt.operation === index));
    });
  }
  $("task-heading").textContent = ready ? "你会怎么回复？" : "先办理哪项业务？";
  Array.from($("options").children).forEach((button, index) => {
    const selected = attempt.selection === index;
    button.disabled = attempt.done || attempt.wrong.includes(index);
    button.setAttribute("aria-pressed", String(selected));
    if (selected && attempt.done) button.dataset.state = "correct";
    else if (attempt.wrong.includes(index)) button.dataset.state = "wrong";
    else delete button.dataset.state;
  });
  $("hint").disabled = attempt.done;
  $("hint").setAttribute("aria-expanded", String(attempt.hintShown));
  $("hint-content").hidden = !attempt.hintShown;
  $("hint").textContent = attempt.hintShown ? "收起提示" : "中文提示";
  $("submit").disabled = !ready || attempt.selection === null || (!attempt.done && attempt.wrong.includes(attempt.selection));
  $("submit").firstElementChild.textContent = attempt.done ? "继续" : "递出回复";
  if (!feedback) {
    if (attempt.done) {
      const note = attempt.usedHint || attempt.wrong.length || attempt.wrongOperation
        ? "办理成功，稍后换个情境再练一次。"
        : "办理成功！";
      feedback = ["right", `${note} ${task.hint}`];
    } else if (attempt.wrong.length) {
      feedback = ["wrong", `再看看。 ${task.hint}`];
    } else if (!ready && attempt.wrongOperation) {
      feedback = ["wrong", "这项业务和访客的请求不一致。再看一眼访客的话。"];
    }
  }
  showFeedback();
}

function useDeskAction(index) {
  const current = activeQuestion();
  if (!current || current.attempt.done || current.task.operation === null) return;
  const { task, attempt } = current;
  attempt.operation = index;
  if (index === task.operation) feedback = ["right", "业务选对了。再选一句合适的柜台回复。"];
  else {
    const key = keyFor(task.group, task.index);
    attempt.wrongOperation = true;
    state.pending[key] = true;
    state.lastVersion[key] = task.version;
    feedback = ["wrong", "这项业务和访客的请求不一致。再看一眼访客的话。"];
  }
  save();
  renderAttempt(current);
  renderOverview(task.group);
  if (index === task.operation) $("options").firstElementChild.focus({ preventScroll: true });
}

function resultPanel(heading, copy, actions) {
  $("desk-actions").hidden = true;
  $("options").hidden = false;
  $("task-heading").textContent = heading;
  const paragraph = document.createElement("p");
  paragraph.textContent = copy;
  const panel = document.createElement("div");
  panel.className = "task-result";
  panel.append(paragraph);
  const buttons = document.createElement("div");
  buttons.className = "result-actions";
  for (const [label, callback, primary] of actions) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = primary ? "main-button" : "short-button";
    button.textContent = label;
    button.addEventListener("click", callback);
    buttons.append(button);
  }
  panel.append(buttons);
  $("task-end").replaceChildren(panel);
}

function renderEnd(group) {
  const reviewing = state.view === "review";
  const session = state.session;
  $("task-label").textContent = reviewing ? "换情境回练" : chapters[group].title;
  const ready = reviewRemaining().length;
  const hasNext = group + 1 < chapters.length;
  const away = () => {
    state.view = "main";
    changeQuestion(true);
  };
  const album = () => openAlbum();
  if (!reviewing) {
    const gotoNext = () => {
      state.chapter = group + 1;
      changeQuestion(true);
    };
    const goReview = () => {
      state.view = "review";
      state.session = null;
      changeQuestion(true);
    };
    resultPanel("本章办理完毕", `已收下「${chapters[group].stamp}」。你可以试试新情境，或继续下一章。`, [
      ["查看印章", album, false],
      ["回练本章", goReview, !hasNext],
      ...(hasNext ? [["下一章", gotoNext, true]] : [])
    ]);
  } else {
    const chooseChapter = () => startReview("chapter");
    const actions = [
      ["回到值班", away, false],
      [`练「${chapters[state.chapter].title}」新题`, chooseChapter, !ready]
    ];
    if (ready) actions.push([`练待巩固的 ${ready} 题`, () => startReview("pending"), true]);
    if (session) {
      resultPanel("这轮回练完成", `这轮独立答对 ${session.clean} / ${session.queue.length} 题。当前还有 ${ready} 题待巩固。`, actions);
    } else {
      resultPanel("换个情境再试试", ready
        ? `答错或看过中文提示的 ${ready} 题已加入回练。独立答对后，这题就从待巩固里移出。`
        : "目前没有待巩固题。可以把当前章的 12 个新情境单独练一轮。", actions);
    }
  }
}

function render() {
  const current = activeQuestion();
  const group = current?.task.group ?? state.chapter;
  renderOverview(group);
  for (const id of ["question", "audio-controls", "card-actions"]) $(id).hidden = !current;
  $("task-end").hidden = Boolean(current);
  if (current) renderQuestion(current);
  else {
    renderEnd(group);
    showFeedback();
  }
}

function showFeedback() {
  const box = $("feedback");
  box.hidden = !feedback;
  box.dataset.kind = feedback?.[0] ?? "";
  box.textContent = feedback?.[1] ?? "";
}

function stopVoice() {
  speechRequest += 1;
  window.speechSynthesis?.cancel();
  $("voice-status").textContent = "";
}

function changeQuestion(focus = false) {
  stopVoice();
  feedback = null;
  document.querySelector(".scene-picture").classList.remove("is-stamping");
  save();
  render();
  if (focus) {
    const heading = $("task-heading");
    heading.focus({ preventScroll: true });
    const { top, bottom } = heading.getBoundingClientRect();
    if (top < 0 || bottom > window.innerHeight) heading.scrollIntoView({ block: "start" });
  }
}

function startReview(mode) {
  const keys = mode === "pending"
    ? reviewRemaining()
    : chapters[state.chapter].tasks.map((_, index) => keyFor(state.chapter, index));
  if (!keys.length) return;
  const queue = keys.map((key) => {
    const [group, index] = key.split(":").map(Number);
    const version = mode === "chapter" ? 1 : 1 - (state.lastVersion[key] ?? 0);
    return { group, index, version };
  });
  state.session = { queue, cursor: 0, clean: 0, attempt: newAttempt() };
  changeQuestion(true);
}

function nextQuestion() {
  if (state.view === "main") {
    const main = state.main[state.chapter];
    main.index += 1;
    main.attempt = newAttempt();
  } else {
    state.session.cursor += 1;
    state.session.attempt = newAttempt();
  }
  changeQuestion(true);
}

function playStampSound() {
  if (!state.sound || window.speechSynthesis?.speaking) return;
  try {
    const Context = window.AudioContext || window.webkitAudioContext;
    if (!Context) return;
    audioContext ??= new Context();
    audioContext.resume().catch(() => {});
    for (const [index, pitch] of [523.25, 659.25, 783.99].entries()) {
      const start = audioContext.currentTime + index * .07;
      const note = audioContext.createOscillator();
      const gain = audioContext.createGain();
      note.frequency.value = pitch;
      note.type = "sine";
      gain.gain.setValueAtTime(.065, start);
      gain.gain.exponentialRampToValueAtTime(.001, start + .17);
      note.connect(gain).connect(audioContext.destination);
      note.start(start);
      note.stop(start + .18);
    }
  } catch {
    // Audio effects are optional.
  }
}

function speak(rate) {
  const current = activeQuestion();
  if (!current) return;
  const synth = window.speechSynthesis;
  if (!synth || typeof SpeechSynthesisUtterance === "undefined") {
    $("voice-status").textContent = "这个浏览器暂时无法朗读。可以直接阅读场景与对话。";
    return;
  }
  stopVoice();
  const token = speechRequest;
  const voice = synth.getVoices().find((item) => item.lang === "en-GB")
    ?? synth.getVoices().find((item) => /^en[-_]/i.test(item.lang));
  const text = `${current.task.context} ${current.task.line}`;
  const message = new SpeechSynthesisUtterance(text);
  message.lang = voice?.lang ?? "en-GB";
  message.rate = rate;
  if (voice) message.voice = voice;
  message.onstart = () => {
    if (token === speechRequest) $("voice-status").textContent = "正在朗读英文。";
  };
  message.onerror = ({ error }) => {
    if (token !== speechRequest || error === "canceled" || error === "interrupted") return;
    $("voice-status").textContent = "当前设备没有可用的英语语音。可以直接阅读英文。";
  };
  message.onend = () => {
    if (token === speechRequest) $("voice-status").textContent = "";
  };
  synth.speak(message);
}

function openAlbum() {
  const stamps = chapters.map((chapter, index) => {
    const earned = progressFor(index) === taskCount;
    const container = document.createElement(earned ? "details" : "div");
    container.className = "album-stamp";
    const title = document.createElement(earned ? "summary" : "div");
    title.className = "stamp-name";
    const icon = document.createElement("span");
    icon.className = "chapter-icon";
    icon.setAttribute("aria-hidden", "true");
    setIcon(icon, chapter);
    const name = document.createElement("span");
    name.textContent = chapter.stamp;
    const status = document.createElement("span");
    status.className = "stamp-note";
    status.textContent = earned ? "已收集" : `${progressFor(index)} / ${taskCount}`;
    title.append(icon, name, status);
    container.append(title);
    if (earned) {
      const recap = document.createElement("p");
      recap.className = "stamp-recap";
      recap.textContent = chapter.recap;
      recap.lang = "en";
      container.append(recap);
    }
    return container;
  });
  $("stamps").replaceChildren(...stamps);
  $("album").showModal();
}

$("submit").addEventListener("click", (event) => {
  const current = activeQuestion();
  if (!current) return;
  const { task, attempt } = current;
  if (attempt.done) {
    if (event.detail > 1) return;
    nextQuestion();
    return;
  }
  if (attempt.selection === null || (task.operation !== null && attempt.operation !== task.operation)) return;
  const key = keyFor(task.group, task.index);
  state.lastVersion[key] = task.version;
  if (choicesFor(task)[attempt.selection] !== task.answer) {
    if (!attempt.wrong.includes(attempt.selection)) attempt.wrong.push(attempt.selection);
    state.pending[key] = true;
    feedback = ["wrong", `再看看。 ${task.hint}`];
  } else {
    attempt.done = true;
    const clean = !attempt.usedHint && !attempt.wrong.length && !attempt.wrongOperation;
    if (state.view === "review" && clean) {
      delete state.pending[key];
      state.session.clean += 1;
    }
    const note = clean
      ? "办理成功！"
      : "办理成功，稍后换个情境再练一次。";
    feedback = ["right", `${note} ${task.hint}`];
    document.querySelector(".scene-picture").classList.add("is-stamping");
    playStampSound();
  }
  save();
  renderAttempt(current);
  renderOverview(task.group);
});

$("hint").addEventListener("click", () => {
  const current = activeQuestion();
  if (!current || current.attempt.done) return;
  const { attempt, task } = current;
  attempt.hintShown = !attempt.hintShown;
  if (attempt.hintShown) {
    attempt.usedHint = true;
    state.pending[keyFor(task.group, task.index)] = true;
    state.lastVersion[keyFor(task.group, task.index)] = task.version;
  }
  save();
  renderAttempt(current);
  renderOverview(task.group);
});

$("review-toggle").addEventListener("click", () => {
  state.view = state.view === "main" ? "review" : "main";
  if (state.view === "review" && state.session?.cursor === state.session?.queue.length) state.session = null;
  changeQuestion(true);
});

$("sound").addEventListener("click", () => {
  state.sound = !state.sound;
  save();
  renderOverview(activeQuestion()?.task.group ?? state.chapter);
});
$("listen").addEventListener("click", () => speak(.96));
$("listen-slow").addEventListener("click", () => speak(.75));
$("album-open").addEventListener("click", openAlbum);
$("album-close").addEventListener("click", () => $("album").close());
window.addEventListener("pagehide", stopVoice);
render();
