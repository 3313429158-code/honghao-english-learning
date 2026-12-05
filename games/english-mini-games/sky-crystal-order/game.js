(() => {
  "use strict";
  const key = "sky-crystal-order-v1";
  const total = chapters.length * 8;
  const el = id => document.getElementById(id);
  const atlas = el("atlas");
  const track = el("track");
  const tray = el("tray");
  let store = readStore();
  let selected = null;
  let dragged = null;

  function readStore() {
    const fresh = {active:"m0", drafts:{}, done:{}, pending:{}};
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (saved?.drafts && saved.done && saved.pending && /^[mr]\d+$/.test(saved.active)
          && Number(saved.active.slice(1)) < total) return saved;
    } catch {}
    return fresh;
  }

  function save() {
    try { localStorage.setItem(key, JSON.stringify(store)); } catch {}
  }

  function current() {
    const key = store.active;
    const id = Number(key.slice(1));
    const review = key[0] === "r";
    const board = puzzle(id, review);
    store.drafts[key] ??= {
      slots:Array(board.order.length).fill(null), history:[], clue:null,
      usedHint:false, showHint:false, wrong:false, solved:false
    };
    return {board, draft:store.drafts[key], review};
  }

  function ready() {
    const count = Object.keys(store.done).length;
    return Object.keys(store.pending).map(Number).filter(id => store.pending[id] <= count || count === total);
  }

  function node(tag, text, className) {
    const element = document.createElement(tag);
    if (text) element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  function button(text, className, onClick) {
    const element = node("button", text, className);
    element.type = "button";
    if (onClick) element.addEventListener("click", onClick);
    return element;
  }

  function gemArt(gemId) {
    const gem = gems[gemId];
    const art = node("span", "", "crystal");
    art.setAttribute("aria-hidden","true");
    const colors = [gem.color, gem.light, gem.dark, gem.mid];
    colors.forEach((color, i) => art.style.setProperty("--facet-" + (i + 1), color));
    for (let i = 0; i < 5; i++) art.append(node("i"));
    return art;
  }

  function choose(gem, focusTarget) {
    selected = selected === gem ? null : gem;
    render();
    document.querySelector(focusTarget)?.focus({preventScroll:true});
  }

  function renderTrack(board, draft) {
    track.style.setProperty("--size", draft.slots.length);
    track.classList.toggle("has-pick", !!selected);
    track.replaceChildren(...draft.slots.map((gem, index) => {
      const stone = button("", "stone", () => {
        if (draft.solved) return;
        const selector = '[data-slot="' + index + '"]';
        if (selected && selected !== gem) setSlot(selected, index, selector);
        else if (gem) choose(gem, selector);
      });
      stone.style.setProperty("--index",index);
      stone.dataset.slot = String(index);
      const label = "第 " + (index + 1) + " 位";
      if (gem) {
        stone.append(gemArt(gem),node("span", gems[gem].name, "label"));
        stone.classList.add("used");
        stone.dataset.gem = gem;
      } else {
        const empty = node("span", "+", "empty-cross");
        empty.setAttribute("aria-hidden","true");
        stone.append(empty,node("span", String(index + 1), "empty"));
      }
      stone.classList.toggle("is-picked", !!gem && selected === gem);
      stone.setAttribute("aria-label", label + (gem ? "，" + gems[gem].name : "，空石座"));
      stone.setAttribute("aria-pressed", String(!!gem && selected === gem));
      stone.draggable = !!gem && !draft.solved;
      stone.setAttribute("aria-disabled", String(draft.solved));
      return stone;
    }));
    const remaining = board.tray.filter(id => !draft.slots.includes(id));
    const pieces = remaining.map(gem => {
      const option = button("", "gem-option", () => choose(gem, '.gem-option[data-gem="' + gem + '"]'));
      option.dataset.gem = gem;
      option.draggable = true;
      option.setAttribute("aria-pressed", String(selected === gem));
      option.classList.toggle("is-picked", selected === gem);
      option.append(gemArt(gem),node("span", gems[gem].name, "label"));
      return option;
    });
    if (selected && draft.slots.includes(selected) && !draft.solved) {
      pieces.push(button("放回托盘", "put-back", () => setSlot(selected, -1, '.gem-option[data-gem="' + selected + '"]')));
    }
    tray.replaceChildren(...pieces);
  }

  function appendGemNames(paragraph, text, board) {
    const gemNames = Object.fromEntries(board.order.map(id => [gems[id].name, gems[id].dark]));
    const words = text.split(/([A-Za-z]+)/);
    for (const word of words) {
      if (Object.hasOwn(gemNames, word)) {
        const gem = node("span", word, "gem-name");
        gem.style.setProperty("--gem-ink", gemNames[word]);
        paragraph.append(gem);
      } else {
        paragraph.append(word);
      }
    }
  }

  function renderClues(board,draft) {
    const list = el("clues");
    const rows = board.rules.map((rule,i) => {
      const row = node("li", "", "clue");
      row.id = "clue-" + i;
      row.tabIndex = -1;
      row.classList.toggle("mismatch", draft.clue === i);
      const copy = node("div");
      const sentence = node("p");
      sentence.lang = "en";
      appendGemNames(sentence,rule.text,board);
      copy.append(sentence);
      if (draft.showHint) copy.append(node("span",rule.hint,"gloss"));
      row.append(node("b",String(i+1),"index"),copy);
      return row;
    });
    list.replaceChildren(...rows);
  }

  function render() {
    const {board,draft,review} = current();
    const count = Object.keys(store.done).length;
    const district = chapters[board.chapter];
    document.body.classList.toggle("solved", draft.solved);
    document.documentElement.style.setProperty("--accent",district.color);
    el("total").textContent = count + "/" + total;
    el("atlas-open").classList.toggle("has-review", ready().length > 0);
    el("task-meta").textContent = district.name + " · " + (review ? "回练 " : "第 ") + (board.level+1) + " 关";
    el("goal-cn").textContent = board.measure.goal;
    el("left-word").textContent = board.measure.min;
    el("right-word").textContent = board.measure.max;
    el("undo").disabled = draft.solved || !draft.history.length;
    el("clear").disabled = draft.solved || !draft.slots.some(Boolean);
    el("hint-toggle").setAttribute("aria-pressed", String(draft.showHint));
    el("hint-toggle").textContent = draft.showHint ? "收起提示" : "词句提示";
    el("test").hidden = draft.solved;
    el("test").disabled = draft.slots.includes(null);
    el("next").hidden = !draft.solved;
    el("next").textContent = review || count === total ? ready().length ? "前往回练" : "查看巡岛图" : "前往下一关";

    let move = "点选风晶，再点石座。";
    if (selected) move = "已选 " + gems[selected].name + "，点一个石座。";
    else if (!draft.slots.includes(null)) move = "读完全部线索，检查排列。";
    if (draft.solved) move = "风晶归位";
    el("move-note").textContent = move;
    const feedback = el("feedback");
    feedback.dataset.state = draft.solved ? "solved" : "";
    el("clue-jump").hidden = draft.clue === null || draft.solved;
    if (draft.solved) {
      feedback.textContent = store.pending[board.id] !== undefined ? "风塔亮了。这关已加入换情境回练。"
        : review ? "独立回练通过。这关已从待回练移出。"
        : count === total ? "五座岛的风塔都亮了！" : "所有线索都符合，风塔亮了！";
    } else {
      feedback.textContent = draft.clue === null ? "" : "第 " + (draft.clue + 1) + " 条线索和现在的排列对不上。";
    }
    renderTrack(board,draft);
    renderClues(board,draft);
  }

  function saveMove(draft, slots) {
    if (draft.solved) return;
    draft.history.push(draft.slots);
    if (draft.history.length > 12) draft.history.shift();
    draft.slots = slots;
    draft.clue = null;
    selected = null;
    save();
    render();
  }

  function setSlot(gem, target, focusTarget) {
    const {board,draft} = current();
    if (draft.solved || !board.tray.includes(gem)) return;
    const slots = draft.slots.slice();
    const currentIndex = slots.indexOf(gem);
    if (currentIndex === target) return;
    if (currentIndex !== -1) slots[currentIndex] = target === -1 ? null : slots[target];
    if (target !== -1) slots[target] = gem;
    saveMove(draft,slots);
    if (focusTarget) document.querySelector(focusTarget)?.focus({preventScroll:true});
  }

  function check() {
    const {board,draft,review} = current();
    if (draft.solved || draft.slots.includes(null)) return;
    selected = null;
    const placement = positions(draft.slots);
    const bad = board.rules.findIndex(rule => !rule.test(placement));
    if (bad !== -1) {
      draft.wrong = true;
      draft.clue = bad;
    } else {
      draft.solved = true;
      const independent = !draft.wrong && !draft.usedHint;
      if (!review) store.done[board.id] = true;
      if (!independent) store.pending[board.id] = Object.keys(store.done).length + 2;
      else if (review) delete store.pending[board.id];
    }
    save();
    render();
    if (draft.solved) el("next").focus({preventScroll:true});
  }

  function go(id, review = false) {
    store.active = (review ? "r" : "m") + id;
    selected = null;
    dragged = null;
    save();
    render();
    el("goal-cn").focus();
  }

  function openAtlas() {
    const {board,review} = current();
    const count = Object.keys(store.done).length;
    const pending = Object.keys(store.pending).length;
    const available = ready();
    el("atlas-note").textContent = "已点亮 " + count + " / " + total + " 关"
      + (pending ? "，待回练 " + pending + " 关。" : "。")
      + (pending && !available.length ? "完成新的关卡后就能回练。" : "");
    el("review").hidden = available.length === 0;
    el("review").textContent = "换情境回练（" + available.length + " 关）";
    el("islands").replaceChildren(...chapters.map((chapter,c) => {
      const island = node("section","","island");
      const name = node("h3",chapter.name);
      name.append(node("span",chapter.topic));
      const stops = node("div","","stops");
      for (let i = 0; i < 8; i++) {
        const id = c*8+i;
        const spot = button(String(i+1),"",() => {
          atlas.close();
          go(id);
        });
        const status = store.pending[id] !== undefined ? "待回练" : store.done[id] ? "已点亮" : "未点亮";
        spot.dataset.state = status === "待回练" ? "later" : status === "已点亮" ? "done" : "";
        spot.setAttribute("aria-label", chapter.name + "第 " + (i+1) + " 关，" + status);
        spot.setAttribute("aria-current", String(!review && board.id === id));
        stops.append(spot);
      }
      island.append(name,stops);
      return island;
    }));
    atlas.showModal();
  }

  function beginReview() {
    const id = ready()[0];
    if (id === undefined) return;
    if (atlas.open) atlas.close();
    if (store.drafts["r"+id]?.solved) delete store.drafts["r"+id];
    go(id,true);
  }

  el("test").addEventListener("click",check);
  el("next").addEventListener("click",() => {
    const {board,review} = current();
    if (review || Object.keys(store.done).length === total) {
      if (ready().length) beginReview();
      else openAtlas();
      return;
    }
    for (let step = 1; step < total; step++) {
      const id = (board.id + step) % total;
      if (!store.done[id]) {
        go(id);
        return;
      }
    }
  });
  el("clear").addEventListener("click",() => {
    const {draft} = current();
    saveMove(draft,draft.slots.map(() => null));
  });
  el("undo").addEventListener("click",() => {
    const {draft} = current();
    if (!draft.history.length || draft.solved) return;
    draft.slots = draft.history.pop();
    draft.clue = null;
    selected = null;
    save();
    render();
  });
  el("hint-toggle").addEventListener("click",() => {
    const {draft} = current();
    draft.showHint = !draft.showHint;
    if (draft.showHint && !draft.solved) draft.usedHint = true;
    save();
    render();
  });
  el("clue-jump").addEventListener("click",() => {
    const clue = el("clue-" + current().draft.clue);
    clue?.focus();
  });
  el("atlas-open").addEventListener("click",openAtlas);
  el("review").addEventListener("click",beginReview);
  el("help-open").addEventListener("click",() => el("help").showModal());
  document.querySelectorAll("[data-close]").forEach(b => b.addEventListener("click",() => el(b.dataset.close).close()));

  document.addEventListener("dragstart",event => {
    const source = event.target.closest("[draggable=true][data-gem]");
    if (!source) return;
    dragged = source.dataset.gem;
    event.dataTransfer.setData("text/plain",dragged);
    event.dataTransfer.effectAllowed = "move";
    tray.classList.toggle("drop-target", source.hasAttribute("data-slot"));
  });
  track.addEventListener("dragover", event => {
    if (!dragged || !event.target.closest("[data-slot]")) return;
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  });
  track.addEventListener("dragenter", event => {
    if (dragged) event.target.closest("[data-slot]")?.classList.add("drag-over");
  });
  track.addEventListener("dragleave", event => {
    const slot = event.target.closest("[data-slot]");
    if (slot && !slot.contains(event.relatedTarget)) slot.classList.remove("drag-over");
  });
  track.addEventListener("drop", event => {
    const slot = event.target.closest("[data-slot]");
    if (dragged && slot) {
      event.preventDefault();
      setSlot(dragged,Number(slot.dataset.slot));
    }
    endDrag();
  });
  tray.addEventListener("dragover", event => {
    if (dragged && current().draft.slots.includes(dragged)) event.preventDefault();
  });
  tray.addEventListener("drop", event => {
    if (!dragged) return;
    event.preventDefault();
    setSlot(dragged,-1);
    endDrag();
  });
  function endDrag() {
    dragged = null;
    track.querySelectorAll(".drag-over").forEach(slot => slot.classList.remove("drag-over"));
    tray.classList.remove("drop-target");
  }
  document.addEventListener("dragend",endDrag);
  render();
})();
