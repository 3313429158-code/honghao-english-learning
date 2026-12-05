"use strict";

const key = 'goldline-courier-90-v1';
const $ = id => document.getElementById(id);
const total = districts.length * issueCount;
const letters = ['A','B','C'];
const narrow = window.matchMedia('(max-width: 720px)');

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    const place = saved?.current;
    if (place && districts[place.chapter] && Number.isInteger(place.index) &&
        place.index >= 0 && place.index < issueCount && saved.main && saved.review && saved.cleared) return saved;
  } catch {
    // The current tab can still play when browser storage is unavailable.
  }
  return { current: { chapter: 0, index: 0, isReview: false }, main: {}, review: {}, cleared: {} };
}

let session = load();
let showTip = false;
let spoken;

function save() {
  try {
    localStorage.setItem(key, JSON.stringify(session));
  } catch {
    // Keep the active game available when storage is disabled.
  }
}

function orderKey(chapter, index) {
  return chapter + '-' + index;
}

function here() {
  return orderKey(session.current.chapter, session.current.index);
}

function blank(round = 0) {
  return { route: null, wrong: false, hadMistake: false, usedHelp: false, arrivals: false, done: false, round };
}

function answer() {
  const list = session.current.isReview ? session.review : session.main;
  return list[here()] ??= blank();
}

function orderNow() {
  const { chapter, index, isReview } = session.current;
  return makeOrder(chapter, index, isReview ? (session.review[here()]?.round ?? 0) + 1 : 0);
}

function pendingOrders() {
  return Object.keys(session.main).filter(id => {
    const item = session.main[id];
    return (item.hadMistake || item.usedHelp) && !session.cleared[id];
  }).sort((a,b) => a.localeCompare(b,'en',{ numeric: true }));
}

function refreshCounts() {
  $('completed').textContent = Object.values(session.main).filter(item => item.done).length + ' / ' + total;
  $('pending').textContent = pendingOrders().length;
}

const chapters = districts.map((district, i) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'district';
  const name = document.createElement('b');
  name.textContent = district.name;
  const focus = document.createElement('small');
  focus.lang = 'en';
  focus.textContent = district.focus;
  button.append(name, focus);
  button.addEventListener('click', () => openDistrict(i));
  $('districts').append(button);
  return button;
});

function labelValue(label, value) {
  const row = document.createElement('span');
  const number = document.createElement('b');
  number.textContent = value;
  row.append(label + ' ', number);
  return row;
}

function buildRoutes(order) {
  const nodes = order.options.map((route, index) => {
    const option = document.createElement('button');
    option.type = 'button';
    option.className = 'route';
    option.lang = 'en';
    const heading = document.createElement('span');
    heading.className = 'route-head';
    const letter = document.createElement('b');
    letter.textContent = letters[index];
    heading.append(letter, vehicles[route.kind]);
    const place = document.createElement('span');
    place.className = 'route-place';
    place.textContent = route.viaName ? route.viaName + ' → ' + route.name : route.name;
    const stats = document.createElement('span');
    stats.className = 'route-stats';
    stats.append(labelValue('Leaves', clock(route.leave)), labelValue('Travel', route.travel + ' min'));
    if (order.room > 1) stats.append(labelValue('Room for', route.room + (route.room === 1 ? ' box' : ' boxes')));
    const arrival = labelValue('Arrives', clock(route.arrival));
    arrival.className = 'route-arrival';
    stats.append(arrival);
    if (order.via) {
      const stop = labelValue('First stop', clock(route.atVia));
      stop.className = 'route-arrival';
      stats.insertBefore(stop,arrival);
    }
    option.append(heading, place, stats);
    option.addEventListener('click', () => choose(index));
    return option;
  });
  $('routes').replaceChildren(...nodes);
}

function updateOptions(order, progress) {
  for (const [i, node] of [...$('routes').children].entries()) {
    const selected = progress.route === i;
    node.setAttribute('aria-pressed', String(selected));
    node.classList.toggle('bad', selected && progress.wrong);
    node.classList.toggle('good', selected && progress.done);
    node.disabled = progress.done;
    node.querySelectorAll('.route-arrival').forEach(value => {
      value.hidden = !progress.arrivals && !(selected && progress.done);
    });
  }
  $('times').textContent = progress.arrivals ? '收起到达时间' : '查到达时间';
  $('times').setAttribute('aria-pressed', String(progress.arrivals));
  $('dispatch').disabled = progress.route === null;
  const route = order.options[progress.route];
  if (route) $('van').dataset.kind = route.kind;
  else delete $('van').dataset.kind;
  if (!progress.done) $('scene-status').textContent = route ? '路线 ' + letters[progress.route] + ' 已选' : '待派车';
}

