"use strict";

const $ = (id) => document.getElementById(id);
const saveKey = "word-patch-shop-v1";
const roundSize = orders[0].pieces.length;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const newStitch = () => ({ verb: "", helped: false, wrong: false, sewn: false, hint: false });

function readState() {
  try {
    const saved = JSON.parse(localStorage.getItem(saveKey));
    if (saved && orders[saved.group] && saved.main?.length === orders.length && saved.patches && saved.pending) return saved;
  } catch {
    // Practice still works when storage is unavailable.
  }
  return {
    group: 0,
    mode: "main",
    seed: Math.floor(Math.random() * 0x100000000),
    main: orders.map(() => ({ cursor: 0, stitch: null })),
    patches: {},
    pending: {},
    review: null
  };
}

const state = readState();
let busy = false;
let frame = 0;
let pointer = null;
let suppressShuttleClickUntil = 0;
let voiceToken = 0;

function save() {
  try {
    localStorage.setItem(saveKey, JSON.stringify(state));
  } catch {
    $("storage-note").textContent = "当前浏览器无法保存进度。关闭页面后将重新开始。";
  }
}

const pendingCount = () => Object.keys(state.pending).length;

function active() {
  const record = state.mode === "review" ? state.review : state.main[state.group];
  if (!record) return null;
  const row = state.mode === "review" ? record.queue[record.cursor] : [`${state.group}-${record.cursor}`, false];
  if (!row) return null;
  const [id, variant] = row;
  const piece = piecesById.get(id);
  if (!piece) return null;
  record.stitch ??= newStitch();
  return { piece, variant, stitch: record.stitch, record };
}

function button(label, className, click) {
  const node = document.createElement("button");
  node.type = "button";
  node.className = className;
  node.textContent = label;
  node.addEventListener("click", click);
  return node;
}

function setTravel(progress) {
  $("track").style.setProperty("--travel", `${progress * 100}%`);
}

function showStatus(text, kind = "") {
  const status = $("sewing-status");
  status.dataset.kind = kind;
  status.textContent = text;
}

function choicesFor({ piece, variant }) {
  let seed = state.seed ^ ((piece.group + 1) * 47981) ^ ((piece.index + 1) * 33331) ^ Number(variant) * 797;
  const options = [piece.verb, ...piece.distractors];
  for (let index = options.length - 1; index > 0; index--) {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    const other = (seed >>> 0) % (index + 1);
    [options[index], options[other]] = [options[other], options[index]];
  }
  return options;
}

function updateHeader(turn) {
  const reviewing = state.mode === "review";
  const record = state.main[state.group];
  $("order-select").value = state.group;
  $("review").setAttribute("aria-pressed", String(reviewing));
  $("review-count").textContent = pendingCount();
  $("patch-count").textContent = Object.keys(state.patches).length;
  const newlySewn = Number(Boolean(turn?.stitch.sewn));
  if (reviewing) {
    $("order-progress").textContent = state.review
      ? `${state.review.cursor + newlySewn} / ${state.review.queue.length} 块已缝`
      : `${pendingCount()} 块待巩固`;
  } else {
    $("order-progress").textContent = `${record.cursor + newlySewn} / ${roundSize} 块已缝`;
  }
  document.querySelector(".worktop").style.setProperty("--order-color", orders[turn?.piece.group ?? state.group].tone);
}

function renderSentence(turn) {
  const { piece, variant, stitch } = turn;
  const [before, after] = piece.contexts[Number(variant)].split("___");
  const middle = document.createElement(stitch.sewn ? "strong" : "span");
  if (stitch.sewn) {
    middle.textContent = `${piece.verb} ${piece.noun}`;
  } else {
    middle.className = "blank";
    middle.setAttribute("aria-label", "填入词组");
  }
  $("context").replaceChildren(document.createTextNode(before), middle, document.createTextNode(after));
}

