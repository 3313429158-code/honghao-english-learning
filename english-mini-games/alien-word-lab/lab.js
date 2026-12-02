"use strict";

const $ = id => document.getElementById(id);
const input = $("command");
const saveKey = "alien-word-lab:v1";
const missions = stations.flatMap((station,i) => station.tasks.map((task,n) => ({
  id:i+"-"+n, station:i, n, end:task.end, pair:task.pair
})));
const byId = new Map(missions.map(mission => [mission.id,mission]));
const defaults = {v:1, station:0, n:0, mode:"main", passed:{}, independent:{}, queue:{}, drafts:{}, review:{at:0,items:[]}, cycles:{}};
const state = restore();
const reducedMotion = matchMedia("(prefers-reduced-motion:reduce)");
let mission;
let apparatus;
let draft;
let movement = null;
let flipped = false;

function restore() {
  try {
    const value = JSON.parse(localStorage.getItem(saveKey));
    if (value?.v === defaults.v && stations[value.station]?.tasks[value.n]) {
      return {...structuredClone(defaults), ...value};
    }
  } catch {}
  return structuredClone(defaults);
}

function save() {
  try {
    localStorage.setItem(saveKey,JSON.stringify(state));
  } catch {
    $("progress").title = "当前浏览器没有开启本地保存。";
  }
}

function node(tag, css, text = "") {
  const el = document.createElement(tag);
  if (css) el.className = css;
  if (text) el.textContent = text;
  return el;
}

function button(css,text) {
  const el = node("button",css,text);
  el.type = "button";
  return el;
}

function actionLabel(el,text,sign) {
  const icon = node("span","",sign);
  icon.setAttribute("aria-hidden","true");
  el.replaceChildren(text,icon);
}

function report(text,tone="") {
  $("result").textContent = text;
  $("result").dataset.tone = tone;
}

function currentReview() {
  return state.review.items[state.review.at];
}

function pending() {
  return missions.filter(item => state.queue[item.id]);
}

function countStation(index) {
  return stations[index].tasks.filter((_,n) => state.passed[index+"-"+n]).length;
}

function showProgress() {
  const count = stations.filter((station,i) => countStation(i) === station.tasks.length).length;
  $("progress").textContent = "完成 "+count+"/"+stations.length+" 舱";
  $("review-count").textContent = pending().length;
}

function stopMovement() {
  if (!movement) return;
  cancelAnimationFrame(movement.handle);
  movement = null;
}

function render({focus=false}={}) {
  stopMovement();
  let review = state.mode === "review" ? currentReview() : null;
  if (!review || !byId.has(review.id)) {
    review = null;
    state.mode = "main";
  }
  mission = byId.get(review?.id ?? state.station+"-"+state.n);
  apparatus = stations[mission.station];
  const key = review ? "review:"+mission.id : mission.id;
  draft = state.drafts[key] ??= {level:.5, input:"", hint:false, showHint:false, wrong:false, verdict:"", command:""};
  const alt = review?.alt ?? 0;
  const [title,clue] = mission.pair[alt];
  flipped = Boolean(apparatus.perspective && (mission.n+alt)%2);
  $("control-guide").textContent = apparatus.words.some(word => word.en.includes(" "))
    ? "写出英文动作词或短语。词组中间留空格。"
    : "写一个英文动词原形，按下执行。";
  $("station-name").textContent = apparatus.name + (review ? " · 回练" : "");
  $("mission-index").textContent = review
    ? (state.review.at+1)+" / "+state.review.items.length
    : (mission.n+1)+" / "+apparatus.tasks.length;
  $("mission-title").textContent = title;
  $("clue").textContent = clue;
  $("machine-name").textContent = apparatus.subject;
  const [left,right] = apparatus.captions;
  $("cue-left").textContent = flipped ? right : left;
  $("cue-right").textContent = flipped ? left : right;
  input.value = draft.input;
  updateHint();
  showResult();
  showProgress();
  save();

  if (focus) {
    $("mission-title").tabIndex = -1;
    $("mission-title").focus({preventScroll:true});
    window.scrollTo({top:0,behavior:"instant"});
  }
}

