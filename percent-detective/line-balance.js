const puzzles = [
  {
    id: "books", name: "借阅小组", labels: ["甲组", "乙组"], base: 1, blocks: 5, change: -1, each: 10, unit: "本",
    relationship: "甲组借的书比乙组少 20%。",
    questions: ["甲组借了 40 本，乙组借了多少本？", "乙组借了 50 本，甲组借了多少本？"],
    referenceClue: "读「甲组比乙组少」。拿来比较的是谁的本数？"
  },
  {
    id: "cranes", name: "纸鹤展台", labels: ["一班", "二班"], base: 0, blocks: 4, change: 1, each: 6, unit: "只",
    relationship: "二班折的纸鹤比一班多 25%。",
    questions: ["二班折了 30 只，一班折了多少只？", "一班折了 24 只，二班折了多少只？"],
    referenceClue: "读「二班比一班多」。多出来的纸鹤要拿哪个班的只数来比？"
  },
  {
    id: "museum", name: "博物馆讲解", labels: ["听讲解的同学", "入馆的同学"], base: 1, blocks: 5, change: -2, each: 7, unit: "人",
    relationship: "听讲解的同学占入馆同学的 60%。",
    questions: ["有 21 人听讲解，一共有多少人入馆？", "一共有 35 人入馆，多少人听讲解？"],
    referenceClue: "入馆的人里，有人听讲解，也有人没听。题里的百分数是按哪一整群人算的？",
    subset: true
  },
  {
    id: "sale", name: "文具打折", labels: ["原价", "现价"], base: 0, blocks: 4, change: -1, each: 8, unit: "元",
    relationship: "文具店的彩笔打七五折。",
    questions: ["彩笔现在卖 24 元，原价是多少元？", "彩笔原价 32 元，打折后卖多少元？"],
    referenceClue: "先想想七五折是 75%。折扣要按哪个价格算？",
    subset: true,
    sameAmount: "现价是原价的 75%。"
  }
];

const element = id => document.getElementById(id);
const storageKey = "percent-detective-line-balance-v1";
const steps = { reference: 0, build: 1, mark: 1, known: 1, pan: 2, divide: 2, answer: 2, formula: 3, done: 4 };
const validScores = new Set(puzzles.flatMap(puzzle => [puzzle.id + "-0", puzzle.id + "-1"]));
let passed;
try {
  const values = JSON.parse(localStorage.getItem(storageKey));
  passed = new Set(Array.isArray(values) ? values.filter(value => validScores.has(value)) : []);
} catch {
  passed = new Set();
}

let state;
let drag;
let draggedToken;
const sessions = new Map();
const activePuzzle = () => puzzles[state.index];
const relativeRow = puzzle => 1 - puzzle.base;
const countFor = (puzzle, row) => row === puzzle.base ? puzzle.blocks : puzzle.blocks + puzzle.change;
const knownRow = puzzle => state.direction === 0 ? relativeRow(puzzle) : puzzle.base;
const wantedRow = puzzle => 1 - knownRow(puzzle);
const amountFor = (puzzle, row) => countFor(puzzle, row) * puzzle.each;
const amountText = (puzzle, row) => amountFor(puzzle, row) + " " + puzzle.unit;
const cellValue = puzzle => 100 / puzzle.blocks;
const percentText = (puzzle, row) => countFor(puzzle, row) * cellValue(puzzle) + "%";
const difference = puzzle => Math.abs(puzzle.change) * cellValue(puzzle) + "%";
const phaseAtLeast = phase => steps[state.phase] >= steps[phase];
const singleTags = { reference: "reference", mark: "mark", known: "known" };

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

function token(text, key) {
  const piece = button(text, "pick", key, "token");
  piece.setAttribute("aria-pressed", String(state.picked === key));
  return piece;
}

function status(text = "", tone = "") {
  state.feedback = { text, tone };
  const feedback = element("feedback");
  feedback.textContent = text;
  feedback.dataset.tone = tone;
}

