import {chapters,contracts,goods,stillPossible} from './trades.mjs';

const by = id => document.getElementById(id);
const held = by('held');
const flyer = by('flying');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const storage = 'lantern-barter:1';
const spriteOrder = Object.keys(goods);

function itemAfter(board,route) {
  return route.length ? board.stations[route.at(-1)].give : board.initial;
}

function restore() {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(storage)) || {}; } catch {}
  const valid = id => Number.isInteger(id) && id>=0 && id<contracts.length;
  const clean = list => Array.isArray(list) ? [...new Set(list.filter(valid))] : [];
  const done = clean(saved.done);
  const due = clean(saved.due);
  const old = saved.round || {};
  const id = valid(old.id) ? old.id : (contracts.find(entry=>!done.includes(entry.id))?.id ?? 0);
  const review = old.review === true;
  const board = contracts[id].boards[review?1:0];
  const route = [];
  if (Array.isArray(old.route)) {
    for (const station of old.route.slice(0,board.stations.length)) {
      const current = itemAfter(board,route);
      const stall = Number.isInteger(station) ? board.stations[station] : null;
      if (!stall || route.includes(station) || current===board.target || !stall.take.includes(current)) break;
      route.push(station);
    }
  }
  return {done,due,seen:clean(saved.seen),round:{id,review,route,failed:old.failed===true,hinted:old.hinted===true}};
}

const state = restore();
const round = () => state.round;
const contract = () => contracts[round().id];
const board = () => contract().boards[round().review?1:0];
const item = () => itemAfter(board(),round().route);
const won = () => item()===board().target;

let hint = false;
let refused = null;
let report = null;
let gesture = null;
let aimed = null;
let animation = null;
let generation = 0;
let busy = false;

function save() {
  try { localStorage.setItem(storage,JSON.stringify(state)); } catch {}
}

function addDue() {
  if (!state.due.includes(round().id)) state.due.push(round().id);
}

function sprite(name) {
  const icon = document.createElement('span');
  const position = spriteOrder.indexOf(name);
  icon.className = 'sprite';
  icon.style.backgroundPosition = (position % 4 * 100 / 3) + '% ' + (Math.floor(position / 4) * 50) + '%';
  icon.setAttribute('aria-hidden','true');
  return icon;
}

function tag(type,className,text) {
  const el = document.createElement(type);
  el.className = className;
  el.textContent = text;
  return el;
}

function setItem(target,label,name) {
  const english = tag('span','word',name);
  english.lang = 'en';
  target.replaceChildren(tag('span','label',label),sprite(name),english,tag('span','local',goods[name]));
}

function setStatus(title,detail,tone='') {
  const status = by('status');
  status.dataset.tone = tone;
  status.replaceChildren(tag('strong','',title),' ' + detail);
}

function counters() {
  const selected = document.activeElement?.dataset.chapter;
  by('chapters').replaceChildren(...chapters.map((name,i)=>{
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.chapter = i;
    const number = state.done.filter(id=>contracts[id].chapter===i).length;
    button.append(name,tag('span','',number + ' / 6'));
    if (!round().review && contract().chapter===i) button.setAttribute('aria-current','true');
    button.addEventListener('click',()=>{
      if (!round().review && contract().chapter===i && !won()) return;
      open(contracts.find(entry=>entry.chapter===i&&!state.done.includes(entry.id))?.id ?? i*6);
    });
    if (String(i)===selected) queueMicrotask(()=>button.focus({preventScroll:true}));
    return button;
  }));
  by('total').textContent = state.done.length + ' / ' + contracts.length;
  by('due').textContent = state.due.length;
  by('review').disabled = !state.due.length && !round().review;
  by('review').setAttribute('aria-pressed',round().review);
}

function makeTrail() {
  const steps = [board().initial,...round().route.map(id=>board().stations[id].give)];
  by('trail').replaceChildren(...steps.flatMap((word,i)=>{
    const token = tag('span','',word);
    token.lang = 'en';
    if (i===0) return [token];
    const arrow = tag('i','','→');
    arrow.setAttribute('aria-hidden','true');
    return [arrow,token];
  }));
}