function renderControls(turn) {
  const { piece, stitch } = turn;
  $("needle-word").textContent = stitch.verb || "选动词";
  $("needle-word").classList.toggle("empty", !stitch.verb);
  $("needle-word").lang = stitch.verb ? "en" : "zh-CN";
  $("noun").textContent = piece.noun;
  $("clue").hidden = !stitch.hint || stitch.sewn;
  $("clue").textContent = piece.clue;
  $("hint").disabled = stitch.sewn;
  $("hint").setAttribute("aria-expanded", String(stitch.hint && !stitch.sewn));
  $("hint").textContent = stitch.hint && !stitch.sewn ? "收起提示" : "提示";
  $("sew").disabled = busy || !stitch.verb;
  $("sew").textContent = stitch.sewn ? "下一块布贴" : "踩踏板";
  // Keep the drag handle enabled until its pointer has been released.
  $("shuttle").disabled = stitch.sewn || !stitch.verb || (busy && !pointer);
  const top = document.querySelector(".worktop");
  top.dataset.status = stitch.sewn ? "sewn" : stitch.wrong ? "wrong" : "";
  for (const choice of $("choices").children) {
    choice.setAttribute("aria-pressed", String(choice.textContent === stitch.verb));
    choice.disabled = busy || stitch.sewn;
  }
}

function pickVerb(word) {
  const turn = active();
  if (!turn || busy || turn.stitch.sewn) return;
  turn.stitch.verb = word;
  turn.stitch.wrong = false;
  setTravel(0);
  showStatus("沿虚线向右拖，或点「踩踏板」。");
  renderControls(turn);
  save();
}

function drawPiece(turn) {
  const { piece, stitch, record } = turn;
  $("note-number").textContent = state.mode === "review"
    ? `换情境回练 · 第 ${record.cursor + 1} / ${record.queue.length} 块`
    : `${orders[piece.group].label} · 第 ${piece.index + 1} / ${roundSize} 块`;
  $("scene-title").textContent = "今天缝什么？";
  renderSentence(turn);
  const rows = choicesFor(turn).map((word) => {
    const swatch = button(word, "swatch", () => pickVerb(word));
    swatch.lang = "en";
    return swatch;
  });
  $("choices").replaceChildren(...rows);
  renderControls(turn);
  setTravel(stitch.sewn ? 1 : 0);
  if (stitch.sewn) showStatus(`缝好了！${piece.chinese}`, "correct");
  else if (stitch.wrong) showStatus("这两块不合适。试试换一块动词布片。", "wrong");
  else showStatus(stitch.verb ? "沿虚线向右拖，或点「踩踏板」。" : "先选一块动词布片。");
}

function drawEnd() {
  const reviewing = state.mode === "review";
  const order = orders[state.group];
  const session = state.review;
  const copy = document.createElement("p");
  const actions = document.createElement("div");
  actions.className = "finish-actions";
  $("note-number").textContent = reviewing ? "换情境回练" : order.label;
  if (reviewing) {
    $("scene-title").textContent = session ? "这一轮缝好了" : "换个场景再缝";
    copy.textContent = session
      ? `独立缝对 ${session.clean} / ${session.queue.length} 块。还有 ${pendingCount()} 块待巩固。`
      : "答错或查看提示的词组会进入待巩固。也可以试试本单的 8 个新场景。";
    if (pendingCount()) actions.append(button(`练待巩固的 ${pendingCount()} 块`, "main-button", () => startReview(true)));
    actions.append(button(`练「${order.label}」新场景`, pendingCount() ? "side-button" : "main-button", () => startReview(false)));
    actions.append(button("返回当前订单", "side-button", toggleReview));
  } else {
    $("scene-title").textContent = "这一单缝好了";
    copy.textContent = `「${order.label}」的 ${roundSize} 块都收进布贴册了。`;
    if (state.group < orders.length - 1) {
      actions.append(button("接下一单", "main-button", () => {
        state.group += 1;
        changePiece();
      }));
    }
    actions.append(button("换 8 个新场景", "side-button", () => startReview(false)));
    actions.append(button("打开布贴册", "side-button", openAlbum));
  }
  $("finish-note").replaceChildren(copy, actions);
  document.querySelector(".worktop").dataset.status = "";
}

function render() {
  const turn = active();
  updateHeader(turn);
  for (const id of ["context", "note-tools", "sew-area", "tray"]) $(id).hidden = !turn;
  $("finish-note").hidden = Boolean(turn);
  if (turn) drawPiece(turn);
  else {
    $("clue").hidden = true;
    drawEnd();
  }
}

function stopVoice() {
  window.speechSynthesis?.cancel();
  voiceToken += 1;
  $("voice").hidden = true;
}

