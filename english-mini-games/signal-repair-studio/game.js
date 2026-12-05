"use strict";

const storageKey = 'signal-repair-studio-87-v1';
const $ = id=>document.getElementById(id);
const total = stations.length * lengthPerStation;
const compact = window.matchMedia('(max-width: 720px)');

function restore() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    const at = saved?.current;
    if (at && stations[at.station] && Number.isInteger(at.index) && at.index >= 0 &&
        at.index < lengthPerStation && saved.main && saved.variants && saved.mastered) return saved;
  } catch {
    // The game is still available without browser storage.
  }
  return { current:{station:0,index:0,review:false},main:{},variants:{},mastered:{} };
}
let state = restore();
let hintsVisible = false;
let speech;

function save() {
  try {
    localStorage.setItem(storageKey,JSON.stringify(state));
  } catch {
    // Keep progress in this tab when browser storage is unavailable.
  }
}

function keyFor(station,index) {
  return station + '-' + index;
}

function id() {
  return keyFor(state.current.station,state.current.index);
}

function job() {
  const {station,index,review} = state.current;
  return makeJob(station,index,review ? (state.variants[id()]?.round ?? 0) + 1 : 0);
}

function blank(job,round = 0) {
  return { values:job.targets.map(()=>null),active:0,faults:[],missed:false,usedHint:false,done:false,round };
}

function entry(current) {
  const list = state.current.review ? state.variants : state.main;
  return list[id()] ??= blank(current);
}

function pending() {
  return Object.keys(state.main).filter(key=>{
    const item = state.main[key];
    return (item.missed || item.usedHint) && !state.mastered[key];
  }).sort((a,b)=>a.localeCompare(b,'en',{numeric:true}));
}

function updateCounts() {
  $('progress').textContent = Object.values(state.main).filter(record=>record.done).length + ' / ' + total;
  $('pending').textContent = pending().length;
}

const tabs = stations.map((station,index)=>{
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'station';
  const name = document.createElement('strong');
  name.textContent = station.name;
  const topic = document.createElement('span');
  topic.textContent = station.focus;
  button.append(name,topic);
  button.addEventListener('click',()=>openStation(index));
  $('stations').append(button);
  return button;
});

function gap(index) {
  const button = document.createElement('button');
  button.className = 'gap';
  button.type = 'button';
  button.lang = 'en';
  button.dataset.index = index;
  button.addEventListener('click',()=>activate(index));
  return button;
}

function buildEditor(current) {
  if (current.homophone) {
    $('context').hidden = true;
    $('assembler').replaceChildren(...current.lines.map((line,index)=>{
      const row = document.createElement('p');
      row.className = 'sentence';
      row.lang = 'en';
      const [pre,post] = line.split('_');
      const slot = gap(index);
      if (!pre) slot.dataset.capitalize = 'true';
      row.append(pre,slot,post);
      return row;
    }));
  } else {
    $('context').hidden = false;
    $('context').textContent = current.line.replace('_','____');
    const row = document.createElement('div');
    row.className = 'word';
    row.lang = 'en';
    current.chunks.forEach((text,index)=>{
      if (index > 0) row.append(gap(index-1));
      if (!text) return;
      const run = document.createElement('span');
      run.textContent = text;
      run.className = 'fragment';
      row.append(run);
    });
    $('assembler').replaceChildren(row);
  }
}

function showOptions(current,record) {
  const all = [...$('assembler').querySelectorAll('.gap')];
  all.forEach((button,index)=>{
    const value = record.values[index];
    const name = current.homophone ? '第' + (index+1) + '句空格' : '第' + (index+1) + '个字母片';
    const label = value && button.dataset.capitalize ? value[0].toUpperCase() + value.slice(1) : value;
    button.textContent = label ?? (current.homophone ? '____' : '··');
    button.setAttribute('aria-pressed',String(!record.done && record.active === index));
    button.setAttribute('aria-label',name + '，' + (value ?? '未填写'));
    button.classList.toggle('bad',record.faults.includes(index));
    button.classList.toggle('good',record.done);
    button.disabled = record.done;
  });
  $('picker').hidden = current.typing;
  $('typing-tools').hidden = !current.typing;
  if (current.typing) {
    const field = $('typed-word');
    const label = $('typing-label');
    label.textContent = '拼写第 ' + (record.active + 1) + ' 句的空格';
    field.value = record.values[record.active] ?? '';
    field.disabled = record.done;
    $('store-word').disabled = record.done;
  }
  const choices = current.options[record.active];
  $('chip-title').textContent = current.homophone ? '给第 ' + (record.active+1) + ' 句选词'
    : current.targets.length === 1 ? '选择字母片' : '选择第 ' + (record.active+1) + ' 个字母片';
  $('chips').dataset.count = choices.length;
  $('chips').replaceChildren(...choices.map(text=>{
    const option = document.createElement('button');
    option.className = 'chip';
    option.type = 'button';
    option.lang = 'en';
    option.textContent = text;
    option.setAttribute('aria-pressed',String(record.values[record.active] === text));
    option.disabled = record.done;
    option.addEventListener('click',event=>select(text,event.detail === 0));
    return option;
  }));
  $('erase').disabled = record.done || !record.values[record.active];
  $('send').disabled = record.values.some(value=>!value);
  $('listen').textContent = current.homophone ? '▶ 听两句' : '▶ 听单词';
}

