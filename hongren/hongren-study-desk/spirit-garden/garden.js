'use strict';

const rewards = window.HongrenRewards;
const get = (id) => document.getElementById(id);
const currency = { points: '积分', diamonds: '钻石' };
const weekdays = new Intl.DateTimeFormat('zh-CN', { timeZone: 'UTC', weekday: 'short' });
const taskLinks = {
  paper: '../unit5-paper/?paper=A&resume=1',
  words: '../unit5-paper/?view=repair',
  review: '../#review',
  city: '../unit6-city/'
};
const reactions = [
  ['蛋壳轻轻晃了两下。', '里面的小家伙在动！'],
  ['耳朵动了一下！', '它把脸轻轻贴了过来。'],
  ['叶翼扑棱了两下！', '它摇着尾巴打招呼。'],
  ['它张开叶翼，给你扇来一阵凉风。', '金叶冠闪了一下，晚安！']
];
const costText = (item) => item.cost + ' ' + currency[item.currency];

let holdFrame = false;
const nextPortrait = document.createElement('img');
function drawFrame(stage, pet) {
  const habitat = get('habitat');
  habitat.dataset.stage = stage;
  if (habitat.dataset.pet !== pet.id) {
    resetReaction();
    habitat.dataset.pet = pet.id;
    habitat.style.setProperty('--pet-tint', pet.accent);
    habitat.style.setProperty('--pet-glow', creatureArt.designs[pet.id].trim);
  }
  const image = get('pet-image');
  const url = creatureArt.image(pet.id, stage);
  if (image.getAttribute('src') !== url) {
    image.src = url;
    if (rewards.stages[stage + 1]) nextPortrait.src = creatureArt.image(pet.id, stage + 1);
  }
}
function portrait(pet, stage) {
  return '<img src="' + creatureArt.image(pet.id, stage) + '" width="480" height="444" loading="lazy" decoding="async" alt="">';
}
function stageCards(pet, stage) {
  return rewards.stages.map((step, index) => {
    const current = index === stage;
    const locked = index > (stage ?? 0);
    return '<li class="' + (current ? 'current' : '') + (locked ? ' locked' : '') + '"><div class="album-picture">'
      + portrait(pet, index) + '</div><div><h3>' + step.name + (current ? ' <span>当前</span>' : '') + '</h3>'
      + '<p>' + creatureArt.designs[pet.id].stories[index] + '</p>'
      + (locked ? '<p class="unlock-label">' + step.min + ' 成长值解锁</p>' : '') + '</div></li>';
  }).join('');
}
function drawCreature(state, stage, stock, pet, progress) {
  const next = rewards.stages[stage + 1];
  get('pet-name').textContent = progress.name;
  get('stage-name').textContent = rewards.stages[stage].name;
  get('pet').setAttribute('aria-label', '摸摸' + progress.name);
  if (!holdFrame) drawFrame(stage, pet);
  get('growth-info').textContent = next ? '距离' + next.name + '还差 ' + (next.min - progress.growth) : '已长成成年灵兽';
  get('growth-tally').textContent = progress.growth + (next ? ' / ' + next.min : '') + ' 成长值';
  get('growth').max = next?.min ?? progress.growth;
  get('growth').value = progress.growth;
  for (const prop of get('garden-props').children) prop.hidden = !state.placed.includes(prop.dataset.prop);
  get('pet').dataset.pet = pet.id;
  const preferred = stock.find((food) => food.id === pet.favorite) ?? stock[0];
  const actions = get('pet-actions');
  const layout = preferred
    ? '<button class="button warm" type="button" data-action="feed" data-food="' + preferred.id + '">喂' + preferred.name + '</button>'
      + '<a class="pet-bag-link" href="#bag">背包 ↓</a>'
    : '<a class="button warm" href="#bag">喂灵兽 ↓</a>';
  if (actions.dataset.food !== (preferred?.id ?? '')) {
    actions.dataset.food = preferred?.id ?? '';
    actions.innerHTML = layout;
  }
}

