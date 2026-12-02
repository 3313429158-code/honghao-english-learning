"use strict";

const $ = (id) => document.getElementById(id);
const lines = $("lines");
const storageKey = "percent-detective-label-lab-v1";
const tasks = cases.flatMap((chapter, chapterIndex) =>
  chapter.challenges.map((question, number) => ({ chapter, chapterIndex, question, number }))
);
const rateFormat = new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 1 });
const mistakes = {
  basis: "基准量找错",
  compare: "比较量找错",
  switched: "换问后沿用原基准",
  equation: "列式选错"
};

function freshAttempt() {
  return { phase: "base", issues: [], assisted: false, feedback: "", wrong: "" };
}

function readProgress() {
  const initial = { position: 0, records: {}, attempt: freshAttempt(), rechecked: [], review: null };
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey));
    if (!stored || !Number.isInteger(stored.position) || stored.position < 0 || stored.position > tasks.length ||
        !stored.records || !Array.isArray(stored.attempt?.issues) || !["base", "compare", "equation", "done"].includes(stored.attempt.phase)) {
      return initial;
    }
    const records = {};
    tasks.forEach((_, position) => {
      const record = stored.records[position];
      if (Array.isArray(record?.issues)) records[position] = {
        issues: record.issues.filter((issue) => Object.hasOwn(mistakes, issue)),
        assisted: record.assisted === true
      };
    });
    const validId = (id) => Number.isInteger(id) && id >= 0 && id < tasks.length;
    const rechecked = Array.isArray(stored.rechecked) ? [...new Set(stored.rechecked.filter(validId))] : [];
    const saved = stored.review;
    const review = saved && Array.isArray(saved.ids) && saved.ids.length > 0 &&
      saved.ids.every(validId) && Number.isInteger(saved.index) && saved.index >= 0 && saved.index <= saved.ids.length ?
      { ids: saved.ids, index: saved.index } : null;
    return { position: stored.position, records, attempt: stored.attempt, rechecked, review };
  } catch {
    return initial;
  }
}

let state = readProgress();

function activeId() {
  return state.review ? state.review.ids[state.review.index] : state.position;
}

function pendingReview() {
  return tasks.flatMap((_, index) => state.records[index]?.assisted && !state.rechecked.includes(index) ? [index] : []);
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    // Browsers that block storage can still play the current session.
  }
}

function make(tag, text = "", className = "") {
  const element = document.createElement(tag);
  if (text) element.textContent = text;
  if (className) element.className = className;
  return element;
}

function showStops() {
  const completed = Object.keys(state.records).map(Number);
  $("stops").replaceChildren(...cases.map((chapter, index) => {
    const done = completed.filter((position) => tasks[position].chapterIndex === index).length;
    const item = make("li", chapter.name);
    if (tasks[activeId()]?.chapterIndex === index) item.setAttribute("aria-current", "step");
    item.append(make("small", done + "/" + chapter.challenges.length));
    return item;
  }));
}

function visibleRows({ chapter, question }) {
  return question.visible ? question.visible.map((id) => chapter.rows.find((row) => id === row.id)) : chapter.rows;
}

function displayRate(compare, base) {
  return rateFormat.format(compare.amount / base.amount * 100) + "%";
}

