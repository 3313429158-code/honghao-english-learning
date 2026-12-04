const root = document.querySelector("#game");
const html = value => String(value).replace(/[&<>"']/g, c => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
})[c]);

export function shuffled(values) {
  const list = [...values];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}
export const escape = html;
export const canonical = s => s.toLowerCase().replace(/’/g, "'").trim().replace(/[.!?]+$/, "").replace(/\s+/g, " ");
export function press(group, i) {
  group.querySelectorAll("button").forEach((button, n) => button.setAttribute("aria-pressed", String(i === n)));
}
export function sound(box, text, file) {
  const transcript = box.querySelector("details");
  const audio = new Audio(file);
  audio.preload = "none";
  const status = box.querySelector(".audio-status");
  let live = true;
  let heard = false;
  box.querySelectorAll("button").forEach(button => button.addEventListener("click", async () => {
    try {
      audio.pause();
      audio.currentTime = 0;
      audio.playbackRate = Number(button.dataset.rate);
      await audio.play();
      if (live) { heard = true; status.textContent = "正在播放"; }
    } catch {
      if (live) status.textContent = "音频无法播放。可打开下方文字辅助。";
    }
  }));
  audio.addEventListener("ended", () => { if (live) status.textContent = "播放完毕，可以重听"; });
  transcript.querySelector("p").textContent = text;
  return {
    get accessed() { return heard || transcript.open; },
    stop() { live = false; audio.pause(); }
  };
}
export const audioControls = `
  <div class="audio-controls">
    <button type="button" data-rate="1">▶ 播放</button>
    <button type="button" data-rate="0.75">慢速播放</button>
    <span class="audio-status" aria-live="polite"></span>
    <details><summary>文字辅助</summary><p lang="en"></p></details>
  </div>`;

