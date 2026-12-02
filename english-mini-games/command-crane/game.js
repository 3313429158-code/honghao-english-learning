"use strict";

const $ = (id) => document.getElementById(id);
const key = "command-crane-v1";
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const freshYard = { gate: true, bridge: true, light: true, cart: 12, box: false, map: false };
const freshRun = (size) => ({ slots: Array(size).fill(null), hint: false, helped: false, wrong: false, solved: false });

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved && yards[saved.yard] && saved.runs?.length === yards.length && saved.pending) return saved;
  } catch {
    // The game remains playable when a browser blocks the storage.
  }
  return {
    yard: 0, mode: "route", seed: Math.floor(Math.random() * 0x100000000),
    runs: yards.map(() => ({ index: 0, draft: null })), pending: {}, review: null
  };
}

const state = load();
let targetSlot = null;
let feedback = null;
let running = false;
let timer = 0;
let runGeneration = 0;
let scene = { ...freshYard };
const lifts = new Set();

function save() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    $("storage").textContent = "当前浏览器无法保存进度。关闭页面后需重新开始。";
  }
}

const due = () => Object.keys(state.pending).length;
const orderKey = (turn) => `${turn.group}:${turn.index}`;

function current() {
  const reviewing = state.mode === "review";
  const run = reviewing ? state.review : state.runs[state.yard];
  if (!run) return null;
  const offset = reviewing ? run.queue[run.index] : [state.yard, run.index];
  if (!offset) return null;
  const [group, index] = offset;
  const order = orders[group][index];
  if (!order) return null;
  run.draft ??= freshRun(order.tokens.length);
  return { group, index, order, draft: run.draft, run };
}

function element(tag, className, label) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (label !== undefined) node.textContent = label;
  return node;
}

function button(label, type, handler) {
  const node = element("button", type, label);
  node.type = "button";
  node.addEventListener("click", handler);
  return node;
}

function shuffle(turn) {
  const ids = turn.order.tokens.map((_, index) => index);
  let seed = state.seed ^ ((turn.group + 1) * 62379) ^ ((turn.index + 1) * 19583) ^ (state.mode === "review" ? 192823 : 0);
  for (let index = ids.length - 1; index > 0; index--) {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    const dest = (seed >>> 0) % (index + 1);
    [ids[index], ids[dest]] = [ids[dest], ids[index]];
  }
  if (matches(turn.order, ids)) ids.reverse();
  return ids;
}

const matches = (order, row) => order.answers.some(answer => answer.every((id, index) => id === row[index]));

function paintStage() {
  $("gate").classList.toggle("open", scene.gate);
  $("bridge").classList.toggle("down", scene.bridge);
  $("light").classList.toggle("on", scene.light);
  $("box").classList.toggle("delivered", scene.box);
  $("map").classList.toggle("shown", scene.map);
  $("stage").style.setProperty("--cart-x", `${scene.cart}%`);
}

const stageChanges = {
  open: { gate: true }, close: { gate: false }, rise: { bridge: false }, lower: { bridge: true },
  light: { light: true }, dark: { light: false }, move: { cart: 83 }, stop: { cart: 80 },
  box: { box: true }, map: { map: true }
};

function setAction(action) {
  Object.assign(scene, stageChanges[action]);
  paintStage();
}

function resetStage(order, finished) {
  const stage = $("stage");
  stage.classList.add("resetting");
  scene = { ...freshYard, ...order?.starts };
  if (finished) for (const action of order.actions) Object.assign(scene, stageChanges[action]);
  paintStage();
  stage.getBoundingClientRect();
  stage.classList.remove("resetting");
  $("stage-caption").hidden = true;
}

function tellStage(text) {
  const caption = $("stage-caption");
  caption.hidden = false;
  caption.textContent = text;
}

