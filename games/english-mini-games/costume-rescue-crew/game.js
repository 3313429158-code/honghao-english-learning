"use strict";

const byId = (id) => document.getElementById(id);
const saveKey = "costume-rescue-crew-v1";
const roundSize = propSets.length;
const freshAttempt = () => ({ step: 0, choice: null, hintOpen: false, assisted: false, tried: [] });

function readState() {
  try {
    const saved = JSON.parse(localStorage.getItem(saveKey));
    if (saved && chapters[saved.chapter] && Array.isArray(saved.progress) &&
        (saved.progress.length === 5 || saved.progress.length === chapters.length) && saved.pending) {
      while (saved.progress.length < chapters.length) saved.progress.push({ cursor: 0, attempt: freshAttempt() });
      return saved;
    }
  } catch {
    // The game remains playable when storage is unavailable.
  }
  return {
    chapter: 0,
    view: "main",
    seed: Math.floor(Math.random() * 0x100000000),
    progress: chapters.map(() => ({ cursor: 0, attempt: freshAttempt() })),
    pending: {},
    review: null
  };
}

const state = readState();
let feedback = null;
let activeFlight = null;
let speakingToken = 0;

function persist() {
  try {
    localStorage.setItem(saveKey, JSON.stringify(state));
  } catch {
    document.querySelector(".footer").textContent = "当前浏览器无法保存进度。关闭页面后将重新开始。";
  }
}

function currentTurn() {
  const reviewing = state.view === "review";
  const session = state.review;
  const turn = reviewing ? session?.queue[session.cursor] : [state.chapter, state.progress[state.chapter].cursor, false];
  if (!turn || turn[1] >= roundSize) return null;
  const [group, index, variation] = turn;
  return { mission: buildMission(group, index, variation), attempt: reviewing ? session.attempt : state.progress[group].attempt };
}

function complete(turn) {
  return turn.attempt.step === turn.mission.delivery.length;
}

function count(group) {
  const { cursor, attempt } = state.progress[group];
  return cursor === roundSize ? cursor : cursor + Number(attempt.step === (group >= 4 ? group - 2 : 1));
}

const earned = () => chapters.filter((_, index) => count(index) === roundSize).length;
const pendingCount = () => Object.keys(state.pending).length;

function shuffle(values, mission, salt) {
  let seed = state.seed ^ ((mission.group + salt) * 119069) ^ ((mission.index + 1) * 7907) ^ (Number(mission.review) * 8837);
  const shuffled = [...values];
  for (let index = shuffled.length - 1; index > 0; index--) {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    const other = (seed >>> 0) % (index + 1);
    [shuffled[index], shuffled[other]] = [shuffled[other], shuffled[index]];
  }
  return shuffled;
}

function button(label, className, action) {
  const node = document.createElement("button");
  node.type = "button";
  node.textContent = label;
  if (className) node.className = className;
  if (action) node.addEventListener("click", action);
  return node;
}

const chapterButtons = chapters.map((chapter, group) => {
  const tab = button("", "chapter", () => {
    if (state.chapter === group && state.view === "main") return;
    state.chapter = group;
    state.view = "main";
    changeTurn();
  });
  tab.setAttribute("aria-label", `第 ${group + 1} 章 ${chapter.name}`);
  tab.style.setProperty("--chapter-color", chapter.color);
  const number = document.createElement("span");
  number.className = "chapter-number";
  number.setAttribute("aria-hidden", "true");
  const text = document.createElement("span");
  text.className = "chapter-text";
  tab.append(number, text);
  return tab;
});
byId("chapters").replaceChildren(...chapterButtons);

