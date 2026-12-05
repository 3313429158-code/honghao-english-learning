import { main, review } from "./words.js?v=2";

const stages = [
  { title: "短词数拍", mode: "count" },
  { title: "长词数拍", mode: "count" },
  { title: "两拍找重音", mode: "accent" },
  { title: "三拍找重音", mode: "accent" },
  { title: "鼓队合奏", mode: "both" },
  { title:"盲听指挥", mode:"both" }
];
const ui = Object.fromEntries([
  "sections","effect","album","score","scene-score","badger","track","round","paper-title","hear","word","meaning","guide",
  "beats","pads","soft","strong","play","clear","hint","tip","status","check","review","dialog","album-lead","cards"
].map(id => [id, document.getElementById(id)]));
const key = "woodland-drumline:v1";
const size = main[0].length;
const total = main.flat().length;
const tabs = [];
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let status = "";
let statusKind = "";
let audio;
const voiceBuffers=new Map();
let sounds = [];
let timers = [];
let sequence = 0;
let speech;
let moving;

function roundFor(id, alternate = null) {
  const group = Math.floor(id / size);
  const item = alternate === null ? main[group][id % size] : review[group][alternate];
  return {
    id, alternate, taps: stages[group].mode === "accent" ? Array(item.count).fill(false) : [],
    assisted: false, errors: 0, hint: false, done: false
  };
}
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if(saved?.version===1&&(saved.rounds?.length===5||saved.rounds?.length===stages.length)) {
      if(saved.rounds.length<stages.length)saved.rounds.push(roundFor(60));
      return saved;
    }
  } catch {}
  return {
    version: 1, active: 0, rounds: stages.map((_, index) => roundFor(index * size)),
    album: {}, due: {}, review: null, effects: true
  };
}
const game = load();
function save() {
  try { localStorage.setItem(key, JSON.stringify(game)); } catch {}
}
function current() { return game.review?.round ?? game.rounds[game.active]; }
function entry(round = current()) {
  const group = Math.floor(round.id / size);
  return round.alternate === null ? main[group][round.id % size] : review[group][round.alternate];
}
function el(tag, css, text) {
  const node = document.createElement(tag);
  if (css) node.className = css;
  if (text) node.textContent = text;
  return node;
}
function button(css, text) {
  const node = el("button", css, text);
  node.type = "button";
  return node;
}
function countIn(section) {
  return main[section].filter((_, i) => game.album[section * size + i]).length;
}

stages.forEach(({ title }, index) => {
  const tab = button("section");
  const count = el("span");
  tab.append(el("strong", "", title), count);
  tab.addEventListener("click", () => {
    if (game.active === index && !game.review) return;
    game.active = index;
    game.review = null;
    resetView();
  });
  tabs.push({ tab, count });
  ui.sections.append(tab);
});

