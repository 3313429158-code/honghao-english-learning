"use strict";

const perRound = 8;
const storageKey = "percent-detective-v1";
const $ = (id) => document.getElementById(id);
const percent = new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 2 });

function loadProgress() {
  const empty = { round: 0, cursor: [0, 0, 0], records: {} };
  try {
    const raw = JSON.parse(localStorage.getItem(storageKey));
    if (!raw || !Array.isArray(raw.cursor) || typeof raw.records !== "object" || !raw.records) {
      return empty;
    }
    const round = Number.isInteger(raw.round) && raw.round >= 0 && raw.round < rounds.length ? raw.round : 0;
    const cursor = rounds.map((_, index) => {
      const value = raw.cursor[index];
      return Number.isInteger(value) && value >= 0 && value <= perRound ? value : 0;
    });
    const records = {};
    questions.forEach((_, index) => {
      const record = raw.records[index];
      if (record) records[index] = { solved: record.solved === true, revisit: record.revisit === true };
    });
    return { round, cursor, records };
  } catch {
    return empty;
  }
}

const progress = loadProgress();
let practice = null;
let lastWrong = -1;
let assisted = false;
let hintOpen = false;

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    // The current session still works when the browser blocks storage.
  }
}

function idsFor(round) {
  const first = round * perRound;
  return questions.slice(first, first + perRound).map((_, index) => first + index);
}

function missed() {
  return questions.flatMap((_, index) => progress.records[index]?.revisit ? [index] : []);
}

function currentId() {
  return practice ? practice.ids[practice.position] : idsFor(progress.round)[progress.cursor[progress.round]];
}

function isSolved(id) {
  return practice ? practice.solved : progress.records[id]?.solved === true;
}

function clearAttempt() {
  lastWrong = -1;
  assisted = false;
  hintOpen = false;
}

function openRound(round, focus) {
  practice = null;
  progress.round = round;
  clearAttempt();
  save();
  render(focus);
}

function openPractice(kind, ids) {
  if (ids.length === 0) return;
  practice = { kind, ids, position: 0, solved: false };
  clearAttempt();
  render(true);
}

function recordAttempt(id, solved, needsPractice) {
  const before = progress.records[id] ?? { solved: false, revisit: false };
  const cleanPractice = Boolean(practice) && solved && !assisted;

  progress.records[id] = {
    solved: before.solved || solved,
    revisit: needsPractice || (before.revisit && !cleanPractice)
  };
  save();
}

function updateRoute() {
  const solvedCount = Object.values(progress.records).filter((record) => record.solved).length;
  $("marks").replaceChildren();
  const reward = document.createElement("span");
  reward.textContent = "✦";
  reward.setAttribute("aria-hidden", "true");
  $("marks").append(reward, " " + solvedCount + " / " + questions.length);
  $("marks").setAttribute("aria-label", "已找对 " + solvedCount + " 道题，共 " + questions.length + " 道");

  const reviewCount = missed().length;
  $("review-count").textContent = reviewCount;
  $("review").disabled = reviewCount === 0 || (practice?.kind === "review" && currentId() !== undefined);

  const buttons = rounds.map((round, index) => {
    const total = idsFor(index).filter((id) => progress.records[id]?.solved).length;
    const active = !practice && index === progress.round;
    const button = document.createElement("button");
    button.className = active ? "round active" : "round";
    if (active) button.setAttribute("aria-current", "step");

    const seal = document.createElement("span");
    seal.className = "seal";
    seal.setAttribute("aria-hidden", "true");
    seal.textContent = total === perRound ? "✓" : round.sign;

    const name = document.createElement("span");
    const title = document.createElement("strong");
    title.textContent = round.name;
    const caption = document.createElement("small");
    caption.textContent = round.caption;
    name.append(title, caption);

    const tally = document.createElement("span");
    tally.className = "tally";
    tally.textContent = total + " / " + perRound;
    button.append(seal, name, tally);
    button.addEventListener("click", () => openRound(index, true));
    return button;
  });
  $("route").replaceChildren(...buttons);
}

function updateGuide(question, showDiagram = false) {
  $("guide").hidden = showDiagram;
  $("diagram").hidden = !showDiagram;

  if (!showDiagram) {
    $("guide-text").textContent = "先问自己：题目拿谁作比较标准？";
    $("guide-sub").textContent = "把它当作 100%，再找哪个量和百分数对应。";
    return;
  }

  const maximum = Math.max(100, question.rate);
  $("base-label").textContent = question.labels[0];
  $("other-label").textContent = question.labels[1];
  const formatted = percent.format(question.rate);
  const isApproximate = Math.abs(question.rate - Number(formatted.replace(/,/g, ""))) > 0.0001;
  $("other-percent").textContent = (isApproximate ? "约 " : "") + formatted + "%";
  $("base-bar").style.width = 100 / maximum * 100 + "%";
  $("other-bar").style.width = question.rate / maximum * 100 + "%";
  $("relation").textContent = question.relation;
  $("equation").textContent = question.equation;
}

function choiceOrder() {
  return practice ? [1, 2, 0] : [0, 1, 2];
}