function drawCheckIn(state) {
  const today = rewards.dayKey();
  const record = state.days[today];
  const streak = rewards.streak(state.days, today);
  get('streak').textContent = '连续 ' + streak + ' 天';
  get('calendar').innerHTML = Array.from({ length: 7 }, (_, i) => {
    const day = rewards.shiftDay(today, i - 6);
    const checked = Boolean(state.days[day]?.checked);
    return '<span class="' + (checked ? 'marked ' : '') + (day === today ? 'today' : '')
      + '" aria-label="' + day + (checked ? ' 已打卡' : ' 未打卡') + '">'
      + weekdays.format(new Date(day + 'T00:00:00Z')) + '<b aria-hidden="true">'
      + (checked ? '✓' : day.slice(-2)) + '</b></span>';
  }).join('');
  get('check-rule').textContent = '完成任意一项，今天就能领 ' + rewards.dailyPoints + ' 积分。';
  get('diamond-note').textContent = '💎 距离下一颗钻石还差 ' + (rewards.diamondInterval - (streak % rewards.diamondInterval)) + ' 次连续打卡';
  get('tasks').innerHTML = Object.entries(rewards.tasks).map(([id, label]) => {
    const done = record?.tasks.includes(id);
    return '<li><a href="' + taskLinks[id] + '">' + label + '<span class="' + (done ? 'done' : '')
      + '">' + (done ? '已完成 ✓' : '去练习 ›') + '</span></a></li>';
  }).join('');
  get('check').disabled = record?.checked || !record?.tasks.length;
  get('check').textContent = record?.checked ? '✓ 今天已打卡' : record?.tasks.length ? '打卡领 ' + rewards.dailyPoints + ' 积分' : '完成学习后打卡';
}

function drawInventory(state, stock, pet) {
  get('bag-count').textContent = Object.values(state.bag).reduce((total, quantity) => total + quantity, 0) + ' 份食物';
  get('inventory').innerHTML = stock.map((food) =>
    '<div class="food-row"><span><span class="food-row-icon" aria-hidden="true">' + food.icon
    + '</span><strong>' + food.name + '</strong> ×' + state.bag[food.id]
    + (food.id === pet.favorite ? ' <small class="favorite-label">最爱</small>' : '')
    + '</span><button class="button secondary" type="button" data-action="feed" data-food="'
    + food.id + '">喂' + food.name + '</button></div>'
  ).join('') || '<p class="empty">背包空空的。给灵兽挑一份食物吧。</p>';
  get('catalog').innerHTML = rewards.foods.map((food) =>
    '<article class="product" data-product="' + food.id + '"><span class="food-icon" aria-hidden="true">'
    + food.icon + '</span><h3>' + food.name + '</h3><p>成长值 +' + food.growth
    + (food.id === pet.favorite ? ' · 最爱额外 +2' : '')
    + '</p><button class="button secondary" type="button" data-action="buy" data-food="' + food.id
    + '" ' + (state[food.currency] < food.cost ? 'disabled' : '') + ' aria-label="用 ' + costText(food)
    + ' 兑换' + food.name + '">' + costText(food) + '</button></article>'
  ).join('');
}

function drawCollection(state, stage, pet) {
  get('decor-count').textContent = '已拥有 ' + state.owned.length + ' / ' + rewards.decorations.length + ' 件';
  get('decor-catalog').innerHTML = rewards.decorations.map((item) => {
    const owned = state.owned.includes(item.id);
    const placed = state.placed.includes(item.id);
    const action = owned ? 'decorate' : 'buy-decoration';
    const label = owned ? (placed ? '收起' : '摆上') + item.name : '用 ' + costText(item) + ' 兑换' + item.name;
    return '<article class="product decor" data-product="' + item.id + '"><span class="food-icon" aria-hidden="true">'
      + item.icon + '</span><h3>' + item.name + '</h3><p>' + item.description + '</p>'
      + '<button class="button secondary" type="button" data-action="' + action + '" data-item="' + item.id
      + '" aria-label="' + label + '" ' + (!owned && state[item.currency] < item.cost ? 'disabled' : '') + '>'
      + (owned ? placed ? '收起' : '摆上' : costText(item)) + '</button></article>';
  }).join('');
  get('album-count').textContent = '已解锁 ' + (stage + 1) + ' / ' + rewards.stages.length;
  get('stages').innerHTML = stageCards(pet, stage);
}

