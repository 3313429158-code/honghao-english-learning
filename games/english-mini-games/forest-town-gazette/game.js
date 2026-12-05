"use strict";

const $ = (id) => document.getElementById(id);
const saveKey = "forest-town-gazette-v1";
const original = (report) => report.slots.map((slot) => slot.wrong[0]);
const newDraft = (report) => ({ values: original(report), slot: 0, assisted: false, hint: false, checked: false, printed: false });

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(saveKey));
    if (saved && chapters[saved.chapter] && Array.isArray(saved.main) &&
        (saved.main.length === 5 || saved.main.length === chapters.length) && saved.pending) {
      while (saved.main.length < chapters.length) saved.main.push({ index: 0, draft: null });
      return saved;
    }
  } catch {
    // The game stays playable if the browser blocks local storage.
  }
  return {
    chapter: 0,
    view: "main",
    seed: Math.floor(Math.random() * 0x100000000),
    main: chapters.map(() => ({ index: 0, draft: null })),
    pending: {},
    review: null
  };
}

const state = loadState();
let feedback = null;
let tokenNodes = [];
let visibleOptions = [];
let optionSlot = -1;
let voiceGeneration = 0;

function save() {
  try {
    localStorage.setItem(saveKey, JSON.stringify(state));
  } catch {
    document.querySelector("footer").textContent = "当前浏览器无法保存进度。关闭页面后将重新开始。";
  }
}

function current() {
  const reviewing = state.view === "review";
  const progress = reviewing ? state.review : state.main[state.chapter];
  const reference = reviewing ? progress?.queue[progress.index] : [state.chapter, progress.index, false];
  if (!reference || reference[1] === chapterSize) return null;
  const report = makeReport(...reference);
  progress.draft ??= newDraft(report);
  return { report, draft: progress.draft, progress };
}

function completed(group) {
  const main = state.main[group];
  return main.index + Number(main.index < chapterSize && Boolean(main.draft?.printed));
}

const badgeCount = () => chapters.filter((_, index) => completed(index) === chapterSize).length;
const due = () => Object.keys(state.pending).length;
const reportKey = (report) => `${report.group}:${report.index}`;

function button(text, className, callback) {
  const element = document.createElement("button");
  element.type = "button";
  element.textContent = text;
  element.className = className;
  if (callback) element.addEventListener("click", callback);
  return element;
}

const tabs = chapters.map((chapter, group) => {
  const tab = button("", "chapter-tab", () => {
    if (state.view === "main" && state.chapter === group) return;
    state.chapter = group;
    state.view = "main";
    advanceView();
  });
  tab.style.setProperty("--chapter-color", chapter.color);
  tab.setAttribute("aria-label", `第 ${group + 1} 章 ${chapter.title}`);
  const number = document.createElement("span");
  number.className = "tab-index";
  number.setAttribute("aria-hidden", "true");
  const full = document.createElement("span");
  full.className = "tab-full";
  full.textContent = chapter.title;
  const short = document.createElement("span");
  short.className = "tab-short";
  short.textContent = chapter.short;
  tab.append(number, full, short);
  return tab;
});
$("chapters").replaceChildren(...tabs);

function renderOverview(turn) {
  const group = turn?.report.group ?? state.chapter;
  const chapter = chapters[group];
  const reviewing = state.view === "review";
  tabs.forEach((tab, index) => {
    tab.firstElementChild.textContent = completed(index) === chapterSize ? "✓" : String(index + 1);
    if (index === group && !reviewing) tab.setAttribute("aria-current", "step");
    else tab.removeAttribute("aria-current");
  });
  $("pending").textContent = due();
  $("badges").textContent = badgeCount();
  $("review-toggle").setAttribute("aria-pressed", String(reviewing));
  $("chapter").textContent = chapter.title;
  $("goal").textContent = chapter.goal;
  $("room").textContent = chapter.room;
  const art = $("scene-art");
  if (art.dataset.room !== chapter.scene) {
    art.dataset.room = chapter.scene;
    art.src = `${chapter.scene}.webp`;
  }
  const progress = $("progress");
  const review = state.review;
  progress.max = reviewing && review ? review.queue.length : chapterSize;
  progress.value = reviewing && review ? review.index + Number(Boolean(turn?.draft.printed)) : completed(group);
  $("progress-label").textContent = `${progress.value} / ${progress.max} 已完成`;
  $("scene").classList.toggle("printed", Boolean(turn?.draft.printed));
}

