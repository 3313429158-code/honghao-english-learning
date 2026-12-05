"use strict";

const $ = (id) => document.getElementById(id);
const saveKey = "candy-mix-studio-v1";
const freshMix = (recipe) => ({ values: { ...recipe.start }, hintOpen: false, assisted: false, checked: false, complete: false });

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(saveKey));
    if (saved && chapterList[saved.chapter] && Array.isArray(saved.chapters) &&
        (saved.chapters.length === 5 || saved.chapters.length === chapterList.length) && saved.pending) {
      while (saved.chapters.length < chapterList.length) saved.chapters.push({ next: 0, mix: null });
      return saved;
    }
  } catch {
    // A fresh game remains usable if storage is blocked.
  }
  return {
    chapter: 0,
    mode: "main",
    orderSeed: Math.floor(Math.random() * 0x100000000),
    chapters: chapterList.map(() => ({ next: 0, mix: null })),
    pending: {},
    review: null
  };
}

const state = readProgress();
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
const flights = new Set();
let feedback = null;
let voiceToken = 0;
let itemNodes = {};

function save() {
  try {
    localStorage.setItem(saveKey, JSON.stringify(state));
  } catch {
    document.querySelector(".footer").textContent = "当前浏览器无法保存进度。关闭页面后将重新开始。";
  }
}

function activeMix() {
  const review = state.mode === "review" ? state.review : null;
  const current = state.chapters[state.chapter];
  const row = state.mode === "review" ? review?.queue[review.next] : [state.chapter, current.next, false];
  if (!row || row[1] >= recipeCount) return null;
  const recipe = makeRecipe(...row);
  const record = review ?? current;
  record.mix ??= freshMix(recipe);
  return { recipe, mix: record.mix };
}

function mainCount(group) {
  const chapter = state.chapters[group];
  return chapter.next + Number(chapter.next < recipeCount && Boolean(chapter.mix?.complete));
}

const medals = () => chapterList.filter((_, group) => mainCount(group) === recipeCount).length;
const pendingCount = () => Object.keys(state.pending).length;
const keyOf = ({ group, index }) => `${group}:${index}`;

function makeButton(label, className, callback) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label;
  button.className = className;
  if (callback) button.addEventListener("click", callback);
  return button;
}

const tabs = chapterList.map((chapter, group) => {
  const button = makeButton("", "chapter", () => {
    if (state.chapter === group && state.mode === "main") return;
    state.chapter = group;
    state.mode = "main";
    changeMix();
  });
  button.setAttribute("aria-label", `第 ${group + 1} 章 ${chapter.name}`);
  button.style.setProperty("--chapter", chapter.color);
  const number = document.createElement("span");
  number.className = "chapter-num";
  number.setAttribute("aria-hidden", "true");
  const full = document.createElement("span");
  full.className = "chapter-full";
  full.textContent = chapter.name;
  const short = document.createElement("span");
  short.className = "chapter-short";
  short.textContent = chapter.short;
  button.append(number, full, short);
  return button;
});
$("chapters").replaceChildren(...tabs);

function renderOverview(turn) {
  const group = turn?.recipe.group ?? state.chapter;
  const chapter = chapterList[group];
  const reviewing = state.mode === "review";
  tabs.forEach((tab, index) => {
    tab.firstElementChild.textContent = mainCount(index) >= recipeCount ? "✓" : String(index + 1);
    if (index === group && !reviewing) tab.setAttribute("aria-current", "step");
    else tab.removeAttribute("aria-current");
  });
  $("chapter-name").textContent = chapter.name;
  $("chapter-focus").textContent = chapter.focus;
  $("location").textContent = chapter.location;
  const backdrop = $("backdrop");
  if (backdrop.dataset.room !== chapter.backdrop) {
    backdrop.dataset.room = chapter.backdrop;
    backdrop.setAttribute("src", `${chapter.backdrop}.webp`);
  }
  const review = state.review;
  const bar = $("progress");
  bar.max = reviewing && review ? review.queue.length : recipeCount;
  bar.value = reviewing && review ? review.next + Number(Boolean(turn?.mix.complete)) : mainCount(group);
  $("progress-text").textContent = `${bar.value} / ${bar.max} 已完成`;
  $("pending").textContent = pendingCount();
  $("medals").textContent = medals();
  $("review-toggle").setAttribute("aria-pressed", String(reviewing));
}

