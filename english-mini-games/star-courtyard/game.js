import { chapters, motifs, patternNames, placeTile, positionLabel, puzzle } from "./puzzles.js?v=2";

const ui = Object.fromEntries([
  "sound", "gallery", "total", "chapters", "tile-count", "board", "round", "clues", "fixed-note", "read", "slow", "hint",
  "tray", "words", "status", "undo", "check", "review", "dialog", "dialog-title", "dialog-body"
].map(id => [id, document.getElementById(id)]));
const storageKey = "star-courtyard:v1";
let held = null;
let message = "";
let kind = "";
let audio;
let speechVersion = 0;
let speech;
const tabs = [];

function newRound(id, variant = 0) {
  return {
    id, variant, board: puzzle(id, variant).board, history: [], hinted: false,
    assisted: false, mistakes: 0, mismatch: null, solved: false
  };
}
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey));
    if (data?.version === 1 && (data.rounds?.length===3||data.rounds?.length===chapters.length)) {
      if(data.rounds.length<chapters.length)data.rounds.push(newRound(12));
      return data;
    }
  } catch {}
  return {
    version: 1, active: 0, rounds: chapters.map((_,i)=>newRound(i*4)),
    albums: {}, due: {}, review: null, serial: 0, sound: true
  };
}
const game = load();

function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(game)); } catch {}
}
function current() { return game.review?.round ?? game.rounds[game.active]; }
function model() {
  const s = current();
  return puzzle(s.id, s.variant);
}
function make(tag, className, label) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (label) el.textContent = label;
  return el;
}
function icon(id) {
  const el = make("span", `motif motif-${id}`);
  el.setAttribute("aria-hidden", "true");
  return el;
}
function labelButton(className, label) {
  const el = make("button", className, label);
  el.type = "button";
  return el;
}
chapters.forEach((name, id) => {
  const el = labelButton("chapter", "");
  const caption = make("strong", "", name);
  const count = make("span");
  el.append(caption, count);
  el.addEventListener("click", () => {
    if (game.active === id && !game.review) return;
    game.active = id;
    game.review = null;
    clearTransient();
  });
  ui.chapters.append(el);
  tabs.push({ el, count });
});

function announce(text = "", type = "") {
  message = text;
  kind = type;
  showStatus();
}
function showStatus() {
  const round = current();
  const defaultMessage = round.solved ? "拼图完成，花纹已收进图册。" :
    held === null ? "先点托盘里的花砖，再点要铺的格子。" :
      `已拿起${motifs[held].zh}。选一个格子放下。`;
  ui.status.textContent = message || defaultMessage;
  ui.status.dataset.kind = kind;
}
function render() {
  const round = current();
  const p = model();
  const focus = document.activeElement?.dataset?.keepFocus;
  tabs.forEach(({ el, count }, index) => {
    el.setAttribute("aria-pressed", String(game.active === index));
    count.textContent = `${[0, 1, 2, 3].filter(n => game.albums[index * 4 + n]).length}/4`;
  });
  ui.total.textContent = Object.keys(game.albums).length;
  ui.round.textContent = game.review ? "变式回练" : `第 ${round.id % 4 + 1} 幅 · 共 4 幅`;
  ui["fixed-note"].hidden = p.locked===null&&round.id<12;
  ui["fixed-note"].textContent=round.id>=12?'辨认题目点名的纹样，托盘有两块用不到。':'已有一块固定花砖，其他位置看英文线索。';
  ui.hint.textContent = round.hinted ? "收起中文" : "中文提示";
  ui.hint.setAttribute("aria-expanded", String(round.hinted));
  ui.sound.textContent = game.sound ? "音效开" : "音效关";
  ui.sound.setAttribute("aria-pressed", String(game.sound));
  ui["tile-count"].textContent = `已铺 ${round.board.filter(id => id !== null).length}/${round.board.length}`;
  ui.undo.disabled = !round.history.length || round.solved;
  ui.check.textContent = !round.solved ? "检查拼图" : game.review ?
    (Object.keys(game.due).length ? "继续回练" : "返回工作台") : round.id % 4 !== 3 ?
      "下一幅拼图" : game.active < chapters.length-1 ? "去下一章" : "重玩本章";
  ui.review.hidden = !game.review && !Object.keys(game.due).length;
  ui.review.textContent = game.review ? "退出回练" : `待回练（${Object.keys(game.due).length}）`;
  renderClues(p, round);
  renderTiles(p, round);
  renderTray(p, round);
  if (focus) document.querySelector(`[data-keep-focus="${focus}"]`)?.focus({ preventScroll: true });
  showStatus();
}

function renderClues(p, round) {
  ui.clues.replaceChildren(...p.clues.map((entry, i) => {
    const item = make("li", i === round.mismatch ? "flagged" : "");
    const english = make("p", "", entry.en);
    english.lang = "en";
    item.append(english);
    if (round.hinted) item.append(make("p", "translation", entry.zh));
    return item;
  }));
}

