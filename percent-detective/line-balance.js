const puzzles = [
  {
    id: "books", name: "借阅小组", labels: ["甲组", "乙组"], amounts: ["甲组本数", "乙组本数"],
    base: 1, blocks: 5, change: -1, each: 10, unit: "本", compareByDifference: true,
    relationship: "甲组借的书比乙组少 20%。",
    questions: ["甲组借了 40 本，乙组借了多少本？", "乙组借了 50 本，甲组借了多少本？"],
    referenceClue: "读「甲组比乙组少」。把甲组的本数和谁的本数比？"
  },
  {
    id: "cranes", name: "纸鹤展台", labels: ["一班", "二班"], amounts: ["一班的纸鹤数", "二班的纸鹤数"],
    base: 0, blocks: 4, change: 1, each: 6, unit: "只", compareByDifference: true,
    relationship: "二班折的纸鹤比一班多 25%。",
    questions: ["二班折了 30 只，一班折了多少只？", "一班折了 24 只，二班折了多少只？"],
    referenceClue: "读「二班比一班多」。把二班的只数和哪个班的只数比？"
  },
  {
    id: "museum", name: "博物馆讲解", labels: ["听讲解人数", "入馆总人数"], amounts: ["听讲解人数", "入馆总人数"],
    base: 1, blocks: 5, change: -2, each: 7, unit: "人",
    relationship: "听讲解的同学占入馆同学的 60%。",
    questions: ["有 21 人听讲解，一共有多少人入馆？", "一共有 35 人入馆，多少人听讲解？"],
    referenceClue: "有人听讲解，也有人没听。题里的 60% 是按哪一整群人算的？"
  },
  {
    id: "sale", name: "文具打折", labels: ["原价", "现价"], amounts: ["原价", "现价"],
    base: 0, blocks: 4, change: -1, each: 8, unit: "元",
    relationship: "文具店的彩笔打七五折。",
    questions: ["彩笔现在卖 24 元，原价是多少元？", "彩笔原价 32 元，打折后卖多少元？"],
    referenceClue: "七五折相当于 75%。要拿哪个价钱的 75%？"
  }
];

const element = id => document.getElementById(id);
const storageKey = "percent-detective-line-balance-v1";
const scoreId = ({ id }, direction) => id + "-" + direction;
const validScores = puzzles.flatMap(puzzle => [scoreId(puzzle, 0), scoreId(puzzle, 1)]);
const sessions = puzzles.map(() => newAttempt());
let selected = 0;
let passed = new Set();

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(saved)) passed = new Set(saved.filter(key => validScores.includes(key)));
} catch {
  // Practice still works if storage is blocked.
}

function newAttempt(direction = 0) {
  return { direction, phase: "reference" };
}

function model(puzzle, direction) {
  const other = 1 - puzzle.base;
  const counts = puzzle.labels.map((_, row) => puzzle.blocks + (row === other ? puzzle.change : 0));
  const rates = counts.map(count => count * (100 / puzzle.blocks));
  const amounts = counts.map(count => count * puzzle.each);
  const known = direction === 0 ? other : puzzle.base;
  const wanted = 1 - known;
  const operation = direction === 0 ? "÷" : "×";
  return { other, counts, rates, amounts, known, wanted, operation, unit: puzzle.unit };
}

function node(tag, className, text) {
  const result = document.createElement(tag);
  if (className) result.className = className;
  if (text) result.textContent = text;
  return result;
}

function button(text, action, value, className = "control") {
  const control = node("button", className, text);
  control.type = "button";
  control.dataset.action = action;
  if (value !== undefined) control.dataset.value = value;
  return control;
}

function status(text = "", tone = "") {
  const feedback = element("feedback");
  feedback.textContent = text;
  feedback.dataset.tone = tone;
}

function buildNav() {
  for (const [index, puzzle] of puzzles.entries()) {
    const option = button(puzzle.name, "case", index, "case");
    option.append(node("span", "case-count"));
    element("cases").append(option);
  }
}

function renderProgress() {
  element("progress").textContent = "已解 " + passed.size + " / " + validScores.length + " 问";
  for (const [index, control] of Array.from(element("cases").children).entries()) {
    if (index === selected) control.setAttribute("aria-current", "true");
    else control.removeAttribute("aria-current");
    const count = Number(passed.has(scoreId(puzzles[index], 0))) + Number(passed.has(scoreId(puzzles[index], 1)));
    control.querySelector(".case-count").textContent = count ? " · " + count + "/2" : "";
  }
}