function orderOptions(report, slotIndex) {
  const slot = report.slots[slotIndex];
  const options = [slot.answer, ...slot.wrong];
  let seed = state.seed ^ (report.group * 2549) ^ (report.index * 1181) ^
    (Number(report.variant) * 15923) ^ ((slotIndex + 1) * 83537);
  for (let i = options.length - 1; i > 0; i--) {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    const j = (seed >>> 0) % (i + 1);
    [options[i], options[j]] = [options[j], options[i]];
  }
  return options;
}

function createDraft(turn) {
  tokenNodes = [];
  optionSlot = -1;
  const fragments = turn.report.draft.map((part) => {
    if (typeof part === "string") return document.createTextNode(part);
    const index = tokenNodes.length;
    const token = button("", "token", () => focusSlot(index));
    token.dataset.slot = index;
    tokenNodes.push(token);
    return token;
  });
  $("draft").replaceChildren(...fragments);
}

function updateOptions(turn) {
  const { report, draft } = turn;
  if (draft.printed) return;
  $("option-label").textContent = `替换「${slotLabels[report.slots[draft.slot].key]}」`;
  if (optionSlot !== draft.slot) {
    optionSlot = draft.slot;
    const options = orderOptions(report, draft.slot);
    visibleOptions = options.map((text) => {
      const node = button(text, "option", () => replaceWord(text));
      node.lang = "en";
      return node;
    });
    $("options").style.setProperty("--columns", visibleOptions.length);
    $("options").replaceChildren(...visibleOptions);
  }
  for (const option of visibleOptions) {
    option.setAttribute("aria-pressed", String(option.textContent === draft.values[draft.slot]));
  }
}

function renderDraft(turn) {
  const { draft, report } = turn;
  let slotIndex = 0;
  for (const part of report.draft) {
    if (typeof part === "string") continue;
    const node = tokenNodes[slotIndex];
    const term = draft.values[slotIndex];
    node.textContent = term;
    node.setAttribute("aria-label", `${slotLabels[part.key]}：${term}`);
    node.setAttribute("aria-pressed", String(!draft.printed && slotIndex === draft.slot));
    node.disabled = draft.printed;
    if (draft.printed) node.dataset.state = "right";
    else if (draft.checked && term !== part.answer) node.dataset.state = "wrong";
    else delete node.dataset.state;
    slotIndex += 1;
  }
  if (report.evidence) {
    [...$("source-choices").children].forEach((source,index) => {
      source.disabled = draft.printed;
      source.setAttribute("aria-pressed", String(draft.source === index));
      source.dataset.state = draft.printed && draft.source === index ? "right" :
        draft.sourceWrong && draft.source === index ? "wrong" : "";
    });
  }
  $("draft-count").textContent = draft.printed ? "已核对" : `可改 ${report.slots.length} 处`;
  $("replacement").hidden = draft.printed;
  $("hint").setAttribute("aria-expanded", String(draft.hint));
  $("hint").textContent = draft.hint ? "收起提示" : "中文提示";
  $("hint-text").hidden = !draft.hint || draft.printed;
  $("restore").disabled = draft.printed || draft.values.every((item, index) => item === original(report)[index]);
  $("print-label").textContent = draft.printed ? "下一条公告" : "送去印刷";
  const status = $("feedback");
  status.hidden = !feedback;
  status.dataset.kind = feedback?.[0] ?? "";
  status.textContent = feedback?.[1] ?? "";
  updateOptions(turn);
}

function renderReport(turn) {
  const { report, draft } = turn;
  $("turn-label").textContent = state.view === "main" ? `第 ${report.index + 1} / ${chapterSize} 条公告` :
    `回练 ${state.review.index + 1} / ${state.review.queue.length}`;
  $("turn-title").textContent = report.evidence ? "哪条消息可以刊登？" : "目击记录";
  $("evidence").hidden = Boolean(report.evidence);
  $("evidence").textContent = report.evidence ? "" : report.source;
  $("sources").hidden = !report.evidence;
  $("source-choices").replaceChildren(...(report.evidence ?? []).map((line,index) => {
    const source = button(line, "source-note", () => {
      draft.source = index;
      draft.sourceWrong = false;
      feedback = null;
      save();
      renderDraft(turn);
    });
    source.lang = "en";
    return source;
  }));
  $("hint-text").textContent = report.hint;
  if (!feedback && draft.printed) {
    feedback = ["right", draft.assisted ? "公告已刊印。这条稿件已加入换稿回练。" : "事实核对无误，公告已刊印！"];
  } else if (!feedback && draft.sourceWrong) {
    feedback = ["wrong", "这条是推测或旧计划。找找后来真正发生的事。"];
  } else if (!feedback && draft.checked) {
    feedback = ["wrong", "草稿保留了你刚才改过的词。再核对标出的部分。"];
  }
  createDraft(turn);
  renderDraft(turn);
}

