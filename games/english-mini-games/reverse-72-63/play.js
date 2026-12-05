export const content = (value) => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
})[character]);

export function mount(game) {
  const $ = (query) => document.querySelector(query);
  const key = 'english-reverse-v1-' + game.id;
  const empty = () => ({index: 0, run: 'main', queue: [], done: [], feedback: '', solved: false, marked: false});
  let record = empty();
  let model;
  let session = 0;
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    if (saved && ['main', 'review'].includes(saved.run) && Number.isInteger(saved.index)) {
      record = {...empty(), ...saved};
    }
  } catch {}
  const write = () => {
    try {
      localStorage.setItem(key, JSON.stringify({...record, model}));
    } catch {}
  };
  let savedModel;
  try { savedModel = JSON.parse(localStorage.getItem(key))?.model; } catch {}
  const reviewRounds = () => record.queue.map(base => game.review[base]).filter(Boolean);
  const rounds = () => record.run === 'review' ? reviewRounds() : game.rounds;
  const problem = () => rounds()[record.index];
  const isFinished = () => !problem();
  model = savedModel ?? (problem() ? game.start(problem()) : null);

  document.title = game.title + ' · 英语小游戏';
  document.body.classList.add(game.skin);
  document.documentElement.style.setProperty('--scene', 'url("' + new URL('scene.webp', document.baseURI).href + '")');
  $('#title').textContent = game.title;
  $('#style').textContent = game.id + ' · ' + game.style;
  $('#action').textContent = game.action;
  $('#tip').textContent = game.help;
  $('#check').textContent = game.check;
  if (game.soloArt) document.body.classList.add('solo-art');

  function draw({focus} = {}) {
    const number = record.index + 1;
    const task = problem();
    $('#mode').textContent = record.run === 'main' ? '主线' : '换题回练';
    $('#progress-text').textContent = Math.min(number, rounds().length) + ' / ' + rounds().length;
    $('#progress').max = Math.max(1, rounds().length);
    $('#progress').value = task ? record.index + Number(record.solved) : rounds().length;
    $('#round-note').textContent = task?.chapter ?? '本轮完成';
    $('#instruction').textContent = task?.prompt ?? game.finish;
    $('#toolbox').hidden = !task;
    $('#reset-step').hidden = !task || !game.reset;
    $('#review').hidden = record.run === 'review' || !record.done.includes('main') || !record.queue.length;
    $('#main-rounds').hidden = record.run === 'main' && Boolean(task);
    $('#reset-game').hidden = !task;
    $('#next').hidden = !task || !record.solved;
    $('#check').hidden = !task || record.solved;
    $('#hint').hidden = !task || record.solved || !task.hint;
    $('#speak').hidden = !task || !('speechSynthesis' in window);
    $('#feedback').textContent = record.feedback;
    $('#feedback').dataset.status = record.solved ? 'success' : record.feedback ? 'notice' : '';
    $('#play-area').innerHTML = task
      ? game.render(task, model, record.solved)
      : '<div class="completed"><strong>' + (record.run === 'review' ? '换题回练结束' : '主线全部完成') +
        '</strong><p>' + (record.run === 'main' && record.queue.length
          ? '有 ' + record.queue.length + ' 道任务可以换个情境再练。' : '可以返回主线再玩一轮。') + '</p></div>';
    $('#play-area').inert = Boolean(record.solved && !game.interactiveAfter);
    if (focus) $('#play-area').querySelector(focus)?.focus({preventScroll: true});
  }

  function change(value, drawOptions) {
    model = value;
    if (!record.solved) record.feedback = '';
    write();
    if (drawOptions !== false) draw(drawOptions);
    else if (!record.solved) {
      $('#feedback').textContent = '';
      $('#feedback').dataset.status = '';
    }
  }

  function mark() {
    record.marked = true;
    if (record.run === 'main' && !record.queue.includes(record.index)) record.queue.push(record.index);
  }

  function stopSpeech() {
    if ('speechSynthesis' in window) speechSynthesis.cancel();
  }

  function begin(run) {
    ++session;
    stopSpeech();
    record = {...record, index: 0, run, feedback: '', solved: false, marked: false};
    model = problem() ? game.start(problem()) : null;
    write();
    draw();
    $('#instruction').focus({preventScroll: true});
  }

  $('#play-area').addEventListener('click', (event) => {
    const control = event.target.closest('[data-act]');
    if (control && problem() && (!record.solved || game.interactiveAfter)) {
      const id = control.dataset.act;
      const next = game.move(problem(), model, id, event);
      if (next !== undefined) change(next, {focus: '[data-act="' + CSS.escape(id) + '"]'});
    }
  });
  $('#play-area').addEventListener('input', event => {
    if (!problem() || record.solved) return;
    const control = event.target.closest('[data-input]');
    if (control && game.input) change(game.input(model, control.dataset.input, control.value), false);
  });

  const interaction = {
    get model() { return model; },
    get problem() { return problem(); },
    get locked() { return record.solved || !problem(); },
    get session() { return session; },
    set: change
  };
  game.connect?.($('#play-area'), interaction);

  $('#check').addEventListener('click', () => {
    if (!problem() || record.solved) return;
    const result = game.judge(problem(), model);
    if (!result.ok && !result.incomplete) mark();
    record.solved = result.ok;
    record.feedback = result.text;
    write();
    draw();
    if (result.ok) $('#next').focus({preventScroll: true});
    else $('#feedback').focus({preventScroll: true});
  });
  $('#next').addEventListener('click', () => {
    if (!record.solved) return;
    ++session;
    stopSpeech();
    record.index += 1;
    record.solved = false;
    record.marked = false;
    record.feedback = '';
    model = problem() ? game.start(problem()) : null;
    if (isFinished() && !record.done.includes(record.run)) record.done.push(record.run);
    write();
    draw();
    $('#instruction').focus({preventScroll: true});
  });
  $('#hint').addEventListener('click', () => {
    if (!problem() || record.solved) return;
    mark();
    record.feedback = problem().hint;
    write();
    draw();
    $('#feedback').focus({preventScroll: true});
  });
  $('#speak').addEventListener('click', () => {
    if (!problem() || !('speechSynthesis' in window)) return;
    stopSpeech();
    const read = new SpeechSynthesisUtterance(game.speak?.(problem()) ?? problem().prompt);
    read.lang = 'en-US';
    read.rate = 0.84;
    read.onerror = event => {
      if (event.error === 'interrupted' || event.error === 'canceled') return;
      $('#feedback').textContent = '当前设备没有可用的英语语音，仍可读屏幕上的英文。';
    };
    speechSynthesis.speak(read);
  });
  $('#reset-step').addEventListener('click', () => {
    if (!problem() || record.solved) return;
    change(game.start(problem()));
  });
  $('#review').addEventListener('click', () => begin('review'));
  $('#main-rounds').addEventListener('click', () => begin('main'));
  $('#reset-game').addEventListener('click', () => {
    if (window.confirm('从本模式第一关重新开始？')) begin(record.run);
  });
  draw();
}

export const done = (text) => ({ok: true, text});
export const retry = (text) => ({ok: false, text});
export const waitFor = (text) => ({ok: false, text, incomplete: true});

export function swap(array, index, item) {
  return array.map((value, position) => position === index ? item : value);
}