function newAttempt(index, direction = 0) {
  return {
    index, direction, phase: "reference", build: puzzles[index].blocks, picked: "", pan: null, hintOpen: false,
    sign: "", rate: "", feedback: { text: "点线段就能贴上木牌，也能把木牌拖过去。", tone: "" }
  };
}

function start(index) {
  if (!sessions.has(index)) sessions.set(index, newAttempt(index));
  state = sessions.get(index);
  render();
}

function advance(phase, text = "") {
  state.phase = phase;
  state.picked = "";
  state.hintOpen = false;
  status(text, text ? "good" : "");
  render();
  element("prompt").focus({ preventScroll: true });
}

function buildNav() {
  for (const [index, puzzle] of puzzles.entries()) {
    const option = button(puzzle.name, "case", index, "case");
    option.append(node("span", "case-count"));
    element("cases").append(option);
  }
}

function markStage() {
  const selected = steps[state.phase];
  Array.from(element("stages").children).forEach((stage, index) => {
    stage.toggleAttribute("data-done", index < selected);
    if (index === selected) stage.setAttribute("aria-current", "step");
    else stage.removeAttribute("aria-current");
  });
}

function trackFor(puzzle, row) {
  const track = node("span", "track");
  const columns = puzzle.blocks + 2;
  track.style.setProperty("--columns", columns);
  const unknownReference = state.phase === "reference";
  const isBase = row === puzzle.base;
  const length = isBase ? puzzle.blocks : state.build;
  for (let index = 0; index < columns; index += 1) {
    let color = "blank";
    let caption = "";
    if (!unknownReference && index < length) {
      color = isBase ? "base" : index >= puzzle.blocks ? "added" : "part";
      if (isBase && index === 0) caption = cellValue(puzzle) + "%";
    } else if (!unknownReference && !isBase && index < puzzle.blocks) {
      color = "gap";
    }
    const cell = node("span", "cell " + color, caption);
    cell.style.gridColumn = String(index + 1);
    track.append(cell);
  }
  const tagged = state.phase === "known" || phaseAtLeast("pan");
  if (tagged && !isBase) {
    const rate = node("span", "rate-sticker", puzzle.subset ? percentText(puzzle, row) : difference(puzzle));
    const start = puzzle.subset ? 1 : Math.min(puzzle.blocks, length) + 1;
    const span = puzzle.subset ? length : Math.abs(puzzle.change);
    rate.style.gridColumn = start + " / span " + span;
    track.append(rate);
  }
  track.setAttribute("aria-hidden", "true");
  return track;
}

function railTarget(title, slot) {
  return button(title, "place", slot, "rail-target");
}

function trackTarget(name, slot, start, span, text = "") {
  const target = button(text, "place", slot, "track-target");
  target.setAttribute("aria-label", name);
  target.style.gridColumn = start + " / span " + span;
  return target;
}

