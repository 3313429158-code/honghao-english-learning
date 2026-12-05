import {chapters, mainCount, reviewIds, taskFor} from "./tasks.js";
import {playWord, stopAudio} from "./audio.js";

const key = "miaosang/wax-silent-letters/1";
const el = id => document.getElementById(id);
const modes = [...document.querySelectorAll("[data-mode]")];
const board = el("board");
const sentence = el("sentence");
const check = el("check");
const next = el("next");
const reset = el("reset");
const skip = el("skip");
const hintToggle = el("hint-toggle");
const feedback = el("feedback");
const print = el("print");
const guide = el("guide");
const play = el("play");
const audioStatus = el("audio-status");

function emptyState() {
  return {
    mode: "main",
    main: {at: 0, draft: null},
    review: {at: 0, order: [], draft: null},
    all: {at: 0, draft: null},
    pending: [],
  };
}

function reportStorage() {
  el("storage-note").hidden = false;
  el("storage-note").textContent = "本页可以练习。浏览器的进度保存目前不可用。";
}

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    if (data && ["main", "review", "all"].includes(data.mode) &&
        data.main && data.review && data.all && Array.isArray(data.pending)) return data;
  } catch {
    reportStorage();
  }
  return emptyState();
}

const state = load();
const run = () => state[state.mode];
const draft = () => run().draft;
let task;
let cells = [];
let stroke;
let playing = false;

function save() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    reportStorage();
  }
}

function orderForMode() {
  if (state.mode === "main") return null;
  return state.mode === "review" ? state.review.order : reviewIds;
}

function currentId() {
  const {at} = run();
  if (state.mode === "main") return at < mainCount ? at * 3 : undefined;
  return orderForMode()[at];
}

function total() {
  return orderForMode()?.length ?? mainCount;
}

function orderReview() {
  state.review = {at: 0, order: [...state.pending], draft: null};
}

function queueVariants() {
  const ids = state.mode === "main" ? [task.id + 1, task.id + 2] : [task.id];
  for (const id of ids) {
    if (!state.pending.includes(id)) state.pending.push(id);
  }
}

function updateAudio(text, busy) {
  playing = busy;
  play.dataset.playing = String(busy);
  el("play-text").textContent = busy ? "停止播放" : "听单词";
  audioStatus.textContent = text;
}

function clearAudio() {
  stopAudio();
  updateAudio("", false);
}

function updateCount() {
  const progress = el("bar");
  progress.max = Math.max(total(), 1);
  progress.value = run().at + Number(Boolean(draft()?.done));
  progress.setAttribute("aria-label", state.mode === "review" ? "本轮回练进度" : "已完成题数");
  el("chapter").textContent = state.mode === "main" ? (task ? chapters[task.chapter] : "主练") : state.mode === "review" ? "错题回练" : "全部回练";
  el("count").textContent = task ? "第 " + (run().at + 1) + " / " + total() + (state.mode === "main" ? " 关" : " 题") : total() + " 题";
  el("pending").textContent = state.pending.length;
  for (const button of modes) button.setAttribute("aria-pressed", String(button.dataset.mode === state.mode));
}

function showDraft() {
  const current = draft();
  for (const [index, cell] of cells.entries()) {
    cell.setAttribute("aria-pressed", String(current.marks.includes(index)));
    cell.disabled = current.done;
  }
  el("selection").textContent = current.marks.length + " 格";
  reset.disabled = current.done || current.marks.length === 0;
  hintToggle.hidden = current.done && !current.hint;
  hintToggle.setAttribute("aria-expanded", String(current.hint));
  hintToggle.textContent = current.hint ? "收起提示" : "看提示";
  el("hint").hidden = !current.hint;
  el("hint").textContent = current.hint ? task.pattern.why : "";
  feedback.dataset.kind = current.kind;
  feedback.textContent = current.message;
  print.hidden = !current.done;
  el("printed-word").textContent = current.done ? task.word : "";
  check.disabled = current.marks.length === 0 || current.done;
  check.hidden = current.done;
  next.hidden = !current.done;
  next.textContent = run().at + 1 === total() ? "查看结果" : state.mode === "main" ? "下一关" : "下一题";
  skip.hidden = state.mode !== "review" || current.done;
  updateCount();
  save();
}

function updateMark(index, marked) {
  const current = draft();
  if (!current || current.done || current.marks.includes(index) === marked) return;
  current.marks = marked ? [...current.marks, index] : current.marks.filter(value => value !== index);
  if (current.kind === "warn") {
    current.kind = "";
    current.message = "刮痕已更新，可以再检查。";
  }
  showDraft();
}

function positionFrom(target) {
  const tile = target?.closest("button.letter");
  return tile && board.contains(tile) ? Number(tile.dataset.index) : null;
}

board.addEventListener("pointerdown", event => {
  if (event.button !== 0 || stroke || !task || draft().done) return;
  const index = positionFrom(event.target);
  if (index === null) return;
  stroke = {id: event.pointerId, mark: !draft().marks.includes(index), seen: new Set([index])};
  board.setPointerCapture(event.pointerId);
  updateMark(index, stroke.mark);
});
board.addEventListener("pointermove", event => {
  if (!stroke || event.pointerId !== stroke.id) return;
  const index = positionFrom(document.elementFromPoint(event.clientX, event.clientY));
  if (index === null || stroke.seen.has(index)) return;
  stroke.seen.add(index);
  updateMark(index, stroke.mark);
});
for (const name of ["pointerup", "pointercancel", "lostpointercapture"]) {
  board.addEventListener(name, event => {
    if (stroke?.id === event.pointerId) stroke = null;
  });
}
board.addEventListener("click", event => {
  if (event.detail !== 0 || !task) return;
  const index = positionFrom(event.target);
  if (index !== null) updateMark(index, !draft().marks.includes(index));
});