function showRows(task) {
  const { chapter, question, number } = task;
  const { phase, wrong } = state.attempt;
  const solved = phase === "done";
  const hasBase = phase !== "base";
  const rows = visibleRows(task).filter(row => !solved || [question.base, question.compare].includes(row.id));
  const revealLevel = number + Number(solved);
  const largest = Math.max(...rows.filter(row => (row.showFrom ?? 0) <= revealLevel).map(row => row.amount));
  const base = rows.find(row => row.id === question.base);

  lines.replaceChildren(...rows.map(row => {
    const baseChosen = hasBase && row.id === question.base;
    const compareChosen = solved && row.id === question.compare;
    const known = (row.showFrom ?? 0) <= revealLevel;
    const locked = solved || baseChosen;
    const item = make(locked ? "div" : "button", "", "lab-line");
    if (!locked) {
      item.type = "button";
      item.dataset.row = row.id;
    }
    item.classList.toggle("has-base", baseChosen);
    item.classList.toggle("has-compare", compareChosen);
    item.classList.toggle("needs-check", row.id === wrong);

    const value = known ? row.amount + " " + chapter.unit : "？" + chapter.unit;
    if (!locked) item.setAttribute("aria-label", row.name + "，" + value);
    const lineTop = make("span", "", "line-top");
    const desc = make("span", row.name, "line-desc");
    desc.append(make("span", value, "line-amount"));
    lineTop.append(desc);
    if (baseChosen) lineTop.append(make("span", "100%", "token"));
    if (compareChosen) lineTop.append(make("span", displayRate(row, base), "relative"));
    item.append(lineTop);

    if (solved && known) {
      const track = make("span", "", "line-track");
      track.setAttribute("aria-hidden", "true");
      const fill = make("span", "", "line-fill");
      fill.style.width = row.amount / largest * 100 + "%";
      track.append(fill);
      item.append(track);
    }
    return item;
  }));
}

function showFeedback(task) {
  const { chapter, question } = task;
  const { phase, feedback, wrong } = state.attempt;
  const panel = $("lab-feedback");
  const base = chapter.rows.find((row) => row.id === question.base);
  const compare = chapter.rows.find((row) => row.id === question.compare);
  const rate = displayRate(compare, base);

  panel.className = "lab-feedback";
  if (phase === "done") {
    const calculated = question.calculation ?? (compare.amount + " ÷ " + base.amount + " = " + rate);
    panel.replaceChildren(make("strong", calculated), document.createTextNode(question.explanation));
    panel.classList.add("done");
    return;
  }

  const wrongMessages = {
    switched: "这个量是上一问的标准。换个问法，重新找一次。",
    basis: wrong === question.compare ? "这个量要拿来比较。先找题目拿谁作标准。" : question.basisHint,
    compare: wrong === question.base ? "这条线段已经贴了 100%。" + question.amountHint : question.amountHint,
    hint: phase === "base" ? question.basisHint : question.amountHint
  };
  panel.textContent = wrongMessages[feedback] ?? "";
  if (feedback && feedback !== "hint") panel.classList.add("warning");
}

function showComparison({ chapter, question, number }) {
  const comparison = $("question-compare");
  const panel = $("lab-compare");
  panel.hidden = state.attempt.phase !== "done" || number === 0;
  panel.open = false;
  if (panel.hidden) return;

  const rowFor = (id) => chapter.rows.find((row) => row.id === id);
  const prior = question.compareTo ?? number - 1;
  const priorTitle = prior === number - 1 ? "上一问" : "第 " + (prior + 1) + " 问";
  const cards = [[priorTitle, chapter.challenges[prior]], ["这一问", question]].map(([title, item]) => {
    const base = rowFor(item.base);
    const compared = rowFor(item.compare);
    const card = make("div");
    card.append(make("strong", title), make("span", base.name + " " + base.amount + " " + chapter.unit + "是 100%"),
      make("span", compared.amount + " " + chapter.unit + "占 " + displayRate(compared, base)));
    return card;
  });
  comparison.replaceChildren(...cards);
}

function showTask(task) {
  const { chapter, question } = task;
  const { phase, feedback } = state.attempt;
  const solved = phase === "done";
  const review = state.review;
  $("chapter-name").textContent = chapter.name;
  $("challenge-count").textContent = (review ? "回练 " : "第 ") +
    ((review?.index ?? state.position) + 1) + " / " + (review?.ids.length ?? tasks.length) + " 问";
  $("scenario").textContent = chapter.story;
  $("prompt").textContent = question.prompt;
  const base = chapter.rows.find(row => row.id === question.base);
  $("lab-instruction").textContent = {
    base: "第 1 步　点一下，哪个量是 100%？",
    compare: question.calculation ? "第 2 步　点题目要求的那一项。" : "第 2 步　点要和「" + base.name + "」比较的那一项。",
    done: "✓ 这一问答对了"
  }[phase];
  $("lab-instruction").dataset.phase = phase;
  $("lab-hint").hidden = solved;
  $("lab-hint").textContent = feedback === "hint" ? "收起提示" : "看提示";
  const last = review ? review.index + 1 === review.ids.length : state.position + 1 === tasks.length;
  $("lab-next").hidden = !solved;
  $("lab-next").textContent = last ? "查看结果" : "下一问";
  showRows(task);
  showFeedback(task);
  showComparison(task);
}