function markStage(phase) {
  for (const [index, item] of Array.from(element("stages").children).entries()) {
    item.toggleAttribute("data-done", phase === "done" || (index === 0 && phase === "answer"));
    if ((index === 0 && phase === "reference") || (index === 1 && phase === "answer")) {
      item.setAttribute("aria-current", "step");
    } else {
      item.removeAttribute("aria-current");
    }
  }
}

function trackFor(puzzle, quantities, row) {
  const track = node("div", "track");
  track.setAttribute("aria-hidden", "true");
  const { counts, rates, other } = quantities;
  const columns = Math.max(...counts);
  const difference = Math.abs(rates[other] - 100);
  track.style.setProperty("--columns", columns);
  for (let index = 0; index < columns; index += 1) {
    const isExtra = puzzle.compareByDifference && row === other && index >= puzzle.blocks;
    const isMissing = puzzle.compareByDifference && row === other && index >= counts[row];
    let cellClass = "rest";
    if (isExtra) cellClass = "added";
    else if (isMissing) cellClass = "gap";
    else if (index < counts[row]) cellClass = row === puzzle.base ? "base" : "part";
    const caption = isMissing ? "少 " + difference + "%" : isExtra ? "多 " + difference + "%" : "";
    track.append(node("span", "cell " + cellClass, caption));
  }
  return track;
}

function relationText(puzzle, quantities) {
  const { other, rates } = quantities;
  if (puzzle.compareByDifference) {
    const operator = puzzle.change > 0 ? "＋" : "−";
    return puzzle.amounts[other] + "对应的百分数是 100% " + operator + " " + Math.abs(rates[other] - 100) + "% = " + rates[other] + "%。";
  }
  return puzzle.amounts[other] + "是" + puzzle.amounts[puzzle.base] + "的 " + rates[other] + "%。";
}

function renderRails(puzzle, quantities, isDone) {
  const { counts, rates, amounts, known, unit } = quantities;
  const rails = element("rails");
  rails.replaceChildren();
  for (const [row, label] of puzzle.labels.entries()) {
    const rail = node("div", "rail");
    const heading = node("div", "rail-head");
    const identity = node("div", "rail-identity");
    identity.append(node("strong", "", label),
      node("span", row === puzzle.base ? "placed base-tag" : "placed", rates[row] + "%"));
    const amount = row === known || isDone ? amounts[row] + " " + unit : "？";
    const legend = node("span", "rail-amount", counts[row] + " 格 · " + amount);
    heading.append(identity, legend);
    rail.append(heading, trackFor(puzzle, quantities, row));
    rails.append(rail);
  }
  element("relation").textContent = relationText(puzzle, quantities);
}

function renderScale(puzzle, quantities, split = false) {
  const { counts, amounts, known, unit } = quantities;
  const parts = counts[known];
  const total = amounts[known];
  element("scale-note").textContent = "左盘的 " + parts + " 格和右盘的 " + total + " " + unit
    + "都表示" + puzzle.amounts[known] + "。";
  const left = element("left-load");
  const right = element("right-load");
  const result = element("scale-equation");
  left.replaceChildren(node("span", "weight tile", parts + " 格"));
  right.replaceChildren();
  if (split) {
    for (let index = 0; index < parts; index += 1) {
      right.append(node("span", "weight share", String(puzzle.each)));
    }
    result.textContent = total + " ÷ " + parts + " = " + puzzle.each + "，每格是 " + puzzle.each + " " + unit + "。";
  } else {
    right.append(node("span", "weight", total + " " + unit));
    result.textContent = "";
  }
  const control = element("scale-split");
  control.textContent = split ? "合回总数" : "平分成 " + parts + " 份";
  control.dataset.split = String(split);
}

function numericForm(label, unit) {
  const form = node("form", "answer-form");
  const input = node("input", "");
  input.type = "text";
  input.inputMode = "numeric";
  input.name = "answer";
  input.maxLength = 5;
  input.autocomplete = "off";
  input.setAttribute("aria-label", label);
  const submit = node("button", "control primary", "确认");
  submit.type = "submit";
  form.append(input, node("span", "answer-unit", unit), submit);
  return form;
}

function explanation(quantities, puzzle) {
  const { rates, amounts, known, other, operation, wanted, unit } = quantities;
  const rate = rates[other] + "%";
  const proof = node("div", "proof");
  const result = amounts[known] + " " + operation + " " + rate + " = " + amounts[wanted] + "（" + unit + "）";
  const inverse = operation === "÷" ? "×" : "÷";
  const check = amounts[wanted] + " " + inverse + " " + rate + " = " + amounts[known] + "（" + unit + "）";
  proof.append(node("strong", "", result), node("p", "", "验一验：" + check + "，和题目给的" + puzzle.amounts[known] + "相同。"));
  return proof;
}

