import { sections, ornaments, lesson, sentence, sectionFor, questionCount } from "./lessons.js?v=3";

const ui = Object.fromEntries([
  "sound", "album", "count", "sections", "chapter-count", "feathers", "progress", "vignette", "sentence",
  "choices", "read", "meaning", "hint", "translation", "rule", "status", "reset", "submit", "review",
  "dialog", "album-status", "album-cards"
].map(id => [id, document.getElementById(id)]));
const storeKey = "golden-feather-chronicle:v2";
const legacyKey = "golden-feather-chronicle:v1";
let message = "";
let kind = "";
let pulse = null;
let audio;
let speech;
let voiceRun = 0;
const tabs = [];

function makeRound(id, variant = 0) {
  return {
    id, variant, picked: lesson(id, variant).keys.map(() => ""), solved: false,
    mistakes: 0, assisted: false, showMeaning: false, showHint: false, wrong: null
  };
}
function continuedRound(section, album) {
  const id = section.ids.find(n => !album[n]) ?? section.ids.at(-1);
  const round = makeRound(id);
  if (album[id]) {
    round.solved = true;
    round.picked = lesson(id).keys;
  }
  return round;
}
function migrate(saved) {
  const rounds = sections.map(section => continuedRound(section, saved.album));
  saved.rounds.forEach(round => { rounds[sectionFor(round.id)] = round; });
  const priorChapter = saved.review?.returnTo ?? saved.active;
  const returnTo = sectionFor(saved.rounds[priorChapter].id);
  const review = saved.review ? { ...saved.review, returnTo } : null;
  return { ...saved, version: 2, rounds, review, active: review ? sectionFor(review.round.id) : returnTo };
}
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(storeKey) ?? localStorage.getItem(legacyKey));
    if(saved?.version===2&&(saved.rounds?.length===7||saved.rounds?.length===sections.length)){
      if(saved.rounds.length<sections.length)saved.rounds.push(continuedRound(sections.at(-1),saved.album));
      return saved;
    }
    if (saved?.version === 1 && saved.rounds?.length === 3) return migrate(saved);
  } catch {}
  return {
    version: 2, active: 0, rounds: sections.map(({ ids }) => makeRound(ids[0])), album: {},
    due: {}, serial: 0, review: null, sound: true
  };
}
const game = load();
function save() {
  try { localStorage.setItem(storeKey, JSON.stringify(game)); } catch {}
}
function current() { return game.review?.round ?? game.rounds[game.active]; }
function scene() {
  const r = current();
  return lesson(r.id, r.variant);
}
function element(tag, className, value) {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (value) el.textContent = value;
  return el;
}
function button(className, value) {
  const el = element("button", className, value);
  el.type = "button";
  return el;
}
function motif(id) {
  const icon = element("span", `motif art-${id}`);
  icon.setAttribute("aria-hidden", "true");
  return icon;
}
function countChapter(chapter) {
  return sections[chapter].ids.filter(id => game.album[id]).length;
}
sections.forEach(({ title }, index) => {
  const tab = button("tab");
  const count = element("span");
  tab.append(element("strong", "", title), count);
  tab.addEventListener("click", () => {
    if (game.active === index && !game.review) return;
    game.active = index;
    game.review = null;
    resetView();
  });
  ui.sections.append(tab);
  tabs.push({ tab, count });
});

