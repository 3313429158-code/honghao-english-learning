const $ = (selector, parent = document) => parent.querySelector(selector);
export function node(tag, attrs = {}, ...children) {
  const element = document.createElement(tag);
  for (const [name, value] of Object.entries(attrs)) {
    if (value == null || value === false) continue;
    if (name.startsWith('on')) element.addEventListener(name.slice(2), value);
    else if (name === 'class') element.className = value;
    else element.setAttribute(name, value === true ? '' : value);
  }
  element.append(...children.flat(Infinity).filter(child => child != null));
  return element;
}
export function button(label, action, options = {}) {
  return node('button', {type:'button', onclick:action, ...options}, label);
}
export const english = text => node('span', {lang:'en'}, text);
export function choices(values, selected, select, group, lang = "en", labels = values) {
  return node('div', {class:'choices', role:'group', 'aria-label':group}, values.map((value, i) =>
    button(node('span', {lang}, value), () => select(i), {
      class:'choice', 'aria-label':labels[i], 'aria-pressed':i === selected ? 'true' : 'false', 'data-focus':group + i
    })
  ));
}
export const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
export function order(values, seed) {
  const items = values.slice();
  let state = (Math.imul(seed + 1, 2654435761) >>> 0);
  for (let i = items.length - 1; i > 0; i--) {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    const j = state % (i + 1);
    [items[i], items[j]] = [items[j], items[i]];
  }
  return items;
}
export function start(game, activity) {
  const storageKey = 'miaosang-forward-' + game.no + '-v1';
  const total = game.pairs.length;
  const blank = () => ({position:0, done:[], mastered:[], queue:[], turns:{}, practice:null, display:null});
  let progress = blank();
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (saved && Number.isInteger(saved.position) && Array.isArray(saved.queue) && Array.isArray(saved.mastered)) progress = {...progress, ...saved};
  } catch { /* Private browsing can disable storage. */ }
  const save = () => {
    try { localStorage.setItem(storageKey, JSON.stringify(progress)); }
    catch { /* The current session can still be played. */ }
  };
  let id, variant, task, draft, status, attempted, helped;
  const title = $('#game-title');
  const desc = $('#game-skill');
  const cover = $('#cover');
  const board = $('#board');
  const prompt = $('#prompt');
  const feedback = $('#feedback');
  const hint = $('#hint');
  const tally = $('#tally');
  const check = $('#check');
  const next = $('#next');
  const reset = $('#reset');
  const review = $('#review');
  const tip = $('#tip');
  const hear = $('#hear');
  const slow = $('#slow');
  const notice = $('#notice');
  const finished = $('#finished');
  const work = $('#work');
  check.textContent = activity.action || '检查';
  title.textContent = game.title;
  desc.textContent = game.skill;
  $('#mode-help').textContent = game.help;
  cover.src = './scene.webp';
  document.title = game.title + ' · 喵桑的学习小游戏';
  document.body.dataset.mode = game.mode;
  const mark = item => {
    if (!progress.queue.includes(item)) progress.queue.push(item);
  };
  function cancelVoice() {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  }
  function speak(rate) {
    if (!task?.speech) return;
    if (!('speechSynthesis' in window) || !('SpeechSynthesisUtterance' in window)) {
      notice.textContent = '这台设备暂时无法朗读，可以直接读英文题面。';
      return;
    }
    cancelVoice();
    notice.textContent = '';
    const utterance = new SpeechSynthesisUtterance(task.speech);
    utterance.lang = 'en-US';
    utterance.rate = rate;
    const voice = window.speechSynthesis.getVoices().find(item => item.lang === 'en-US');
    if (voice) utterance.voice = voice;
    utterance.onerror = event => {
      if (event.error !== 'interrupted' && event.error !== 'canceled') notice.textContent = '设备语音暂时不可用，可以直接读英文题面。';
    };
    window.speechSynthesis.speak(utterance);
  }
  function restore() {
    const record = progress.display;
    if (record?.id === id && record.variant === variant && record.review === Boolean(progress.practice)) {
      draft = record.draft;
      status = record.status;
      attempted = record.attempted;
      helped = record.helped;
    } else {
      draft = activity.initial(task);
      status = '';
      attempted = false;
      helped = false;
    }
  }
  function checkpoint() {
    progress.display = {id, variant, review:Boolean(progress.practice), draft, status, attempted, helped};
    save();
  }
  function clearFeedback() {
    feedback.dataset.kind = 'idle';
    feedback.textContent = '';
  }
  function message(kind, copy) {
    feedback.dataset.kind = kind;
    feedback.textContent = copy;
  }
  function load() {
    cancelVoice();
    notice.textContent = '';
    id = progress.practice ? progress.practice.ids[progress.practice.at] : progress.position;
    if (id == null || game.pairs[id] == null) {
      work.hidden = true;
      finished.hidden = false;
      finished.textContent = progress.practice
        ? (progress.queue.length ? '这轮回练已完成，还有 ' + progress.queue.length + ' 个考点待独立答对。再开一轮可以继续巩固。' : '这轮回练已完成，待回练的考点都独立答对了。')
        : '本轮结束。你独立答对了 ' + progress.mastered.length + ' / ' + total + ' 个考点。';
      updateHeader();
      return;
    }
    work.hidden = false;
    finished.hidden = true;
    variant = progress.practice ? 1 + ((progress.turns[id] || 0) % 2) : 0;
    task = game.make(game.pairs[id], variant, id);
    restore();
    prompt.replaceChildren(...task.prompt.map(line => node('p', {lang:line[0]}, line[1])));
    hear.hidden = slow.hidden = !task.speech;
    clearFeedback();
    if (status === 'correct') message('good', '答对了！' + task.explain);
    if (status === 'wrong') message('wrong', activity.feedback?.(task, draft) || task.hint);
    draw(false);
    update();
    checkpoint();
  }
  function updateHeader() {
    const group = progress.practice;
    const current = group ? Math.min(group.at + 1, group.ids.length) : Math.min(progress.position + 1, total);
    tally.textContent = (group ? '错题回练 ' : '主练 ') + current + ' / ' + (group ? group.ids.length : total);
    review.textContent = group ? '回到主练' : '错题回练（' + progress.queue.length + '）';
    review.disabled = !group && !progress.queue.length;
    $('#again-review').hidden = finished.hidden || !group || !progress.queue.length;
  }
  function update() {
    hint.hidden = !helped;
    hint.textContent = helped ? task.hint : '';
    check.hidden = status === 'correct';
    next.hidden = status !== 'correct';
    reset.disabled = tip.disabled = status === 'correct';
    const actions = $('#actions');
    actions.dataset.complete = status === 'correct' ? 'true' : 'false';
    board.classList.toggle('solved', status === 'correct');
    $('#skip').hidden = status !== 'wrong';
    updateHeader();
  }
  function draw(restoreFocus = true) {
    const previous = document.activeElement?.dataset.focus;
    const scrollTop = window.scrollY;
    board.replaceChildren(activity.draw(task, draft, {
      locked:status === 'correct',
      change(mutator, redraw = true) {
        if (status === 'correct') return;
        mutator(draft);
        if (status === 'wrong') {
          status = '';
          clearFeedback();
        }
        checkpoint();
        if (redraw) draw();
        update();
      }
    }));
    if (status === 'correct') {
      for (const control of board.querySelectorAll('button, input, textarea, select')) control.disabled = true;
    } else if (restoreFocus && previous) {
      Array.from(board.querySelectorAll('[data-focus]')).find(el => el.dataset.focus === previous)?.focus({preventScroll:true});
      if (window.scrollY !== scrollTop) window.scrollTo(0, scrollTop);
    }
  }
  function advance() {
    if (progress.practice) {
      progress.turns[id] = (progress.turns[id] || 0) + 1;
      progress.practice.at++;
    } else progress.position++;
    progress.display = null;
    save();
    load();
    (finished.hidden ? prompt : finished).focus();
  }
  check.addEventListener('click', () => {
    if (!task || status === 'correct') return;
    if (!activity.ready(task, draft)) {
      message('info', activity.incomplete || '先完成工作台上的操作，再提交。');
      return;
    }
    if (activity.correct(task, draft)) {
      if (progress.practice && !attempted && !helped) progress.queue = progress.queue.filter(item => item !== id);
      if (!progress.practice && !progress.done.includes(id)) progress.done.push(id);
      if (!attempted && !helped && !progress.mastered.includes(id)) progress.mastered.push(id);
      status = 'correct';
      message('good', '答对了！' + task.explain);
    } else {
      mark(id);
      attempted = true;
      status = 'wrong';
      message('wrong', activity.feedback?.(task, draft) || task.hint);
    }
    checkpoint();
    draw(false);
    update();
    if (status === 'correct') next.focus();
  });
  next.addEventListener('click', advance);
  $('#skip').addEventListener('click', advance);
  reset.addEventListener('click', () => {
    if (status === 'correct') return;
    draft = activity.initial(task);
    status = '';
    clearFeedback();
    checkpoint();
    draw(false);
    update();
  });
  tip.addEventListener('click', () => {
    if (status === 'correct') return;
    helped = true;
    mark(id);
    checkpoint();
    update();
  });
  function toggleReview() {
    if (progress.practice) {
      progress.display = progress.practice.main;
      progress.practice = null;
    } else {
      if (!progress.queue.length) return;
      progress.practice = {ids:progress.queue.slice(), at:0, main:progress.display};
      progress.display = null;
    }
    save();
    load();
    (finished.hidden ? prompt : finished).focus();
  }
  review.addEventListener('click', toggleReview);
  $('#again-review').addEventListener('click', () => {
    const main = progress.practice.main;
    progress.practice = {ids:progress.queue.slice(), at:0, main};
    progress.display = null;
    save();
    load();
    prompt.focus();
  });
  hear.addEventListener('click', () => speak(0.95));
  slow.addEventListener('click', () => speak(0.68));
  window.addEventListener('pagehide', cancelVoice);
  load();
}