function playScene(turn) {
  clearTimeout(timer);
  const generation = ++runGeneration;
  running = true;
  resetStage(turn.order, false);
  updateButtons(turn);
  const actions = turn.order.actions;
  const compact = reducedMotion.matches;
  let step = 0;
  function playStep() {
    if (generation !== runGeneration) return;
    const current = actions[step];
    setAction(current);
    const caption = turn.order.note || signals[current];
    if (caption) tellStage(caption);
    step += 1;
    timer = setTimeout(step < actions.length ? playStep : () => {
      if (generation !== runGeneration) return;
      running = false;
      timer = 0;
      updateButtons(turn);
    }, compact ? 100 : (current === "wait" ? 430 : 620));
  }
  playStep();
}

function cancelScene() {
  clearTimeout(timer);
  timer = 0;
  runGeneration += 1;
  running = false;
  for (const anim of lifts) anim.cancel();
  lifts.clear();
}

function showFeedback() {
  $("feedback").hidden = !feedback;
  $("feedback").textContent = feedback?.text ?? "";
  $("feedback").dataset.kind = feedback?.kind ?? "";
}

function updateButtons(turn) {
  const { order, draft } = turn;
  const send = $("send");
  send.disabled = running || draft.slots.includes(null);
  send.firstChild.textContent = draft.solved ? "下一条指令 " : "发送指令 ";
  $("replay").hidden = !draft.solved;
  $("replay").disabled = running;
  $("clear").hidden = draft.solved;
  $("clear").disabled = draft.slots.every(value => value === null);
  $("hint").disabled = draft.solved || running;
  $("hint").setAttribute("aria-expanded", String(draft.hint && !draft.solved));
  $("hint").textContent = draft.hint && !draft.solved ? "收起提示" : "语序提示";
  $("clue").hidden = !draft.hint || draft.solved;
  $("clue").textContent = order.hint;
  $("command-line").hidden = !draft.solved;
  $("command-line").textContent = draft.solved ? sentence(order, draft.slots) : "";
  showFeedback();
}

function nextOpen(row) {
  const open = row.indexOf(null);
  return open < 0 ? null : open;
}

function markWrong(order, row) {
  const matchingPrefix = order.answers.map(answer => {
    const firstError = answer.findIndex((id, index) => row[index] !== id);
    return firstError < 0 ? row.length : firstError;
  });
  return Math.max(...matchingPrefix);
}

function dragToken(event, id) {
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/command-crane-token", String(id));
}

function renderWords(turn) {
  const { order, draft } = turn;
  const next = targetSlot ?? nextOpen(draft.slots);
  const error = draft.wrong ? markWrong(order, draft.slots) : -1;
  const slots = draft.slots.map((token, index) => {
    const text = token === null ? String(index + 1) : order.tokens[token];
    const node = button(text, "slot", () => {
      if (token === null) {
        targetSlot = index;
        renderWords(turn);
        $("slots").children[index].focus({ preventScroll: true });
      } else {
        draft.slots[index] = null;
        afterChange(turn);
        $("slots").children[index].focus({ preventScroll: true });
      }
    });
    node.setAttribute("aria-label", token === null ? `选择第 ${index + 1} 个空位` : `取下第 ${index + 1} 块 ${text}`);
    node.classList.toggle("has-token", token !== null);
    node.classList.toggle("target", !draft.solved && index === next);
    node.classList.toggle("error", index === error);
    node.disabled = draft.solved;
    if (!draft.solved) {
      if (token !== null) {
        node.draggable = true;
        node.addEventListener("dragstart", (event) => dragToken(event, token));
      }
      node.addEventListener("dragover", (event) => {
        if (!event.dataTransfer.types.includes("text/command-crane-token")) return;
        event.preventDefault();
        node.classList.add("drop");
      });
      node.addEventListener("dragleave", () => node.classList.remove("drop"));
      node.addEventListener("drop", (event) => {
        event.preventDefault();
        node.classList.remove("drop");
        const id = event.dataTransfer.getData("text/command-crane-token");
        if (/^\d+$/.test(id)) install(Number(id), index);
      });
    }
    return node;
  });
  const bank = shuffle(turn).map((id) => {
    const node = button(order.tokens[id], "token", (event) => {
      const dest = targetSlot ?? nextOpen(draft.slots);
      if (dest === null) return;
      install(id, dest, node.getBoundingClientRect());
      if (event.detail === 0) ($("bank").querySelector("button:not(:disabled)") ?? $("send")).focus({ preventScroll: true });
    });
    node.dataset.token = id;
    node.disabled = draft.solved || draft.slots.includes(id);
    if (!node.disabled) {
      node.draggable = true;
      node.addEventListener("dragstart", (event) => dragToken(event, id));
    }
    return node;
  });
  $("slots").replaceChildren(...slots);
  $("bank").replaceChildren(...bank);
}

