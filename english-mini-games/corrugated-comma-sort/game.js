import {chapters, inspect, mainCount, reviewIds, taskFor, traits} from "./orders.js";

const KEY = "miaosang/corrugated-comma-sort/1";
const el = id => document.getElementById(id);
const modes = [...document.querySelectorAll("[data-mode]")];
const choices = [...document.querySelectorAll("[data-clause]")];
const commas = [...document.querySelectorAll("[data-side]")];
const sentence = el("sentence");
const hint = el("hint");
const hintToggle = el("hint-toggle");
const send = el("send");
const next = el("next");
const skip = el("skip");
const feedback = el("feedback");
const belt = document.querySelector(".belt");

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
  el("storage-note").textContent = "小游戏仍可使用。浏览器暂时无法保存练习进度。";
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (saved && ["main","review","all"].includes(saved.mode) &&
        saved.main && saved.all && saved.review && Array.isArray(saved.pending)) return saved;
  } catch {
    reportStorage();
  }
  return emptyState();
}

const state = load();
const run = () => state[state.mode];
const draft = () => run().draft;
let task;
let dragged = null;

function save() {
  try {
    localStorage.setItem(KEY,JSON.stringify(state));
  } catch {
    reportStorage();
  }
}

function orderForMode() {
  return state.mode === "all" ? reviewIds : state.review.order;
}

function total() {
  return state.mode === "main" ? mainCount : orderForMode().length;
}

function currentId() {
  const at = run().at;
  return state.mode === "main" ? (at < mainCount ? at * 3 : undefined) : orderForMode()[at];
}

function startReview() {
  state.review = {at:0,order:[...state.pending],draft:null};
}

function queueVariants() {
  const ids = state.mode === "main" ? [task.id + 1,task.id + 2] : [task.id];
  for (const id of ids) if (!state.pending.includes(id)) state.pending.push(id);
}

function progress() {
  const bar = el("bar");
  bar.max = Math.max(1,total());
  bar.value = run().at + Number(Boolean(draft()?.done));
  bar.setAttribute("aria-label",state.mode === "review" ? "本轮错题回练进度" : "已完成题数");
  el("chapter").textContent = state.mode === "main" ? (task ? chapters[task.chapter] : "主练") : state.mode === "all" ? "全部回练" : "错题回练";
  el("count").textContent = task ? "第 " + (run().at + 1) + " / " + total() + (state.mode === "main" ? " 关" : " 题") : total() + " 题";
  el("pending").textContent = state.pending.length;
  for (const button of modes) button.setAttribute("aria-pressed",String(button.dataset.mode === state.mode));
}

function pieceElement(piece, untrue = false, sequence = 0, inLane = false) {
  const outer = document.createElement("div");
  outer.className = "piece";
  outer.dataset.piece = piece.index + 1;
  outer.dataset.untrue = String(untrue);
  outer.style.setProperty("--lag",sequence);
  const index = document.createElement("span");
  index.className = "piece-index";
  index.textContent = piece.index + 1;
  const shape = document.createElement("span");
  shape.className = "shape " + piece.color;
  shape.setAttribute("aria-hidden","true");
  const seal = document.createElement("span");
  seal.className = "seal " + piece.stamp;
  shape.append(seal);
  const caption = document.createElement("span");
  caption.className = "piece-caption";
  caption.textContent = untrue ? "描述不符" : traits[piece.color].cn + " · " + traits[piece.stamp].cn;
  if (inLane && untrue) {
    caption.title = traits[piece.color].cn + " · " + traits[piece.stamp].cn;
  }
  outer.append(index,shape,caption);
  return outer;
}

function drawSentence(current) {
  const clause = document.createElement("span");
  if (current.option === null) {
    clause.lang = "zh-CN";
    clause.className = "placeholder-print";
    clause.textContent = "〔在这里放入从句〕";
  } else {
    clause.className = "active-clause";
    clause.textContent = task.options[current.option].clause;
  }
  const left = document.createElement("span");
  const right = document.createElement("span");
  left.className = right.className = "comma-print";
  left.textContent = current.left ? "," : "";
  right.textContent = current.right ? "," : "";
  sentence.replaceChildren("The " + task.noun,left," ",clause,right," go to " + task.destination + ".");
}