function showSummary() {
  const records = Object.values(state.records);
  const independent = records.filter((record) => !record.assisted).length;
  const pending = pendingReview();
  $("lab-summary-result").textContent = "首轮完成 " + records.length + " 问，独立答对 " + independent + " 问。" +
    (state.rechecked.length ? "已独立补过 " + state.rechecked.length + " 问。" : "");
  $("retry").hidden = pending.length === 0;
  $("retry").textContent = "回练 " + pending.length + " 问";
  $("lab-record").replaceChildren(...Object.entries(mistakes).map(([kind, label]) => {
    const row = make("div");
    const count = records.filter((record) => record.issues.includes(kind)).length;
    row.append(make("dt", label), make("dd", count + " 问"));
    return row;
  }));
}

function render(focus = false) {
  const task = tasks[activeId()];
  $("task").hidden = !task;
  $("lab-summary").hidden = Boolean(task);
  showStops();
  if (task) {
    showTask(task);
    if (focus) $("prompt").focus();
  } else {
    showSummary();
    if (focus) $("lab-summary-title").focus();
  }
}

function finishAttempt(attempt) {
  const id = activeId();
  attempt.phase = "done";
  if (state.review) {
    if (!attempt.assisted && !state.rechecked.includes(id)) state.rechecked.push(id);
  } else {
    state.records[id] = { issues: attempt.issues, assisted: attempt.assisted };
  }
}

function markWrong(attempt, difference, chosen) {
  if (!attempt.issues.includes(difference)) attempt.issues.push(difference);
  attempt.wrong = chosen;
  attempt.feedback = difference;
  attempt.assisted = true;
}

function choose(id) {
  const task = tasks[activeId()];
  if (!task) return;
  const { phase } = state.attempt;
  if (!["base", "compare"].includes(phase) || !visibleRows(task).some((row) => row.id === id)) return;
  const expected = phase === "base" ? task.question.base : task.question.compare;
  const attempt = state.attempt;
  if (id === expected) {
    attempt.wrong = "";
    attempt.feedback = "";
    if (phase === "base") attempt.phase = "compare";
    else finishAttempt(attempt);
  } else {
    const previous = tasks[activeId() - 1];
    const carry = phase === "base" && task.number > 0 && previous.question.base === id;
    const error = phase === "compare" ? "compare" : carry ? "switched" : "basis";
    markWrong(attempt, error, id);
  }
  save();
  render();
  if (attempt.phase === "done") {
    $("lab-next").focus();
  } else if (id !== expected) {
    lines.querySelector('[data-row="' + id + '"]').focus({ preventScroll: true });
  } else {
    $("lab-instruction").focus();
  }
}

lines.addEventListener("click", (event) => {
  const row = event.target.closest("button[data-row]");
  if (row) choose(row.dataset.row);
});

$("lab-hint").addEventListener("click", () => {
  const attempt = state.attempt;
  if (attempt.phase === "done") return;
  attempt.feedback = attempt.feedback === "hint" ? "" : "hint";
  if (attempt.feedback) attempt.assisted = true;
  save();
  showTask(tasks[activeId()]);
});
$("lab-next").addEventListener("click", () => {
  if (state.attempt.phase !== "done") return;
  if (state.review) state.review.index += 1;
  else state.position += 1;
  state.attempt = freshAttempt();
  save();
  render(true);
});
$("retry").addEventListener("click", () => {
  const ids = pendingReview();
  if (!ids.length) return;
  state.review = { ids, index: 0 };
  state.attempt = freshAttempt();
  save();
  render(true);
});
$("again").addEventListener("click", () => {
  state = { position: 0, records: {}, attempt: freshAttempt(), rechecked: [], review: null };
  save();
  render(true);
});

// The former calculation phase was reached after both quantities were found.
if (state.attempt.phase === "equation" && tasks[activeId()]) {
  finishAttempt(state.attempt);
  save();
}
render();
