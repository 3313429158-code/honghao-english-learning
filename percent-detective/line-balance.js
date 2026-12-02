const element = id => document.getElementById(id);
const storageKey = "percent-detective-line-balance-v1";
const lessonKey = "percent-detective-line-balance-lesson-seen";
const scoreId = ({ id }, direction) => id + "-" + direction;
const questionCount = puzzle => puzzle.questions.length + Number(Boolean(puzzle.differenceQuestion));
const queue = groups.flatMap(([group]) => puzzles.flatMap((puzzle, index) => {
  if (puzzle.group !== group) return [];
  return Array.from({ length: questionCount(puzzle) }, (_, direction) => ({ index, direction, id: scoreId(puzzle, direction) }));
}));
const validScores = new Set(queue.map(entry => entry.id));
const sessions = puzzles.map(() => newAttempt());
let selected = 0;
let passed = new Set();
let exampleIndex = 0;

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(saved)) passed = new Set(saved.filter(key => validScores.has(key)));
} catch {
  // Practice still works if storage is blocked.
}

function newAttempt(direction = 0) {
  return { direction, phase: "reference" };
}

function model(puzzle, direction) {
  const other = 1 - puzzle.base;
  const counts = puzzle.labels.map((_, row) => puzzle.blocks + (row === other ? puzzle.change : 0));
  const rates = counts.map(count => count * 100 / puzzle.blocks);
  const amounts = counts.map(count => count * puzzle.each);
  const byDifference = direction === puzzle.questions.length;
  const known = byDifference ? null : direction === 0 ? other : puzzle.base;
  const wanted = direction === 1 ? other : puzzle.base;
  const knownCount = byDifference ? Math.abs(puzzle.change) : counts[known];
  const knownLabel = byDifference ? "相差的数量" : puzzle.amounts[known];
  const operation = direction === 1 ? "×" : "÷";
  const rate = byDifference ? Math.abs(rates[other] - 100) : rates[other];
  return { other, counts, rates, amounts, known, wanted, knownCount, knownLabel,
    knownAmount: knownCount * puzzle.each, rate, operation, byDifference, unit: puzzle.unit };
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
  for (const [id, name] of groups) {
    const group = node("optgroup");
    group.label = name;
    for (const [index, puzzle] of puzzles.entries()) {
      if (puzzle.group !== id) continue;
      const option = node("option", "", puzzle.name);
      option.value = String(index);
      group.append(option);
    }
    element("cases").append(group);
  }
}

function renderProgress() {
  element("progress").textContent = "已解 " + passed.size + " / " + validScores.size + " 问";
  const menu = element("cases");
  menu.value = String(selected);
  for (const option of menu.options) {
    const puzzle = puzzles[Number(option.value)];
    const total = questionCount(puzzle);
    let count = 0;
    for (let direction = 0; direction < total; direction += 1) {
      if (passed.has(scoreId(puzzle, direction))) count += 1;
    }
    option.textContent = puzzle.name + " · " + count + "/" + total;
  }
}

function nextQuestion() {
  const current = queue.findIndex(entry => entry.index === selected && entry.direction === sessions[selected].direction);
  const upcoming = queue.slice(current + 1).concat(queue.slice(0, current));
  return upcoming.find(entry => !passed.has(entry.id));
}

function showLesson() {
  const { caption, sentence, reasoning } = lessonExamples[exampleIndex];
  element("lesson-caption").textContent = caption;
  element("lesson-sentence").replaceChildren(sentence[0], node("mark", "", sentence[1]), sentence[2]);
  element("lesson-reason").textContent = reasoning;
  element("lesson-prev").disabled = exampleIndex === 0;
  element("lesson-next").disabled = exampleIndex === lessonExamples.length - 1;
}

