import { actionNames, chapters, landmarks, mission, positions, stampNames } from "./routes.js?v=polish-1";

const byId = id => document.getElementById(id);
const ui = Object.fromEntries([
  "sound", "journal", "stamp-count", "chapters", "map-status", "sea", "wake", "landmarks", "boat", "mission-counter",
  "instruction", "listen", "slow", "hint", "translation", "guide", "mode", "steps", "feedback", "undo", "sail",
  "review", "popup", "popup-title", "popup-content"
].map(id => [id, byId(id)]));
const storageKey = "tidepost.progress.v1";
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const harbor = [50, 87];
const freshRun = (index = 0) => ({ index, route: [], assisted: false, hinted: false, mistakes: 0, delivered: false });
const freshGame = () => ({
  version: 1, active: 0, runs: chapters.map(() => freshRun()), stamps: {}, due: {}, review: null, serial: 0, sound: true
});
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved?.version===1&&[3,chapters.length].includes(saved.runs?.length)){
      while(saved.runs.length<chapters.length)saved.runs.push(freshRun());
      return saved;
    }
  } catch {}
  return freshGame();
}

const game = load();
let mode = "";
let busy = false;
let frame = 0;
let mismatch = -1;
let message = "";
let messageKind = "";
let audio;
let utterance;
let speechId = 0;
const chapterButtons = [];
const pins = [];

function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(game)); } catch {}
}
function activeRun() { return game.review ?? game.runs[game.active]; }
function currentMission() {
  const run = activeRun();
  return mission(game.active, run.index, game.review?.variant);
}

function setMessage(text = "", kind = "") {
  message = text;
  messageKind = kind;
  updateFeedback();
}

function updateFeedback() {
  const run = activeRun();
  const prompt = run.delivered ? "投递成功，邮票已收入集邮册。" :
    mode ? `请在海图上点一个地点，安排「${actionNames[mode]}」。` : "选「经过」或「停靠」，再点海图上的地点。";
  ui.feedback.dataset.kind = messageKind;
  ui.feedback.textContent = message || prompt;
}

function initControls() {
  chapters.forEach((title, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "chapter";
    const label = document.createElement("strong");
    label.textContent = title;
    const count = document.createElement("span");
    button.append(label, count);
    button.addEventListener("click", () => selectChapter(index));
    ui.chapters.append(button);
    chapterButtons.push({ button, count });
  });
  positions.forEach(([x, y], i) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "pin";
    button.style.left = `${x}%`;
    button.style.top = `${y}%`;
    const icon = document.createElement("span");
    icon.setAttribute("aria-hidden", "true");
    const badge = document.createElement("span");
    badge.className = "badge";
    badge.setAttribute("aria-hidden", "true");
    button.append(icon, badge);
    button.addEventListener("click", () => choosePlace(i));
    ui.landmarks.append(button);
    pins.push({ button, icon, badge });
  });
}
function plotPosition(id, layout) {
  const [x, y] = positions[layout.indexOf(id)];
  return [x, y + 11];
}
function placeBoat([x, y], left = false) {
  ui.boat.style.left = `${x}%`;
  ui.boat.style.top = `${y}%`;
  ui.boat.classList.toggle("flip", left);
}
function drawPath(route, layout, end = null) {
  const canvas = ui.wake;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  if (canvas.width !== Math.round(width * ratio) || canvas.height !== Math.round(height * ratio)) {
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
  }
  const context = canvas.getContext("2d");
  if (!context || !width || !height) return;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, width, height);
  context.beginPath();
  function line([x, y], start = false) {
    const px = x * width / 100;
    const py = y * height / 100;
    if (start) context.moveTo(px, py);
    else context.lineTo(px, py);
  }
  line(harbor, true);
  route.forEach(s => line(plotPosition(s.id, layout)));
  if (end) line(end);
  context.lineCap = "round";
  context.lineJoin = "round";
  context.setLineDash([3, 8]);
  context.lineWidth = 5;
  context.strokeStyle = "#1a6e6499";
  context.stroke();
  context.lineWidth = 2.8;
  context.strokeStyle = "#fff5c5";
  context.stroke();
}