function renderPractice(puzzle, attempt, quantities) {
  const isReference = attempt.phase === "reference";
  const isDone = attempt.phase === "done";
  const { amounts, wanted, unit } = quantities;
  const actions = element("actions");
  const group = node("div", "reference-choices");
  const prompt = element("prompt");
  actions.replaceChildren();
  if (isReference) {
    prompt.textContent = "把哪个量看成 100%？";
    group.setAttribute("role", "group");
    group.setAttribute("aria-labelledby", "prompt");
    for (const [row, amount] of puzzle.amounts.entries()) {
      group.append(button(amount, "reference", row, "control choice"));
    }
    actions.append(group);
  } else if (!isDone) {
    prompt.textContent = "算出" + puzzle.amounts[wanted] + "。";
    actions.append(numericForm(puzzle.amounts[wanted], unit));
  } else {
    prompt.textContent = puzzle.amounts[wanted] + "是 " + amounts[wanted] + " " + unit + "。";
    actions.append(explanation(quantities, puzzle), button("换个问法", "flip", undefined, "control primary"), button("重做本题", "restart"));
  }
  element("hint-button").hidden = isDone;
}

function render({ resetScale = true } = {}) {
  const puzzle = puzzles[selected];
  const attempt = sessions[selected];
  const quantities = model(puzzle, attempt.direction);
  const hasModel = attempt.phase !== "reference";
  const scale = element("scale");
  element("story").textContent = puzzle.relationship + puzzle.questions[attempt.direction];
  element("ruler").hidden = !hasModel;
  scale.hidden = !hasModel;

  renderProgress();
  markStage(attempt.phase);
  if (hasModel) {
    renderRails(puzzle, quantities, attempt.phase === "done");
    if (resetScale) renderScale(puzzle, quantities);
  }
  if (resetScale) scale.open = false;
  renderPractice(puzzle, attempt, quantities);
  setHint(false);
  status();
}

function setHint(open, text = "") {
  const hint = element("hint");
  const control = element("hint-button");
  hint.hidden = !open;
  hint.textContent = text;
  control.setAttribute("aria-expanded", String(open));
  control.textContent = open ? "收起提示" : "看提示";
}

document.addEventListener("click", event => {
  const control = event.target.closest("button[data-action]");
  if (!control) return;
  const puzzle = puzzles[selected];
  const attempt = sessions[selected];
  const quantities = model(puzzle, attempt.direction);
  const { known, wanted, counts, amounts, unit } = quantities;
  switch (control.dataset.action) {
    case "case":
      selected = Number(control.dataset.value);
      render();
      element("story").focus();
      break;
    case "reference":
      if (Number(control.dataset.value) !== puzzle.base) {
        status(puzzle.referenceClue, "wrong");
        break;
      }
      attempt.phase = "answer";
      render();
      element("prompt").focus();
      break;
    case "hint": {
      const clue = attempt.phase === "reference" ? puzzle.referenceClue :
        puzzle.amounts[known] + "有 " + counts[known] + " 格，共 " + amounts[known] + " " + unit + "。先算 1 格，再算要找的 " + counts[wanted] + " 格。";
      setHint(element("hint").hidden, clue);
      break;
    }
    case "split":
      renderScale(puzzle, quantities, control.dataset.split === "false");
      break;
    case "flip":
      sessions[selected] = newAttempt(1 - attempt.direction);
      render();
      element("story").focus();
      break;
    case "restart":
      sessions[selected] = newAttempt(attempt.direction);
      render();
      element("prompt").focus();
      break;
  }
});

document.addEventListener("submit", event => {
  if (!event.target.matches(".answer-form")) return;
  event.preventDefault();
  const puzzle = puzzles[selected];
  const attempt = sessions[selected];
  const { amounts, wanted, counts, unit } = model(puzzle, attempt.direction);
  const input = event.target.elements.answer;
  const answer = input.value.normalize("NFKC").trim();
  if (!/^\d+$/.test(answer)) {
    status("在框里填一个整数，单位已经写在外面。", "wrong");
    input.focus();
    return;
  }
  if (Number(answer) !== amounts[wanted]) {
    const message = Number(answer) === puzzle.each
      ? "你算出了 1 格的数量。题目要找的是 " + counts[wanted] + " 格。"
      : "再对照线段图。题目要求的是 " + counts[wanted] + " 格，一共多少" + unit + "？";
    status(message, "wrong");
    input.focus();
    return;
  }
  attempt.phase = "done";
  passed.add(scoreId(puzzle, attempt.direction));
  try {
    localStorage.setItem(storageKey, JSON.stringify([...passed]));
  } catch {
    // Keep the result visible for the rest of this visit.
  }
  render({ resetScale: false });
  element("prompt").focus();
});

buildNav();
render();
