'use strict';

const rewards = window.HongrenRewards;
const screen = document.querySelector('#screen');
const nav = document.querySelector('#stage-nav');
const wallet = document.querySelector('#wallet-total');
const storageKey = 'hongren.dialogue-desk.progress.v1';
const stages = ['intro', 'reply', 'ask', 'thread', 'u4', 'u5', 'results'];
const stageTitles = {
  intro: '开始', reply: '接答语', ask: '找问句', thread: '补全对话',
  u4: 'U4 原题', u5: 'U5 原题', results: '课堂记录'
};
const groupCases = { thread: joinedScenario, u4: forcePaper, u5: inventionPaper };
let progress = loadProgress();
let first = {};
let stage;
let activeBlank;
let saving = false;
let message = '';
let spiralPinned;
let spiralRetry;
let balloonAudio;
let popNoise;

function loadProgress() {
  try {
    return { quick: {}, retry: {}, draft: {}, retest: {}, spoken: {}, spiralMode: 'mixed', ...JSON.parse(localStorage.getItem(storageKey)) };
  } catch {
    return { quick: {}, retry: {}, draft: {}, retest: {}, spoken: {}, spiralMode: 'mixed' };
  }
}

function saveProgress() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(progress));
  } catch {
    // Keep working in this tab when the browser blocks local storage.
  }
}

function prepareBalloonSound() {
  if (progress.sound === false) return null;
  const Audio = window.AudioContext || window.webkitAudioContext;
  if (!Audio) return null;
  try {
    balloonAudio ??= new Audio();
    return balloonAudio.state === 'running'
      ? Promise.resolve(balloonAudio)
      : balloonAudio.resume().then(() => balloonAudio, () => null);
  } catch {
    return null;
  }
}

async function playBalloonSound(ready, kind) {
  const audio = await ready;
  if (!audio || progress.sound === false || audio.state !== 'running') return;
  const now = audio.currentTime;
  const envelope = audio.createGain();
  envelope.connect(audio.destination);

  if (kind === 'pop') {
    if (!popNoise) {
      popNoise = audio.createBuffer(1, Math.ceil(audio.sampleRate * .11), audio.sampleRate);
      const samples = popNoise.getChannelData(0);
      for (let i = 0; i < samples.length; i++) samples[i] = Math.random() * 2 - 1;
    }
    const noise = audio.createBufferSource();
    noise.buffer = popNoise;
    const filter = audio.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(5200, now);
    filter.frequency.exponentialRampToValueAtTime(460, now + .095);
    noise.connect(filter).connect(envelope);
    envelope.gain.setValueAtTime(.24, now);
    envelope.gain.exponentialRampToValueAtTime(.001, now + .1);
    noise.start(now);
    noise.onended = () => { noise.disconnect(); filter.disconnect(); envelope.disconnect(); };
    return;
  }

  const note = audio.createOscillator();
  note.type = 'sine';
  note.frequency.setValueAtTime(kind === 'miss' ? 350 : 650, now);
  note.frequency.exponentialRampToValueAtTime(kind === 'miss' ? 245 : 890, now + .09);
  envelope.gain.setValueAtTime(.001, now);
  envelope.gain.linearRampToValueAtTime(.045, now + .008);
  envelope.gain.exponentialRampToValueAtTime(.001, now + .12);
  note.connect(envelope);
  note.start(now);
  note.stop(now + .13);
  note.onended = () => { note.disconnect(); envelope.disconnect(); };
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (symbol) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[symbol]));
}

function letter(index) {
  return String.fromCharCode(65 + index);
}

function readWallet() {
  const state = rewards.get();
  first = state.dialogueDesk ?? {};
  wallet.textContent = state.points ?? 0;
}

function records(name) {
  return first[name] ?? {};
}

function quickIndex(name) {
  return Math.min(progress.quick[name] ?? 0, Object.keys(records(name)).length);
}