function drawMap() {
  const run = activeRun();
  const plan = currentMission();
  pins.forEach(({ button, icon, badge }, index) => {
    const id = plan.layout[index];
    const visits=run.route.flatMap((step,position)=>step.id===id?[position+1]:[]);
    const selected=visits.length>0;
    icon.className = `sprite sprite-${id}`;
    button.setAttribute("aria-label", `地点：${landmarks[id].zh}${selected ? `，第 ${visits.join("、")} 站` : ""}`);
    button.classList.toggle("selected", selected);
    button.disabled = busy || run.delivered;
    badge.hidden = !selected;
    badge.textContent=visits.join("·");
  });
  if (!busy) {
    const end = run.delivered && run.route.length ? plotPosition(run.route.at(-1).id, plan.layout) : harbor;
    placeBoat(end);
    drawPath(run.route, plan.layout);
  }
}

function render() {
  const run = activeRun();
  const plan = currentMission();
  document.body.dataset.island=String(game.active);
  chapterButtons.forEach(({ button, count }, index) => {
    button.setAttribute("aria-pressed", String(game.active === index));
    count.textContent = `${[0, 1, 2, 3].filter(n => game.stamps[index * 4 + n]).length}/4`;
  });
  ui["stamp-count"].textContent = Object.keys(game.stamps).length;
  ui.sound.textContent = game.sound ? "音效开" : "音效关";
  ui.sound.setAttribute("aria-pressed", String(game.sound));
  ui["mission-counter"].textContent = game.review ? "回练路线信" : `第 ${run.index + 1} 封 · 共 4 封`;
  ui.instruction.textContent = plan.letter;
  ui.translation.textContent = plan.hint;
  ui.translation.hidden = !run.hinted;
  ui.hint.setAttribute("aria-expanded", String(run.hinted));
  ui.hint.textContent = run.hinted ? "收起提示" : "中文提示";
  ui["map-status"].textContent = busy ? "航行中" : run.delivered ? "路线完成" : "码头出发";

  for (const button of ui.mode.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(mode === button.dataset.action));
    button.disabled = run.delivered || busy;
  }
  renderSteps(run, plan);
  ui.undo.disabled = busy || run.delivered || !run.route.length;
  ui.sail.disabled = busy;
  ui.sail.textContent = busy ? "小船投递中…" : !run.delivered ? "出发送信" : game.review ?
    (Object.keys(game.due).length ? "继续回练" : "返回航线") : run.index < 3 ? "下一封路线信" :
      game.active < chapters.length - 1 ? "去下一章" : "重玩本章";
  const due = Object.keys(game.due).length;
  ui.review.hidden = !game.review && !due;
  ui.review.textContent = game.review ? "退出回练" : `待回练（${due}）`;
  ui.review.disabled = busy;
  updateFeedback();
  drawMap();
}
function renderSteps(run, plan) {
  ui.steps.replaceChildren();
  plan.route.forEach((_, i) => {
    const item = document.createElement("li");
    const step = run.route[i];
    if (!step) {
      item.textContent = `第 ${i + 1} 站`;
    } else {
      const number = document.createElement("small");
      const label = document.createElement("span");
      number.textContent = `第 ${i + 1} 站 · ${actionNames[step.action]}`;
      label.textContent = landmarks[step.id].zh;
      item.className = i === mismatch ? "filled check" : "filled";
      item.append(number, label);
    }
    ui.steps.append(item);
  });
}

