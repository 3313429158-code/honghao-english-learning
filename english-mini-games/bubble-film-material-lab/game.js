import {chapters, mainCount, taskFor, tests, transferIds} from "./tasks.js";

const STORAGE_KEY = "miaosang/bubble-film-material-lab/1";
const byId = id => document.getElementById(id);
const modeButtons = [...document.querySelectorAll("[data-mode]")];
const sampleButtons = [...document.querySelectorAll("[data-sample]")];
const testButtons = [...document.querySelectorAll("[data-test-action]")];
const apparatus = byId("apparatus");
const probe = byId("probe");
const prompt = byId("prompt");
const hint = byId("hint");
const hintToggle = byId("hint-toggle");
const records = byId("records");
const recordCount = byId("record-count");
const recordLines = byId("record-lines");
const description = byId("observation");
const submit = byId("submit");
const next = byId("next");
const skip = byId("skip");
const feedback = byId("feedback");
const letters = ["A", "B", "C"];

function startState() {
  return {
    mode: "main",
    main: {index: 0, draft: null},
    review: {index: 0, order: [], draft: null},
    all: {index: 0, draft: null},
    pending: [],
  };
}

function storageUnavailable() {
  byId("storage-note").hidden = false;
  byId("storage-note").textContent = "此浏览器的进度存储暂不可用。本页仍可练习，刷新后从头开始。";
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && ["main", "review", "all"].includes(saved.mode) &&
        saved.main && saved.review && saved.all && Array.isArray(saved.pending)) {
      return saved;
    }
  } catch {
    storageUnavailable();
  }
  return startState();
}

let state = load();
let task;

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    storageUnavailable();
  }
}

function currentRun() {
  return state[state.mode];
}

function draft() {
  return currentRun().draft;
}

function taskId() {
  const run = currentRun();
  if (state.mode === "main") return run.index < mainCount ? run.index * 3 : undefined;
  return (state.mode === "review" ? run.order : transferIds)[run.index];
}

function refreshReviewOrder() {
  state.review = {index: 0, order: [...state.pending], draft: null};
}

function changeMode(mode) {
  if (state.mode === mode) return;
  if (mode === "review" && taskIdForReview() === undefined) refreshReviewOrder();
  state.mode = mode;
  showTask(true);
}

function taskIdForReview() {
  return state.review.order[state.review.index];
}

function queueMiss() {
  const ids = state.mode === "main" ? [task.id + 1, task.id + 2] : [task.id];
  for (const id of ids) {
    if (!state.pending.includes(id)) state.pending.push(id);
  }
}

function setFeedback(kind, text) {
  draft().kind = kind;
  draft().feedback = text;
}

function requirementText(index, value) {
  const test = tests[index];
  return test.acts[Number(value)] + "（" + test.results[Number(value)] + "）";
}

function renderProgress() {
  const mode = state.mode;
  const run = currentRun();
  const count = mode === "main" ? mainCount : mode === "review" ? run.order.length : transferIds.length;
  byId("tally").textContent = task ? (mode === "main" ? "第 " : "") + (run.index + 1) + " / " + count + (mode === "main" ? " 关" : " 题") : count ? count + " / " + count : "0 题";
  byId("chapter").textContent = mode === "main" ? (task ? chapters[task.chapter] : "主练") : mode === "all" ? "全部回练" : "错题回练";
  const progress = byId("progress");
  progress.setAttribute("aria-label", mode === "review" ? "本轮回练进度" : "已完成题数");
  progress.max = Math.max(count, 1);
  progress.value = run.index + Number(Boolean(run.draft?.passed));
  byId("pending-count").textContent = state.pending.length;
  for (const button of modeButtons) button.setAttribute("aria-pressed", String(button.dataset.mode === mode));
}