function renderRails(puzzle) {
  const rails = element("rails");
  rails.replaceChildren();
  const showKnown = phaseAtLeast("pan");
  for (const [row, label] of puzzle.labels.entries()) {
    const rail = node("div", "rail");
    const heading = node("div", "rail-head");
    heading.append(node("strong", "", label));
    if (state.phase !== "reference" && row === puzzle.base) {
      heading.append(node("span", "placed", "100%"));
    }
    if (showKnown) {
      const known = row === knownRow(puzzle);
      const resolved = known || phaseAtLeast("formula");
      heading.append(node("span", "placed " + (known ? "known" : "unknown"), resolved ? amountText(puzzle, row) : "？"));
    }
    rail.append(heading);
    const acceptsTag = ["reference", "known"].includes(state.phase);
    const track = trackFor(puzzle, row);
    const length = row === puzzle.base ? puzzle.blocks : state.build;
    if (acceptsTag) {
      const target = railTarget(label + "的整条线段", String(row));
      target.append(track);
      rail.append(target);
    } else if (state.phase === "mark") {
      track.removeAttribute("aria-hidden");
      const showGap = !puzzle.subset && row === relativeRow(puzzle);
      const baseSpan = showGap ? Math.min(length, puzzle.blocks) : length;
      track.append(trackTarget(label + "的整条线段", String(row), 1, baseSpan));
      if (showGap) {
        const gap = trackTarget("两条线段相差的那一段", "gap", baseSpan + 1, Math.abs(puzzle.change), "差");
        gap.classList.add("gap-target");
        track.append(gap);
      }
      rail.append(track);
    } else {
      const caption = node("span", "model-note", length + " 格");
      rail.append(track, caption);
    }
    rails.append(rail);
  }
  if (phaseAtLeast("pan") || state.phase === "known") {
    const part = relativeRow(puzzle);
    const label = puzzle.subset ? puzzle.labels[part] + "占整份的 " + percentText(puzzle, part) : "两条线段的差占整份的 " + difference(puzzle);
    rails.append(node("p", "model-note", puzzle.sameAmount ?? label + "。"));
  }
}

function renderScale(puzzle) {
  const live = phaseAtLeast("pan");
  const known = knownRow(puzzle);
  const knownCount = countFor(puzzle, known);
  const placedCount = state.pan === null ? 0 : countFor(puzzle, state.pan);
  const split = phaseAtLeast("formula") || state.phase === "answer";
  element("scale").dataset.live = String(live);
  element("beam").dataset.tilt = String(live ? Math.sign(knownCount - placedCount) : 0);

  const left = element("left-load");
  const right = element("right-load");
  left.replaceChildren();
  right.replaceChildren();
  if (live) {
    for (let index = 0; index < placedCount; index += 1) {
      left.append(node("span", "weight tile dot"));
    }
    if (split) {
      for (let index = 0; index < knownCount; index += 1) {
        right.append(node("span", "weight", String(puzzle.each)));
      }
    } else {
      right.append(node("span", "weight", amountText(puzzle, known)));
    }
  }
  element("scale-art").querySelector(".pan-target")?.remove();
  if (state.phase === "pan") {
    const plate = railTarget("放到左盘", "pan");
    plate.classList.add("pan-target");
    element("scale-art").append(plate);
  }

  let note = "线段拼好后，把同一个量的格数和数字放在两边。";
  if (state.phase === "pan") {
    note = state.pan === null ? "右盘放了 " + amountText(puzzle, known) + "。给左盘找对应的线段。" : "左盘放的是" + puzzle.labels[state.pan] + "的格数，右盘放的是" + puzzle.labels[known] + "的数。";
  } else if (split) {
    note = knownCount + " 格共 " + amountText(puzzle, known) + "，每格 " + puzzle.each + " " + puzzle.unit + "。";
  } else if (state.phase === "divide") {
    note = placedCount + " 格和 " + amountText(puzzle, known) + "表示同一个量，天平平了。";
  }
  element("scale-note").textContent = note;
}

function numericForm(label, suffix, kind) {
  const form = node("form", "");
  form.dataset.numeric = kind;
  const input = node("input", "");
  input.type = "text";
  input.inputMode = "numeric";
  input.maxLength = 5;
  input.setAttribute("aria-label", label);
  const submit = node("button", "control primary", "确认");
  submit.type = "submit";
  form.append(input, node("span", "", suffix), submit);
  return form;
}

function rateForFormula(puzzle) {
  return percentText(puzzle, relativeRow(puzzle));
}

