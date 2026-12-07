'use strict';

const HongrenMathDaily = (() => {
  const launch = Date.UTC(2026, 11, 7);
  const prefix = 'hongren.math-daily.v1.';
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit'
  });
  const tasks = {
    quantity: {count: 5, title: '数量关系闯关', url: 'quantity-relations/?mode=daily'},
    mental: {count: 12, title: '每日口算', url: 'mental-math/'}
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

  function read(task, day = dayKey()) {
    try {
      const record = JSON.parse(localStorage.getItem(key(task, day)));
      if (Array.isArray(record?.answers)) return record;
    } catch { /* The page can still run when browser storage is unavailable. */ }
    return {answers: [], cursor: 0};
  }

  function save(task, day, run) {
    try { localStorage.setItem(key(task, day), JSON.stringify(run)); }
    catch { /* The current attempt remains available in memory. */ }
  }

  return {tasks, dayKey, dayNumber, read, save, isKey: key => key?.startsWith(prefix)};
})();
