import { fruits, chapters, basketNames, capacity, zero, order, compare, zhList } from "./orders.js?v=2";

const ui = Object.fromEntries([
  "sound", "book", "total", "chapters", "stage-label", "baskets", "round", "original", "request", "translation",
  "listen", "slow", "hint", "destination", "mode", "words", "fruits", "status", "undo", "submit", "review",
  "dialog", "dialog-title", "dialog-body"
].map(id => [id, document.getElementById(id)]));
const key = "autumn-fruit-stall:v1";
const spots = [[29, 24], [64, 23], [45, 39], [16, 32], [80, 33], [33, 55], [60, 53], [48, 17]];
const tabs = [];
let mode = "add";
let message = "";
let tone = "";
let audio;
let speech;
let voiceSerial = 0;
let landing = null;

function fresh(id, variant = 0) {
  return {
    id, variant, phase: 0, selected: 0, packed: order(id, variant).basketIds.map(() => []),
    history: [], mistakes: 0, hint: false, assisted: false, solved: false
  };
}
function load() {
  try {
    const data = JSON.parse(localStorage.getItem(key));
    if(data?.version===1&&(data.rounds?.length===3||data.rounds?.length===chapters.length)) {
      if(data.rounds.length<chapters.length)data.rounds.push(fresh(12));
      return data;
    }
  } catch {}
  return {
    version: 1, active: 0, rounds: chapters.map((_,i)=>fresh(i*4)),
    archive: {}, due: {}, serial: 0, practice: null, sound: true
  };
}
const game = load();

function save() {
  try { localStorage.setItem(key, JSON.stringify(game)); } catch {}
}
function current() { return game.practice?.round ?? game.rounds[game.active]; }
function model() {
  const r = current();
  return order(r.id, r.variant);
}
function request() {
  const p = model();
  return current().phase ? p.next : p.first;
}
function element(tag, className, label) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (label) el.textContent = label;
  return el;
}
function button(className, label) {
  const el = element("button", className, label);
  el.type = "button";
  return el;
}
function tile(id) {
  const icon = element("span", `sprite sprite-${id}`);
  icon.setAttribute("aria-hidden", "true");
  return icon;
}

chapters.forEach((title, i) => {
  const control = button("chapter");
  const count = element("span");
  control.append(element("strong", "", title), count);
  control.addEventListener("click", () => {
    if (game.active === i && !game.practice) return;
    game.active = i;
    game.practice = null;
    resetView();
  });
  ui.chapters.append(control);
  tabs.push({ control, count });
});

function showStatus() {
  const r = current();
  const p = model();
  const next = mode==="transfer"&&!r.solved?"点篮里的水果，直接挪到另一个篮子。":r.solved ? "订单已完成，可以继续下一张。"
    : mode === "remove" ? "点下方对应的水果，就能从当前篮里取出一个。"
      : p.basketIds.length > 1 ? "先选篮子，再点要放进去的水果。点篮里的水果可以取出。"
        : "读订单，点水果装篮。点篮里的水果可以取出。";
  ui.status.textContent = message || next;
  ui.status.dataset.kind = tone;
}
function announce(text = "", kind = "") {
  message = text;
  tone = kind;
  showStatus();
}
function render() {
  const r = current();
  const p = model();
  const ask = r.phase ? p.next : p.first;
  if(r.id>=12&&r.phase===1)mode="transfer";
  else if(mode==="transfer")mode="add";
  const focus = document.activeElement?.dataset.restore;
  tabs.forEach(({ control, count }, i) => {
    control.setAttribute("aria-pressed", String(game.active === i));
    count.textContent = `${[0, 1, 2, 3].filter(n => game.archive[4 * i + n]).length}/4`;
  });
  ui.total.textContent = Object.keys(game.archive).length;
  ui.round.textContent = game.practice ? "变式回练订单" : `第 ${r.id % 4 + 1} 张 · 共 4 张`;
  ui.sound.textContent = game.sound ? "音效开" : "音效关";
  ui.sound.setAttribute("aria-pressed", String(game.sound));
  ui["stage-label"].textContent = r.solved ? "订单完成" : r.phase ? "顾客刚改了订单" : "点水果装篮";
  ui.request.textContent = ask.en;
  ui.original.hidden = !r.phase;
  ui.original.textContent = p.first.en;
  ui.translation.hidden = !r.hint;
  ui.translation.textContent = ask.zh;
  ui.hint.textContent = r.hint ? "收起中文" : "中文提示";
  ui.hint.setAttribute("aria-expanded", String(r.hint));
  ui.destination.textContent = `当前篮子 · ${basketNames[p.basketIds[r.selected]]}`;
  ui.undo.disabled = r.solved || !r.history.length;
  ui.submit.textContent = !r.solved ? (r.phase ? "确认改单" : "交付订单") :
    game.practice ? (Object.keys(game.due).length ? "继续回练" : "返回果摊")
      : r.id % 4 < 3 ? "下一张订单" : game.active < chapters.length-1 ? "去下一章" : "重玩本章";
  const due = Object.keys(game.due).length;
  ui.review.hidden = !game.practice && !due;
  ui.review.textContent = game.practice ? "退出回练" : `待回练（${due}）`;
  ui.mode.querySelectorAll("button").forEach(control => {
    control.hidden=control.dataset.mode==="transfer"&&!(r.id>=12&&r.phase===1);
    control.disabled = r.solved||(r.id>=12&&r.phase===1&&control.dataset.mode!=="transfer");
    control.setAttribute("aria-pressed", String(control.dataset.mode === mode));
  });
  renderBaskets(p, r);
  renderFruit(r);
  if (focus) document.querySelector(`[data-restore="${focus}"]`)?.focus({ preventScroll: true });
  showStatus();
}

