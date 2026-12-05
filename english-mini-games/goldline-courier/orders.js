"use strict";

const districts = [
  {
    name: '中央车站', english: 'Grand Station', asset: 'station',
    alt: '古金色列车总站与阶梯式楼群，清晨斜光照在街道上。',
    focus: 'before / by',
    stops: [['Grand Station','中央车站'],['Clock Tower','钟楼'],['Elm Library','榆树图书馆'],['City Hall','市政厅']],
  },
  {
    name: '河湾码头', english: 'Riverside', asset: 'river',
    alt: '孔雀蓝河水、铜色桥塔和河畔大道。',
    focus: 'after / at or after',
    stops: [['Riverside Pier','河湾码头'],['Bridge Café','桥边咖啡馆'],['Lake Hotel','湖畔旅馆'],['Rose Garden','玫瑰花园']],
  },
  {
    name: '拱廊市场', english: 'Market Arcade', asset: 'market',
    alt: '一排装饰艺术风格的市场拱门、青色橱窗与橙金雨棚。',
    focus: 'room for / no later than',
    stops: [['Central Market','中央市场'],['Pine Bakery','松树面包房'],['Maple School','枫树学校'],['Greenhouse','温室馆']],
  },
  {
    name: '午夜剧院区', english: 'Theatre Quarter', asset: 'night',
    alt: '深蓝夜色里的扇形剧院门楣、两道灯柱与金线高楼。',
    focus: 'instead of / ready at',
    stops: [['Royal Theatre','皇家剧院'],['Museum Gate','博物馆门厅'],['Jade Gallery','翡翠画廊'],['Night Hotel','夜灯旅馆']],
  },
];

const vehicles = { bike: 'Cargo bike', car: 'Car', van: 'Van' };
const issueCount = 12;
const quantities = ['', 'one', 'two', 'three', 'four', 'five'];
const parcels = ['a poster','a parcel of ribbons','a letter','a map','a small parcel','an invitation','a box of labels','a bag of postcards','a ticket','a print','a model train','a thank-you card'];
const goods = ['books','cups','postcards','pencils','ribbons','maps','notebooks','toys','buttons','stickers','art cards','paper flowers'];
const shifts = [0, 15, 45, 10, 35, 55, 25, 5, 50, 20, 40, 30];
const reorder = [[0,1,2],[1,0,2],[1,2,0],[2,0,1],[0,2,1],[2,1,0]];

const rules = {
  before: {
    phrase: time => 'before ' + clock(time),
    check: (arrival, time) => arrival < time,
    note: 'before 表示必须比指定时间早，正好到也算晚。',
  },
  by: {
    phrase: time => 'by ' + clock(time),
    check: (arrival, time) => arrival <= time,
    note: 'by 表示不晚于指定时间，正好到也可以。',
  },
  after: {
    phrase: time => 'after ' + clock(time),
    check: (arrival, time) => arrival > time,
    note: 'after 表示必须更晚，正好到还不符合。',
  },
  since: {
    phrase: time => 'at or after ' + clock(time),
    check: (arrival, time) => arrival >= time,
    note: 'at or after 表示可以正好到，也可以更晚。',
  },
  window: {
    phrase: (low, high) => 'at or after ' + clock(low) + ' and no later than ' + clock(high),
    check: (arrival, low, high) => arrival >= low && arrival <= high,
    note: 'at or after 和 no later than 合在一起表示一个时段，两端的时间都可以。',
  },
  latest: {
    phrase: time => 'no later than ' + clock(time),
    check: (arrival, time) => arrival <= time,
    note: 'no later than 表示最晚就是这个时间，正好到也可以。',
  },
};

function clock(minutes) {
  const hour = Math.floor(minutes / 60);
  const rest = String(minutes % 60).padStart(2, '0');
  return (hour % 12 || 12) + ':' + rest + (hour < 12 ? ' a.m.' : ' p.m.');
}

function startUpper(text) {
  return text[0].toUpperCase() + text.slice(1);
}

function kindFor(room, seed) {
  const compatible = room <= 2 ? ['bike','car','van'] : room <= 4 ? ['car','van'] : ['van'];
  return compatible[seed % compatible.length];
}

