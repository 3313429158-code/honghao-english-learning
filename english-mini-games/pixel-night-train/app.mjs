import {
  WIDTH, HEIGHT, SIZE, STATIONS, MISSIONS, coordsOf, move, adjacent, routeFor,
  missionFor, commandText, judgeRoute, freshGame, recordArrival, nextMission, validGame,
} from './route.mjs?v=polish-1';

const $ = selector => document.querySelector(selector);
const storageKey = 'miaosang-pixel-night-train-v1';
let state = loadGame();
let inMotion = false;
let showTranslation = false;
let wrongCell = null;
let wrongStep = null;
let runToken = 0;
let audioContext;
let soundBlocked = false;
let storageBlocked = false;
const grid = $('#grid');
const cells = createGrid();
const train = document.createElement('img');
train.className = 'train parked';
train.src = './assets/train.webp';
train.alt = '';
train.draggable = false;
grid.append(train);

function loadGame() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (validGame(saved)) {
      const appended=MISSIONS.map((_,id)=>id).slice(9).filter(id=>!saved.mastered.includes(id)&&!saved.queue.some(item=>item.id===id));
      if(appended.length){
        if(saved.phase==='finished'){saved.phase='draw';saved.path=[];saved.assisted=false;saved.wrong=false}
        saved.queue.push(...appended.map(id=>({id,attempt:0})));
      }
      return saved;
    }
  } catch {}
  return freshGame();
}

function save() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    storageBlocked = true;
  }
}

function activeMission() {
  const item = state.queue[0];
  return item ? missionFor(item.id, item.attempt) : missionFor(MISSIONS.length - 1);
}

function preparePath() {
  if (!state.path.length) state.path = [activeMission().start];
}

function createGrid() {
  return Array.from({length: SIZE}, (_, index) => {
    const cell = document.createElement('button');
    cell.className = 'cell';
    cell.type = 'button';
    cell.dataset.cell = index;
    cell.onclick = () => extend(index);
    grid.append(cell);
    return cell;
  });
}

function setStatus(text, type = '') {
  const status = $('#status');
  status.textContent = text;
  status.className = `status ${type}`;
}

function render() {
  document.body.dataset.station=String(Math.floor((state.queue[0]?.id??MISSIONS.length-1)/3));
  $('#compassRose').hidden=!activeMission().compass;
  renderStations();
  renderTicket();
  renderMap();
  renderControls();
}

function renderStations() {
  const route = $('#stationList');
  route.replaceChildren();
  STATIONS.forEach((station, index) => {
    const row = document.createElement('li');
    const lit = [0, 1, 2].every(offset => state.mastered.includes(index * 3 + offset));
    const active = state.queue.length && Math.floor(state.queue[0].id / 3) === index;
    row.classList.toggle('lit', lit);
    row.classList.toggle('active', Boolean(active));
    if (active) row.setAttribute('aria-current', 'step');
    row.style.setProperty('--stop-color', station.color);
    const lamp = document.createElement('i');
    lamp.className = 'stop-lamp';
    lamp.setAttribute('aria-label', lit ? '已点亮' : '未点亮');
    const label = document.createElement('div');
    const name = document.createElement('b');
    name.textContent = station.name;
    const goal = document.createElement('small');
    goal.textContent = lit ? '已点亮' : station.label;
    label.append(name, goal);
    row.append(lamp, label);
    route.append(row);
  });
  $('#mastery').textContent = `独立完成 ${state.mastered.length} / ${MISSIONS.length}`;
}

function renderTicket() {
  const list = $('#commands');
  list.replaceChildren();
  const entry = state.queue[0];
  const done = state.phase === 'finished';
  $('#stationTag').textContent = done ? '全线到站' : STATIONS[Math.floor(entry.id / 3)].name;
  $('#missionCount').textContent = done ? STATIONS.length+' 座车站'
    : entry.attempt ? `第 ${entry.id + 1} 封 · 回练` : `第 ${entry.id + 1} / ${MISSIONS.length} 封`;
  if (done) {
    const item = document.createElement('li');
    item.textContent = 'All stations are lit!';
    list.append(item);
  } else {
    activeMission().commands.forEach((command, index) => {
      const {en, zh} = commandText(command, index, activeMission().compass);
      const item = document.createElement('li');
      const english = document.createElement('span');
      english.lang = 'en';
      english.textContent = en;
      item.append(english);
      item.classList.toggle('flagged', wrongStep === index + 1);
      if (showTranslation) {
        const translation = document.createElement('span');
        translation.className = 'translation';
        translation.textContent = zh;
        item.append(translation);
      }
      list.append(item);
    });
  }
  const translate = $('#translate');
  translate.textContent = showTranslation ? '收起中文' : '看中文';
  translate.setAttribute('aria-expanded', String(showTranslation));
  translate.disabled = state.phase !== 'draw' && !showTranslation;
  $('#listen').disabled = done;
}