function renderWord() {
  const strong = document.createElement("strong");
  const match = new RegExp("\\b" + task.word + "\\b", "i").exec(task.sentence);
  strong.textContent = match[0];
  sentence.replaceChildren(task.sentence.slice(0, match.index), strong, task.sentence.slice(match.index + match[0].length));
  el("meaning").textContent = task.meaning;
  cells = [...task.word].map((letter, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "letter";
    button.dataset.index = index;
    button.textContent = letter;
    button.setAttribute("aria-label", "第 " + (index + 1) + " 格 " + letter);
    return button;
  });
  board.replaceChildren(...cells);
}

function renderFinish(focus) {
  const title = el("finish-title");
  const copy = el("finish-copy");
  const action = el("finish-action");
  const pending = state.pending.length;
  if (state.mode === "main") {
    title.textContent = "24 张彩蜡板印好了";
    copy.textContent = pending ? "有 " + pending + " 道换词题等你独立刮印。" : "你还可以用另外 48 个单词练习。";
  } else if (state.mode === "all") {
    title.textContent = "48 张换词板印好了";
    copy.textContent = pending ? "还有 " + pending + " 道题可在错题区复练。" : "本轮换词练习已完成。";
  } else {
    title.textContent = pending ? "这一轮回练结束" : "当前没有待回练的题";
    copy.textContent = pending ? "还有 " + pending + " 道待巩固题。独立刮对后，这道题就会移出错题区。" : "主练中刮错或看过提示的词，会换两个新词回到这一区。";
  }
  action.textContent = pending ? (state.mode === "review" ? "再做待巩固题" : "打开错题回练") : state.mode === "all" ? "重做全部回练" : "打开全部回练";
  if (focus) title.focus();
}

function showTask(focus = false) {
  clearAudio();
  stroke = null;
  guide.open = false;
  const id = currentId();
  task = id === undefined ? null : taskFor(id);
  el("desk").hidden = !task;
  el("finish").hidden = Boolean(task);
  if (!task) {
    renderFinish(focus);
    updateCount();
    save();
    return;
  }
  if (draft()?.id !== id) {
    run().draft = {id, marks: [], done: false, hint: false, assisted: false, kind: "", message: ""};
  }
  renderWord();
  showDraft();
  if (focus) sentence.focus();
}

function advance() {
  run().at += 1;
  run().draft = null;
  showTask(true);
}

for (const button of modes) {
  button.addEventListener("click", () => {
    const mode = button.dataset.mode;
    if (mode === state.mode) return;
    if (mode === "review" && state.review.order[state.review.at] === undefined) orderReview();
    state.mode = mode;
    showTask(true);
  });
}

play.addEventListener("click", () => {
  if (playing) {
    stopAudio();
    updateAudio("已停止。", false);
  } else if (task) {
    playWord(task, updateAudio);
  }
});
window.addEventListener("pagehide", clearAudio);

reset.addEventListener("click", () => {
  const current = draft();
  if (current.done) return;
  current.marks = [];
  current.message = "刮痕复原了。再听一遍，选出静音位置。";
  current.kind = "";
  showDraft();
});

hintToggle.addEventListener("click", () => {
  const current = draft();
  current.hint = !current.hint;
  if (current.hint && !current.done) {
    current.assisted = true;
    queueVariants();
  }
  showDraft();
});

check.addEventListener("click", () => {
  const current = draft();
  if (!current.marks.length || current.done) return;
  const extra = current.marks.find(index => !task.skipped.includes(index));
  const missing = task.skipped.filter(index => !current.marks.includes(index));
  if (extra !== undefined || missing.length) {
    current.assisted = true;
    queueVariants();
    current.kind = "warn";
    current.message = extra !== undefined
      ? "第 " + (extra + 1) + " 格 " + task.word[extra] + " 要留着。再听一遍。" + task.pattern.cue
      : "还少刮 " + missing.length + " 格。" + task.pattern.cue;
    showDraft();
    return;
  }

  current.done = true;
  current.kind = "ok";
  if (!current.assisted && state.mode !== "main") {
    state.pending = state.pending.filter(id => id !== task.id);
  }
  current.message = task.pattern.why + (current.assisted ? (state.mode === "main" ? " 已安排两道换词回练。" : " 稍后还可独立再练。") : "");
  showDraft();
  next.focus({preventScroll: true});
});
next.addEventListener("click", () => {
  if (draft()?.done) advance();
});
skip.addEventListener("click", () => {
  if (state.mode === "review" && !draft()?.done) advance();
});
el("finish-action").addEventListener("click", () => {
  if (state.pending.length) {
    orderReview();
    state.mode = "review";
  } else {
    if (state.mode === "all") state.all = {at: 0, draft: null};
    state.mode = "all";
  }
  showTask(true);
});

showTask();