function renderEvidence() {
  const data = draft();
  const body = document.createDocumentFragment();
  let measurements = 0;
  for (const [sample, evidence] of data.evidence.entries()) {
    const row = document.createElement("tr");
    const label = document.createElement("th");
    label.scope = "row";
    label.textContent = "样片 " + letters[sample];
    row.append(label);
    for (const [test, checked] of evidence.entries()) {
      const cell = document.createElement("td");
      const result = task.samples[sample][test];
      cell.textContent = checked ? tests[test].results[Number(result)] : "未试";
      if (checked) measurements += 1;
      row.append(cell);
    }
    body.append(row);
  }
  recordLines.replaceChildren(body);
  recordCount.textContent = "(" + measurements + ")";
}

function renderApparatus(animate) {
  const data = draft();
  const {selected, experiment, passed} = data;
  const name = selected === null ? "" : "样片 " + letters[selected];
  const experimentValue = experiment === null ? "" : String(task.samples[selected][experiment]);

  delete apparatus.dataset.motion;
  if (animate) void apparatus.offsetWidth;
  apparatus.dataset.test = passed ? "sent" : selected === null ? "idle" : experiment === null ? "ready" : String(experiment);
  apparatus.dataset.result = experimentValue;
  probe.className = "swatch tone-" + (selected ?? 0);
  if (animate) apparatus.dataset.motion = "on";

  if (passed) description.textContent = name + " 已装进交货盒";
  else if (selected === null) description.textContent = "先把一块样片放上台";
  else if (experiment === null) description.textContent = name + " 已就位，选择一项试验";
  else description.textContent = name + " · " + tests[experiment].results[Number(experimentValue === "true")];
}

function renderDraft(animate = false) {
  const data = draft();
  for (const [index, button] of sampleButtons.entries()) {
    button.setAttribute("aria-pressed", String(index === data.selected));
    button.disabled = data.passed;
  }
  for (const [index, button] of testButtons.entries()) {
    button.disabled = data.selected === null || data.passed;
    button.setAttribute("aria-pressed", String(index === data.experiment));
  }
  hint.hidden = !data.hintOpen;
  hintToggle.setAttribute("aria-expanded", String(data.hintOpen));
  hintToggle.textContent = data.hintOpen ? "收起词义提示" : "查看词义提示";
  hintToggle.disabled = data.passed && !data.hintOpen;
  hint.textContent = "本单词义　" + task.required.map(index => requirementText(index, task.goal[index])).join("、");
  feedback.textContent = data.feedback;
  feedback.dataset.kind = data.kind;
  submit.hidden = data.passed;
  submit.disabled = data.selected === null || data.passed;
  next.hidden = !data.passed;
  next.textContent = data.passed && isLast() ? "查看结果" : state.mode === "main" ? "下一关" : "下一题";
  skip.hidden = state.mode !== "review" || data.passed;
  renderProgress();
  renderApparatus(animate);
  renderEvidence();
  save();
}

function isLast() {
  const run = currentRun();
  const mode = state.mode;
  const total = mode === "main" ? mainCount : mode === "review" ? run.order.length : transferIds.length;
  return run.index + 1 >= total;
}

function renderFinish() {
  const title = byId("finish-title");
  const copy = byId("finish-copy");
  const action = byId("finish-action");
  const pending = state.pending.length;
  const mode = state.mode;
  if (mode === "main") {
    title.textContent = "24 份工单已交齐";
    copy.textContent = pending ? "有 " + pending + " 道换情境题等你回练。" : "可以去全部回练，试试其他 48 份工单。";
  } else if (mode === "all") {
    title.textContent = "48 份换情境工单已交齐";
    copy.textContent = pending ? "还有 " + pending + " 道题可以独立再试一次。" : "这一轮的材料试验全部完成。";
  } else {
    title.textContent = pending ? "这一轮回练完成" : "当前没有待回练的题";
    copy.textContent = pending ? "还有 " + pending + " 道待巩固题。独立交付正确的样片，就能把这道题移出回练。" : "主练里答错或看过提示的知识点，会在这里换一份工单再练。";
  }
  action.textContent = pending ? (mode === "review" ? "再练待巩固题" : "开始错题回练") : mode === "all" ? "重做全部回练" : "打开全部回练";
}

