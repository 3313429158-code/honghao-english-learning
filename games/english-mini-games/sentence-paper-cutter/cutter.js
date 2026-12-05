"use strict";

const $ = id => document.getElementById(id);
const storage = "sentence-paper-cutter:v1";
const jobs = rolls.flatMap((roll,i) => roll.tasks.map((pair,n) => ({id:i+"-"+n, roll:i, n, pair})));
const byId = new Map(jobs.map(job => [job.id,job]));
const defaults = {v:1, roll:0, n:0, mode:"main", done:{}, queue:{}, drafts:{}, review:{at:0,items:[]}, attempts:{}};
const state = restore();
let job;
let draft;
let tape;
let letters = [];
let seams = new Map();

function restore() {
  try {
    const saved = JSON.parse(localStorage.getItem(storage));
    if (saved?.v === defaults.v && rolls[saved.roll]?.tasks[saved.n]) return {...structuredClone(defaults), ...saved};
  } catch {}
  return structuredClone(defaults);
}

function save() {
  try {
    localStorage.setItem(storage,JSON.stringify(state));
  } catch {
    $("progress").title = "当前浏览器无法保存进度。";
  }
}

function el(tag,kind,text="") {
  const node = document.createElement(tag);
  if (kind) node.className = kind;
  if (text) node.textContent = text;
  return node;
}

function button(kind,text) {
  const node = el("button",kind,text);
  node.type = "button";
  return node;
}

let handledTap;

document.addEventListener("pointerdown",event=>{
  if (event.pointerType === "mouse") handledTap = null;
},true);

document.addEventListener("click",event=>{
  if (!handledTap || !event.detail) return;
  const samePointer = event.pointerType === "touch" && event.pointerId === handledTap.id;
  const legacyClick = !event.pointerType && performance.now()-handledTap.time < 650
    && Math.hypot(event.clientX-handledTap.x,event.clientY-handledTap.y) < 12;
  if (!samePointer && !legacyClick) return;
  // The browser may retarget its synthetic click after a button hides itself.
  handledTap = null;
  event.preventDefault();
  event.stopImmediatePropagation();
},true);

function press(control, action) {
  let touch;
  control.addEventListener("pointerdown",event=>{
    if (event.pointerType === "touch" && event.isPrimary && !control.disabled) {
      touch = {id:event.pointerId,x:event.clientX,y:event.clientY};
    }
  });
  control.addEventListener("pointercancel",()=>{ touch = null; });
  control.addEventListener("pointerup",event=>{
    if (touch?.id !== event.pointerId) return;
    const start = touch;
    touch = null;
    if (control.disabled || Math.hypot(event.clientX-start.x,event.clientY-start.y)>11) return;
    handledTap = {id:event.pointerId,time:performance.now(),x:event.clientX,y:event.clientY};
    action();
  });
  control.addEventListener("click",()=>{ if (!control.disabled) action(); });
}

function actionLabel(node,text,icon) {
  const sign = el("span","",icon);
  sign.setAttribute("aria-hidden","true");
  node.replaceChildren(sign," "+text);
}

function pending() {
  return jobs.filter(item => state.queue[item.id]);
}

function complete(roll) {
  return rolls[roll].tasks.filter((_,n) => state.done[roll+"-"+n]).length;
}

function updateProgress() {
  const count = rolls.filter((roll,i) => complete(i) === roll.tasks.length).length;
  $("progress").textContent = "完成 "+count+"/"+rolls.length+" 卷";
  $("review-count").textContent = pending().length;
}

function getReview() {
  return state.review.items[state.review.at];
}

function buildStrip() {
  const row = el("div","letters");
  row.setAttribute("aria-hidden","true");
  letters = Array.from(tape.joined,char=>el("span","letter",char));
  row.replaceChildren(...letters);
  const cutRow = el("div","seams");
  cutRow.style.setProperty("--letters",tape.joined.length);
  seams = new Map(tape.gaps.map(position=>{
    const key = button("gap","⌄");
    key.style.setProperty("--position",position);
    key.dataset.position = position;
    press(key,()=>cutAt(position));
    key.addEventListener("keydown",event=>{
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      move(event.key === "ArrowLeft" ? -1 : 1,true);
    });
    return [position,key];
  }));
  cutRow.replaceChildren(...seams.values());
  $("tape").replaceChildren(row,cutRow);
  $("tape-scroll").scrollLeft = 0;
}

function render({focus=false}={}) {
  let review = state.mode === "review" ? getReview() : null;
  if (!review || !byId.has(review.id)) {
    state.mode = "main";
    review = null;
  }
  job = byId.get(review?.id ?? state.roll+"-"+state.n);
  const [sentence,meaning] = job.pair[review?.alt ?? 0];
  tape = makeTape(sentence);
  const key = review ? "review:"+job.id : job.id;
  draft = state.drafts[key] ??= {cuts:[],active:tape.gaps[0],history:[],hint:false,chinese:false,wrong:false,verdict:"",spot:null};
  const roll = rolls[job.roll];
  $("roll-name").textContent = roll.name + (review ? " · 回练" : "");
  $("roll-position").textContent = review
    ? (state.review.at+1) + " / " + state.review.items.length
    : (job.n+1) + " / " + roll.tasks.length;
  $("meaning").textContent = meaning;
  buildStrip();
  updateHint();
  show();
  centerKnife();
  updateProgress();
  save();
  if (focus) {
    $("roll-name").tabIndex = -1;
    $("roll-name").focus({preventScroll:true});
    window.scrollTo({top:0,behavior:"instant"});
  }
}