function stopSpeech() {
  speechId++;
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  utterance = null;
}
function speak(text, speed, onFailure) {
  stopSpeech();
  if (!("speechSynthesis" in window)) {
    onFailure();
    return;
  }
  const serial = speechId;
  utterance = new SpeechSynthesisUtterance(text);
  const synth = window.speechSynthesis;
  const voices = synth.getVoices().filter(voice => /^en([-_]|$)/i.test(voice.lang));
  const voice = voices.find(v => /natural|enhanced|premium/i.test(v.name)) ??
    voices.find(v => /^(en-US|en-GB)$/i.test(v.lang) && v.localService) ?? voices[0];
  if (voice) utterance.voice = voice;
  utterance.lang = voice?.lang ?? "en-US";
  utterance.rate = speed;
  utterance.onerror = e => {
    if (serial === speechId && !["interrupted", "canceled"].includes(e.error)) onFailure();
  };
  try { synth.speak(utterance); } catch { onFailure(); }
}
function unlockAudio() {
  if (!game.sound) return;
  try {
    audio ??= new AudioContext();
    if (audio.state === "suspended") audio.resume().catch(() => {});
  } catch {}
}
function chime() {
  if (!game.sound || audio?.state !== "running") return;
  [523.25, 659.25, 783.99].forEach((frequency, i) => {
    const note = audio.createOscillator();
    const gain = audio.createGain();
    const start = audio.currentTime + i * .09;
    note.type = "sine";
    note.frequency.value = frequency;
    gain.gain.setValueAtTime(.001, start);
    gain.gain.exponentialRampToValueAtTime(.075, start + .019);
    gain.gain.exponentialRampToValueAtTime(.001, start + .19);
    note.connect(gain).connect(audio.destination);
    note.start(start);
    note.stop(start + .2);
  });
}
function resetView() {
  cancelAnimationFrame(frame);
  busy = false;
  mismatch = -1;
  mode = "";
  message = "";
  messageKind = "";
  stopSpeech();
  save();
  render();
}
function selectChapter(index) {
  if (busy || (game.active === index && !game.review)) return;
  game.review = null;
  game.active = index;
  resetView();
}

function chooseMode(action) {
  if (busy || activeRun().delivered) return;
  mode = mode === action ? "" : action;
  setMessage();
  render();
}
function choosePlace(slot) {
  const run = activeRun();
  if (run.delivered || busy) return;
  const plan = currentMission();
  if (run.route.length === plan.route.length) {
    setMessage("航线已排满。可出发送信，或撤回调整。");
    return;
  }
  if (!mode) {
    setMessage("先选「经过」或「停靠」，再点这个地点。");
    return;
  }
  const id = plan.layout[slot];
  if (game.active!==3?run.route.some(step=>step.id===id):run.route.at(-1)?.id===id) {
    setMessage(game.active===3?"相邻两站不能是同一处。可离开后再返回。":"这个地点已在航线上，请换一处。");
    return;
  }
  run.route.push({ action: mode, id });
  const ready = run.route.length === plan.route.length;
  mode = "";
  mismatch = -1;
  setMessage(ready ? "航线排好了，点「出发送信」试试。" : "");
  save();
  render();
}
function undo() {
  const run = activeRun();
  if (busy || run.delivered || !run.route.length) return;
  const from = mismatch >= 0 ? mismatch : run.route.length - 1;
  run.route.splice(from);
  mismatch = -1;
  mode = "";
  setMessage();
  save();
  render();
}
function flagPractice(run, plan) {
  run.assisted = true;
  game.due[plan.number] = true;
  save();
}
function verifyRoute(actual, expected) {
  return expected.findIndex((step, index) => step.action !== actual[index]?.action || step.id !== actual[index]?.id);
}

function progress() {
  const run = activeRun();
  if (game.review) {
    if (Object.keys(game.due).length) beginReview();
    else exitReview();
  } else if (run.index < 3) {
    game.runs[game.active] = freshRun(run.index + 1);
    resetView();
  } else if (game.active < chapters.length - 1) {
    selectChapter(game.active + 1);
  } else {
    game.runs[game.active] = freshRun();
    resetView();
  }
}