function renderOverview(turn) {
  const group = turn?.mission.group ?? state.chapter;
  const reviewing = state.view === "review";
  const chapter = chapters[group];
  chapterButtons.forEach((tab, index) => {
    tab.querySelector(".chapter-number").textContent = count(index) === roundSize ? "✓" : String(index + 1);
    tab.querySelector(".chapter-text").textContent = matchMedia("(max-width: 670px)").matches ? chapters[index].short : chapters[index].name;
    if (index === group && !reviewing) tab.setAttribute("aria-current", "step");
    else tab.removeAttribute("aria-current");
  });
  byId("chapter-name").textContent = chapter.name;
  byId("chapter-focus").textContent = chapter.focus;
  byId("review").setAttribute("aria-pressed", String(reviewing));
  byId("pending-count").textContent = pendingCount();
  byId("pin-count").textContent = earned();
  const progress = byId("progress");
  const session = state.review;
  const total = reviewing && session ? session.queue.length : roundSize;
  const value = reviewing && session ? session.cursor + Number(Boolean(turn && complete(turn))) : count(group);
  progress.max = total;
  progress.value = value;
  byId("progress-label").textContent = `${value} / ${total} 已完成`;
}

function makeActor(actor) {
  const node = button("", "actor", () => deliver(actor.id));
  node.dataset.actor = actor.id;
  node.style.setProperty("--actor-color", actor.color);
  const image = document.createElement("img");
  image.src = `${actor.id}.webp`;
  image.alt = "";
  const name = document.createElement("span");
  name.className = "actor-name";
  name.lang = "en";
  name.textContent = actor.name;
  const badge = document.createElement("span");
  badge.className = "actor-badge";
  badge.setAttribute("aria-hidden", "true");
  node.append(image, name, badge);
  return node;
}

const actors = Object.fromEntries(cast.map((actor) => [actor.id, makeActor(actor)]));

function makeItem(prop) {
  const node = button("", "item", (event) => selectProp(prop, event.detail === 0));
  node.dataset.prop = prop;
  const name = document.createElement("span");
  name.lang = "en";
  name.textContent = prop;
  node.append(propIcon(prop), name);
  return node;
}

function renderTurn(turn) {
  const { mission, attempt } = turn;
  const reviewing = state.view === "review";
  byId("task-label").textContent = reviewing ? `回练 ${state.review.cursor + 1} / ${state.review.queue.length}` : `第 ${mission.index + 1} / ${roundSize} 张便条`;
  byId("prompt-heading").textContent = "后台便条";
  byId("note").textContent = mission.line;
  byId("help").textContent = mission.hint + (mission.group === 1 || mission.group === 2
    ? " 角色代词：" + cast.map((actor) => `${actor.name}（${actor.pronouns}）`).join("、") + "。"
    : "");
  byId("items").replaceChildren(...shuffle(mission.set, mission, 13).map(makeItem));
  byId("cast").replaceChildren(...shuffle(cast, mission, 71).map((actor) => actors[actor.id]));
  Object.values(actors).forEach((actor) => actor.classList.remove("reacting"));
  if (complete(turn) && !feedback) feedback = ["right", attempt.assisted ? "交接完成。稍后换张便条再练。" : "交接完成，可以继续啦！"];
  if (attempt.tried.length && !feedback) feedback = ["wrong", "再读一遍便条，核对道具、角色和先后顺序。"];
  renderActions(turn);
}

