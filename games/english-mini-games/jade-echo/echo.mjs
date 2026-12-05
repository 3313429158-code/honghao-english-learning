import {areas,colors,missions,inspect,lights} from './missions.mjs';

const by = id => document.getElementById(id);
const storage = 'jade-echo:1';
const emptyTones = () => [null,null,null,null];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const speech = window.speechSynthesis;
let speaking = 0;
let hint = false;
let animationLock = 0;
let animationRunning = false;

function restore() {
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(storage)) || {}; } catch {}
  const valid = id => Number.isInteger(id) && id >= 0 && id < missions.length;
  const clean = values => Array.isArray(values) ? [...new Set(values.filter(valid))] : [];
  const done = clean(saved.done);
  const due = clean(saved.due);
  const prior = saved.round || {};
  const id = valid(prior.id) ? prior.id : (missions.find(item=>!done.includes(item.id))?.id ?? 0);
  const mode = prior.mode === 'review' ? 'review' : 'main';
  const tones = emptyTones().map((_,i) => typeof prior.tones?.[i] === 'boolean' ? prior.tones[i] : null);
  const phase = prior.phase === 'run' && !tones.includes(null) ? 'run' : 'record';
  let actions = [];
  if (phase === 'run' && Array.isArray(prior.actions)) {
    const sequence = prior.actions.slice(0,4).filter(action=>action==='wait'||action==='cross');
    if (sequence.filter(action=>action==='cross').length <= 1) actions = sequence;
  }
  const beatIndex = value => Number.isInteger(value) && value >= 0 && value < 4;
  const cursor = beatIndex(prior.cursor) ? prior.cursor : 0;
  const shown = beatIndex(prior.shown) ? prior.shown : cursor;
  return {
    done,due,seen:clean(saved.seen),
    round:{id,mode,phase,tones,cursor,shown,actions,hinted:prior.hinted===true,failed:prior.failed===true},
  };
}

const data = restore();
const round = () => data.round;
const mission = () => missions[round().id];
const form = () => mission().forms[round().mode === 'review' ? 1 : 0];
const zone = () => areas[mission().zone];
const isRun = () => round().phase === 'run';
const finished = () => isRun() && round().actions.length === 4;
const crossing = () => round().actions.includes('cross') ? round().actions.indexOf('cross') : null;
const issue = () => inspect(mission(),form(),round().tones,crossing());
const done = () => finished() && !issue();

function store() {
  try { localStorage.setItem(storage,JSON.stringify(data)); } catch {}
}

function addDue(id) {
  if (!data.due.includes(id)) data.due.push(id);
}

function stopMotion() {
  clearTimeout(animationLock);
  animationLock = 0;
  animationRunning = false;
}

function stopVoice() {
  speaking++;
  speech?.cancel();
  by('audio-note').hidden = true;
}

function say(rate) {
  stopVoice();
  const note = by('audio-note');
  const fallback = () => {
    note.textContent = '这台设备暂时无法朗读，可以看英文口令继续。';
    note.hidden = false;
  };
  if (!speech || typeof SpeechSynthesisUtterance === 'undefined') return fallback();
  const current = speaking;
  const voice = new SpeechSynthesisUtterance(form().en);
  voice.lang = 'en-US';
  voice.rate = rate;
  voice.onerror = () => { if (speaking === current) fallback(); };
  try { speech.speak(voice); } catch { fallback(); }
}

function start(id,mode='main') {
  stopMotion();
  stopVoice();
  hint = false;
  data.round = {id,mode,phase:'record',cursor:0,shown:0,tones:emptyTones(),actions:[],hinted:false,failed:false};
  store();
  render();
}

function panels() {
  const selected = document.activeElement?.dataset.area;
  by('areas').replaceChildren(...areas.map((area,i)=>{
    const button = document.createElement('button');
    button.type = 'button';
    button.dataset.area = i;
    const count = document.createElement('span');
    count.textContent = data.done.filter(id=>missions[id].zone===i).length + ' / 6';
    button.append(area.name,count);
    if (mission().zone===i && round().mode==='main') button.setAttribute('aria-current','true');
    button.addEventListener('click',()=>{
      if (mission().zone===i && round().mode==='main' && !done()) return;
      start(missions.find(item=>item.zone===i&&!data.done.includes(item.id))?.id ?? i*6);
    });
    if (String(i)===selected) queueMicrotask(()=>button.focus({preventScroll:true}));
    return button;
  }));
  by('total').textContent = data.done.length + ' / ' + missions.length;
  by('due').textContent = data.due.length;
  by('review').disabled = data.due.length === 0 && round().mode === 'main';
  by('review').setAttribute('aria-pressed',round().mode === 'review');
}