function message(text, tone = '') {
  $('feedback').textContent = text;
  $('feedback').dataset.tone = tone;
}

function showCurrentFeedback(order, progress) {
  if (progress.wrong) message(problems(order,order.options[progress.route]).join(''), 'wrong');
  else message(progress.route === null ? '比较三条路线，选一辆车。' : '核对运单后就可以派车。');
}

function express(route) {
  const van = $('van');
  van.dataset.kind = route.kind;
  delete van.dataset.drive;
  delete $('scene').dataset.driving;
  void van.offsetWidth;
  van.dataset.drive = 'yes';
  $('scene').dataset.driving = 'yes';
}

function showDelivered(order, progress) {
  const route = order.options[progress.route];
  const { chapter, index, isReview } = session.current;
  const nextLabel = isReview ? (pendingOrders().some(id => id !== here()) ? '下一道回练' : '返回运单')
    : index < issueCount - 1 ? '下一单' : chapter < districts.length - 1 ? '去下个街区' : '查看配送记录';
  $('next').firstChild.textContent = nextLabel + ' ';
  $('stage-next').textContent = nextLabel + ' →';
  $('scene').dataset.delivered = 'yes';
  $('scene-status').textContent = '已妥投';
  $('receipt-place').textContent = route.viaName ? route.viaName + ' → ' + route.name : route.name;
  $('receipt-time').textContent = clock(route.arrival) + ' 送达';
  $('receipt').hidden = false;
  $('replay').hidden = false;
  $('stage-next').hidden = false;
  $('dispatch').hidden = true;
  $('next').hidden = false;
  const note = !isReview ? '' : progress.hadMistake || progress.usedHelp ? '这单留在回练里。' : '独立完成，已移出回练。';
  message((order.via ? '第一站 ' + clock(route.atVia) + '，终点 ' : '送达时间是 ') + clock(route.arrival) + '，符合订单要求。' + note,'success');
}

function render() {
  const { chapter, index, isReview } = session.current;
  const area = districts[chapter];
  const order = orderNow();
  const progress = answer();
  chapters.forEach((button,i) => button.setAttribute('aria-current',String(i === chapter)));
  $('scene').dataset.area = chapter;
  $('scene').dataset.delivered = 'no';
  delete $('scene').dataset.driving;
  delete $('van').dataset.drive;
  const backdrop = 'assets/' + area.asset + '.webp';
  if ($('backdrop').getAttribute('src') !== backdrop) $('backdrop').src = backdrop;
  $('backdrop').alt = area.alt;
  $('area-en').textContent = area.english;
  $('area-cn').textContent = area.name;
  $('order-title').textContent = isReview ? '换一张运单再练' : '英文运单';
  $('order-count').textContent = isReview ? '错题回练' : (index + 1) + ' / ' + issueCount + ' 单';
  $('prompt').textContent = order.prompt;
  $('tip-text').textContent = order.tip;
  $('tip-text').hidden = !showTip;
  $('tip').textContent = showTip ? '收起提示' : '词句提示';
  $('tip').setAttribute('aria-expanded',String(showTip));
  $('speech-note').hidden = true;
  $('receipt').hidden = true;
  $('replay').hidden = true;
  $('stage-next').hidden = true;
  $('dispatch').hidden = false;
  $('next').hidden = true;
  buildRoutes(order);
  updateOptions(order,progress);
  if (progress.done) showDelivered(order,progress);
  else showCurrentFeedback(order,progress);
  refreshCounts();
  save();
}

function choose(index) {
  const progress = answer();
  if (progress.done) return;
  progress.route = index;
  progress.wrong = false;
  const order = orderNow();
  updateOptions(order,progress);
  showCurrentFeedback(order,progress);
  save();
}

function dispatch() {
  const progress = answer();
  if (progress.done || progress.route === null) return;
  const order = orderNow();
  const route = order.options[progress.route];
  progress.wrong = problems(order,route).length > 0;
  if (progress.wrong) {
    progress.hadMistake = true;
    showCurrentFeedback(order,progress);
  } else {
    progress.done = true;
    if (session.current.isReview && !progress.hadMistake && !progress.usedHelp) session.cleared[here()] = true;
    showDelivered(order,progress);
    if (narrow.matches) {
      $('scene').scrollIntoView({ block: 'start' });
      $('stage-next').focus({ preventScroll: true });
    } else {
      $('next').focus({ preventScroll: true });
    }
    express(route);
  }
  updateOptions(order,progress);
  refreshCounts();
  save();
}

