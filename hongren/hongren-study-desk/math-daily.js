'use strict';

const HongrenMathDaily = (() => {
  const launch = Date.UTC(2026, 11, 7);
  const prefix = 'hongren.math-daily.v1.';
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit'
  });
  const tasks = {
    quantity: {count: 10, title: '数量关系闯关', url: 'quantity-relations/?mode=daily'},
    mental: {count: 10, title: '每日口算', url: 'mental-math/'}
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

  function read(task, day = dayKey()) {
    try {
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
  function count(task, run) {
    if (task === 'quantity' && !run.schedule && (isStarted(run) || run.answers.length > 0)) return 5;
    if (task === 'mental' && !run.questionIndexes && (hasTime(run.submittedAt) || run.answers.length >= 10)) return 12;
    return tasks[task].count;
  }

  function isSubmitted(task, run) {
    return hasTime(run.submittedAt) || (!isStarted(run) && run.answers.length === count(task, run));
  }

  function save(task, day, run) {
    const previous = read(task, day);
    if ((previous.restart && previous.restart !== run.restart) || isSubmitted(task, previous)) return previous;
    const advanced = previous.answers.length > run.answers.length;
    const next = {...(advanced ? previous : run)};
    if (isStarted(previous)) next.startedAt = previous.startedAt;
    try { localStorage.setItem(next.restart ? quantityRestartKey(day) : key(task, day), JSON.stringify(next)); }
    catch { /* The current attempt remains available in memory. */ }
    return next;
  }

  function restartQuantity(day, run = read('quantity', day)) {
    const next = {answers: [], cursor: 0, startedAt: Date.now(), schedule: 'mixed-v1',
      restart: Math.max(read('quantity', day).restart ?? 0, run.restart ?? 0) + 1};
    try { localStorage.setItem(quantityRestartKey(day), JSON.stringify(next)); }
    catch { /* The restarted attempt remains available in memory. */ }
    return next;
  }

  function begin(task, day, run = read(task, day)) {
    if (isStarted(run) || isSubmitted(task, run)) return run;
    const next = {...run, startedAt: Date.now()};
    if (task === 'quantity' && !run.answers.length) next.schedule = 'mixed-v1';
    return save(task, day, next);
  }

  function submit(task, day, run) {
    if (!isStarted(run) || isSubmitted(task, run) || run.answers.length !== count(task, run)) return run;
    return save(task, day, {...run, cursor: run.answers.length, submittedAt: Math.max(run.startedAt, Date.now())});
  }

  async function awardPerfect(task, day) {
    const wallet = window.HongrenRewards;
    if (!wallet || day !== dayKey()) return;
    const run = read(task, day);
    const total = tasks[task].count;
    if (!hasTime(run.submittedAt) || count(task, run) !== total || run.answers.length !== total ||
        run.reviewCount !== 0 ||
        (task === 'mental' && !run.answers.every(answer => answer?.correct === true))) return;

    const attempt = run.restart ?? 0;
    if (!wallet.hasPerfectMath(task, day)) await wallet.awardPerfectMath(task, day, attempt);
    const claim = wallet.get().mathPerfect?.[day]?.[task];
    if (claim) return claim.attempt === attempt ? 'earned' : 'claimed';
  }

  function rewardText() {
    const reward = window.HongrenRewards?.perfectMathReward;
    return reward ? '+' + reward.points + ' 积分、+' + reward.diamonds + ' 钻石' : '';
  }

  async function showPerfectReward(root, task, day) {
    const notice = root.querySelector('[data-perfect-reward]');
    if (!notice) return;
    try {
      const status = await awardPerfect(task, day);
      if (status === 'earned') {
        notice.textContent = '今日全对奖励已到账：' + rewardText();
      } else if (status === 'claimed') {
        notice.textContent = '今日全对奖励已领取。';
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
    try { localStorage.setItem(submitted.restart ? quantityRestartKey(day) : key(task, day), JSON.stringify(next)); }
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

  return {tasks, dayKey, dayNumber, read, save, begin, restartQuantity, submit, saveReview, awardPerfect, rewardText, showPerfectReward,
    saveQuantityReview: (day, submitted, review) => saveReview('quantity', day, submitted, review), count, isStarted, isSubmitted, elapsed,
    link, exerciseDay, pinDay, timer, matches: (eventKey, task, day) => eventKey === key(task, day) ||
      (task === 'quantity' && eventKey === quantityRestartKey(day)),
    isKey: key => key?.startsWith(prefix)};
})();