function sail() {
  if (busy) return;
  const run = activeRun();
  if (run.delivered) {
    progress();
    return;
  }
  const plan = currentMission();
  if (run.route.length !== plan.route.length) {
    setMessage(`还差 ${plan.route.length - run.route.length} 站。选动作，再点海图地点。`, "error");
    return;
  }
  mismatch = verifyRoute(run.route, plan.route);
  if (mismatch >= 0) {
    run.mistakes++;
    game.due[plan.number] = true;
    save();
    const selected = run.route[mismatch];
    const expected = plan.route[mismatch];
    const detail = selected.id === expected.id ? "地点对了，再看这里该经过还是停靠。" :
      game.active === 1 ? "再读一读 before 或 after，看看这里要先到哪儿。" :
        game.active === 2 ? "再看地标和它在海图上的位置。" : "再对照信里的地标。";
    setMessage(`第 ${mismatch + 1} 站需要调整。${detail}`, "error");
    render();
    return;
  }

  const previouslyStamped = Boolean(game.stamps[plan.number]);
  const independent = !run.assisted && !run.mistakes;
  const finishMessage = game.review ? independent ? "独立完成，这封信已移出回练。" : "路线完成，下次再独立练一遍。" :
    previouslyStamped ? "路线完成，这枚邮票已收藏。" :
      independent ? "投递成功！新邮票已收入集邮册。" : "投递成功！这封信已加入待回练。";
  if (!previouslyStamped) game.stamps[plan.number] = { variant: game.review?.variant ?? 0 };
  if (game.review && independent) delete game.due[plan.number];
  run.delivered = true;
  mode = "";
  save();

  stopSpeech();
  unlockAudio();
  busy = true;
  setMessage("小船正在沿你的航线送信。");
  render();
  animateTour(run.route, plan.layout, () => {
    busy = false;
    chime();
    setMessage(finishMessage, "success");
    render();
    if (!previouslyStamped) {
      ui.journal.classList.remove("stamp-burst");
      requestAnimationFrame(() => ui.journal.classList.add("stamp-burst"));
    }
  });
}

function animateTour(route, layout, finish) {
  if (reducedMotion.matches) {
    finish();
    return;
  }
  let from = harbor;
  let index = 0;
  function sailLeg() {
    const step = route[index];
    const to = plotPosition(step.id, layout);
    const distance = Math.hypot(to[0] - from[0], to[1] - from[1]);
    const travel = 270 + distance * 7;
    const hold = step.action === "stop" ? 290 : 40;
    const start = performance.now();
    const left = to[0] < from[0];
    function move(now) {
      const time = now - start;
      const relative = Math.min(1, time / travel);
      const point = [from[0] + (to[0] - from[0]) * relative, from[1] + (to[1] - from[1]) * relative];
      placeBoat(point, left);
      drawPath(route.slice(0, index), layout, point);
      pins.forEach(({ button }, i) => button.classList.toggle("current", time >= travel && layout[i] === step.id));
      if (time < travel + hold) {
        frame = requestAnimationFrame(move);
      } else {
        from = to;
        index++;
        if (index < route.length) sailLeg();
        else {
          pins.forEach(({ button }) => button.classList.remove("current"));
          finish();
        }
      }
    }
    frame = requestAnimationFrame(move);
  }
  sailLeg();
}