function basisExplanation(puzzle, quantities) {
  const base = "「" + puzzle.amounts[puzzle.base] + "」";
  const other = "「" + puzzle.amounts[quantities.other] + "」";
  const introduction = {
    compare: "题目拿" + other + "跟" + base + "比。多出或少掉的部分，也要跟同一个标准比。",
    part: other + "是从" + base + "里分出来的一部分。",
    price: "这一次的价格变化，是按" + base + "来算的。",
    rate: "这里把" + other + "和" + base + "比。",
    remain: "用掉或已完成的部分和剩下的部分，加起来是" + base + "。"
  }[puzzle.group];
  return introduction + base + "是单位「1」，也就是 100%。";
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
    const isMissing = (puzzle.compareByDifference || puzzle.remain) && row === other && index >= counts[row];
    let cellClass = "rest";
    if (isExtra) cellClass = "added";
    else if (isMissing) cellClass = "gap";
    else if (index < counts[row]) cellClass = row === puzzle.base ? "base" : "part";
    const cell = node("span", "cell " + cellClass);
    cell.style.gridColumn = String(index + 1);
    track.append(cell);
  }
  if (columns <= 6 && row === other && (puzzle.compareByDifference || puzzle.remain)) {
    const prefix = puzzle.remain ? "其余 " : puzzle.change < 0 ? "少 " : "多 ";
    const first = Math.min(counts[row], puzzle.blocks) + 1;
    const marker = node("span", "difference-tag", prefix + difference + "%");
    marker.style.gridColumn = first + " / span " + Math.abs(puzzle.change);
    track.append(marker);
  }
  return track;
}