function formulaBoard(puzzle) {
  const board = node("div", "formula-board");
  const known = amountFor(puzzle, knownRow(puzzle));
  const line = node("p", "formula-line");
  line.append(node("strong", "", String(known)), node("span", "formula-slot"), node("span", "formula-slot"),
    node("span", "", "="), node("strong", "", String(amountFor(puzzle, wantedRow(puzzle)))));
  const tryButtons = node("div", "formula-choices");
  const operators = node("div", "choice-group");
  operators.setAttribute("role", "group");
  operators.setAttribute("aria-label", "选运算符");
  for (const sign of ["×", "÷"]) operators.append(button(sign, "sign", sign, "control formula-chip"));
  const rates = node("div", "choice-group");
  rates.setAttribute("role", "group");
  rates.setAttribute("aria-label", "选百分数");
  const options = [rateForFormula(puzzle), difference(puzzle)].sort((a, b) => parseInt(a, 10) - parseInt(b, 10));
  for (const rate of options) rates.append(button(rate, "rate", rate, "control formula-chip"));
  tryButtons.append(operators, rates, button("核对算式", "verify-formula", undefined, "control primary"));
  board.append(line, tryButtons);
  return board;
}

function paintFormula() {
  const slots = element("actions").querySelectorAll(".formula-slot");
  slots[0].textContent = state.sign || "□";
  slots[1].textContent = state.rate || "□";
  for (const key of ["sign", "rate"]) {
    for (const chip of element("actions").querySelectorAll('[data-action="' + key + '"]')) {
      chip.setAttribute("aria-pressed", String(chip.dataset.value === state[key]));
    }
  }
}

function proof(puzzle) {
  const card = node("div", "proof");
  const rate = rateForFormula(puzzle);
  const known = amountFor(puzzle, knownRow(puzzle));
  const wanted = amountFor(puzzle, wantedRow(puzzle));
  const base = amountFor(puzzle, puzzle.base);
  const part = amountFor(puzzle, relativeRow(puzzle));
  card.append(
    node("strong", "", known + " " + state.sign + " " + rate + " = " + wanted),
    node("p", "", "验一验。整份的 " + rate + " 是 " + part + " " + puzzle.unit + "，因为 " + base + " × " + rate + " = " + part + "。")
  );
  return card;
}

function renderActions(puzzle) {
  const known = knownRow(puzzle);
  const wanted = wantedRow(puzzle);
  const part = relativeRow(puzzle);
  const actions = element("actions");
  actions.replaceChildren();
  let question = "";
  switch (state.phase) {
    case "reference":
      question = "把「100%」贴到题目拿来比较的那一条线段。";
      actions.append(token("100%", "reference"));
      break;
    case "build": {
      question = "每格代表整份的 " + cellValue(puzzle) + "%。动一动" + puzzle.labels[part] + "的线段。";
      const subtract = button("− 拿掉一格", "size", -1);
      const add = button("＋ 添上一格", "size", 1);
      subtract.disabled = state.build <= 1;
      add.disabled = state.build >= puzzle.blocks + 2;
      actions.append(subtract, add, button("拼好了", "verify", undefined, "control primary"));
      break;
    }
    case "mark": {
      const rate = puzzle.subset ? percentText(puzzle, part) : difference(puzzle);
      question = "把题里的 " + rate + " 贴到它表示的那一段。";
      actions.append(token(rate, "mark"));
      break;
    }
    case "known":
      question = "题里的 " + amountText(puzzle, known) + " 是谁的？把它贴到那一条。";
      actions.append(token(amountText(puzzle, known), "known"));
      break;
    case "pan":
      question = "右盘有 " + amountText(puzzle, known) + "。哪条线段放到左盘能让天平平衡？";
      for (const [row, label] of puzzle.labels.entries()) {
        actions.append(token(label + "的 " + countFor(puzzle, row) + " 格", String(row)));
      }
      break;
    case "divide":
      question = amountText(puzzle, known) + " 平分成几份，才能知道一格是多少？";
      actions.append(numericForm("平分成几份", "份", "divide"));
      break;
    case "answer":
      question = "每格 " + puzzle.each + " " + puzzle.unit + "。数一数" + puzzle.labels[wanted] + "占几格，再算它的数量。";
      actions.append(numericForm("求出的数量", puzzle.unit, "answer"));
      break;
    case "formula":
      question = "刚才是数格算出来的。现在用百分数直接列个算式。";
      actions.append(formulaBoard(puzzle));
      paintFormula();
      break;
    case "done":
      question = puzzle.labels[wanted] + "是 " + amountText(puzzle, wanted) + "。";
      actions.append(proof(puzzle), button("换个问法", "flip", undefined, "control primary"), button("重搭本题", "restart"));
      break;
  }
  element("prompt").textContent = question;
}

