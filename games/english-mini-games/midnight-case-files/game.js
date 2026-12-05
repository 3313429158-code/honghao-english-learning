"use strict";

const $ = (id) => document.getElementById(id);
const saveKey = "midnight-case-files-v1";
const newCheck = () => ({ picked: [], hint: false, helped: false, graded: false, proved: false });

function readState() {
  try {
    const state = JSON.parse(localStorage.getItem(saveKey));
    if (state && dossiers[state.file] && state.cases?.length === dossiers.length && state.pending) return state;
  } catch {
    // The files can still be investigated without persistent storage.
  }
  return {
    file: 0, view: "case", cases: dossiers.map(() => ({ next: 0, check: null })),
    pending: {}, review: null
  };
}

const state = readState();
const keyOf = (file, task) => `${file}:${task}`;
const due = () => Object.keys(state.pending).length;

function save() {
  try {
    localStorage.setItem(saveKey, JSON.stringify(state));
  } catch {
    $("storage").textContent = "当前浏览器无法保存进度。关闭页面后将重新开始。";
  }
}

function active() {
  const reviewing = state.view === "review";
  const session = reviewing ? state.review : state.cases[state.file];
  if (!session) return null;
  const record = reviewing ? session.queue[session.next] : [state.file, session.next];
  if (!record) return null;
  const [file, task] = record;
  const dossier = dossiers[file];
  if (!dossier.tasks[task]) return null;
  session.check ??= newCheck();
  return { file, task, dossier, question: dossier.tasks[task], check: session.check, session };
}

function tally(file) {
  const record = state.cases[file];
  return record.next + Number(Boolean(record.check?.proved));
}

function node(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

function action(label, className, handler) {
  const button = node("button", className, label);
  button.type = "button";
  button.addEventListener("click", handler);
  return button;
}

function goTop() {
  $("file-title").focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "auto" });
}

function updateHeader(turn) {
  const file = turn?.file ?? state.file;
  const current = dossiers[file];
  $("file-title").textContent = current.title;
  $("case-code").textContent = `案卷 ${String(file + 1).padStart(2, "0")} · ${current.place}`;
  const picture = $("scene");
  if (picture.dataset.art !== current.art) {
    picture.dataset.art = current.art;
    picture.src = `${current.art}.webp`;
    picture.alt = caseArt[current.art];
  }
  $("review").setAttribute("aria-pressed", String(state.view === "review"));
  $("review-count").textContent = due();
  $("case-count").textContent = `${dossiers.filter((dossier, index) => tally(index) === dossier.tasks.length).length}/${dossiers.length}`;
}

function renderClips(turn) {
  const { question, check, dossier } = turn;
  const target = question[1].length;
  $("rack-count").textContent = `已夹 ${check.picked.length} / ${target} 条`;
  const chips = check.picked.map((line) => {
    const clip = action(`第 ${line} 条`, "clip", () => toggleLine(line, true));
    clip.title = dossier.lines[line - 1];
    clip.setAttribute("aria-label", check.proved ? `第 ${line} 条已核实` : `取下第 ${line} 条线索`);
    clip.disabled = check.proved;
    return clip;
  });
  for (let index = chips.length; index < target; index++) {
    chips.push(node("span", "clip slot", "空位"));
  }
  $("clips").replaceChildren(...chips);
  $("submit").disabled = !check.proved && check.picked.length !== target;
  $("submit").textContent = check.proved ? "下一结论" : "递交证据";
}

function feedback(text, kind = "") {
  const notice = $("feedback");
  notice.hidden = !text;
  notice.textContent = text;
  notice.dataset.kind = kind;
}

function refreshLines(turn) {
  const { question, check } = turn;
  for (const row of $("sources").querySelectorAll(".line")) {
    const line = Number(row.dataset.line);
    const picked = check.picked.includes(line);
    row.disabled = check.proved;
    row.setAttribute("aria-pressed", String(picked));
    row.dataset.state = picked && check.graded ? (question[1].includes(line) ? "right" : "wrong") : "";
    row.querySelector(".line-state").textContent = picked ? (row.dataset.state === "wrong" ? "↺" : "✓") : "+";
  }
}

function toggleLine(line, fromClip = false) {
  const turn = active();
  if (!turn || turn.check.proved) return;
  const { question, check } = turn;
  const has = check.picked.includes(line);
  if (!has && check.picked.length >= question[1].length) {
    feedback("证据夹满了。点已夹的线索可以取下，再换一条。");
    return;
  }
  check.picked = has ? check.picked.filter((item) => item !== line) : [...check.picked, line];
  check.graded = false;
  feedback("");
  refreshLines(turn);
  renderClips(turn);
  if (fromClip) $("sources").querySelector(`[data-line="${line}"]`).focus();
  save();
}

function drawSources(turn) {
  const rows = turn.dossier.lines.map((text, index) => {
    const number = index + 1;
    const row = node("li", "source");
    const control = action("", "line", () => toggleLine(number));
    control.dataset.line = number;
    const badge = node("span", "line-number", String(number));
    badge.setAttribute("aria-hidden", "true");
    const copy = node("span", "line-text", text);
    copy.lang = "en";
    const mark = node("span", "line-state");
    mark.setAttribute("aria-hidden", "true");
    control.append(badge, copy, mark);
    row.append(control);
    return row;
  });
  $("sources").replaceChildren(...rows);
  refreshLines(turn);
}

