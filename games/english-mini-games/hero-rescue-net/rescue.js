"use strict";

const $ = id => document.getElementById(id);
const board = $("board");
const net = $("net");
const ctx = net.getContext("2d");
const saveKey = "hero-rescue-net:v1";
const tests = districts.flatMap((district, index) => district.rules.map((pair, order) => ({
  id: index + "-" + order, district: index, order, pair
})));
const byId = new Map(tests.map(entry => [entry.id, entry]));
const defaults = {revision:1, district:0, order:0, mode:"main", done:{}, queue:{}, drafts:{}, review:{items:[], at:0}, attempts:{}};
const state = restore();
let mission;
let rule;
let team;
let draft;
let buttons;
let gesture;

function restore() {
  try {
    const value = JSON.parse(localStorage.getItem(saveKey));
    if (value?.revision === defaults.revision && districts[value.district]?.rules[value.order]) {
      return {...structuredClone(defaults), ...value};
    }
  } catch {}
  return structuredClone(defaults);
}

function save() {
  try {
    localStorage.setItem(saveKey, JSON.stringify(state));
  } catch {
    $("finished").title = "浏览器未开启本地保存。";
  }
}

function el(tag, className, text = "") {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function button(className, text) {
  const node = el("button", className, text);
  node.type = "button";
  return node;
}

function feedback(text, tone = "") {
  $("feedback").textContent = text;
  $("feedback").dataset.tone = tone;
}

function currentReview() {
  return state.review.items[state.review.at];
}

function pending() {
  return tests.filter(item => state.queue[item.id]);
}

function completed(index) {
  return districts[index].rules.filter((_, order) => state.done[index + "-" + order]).length;
}

function progress() {
  const count = districts.filter((item, index) => completed(index) === item.rules.length).length;
  $("finished").textContent = "已救援 " + count + "/" + districts.length + " 个街区";
  $("review-count").textContent = pending().length;
}

function render({focus = false} = {}) {
  resetGesture();
  let item = state.mode === "review" ? currentReview() : null;
  if (!item || !byId.has(item.id)) {
    item = null;
    state.mode = "main";
  }

  mission = byId.get(item?.id ?? state.district + "-" + state.order);
  const alt = item?.alt ?? 0;
  rule = mission.pair[alt];
  team = teamFor(rule, mission.district, mission.order, alt);
  const key = item ? "review:" + mission.id : mission.id;
  draft = state.drafts[key] ??= {selected:[], history:[], everWrong:false, hint:false, showHint:false, verdict:""};
  const district = districts[mission.district];
  const [english, chinese] = clue(rule);
  $("district").textContent = district.name + (item ? " · 回练" : "");
  $("round").textContent = item
    ? (state.review.at + 1) + " / " + state.review.items.length
    : (mission.order + 1) + " / " + district.rules.length;
  $("clue").textContent = english;
  $("hint-text").textContent = chinese;
  board.dataset.count = team.length;
  buttons = team.map(makeHero);
  $("heroes").replaceChildren(...buttons);
  showHint();
  paintSelection();
  progress();
  save();

  if (focus) {
    const heading = $("clue");
    heading.tabIndex = -1;
    heading.focus({preventScroll:true});
    window.scrollTo({top:0, behavior:"instant"});
  }
}

function makeHero(hero) {
  const node = button("hero");
  const badge = words[hero.badge][0];
  node.setAttribute("aria-label", "Hero " + (hero.id + 1) + ", " + words[hero.color][0] + ", " + badge + ", " + (hero.helmet ? "a helmet" : "no helmet"));
  node.lang = "en";
  node.dataset.id = hero.id;
  node.style.setProperty("--x", hero.x * 100 + "%");
  node.style.setProperty("--y", hero.y * 100 + "%");
  node.append(heroArt(hero));
  node.addEventListener("click", event => {
    // Pointer taps are handled on pointerup so they work immediately after a drag.
    if (event.detail === 0 && !event.pointerType) toggleHero(hero.id);
  });
  return node;
}

function toggleHero(id) {
  const selection = new Set(draft.selected);
  if (selection.has(id)) selection.delete(id);
  else selection.add(id);
  updateSelection([...selection]);
}

function showHint() {
  $("hint-text").hidden = !draft.showHint;
  $("hint").textContent = draft.showHint ? "收起中文" : "看中文";
  $("hint").setAttribute("aria-expanded", String(draft.showHint));
}

function wrongCounts() {
  const chosen = new Set(draft.selected);
  const expected = team.filter(hero => matches(rule, hero));
  const missed = expected.filter(hero => !chosen.has(hero.id)).length;
  const extra = team.filter(hero => chosen.has(hero.id) && !matches(rule, hero)).length;
  return {missed, extra};
}

function paintSelection() {
  const done = draft.verdict === "good";
  board.classList.toggle("done", done);
  buttons.forEach((node, i) => {
    node.setAttribute("aria-pressed", String(draft.selected.includes(i)));
    node.disabled = done;
  });
  $("selected").textContent = (done ? "已救援 " : "已选 ") + draft.selected.length + " 人";
  $("check").hidden = done;
  $("next").hidden = !done;
  $("clear").disabled = done || draft.selected.length === 0;
  $("undo").disabled = done || draft.history.length === 0;

  if (done) {
    const review = state.mode === "review";
    const last = review ? state.review.at === state.review.items.length - 1
      : mission.order === districts[mission.district].rules.length - 1;
    const title = last ? (review ? "查看回练结果" : "返回街区地图") : "下一单";
    const icon = el("span", "", "→");
    icon.setAttribute("aria-hidden", "true");
    $("next").replaceChildren(title, icon);
    const note = state.queue[mission.id] ? " 此类线索已加入回练。" : "";
    feedback((last && !review ? "这个街区救援完成！" : "符合条件的队员都接到了。") + note, "good");
  } else if (draft.verdict === "wrong") {
    const {missed, extra} = wrongCounts();
    const status = [missed && "漏选 " + missed + " 人", extra && "多选 " + extra + " 人"].filter(Boolean).join("，");
    feedback(status + "。" + reminder(rule), "wrong");
  } else {
    feedback("把符合条件的队员圈进网。");
  }
}

function updateSelection(selection) {
  if (draft.verdict === "good") return false;
  const next = [...new Set(selection)].sort((a,b) => a - b);
  if (next.length === draft.selected.length && next.every((id, index) => id === draft.selected[index])) return false;
  draft.history.push(draft.selected);
  draft.selected = next;
  draft.verdict = "";
  save();
  paintSelection();
  return true;
}

function check() {
  if (draft.verdict === "good") return;
  if (!draft.selected.length) {
    feedback("先圈选至少一名符合条件的队员。");
    return;
  }
  const {missed, extra} = wrongCounts();
  if (missed || extra) {
    draft.everWrong = true;
    draft.verdict = "wrong";
  } else {
    draft.verdict = "good";
    if (state.mode === "main") {
      state.done[mission.id] = true;
      if (draft.everWrong || draft.hint) state.queue[mission.id] = true;
    } else if (!draft.everWrong && !draft.hint) {
      delete state.queue[mission.id];
    }
  }
  save();
  paintSelection();
  progress();
  if (draft.verdict === "good") $("next").focus({preventScroll:true});
}

function map(reviews = false) {
  resetGesture();
  const dialog = $("map");
  const content = $("map-content");
  content.replaceChildren();
  if (reviews) {
    const queue = pending();
    const current = currentReview();
    const last = state.review.at === state.review.items.length - 1;
    const finished = current && last && state.drafts["review:" + current.id]?.verdict === "good";
    const resume = current && !finished;
    $("map-title").textContent = finished ? "本轮回练完成" : "救援回练";
    $("map-status").textContent = finished
      ? "完成 " + state.review.items.length + " 单，待回练 " + queue.length + " 单。"
      : resume || queue.length
        ? "待回练 " + queue.length + " 单。独立救援正确后移出清单。"
        : "回练清单是空的。答错或看过中文的任务会来这里。";
    if (resume || queue.length) {
      const start = button("primary", resume ? "继续本轮回练" : "开始回练");
      start.addEventListener("click", () => {
        dialog.close();
        if (!resume) {
          state.review = {at:0, items:queue.map(item => {
            const attempt = (state.attempts[item.id] ?? 0) + 1;
            state.attempts[item.id] = attempt;
            delete state.drafts["review:" + item.id];
            return {id:item.id, alt:attempt % item.pair.length};
          })};
        }
        state.mode = "review";
        render({focus:true});
      });
      content.append(start);
    }
    if (finished) {
      const back = button("small","返回街区地图");
      back.addEventListener("click", () => map());
      content.append(back);
    }
  } else {
    $("map-title").textContent = "街区地图";
    $("map-status").textContent = "任选一个街区，每个街区有 8 单。";
    districts.forEach((district, index) => {
      const row = button("map-row");
      const description = el("span");
      description.append(el("strong", "", district.name), el("small", "", district.topic));
      row.append(description, el("b", "", completed(index) + " / " + district.rules.length));
      row.addEventListener("click", () => {
        dialog.close();
        choose(index);
      });
      content.append(row);
    });
  }
  if (!dialog.open) dialog.showModal();
}

function choose(index) {
  if (state.mode === "main" && state.district === index && draft.verdict !== "good") return;
  const district = districts[index];
  const next = district.rules.findIndex((_, i) => !state.done[index + "-" + i]);
  state.mode = "main";
  state.district = index;
  state.order = Math.max(0,next);
  if (next === -1) district.rules.forEach((_, i) => { delete state.drafts[index + "-" + i]; });
  render({focus:true});
}

function nextMission() {
  if (draft.verdict !== "good") return;
  if (state.mode === "review") {
    if (state.review.at === state.review.items.length - 1) {
      map(true);
      return;
    }
    delete state.drafts["review:" + mission.id];
    state.review.at += 1;
  } else {
    if (state.order === districts[mission.district].rules.length - 1) {
      map();
      return;
    }
    state.order += 1;
  }
  render({focus:true});
}

function position(event) {
  const area = board.getBoundingClientRect();
  return [(event.clientX - area.left) / area.width, (event.clientY - area.top) / area.height];
}

function resetGesture() {
  const active = gesture;
  gesture = null;
  if (active && board.hasPointerCapture(active.id)) board.releasePointerCapture(active.id);
  drawNet();
}

function drawNet() {
  const w = board.clientWidth;
  const h = board.clientHeight;
  const scale = window.devicePixelRatio || 1;
  const pixelW = Math.round(w * scale);
  const pixelH = Math.round(h * scale);
  if (net.width !== pixelW || net.height !== pixelH) {
    net.width = pixelW;
    net.height = pixelH;
  }
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.clearRect(0,0,w,h);
  if (!gesture?.drawing) return;
  const vertices = gesture.points;
  ctx.beginPath();
  vertices.forEach(([x,y],i) => i ? ctx.lineTo(x*w,y*h) : ctx.moveTo(x*w,y*h));
  if (vertices.length > 2) {
    ctx.save();
    ctx.fillStyle = "#9ef1ed78";
    ctx.fill("evenodd");
    ctx.restore();
  }
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.lineWidth = 4;
  ctx.strokeStyle = "#48328e";
  ctx.stroke();
  if (vertices.length > 2) {
    const [x,y] = vertices.at(-1);
    const [sx,sy] = vertices[0];
    ctx.beginPath();
    ctx.moveTo(x*w,y*h);
    ctx.lineTo(sx*w,sy*h);
    ctx.setLineDash([5,4]);
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

board.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.button !== 0 || draft.verdict === "good") return;
  gesture = {
    id:event.pointerId, x:event.clientX, y:event.clientY,
    target:event.target.closest(".hero"), points:[position(event)], drawing:false
  };
});