function done(name) {
  if (name === 'intro') return true;
  if (name === 'reply' || name === 'ask') return quickIndex(name) === quickScenarios[name].length;
  if (name === 'thread') return balloonRound(groupCases.thread, records(name)).finished;
  return Object.keys(records(name)).length === groupCases[name]?.answers.length;
}

function unlocked(name) {
  if (name === 'spiral') return true;
  if (['u4', 'u5', 'results'].includes(name) && spiralAssessmentReady()) {
    return name === 'u4' || (done('u4') && (name === 'u5' || done('u5')));
  }
  const index = stages.indexOf(name);
  return index !== -1 && stages.slice(0, index).every(done);
}

function nextStage() {
  return stages[stages.indexOf(stage) + 1];
}

function latestStage() {
  return stages.find((name) => !done(name)) ?? 'results';
}

function go(name) {
  if (saving || !unlocked(name)) return;
  message = '';
  activeBlank = undefined;
  spiralPinned = undefined;
  spiralRetry = undefined;
  history.replaceState(null, '', '#' + name);
  stage = name;
  render();
  screen.querySelector('h2')?.focus();
}

function heading(title, description = '') {
  return '<h2 id="stage-title" tabindex="-1">' + escapeHtml(title) + '</h2>' +
    (description ? '<p class="instructions">' + escapeHtml(description) + '</p>' : '');
}

function button(text, action, extra = '', quiet = false) {
  return '<button type="button" class="' + (quiet ? 'button secondary' : 'button primary') + '" data-action="' +
    action + '" ' + extra + '>' + escapeHtml(text) + '</button>';
}

function navigation() {
  nav.innerHTML = '<button type="button" class="spiral-entry" data-stage="spiral" ' +
    (stage === 'spiral' ? 'aria-current="step"' : '') + '><span aria-hidden="true">↻</span>五单元回滚</button>' +
    stages.map((name, index) =>
    '<button type="button" data-stage="' + name + '" ' +
    (stage === name ? 'aria-current="step" ' : '') + (!unlocked(name) ? 'disabled ' : '') +
    (done(name) && name !== 'intro' ? 'data-complete ' : '') + '><span aria-hidden="true">' +
    (index === 0 ? '·' : done(name) ? '✓' : index) + '</span>' + stageTitles[name] + '</button>'
  ).join('');
}

function intro() {
  return heading('把漏掉的话接回去', '读空格前后两句，点选能接上的气球。') +
    '<div class="lesson-rules"><p><strong>一般疑问句</strong><br><span lang="en">Did you bring a helmet?</span><br>确认有没有做过，答 <span lang="en">Yes, I did.</span> 或 <span lang="en">No, I didn’t.</span></p>' +
    '<p><strong>特殊疑问句</strong><br><span lang="en">Why did you bring a helmet?</span><br>给问句要的信息。这里用 <span lang="en">Because…</span> 说原因。</p></div>' +
    '<p class="instructions">五单元回滚可以混刷，也可以挑一站单练。每空首答正确得 2 积分。</p>' +
    '<div class="actions"><button type="button" class="button primary" data-stage="spiral">开始五单元回滚</button>' +
    button(latestStage() === 'reply' ? '从 13 空热身开始' : '继续热身与原卷验收', 'continue', '', true) + '</div>';
}

function fillButton(index, selection, locked) {
  const here = activeBlank === index && !locked;
  const display = Number.isInteger(selection) ? letter(selection) : '填入句子';
  return '<button type="button" class="blank" data-blank="' + index + '" aria-label="第 ' + (index + 1) +
    ' 空，' + display + '" aria-pressed="' + here + '" ' + (locked ? 'disabled' : '') + '>' +
    '<span>' + (index + 1) + '</span> ' + display + '</button>';
}

function drawLines(item, selections, locked, play = false) {
  return '<div class="dialogue" lang="en">' + item.lines.map(([speaker, line]) => {
    const body = escapeHtml(line).replace(/\{(\d+)\}/g, (_, number) => {
      const index = Number(number) - 1;
      const next = fillButton(index, selections[index], locked || (play && selections[index] !== null));
      const sentence = Number.isInteger(selections[index]) ? ' <span class="inserted">' +
        escapeHtml(item.options[selections[index]]) + '</span>' : '';
      return next + sentence;
    });
    return '<p><strong>' + escapeHtml(speaker) + '</strong><span>' + body + '</span></p>';
  }).join('') + '</div>';
}

