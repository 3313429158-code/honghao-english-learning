import {chapters, mainCount, parts, qualities, reviewIds, taskFor} from "./orders.js";
import {interpret, checkPack, locationName} from "./packing.js";

const KEY = "miaosang/pulp-parts-packing/1";
const el = id => document.getElementById(id);
const modeButtons = [...document.querySelectorAll("[data-mode]")];
const form = el("command-form");
const input = el("command");
const tryPack = el("try-pack");
const seal = el("seal");
const next = el("next");
const skip = el("skip");
const carton = el("carton");
const bins = el("bins");
const pickup = el("pickup");
const hintToggle = el("hint-toggle");
const hint = el("hint");
const feedback = el("feedback");
const guide = el("guide");

function emptyState() {
  return {
    mode:"main",
    main:{at:0,draft:null},
    all:{at:0,draft:null},
    review:{at:0,order:[],draft:null},
    pending:[],
  };
}

function reportStorage() {
  el("storage-note").hidden = false;
  el("storage-note").textContent = "装箱游戏仍可使用。浏览器暂时无法保存进度。";
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && ["main","review","all"].includes(saved.mode) &&
        saved.main && saved.review && saved.all && Array.isArray(saved.pending)) return saved;
  } catch {
    reportStorage();
  }
  return emptyState();
}

const state = load();
let task;
const run = () => state[state.mode];
const draft = () => run().draft;

function save() {
  try {
    localStorage.setItem(KEY,JSON.stringify(state));
  } catch {
    reportStorage();
  }
}

function total() {
  if (state.mode === "main") return mainCount;
  return state.mode === "all" ? reviewIds.length : state.review.order.length;
}

function idForMode() {
  const at = run().at;
  if (state.mode === "main") return at < mainCount ? at * 3 : undefined;
  return (state.mode === "all" ? reviewIds : state.review.order)[at];
}

function startReview() {
  state.review = {at:0,order:[...state.pending],draft:null};
}

function queueVariants() {
  const ids = state.mode === "main" ? [task.id + 1,task.id + 2] : [task.id];
  for (const id of ids) if (!state.pending.includes(id)) state.pending.push(id);
}

function updateProgress() {
  const progress = el("bar");
  const mode = state.mode;
  progress.max = Math.max(1,total());
  progress.value = run().at + Number(draft()?.status === "sealed");
  progress.setAttribute("aria-label", mode === "review" ? "本轮错题回练进度" : "已完成题数");
  el("chapter").textContent = mode === "main" ? (task ? chapters[task.chapter] : "主练") : mode === "review" ? "错题回练" : "全部回练";
  el("count").textContent = task ? "第 " + (run().at + 1) + " / " + total() + (mode === "main" ? " 关" : " 题") : total() + " 题";
  el("pending").textContent = state.pending.length;
  for (const button of modeButtons) button.setAttribute("aria-pressed",String(button.dataset.mode === mode));
}

function makePieces(count, quality) {
  return Array.from({length:count}, () => {
    const chip = document.createElement("span");
    chip.className = "part-chip " + task.part + " " + quality;
    return chip;
  });
}

function drawBins(preview) {
  const fragment = document.createDocumentFragment();
  for (const [slot, bin] of task.bins.entries()) {
    const active = preview?.slot === slot;
    const left = active ? bin.count - preview.count : bin.count;
    const box = document.createElement("div");
    box.className = active ? "bin is-used" : "bin";
    box.dataset.slot = slot;
    const name = document.createElement("p");
    name.className = "bin-name";
    name.textContent = slot === 0 ? "原件盘" : qualities[bin.quality] + "备件";
    const english = document.createElement("p");
    english.className = "english";
    english.lang = "en";
    english.textContent = bin.quality;
    const pieces = document.createElement("div");
    pieces.className = "pieces";
    pieces.setAttribute("aria-hidden","true");
    pieces.append(...makePieces(left,bin.quality));
    const count = document.createElement("p");
    count.className = "bin-count";
    count.textContent = (active ? "剩 " : "") + left + " 件";
    box.append(name,english,pieces,count);
    fragment.append(box);
  }
  bins.replaceChildren(fragment);
}

function drawCarton(preview, motion) {
  const {status} = draft();
  delete carton.dataset.motion;
  if (motion) void carton.offsetWidth;
  carton.dataset.state = status;
  if (motion) carton.dataset.motion = motion;
  if (preview) {
    const {slot,count,command} = preview;
    carton.style.setProperty("--from",["-72px","0px","72px"][slot]);
    pickup.replaceChildren(...makePieces(count,task.bins[slot].quality));
    el("carton-label").textContent = status === "sealed" ? "已封箱" : status === "ready" ? "零件和数量都对" : "已试装 · 需要调整";
    el("carton-description").textContent = locationName(slot,task) + " · " + count + " 件";
    if (status === "sealed") {
      const printed = document.createElement("span");
      printed.lang = "en";
      printed.textContent = command;
      el("carton-description").append(" · ",printed);
    }
  } else {
    pickup.replaceChildren();
    el("carton-label").textContent = "待装箱";
    el("carton-description").textContent = "纸箱还空着";
  }
}