function addRail(cell, from, to) {
  const [x, y] = coordsOf(from);
  const [nx, ny] = coordsOf(to);
  const rail = document.createElement('i');
  if (x !== nx) rail.className = `rail h ${nx > x ? 'right' : 'left'}`;
  else rail.className = `rail v ${ny > y ? 'down' : 'up'}`;
  rail.setAttribute('aria-hidden', 'true');
  cell.append(rail);
}

function positionTrain(index, face = 1, parked = true) {
  const [x, y] = coordsOf(index);
  train.classList.toggle('parked', parked);
  train.style.setProperty('--x', `${(x + .5) / WIDTH * 100}%`);
  train.style.setProperty('--y', `${(y + .5) / HEIGHT * 100}%`);
  train.style.setProperty('--face', face);
}

function renderMap() {
  const mission = activeMission();
  const complete = state.phase === 'finished';
  const path = complete ? routeFor(mission.start, mission.commands) : state.path;
  const anchor = path.at(-1);
  const routePieces = new Map(path.map((cell, index) => [cell, index]));
  cells.forEach((cell, index) => {
    const step = routePieces.get(index);
    const isWater = mission.water.includes(index);
    const isTree = mission.trees.includes(index);
    const [x, y] = coordsOf(index);
    const description = [];
    cell.className = 'cell';
    cell.classList.toggle('water', isWater);
    cell.classList.toggle('tree', isTree);
    cell.classList.toggle('blocked', isWater || isTree);
    cell.classList.toggle('is-start', index === mission.start);
    cell.classList.toggle('is-tip', state.phase === 'draw' && index === anchor);
    cell.classList.toggle('is-destination', state.phase !== 'draw' && index === anchor);
    cell.classList.toggle('is-wrong', index === wrongCell);
    cell.replaceChildren();
    if (index === mission.start) description.push('起点');
    if (isWater) description.push('水面');
    if (isTree) description.push('林地');
    if (step > 0) description.push(`轨道第 ${step} 格`);
    cell.setAttribute('aria-label', `第 ${y + 1} 行第 ${x + 1} 列${description.length ? '，' + description.join('，') : ''}`);
    cell.setAttribute('aria-disabled', String(state.phase !== 'draw' || inMotion || isWater || isTree));
    cell.tabIndex = index === anchor && state.phase === 'draw' ? 0 : -1;
    if (step === undefined) return;
    if (step > 0) addRail(cell, index, path[step - 1]);
    if (step < path.length - 1) addRail(cell, index, path[step + 1]);
    const joint = document.createElement('i');
    joint.className = 'rail-joint';
    joint.setAttribute('aria-hidden', 'true');
    cell.append(joint);
  });
  $('#mapCount').textContent = `已铺 ${Math.max(0, path.length - 1)} 格`;
  if (!inMotion) {
    const parkedFace = path.reduce((face, tile, index) => {
      if (!index) return face;
      const horizontal = tile % WIDTH - path[index - 1] % WIDTH;
      return Math.sign(horizontal) || face;
    }, 1);
    positionTrain(state.phase === 'draw' ? mission.start : anchor, state.phase === 'draw' ? 1 : parkedFace);
  }
}

function renderControls() {
  const editable = state.phase === 'draw' && !inMotion;
  $('#undo').disabled = !editable || state.path.length <= 1;
  $('#clear').disabled = !editable || state.path.length <= 1;
  const run = $('#run');
  run.disabled = inMotion;
  if (inMotion) run.textContent = '列车试跑中…';
  else if (state.phase === 'finished') run.textContent = '再开一轮';
  else if (state.phase === 'arrived') run.textContent = state.queue.length > 1 ? '下一张调度单' : '查看点亮结果';
  else run.textContent = '试跑列车';
  $('#sound').textContent = state.sound ? '音效开' : '音效关';
  $('#sound').setAttribute('aria-pressed', String(state.sound));
}

function clearError() {
  const hadError = wrongStep !== null;
  wrongStep = null;
  wrongCell = null;
  if (hadError) renderTicket();
}