function makeOrder(chapter, index, version = 0) {
  if (chapter === 4) return makeTransferOrder(index, version);
  const area = districts[chapter];
  const seed = index + chapter * 2 + version * 5;
  const toIndex = seed % area.stops.length;
  const place = area.stops[toIndex];
  const other = area.stops[(toIndex + 1 + (index % 2)) % area.stops.length];
  const deadline = [525, 610, 795, 1110][chapter] + shifts[(index + version * 7) % shifts.length] + version % 4 * 15;
  const upper = deadline + 15 + (index % 3) * 5;
  const item = parcels[(index + version * 5) % parcels.length];
  const product = goods[(index + version * 7) % goods.length];
  const duration = [12, 17, 24, 18, 15, 22][seed % 6];
  const order = {
    place, time: deadline, upper, ready: null, room: 1,
    rule: 'by', prompt: '', tip: '',
  };
  let good, near, extra, thirdStop = place, thirdRoom = 2, thirdLeave;
  let goodRoom = 2, nearRoom = 2;

  if (chapter === 0) {
    order.rule = index % 2 ? 'before' : 'by';
    good = deadline - (index % 3 ? 5 : 0) - (order.rule === 'before' ? 5 : 0);
    near = deadline + (order.rule === 'before' ? 0 : 5);
    extra = index % 3 ? good - 4 : good;
    thirdStop = other;
    order.prompt = [
      `Deliver ${item} to ${place[0]}. It must arrive ${rules[order.rule].phrase(deadline)}.`,
      `Take ${item} to ${place[0]}. Please get it there ${rules[order.rule].phrase(deadline)}.`,
      `${startUpper(item)} is going to ${place[0]}. Make sure it gets there ${rules[order.rule].phrase(deadline)}.`,
    ][index % 3].replace(/\.\.$/, '.');
  } else if (chapter === 1) {
    order.rule = ['after','since','window'][index % 3];
    good = order.rule === 'after' ? deadline + 5 : order.rule === 'window' && index > 5 ? upper : deadline;
    near = deadline - (order.rule === 'after' ? 0 : 5);
    extra = order.rule === 'window' ? upper + 5 : good + 4;
    thirdStop = order.rule === 'window' ? place : other;
    const line = order.rule === 'window'
      ? `I can collect it ${rules.window.phrase(deadline, upper)}.`
      : `Bring it ${rules[order.rule].phrase(deadline)}.`;
    order.prompt = `Please take ${item} to ${place[0]}. ${line}`.replace(/\.\.$/, '.');
  } else if (chapter === 2) {
    order.rule = 'latest';
    order.room = 2 + (index + version) % 4;
    goodRoom = order.room + index % 2;
    nearRoom = order.room;
    thirdRoom = order.room - 1;
    good = deadline - index % 3 * 5;
    near = deadline + 5 + index % 2 * 5;
    extra = good - 6;
    const quantity = quantities[order.room];
    order.prompt = `I have ${quantity} boxes of ${product} for ${place[0]}. Choose a vehicle with room for all of them. They must arrive ${rules.latest.phrase(deadline)}.`.replace(/\.\.$/, '.');
  } else {
    const task = index % 3;
    order.rule = task === 0 ? 'latest' : task === 1 ? 'before' : 'by';
    if (task === 0) {
      order.prompt = `Change of plan. Take ${item} to ${place[0]} instead of ${other[0]}. Deliver it ${rules.latest.phrase(deadline)}.`.replace(/\.\.$/, '.');
      order.tip = 'instead of 前是改后的地址，后面是原地址。';
      good = deadline;
      near = deadline + 5;
      extra = deadline - 5;
      thirdStop = other;
    } else if (task === 1) {
      order.ready = deadline - 30;
      order.prompt = `The parcel will be ready at ${clock(order.ready)} Do not leave before it is ready. Take it to ${place[0]} ${rules.before.phrase(deadline)}.`.replace(/\.\.$/, '.');
      order.tip = 'ready at 是包裹备好的时间。车辆出发时，包裹必须已经备好。';
      good = deadline - 5;
      near = deadline;
      thirdLeave = order.ready - 5;
      extra = order.ready + 9;
    } else {
      order.room = 3 + (index + version) % 3;
      goodRoom = order.room;
      nearRoom = order.room - 1;
      thirdRoom = order.room;
      order.prompt = `Take ${quantities[order.room]} boxes of ${product} to ${place[0]} instead of ${other[0]}. Keep all the boxes together and get there ${rules.by.phrase(deadline)}.`.replace(/\.\.$/, '.');
      order.tip = '核对 instead of 前面的新地址。Keep all the boxes together 表示全部箱子要一起送。';
      good = deadline - 5;
      near = deadline + 5;
      extra = deadline;
      thirdStop = other;
    }
  }

  order.tip = [order.tip, rules[order.rule].note, order.room > 1 ? 'Room for 表示车上还能放几个箱子。' : ''].filter(Boolean).join('');
  const route = (arrival, stop, room, travel, ordinal) => ({
    arrival, name: stop[0], place: stop[1], room, kind: kindFor(room, seed + ordinal),
    leave: arrival - travel, travel,
  });
  const alternatives = [
    route(good, place, goodRoom, chapter === 3 && index % 3 === 1 ? 19 : duration, 0),
    route(near, place, nearRoom, duration + 4, 1),
    route(extra, thirdStop, thirdRoom, thirdLeave === undefined ? duration + 7 : extra - thirdLeave, 2),
  ];
  order.options = reorder[seed % reorder.length].map(choice => alternatives[choice]);
  return order;
}