function drawBelt(result, animate) {
  delete belt.dataset.moving;
  if (animate) void belt.offsetWidth;
  belt.dataset.moving = String(animate);
  const sent = result?.sent ?? [];
  const waiting = result?.waiting ?? [];
  const untrue = result?.untrue ?? [];
  el("sent-count").textContent = sent.length;
  el("waiting-count").textContent = waiting.length;
  el("belt-status").textContent = draft().done ? "分拣完成" : result ? "试分拣结果" : "等候指令";
  el("stock-title").textContent = result ? "本批来件" : "待分拣";
  el("sent").replaceChildren(...sent.map((index,sequence) => pieceElement(task.pieces[index],untrue.includes(index),sequence,true)));
  el("waiting").replaceChildren(...waiting.map((index,sequence) => pieceElement(task.pieces[index],false,sequence,true)));
}

function update(animate = false) {
  const current = draft();
  for (const [index, button] of choices.entries()) {
    button.setAttribute("aria-pressed",String(index === current.option));
    button.disabled = current.done;
    button.draggable = !current.done;
  }
  for (const button of commas) {
    button.setAttribute("aria-pressed",String(current[button.dataset.side]));
    button.disabled = current.done;
  }
  drawSentence(current);
  drawBelt(current.result,animate);
  send.hidden = current.done;
  send.disabled = current.option === null || current.done;
  next.hidden = !current.done;
  next.textContent = run().at + 1 === total() ? "查看结果" : state.mode === "main" ? "下一关" : "下一题";
  skip.hidden = state.mode !== "review" || current.done;
  hint.hidden = !current.hint;
  hintToggle.hidden = current.done && !current.hint;
  hintToggle.setAttribute("aria-expanded",String(current.hint));
  hintToggle.textContent = current.hint ? "收起提示" : "看提示";
  if (current.hint) {
    const example = document.createElement("strong");
    example.lang = "en";
    example.textContent = task.goal.clause;
    hint.replaceChildren(
      task.scope === "all" ? "工单要送出全组。两侧都夹逗号，补充一条全组都符合的描述。可以选 " : "工单只要指定的一组。两侧逗号都取下，再按指定特征筛选。可以选 ",
      example, "。"
    );
  } else hint.textContent = "";
  feedback.textContent = current.message;
  feedback.dataset.kind = current.kind;
  progress();
  save();
}

function renderFinish(focus) {
  const title = el("finish-title");
  const copy = el("finish-copy");
  const pending = state.pending.length;
  if (state.mode === "main") {
    title.textContent = "24 批纸板件已分拣";
    copy.textContent = pending ? "还有 " + pending + " 道新情境等你回练。" : "可以用另外 48 张寄送单接着练习。";
  } else if (state.mode === "all") {
    title.textContent = "48 批回练件已分拣";
    copy.textContent = pending ? "还有 " + pending + " 道题可到错题区复练。" : "这一轮换情境练习已完成。";
  } else {
    title.textContent = pending ? "这一轮错题回练已完成" : "当前没有待回练的题";
    copy.textContent = pending ? "独立分拣正确后，这道题会移出错题区。" : "答错或看过提示的工单会换两个新情境来这里。";
  }
  el("finish-action").textContent = pending ? (state.mode === "review" ? "再练待巩固题" : "打开错题回练") : state.mode === "all" ? "重做全部回练" : "打开全部回练";
  if (focus) title.focus();
}