function extend(cell) {
  if (state.phase !== 'draw' || inMotion) return;
  const previous = state.path.at(-2);
  if (cell === previous) {
    undo();
    return;
  }
  if (cell === state.path.at(-1)) return;
  if (!adjacent(state.path.at(-1), cell)) {
    setStatus('从轨道末端接着铺，点上下左右相邻的一格。', 'warn');
    return;
  }
  const mission = activeMission();
  if (mission.water.includes(cell) || mission.trees.includes(cell)) {
    setStatus('这格是林地或水面。试试另一格。', 'warn');
    return;
  }
  if (state.path.includes(cell)) {
    setStatus('这里已经铺过。需要改方向时，可以撤回。', 'warn');
    return;
  }
  const limit = mission.commands.reduce((sum, [, distance]) => sum + distance, 0);
  if (state.path.length > limit) {
    setStatus('格数已够，可以试跑，或撤回调整。');
    return;
  }
  state.path.push(cell);
  clearError();
  save();
  renderMap();
  renderControls();
  if (state.path.length === limit + 1) setStatus('格数已够。试跑前，可以再核对一次方向和顺序。');
  else setStatus('接着从轨道末端铺下一格。');
  tone([350], .08);
}

function undo(clear = false) {
  if (state.phase !== 'draw' || state.path.length <= 1 || inMotion) return;
  if (clear) state.path.splice(1);
  else state.path.pop();
  clearError();
  save();
  renderMap();
  renderControls();
  setStatus(clear ? '轨道已清空，从起点重新铺。' : '已撤回一格。');
}

function tone(notes, length = .15) {
  if (!state.sound || soundBlocked) return;
  try {
    audioContext ??= new (window.AudioContext || window.webkitAudioContext)();
    audioContext.resume().catch(() => { soundBlocked = true; });
    notes.forEach((frequency, index) => {
      const start = audioContext.currentTime + index * .11;
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = 'triangle';
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(.055, start);
      gain.gain.exponentialRampToValueAtTime(.001, start + length);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(start);
      oscillator.stop(start + length);
    });
  } catch {
    soundBlocked = true;
  }
}

function speak() {
  const synthesis = window.speechSynthesis;
  const voices = synthesis?.getVoices() ?? [];
  const voice = voices.find(candidate => /^en-US/i.test(candidate.lang))
    ?? voices.find(candidate => /^en/i.test(candidate.lang));
  if (!voice) {
    setStatus('这台设备暂未提供英语语音，可以继续读调度单。');
    return;
  }
  synthesis.cancel();
  const lines = activeMission().commands.map((command, index) => commandText(command, index, activeMission().compass).en);
  const utterance = new SpeechSynthesisUtterance(lines.join(' '));
  utterance.lang = voice.lang;
  utterance.voice = voice;
  utterance.rate = .77;
  utterance.onerror = event => {
    if (!['canceled', 'interrupted'].includes(event.error)) setStatus('朗读暂未播放成功，可以继续读调度单。');
  };
  synthesis.speak(utterance);
}

const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

async function animateRun(path, token) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) {
    positionTrain(path.at(-1));
    return;
  }
  let face = 1;
  for (let index = 1; index < path.length; index++) {
    if (token !== runToken) return;
    const [beforeX] = coordsOf(path[index - 1]);
    const [nextX] = coordsOf(path[index]);
    if (beforeX !== nextX) face = nextX > beforeX ? 1 : -1;
    positionTrain(path[index], face, false);
    await delay(320);
  }
}

async function launch() {
  if (inMotion) return;
  if (state.phase === 'finished') {
    $('#restartDialog').showModal();
    return;
  }
  if (state.phase === 'arrived') {
    resetBoardForNext();
    return;
  }
  const result = judgeRoute(state.path, activeMission());
  if (result.kind === 'length') {
    setStatus('还有轨道没铺完。数一数指令里的格数，再接着铺。', 'warn');
    return;
  }
  if (result.kind === 'wrong') {
    state.wrong = true;
    wrongCell = result.cell;
    wrongStep = result.step;
    save();
    render();
    setStatus(`第 ${result.step} 条指令有一处走偏了。从标记的轨道开始，检查方向和格数。`, 'warn');
    tone([300, 225]);
    return;
  }
  inMotion = true;
  const token = ++runToken;
  window.speechSynthesis?.cancel();
  const assisted = state.assisted || state.wrong;
  const previousCount = state.mastered.length;
  const wasAtStation = Math.floor(state.queue[0].id / 3);
  recordArrival(state);
  save();
  clearError();
  renderMap();
  renderControls();
  setStatus('列车沿你铺好的铁轨出发了。');
  await animateRun(state.path, token);
  if (token !== runToken) return;
  inMotion = false;
  render();
  tone([440, 554, 659]);
  const lit = [0, 1, 2].every(offset => state.mastered.includes(wasAtStation * 3 + offset));
  const reached = lit && state.mastered.length > previousCount;
  if (assisted) setStatus('顺利到站！这张指令稍后会换一张地图再练。', 'success');
  else if (reached) setStatus(`顺利到站！${STATIONS[wasAtStation].name}的信号灯亮了。`, 'success');
  else setStatus('独立完成，列车顺利到站！', 'success');
}