function renderActions(turn) {
  const { mission, attempt } = turn;
  const done = complete(turn);
  const delivered = mission.delivery.slice(0, attempt.step);
  const steps = mission.delivery.map((_, index) => {
    const chip = document.createElement("span");
    chip.className = "step";
    chip.textContent = "第 " + (index + 1) + " 次交接";
    if (index < attempt.step) {
      const item = delivered[index];
      chip.textContent = item.prop + " → " + cast.find(actor => actor.id === item.actor).name + " ✓";
      chip.lang = "en";
    }
    chip.dataset.state = index < attempt.step ? "done" : index === attempt.step ? "active" : "";
    return chip;
  });
  byId("steps").replaceChildren(...steps);
  byId("hint").disabled = done;
  byId("hint").setAttribute("aria-expanded", String(attempt.hintOpen));
  byId("hint").textContent = attempt.hintOpen ? "收起提示" : "中文提示";
  byId("help").hidden = !attempt.hintOpen;
  byId("next").hidden = !done;
  const carry = byId("carry-status");
  carry.lang = attempt.choice ? "en" : "zh-CN";
  carry.textContent = done ? "任务完成" : attempt.choice ? `已拿起 ${attempt.choice}` : "先点一件戏服";
  for (const node of byId("items").children) {
    const sent = delivered.some(({ prop }) => prop === node.dataset.prop);
    node.disabled = done || sent;
    node.classList.toggle("is-delivered", sent);
    node.setAttribute("aria-pressed", String(node.dataset.prop === attempt.choice));
  }
  for (const actor of Object.values(actors)) {
    actor.disabled = done;
    actor.classList.toggle("suggested", Boolean(attempt.choice));
    const item = delivered.find(({ actor: id }) => id === actor.dataset.actor);
    const badge = actor.querySelector(".actor-badge");
    badge.classList.toggle("has-prop", Boolean(item));
    if (badge.dataset.prop !== (item?.prop ?? "")) {
      badge.dataset.prop = item?.prop ?? "";
      badge.replaceChildren(...(item ? [propIcon(item.prop)] : []));
    }
  }
  const status = byId("feedback");
  status.dataset.kind = feedback?.[0] ?? "";
  status.textContent = feedback?.[1] ?? (attempt.choice ? "点一只怪兽交接。" : "点戏服，再点收件的怪兽。");
}

function showEnd() {
  const group = state.chapter;
  const chapter = chapters[group];
  const reviewing = state.view === "review";
  const session = state.review;
  const copy = document.createElement("p");
  const actions = document.createElement("div");
  actions.className = "end-actions";
  if (reviewing) {
    byId("task-label").textContent = "换题回练";
    byId("prompt-heading").textContent = session ? "这轮回练完成" : "换张便条再练";
    copy.textContent = session ? `独立完成 ${session.clean} / ${session.queue.length} 关。还有 ${pendingCount()} 关待巩固。`
      : `答错或看过中文提示的任务会进入待巩固。也可以练本章的 12 张新便条。`;
    if (pendingCount()) actions.append(button(`练待巩固的 ${pendingCount()} 关`, "primary", () => startReview("pending")));
    actions.append(button(`练「${chapter.short}」的新题`, pendingCount() ? "shell-button" : "primary", () => startReview("chapter")));
    actions.append(button("返回主线", "shell-button", toggleReview));
  } else {
    byId("task-label").textContent = chapter.name;
    byId("prompt-heading").textContent = "本章交接完成";
    copy.textContent = `已拿到「${chapter.pin}」。打开通行证可以回看本章的实用句。`;
    if (group + 1 < chapters.length) {
      actions.append(button("下一章", "primary", () => {
        state.chapter += 1;
        changeTurn();
      }));
    }
    actions.append(button("练本章的新题", "shell-button", () => {
      state.view = "review";
      startReview("chapter");
    }));
    actions.append(button("查看通行证", "shell-button", openPasses));
  }
  byId("mission-end").replaceChildren(copy, actions);
  byId("cast").replaceChildren(...Object.values(actors));
  for (const actor of Object.values(actors)) {
    actor.disabled = true;
    actor.classList.remove("suggested", "reacting");
    const badge = actor.querySelector(".actor-badge");
    badge.classList.remove("has-prop");
    badge.dataset.prop = "";
    badge.replaceChildren();
  }
}

function render() {
  const turn = currentTurn();
  renderOverview(turn);
  for (const id of ["note", "audio", "prompt-bottom", "tray"]) byId(id).hidden = !turn;
  byId("mission-end").hidden = Boolean(turn);
  if (turn) renderTurn(turn);
  else {
    byId("help").hidden = true;
    showEnd();
  }
}

function stopSpeaking() {
  speakingToken += 1;
  window.speechSynthesis?.cancel();
  byId("voice").hidden = true;
}

function stopFlight() {
  const animation = activeFlight;
  if (!animation) return;
  activeFlight = null;
  animation.cancel();
}

