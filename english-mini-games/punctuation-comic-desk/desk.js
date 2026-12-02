"use strict";

const markNames = {".": "句号", "?": "问号", "!": "感叹号", "’": "撇号", ",": "逗号"};
const storageKey = "mountain-comic-editor:v1";
const tasks = editions.flatMap((edition, chapter) =>
  edition.pairs.map((pair, page) => ({
    id: chapter + "-" + page,
    chapter,
    page,
    versions: pair.map(([line, answer, translation, reason, cue]) => ({
      line, answer: [].concat(answer), translation, reason, cue
    }))
  }))
);
const byId = new Map(tasks.map(task => [task.id, task]));
const $ = id => document.getElementById(id);

const defaults = {
  version: 1, chapter: 0, page: 0, mode: "main", done: {}, queue: {},
  drafts: {}, review: {items: [], index: 0}, reviewTurns: {}
};

function restore() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved || saved.version !== defaults.version || !editions[saved.chapter]) {
      return structuredClone(defaults);
    }
    return {...structuredClone(defaults), ...saved};
  } catch {
    return structuredClone(defaults);
  }
}

const state = restore();
let task;
let edition;
let copy;
let draft;
let gaps = [];
let toolbar = [];
let storageUnavailable = false;

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    if (!storageUnavailable) {
      storageUnavailable = true;
      $("progress-label").title = "当前浏览器禁止保存，关闭页面后练习进度可能丢失。";
    }
  }
}

function reviewList() {
  return tasks.filter(item => state.queue[item.id]);
}

function mainCount(chapter) {
  return editions[chapter].pairs.filter((_, page) => state.done[chapter + "-" + page]).length;
}

function setFeedback(title, message, tone = "") {
  $("feedback").dataset.tone = tone;
  $("feedback-title").textContent = title;
  $("feedback-text").textContent = message;
}

function button(className, text) {
  const control = document.createElement("button");
  control.type = "button";
  control.className = className;
  if (text) control.textContent = text;
  return control;
}

function span(className, text) {
  const item = document.createElement("span");
  item.className = className;
  item.textContent = text;
  return item;
}

function numberLabel(value) {
  return String(value).padStart(2, "0");
}

function loadTask() {
  const reviewing = state.mode === "review";
  const item = reviewing && state.review.items[state.review.index];
  if (item && byId.has(item.id)) {
    task = byId.get(item.id);
    copy = task.versions[item.version];
  } else {
    state.mode = "main";
    state.page = Math.max(0, Math.min(state.page, editions[state.chapter].pairs.length - 1));
    task = byId.get(state.chapter + "-" + state.page);
    copy = task.versions[0];
  }
  edition = editions[task.chapter];
  const key = state.mode === "review" ? "review:" + item.id : task.id;
  draft = state.drafts[key] ??= {
    marks: copy.answer.map(() => ""),
    active: 0,
    hint: false,
    wrong: false,
    verdict: "",
    history: []
  };
}

function bubbleContents() {
  const result = document.createDocumentFragment();
  const solved = draft.verdict === "good";
  gaps = [];
  let index = 0;
  for (const word of copy.line.split(/(\s+)/)) {
    if (/^\s+$/.test(word) || solved && !word.includes("~")) {
      result.append(word);
      continue;
    }
    const token = span("word", "");
    const fragments = word.split("~");
    token.append(fragments[0]);
    for (let part = 1; part < fragments.length; part += 1) {
      const slot = index;
      if (!solved) {
        const control = button("gap");
        control.dataset.slot = slot;
        control.addEventListener("click", () => {
          draft.active = slot;
          save();
          paintMarks();
        });
        gaps.push(control);
        token.append(control);
      } else if (copy.answer[slot]) {
        const printed = document.createElement("mark");
        printed.textContent = copy.answer[slot];
        token.append(printed);
      }
      token.append(fragments[part]);
      index += 1;
    }
    result.append(token);
  }
  $("speech").replaceChildren(result);
  $("speech").classList.toggle("approved", solved);
  paintMarks();
}

