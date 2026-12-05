"use strict";

const storageKey = 'pop-sleeve-press-88-v1';
const $ = id=>document.getElementById(id);
const total = rooms.length * runSize;
const phone = window.matchMedia('(max-width: 720px)');

function restore() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    const place = saved?.current;
    if (place && rooms[place.room] && Number.isInteger(place.index) &&
        place.index >= 0 && place.index < runSize && saved.main && saved.review && saved.cleared) return saved;
  } catch {
    // The app also works without browser storage.
  }
  return { current:{room:0,index:0,review:false},main:{},review:{},cleared:{} };
}
let work = restore();
let tipOpen = false;
let spoken;

function persist() {
  try {
    localStorage.setItem(storageKey,JSON.stringify(work));
  } catch {
    // Keep the current tab usable.
  }
}

function keyFor(room,index) {
  return room + '-' + index;
}

function currentKey() {
  return keyFor(work.current.room,work.current.index);
}

function blankProof(spec, round = 0) {
  return { ink:null,mark:null,erase:false,design:spec.start ?? emptyDesign(),history:[],faults:[],
    hadMistake:false,usedTip:false,done:false,round };
}

function proof() {
  const rows = work.current.review ? work.review : work.main;
  return rows[currentKey()] ??= blankProof(order());
}

function order() {
  const { room,index,review } = work.current;
  return buildOrder(room,index,review ? (work.review[currentKey()]?.round ?? 0) + 1 : 0);
}

function toReview() {
  return Object.keys(work.main).filter(id=>{
    const item = work.main[id];
    return (item.usedTip || item.hadMistake) && !work.cleared[id];
  }).sort((a,b)=>a.localeCompare(b,'en',{numeric:true}));
}

function counts() {
  $('completed').textContent = Object.values(work.main).filter(item=>item.done).length + ' / ' + total;
  $('pending').textContent = toReview().length;
}

const navigation = rooms.map((room,index)=>{
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'room';
  const name = document.createElement('strong');
  name.textContent = room.name;
  const focus = document.createElement('small');
  focus.textContent = room.focus;
  focus.lang = 'en';
  button.append(name,focus);
  button.addEventListener('click',()=>openRoom(index));
  $('rooms').append(button);
  return button;
});

const inkButtons = inks.map((ink,index)=>{
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'swatch';
  button.lang = 'en';
  button.style.setProperty('--swatch',ink.value);
  const dot = document.createElement('span');
  dot.className = 'dot';
  dot.setAttribute('aria-hidden','true');
  button.append(dot,ink.name);
  button.addEventListener('click',()=>choose('ink',index));
  $('inks').append(button);
  return button;
});

const markButtons = marks.map((mark,index)=>{
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'swatch';
  button.lang = 'en';
  button.append(swatchCanvas(74),mark.name);
  button.addEventListener('click',()=>choose('mark',index));
  $('marks').append(button);
  return button;
});

const slots = ordinals.map((name,index)=>{
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'slot';
  const number = document.createElement('span');
  number.className = 'number';
  number.textContent = index + 1;
  const art = swatchCanvas(110,138);
  button.append(number,art);
  button.addEventListener('click',()=>applyStamp(index));
  $('board').append(button);
  return button;
});

function toolReady(record) {
  return record.ink !== null && record.mark !== null;
}

function redrawProof(record) {
  for (const [index,button] of inkButtons.entries()) {
    button.setAttribute('aria-pressed',String(index === record.ink && !record.erase));
    button.disabled = record.done;
  }
  for (const [index,button] of markButtons.entries()) {
    button.setAttribute('aria-pressed',String(index === record.mark && !record.erase));
    button.disabled = record.done;
    drawPanel(button.firstChild,[{ink:record.ink ?? 3,mark:index}]);
  }
  const bad = new Set(record.faults.map(item=>item.pos));
  for (const [index,button] of slots.entries()) {
    const stack = record.design[index];
    button.disabled = record.done;
    button.classList.toggle('bad',bad.has(index));
    button.classList.toggle('good',record.done);
    button.dataset.depth = stack.length;
    button.setAttribute('aria-label',ordCN[index] + '，' + (stack.length ? stack.map(chineseFor).join('，上层是') : '空白'));
    drawPanel(button.lastChild,stack);
  }
  const hasMarks = record.design.some(panel=>panel.length);
  $('print').disabled = !hasMarks;
  $('undo').disabled = record.done || record.history.length === 0;
  const start = order().start;
  $('clear').disabled = record.done || (start ? JSON.stringify(start) === JSON.stringify(record.design) : !hasMarks);
  $('clear').textContent = start ? '恢复原样张' : '清空样稿';
  $('erase').disabled = record.done;
  $('erase').setAttribute('aria-pressed',String(record.erase));
  $('tool-note').textContent = record.erase ? '点格子擦掉最上面一层' : '点格子盖章，每格可叠两层';
}