function drawScans(item, selections, locked, play = false) {
  const clips = item.scans.map(([page, x, y, right, bottom]) => {
    const width = right - x;
    const height = bottom - y;
    return '<div class="paper-clip" style="aspect-ratio:' + width + '/' + height + '"><img alt="' +
      escapeHtml(item.title) + '的原卷片段" src="../unit5-paper/pages/' +
      page + '.webp" style="width:' + 1060 / width * 100 + '%;left:' + (-x / width * 100) + '%;top:' + (-y / height * 100) + '%"></div>';
  }).join('');
  return '<div class="paper-scans">' + clips + '</div><div class="blank-strip" aria-label="原卷答题区">' +
    selections.map((choice, index) => fillButton(index, choice, locked || (play && choice !== null))).join('') + '</div>';
}

function options(item, selections, locked) {
  return '<div class="sentence-bank" aria-label="句子选项">' + item.options.map((sentence, index) => {
    const assigned = selections.indexOf(index);
    return '<button type="button" data-option="' + index + '" ' + (locked ? 'disabled ' : '') +
      'aria-pressed="' + (!locked && selections[activeBlank] === index) + '">' +
      '<span class="letter">' + letter(index) + '</span><span class="sentence" lang="en">' +
      escapeHtml(sentence) + '</span>' + (assigned < 0 ? '' : '<span class="assigned">第 ' + (assigned + 1) + ' 空</span>') +
      '</button>';
  }).join('') + '</div>';
}

function balloonRound(item, submitted, { quick = false, legacyRetry } = {}) {
  const legacyFinished = item.answers.length === Object.keys(submitted).length &&
    Object.values(submitted).every((entry) => !Object.hasOwn(entry, 'solved')) &&
    (!quick || legacyRetry !== undefined || submitted[0]?.correct);
  const selections = item.answers.map((answer, index) => {
    const entry = submitted[index];
    if (entry?.correct || entry?.solved) return answer;
    return legacyFinished ? (legacyRetry ?? entry.choice) : null;
  });
  return { selections, finished: !selections.includes(null) };
}

function balloonStall(item, round) {
  const { selections, finished } = round;
  if (finished) activeBlank = undefined;
  else if (activeBlank === undefined || selections[activeBlank] !== null) activeBlank = selections.indexOf(null);

  const count = '已补 ' + selections.filter((choice) => choice !== null).length + ' / ' + selections.length + ' 空';
  const soundOn = progress.sound !== false;
  const dialogue = item.scans ? drawScans(item, selections, finished, true) : drawLines(item, selections, finished, true);
  const rail = item.options.map((sentence, index) => {
    const position = selections.indexOf(index);
    const popped = position >= 0 && item.answers[position] === index;
    return '<div class="balloon-hook">' +
      '<button type="button" class="hanging-balloon' + (popped ? ' is-popped' : '') + '" data-option="' + index + '" ' +
      (finished || popped ? 'disabled ' : '') + (popped ? 'aria-label="' + letter(index) + ' 号气球已扎破"' : '') + '>' +
      '<span class="balloon-copy"><span class="balloon-letter">' + letter(index) + '</span>' +
      '<span class="sentence" lang="en">' + escapeHtml(sentence) + '</span></span>' +
      '<span class="pop-sparks" aria-hidden="true"></span></button></div>';
  }).join('');
  return '<div class="balloon-game">' + dialogue +
    '<div class="balloon-stall" role="group" aria-label="气球摊位">' +
    '<div class="stall-sign"><strong>' + (finished ? '这组对话完成了' : '扎气球 · 第 ' + (activeBlank + 1) + ' 空') +
    '</strong><div class="stall-controls"><span>' + count + '</span>' +
    '<button type="button" class="sound-switch" data-action="toggle-sound" aria-label="气球音效" aria-pressed="' + soundOn + '">' +
    (soundOn ? '音效开' : '音效关') + '</button></div></div><div class="balloon-bank">' + rail +
    '</div></div><p class="pop-status" role="status">' + escapeHtml(message) + '</p></div>';
}