function showHint(turn) {
  $("clue").textContent = turn.question[2];
  $("clue").hidden = !turn.check.hint || turn.check.proved;
  $("hint").textContent = turn.check.hint && !turn.check.proved ? "收起提示" : "查证提示";
  $("hint").disabled = turn.check.proved;
  $("hint").setAttribute("aria-expanded", String(turn.check.hint && !turn.check.proved));
}

function endScreen() {
  const reviewing = state.view === "review";
  const msg = state.review
    ? `独立查证 ${state.review.clean} 条结论。还有 ${due()} 条待回练。`
    : `答错或看过提示的结论会加入待回练。当前有 ${due()} 条。`;
  const label = reviewing ? "回练" : "本案归档";
  $("claim-label").textContent = label;
  $("claim").lang = "zh-CN";
  $("claim").textContent = reviewing ? (state.review ? "回练结束" : "重新查证") : "三个结论已核实";
  const copy = node("p", "result-copy", reviewing ? msg : "已把证据收进档案。可以继续查阅下一案。");
  const actions = node("div", "result-actions");
  if (reviewing) {
    if (due()) actions.append(action(`回练 ${due()} 条结论`, "submit", startReview));
    actions.append(action("回到当前案卷", "outline", toggleReview));
  } else {
    if (state.file < dossiers.length - 1) {
      actions.append(action("打开下一案", "submit", () => {
        state.file += 1;
        render();
        save();
        goTop();
      }));
    }
    actions.append(action("查看档案柜", "outline", openCabinet));
    if (due()) actions.append(action(`待回练 ${due()} 条`, "outline", toggleReview));
  }
  $("result-screen").replaceChildren(copy, actions);
}

function render() {
  const turn = active();
  updateHeader(turn);
  for (const id of ["reading", "dock", "hint"]) $(id).hidden = !turn;
  $("result-screen").hidden = Boolean(turn);
  if (!turn) {
    $("clue").hidden = true;
    endScreen();
    return;
  }
  const { dossier, question, task, check } = turn;
  $("claim-label").textContent = state.view === "review"
    ? `回练 · 第 ${turn.session.next + 1} / ${turn.session.queue.length} 个结论`
    : `待证结论 ${task + 1} / ${dossier.tasks.length}`;
  $("claim").lang = "en";
  $("claim").textContent = question[0];
  $("direction").textContent = question[1].length === 1 ? "点原文，夹出能证明结论的一条。" : "点原文，夹出两条能一起证明结论的线索。";
  drawSources(turn);
  renderClips(turn);
  showHint(turn);
  if (check.proved) feedback(question[3], "right");
  else if (check.graded) feedback("保留有用的线索，取下标「↺」的线索再找。", "wrong");
  else feedback("");
}

function submit(event) {
  const turn = active();
  if (!turn) return;
  const { check, question, session, file, task } = turn;
  if (check.proved) {
    if (event.pointerType === "mouse" && event.detail > 1) return;
    session.next += 1;
    session.check = null;
    render();
    save();
    goTop();
    return;
  }
  if (check.picked.length !== question[1].length) return;
  check.graded = true;
  check.proved = check.picked.every((line) => question[1].includes(line));
  if (check.proved) {
    if (state.view === "review" && !check.helped) {
      delete state.pending[keyOf(file, task)];
      session.clean += 1;
    }
    feedback(question[3], "right");
  } else {
    check.helped = true;
    state.pending[keyOf(file, task)] = true;
    feedback("保留有用的线索，取下标「↺」的线索再找。", "wrong");
  }
  updateHeader(turn);
  refreshLines(turn);
  renderClips(turn);
  showHint(turn);
  save();
}

function toggleReview() {
  state.view = state.view === "case" ? "review" : "case";
  if (state.view === "review" && state.review?.next >= state.review?.queue.length) state.review = null;
  render();
  save();
  goTop();
}

function startReview() {
  const queue = Object.keys(state.pending)
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((id) => id.split(":").map(Number));
  if (!queue.length) return;
  state.view = "review";
  state.review = { queue, next: 0, clean: 0, check: null };
  render();
  save();
  goTop();
}

function openCabinet() {
  const files = dossiers.map((dossier, index) => {
    const option = action("", "case-option", () => {
      $("cabinet").close();
      state.file = index;
      state.view = "case";
      render();
      save();
      goTop();
    });
    option.append(node("strong", "", dossier.title), node("span", "", `案卷 ${String(index + 1).padStart(2,"0")} · ${tally(index)} / ${dossier.tasks.length} 已核实`));
    return option;
  });
  $("case-list").replaceChildren(...files);
  $("cabinet").showModal();
}

$("files").addEventListener("click", openCabinet);
$("cabinet-close").addEventListener("click", () => $("cabinet").close());
$("review").addEventListener("click", toggleReview);
$("submit").addEventListener("click", submit);
$("hint").addEventListener("click", () => {
  const turn = active();
  if (!turn || turn.check.proved) return;
  turn.check.hint = !turn.check.hint;
  if (turn.check.hint) {
    turn.check.helped = true;
    state.pending[keyOf(turn.file, turn.task)] = true;
  }
  showHint(turn);
  updateHeader(turn);
  save();
});
render();
