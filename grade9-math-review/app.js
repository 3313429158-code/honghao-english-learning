"use strict";

const chapters = [
  {
    title: "特殊平行四边形",
    topics: "菱形、矩形、正方形的性质与判定",
    illustration: "parallelograms",
    illustrationAlt: "矩形的角为直角，菱形的对角线互相垂直。",
  },
  {
    title: "一元二次方程",
    topics: "解法、判别式、韦达定理与实际应用",
    illustration: "quadratic-equation",
    illustrationAlt: "方程 x²－5x＋6＝0 有两个实数根，分别是 2 和 3。",
  },
  {
    title: "图形的相似",
    topics: "相似三角形的判定与性质、测高、位似",
    illustration: "similarity",
    illustrationAlt: "一大一小两个相似的直角三角形，标出了相等的对应角。",
  },
  {
    title: "投影与视图",
    topics: "平行投影、中心投影、三视图",
    illustration: "views",
    illustrationAlt: "正方体的主视图、左视图和俯视图都是正方形。",
  },
  {
    title: "二次函数",
    topics: "图象与性质、对称轴与最值、方程与应用",
    illustration: "quadratic-function",
    illustrationAlt: "坐标系内是一条开口向上的抛物线，标出了顶点和两个横轴交点。",
  },
  {
    title: "概率的进一步认识",
    topics: "列表法、树状图法、用频率估计概率",
    illustration: "probability",
    illustrationAlt: "两次试验的树状图，每次有 A 和 B 两种结果，共有 AA、AB、BA、BB 四个结果。",
  },
];
const questions = Array.isArray(window.mathQuestions) ? window.mathQuestions : [];
const app = document.querySelector("#app");
const wrongCount = document.querySelector(".wrong-count");
const tabs = document.querySelectorAll("[data-tab]");
const storageKey = "grade9-math-final-mistakes-v1";
const letters = ["A", "B", "C", "D"];

let mistakes = readMistakes();
let session = null;

function readMistakes() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return new Set(Array.isArray(saved) ? saved.filter(id => questions.some(question => question.id === id)) : []);
  } catch {
    return new Set();
  }
}

function saveMistakes() {
  try {
    localStorage.setItem(storageKey, JSON.stringify([...mistakes]));
  } catch {
    // The current session still works when browser storage is unavailable.
  }
}

function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value !== undefined) node.textContent = value;
  return node;
}

function link(label, href, className) {
  const node = element("a", className, label);
  node.href = href;
  return node;
}

function button(label, className, action) {
  const node = element("button", className, label);
  node.type = "button";
  node.addEventListener("click", action);
  return node;
}

function updateTabState(tab) {
  tabs.forEach(item => {
    if (item.dataset.tab === tab) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });
  wrongCount.textContent = mistakes.size;
  wrongCount.hidden = !mistakes.size;
}

function chapterIllustration(chapter, alt = "") {
  const image = element("img", "chapter-illustration");
  image.src = `chapters/${chapter.illustration}.svg`;
  image.alt = alt;
  image.width = 192;
  image.height = 112;
  image.decoding = "async";
  return image;
}

function showChapters() {
  const hero = element("section", "hero");
  hero.append(
    element("p", "edition", "北师大版新教材 · 九年级上册"),
    element("h1", "", "数学期末刷题"),
    element("p", "", "按章节刷真题和模拟卷。每题附出处，提交后可看分步解析。"),
  );
  const header = element("div", "chapter-header");
  header.append(element("h2", "", "选择章节"), element("span", "tally", `6 章 · ${questions.length} 题`));
  const grid = element("div", "chapters");
  chapters.forEach((chapter, index) => {
    const number = index + 1;
    const count = questions.filter(question => question.chapter === number).length;
    const card = link("", `#chapter-${number}`, "chapter");
    const numberLabel = element("span", "chapter-number", String(number).padStart(2, "0"));
    numberLabel.setAttribute("aria-label", `第 ${number} 章`);
    const top = element("div", "chapter-top");
    top.append(element("h3", "", chapter.title), element("span", "tally", `${count} 题`));
    const details = element("div", "chapter-details");
    details.append(top, element("p", "", chapter.topics));
    card.append(numberLabel, details, chapterIllustration(chapter));
    grid.append(card);
  });
  app.append(hero, header, grid);
}

function currentPage() {
  const route = location.hash.slice(1);
  if (route === "mixed") {
    return { tab: "mixed", title: "综合练习", subtitle: "混合六章，随机抽取最多 10 道选择题。", pool: questions };
  }
  if (route === "mistakes") {
    return {
      tab: "mistakes",
      title: "错题本",
      subtitle: "重新做对的题会从错题本移除。错题记录保存在当前浏览器。",
      pool: questions.filter(question => mistakes.has(question.id)),
    };
  }
  const match = /^chapter-([1-6])$/.exec(route);
  if (match) {
    const number = Number(match[1]);
    const chapter = chapters[number - 1];
    return {
      tab: "chapters",
      title: `第 ${number} 章 · ${chapter.title}`,
      subtitle: chapter.topics,
      chapter,
      pool: questions.filter(question => question.chapter === number),
    };
  }
  return null;
}