function overlay() {
  return '<p class="notice" role="status">' + escapeHtml(message) + '</p>';
}

function firstSelections(name, size) {
  const values = records(name);
  return Array.from({ length: size }, (_, index) => values[index]?.choice ?? null);
}

function draftFor(key, size) {
  const stored = progress.draft[key] ?? [];
  return Array.from({ length: size }, (_, index) => Number.isInteger(stored[index]) ? stored[index] : null);
}

function quickCard() {
  const index = quickIndex(stage);
  const bank = quickScenarios[stage];
  if (index >= bank.length) {
    return heading(stageTitles[stage] + '已完成') + button('下一关', 'next');
  }
  const question = bank[index];
  const key = stage + '-' + index;
  const attempt = records(stage)[index];
  const submitted = attempt ? { 0: attempt } : {};
  const round = balloonRound(question, submitted, { quick: true, legacyRetry: progress.retry[key] });
  const prompt = stage === 'reply' ? '读问句，补出合适的答语。' : '读答语，找回上一句问话。';
  return heading(stageTitles[stage], '第 ' + (index + 1) + ' / ' + bank.length + ' 张对话卡 · ' + prompt) +
    balloonStall(question, round) + (round.finished
      ? '<aside class="feedback ' + (round.selections[0] === question.answers[0] ? 'good' : 'review') + '"><strong>' +
        (attempt.correct ? '首答正确 · +2 积分' : '本空第一次答错') + '</strong><p>' +
        escapeHtml(question.reasons[0]) + '</p></aside>' + button(
          index + 1 === bank.length ? '完成这一关' : '下一张对话卡', 'finish-quick') : '');
}

function groupReview(item, stageName, submitted = records(stageName)) {
  if (Object.keys(submitted).length !== item.answers.length) return '';
  const right = Object.values(submitted).filter((entry) => entry.correct).length;
  const isSpiral = stageName.startsWith('spiral-');
  const trialText = spiralRetry && isSpiral ? '重练时首答正确 ' : '第一次答对 ';
  return '<aside class="feedback ' + (right === item.answers.length || (!isSpiral && right >= 4) ? 'good' : 'review') + '"><strong>' + trialText +
    right + ' / ' + item.answers.length + ' 空</strong>' +
    (stageName === 'thread' || (isSpiral && !spiralRetry) ? '<p>本卡得到 ' + right * 2 + ' 积分。</p>' : '') +
    '<details' + (isSpiral && item.answers.length === 1 ? ' open' : '') + '><summary>展开逐空讲评</summary><ol class="review-list">' +
    item.answers.map((correct, index) => '<li><span class="review-result">' +
      (submitted[index].correct ? '答对' : '选了 ' + letter(submitted[index].choice) + '，正确选项是 ' + letter(correct)) +
      '</span><div class="solution" lang="en">' + escapeHtml(item.options[correct]) +
      '</div><div>' + escapeHtml(item.reasons[index]) + '</div></li>').join('') + '</ol></details></aside>';
}

function threadCard() {
  const item = joinedScenario;
  const round = balloonRound(item, records('thread'));
  return heading('修好整段对话', '选中正确的气球就会爆开，再填下一空。') + balloonStall(item, round) +
    (round.finished ? groupReview(item, 'thread') + button('挑战《好卷》原题', 'next') : '');
}