board.addEventListener("pointermove", event => {
  if (gesture?.id !== event.pointerId) return;
  if (!gesture.drawing) {
    if (Math.hypot(event.clientX - gesture.x,event.clientY - gesture.y) < 8) return;
    gesture.drawing = true;
    board.setPointerCapture(event.pointerId);
  }
  event.preventDefault();
  gesture.points.push(position(event));
  drawNet();
});

board.addEventListener("pointerup", event => {
  if (gesture?.id !== event.pointerId) return;
  const {drawing, points, target} = gesture;
  resetGesture();
  if (!drawing) {
    if (target && event.target.closest(".hero") === target) toggleHero(Number(target.dataset.id));
    return;
  }

  event.preventDefault();
  points.push(position(event));
  const hits = points.length < 4 ? [] : team.filter(hero => insidePolygon([hero.x,hero.y],points)).map(hero => hero.id);
  if (!hits.length) {
    feedback("这个圈没套到队员。把人物圈在里面，或者直接点人物。");
  } else {
    updateSelection([...draft.selected, ...hits]);
  }
});

board.addEventListener("pointercancel", event => {
  if (gesture?.id === event.pointerId) resetGesture();
});
board.addEventListener("lostpointercapture", event => {
  // Touch initially captures on the child under the finger. Ignore that
  // child's release when the board takes over the drag.
  if (event.target === board && gesture?.id === event.pointerId) resetGesture();
});
board.addEventListener("pointerleave", event => {
  if (gesture?.id === event.pointerId && !gesture.drawing) resetGesture();
});
new ResizeObserver(drawNet).observe(board);

$("hint").addEventListener("click", () => {
  draft.showHint = !draft.showHint;
  if (draft.showHint && draft.verdict !== "good") draft.hint = true;
  save();
  showHint();
});
$("undo").addEventListener("click", () => {
  const previous = draft.history.pop();
  if (!previous || draft.verdict === "good") return;
  draft.selected = previous;
  draft.verdict = "";
  save();
  paintSelection();
});
$("clear").addEventListener("click", () => updateSelection([]));
$("check").addEventListener("click", check);
$("next").addEventListener("click", nextMission);
$("open-map").addEventListener("click", () => map());
$("open-review").addEventListener("click", () => map(true));
$("close-map").addEventListener("click", () => $("map").close());
render();