function feedback() {
  ui.status.dataset.kind = statusKind;
  ui.status.textContent = status || (current().done ? "这段鼓谱修好了。" : "");
}
function announce(text = "", kind = "") {
  status = text;
  statusKind = kind;
  feedback();
}
function render() {
  const round = current();
  const item = entry(round);
  const stage = stages[game.active];
  const focus = document.activeElement?.dataset.focusId;
  tabs.forEach(({ tab, count }, i) => {
    tab.setAttribute("aria-pressed", String(i === game.active));
    count.textContent = `${countIn(i)}/${size}`;
  });
  ui.effect.textContent = game.effects ? "按键音开" : "按键音关";
  ui.effect.setAttribute("aria-pressed", String(game.effects));
  ui.score.textContent = Object.keys(game.album).length;
  ui["scene-score"].textContent = `已收集 ${countIn(game.active)} / ${size}`;
  ui.badger.style.setProperty("--position", `${34 + countIn(game.active) * 1.9}%`);
  ui.track.replaceChildren(...main[game.active].map((_, i) => {
    const got = Boolean(game.album[game.active * size + i]);
    const cell = el("li", got ? "done" : "", String(i + 1));
    cell.setAttribute("aria-label", `第 ${i + 1} 个词${got ? "已完成" : "待完成"}`);
    return cell;
  }));
  ui.round.textContent = game.review ? "换词回练" : `第 ${round.id % size + 1} 词 · 共 ${size} 词`;
  ui["paper-title"].textContent = stage.title;
  const blind=round.id>=60&&!round.hint&&!round.done;
  ui.word.textContent = blind ? "先听再敲" : item.word;
  ui.meaning.textContent = blind ? "核对后显示单词和含义" : item.zh;
  if(blind)ui.word.removeAttribute("lang");
  else ui.word.lang="en";
  const undo=document.getElementById("undo-beat");
  undo.hidden=stage.mode==="accent";
  undo.disabled=round.done||!round.taps.length;
  ui.guide.textContent = stage.mode === "count" ? "听到几个音节，就敲几下。" :
    stage.mode === "accent" ? "拍数已经摆好。点一格，把听起来最重的那拍标出来。" :
      "敲出单词的拍数，再点一格标重音。也可以直接「加重一拍」。";
  renderBeats(round, item, stage.mode);
  ui.pads.hidden = stage.mode === "accent";
  ui.pads.classList.toggle("has-strong", stage.mode === "both");
  ui.strong.hidden = stage.mode !== "both";
  ui.soft.disabled = round.done || round.taps.length >= 4;
  ui.strong.disabled = ui.soft.disabled;
  ui.clear.disabled = round.done || (stage.mode === "accent" ? !round.taps.some(Boolean) : !round.taps.length);
  ui.play.disabled = !round.taps.length;
  ui.hint.textContent = round.hint ? "收起提示" : "提示";
  ui.hint.setAttribute("aria-expanded", String(round.hint));
  ui.tip.hidden = !round.hint;
  ui.tip.textContent = description(item, stage.mode) + "。再听单词，注意每一拍的元音。";
  const remaining = Object.keys(game.due).length;
  ui.review.hidden = !game.review && !remaining;
  ui.review.textContent = game.review ? "退出回练" : `待回练（${remaining}）`;
  ui.check.textContent = !round.done ? "核对节拍" : game.review ? (remaining ? "继续回练" : "返回章节") :
    round.id % size < size - 1 ? "下一词" : game.active < stages.length - 1 ? "去下一章" : "重玩本章";
  if (focus) document.querySelector(`[data-focus-id="${focus}"]`)?.focus({ preventScroll: true });
  feedback();
}
function renderBeats(round, item, mode) {
  const slots = mode === "accent" ? item.count : 4;
  ui.beats.style.setProperty("--slots", slots);
  ui.beats.replaceChildren(...Array.from({ length: slots }, (_, i) => {
    const active = i < round.taps.length;
    const strong = round.taps[i] === true;
    const node = button("beat" + (active ? "" : " empty") + (strong ? " strong" : ""), "");
    node.dataset.beat = i;
    node.dataset.focusId = "beat-" + i;
    node.disabled = round.done || !active || mode === "count";
    if (mode !== "count") node.setAttribute("aria-pressed", String(strong));
    node.setAttribute("aria-label", `第 ${i + 1} 拍，${active ? (strong ? "重拍" : "轻拍") : "空"}`);
    node.append(el("span", "beat-mark"), el("span", "", !active ? `第 ${i + 1} 拍` : strong ? "重拍" : "轻拍"));
    node.addEventListener("click", () => {
      if (round.done || !active || mode === "count") return;
      stopAudio();
      round.taps = round.taps.map((_, index) => index === i && !strong);
      announce();
      if (game.effects) playTap(!strong);
      save();
      render();
    });
    return node;
  }));
}
function description(item, mode) {
  return mode === "count" ? `${item.count} 拍` : `${item.count} 拍，第 ${item.stress + 1} 拍是重音`;
}
function add(strong) {
  const round = current();
  if (round.done || round.taps.length >= 4) return;
  stopAudio();
  if (strong) round.taps.fill(false);
  round.taps.push(strong);
  announce();
  if (game.effects) playTap(strong);
  else dance(strong);
  save();
  render();
}
function clear() {
  const round = current();
  if (round.done) return;
  stopAudio();
  if (stages[game.active].mode === "accent") round.taps.fill(false);
  else round.taps = [];
  announce();
  save();
  render();
}