function brief() {
  const selected = mission();
  const current = form();
  by('number').textContent = round().mode==='review' ? '换铃声与时机回练' : zone().name + ' · ' + (selected.id%6+1) + ' / 6';
  const parts = current.en.split(/\b(amber|jade|blue|silver)\b/g);
  by('english').replaceChildren(...parts.map((text,i)=>{
    if (i%2===0) return document.createTextNode(text);
    const word = document.createElement('span');
    word.className = 'bell-word';
    word.textContent = text;
    return word;
  }));
  by('translation').textContent = current.zh;
  by('translation').hidden = !hint;
  by('hint').setAttribute('aria-expanded',hint);
  by('hint').disabled = done();
  by('rule').textContent = zone().detail + '。';
}

function tone(value) {
  return value === null ? '未录制' : value ? '按住' : '松开';
}

function timeline() {
  const cursor = isRun() ? round().actions.length : round().cursor;
  const selected = document.activeElement?.dataset.beat;
  by('beats').replaceChildren(...form().order.map((key,i)=>{
    const color = colors[key];
    const recorded = round().tones[i];
    const action = round().actions[i];
    const slot = document.createElement(isRun() ? 'div' : 'button');
    slot.className = 'beat';
    slot.dataset.beat = i;
    slot.dataset.state = recorded === null ? 'empty' : recorded ? 'down' : 'up';
    slot.style.setProperty('--bell',color.hex);
    if (cursor===i) slot.setAttribute('aria-current','step');
    const name = document.createElement('strong');
    name.lang = 'en';
    name.textContent = color.name;
    const detail = document.createElement('small');
    detail.textContent = (i+1) + ' · ' + color.cn;
    const value = document.createElement('span');
    value.textContent = tone(recorded) + (action ? action==='cross' ? ' · 过' : ' · 等' : '');
    slot.append(name,detail,value);
    if (!isRun()) {
      slot.type = 'button';
      slot.addEventListener('click',()=>{
        round().cursor = i;
        round().shown = i;
        store();
        renderBoard();
      });
      if (String(i)===selected) queueMicrotask(()=>slot.focus({preventScroll:true}));
    }
    return slot;
  }));
}

function paint() {
  const stage = by('stage');
  const step = isRun() ? round().actions.length - 1 : round().shown;
  const slit = step >= 0 && lights(zone().rule,round().tones,step);
  const crossed = crossing();
  const across = crossed !== null && lights(zone().rule,round().tones,crossed);
  const currentHold = round().tones[step];
  stage.dataset.run = isRun();
  stage.dataset.lit = slit;
  stage.dataset.held = currentHold===true;
  stage.dataset.past = across;
  stage.dataset.blocked = crossed !== null && !across;
  by('bridge-state').textContent = step < 0 || currentHold===null
    ? '等待铃响'
    : tone(currentHold) + '符文 · ' + (slit?'桥已亮':'桥未亮');
}

function feedback(title,detail,tone) {
  const out = by('feedback');
  const strong = document.createElement('strong');
  strong.textContent = title;
  out.dataset.tone = tone;
  out.replaceChildren(strong,' ' + detail);
}

function steps() {
  const count = round().actions.length;
  const current = colors[form().order[isRun()?count:round().cursor]];
  const cue = current ? current.cn + '铃' : '';
  const ready = !round().tones.includes(null);
  by('record-controls').hidden = isRun();
  by('run-controls').hidden = !isRun() || finished();
  by('rewind').disabled = !ready;
  by('wait').disabled = animationRunning;
  by('cross').disabled = crossing()!==null || animationRunning;
  by('adjust').hidden = !isRun() || done();
  by('edit').disabled = animationRunning;
  by('retry').disabled = animationRunning;
  by('next').hidden = !done();
  by('next').disabled = animationRunning;

  if (!isRun()) {
    by('play-title').textContent = '录制回声';
    by('step-detail').textContent = '第 ' + (round().cursor+1) + ' 拍 · ' + cue + ' · 选择符文状态';
    if (ready) feedback('回声录好了。','可以点铃声修改，或倒带到第一拍。','');
    else feedback('先给四拍录动作。','每拍都要决定按住还是松开。','');
  } else if (!finished()) {
    by('play-title').textContent = '回放过桥';
    by('step-detail').textContent = animationRunning
      ? '第 ' + count + ' 拍 · 正在过桥'
      : '第 ' + (count+1) + ' 拍 · ' + cue + ' · 选择你的动作';
    if (crossing() !== null) feedback('过桥动作已执行。','走完剩下的铃声，核对整段口令。','');
    else feedback('回声按录制的动作重演。','你来决定哪一拍过桥。','');
  } else {
    by('play-title').textContent = '回放结束';
    by('step-detail').textContent = '';
    const problem = issue();
    if (problem) {
      feedback(problem[0]+'。',problem[1],'wrong');
    } else if (round().mode==='review') {
      const independent = !round().hinted && !round().failed;
      feedback(independent?'独立过桥成功！':'这次过桥成功了！',
        independent?'已从回练移除。':'这道口令稍后还会再练。','correct');
      by('next').textContent = data.due.some(id=>!data.seen.includes(id)) ? '下一道回练 →' : '回主练 →';
    } else {
      const complete = data.done.length === missions.length;
      feedback(complete?'24 道主练全部通过！':'配合成功，顺利过桥！',form().keyword,'correct');
      by('next').textContent = complete ? data.due.length ? '去回练 →' : '再走一轮 →' : '下一关 →';
    }
  }
}

