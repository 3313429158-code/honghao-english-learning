const isSemester = typeof semesterMode !== "undefined" && semesterMode;
const stepNames = isSemester ? ["找条件", "想办法", "得结果"] : ["找关系", "选算式", "算结果"];
const storageKey = isSemester ? "six-up-semester-practice-v1" : "percent-detective-word-problems-v1";
const choiceRevision = 2;
const byId = Object.fromEntries(problems.map(problem => [problem.id, problem]));
const chartColors = ["var(--study-series-1)", "var(--study-series-2)", "var(--study-series-3)"];
const element = id => document.getElementById("wp-" + id);
const buttonEntries = new Map();
const groupEntries = [];

function emptyAttempt() {
  return { position: 0, wrong: [], hintOpen: false, assisted: false };
}

function restoreProgress() {
  const fallback = { active: problems[0].id, attempts: {}, choiceRevision };
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved || typeof saved !== "object") return fallback;
    const attempts = {};
    const sameChoices = saved.choiceRevision === choiceRevision;
    for (const problem of problems) {
      const attempt = saved.attempts?.[problem.id];
      if (!Number.isInteger(attempt?.position) || attempt.position < 0 || attempt.position > problem.steps.length) continue;
      const current = problem.steps[attempt.position];
      const wrong = current && sameChoices && Array.isArray(attempt.wrong)
        ? attempt.wrong.filter(index => Number.isInteger(index) && index >= 0 && index < current.choices.length && index !== current.correct)
        : [];
      attempts[problem.id] = {
        position: attempt.position,
        wrong,
        hintOpen: Boolean(current && sameChoices && attempt.hintOpen),
        assisted: Boolean(attempt.assisted)
      };
    }
    return { active: Object.hasOwn(byId, saved.active) ? saved.active : fallback.active, attempts, choiceRevision };
  } catch {
    return fallback;
  }
}

const progress = restoreProgress();

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    // Keep the current session playable if local storage is unavailable.
  }
}

function activeProblem() {
  return byId[progress.active];
}

function currentAttempt() {
  return progress.attempts[progress.active] ??= emptyAttempt();
}

function completed(problem) {
  return progress.attempts[problem.id]?.position === problem.steps.length;
}

