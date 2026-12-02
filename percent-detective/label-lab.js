"use strict";

const $ = (id) => document.getElementById(id);
const token = $("token");
const dock = $("tag-dock");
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
let dragging = false;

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
  const rows = visibleRows(task);
  const solved = phase === "done";
  const hasBase = phase !== "base";
  const hasCompare = solved || phase === "equation";
  const revealLevel = number + Number(solved);
  const largest = Math.max(...rows.filter((row) => (row.showFrom ?? 0) <= revealLevel).map((row) => row.amount));
  const base = rows.find((row) => row.id === question.base);

  $("dock-message").textContent = {
    base: "拖动标签，或点一下要贴的线段。",
    compare: "100% 已贴好。现在点要拿来比较的量。",
    equation: "两个量都找到了。试试用它们列式。",
    done: "已找出这问的数量关系。下一问重新贴一次。"
  }[phase];
  token.draggable = !hasBase;
  if (!hasBase) dock.prepend(token);

  lines.replaceChildren(...rows.map((row) => {
    const baseChosen = hasBase && row.id === question.base;
    const compareChosen = hasCompare && row.id === question.compare;
    const known = (row.showFrom ?? 0) <= revealLevel;
    const button = make("button", "", "lab-line");
    button.type = "button";
    button.dataset.row = row.id;
    button.disabled = hasCompare;
    button.classList.toggle("has-base", baseChosen);
    button.classList.toggle("has-compare", compareChosen);
    button.classList.toggle("needs-check", row.id === wrong);
    const value = known ? row.amount + " " + chapter.unit : "？" + chapter.unit;
    button.setAttribute("aria-label", row.name + " " + value +
      (baseChosen ? "，单位一，100%" : compareChosen ? solved ? "，" + displayRate(row, base) : "，比较量" : ""));

    const lineTop = make("span", "", "line-top");
    const desc = make("span", row.name, "line-desc");
    desc.append(make("span", value, "line-amount"));
    const badges = make("span", "", "line-badges");
    if (baseChosen) badges.append(token);
    if (compareChosen) badges.append(make("span", solved ? displayRate(row, base) : "比较量", "relative"));
    lineTop.append(desc, badges);
    const track = make("span", "", "line-track");
    track.setAttribute("aria-hidden", "true");
    const fill = make("span", "", known ? "line-fill" : "line-fill unknown");
    if (known) fill.style.width = row.amount / largest * 100 + "%";
    track.append(fill);
    button.append(lineTop, track);
    return button;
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
    equation: question.check?.hint,
    hint: phase === "base" ? question.basisHint : phase === "equation" ? question.check.hint : question.amountHint
  };
  panel.textContent = wrongMessages[feedback] ?? (phase === "compare" ? "这一问把「" + base.name + "」当作 100%。" : "");
  if (feedback && feedback !== "hint") panel.classList.add("warning");
}

function showEquation(question) {
  const { phase, wrong } = state.attempt;
  const check = question.check;
  const visible = check && phase === "equation";
  $("equation-check").hidden = !visible;
  if (!visible) return;

  $("equation-choices").replaceChildren(...check.choices.map((expression, index) => {
    const button = make("button", expression);
    button.type = "button";
    button.classList.toggle("needs-check", wrong === index);
    button.addEventListener("click", () => chooseEquation(index));
    return button;
  }));
}

function showComparison({ chapter, question, number }) {
  const comparison = $("question-compare");
  comparison.hidden = state.attempt.phase !== "done" || number === 0;
  if (comparison.hidden) return;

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
  const { chapter, question, number } = task;
  const { phase, feedback } = state.attempt;
  $("chapter-name").textContent = chapter.name;
  const review = state.review;
  $("challenge-count").textContent = (review ? "回练 " : "第 ") +
    ((review?.index ?? state.position) + 1) + " / " + (review?.ids.length ?? tasks.length) + " 问";
  $("scenario").textContent = chapter.story;
  $("prompt").textContent = question.prompt;
  $("field-title").textContent = number === 0 ? "两步找关系" : "同一个情境，换个问法";
  $("field-main").textContent = phase === "equation" ? "先看哪条线段贴了 100%。" :
    phase === "compare" ? "把题目问到的那个量再点出来。" : "先找谁是 100%，再选用来比较的量。";
  $("field-detail").textContent = phase === "equation" ? "算“是它的百分之几”时，就除以贴了 100% 的量。" : phase === "compare" ? "找整个数量、两者相差的量，还是某一部分？" : "拿来作比较标准的量叫单位“1”，在图上贴 100%。";
  $("lab-hint").disabled = phase === "done";
  $("lab-hint").textContent = feedback && phase !== "done" ? "收起提示" : "看提示";
  $("lab-next").disabled = phase !== "done";
  const last = review ? review.index + 1 === review.ids.length : state.position + 1 === tasks.length;
  $("lab-next").textContent = last ? "查看结果" : review ? "下一道回练" :
    tasks[state.position + 1]?.chapterIndex === task.chapterIndex ? "换一个问法" : "下一组";
  showRows(task);
  showEquation(question);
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

function chooseEquation(index) {
  const attempt = state.attempt;
  if (attempt.phase !== "equation") return;
  const check = tasks[activeId()].question.check;
  if (index === check.correct) {
    attempt.feedback = "";
    attempt.wrong = "";
    finishAttempt(attempt);
  } else {
    markWrong(attempt, "equation", index);
  }
  save();
  render();
  if (attempt.phase === "done") $("lab-next").focus({ preventScroll: true });
  else $("equation-choices").children[index].focus({ preventScroll: true });
}

function choose(id, fromDrag = false) {
  const task = tasks[activeId()];
  if (!task) return;
  const { phase } = state.attempt;
  if (!["base", "compare"].includes(phase) || (fromDrag && phase !== "base") || !visibleRows(task).some((row) => row.id === id)) return;
  const expected = phase === "base" ? task.question.base : task.question.compare;
  const attempt = state.attempt;
  if (id === expected) {
    attempt.wrong = "";
    attempt.feedback = "";
    if (phase === "base") attempt.phase = "compare";
    else if (task.question.check) attempt.phase = "equation";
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
    $("lab-next").focus({ preventScroll: true });
  } else if (attempt.phase === "equation") {
    $("equation-title").focus();
  } else if (id !== expected) {
    lines.querySelector('[data-row="' + id + '"]').focus({ preventScroll: true });
  } else {
    lines.querySelector(".lab-line:not(.has-base)")?.focus({ preventScroll: true });
  }
}

lines.addEventListener("click", (event) => {
  const row = event.target.closest(".lab-line");
  if (row) choose(row.dataset.row);
});

token.addEventListener("dragstart", (event) => {
  if (state.attempt.phase !== "base") {
    event.preventDefault();
    return;
  }
  dragging = true;
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", "100%");
  token.classList.add("active-drag");
});
token.addEventListener("dragend", () => {
  dragging = false;
  token.classList.remove("active-drag");
  lines.querySelector(".drag-target")?.classList.remove("drag-target");
});
lines.addEventListener("dragover", (event) => {
  if (!dragging) return;
  const row = event.target.closest(".lab-line");
  if (!row) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = "move";
  if (!row.classList.contains("drag-target")) {
    lines.querySelector(".drag-target")?.classList.remove("drag-target");
    row.classList.add("drag-target");
  }
});
lines.addEventListener("dragleave", (event) => {
  const row = event.target.closest(".lab-line");
  if (row && !row.contains(event.relatedTarget)) row.classList.remove("drag-target");
});
lines.addEventListener("drop", (event) => {
  const row = event.target.closest(".lab-line");
  if (!dragging || !row) return;
  event.preventDefault();
  dragging = false;
  token.classList.remove("active-drag");
  choose(row.dataset.row, true);
});

$("lab-hint").addEventListener("click", () => {
  const attempt = state.attempt;
  if (attempt.phase === "done") return;
  attempt.feedback = attempt.feedback ? "" : "hint";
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

render();