function drawCompanions(state, current) {
  const count = rewards.pets.filter((pet) => rewards.petProgress(state, pet.id)).length;
  get('companion-count').textContent = '已领养 ' + count + ' / ' + rewards.pets.length;
  get('companion-list').innerHTML = rewards.pets.map((pet) => {
    const owned = Boolean(rewards.petProgress(state, pet.id));
    const isCurrent = current.id === pet.id;
    const favorite = rewards.foods.find((food) => food.id === pet.favorite);
    const label = isCurrent ? '陪伴中' : owned ? '切换陪伴' : pet.cost ? pet.cost + ' 积分领养' : '免费领养';
    return '<article class="companion-tile' + (isCurrent ? ' chosen' : '') + '" style="--pet-tint:' + pet.accent + '">'
      + '<h3>' + pet.species + '</h3>'
      + '<button type="button" class="portrait-button" data-action="preview" data-item="' + pet.id + '" aria-label="查看' + pet.species + '的成长">'
      + portrait(pet, 3) + '<span>看成长</span></button>'
      + '<p>最爱 ' + favorite.name + '</p>'
      + '<button type="button" class="button secondary" data-action="companion" data-item="' + pet.id + '"'
      + (isCurrent || (!owned && state.points < pet.cost) ? ' disabled' : '') + '>' + label + '</button></article>';
  }).join('');
}

const badgeSeals = { hatch: '✦', favorite: '♥', adult: '♛' };
function badgeEmblem(pet, badge, priority = 'lazy') {
  const portraitUrl = creatureArt.image(pet.id, badge.stage ?? 2);
  return '<span class="badge-emblem" data-badge="' + badge.id + '" aria-hidden="true">'
    + '<span class="badge-enamel"></span>'
    + '<img class="badge-portrait" src="' + portraitUrl + '" width="480" height="444" loading="' + priority + '" alt="">'
    + '<img class="badge-crest" src="art/badges/' + pet.id + '.webp" width="300" height="300" loading="' + priority + '" alt="">'
    + '<span class="badge-seal">' + badgeSeals[badge.id] + '</span></span>';
}

function drawBadges(state) {
  let collected = 0;
  get('badge-list').innerHTML = rewards.pets.map((pet) => {
    const earned = rewards.earnedPetBadges(state, pet.id);
    collected += earned.length;
    const favorite = rewards.foods.find((food) => food.id === pet.favorite);
    const badges = rewards.petBadges.map((badge) => {
      const unlocked = earned.includes(badge);
      const requirement = badge.stage === undefined
        ? '喂一次' + favorite.name
        : '达到 ' + rewards.stages[badge.stage].min + ' 成长值';
      return '<li class="pet-badge' + (unlocked ? ' unlocked' : '') + '">'
        + '<div class="badge-art">' + badgeEmblem(pet, badge)
        + '<span class="badge-stamp" role="img" aria-label="' + (unlocked ? '已点亮' : '未点亮') + '">'
        + (unlocked ? '✓' : '·') + '</span></div>'
        + '<strong>' + badge.name + '</strong><small>' + requirement + '</small></li>';
    }).join('');
    return '<article class="badge-set" style="--pet-tint:' + pet.accent + '">'
      + '<h3>' + pet.species + '<span aria-label="已点亮 ' + earned.length + ' 枚">'
      + earned.length + ' / ' + rewards.petBadges.length + '</span></h3><ul>' + badges + '</ul></article>';
  }).join('');
  const total = rewards.pets.length * rewards.petBadges.length;
  get('badge-count').textContent = '已点亮 ' + collected + ' / ' + total + ' 枚';
  const progress = get('badge-progress');
  progress.max = total;
  progress.value = collected;
}

function render() {
  const state = rewards.get();
  const pet = rewards.pets.find((entry) => entry.id === rewards.activePet(state));
  const progress = rewards.petProgress(state, pet.id);
  const stage = rewards.stageIndex(progress.growth);
  const stock = rewards.foods.filter((food) => state.bag[food.id] > 0);
  get('wallet').innerHTML = '<span><i aria-hidden="true">★</i><b>' + state.points + '</b> 积分</span>'
    + '<span><i aria-hidden="true">◆</i><b>' + state.diamonds + '</b> 钻石</span>';
  drawCreature(state, stage, stock, pet, progress);
  drawCompanions(state, pet);
  drawBadges(state);
  drawCheckIn(state);
  drawInventory(state, stock, pet);
  drawCollection(state, stage, pet);
}

