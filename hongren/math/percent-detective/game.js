"use strict";

const perRound = 8;
const storageKey = "percent-detective-v1";
const $ = (id) => document.getElementById(id);
const percent = new Intl.NumberFormat("zh-CN", { maximumFractionDigits: 2 });

function blankAttempt() {
  return { baseFound: false, lastWrong: -1, assisted: false, hintOpen: false };
}

function readPractice(saved) {
  if (!saved || !["review", "replay"].includes(saved.kind) || !Array.isArray(saved.ids)) return null;
  const ids = [...new Set(saved.ids.filter((id) => Number.isInteger(id) && id >= 0 && id < questions.length))];
  if (!ids.length || !Number.isInteger(saved.position) || saved.position < 0 || saved.position > ids.length) return null;
  return { kind: saved.kind, ids, position: saved.position, solved: saved.solved === true };
}

function loadProgress() {
  const empty = { round: 0, cursor: rounds.map(() => 0), records: {}, practice: null, attempt: blankAttempt() };
  try {
    const raw = JSON.parse(localStorage.getItem(storageKey));
    if (!raw || !Array.isArray(raw.cursor) || typeof raw.records !== "object" || !raw.records) return empty;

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
    const saved = raw.attempt;
    const attempt = saved && typeof saved === "object" ? {
      baseFound: saved.baseFound === true,
      lastWrong: [0, 1, 2].includes(saved.lastWrong) ? saved.lastWrong : -1,
      assisted: saved.assisted === true,
      hintOpen: saved.hintOpen === true
    } : blankAttempt();
    return { round, cursor, records, practice: readPractice(raw.practice), attempt };
  } catch {
    return empty;
  }
}

const progress = loadProgress();

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    // Keep the round playable when the browser blocks storage.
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
  const { practice, round, cursor } = progress;
  return practice ? practice.ids[practice.position] : idsFor(round)[cursor[round]];
}

function questionFor(id) {
  const variant = progress.practice?.kind === "review";
  const question = variant ? variants[id] : questions[id];
  const followup = followups[id]?.[variant ? 1 : 0];

  return { question, followup };
}

function isSolved(id) {
  const { practice, records } = progress;
  return practice ? practice.solved : records[id]?.solved === true;
}

function openRound(round, focus) {
  if (!progress.practice && round === progress.round) return;
  progress.practice = null;
  progress.round = round;
  progress.attempt = blankAttempt();
  save();
  render(focus);
}

function openPractice(kind, ids) {
  if (ids.length === 0) return;
  progress.practice = { kind, ids, position: 0, solved: false };
  progress.attempt = blankAttempt();
  save();
  render(true);
}

function recordAttempt(id, solved, needsPractice) {
  const before = progress.records[id] ?? { solved: false, revisit: false };
  const cleanPractice = Boolean(progress.practice) && solved && !progress.attempt.assisted;
  const mainCompleted = solved && progress.practice?.kind !== "review";

  progress.records[id] = {
    solved: before.solved || mainCompleted,
    revisit: needsPractice || (before.revisit && !cleanPractice)
  };
}