function context() {
  audio ??= new (window.AudioContext || window.webkitAudioContext)();
  const ready = audio.state === "running" ? Promise.resolve() : audio.resume();
  return { audio, ready };
}
function stopAudio() {
  sequence++;
  sounds.forEach(node => { try { node.stop(); } catch {} });
  sounds = [];
  timers.forEach(clearTimeout);
  timers = [];
  ui.beats.querySelectorAll(".playing").forEach(node => node.classList.remove("playing"));
  if (speech && "speechSynthesis" in window) window.speechSynthesis.cancel();
  speech = null;
}
function dance(strong) {
  if (reduced.matches || !ui.badger.animate) return;
  moving?.cancel();
  moving = ui.badger.animate([
    { transform: "rotate(0) translateY(0)" },
    { transform: `rotate(${strong ? -7 : -3}deg) translateY(${strong ? -12 : -5}px)`, offset: .38 },
    { transform: "rotate(0) translateY(0)" }
  ], { duration: strong ? 260 : 215, easing: "ease-out" });
}
function tick(audio, moment, strong) {
  const drum = audio.createOscillator();
  const gain = audio.createGain();
  drum.type = strong ? "sine" : "triangle";
  drum.frequency.setValueAtTime(strong ? 168 : 273, moment);
  drum.frequency.exponentialRampToValueAtTime(strong ? 63 : 118, moment + .12);
  gain.gain.setValueAtTime(strong ? .25 : .135, moment);
  gain.gain.exponentialRampToValueAtTime(.001, moment + .18);
  drum.connect(gain).connect(audio.destination);
  drum.start(moment);
  drum.stop(moment + .19);
  sounds.push(drum);
}
function playTap(strong) {
  dance(strong);
  try {
    const { audio, ready } = context(), started = sequence;
    ready.then(() => { if (started === sequence) tick(audio, audio.currentTime, strong); }).catch(() => {});
  } catch {}
}
function playRhythm() {
  stopAudio();
  const taps = [...current().taps];
  const start = sequence;
  const indicate = () => {
    taps.forEach((strong, i) => {
      timers.push(setTimeout(() => {
        if (start !== sequence) return;
        ui.beats.querySelectorAll(".playing").forEach(node => node.classList.remove("playing"));
        ui.beats.querySelector(`[data-beat="${i}"]`)?.classList.add("playing");
        dance(strong);
      }, i * 350));
    });
    timers.push(setTimeout(() => ui.beats.querySelectorAll(".playing").forEach(n => n.classList.remove("playing")), taps.length * 350));
  };
  try {
    const { audio, ready } = context();
    ready.then(() => {
      if (start !== sequence) return;
      const begins = audio.currentTime + .025;
      taps.forEach((strong, i) => tick(audio, begins + i * .35, strong));
      indicate();
    }).catch(() => { if (start === sequence) indicate(); });
  } catch { indicate(); }
}
function getVoice(ctx,track) {
  if(!voiceBuffers.has(track)) {
    const p=fetch("assets/"+track+".mp3").then(r=>{
      if(!r.ok)throw new Error("Audio unavailable");
      return r.arrayBuffer();
    }).then(bytes=>ctx.decodeAudioData(bytes)).catch(error=>{voiceBuffers.delete(track);throw error;});
    voiceBuffers.set(track,p);
  }
  return voiceBuffers.get(track);
}
function deviceVoice(item, failure) {
  if (!("speechSynthesis" in window)) { failure(); return; }
  speech = new SpeechSynthesisUtterance(item.word);
  speech.lang = "en-US";
  speech.rate = .85;
  speech.onerror = event => { if (!["canceled", "interrupted"].includes(event.error)) failure(); };
  window.speechSynthesis.speak(speech);
}
async function hear(item) {
  stopAudio();
  const run = sequence;
  const failure = () => announce("这次没能播放发音，请再点一次「听单词」。", "error");
  try {
    const { audio, ready } = context();
    const [, buffer] = await Promise.all([ready, getVoice(audio,item.audio??"words")]);
    if (run !== sequence) return;
    const source = audio.createBufferSource();
    source.buffer = buffer;
    source.connect(audio.destination);
    source.start(0, item.cue[0], item.cue[1]);
    sounds.push(source);
  } catch {
    if (run === sequence) {
      try { deviceVoice(item, failure); } catch { failure(); }
    }
  }
}
function flag(round) {
  game.due[round.id] ??= { attempts: 0 };
}
function check() {
  const round = current();
  const item = entry(round);
  const mode = stages[game.active].mode;
  if (round.done) { next(); return; }
  if (!round.taps.length) { announce("先从一拍开始敲。", "error"); return; }
  if (round.taps.length !== item.count) {
    round.errors++;
    flag(round);
    announce("拍数还对不上。再听一遍，数音节。", "error");
  } else if (mode !== "count" && round.taps.indexOf(true) !== item.stress) {
    round.errors++;
    flag(round);
    announce(round.taps.some(Boolean) ? "拍数对了。再听哪个音节最重。" : "还没标出重拍。点节拍格，把它标成重拍。", "error");
  } else {
    round.done = true;
    const clean = !round.errors && !round.assisted;
    if (!game.album[round.id]) game.album[round.id] = { alternate: round.alternate };
    if (game.review && clean) delete game.due[round.id];
    const tail = game.review && clean ? "。独立完成，已移出回练。" :
      clean ? "。这段鼓谱已收入谱册。" : "。下次会换个词再练。";
    announce(description(item, mode) + tail, "success");
    stopAudio();
    if (game.effects) playTap(true);
    else dance(true);
  }
  save();
  render();
}
function resetView() {
  stopAudio();
  announce();
  save();
  render();
}
function beginReview() {
  const pending = Object.keys(game.due).map(Number);
  if (!pending.length) { if (game.review) exitReview(); return; }
  const id = pending.find(n => n > (game.review?.round.id ?? -1)) ?? pending[0];
  const returnTo = game.review?.returnTo ?? game.active;
  game.active = Math.floor(id / size);
  const mark = game.due[id];
  const alternate = game.active===5 ? (id%size+mark.attempts++)%review[game.active].length :
    (id + mark.attempts++) % review[game.active].length;
  game.review = { returnTo, round: roundFor(id, alternate) };
  resetView();
}
function exitReview() {
  game.active = game.review.returnTo;
  game.review = null;
  resetView();
}
function next() {
  const round = current();
  if (game.review) { if (Object.keys(game.due).length) beginReview(); else exitReview(); return; }
  if (round.id % size < size - 1) game.rounds[game.active] = roundFor(round.id + 1);
  else if (game.active < stages.length - 1) game.active++;
  else game.rounds[game.active] = roundFor(game.active * size);
  resetView();
}
function showAlbum() {
  const round = current();
  const prior = game.album[round.id];
  if (!round.done && prior && entry({ id: round.id, alternate: prior.alternate }).word === entry(round).word) {
    round.assisted = true;
    flag(round);
    save();
    render();
  }
  const ids = Object.keys(game.album).map(Number);
  ui["album-lead"].textContent = ids.length ? `已收藏 ${ids.length} / ${total} 段，可回看拍数并重听单词。` :
    "核对正确的节拍会收进谱册。";
  ui.cards.replaceChildren(...ids.map(id => {
    const item = entry({ id, alternate: game.album[id].alternate });
    const chapter = stages[Math.floor(id / size)];
    const text = el("div");
    const word = el("strong", "", item.word);
    word.lang = "en";
    text.append(word, el("p", "", description(item, chapter.mode) + " · " + item.zh));
    const hearButton = button("", "重听");
    hearButton.addEventListener("click", () => hear(item));
    const card = el("article", "card");
    card.append(text, hearButton);
    return card;
  }));
  ui.dialog.showModal();
}

ui.soft.addEventListener("click", () => add(false));
ui.strong.addEventListener("click", () => add(true));
ui.clear.addEventListener("click", clear);
ui.play.addEventListener("click", playRhythm);
ui.hear.addEventListener("click", () => hear(entry()));
ui.hint.addEventListener("click", () => {
  const r = current();
  r.hint = !r.hint;
  if (r.hint && !r.done) { r.assisted = true; flag(r); }
  save();
  render();
});
document.getElementById("undo-beat").onclick=()=>{
  const round=current();
  if(round.done||stages[game.active].mode==="accent"||!round.taps.length)return;
  stopAudio();round.taps.pop();announce("已撤去最后一拍。");save();render();
};
ui.check.addEventListener("click", check);
ui.review.addEventListener("click", () => game.review ? exitReview() : beginReview());
ui.effect.addEventListener("click", () => { game.effects = !game.effects; stopAudio(); save(); render(); });
ui.album.addEventListener("click", showAlbum);
ui.dialog.addEventListener("close", stopAudio);
render();