function renderTiles(p, round) {
  ui.board.style.setProperty("--cols", p.cols);
  ui.board.dataset.selected = String(held !== null);
  ui.board.classList.toggle("solved", round.solved);
  ui.board.replaceChildren(...round.board.map((id, index) => {
    const position = positionLabel(index, p.rows, p.cols);
    const cell = labelButton(id === null ? "tile" : "tile filled", "");
    const locked = index === p.locked;
    cell.style.setProperty("--cell", index);
    cell.dataset.keepFocus = "tile-" + index;
    cell.dataset.picked = String(held !== null && id === held);
    cell.disabled = locked || round.solved;
    cell.setAttribute("aria-label", `${position}，${id === null ? "空格" : motifs[id].zh}${locked ? "，已固定" : ""}`);
    if (id === null) cell.append(make("span", "", position));
    else cell.append(icon(id));
    if (locked) cell.append(make("small", "tile-caption", "固定"));
    cell.addEventListener("click", () => chooseCell(index));
    if(!cell.disabled) {
      cell.addEventListener("dragover",event=>{if(held!==null)event.preventDefault();});
      cell.addEventListener("drop",event=>{event.preventDefault();chooseCell(index);});
    }
    return cell;
  }));
}

function renderTray(p, round) {
  ui.tray.replaceChildren(...p.tray.map(id => {
    const used = round.board.includes(id);
    const el = labelButton(used ? "choice used" : "choice", "");
    el.setAttribute("aria-pressed", String(held === id));
    el.setAttribute("aria-label", `花砖：${motifs[id].zh}${used ? "，已铺" : ""}`);
    el.dataset.keepFocus = "tray-" + id;
    el.disabled = round.solved;
    el.draggable=!round.solved;
    el.addEventListener("dragstart",event=>{
      held=id;event.dataTransfer.setData("text/plain",String(id));
    });
    el.addEventListener("dragend",()=>{held=null;render();});
    el.append(icon(id), make("span", "", motifs[id].zh));
    el.addEventListener("click", event => {
      held = held === id ? null : id;
      announce();
      render();
      if (event.detail === 0 && held !== null) ui.board.querySelector("button:not(:disabled)")?.focus();
    });
    return el;
  }));
}

function chooseCell(index) {
  const round = current();
  const p = model();
  if (round.solved || index === p.locked) return;
  const there = round.board[index];
  if (held === null) {
    if (there === null) {
      announce("先从下面的托盘选一块花砖。");
      return;
    }
    held = there;
    announce();
    render();
    return;
  }
  if (held === there) {
    held = null;
    announce();
    render();
    return;
  }
  round.history.push([...round.board]);
  if (round.history.length > 30) round.history.shift();
  round.board = placeTile(round.board, held, index);
  const placed = motifs[held].zh;
  held = null;
  round.mismatch = null;
  announce(`${placed}已铺好。可以继续放下一块。`);
  save();
  render();
}

function undo() {
  const round = current();
  if (round.solved || !round.history.length) return;
  round.board = round.history.pop();
  held = null;
  round.mismatch = null;
  announce("已撤回一步。");
  save();
  render();
}
function stopSpeech() {
  speechVersion++;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  speech = null;
}
function read(text, rate, onError) {
  stopSpeech();
  if (!("speechSynthesis" in window)) {
    onError();
    return;
  }
  const revision = speechVersion;
  const synth = window.speechSynthesis;
  speech = new SpeechSynthesisUtterance(text);
  const voices = synth.getVoices().filter(voice => /^en(?:[-_]|$)/i.test(voice.lang));
  const voice = voices.find(item => /natural|enhanced|premium/i.test(item.name)) ??
    voices.find(item => item.localService && /^(en-US|en-GB)$/i.test(item.lang)) ?? voices[0];
  if (voice) speech.voice = voice;
  speech.lang = voice?.lang ?? "en-US";
  speech.rate = rate;
  speech.onerror = event => {
    if (revision === speechVersion && !["interrupted", "canceled"].includes(event.error)) onError();
  };
  try { synth.speak(speech); } catch { onError(); }
}
function readPage(rate) {
  read(model().clues.map(entry => entry.en).join(" "), rate, () => announce("当前设备暂时无法朗读，可以继续读屏幕上的线索。"));
}

function chime() {
  if (!game.sound) return;
  try {
    audio ??= new AudioContext();
    const context = audio;
    context.resume().then(() => {
      [523.25, 659.25, 783.99].forEach((tone, index) => {
        const sound = context.createOscillator();
        const envelope = context.createGain();
        const time = context.currentTime + index * .075;
        sound.frequency.value = tone;
        sound.type = "sine";
        envelope.gain.setValueAtTime(.001, time);
        envelope.gain.exponentialRampToValueAtTime(.06, time + .015);
        envelope.gain.exponentialRampToValueAtTime(.001, time + .31);
        sound.connect(envelope).connect(context.destination);
        sound.start(time);
        sound.stop(time + .32);
      });
    }).catch(() => {});
  } catch {}
}