function listStalls() {
  const selected = document.activeElement?.dataset.stall;
  by('stalls').replaceChildren(...board().stations.map(stall=>{
    const card = tag('article','stall','');
    const button = tag('button','offer','');
    const used = round().route.includes(stall.id);
    const bad = stall.id===refused;
    button.type = 'button';
    button.dataset.stall = stall.id;
    button.disabled = used || won();
    button.classList.toggle('used',used);
    button.classList.toggle('no',bad);
    const block = document.createElement('div');
    const quote = tag('span','quote',stall.en);
    quote.lang = 'en';
    block.append(tag('span','badge',stall.name + (used?' · 已换过':'')),quote);
    button.append(block,sprite(stall.give));
    if (hint) button.append(tag('span','translation',stall.zh));
    if (bad) button.append(tag('span','notice','这件物品不合条件'));
    button.addEventListener('click',()=>exchange(stall.id));
    card.append(button);
    if (selected===String(stall.id)) {
      const focus = button.disabled ? won() ? by('next') : by('undo') : button;
      queueMicrotask(()=>focus.focus({preventScroll:true}));
    }
    return card;
  }));
}

function nextMessage() {
  if (!won()) {
    if (report) setStatus(...report);
    else if (!stillPossible(board(),item(),round().route)) setStatus('走进岔路了。','撤回一步，再读读其他摊主的条件。','bad');
    else setStatus('这单要换到 ' + goods[board().target] + '。','读英文，先找谁会收下你手里的东西。');
    return;
  }
  if (round().review) {
    const independent = !round().failed && !round().hinted;
    setStatus(independent?'独立完成！':'礼物换到了！',independent?'已从回练移除。':'这一单稍后还会再练。','win');
    by('next').textContent = state.due.some(id=>!state.seen.includes(id)) ? '下一道回练 →' : '回主练 →';
  } else {
    const complete = state.done.length===contracts.length;
    setStatus(complete?'24 张主练单全部完成！':'灯会礼物换到了！','你一共交换了 ' + round().route.length + ' 次。','win');
    by('next').textContent = complete ? state.due.length ? '去回练 →' : '再逛一轮 →' : '下一单 →';
  }
}

function render() {
  counters();
  by('order').textContent = board().title;
  by('number').textContent = round().review ? '换物品与摊主回练' : chapters[contract().chapter] + ' · ' + (round().id%6+1) + ' / 6';
  setItem(held,'手里的物品',item());
  setItem(by('goal'),'最终要换到',board().target);
  held.classList.toggle('done',won());
  by('hint').setAttribute('aria-expanded',hint);
  by('hint').disabled = won();
  by('undo').disabled = won() || !round().route.length;
  by('next').hidden = !won();
  makeTrail();
  by('stalls').setAttribute('aria-busy','false');
  listStalls();
  nextMessage();
}

function clearGesture() {
  const pointer = gesture?.id;
  gesture = null;
  if (pointer!==undefined && held.hasPointerCapture(pointer)) held.releasePointerCapture(pointer);
  held.classList.remove('dragging');
  aimed?.classList.remove('aimed');
  aimed = null;
  if (!busy) flyer.hidden = true;
}

function stop() {
  generation++;
  animation?.cancel();
  animation = null;
  busy = false;
  clearGesture();
}

function open(id,review=false) {
  stop();
  hint = false;
  refused = null;
  report = null;
  state.round = {id,review,route:[],failed:false,hinted:false};
  save();
  render();
}

function finish() {
  const id = round().id;
  if (round().review) {
    if (!state.seen.includes(id)) state.seen.push(id);
    if (!round().hinted && !round().failed) state.due = state.due.filter(entry=>entry!==id);
  } else if (!state.done.includes(id)) {
    state.done.push(id);
  }
}

function point(rect) {
  return {x:rect.left+rect.width/2,y:rect.top+rect.height/2};
}

function location({x,y}) {
  return 'translate(' + Math.round(x-31) + 'px,' + Math.round(y-31) + 'px)';
}

function showFlight(name,origin) {
  flyer.replaceChildren(sprite(name));
  flyer.style.transform = location(origin);
  flyer.hidden = false;
}

async function fly(name,start,end,token) {
  showFlight(name,start);
  animation = flyer.animate([
    {transform:location(start)},
    {transform:location({x:(start.x+end.x)/2,y:(start.y+end.y)/2-18})+' scale(1.08)'},
    {transform:location(end)},
  ],{duration:220,easing:'ease-in-out',fill:'forwards'});
  try { await animation.finished; } catch { return false; }
  if (generation!==token) return false;
  animation.cancel();
  animation = null;
  flyer.style.transform = location(end);
  return true;
}