function palette() {
  toolbar = edition.marks.map(mark => {
    const control = button("stamp");
    const symbol = document.createElement("b");
    symbol.textContent = mark;
    symbol.setAttribute("aria-hidden", "true");
    control.dataset.mark = mark;
    control.append(symbol, span("", markNames[mark]));
    control.addEventListener("click", () => applyStamp(mark));
    return control;
  });
  $("palette").style.setProperty("--pens", toolbar.length);
  $("palette").replaceChildren(...toolbar);
}

function paintMarks() {
  const wrong = draft.verdict === "wrong";
  gaps.forEach((control, slot) => {
    const mark = draft.marks[slot];
    const active = draft.active === slot;
    control.classList.toggle("filled", Boolean(mark));
    control.classList.toggle("wrong", wrong && mark !== copy.answer[slot]);
    control.setAttribute("aria-pressed", String(active));
    control.setAttribute("aria-label", "空位 " + (slot + 1) + "，" + (mark ? markNames[mark] : "留空"));
    control.textContent = mark || "";
    if (!mark) control.append(span("gap-empty", String(slot + 1)));
  });
  const solved = draft.verdict === "good";
  toolbar.forEach(control => { control.disabled = solved; });
  $("undo").disabled = solved || !draft.history.length;
  $("erase").disabled = solved || !draft.marks[draft.active];
}

function makeActionLabel(control, text, arrow) {
  const icon = span("", arrow);
  icon.setAttribute("aria-hidden", "true");
  control.replaceChildren(text, icon);
}

function progress() {
  const counts = editions.map((chapter, index) => mainCount(index) === chapter.pairs.length);
  $("press-count").textContent = counts.filter(Boolean).length + " / " + editions.length + " 篇";
  $("press-marks").replaceChildren(...counts.map(complete => span(complete ? "published" : "", "")));
  $("review-count").textContent = reviewList().length;
}

function showDraft() {
  const solved = draft.verdict === "good";
  $("check").hidden = solved;
  $("next").hidden = !solved;
  $("rule").disabled = solved;
  $("slot-help").hidden = solved;
  $("slot-help").textContent = copy.answer.includes("")
    ? "这组相邻空位有一格要留空。"
    : "选一个空位，再点标点章。";
  if (solved) {
    const review = state.mode === "review";
    const ending = review
      ? state.review.index === state.review.items.length - 1
      : task.page === edition.pairs.length - 1;
    const printed = ending && !review && mainCount(task.chapter) === edition.pairs.length;
    const reviewNote = state.queue[task.id]
      ? " 这类题已留在回练单里。"
      : review ? " 已从回练单移除。" : "";
    setFeedback(printed ? "这一篇出刊啦！" : "校对完成", copy.reason + reviewNote, "good");
    const nextLabel = ending ? (review ? "查看回练结果" : "翻到连载目录") : "下一格";
    makeActionLabel($("next"), nextLabel, "→");
  } else if (draft.verdict === "wrong") {
    const count = draft.marks.filter((mark, index) => mark !== copy.answer[index]).length;
    setFeedback(count + " 处需要再看", correctionHint(), "wrong");
  } else {
    setFeedback("校对前先读整句", "盖好标点，再检查台词。");
  }
}