function orderFor(recipe) {
  const list = [...recipe.ids];
  let seed = state.orderSeed ^ ((recipe.group + 1) * 15485863) ^
    ((recipe.index + 1) * 77773) ^ Number(recipe.variant) * 14051;
  for (let index = list.length - 1; index > 0; index--) {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    const target = (seed >>> 0) % (index + 1);
    [list[index], list[target]] = [list[target], list[index]];
  }
  return list;
}

function materialCard(id) {
  const item = ingredients[id];
  const card = document.createElement("div");
  card.className = "item";
  card.dataset.id = id;
  const head = document.createElement("div");
  head.className = "item-head";
  const text = document.createElement("div");
  text.className = "item-name";
  text.lang = "en";
  const name = document.createElement("strong");
  name.textContent = item.name;
  const unit = document.createElement("small");
  unit.textContent = `1 ${item.unit}`;
  text.append(name, unit);
  head.append(ingredientIcon(id), text);
  const controls = document.createElement("div");
  controls.className = "item-controls";
  const less = makeButton("−", "tweak less", () => adjust(id, -1));
  less.setAttribute("aria-label", `减少 ${item.name}`);
  const more = makeButton("+", "tweak more", () => adjust(id, 1));
  more.setAttribute("aria-label", `增加 ${item.name}`);
  const number = document.createElement("output");
  number.setAttribute("aria-label", `${item.name} 当前用量`);
  controls.append(less, number, more);
  const stock = document.createElement("small");
  stock.className = "stock-left";
  stock.hidden = true;
  card.append(head, controls, stock);
  return { card, less, more, number, stock };
}

function renderRecipe(turn) {
  const { recipe, mix } = turn;
  $("turn-title").textContent = "英文配方";
  $("turn-label").textContent = state.mode === "main" ? `第 ${recipe.index + 1} / ${recipeCount} 份配方`
    : `回练 ${state.review.next + 1} / ${state.review.queue.length}`;
  $("recipe-line").textContent = recipe.text;
  const before = recipe.ids.filter((id) => recipe.start[id] > 0).map((id) => amount(id, recipe.start[id]));
  $("baseline").textContent = recipe.stock ? "看材料架上的库存和剩余量" :
    before.length ? `试做用量 · ${before.join(" + ")}` : "";
  $("hint-text").textContent = recipe.hint;
  itemNodes = Object.fromEntries(orderFor(recipe).map((id) => [id, materialCard(id)]));
  $("rack").replaceChildren(...Object.values(itemNodes).map(({ card }) => card));
  if (mix.complete && !feedback) {
    feedback = ["right", mix.assisted ? "调配成功，稍后换个配方再练。" : "配方通过！"];
  } else if (mix.checked && !feedback) {
    feedback = ["wrong", "杯里的用量已保留。对照配方，再检查一次。"];
  }
  renderActions(turn);
  renderVessel(turn);
}

function renderVessel(turn) {
  const values = turn?.mix.values ?? {};
  const quantities = Object.entries(values).filter(([, quantity]) => quantity > 0);
  const total = quantities.reduce((sum, [, quantity]) => sum + quantity, 0);
  $("machine-count").textContent = `${total} 份`;
  const art = $("art");
  art.classList.toggle("is-success", Boolean(turn?.mix.complete));
  const fill = $("fill");
  if (total) {
    const height = Math.min(total * 12, 88);
    const layers = quantities.map(([id, quantity]) => {
      const layer = document.createElement("span");
      layer.className = "layer";
      layer.style.setProperty("--height", `${quantity / total * height}%`);
      layer.style.setProperty("--food", ingredients[id].color);
      layer.style.setProperty("--food-light", ingredients[id].light);
      return layer;
    });
    fill.replaceChildren(...layers);
    const dominant = quantities.reduce((a, b) => (a[1] >= b[1] ? a : b))[0];
    $("candy").style.setProperty("--candy", ingredients[dominant].light);
  } else {
    fill.replaceChildren();
  }
}