function showTask(focus = false) {
  dragged = null;
  sentence.classList.remove("drag-over");
  const id = currentId();
  task = id === undefined ? null : taskFor(id);
  el("work").hidden = !task;
  el("finish").hidden = Boolean(task);
  if (!task) {
    renderFinish(focus);
    progress();
    save();
    return;
  }
  if (draft()?.id !== id) {
    run().draft = {id,option:null,left:false,right:false,result:null,hint:false,assisted:false,done:false,message:"",kind:""};
  }
  el("order-title").textContent = task.title;
  el("prompt").textContent = task.note;
  el("stock-count").textContent = "本批 " + task.pieces.length + " 件";
  el("stock-items").replaceChildren(...task.pieces.map(piece => pieceElement(piece)));
  for (const [index, button] of choices.entries()) button.textContent = task.options[index].clause;
  el("guide").open = false;
  update();
  if (focus) el("prompt").focus();
}

function advance() {
  run().at += 1;
  run().draft = null;
  showTask(true);
}

function changed() {
  const current = draft();
  current.result = null;
  current.message = "";
  current.kind = "";
  update();
}

function choose(index) {
  const current = draft();
  if (!task || !current || current.done || current.option === index) return;
  current.option = index;
  changed();
}

for (const [index, button] of choices.entries()) {
  button.addEventListener("click",() => choose(index));
  button.addEventListener("dragstart",event => {
    if (draft()?.done) return;
    dragged = index;
    event.dataTransfer.effectAllowed = "move";
    event.dataTransfer.setData("text/plain",button.textContent);
  });
  button.addEventListener("dragend",() => {
    dragged = null;
    sentence.classList.remove("drag-over");
  });
}
sentence.addEventListener("dragover",event => {
  if (dragged === null) return;
  event.preventDefault();
  sentence.classList.add("drag-over");
});
sentence.addEventListener("dragleave",event => {
  if (!sentence.contains(event.relatedTarget)) sentence.classList.remove("drag-over");
});
sentence.addEventListener("drop",event => {
  if (dragged === null) return;
  event.preventDefault();
  choose(dragged);
  dragged = null;
  sentence.classList.remove("drag-over");
});

for (const button of commas) {
  button.addEventListener("click",() => {
    const current = draft();
    if (current.done) return;
    const side = button.dataset.side;
    current[side] = !current[side];
    changed();
  });
}

for (const button of modes) {
  button.addEventListener("click",() => {
    const mode = button.dataset.mode;
    if (mode === state.mode) return;
    if (mode === "review" && state.review.order[state.review.at] === undefined) startReview();
    state.mode = mode;
    showTask(true);
  });
}

hintToggle.addEventListener("click",() => {
  const current = draft();
  current.hint = !current.hint;
  if (current.hint && !current.done) {
    current.assisted = true;
    queueVariants();
  }
  update();
});

send.addEventListener("click",() => {
  const current = draft();
  if (current.option === null || current.done) return;
  const choice = task.options[current.option];
  const result = inspect(task,choice,current.left,current.right);
  current.result = result.sent ? result : null;
  if (result.error) {
    current.assisted = true;
    queueVariants();
    current.message = result.error;
    current.kind = "warn";
  } else {
    current.done = true;
    current.kind = "ok";
    if (!current.assisted && state.mode !== "main") state.pending = state.pending.filter(id => id !== task.id);
    current.message = task.scope === "all"
      ? "一对逗号把共同特征写成了补充说明，全组 " + result.sent.length + " 件都已发出。"
      : "从句限定了发出哪一类。已发出 " + result.sent.length + " 件，另有 " + result.waiting.length + " 件留站。";
    if (current.assisted) current.message += state.mode === "main" ? " 已安排两道换情境回练。" : " 稍后可独立再练。";
  }
  update(Boolean(result.sent));
  if (current.done) next.focus({preventScroll:true});
  if (result.sent && window.matchMedia("(max-width: 770px)").matches) {
    belt.scrollIntoView({block:"nearest"});
  }
});
next.addEventListener("click",() => {
  if (draft()?.done) advance();
});
skip.addEventListener("click",() => {
  if (state.mode === "review" && !draft()?.done) advance();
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