function render() {
  const page = currentPage();
  updateTabState(page?.tab || "chapters");
  app.replaceChildren();
  if (!page) {
    showChapters();
    return;
  }
  const heading = element("div", "practice-heading");
  const headingText = element("div", "practice-heading-text");
  headingText.append(element("h1", "", page.title), element("p", "", page.subtitle));
  heading.append(headingText);
  if (page.chapter && !session) {
    heading.classList.add("with-illustration");
    heading.append(chapterIllustration(page.chapter, page.chapter.illustrationAlt));
  }
  app.append(link("返回章节目录", "#chapters", "back"), heading);

  if (!session) {
    const panel = element("section", "panel");
    if (page.pool.length) {
      const actions = element("div", "action-row");
      if (page.tab === "chapters" && page.pool.length > 10) {
        for (let first = 0; first < page.pool.length; first += 10) {
          const last = Math.min(first + 10, page.pool.length);
          const label = `第 ${first + 1}–${last} 题`;
          actions.append(button(label, last === page.pool.length ? "primary" : "secondary", () => start(page, [first, last])));
        }
        actions.append(button("练习整章", "secondary", () => start(page)));
      } else {
        actions.append(button("开始练习", "primary", () => start(page)));
      }
      panel.append(element("h2", "", `共 ${page.pool.length} 题`), actions);
    } else {
      const mistakesPage = page.tab === "mistakes";
      panel.append(
        element("h2", "", mistakesPage ? "还没有错题" : "题目待添加"),
        element("p", "", mistakesPage ? "答错的题目会自动出现在这里。" : "题目添加后，就可以从这里开始练习。"),
      );
    }
    app.append(panel);
    return;
  }

  const current = session.items[session.index];
  if (current) renderQuestion(current);
  else renderResults(page);
}

function start(page, range = null) {
  const items = range ? page.pool.slice(...range) : [...page.pool];
  if (page.tab === "mixed") {
    for (let index = items.length - 1; index > 0; index--) {
      const other = Math.floor(Math.random() * (index + 1));
      [items[index], items[other]] = [items[other], items[index]];
    }
    items.splice(10);
  }
  session = { items, range, index: 0, chosen: null, submitted: false, correct: 0 };
  render();
  app.querySelector(".prompt")?.focus();
}

function renderQuestion(question) {
  const panel = element("section", "panel");
  const meta = element("div", "session");
  const progress = `第 ${session.index + 1} / ${session.items.length} 题`;
  const rangeLabel = session.range && `第 ${session.range[0] + 1}–${session.range[1]} 题`;
  meta.append(element("span", "", rangeLabel ? `${rangeLabel} · ${progress}` : progress), element("span", "", question.topic));
  const prompt = element("h2", "prompt", question.prompt);
  prompt.tabIndex = -1;
  panel.append(meta);
  if (question.source) {
    const attribution = element("div", "question-source");
    const source = question.source;
    const reference = link(source.label, source.url, "source-link");
    reference.target = "_blank";
    reference.rel = "noopener noreferrer";
    reference.title = source.site;
    attribution.append(element("span", "source-type", source.type), reference);
    if (source.formatting) attribution.append(element("span", "source-format", source.formatting));
    panel.append(attribution);
  }
  panel.append(prompt);
  if (question.diagram) {
    const diagram = element("img", "diagram");
    diagram.src = question.diagram.src;
    diagram.alt = question.diagram.alt;
    panel.append(diagram);
  }

  const options = element("div", "options");
  options.setAttribute("role", "group");
  options.setAttribute("aria-label", "四个选项");
  const submit = button("提交答案", "primary", () => {
    session.submitted = true;
    if (session.chosen === question.answer) {
      session.correct++;
      mistakes.delete(question.id);
    } else {
      mistakes.add(question.id);
    }
    saveMistakes();
    render();
    app.querySelector(".feedback")?.focus();
  });
  submit.disabled = session.chosen === null;

  const controls = question.options.map((value, index) => {
    const option = button("", "option", () => {
      session.chosen = index;
      controls.forEach((control, position) => control.setAttribute("aria-pressed", String(position === index)));
      submit.disabled = false;
    });
    option.setAttribute("aria-pressed", String(session.chosen === index));
    option.disabled = session.submitted;
    if (session.submitted && index === question.answer) option.classList.add("correct");
    if (session.submitted && index === session.chosen && index !== question.answer) option.classList.add("incorrect");
    option.append(element("span", "option-letter", letters[index]), element("span", "", value));
    return option;
  });
  options.append(...controls);
  panel.append(options);

  const actions = element("div", "action-row");
  if (!session.submitted) {
    actions.append(submit);
  } else {
    const feedback = element("section", "feedback");
    feedback.tabIndex = -1;
    const correct = session.chosen === question.answer;
    feedback.append(element("h3", "", `${correct ? "回答正确" : "回答有误"} · 正确选项 ${letters[question.answer]}`));
    const steps = element("ol");
    question.steps.forEach(step => steps.append(element("li", "", step)));
    feedback.append(steps);
    panel.append(feedback);
    const last = session.index + 1 === session.items.length;
    actions.append(button(last ? "查看结果" : "下一题", "primary", () => {
      session.index++;
      session.chosen = null;
      session.submitted = false;
      render();
      app.querySelector(".prompt, .results-heading")?.focus();
    }));
  }
  panel.append(actions);
  app.append(panel);
}

function renderResults(page) {
  const panel = element("section", "panel");
  const heading = element("h2", "results-heading", "本组练习完成");
  heading.tabIndex = -1;
  const actions = element("div", "action-row");
  if (page.pool.length) {
    actions.append(button(session.range ? "再练本组" : "再练一组", "primary", () => start(currentPage(), session.range)));
  }
  actions.append(link("查看错题本", "#mistakes", "secondary"));
  panel.append(heading, element("p", "", `答对 ${session.correct} / ${session.items.length} 题。`), actions);
  app.append(panel);
}

window.addEventListener("hashchange", () => {
  session = null;
  render();
  app.focus();
});

render();