function renderActions({ recipe, mix }) {
  for (const id of recipe.ids) {
    const { card, less, more, number, stock } = itemNodes[id];
    const quantity = mix.values[id];
    number.value = quantity;
    less.disabled = mix.complete || quantity <= 0;
    more.disabled = mix.complete || quantity >= (recipe.stock?.[id] ?? limit);
    stock.hidden = !recipe.stock;
    if (recipe.stock) stock.textContent = "原有 " + recipe.stock[id] + " · 罐中剩 " + (recipe.stock[id] - quantity);
    const [min, max] = recipe.bounds[id];
    card.dataset.status = mix.checked ? (quantity < min ? "more" : quantity > max ? "less" : "") : "";
  }
  $("hint").disabled = mix.complete;
  $("hint").setAttribute("aria-expanded", String(mix.hintOpen));
  $("hint").textContent = mix.hintOpen ? "收起提示" : "中文提示";
  $("hint-text").hidden = !mix.hintOpen;
  $("reset").disabled = mix.complete || recipe.ids.every((id) => recipe.start[id] === mix.values[id]);
  $("mix-label").textContent = mix.complete ? "下一份配方" : "启动配方机";
  const status = $("feedback");
  status.hidden = !feedback;
  status.dataset.kind = feedback?.[0] ?? "";
  status.textContent = feedback?.[1] ?? "";
}

function renderEnd() {
  const reviewing = state.mode === "review";
  const chapter = chapterList[state.chapter];
  const session = state.review;
  const copy = document.createElement("p");
  copy.className = "end-copy";
  const actions = document.createElement("div");
  actions.className = "end-actions";
  if (reviewing) {
    $("turn-label").textContent = "换配方回练";
    $("turn-title").textContent = session ? "这轮回练完成" : "换张配方试试";
    copy.textContent = session ? `独立完成 ${session.clean} / ${session.queue.length} 关。还有 ${pendingCount()} 关待巩固。`
      : "答错或查看中文提示的配方会加入待巩固。也可以单独练当前章的 12 个新配方。";
    if (pendingCount()) actions.append(makeButton(`练待巩固的 ${pendingCount()} 关`, "mix-button", () => startReview(true)));
    actions.append(makeButton(`练「${chapter.short}」新题`, pendingCount() ? "subtle" : "mix-button", () => startReview(false)));
    actions.append(makeButton("返回主线", "subtle", toggleReview));
  } else {
    $("turn-label").textContent = chapter.name;
    $("turn-title").textContent = "本章配方完成";
    copy.textContent = `已解锁「${chapter.ticket}」。在配方册里可以回看本章的英文例句。`;
    if (state.chapter + 1 < chapterList.length) {
      actions.append(makeButton("下一章", "mix-button", () => {
        state.chapter += 1;
        changeMix();
      }));
    }
    actions.append(makeButton("练本章的新配方", "subtle", () => startReview(false)));
    actions.append(makeButton("打开配方册", "subtle", openAlbum));
  }
  $("end-panel").replaceChildren(copy, actions);
  renderVessel(null);
}

function render() {
  const turn = activeMix();
  renderOverview(turn);
  for (const id of ["recipe-line", "recipe-tools", "audio", "supplies"]) $(id).hidden = !turn;
  $("end-panel").hidden = Boolean(turn);
  if (turn) renderRecipe(turn);
  else {
    $("hint-text").hidden = true;
    renderEnd();
  }
}