function updateHint() {
  $("translation").setAttribute("aria-expanded",String(draft.chinese));
  $("translation").textContent = draft.chinese ? "收起中文" : "看中文";
  $("meaning").hidden = !draft.chinese;
}

function mismatches() {
  const intended = new Set(tape.cuts);
  const selected = new Set(draft.cuts);
  return {
    missing:tape.cuts.filter(position => !selected.has(position)),
    extra:draft.cuts.filter(position => !intended.has(position))
  };
}

function feedback(message,tone="") {
  $("feedback").textContent = message;
  $("feedback").dataset.tone = tone;
}

function orients() {
  const locked = draft.verdict === "correct";
  const cut = new Set(draft.cuts);
  for (const [position,key] of seams) {
    const isCut = cut.has(position);
    key.textContent = isCut ? "✂" : "⌄";
    key.setAttribute("aria-pressed",String(isCut));
    key.setAttribute("aria-current",String(position === draft.active));
    key.setAttribute("aria-label",(isCut?"粘回 ":"剪开 ")+tape.joined[position-1]+" 和 "+tape.joined[position]+" 之间");
    key.classList.toggle("is-spot",position === draft.spot);
    key.tabIndex = position === draft.active ? 0 : -1;
    key.disabled = locked;
  }
  letters.forEach((letter,i)=>{
    letter.classList.toggle("cut-start",cut.has(i));
    letter.classList.toggle("cut-end",cut.has(i+1));
  });
  const current = tape.gaps.indexOf(draft.active);
  $("left").disabled = current === 0 || locked;
  $("right").disabled = current === tape.gaps.length-1 || locked;
  $("seam").replaceChildren(tape.joined[draft.active-1],el("span","","·"),tape.joined[draft.active]);
  $("snip").disabled = locked;
  actionLabel($("snip"),cut.has(draft.active) ? "粘回" : "剪开",cut.has(draft.active) ? "↶" : "✂");
  $("undo").disabled = !draft.history.length || locked;
}

function show() {
  orients();
  const done = draft.verdict === "correct";
  const result = $("pieces");
  result.dataset.finished = String(done);
  result.replaceChildren(...splitTape(tape.joined,draft.cuts).map(word=>el("span","piece",word)));
  $("cut-status").textContent = "已剪 "+draft.cuts.length+" 处";
  $("check").hidden = done;
  $("next").hidden = !done;
  $("show-spot").hidden = draft.verdict !== "wrong" || draft.spot !== null;
  if (done) {
    const isReview = state.mode === "review";
    const isLast = isReview ? state.review.at === state.review.items.length-1 : job.n === rolls[job.roll].tasks.length-1;
    actionLabel($("next"),isLast ? (isReview ? "查看回练结果" : "返回纸卷目录") : "下一条","→");
    feedback("词块接起来读通了。"+(state.queue[job.id] ? " 这类句子已放进回练。" : " 可以继续下一条。"),"good");
  } else if (draft.verdict === "wrong") {
    const {missing,extra} = mismatches();
    const counts = [missing.length ? "少剪 "+missing.length+" 处" : "",extra.length ? "多剪 "+extra.length+" 处" : ""].filter(Boolean);
    feedback(counts.join("，")+"。"+(draft.spot ? "先看看标亮的刀口。" : rolls[job.roll].focus),"wrong");
  } else {
    feedback("剪完以后，读一遍分出来的词块。");
  }
}

function centerKnife() {
  const position = seams.get(draft.active);
  if (!position) return;
  const scroll = $("tape-scroll");
  const gapBox = position.getBoundingClientRect();
  const tapeBox = scroll.getBoundingClientRect();
  scroll.scrollLeft += gapBox.left + gapBox.width/2 - tapeBox.left - tapeBox.width/2;
}

function move(direction,focus=false) {
  if (draft.verdict === "correct") return;
  const current = tape.gaps.indexOf(draft.active);
  const step = Math.max(0,Math.min(tape.gaps.length-1,current+direction));
  draft.active = tape.gaps[step];
  orients();
  centerKnife();
  if (focus) seams.get(draft.active).focus({preventScroll:true});
  save();
}

function cutAt(position) {
  if (draft.verdict === "correct" || !seams.has(position)) return;
  draft.history.push({cuts:draft.cuts,active:draft.active});
  const cuts = new Set(draft.cuts);
  if (cuts.has(position)) cuts.delete(position);
  else cuts.add(position);
  draft.cuts = [...cuts].sort((a,b)=>a-b);
  draft.active = position;
  draft.verdict = "";
  draft.spot = null;
  show();
  save();
}