function groupCard() {
  const item = groupCases[stage];
  const size = item.answers.length;
  const locked = done(stage);
  const selection = locked ? firstSelections(stage, size) : draftFor(stage, size);
  if (activeBlank === undefined) {
    const firstEmpty = selection.indexOf(null);
    activeBlank = firstEmpty < 0 ? 0 : firstEmpty;
  }
  const instruction = '5 选 5 · 选空格，再选句子。整组填完后提交。';
  const retest = '<label class="check"><input type="checkbox" data-retest ' +
    (progress.retest[stage] ? 'checked ' : '') + (locked ? 'disabled ' : '') + '> 这组原题以前做过，记作复测</label>';
  const source = locked ? '<a class="source-link" href="' + item.reference +
    '" target="_blank" rel="noopener">打开原卷课堂页</a>' : '';
  return heading(item.title, instruction) + retest + '<div class="work-area ' + (item.scans ? 'with-scans' : '') + '">' +
    (item.scans ? drawScans(item, selection, locked) : drawLines(item, selection, locked)) +
    options(item, selection, locked) + '</div>' + groupReview(item, stage) + overlay() +
    '<div class="actions">' + (locked ? button(stage === 'u4' ? '继续 U5 原题' : '查看课堂记录', 'next')
      : button('提交整组', 'submit') + button('清除当前空', 'clear', '', true)) + source + '</div>';
}

function rightCount(name) {
  return Object.values(records(name)).filter((entry) => entry.correct).length;
}

function results() {
  const practiceCorrect = ['reply', 'ask', 'thread'].map(rightCount).reduce((sum, count) => sum + count, 0);
  const spiralCorrect = spiralCards.reduce((sum, item) => sum + rightCount(item.id), 0);
  const spiralSubmitted = spiralCards.reduce((sum, item) => sum + Object.keys(records(item.id)).length, 0);
  const u4 = rightCount('u4');
  const u5 = rightCount('u5');
  const retest = progress.retest.u4 || progress.retest.u5;
  const core = records('u4')[0]?.correct && records('u4')[2]?.correct;
  const teacherChecks = ['general', 'special'].every((key) => progress.spoken[key]);
  let result = '成绩已记录，讲评时回看标出的线索。';
  if (retest) result = '本次包含复测，按下方各组分别记录。';
  else if (u4 + u5 >= 8 && core) result = teacherChecks ? '本节验收达标。' : '卷面达到目标，等两道口头抽查完成。';
  const check = (id, text) => '<label class="check"><input type="checkbox" data-spoken="' + id + '" ' +
    (progress.spoken[id] ? 'checked ' : '') + '>' + text + '</label>';
  return heading('游园会课堂记录', result) +
    '<dl class="grade-sheet"><div><dt>闯关首答</dt><dd>' + practiceCorrect + ' / 13</dd></div><div><dt>获得积分</dt><dd>+' +
    practiceCorrect * 2 + '</dd></div><div><dt>原题首答</dt><dd>' + (u4 + u5) + ' / 10</dd></div></dl>' +
    (spiralSubmitted ? '<p>五单元回滚首答对 ' + spiralCorrect + ' / ' + spiralSubmitted + ' 空　·　+' +
      spiralCorrect * 2 + ' 积分</p>' : '') + '<p>U4 ' + u4 + ' / 5' + (progress.retest.u4 ? '（复测）' : '') +
    '　·　U5 ' + u5 + ' / 5' + (progress.retest.u5 ? '（复测）' : '') + '</p>' +
    '<details class="teacher-check"><summary>老师抽查两题</summary><p>让宏仁指着原文说线索，说清楚后勾选。</p>' +
    check('general', 'U4 第 1 空或第 3 空，能说清 Yes 和后面的具体信息。') +
    check('special', 'U5 第 1 空或第 2 空，能说清观点或 Because 对应问什么。') +
    '<p>达标线为 8 / 10，U4 两个一般疑问句空均正确，并说清两道抽查题的依据。</p></details>' +
    '<div class="actions">' + button('看 U4 讲评', 'review-u4', '', true) +
    button('看 U5 讲评', 'review-u5', '', true) + '<a href="../#english">回工作台</a></div>';
}

const spiralUnits = [
  ['mixed', '五站混刷'], ['1', 'U1 搬家'], ['2', 'U2 艺术'],
  ['3', 'U3 安全'], ['4', 'U4 力与运动'], ['5', 'U5 发明']
];