function stopVoice() {
  voiceToken += 1;
  window.speechSynthesis?.cancel();
  $("voice").hidden = true;
}

function stopFlights() {
  flights.forEach((animation) => animation.cancel());
  flights.clear();
}

function changeMix() {
  stopVoice();
  stopFlights();
  feedback = null;
  $("art").classList.remove("is-mixing");
  render();
  save();
  const title = $("turn-title");
  title.focus({ preventScroll: true });
  const box = title.getBoundingClientRect();
  if (box.top < 0 || box.bottom > innerHeight) title.scrollIntoView({ block: "start" });
}

function animateDose(id) {
  if (reduceMotion.matches) return;
  const from = itemNodes[id].more.getBoundingClientRect();
  const to = $("fill").getBoundingClientRect();
  if (!to.width || !from.width || to.bottom < 0 || to.top > innerHeight) return;
  const canvas = ingredientIcon(id);
  canvas.classList.add("flight");
  const size = 42;
  const left = from.left + (from.width - size) / 2;
  const top = from.top + (from.height - size) / 2;
  const x = to.left + to.width / 2 - from.left - from.width / 2;
  const y = to.top + to.height * .45 - from.top - from.height / 2;
  Object.assign(canvas.style, { left: `${left}px`, top: `${top}px` });
  document.body.append(canvas);
  const anim = canvas.animate([
    { transform: "scale(.8)", opacity: .8 },
    { transform: `translate(${x * .58}px, ${y * .58 - 34}px) rotate(-15deg) scale(1.1)`, offset: .6 },
    { transform: `translate(${x}px, ${y}px) rotate(16deg) scale(.44)`, opacity: .12 }
  ], { duration: 280, easing: "ease-out" });
  flights.add(anim);
  anim.finished.catch(() => {}).finally(() => {
    flights.delete(anim);
    canvas.remove();
  });
}

function adjust(id, shift) {
  const turn = activeMix();
  if (!turn || turn.mix.complete) return;
  const { mix } = turn;
  const value = mix.values[id] + shift;
  if (value < 0 || value > (turn.recipe.stock?.[id] ?? limit)) return;
  mix.values[id] = value;
  mix.checked = false;
  feedback = null;
  if (shift < 0) stopFlights();
  save();
  renderActions(turn);
  renderVessel(turn);
  if (shift > 0) animateDose(id);
}

function toggleReview() {
  state.mode = state.mode === "main" ? "review" : "main";
  if (state.mode === "review" && state.review?.next >= state.review?.queue.length) state.review = null;
  changeMix();
}

function startReview(pendingOnly) {
  const lines = pendingOnly ? Object.keys(state.pending).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
    .map((key) => [...key.split(":").map(Number), !state.pending[key]])
    : Array.from({ length: recipeCount }, (_, index) => [state.chapter, index, true]);
  if (!lines.length) return;
  state.mode = "review";
  state.review = { queue: lines, next: 0, mix: null, clean: 0 };
  changeMix();
}

function onMix(event) {
  const turn = activeMix();
  if (!turn) return;
  const { recipe, mix } = turn;
  if (mix.complete) {
    if (event.detail > 1) return;
    const record = state.mode === "main" ? state.chapters[recipe.group] : state.review;
    record.next += 1;
    record.mix = null;
    changeMix();
    return;
  }
  const errors = recipe.ids.filter((id) => {
    const [min, max] = recipe.bounds[id];
    return mix.values[id] < min || mix.values[id] > max;
  });
  if (errors.length) {
    mix.checked = true;
    mix.assisted = true;
    state.pending[keyOf(recipe)] = recipe.variant;
    const id = errors[0];
    const [min, max] = recipe.bounds[id];
    const clue = max === 0 ? `${ingredients[id].name} 不需要放进这份配方。`
      : `${ingredients[id].name} 的用量${mix.values[id] < min ? "偏少" : "偏多"}。`;
    feedback = ["wrong", `再核对一下。 ${clue}`];
  } else {
    stopFlights();
    mix.checked = false;
    mix.complete = true;
    if (state.mode === "review" && !mix.assisted) {
      delete state.pending[keyOf(recipe)];
      state.review.clean += 1;
    }
    feedback = ["right", (recipe.stock ? "杯里用量和留给下一批的库存都对了。" : "配方通过！糖果做好啦。") +
      (mix.assisted ? " 这份配方已加入换题回练。" : "")];
    $("art").classList.add("is-mixing");
  }
  save();
  renderOverview(turn);
  renderActions(turn);
  renderVessel(turn);
}