function feedback(message,tone = '') {
  $('feedback').textContent = message;
  $('feedback').dataset.tone = tone;
}

function guidance(current,record) {
  if (record.faults.length) {
    const which = record.faults.map(index=>index+1).join('、');
    feedback(current.homophone ? '再读第 ' + which + ' 句，想想这里需要哪个词义。'
      : '再核对第 ' + which + ' 个字母片，读一读拼出来的单词。','wrong');
  } else if (record.values.every(Boolean)) {
    feedback('可以发出信号。也可以点格子再改。');
  } else {
    feedback(current.typing ? '读两句话，把合适的单词拼写出来。' :
      current.homophone ? '读两句话，再给每句选合适的词。' : '听读音或读句意，把缺的部分补上。');
  }
}

function activate(index) {
  const current = job(), record = entry(current);
  if (record.done) return;
  record.active = index;
  showOptions(current,record);
  guidance(current,record);
  save();
}

function select(text,keyboard) {
  const current = job(), record = entry(current);
  if (record.done || (current.typing ? !/^[a-z]{1,24}$/.test(text) : !current.options[record.active].includes(text))) return;
  record.values[record.active] = text;
  record.faults = record.faults.filter(index=>index !== record.active);
  const empty = record.values.findIndex(value=>!value);
  if (empty >= 0) record.active = empty;
  showOptions(current,record);
  guidance(current,record);
  if (keyboard) {
    if (empty >= 0) (current.typing ? $('typed-word') : $('chips').firstChild).focus();
    else $('send').focus();
  }
  save();
}

function showSuccess(current,record,animate = false) {
  const {station,index,review} = state.current;
  const label = review ? (pending().some(key=>key !== id()) ? '下一道回练' : '返回信号站')
    : index < lengthPerStation - 1 ? '下一段' : station < stations.length - 1 ? '去下一站' : '查看修复记录';
  $('next').firstChild.textContent = label + ' ';
  $('scene-next').textContent = label + ' →';
  $('scene-status').textContent = '信号已发出';
  $('scene').dataset.done = 'true';
  $('scene').classList.toggle('sending',animate);
  $('relay').hidden = false;
  $('relay-word').textContent = current.homophone ? current.targets.join(' · ') : current.word;
  $('send').hidden = true;
  $('next').hidden = false;
  $('scene-next').hidden = false;
  const note = !review ? '' : record.missed || record.usedHint ? ' 这段信号留在回练里。' : ' 独立答对，已移出回练。';
  feedback(current.hint + note,'good');
}

function render() {
  const {station,index,review} = state.current;
  const current = job(), record = entry(current);
  const place = stations[station];
  tabs.forEach((button,i)=>button.setAttribute('aria-current',String(i === station)));
  const src = 'assets/' + place.asset + '.webp';
  if ($('station-art').getAttribute('src') !== src) $('station-art').src = src;
  $('station-art').alt = place.alt;
  $('station-en').textContent = place.english;
  $('station-cn').textContent = place.name;
  $('panel-title').textContent = review ? '换一段信号再练' : current.homophone ? '修好两句话' : '英文信号';
  $('packet-index').textContent = review ? '错题回练' : (index+1) + ' / ' + lengthPerStation + ' 段';
  $('hint-text').textContent = current.hint;
  $('hint-text').hidden = !hintsVisible;
  $('hint').textContent = hintsVisible ? '收起提示' : '句意提示';
  $('hint').setAttribute('aria-expanded',String(hintsVisible));
  $('speech-feedback').hidden = true;
  $('scene-status').textContent = '信号待修';
  $('scene').dataset.done = 'false';
  $('scene').classList.remove('sending');
  $('relay').hidden = true;
  $('send').hidden = false;
  $('next').hidden = true;
  $('scene-next').hidden = true;
  buildEditor(current);
  showOptions(current,record);
  if (record.done) showSuccess(current,record);
  else guidance(current,record);
  updateCounts();
  save();
}

function transmit() {
  const current = job(), record = entry(current);
  if (record.done || record.values.some(value=>!value)) return;
  record.faults = brokenSlots(current,record.values);
  if (record.faults.length) {
    record.missed = true;
    record.active = record.faults[0];
    guidance(current,record);
  } else {
    record.done = true;
    if (state.current.review && !record.missed && !record.usedHint) state.mastered[id()] = true;
    showSuccess(current,record,true);
    if (compact.matches) {
      $('scene').scrollIntoView({block:'start'});
      $('scene-next').focus({preventScroll:true});
    } else {
      $('next').focus({preventScroll:true});
    }
  }
  showOptions(current,record);
  updateCounts();
  save();
}