function renderBaskets(p, r) {
  ui.baskets.classList.toggle("single", p.basketIds.length === 1);
  ui.baskets.replaceChildren(...p.basketIds.map((id, i) => {
    const group = element("article", "basket");
    const art = element("div", "basket-art");
    const contents = element("div", "packed");
    contents.setAttribute("aria-label", `${basketNames[id]}内的水果`);
    r.packed[i].forEach((fruit, position) => {
      const fly = landing?.basket === i && landing.position === position;
      const face = button(fly ? "packed-fruit land" : "packed-fruit");
      face.style.setProperty("--x", spots[position][0] + "%");
      face.style.setProperty("--y", spots[position][1] + "%");
      face.disabled = r.solved;
      face.dataset.restore = `packed-${i}-${position}`;
      face.setAttribute("aria-label", mode==="transfer"?`挪走${basketNames[id]}的${fruits[fruit].zh}`:`从${basketNames[id]}取出${fruits[fruit].zh}`);
      face.append(tile(fruit));
      face.addEventListener("click",()=>mode==="transfer"?transferFruit(i,position):removeFruit(i,position));
      contents.append(face);
    });
    art.append(tile(4), contents);
    const pick = button("pick-basket");
    pick.disabled = r.solved;
    pick.dataset.restore = "basket-" + i;
    pick.append(element("span", "", basketNames[id]), element("small", "", `${r.packed[i].length}/${capacity}`));
    pick.setAttribute("aria-pressed", String(r.selected === i));
    pick.addEventListener("click", () => {
      r.selected = i;
      announce();
      save();
      render();
    });
    group.append(art, pick);
    return group;
  }));
  landing = null;
}
function renderFruit(r) {
  ui.fruits.replaceChildren(...fruits.map((fruit, id) => {
    const control = button("fruit");
    control.setAttribute("aria-label", (mode === "add" ? "装入" : "取出") + fruit.zh);
    control.dataset.restore = "fruit-" + id;
    control.disabled = r.solved||mode==="transfer";
    control.append(tile(id), element("span", "", fruit.zh));
    control.addEventListener("click", () => {
      const index = r.selected;
      if (mode === "add") {
        addFruit(index, id);
      } else {
        const position = r.packed[index].lastIndexOf(id);
        if (position === -1) announce(`当前篮子里没有${fruit.zh}。`, "error");
        else removeFruit(index, position);
      }
    });
    return control;
  }));
}
function transferFruit(source,position) {
  const r=current(),target=1-source;
  if(r.solved||r.id<12||r.phase!==1||r.packed[target].length>=capacity)return;
  remember();
  const [fruit]=r.packed[source].splice(position,1);
  r.packed[target].push(fruit);
  r.selected=target;landing={basket:target,position:r.packed[target].length-1};
  announce(`已把 1 个${fruits[fruit].zh}挪到另一个篮子。`);
  save();render();
}
function remember() {
  const r = current();
  r.history.push(r.packed.map(basket => [...basket]));
  if (r.history.length > 35) r.history.shift();
}
function addFruit(basket, id) {
  const r = current();
  if (r.solved) return;
  if (r.packed[basket].length >= capacity) {
    announce("这个篮子装满了。先取出一个水果再继续。", "error");
    return;
  }
  remember();
  landing = { basket, position: r.packed[basket].length };
  r.packed[basket].push(id);
  announce(`${fruits[id].zh}已放进${basketNames[model().basketIds[basket]]}。`);
  save();
  render();
}
function removeFruit(basket, position) {
  const r = current();
  if (r.solved) return;
  remember();
  const [id] = r.packed[basket].splice(position, 1);
  announce(`从${basketNames[model().basketIds[basket]]}取出了 1 个${fruits[id].zh}。`);
  save();
  render();
}
function undo() {
  const r = current();
  if (r.solved || !r.history.length) return;
  r.packed = r.history.pop();
  announce("已撤回一步。");
  save();
  render();
}