function beginReview() {
  if (busy) return;
  const due = Object.keys(game.due).map(Number);
  if (!due.length) {
    exitReview();
    return;
  }
  const current = game.review ? game.active * 4 + game.review.index : -1;
  const number = due.find(n => n > current) ?? due[0];
  const returnTo = game.review?.returnTo ?? game.active;
  game.active = Math.floor(number / 4);
  game.serial++;
  game.review = { ...freshRun(number % 4), variant: game.serial, returnTo };
  resetView();
}
function exitReview() {
  game.active = game.review?.returnTo ?? game.active;
  game.review = null;
  resetView();
}
function openDialog(title, copy, items) {
  ui["popup-title"].textContent = title;
  const paragraph = document.createElement("p");
  paragraph.className = "dialog-copy";
  paragraph.textContent = copy;
  const grid = document.createElement("div");
  grid.className = "dialog-grid";
  for (const item of items) grid.append(item);
  ui["popup-content"].replaceChildren(paragraph, grid);
  ui.popup.showModal();
}
function dialogCard(index, label) {
  const card = document.createElement("div");
  card.className = "dialog-card";
  const icon = document.createElement("span");
  icon.className = `sprite sprite-${index}`;
  icon.setAttribute("aria-hidden", "true");
  const text = document.createElement("strong");
  text.textContent = label;
  card.append(icon, text);
  return card;
}
function showGuide() {
  const run = activeRun();
  if (!run.delivered) flagPractice(run, currentMission());
  const cards = landmarks.map(item => {
    const card = dialogCard(item.index, `${item.en} · ${item.zh}`);
    const listen = document.createElement("button");
    const status = document.createElement("small");
    status.setAttribute("role", "status");
    listen.className = "text-button";
    listen.type = "button";
    listen.textContent = "听单词";
    listen.setAttribute("aria-label", `朗读 ${item.en}`);
    listen.addEventListener("click", () => {
      status.textContent = "";
      speak(item.en, .83, () => { status.textContent = "此设备暂时无法朗读。"; });
    });
    card.append(listen, status);
    return card;
  });
  openDialog("地点词卡", "点「听单词」，跟读海图上的六个地标。", cards);
  render();
}
function showJournal() {
  const stamps = Object.keys(game.stamps).map(Number);
  const cards = stamps.map(n => {
    const route = mission(Math.floor(n / 4), n % 4, game.stamps[n]?.variant);
    const card = dialogCard(n < 6 ? n : 7 + n % 2, stampNames[n]);
    const listen = document.createElement("button");
    const status = document.createElement("small");
    status.setAttribute("role", "status");
    listen.className = "text-button";
    listen.type = "button";
    listen.textContent = "重听路线";
    listen.addEventListener("click", () => {
      status.textContent = "";
      speak(route.letter, .84, () => { status.textContent = route.letter; });
    });
    card.append(listen, status);
    return card;
  });
  openDialog("集邮册", stamps.length ? `已收藏 ${stamps.length} / ${stampNames.length} 枚邮票。每枚邮票都可以重听对应路线。` :
    "送完一封路线信，就能在这里收藏一枚邮票。", cards);
}

initControls();
ui.mode.addEventListener("click", event => {
  const button = event.target.closest("button[data-action]");
  if (button) chooseMode(button.dataset.action);
});
ui.sound.addEventListener("click", () => {
  game.sound = !game.sound;
  if (game.sound) unlockAudio();
  save();
  render();
});
ui.journal.addEventListener("click", showJournal);
ui.guide.addEventListener("click", showGuide);
ui.popup.addEventListener("close", stopSpeech);
ui.hint.addEventListener("click", () => {
  const run = activeRun();
  run.hinted = !run.hinted;
  if (run.hinted && !run.delivered) flagPractice(run, currentMission());
  save();
  render();
});
function readLetter(speed) {
  speak(currentMission().letter, speed, () => setMessage("此设备暂时无法朗读，可以继续读英文路线信。"));
}
ui.listen.addEventListener("click", () => readLetter(.9));
ui.slow.addEventListener("click", () => readLetter(.68));
ui.undo.addEventListener("click", undo);
ui.sail.addEventListener("click", sail);
ui.review.addEventListener("click", () => game.review ? exitReview() : beginReview());
new ResizeObserver(() => {
  if (!busy) drawMap();
}).observe(ui.sea);
render();
