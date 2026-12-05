"use strict";

const $ = (id) => document.getElementById(id);
const frames = [0, 1, 2, 3];
const phases = ["cut", "dub", "build", "write", "show"];
const names = ["剪辑台", "配音间", "连句台", "画外一幕", "放映厅"];
const saveKey = "frame-by-frame-studio-v1";
const makeRecord = () => ({
  view: "cut", order: [], undo: [], cut: false,
  lines: [null, null, null, null], shot: 0, dubbed: false,
  beat: 0, sentences: [{ tiles: [], done: false }, { tiles: [], done: false }],
  needRetake: false, writing: "", checks: [false, false], finished: false
});

function readState() {
  try {
    const previous = JSON.parse(localStorage.getItem(saveKey));
    if (previous && films[previous.film] && [0, 1].includes(previous.take) && previous.records && previous.words) return previous;
  } catch {
    // Local storage can be unavailable in a private session.
  }
  return { film: 0, take: 0, records: {}, words: {} };
}
const state = readState();
let selected = null;
let feedback = null;
let checked = false;
let sentenceHelp = false;
let showFrame = 0;
let playTimer = 0;
let speechRequest = 0;
let wordQuiz = false;
let wordFeedback = "";
let wordSolved = false;
let wordAnswerOrder = [];

function save() {
  try {
    localStorage.setItem(saveKey, JSON.stringify(state));
    return true;
  } catch {
    document.querySelector(".footer").textContent = "当前浏览器无法保存进度。关闭页面后需要重新开始。";
    return false;
  }
}

const film = () => films[state.film];
const key = (index = state.film, take = state.take) => `${films[index].id}:${take}`;
const reel = () => state.records[key()] ??= makeRecord();
const lines = () => film().lines[state.take];
const currentBeat = () => film().beats[state.take * 2 + reel().beat];
const currentWord = () => state.words[film().id] ??= { cursor: 0, errors: 0 };

function byteSeed(text) {
  return Array.from(text).reduce((seed, char) => Math.imul(seed ^ char.charCodeAt(0), 16777619), 2166136261) >>> 0;
}

function shuffle(items, salt) {
  const result = [...items];
  let seed = byteSeed(salt);
  for (let at = result.length - 1; at > 0; at--) {
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    const next = (seed >>> 0) % (at + 1);
    [result[at], result[next]] = [result[next], result[at]];
  }
  return result;
}

function node(tag, className, text) {
  const item = document.createElement(tag);
  if (className) item.className = className;
  if (text !== undefined) item.textContent = text;
  return item;
}

function button(label, className, action) {
  const item = node("button", className, label);
  item.type = "button";
  if (action) item.addEventListener("click", action);
  return item;
}

function art(index, shot) {
  const movie = films[index];
  const panel = node("span", "frame-art");
  panel.dataset.frame = shot;
  if (shot === 3 && movie.lastImage) {
    panel.classList.add("single-frame");
    panel.style.setProperty("--atlas", `url("${movie.lastImage}")`);
  } else {
    panel.style.setProperty("--atlas", `url("${movie.id}.webp")`);
  }
  panel.setAttribute("role", "img");
  panel.setAttribute("aria-label", movie.shots[shot]);
  return panel;
}

function highest(record) {
  if (record.finished) return 4;
  if (record.sentences.every((part) => part.done)) return 3;
  if (record.dubbed) return 2;
  if (record.cut) return 1;
  return 0;
}

function updateProduction() {
  $("studio").style.setProperty("--film", film().color);
  $("studio").dataset.view = reel().view;
  $("episode").textContent = film().title;
  $("take-name").textContent = state.take ? "第二拍" : "主拍";
  const available = highest(reel());
  const options = phases.map((stage, index) => {
    const item = node("option", "", names[index]);
    item.value = stage;
    item.disabled = index > available;
    item.selected = stage === reel().view;
    return item;
  });
  $("tool-select").replaceChildren(...options);
}

function updateFeedback() {
  const status = $("status");
  status.dataset.kind = feedback?.[0] ?? "";
  status.textContent = feedback?.[1] ?? "";
}

function stopVoice() {
  speechRequest += 1;
  window.speechSynthesis?.cancel();
  for (const id of ["voice", "word-voice"]) {
    const label = $(id);
    if (label) label.hidden = true;
  }
}