function feedback() {
  const r = current();
  ui.status.dataset.kind = kind;
  ui.status.textContent = message || (r.solved ? "这句已经修好，可以继续下一句。" :
    "先找时间词，再为每一空选词。");
}
function announce(text = "", style = "") {
  message = text;
  kind = style;
  feedback();
}
function render() {
  const r = current();
  const q = scene();
  const ids = sections[game.active].ids;
  const position = ids.indexOf(r.id);
  const focus = document.activeElement?.dataset.focusId;
  tabs.forEach(({ tab, count }, index) => {
    tab.setAttribute("aria-pressed", String(index === game.active));
    count.textContent = `${countChapter(index)}/${sections[index].ids.length}`;
  });
  ui.count.textContent = Object.keys(game.album).length;
  ui["chapter-count"].textContent = `本章已点亮 ${countChapter(game.active)} / ${ids.length}`;
  ui.progress.textContent = game.review ? "变式回练" : `第 ${position + 1} 句 · 共 ${ids.length} 句`;
  ui.vignette.className = `motif vignette art-${q.motif}`;
  ui.sound.textContent = game.sound ? "音效开" : "音效关";
  ui.sound.setAttribute("aria-pressed", String(game.sound));
  ui.read.textContent = r.solved ? "听完整句" : "读句子";
  ui.meaning.textContent = r.showMeaning ? "收起句意" : "看句意";
  ui.meaning.setAttribute("aria-expanded", String(r.showMeaning));
  ui.hint.textContent = r.showHint ? "收起提示" : "规则提示";
  ui.hint.setAttribute("aria-expanded", String(r.showHint));
  ui.translation.textContent = q.meaning;
  ui.translation.hidden = !r.showMeaning;
  ui.rule.textContent = `时间词：${q.time}。${q.rules.join("")}`;
  ui.rule.hidden = !r.showHint;
  ui.reset.disabled = r.solved || !r.picked.some(Boolean);
  const remaining = Object.keys(game.due).length;
  ui.review.hidden = !game.review && !remaining;
  ui.review.textContent = game.review ? "退出回练" : `待回练（${remaining}）`;
  ui.submit.textContent = !r.solved ? "点亮羽片" : game.review ?
    (remaining ? "继续回练" : "返回章节") : position < ids.length - 1 ? "下一句" : game.active < sections.length - 1 ? "去下一章" : "重玩本章";
  renderFeathers(ids, position);
  renderSentence(r, q);
  renderEvidence(r,q);
  renderChoice(r, q);
  if (focus) document.querySelector(`[data-focus-id="${focus}"]`)?.focus({ preventScroll: true });
  feedback();
}
function renderFeathers(ids, position) {
  const start = Math.floor(position / ornaments.length) * ornaments.length;
  ui.feathers.replaceChildren(...ids.slice(start, start + ornaments.length).map((id, index) => {
    const name = ornaments[index];
    const has = Boolean(game.album[id]);
    const feather = element("li", "feather" + (has ? " lit" : "") + (id === pulse ? " new" : ""));
    feather.setAttribute("aria-label", name + (has ? "已点亮" : "待点亮"));
    feather.append(motif(index), element("span", "", name));
    return feather;
  }));
  pulse = null;
}
function renderSentence(r, q) {
  const items = [];
  q.parts.forEach((part, index) => {
    items.push(document.createTextNode(part));
    if (index >= r.picked.length) return;
    const word = r.picked[index];
    const fill = element("span", "slot" + (word ? "" : " empty") + (r.wrong === index ? " error" : ""), word || "___");
    if (!word) fill.setAttribute("aria-label", `第 ${index + 1} 空`);
    items.push(fill);
  });
  ui.sentence.replaceChildren(...items);
}
function renderEvidence(r,q) {
  const panel=document.getElementById("evidence-panel");
  panel.hidden=!q.evidence;
  if(!q.evidence)return;
  const picks=document.getElementById("evidence-picks");
  picks.replaceChildren(...q.evidence.map(text=>{
    const control=button("",text);
    control.lang="en";
    control.disabled=r.solved||r.evidence;
    control.setAttribute("aria-pressed",String(Boolean(r.evidence)&&text===q.time));
    control.onclick=()=>{
      if(text===q.time){r.evidence=true;announce("线索找对了。根据时间和主语，把句子补完整。","success");}
      else {r.mistakes++;flag(r);announce("这部分描述人物或动作。再找一找表示时间的短语。","error");}
      save();render();
      if(r.evidence)ui.choices.querySelector("button:not(:disabled)")?.focus({preventScroll:true});
    };
    return control;
  }));
}
function renderChoice(r, q) {
  ui.choices.replaceChildren(...q.choices.map((options, index) => {
    const row = element("div", "choice-row");
    const title = `第 ${index + 1} 空`;
    const group = element("div", "choice-options");
    group.setAttribute("role", "group");
    group.setAttribute("aria-label", title);
    options.forEach((choice, option) => {
      const control = button("", choice);
      control.lang = "en";
      control.dataset.focusId = `choice-${index}-${option}`;
      control.setAttribute("aria-pressed", String(r.picked[index] === choice));
      control.disabled = r.solved||Boolean(q.evidence&&!r.evidence);
      control.addEventListener("click", () => {
        r.picked[index] = r.picked[index] === choice ? "" : choice;
        r.wrong = null;
        announce();
        save();
        render();
      });
      group.append(control);
    });
    row.append(element("span", "", title), group);
    return row;
  }));
}