function renderBoard() {
  timeline();
  paint();
  steps();
}

function render() {
  panels();
  brief();
  renderBoard();
}

function record(held) {
  if (isRun()) return;
  const i = round().cursor;
  round().tones[i] = held;
  round().shown = i;
  if (!round().tones.includes(null)) {
    by('rewind').removeAttribute('disabled');
    by('rewind').focus({preventScroll:true,focusVisible:false});
  } else {
    const missing = round().tones.findIndex((value,index)=>value===null && index>i);
    round().cursor = missing===-1 ? round().tones.indexOf(null) : missing;
  }
  store();
  renderBoard();
}

function replay() {
  if (round().tones.includes(null)) return;
  stopMotion();
  round().phase = 'run';
  round().actions = [];
  store();
  renderBoard();
  by('wait').focus({preventScroll:true,focusVisible:false});
}

function finish() {
  if (issue()) {
    round().failed = true;
    addDue(round().id);
  } else if (round().mode === 'main') {
    if (!data.done.includes(round().id)) data.done.push(round().id);
  } else {
    if (!data.seen.includes(round().id)) data.seen.push(round().id);
    if (!round().hinted && !round().failed) data.due = data.due.filter(id=>id!==round().id);
  }
  panels();
  by('hint').disabled = done();
}

function move(action) {
  if (!isRun() || finished() || animationRunning || (action==='cross' && crossing()!==null)) return;
  round().actions.push(action);
  if (finished()) finish();
  store();
  if (action==='cross' && !reduced.matches) {
    animationRunning = true;
    animationLock = setTimeout(()=>{
      animationRunning = false;
      renderBoard();
      if (done()) by('next').focus({preventScroll:true,focusVisible:false});
      else if (!finished()) by('wait').focus({preventScroll:true,focusVisible:false});
    },550);
  }
  renderBoard();
  if (done() && !animationRunning) by('next').focus({preventScroll:true,focusVisible:false});
}

function goReview() {
  if (!data.due.length) return;
  data.seen = [];
  start(data.due[0],'review');
}

function next() {
  if (!done()) return;
  if (round().mode==='review') {
    const pending = data.due.find(id=>!data.seen.includes(id));
    if (pending!==undefined) start(pending,'review');
    else start(missions.find(item=>!data.done.includes(item.id))?.id ?? round().id);
    return;
  }
  const id = round().id;
  const ordered = [...missions.slice(id+1),...missions.slice(0,id+1)];
  const item = ordered.find(entry=>!data.done.includes(entry.id));
  if (item) start(item.id);
  else if (data.due.length) goReview();
  else start((id+1)%missions.length);
}

by('hold').addEventListener('click',()=>record(true));
by('release').addEventListener('click',()=>record(false));
by('rewind').addEventListener('click',replay);
by('retry').addEventListener('click',replay);
by('wait').addEventListener('click',()=>move('wait'));
by('cross').addEventListener('click',()=>move('cross'));
by('edit').addEventListener('click',()=>{
  if (!isRun() || animationRunning) return;
  round().phase='record';
  round().actions=[];
  round().cursor=0;
  round().shown=0;
  store();
  renderBoard();
  by('hold').focus({preventScroll:true,focusVisible:false});
});
by('next').addEventListener('click',next);
by('review').addEventListener('click',()=>{
  if (round().mode==='main') goReview();
  else start(missions.find(item=>!data.done.includes(item.id))?.id ?? round().id);
});
by('hint').addEventListener('click',()=>{
  if (done()) return;
  hint = !hint;
  if (hint) {
    round().hinted = true;
    addDue(round().id);
    store();
    panels();
  }
  brief();
});
by('read').addEventListener('click',()=>say(.91));
by('slow').addEventListener('click',()=>say(.68));
window.addEventListener('pagehide',stopVoice);
render();
