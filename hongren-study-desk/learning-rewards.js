'use strict';

window.HongrenRewards = (() => {
  const key = 'hongren.spirit-garden.v1';
  const event = 'hongren-rewards-change';
  const dailyPoints = 20;
  const diamondInterval = 3;
  const tasks = {
    paper: '提交一组语法题或一大题试卷',
    words: '玩完一轮单词邮局或生词修理铺',
    review: '做完一道工作台错题重练'
  };
  const foods = [
    { id: 'berry', name: '晴露莓', icon: '🫐', currency: 'points', cost: 10, growth: 4 },
    { id: 'cake', name: '蜂蜜松饼', icon: '🥞', currency: 'points', cost: 20, growth: 10 },
    { id: 'fruit', name: '星芒果', icon: '⭐', currency: 'diamonds', cost: 1, growth: 18 }
  ];
  const stages = [
    { name: '灵兽蛋', min: 0 },
    { name: '初生', min: 10 },
    { name: '幼年', min: 30 },
    { name: '成年', min: 70 }
  ];
  const formatter = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Shanghai', year: 'numeric', month: '2-digit', day: '2-digit'
  });
  const dayKey = () => {
    const parts = Object.fromEntries(formatter.formatToParts(new Date()).map(({ type, value }) => [type, value]));
    return parts.year + '-' + parts.month + '-' + parts.day;
  };
  const shiftDay = (day, offset) => {
    const date = new Date(day + 'T00:00:00Z');
    date.setUTCDate(date.getUTCDate() + offset);
    return date.toISOString().slice(0, 10);
  };
  const fresh = () => ({ points: 0, diamonds: 0, growth: 0, bag: {}, days: {} });
  const get = () => JSON.parse(localStorage.getItem(key) ?? 'null') ?? fresh();

  function streak(days, day = dayKey()) {
    if (!days[day]?.checked) day = shiftDay(day, -1);
    let length = 0;
    while (days[day]?.checked) {
      length++;
      day = shiftDay(day, -1);
    }
    return length;
  }
  const announce = () => window.dispatchEvent(new Event(event));
  window.addEventListener('storage', (e) => {
    if (e.key === key || e.key === null) announce();
  });

  async function update(mutate) {
    const save = () => {
      const state = get();
      const result = mutate(state);
      if (result) {
        localStorage.setItem(key, JSON.stringify(state));
        announce();
      }
      return result;
    };
    return navigator.locks ? navigator.locks.request(key, save) : save();
  }
  function markTask(task) {
    if (!Object.hasOwn(tasks, task)) return;
    const day = dayKey();
    return update((state) => {
      const record = state.days[day] ??= { tasks: [], checked: false };
      if (record.tasks.includes(task)) return false;
      record.tasks.push(task);
      return true;
    });
  }
  function checkIn() {
    return update((state) => {
      const day = dayKey();
      const record = state.days[day];
      if (record?.checked) throw new Error('今天已经打卡，明天再来。');
      if (!record?.tasks.length) throw new Error('先完成一项学习任务，再来打卡。');
      record.checked = true;
      const diamonds = Number(streak(state.days, day) % diamondInterval === 0);
      state.points += dailyPoints;
      state.diamonds += diamonds;
      return { points: dailyPoints, diamonds };
    });
  }
  const stageIndex = (growth) => stages.findLastIndex((stage) => growth >= stage.min);
  function buy(food) {
    return update((state) => {
      if (state[food.currency] < food.cost) throw new Error('余额不足，完成学习打卡后再来兑换。');
      state[food.currency] -= food.cost;
      state.bag[food.id] = (state.bag[food.id] ?? 0) + 1;
      return '已把' + food.name + '放进背包。';
    });
  }
  function feed(food) {
    return update((state) => {
      if (!state.bag[food.id]) throw new Error('背包里没有这份食物。');
      const before = stageIndex(state.growth);
      state.bag[food.id]--;
      state.growth += food.growth;
      const after = stageIndex(state.growth);
      const change = after > before ? (before === 0 ? '灵兽破壳啦！' : '灵兽长大啦！') : '';
      return { message: (change ? change + ' ' : '') + '喂了' + food.name + '，成长值 +' + food.growth, evolved: after > before };
    });
  }
  return { event, dayKey, shiftDay, get, streak, stages, stageIndex, tasks, foods, dailyPoints, diamondInterval, markTask, checkIn, buy, feed };
})();