function statusForState() {
  if (state.phase === 'finished') return ['五座车站都点亮了！', 'success'];
  if (state.phase === 'arrived') {
    return [state.assisted || state.wrong ? '列车已到站，这张指令稍后会再练。' : '列车已到站。', 'success'];
  }
  if (storageBlocked) return ['浏览器未允许保存，本次仍可继续玩。'];
  return [state.path.length > 1 ? '从轨道末端继续铺，或试跑列车。' : '从亮着的起点出发，点相邻的格子铺轨。'];
}

function resetBoardForNext() {
  nextMission(state);
  showTranslation = false;
  clearError();
  preparePath();
  save();
  render();
  setStatus(...statusForState());
  if (matchMedia('(max-width: 730px)').matches) $('.dispatch-ticket').scrollIntoView({block: 'nearest'});
}

let trackPointer=null,suppressTap=false;
grid.addEventListener('pointerdown',event=>{
 if(event.button!==0||!event.target.closest('.is-tip')||state.phase!=='draw'||inMotion)return;
 trackPointer={id:event.pointerId,cell:Number(event.target.closest('[data-cell]').dataset.cell),moved:false};
});
grid.addEventListener('pointermove',event=>{
 if(trackPointer?.id!==event.pointerId)return;
 const cell=document.elementFromPoint(event.clientX,event.clientY)?.closest('[data-cell]');
 if(!cell||!grid.contains(cell))return;
 const index=Number(cell.dataset.cell);
 if(index===trackPointer.cell)return;
 if(!trackPointer.moved){
   trackPointer.moved=true;
   if(trackPointer.cell!==state.path.at(-1))extend(trackPointer.cell);
 }
 trackPointer.cell=index;
 if(index!==state.path.at(-2))extend(index);
});
window.addEventListener('pointerup',event=>{
 if(trackPointer?.id!==event.pointerId)return;
 if(trackPointer.moved){suppressTap=true;setTimeout(()=>{suppressTap=false},0)}
 trackPointer=null;
});
window.addEventListener('pointercancel',()=>{trackPointer=null});
grid.addEventListener('click',event=>{if(suppressTap){event.stopImmediatePropagation();suppressTap=false}},true);

$('#run').onclick = launch;
$('#undo').onclick = () => undo();
$('#clear').onclick = () => undo(true);
$('#translate').onclick = () => {
  showTranslation = !showTranslation;
  if (showTranslation && !state.assisted) {
    state.assisted = true;
    save();
    setStatus('这张调度单稍后会换一个起点再练。');
  }
  renderTicket();
};
$('#listen').onclick = speak;
$('#sound').onclick = () => {
  state.sound = !state.sound;
  save();
  renderControls();
};
$('#help').onclick = () => $('#helpDialog').showModal();
$('#restart').onclick = () => $('#restartDialog').showModal();
$('#confirmRestart').onclick = () => {
  runToken++;
  inMotion = false;
  window.speechSynthesis?.cancel();
  state = {...freshGame(), sound: state.sound};
  showTranslation = false;
  clearError();
  preparePath();
  save();
  render();
  setStatus(...statusForState());
  $('#restartDialog').close();
};

document.addEventListener('keydown', event => {
  if (state.phase !== 'draw' || inMotion || document.querySelector('dialog[open]') || event.altKey || event.ctrlKey || event.metaKey) return;
  const directions = {ArrowRight: 'right', ArrowLeft: 'left', ArrowUp: 'up', ArrowDown: 'down'};
  const direction = directions[event.key];
  if (direction) {
    event.preventDefault();
    if (event.repeat) return;
    const cell = move(state.path.at(-1), direction);
    if (cell !== null) extend(cell);
    else setStatus('已经到地图边缘，试试另一个方向。', 'warn');
    if (grid.contains(document.activeElement)) cells[state.path.at(-1)].focus({preventScroll: true});
  } else if (event.key === 'Backspace') {
    event.preventDefault();
    undo();
  }
});

window.speechSynthesis?.getVoices();
preparePath();
save();
render();
setStatus(...statusForState());