function showTask(focus = false) {
  const id = taskId();
  const run = currentRun();
  task = id === undefined ? null : taskFor(id);
  byId("work").hidden = !task;
  byId("finish").hidden = Boolean(task);
  if (!task) {
    renderProgress();
    renderFinish();
    save();
    if (focus) byId("finish-title").focus();
    return;
  }

  if (run.draft?.id !== id) {
    run.draft = {
      id, selected: null, experiment: null,
      evidence: Array.from({length: 3}, () => [false, false, false]),
      hintOpen: false, assisted: false, passed: false,
      feedback: "完成需要的试验，再交付当前样片。", kind: "",
      recordsOpen: false,
    };
  }
  byId("ticket-name").textContent = task.title;
  prompt.textContent = task.prompt;
  records.open = draft().recordsOpen;
  renderDraft();
  if (focus) prompt.focus();
}

function nextTask() {
  const run = currentRun();
  run.index += 1;
  run.draft = null;
  showTask(true);
}

for (const button of modeButtons) button.addEventListener("click", () => changeMode(button.dataset.mode));
for (const [index, button] of sampleButtons.entries()) {
  button.addEventListener("click", () => {
    const data = draft();
    if (data.passed || data.selected === index) return;
    data.selected = index;
    data.experiment = null;
    setFeedback("", "读工单，试验当前样片。");
    renderDraft();
  });
}
for (const [index, button] of testButtons.entries()) {
  button.addEventListener("click", () => {
    const data = draft();
    if (data.selected === null || data.passed) return;
    data.evidence[data.selected][index] = true;
    data.experiment = index;
    renderDraft(true);
  });
}
records.querySelector("summary").addEventListener("click", event => {
  event.preventDefault();
  records.open = !records.open;
  draft().recordsOpen = records.open;
  save();
});
hintToggle.addEventListener("click", () => {
  const data = draft();
  data.hintOpen = !data.hintOpen;
  if (data.hintOpen && !data.passed) {
    data.assisted = true;
    queueMiss();
  }
  renderDraft();
});

submit.addEventListener("click", () => {
  const data = draft();
  if (data.selected === null || data.passed) return;
  const missing = task.required.filter(index => !data.evidence[data.selected][index]);
  if (missing.length) {
    const available = tests.filter((_, index) => !data.evidence[data.selected][index]).map(test => test.name);
    setFeedback("error", "这块样片的证据还不够。未做的试验有" + available.join("、") + "。再读一遍工单，补做能验证要求的试验。");
    renderDraft();
    return;
  }

  const sample = task.samples[data.selected];
  const wrong = task.required.filter(index => sample[index] !== task.goal[index]);
  if (wrong.length) {
    data.assisted = true;
    queueMiss();
    const index = wrong[0];
    const expected = requirementText(index, task.goal[index]);
    const observed = tests[index].results[Number(sample[index])];
    setFeedback("error", "样片 " + letters[data.selected] + " 的" + tests[index].name + "结果是「" + observed + "」。工单要求 " + expected + "，换一块样片试试。");
    renderDraft();
    return;
  }

  data.passed = true;
  if (state.mode !== "main" && !data.assisted) {
    state.pending = state.pending.filter(id => id !== task.id);
  }
  const matched = task.required.map(index => requirementText(index, sample[index])).join("、");
  const reviewMessage = data.assisted ? (state.mode === "main" ? " 已加入两道换情境回练。" : " 这次查过提示或试错，稍后独立再练。") : "";
  setFeedback("success", "交付成功！已验证：" + matched + "。" + reviewMessage);
  renderDraft(true);
  next.focus({preventScroll: true});
});
next.addEventListener("click", () => {
  if (draft()?.passed) nextTask();
});
skip.addEventListener("click", () => {
  if (state.mode === "review" && !draft()?.passed) nextTask();
});
byId("finish-action").addEventListener("click", () => {
  if (state.pending.length) {
    refreshReviewOrder();
    state.mode = "review";
  } else {
    if (state.mode === "all") state.all = {index: 0, draft: null};
    state.mode = "all";
  }
  showTask(true);
});

showTask();