function updateRoute() {
  const records = Object.values(progress.records);
  const totalSolved = records.filter((record) => record.solved).length;
  const independent = records.filter((record) => record.solved && !record.revisit).length;
  const reward = document.createElement("span");
  reward.textContent = "✦";
  reward.setAttribute("aria-hidden", "true");
  $("marks").replaceChildren(reward, totalSolved + " / " + questions.length + " 已完成");
  $("independent").textContent = "独立过关 " + independent + " 题";

  const reviewCount = missed().length;
  $("review-count").textContent = reviewCount;
  $("review").disabled = reviewCount === 0 || (progress.practice?.kind === "review" && currentId() !== undefined);

  const buttons = rounds.map((round, index) => {
    const total = idsFor(index).filter((id) => progress.records[id]?.solved).length;
    const active = !progress.practice && index === progress.round;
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

function updateGuide(question, showDiagram = false, secondStep = false) {
  $("guide").hidden = showDiagram;
  $("diagram").hidden = !showDiagram;

  if (!showDiagram) {
    $("guide-text").textContent = secondStep ? "把题里给出的数量和对应的百分率配起来。" : "先问自己。题目拿谁作比较标准？";
    $("guide-sub").textContent = secondStep ? "看清问的是增加的部分、变化后的量，还是剩下的部分。" : "把它当作 100%，再找哪个量和百分数对应。";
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
  return progress.practice?.kind === "replay" ? [1, 2, 0] : [0, 1, 2];
}

function showOptions(options, correctIndex, solved) {
  $("options").replaceChildren(...choiceOrder().map((optionIndex, position) => {
    const correct = solved && optionIndex === correctIndex;
    const wrong = !solved && position === progress.attempt.lastWrong;
    const button = document.createElement("button");
    button.className = "option" + (correct ? " correct" : wrong ? " incorrect" : "");
    button.disabled = solved;

    const key = document.createElement("span");
    key.className = "key";
    key.textContent = position + 1;
    key.setAttribute("aria-hidden", "true");

    const label = document.createElement("span");
    label.textContent = options[optionIndex];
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
  const { question, followup } = questionFor(id);
  const { practice, attempt } = progress;
  const solved = isSolved(id);
  const total = practice ? practice.ids.length : perRound;
  const position = practice ? practice.position : progress.cursor[progress.round];
  const completed = position + Number(solved);
  const secondStep = Boolean(followup && (attempt.baseFound || solved));

  $("scene").textContent = question.scene;
  $("count").textContent = (practice?.kind === "review" ? "回练 " : "第 ") + (position + 1) + " / " + total + " 题";
  $("meter").setAttribute("aria-valuemax", total);
  $("meter").setAttribute("aria-valuenow", completed);
  $("meter-fill").style.width = completed / total * 100 + "%";
  $("stem").textContent = question.stem;
  $("step").hidden = !followup;
  $("step-note").textContent = secondStep ? "第 2 步 · 上一问的 100% 是" + question.labels[0] : "第 1 步 · 找到 100%";
  $("followup").hidden = !secondStep;
  $("followup").textContent = followup?.[0] ?? "";

  const options = secondStep ? followup[1] : question.options;
  const correct = secondStep ? followup[2] : question.correct;
  $("options").setAttribute("aria-label", secondStep ? "选择对应百分率" : "选择比较标准");
  showOptions(options, correct, solved);

  const feedback = $("feedback");
  feedback.className = "feedback" + (solved ? " good" : attempt.lastWrong !== -1 ? " try" : "");
  if (solved) {
    feedback.textContent = followup ? (attempt.baseFound ? "两步都找对了！" + followup[4] : "这题已完成。") : "找到了！" + question.labels[0] + "是 100%。";
  } else if (attempt.hintOpen) {
    feedback.textContent = (attempt.lastWrong !== -1 ? "再试一次。" : "") + (secondStep ? followup[3] : question.clue);
  } else {
    feedback.textContent = attempt.lastWrong !== -1 ? "再选一次。" : "";
  }

  $("hint").textContent = solved ? "看线段图" : attempt.hintOpen ? "收起提示" : "看提示";
  $("next").disabled = !solved;
  $("next").textContent = position + 1 === total ? "查看结果" : "下一题";
  updateGuide(question, solved, secondStep);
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
  const { round, practice } = progress;
  const review = practice?.kind === "review";

  $("summary-tag").textContent = practice ? review ? "错题回练" : "再玩一轮" : rounds[round].name;
  $("summary-title").textContent = practice ? "这一轮练完了！" : completedAll ? "三关全部完成！" : "这一关破案了！";
  $("summary-text").textContent = reviewCount
    ? "还有 " + reviewCount + " 道题可以回练。试试新情境里的 100% 是谁。"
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

function focusQuestion() {
  if ($("followup").hidden) {
    $("stem").focus();
  } else {
    $("followup").focus();
  }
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
    if (focus) focusQuestion();
  }
}

function choose(position) {
  const id = currentId();
  if (id === undefined || isSolved(id)) return;

  const { question, followup } = questionFor(id);
  const { attempt, practice } = progress;
  const secondStep = Boolean(followup && attempt.baseFound);
  const correct = choiceOrder()[position] === (secondStep ? followup[2] : question.correct);

  if (!correct) {
    attempt.assisted = true;
    attempt.lastWrong = position;
    attempt.hintOpen = true;
    recordAttempt(id, false, true);
  } else if (followup && !secondStep) {
    attempt.baseFound = true;
    attempt.lastWrong = -1;
    attempt.hintOpen = false;
  } else {
    if (practice) practice.solved = true;
    recordAttempt(id, true, attempt.assisted);
  }

  save();
  updateRoute();
  updateQuestion(id);
  if (!correct) {
    $("options").children[position].focus({ preventScroll: true });
  } else if (followup && !secondStep) {
    focusQuestion();
  }
}

function advance() {
  const id = currentId();
  if (id === undefined || !isSolved(id)) return;

  const { practice } = progress;
  if (practice) {
    practice.position += 1;
    practice.solved = false;
  } else {
    progress.cursor[progress.round] += 1;
  }
  progress.attempt = blankAttempt();
  save();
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

  const { attempt } = progress;
  attempt.hintOpen = !attempt.hintOpen;
  if (attempt.hintOpen) {
    attempt.assisted = true;
    recordAttempt(id, false, true);
  }
  save();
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