function renderHint(puzzle) {
  const part = relativeRow(puzzle);
  const hints = {
    reference: puzzle.referenceClue,
    build: puzzle.subset ? "数一数，要留几格才凑得出 " + rateForFormula(puzzle) + "？" : "看「多」还是「少」。每格是 " + cellValue(puzzle) + "%，要加减几格？",
    mark: puzzle.subset ? "题里的百分数说明另一条整段占多少，沿着那条线段找。" : "把两条线段左端对齐，找出多出来或少掉的那一截。",
    known: "读题里有数字的那句话，看看这个数字说的是谁。",
    pan: "右盘的数字已经贴到一条线段上了。左盘就摆这条线段的格子。",
    divide: "数数左盘有几格，右盘就分成几份。",
    answer: "找到还要算的那条线段，用它的格数乘每格的数量。",
    formula: state.direction === 0
      ? "题里给的是" + puzzle.labels[part] + "。用它的数量和对应的百分数，倒推表示 100% 的那个量。"
      : "题里已经给了" + puzzle.labels[puzzle.base] + "。所求的那条线段占整份的百分之几？"
  };
  const control = element("hint-button");
  const card = element("hint");
  control.hidden = state.phase === "done";
  control.textContent = state.hintOpen ? "收起提示" : "看提示";
  control.setAttribute("aria-expanded", String(state.hintOpen));
  card.hidden = !state.hintOpen;
  card.textContent = hints[state.phase] ?? "";
  element("reset-button").hidden = state.phase === "reference" || state.phase === "done";
}

function render() {
  const puzzle = activePuzzle();
  element("story").textContent = puzzle.relationship + puzzle.questions[state.direction];
  element("progress").textContent = "已解 " + passed.size + " / " + validScores.size + " 问";
  Array.from(element("cases").children).forEach((control, index) => {
    if (index === state.index) control.setAttribute("aria-current", "true");
    else control.removeAttribute("aria-current");
    const id = puzzles[index].id;
    const count = Number(passed.has(id + "-0")) + Number(passed.has(id + "-1"));
    control.querySelector(".case-count").textContent = count ? count + "/2" : "";
  });
  markStage();
  renderRails(puzzle);
  renderScale(puzzle);
  renderActions(puzzle);
  renderHint(puzzle);
  status(state.feedback.text, state.feedback.tone);
  reflectPick();
}

function reflectPick() {
  for (const piece of element("actions").querySelectorAll(".token")) {
    piece.setAttribute("aria-pressed", String(state.picked === piece.dataset.value));
  }
  for (const target of document.querySelectorAll("[data-action='place']")) {
    if (state.picked) target.dataset.drop = "true";
    else delete target.dataset.drop;
  }
}

