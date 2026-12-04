"use strict";

// Original style names also identify early cards whose descriptions omit style numbers.
const styleNames = [
  "经典手绘", "水彩绘本", "热带手绘", "复古橡皮管",
  "经典追逐喜剧", "装饰性童话", "复古未来主义", "波普几何卡通",
  "软线条奇幻冒险", "粉彩宝石幻想", "简约动物日常", "高饱和搞怪",
  "糖果色魔法", "怪奇小镇与魔法", "棱角几何喜剧", "混合媒介拼贴",
  "黑色电影英雄", "极简电影感动作", "美式融合日漫", "少年科幻英雄",
  "Q版超级英雄", "家庭情景喜剧", "怪诞科幻", "剪纸拼贴",
  "精致童话3D", "圆润手绘感3D", "毛绒动物3D", "玩具微缩3D",
  "弹性怪物3D", "史诗动作幻想3D", "民俗装饰幻想3D", "夸张喜剧3D",
  "绘画感3D", "漫画混合渲染", "草稿涂鸦3D", "手账涂鸦混合",
  "毛毡毛线世界", "积木玩具世界", "黏土定格", "木偶与微缩定格",
  "水墨写意", "重彩神话", "敦煌壁画", "民间剪纸",
  "拉毛剪纸", "木偶定格", "民俗装饰漫画", "极简线描",
  "清新简笔二维", "夸张喜剧手绘", "笔刷线条日常", "古风市井手绘",
  "水墨武侠", "乡野国画", "素描怪诞志怪", "都市青春二维",
  "夸张神话3D", "东方唯美3D", "唐风诗意3D", "国风幻想科技3D",
  "绚彩粒子水墨", "写实修仙3D", "末世工业科幻3D", "明亮少儿3D",
  "凯尔特平面装饰", "法式水彩童话", "法式复古漫画", "欧式剪影童话",
  "比利时清线冒险", "英式黏土喜剧", "捷克木偶童话", "欧洲油画动画",
  "剪影玻璃彩窗", "刺绣布艺动画", "流沙光影动画", "铜版蚀刻动画",
  "陶瓷釉彩定格", "蓝晒植物拼贴", "孔版套色动画", "黑板粉笔动画",
  "低多边形幻想", "16位像素冒险", "体素方块幻想", "等距微缩动画",
  "霓虹线框科幻", "全息透明梦境", "数字故障拼贴", "几何波普动画",
  "新艺术曲线装饰", "装饰艺术都市", "表现主义童话", "超现实梦境",
  "木刻版画动画", "漆画金彩幻想", "浮世绘动画", "波斯细密画幻想",
];

const pageSize = 24;
const toolbar = document.querySelector(".toolbar");
const grid = document.querySelector(".games");
const filters = Array.from(toolbar.querySelectorAll("[data-filter]"));
const input = document.getElementById("game-search");
const sort = document.getElementById("game-sort");
const count = document.getElementById("game-count");
const total = document.getElementById("catalog-total");
const empty = document.getElementById("no-games");
const pages = document.getElementById("game-pages");
const prev = document.getElementById("prev-page");
const next = document.getElementById("next-page");
const pageNumber = document.getElementById("page-number");
const resultsTitle = document.getElementById("results-title");

const normalize = (value) => value.normalize("NFKC").trim().toLowerCase();
const withoutSpaces = (value) => normalize(value).replace(/\s+/g, "");
const styleNumbers = new Map(styleNames.map((name, index) => [withoutSpaces(name), index + 1]));

function styleFrom(keywords, assignedStyle) {
  if (assignedStyle && styleNames[assignedStyle - 1]) {
    return { number: Number(assignedStyle), name: styleNames[assignedStyle - 1] };
  }
  const intro = keywords.split("·", 1)[0].trim();
  // Names such as 16位像素冒险 begin with a number that is part of the name.
  const numberByName = styleNumbers.get(withoutSpaces(intro));
  if (numberByName) return { number: numberByName, name: styleNames[numberByName - 1] };

  const match = intro.match(/^(?:画风\s*)?(\d{1,3})(?:\s+|号\s*|$)(.*)$/);
  if (!match) return null;
  const number = Number(match[1]);
  const name = styleNames[number - 1] ?? match[2].trim();
  return name ? { number, name } : null;
}

