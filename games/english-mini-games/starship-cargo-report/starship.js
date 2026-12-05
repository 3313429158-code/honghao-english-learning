"use strict";

const key = "starship-cargo-report:v1";
const $ = id => document.getElementById(id);
const missions = sectors.flatMap((sector, index) => sector.pairs.map((pair, number) => ({
  id: index + "-" + number, sector: index, number, manifests: pair.map(loadCargo)
})));
const byId = new Map(missions.map(mission => [mission.id, mission]));
const baseline = {
  version: 1, sector: 0, order: 0, mode: "main", cleared: {}, queue: {}, drafts: {},
  review: {index: 0, batch: []}, attempts: {}
};

function restore() {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved?.version === baseline.version && sectors[saved.sector]?.pairs[saved.order]) {
      return {...structuredClone(baseline), ...saved};
    }
  } catch {}
  return structuredClone(baseline);
}

const state = restore();
let mission;
let sector;
let cargo;
let formCargo;
let draft;
let inputs = new Map();

function save() {
  try {
    localStorage.setItem(key, JSON.stringify(state));
  } catch {
    $("flight-label").title = "浏览器没有开启本地保存。";
  }
}

function element(tag, className, text = "") {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function control(className, text) {
  const button = element("button", className, text);
  button.type = "button";
  return button;
}

function getPending() {
  return missions.filter(item => state.queue[item.id]);
}

function getCleared(index) {
  return sectors[index].pairs.filter((_, order) => state.cleared[index + "-" + order]).length;
}

function progress() {
  const bars = sectors.map((item, i) => element("b",
    getCleared(i) === item.pairs.length ? "pass" : ""));
  $("flight-bars").setAttribute("aria-hidden", "true");
  $("flight-bars").replaceChildren(...bars);
  $("flight-label").textContent = "已通过 " + bars.filter(bar => bar.className).length + "/" + sectors.length + " 个航段";
  $("review-count").textContent = getPending().length;
}

function currentReviewItem() {
  return state.review.batch[state.review.index];
}

function render({focus = false} = {}) {
  let reviewItem = state.mode === "review" ? currentReviewItem() : null;
  if (!reviewItem || !byId.has(reviewItem.id)) {
    state.mode = "main";
    reviewItem = null;
  }
  mission = byId.get(reviewItem?.id ?? state.sector + "-" + state.order);
  sector = sectors[mission.sector];
  cargo = mission.manifests[reviewItem?.alt ?? 0];
  formCargo = cargo.filter(item => item.target);
  const draftKey = reviewItem ? "review:" + mission.id : mission.id;
  draft = state.drafts[draftKey] ??= {
    scanned: {}, answers: {}, hint: false, hintOpen: false, corrected: false, errors: {}, passed: false
  };

  $("lesson").textContent = reviewItem ? "改航回练 · " + sector.lesson : sector.lesson;
  $("flight-title").textContent = sector.name;
  $("mission-number").textContent = reviewItem
    ? "回练 " + (state.review.index + 1) + " / " + state.review.batch.length
    : "任务 " + (mission.number + 1) + " / " + sector.pairs.length;
  $("mission-lead").textContent = sector.lead;
  $("report-instruction").textContent = formCargo.length === 2 ? "两个目标货位各写一句。" : "为带黄线的目标货位写一句。";
  $("bays").replaceChildren(...cargo.map(makeBay));
  $("report-fields").replaceChildren(...formCargo.map(makeField));
  $("scan-announcement").textContent = "";
  renderHint();
  showState();
  progress();
  save();
  if (focus) {
    const heading = $("flight-title");
    heading.tabIndex = -1;
    heading.focus({preventScroll: true});
    heading.scrollIntoView({block: "start", behavior: "instant"});
  }
}

function makeBay(item) {
  const object = supplies[item.id];
  const bay = element("article", "bay" + (item.target ? " target" : ""));
  bay.dataset.bay = item.bay;
  const head = control("bay-head");
  const bayName = element("span", "bay-name", object.cn);
  const english = element("small", "", object.one);
  english.lang = "en";
  bayName.append(english);
  const command = element("span", "bay-command");
  const letter = element("span", "bay-letter", item.bay);
  head.append(letter, bayName, command);

  const window = element("div", "bay-window");
  const stock = element("div", item.count ? "cargo" : "empty-bay");
  stock.id = "cargo-" + item.bay;
  if (item.count) {
    // Each icon represents exactly one item.
    for (let i = 0; i < item.count; i += 1) stock.append(cargoIcon(item.id));
    stock.setAttribute("role", "img");
    stock.setAttribute("aria-label", item.count + " 件" + object.cn);
  } else {
    stock.append(element("span"), "空货位");
  }
  const hatch = control("hatch", "点击扫描");
  hatch.setAttribute("aria-label", "扫描 " + item.bay + " 货位" + (item.target ? "，目标货位" : ""));
  head.setAttribute("aria-controls", stock.id);

  function paint() {
    const scanned = Boolean(draft.scanned[item.bay]);
    head.setAttribute("aria-expanded", String(scanned));
    head.setAttribute("aria-label", item.bay + " 货位，" + object.cn + (item.target ? "，目标货位" : "") + (scanned ? "，已扫描" : "，点击扫描"));
    command.textContent = scanned ? "已扫描" : "待扫描";
    stock.hidden = !scanned;
    hatch.hidden = scanned;
  }

  function scan() {
    if (draft.scanned[item.bay]) return;
    const fromHatch = document.activeElement === hatch;
    draft.scanned[item.bay] = true;
    paint();
    window.classList.add("scan");
    $("scan-announcement").textContent = item.bay + " 货位已扫描，" + (item.count ? item.count + " 件" + object.cn : "是空的");
    if (fromHatch) head.focus({preventScroll: true});
    showState();
    save();
  }

  head.addEventListener("click", scan);
  hatch.addEventListener("click", scan);
  window.append(stock, hatch);
  bay.append(head, window);
  paint();
  return bay;
}

function makeField(item, i) {
  if (!i) inputs = new Map();
  const field = element("div", "field");
  const code = "report-" + item.bay;
  const label = element("label", "", item.bay + " 货位 · " + supplies[item.id].cn);
  label.htmlFor = code;
  const input = element("input");
  input.type = "text";
  input.lang = "en";
  input.id = code;
  input.maxLength = 160;
  input.autocomplete = "off";
  input.spellcheck = false;
  input.setAttribute("autocorrect", "off");
  input.setAttribute("autocapitalize", "sentences");
  input.setAttribute("enterkeyhint", i < formCargo.length - 1 ? "next" : "send");
  input.placeholder = "输入完整英文句子";
  input.value = draft.answers[item.bay] ?? "";
  input.setAttribute("aria-describedby", code + "-feedback");
  const feedback = element("p", "field-feedback");
  feedback.id = code + "-feedback";
  input.addEventListener("input", () => {
    draft.answers[item.bay] = input.value;
    delete draft.errors[item.bay];
    showState();
    save();
  });
  input.addEventListener("keydown", event => {
    if (event.key !== "Enter" || event.isComposing || draft.passed || i >= formCargo.length - 1) return;
    event.preventDefault();
    inputs.get(formCargo[i + 1].bay).input.focus();
  });
  inputs.set(item.bay, {input, feedback});
  field.append(label, input, feedback);
  return field;
}

function renderHint() {
  const hint = $("hint");
  hint.setAttribute("aria-expanded", String(draft.hintOpen));
  hint.textContent = draft.hintOpen ? "收起提示" : "句型提示";
  const text = $("hint-text");
  text.hidden = !draft.hintOpen;
  const examples = [
    "一件用 There is + a / an + 单数。例如 There is a map. / There is an apple.",
    "两件或更多用 There are + 数量 + 复数。例如 There are three maps.",
    "没有某类东西可以写 There are no maps. 或 There aren’t any maps.",
    "先数每个目标货位。一件用 There is a map. 多件用 There are three maps. 没有就用 There are no maps."
  ];
  const bank = formCargo.map(item => {
    const word = supplies[item.id];
    return word.one + " → " + word.many;
  });
  text.textContent = examples[mission.sector] + " 物品拼写 " + bank.join(" · ");
}

function allScanned() {
  return formCargo.every(item => draft.scanned[item.bay]);
}

function showState() {
  const passed = draft.passed;
  $("hint").disabled = passed;
  $("send").hidden = passed;
  $("next").hidden = !passed;
  for (const [bay, nodes] of inputs) {
    const error = draft.errors[bay];
    nodes.input.readOnly = passed;
    nodes.input.setAttribute("aria-invalid", String(Boolean(error)));
    nodes.feedback.textContent = error || "";
    nodes.feedback.hidden = !error;
  }

  const result = $("result");
  result.classList.toggle("success", passed);
  if (passed) {
    const reviewing = state.mode === "review";
    const lastReview = reviewing && state.review.index === state.review.batch.length - 1;
    const lastMain = !reviewing && mission.number === sector.pairs.length - 1;
    const note = state.queue[mission.id] ? " 这类报告已列入回练。" : "";
    result.textContent = (lastMain ? "本航段已通过。" : "报告已发送。") + note;
    const nextText = lastReview ? "查看回练结果" : lastMain ? "返回航段目录" : "下一单";
    const arrow = element("span", "", "→");
    arrow.setAttribute("aria-hidden", "true");
    $("next").replaceChildren(nextText, arrow);
  } else if (Object.keys(draft.errors).length) {
    result.textContent = "看输入框下的提示，改好后再发送。";
  } else {
    result.textContent = allScanned() ? "清点完成，可以发送报告。" : "先扫描带黄线的目标货位。";
  }
}

function send(event) {
  event.preventDefault();
  if (draft.passed) return;
  if (!allScanned()) {
    const target = formCargo.find(item => !draft.scanned[item.bay]);
    $("result").textContent = "请先扫描 " + target.bay + " 货位。";
    document.querySelector('.bay[data-bay="' + target.bay + '"] .hatch').focus();
    return;
  }

  draft.errors = {};
  for (const item of formCargo) {
    const answer = draft.answers[item.bay] ?? "";
    const error = readReport(answer, item);
    if (error) {
      draft.errors[item.bay] = error;
      if (answer.trim()) draft.corrected = true;
    }
  }
  const errorBay = Object.keys(draft.errors)[0];
  if (!errorBay) {
    draft.passed = true;
    if (state.mode === "main") {
      state.cleared[mission.id] = true;
      if (draft.corrected || draft.hint) state.queue[mission.id] = true;
    } else if (!draft.corrected && !draft.hint) {
      delete state.queue[mission.id];
    }
  }
  save();
  progress();
  showState();
  if (errorBay) inputs.get(errorBay).input.focus();
  else $("next").focus({preventScroll: true});
}

function choose(index) {
  if (state.mode === "main" && state.sector === index && !draft.passed) return;
  const nextSector = sectors[index];
  const open = nextSector.pairs.findIndex((_, order) => !state.cleared[index + "-" + order]);
  state.mode = "main";
  state.sector = index;
  state.order = Math.max(0, open);
  if (open < 0) nextSector.pairs.forEach((_, order) => { delete state.drafts[index + "-" + order]; });
  render({focus: true});
}

function directory(review = false) {
  const dialog = $("directory");
  const list = $("directory-items");
  list.replaceChildren();
  if (!review) {
    $("directory-title").textContent = "航段目录";
    $("directory-caption").textContent = "每段有 9 单，选一段开始。";
    sectors.forEach((item, index) => {
      const count = getCleared(index);
      const row = control("sector-row");
      const description = element("span");
      description.append(element("strong", "", item.name), element("small", "", item.lesson));
      row.append(description, element("b", "", count + " / " + item.pairs.length));
      row.addEventListener("click", () => {
        dialog.close();
        choose(index);
      });
      list.append(row);
    });
  } else {
    const current = currentReviewItem();
    const pending = getPending();
    const last = state.review.index === state.review.batch.length - 1;
    const complete = current && last && state.drafts["review:" + current.id]?.passed;
    const canResume = current && !complete;
    $("directory-title").textContent = complete ? "本轮回练完成" : "回练清单";
    $("directory-caption").textContent = complete
      ? "本轮完成 " + state.review.batch.length + " 单。还有 " + pending.length + " 单待复习。"
      : pending.length || canResume
        ? "待回练 " + pending.length + " 单。独立写对后，即可移出清单。"
        : "回练清单是空的。答错或看过提示的报告会进入清单。";
    if (pending.length || canResume) {
      const start = control("primary", canResume ? "继续本轮回练" : "开始回练");
      start.addEventListener("click", () => {
        dialog.close();
        if (!canResume) {
          state.review = {index: 0, batch: pending.map(item => {
            const count = (state.attempts[item.id] ?? 0) + 1;
            state.attempts[item.id] = count;
            delete state.drafts["review:" + item.id];
            return {id: item.id, alt: count % item.manifests.length};
          })};
        }
        state.mode = "review";
        render({focus: true});
      });
      list.append(start);
    }
    if (complete) {
      const back = control("outline", "返回航段目录");
      back.addEventListener("click", () => directory());
      list.append(back);
    }
  }
  if (!dialog.open) dialog.showModal();
}

$("report-form").addEventListener("submit", send);
$("chapters").addEventListener("click", () => directory());
$("review").addEventListener("click", () => directory(true));
$("close-directory").addEventListener("click", () => $("directory").close());
$("hint").addEventListener("click", () => {
  if (draft.passed) return;
  draft.hintOpen = !draft.hintOpen;
  if (draft.hintOpen) draft.hint = true;
  renderHint();
  save();
});
$("next").addEventListener("click", () => {
  if (!draft.passed) return;
  if (state.mode === "review") {
    if (state.review.index === state.review.batch.length - 1) {
      directory(true);
      return;
    }
    delete state.drafts["review:" + mission.id];
    state.review.index += 1;
  } else {
    if (state.order === sector.pairs.length - 1) {
      directory();
      return;
    }
    state.order += 1;
  }
  render({focus: true});
});

render();