async function exchange(id,origin) {
  if (busy || gesture || won() || round().route.includes(id)) return;
  const stall = board().stations[id];
  if (!stall) return;
  const from = item();
  if (!stall.take.includes(from)) {
    refused = id;
    round().failed = true;
    addDue();
    report = ['摊主没有收下 ' + goods[from] + '。',stall.tip + '。','bad'];
    save();
    render();
    return;
  }

  const tile = by('stalls').querySelector('[data-stall="' + id + '"]');
  const inventory = point(held.querySelector('.sprite').getBoundingClientRect());
  const counter = point(tile.querySelector('.sprite').getBoundingClientRect());
  round().route.push(id);
  refused = null;
  report = ['交换成功。',stall.name + '给了你 ' + goods[item()] + '。'];
  if (won()) finish();
  else if (!stillPossible(board(),item(),round().route)) {
    round().failed = true;
    addDue();
    report = ['换到' + goods[item()] + '，但走进岔路了。','撤回一步，试试别的摊。','bad'];
  }
  save();
  if (!reduced.matches && typeof flyer.animate==='function') {
    busy = true;
    by('stalls').setAttribute('aria-busy','true');
    for (const offer of by('stalls').querySelectorAll('button')) offer.disabled = true;
    by('undo').disabled = true;
    by('hint').disabled = true;
    held.classList.add('dragging');
    const token = ++generation;
    if (!await fly(from,origin || inventory,counter,token)) return;
    if (!await fly(item(),counter,inventory,token)) return;
    busy = false;
    flyer.hidden = true;
    held.classList.remove('dragging');
  }
  render();
  if (won()) by('next').focus({preventScroll:true,focusVisible:false});
}

function review() {
  if (!state.due.length) return;
  state.seen = [];
  open(state.due[0],true);
}

function next() {
  if (busy || !won()) return;
  if (round().review) {
    const remaining = state.due.find(id=>!state.seen.includes(id));
    if (remaining!==undefined) open(remaining,true);
    else open(contracts.find(entry=>!state.done.includes(entry.id))?.id ?? round().id);
    return;
  }
  const id = round().id;
  const ordered = [...contracts.slice(id+1),...contracts.slice(0,id+1)];
  const pending = ordered.find(entry=>!state.done.includes(entry.id));
  if (pending) open(pending.id);
  else if (state.due.length) review();
  else open((id+1)%contracts.length);
}

by('next').addEventListener('click',next);
by('review').addEventListener('click',()=>{
  if (round().review) open(contracts.find(entry=>!state.done.includes(entry.id))?.id ?? round().id);
  else review();
});
by('undo').addEventListener('click',()=>{
  if (busy || won() || !round().route.length) return;
  round().route.pop();
  refused = null;
  report = ['已撤回一步。','你重新拿回了 ' + goods[item()] + '。'];
  save();
  render();
});
by('hint').addEventListener('click',()=>{
  if (busy || won()) return;
  hint = !hint;
  if (hint) {
    round().hinted = true;
    addDue();
    save();
  }
  render();
});

function stallUnder(x,y) {
  return document.elementFromPoint(x,y)?.closest('button[data-stall]:not(:disabled)') || null;
}

held.addEventListener('touchstart',event=>{
  if (!won() && !busy) event.preventDefault();
},{passive:false});
held.addEventListener('pointerdown',event=>{
  if (won() || busy || gesture || !event.isPrimary || event.button!==0) return;
  held.setPointerCapture(event.pointerId);
  gesture = {id:event.pointerId,x:event.clientX,y:event.clientY,moved:false};
});
held.addEventListener('pointermove',event=>{
  if (gesture?.id!==event.pointerId) return;
  const x = event.clientX;
  const y = event.clientY;
  if (!gesture.moved && Math.hypot(x-gesture.x,y-gesture.y)<8) return;
  if (!gesture.moved) {
    gesture.moved = true;
    held.classList.add('dragging');
    showFlight(item(),{x,y});
  } else {
    flyer.style.transform = location({x,y});
  }
  const candidate = stallUnder(x,y);
  if (aimed!==candidate) {
    aimed?.classList.remove('aimed');
    aimed = candidate;
    aimed?.classList.add('aimed');
  }
});
held.addEventListener('pointerup',event=>{
  if (gesture?.id!==event.pointerId) return;
  const origin = {x:event.clientX,y:event.clientY};
  const found = gesture.moved ? stallUnder(origin.x,origin.y) : null;
  clearGesture();
  if (found) exchange(Number(found.dataset.stall),origin);
});
for (const type of ['pointercancel','lostpointercapture']) {
  held.addEventListener(type,event=>{ if (gesture?.id===event.pointerId) clearGesture(); });
}
render();