function present({focus = false} = {}) {
  loadTask();
  const reviewing = state.mode === "review";
  $("edition-number").textContent = reviewing
    ? "回练稿 · " + edition.focus
    : "第 " + numberLabel(task.chapter + 1) + " 篇 · " + edition.focus;
  $("edition-title").textContent = edition.title;
  $("edition-lead").textContent = edition.lead;
  $("pagination").replaceChildren(
    "第 ", Object.assign(document.createElement("strong"), {
      textContent: String((reviewing ? state.review.index : task.page) + 1)
    }), " / " + (reviewing ? state.review.items.length : edition.pairs.length) + " 格"
  );
  $("direction").textContent = copy.cue ? "画外提示 · " + copy.cue : "英文台词";
  $("translation-text").textContent = copy.translation;
  $("translation-text").hidden = !draft.showTranslation;
  $("translation").textContent = draft.showTranslation ? "收起中文" : "看中文";
  $("translation").setAttribute("aria-expanded", String(Boolean(draft.showTranslation)));
  palette();
  bubbleContents();
  showDraft();
  progress();
  save();
  if (focus) {
    const heading = $("edition-title");
    heading.tabIndex = -1;
    heading.focus({preventScroll: true});
    window.scrollTo({top: 0, behavior: "instant"});
  }
}

function applyStamp(mark) {
  if (draft.verdict === "good" || draft.marks[draft.active] === mark) return;
  const slot = draft.active;
  draft.history.push({slot, mark: draft.marks[slot]});
  draft.marks[slot] = mark;
  draft.verdict = "";
  const next = draft.marks.findIndex((value, index) => !value && index > slot);
  if (mark && next !== -1 && !copy.answer.includes("")) draft.active = next;
  save();
  paintMarks();
  showDraft();
}

function correctionHint() {
  switch (task.chapter) {
    case 0:
      return "整句是在直接提问、平静陈述，还是按画外提示大声喊话？";
    case 1:
      return "把缩写在心里展开，找找哪个位置省掉了字母。";
    case 2:
      return "先找物主，数一数有几位，再看物主单词的结尾。";
    case 3:
      return "找出应答词、直接称呼或清单前两项之间的停顿。";
    default:
      return "把台词从头读一遍，分别检查句中要停顿的地方、单词和句尾。";
  }
}

function check() {
  if (draft.verdict === "good") return;
  if (!draft.marks.some(Boolean)) {
    setFeedback("台词还没盖章", "点一个标点章，把它盖到选中的空位。");
    return;
  }
  if (!draft.marks.every((mark, index) => mark === copy.answer[index])) {
    draft.wrong = true;
    draft.verdict = "wrong";
    draft.active = draft.marks.findIndex((mark, index) => mark !== copy.answer[index]);
    save();
    paintMarks();
    showDraft();
    return;
  }
  draft.verdict = "good";
  if (state.mode === "main") {
    state.done[task.id] = true;
    if (draft.wrong || draft.hint) state.queue[task.id] = true;
  } else if (!draft.wrong && !draft.hint) {
    delete state.queue[task.id];
  }
  save();
  bubbleContents();
  showDraft();
  progress();
  $("next").focus({preventScroll: true});
}