function check() {
  if (draft.verdict === "correct") return;
  if (!draft.cuts.length) {
    feedback("先剪开一个你确定的词与词之间的空位。","wrong");
    return;
  }
  const {missing,extra} = mismatches();
  if (missing.length || extra.length) {
    draft.wrong = true;
    draft.verdict = "wrong";
  } else {
    draft.verdict = "correct";
    const independent = !draft.hint && !draft.wrong;
    if (state.mode === "main") {
      state.done[job.id] = true;
      if (!independent) state.queue[job.id] = true;
      else delete state.queue[job.id];
    } else if (independent) {
      delete state.queue[job.id];
    }
  }
  show();
  updateProgress();
  save();
  if (draft.verdict === "correct") $("next").focus({preventScroll:true});
}

function openCatalog(review=false) {
  const dialog = $("catalog");
  const list = $("catalog-content");
  list.replaceChildren();
  if (!review) {
    $("catalog-title").textContent = "纸卷目录";
    $("catalog-note").textContent = "每卷 8 条纸带。可以从任意一卷开剪。";
    rolls.forEach((roll,i)=>{
      const row = button("roll-row");
      const desc = el("span");
      desc.append(el("strong","",roll.name),el("small","",roll.focus));
      row.append(desc,el("b","",complete(i)+" / "+roll.tasks.length));
      row.addEventListener("click",()=>{
        dialog.close();
        chooseRoll(i);
      });
      list.append(row);
    });
  } else {
    const current = getReview();
    const needsPractice = pending();
    const last = state.review.at === state.review.items.length-1;
    const finished = current && last && state.drafts["review:"+current.id]?.verdict === "correct";
    const resume = current && !finished;
    $("catalog-title").textContent = finished ? "本轮回练完成" : "纸带回练";
    $("catalog-note").textContent = finished
      ? "剪好 "+state.review.items.length+" 条，还剩 "+needsPractice.length+" 条待回练。"
      : resume || needsPractice.length ? "待回练 "+needsPractice.length+" 条。会换一条新句子练同类边界。"
      : "这里还没有待回练的纸带。剪错或看过提示的题会到这里。";
    if (resume || needsPractice.length) {
      const start = button("primary",resume ? "继续本轮回练" : "开始回练");
      start.addEventListener("click",()=>{
        dialog.close();
        if (!resume) state.review = {at:0,items:needsPractice.map(item=>{
          const count = (state.attempts[item.id] ?? 0)+1;
          state.attempts[item.id] = count;
          delete state.drafts["review:"+item.id];
          return {id:item.id,alt:count%item.pair.length};
        })};
        state.mode = "review";
        render({focus:true});
      });
      list.append(start);
    }
    if (finished) {
      const back = button("quiet","返回纸卷目录");
      back.addEventListener("click",()=>openCatalog());
      list.append(back);
    }
  }
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

function chooseRoll(i) {
  if (state.mode === "main" && state.roll === i && draft.verdict !== "correct") return;
  const first = rolls[i].tasks.findIndex((_,n)=>!state.done[i+"-"+n]);
  state.mode = "main";
  state.roll = i;
  state.n = Math.max(0,first);
  if (first < 0) rolls[i].tasks.forEach((_,n)=>{ delete state.drafts[i+"-"+n]; });
  render({focus:true});
}

$("translation").addEventListener("click",()=>{
  draft.chinese = !draft.chinese;
  if (draft.chinese && draft.verdict !== "correct") draft.hint = true;
  updateHint();
  save();
});
$("show-spot").addEventListener("click",()=>{
  const {missing,extra} = mismatches();
  const at = Math.min(...missing,...extra);
  if (!seams.has(at)) return;
  draft.active = at;
  draft.spot = at;
  draft.hint = true;
  show();
  centerKnife();
  seams.get(at).focus({preventScroll:false});
  save();
});
press($("left"),()=>move(-1));
press($("right"),()=>move(1));
press($("snip"),()=>cutAt(draft.active));
press($("undo"),()=>{
  const previous = draft.history.pop();
  if (!previous) return;
  draft.cuts = previous.cuts;
  draft.active = previous.active;
  draft.verdict = "";
  draft.spot = null;
  show();
  centerKnife();
  save();
});
press($("check"),check);
$("open-rolls").addEventListener("click",()=>openCatalog());
$("open-review").addEventListener("click",()=>openCatalog(true));
$("close").addEventListener("click",()=>$("catalog").close());
$("next").addEventListener("click",()=>{
  if (draft.verdict !== "correct") return;
  if (state.mode === "review") {
    if (state.review.at === state.review.items.length-1) {
      openCatalog(true);
      return;
    }
    delete state.drafts["review:"+job.id];
    state.review.at++;
  } else {
    if (state.n === rolls[state.roll].tasks.length-1) {
      openCatalog();
      return;
    }
    state.n++;
  }
  render({focus:true});
});
render();