function navigate(chapter, index, isReview = false) {
  stopReading();
  showTip = false;
  session.current = { chapter, index, isReview };
  render();
}

function openDistrict(chapter) {
  const first = Array.from({length: issueCount},(_,index)=>index)
    .find(index => !session.main[orderKey(chapter,index)]?.done);
  navigate(chapter,first ?? issueCount - 1);
}

function reviewAt(id) {
  const [chapter,index] = id.split('-').map(Number);
  const previous = session.review[id];
  if (previous?.done && !session.cleared[id]) session.review[id] = blank(previous.round + 1);
  navigate(chapter,index,true);
}

function openReview() {
  const first = pendingOrders()[0];
  if (!first) return message('目前没有待回练的运单。');
  if ($('ledger').open) $('ledger').close();
  reviewAt(first);
  $('order-title').focus({preventScroll:!narrow.matches});
}

function next() {
  if (!answer().done) return;
  const { chapter,index,isReview } = session.current;
  if (isReview) {
    const other = pendingOrders().find(id=>id !== here());
    if (other) reviewAt(other);
    else openDistrict(chapter);
  } else if (index + 1 < issueCount) {
    navigate(chapter,index + 1);
  } else if (chapter + 1 < districts.length) {
    openDistrict(chapter + 1);
  } else {
    openLedger();
    return;
  }
  $('order-title').focus({preventScroll:!narrow.matches});
}

function openLedger() {
  const completed = Object.values(session.main).filter(item => item.done);
  const solo = completed.filter(item => !item.hadMistake && !item.usedHelp).length;
  const remaining = pendingOrders().length;
  $('ledger-summary').textContent = '已妥投 ' + completed.length + ' 单，独立完成 ' + solo + ' 单，待回练 ' + remaining + ' 单。';
  const rows = districts.map((district,index) => {
    const row = document.createElement('div');
    row.className = 'ledger-row';
    const result = document.createElement('strong');
    const count = Object.entries(session.main).filter(([id,item]) => id.startsWith(index + '-') && item.done).length;
    result.textContent = count + ' / ' + issueCount;
    row.append(district.name,result);
    return row;
  });
  $('ledger-districts').replaceChildren(...rows);
  $('ledger-review').disabled = !remaining;
  $('ledger').showModal();
}

function stopReading() {
  if (spoken) {
    spoken = undefined;
    window.speechSynthesis.cancel();
  }
}

function speechUnavailable() {
  $('speech-note').textContent = '这台设备暂时无法朗读，可以继续看英文运单。';
  $('speech-note').hidden = false;
}

function read() {
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return speechUnavailable();
  stopReading();
  $('speech-note').hidden = true;
  const voice = speechSynthesis.getVoices().find(item => item.lang.toLowerCase() === 'en-us');
  const text = orderNow().prompt.replaceAll('a.m.','A M').replaceAll('p.m.','P M');
  const line = new SpeechSynthesisUtterance(text);
  line.lang = 'en-US';
  line.rate = .87;
  if (voice) line.voice = voice;
  spoken = line;
  line.onend = () => { if (spoken === line) spoken = undefined; };
  line.onerror = () => {
    if (spoken === line) {
      spoken = undefined;
      speechUnavailable();
    }
  };
  speechSynthesis.speak(line);
}

$('dispatch').addEventListener('click',dispatch);
$('next').addEventListener('click',next);
$('stage-next').addEventListener('click',next);
$('replay').addEventListener('click',() => express(orderNow().options[answer().route]));
$('review').addEventListener('click',openReview);
$('ledger-review').addEventListener('click',openReview);
$('ledger-button').addEventListener('click',openLedger);
$('speak').addEventListener('click',read);
$('tip').addEventListener('click',() => {
  const progress = answer();
  showTip = !showTip;
  if (showTip && !progress.done) progress.usedHelp = true;
  $('tip-text').hidden = !showTip;
  $('tip').textContent = showTip ? '收起提示' : '词句提示';
  $('tip').setAttribute('aria-expanded',String(showTip));
  refreshCounts();
  save();
});
$('times').addEventListener('click',() => {
  const progress = answer();
  progress.arrivals = !progress.arrivals;
  if (progress.arrivals && !progress.done) progress.usedHelp = true;
  updateOptions(orderNow(),progress);
  refreshCounts();
  save();
});
window.addEventListener('storage',event => {
  if (event.key !== key) return;
  stopReading();
  session = load();
  showTip = false;
  render();
});
render();