function updateHint() {
  $("hint").textContent = draft.showHint ? "收起提示" : "词义提示";
  $("hint").setAttribute("aria-expanded",String(draft.showHint));
  const notes = $("hint-text");
  notes.hidden = !draft.showHint;
  notes.replaceChildren(...apparatus.words.map(word=>{
    const paragraph = node("p");
    const en = node("strong","",word.en);
    en.lang = "en";
    paragraph.append(en," · "+word.gloss);
    return paragraph;
  }));
}

function showResult() {
  const passed = draft.verdict === "correct";
  input.readOnly = passed;
  input.setAttribute("aria-invalid",String(draft.verdict === "opposite" || draft.verdict === "unknown"));
  $("hint").disabled = passed;
  $("run").disabled = false;
  $("run").hidden = passed;
  $("next").hidden = !passed;
  actionLabel($("run"),"执行","↗");
  $("machine-state").textContent = apparatus.ends[draft.level] ?? apparatus.neutral;
  drawMachine(apparatus.id,draft.level,0,flipped);

  if (passed) {
    const fromReview = state.mode === "review";
    const last = fromReview ? state.review.at === state.review.items.length-1 : mission.n === apparatus.tasks.length-1;
    actionLabel($("next"),last ? (fromReview ? "查看回练结果" : "返回实验舱") : "下一单","→");
    const word = apparatus.words[mission.end];
    const note = state.queue[mission.id] ? " 这道题已加入回练。" : " 任务完成。";
    report(word.en+" · "+word.gloss+"。"+note,"good");
  } else if (draft.verdict === "opposite") {
    const word = apparatus.words[draft.level];
    report(word.en+" 的效果是「"+word.cn+"」。和任务目标再比一比，换一个单词试试。","wrong");
  } else if (draft.verdict === "unknown") {
    report("这条指令没有执行。检查拼写，或换一个适合这台设备的动作词或词组。","wrong");
  } else {
    report("设备会按你输入的单词行动。");
  }
}

function remember(target) {
  if (target !== mission.end) {
    draft.wrong = true;
    draft.verdict = "opposite";
    return;
  }
  draft.verdict = "correct";
  const independent = !draft.wrong && !draft.hint;
  if (state.mode === "main") {
    state.passed[mission.id] = true;
    if (!independent) state.queue[mission.id] = true;
  }
  if (independent) {
    state.independent[mission.id] = true;
    delete state.queue[mission.id];
  }
}

function execute(from,end) {
  if (reducedMotion.matches || from === end) {
    showResult();
    showProgress();
    return;
  }
  const run = {start:performance.now(), handle:0};
  movement = run;
  input.readOnly = true;
  $("hint").disabled = true;
  $("run").disabled = true;
  actionLabel($("run"),"执行中","↗");
  $("machine-state").textContent = "正在执行 "+draft.command;
  report("看设备往哪个方向变化。");
  function frame(now) {
    if (movement !== run) return;
    const time = Math.max(0,Math.min(1,(now-run.start)/520));
    const eased = time*time*(3-2*time);
    drawMachine(apparatus.id,from+(end-from)*eased,Math.sign(end-from),flipped);
    if (time >= 1) {
      movement = null;
      showResult();
      showProgress();
    } else {
      run.handle = requestAnimationFrame(frame);
    }
  }
  run.handle = requestAnimationFrame(frame);
}

$("command-form").addEventListener("submit",event=>{
  event.preventDefault();
  if (movement || draft.verdict === "correct") return;
  const word = parseCommand(input.value);
  if (!word) {
    report("先输入英文动作词或词组，再执行。","wrong");
    input.focus();
    return;
  }
  const end = apparatus.words.findIndex(item=>item.en === word);
  draft.input = input.value;
  if (end < 0) {
    draft.wrong = true;
    draft.verdict = "unknown";
    save();
    showResult();
    return;
  }
  const old = draft.level;
  draft.command = word;
  draft.level = end;
  input.blur();
  remember(end);
  save();
  execute(old,end);
});

input.addEventListener("input",()=>{
  draft.input = input.value;
  if (draft.verdict === "unknown") {
    draft.verdict = "";
    input.setAttribute("aria-invalid","false");
    report("设备会按你输入的单词行动。");
  }
  save();
});

$("hint").addEventListener("click",()=>{
  draft.showHint = !draft.showHint;
  if (draft.showHint && draft.verdict !== "correct") draft.hint = true;
  updateHint();
  save();
});