function say(content, statusId = "voice") {
  stopVoice();
  const status = $(statusId);
  const fallback = () => {
    status.hidden = false;
    status.textContent = "当前设备无法朗读，可以直接读英文。";
  };
  const synth = window.speechSynthesis;
  if (!synth || typeof SpeechSynthesisUtterance === "undefined") return fallback();
  const request = speechRequest;
  const line = new SpeechSynthesisUtterance(content);
  const voices = synth.getVoices();
  const voice = voices.find((voice) => voice.lang === "en-GB") ?? voices.find((voice) => /^en[-_]/i.test(voice.lang));
  line.lang = voice?.lang ?? "en-GB";
  line.rate = .91;
  if (voice) line.voice = voice;
  line.onstart = () => {
    if (request !== speechRequest) return;
    status.hidden = false;
    status.textContent = "正在朗读英文。";
  };
  line.onerror = ({ error }) => {
    if (request === speechRequest && !["canceled", "interrupted"].includes(error)) fallback();
  };
  line.onend = () => {
    if (request === speechRequest) status.hidden = true;
  };
  synth.speak(line);
}

function cancelPlayback() {
  clearInterval(playTimer);
  playTimer = 0;
}

function switchTo(stage, focus = true) {
  stopVoice();
  cancelPlayback();
  const record = reel();
  record.view = stage;
  selected = null;
  checked = false;
  feedback = null;
  sentenceHelp = false;
  if (stage === "show") showFrame = 0;
  save();
  render();
  if (focus) $("work-heading").focus({ preventScroll: true });
}

function mount(stage) {
  $("workroom").replaceChildren($(`${stage}-template`).content.cloneNode(true));
}

function openLibrary() {
  const cards = films.map((movie, index) => {
    const card = node("article", "film-card");
    const own = [state.records[key(index, 0)], state.records[key(index, 1)]];
    const info = own[0]?.finished ? "主拍已成片" : own[0] ? "主拍制作中" : "待开拍";
    const status = own[1]?.finished ? `${info} · 第二拍已成片` : own[1] ? `${info} · 第二拍制作中`
      : own[0]?.needRetake ? `${info} · 可换句再练` : info;
    const actions = node("div");
    for (const take of [0, 1]) actions.append(button(take ? "换台词再拍" : "主拍", "outline", () => {
      $("library").close();
      state.film = index;
      state.take = take;
      switchTo(reel().view);
    }));
    card.append(art(index, 0), node("h3", "", movie.title), node("p", "", status), actions);
    return card;
  });
  $("film-list").replaceChildren(...cards);
  $("library").showModal();
}

function cutOrder() {
  const record = reel();
  if (!record.order.length) {
    record.order = shuffle(frames, `${key()}:frames`);
    if (record.order.every((index, position) => index === position)) record.order.reverse();
  }
  return record.order;
}

function renderStrip(focusIndex) {
  const record = reel();
  const order = cutOrder();
  const shots = order.map((frame, index) => {
    const shot = button("", "shot", () => swapShot(index));
    shot.dataset.slot = index;
    shot.dataset.frame = frame;
    shot.setAttribute("aria-label", `第 ${index + 1} 格，${film().shots[frame]}`);
    shot.setAttribute("aria-pressed", String(selected === index));
    shot.disabled = record.cut;
    if (record.cut) shot.dataset.state = "correct";
    else if (checked && index !== frame) shot.dataset.state = "retry";
    const marker = node("span", "shot-index", String(index + 1));
    marker.setAttribute("aria-hidden", "true");
    shot.append(art(state.film, frame), marker);
    return shot;
  });
  $("strip").replaceChildren(...shots);
  $("undo").disabled = !record.undo.length || record.cut;
  $("proceed").firstChild.textContent = record.cut ? "去配音 " : "核对镜头 ";
  updateFeedback();
  if (focusIndex !== undefined && !shots[focusIndex].disabled) shots[focusIndex].focus({ preventScroll: true });
}