function showOptions(question, solved) {
  $("options").replaceChildren(...choiceOrder().map((optionIndex, position) => {
    const option = question.options[optionIndex];
    const correct = solved && optionIndex === question.correct;
    const wrong = !solved && position === lastWrong;
    const button = document.createElement("button");
    button.className = "option" + (correct ? " correct" : wrong ? " incorrect" : "");
    button.disabled = solved;

    const key = document.createElement("span");
    key.className = "key";
    key.textContent = position + 1;
    key.setAttribute("aria-hidden", "true");

    const label = document.createElement("span");
    label.textContent = option;
    button.append(key, label);

    if (correct || wrong) {
      const mark = document.createElement("span");
      mark.className = "result-icon";
      mark.setAttribute("aria-hidden", "true");
      mark.textContent = correct ? "✓" : "×";
      button.append(mark);
    }

    button.addEventListener("click", () => choose(position));
    return button;
  }));
}

function updateQuestion(id) {
  const question = questions[id];
  const solved = isSolved(id);
  const total = practice ? practice.ids.length : perRound;
  const position = practice ? practice.position : progress.cursor[progress.round];
  const completed = position + Number(solved);

  $("scene").textContent = question.scene;
  $("count").textContent = (practice?.kind === "review" ? "回练 " : "第 ") + (position + 1) + " / " + total + " 题";
  $("meter").setAttribute("aria-valuemax", total);
  $("meter").setAttribute("aria-valuenow", completed);
  $("meter-fill").style.width = completed / total * 100 + "%";
  $("stem").textContent = question.stem;

  showOptions(question, solved);
  const feedback = $("feedback");
  feedback.className = "feedback" + (solved ? " good" : lastWrong !== -1 ? " try" : "");
  if (solved) {
    feedback.textContent = "找到了！" + question.labels[0] + "是 100%。";
  } else if (hintOpen) {
    feedback.textContent = (lastWrong !== -1 ? "再想想。" : "") + question.clue;
  } else if (lastWrong !== -1) {
    feedback.textContent = "再选一次。";
  } else {
    feedback.textContent = "";
  }

  $("hint").textContent = solved ? "看线段图" : hintOpen ? "收起提示" : "看提示";
  $("next").disabled = !solved;
  $("next").textContent = position + 1 === total ? "查看结果" : "下一题";
  updateGuide(question, solved);
}

function addSummaryButton(label, action, primary = false) {
  const button = document.createElement("button");
  button.className = primary ? "primary" : "outline";
  button.textContent = label;
  button.addEventListener("click", action);
  $("summary-buttons").append(button);
}

function finishScreen() {
  const reviewCount = missed().length;
  const completedAll = rounds.every((_, index) => progress.cursor[index] === perRound);
  const round = progress.round;
  const review = practice?.kind === "review";

  $("summary-tag").textContent = practice ? review ? "错题回练" : "再玩一轮" : rounds[round].name;
  $("summary-title").textContent = practice ? "这一轮练完了！" : completedAll ? "三关全部完成！" : "这一关破案了！";
  $("summary-text").textContent = reviewCount
    ? "还有 " + reviewCount + " 道题可以回练。先说出谁是 100%，再自己选一次。"
    : "这一轮的数量关系都找出来了。";
  $("summary-buttons").replaceChildren();

  if (practice) {
    addSummaryButton("回到关卡", () => openRound(round, true), true);
  } else if (round < rounds.length - 1 && !completedAll) {
    addSummaryButton("进入下一关", () => openRound(round + 1, true), true);
  }
  if (reviewCount) addSummaryButton("回练 " + reviewCount + " 题", () => openPractice("review", missed()));
  if (!practice) addSummaryButton("重玩本关", () => openPractice("replay", idsFor(round)));
  updateGuide();
}

function render(focus = false) {
  updateRoute();
  const id = currentId();
  $("question").hidden = id === undefined;
  $("summary").hidden = id !== undefined;
  $("math").open = false;
  if (id === undefined) {
    finishScreen();
    if (focus) $("summary-title").focus();
  } else {
    updateQuestion(id);
    if (focus) $("stem").focus();
  }
}

function choose(position) {
  const id = currentId();
  if (id === undefined || isSolved(id)) return;

  const correct = choiceOrder()[position] === questions[id].correct;
  if (correct) {
    if (practice) practice.solved = true;
    recordAttempt(id, true, assisted);
  } else {
    assisted = true;
    lastWrong = position;
    hintOpen = true;
    recordAttempt(id, false, true);
  }

  updateRoute();
  updateQuestion(id);
  if (!correct) $("options").children[position].focus({ preventScroll: true });
}

function advance() {
  const id = currentId();
  if (id === undefined || !isSolved(id)) return;

  if (practice) {
    practice.position += 1;
    practice.solved = false;
  } else {
    progress.cursor[progress.round] += 1;
    save();
  }
  clearAttempt();
  render(true);
}

$("hint").addEventListener("click", () => {
  const id = currentId();
  if (id === undefined) return;
  if (isSolved(id)) {
    $("diagram").scrollIntoView({ block: "nearest" });
    $("math").querySelector("summary").focus({ preventScroll: true });
    return;
  }

  hintOpen = !hintOpen;
  if (hintOpen) {
    assisted = true;
    recordAttempt(id, false, true);
  }
  updateRoute();
  updateQuestion(id);
});

$("next").addEventListener("click", advance);
$("review").addEventListener("click", () => openPractice("review", missed()));

document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.repeat || currentId() === undefined) return;
  if (/^[123]$/.test(event.key)) {
    event.preventDefault();
    choose(Number(event.key) - 1);
  } else if (event.key === "Enter" && !event.target.closest("button, summary, a") && isSolved(currentId())) {
    event.preventDefault();
    advance();
  }
});

render();