function stopSpeech() {
  voiceSerial++;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  speech = null;
}
function say(line, rate, unavailable) {
  stopSpeech();
  if (!("speechSynthesis" in window)) {
    unavailable();
    return;
  }
  const sequence = voiceSerial;
  const synth = window.speechSynthesis;
  const voices = synth.getVoices().filter(v => /^en(?:[-_]|$)/i.test(v.lang));
  const voice = voices.find(v => /natural|premium|enhanced/i.test(v.name)) ??
    voices.find(v => v.localService && /^(en-US|en-GB)$/i.test(v.lang)) ?? voices[0];
  speech = new SpeechSynthesisUtterance(line);
  speech.lang = voice?.lang ?? "en-US";
  if (voice) speech.voice = voice;
  speech.rate = rate;
  speech.onerror = event => {
    if (sequence === voiceSerial && !["interrupted", "canceled"].includes(event.error)) unavailable();
  };
  try { synth.speak(speech); } catch { unavailable(); }
}
function readOrder(rate) {
  say(request().en, rate, () => announce("当前设备暂时无法朗读，可以继续读订单。"));
}
function chime() {
  if (!game.sound) return;
  try {
    audio ??= new AudioContext();
    audio.resume().then(() => {
      [440, 554.37, 659.25].forEach((tone, i) => {
        const note = audio.createOscillator();
        const volume = audio.createGain();
        const time = audio.currentTime + .08 * i;
        note.frequency.value = tone;
        volume.gain.setValueAtTime(.001, time);
        volume.gain.exponentialRampToValueAtTime(.095, time + .02);
        volume.gain.exponentialRampToValueAtTime(.001, time + .27);
        note.connect(volume).connect(audio.destination);
        note.start(time);
        note.stop(time + .28);
      });
    }).catch(() => {});
  } catch {}
}

function flag(r) {
  r.assisted = true;
  game.due[r.id] = true;
  save();
}
function counts(items) {
  const n = zero();
  for (const fruit of items) n[fruit]++;
  return n;
}
function submit() {
  const r = current();
  if (r.solved) {
    nextRound();
    return;
  }
  if (!r.packed.some(basket => basket.length)) {
    announce("篮子还是空的。按订单点水果装入。", "error");
    return;
  }
  const p = model();
  const difference = compare(r.packed.map(counts), request().want);
  if (difference) {
    r.mistakes++;
    game.due[r.id] = true;
    const word = difference.missing < 0 ? "水果装多了" :
      difference.extra < 0 ? "有水果还没装够" : "水果种类或数量对不上";
    announce(`${basketNames[p.basketIds[difference.basket]]}里${word}。再对照一下订单。`, "error");
  } else if (p.next && !r.phase) {
    r.phase = 1;
    r.hint = false;
    r.history = [];
    mode = r.id>=12?"transfer":"add";
    stopSpeech();
    announce("顾客刚改了订单。从已经装好的篮子上调整。");
  } else {
    r.solved = true;
    const had = Boolean(game.archive[r.id]);
    const independent = !r.assisted && !r.mistakes;
    if (!had) game.archive[r.id] = { variant: r.variant };
    if (game.practice && independent) delete game.due[r.id];
    stopSpeech();
    chime();
    const label = game.practice ? independent ? "独立完成，已移出待回练。" : "这单完成了，下次再独立试一次。" :
      independent ? (had ? "配对了！这张单已在订单簿里。" : "交付成功！订单已收入订单簿。") :
        "交付成功！这张单会换一组水果再练。";
    announce(label, "success");
  }
  save();
  render();
}
function resetView() {
  mode = "add";
  landing = null;
  stopSpeech();
  announce();
  save();
  render();
}
function beginReview() {
  const queue = Object.keys(game.due).map(Number);
  if (!queue.length) {
    if (game.practice) exitReview();
    return;
  }
  const id = queue.find(n => n > (game.practice?.round.id ?? -1)) ?? queue[0];
  const returnTo = game.practice?.returnTo ?? game.active;
  game.active = Math.floor(id / 4);
  game.practice = { returnTo, round: fresh(id, ++game.serial) };
  resetView();
}
function exitReview() {
  game.active = game.practice.returnTo;
  game.practice = null;
  resetView();
}
function nextRound() {
  const r = current();
  if (game.practice) {
    if (Object.keys(game.due).length) beginReview();
    else exitReview();
    return;
  }
  if (r.id % 4 < 3) game.rounds[game.active] = fresh(r.id + 1);
  else if (game.active < chapters.length-1) game.active++;
  else game.rounds[game.active] = fresh(game.active*4);
  resetView();
}