function spiralPack() {
  return spiralCards.filter(({ unit }) => progress.spiralMode === 'mixed' || String(unit) === progress.spiralMode);
}

function spiralAssessmentReady() {
  const submittedUnits = new Set();
  let submittedBlanks = 0;
  for (const item of spiralCards) {
    if (!balloonRound(item, records(item.id)).finished) continue;
    submittedUnits.add(item.unit);
    submittedBlanks += item.answers.length;
  }
  return submittedUnits.size === 5 && submittedBlanks >= 10;
}

function moveSpiral(retry, nextItem) {
  spiralPinned = nextItem;
  spiralRetry = retry;
  activeBlank = undefined;
  message = '';
  render();
  screen.querySelector('h2')?.focus();
}

function spiralCard() {
  const pack = spiralPack();
  const checkedCards = pack.filter((item) => balloonRound(item, records(item.id)).finished);
  const questionCount = pack.reduce((total, { answers }) => total + answers.length, 0);
  const checkedCount = pack.reduce((total, item) => total + Object.keys(records(item.id)).length, 0);
  const right = pack.reduce((total, item) => total + rightCount(item.id), 0);
  const controls = '<div class="spiral-modes" role="group" aria-label="选择回滚范围">' + spiralUnits.map(([mode, label]) =>
    button(label, 'spiral-mode', 'data-spiral-mode="' + mode + '" aria-pressed="' + (progress.spiralMode === mode) + '"', true)
  ).join('') + '</div><p class="spiral-totals">已交 ' + checkedCount + ' / ' + questionCount + ' 空　·　首答对 ' +
    right + ' 空　·　+' + right * 2 + ' 积分</p>';
  spiralPinned ??= spiralRetry ? spiralRetry.items[spiralRetry.index] : pack.find((item) => !checkedCards.includes(item));
  const item = spiralPinned;
  const title = heading('五单元回滚', '读对话，直接点写着正确句子的气球。每空首答正确加 2 积分。');
  const assessment = unlocked('u4')
    ? '<button type="button" class="button secondary" data-stage="' +
      (done('u5') ? 'results' : done('u4') ? 'u5' : 'u4') + '">去《好卷》验收</button>'
    : '';
  const returnToFlow = assessment || button('回热身与原卷验收', 'continue', '', true);
  const retryButton = right < checkedCount && !spiralRetry
    ? button('重练答错的对话', 'spiral-mistakes', '', true) : '';

  if (!item) {
    return title + controls + '<aside class="feedback good"><strong>这组气球挑战完成了</strong>' +
      '<p>可以换一站玩，也可以重练答错的对话。积分按首答记录。</p></aside>' +
      '<div class="actions">' + retryButton + returnToFlow + '</div>';
  }
  const size = item.answers.length;
  const submitted = spiralRetry ? (spiralRetry.checked ?? {}) : records(item.id);
  const round = balloonRound(item, submitted);
  const source = item.reference ? '<a class="source-link" href="' + escapeHtml(item.reference) +
    '" target="_blank" rel="noopener">' + escapeHtml(item.detail) + ' ↗</a>' : '';
  const cardTitle = '<div class="spiral-card-head"><div class="spiral-source"><span>' +
    escapeHtml(spiralUnits[item.unit][1]) + '</span><span>' + escapeHtml(item.source) + '</span></div><h3>' +
    escapeHtml(item.title) + '</h3><p class="instructions">' +
    (spiralRetry ? '错题重练 ' + (spiralRetry.index + 1) + ' / ' + spiralRetry.items.length + ' · ' : '') +
    item.options.length + ' 选 ' + size + ' · 读上下句，选出能接上的话。</p></div>';
  return title + controls + cardTitle + balloonStall(item, round) +
    (round.finished ? groupReview(item, item.id, submitted) : '') +
    '<div class="actions">' + (round.finished
      ? button(spiralRetry ? '下一张错题卡' : '下一组气球', spiralRetry ? 'spiral-retry-next' : 'spiral-next')
      : (!spiralRetry && pack.length - checkedCards.length > 1 ? button('稍后再做', 'spiral-skip', '', true) : '')) +
    source + (round.finished && !spiralRetry ? assessment : '') + '</div>';
}

