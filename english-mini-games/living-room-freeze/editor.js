"use strict";

const $ = id => document.getElementById(id);
const frameCount = 9;
const storage = "living-room-freeze:v1";
const jobs = episodes.flatMap((episode, chapter) => episode.pairs.map((pair, n) => ({
  id: chapter + "-" + n, chapter, n, shots:pair.map(makeShot)
})));
const byId = new Map(jobs.map(job => [job.id,job]));
const defaults = {v:1, chapter:0, n:0, mode:"main", done:{}, queue:{}, drafts:{}, review:{at:0, items:[]}, visits:{}};
const state = restore();
const time = $("locator");
const ruler = time.querySelector(".ruler");
const thumb = time.querySelector(".thumb");
const trackFrames = [];
const actors = [];
let ticks;
let job;
let shot;
let take;
let playback = null;
let drag = null;

function restore() {
  try {
    const value = JSON.parse(localStorage.getItem(storage));
    if (value?.v === defaults.v && episodes[value.chapter]?.pairs[value.n]) {
      return {...structuredClone(defaults), ...value};
    }
  } catch {}
  return structuredClone(defaults);
}

function save() {
  try {
    localStorage.setItem(storage,JSON.stringify(state));
  } catch {
    $("progress").title = "当前浏览器未启用本地保存。";
  }
}

