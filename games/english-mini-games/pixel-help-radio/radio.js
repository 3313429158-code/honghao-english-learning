(() => {
  "use strict";

  const storageKey = "pixel-help-radio-82-v1";
  const channelSize = channels[0].calls.length;
  const totalCalls = channels.length * channelSize;
  const byId = id => document.getElementById(id);
  const log = byId("log");
  const help = byId("help");
  let audioToken = 0;
  let audioSupported = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  let state = restore();

  function newSession(id, review = false) {
    return {id, review, asked:[], selection:null, tried:[], hinted:false, showHint:false, sent:false};
  }

  function restore() {
    const fresh = {completed:{}, pending:{}, sessions:{}, active:"m0", slow:false};
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (saved?.sessions && saved.completed && saved.pending && /^[mr]\d+$/.test(saved.active)) return saved;
    } catch {}
    return fresh;
  }

  function save() {
    try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch {}
  }

  function activeSession() {
    const id = Number(state.active.slice(1));
    return state.sessions[state.active] ??= newSession(id, state.active.startsWith("r"));
  }

  function readyReviews() {
    const finished = Object.keys(state.completed).length;
    return Object.keys(state.pending).map(Number)
      .filter(id => state.pending[id] <= finished || finished === totalCalls);
  }

  function stableOrder(size, seed) {
    const order = Array.from({length:size}, (_, index) => index);
    for (let index = size - 1; index > 0; index--) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const swap = Math.floor((seed / 4294967296) * (index + 1));
      [order[index], order[swap]] = [order[swap], order[index]];
    }
    return order;
  }

  function tag(name, text, className) {
    const element = document.createElement(name);
    if (text) element.textContent = text;
    if (className) element.className = className;
    return element;
  }

  function button(text, action, className) {
    const element = tag("button", text, className);
    element.type = "button";
    if (action) element.addEventListener("click", action);
    return element;
  }

  function sectionFor(id) {
    return Math.floor(id / channelSize);
  }

  function incompleteIn(channel) {
    return channels[channel].calls
      .map((_, index) => index + channel * channelSize)
      .find(id => !state.completed[id]);
  }

  function stopAudio() {
    audioToken++;
    if (audioSupported) speechSynthesis.cancel();
    delete byId("listen").dataset.playing;
    byId("listen").textContent = "♪ 听一遍";
    byId("audio-note").hidden = true;
  }

  function enter(id, review = false) {
    const key = (review ? "r" : "m") + id;
    if (state.active === key && !review) return;
    stopAudio();
    state.active = key;
    save();
    render();
    byId("order-title").focus({preventScroll:true});
  }

  function renderChannels(channel) {
    const tabs = channels.map((district, index) => {
      const done = district.calls.filter((_, i) => state.completed[index * channelSize + i]).length;
      const tab = button("", () => enter(incompleteIn(index) ?? index * channelSize), "channel");
      tab.style.setProperty("--channel", district.hue);
      tab.setAttribute("aria-current", String(index === channel));
      tab.setAttribute("aria-label", district.name + "，已完成 " + done + " 通");
      tab.append(tag("span", district.name), tag("span", done + "/" + channelSize));
      return tab;
    });
    byId("channels").replaceChildren(...tabs);
  }

  function renderHistory(session, call) {
    byId("intro").textContent = call.intro;
    const history = byId("history");
    const messages = session.asked.map((index, position) => {
      const [question, reply] = call.exchanges[index];
      const li = tag("li");
      if (position < history.children.length && history.children[position].dataset.exchange === question) {
        return history.children[position];
      }
      li.dataset.exchange = question;
      for (const [label, text] of [["你问", question], ["回话", reply]]) {
        const line = tag("p");
        const phrase = tag("span", text);
        phrase.lang = "en";
        line.append(tag("b", label), phrase);
        li.append(line);
      }
      return li;
    });
    if (messages.length >= history.children.length && messages.slice(0, history.children.length).every((item, i) => item === history.children[i])) {
      history.append(...messages.slice(history.children.length));
    } else {
      history.replaceChildren(...messages);
    }
  }

  function makeChoice(text, pos, action) {
    const select = button("", action, "choice");
    const letter = tag("i", "ABCD"[pos]);
    letter.setAttribute("aria-hidden", "true");
    const line = tag("span", text);
    line.lang = "en";
    select.append(letter, line);
    return select;
  }

  function render() {
    const session = activeSession();
    const channel = sectionFor(session.id);
    const district = channels[channel];
    const position = session.id % channelSize;
    const call = makeCall(channel, position, session.review);
    const gotReply = session.asked.includes(0);
    const finished = Object.keys(state.completed).length;
    const ready = readyReviews();
    byId("total").textContent = finished + "/" + totalCalls;
    byId("log-open").classList.toggle("has-review", ready.length > 0);
    byId("on-air").textContent = session.sent ? "帮手已出发" : session.asked.length ? "通话中" : "正在收听";
    byId("call-index").textContent = (session.review ? "回练 " : "来电 ") + (position + 1) + " / " + channelSize;
    byId("frequency").textContent = district.signal + " FM";
    document.documentElement.style.setProperty("--signal", district.hue);
    byId("studio").classList.toggle("dispatched", session.sent);
    byId("studio").classList.toggle("transmitting", !session.sent && session.asked.length > 0);
    byId("field").textContent = call.field;
    byId("order-type").textContent = session.review ? "回练出勤单" : "出勤单";
    byId("order-title").textContent = session.sent ? "出勤单已送出" : gotReply ? "把关键信息填进去" : "还需要问什么？";
    byId("hint").hidden = session.sent;
    byId("hint").setAttribute("aria-expanded", String(session.showHint && !session.sent));
    byId("hint-text").hidden = !session.showHint || session.sent;
    byId("hint-text").textContent = gotReply ? "把回话读完整，再找一句能回答「" + call.field + "」的信息。" : call.hint;
    const replyCopy = byId("reply-copy");
    replyCopy.hidden = !session.asked.length || session.sent;
    replyCopy.textContent = session.asked.length ? call.exchanges[session.asked.at(-1)][1] : "";
    renderChannels(channel);
    renderHistory(session, call);
    renderChoices(session, call, gotReply);
    renderFeedback(session, call, gotReply);
    byId("check").hidden = !gotReply || session.sent;
    byId("check").disabled = session.selection === null;
    byId("next").hidden = !session.sent;
    byId("next").textContent = session.review
      ? ready.length ? "接下一通回练" : "回到值班簿"
      : finished === totalCalls ? ready.length ? "开始回练" : "查看值班簿" : "接下一通";
    byId("speed").textContent = state.slow ? "0.8×" : "1×";
    byId("speed").setAttribute("aria-pressed", String(state.slow));
  }

  function renderChoices(session, call, gotReply) {
    const container = byId("choices");
    const seed = 17234 + session.id * 10973 + (session.review ? 917 : 0);
    if (session.sent) {
      const stamp = tag("div", "", "stamp");
      const value = tag("b", call.values[0]);
      value.lang = "en";
      stamp.append(tag("span", "已登记"), value);
      container.replaceChildren(stamp);
      return;
    }
    container.setAttribute("aria-label", gotReply ? "填写关键信息" : "选择英文问句");
    const choices = gotReply
      ? stableOrder(call.values.length, seed + 971).map((index, position) => {
        const answer = makeChoice(call.values[index], position, () => selectValue(index));
        answer.setAttribute("aria-pressed", String(session.selection === index));
        answer.classList.toggle("selected", session.selection === index);
        answer.classList.toggle("recheck", session.tried.includes(index) && session.selection !== index);
        answer.dataset.value = String(index);
        return answer;
      })
      : stableOrder(call.exchanges.length, seed).map((index, position) => {
        const ask = makeChoice(call.exchanges[index][0], position, () => askQuestion(index));
        ask.disabled = session.asked.includes(index);
        ask.classList.toggle("asked", ask.disabled);
        return ask;
      });
    container.replaceChildren(...choices);
  }

  function renderFeedback(session, call, gotReply) {
    const feedback = byId("feedback");
    const needsReview = state.pending[session.id] !== undefined;
    feedback.dataset.mode = "";
    if (session.sent) {
      feedback.dataset.mode = "good";
      if (!session.review && Object.keys(state.completed).length === totalCalls) {
        feedback.textContent = "四个街区的来电全部登记。今晚的小镇值班完成！";
        return;
      }
      feedback.textContent = needsReview ? "帮手已出发。这条来电已记入值班簿，稍后换个情境再练。"
        : session.review ? "回练通过！这条来电已从待回练移出。" : "问得准，填得对。小镇又收到了一次帮助！";
    } else if (gotReply) {
      feedback.dataset.mode = session.tried.length ? "check" : "";
      feedback.textContent = session.tried.length ? "再对照回话，留意相近的词或数字。" : "根据对方的回话，选一项填进出勤单。";
    } else if (session.asked.length) {
      feedback.dataset.mode = "check";
      feedback.textContent = "这条回话还没说清「" + call.field + "」。换个问题再问问。";
    } else {
      feedback.textContent = "按出勤单缺的信息，挑一句发给来电的人。";
    }
  }

  function askQuestion(index) {
    const session = activeSession();
    if (session.sent || session.asked.includes(0) || session.asked.includes(index)) return;
    stopAudio();
    session.asked.push(index);
    save();
    const studio = byId("studio");
    studio.classList.remove("transmitting");
    void studio.offsetWidth;
    render();
    if (index === 0) byId("order-title").focus({preventScroll:true});
    else byId("choices").querySelector("button:not(:disabled)")?.focus({preventScroll:true});
  }

  function selectValue(index) {
    const session = activeSession();
    if (!session.asked.includes(0) || session.sent) return;
    session.selection = index;
    save();
    render();
    byId("choices").querySelector('[data-value="' + index + '"]')?.focus({preventScroll:true});
  }

  function submit() {
    const session = activeSession();
    if (!session.asked.includes(0) || session.sent || session.selection === null) return;
    if (session.selection !== 0) {
      if (!session.tried.includes(session.selection)) session.tried.push(session.selection);
      session.selection = null;
      save();
      render();
      byId("choices").querySelector("button")?.focus({preventScroll:true});
      return;
    }

    session.sent = true;
    const independent = !session.hinted && session.asked.length === 1 && !session.tried.length;
    if (!session.review) {
      state.completed[session.id] = true;
      if (!independent) state.pending[session.id] = Object.keys(state.completed).length + 2;
    } else if (independent) {
      delete state.pending[session.id];
    } else {
      state.pending[session.id] = Object.keys(state.completed).length + 2;
    }
    save();
    render();
    byId("next").focus({preventScroll:true});
  }

  function openLog() {
    const session = activeSession();
    const pending = Object.keys(state.pending).length;
    const finished = Object.keys(state.completed).length;
    const ready = readyReviews();
    byId("log-summary").textContent = "已登记 " + finished + " / " + totalCalls + " 通"
      + (pending ? "，待回练 " + pending + " 通" : "") + "。"
      + (pending && !ready.length ? "再完成新的来电，就能解锁变式回练。" : "");
    byId("review-start").hidden = !ready.length;
    byId("review-start").textContent = "开始回练（" + ready.length + " 通）";
    const groups = channels.map((district, channel) => {
      const row = tag("div", "", "log-row");
      const title = tag("h3", district.name);
      title.append(tag("span", district.lesson));
      const rowButtons = tag("div", "", "log-buttons");
      for (let index = 0; index < channelSize; index++) {
        const id = channel * channelSize + index;
        const needsReview = state.pending[id] !== undefined;
        const label = needsReview ? "，待回练" : state.completed[id] ? "，已登记" : "，未登记";
        const callButton = button(String(index + 1), () => {
          log.close();
          enter(id);
        });
        callButton.setAttribute("aria-label", district.name + "第 " + (index + 1) + " 通" + label);
        callButton.dataset.status = needsReview ? "review" : state.completed[id] ? "passed" : "";
        callButton.setAttribute("aria-current", String(session.id === id && !session.review));
        rowButtons.append(callButton);
      }
      row.append(title, rowButtons);
      return row;
    });
    byId("log-channels").replaceChildren(...groups);
    log.showModal();
  }

  function beginReview() {
    const id = readyReviews()[0];
    if (id === undefined) return;
    if (log.open) log.close();
    if (state.sessions["r" + id]?.sent) delete state.sessions["r" + id];
    enter(id, true);
  }

  function nextCall() {
    const session = activeSession();
    if (!session.sent) return;
    if (session.review || Object.keys(state.completed).length === totalCalls) {
      if (readyReviews().length) beginReview();
      else openLog();
      return;
    }
    for (let offset = 1; offset < totalCalls; offset++) {
      const id = (session.id + offset) % totalCalls;
      if (!state.completed[id]) {
        enter(id);
        return;
      }
    }
  }

  function listen() {
    const listenButton = byId("listen");
    if (listenButton.dataset.playing) {
      delete listenButton.dataset.playing;
      stopAudio();
      return;
    }
    if (!audioSupported) {
      byId("audio-note").textContent = "这台设备暂时无法朗读，可以直接读来电记录。";
      byId("audio-note").hidden = false;
      return;
    }
    stopAudio();
    const token = audioToken;
    const session = activeSession();
    const call = makeCall(sectionFor(session.id), session.id % channelSize, session.review);
    const text = session.asked.length ? call.exchanges[session.asked.at(-1)].join(" ") : call.intro;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-GB";
    utterance.rate = state.slow ? 0.8 : 1;
    const voices = speechSynthesis.getVoices();
    utterance.voice = voices.find(voice => voice.lang.toLowerCase() === "en-gb")
      ?? voices.find(voice => voice.lang.toLowerCase().startsWith("en")) ?? null;
    const finish = error => {
      if (token !== audioToken) return;
      delete listenButton.dataset.playing;
      listenButton.textContent = "♪ 听一遍";
      if (!error || error === "canceled" || error === "interrupted") return;
      byId("audio-note").textContent = "这台设备暂时无法朗读，可以直接读来电记录。";
      byId("audio-note").hidden = false;
    };
    utterance.onend = () => finish();
    utterance.onerror = event => finish(event.error);
    listenButton.dataset.playing = "true";
    listenButton.textContent = "停止朗读";
    speechSynthesis.speak(utterance);
  }

  byId("hint").addEventListener("click", () => {
    const session = activeSession();
    session.showHint = !session.showHint;
    if (session.showHint) session.hinted = true;
    save();
    render();
  });
  byId("listen").addEventListener("click", listen);
  byId("speed").addEventListener("click", () => {
    state.slow = !state.slow;
    stopAudio();
    save();
    render();
  });
  byId("check").addEventListener("click", submit);
  byId("next").addEventListener("click", nextCall);
  byId("log-open").addEventListener("click", openLog);
  byId("review-start").addEventListener("click", beginReview);
  byId("help-open").addEventListener("click", () => help.showModal());
  document.querySelectorAll("[data-close]").forEach(close => {
    close.addEventListener("click", () => byId(close.dataset.close).close());
  });
  render();
})();