function swapShot(index) {
  const record = reel();
  if (record.cut) return;
  if (selected === null || selected === index) {
    selected = selected === index ? null : index;
    feedback = selected === null ? null : ["info", "再点一格，就能交换。"];
  } else {
    const order = cutOrder();
    record.undo.push([...order]);
    if (record.undo.length > 40) record.undo.shift();
    [order[index], order[selected]] = [order[selected], order[index]];
    selected = null;
    checked = false;
    feedback = null;
    save();
  }
  renderStrip(index);
}

function editShots() {
  mount("cut");
  const record = reel();
  const script = film().scripts[state.take];
  $("narration").textContent = script;
  $("read-script").addEventListener("click", () => say(script));
  $("undo").addEventListener("click", () => {
    if (!record.undo.length || record.cut) return;
    record.order = record.undo.pop();
    selected = null;
    checked = false;
    feedback = null;
    save();
    renderStrip();
  });
  $("proceed").addEventListener("click", (event) => {
    if (record.cut) {
      if (event.detail <= 1) switchTo("dub");
      return;
    }
    const wrong = cutOrder().findIndex((value, index) => value !== index);
    if (wrong < 0) {
      record.cut = true;
      checked = false;
      feedback = ["right", "四格顺序正确，胶片剪好了！"];
      selected = null;
    } else {
      checked = true;
      record.needRetake = true;
      feedback = ["wrong", `从第 ${wrong + 1} 格开始，重新对照英文脚本。`];
      selected = null;
    }
    save();
    updateProduction();
    renderStrip();
  });
  if (record.cut) feedback = ["right", "胶片已剪好，可以去配音。"];
  renderStrip();
}

function renderDubbing(focusSlot) {
  const record = reel();
  const active = record.shot;
  const assigned = record.lines[active];
  const caption = node("p", "screen-caption", assigned === null ? "这格还没有台词" : lines()[assigned]);
  if (assigned !== null) caption.lang = "en";
  $("screening").replaceChildren(art(state.film, active), caption);
  const cuts = frames.map((frame) => {
    const marker = button(`第 ${frame + 1} 格`, "dub-shot", () => {
      record.shot = frame;
      feedback = null;
      stopVoice();
      save();
      renderDubbing(frame);
    });
    marker.setAttribute("aria-pressed", String(frame === active));
    marker.classList.toggle("is-set", record.lines[frame] !== null);
    if (checked && record.lines[frame] !== frame) marker.setAttribute("aria-label", `第 ${frame + 1} 格，台词待检查`);
    return marker;
  });
  $("dub-shots").replaceChildren(...cuts);
  if (focusSlot !== undefined) cuts[focusSlot].focus({ preventScroll: true });
  const choices = shuffle(frames, `${key()}:lines`).map((line) => {
    const choice = button(lines()[line], "line", () => {
      const old = record.lines.indexOf(line);
      if (old >= 0 && old !== active) record.lines[old] = null;
      record.lines[active] = line;
      checked = false;
      feedback = null;
      stopVoice();
      save();
      renderDubbing();
      $("lines").querySelector(`[data-line="${line}"]`).focus({ preventScroll: true });
    });
    choice.lang = "en";
    choice.dataset.line = line;
    choice.classList.toggle("is-used", record.lines.includes(line));
    choice.setAttribute("aria-pressed", String(assigned === line));
    choice.disabled = record.dubbed;
    return choice;
  });
  $("lines").replaceChildren(...choices);
  $("read-line").disabled = assigned === null;
  $("remove-line").disabled = assigned === null || record.dubbed;
  $("proceed").firstChild.textContent = record.dubbed ? "去连句 " : "核对台词 ";
  updateFeedback();
}

function dubShots() {
  mount("dub");
  const record = reel();
  $("read-line").addEventListener("click", () => {
    const line = record.lines[record.shot];
    if (line !== null) say(lines()[line]);
  });
  $("remove-line").addEventListener("click", () => {
    record.lines[record.shot] = null;
    checked = false;
    feedback = null;
    stopVoice();
    save();
    renderDubbing();
  });
  $("proceed").addEventListener("click", (event) => {
    if (record.dubbed) {
      if (event.detail <= 1) switchTo("build");
      return;
    }
    const missing = record.lines.findIndex((line) => line === null);
    if (missing >= 0) {
      record.shot = missing;
      feedback = ["info", `第 ${missing + 1} 格还没配台词。`];
    } else {
      const wrong = record.lines.findIndex((line, index) => line !== index);
      if (wrong < 0) {
        record.dubbed = true;
        checked = false;
        feedback = ["right", "四句台词都对上画面了！"];
      } else {
        record.shot = wrong;
        checked = true;
        record.needRetake = true;
        feedback = ["wrong", `先看第 ${wrong + 1} 格的动作，再想哪句话会出现在这里。`];
      }
    }
    stopVoice();
    save();
    updateProduction();
    renderDubbing();
  });
  if (record.dubbed) feedback = ["right", "台词已配好，可以去连句。"];
  renderDubbing();
}

