'use strict';
const $ = (id) => document.getElementById(id);
const modeNames = { match: '配对消消乐', deliver: '听音投递', context: '语境选词', spell: '听音拼写', list: '完整词表' };
const memory = new Map(),
  cache = new Map(),
  prefix = 'hongren.word-post.v1.';
let units = [],
  words = new Map(),
  unit = 5,
  mode = 'match',
  retry = false,
  game,
  selection = null,
  tableFilter = 'all',
  pen = false,
  message = '',
  audioContext,
  activeAudio,
  voiceRequest = 0;
const esc = (s) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );
const normalized = (s) =>
  String(s)
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[’‘]/g, "'")
    .replace(/['.‘’]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
const mixed = (arr) => {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};
const read = (k, def) => {
  try {
    return JSON.parse(localStorage.getItem(prefix + k) || 'null') ?? memory.get(k) ?? def;
  } catch {
    return memory.get(k) ?? def;
  }
};
function write(k, v) {
  memory.set(k, v);
  try {
    localStorage.setItem(prefix + k, JSON.stringify(v));
  } catch {
    $('storage-note').textContent = '浏览器未允许保存，本次进度只保留到关闭此页。';
  }
}
const inScope = () => (unit ? units[unit - 1].words : units.flatMap((u) => u.words));
const wordState = (id, m) => read('word.' + id + '.' + m, {});
const misses = (m) =>
  inScope().filter((w) =>
    m ? wordState(w.id, m).wrong : ['match', 'deliver', 'context', 'spell'].some((k) => wordState(w.id, k).wrong),
  );
const gameKey = () => ['round', unit, mode, retry ? 'review' : 'main'].join('.');
let effectsOn = read('effects', true);
let effectsBus;
function effectSound(cue) {
  if (!effectsOn || unit !== 5) return;
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return;
  try {
    audioContext ||= new Audio();
    if (audioContext.state !== 'running') audioContext.resume().catch(() => {});
    if (!effectsBus) {
      effectsBus = audioContext.createGain();
      effectsBus.connect(audioContext.destination);
    }
    const notes = {
      select: [540],
      right: [580, 790],
      wrong: [320, 260],
      stamp: [490, 660, 830],
      finish: [523, 659, 784, 1047],
    }[cue];
    const now = audioContext.currentTime;
    effectsBus.gain.setValueAtTime(0.65, now);
    notes.forEach((hz, index) => {
      const tone = audioContext.createOscillator(), envelope = audioContext.createGain();
      const start = now + index * 0.095, end = start + (cue === 'finish' ? 0.22 : 0.13);
      tone.type = cue === 'stamp' ? 'triangle' : 'sine';
      tone.frequency.setValueAtTime(hz, start);
      envelope.gain.setValueAtTime(0.001, start);
      envelope.gain.exponentialRampToValueAtTime(cue === 'select' ? 0.03 : 0.095, start + 0.012);
      envelope.gain.exponentialRampToValueAtTime(0.001, end);
      tone.connect(envelope);
      envelope.connect(effectsBus);
      tone.onended = () => { tone.disconnect(); envelope.disconnect(); };
      tone.start(start);
      tone.stop(end + 0.015);
    });
  } catch { /* Games and word pronunciation also work without effects. */ }
}
function markWord(id, ok, first = true) {
  const r = wordState(id, mode);
  if (!ok) {
    r.wrong = true;
    r.errors = (r.errors || 0) + 1;
  } else if (first) {
    r.wrong = false;
    r.clean = true;
  }
  r.seen = true;
  write('word.' + id + '.' + mode, r);
}
function stopVoice() {
  voiceRequest++;
  try {
    activeAudio?.stop();
  } catch {}
  activeAudio = null;
  if ('speechSynthesis' in window) window.speechSynthesis.cancel();
}
function fallbackVoice(w, token) {
  if (token !== voiceRequest) return;
  if (!('speechSynthesis' in window)) {
    $('voice-note').textContent = '发音暂时未能播放，可再次点击朗读。';
    return;
  }
  const u = new SpeechSynthesisUtterance(w.en);
  u.lang = 'en-GB';
  u.rate = 0.86;
  u.onerror = (e) => {
    if (token === voiceRequest && e.error !== 'interrupted')
      $('voice-note').textContent = '发音暂时未能播放，可再次点击朗读。';
  };
  window.speechSynthesis.speak(u);
}
async function speak(id) {
  const w = words.get(id);
  if (!w) return;
  stopVoice();
  const token = voiceRequest;
  $('voice-note').textContent = '';
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) throw Error('audio');
    audioContext ||= new AC();
    await audioContext.resume();
    if (!cache.has(w.unit))
      cache.set(
        w.unit,
        fetch('audio/unit-' + w.unit + '.mp3')
          .then((r) => {
            if (!r.ok) throw Error();
            return r.arrayBuffer();
          })
          .then((b) => audioContext.decodeAudioData(b))
          .catch((e) => {
            cache.delete(w.unit);
            throw e;
          }),
      );
    const buffer = await cache.get(w.unit);
    if (token !== voiceRequest) return;
    activeAudio = audioContext.createBufferSource();
    activeAudio.buffer = buffer;
    activeAudio.connect(audioContext.destination);
    activeAudio.start(0, w.audio[0], w.audio[1]);
  } catch {
    fallbackVoice(w, token);
  }
}
function setRoute(replace = false) {
  const url = new URL(location.href);
  url.search = '';
  url.searchParams.set('unit', unit || 'all');
  url.searchParams.set('mode', mode);
  if (retry && mode !== 'list') url.searchParams.set('review', '1');
  history[replace ? 'replaceState' : 'pushState'](null, '', url);
}
function readRoute() {
  const q = new URLSearchParams(location.search),
    n = q.get('unit');
  unit = n === 'all' ? 0 : /^[1-6]$/.test(n || '') ? Number(n) : 5;
  mode = Object.hasOwn(modeNames, q.get('mode')) ? q.get('mode') : 'match';
  if (mode === 'deliver' && unit !== 5) mode = 'match';
  retry = q.get('review') === '1' && mode !== 'list';
}
function planGame() {
  const pool = retry ? misses(mode) : inScope();
  return {
    deck: mixed(pool.map((w) => w.id)),
    done: [],
    trouble: [],
    score: 0,
    batch: null,
    feedback: null,
    options: null,
    draft: '',
  };
}
function persist() {
  write(gameKey(), game);
}
function loadGame(fresh = false) {
  selection = null;
  message = '';
  if (mode === 'list') return;
  game = fresh ? null : read(gameKey(), null);
  if (
    !game ||
    !Array.isArray(game.deck) ||
    !Array.isArray(game.done) ||
    !Array.isArray(game.trouble) ||
    game.deck.some((id) => !words.has(id))
  ) {
    game = planGame();
    persist();
  }
  prepare();
}
function prepare() {
  if (mode === 'match' && !game.batch && game.done.length < game.deck.length) {
    const rest = game.deck.filter((id) => !game.done.includes(id));
    const size = rest.length === 6 ? 4 : Math.min(rest.length, 5);
    const batch = rest.slice(0, size);
    game.batch = { ids: batch, left: mixed(batch), right: mixed(batch), solved: [] };
    persist();
  }
  if (mode === 'deliver' && !game.options && game.done.length < game.deck.length) {
    const target = current().zh;
    const meanings = [...new Set(inScope().map(w => w.zh))].filter(meaning => meaning !== target);
    game.options = mixed([target, ...mixed(meanings).slice(0, 2)]);
    persist();
  }
  if (mode === 'context' && !game.options && game.done.length < game.deck.length) {
    const w = current(),
      key = blank(w);
    game.options = mixed([key, ...w.distractors]);
    persist();
  }
}
const current = () => words.get(game.deck[game.done.length]);
const blank = (w) => w.context.match(/\[([^\]]+)\]/)[1];
function navigate(nextUnit, nextMode, review = false, fresh = false) {
  stopVoice();
  unit = nextUnit;
  mode = nextMode === 'deliver' && nextUnit !== 5 ? 'match' : nextMode;
  retry = review;
  tableFilter = 'all';
  pen = false;
  setRoute();
  loadGame(fresh);
  render();
}
function navigation() {
  const u = unit ? units[unit - 1] : null,
    rows = inScope(),
    extra = rows.filter((w) => w.kind === 'name').length;
  $('tagline').textContent = u ? u.question : 'Words and expressions · Units 1–6';
  $('mark-unit').textContent = u ? 'U ' + String(unit).padStart(2, '0') : 'U 1–6';
  $('stamp').src =
    '../books/pages/english/' + String(6 + 12 * ((unit || 1) - 1)).padStart(3, '0') + '.webp';
  $('units').innerHTML = [
    ...units.map((u) => ({ id: u.id, t: 'Unit ' + u.id, sub: u.title })),
    { id: 0, t: '全册混练', sub: '六个单元' },
  ]
    .map(
      (x) =>
        '<button data-unit="' +
        x.id +
        '" aria-pressed="' +
        (unit === x.id) +
        '"><b>' +
        esc(x.t) +
        '</b><small>' +
        esc(x.sub) +
        '</small></button>',
    )
    .join('');
  $('unit-info').innerHTML =
    '<h2>' +
    (u ? 'Unit ' + unit + ' · ' + esc(u.title) : '全册混练') +
    '</h2><span class="small">' +
    (rows.length - extra) +
    ' 条词汇与表达' +
    (extra ? ' ＋ ' + extra + ' 个专有名词' : '') +
    '</span>' +
    '<span class="small">课本词表 ' +
    (unit !== 6 ? '<a href="../books/?book=english#p78">第 78 页 ↗</a>' : '') +
    ([0, 2, 5, 6].includes(unit) ? ' <a href="../books/?book=english#p79">第 79 页 ↗</a>' : '') +
    '</span>';
  $('sound-setting').hidden = unit !== 5;
  $('sound-effects').setAttribute('aria-pressed', String(effectsOn));
  $('sound-effects').textContent = effectsOn ? '游戏音效：开' : '游戏音效：关';
  $('modes').innerHTML = Object.entries(modeNames)
    .filter(([key]) => key !== 'deliver' || unit === 5)
    .map(
      ([k, n]) => '<button data-mode="' + k + '" aria-pressed="' + (mode === k) + '">' + n + '</button>',
    )
    .join('');
}
function troubleCount() {
  return misses(mode).length;
}
const stops = ['设计室', '装配间', '试验场'];
function routeStrip(done, total) {
  if (unit !== 5 || mode === 'list' || !total) return '';
  const milestones = [...new Set([Math.ceil(total / 3), Math.ceil(total * 2 / 3), total])];
  const stamps = milestones.map((goal, i) =>
    '<span class="destination' + (done >= goal ? ' stamped' : '') + '">' +
    '<i aria-hidden="true">' + (done >= goal ? '✓' : '·') + '</i>' + stops[i] + ' ' + goal + '</span>').join('');
  return '<div class="mail-route" aria-label="投递路线"><div class="route-stops">' + stamps +
    '</div><div class="road" aria-hidden="true"><div class="mail-van" style="left:' + (done / total * 100) +
    '%"><i></i></div></div><span class="airmail" aria-hidden="true">✉</span><span class="mark-fx" aria-hidden="true">签收</span></div>';
}
function celebrate(ok, done, tiles = []) {
  if (unit !== 5) return;
  const total = game.deck.length;
  const milestone = ok && (done === Math.ceil(total / 3) || done === Math.ceil(2 * total / 3));
  const cue = !ok ? 'wrong' : milestone || done === total ? 'stamp' : 'right';
  const stage = $('stage').firstElementChild;
  if (!stage) return;
  stage.classList.add('effect-' + cue);
  for (const tile of tiles) {
    const node = stage.querySelector('[data-tile="' + tile.id + '"][data-side="' + tile.side + '"]');
    node?.classList.add(ok ? 'matched-now' : 'try-again');
  }
  effectSound(cue);
}
function topCard(title) {
  const done =
      game.done.length + (mode === 'match' ? game.batch?.solved.length || 0 : game.feedback ? 1 : 0),
    total = game.deck.length;
  return (
    '<div class="cardtop"><h3>' +
    esc(title) +
    '</h3><span class="small">' +
    (retry ? '错词重练' : '本轮练习') +
    '</span></div>' +
    '<div class="scoreline"><span>已练 ' +
    done +
    ' / ' +
    total +
    ' 条</span><strong>' +
    game.score +
    ' 积分</strong></div><div class="track" role="progressbar" aria-label="本轮进度" aria-valuenow="' +
    done +
    '" aria-valuemin="0" aria-valuemax="' +
    (total || 1) +
    '"><i style="width:' +
    (total ? (done / total) * 100 : 0) +
    '%"></i></div>' + routeStrip(done, total)
  );
}
function reviewButtons() {
  const n = troubleCount();
  return (
    '<div class="buttons">' +
    (n ? '<button class="minor" data-retry>只练本模式错词（' + n + '）</button>' : '') +
    (retry ? '<button class="minor" data-main>回到完整练习</button>' : '') +
    '<button class="minor" data-mode="list">查看完整词表</button></div>'
  );
}
function finished() {
  if (!game.deck.length)
    return '<h3>这个模式目前没有错词</h3><button class="primary" data-main>回到完整练习</button>';
  return (
    topCard(unit === 5 ? '本轮投递完成' : '这一轮练完了') +
    '<p class="summary">共练了 <b>' +
    game.deck.length +
    '</b> 条，首次答对 <b>' +
    game.score / 10 +
    '</b> 条。</p>' +
    '<div class="buttons"><button class="primary" data-new>' +
    (retry ? '再练待巩固错词' : '重新打乱再练') +
    '</button></div>' +
    reviewButtons()
  );
}
function matching() {
  const b = game.batch;
  const column = (side, ids) =>
    '<div class="match-column"><span class="col-label">' +
    (side === 'left' ? '英语 · 点词听音' : '中文释义') +
    '</span>' +
    ids
      .map((id) => {
        const w = words.get(id),
          ink = side === 'left' && Ink.learned(w.en.toLowerCase()),
          done = b.solved.includes(id),
          on = selection?.side === side && selection.id === id;
        return (
          '<button data-tile="' +
          id +
          '" data-side="' +
          side +
          '" aria-pressed="' +
          on +
          '" ' +
          (done ? 'disabled class="tile paired"' : 'class="tile' + (ink ? ' highlighted' : '') + '"') +
          (side === 'left' ? ' lang="en"' : '') +
          '>' +
          (done ? '✓ ' : '') +
          esc(side === 'left' ? w.en : w.zh) +
          '</button>'
        );
      })
      .join('') +
    '</div>';
  return (
    topCard('配对消消乐') +
    '<button class="minor pen" data-pen aria-pressed="' +
    pen +
    '">' +
    (pen ? '荧光笔已开 · 点此返回配对' : '用荧光笔标生词') +
    '</button><p class="status" role="status">' +
    esc(message || '选一个英语词，再点对应的中文，也可以先选中文。') +
    '</p><div class="match">' +
    column('left', b.left) +
    column('right', b.right) +
    '</div>' +
    (b.solved.length === b.ids.length
      ? '<div class="buttons"><button class="primary" data-batch-next>' +
        (game.done.length + b.ids.length === game.deck.length ? '查看本轮成绩' : '领取下一组 →') +
        '</button></div>'
      : '') +
    reviewButtons()
  );
}
function pressTile(id, side) {
  if (!game.batch || game.batch.solved.includes(id)) return;
  if (side === 'left') {
    speak(id);
    if (pen) {
      const w = words.get(id);
      Ink.rememberGame(w, w.unit);
      message = w.en + ' · ' + w.zh + '，已标黄并收进生词本。';
      drawStage();
      return;
    }
  }
  if (!selection || selection.side === side) {
    if (unit === 5 && side === 'right') effectSound('select');
    selection = selection?.id === id && selection.side === side ? null : { id, side };
    message = selection ? '已选中，请点另一栏里对应的一张。' : '';
    drawStage();
    return;
  }
  const en = side === 'left' ? id : selection.id,
    zh = side === 'right' ? id : selection.id;
  selection = null;
  if (en === zh) {
    const clean = !game.trouble.includes(en);
    game.batch.solved.push(en);
    markWord(en, true, clean);
    if (clean) game.score += 10;
    message =
      words.get(en).en +
      ' · ' +
      words.get(en).zh +
      (clean ? '，配对成功，得 10 分。' : '，这次配对正确，可在错词里再练。');
  } else {
    if (!game.trouble.includes(en)) game.trouble.push(en);
    markWord(en, false);
    message = '这两张不匹配，再听听英语、看看另一栏。';
  }
  persist();
  drawStage();
  celebrate(en === zh, game.done.length + game.batch.solved.length, [{id: en, side:'left'}, {id: zh, side:'right'}]);
}
function drawAfterAdvance() {
  drawStage();
  if (game.deck.length && game.done.length === game.deck.length && game.score > 0) {
    window.HongrenRewards.markTask('words').catch(() => {});
  }
  if (unit === 5 && game.deck.length && game.done.length === game.deck.length) {
    $('stage').firstElementChild?.classList.add('effect-finish');
    effectSound('finish');
  }
}
function batchNext() {
  if (!game.batch || game.batch.solved.length !== game.batch.ids.length) return;
  game.done.push(...game.batch.ids);
  game.batch = null;
  selection = null;
  message = '';
  persist();
  prepare();
  drawAfterAdvance();
}
function rectFeedback(w, f) {
  return (
    '<div class="feedback ' +
    (f.ok ? '' : 'wrong') +
    '"><div class="feedback-head"><b>' +
    (f.ok ? '✓ 答对了，得 10 分' : '收进错词，再记一次') +
    '</b><button class="minor" data-voice="' +
    w.id +
    '">听读音 ♪</button></div>' +
    '<p><strong lang="en">' +
    esc(w.en) +
    '</strong>　' +
    esc(w.zh) +
    '　' +
    bookmark(w) +
    '</p>' +
    (mode === 'context'
      ? '<p lang="en">' +
        esc(w.context.replace(/\[([^\]]+)\]/, '$1')) +
        '</p><p>' +
        esc(w.translation) +
        '</p>'
      : '') +
    '<button class="primary" data-next>' +
    (game.done.length + 1 === game.deck.length ? '看本轮成绩' : '下一词 →') +
    '</button></div>'
  );
}
function delivery(w, feedback) {
  const options = game.options.map((meaning, i) => {
    const state = !feedback ? '' : meaning === w.zh ? ' signed' : meaning === feedback.value ? ' returned' : '';
    return '<button type="button" class="mailbox' + state + '" data-option="' + i + '" ' +
      (feedback ? 'disabled' : '') + '><i class="mail-slot" aria-hidden="true"></i><span class="mail-address">' +
      esc(meaning) + '</span><small>' + (state === ' signed' ? '✓ 正确地址' : state === ' returned' ? '需改投' :
      String.fromCharCode(65 + i) + ' 号邮筒') + '</small></button>';
  }).join('');
  return '<div class="listen-letter"><button type="button" class="play" data-voice="' + w.id +
    '">▷ 听本封来信</button><span>听英文，点对应的中文邮筒。可以重复听。</span></div>' +
    '<div class="mailboxes">' + options + '</div>';
}
function single() {
  const w = current(),
    f = game.feedback;
  let body = '';
  if (mode === 'deliver') body = delivery(w, f);
  else if (mode === 'context') {
    body =
      '<p class="sentence" lang="en">' +
      esc(w.context).replace(/\[[^\]]+\]/, '<span class="gap">?</span>') +
      '</p><div class="option-grid">' +
      game.options
        .map(
          (o, i) =>
            '<button class="option ' +
            (f?.value === o ? 'selected' : '') +
            '" data-option="' +
            i +
            '" lang="en" ' +
            (f ? 'disabled' : '') +
            '>' +
            esc(o) +
            '</button>',
        )
        .join('') +
      '</div>';
  } else {
    body =
      '<button class="play" data-voice="' +
      w.id +
      '">▷ 听这个词</button><p class="small">听完写出英语。短语请写完整。</p><form class="input-row" id="spelling"><input type="text" aria-label="听写答案" placeholder="输入英语…" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="160" value="' +
      esc(f ? f.value : game.draft || '') +
      '" ' +
      (f ? 'disabled' : '') +
      '>' +
      (!f ? '<button class="primary" type="submit">提交拼写</button>' : '') +
      '</form>';
  }
  return (
    topCard(modeNames[mode]) +
    '<div class="question">' +
    body +
    (f ? rectFeedback(w, f) : '') +
    '</div><p class="status" role="status">' +
    esc(message) +
    '</p>' +
    reviewButtons()
  );
}
function attempt(value) {
  if (game.feedback || !current()) return;
  if (!value.trim()) {
    message = '先写出听到的词，再提交。';
    drawStage();
    document.querySelector('#spelling input')?.focus();
    return;
  }
  const w = current(),
    ok = mode === 'deliver' ? value === w.zh :
      mode === 'context'
        ? value === blank(w)
        : [w.en, ...(w.also || [])].some((x) => normalized(value) === normalized(x));
  game.feedback = { ok, value };
  if (ok) game.score += 10;
  else if (!game.trouble.includes(w.id)) game.trouble.push(w.id);
  markWord(w.id, ok);
  message = '';
  persist();
  drawStage();
  celebrate(ok, game.done.length + 1);
}
function nextWord() {
  if (!game.feedback) return;
  game.done.push(current().id);
  game.feedback = null;
  game.options = null;
  game.draft = '';
  message = '';
  stopVoice();
  persist();
  prepare();
  drawAfterAdvance();
}
function bookmark(w) {
  return (
    '<button class="minor" data-bookmark="' +
    w.id +
    '">' +
    (Ink.learned(w.en.toLowerCase()) ? '已标黄 ✓' : '标出生词') +
    '</button>'
  );
}
function list() {
  const entries = inScope().filter((w) =>
    tableFilter === 'bad'
      ? ['match', 'deliver', 'context', 'spell'].some((m) => wordState(w.id, m).wrong)
      : tableFilter === 'word'
        ? w.kind === 'word'
        : tableFilter === 'name'
          ? w.kind === 'name'
          : true,
  );
  return (
    '<div class="cardtop"><h3>完整词表</h3><span class="small">点英语听发音</span></div><div class="filters"><label>显示 <select id="list-filter">' +
    [
      ['all', '全部条目'],
      ['word', '词汇与表达'],
      ['name', '专有名词'],
      ['bad', '我的错词'],
    ]
      .map(
        ([k, n]) =>
          '<option value="' + k + '" ' + (tableFilter === k ? 'selected' : '') + '>' + n + '</option>',
      )
      .join('') +
    '</select></label><span>' +
    entries.length +
    ' 条</span></div><div class="lists">' +
    units
      .map((u) => {
        const rows = entries.filter((w) => w.unit === u.id);
        if (!rows.length) return '';
        return (
          '<h4>Unit ' +
          u.id +
          ' · ' +
          esc(u.title) +
          '</h4><table class="wordbook"><thead><tr><th>英语</th><th>中文</th><th>待巩固</th><th>生词本</th></tr></thead><tbody>' +
          rows
            .map(
              (w) =>
                '<tr><td><button data-voice="' +
                w.id +
                '" lang="en">' +
                esc(w.en) +
                ' ♪</button></td><td>' +
                esc(w.zh) +
                (w.kind === 'name' ? ' <small>（专名）</small>' : '') +
                '</td><td>' +
                (['match', 'deliver', 'context', 'spell']
                  .filter((m) => wordState(w.id, m).wrong)
                  .map((m) => modeNames[m])
                  .join('、') || '—') +
                '</td><td>' +
                bookmark(w) +
                '</td></tr>',
            )
            .join('') +
          '</tbody></table>'
        );
      })
      .join('') +
    (entries.length ? '' : '<p>当前范围没有这一类词条。</p>') +
    '</div>'
  );
}
function drawStage() {
  $('stage').innerHTML =
    '<section class="activity">' +
    (mode === 'list'
      ? list()
      : game.done.length >= game.deck.length
        ? finished()
        : mode === 'match'
          ? matching()
          : single()) +
    '</section>';
  $('stage').removeAttribute('aria-busy');
}
function render() {
  navigation();
  drawStage();
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b || !units.length) return;
  const d = b.dataset;
  if ('effects' in d) {
    effectsOn = !effectsOn;
    write('effects', effectsOn);
    if (effectsOn) effectSound('select');
    else if (effectsBus) effectsBus.gain.setValueAtTime(0, audioContext.currentTime);
    b.setAttribute('aria-pressed', String(effectsOn));
    b.textContent = effectsOn ? '游戏音效：开' : '游戏音效：关';
    return;
  }
  if ('pen' in d) {
    pen = !pen;
    selection = null;
    message = pen ? '点英语即可看中文并收录。点上方按钮可以继续配对。' : '';
    drawStage();
    return;
  }
  if ('bookmark' in d) {
    const w = words.get(d.bookmark);
    if (w) {
      Ink.rememberGame(w, w.unit);
      drawStage();
      $('voice-note').textContent = w.en + ' · ' + w.zh + '，已收录。';
    }
    return;
  }
  if ('unit' in d) {
    navigate(Number(d.unit), mode);
    return;
  }
  if ('mode' in d) {
    navigate(unit, d.mode);
    return;
  }
  if ('voice' in d) {
    if (unit === 5) {
      b.classList.remove('reading-now');
      void b.offsetWidth;
      b.classList.add('reading-now');
    }
    speak(d.voice);
    return;
  }
  if ('tile' in d) {
    pressTile(d.tile, d.side);
    return;
  }
  if ('batchNext' in d) {
    batchNext();
    return;
  }
  if ('option' in d) {
    attempt(game.options[Number(d.option)]);
    return;
  }
  if ('next' in d) {
    nextWord();
    return;
  }
  if ('retry' in d) {
    navigate(unit, mode, true, true);
    return;
  }
  if ('main' in d) {
    navigate(unit, mode, false);
    return;
  }
  if ('new' in d) {
    loadGame(true);
    drawStage();
  }
});
document.addEventListener('input', (e) => {
  if (e.target.matches('#spelling input')) {
    game.draft = e.target.value;
    persist();
  }
});
document.addEventListener('submit', (e) => {
  if (e.target.id === 'spelling') {
    e.preventDefault();
    attempt(e.target.querySelector('input').value);
  }
});
document.addEventListener('change', (e) => {
  if (e.target.id === 'list-filter') {
    tableFilter = e.target.value;
    drawStage();
  }
});
window.addEventListener('popstate', () => {
  if (units.length) {
    stopVoice();
    readRoute();
    loadGame();
    render();
  }
});
fetch('words.json')
  .then((r) => {
    if (!r.ok) throw Error();
    return r.json();
  })
  .then((data) => {
    Ink.sync();
    units = data.units;
    for (const u of units)
      for (const w of u.words) {
        w.unit = u.id;
        words.set(w.id, w);
      }
    readRoute();
    loadGame();
    render();
  })
  .catch(() => {
    $('stage').innerHTML = '<p>词表暂时未能打开，请刷新后重试。</p>';
  });
