'use strict';
const rewards = window.HongrenRewards;
const get = (id) => document.getElementById(id);
const currency = { points: '积分', diamonds: '钻石' };
const weekdays = new Intl.DateTimeFormat('zh-CN', { timeZone: 'UTC', weekday: 'short' });
const taskLinks = {
  paper: '../unit5-paper/?paper=A&resume=1',
  words: '../unit5-paper/?view=repair',
  review: '../#review'
};

function render() {
  const state = rewards.get();
  const today = rewards.dayKey();
  const record = state.days[today];
  const stage = rewards.stageIndex(state.growth);
  const next = rewards.stages[stage + 1];
  get('wallet').innerHTML = '<span><b>' + state.points + '</b> 积分</span><span><b>' + state.diamonds + '</b> 钻石</span>';
  get('stage-name').textContent = rewards.stages[stage].name;
  get('habitat').dataset.stage = stage;
  get('growth-info').textContent = next
    ? '成长值 ' + state.growth + ' / ' + next.min + ' · 下一阶段 ' + next.name
    : '成长值 ' + state.growth + ' · 已成长到成年';
  get('growth').max = next?.min ?? state.growth;
  get('growth').value = state.growth;
  get('streak').textContent = '连续 ' + rewards.streak(state.days, today) + ' 天';
  get('calendar').innerHTML = Array.from({ length: 7 }, (_, i) => {
    const day = rewards.shiftDay(today, i - 6);
    const checked = Boolean(state.days[day]?.checked);
    return '<span class="' + (checked ? 'marked ' : '') + (day === today ? 'today' : '')
      + '" aria-label="' + day + (checked ? ' 已打卡' : ' 未打卡') + '">'
      + weekdays.format(new Date(day + 'T00:00:00Z')) + '<b aria-hidden="true">'
      + (checked ? '✓' : day.slice(-2)) + '</b></span>';
  }).join('');
  get('check-rule').textContent = '每天完成任意一项即可领取 ' + rewards.dailyPoints
    + ' 积分。每连续打卡 ' + rewards.diamondInterval + ' 天，额外领 1 颗钻石。';
  get('tasks').innerHTML = Object.entries(rewards.tasks).map(([id, label]) => {
    const done = record?.tasks.includes(id);
    return '<li><a href="' + taskLinks[id] + '">' + label + '</a><span class="' + (done ? 'done' : '')
      + '">' + (done ? '已完成' : '去练习') + '</span></li>';
  }).join('');
  get('check').disabled = record?.checked || !record?.tasks.length;
  get('check').textContent = record?.checked ? '✓ 今天已打卡' : record?.tasks.length ? '打卡领积分' : '完成一项任务即可打卡';
  get('catalog').innerHTML = rewards.foods.map((food) =>
    '<article><span class="food-icon" aria-hidden="true">' + food.icon + '</span><h3>' + food.name
    + '</h3><p>喂食后成长 +' + food.growth + '</p><button type="button" data-action="buy" data-food="' + food.id
    + '" ' + (state[food.currency] < food.cost ? 'disabled' : '') + ' aria-label="用 ' + food.cost + ' '
    + currency[food.currency] + ' 兑换' + food.name + '">' + food.cost + ' ' + currency[food.currency] + '</button></article>'
  ).join('');
  get('inventory').innerHTML = rewards.foods.filter((food) => state.bag[food.id]).map((food) =>
    '<div class="food-row"><span><span aria-hidden="true">' + food.icon + '</span> <strong>' + food.name
    + '</strong> ×' + state.bag[food.id] + '</span><button type="button" data-action="feed" data-food="'
    + food.id + '" aria-label="喂芽芽' + food.name + '">喂一个</button></div>'
  ).join('') || '<p class="empty">背包是空的，去商店给芽芽换点吃的吧。</p>';
}

let busy = false;
let animationTimer;
document.addEventListener('click', async (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button || busy) return;
  const { action, food: foodId } = button.dataset;
  const food = rewards.foods.find((item) => item.id === foodId);
  busy = true;
  try {
    if (action === 'check') {
      const result = await rewards.checkIn();
      get('notice').textContent = '打卡成功！ +' + result.points + ' 积分'
        + (result.diamonds ? '，+' + result.diamonds + ' 钻石' : '');
    } else if (action === 'buy') {
      get('notice').textContent = await rewards.buy(food);
    } else if (action === 'feed') {
      const result = await rewards.feed(food);
      get('notice').textContent = result.message;
      const habitat = get('habitat');
      clearTimeout(animationTimer);
      habitat.classList.remove('fed', 'evolved');
      void habitat.offsetWidth;
      habitat.classList.add('fed');
      if (result.evolved) habitat.classList.add('evolved');
      animationTimer = setTimeout(() => habitat.classList.remove('fed', 'evolved'), 1000);
    }
    const nextButton = document.querySelector('[data-action="' + action + '"]'
      + (foodId ? '[data-food="' + foodId + '"]' : '') + ':not(:disabled)');
    if (nextButton) nextButton.focus({ preventScroll: true });
    else {
      get('notice').tabIndex = -1;
      get('notice').focus({ preventScroll: true });
    }
  } catch (error) {
    get('notice').textContent = error.message;
  } finally {
    busy = false;
  }
});
function refresh() {
  try {
    render();
  } catch {
    get('notice').textContent = '读取成长记录失败，请允许此网站使用浏览器存储后再打开。';
    get('check').disabled = true;
  }
}
window.addEventListener(rewards.event, refresh);
window.addEventListener('focus', refresh);
window.addEventListener('pageshow', refresh);
document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
refresh();