function changeTurn() {
  stopSpeaking();
  stopFlight();
  feedback = null;
  persist();
  render();
  const heading = byId("prompt-heading");
  heading.focus({ preventScroll: true });
  const rect = heading.getBoundingClientRect();
  if (rect.top < 0 || rect.bottom > innerHeight) heading.scrollIntoView({ block: "start" });
}

function fly(prop, target) {
  const item = Array.from(byId("items").children).find((node) => node.dataset.prop === prop);
  const actor = actors[target];
  const source = item.querySelector("canvas").getBoundingClientRect();
  const dest = actor.querySelector(".actor-badge").getBoundingClientRect();
  if (!source.width || !dest.width || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  stopFlight();
  const sprite = propIcon(prop);
  const size = Math.min(source.width, source.height);
  sprite.className = "flight";
  Object.assign(sprite.style, {
    top: `${source.top + (source.height - size) / 2}px`,
    left: `${source.left + (source.width - size) / 2}px`,
    width: `${size}px`, height: `${size}px`
  });
  document.body.append(sprite);
  const x = dest.left + dest.width / 2 - source.left - source.width / 2;
  const y = dest.top + dest.height / 2 - source.top - source.height / 2;
  const animation = sprite.animate([
    { transform: "translate(0, 0) scale(1)" },
    { transform: `translate(${x * .46}px, ${y * .46 - 24}px) rotate(-12deg) scale(.88)`, offset: .48 },
    { transform: `translate(${x}px, ${y}px) rotate(10deg) scale(.63)` }
  ], { duration: 320, easing: "ease-out" });
  activeFlight = animation;
  const badge = actor.querySelector(".actor-badge");
  badge.classList.add("awaiting-flight");
  animation.finished.then(() => {
    badge.classList.remove("awaiting-flight");
    actor.classList.remove("reacting");
    requestAnimationFrame(() => {
      if (animation === activeFlight) actor.classList.add("reacting");
    });
  }).catch(() => badge.classList.remove("awaiting-flight"))
    .finally(() => {
      sprite.remove();
      if (animation === activeFlight && animation.playState !== "finished") activeFlight = null;
    });
}

const missionKey = (mission) => `${mission.group}:${mission.index}`;
const variationOf = (mission) => Number(mission.review);

function addPending(mission) {
  state.pending[missionKey(mission)] = variationOf(mission);
}

function selectProp(prop, keyboard) {
  const turn = currentTurn();
  if (!turn || complete(turn)) return;
  turn.attempt.choice = turn.attempt.choice === prop ? null : prop;
  feedback = null;
  persist();
  renderActions(turn);
  if (keyboard && turn.attempt.choice) byId("cast").querySelector(".actor").focus();
}

function deliver(actor) {
  const turn = currentTurn();
  if (!turn || complete(turn)) return;
  const { mission, attempt } = turn;
  const prop = attempt.choice;
  if (!prop) {
    feedback = ["info", "先在戏服架点选一件道具。"];
    renderActions(turn);
    return;
  }
  const target = mission.delivery[attempt.step];
  const propMatches = prop === target.prop;
  const actorMatches = actor === target.actor;
  if (!propMatches || !actorMatches) {
    const pair = `${attempt.step}:${prop}:${actor}`;
    if (attempt.tried.includes(pair)) return;
    attempt.tried.push(pair);
    attempt.assisted = true;
    addPending(mission);
    const clue = mission.delivery.slice(attempt.step + 1).some((item) => item.prop === prop && item.actor === actor)
      ? "这组排在后面。先找便条里要先交哪一件。"
      : propMatches ? "道具选对了。再看看这件要交给谁。" : "再看便条里道具的名称和颜色。";
    feedback = ["wrong", clue];
  } else {
    attempt.step += 1;
    attempt.choice = null;
    const done = complete(turn);
    if (done && state.view === "review" && !attempt.assisted) {
      delete state.pending[missionKey(mission)];
      state.review.clean += 1;
    }
    feedback = ["right", done ? (attempt.assisted ? "交接完成。稍后换张便条再练。" : "交接完成，可以继续啦！") : "送达第 " + attempt.step + " 件。照便条再送下一件。"];
  }
  persist();
  renderOverview(turn);
  renderActions(turn);
  if (propMatches && actorMatches) fly(prop, actor);
}

function toggleReview() {
  if (state.view === "main") {
    state.view = "review";
    if (state.review && state.review.cursor >= state.review.queue.length) state.review = null;
  } else state.view = "main";
  changeTurn();
}

function startReview(mode) {
  const queue = mode === "chapter"
    ? propSets.map((_, index) => [state.chapter, index, true])
    : Object.keys(state.pending).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((key) => [...key.split(":").map(Number), !state.pending[key]]);
  if (!queue.length) return;
  state.view = "review";
  state.review = { queue, cursor: 0, attempt: freshAttempt(), clean: 0 };
  changeTurn();
}

function openPasses() {
  const entries = chapters.map((chapter, index) => {
    const unlocked = count(index) === roundSize;
    const entry = document.createElement(unlocked ? "details" : "div");
    entry.className = "pass";
    const line = document.createElement(unlocked ? "summary" : "div");
    line.className = "pass-line";
    const star = document.createElement("span");
    star.textContent = unlocked ? "✦" : String(index + 1);
    star.style.background = chapter.color;
    star.setAttribute("aria-hidden", "true");
    const progress = document.createElement("span");
    progress.textContent = unlocked ? "已获得" : `${count(index)} / ${roundSize}`;
    line.append(star, document.createTextNode(chapter.pin), progress);
    entry.append(line);
    if (unlocked) {
      const recap = document.createElement("p");
      recap.lang = "en";
      recap.textContent = chapter.recap;
      entry.append(recap);
    }
    return entry;
  });
  byId("pin-list").replaceChildren(...entries);
  byId("pins").showModal();
}

function speak(speed) {
  const turn = currentTurn();
  if (!turn) return;
  stopSpeaking();
  const status = byId("voice");
  const synth = window.speechSynthesis;
  const unavailable = () => {
    status.hidden = false;
    status.textContent = "当前设备无法朗读，可以直接读便条。";
  };
  if (!synth || typeof SpeechSynthesisUtterance === "undefined") return unavailable();
  const token = speakingToken;
  const utterance = new SpeechSynthesisUtterance(turn.mission.line);
  const voice = synth.getVoices().find((item) => item.lang === "en-GB") ?? synth.getVoices().find((item) => /^en[-_]/i.test(item.lang));
  utterance.lang = voice?.lang ?? "en-GB";
  utterance.rate = speed;
  if (voice) utterance.voice = voice;
  utterance.onstart = () => {
    if (token !== speakingToken) return;
    status.hidden = false;
    status.textContent = "正在朗读便条。";
  };
  utterance.onerror = (event) => {
    if (token === speakingToken && !["canceled", "interrupted"].includes(event.error)) unavailable();
  };
  utterance.onend = () => {
    if (token === speakingToken) status.hidden = true;
  };
  synth.speak(utterance);
}

byId("hint").addEventListener("click", () => {
  const turn = currentTurn();
  if (!turn || complete(turn)) return;
  const { mission, attempt } = turn;
  attempt.hintOpen = !attempt.hintOpen;
  if (attempt.hintOpen) {
    attempt.assisted = true;
    addPending(mission);
  }
  persist();
  renderOverview(turn);
  renderActions(turn);
});

byId("next").addEventListener("click", (event) => {
  const turn = currentTurn();
  if (!turn || !complete(turn) || event.detail > 1) return;
  const progress = state.view === "review" ? state.review : state.progress[state.chapter];
  progress.cursor += 1;
  progress.attempt = freshAttempt();
  changeTurn();
});

byId("review").addEventListener("click", toggleReview);
byId("pins-open").addEventListener("click", openPasses);
byId("pins-close").addEventListener("click", () => byId("pins").close());
byId("say").addEventListener("click", () => speak(.95));
byId("slow").addEventListener("click", () => speak(.75));
matchMedia("(max-width: 670px)").addEventListener("change", () => renderOverview(currentTurn()));
window.addEventListener("pagehide", stopSpeaking);
render();