function afterChange(turn) {
  targetSlot = null;
  turn.draft.wrong = false;
  feedback = null;
  renderWords(turn);
  updateButtons(turn);
  save();
}

function animateLift(text, start, end) {
  if (reducedMotion.matches || !start.width || !end.width) return;
  const tile = element("div", "flying", text);
  const x = end.left + end.width / 2 - start.left - start.width / 2;
  const y = end.top + end.height / 2 - start.top - start.height / 2;
  Object.assign(tile.style, { left: `${start.left}px`, top: `${start.top}px`, width: `${start.width}px`, height: `${start.height}px` });
  document.body.append(tile);
  const arc = tile.animate([
    { transform: "translate(0,0)" },
    { transform: `translate(${x * .52}px,${Math.min(-24, y * .6 - 20)}px) rotate(-5deg)`, offset: .52 },
    { transform: `translate(${x}px,${y}px) scale(.85)`, opacity: .16 }
  ], { duration: 270, easing: "ease-out" });
  lifts.add(arc);
  arc.finished.catch(() => {}).finally(() => {
    tile.remove();
    lifts.delete(arc);
  });
}

function install(id, dest, source) {
  const turn = current();
  if (!turn || turn.draft.solved || running || !turn.order.tokens[id] || dest < 0 || dest >= turn.draft.slots.length) return;
  const slots = turn.draft.slots;
  const from = slots.indexOf(id);
  if (from === dest) return;
  const displaced = slots[dest];
  slots[dest] = id;
  if (from >= 0) slots[from] = displaced;
  afterChange(turn);
  if (source) animateLift(turn.order.tokens[id], source, $("slots").children[dest].getBoundingClientRect());
}

function refreshHeading(turn) {
  const group = turn?.group ?? state.yard;
  const yard = yards[group];
  $("yard").value = state.yard;
  $("pending").textContent = due();
  $("review").setAttribute("aria-pressed", String(state.mode === "review"));
  $("stage-tag").textContent = yard.name;
  const img = $("backdrop");
  if (img.dataset.scene !== yard.art) {
    img.dataset.scene = yard.art;
    img.src = `${yard.art}.webp`;
  }
}

function end() {
  const reviewing = state.mode === "review";
  $("order-note").textContent = reviewing ? "回练站" : yards[state.yard].name;
  $("order-title").textContent = reviewing ? (state.review ? "这轮调度结束" : "重新排一遍") : "本站指令完成";
  const copy = element("p", "finish-copy", reviewing
    ? (state.review ? `独立完成 ${state.review.clean} 条。还有 ${due()} 条待回练。` : `答错或看过提示的指令可重新吊装。当前有 ${due()} 条。`)
    : "六条指令都发出去了。");
  const actions = element("div", "finish-actions");
  if (reviewing) {
    if (due()) actions.append(button(`回练 ${due()} 条`, "primary", startReview));
    actions.append(button("返回当前站点", "side-button", toggleReview));
  } else {
    if (state.yard < yards.length - 1) actions.append(button("去下一站", "primary", () => {
      state.yard += 1;
      moveOn();
    }));
    if (due()) actions.append(button(`回练 ${due()} 条`, "side-button", toggleReview));
  }
  $("finish").replaceChildren(copy, actions);
}