function placement(tokenKey, target) {
  const puzzle = activePuzzle();
  if (!tokenKey) {
    status("先点一下下面的木牌，再点它要放的位置。");
    return;
  }
  state.picked = tokenKey;
  if (state.phase === "reference" && tokenKey === "reference") {
    if (target === String(puzzle.base)) advance("build", puzzle.labels[puzzle.base] + "这条就是 100%，接下来拿它当尺。");
    else status(puzzle.referenceClue, "wrong");
  } else if (state.phase === "mark" && tokenKey === "mark") {
    const targetSlot = puzzle.subset ? String(relativeRow(puzzle)) : "gap";
    if (target === targetSlot) advance("known", "关系图拼好了。找找题目已经给了哪个量。");
    else {
      const message = puzzle.subset ? "把百分数贴到被拿来描述的那条线段上。看看题里说谁占整份的 " + rateForFormula(puzzle) + "。" : "这道题在说多了或少了多少。两条线段哪一截能看出这个变化？";
      status(message, "wrong");
    }
  } else if (state.phase === "known" && tokenKey === "known") {
    const known = knownRow(puzzle);
    if (target === String(known)) advance("pan", "已经知道" + puzzle.labels[known] + "的数量，现在找出在图上代表它的格数。");
    else status("再读一遍给数字的那句话，" + amountText(puzzle, known) + "是谁的数量？", "wrong");
  } else if (state.phase === "pan" && target === "pan" && ["0", "1"].includes(tokenKey)) {
    state.pan = Number(tokenKey);
    if (state.pan === knownRow(puzzle)) advance("divide", "两边表示的量一样，天平平了。");
    else {
      renderScale(puzzle);
      status("左盘这条线段代表" + puzzle.labels[state.pan] + "。再看看右盘的数字给的是谁。", "wrong");
    }
  }
  reflectPick();
}

function submitNumber(form) {
  const puzzle = activePuzzle();
  const raw = form.querySelector("input").value.trim().normalize("NFKC");
  if (!/^\d+$/.test(raw)) {
    status("填一个整数，再点确认。", "wrong");
    return;
  }
  const number = Number(raw);
  const known = knownRow(puzzle);
  const wanted = wantedRow(puzzle);
  if (form.dataset.numeric === "divide") {
    if (number === countFor(puzzle, known)) {
      advance("answer", amountFor(puzzle, known) + " ÷ " + number + " = " + puzzle.each + "，现在知道一格是多少了。");
      element("actions").querySelector("input").focus({ preventScroll: true });
    } else status("数一数左盘现在有几格。右盘也要分成同样多的份。", "wrong");
    return;
  }
  if (number !== amountFor(puzzle, wanted)) {
    status("你要找的是" + puzzle.labels[wanted] + "。回到它的线段上数格子，再乘每格的数量。", "wrong");
    return;
  }
  advance("formula", "每格都算对了。接着把刚才的数量关系写成算式。");
}

function verifyFormula(puzzle) {
  if (!state.sign || !state.rate) {
    status("先选运算符，再选百分数。", "wrong");
    return;
  }
  if (state.rate !== rateForFormula(puzzle)) {
    status("看" + puzzle.labels[relativeRow(puzzle)] + "的整条线段，它占 100% 的线段多少？你选的百分数对应两条的差。", "wrong");
    return;
  }
  const forward = state.direction === 1;
  if (state.sign !== (forward ? "×" : "÷")) {
    status(forward ? "已知的是整份，求它的 " + state.rate + "。想想求一个数的几分之几用什么运算。" : "已知的是另一条线段的量。把它当成几格，再想怎样倒推整份。", "wrong");
    return;
  }
  passed.add(puzzle.id + "-" + state.direction);
  try {
    localStorage.setItem(storageKey, JSON.stringify([...passed]));
  } catch {
    // The game remains playable with storage turned off.
  }
  advance("done");
}