function stopSpeech() {
  voiceRun++;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  speech = null;
}
function speak(text, onError) {
  stopSpeech();
  if (!("speechSynthesis" in window)) {
    onError();
    return;
  }
  const run = voiceRun;
  const api = window.speechSynthesis;
  speech = new SpeechSynthesisUtterance(text);
  const voices = api.getVoices().filter(v => /^en(?:[-_]|$)/i.test(v.lang));
  const voice = voices.find(v => /natural|premium|enhanced/i.test(v.name)) ??
    voices.find(v => v.localService && /^(en-US|en-GB)$/i.test(v.lang)) ?? voices[0];
  speech.lang = voice?.lang ?? "en-US";
  if (voice) speech.voice = voice;
  speech.rate = .83;
  speech.onerror = event => {
    if (run === voiceRun && !["interrupted", "canceled"].includes(event.error)) onError();
  };
  try { api.speak(speech); } catch { onError(); }
}
function chime() {
  if (!game.sound) return;
  try {
    audio ??= new AudioContext();
    audio.resume().then(() => {
      [493.88, 659.25, 880].forEach((pitch, i) => {
        const note = audio.createOscillator();
        const volume = audio.createGain();
        const when = audio.currentTime + i * .1;
        note.frequency.value = pitch;
        volume.gain.setValueAtTime(.001, when);
        volume.gain.exponentialRampToValueAtTime(.067, when + .018);
        volume.gain.exponentialRampToValueAtTime(.001, when + .32);
        note.connect(volume).connect(audio.destination);
        note.start(when);
        note.stop(when + .33);
      });
    }).catch(() => {});
  } catch {}
}
function flag(r) {
  r.assisted = true;
  game.due[r.id] = true;
}
function toggle(field) {
  const r = current();
  r[field] = !r[field];
  if (r[field] && !r.solved) flag(r);
  save();
  render();
}
function submit() {
  const r = current();
  if (r.solved) {
    next();
    return;
  }
  if(scene().evidence&&!r.evidence){announce("先点出句子里的时间线索。","error");return;}
  const empty = r.picked.findIndex(choice => !choice);
  if (empty >= 0) {
    announce(`第 ${empty + 1} 空还没选词。`, "error");
    return;
  }
  const q = scene();
  const wrong = q.keys.findIndex((choice, index) => choice !== r.picked[index]);
  if (wrong >= 0) {
    r.wrong = wrong;
    r.mistakes++;
    game.due[r.id] = true;
    const nudge = wrong === 1 ? "想想前面用了助动词，动作词该用什么形式。" :
      "再看时间词和主语。";
    announce(`第 ${wrong + 1} 空需要调整。${nudge}`, "error");
  } else {
    const newFeather = !game.album[r.id];
    const clean = !r.assisted && !r.mistakes;
    if (newFeather) {
      game.album[r.id] = { variant: r.variant };
      pulse = r.id;
    }
    if (game.review && clean) delete game.due[r.id];
    r.wrong = null;
    r.solved = true;
    stopSpeech();
    chime();
    const text = game.review ?
      (clean ? "独立修好，已移出待回练。" : "修好了，下次再独立试一次。") :
      (clean ? (newFeather ? "修好一句，点亮一根羽片。" : "修好了，这根羽片已在图卷里。") :
        "修好了！这句会换个场景再练一次。");
    announce(text, "success");
  }
  save();
  render();
}
function resetView() {
  pulse = null;
  stopSpeech();
  announce();
  save();
  render();
}
function beginReview() {
  const pending = Object.keys(game.due).map(Number);
  if (!pending.length) {
    if (game.review) exitReview();
    return;
  }
  const id = pending.find(n => n > (game.review?.round.id ?? -1)) ?? pending[0];
  const returnTo = game.review?.returnTo ?? game.active;
  game.review = { returnTo, round: makeRound(id, ++game.serial) };
  game.active = sectionFor(id);
  resetView();
}
function exitReview() {
  game.active = game.review.returnTo;
  game.review = null;
  resetView();
}
function next() {
  const r = current();
  if (game.review) {
    if (Object.keys(game.due).length) beginReview();
    else exitReview();
    return;
  }
  const ids = sections[game.active].ids;
  const position = ids.indexOf(r.id);
  if (position < ids.length - 1) game.rounds[game.active] = makeRound(ids[position + 1]);
  else if (game.active < sections.length - 1) game.active++;
  else game.rounds[game.active] = makeRound(ids[0]);
  resetView();
}
function showAlbum() {
  const r = current();
  if (!r.solved && game.album[r.id]?.variant === r.variant) flag(r);
  const ids = sections.flatMap(section => section.ids).filter(id => game.album[id]);
  ui["album-status"].textContent = ids.length ? `已收录 ${ids.length} / ${questionCount} 句，可以回看、跟读。` :
    "点亮一根羽片，就会在图卷里留下修好的句子。";
  ui["album-cards"].replaceChildren(...ids.map(id => {
    const q = lesson(id, game.album[id].variant);
    const en = sentence(q, q.keys);
    const card = element("article", "album-card");
    const text = element("div");
    const line = element("strong", "", en);
    line.lang = "en";
    text.append(line, element("p", "", q.meaning));
    const listen = button("", "跟读");
    listen.addEventListener("click", () => speak(en, () => { listen.textContent = "暂不可播"; }));
    const index = sections[sectionFor(id)].ids.indexOf(id);
    card.append(motif(index % ornaments.length), text, listen);
    return card;
  }));
  ui.dialog.showModal();
  save();
  render();
}
ui.read.addEventListener("click", () => {
  const q = scene();
  const r = current();
  const words = r.solved ? q.keys : q.keys.map(() => "blank");
  speak(sentence(q, words), () => announce("这台设备暂时无法朗读，可以继续读屏幕上的句子。"));
});
ui.hint.addEventListener("click", () => toggle("showHint"));
ui.meaning.addEventListener("click", () => toggle("showMeaning"));
ui.reset.addEventListener("click", () => {
  const r = current();
  if (r.solved) return;
  r.picked.fill("");
  r.wrong = null;
  announce("已经清空选词。");
  save();
  render();
});
ui.sound.addEventListener("click", () => {
  game.sound = !game.sound;
  save();
  render();
});
ui.submit.addEventListener("click", submit);
ui.album.addEventListener("click", showAlbum);
ui.review.addEventListener("click", () => game.review ? exitReview() : beginReview());
ui.dialog.addEventListener("close", stopSpeech);
save();
render();
