"use strict";

const $ = id => document.getElementById(id);
const scene = $("scene");
const canvas = $("rails");
const ink = canvas.getContext("2d");
const seed = $("seed");
const motion = matchMedia("(prefers-reduced-motion:reduce)");
const storage = "garden-word-switch:v1";
const jobs = rooms.flatMap((room,i)=>room.pairs.map((pair,n)=>({id:i+"-"+n,room:i,n,pair})));
const byId = new Map(jobs.map(job=>[job.id,job]));
const defaults = {v:1,room:0,n:0,mode:"main",done:{},queue:{},drafts:{},review:{at:0,items:[]},cycles:{}};
const state = restore();
const slotOrder = [1,0,2,2,1,0,0,2];
let job,task,draft,lanes;
let baskets = [];
let geometry;
let flight = null;

function restore() {
  try {
    const saved = JSON.parse(localStorage.getItem(storage));
    if (saved?.v === defaults.v && rooms[saved.room]?.pairs[saved.n]) return {...structuredClone(defaults),...saved};
  } catch {}
  return structuredClone(defaults);
}

function save() {
  try {
    localStorage.setItem(storage,JSON.stringify(state));
  } catch {
    $("progress").title = "当前浏览器没有开启进度保存。";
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

function labelAction(node,text,symbol) {
  const icon = el("span","",symbol);
  icon.setAttribute("aria-hidden","true");
  node.replaceChildren(text,icon);
}

function pending() {
  return jobs.filter(item=>state.queue[item.id]);
}

function roomDone(index) {
  return rooms[index].pairs.filter((_,n)=>state.done[index+"-"+n]).length;
}

function syncProgress() {
  const done = rooms.filter((room,i)=>roomDone(i) === room.pairs.length).length;
  $("progress").textContent = "完成 "+done+"/"+rooms.length+" 间";
  $("review-count").textContent = pending().length;
}

function reviewJob() {
  return state.review.items[state.review.at];
}

function feedback(text,tone="") {
  $("feedback").textContent = text;
  $("feedback").dataset.tone = tone;
}

function orderLanes(available,target,alt) {
  const position = slotOrder[(job.n+job.room+2*alt)%slotOrder.length];
  const other = available.filter(key=>key!==target);
  if ((job.n+alt)%2) other.reverse();
  other.splice(position,0,target);
  return other;
}

function render({focus=false}={}) {
  stopFlight();
  let review = state.mode === "review" ? reviewJob() : null;
  if (!review || !byId.has(review.id)) {
    state.mode = "main";
    review = null;
  }
  job = byId.get(review?.id ?? state.room+"-"+state.n);
  const alt = review?.alt ?? 0;
  const room = rooms[job.room];
  task = job.pair[alt];
  const [before,word,after,target,explanation] = task;
  const key = review ? "review:"+job.id : job.id;
  draft = state.drafts[key] ??= {picked:null,status:"",wrong:false,hint:false,hintOpen:false};
  lanes = orderLanes(room.lanes,target,alt);
  $("room").textContent = room.name + (review ? " · 回练" : "");
  $("position").textContent = review
    ? (state.review.at+1)+" / "+state.review.items.length
    : (job.n+1)+" / "+room.pairs.length;
  $("sentence").replaceChildren(before,el("mark","",word),after);
  $("hint-text").textContent = explanation;
  seed.textContent = word;

  baskets = lanes.map((category,index)=>{
    const item = button("basket");
    item.dataset.category = category;
    const [cn,en] = labels[category];
    const second = el("small","",en);
    second.lang = "en";
    item.append(el("b","",cn),second);
    item.addEventListener("click",()=>pick(index));
    return item;
  });
  $("baskets").replaceChildren(...baskets);
  showHint();
  showView();
  syncProgress();
  measure();
  save();
  if (focus) {
    $("sentence").tabIndex = -1;
    $("sentence").focus({preventScroll:true});
    window.scrollTo({top:0,behavior:"instant"});
  }
}

function showHint() {
  $("show-hint").setAttribute("aria-expanded",String(draft.hintOpen));
  $("show-hint").textContent = draft.hintOpen ? "收起提示" : "看提示";
  $("hint-text").hidden = !draft.hintOpen;
}

function showView() {
  const settled = Boolean(draft.status);
  const locked = settled || flight?.phase === "branch";
  for (const [i,item] of baskets.entries()) {
    item.setAttribute("aria-pressed",String(draft.picked===i));
    item.dataset.verdict = draft.picked===i ? draft.status : "";
    // Keep focus on the chosen basket while the seed rolls away.
    item.setAttribute("aria-disabled",String(locked));
  }
  seed.hidden = settled;
  $("retry").hidden = draft.status !== "wrong";
  $("next").hidden = draft.status !== "correct";
  if (draft.status === "correct") {
    const review = state.mode === "review";
    const last = review ? state.review.at === state.review.items.length-1 : job.n === rooms[job.room].pairs.length-1;
    labelAction($("next"),last ? (review ? "看回练结果" : "返回花房目录") : "下一张","→");
    feedback("进了正确的篮子。"+task[4]+(state.queue[job.id] ? " 这类词签已加入回练。" : ""),"good");
  } else if (draft.status === "wrong") {
    const selected = labels[lanes[draft.picked]][0];
    feedback("词签进了「"+selected+"」篮。"+task[4]+" 可以收回重拨。","wrong");
  } else if (flight?.phase === "branch") {
    feedback("岔口已锁定，词签正在滑向「"+labels[lanes[flight.lane]][0]+"」篮。");
  } else if (flight) {
    feedback("词签还在来路上，可以换篮子。");
  } else {
    feedback("读句子，想想标出的词该进哪只篮子。");
  }
}

function measure() {
  if (!baskets.length) return;
  const parent = scene.getBoundingClientRect();
  const w = scene.clientWidth;
  const h = scene.clientHeight;
  if (!w || !h) return;
  const resolution = Math.min(2,window.devicePixelRatio || 1);
  canvas.width = Math.ceil(w*resolution);
  canvas.height = Math.ceil(h*resolution);
  ink.setTransform(resolution,0,0,resolution,0,0);
  const fork = [w*.5,h*.52];
  const upper = [w*.5,h*.13];
  const branches = baskets.map(item=>{
    const rect = item.getBoundingClientRect();
    const end = [rect.left+rect.width/2-parent.left-1,rect.top-parent.top+5];
    return [fork,[fork[0]+(end[0]-fork[0])*.39,h*.65],[end[0],end[1]-18],end];
  });
  geometry = {w,h,upper,fork,branches};
  paint();
}

function rail(draw,chosen=false) {
  ink.beginPath();
  draw();
  ink.strokeStyle = chosen ? "#183d30" : "#2d4339";
  ink.lineWidth = chosen ? 17 : 13;
  ink.stroke();
  ink.strokeStyle = chosen ? "#f7df94" : "#c4b384";
  ink.lineWidth = chosen ? 12 : 8;
  ink.stroke();
  ink.strokeStyle = chosen ? "#a1733e" : "#7c7756";
  ink.lineWidth = 2;
  ink.stroke();
}

function curve(points,t) {
  return points[0].map((a,i)=>{
    const d = 1-t;
    return a*d*d*d + 3*points[1][i]*d*d*t + 3*points[2][i]*d*t*t + points[3][i]*t*t*t;
  });
}

function paint() {
  if (!geometry) return;
  const {w,h,upper,fork,branches} = geometry;
  const index = flight?.phase === "branch" ? flight.lane : draft.picked;
  ink.clearRect(0,0,w,h);
  ink.lineCap = "round";
  ink.lineJoin = "round";
  const branchPath = path=>{
    ink.moveTo(...path[0]);
    ink.bezierCurveTo(...path[1],...path[2],...path[3]);
  };
  branches.forEach(path=>rail(()=>branchPath(path)));
  if (index !== null) rail(()=>branchPath(branches[index]),true);
  rail(()=>{
    ink.moveTo(...upper);
    ink.lineTo(...fork);
  });
  ink.beginPath();
  ink.arc(...fork,13,0,2*Math.PI);
  ink.fillStyle = index===null ? "#e3c879" : "#f2d488";
  ink.fill();
  ink.lineWidth = 3;
  ink.strokeStyle = "#5a694c";
  ink.stroke();

  if (index !== null) {
    const angle = (index-1)*.63;
    ink.save();
    ink.translate(...fork);
    ink.rotate(-angle);
    ink.fillStyle = "#6e623d";
    ink.beginPath();
    ink.moveTo(-4,-8);
    ink.lineTo(4,-8);
    ink.lineTo(4,2);
    ink.lineTo(8,2);
    ink.lineTo(0,9);
    ink.lineTo(-8,2);
    ink.lineTo(-4,2);
    ink.closePath();
    ink.fill();
    ink.restore();
  }

  let point = upper;
  if (flight?.phase === "drop") {
    point = [upper[0],upper[1]+(fork[1]-upper[1])*flight.progress];
  } else if (flight?.phase === "branch") {
    point = curve(branches[flight.lane],flight.progress);
  }
  seed.style.left = point[0]+"px";
  seed.style.top = point[1]+"px";
}

function stopFlight() {
  if (!flight) return;
  cancelAnimationFrame(flight.request);
  flight = null;
}

function pick(index) {
  if (draft.status || flight?.phase === "branch") return;
  draft.picked = index;
  save();
  if (flight) {
    showView();
    paint();
  } else if (motion.matches) {
    finish(index);
  } else {
    runDrop();
  }
}

function runDrop() {
  const run = {phase:"drop",start:performance.now(),progress:0,lane:null,request:0};
  flight = run;
  showView();
  function step(now) {
    if (flight !== run) return;
    const duration = run.phase === "drop" ? 1250 : 620;
    run.progress = Math.max(0,Math.min(1,(now-run.start)/duration));
    paint();
    if (run.progress < 1) {
      run.request = requestAnimationFrame(step);
    } else if (run.phase === "drop") {
      run.phase = "branch";
      run.lane = draft.picked;
      run.progress = 0;
      run.start = now;
      showView();
      run.request = requestAnimationFrame(step);
    } else {
      finish(run.lane);
    }
  }
  run.request = requestAnimationFrame(step);
}

function finish(index) {
  flight = null;
  if (lanes[index] === task[3]) {
    draft.status = "correct";
    const independent = !draft.hint && !draft.wrong;
    if (state.mode === "main") {
      state.done[job.id] = true;
      if (!independent) state.queue[job.id] = true;
      else delete state.queue[job.id];
    } else if (independent) {
      delete state.queue[job.id];
    }
  } else {
    draft.wrong = true;
    draft.status = "wrong";
  }
  showView();
  paint();
  syncProgress();
  save();
}

function openCatalog(review=false) {
  if (flight) {
    stopFlight();
    showView();
    paint();
  }
  const dialog = $("catalog");
  const list = $("catalog-content");
  list.replaceChildren();
  if (!review) {
    $("catalog-title").textContent = "花房目录";
    $("catalog-note").textContent = "每间花房有 8 张词签，可以任选一间。";
    rooms.forEach((room,i)=>{
      const row = button("room-row");
      const text = el("span");
      text.append(el("strong","",room.name),el("small","",room.about));
      row.append(text,el("b","",roomDone(i)+" / "+room.pairs.length));
      row.addEventListener("click",()=>{
        dialog.close();
        chooseRoom(i);
      });
      list.append(row);
    });
  } else {
    const current = reviewJob();
    const words = pending();
    const last = state.review.at === state.review.items.length-1;
    const finished = current && last && state.drafts["review:"+current.id]?.status === "correct";
    const resume = current && !finished;
    $("catalog-title").textContent = finished ? "本轮回练完成" : "花房回练";
    $("catalog-note").textContent = finished
      ? "完成 "+state.review.items.length+" 张，还有 "+words.length+" 张待回练。"
      : resume || words.length ? "待回练 "+words.length+" 张。换个句子，看清词在这句里怎么用。"
      : "这里还没有待回练的词签。分错或看过提示的题会加入回练。";
    if (resume || words.length) {
      const start = button("primary",resume ? "继续本轮回练" : "开始回练");
      start.addEventListener("click",()=>{
        dialog.close();
        if (!resume) state.review = {at:0,items:words.map(item=>{
          const count = (state.cycles[item.id] ?? 0)+1;
          state.cycles[item.id] = count;
          delete state.drafts["review:"+item.id];
          return {id:item.id,alt:count%item.pair.length};
        })};
        state.mode = "review";
        render({focus:true});
      });
      list.append(start);
    }
    if (finished) {
      const back = button("quiet","返回花房目录");
      back.addEventListener("click",()=>openCatalog());
      list.append(back);
    }
  }
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

function chooseRoom(index) {
  if (state.mode === "main" && state.room === index && draft.status !== "correct") return;
  const first = rooms[index].pairs.findIndex((_,n)=>!state.done[index+"-"+n]);
  state.mode = "main";
  state.room = index;
  state.n = Math.max(0,first);
  if (first < 0) rooms[index].pairs.forEach((_,n)=>{ delete state.drafts[index+"-"+n]; });
  render({focus:true});
}

$("show-hint").addEventListener("click",()=>{
  draft.hintOpen = !draft.hintOpen;
  if (draft.hintOpen && draft.status !== "correct") draft.hint = true;
  showHint();
  save();
});
$("retry").addEventListener("click",()=>{
  draft.status = "";
  draft.picked = null;
  showView();
  paint();
  save();
  baskets[0].focus({preventScroll:true});
});
$("open-rooms").addEventListener("click",()=>openCatalog());
$("open-review").addEventListener("click",()=>openCatalog(true));
$("close").addEventListener("click",()=>$("catalog").close());
$("next").addEventListener("click",()=>{
  if (draft.status !== "correct") return;
  if (state.mode === "review") {
    if (state.review.at === state.review.items.length-1) {
      openCatalog(true);
      return;
    }
    delete state.drafts["review:"+job.id];
    state.review.at++;
  } else {
    if (state.n === rooms[state.room].pairs.length-1) {
      openCatalog();
      return;
    }
    state.n++;
  }
  render({focus:true});
});
new ResizeObserver(measure).observe(scene);
render();