function needsPractice(round) {
  round.assisted = true;
  game.due[round.id] = true;
  save();
}
function check() {
  const round = current();
  if (round.solved) {
    goNext();
    return;
  }
  const missing = round.board.filter(id => id === null).length;
  if (missing) {
    announce(`还有 ${missing} 格空着，铺满再检查。`, "error");
    return;
  }
  const p = model();
  const failure = p.clues.findIndex(entry => !entry.test(round.board));
  if (failure !== -1) {
    round.mismatch = failure;
    round.mistakes++;
    game.due[round.id] = true;
    announce(`第 ${failure + 1} 条线索对不上。点花砖，再点另一个格子就能调换。`, "error");
  } else {
    const hadPattern = Boolean(game.albums[round.id]);
    const independent = !round.assisted && !round.mistakes;
    round.solved = true;
    round.mismatch = null;
    if (!hadPattern) game.albums[round.id] = { variant: round.variant };
    if (game.review && independent) delete game.due[round.id];
    const success = game.review ? (independent ? "独立完成，已移出待回练。" : "拼好了，下次再试试独立完成。") :
      independent ? (hadPattern ? "按线索拼好了。这幅花纹已经收藏。" : "按线索拼好了！新花纹已收入图册。") :
        "拼好了！这幅花纹会换一组纹样请你再练一次。";
    stopSpeech();
    chime();
    announce(success, "success");
  }
  held = null;
  save();
  render();
}

function clearTransient() {
  held = null;
  stopSpeech();
  announce();
  save();
  render();
}
function goNext() {
  const round = current();
  if (game.review) {
    if (Object.keys(game.due).length) beginReview();
    else exitReview();
    return;
  }
  if (round.id % 4 !== 3) game.rounds[game.active] = newRound(round.id + 1);
  else if (game.active < chapters.length-1) game.active++;
  else game.rounds[game.active] = newRound(game.active*4);
  clearTransient();
}
function beginReview() {
  const due = Object.keys(game.due).map(Number);
  if (!due.length) {
    if (game.review) exitReview();
    return;
  }
  const review = game.review;
  const next = due.find(id => id > (review?.round.id ?? -1)) ?? due[0];
  const returnTo = review?.returnTo ?? game.active;
  game.active = Math.floor(next / 4);
  game.review = { returnTo, round: newRound(next, ++game.serial) };
  clearTransient();
}
function exitReview() {
  game.active = game.review.returnTo;
  game.review = null;
  clearTransient();
}

function showDialog(title, explanation, items) {
  ui["dialog-title"].textContent = title;
  const grid = make("div", "dialog-grid");
  grid.append(...items);
  ui["dialog-body"].replaceChildren(make("p", "dialog-copy", explanation), grid);
  ui.dialog.showModal();
}
function makeListen(text, label) {
  const button = labelButton("", label);
  const status = make("small");
  status.setAttribute("role", "status");
  button.addEventListener("click", () => {
    status.textContent = "";
    read(text, .84, () => { status.textContent = "此设备暂时无法朗读。"; });
  });
  return [button, status];
}
function showWords() {
  if (!current().solved) needsPractice(current());
  const ids = [...new Set(model().solution)];
  const items = ids.map(id => {
    const term = motifs[id];
    const card = make("article", "dialog-card");
    card.append(icon(id), make("strong", "", `${term.en} · ${term.zh}`), ...makeListen(term.en, "跟读"));
    return card;
  });
  showDialog("纹样词卡", "认一认这幅拼图用到的纹样。", items);
  render();
}
function showGallery() {
  const round = current();
  if (!round.solved && game.albums[round.id]?.variant === round.variant) needsPractice(round);
  const ids = Object.keys(game.albums).map(Number);
  const items = ids.map(id => {
    const p = puzzle(id, game.albums[id].variant);
    const card = make("article", "dialog-card");
    const panel = make("div", "mini-panel");
    panel.style.setProperty("--cols", p.cols);
    panel.append(...p.solution.map(icon));
    card.append(make("strong", "", patternNames[id]), panel, ...makeListen(p.clues.map(item => item.en).join(" "), "重听线索"));
    return card;
  });
  showDialog("星庭图册", ids.length ? `已收录 ${ids.length} / ${patternNames.length} 幅，可以看看拼好的花纹，重听英文线索。` :
    "每拼好一幅，就能在这里收藏花纹。", items);
  render();
}

ui.undo.addEventListener("click", undo);
ui.check.addEventListener("click", check);
ui.read.addEventListener("click", () => readPage(.91));
ui.slow.addEventListener("click", () => readPage(.68));
ui.hint.addEventListener("click", () => {
  const round = current();
  round.hinted = !round.hinted;
  if (round.hinted && !round.solved) needsPractice(round);
  save();
  render();
});
ui.sound.addEventListener("click", () => {
  game.sound = !game.sound;
  save();
  render();
});
ui.gallery.addEventListener("click", showGallery);
ui.words.addEventListener("click", showWords);
ui.review.addEventListener("click", () => game.review ? exitReview() : beginReview());
ui.dialog.addEventListener("close", stopSpeech);
render();
