'use strict';

const HongrenMathDaily = (() => {
  const launch = Date.UTC(2026, 11, 7);
  const prefix = 'hongren.math-daily.v1.';
  const mentalBankVersion = 'decimal-factors-v1';
  const previousMentalBank = 'semester-mix-v1';
  const currentMentalBank = 'semester-mix-v2';
  const currentQuantitySchedule = 'percent-mix-v1';
  const challengeVersion = 'reasoning-20261214';
  const challengeStart = '2026-12-14';
  const challengeEnd = '2026-12-18';
  const challengeDay = day => day >= challengeStart && day <= challengeEnd;
  const challengeIndex = day => dayNumber(day) - dayNumber(challengeStart);
  const challengeRun = run => run.schedule === challengeVersion || run.bankVersion === challengeVersion;
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit'
  });
  const tasks = {
    quantity: {count: 10, title: '数量关系闯关', url: 'quantity-relations/?mode=daily&v=reasoning-20261214'},
    mental: {count: 10, title: '每日口算', url: 'mental-math/?v=reasoning-20261214'}
  };

  function dayKey(date = new Date()) {
    const parts = Object.fromEntries(formatter.formatToParts(date).map(({type, value}) => [type, value]));
    return parts.year + '-' + parts.month + '-' + parts.day;
  }

  function dayNumber(day) {
    return Math.max(0, Math.round((Date.parse(day + 'T00:00:00Z') - launch) / 86400000));
  }

  function key(task, day) {
    return prefix + task + '.' + day;
  }

  function quantityRestartKey(day) {
    return key('quantity', day) + '.restart';
  }

  function challengeKey(task, day) {
    return key(task, day) + '.challenge';
  }

  function recordKey(task, day, run) {
    if (challengeRun(run)) return challengeKey(task, day);
    return task === 'quantity' && run.restart ? quantityRestartKey(day) : key(task, day);
  }

  function read(task, day = dayKey()) {
    try {
      const updated = JSON.parse(localStorage.getItem(challengeKey(task, day)));
      if (challengeRun(updated ?? {}) && Array.isArray(updated.answers)) return updated;
      // Older open tabs can still write their original attempt without changing a restarted one.
      if (task === 'quantity') {
        const restarted = JSON.parse(localStorage.getItem(quantityRestartKey(day)));
        if (Number.isInteger(restarted?.restart) && Array.isArray(restarted.answers)) return restarted;
      }
      const record = JSON.parse(localStorage.getItem(key(task, day)));
      if (Array.isArray(record?.answers)) return record;
    } catch { /* The page can still run when browser storage is unavailable. */ }
    return {answers: [], cursor: 0};
  }

  const hasTime = value => Number.isFinite(value) && value >= 0;
  const isStarted = run => hasTime(run.startedAt);
  const hasMentalUnits = run => run.unitConversions || run.bankVersion === challengeVersion || run.bankVersion === currentMentalBank ||
    (run.bankVersion === previousMentalBank && (!hasTime(run.submittedAt) || run.answers.length === 15));
  function count(task, run) {
    if (task === 'quantity' && !run.schedule && (isStarted(run) || run.answers.length > 0)) return 5;
    if (task === 'mental' && (hasMentalUnits(run) || (!isStarted(run) && !run.answers.length))) return 15;
    if (task === 'mental' && !run.bankVersion && !run.questionIndexes &&
        (hasTime(run.submittedAt) || run.answers.length >= tasks.mental.count)) return 12;
    return tasks[task].count;
  }

  function isSubmitted(task, run) {
    return hasTime(run.submittedAt) || (!isStarted(run) && run.answers.length === count(task, run));
  }

  function save(task, day, run) {
    const previous = read(task, day);
    if (challengeRun(previous) && !challengeRun(run)) return previous;
    if (task === 'mental' && previous.unitConversions && !run.unitConversions) return previous;
    if ((previous.restart && previous.restart !== run.restart) || isSubmitted(task, previous)) return previous;
    const advanced = previous.answers.length > run.answers.length;
    const next = {...(advanced ? previous : run)};
    if (isStarted(previous)) next.startedAt = previous.startedAt;
    try { localStorage.setItem(recordKey(task, day, next), JSON.stringify(next)); }
    catch { /* The current attempt remains available in memory. */ }
    return next;
  }

  function restartQuantity(day, run = read('quantity', day)) {
    const next = {answers: [], cursor: 0, startedAt: Date.now(), schedule: challengeDay(day) ? challengeVersion : currentQuantitySchedule,
      restart: Math.max(read('quantity', day).restart ?? 0, run.restart ?? 0) + 1};
    try { localStorage.setItem(recordKey('quantity', day, next), JSON.stringify(next)); }
    catch { /* The restarted attempt remains available in memory. */ }
    return next;
  }

  function begin(task, day, run = read(task, day)) {
    if (isStarted(run) || isSubmitted(task, run)) return run;
    const next = {...run, startedAt: Date.now()};
    if (task === 'quantity' && !run.answers.length) next.schedule = challengeDay(day) ? challengeVersion : currentQuantitySchedule;
    if (task === 'mental' && !run.answers.length) next.bankVersion = challengeDay(day) ? challengeVersion : currentMentalBank;
    return save(task, day, next);
  }

  function canSwitch(task, day, run) {
    return day === dayKey() && challengeDay(day) && !challengeRun(run) &&
      (isStarted(run) || isSubmitted(task, run) || run.answers.length > 0);
  }

  function startMentalChallenge(day) {
    const current = read('mental', day);
    if (!canSwitch('mental', day, current)) return current;
    const next = {answers: [], cursor: 0, startedAt: Date.now(), bankVersion: challengeVersion, unitConversions:true};
    try { localStorage.setItem(challengeKey('mental', day), JSON.stringify(next)); }
    catch { /* The new attempt can still run in memory. */ }
    return next;
  }

  function submit(task, day, run) {
    if (!isStarted(run) || isSubmitted(task, run) || run.answers.length !== count(task, run)) return run;
    return save(task, day, {...run, cursor: run.answers.length, submittedAt: Math.max(run.startedAt, Date.now())});
  }

  function extendMentalUnits(day) {
    const current = read('mental', day);
    if (day !== dayKey() || current.unitConversions || current.bankVersion !== mentalBankVersion ||
        !isSubmitted('mental', current) || current.answers.length !== tasks.mental.count) return current;
    const {submittedAt, reviewCount, review, ...run} = current;
    const spent = isStarted(current) && hasTime(submittedAt) ? Math.max(0, submittedAt - current.startedAt) : 0;
    const extended = {...run, startedAt:Date.now() - spent, cursor:tasks.mental.count, unitConversions:true,
      coreCoverageFrom:tasks.mental.count, previousSubmission:{submittedAt, reviewCount, review}};
    try {
      localStorage.setItem(key('mental', day), JSON.stringify(extended));
      return extended;
    } catch { return current; }
  }

  async function settleReward(task, day) {
    const wallet = window.HongrenRewards;
    if (!wallet || day !== dayKey()) return;
    const run = read(task, day);
    const total = count(task, run);
    const core = tasks[task].count;
    if (!hasTime(run.submittedAt) || (total !== core && !(task === 'mental' && hasMentalUnits(run))) || run.answers.length !== total) return;

    const attempt = run.restart ?? 0;
    const extra = run.answers.slice(core).filter(answer => answer.correct).length;
    // Quantity answers are option indexes, with their score recorded on submission.
    const correct = task === 'quantity' ? total - run.reviewCount :
      run.answers.slice(0, core).filter(answer => answer.correct).length;
    await wallet.awardMath(task, day, correct, attempt, extra);
    return {attempt, claim: wallet.mathRewardRecord(wallet.get(), task, day)};
  }

  function rewardText(points, diamonds) {
    return points + ' 积分' + (diamonds ? '、' + diamonds + ' 钻石' : '');
  }

  function rewardRule() {
    const perfect = window.HongrenRewards.perfectMathReward;
    return '每答对 1 题得 1 积分，10 题全对共得 ' + rewardText(perfect.points, perfect.diamonds) + '。口算全对奖励按前 10 题计算，后 5 道单位换算每答对 1 道再加 1 积分。';
  }

  async function showReward(root, task, day) {
    const notice = root.querySelector('[data-math-reward]');
    if (!notice) return;
    try {
      const result = await settleReward(task, day);
      if (!result) return;
      const {attempt, claim} = result;
      if (claim?.attempt === attempt) {
        const added = rewardText(claim.addedPoints, claim.addedDiamonds);
        const total = rewardText(claim.points, claim.diamonds);
        notice.textContent = added === total ? '本轮到账 ' + added + '。' :
          '本轮补发 ' + added + '，今日这项共得 ' + total + '。';
      } else {
        notice.textContent = claim ? '今日这项已得 ' + rewardText(claim.points, claim.diamonds) + '。' : '本轮获得 0 积分。';
      }
    } catch {
      notice.textContent = '暂时无法读取奖励，刷新页面后可重试。';
    }
  }

  function saveReview(task, day, submitted, review) {
    const current = read(task, day);
    if ((current.restart && current.restart !== submitted.restart) ||
        (isSubmitted(task, current) && current.submittedAt !== submitted.submittedAt)) return current;
    const original = isSubmitted(task, current) ? current : submitted;
    if (original.review?.completed || original.review?.answers?.length > review.answers.length) return original;
    const next = {...original, review};
    try { localStorage.setItem(recordKey(task, day, next), JSON.stringify(next)); }
    catch { /* The review remains available in memory. */ }
    return next;
  }

  function elapsed(run, now = Date.now()) {
    if (!isStarted(run)) return '';
    const end = hasTime(run.submittedAt) ? run.submittedAt : now;
    const seconds = Math.floor(Math.max(0, end - run.startedAt) / 1000);
    const hours = Math.floor(seconds / 3600);
    const pad = part => String(part).padStart(2, '0');
    const minutes = pad(Math.floor(seconds / 60) % 60);
    return (hours ? pad(hours) + ':' : '') + minutes + ':' + pad(seconds % 60);
  }

  function link(task, day) {
    const url = tasks[task].url;
    return url + (url.includes('?') ? '&' : '?') + 'day=' + day;
  }

  function exerciseDay(task) {
    const today = dayKey();
    const requested = new URLSearchParams(location.search).get('day');
    if (!requested || !/^\d{4}-\d{2}-\d{2}$/.test(requested) || requested > today ||
        !Number.isFinite(Date.parse(requested + 'T00:00:00Z'))) return today;
    return requested === today || isStarted(read(task, requested)) ? requested : today;
  }

  function pinDay(day) {
    const url = new URL(location.href);
    if (url.searchParams.get('day') === day) return;
    url.searchParams.set('day', day);
    history.replaceState(history.state, '', url);
  }

  function timer(root, getRun) {
    function update() {
      const node = root.querySelector('[data-math-timer]');
      if (node) {
        const shown = elapsed(getRun());
        if (node.textContent !== shown) node.textContent = shown;
      }
    }
    setInterval(update, 250);
    document.addEventListener('visibilitychange', update);
  }

  return {tasks, challengeDay, challengeIndex, challengeVersion, challengeRun, canSwitch, startMentalChallenge, mentalBankVersion, previousMentalBank, currentMentalBank, currentQuantitySchedule, dayKey, dayNumber, read, save, begin, restartQuantity, submit, extendMentalUnits, saveReview, settleReward, rewardText, rewardRule, showReward,
    saveQuantityReview: (day, submitted, review) => saveReview('quantity', day, submitted, review), count, isStarted, isSubmitted, elapsed,
    link, exerciseDay, pinDay, timer, matches: (eventKey, task, day) => eventKey === key(task, day) || eventKey === challengeKey(task, day) ||
      (task === 'quantity' && eventKey === quantityRestartKey(day)),
    isKey: key => key?.startsWith(prefix)};
})();