function relationText(puzzle, quantities) {
  const { other, rates, byDifference, knownAmount, unit } = quantities;
  if (puzzle.compareByDifference || puzzle.remain) {
    const operator = puzzle.change > 0 ? "＋" : "−";
    const difference = Math.abs(rates[other] - 100) + "%";
    if (byDifference) return "相差的 " + knownAmount + " " + unit + "对应 " + difference + "，用这段反推 100%。";
    return puzzle.amounts[other] + "对应的百分数是 100% " + operator + " " + difference + " = " + rates[other] + "%。";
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
  const { knownCount: parts, knownAmount: total, knownLabel, unit } = quantities;
  element("scale-note").textContent = "左盘的 " + parts + " 格和右盘的 " + total + " " + unit
    + "都表示" + knownLabel + "。";
  const left = element("left-load");
  const right = element("right-load");
  const result = element("scale-equation");
  left.replaceChildren(node("span", "weight tile", parts + " 格"));
  right.replaceChildren();
  if (split) {
    if (parts > 5) {
      right.append(node("span", "weight share", parts + " × " + puzzle.each));
    } else {
      for (let index = 0; index < parts; index += 1) {
        right.append(node("span", "weight share", String(puzzle.each)));
      }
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

function explanation(quantities) {
  const { rate, amounts, knownAmount, knownLabel, operation, wanted, unit } = quantities;
  const percent = rate + "%";
  const proof = node("div", "proof");
  const result = knownAmount + " " + operation + " " + percent + " = " + amounts[wanted] + "（" + unit + "）";
  const inverse = operation === "÷" ? "×" : "÷";
  const check = amounts[wanted] + " " + inverse + " " + percent + " = " + knownAmount + "（" + unit + "）";
  proof.append(node("strong", "", result), node("p", "", "验一验：" + check + "，和题目给的" + knownLabel + "相同。"));
  return proof;
}

function renderPractice(puzzle, attempt, quantities) {
  const isReference = attempt.phase === "reference";
  const isDone = attempt.phase === "done";
  const { amounts, wanted, unit } = quantities;
  const actions = element("actions");
  const group = node("div", "reference-choices");
  const prompt = element("prompt");
  const note = element("basis-note");
  note.textContent = isReference ? "先找这句话拿哪个量作比较标准。" : basisExplanation(puzzle, quantities);
  note.dataset.revealed = String(!isReference);
  actions.replaceChildren();
  if (isReference) {
    prompt.textContent = "把哪个量看成 100%？";
    group.setAttribute("role", "group");
    group.setAttribute("aria-labelledby", "prompt");
    for (const [row, amount] of puzzle.amounts.entries()) {
      group.append(button(amount, "reference", row, "control choice"));
    }
    const distractor = puzzle.distractor ?? (puzzle.compareByDifference ? "两者相差的数量" : "");
    if (distractor) group.append(button(distractor, "reference", 2, "control choice"));
    actions.append(group);
  } else if (!isDone) {
    prompt.textContent = "算出" + puzzle.amounts[wanted] + "。";
    actions.append(numericForm(puzzle.amounts[wanted], unit));
  } else {
    prompt.textContent = puzzle.amounts[wanted] + "是 " + amounts[wanted] + " " + unit + "。";
    actions.append(explanation(quantities));
    if (nextQuestion()) actions.append(button("下一问", "next-question", undefined, "control primary"));
    actions.append(button("同题换问法", "flip"), button("重做本题", "restart"));
  }
  element("hint-button").hidden = isDone;
}

function render({ resetScale = true } = {}) {
  const puzzle = puzzles[selected];
  const attempt = sessions[selected];
  const quantities = model(puzzle, attempt.direction);
  const hasModel = attempt.phase !== "reference";
  const scale = element("scale");
  const question = puzzle.questions[attempt.direction] ?? puzzle.differenceQuestion;
  element("story").textContent = puzzle.relationship + question;
  element("case-position").textContent = puzzle.name + " · 第 " + (attempt.direction + 1) + " / " + questionCount(puzzle) + " 问";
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

function goTo(index, direction = sessions[index].direction, restart = false) {
  if (restart || direction !== sessions[index].direction) sessions[index] = newAttempt(direction);
  selected = index;
  render();
  element("story").focus();
}

element("cases").addEventListener("change", event => goTo(Number(event.target.value)));

document.addEventListener("click", event => {
  const control = event.target.closest("button[data-action]");
  if (!control) return;
  const puzzle = puzzles[selected];
  const attempt = sessions[selected];
  const quantities = model(puzzle, attempt.direction);
  const { known, wanted, counts, knownCount, knownAmount, knownLabel, unit } = quantities;
  switch (control.dataset.action) {
    case "lesson-prev":
    case "lesson-next":
      exampleIndex += control.dataset.action === "lesson-prev" ? -1 : 1;
      showLesson();
      break;
    case "lesson-start":
      element("lesson").open = false;
      element("story").focus();
      break;
    case "reference": {
      const picked = Number(control.dataset.value);
      if (picked !== puzzle.base) {
        let lead = "";
        if (picked === 2 && puzzle.compareByDifference) lead = "差量表示多出或少掉的那一截。先找拿它跟谁比。";
        else if (picked === known) lead = "题里给了这个数。再想想，它是拿来比的量，还是比较标准？";
        status([lead, puzzle.referenceClue].filter(Boolean).join(" "), "wrong");
        break;
      }
      attempt.phase = "answer";
      render();
      element("prompt").focus();
      break;
    }
    case "hint": {
      const clue = attempt.phase === "reference" ? puzzle.referenceClue :
        knownLabel + "对应 " + knownCount + " 格，共 " + knownAmount + " " + unit + "。先算 1 格，再算要找的 " + counts[wanted] + " 格。";
      setHint(element("hint").hidden, clue);
      break;
    }
    case "split":
      renderScale(puzzle, quantities, control.dataset.split === "false");
      break;
    case "flip":
      goTo(selected, (attempt.direction + 1) % questionCount(puzzle), true);
      break;
    case "next-question": {
      const next = nextQuestion();
      if (next) goTo(next.index, next.direction);
      break;
    }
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
showLesson();
const lesson = element("lesson");
try {
  lesson.open = localStorage.getItem(lessonKey) !== "true";
} catch {
  lesson.open = true;
}
lesson.addEventListener("toggle", () => {
  if (!lesson.open) {
    try { localStorage.setItem(lessonKey, "true"); } catch { /* Optional preference. */ }
  }
});
render();