function clearMotion() {
  cancelAnimationFrame(frame);
  frame = 0;
  if (pointer && $("shuttle").hasPointerCapture(pointer.id)) $("shuttle").releasePointerCapture(pointer.id);
  pointer = null;
  busy = false;
  suppressShuttleClickUntil = 0;
}

function changePiece() {
  stopVoice();
  clearMotion();
  render();
  save();
  const title = $("scene-title");
  title.focus({ preventScroll: true });
  if (title.getBoundingClientRect().top < 0) title.scrollIntoView({ block: "start" });
}

function addPending(turn) {
  state.pending[turn.piece.id] = turn.variant;
}

function finishStitch(turn) {
  const { piece, stitch } = turn;
  busy = false;
  if (stitch.verb === piece.verb) {
    stitch.sewn = true;
    stitch.wrong = false;
    state.patches[piece.id] = true;
    if (state.mode === "review" && !stitch.helped) {
      delete state.pending[piece.id];
      state.review.clean += 1;
    }
    setTravel(1);
    renderSentence(turn);
    showStatus(`缝好了！${piece.chinese}`, "correct");
  } else {
    stitch.wrong = true;
    stitch.helped = true;
    addPending(turn);
    setTravel(0);
    showStatus("这两块不合适。试试换一块动词布片。", "wrong");
  }
  updateHeader(turn);
  renderControls(turn);
  save();
}

function stitchByButton(event) {
  const turn = active();
  if (!turn || busy || !turn.stitch.verb) return;
  if (turn.stitch.sewn) {
    if (event.detail > 1) return;
    turn.record.cursor += 1;
    turn.record.stitch = null;
    changePiece();
    return;
  }
  if (reduceMotion.matches) {
    finishStitch(turn);
    return;
  }
  busy = true;
  renderControls(turn);
  showStatus("正在缝合布片……");
  const start = performance.now();
  function step(now) {
    const fraction = Math.min(1, (now - start) / 440);
    setTravel(fraction);
    if (fraction === 1) {
      frame = 0;
      finishStitch(turn);
    } else frame = requestAnimationFrame(step);
  }
  frame = requestAnimationFrame(step);
}

function beginDrag(event) {
  const turn = active();
  if (!turn || busy || !turn.stitch.verb || turn.stitch.sewn || event.button > 0) return;
  event.currentTarget.setPointerCapture(event.pointerId);
  pointer = { id: event.pointerId, start: event.clientX, travel: 0, moved: false };
}

function followDrag(event) {
  if (!pointer || pointer.id !== event.pointerId) return;
  const distance = Math.max(0, event.clientX - pointer.start);
  if (!pointer.moved && distance < 5) return;
  const turn = active();
  if (!turn) return;
  if (!pointer.moved) {
    pointer.moved = true;
    busy = true;
    renderControls(turn);
    showStatus("把针脚拖到缝线末端。");
  }
  pointer.travel = Math.min(1, distance / Math.max(1, $("track-path").clientWidth));
  setTravel(pointer.travel);
}

function endDrag(event, cancelled = false) {
  if (!pointer || pointer.id !== event.pointerId) return;
  const last = pointer;
  pointer = null;
  busy = false;
  if (!last.moved) return;
  suppressShuttleClickUntil = performance.now() + 300;
  const turn = active();
  if (!turn) return;
  if (!cancelled && last.travel >= .88) {
    finishStitch(turn);
  } else {
    setTravel(0);
    renderControls(turn);
    showStatus("缝线还没走完。可以再拖一次，或点「踩踏板」。");
  }
}

function toggleReview() {
  state.mode = state.mode === "review" ? "main" : "review";
  if (state.mode === "review" && state.review?.cursor >= state.review?.queue.length) state.review = null;
  changePiece();
}

function startReview(pendingOnly) {
  const queue = pendingOnly
    ? Object.keys(state.pending).sort().map((id) => [id, !state.pending[id]])
    : allPieces.filter((piece) => piece.group === state.group).map((piece) => [piece.id, true]);
  if (!queue.length) return;
  state.mode = "review";
  state.review = { queue, cursor: 0, stitch: null, clean: 0 };
  changePiece();
}