function showShelf(review = false) {
  const shelf = $("shelf");
  const list = $("shelf-content");
  list.replaceChildren();
  if (review) {
    const pending = reviewList();
    const round = state.review;
    const currentItem = round.items[round.index];
    const complete = currentItem && round.index === round.items.length - 1
      && state.drafts["review:" + currentItem.id]?.verdict === "good";
    const continuing = Boolean(currentItem && !complete);
    $("shelf-title").textContent = complete ? "本轮回练完成" : "回练单";
    $("shelf-status").textContent = complete
      ? "本轮校对了 " + round.items.length + " 格，待回练 " + pending.length + " 格。"
      : pending.length || continuing
        ? "待回练 " + pending.length + " 格。独立校对正确后，这格会从回练单移除。"
        : "回练单现在是空的。做错或看过提示的校样会留在这里。";
    if (pending.length || continuing) {
      const start = button("primary", continuing ? "继续本轮回练" : "开始回练");
      start.addEventListener("click", () => {
        shelf.close();
        state.mode = "review";
        if (continuing) {
          present({focus: true});
          return;
        }
        state.review = {
          index: 0,
          items: pending.map(item => {
            const turn = (state.reviewTurns[item.id] || 0) + 1;
            state.reviewTurns[item.id] = turn;
            delete state.drafts["review:" + item.id];
            return {id: item.id, version: turn % item.versions.length};
          })
        };
        present({focus: true});
      });
      list.append(start);
    }
    if (complete) {
      const back = button("text-button", "回连载目录");
      back.addEventListener("click", () => showShelf());
      list.append(back);
    }
  } else {
    $("shelf-title").textContent = "连载目录";
    $("shelf-status").textContent = "选一篇校对，每篇 10 格台词。";
    editions.forEach((chapter, chapterIndex) => {
      const done = mainCount(chapterIndex);
      const row = button("shelf-row" + (done === chapter.pairs.length ? " done" : ""));
      const title = span("", chapter.title);
      title.append(Object.assign(document.createElement("small"), {textContent: chapter.focus + " · " + done + "/" + chapter.pairs.length + " 格"}));
      const label = done === chapter.pairs.length ? "已出刊" : done ? "继续" : "开始";
      row.append(span("folio", numberLabel(chapterIndex + 1)), title, span("resume", label));
      row.addEventListener("click", () => {
        shelf.close();
        chooseEdition(chapterIndex);
      });
      list.append(row);
    });
  }
  if (!shelf.open) shelf.showModal();
}

function chooseEdition(index) {
  if (state.mode === "main" && state.chapter === index && draft.verdict !== "good") return;
  state.mode = "main";
  state.chapter = index;
  const chapter = editions[index];
  const missing = chapter.pairs.findIndex((_, page) => !state.done[index + "-" + page]);
  state.page = missing < 0 ? 0 : missing;
  if (missing < 0) {
    chapter.pairs.forEach((_, page) => { delete state.drafts[index + "-" + page]; });
  }
  present({focus: true});
}

function next() {
  if (draft.verdict !== "good") return;
  if (state.mode === "review") {
    const item = state.review.items[state.review.index];
    if (state.review.index + 1 >= state.review.items.length) {
      showShelf(true);
      return;
    }
    delete state.drafts["review:" + item.id];
    state.review.index += 1;
  } else {
    if (task.page + 1 >= edition.pairs.length) {
      showShelf();
      return;
    }
    state.page += 1;
  }
  present({focus: true});
}

$("translation").addEventListener("click", () => {
  draft.showTranslation = !draft.showTranslation;
  if (draft.showTranslation && draft.verdict !== "good") draft.hint = true;
  $("translation-text").hidden = !draft.showTranslation;
  $("translation").textContent = draft.showTranslation ? "收起中文" : "看中文";
  $("translation").setAttribute("aria-expanded", String(draft.showTranslation));
  save();
});

$("rule").addEventListener("click", () => {
  draft.hint = true;
  save();
  setFeedback("标点提示", edition.rule);
});

$("undo").addEventListener("click", () => {
  const change = draft.history.pop();
  if (!change || draft.verdict === "good") return;
  draft.marks[change.slot] = change.mark;
  draft.active = change.slot;
  draft.verdict = "";
  save();
  paintMarks();
  showDraft();
});

$("erase").addEventListener("click", () => applyStamp(""));
$("check").addEventListener("click", check);
$("next").addEventListener("click", next);
$("open-editions").addEventListener("click", () => showShelf());
$("open-review").addEventListener("click", () => showShelf(true));
$("close-shelf").addEventListener("click", () => $("shelf").close());
document.addEventListener("keydown", event => {
  if ($("shelf").open || draft.verdict === "good" || event.ctrlKey || event.metaKey || event.altKey) return;
  const mark = event.key === "'" ? "’" : event.key;
  if (edition.marks.includes(mark)) {
    event.preventDefault();
    applyStamp(mark);
  } else if (event.key === "Backspace" && document.activeElement?.classList.contains("gap")) {
    event.preventDefault();
    applyStamp("");
  }
});

present();