function status(value,tone = '') {
  $('feedback').textContent = value;
  $('feedback').dataset.tone = tone;
}

function workCue(record) {
  if (record.faults.length) {
    const positions = record.faults.map(item=>item.pos + 1).join('、');
    status('看看第 ' + positions + ' 格。' + record.faults[0].reason,'wrong');
  } else if (record.erase) status('橡皮已选中。点哪格，就擦掉那格最上面一层。');
  else if (!toolReady(record)) status('先选一种油墨和一个印章。');
  else status('已选' + chineseFor(record) + '，点想盖章的格子。');
}

function choose(field,index) {
  const record = proof();
  if (record.done) return;
  record[field] = index;
  record.erase = false;
  redrawProof(record);
  workCue(record);
  persist();
}

function remember(record) {
  record.history.push(record.design.map(panel=>panel.slice()));
  if (record.history.length > 24) record.history.shift();
}

function changed(record) {
  record.faults = [];
  redrawProof(record);
  workCue(record);
  persist();
}

function applyStamp(index) {
  const record = proof();
  if (record.done) return;
  const panel = record.design[index];
  if (record.erase) {
    if (!panel.length) return status('这一格已经是空白。');
    remember(record);
    panel.pop();
  } else {
    if (!toolReady(record)) return status('先选一种油墨和一个印章。');
    if (panel.length === 2) return status('这一格已经有两层。可以用橡皮擦掉最上面一层。');
    remember(record);
    panel.push({ink:record.ink,mark:record.mark});
  }
  changed(record);
}

function showFinished(record,animate=false) {
  const { room,index,review } = work.current;
  const label = review ? (toReview().some(id=>id !== currentKey()) ? '下一道回练' : '返回订单')
    : index < runSize - 1 ? '下一张' : room < rooms.length - 1 ? '去下个工位' : '查看印刷记录';
  $('next').firstChild.textContent = label + ' ';
  $('scene-next').textContent = label + ' →';
  $('scene').dataset.done = 'true';
  $('scene').classList.toggle('running',animate);
  $('scene-status').textContent = '封套已印好';
  $('product').hidden = false;
  drawSleeve($('sleeve'),record.design);
  $('print').hidden = true;
  $('next').hidden = false;
  $('scene-next').hidden = false;
  const note = !review ? '' : record.usedTip || record.hadMistake ? '这张订单留在回练里。' : '独立完成，已移出回练。';
  status('封套的图案、位置和叠放顺序都对了。' + note,'good');
}

function resetView() {
  const { room,index,review } = work.current;
  const area = rooms[room], record = proof(), spec = order();
  navigation.forEach((button,i)=>button.setAttribute('aria-current',String(i === room)));
  $('scene').dataset.done = 'false';
  $('scene').classList.remove('running');
  $('scene-status').textContent = '等待印刷';
  const scene = 'assets/' + area.asset + '.webp';
  if ($('backdrop').getAttribute('src') !== scene) $('backdrop').src = scene;
  $('backdrop').alt = area.alt;
  $('room-en').textContent = area.english;
  $('room-cn').textContent = area.name;
  $('paper-title').textContent = review ? '换一张订单再练' : '英文订单';
  $('question-count').textContent = review ? '错题回练' : (index+1) + ' / ' + runSize + ' 张';
  $('phrase').textContent = spec.instruction;
  $('tip-text').textContent = spec.hint;
  $('tip-text').hidden = !tipOpen;
  $('tip').textContent = tipOpen ? '收起提示' : '词句提示';
  $('tip').setAttribute('aria-expanded',String(tipOpen));
  $('speech-note').hidden = true;
  $('product').hidden = true;
  $('scene-next').hidden = true;
  $('print').hidden = false;
  $('next').hidden = true;
  redrawProof(record);
  if (record.done) showFinished(record);
  else workCue(record);
  counts();
  persist();
}

function submit() {
  const record = proof();
  if (record.done || !record.design.some(panel=>panel.length)) return;
  record.faults = checkDesign(order(),record.design);
  if (record.faults.length) {
    record.hadMistake = true;
    workCue(record);
  } else {
    record.done = true;
    if (work.current.review && !record.hadMistake && !record.usedTip) work.cleared[currentKey()] = true;
    showFinished(record,true);
    if (phone.matches) {
      $('scene').scrollIntoView({block:'start'});
      $('scene-next').focus({preventScroll:true});
    } else {
      $('next').focus({preventScroll:true});
    }
  }
  redrawProof(record);
  counts();
  persist();
}