let busy = false;
let animationTimer;
let toastTimer;
let badgeTimer;
let reactionCount = 0;
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
function announce(message) {
  const notice = get('notice');
  notice.textContent = message;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { notice.textContent = ''; }, 5000);
}
function hideBadgeReveal() {
  clearTimeout(badgeTimer);
  get('badge-reveal').hidden = true;
  get('badge-announcement').textContent = '';
}
function announceFeed(result) {
  announce(result.message);
  if (!result.newBadges.length) return;
  const pet = rewards.pets.find((entry) => entry.id === result.targetId);
  const reveal = get('badge-reveal');
  hideBadgeReveal();
  get('badge-reveal-list').innerHTML = result.newBadges.map((badge, index) =>
    '<li style="--pet-tint:' + pet.accent + ';--reveal-delay:' + (index * 135) + 'ms">'
    + badgeEmblem(pet, badge, 'eager') + '<div><small>' + pet.species + '</small><strong>'
    + badge.name + '</strong></div></li>').join('');
  reveal.hidden = false;
  get('badge-announcement').textContent = '点亮新徽章，' + pet.species + '，'
    + result.newBadges.map((badge) => badge.name).join('、');
  badgeTimer = setTimeout(() => {
    if (!reveal.contains(document.activeElement)) hideBadgeReveal();
  }, 7600);
}
get('badge-close').addEventListener('click', () => {
  hideBadgeReveal();
  get('pet').focus({ preventScroll: true });
});
get('badge-jump').addEventListener('click', () => {
  hideBadgeReveal();
  get('badge-title').focus({ preventScroll: true });
});
const reactionClasses = ['fed', 'evolved', 'hatching', 'patted', 'favorite'];
function resetReaction() {
  clearTimeout(animationTimer);
  get('habitat').classList.remove(...reactionClasses);
  get('pet-reaction').hidden = true;
}
function showReaction(kind, message, food, favorite = false) {
  const habitat = get('habitat');
  const bubble = get('pet-reaction');
  resetReaction();
  bubble.textContent = message;
  bubble.hidden = false;
  if (food) {
    get('floating-food').textContent = food.icon;
    get('growth-points').textContent = '+' + food.growth + ' 成长值' + (favorite ? '（含最爱 +2）' : '');
  }
  if (favorite) {
    const { flair } = creatureArt.designs[habitat.dataset.pet];
    const burst = get('treat-burst');
    burst.replaceChildren(...Array.from({ length: 9 }, (_, index) => {
      const spark = document.createElement('span');
      const angle = (Math.PI * 2 * index) / 9;
      spark.style.setProperty('--x', Math.round(105 * Math.cos(angle)) + 'px');
      spark.style.setProperty('--y', Math.round(86 * Math.sin(angle) - 18) + 'px');
      spark.style.setProperty('--lag', (index % 4) * 55 + 'ms');
      spark.textContent = index % 3 === 0 ? '♥' : flair;
      return spark;
    }));
  }
  void habitat.offsetWidth;
  habitat.classList.add(kind);
  if (favorite) habitat.classList.add('favorite');
  animationTimer = setTimeout(resetReaction, favorite ? 2900 : 2550);
}
function previewCreature(pet) {
  const growth = rewards.petProgress(rewards.get(), pet.id);
  const stage = growth ? rewards.stageIndex(growth.growth) : null;
  get('preview-title').textContent = pet.species + '的成长';
  get('preview-favorite').textContent = '最爱 ' + rewards.foods.find((food) => food.id === pet.favorite).name;
  get('preview-stages').innerHTML = stageCards(pet, stage);
  get('pet-preview').style.setProperty('--pet-tint', pet.accent);
  get('pet-preview').showModal();
}
function revealCreature() {
  const habitat = get('habitat');
  const box = habitat.getBoundingClientRect();
  if (box.top < 0 || box.bottom > innerHeight) {
    habitat.scrollIntoView({ block: 'center', behavior: motion.matches ? 'instant' : 'smooth' });
  }
  get('pet').focus({ preventScroll: true });
}