document.addEventListener("click", event => {
  const control = event.target.closest("button[data-action]");
  if (!control) return;
  if (event.detail && control === draggedToken) {
    draggedToken = null;
    return;
  }
  const { action, value } = control.dataset;
  const puzzle = activePuzzle();
  if (action === "case") {
    start(Number(value));
    element("story").focus({ preventScroll: true });
  } else if (action === "restart") {
    sessions.set(state.index, newAttempt(state.index, state.direction));
    start(state.index);
    element("story").focus({ preventScroll: true });
  } else if (action === "hint") {
    state.hintOpen = !state.hintOpen;
    renderHint(puzzle);
  } else if (action === "pick") {
    state.picked = state.picked === value ? "" : value;
    reflectPick();
    if (state.picked) {
      status(state.phase === "pan" ? "已拿起这条线段。点「放到左盘」。" : "已拿起这张木牌。点图上要贴的位置。");
    } else status();
  } else if (action === "place") {
    placement(state.picked || singleTags[state.phase], value);
  } else if (action === "size") {
    state.build += Number(value);
    status(puzzle.labels[relativeRow(puzzle)] + "现在有 " + state.build + " 格。");
    render();
    const nextFocus = Array.from(element("actions").children).find(item => item.dataset.value === value && !item.disabled);
    (nextFocus ?? element("actions").querySelector("[data-action='verify']")).focus({ preventScroll: true });
  } else if (action === "verify") {
    const count = countFor(puzzle, relativeRow(puzzle));
    if (state.build === count) advance("mark", "两条的长短对上了。还有一张百分数木牌要贴。");
    else {
      const hint = puzzle.subset ? "每格是 " + cellValue(puzzle) + "%。看" + puzzle.labels[relativeRow(puzzle)] + "的线段，留下的格数要凑到 " + rateForFormula(puzzle) + "。" : "每格是 " + cellValue(puzzle) + "%。再看题目，是往整条上添，还是从整条上拿掉？";
      status(hint, "wrong");
    }
  } else if (action === "sign" || action === "rate") {
    state[action] = value;
    paintFormula();
  } else if (action === "verify-formula") {
    verifyFormula(puzzle);
  } else if (action === "flip") {
    state.direction = 1 - state.direction;
    state.pan = null;
    state.sign = "";
    state.rate = "";
    advance("known", "两条线段还是刚才那样。这回换了已知的量，让数字找到新位置。");
    element("story").focus({ preventScroll: true });
  }
});

document.addEventListener("submit", event => {
  if (!event.target.matches("form[data-numeric]")) return;
  event.preventDefault();
  submitNumber(event.target);
});

document.addEventListener("pointerdown", event => {
  draggedToken = null;
  const source = event.target.closest(".token");
  if (!source || !event.isPrimary || event.button !== 0) return;
  drag = { source, id: event.pointerId, x: event.clientX, y: event.clientY, ghost: null, target: null };
});

function targetAt(event) {
  return document.elementFromPoint(event.clientX, event.clientY)?.closest("[data-action='place']") ?? null;
}

document.addEventListener("pointermove", event => {
  if (drag?.id !== event.pointerId) return;
  if (!drag.ghost) {
    if (Math.hypot(event.clientX - drag.x, event.clientY - drag.y) < 8) return;
    drag.source.setPointerCapture(event.pointerId);
    drag.ghost = node("span", "token drag-ghost", drag.source.textContent);
    drag.ghost.setAttribute("aria-hidden", "true");
    document.body.append(drag.ghost);
    drag.source.classList.add("drag-away");
  }
  drag.ghost.style.transform = "translate(" + event.clientX + "px," + event.clientY + "px) translate(-50%, -60%)";
  const target = targetAt(event);
  if (target !== drag.target) {
    drag.target?.classList.remove("drag-target");
    target?.classList.add("drag-target");
    drag.target = target;
  }
});

function clearDrag() {
  drag?.ghost?.remove();
  drag?.source.classList.remove("drag-away");
  drag?.target?.classList.remove("drag-target");
  drag = null;
}

document.addEventListener("pointerup", event => {
  if (drag?.id !== event.pointerId) return;
  if (drag.ghost) {
    draggedToken = drag.source;
    const target = targetAt(event);
    if (target) placement(drag.source.dataset.value, target.dataset.value);
    else status("把木牌拖到图上要贴的位置，也可以用点按。");
  }
  clearDrag();
});
document.addEventListener("pointercancel", event => {
  if (drag?.id === event.pointerId) clearDrag();
});

buildNav();
start(0);