function listen() {
  const turn = active();
  if (!turn) return;
  stopVoice();
  const status = $("voice");
  const synth = window.speechSynthesis;
  const fail = () => {
    status.hidden = false;
    status.textContent = "当前设备无法朗读，可以直接读英文。";
  };
  if (!synth || typeof SpeechSynthesisUtterance === "undefined") return fail();
  const { piece, variant, stitch } = turn;
  const phrase = stitch.sewn ? `${piece.verb} ${piece.noun}` : "blank";
  const message = new SpeechSynthesisUtterance(piece.contexts[Number(variant)].replace("___", phrase));
  const voices = synth.getVoices();
  const voice = voices.find((item) => item.lang === "en-GB") ?? voices.find((item) => /^en[-_]/i.test(item.lang));
  if (voice) message.voice = voice;
  message.lang = voice?.lang ?? "en-GB";
  message.rate = .9;
  const request = voiceToken;
  message.onstart = () => {
    if (request !== voiceToken) return;
    status.hidden = false;
    status.textContent = "正在朗读英文。";
  };
  message.onend = () => {
    if (request === voiceToken) status.hidden = true;
  };
  message.onerror = ({ error }) => {
    if (request === voiceToken && !["canceled", "interrupted"].includes(error)) fail();
  };
  synth.speak(message);
}

function openAlbum() {
  const turn = active();
  if (turn && !turn.stitch.sewn && state.patches[turn.piece.id]) {
    turn.stitch.helped = true;
    addPending(turn);
    updateHeader(turn);
    save();
  }
  const count = Object.keys(state.patches).length;
  $("album-summary").textContent = `${count} / ${allPieces.length} 块已收集`;
  const pages = orders.map((order, group) => {
    const sheet = document.createElement("section");
    sheet.className = "album-sheet";
    sheet.style.setProperty("--sheet-color", order.tone);
    const title = document.createElement("h3");
    const finished = allPieces.filter((piece) => piece.group === group && state.patches[piece.id]);
    title.textContent = `${order.label}（${finished.length} / ${roundSize}）`;
    sheet.append(title);
    if (!finished.length) {
      const empty = document.createElement("p");
      empty.textContent = "缝好一块，就能收进来。";
      sheet.append(empty);
    }
    for (const piece of finished) {
      const patch = document.createElement("div");
      patch.className = "patch";
      const english = document.createElement("strong");
      english.lang = "en";
      english.textContent = `${piece.verb} ${piece.noun}`;
      const chinese = document.createElement("small");
      chinese.textContent = piece.chinese;
      patch.append(english, chinese);
      sheet.append(patch);
    }
    return sheet;
  });
  $("album-sheets").replaceChildren(...pages);
  $("album-dialog").showModal();
}

$("order-select").replaceChildren(...orders.map((order, index) => {
  const option = document.createElement("option");
  option.value = index;
  option.textContent = order.label;
  return option;
}));
$("order-select").addEventListener("change", (event) => {
  state.group = Number(event.target.value);
  state.mode = "main";
  changePiece();
});
$("shuttle").addEventListener("pointerdown", beginDrag);
$("shuttle").addEventListener("pointermove", followDrag);
$("shuttle").addEventListener("pointerup", (event) => endDrag(event));
$("shuttle").addEventListener("pointercancel", (event) => endDrag(event, true));
$("shuttle").addEventListener("lostpointercapture", (event) => endDrag(event, true));
$("shuttle").addEventListener("click", (event) => {
  if (event.detail === 0 || performance.now() >= suppressShuttleClickUntil) stitchByButton(event);
});
$("sew").addEventListener("click", stitchByButton);
$("sew").addEventListener("pointerup", (event) => {
  // A touch browser can suppress the first compatibility click after a drag.
  if (event.pointerType === "touch" && event.isPrimary && active()?.stitch.sewn &&
      document.elementFromPoint(event.clientX, event.clientY) === event.currentTarget) {
    stitchByButton(event);
  }
});
$("review").addEventListener("click", toggleReview);
$("album").addEventListener("click", openAlbum);
$("album-close").addEventListener("click", () => $("album-dialog").close());
$("listen").addEventListener("click", listen);
$("hint").addEventListener("click", () => {
  const turn = active();
  if (!turn || turn.stitch.sewn) return;
  turn.stitch.hint = !turn.stitch.hint;
  if (turn.stitch.hint) {
    turn.stitch.helped = true;
    addPending(turn);
  }
  updateHeader(turn);
  renderControls(turn);
  save();
});
window.addEventListener("pagehide", () => {
  clearMotion();
  stopVoice();
});
render();