function renderDraft(motion = "") {
  const current = draft();
  const done = current.status === "sealed";
  const canSeal = current.status === "ready";
  input.readOnly = done;
  input.disabled = done;
  if (input.value !== current.text) input.value = current.text;
  tryPack.disabled = !current.text.trim() || done || canSeal;
  tryPack.hidden = done || canSeal;
  seal.hidden = !canSeal;
  next.hidden = !done;
  next.textContent = run().at + 1 === total() ? "查看结果" : state.mode === "main" ? "下一关" : "下一题";
  skip.hidden = state.mode !== "review" || done;
  hint.hidden = !current.hint;
  hintToggle.hidden = done && !current.hint;
  hintToggle.textContent = current.hint ? "收起提示" : "看提示";
  hintToggle.setAttribute("aria-expanded",String(current.hint));
  if (current.hint) {
    const example = document.createElement("strong");
    example.lang = "en";
    example.textContent = "Pack " + task.answer + ".";
    hint.replaceChildren("想一想要寄原件还是同类备件，还要寄几件。本单可写 ",example);
  } else hint.textContent = "";
  feedback.textContent = current.message;
  feedback.dataset.kind = current.kind;
  drawBins(current.preview);
  drawCarton(current.preview,motion);
  updateProgress();
  save();
}

function renderFinish(focus) {
  const title = el("finish-title");
  const copy = el("finish-copy");
  const pending = state.pending.length;
  if (state.mode === "main") {
    title.textContent = "24 张工单已封箱";
    copy.textContent = pending ? "还有 " + pending + " 道新情境等你回练。" : "可以用另外 48 张工单接着练习。";
  } else if (state.mode === "all") {
    title.textContent = "48 张回练工单已封箱";
    copy.textContent = pending ? "还有 " + pending + " 道待巩固的工单。" : "这一轮换情境练习已完成。";
  } else {
    title.textContent = pending ? "这一轮错题回练已完成" : "当前没有待回练的题";
    copy.textContent = pending ? "还有 " + pending + " 道工单。独立写对并封箱，就会移出错题区。" : "主练中试装出错或看过提示的工单，会换两个新情境来这里。";
  }
  el("finish-action").textContent = pending ? (state.mode === "review" ? "再练待巩固工单" : "打开错题回练") : state.mode === "all" ? "重做全部回练" : "打开全部回练";
  if (focus) title.focus();
}

function showTask(focus = false) {
  const id = idForMode();
  task = id === undefined ? null : taskFor(id);
  el("work").hidden = !task;
  el("finish").hidden = Boolean(task);
  if (!task) {
    renderFinish(focus);
    updateProgress();
    save();
    return;
  }
  if (draft()?.id !== id) {
    run().draft = {id,text:"",status:"empty",preview:null,hint:false,assisted:false,message:"",kind:""};
  }
  el("title").textContent = task.title;
  el("scene").textContent = task.intro;
  el("note").textContent = task.note;
  const [english,,chinese] = parts[task.part];
  const name = document.createElement("span");
  name.lang = "en";
  name.textContent = english;
  el("part-name").replaceChildren(chinese + " · ",name);
  guide.open = false;
  renderDraft();
  if (focus) el("scene").focus();
}

function advance() {
  run().at += 1;
  run().draft = null;
  showTask(true);
}

for (const button of modeButtons) {
  button.addEventListener("click",() => {
    const mode = button.dataset.mode;
    if (state.mode === mode) return;
    if (mode === "review" && state.review.order[state.review.at] === undefined) startReview();
    state.mode = mode;
    showTask(true);
  });
}

input.addEventListener("input",() => {
  const current = draft();
  if (current.status === "sealed") return;
  current.text = input.value;
  current.status = "empty";
  current.preview = null;
  current.message = "";
  current.kind = "";
  renderDraft();
});

hintToggle.addEventListener("click",() => {
  const current = draft();
  current.hint = !current.hint;
  if (current.hint && current.status !== "sealed") {
    current.assisted = true;
    queueVariants();
  }
  renderDraft();
});

form.addEventListener("submit",event => {
  event.preventDefault();
  const current = draft();
  if (current.status === "ready") {
    seal.focus({preventScroll:true});
    return;
  }
  if (!current.text.trim() || current.status === "sealed") return;
  const pack = interpret(current.text,task);
  const issue = pack.error ?? checkPack(pack,task);
  current.preview = pack.error ? null : pack;
  current.status = pack.error ? "empty" : issue ? "wrong" : "ready";
  if (issue) {
    current.assisted = true;
    queueVariants();
    current.message = issue;
    current.kind = "warn";
  } else {
    current.message = "试装通过。请确认封箱。";
    current.kind = "ok";
  }
  renderDraft(pack.error ? "" : "load");
  if (!issue) seal.focus({preventScroll:true});
});

seal.addEventListener("click",() => {
  const current = draft();
  if (current.status !== "ready") return;
  current.status = "sealed";
  current.message = state.mode !== "main" && current.assisted ? "已封箱。下一轮可独立再练这张工单。" : "已封箱。" + (current.assisted ? " 已安排两道换情境回练。" : "");
  if (state.mode !== "main" && !current.assisted) state.pending = state.pending.filter(id => id !== task.id);
  renderDraft("seal");
  next.focus({preventScroll:true});
});

next.addEventListener("click",() => {
  if (draft()?.status === "sealed") advance();
});
skip.addEventListener("click",() => {
  if (state.mode === "review" && draft()?.status !== "sealed") advance();
});
el("finish-action").addEventListener("click",() => {
  if (state.pending.length) {
    startReview();
    state.mode = "review";
  } else {
    if (state.mode === "all") state.all = {at:0,draft:null};
    state.mode = "all";
  }
  showTask(true);
});

showTask();