function render() {
  readWallet();
  navigation();
  if (stage === 'intro') screen.innerHTML = intro();
  else if (stage === 'reply' || stage === 'ask') screen.innerHTML = quickCard();
  else if (stage === 'spiral') screen.innerHTML = spiralCard();
  else if (stage === 'thread') screen.innerHTML = threadCard();
  else if (stage === 'results') screen.innerHTML = results();
  else screen.innerHTML = groupCard();
}

function currentCard() {
  if (stage === 'spiral') return { item: spiralPinned, key: spiralPinned.id };
  const quick = stage === 'reply' || stage === 'ask';
  const index = quick ? quickIndex(stage) : 0;
  const item = quick ? quickScenarios[stage][index] : groupCases[stage];
  const key = quick ? stage + '-' + index : stage;
  return { quick, index, item, key };
}

function selectOption(option) {
  const { item, key } = currentCard();
  const selections = draftFor(key, item.answers.length);
  const previous = selections.indexOf(option);
  if (previous >= 0) selections[previous] = null;
  selections[activeBlank] = option;
  const next = selections.findIndex((choice, index) => choice === null && index > activeBlank);
  const left = selections.indexOf(null);
  if (next >= 0 || left >= 0) activeBlank = next >= 0 ? next : left;
  progress.draft[key] = selections;
  saveProgress();
  message = '';
  render();
  screen.querySelector('[data-blank="' + activeBlank + '"]')?.focus({ preventScroll: true });
}

async function chooseBalloon(option) {
  const { quick, index, item, key } = currentCard();
  const position = activeBlank;
  if (!Number.isInteger(position)) return;
  const correct = option === item.answers[position];
  const sound = prepareBalloonSound();
  let points = 0;
  if (stage === 'spiral' && spiralRetry) {
    const checked = spiralRetry.checked ??= {};
    const first = checked[position] ??= { choice: option, correct, solved: false };
    first.solved ||= correct;
  } else {
    const roundSize = quick ? quickScenarios[stage].length : item.answers.length;
    saving = true;
    try {
      const result = await rewards.recordDialogueBalloonAnswer(quick ? stage : key, roundSize,
        quick ? index : position, option, correct);
      points = result?.points ?? 0;
    } catch {
      message = '这次作答没存好，请再点一次气球。';
      render();
      return;
    } finally {
      saving = false;
    }
  }

  void playBalloonSound(sound, correct ? 'pop' : 'miss');
  if (!correct) {
    message = '这一空还没扎中。' + (quick ? item.hint : '再读读空格前后两句。');
    render();
    const missed = screen.querySelector('[data-option="' + option + '"]');
    missed?.classList.add('miss-now');
    missed?.focus({ preventScroll: true });
    return;
  }

  message = '第 ' + (position + 1) + ' 空答对了！' + (points ? ' +2 积分' : '');
  activeBlank = position + 1;
  render();
  screen.querySelector('[data-option="' + option + '"]')?.classList.add('pop-now');
  const next = screen.querySelector('.hanging-balloon:not(:disabled), [data-action="finish-quick"], [data-action="spiral-next"], [data-action="spiral-retry-next"], [data-action="next"]');
  next?.focus({ preventScroll: true });
}

async function submit() {
  const { item, key } = currentCard();
  const selections = draftFor(key, item.answers.length);
  if (selections.includes(null)) {
    activeBlank = selections.indexOf(null);
    message = '先填好第 ' + (activeBlank + 1) + ' 空，再提交。';
    render();
    screen.querySelector('[data-blank="' + activeBlank + '"]')?.focus();
    return;
  }
  saving = true;
  screen.querySelector('[data-action="submit"]').disabled = true;
  const submissions = selections.map((choice, index) => ({ index, choice, correct: choice === item.answers[index] }));
  try {
    await rewards.recordDialogueDeskAnswers(stage, submissions);
    message = '';
  } catch {
    message = '这次没有存好，请再按一次提交。';
  } finally {
    saving = false;
    render();
  }
  screen.querySelector('.feedback, .instructions')?.setAttribute('tabindex', '-1');
  screen.querySelector('.feedback, .instructions')?.focus({ preventScroll: true });
}