const entries = Array.from(grid.children, (card) => {
  const name = card.querySelector(".name").textContent;
  const number = Number(card.querySelector(".number").textContent);
  const keywords = card.dataset.keywords || "";
  const style = styleFrom(keywords, card.dataset.style);
  if (style) {
    const label = document.createElement("span");
    label.className = "style-label";
    label.textContent = `画风 ${String(style.number).padStart(2, "0")} · ${style.name}`;
    card.querySelector(".card").append(label);
  }
  return { card, number, style, subject: card.dataset.subject,
    text: normalize(`${name} ${keywords} ${style?.name ?? ""}`) };
});

const totals = { all: entries.length, english: 0, math: 0 };
for (const entry of entries) totals[entry.subject]++;
for (const button of filters) {
  if (button.dataset.filter === "all") continue;
  const n = document.createElement("span");
  n.textContent = totals[button.dataset.filter];
  button.append(n);
}
total.textContent = `收录 ${totals.all} 款`;
total.hidden = false;

const url = new URL(window.location.href);
const subjectKeys = new Set(filters.map((button) => button.dataset.filter));
let subject = subjectKeys.has(url.searchParams.get("subject")) ? url.searchParams.get("subject") : "all";
let page = Number(url.searchParams.get("page")) || 1;
const requestedOrder = url.searchParams.get("sort");
let order = ["style", "reverse"].includes(requestedOrder) ? requestedOrder : "catalog";
input.value = url.searchParams.get("q") || "";
sort.value = order;

function gameMatches(query) {
  const style = query.match(/^(?:画风|style)\s*#?0*(\d+)\s*(?:号)?$/)
    || query.match(/^0*(\d+)\s*(?:号)?\s*画风$/);
  if (style) return (entry) => entry.style?.number === Number(style[1]);
  const number = query.match(/^(?:第\s*|#\s*)?0*(\d+)\s*(?:号|款)?$/);
  if (number) return (entry) => entry.number === Number(number[1]);
  const terms = query.split(/\s+/);
  return (entry) => terms.every((term) => entry.text.includes(term))
    || (entry.style && withoutSpaces(entry.style.name).includes(withoutSpaces(query)));
}

function updateUrl() {
  const values = {
    q: input.value.trim(),
    subject: subject === "all" ? "" : subject,
    sort: order === "catalog" ? "" : order,
    page: page === 1 ? "" : String(page),
  };
  for (const [key, value] of Object.entries(values)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  history.replaceState(null, "", url);
}

function sortCards() {
  entries.sort((a, b) => {
    const byStyle = order === "style"
      ? (a.style?.number ?? Infinity) - (b.style?.number ?? Infinity) : 0;
    return byStyle || (order === "reverse" ? b.number - a.number : a.number - b.number);
  });
  grid.append(...entries.map((entry) => entry.card));
}

function render() {
  for (const button of filters) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === subject));
  }
  const matches = gameMatches(normalize(input.value));
  const selected = entries.filter((entry) => (subject === "all" || entry.subject === subject) && matches(entry));
  const pageCount = Math.ceil(selected.length / pageSize);
  page = Math.min(Math.max(1, Math.trunc(page)), pageCount || 1);
  const start = (page - 1) * pageSize;
  const visible = new Set(selected.slice(start, start + pageSize));
  for (const entry of entries) entry.card.hidden = !visible.has(entry);

  empty.hidden = selected.length !== 0;
  grid.hidden = selected.length === 0;
  pages.hidden = pageCount < 2;
  prev.disabled = page <= 1;
  next.disabled = page >= pageCount;
  pageNumber.textContent = `${page} / ${pageCount}`;
  count.textContent = pageCount > 1
    ? `共 ${selected.length} 款 · 显示 ${start + 1}–${start + visible.size}`
    : `共 ${selected.length} 款`;
  count.hidden = false;
  updateUrl();
}

function changePage(direction) {
  page += direction;
  render();
  resultsTitle.focus();
  resultsTitle.scrollIntoView({ block: "start" });
}

function resetPage() {
  page = 1;
  render();
}

for (const button of filters) {
  button.addEventListener("click", () => {
    subject = button.dataset.filter;
    resetPage();
  });
}
input.addEventListener("input", resetPage);
sort.addEventListener("change", () => {
  order = sort.value;
  sortCards();
  resetPage();
});
document.getElementById("reset-search").addEventListener("click", () => {
  input.value = "";
  subject = "all";
  resetPage();
  input.focus();
});
prev.addEventListener("click", () => changePage(-1));
next.addEventListener("click", () => changePage(1));

if (order !== "catalog") sortCards();
render();
toolbar.hidden = false;