function navigate(station,index,review = false) {
  stopSpeech();
  hintsVisible = false;
  state.current = {station,index,review};
  render();
}

function openStation(station) {
  const first = Array.from({length:lengthPerStation},(_,index)=>index).find(index=>!state.main[keyFor(station,index)]?.done);
  navigate(station,first ?? lengthPerStation - 1);
}

function reviewAt(key) {
  const [station,index] = key.split('-').map(Number);
  const old = state.variants[key];
  if (old?.done && !state.mastered[key]) state.variants[key] = blank(makeJob(station,index,old.round+2),old.round+1);
  navigate(station,index,true);
}

function startReview() {
  const first = pending()[0];
  if (!first) return feedback('现在没有待回练的信号。');
  if ($('log').open) $('log').close();
  reviewAt(first);
  $('panel-title').focus({preventScroll:!compact.matches});
}

function next() {
  if (!entry(job()).done) return;
  const {station,index,review} = state.current;
  if (review) {
    const other = pending().find(key=>key !== id());
    if (other) reviewAt(other);
    else openStation(station);
  } else if (index < lengthPerStation - 1) navigate(station,index+1);
  else if (station < stations.length - 1) openStation(station+1);
  else {
    openLog();
    return;
  }
  $('panel-title').focus({preventScroll:!compact.matches});
}

function openLog() {
  const finished = Object.entries(state.main).filter(([,record])=>record.done);
  const solo = finished.filter(([,record])=>!record.missed && !record.usedHint).length;
  const reviewCount = pending().length;
  $('summary').textContent = '已发出 ' + finished.length + ' 段，独立修好 ' + solo + ' 段，待回练 ' + reviewCount + ' 段。';
  $('station-log').replaceChildren(...stations.map((station,index)=>{
    const row = document.createElement('div');
    row.className = 'log-row';
    const count = document.createElement('strong');
    count.textContent = finished.filter(([key])=>key.startsWith(index+'-')).length + ' / ' + lengthPerStation;
    row.append(station.name,count);
    return row;
  }));
  $('log-review').disabled = !reviewCount;
  $('log').showModal();
}

function stopSpeech() {
  if (speech) {
    speech = undefined;
    window.speechSynthesis.cancel();
  }
}

function unavailable() {
  $('speech-feedback').hidden = false;
  $('speech-feedback').textContent = '这台设备暂时无法朗读，可以继续根据句意修复信号。';
}

function speak(rate) {
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) return unavailable();
  stopSpeech();
  $('speech-feedback').hidden = true;
  const current = job();
  const text = current.homophone ? current.lines.map((line,i)=>line.replace('_',current.targets[i])).join(' ') : current.word;
  const playback = new SpeechSynthesisUtterance(text);
  const voice = speechSynthesis.getVoices().find(item=>item.lang.toLowerCase() === 'en-gb');
  if (voice) playback.voice = voice;
  playback.lang = 'en-GB';
  playback.rate = rate;
  speech = playback;
  playback.onend = () => { if (speech === playback) speech = undefined; };
  playback.onerror = () => {
    if (speech === playback) {
      speech = undefined;
      unavailable();
    }
  };
  speechSynthesis.speak(playback);
}

$('typing-tools').addEventListener('submit',event=>{
  event.preventDefault();
  const field = $('typed-word');
  const word = field.value.trim().toLowerCase();
  if (!/^[a-z]{1,24}$/.test(word)) {
    feedback('输入一个英文单词，再填入空格。','wrong');
    field.focus();
    return;
  }
  select(word,true);
});
$('erase').addEventListener('click',()=>{
  const current = job(), record = entry(current);
  if (record.done) return;
  record.values[record.active] = null;
  record.faults = record.faults.filter(index=>index !== record.active);
  showOptions(current,record);
  guidance(current,record);
  save();
});
$('hint').addEventListener('click',()=>{
  const record = entry(job());
  hintsVisible = !hintsVisible;
  if (hintsVisible && !record.done) record.usedHint = true;
  $('hint-text').hidden = !hintsVisible;
  $('hint').textContent = hintsVisible ? '收起提示' : '句意提示';
  $('hint').setAttribute('aria-expanded',String(hintsVisible));
  updateCounts();
  save();
});
$('listen').addEventListener('click',()=>speak(.9));
$('slow').addEventListener('click',()=>speak(.7));
$('send').addEventListener('click',transmit);
$('next').addEventListener('click',next);
$('scene-next').addEventListener('click',next);
$('log-button').addEventListener('click',openLog);
$('review').addEventListener('click',startReview);
$('log-review').addEventListener('click',startReview);
window.addEventListener('storage',event=>{
  if (event.key !== storageKey) return;
  stopSpeech();
  state = restore();
  hintsVisible = false;
  render();
});
render();