function el(tag, css, text = "") {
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

function actionLabel(node, title, sign) {
  const icon = el("span","",sign);
  icon.setAttribute("aria-hidden","true");
  node.replaceChildren(title,icon);
}

function transport(id, action) {
  const control = $(id);
  let pointer;
  let touchedAt = -Infinity;
  control.addEventListener("pointerdown", event => {
    if (event.pointerType === "touch" && event.isPrimary) {
      pointer = {id:event.pointerId,x:event.clientX,y:event.clientY};
    } else if (event.pointerType === "mouse") {
      touchedAt = -Infinity;
    }
  });
  control.addEventListener("pointercancel", () => { pointer = null; });
  control.addEventListener("pointerup", event => {
    if (pointer?.id !== event.pointerId) return;
    const start = pointer;
    pointer = null;
    if (Math.hypot(event.clientX-start.x,event.clientY-start.y) > 11) return;
    touchedAt = performance.now();
    action();
  });
  control.addEventListener("click", event => {
    // Some browsers omit the synthetic click when this is the next tap after a drag.
    if (event.detail && performance.now() - touchedAt < 650) return;
    action();
  });
}

function progress() {
  const count = episodes.filter((episode,index) => complete(index) === episode.pairs.length).length;
  $("progress").textContent = "已剪好 " + count + "/" + episodes.length + " 集";
  $("review-count").textContent = pending().length;
}

function complete(chapter) {
  return episodes[chapter].pairs.filter((_,n) => state.done[chapter + "-" + n]).length;
}

function pending() {
  return jobs.filter(item => state.queue[item.id]);
}

function currentReview() {
  return state.review.items[state.review.at];
}

function setResult(message, tone = "") {
  $("result").textContent = message;
  $("result").dataset.tone = tone;
}

function remark(rule) {
  if (rule === "both") return "找两条彩色动作带重叠的格子。两个人都要正在做。";
  if (rule === "whileA-afterB") return "一个动作还在进行，另一个已经做完。两条线索要同时成立。";
  if (rule === "whileB-beforeA") return "一个动作正在进行，另一个还没开始。两条线索要同时成立。";
  if (rule.startsWith("while")) return "while 要找动作正在进行的格子。";
  if (rule.startsWith("start")) return "just as … started 指动作刚开始，就是那条彩色带的第一格。";
  if (rule.startsWith("before")) return "before … started 要找这个人开始动作之前的格子。";
  return "after … finished 要找这个人做完动作之后的格子。";
}

function render({focus=false} = {}) {
  stopPlayback();
  releaseDrag();
  let review = state.mode === "review" ? currentReview() : null;
  if (!review || !byId.has(review.id)) {
    review = null;
    state.mode = "main";
  }
  job = byId.get(review?.id ?? state.chapter + "-" + state.n);
  shot = job.shots[review?.alt ?? 0];
  take = state.drafts[review ? "review:" + job.id : job.id] ??= {marker:null, wrong:false, hint:false, hintVisible:false, verdict:""};
  const episode = episodes[job.chapter];
  const [english, chinese] = scriptFor(shot);
  const image = document.querySelector(".scenery");
  const scene = "assets/" + episode.scene + ".webp";
  if (image.getAttribute("src") !== scene) image.setAttribute("src",scene);
  $("episode").textContent = episode.title + (review ? " · 回练" : "");
  $("shot-count").textContent = review
    ? (state.review.at + 1) + " / " + state.review.items.length
    : (job.n + 1) + " / " + episode.pairs.length;
  $("clue").textContent = english;
  $("chinese").textContent = chinese;
  $("marker-label").textContent = events[shot.event][0];
  $("event-caption").textContent = events[shot.event][0] + "!";
  paintEvent($("event-icon"),events[shot.event][2]);
  $("event-bubble").hidden = true;
  makeTracks();
  makeActors();
  showHint();
  showState();
  progress();
  save();

  if (focus) {
    const line = $("clue");
    line.tabIndex = -1;
    line.focus({preventScroll:true});
    window.scrollTo({top:0,behavior:"instant"});
  }
}

function makeTracks() {
  const rows = shot.actors.map((actor, i) => {
    const person = performers[actor.id];
    const track = el("div","track");
    track.dataset.side = i ? "b" : "a";
    const header = el("div","track-label");
    const title = el("span","",person.name + " · " + person.doing);
    title.lang = "en";
    header.append(title,el("small","","第 " + actor.start + "–" + actor.end + " 格"));
    const grid = el("div","grid");
    grid.setAttribute("aria-hidden","true");
    const frames = Array.from({length:frameCount},(_,n) => el("span","frame" + (active(actor,n+1) ? " in-clip" : "")));
    trackFrames[i] = frames;
    grid.replaceChildren(...frames);
    track.append(header,grid);
    return track;
  });
  $("tracks").replaceChildren(...rows);
}

function makeActors() {
  const figures = shot.actors.map((clip,index) => {
    const figure = el("div","actor");
    const canvas = el("canvas");
    canvas.width = 264;
    canvas.height = 324;
    canvas.setAttribute("aria-hidden","true");
    const status = el("p","actor-status");
    const name = el("strong","",performers[clip.id].name);
    name.lang = "en";
    const actionState = el("span");
    status.append(name,actionState);
    figure.append(canvas,status);
    actors[index] = {figure,canvas,actionState};
    return figure;
  });
  $("actors").replaceChildren(...figures);
}

function atFrame(clip, frame) {
  if (active(clip,frame)) return ["active","进行中"];
  return frame < clip.start ? ["waiting","未开始"] : ["finished","已结束"];
}

function showFrame(frame, playing = false) {
  $("frame-chip").textContent = (playing ? "回放" : "预览") + " · 第 " + frame + " 格";
  ticks.forEach((node,n) => node.classList.toggle("is-current",n+1 === frame));
  trackFrames.forEach(row => row.forEach((node,n) => node.classList.toggle("is-current",n+1 === frame)));
  shot.actors.forEach((clip,i) => {
    const [kind,label] = atFrame(clip,frame);
    const player = actors[i];
    player.actionState.textContent = label;
    player.figure.dataset.state = kind;
    paintPerformer(player.canvas,performers[clip.id],kind === "active",frame,i === 1);
  });
  $("event-bubble").hidden = take.marker !== frame;
}

function showPosition() {
  const marker = take.marker;
  time.style.setProperty("--thumb",((marker ?? 1) - .5) / frameCount * 100 + "%");
  time.classList.toggle("placed",marker !== null);
  time.setAttribute("aria-valuenow",String(marker ?? 1));
  time.setAttribute("aria-valuetext",marker === null ? "还没放置短镜头" : "第 " + marker + " 格");
  thumb.textContent = marker ?? "";
  $("marker-time").textContent = marker === null ? "还没选镜头" : "放在第 " + marker + " 格";
}

function showHint() {
  $("chinese").hidden = !take.hintVisible;
  $("hint").textContent = take.hintVisible ? "收起中文" : "看中文";
  $("hint").setAttribute("aria-expanded",String(take.hintVisible));
}

function showState() {
  const locked = take.verdict === "good";
  $("play").hidden = locked;
  $("replay").hidden = !locked;
  $("next").hidden = !locked;
  time.setAttribute("aria-disabled",String(locked));
  actionLabel($("play"),"试播检查","▶");
  showPosition();
  showFrame(take.marker ?? 1);
  if (locked) {
    const review = state.mode === "review";
    const ending = review ? state.review.at === state.review.items.length - 1 : job.n === episodes[job.chapter].pairs.length - 1;
    const text = ending ? (review ? "查看回练结果" : "返回片集目录") : "下一镜";
    actionLabel($("next"),text,"→");
    setResult("第 " + take.marker + " 格对上了。" + (state.queue[job.id] ? " 这类镜头已加入回练。" : " 可以继续剪下一镜。"),"good");
  } else if (take.verdict === "wrong") {
    const [a,b] = shot.actors;
    const namedState = clip => performers[clip.id].name + atFrame(clip,take.marker)[1];
    setResult("第 " + take.marker + " 格，" + namedState(a) + "，" + namedState(b) + "。" + remark(shot.rule),"wrong");
  } else {
    setResult("把短镜头放到合适的位置，再试播检查。");
  }
}

function setMarker(frame, persist = false) {
  if (playback || take.verdict === "good") return;
  if (take.marker !== frame) {
    take.marker = frame;
    take.verdict = "";
    showState();
  }
  if (persist) save();
}

function judge() {
  if (!accepts(shot,take.marker)) {
    take.wrong = true;
    take.verdict = "wrong";
  } else {
    take.verdict = "good";
    if (state.mode === "main") {
      state.done[job.id] = true;
      if (take.wrong || take.hint) state.queue[job.id] = true;
    } else if (!take.wrong && !take.hint) {
      delete state.queue[job.id];
    }
  }
  save();
  progress();
}

function stopPlayback() {
  if (!playback) return;
  clearTimeout(playback.timer);
  playback = null;
}

function play(grading) {
  if (playback) {
    stopPlayback();
    showState();
    return;
  }
  if (take.marker === null) {
    setResult("先点一下 1 到 9 的格子，放好这个镜头。");
    time.focus();
    return;
  }
  releaseDrag();
  save();
  const run = {frame:1,timer:0};
  playback = run;
  $("play").hidden = false;
  $("replay").hidden = true;
  $("next").hidden = true;
  time.setAttribute("aria-disabled","true");
  actionLabel($("play"),"停止回放","■");
  setResult("按顺序播放 1 到 9 格。留意短镜头出现时，两个人分别在做什么。");
  function step() {
    if (playback !== run) return;
    if (run.frame > frameCount) {
      playback = null;
      if (grading) judge();
      showState();
      if (take.verdict === "good" && grading) $("next").focus({preventScroll:true});
      if (!grading) $("replay").focus({preventScroll:true});
      return;
    }
    const isMoment = run.frame === take.marker;
    showFrame(run.frame++,true);
    run.timer = setTimeout(step,isMoment ? 430 : 175);
  }
  step();
}

function frameAt(x) {
  const rect = time.getBoundingClientRect();
  return Math.max(1,Math.min(frameCount,Math.floor((x-rect.left) / rect.width * frameCount) + 1));
}

function releaseDrag() {
  const previous = drag;
  drag = null;
  if (previous && time.hasPointerCapture(previous.id)) time.releasePointerCapture(previous.id);
}

time.addEventListener("pointerdown", event => {
  if (playback || take.verdict === "good" || !event.isPrimary || event.button !== 0) return;
  drag = {id:event.pointerId,marker:take.marker,verdict:take.verdict};
  time.setPointerCapture(event.pointerId);
  setMarker(frameAt(event.clientX));
});
time.addEventListener("pointermove", event => {
  if (drag?.id === event.pointerId) setMarker(frameAt(event.clientX));
});
time.addEventListener("pointerup", event => {
  if (drag?.id !== event.pointerId) return;
  setMarker(frameAt(event.clientX),true);
  releaseDrag();
});
function cancelDrag(event) {
  if (drag?.id !== event.pointerId) return;
  take.marker = drag.marker;
  take.verdict = drag.verdict;
  releaseDrag();
  showState();
}
time.addEventListener("pointercancel",cancelDrag);
time.addEventListener("lostpointercapture", event => {
  if (event.target === time) cancelDrag(event);
});
time.addEventListener("keydown", event => {
  if (playback || take.verdict === "good") return;
  const actions = {ArrowLeft:-1,ArrowDown:-1,ArrowRight:1,ArrowUp:1,Home:0,End:0,Enter:0," ":0};
  if (!Object.hasOwn(actions,event.key)) return;
  event.preventDefault();
  const frame = event.key === "Home" ? 1 : event.key === "End" ? 9
    : take.marker === null ? 1 : take.marker + actions[event.key];
  setMarker(Math.min(9,Math.max(1,frame)),true);
});

function openCatalog(review = false) {
  if (playback) {
    stopPlayback();
    showState();
  }
  releaseDrag();
  const dialog = $("catalog");
  const list = $("catalog-list");
  list.replaceChildren();
  if (!review) {
    $("catalog-title").textContent = "片集目录";
    $("catalog-note").textContent = "选一集开剪。每集有 8 个短镜头。";
    episodes.forEach((episode,index) => {
      const row = button("episode-row");
      const detail = el("span");
      detail.append(el("strong","",episode.title),el("small","",episode.topic));
      row.append(detail,el("b","",complete(index) + " / " + episode.pairs.length));
      row.addEventListener("click",() => {
        dialog.close();
        changeEpisode(index);
      });
      list.append(row);
    });
  } else {
    const current = currentReview();
    const queue = pending();
    const last = state.review.at === state.review.items.length - 1;
    const finished = current && last && state.drafts["review:" + current.id]?.verdict === "good";
    const resume = current && !finished;
    $("catalog-title").textContent = finished ? "本轮回练完成" : "镜头回练";
    $("catalog-note").textContent = finished
      ? "剪好 " + state.review.items.length + " 镜。待回练 " + queue.length + " 镜。"
      : resume || queue.length ? "待回练 " + queue.length + " 镜。独立剪对后移出清单。"
      : "回练清单是空的。剪错或看过中文的镜头会进回练。";
    if (resume || queue.length) {
      const start = button("primary",resume ? "继续本轮回练" : "开始回练");
      start.addEventListener("click",() => {
        dialog.close();
        if (!resume) {
          state.review = {at:0,items:queue.map(item => {
            const count = (state.visits[item.id] ?? 0) + 1;
            state.visits[item.id] = count;
            delete state.drafts["review:" + item.id];
            return {id:item.id,alt:count % item.shots.length};
          })};
        }
        state.mode = "review";
        render({focus:true});
      });
      list.append(start);
    }
    if (finished) {
      const back = button("subtle","返回片集目录");
      back.addEventListener("click",() => openCatalog());
      list.append(back);
    }
  }
  if (!dialog.open) dialog.showModal();
}

function changeEpisode(chapter) {
  if (state.mode === "main" && state.chapter === chapter && take.verdict !== "good") return;
  const episode = episodes[chapter];
  const next = episode.pairs.findIndex((_,n) => !state.done[chapter + "-" + n]);
  state.mode = "main";
  state.chapter = chapter;
  state.n = Math.max(0,next);
  if (next < 0) episode.pairs.forEach((_,n) => { delete state.drafts[chapter + "-" + n]; });
  render({focus:true});
}

$("hint").addEventListener("click",() => {
  take.hintVisible = !take.hintVisible;
  if (take.hintVisible && take.verdict !== "good") take.hint = true;
  showHint();
  save();
});
transport("play",() => play(true));
transport("replay",() => play(false));
$("episodes").addEventListener("click",() => openCatalog());
$("review").addEventListener("click",() => openCatalog(true));
$("close").addEventListener("click",() => $("catalog").close());
transport("next",() => {
  if (take.verdict !== "good") return;
  if (state.mode === "review") {
    if (state.review.at === state.review.items.length - 1) {
      openCatalog(true);
      return;
    }
    delete state.drafts["review:" + job.id];
    state.review.at++;
  } else {
    if (state.n === episodes[state.chapter].pairs.length - 1) {
      openCatalog();
      return;
    }
    state.n++;
  }
  render({focus:true});
});

ticks = Array.from({length:frameCount},(_,n) => el("span","tick",String(n+1)));
ruler.replaceChildren(...ticks);
render();