function renderSentence() {
  const record = reel();
  const active = record.sentences[record.beat];
  const beat = currentBeat();
  const chunks = [...beat.parts, ...beat.extra];
  $("beat-number").textContent = `第 ${record.beat + 1} / 2 句`;
  $("meaning").textContent = beat.meaning;
  const rail = active.tiles.map((id, index) => {
    const word = button(chunks[id], "tile", (event) => {
      active.tiles.splice(index, 1);
      feedback = null;
      save();
      renderSentence();
      if (event.detail === 0) $("tiles").querySelector(`[data-chunk="${id}"]`).focus();
    });
    word.lang = "en";
    word.disabled = active.done;
    return word;
  });
  $("rail").replaceChildren(...(rail.length ? rail : [node("p", "", "点下面的词块，把句子接在这里。")]));
  const bank = shuffle(chunks.map((_, i) => i), `${key()}:beat:${record.beat}`).map((id) => {
    const word = button(chunks[id], "tile", (event) => {
      active.tiles.push(id);
      feedback = null;
      save();
      renderSentence();
      if (event.detail === 0) ($("tiles").querySelector("button:not(:disabled)") ?? $("proceed")).focus();
    });
    word.lang = "en";
    word.dataset.chunk = id;
    word.disabled = active.done || active.tiles.includes(id);
    return word;
  });
  $("tiles").replaceChildren(...bank);
  $("hint").setAttribute("aria-expanded", String(sentenceHelp));
  $("hint").textContent = sentenceHelp ? "收起线索" : "语法线索";
  $("hint-text").textContent = beat.tip;
  $("hint-text").hidden = !sentenceHelp;
  $("clear-words").disabled = active.done || !active.tiles.length;
  $("proceed").firstChild.textContent = active.done ? (record.beat === 0 ? "下一句 " : "写第五格 ") : "检查这句 ";
  updateFeedback();
}

function buildSentence() {
  mount("build");
  const record = reel();
  $("hint").addEventListener("click", () => {
    sentenceHelp = !sentenceHelp;
    if (sentenceHelp && !record.sentences[record.beat].done) {
      record.needRetake = true;
      save();
    }
    renderSentence();
  });
  $("clear-words").addEventListener("click", () => {
    record.sentences[record.beat].tiles = [];
    feedback = null;
    save();
    renderSentence();
  });
  $("proceed").addEventListener("click", (event) => {
    const line = record.sentences[record.beat];
    if (line.done) {
      if (event.detail > 1) return;
      if (record.beat === 1) switchTo("write");
      else {
        record.beat = 1;
        switchTo("build");
      }
      return;
    }
    const target = currentBeat().parts;
    if (line.tiles.length === target.length && line.tiles.every((part, i) => part === i)) {
      line.done = true;
      feedback = ["right", "句子接对了！"];
    } else if (line.tiles.length < target.length) {
      feedback = ["info", "句子还没接完整。"];
    } else {
      record.needRetake = true;
      feedback = ["wrong", "再核对词序和用词。点上面接好的词块可以取下来。"];
    }
    save();
    updateProduction();
    renderSentence();
  });
  if (record.sentences[record.beat].done) feedback = ["right", "这句已经接好了。"];
  renderSentence();
}