function jump(room,index,review=false) {
  stopSpeech();
  tipOpen = false;
  work.current = {room,index,review};
  resetView();
}

function openRoom(room) {
  const next = Array.from({length:runSize},(_,index)=>index).find(index=>!work.main[keyFor(room,index)]?.done);
  jump(room,next ?? runSize - 1);
}

function reviewAt(key) {
  const [room,index] = key.split('-').map(Number);
  const previous = work.review[key];
  if (previous?.done && !work.cleared[key]) work.review[key] = blankProof(buildOrder(room,index,previous.round + 2), previous.round + 1);
  jump(room,index,true);
}

function startReview() {
  const key = toReview()[0];
  if (!key) return status('还没有待回练的订单。');
  if ($('album').open) $('album').close();
  reviewAt(key);
  $('paper-title').focus({preventScroll:!phone.matches});
}

function next() {
  if (!proof().done) return;
  const {room,index,review} = work.current;
  if (review) {
    const other = toReview().find(id=>id !== currentKey());
    if (other) reviewAt(other);
    else openRoom(room);
  } else if (index < runSize - 1) jump(room,index+1);
  else if (room < rooms.length - 1) openRoom(room+1);
  else {
    openAlbum();
    return;
  }
  $('paper-title').focus({preventScroll:!phone.matches});
}

function openAlbum() {
  const finished = Object.entries(work.main).filter(([,record])=>record.done);
  const solo = finished.filter(([,r])=>!r.hadMistake && !r.usedTip).length;
  const reviewCount = toReview().length;
  $('summary').textContent = '已印好 ' + finished.length + ' 张，独立完成 ' + solo + ' 张，待回练 ' + reviewCount + ' 张。';
  const rows = rooms.map((room,index)=>{
    const row = document.createElement('div');
    row.className = 'album-row';
    const samples = finished.filter(([id])=>id.startsWith(index + '-'));
    const count = document.createElement('strong');
    count.textContent = samples.length + ' / ' + runSize;
    row.append(room.name);
    const result = samples.at(-1)?.[1];
    if (result) {
      const cover = swatchCanvas(144);
      drawSleeve(cover,result.design);
      row.append(cover);
    }
    row.append(count);
    return row;
  });
  $('album-rows').replaceChildren(...rows);
  $('album-review').disabled = !reviewCount;
  $('album').showModal();
}

function stopSpeech() {
  if (spoken) {
    spoken = undefined;
    window.speechSynthesis.cancel();
  }
}

function unavailable() {
  $('speech-note').hidden = false;
  $('speech-note').textContent = '这台设备暂时无法朗读，可以继续看英文订单。';
}

function speak() {
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return unavailable();
  stopSpeech();
  $('speech-note').hidden = true;
  const line = new SpeechSynthesisUtterance(order().instruction);
  const voice = speechSynthesis.getVoices().find(item=>item.lang.toLowerCase()==='en-us');
  line.lang = 'en-US';
  line.rate = .85;
  if (voice) line.voice = voice;
  spoken = line;
  line.onend = () => { if (spoken === line) spoken = undefined; };
  line.onerror = () => {
    if (spoken === line) {
      spoken = undefined;
      unavailable();
    }
  };
  speechSynthesis.speak(line);
}

$('undo').addEventListener('click',()=>{
  const record = proof();
  if (record.done || !record.history.length) return;
  record.design = record.history.pop();
  changed(record);
});
$('erase').addEventListener('click',()=>{
  const record = proof();
  if (record.done) return;
  record.erase = !record.erase;
  redrawProof(record);
  workCue(record);
  persist();
});
$('clear').addEventListener('click',()=>{
  const record = proof();
  if (record.done) return;
  remember(record);
  record.design = order().start ?? emptyDesign();
  changed(record);
});
$('tip').addEventListener('click',()=>{
  const record = proof();
  tipOpen = !tipOpen;
  if (tipOpen && !record.done) record.usedTip = true;
  $('tip-text').hidden = !tipOpen;
  $('tip').textContent = tipOpen ? '收起提示' : '词句提示';
  $('tip').setAttribute('aria-expanded',String(tipOpen));
  counts();
  persist();
});
$('print').addEventListener('click',submit);
$('next').addEventListener('click',next);
$('scene-next').addEventListener('click',next);
$('speak').addEventListener('click',speak);
$('review').addEventListener('click',startReview);
$('album-review').addEventListener('click',startReview);
$('album-button').addEventListener('click',openAlbum);
window.addEventListener('storage',event=>{
  if (event.key !== storageKey) return;
  stopSpeech();
  work = restore();
  tipOpen = false;
  resetView();
});
resetView();