function renderEnd() {
  const group = state.chapter;
  const chapter = chapters[group];
  const reviewing = state.view === "review";
  const session = state.review;
  const copy = document.createElement("p");
  copy.className = "end-copy";
  const actions = document.createElement("div");
  actions.className = "end-actions";
  if (reviewing) {
    $("turn-label").textContent = "换稿回练";
    $("turn-title").textContent = session ? "本轮回练完成" : "换一条记录再练";
    copy.textContent = session ? `独立完成 ${session.clean} / ${session.queue.length} 条。还有 ${due()} 条待巩固。`
      : "改错或看过中文提示的公告会进入待巩固。也可以练当前章的 12 条新公告。";
    if (due()) actions.append(button(`练待巩固的 ${due()} 条`, "primary", () => startReview(true)));
    actions.append(button(`练「${chapter.short}」新稿`, due() ? "subtle" : "primary", () => startReview(false)));
    actions.append(button("返回值班", "subtle", toggleReview));
  } else {
    $("turn-label").textContent = chapter.title;
    $("turn-title").textContent = "本章公告已印完";
    copy.textContent = `已解锁「${chapter.badge}」。可以在纪念册里回看本章例句。`;
    if (group + 1 < chapters.length) actions.append(button("下一章", "primary", () => {
      state.chapter += 1;
      advanceView();
    }));
    actions.append(button("练本章的新稿", "subtle", () => startReview(false)));
    actions.append(button("打开纪念册", "subtle", openArchive));
  }
  $("end").replaceChildren(copy, actions);
}

function render() {
  const turn = current();
  renderOverview(turn);
  for (const id of ["evidence", "audio", "editing"]) $(id).hidden = !turn;
  $("end").hidden = Boolean(turn);
  $("sources").hidden = !turn?.report.evidence;
  if (turn) renderReport(turn);
  else renderEnd();
}

function stopVoice() {
  voiceGeneration += 1;
  window.speechSynthesis?.cancel();
  $("voice").hidden = true;
}

function advanceView() {
  stopVoice();
  feedback = null;
  $("scene").classList.remove("printing");
  render();
  save();
  const heading = $("turn-title");
  heading.focus({ preventScroll: true });
  const box = heading.getBoundingClientRect();
  if (box.top < 0 || box.bottom > innerHeight) heading.scrollIntoView({ block: "start" });
}

function focusSlot(index) {
  const turn = current();
  if (!turn || turn.draft.printed) return;
  turn.draft.slot = index;
  renderDraft(turn);
  save();
}

function replaceWord(text) {
  const turn = current();
  if (!turn || turn.draft.printed) return;
  const { draft } = turn;
  draft.values[draft.slot] = text;
  draft.checked = false;
  feedback = null;
  renderDraft(turn);
  save();
}

function toggleReview() {
  state.view = state.view === "main" ? "review" : "main";
  if (state.view === "review" && state.review?.index >= state.review?.queue.length) state.review = null;
  advanceView();
}

function startReview(pendingOnly) {
  const queue = pendingOnly
    ? Object.keys(state.pending).sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((key) => [...key.split(":").map(Number), !state.pending[key]])
    : Array.from({ length: chapterSize }, (_, index) => [state.chapter, index, true]);
  if (!queue.length) return;
  state.view = "review";
  state.review = { queue, index: 0, draft: null, clean: 0 };
  advanceView();
}