function render() {
  const turn = current();
  refreshHeading(turn);
  $("controls").hidden = !turn;
  $("hint").hidden = !turn;
  $("finish").hidden = Boolean(turn);
  resetStage(turn?.order, Boolean(turn?.draft.solved));
  if (!turn) {
    $("clue").hidden = true;
    end();
    return;
  }
  const { group, index, order, draft, run } = turn;
  $("order-note").textContent = state.mode === "review"
    ? `回练 · ${run.index + 1} / ${run.queue.length}`
    : `${index + 1} / ${orders[group].length} · ${yards[group].focus}`;
  $("order-title").textContent = order.prompt;
  if (draft.solved) feedback = { kind: "right", text: "指令已执行。" };
  else if (draft.wrong) feedback = { kind: "wrong", text: "从标出的词块开始，重新检查语序。" };
  else feedback = null;
  renderWords(turn);
  updateButtons(turn);
}

function moveOn() {
  cancelScene();
  targetSlot = null;
  render();
  save();
  $("order-title").focus({ preventScroll: true });
  window.scrollTo({ top: 0, behavior: "auto" });
}

function sendCommand(event) {
  const turn = current();
  if (!turn || running || turn.draft.slots.includes(null)) return;
  const { order, draft, run } = turn;
  if (draft.solved) {
    if (event.pointerType === "mouse" && event.detail > 1) return;
    run.index += 1;
    run.draft = null;
    moveOn();
    return;
  }
  if (matches(order, draft.slots)) {
    draft.wrong = false;
    draft.solved = true;
    if (state.mode === "review" && !draft.helped) {
      delete state.pending[orderKey(turn)];
      run.clean += 1;
    }
    feedback = { kind: "right", text: "语序正确。看站点执行指令。" };
    refreshHeading(turn);
    renderWords(turn);
    playScene(turn);
    $("stage").scrollIntoView({ block: "nearest" });
  } else {
    draft.wrong = true;
    draft.helped = true;
    state.pending[orderKey(turn)] = true;
    feedback = { kind: "wrong", text: "从标出的词块开始，重新检查语序。" };
    refreshHeading(turn);
    renderWords(turn);
    updateButtons(turn);
  }
  save();
}

function toggleReview() {
  state.mode = state.mode === "review" ? "route" : "review";
  if (state.mode === "review" && state.review?.index >= state.review?.queue.length) state.review = null;
  moveOn();
}

function startReview() {
  const queue = Object.keys(state.pending).sort().map(id => id.split(":").map(Number));
  if (!queue.length) return;
  state.mode = "review";
  state.review = { queue, index: 0, clean: 0, draft: null };
  moveOn();
}

$("yard").replaceChildren(...yards.map((yard, index) => {
  const option = element("option", "", yard.name);
  option.value = index;
  return option;
}));
$("yard").addEventListener("change", (event) => {
  state.yard = Number(event.target.value);
  state.mode = "route";
  moveOn();
});
$("review").addEventListener("click", toggleReview);
$("send").addEventListener("click", sendCommand);
$("hint").addEventListener("click", () => {
  const turn = current();
  if (!turn || turn.draft.solved) return;
  turn.draft.hint = !turn.draft.hint;
  if (turn.draft.hint) {
    turn.draft.helped = true;
    state.pending[orderKey(turn)] = true;
  }
  refreshHeading(turn);
  updateButtons(turn);
  save();
});
$("clear").addEventListener("click", () => {
  const turn = current();
  if (!turn || turn.draft.solved) return;
  turn.draft.slots.fill(null);
  afterChange(turn);
});
$("replay").addEventListener("click", () => {
  const turn = current();
  if (turn?.draft.solved && !running) playScene(turn);
});
window.addEventListener("pagehide", cancelScene);
render();