function make(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

function selectProblem(id) {
  progress.active = id;
  saveProgress();
  render();
  const title = element("title");
  if (isSemester) {
    title.focus({ preventScroll: true });
    title.scrollIntoView({ block: "nearest" });
  } else title.focus();
}

function makeTypeButton(problem, showTopicNumber) {
  const button = make("button", "wp-type");
  button.type = "button";
  if (showTopicNumber) {
    button.append(make("span", "wp-type-no", String(problem.topic).padStart(2, "0")));
  }
  if (isSemester) {
    const title = make("span", "sem-task-title");
    title.append(make("strong", "", problem.title), make("small", "", problem.skill));
    button.append(title);
  } else {
    button.append(make("span", "", showTopicNumber ? topicNames[problem.topic - 1] : problem.title));
  }
  const status = make("span", "wp-type-state");
  button.append(status);
  button.addEventListener("click", () => selectProblem(problem.id));
  buttonEntries.set(problem.id, { button, status });
  return button;
}

function buildMenu() {
  for (const group of topicGroups) {
    const details = make("details", "");
    if (isSemester) details.setAttribute("name", "semester-units");
    const summary = make("summary", "", group.name);
    const count = make("span", "");
    summary.append(count);
    const list = make("ul", "wp-group-list");

    if (isSemester) {
      list.className = "sem-unit-tasks";
      for (const problem of problems.filter(item => item.topic === group.from)) {
        const item = make("li", "");
        item.append(makeTypeButton(problem, false));
        list.append(item);
      }
    } else {
      for (let topic = group.from; topic <= group.to; topic += 1) {
        const choices = problems.filter(problem => problem.topic === topic);
        const item = make("li", "");
        if (choices.length === 1) {
          item.append(makeTypeButton(choices[0], true));
        } else {
          const label = make("div", "wp-type-label");
          label.append(make("span", "wp-type-no", String(topic)), make("span", "", topicNames[topic - 1]));
          const variants = make("ul", "wp-variants");
          for (const problem of choices) {
            const entry = make("li", "");
            entry.append(makeTypeButton(problem, false));
            variants.append(entry);
          }
          item.append(label, variants);
        }
        list.append(item);
      }
    }

    details.append(summary, list);
    element("groups").append(details);
    groupEntries.push({ group, details, count });
  }
  element("menu-count").textContent = isSemester
    ? "9 个单元 · 2 项实践 · 含总复习 · " + problems.length + " 道题"
    : topicNames.length + " 类 · " + problems.length + " 道题";
}

function renderMenu() {
  for (const [id, { button, status }] of buttonEntries) {
    if (id === progress.active) button.setAttribute("aria-current", "true");
    else button.removeAttribute("aria-current");
    status.textContent = completed(byId[id]) ? "已完成" : "";
    if (!status.textContent && progress.attempts[id]?.position > 0) status.textContent = "进行中";
  }
  for (const { group, details, count } of groupEntries) {
    const groupProblems = problems.filter(problem => problem.topic >= group.from && problem.topic <= group.to);
    const includesActive = groupProblems.some(problem => problem.id === progress.active);
    if (includesActive) details.open = true;
    count.textContent = groupProblems.filter(completed).length + "/" + groupProblems.length + " 题";
  }
  element("total").textContent = "已完成 " + problems.filter(completed).length + "/" + problems.length + " 题";
}

function renderChart(data) {
  element("chart").hidden = !data;
  if (!data) return;

  const bars = element("chart-bars");
  const key = element("chart-key");
  bars.replaceChildren();
  key.replaceChildren();
  data.forEach(([label, percent, width], index) => {
    const bar = make("span", "");
    bar.style.width = width + "%";
    bar.style.setProperty("--chart-color", chartColors[index]);
    bars.append(bar);
    const entry = make("li", "", label + " " + percent);
    entry.style.setProperty("--chart-color", chartColors[index]);
    key.append(entry);
  });
}

function renderSteps(problem, position) {
  const entries = problem.steps.map((question, index) => {
    const entry = make("li", "");
    entry.append(make("strong", "", (index + 1) + " " + stepNames[index]));
    if (index < position) {
      entry.dataset.done = "";
      entry.append(make("span", "wp-step-answer", question.choices[question.correct]));
    }
    if (index === position) entry.setAttribute("aria-current", "step");
    return entry;
  });
  element("steps").replaceChildren(...entries);
}

function renderFeedback(question, attempt) {
  const wrong = attempt.wrong.at(-1);
  element("status").textContent = wrong === undefined
    ? ""
    : question.feedback[wrong] ?? (isSemester ? "回到题干再核对一下条件。" + question.hint : "用上面选好的算式再算一遍，看看题目问的是哪一个量。");
  element("hint-text").textContent = attempt.hintOpen ? question.hint : "";
  element("hint").textContent = attempt.hintOpen ? "收起提示" : "看提示";
  element("hint").setAttribute("aria-expanded", String(attempt.hintOpen));
}

function renderQuestion(question, attempt) {
  element("prompt").textContent = question.prompt;
  const options = question.choices.map((choice, index) => {
    const button = make("button", "wp-option");
    button.type = "button";
    button.append(make("span", "wp-key", String(index + 1)), make("span", "", choice));
    if (attempt.wrong.includes(index)) button.setAttribute("aria-disabled", "true");
    button.addEventListener("click", () => choose(index));
    return button;
  });
  element("options").replaceChildren(...options);
  renderFeedback(question, attempt);
}

function nextProblem() {
  const activeIndex = problems.indexOf(activeProblem());
  return problems[activeIndex + 1] ?? problems.find(problem => !completed(problem));
}

function showResult(problem, attempt) {
  element("result-badge").textContent = attempt.assisted ? "练习完成" : "独立完成";
  const answer = problem.steps.at(-1);
  element("result-title").textContent = answer.choices[answer.correct];
  element("why").textContent = problem.why;
  element("check").textContent = problem.check;
  element("source").textContent = problem.source ?? "";
  element("source").hidden = !problem.source;
  const next = nextProblem();
  element("next").hidden = !next;
  element("next").textContent = problems.indexOf(problem) === problems.length - 1 ? "继续未完成题" : "下一题";
}

function render() {
  const problem = activeProblem();
  const attempt = currentAttempt();
  element("topic").textContent = isSemester
    ? topicGroups[problem.topic - 1].name + " · " + problem.skill
    : "题型 " + String(problem.topic).padStart(2, "0") + " · " + topicNames[problem.topic - 1];
  element("count").textContent = "第 " + (problems.indexOf(problem) + 1) + "/" + problems.length + " 题";
  element("title").textContent = problem.title;
  element("story").textContent = problem.story;
  if (isSemester) renderSemesterVisual(problem.visual);
  else {
    renderChart(problem.data);
    diagramUI.show(problem.id);
  }
  renderSteps(problem, attempt.position);
  renderMenu();

  const question = problem.steps[attempt.position];
  element("work").hidden = !question;
  element("result").hidden = Boolean(question);
  if (question) renderQuestion(question, attempt);
  else showResult(problem, attempt);
}

function choose(index) {
  const attempt = currentAttempt();
  const question = activeProblem().steps[attempt.position];
  if (!question || !Number.isInteger(index) || index < 0 || index >= question.choices.length || attempt.wrong.includes(index)) return;
  if (index !== question.correct) {
    attempt.wrong.push(index);
    attempt.assisted = true;
    saveProgress();
    element("options").children[index].setAttribute("aria-disabled", "true");
    renderFeedback(question, attempt);
    return;
  }

  attempt.position += 1;
  attempt.wrong = [];
  attempt.hintOpen = false;
  saveProgress();
  render();
  element(attempt.position === activeProblem().steps.length ? "result-title" : "prompt").focus({ preventScroll: true });
}

element("hint").addEventListener("click", () => {
  const attempt = currentAttempt();
  const question = activeProblem().steps[attempt.position];
  if (!question) return;
  attempt.hintOpen = !attempt.hintOpen;
  attempt.assisted ||= attempt.hintOpen;
  saveProgress();
  renderFeedback(question, attempt);
});

element("replay").addEventListener("click", () => {
  progress.attempts[progress.active] = emptyAttempt();
  diagramUI?.reset();
  saveProgress();
  render();
  element("title").focus();
});

element("next").addEventListener("click", () => {
  const next = nextProblem();
  if (next) selectProblem(next.id);
});

document.addEventListener("keydown", event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.repeat) return;
  if (!["1", "2", "3"].includes(event.key)) return;
  event.preventDefault();
  choose(Number(event.key) - 1);
});

const diagramUI = isSemester ? null : createDiagramView(() => {
  const attempt = currentAttempt();
  if (!completed(activeProblem()) && !attempt.assisted) {
    attempt.assisted = true;
    saveProgress();
  }
});

buildMenu();
render();