function speak(speed) {
  const turn = activeMix();
  if (!turn) return;
  stopVoice();
  const status = $("voice");
  const synth = window.speechSynthesis;
  const unavailable = () => {
    status.hidden = false;
    status.textContent = "当前设备无法朗读。可以直接读英文配方。";
  };
  if (!synth || typeof SpeechSynthesisUtterance === "undefined") return unavailable();
  const token = voiceToken;
  const message = new SpeechSynthesisUtterance(turn.recipe.text);
  const selectedVoice = synth.getVoices().find((voice) => voice.lang === "en-GB") ??
    synth.getVoices().find((voice) => /^en[-_]/i.test(voice.lang));
  message.lang = selectedVoice?.lang ?? "en-GB";
  message.rate = speed;
  if (selectedVoice) message.voice = selectedVoice;
  message.onstart = () => {
    if (token !== voiceToken) return;
    status.hidden = false;
    status.textContent = "正在朗读英文配方。";
  };
  message.onerror = ({ error }) => {
    if (token === voiceToken && !["canceled", "interrupted"].includes(error)) unavailable();
  };
  message.onend = () => {
    if (token === voiceToken) status.hidden = true;
  };
  synth.speak(message);
}

function openAlbum() {
  const entries = chapterList.map((chapter, index) => {
    const unlocked = mainCount(index) >= recipeCount;
    const entry = document.createElement(unlocked ? "details" : "div");
    entry.className = "medal";
    const row = document.createElement(unlocked ? "summary" : "div");
    row.className = "medal-row";
    const icon = document.createElement("span");
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = unlocked ? "✦" : String(index + 1);
    icon.style.backgroundColor = chapter.color;
    const progress = document.createElement("span");
    progress.textContent = unlocked ? "已解锁" : `${mainCount(index)} / ${recipeCount}`;
    row.append(icon, document.createTextNode(chapter.ticket), progress);
    entry.append(row);
    if (unlocked) {
      const example = document.createElement("p");
      example.lang = "en";
      example.textContent = chapter.example;
      entry.append(example);
    }
    return entry;
  });
  $("album-entries").replaceChildren(...entries);
  $("album").showModal();
}

$("hint").addEventListener("click", () => {
  const turn = activeMix();
  if (!turn || turn.mix.complete) return;
  const { recipe, mix } = turn;
  mix.hintOpen = !mix.hintOpen;
  if (mix.hintOpen) {
    mix.assisted = true;
    state.pending[keyOf(recipe)] = recipe.variant;
  }
  save();
  renderOverview(turn);
  renderActions(turn);
});
$("reset").addEventListener("click", () => {
  const turn = activeMix();
  if (!turn || turn.mix.complete) return;
  turn.mix.values = { ...turn.recipe.start };
  turn.mix.checked = false;
  feedback = null;
  stopFlights();
  save();
  renderActions(turn);
  renderVessel(turn);
});

$("mix").addEventListener("click", onMix);
$("read").addEventListener("click", () => speak(.96));
$("slow").addEventListener("click", () => speak(.75));
$("review-toggle").addEventListener("click", toggleReview);
$("album-open").addEventListener("click", openAlbum);
$("album-close").addEventListener("click", () => $("album").close());
window.addEventListener("pagehide", stopVoice);
render();