const wordCount = (text) => (text.match(/[A-Za-z]+(?:['’-][A-Za-z]+)*/g) ?? []).length;

function saveWriting(record) {
  $("word-count").textContent = `${wordCount(record.writing)} 个英文单词`;
  const saved = save();
  $("saved-message").textContent = saved ? "续写已保存" : "此浏览器暂时无法保存";
}

function downloadText() {
  const text = reel().writing.trim();
  if (!text) {
    feedback = ["info", "先写一点自己的故事。"];
    updateFeedback();
    return;
  }
  const blob = new Blob([`${film().label}\n\n${text}\n`], { type: "text/plain;charset=utf-8" });
  const href = URL.createObjectURL(blob);
  const link = node("a");
  link.href = href;
  link.download = `${film().id}-my-ending.txt`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(href), 1000);
}

function writeEnding() {
  mount("write");
  const record = reel();
  $("writing-prompt").textContent = film().prompts[state.take];
  const draft = $("draft");
  draft.value = record.writing;
  $("word-count").textContent = `${wordCount(record.writing)} 个英文单词`;
  ["check-story", "check-english"].forEach((id, index) => {
    const input = $(id);
    input.checked = record.checks[index];
    input.addEventListener("change", () => {
      record.checks[index] = input.checked;
      feedback = null;
      updateFeedback();
      save();
    });
  });
  function updateDraft() {
    record.writing = draft.value;
    record.finished = false;
    record.checks = [false, false];
    $("check-story").checked = false;
    $("check-english").checked = false;
    feedback = null;
    updateFeedback();
    updateProduction();
    saveWriting(record);
  }
  draft.addEventListener("input", updateDraft);
  const starters = film().starters.map((starter) => button(starter, "outline", () => {
    const text = starter.replace("…", "");
    const before = draft.selectionStart;
    const prefix = before > 0 && !/\s/.test(draft.value[before - 1]) ? " " : "";
    if (draft.value.length - (draft.selectionEnd - before) + text.length + prefix.length > draft.maxLength) return;
    draft.setRangeText(prefix + text, before, draft.selectionEnd, "end");
    const point = before + prefix.length + starter.indexOf("…");
    draft.setSelectionRange(point, point);
    draft.focus();
    updateDraft();
  }));
  for (const choice of starters) choice.lang = "en";
  $("starters").replaceChildren(...starters);
  $("save-text").addEventListener("click", downloadText);
  $("proceed").addEventListener("click", () => {
    const count = (record.writing.match(/[^.!?\n]*[a-z][^.!?\n]*[.!?]+/gi) ?? []).length;
    if (count < 3) {
      feedback = ["info", "先写至少 3 个英文句子，每句记得加句末标点。"];
      updateFeedback();
      draft.focus();
    } else if (record.checks.some((item) => !item)) {
      feedback = ["info", "用下面的清单自己检查一遍，再放映。"];
      updateFeedback();
    } else {
      record.finished = true;
      switchTo("show");
    }
  });
  updateFeedback();
}

function drawShow() {
  const space = $("finished-screen");
  if (showFrame === 4) {
    const ending = node("div", "ending-card");
    const copy = node("p", "", reel().writing);
    copy.lang = "en";
    ending.append(node("h2", "", "你的第五格"), copy);
    space.replaceChildren(ending);
  } else {
    const caption = node("p", "screen-caption", lines()[reel().lines[showFrame]]);
    caption.lang = "en";
    space.replaceChildren(art(state.film, showFrame), caption);
  }
  $("previous").disabled = showFrame === 0;
  $("forward").disabled = showFrame === 4;
  $("show-position").textContent = `${showFrame + 1} / 5`;
  for (const [index, jump] of Array.from($("show-steps").children).entries()) {
    jump.setAttribute("aria-current", String(index === showFrame));
  }
}

function showReel() {
  mount("show");
  $("screen-title").textContent = film().title + " · 4 个镜头 + 你的续写";
  const seek = (index) => {
    cancelPlayback();
    $("replay").textContent = "从头放";
    showFrame = index;
    drawShow();
  };
  $("show-steps").replaceChildren(...[0, 1, 2, 3, 4].map((index) =>
    button(String(index + 1), "show-jump", () => seek(index))));
  $("previous").addEventListener("click", () => seek(showFrame - 1));
  $("forward").addEventListener("click", () => seek(showFrame + 1));
  $("replay").addEventListener("click", () => {
    if (playTimer) {
      cancelPlayback();
      $("replay").textContent = "从头放";
      return;
    }
    showFrame = 0;
    $("replay").textContent = "暂停";
    drawShow();
    playTimer = setInterval(() => {
      showFrame += 1;
      drawShow();
      if (showFrame === 4) {
        cancelPlayback();
        $("replay").textContent = "从头放";
      }
    }, 2200);
  });
  $("edit-ending").addEventListener("click", () => switchTo("write"));
  $("proceed").addEventListener("click", openLibrary);
  if (!state.take && reel().needRetake) feedback = ["info", "也可以选同一卷的「换台词再拍」，用新句子再练一次。"];
  updateFeedback();
  drawShow();
}

function render() {
  updateProduction();
  const actions = { cut: editShots, dub: dubShots, build: buildSentence, write: writeEnding, show: showReel };
  actions[reel().view]();
}

function vocabularyList() {
  const wordRows = film().words.map(([english, chinese]) => {
    const row = node("div", "word-row");
    const texts = node("div");
    const title = node("strong", "", english);
    title.lang = "en";
    texts.append(title, node("p", "", chinese));
    row.append(texts, button("听读", "outline", () => say(english, "word-voice")));
    return row;
  });
  $("word-list").replaceChildren(...wordRows);
}

function renderWordQuiz() {
  const personal = currentWord();
  const container = $("word-quiz");
  const list = film().words;
  if (personal.cursor >= list.length) {
    const results = node("p", "word-result", `已复习 ${list.length} 个词，累计重试 ${personal.errors} 次。`);
    container.replaceChildren(node("h3", "", "词义挑战完成"), results, button("重练词义", "outline", () => {
      personal.cursor = 0;
      personal.errors = 0;
      wordFeedback = "";
      wordSolved = false;
      wordAnswerOrder = [];
      save();
      renderWordQuiz();
    }));
    return;
  }
  const [english, correct] = list[personal.cursor];
  if (!wordAnswerOrder.length) {
    const other = shuffle(list.map(([, term]) => term).filter((term) => term !== correct), `${key()}:extra:${personal.cursor}`).slice(0, 2);
    wordAnswerOrder = shuffle([correct, ...other], `${key()}:words:${personal.cursor}`);
  }
  const head = node("h3", "", `${english} · ${personal.cursor + 1} / ${list.length}`);
  head.lang = "en";
  const options = node("div", "word-options");
  for (const name of wordAnswerOrder) {
    const choice = button(name, "outline", () => {
      if (name === correct) {
        wordFeedback = "选对了！";
        wordSolved = true;
      } else {
        wordFeedback = "再想想这个词的意思。";
        personal.errors += 1;
        save();
      }
      renderWordQuiz();
    });
    choice.disabled = wordSolved;
    options.append(choice);
  }
  const status = node("p", "word-result", wordFeedback || "选出正确的中文意思。");
  status.setAttribute("role", "status");
  container.replaceChildren(head, options, status);
  if (wordSolved) container.append(button("下一个词", "primary word-switch", () => {
    personal.cursor += 1;
    wordFeedback = "";
    wordSolved = false;
    wordAnswerOrder = [];
    save();
    renderWordQuiz();
  }));
}

function switchWords(toQuiz) {
  wordQuiz = toQuiz;
  $("word-list").hidden = toQuiz;
  $("word-quiz").hidden = !toQuiz;
  $("word-switch").textContent = toQuiz ? "回到词袋" : "试试词义挑战";
  stopVoice();
  if (toQuiz) renderWordQuiz();
}

$("tool-select").addEventListener("change", (event) => {
  const stage = event.target.value;
  if (phases.indexOf(stage) <= highest(reel())) switchTo(stage);
});
$("library-open").addEventListener("click", openLibrary);
$("library-close").addEventListener("click", () => $("library").close());
$("word-open").addEventListener("click", () => {
  $("words-film").textContent = film().title;
  wordSolved = false;
  wordFeedback = "";
  wordAnswerOrder = [];
  if (["cut", "dub", "build"].includes(reel().view) && !reel().finished) {
    reel().needRetake = true;
    save();
  }
  vocabularyList();
  switchWords(false);
  $("words").showModal();
});
$("word-switch").addEventListener("click", () => switchWords(!wordQuiz));
$("word-close").addEventListener("click", () => $("words").close());
$("words").addEventListener("close", stopVoice);
window.addEventListener("pagehide", () => {
  stopVoice();
  cancelPlayback();
});
render();