function openDialog(title, hint, cards) {
  ui["dialog-title"].textContent = title;
  const list = element("div", "dialog-items");
  list.append(...cards);
  ui["dialog-body"].replaceChildren(element("p", "dialog-copy", hint), list);
  ui.dialog.showModal();
}
function reading(line, label) {
  const control = button("", label);
  const status = element("small");
  status.setAttribute("role", "status");
  control.addEventListener("click", () => {
    status.textContent = "";
    say(line, .85, () => { status.textContent = "此设备暂时无法朗读。"; });
  });
  return [control, status];
}
function showWords() {
  if (!current().solved) flag(current());
  const all = fruits.map((fruit, i) => {
    const card = element("article", "dialog-card");
    card.append(tile(i), element("strong", "", fruit.zh), element("p", "", `${fruit.en} · ${fruit.plural}`),
      ...reading(`${fruit.en}. ${fruit.plural}.`, "跟读"));
    return card;
  });
  const related = request().words.map(([en, zh]) => {
    const card = element("article", "dialog-card");
    card.append(element("strong", "", en), element("p", "", zh), ...reading(en, "跟读"));
    return card;
  });
  openDialog("水果与订单词卡", "听一听单数和复数，也可以查这张订单里的常用说法。", [...all, ...related]);
  render();
}
function showBook() {
  const r = current();
  if (!r.solved && game.archive[r.id]?.variant === r.variant) flag(r);
  const ids = Object.keys(game.archive).map(Number);
  const cards = ids.map(id => {
    const p = order(id, game.archive[id].variant);
    const done = p.next ?? p.first;
    const card = element("article", "dialog-card");
    card.append(tile(p.next ? 5 : p.basketIds.length > 1 ? 8 : 4),
      element("strong", "", `${chapters[Math.floor(id / 4)]} · 第 ${id % 4 + 1} 张`),
      ...done.want.map((basket, i) => element("p", "", `${basketNames[p.basketIds[i]]} · ${zhList(basket)}`)),
      ...reading(p.next ? p.first.en + " " + p.next.en : p.first.en, "重听订单"));
    return card;
  });
  openDialog("秋日订单簿", ids.length ? `已收藏 ${ids.length} / ${chapters.length*4} 张。可以回看篮子里的水果，重听订单。` :
    "独立或借助提示完成订单后，都能在这里回看。", cards);
  render();
}

ui.mode.addEventListener("click", event => {
  const next = event.target.closest("button[data-mode]");
  if (!next || current().solved) return;
  mode = next.dataset.mode;
  announce();
  render();
});
ui.hint.addEventListener("click", () => {
  const r = current();
  r.hint = !r.hint;
  if (r.hint && !r.solved) flag(r);
  save();
  render();
});
ui.listen.addEventListener("click", () => readOrder(.9));
ui.slow.addEventListener("click", () => readOrder(.67));
ui.undo.addEventListener("click", undo);
ui.submit.addEventListener("click", submit);
ui.sound.addEventListener("click", () => {
  game.sound = !game.sound;
  save();
  render();
});
ui.words.addEventListener("click", showWords);
ui.book.addEventListener("click", showBook);
ui.review.addEventListener("click", () => game.practice ? exitReview() : beginReview());
ui.dialog.addEventListener("close", stopSpeech);
render();