document.addEventListener('click', async (event) => {
  const button = event.target.closest('button[data-action]');
  if (!button || busy) return;
  const { action, food: foodId, item: itemId } = button.dataset;
  if (action === 'pet') {
    const stage = Number(get('habitat').dataset.stage);
    const pet = get('pet').dataset.pet;
    const phrases = stage === 0 || pet === 'sprout' ? reactions[stage] : [creatureArt.designs[pet].pat];
    showReaction('patted', phrases[reactionCount++ % phrases.length]);
    return;
  }
  if (action === 'preview') {
    previewCreature(rewards.pets.find((pet) => pet.id === itemId));
    return;
  }
  if (action === 'rename') {
    const state = rewards.get();
    get('name-dialog').dataset.pet = rewards.activePet(state);
    get('name-input').value = rewards.petProgress(state).name;
    get('name-error').textContent = '';
    get('name-dialog').showModal();
    get('name-input').select();
    return;
  }
  if (action === 'close-name') {
    get('name-dialog').close();
    return;
  }
  const food = rewards.foods.find((entry) => entry.id === foodId);
  const decoration = rewards.decorations.find((entry) => entry.id === itemId);
  busy = true;
  try {
    if (action === 'companion') {
      announce(await rewards.selectPet(itemId));
      revealCreature();
    } else if (action === 'check') {
      const result = await rewards.checkIn();
      announce('打卡成功！ +' + result.points + ' 积分' + (result.diamonds ? '，+' + result.diamonds + ' 钻石' : ''));
      get('check-title').tabIndex = -1;
      get('check-title').focus({ preventScroll: true });
    } else if (action === 'buy') {
      announce(await rewards.buy(food));
      (get('catalog').querySelector('[data-food="' + foodId + '"]:not(:disabled)') ?? get('pet')).focus({ preventScroll: true });
    } else if (action === 'feed') {
      const previous = Number(get('habitat').dataset.stage);
      holdFrame = !motion.matches;
      const result = await rewards.feed(food, get('pet').dataset.pet);
      const displayedFood = { ...food, growth: result.growth };
      if (get('pet').dataset.pet !== result.targetId) {
        holdFrame = false;
        render();
        announceFeed(result);
        return;
      }
      revealCreature();
      if (result.evolved && holdFrame) {
        showReaction('hatching', previous === 0 ? '蛋壳裂开了！' : '又长大了一点！', displayedFood);
        await new Promise((resolve) => setTimeout(resolve, 510));
        const state = rewards.get();
        const pet = rewards.pets.find((entry) => entry.id === rewards.activePet(state));
        drawFrame(rewards.stageIndex(rewards.petProgress(state).growth), pet);
        if (pet.id !== result.targetId) {
          announceFeed(result);
          return;
        }
      }
      holdFrame = false;
      const flavor = creatureArt.designs[result.targetId].flavor;
      const name = get('pet-name').textContent;
      const message = result.favorite ? (result.evolved ? '长大啦！' : '') + name + flavor
        : result.evolved ? '长大啦！' : '好吃！';
      showReaction(result.evolved ? 'evolved' : 'fed', message, displayedFood, result.favorite);
      announceFeed(result);
    } else if (action === 'buy-decoration') {
      announce(await rewards.buyDecoration(decoration));
      get('decor-catalog').querySelector('[data-item="' + itemId + '"]').focus({ preventScroll: true });
    } else if (action === 'decorate') {
      announce(await rewards.toggleDecoration(decoration));
      revealCreature();
    }
  } catch (error) {
    announce(error.message);
  } finally {
    holdFrame = false;
    busy = false;
  }
});
get('name-form').addEventListener('submit', async (event) => {
  event.preventDefault();
  if (busy) return;
  busy = true;
  try {
    const name = await rewards.rename(get('name-input').value, get('name-dialog').dataset.pet);
    get('name-dialog').close();
    announce('以后就叫它' + name + '啦！');
  } catch (error) {
    get('name-error').textContent = error.message;
  } finally {
    busy = false;
  }
});

function refresh() {
  try {
    render();
  } catch {
    announce('读取成长记录失败，请允许此网站使用浏览器存储后再打开。');
    get('check').disabled = true;
  }
}
window.addEventListener(rewards.event, refresh);
// Reflect wallet changes from practice pages open in another tab immediately.
window.addEventListener('storage', (event) => { if (event.key === 'hongren.spirit-garden.v1') refresh(); });
window.addEventListener('focus', refresh);
window.addEventListener('pageshow', refresh);
document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
refresh();