document.addEventListener('click', (event) => {
  const target = event.target.closest('button');
  if (!target || target.disabled || saving) return;
  const { stage: destination, blank, option, action } = target.dataset;
  if (action === 'toggle-sound') {
    const enabled = progress.sound === false;
    progress.sound = enabled;
    saveProgress();
    target.setAttribute('aria-pressed', String(enabled));
    target.textContent = enabled ? '音效开' : '音效关';
    if (enabled) void playBalloonSound(prepareBalloonSound(), 'on');
  }
  if (destination) go(destination);
  if (blank !== undefined) {
    activeBlank = Number(blank);
    render();
    screen.querySelector('[data-blank="' + blank + '"]')?.focus({ preventScroll: true });
  }
  if (option !== undefined) {
    if (target.classList.contains('hanging-balloon')) void chooseBalloon(Number(option));
    else selectOption(Number(option));
  }
  if (action === 'continue') go(latestStage());
  if (action === 'next') go(nextStage());
  if (action === 'submit') void submit();
  if (target.dataset.spiralMode) {
    progress.spiralMode = target.dataset.spiralMode;
    saveProgress();
    moveSpiral();
  }
  if (action === 'spiral-next') moveSpiral();
  if (action === 'spiral-skip') {
    const pack = spiralPack();
    const index = pack.indexOf(spiralPinned);
    const next = [...pack.slice(index + 1), ...pack.slice(0, index)].find((item) =>
      !balloonRound(item, records(item.id)).finished);
    moveSpiral(undefined, next);
  }
  if (action === 'spiral-mistakes') {
    const items = spiralPack().filter((item) =>
      Object.values(records(item.id)).some((answer) => !answer.correct));
    moveSpiral({ items, index: 0 });
  }
  if (action === 'spiral-retry-next') {
    const index = spiralRetry.index + 1;
    moveSpiral(index < spiralRetry.items.length ? { items: spiralRetry.items, index } : undefined);
  }
  if (action === 'review-u4') go('u4');
  if (action === 'review-u5') go('u5');
  if (action === 'finish-quick') {
    progress.quick[stage] = quickIndex(stage) + 1;
    saveProgress();
    if (done(stage)) go(nextStage());
    else {
      render();
      screen.querySelector('h2').focus();
    }
  }
  if (action === 'clear') {
    const { item, key } = currentCard();
    const selections = draftFor(key, item.answers.length);
    selections[activeBlank] = null;
    progress.draft[key] = selections;
    saveProgress();
    render();
    screen.querySelector('[data-blank="' + activeBlank + '"]')?.focus({ preventScroll: true });
  }
});

screen.addEventListener('change', (event) => {
  const input = event.target;
  if (Object.hasOwn(input.dataset, 'retest')) progress.retest[stage] = input.checked;
  if (input.dataset.spoken) progress.spoken[input.dataset.spoken] = input.checked;
  saveProgress();
  if (input.dataset.spoken) {
    const key = input.dataset.spoken;
    render();
    screen.querySelector('details').open = true;
    screen.querySelector('[data-spoken="' + key + '"]').focus({ preventScroll: true });
  }
});

try {
  readWallet();
  const requested = location.hash.slice(1);
  if (!spiralUnits.some(([mode]) => mode === progress.spiralMode)) progress.spiralMode = 'mixed';
  stage = unlocked(requested) ? requested : 'intro';
  render();
  window.addEventListener(rewards.event, () => {
    if (!saving) render();
  });
} catch {
  screen.innerHTML = heading('游园会暂时打不开', '刷新页面后再试。');
}