export function play(game) {
  const storageKey = "miaosang-english-v1:" + game.id;
  let state = { done: [], review: {} };
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (Array.isArray(saved?.done) && saved.review) state = saved;
  } catch {}
  let mode = "main";
  let reviewed = new Set();
  let cleanup;
  let pendingFeedback;
  const save = () => {
    try { localStorage.setItem(storageKey, JSON.stringify(state)); }
    catch { root.querySelector("#save-status").textContent = "当前浏览器无法保存进度"; }
  };
  root.innerHTML = `
    <header class="sitebar">
      <a href="../">← 小游戏合集</a>
      <span>英语 · 画风 ${game.id}</span>
    </header>
    <main>
      <header class="cover">
        <div class="cover-copy"><p>${html(game.style)}</p><h1>${html(game.title)}</h1><p>${html(game.goal)}</p></div>
      </header>
      <nav class="progress" aria-label="练习模式">
        <button class="tab" id="main-mode" type="button">主线</button>
        <button class="tab" id="review-mode" type="button">错题回练 <span id="review-count"></span></button>
        <span id="save-status" role="status"></span>
      </nav>
      <section class="workbench" aria-labelledby="chapter">
        <div class="worksheet-header"><h2 id="chapter" tabindex="-1"></h2><span class="progress-count" id="step"></span></div>
        <div id="task"></div>
        <div class="verdict" id="verdict" role="status" aria-live="polite" hidden></div>
        <div class="actions">
          <button id="check" class="primary" type="button">${html(game.submit)}</button>
          <button id="next" class="primary" type="button" hidden>继续</button>
        </div>
      </section>
    </main>`;
  const $ = s => root.querySelector(s);
  const task = $("#task"), check = $("#check"), next = $("#next"), verdict = $("#verdict");
  const mainMode = $("#main-mode"), reviewMode = $("#review-mode"), chapter = $("#chapter");
  function status() {
    mainMode.setAttribute("aria-pressed", String(mode === "main"));
    reviewMode.setAttribute("aria-pressed", String(mode === "review"));
    $("#review-count").textContent = Object.keys(state.review).length;
  }
  function render(focus = true) {
    cleanup?.();
    cleanup = undefined;
    pendingFeedback = undefined;
    check.disabled = false;
    check.hidden = true;
    next.hidden = true;
    verdict.hidden = true;
    status();
    const keys = Object.keys(state.review).map(Number).filter(i => !reviewed.has(i));
    const index = mode === "main" ? game.main.findIndex((_, i) => !state.done.includes(i)) : (keys[0] ?? -1);
    $("#step").textContent = mode === "main" ? `${state.done.length} / ${game.main.length}` : `本轮剩 ${keys.length} 题`;
    if (index === -1) {
      chapter.textContent = mode === "main" ? "主线完成" : "回练结束";
      const hasReview = Object.keys(state.review).length > 0;
      task.innerHTML = mode === "main"
        ? `<p>完成全部 ${game.main.length} 关。${hasReview ? "去错题回练，试试换了情境的题。" : "目前没有待回练的题。"}</p><button type="button" id="restart">重玩主线</button>`
        : `<p>${hasReview ? "还有题目需要独立答对。下一轮会更换题目版本。" : "目前没有待回练的题。"}</p>${hasReview ? '<button type="button" id="restart">开始下一轮回练</button>' : ""}`;
      $("#restart")?.addEventListener("click", () => {
        if (mode === "main") { state.done = []; save(); }
        reviewed = new Set();
        render();
      });
      if (focus) chapter.focus({preventScroll:true});
      return;
    }
    const variant = mode === "review" && state.review[index] === 1;
    const question = mode === "main" || variant ? game.main[index] : game.review[index];
    const writtenReview = mode === "review";
    chapter.textContent = writtenReview ? "换题回练" : (game.chapters[Math.floor(index * game.chapters.length / game.main.length)] ?? "开始练习");
    check.hidden = false;
    task.replaceChildren();
    const interaction = game.mount(task, question, index, writtenReview && !variant);
    cleanup = interaction.cleanup;
    if (focus) chapter.focus({preventScroll:true});
    let attempted = false;
    let assisted = false;
    function markAssisted() {
      if (check.hidden || assisted) return;
      assisted = true;
      state.review[index] ??= 0;
      status();
      save();
    }
    task.querySelectorAll("details").forEach(details => {
      details.addEventListener("toggle", () => { if (details.open) markAssisted(); });
    });
    pendingFeedback = () => {
      if (check.hidden || check.disabled) return;
      if (task.querySelector("details[open]")) markAssisted();
      const result = interaction.answer();
      verdict.hidden = false;
      verdict.dataset.result = result.ok ? "right" : result.incomplete ? "waiting" : "try";
      if (result.incomplete) {
        verdict.textContent = result.note;
        return;
      }
      if (result.ok) {
        if (writtenReview) {
          reviewed.add(index);
          if (!attempted && !assisted) delete state.review[index];
          else state.review[index] = variant ? 0 : 1;
        } else if (!state.done.includes(index)) {
          state.done.push(index);
          $("#step").textContent = state.done.length + " / " + game.main.length;
        }
        const note = writtenReview && (attempted || assisted) ? " 这题留到下一轮独立再试。" : "";
        verdict.textContent = "答对了。 " + result.note + note;
        interaction.complete?.();
        task.querySelectorAll("button, input, select, textarea").forEach(control => { control.disabled = true; });
        check.hidden = true;
        next.hidden = false;
        next.focus({preventScroll:true});
      } else {
        attempted = true;
        state.review[index] ??= 0;
        verdict.textContent = "再检查一下。 " + result.note;
      }
      status();
      save();
    };
  }
  function changeMode(target) {
    if (mode === target) return;
    mode = target;
    if (mode === "review") reviewed = new Set();
    render();
  }
  mainMode.addEventListener("click", () => changeMode("main"));
  reviewMode.addEventListener("click", () => changeMode("review"));
  check.addEventListener("click", () => pendingFeedback?.());
  task.addEventListener("submit", event => { event.preventDefault(); pendingFeedback?.(); });
  next.addEventListener("click", () => { render(); chapter.scrollIntoView({block:"nearest"}); });
  render(false);
}

export const incomplete = note => ({incomplete:true,note});
export const good = note => ({ok:true,note});
export const retry = note => ({ok:false,note});