function handlePrint(event) {
  const turn = current();
  if (!turn) return;
  const { draft, report, progress } = turn;
  if (draft.printed) {
    if (event.detail > 1) return;
    progress.index += 1;
    progress.draft = null;
    advanceView();
    return;
  }
  if (report.evidence && draft.source !== report.confirmed) {
    if (draft.source == null) feedback = ["wrong", "先选一句可以用作证据的记录，再核对稿件。"];
    else {
      draft.sourceWrong = true;
      draft.assisted = true;
      state.pending[reportKey(report)] = report.variant;
      feedback = ["wrong", "这条是推测或旧计划。找找后来真正发生的事。"];
    }
    save();
    renderOverview(turn);
    renderDraft(turn);
    return;
  }
  const wrong = report.slots.findIndex((slot, index) => slot.answer !== draft.values[index]);
  if (wrong >= 0) {
    draft.checked = true;
    draft.assisted = true;
    draft.slot = wrong;
    state.pending[reportKey(report)] = report.variant;
    feedback = ["wrong", `先别印。再回目击记录核对「${slotLabels[report.slots[wrong].key]}」。`];
  } else {
    draft.checked = false;
    draft.printed = true;
    if (state.view === "review" && !draft.assisted) {
      delete state.pending[reportKey(report)];
      state.review.clean += 1;
    }
    feedback = ["right", draft.assisted ? "公告已刊印。这条稿件已加入换稿回练。" : "事实核对无误，公告已刊印！"];
    $("scene").classList.add("printing");
  }
  save();
  renderOverview(turn);
  renderDraft(turn);
}

function speak(rate) {
  const turn = current();
  if (!turn) return;
  stopVoice();
  const status = $("voice");
  const unavailable = () => {
    status.hidden = false;
    status.textContent = "当前设备无法朗读，可以直接读目击记录。";
  };
  const synth = window.speechSynthesis;
  if (!synth || typeof SpeechSynthesisUtterance === "undefined") return unavailable();
  const generation = voiceGeneration;
  const utterance = new SpeechSynthesisUtterance(turn.report.source);
  const all = synth.getVoices();
  const selected = all.find((voice) => voice.lang === "en-GB") ?? all.find((voice) => /^en[-_]/i.test(voice.lang));
  utterance.lang = selected?.lang ?? "en-GB";
  utterance.rate = rate;
  if (selected) utterance.voice = selected;
  utterance.onstart = () => {
    if (generation !== voiceGeneration) return;
    status.hidden = false;
    status.textContent = "正在朗读英文。";
  };
  utterance.onerror = ({ error }) => {
    if (generation === voiceGeneration && !["canceled", "interrupted"].includes(error)) unavailable();
  };
  utterance.onend = () => {
    if (generation === voiceGeneration) status.hidden = true;
  };
  synth.speak(utterance);
}

function openArchive() {
  const items = chapters.map((chapter, index) => {
    const unlocked = completed(index) === chapterSize;
    const item = document.createElement(unlocked ? "details" : "div");
    item.className = "badge";
    const heading = document.createElement(unlocked ? "summary" : "div");
    heading.className = "badge-head";
    const icon = document.createElement("span");
    icon.className = "badge-icon";
    icon.style.backgroundColor = chapter.color;
    icon.textContent = unlocked ? "✦" : String(index + 1);
    icon.setAttribute("aria-hidden", "true");
    const status = document.createElement("span");
    status.className = "badge-state";
    status.textContent = unlocked ? "已解锁" : `${completed(index)} / ${chapterSize}`;
    heading.append(icon, document.createTextNode(chapter.badge), status);
    item.append(heading);
    if (unlocked) {
      const example = document.createElement("p");
      example.lang = "en";
      example.textContent = chapter.example;
      item.append(example);
    }
    return item;
  });
  $("archive-items").replaceChildren(...items);
  $("archive").showModal();
}

$("hint").addEventListener("click", () => {
  const turn = current();
  if (!turn || turn.draft.printed) return;
  const { report, draft } = turn;
  draft.hint = !draft.hint;
  if (draft.hint) {
    draft.assisted = true;
    state.pending[reportKey(report)] = report.variant;
  }
  save();
  renderOverview(turn);
  renderDraft(turn);
});

$("restore").addEventListener("click", () => {
  const turn = current();
  if (!turn || turn.draft.printed) return;
  turn.draft.values = original(turn.report);
  turn.draft.checked = false;
  feedback = null;
  save();
  renderDraft(turn);
});
$("print").addEventListener("click", handlePrint);
$("review-toggle").addEventListener("click", toggleReview);
$("read").addEventListener("click", () => speak(.95));
$("slow").addEventListener("click", () => speak(.75));
$("archive-open").addEventListener("click", openArchive);
$("archive-close").addEventListener("click", () => $("archive").close());
window.addEventListener("pagehide", stopVoice);
render();