function problems(order, route) {
  const issues = [];
  if (order.via && route.viaName !== order.via[0]) issues.push('第一站要经停' + order.via[1] + '。');
  else if (order.via && route.atVia > order.viaBy) issues.push('第一站已经晚于 ' + clock(order.viaBy) + '。');
  if (route.name !== order.place[0]) issues.push('这辆车去' + route.place + '，订单要送到' + order.place[1] + '。');
  if (order.ready !== null && route.leave < order.ready) issues.push('出发时包裹还没备好。');
  if (route.room < order.room) issues.push('车上只剩 ' + route.room + ' 箱的空间，装不下全部 ' + order.room + ' 箱。');
  if (!rules[order.rule].check(route.arrival, order.time, order.upper)) issues.push('它会在 ' + clock(route.arrival) + ' 到达，核对一下订单的送达时间。');
  return issues;
}

districts.push({
  name: '双站联运', english: 'Two-Stop Dispatch', asset: 'river',
  alt: '河畔道路连接城中的多个送货站。',
  focus: 'via / before / by / instead of',
  stops: [districts[0].stops[2], districts[1].stops[1], districts[2].stops[0], districts[3].stops[2]],
});

function makeTransferOrder(index, version) {
  const stops = districts[4].stops;
  const seed = index + version * 3;
  const via = stops[seed % stops.length];
  const place = stops[(seed + 1) % stops.length];
  const former = stops[(seed + 2) % stops.length];
  const time = 600 + shifts[(index + version * 7) % shifts.length] + version % 3 * 10;
  const viaBy = time - 18;
  const rule = index % 2 ? 'before' : 'by';
  const room = 2 + seed % 3;
  const late = rule === 'before' ? time : time + 4;
  const good = rule === 'before' ? time - 4 : time;
  const viaName = via[0];
  const prompt = [
    `Drop off one box at ${viaName} by ${clock(viaBy)} Go on to ${place[0]} and arrive ${rules[rule].phrase(time)}`,
    `Take the ${quantities[room]} boxes via ${viaName}, where the first box is due by ${clock(viaBy)} Deliver the rest to ${place[0]} instead of ${former[0]}, ${rules[rule].phrase(time)}`,
    `Leave one box at ${viaName} by ${clock(viaBy)} The other boxes must reach ${place[0]} ${rules[rule].phrase(time)}`,
  ][index % 3] + ` The vehicle needs room for ${quantities[room]} boxes at the start.`;
  const route = (stop, mid, atVia, arrival, capacity, ordinal) => ({
    arrival, leave: atVia - 12, travel: arrival - atVia + 12, name: stop[0], place: stop[1],
    room: capacity, kind: kindFor(capacity, seed + ordinal), viaName: mid[0], atVia,
  });
  const routes = [
    route(place, via, viaBy - 2, good, room, 0),
    index % 3 === 0 ? route(place, via, viaBy + 2, good, room, 1)
      : index % 3 === 1 ? route(former, via, viaBy - 2, good, room, 1)
      : route(place, former, viaBy - 2, good, room, 1),
    index % 2 ? route(place, via, viaBy - 2, late, room, 2)
      : route(place, via, viaBy - 2, good, room - 1, 2),
  ];
  return {
    place, time, upper: null, ready: null, room, rule, prompt, via, viaBy,
    tip: 'via 是途经的第一站，by 包括准点。两站的时间分别核对。' + rules[rule].note,
    options: reorder[seed % reorder.length].map(choice => routes[choice]),
  };
}