function openCatalog(kind) {
  if (movement) {
    stopMovement();
    showResult();
    showProgress();
  }
  const dialog = $("catalog");
  const list = $("catalog-content");
  list.replaceChildren();
  if (kind === "stations") {
    $("catalog-title").textContent = "实验舱";
    $("catalog-note").textContent = "任意选一舱。每舱练两条相反的指令。";
    stations.forEach((station,i)=>{
      const entry = button("station-row");
      const desc = node("span");
      desc.append(node("strong","",station.name),node("small","",station.subject));
      entry.append(desc,node("b","",countStation(i)+" / "+station.tasks.length));
      entry.addEventListener("click",()=>{
        dialog.close();
        chooseStation(i);
      });
      list.append(entry);
    });
  } else if (kind === "words") {
    // The record shows spellings and meanings, just like the hint for this task.
    if (draft.verdict !== "correct") {
      draft.hint = true;
      save();
    }
    $("catalog-title").textContent = "单词记录";
    $("catalog-note").textContent = "每个词有两道任务。首次尝试就输对且没看提示，才算独立通过。";
    stations.forEach((station,i)=>station.words.forEach((word,end)=>{
      const rows = missions.filter(item => item.station === i && item.end === end);
      const done = rows.filter(item => state.independent[item.id]).length;
      const review = rows.filter(item => state.queue[item.id]).length;
      const entry = node("div","word-row");
      const desc = node("span");
      const en = node("strong","",word.en);
      en.lang = "en";
      desc.append(en,node("small","",word.cn));
      const summary = "独立 "+done+"/"+rows.length + (review ? " · 待回练 "+review : "");
      entry.append(desc,node("b","",summary));
      list.append(entry);
    }));
  } else {
    const current = currentReview();
    const listOfMissions = pending();
    const last = state.review.at === state.review.items.length-1;
    const finished = current && last && state.drafts["review:"+current.id]?.verdict === "correct";
    const resume = current && !finished;
    $("catalog-title").textContent = finished ? "本轮回练完成" : "单词回练";
    $("catalog-note").textContent = finished
      ? "完成 "+state.review.items.length+" 单，还有 "+listOfMissions.length+" 单待回练。"
      : resume || listOfMissions.length ? "待回练 "+listOfMissions.length+" 单。下一次用新情境测同一个词。"
      : "这里还没有待回练的单词。输错或看过提示的题会进回练。";
    if (resume || listOfMissions.length) {
      const begin = button("primary",resume ? "继续本轮回练" : "开始回练");
      begin.addEventListener("click",()=>{
        dialog.close();
        if (!resume) {
          state.review = {at:0,items:listOfMissions.map(item=>{
            const count = (state.cycles[item.id] ?? 0)+1;
            state.cycles[item.id] = count;
            delete state.drafts["review:"+item.id];
            return {id:item.id,alt:count%item.pair.length};
          })};
        }
        state.mode = "review";
        render({focus:true});
      });
      list.append(begin);
    }
    if (finished) {
      const go = button("ghost","返回实验舱");
      go.addEventListener("click",()=>openCatalog("stations"));
      list.append(go);
    }
  }
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

function chooseStation(i) {
  if (state.mode === "main" && state.station === i && draft.verdict !== "correct") return;
  const first = stations[i].tasks.findIndex((_,n)=>!state.passed[i+"-"+n]);
  state.mode = "main";
  state.station = i;
  state.n = Math.max(0,first);
  if (first < 0) stations[i].tasks.forEach((_,n)=>{ delete state.drafts[i+"-"+n]; });
  render({focus:true});
}

$("open-stations").addEventListener("click",()=>openCatalog("stations"));
$("open-words").addEventListener("click",()=>openCatalog("words"));
$("open-review").addEventListener("click",()=>openCatalog("review"));
$("close").addEventListener("click",()=>$("catalog").close());
$("next").addEventListener("click",()=>{
  if (draft.verdict !== "correct" || movement) return;
  if (state.mode === "review") {
    if (state.review.at === state.review.items.length-1) {
      openCatalog("review");
      return;
    }
    delete state.drafts["review:"+mission.id];
    state.review.at++;
  } else {
    if (state.n === apparatus.tasks.length-1) {
      openCatalog("stations");
      return;
    }
    state.n++;
  }
  render({focus:true});
});
render();
