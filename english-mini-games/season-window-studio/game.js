"use strict";

const storageKey = 'season-window-studio-89-v1';
const $ = id => document.getElementById(id);
const total = seasons.length * questionCount;
const smallScreen = window.matchMedia('(max-width: 720px)');

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(storageKey));
    const at = data?.current;
    if (at && seasons[at.season] && Number.isInteger(at.index) && at.index >= 0 &&
        at.index < questionCount && data.main && data.variants && data.cleared) return data;
  } catch {
    // The game remains playable in tabs without persistent storage.
  }
  return { current: { season: 0, index: 0, review: false }, main: {}, variants: {}, cleared: {} };
}
let game = load();
let hintOpen = false;
let currentVoice;

function save() {
  try {
    localStorage.setItem(storageKey,JSON.stringify(game));
  } catch {
    // Keep the current session available.
  }
}

function idFor(season,index) {
  return season + '-' + index;
}

function currentId() {
  return idFor(game.current.season,game.current.index);
}

function question() {
  const { season,index,review } = game.current;
  return buildPuzzle(season,index,review ? 1 + (game.variants[currentId()]?.round ?? 0) : 0);
}

function newEntry(puzzle,round = 0) {
  return { choice: null, cell: puzzle.anchor === null ? 0 : null, turn: puzzle.start, flip: false,
    bad: false, hadMistake: false, usedTip: false, done: false, round };
}

function entry(puzzle) {
  const rows = game.current.review ? game.variants : game.main;
  return rows[currentId()] ??= newEntry(puzzle);
}

function pending() {
  return Object.keys(game.main).filter(id => {
    const record = game.main[id];
    return (record.hadMistake || record.usedTip) && !game.cleared[id];
  }).sort((a,b)=>a.localeCompare(b,'en',{numeric:true}));
}

function updateProgress() {
  $('completed').textContent = Object.values(game.main).filter(record=>record.done).length + ' / ' + total;
  $('pending').textContent = pending().length;
}

const navigation = seasons.map((season,i)=>{
  const item = document.createElement('button');
  item.className = 'season';
  item.type = 'button';
  const label = document.createElement('strong');
  label.textContent = season.name;
  const small = document.createElement('small');
  small.lang = 'en';
  small.textContent = season.focus;
  item.append(label,small);
  item.addEventListener('click',()=>openSeason(i));
  $('seasons').append(item);
  return item;
});

function canvas(size) {
  const surface = document.createElement('canvas');
  surface.width = surface.height = size;
  surface.setAttribute('aria-hidden','true');
  return surface;
}

function buildTray(puzzle) {
  const options = puzzle.ordered.map((piece,index)=>{
    const option = document.createElement('button');
    option.className = 'piece';
    option.type = 'button';
    option.lang = 'en';
    const art = canvas(114);
    paintGlass(art,piece,puzzle.start,false,puzzle.flip);
    option.append(art,glassName(piece));
    option.addEventListener('click',()=>choosePiece(index));
    return option;
  });
  $('tray').replaceChildren(...options);
}

function buildBoard(puzzle) {
  const board = $('board');
  board.dataset.mode = puzzle.anchor === null ? 'single' : puzzle.flip ? 'mirror' : 'grid';
  const cells = Array.from({length: puzzle.anchor === null ? 1 : 9},(_,index)=>{
    const slot = document.createElement('button');
    slot.className = 'cell';
    slot.type = 'button';
    const label = puzzle.anchor === null ? '花窗中央' : '第' + (Math.floor(index / 3) + 1) + '排第' + (index % 3 + 1) + '格';
    if (index === puzzle.anchor) {
      slot.disabled = true;
      slot.classList.add('anchor');
      if (puzzle.flip) {
        const picture = canvas(134);
        paintGlass(picture,puzzle.ordered[puzzle.correct],puzzle.start,false,true);
        slot.append(picture);
        slot.setAttribute('aria-label',label + '，带圆点的样片');
      } else {
        slot.classList.add('star');
        slot.textContent = '★';
        slot.setAttribute('aria-label',label + '，金星');
      }
    } else if (puzzle.flip && index % 3 === 1) {
      slot.disabled = true;
      slot.classList.add('axis');
      slot.setAttribute('aria-label',label + '，金线');
    } else {
      const picture = canvas(134);
      slot.append(picture);
      slot.setAttribute('aria-label',label);
      slot.addEventListener('click',()=>chooseCell(index));
    }
    return slot;
  });
  board.replaceChildren(...cells);
}

function visualDirection(record) {
  return record.flip ? (4 - record.turn) % 4 : record.turn;
}

function showWork(puzzle,record) {
  const piece = puzzle.ordered[record.choice];
  for (const [index,button] of [...$('tray').children].entries()) {
    button.setAttribute('aria-pressed',String(record.choice === index));
    button.disabled = record.done;
  }
  for (const [index,cell] of [...$('board').children].entries()) {
    if (cell.classList.contains('anchor') || cell.classList.contains('axis')) continue;
    cell.disabled = record.done;
    cell.setAttribute('aria-pressed',String(record.cell === index));
    paintGlass(cell.firstChild,record.cell === index ? piece : null,record.turn,record.flip,puzzle.flip);
  }
  $('preview').hidden = !piece;
  if (piece) paintGlass($('preview'),piece,record.turn,record.flip,puzzle.flip);
  $('preview-label').textContent = piece
    ? '尖端朝' + directions[visualDirection(record)].chinese + (record.flip ? ' · 已翻面' : '')
    : '先选玻璃';
  $('reset-glass').hidden = game.current.season !== 4;
  $('reset-glass').disabled = !piece || record.done || (record.turn === puzzle.start && !record.flip && record.cell === null);
  $('left').disabled = !piece || record.done;
  $('right').disabled = !piece || record.done;
  $('flip').disabled = !piece || record.done;
  $('flip').hidden = !puzzle.flip;
  $('flip').setAttribute('aria-pressed',String(record.flip));
  $('fit').disabled = !piece || record.cell === null;
}

function message(text,tone = '') {
  $('feedback').textContent = text;
  $('feedback').dataset.tone = tone;
}

function ordinaryFeedback(puzzle,record) {
  if (record.bad) message(mismatches(puzzle,record).join(''),'wrong');
  else if (record.choice === null) message('从上面选一片玻璃。');
  else if (record.cell === null) message('转到合适的方向，再点要放进去的格子。');
  else message('检查颜色、方向和位置，准备镶嵌。');
}

function showInstalled(puzzle,record,animate = false) {
  const { season,index,review } = game.current;
  const label = review ? (pending().some(id=>id !== currentId()) ? '下一道回练' : '返回图纸')
    : index < questionCount - 1 ? '下一幅' : season < seasons.length - 1 ? '去下一季' : '查看花窗记录';
  $('next').firstChild.textContent = label + ' ';
  $('scene-next').textContent = label + ' →';
  $('scene').dataset.done = 'true';
  $('scene').classList.toggle('spark',animate);
  $('scene-status').textContent = '花窗已修好';
  $('installed-piece').hidden = false;
  paintGlass($('installed-piece'),puzzle.ordered[record.choice],record.turn,record.flip,puzzle.flip);
  $('fit').hidden = true;
  $('next').hidden = false;
  $('scene-next').hidden = false;
  const reviewNote = !review ? '' : record.hadMistake || record.usedTip ? '这幅图纸留在回练里。' : '独立答对，已移出回练。';
  message('选对了玻璃，方向和格子也都正确。' + reviewNote,'good');
}

function draw() {
  const puzzle = question();
  const record = entry(puzzle);
  const { season,index,review } = game.current;
  navigation.forEach((button,i)=>button.setAttribute('aria-current',String(i === season)));
  $('scene').dataset.season = season;
  $('scene').dataset.done = 'false';
  $('scene').classList.remove('spark');
  $('scene-status').textContent = '花窗待修';
  $('installed-piece').hidden = true;
  const backdrop = 'assets/' + puzzle.season.asset + '.webp';
  if ($('backdrop').getAttribute('src') !== backdrop) $('backdrop').src = backdrop;
  $('backdrop').alt = puzzle.season.alt;
  $('season-name').textContent = puzzle.season.english;
  $('season-cn').textContent = puzzle.season.name;
  $('paper-title').textContent = review ? '换一幅花窗再练' : '英文图纸';
  $('question-count').textContent = review ? '错题回练' : (index + 1) + ' / ' + questionCount + ' 幅';
  $('phrase').textContent = puzzle.instruction;
  $('tip-text').textContent = puzzle.tip;
  $('tip-text').hidden = !hintOpen;
  $('tip').textContent = hintOpen ? '收起提示' : '词句提示';
  $('tip').setAttribute('aria-expanded',String(hintOpen));
  $('speech-note').hidden = true;
  $('scene-next').hidden = true;
  $('next').hidden = true;
  $('fit').hidden = false;
  buildTray(puzzle);
  buildBoard(puzzle);
  showWork(puzzle,record);
  if (record.done) showInstalled(puzzle,record);
  else ordinaryFeedback(puzzle,record);
  updateProgress();
  save();
}

function edit(change) {
  const puzzle = question();
  const record = entry(puzzle);
  if (record.done) return;
  change(record,puzzle);
  record.bad = false;
  showWork(puzzle,record);
  ordinaryFeedback(puzzle,record);
  save();
}

function choosePiece(index) {
  edit((record,puzzle)=>{
    if (record.choice === index) return;
    record.choice = index;
    record.turn = puzzle.start;
    record.flip = false;
  });
}

function chooseCell(index) {
  edit(record=>{ record.cell = index; });
}

function turn(clockwise) {
  edit(record=>{
    if (record.choice === null) return;
    const steps = clockwise !== record.flip ? 1 : 3;
    record.turn = (record.turn + steps) % 4;
  });
}

function fit() {
  const puzzle = question(), record = entry(puzzle);
  if (record.done || record.choice === null || record.cell === null) return;
  const problems = mismatches(puzzle,record);
  record.bad = problems.length > 0;
  if (record.bad) {
    record.hadMistake = true;
    message(problems.join(''),'wrong');
  } else {
    record.done = true;
    if (game.current.review && !record.hadMistake && !record.usedTip) game.cleared[currentId()] = true;
    showInstalled(puzzle,record,true);
    if (smallScreen.matches) {
      $('scene').scrollIntoView({block:'start'});
      $('scene-next').focus({preventScroll:true});
    } else {
      $('next').focus({preventScroll:true});
    }
  }
  showWork(puzzle,record);
  updateProgress();
  save();
}

function navigate(season,index,review = false) {
  stopSpeech();
  hintOpen = false;
  game.current = { season,index,review };
  draw();
}

function openSeason(season) {
  const next = Array.from({length:questionCount},(_,index)=>index).find(index=>!game.main[idFor(season,index)]?.done);
  navigate(season,next ?? questionCount - 1);
}

function reviewAt(id) {
  const [season,index] = id.split('-').map(Number);
  const old = game.variants[id];
  if (old?.done && !game.cleared[id]) game.variants[id] = newEntry(buildPuzzle(season,index,old.round + 2),old.round + 1);
  navigate(season,index,true);
}

function startReview() {
  const first = pending()[0];
  if (!first) return message('现在没有需要回练的图纸。');
  if ($('album').open) $('album').close();
  reviewAt(first);
  $('paper-title').focus({preventScroll:!smallScreen.matches});
}

function next() {
  if (!entry(question()).done) return;
  const { season,index,review } = game.current;
  if (review) {
    const other = pending().find(id=>id !== currentId());
    if (other) reviewAt(other);
    else openSeason(season);
  } else if (index + 1 < questionCount) {
    navigate(season,index + 1);
  } else if (season + 1 < seasons.length) {
    openSeason(season + 1);
  } else {
    openAlbum();
    return;
  }
  $('paper-title').focus({preventScroll:!smallScreen.matches});
}

function openAlbum() {
  const finished = Object.values(game.main).filter(record=>record.done);
  const solo = finished.filter(record=>!record.hadMistake && !record.usedTip).length;
  const remaining = pending().length;
  $('summary').textContent = '已修好 ' + finished.length + ' 幅，独立完成 ' + solo + ' 幅，待回练 ' + remaining + ' 幅。';
  const rows = seasons.map((season,index)=>{
    const row = document.createElement('div');
    row.className = 'album-row';
    const count = Object.entries(game.main).filter(([id,record])=>id.startsWith(index + '-') && record.done).length;
    const label = document.createElement('strong');
    label.textContent = count + ' / ' + questionCount;
    row.append(season.name,label);
    return row;
  });
  $('season-summary').replaceChildren(...rows);
  $('album-review').disabled = !remaining;
  $('album').showModal();
}

function stopSpeech() {
  if (currentVoice) {
    currentVoice = undefined;
    window.speechSynthesis.cancel();
  }
}

function unavailable() {
  $('speech-note').textContent = '这台设备暂时无法朗读，可以继续看英文图纸。';
  $('speech-note').hidden = false;
}

function speak() {
  if (!window.SpeechSynthesisUtterance || !window.speechSynthesis) return unavailable();
  stopSpeech();
  $('speech-note').hidden = true;
  const line = new SpeechSynthesisUtterance(question().instruction);
  const voice = speechSynthesis.getVoices().find(v=>v.lang.toLowerCase() === 'en-gb');
  line.lang = 'en-GB';
  line.rate = .88;
  if (voice) line.voice = voice;
  currentVoice = line;
  line.onend = () => { if (currentVoice === line) currentVoice = undefined; };
  line.onerror = () => {
    if (currentVoice === line) {
      currentVoice = undefined;
      unavailable();
    }
  };
  speechSynthesis.speak(line);
}

$('left').addEventListener('click',()=>turn(false));
$('right').addEventListener('click',()=>turn(true));
$('flip').addEventListener('click',()=>edit(record=>{ record.flip = !record.flip; }));
$('reset-glass').addEventListener('click',()=>edit((record,puzzle)=>{
  record.turn = puzzle.start;
  record.flip = false;
  record.cell = null;
}));
$('fit').addEventListener('click',fit);
$('next').addEventListener('click',next);
$('scene-next').addEventListener('click',next);
$('review').addEventListener('click',startReview);
$('album-review').addEventListener('click',startReview);
$('album-button').addEventListener('click',openAlbum);
$('speak').addEventListener('click',speak);
$('tip').addEventListener('click',()=>{
  const record = entry(question());
  hintOpen = !hintOpen;
  if (hintOpen && !record.done) record.usedTip = true;
  $('tip-text').hidden = !hintOpen;
  $('tip').textContent = hintOpen ? '收起提示' : '词句提示';
  $('tip').setAttribute('aria-expanded',String(hintOpen));
  updateProgress();
  save();
});
window.addEventListener('storage',event=>{
  if (event.key !== storageKey) return;
  stopSpeech();
  hintOpen = false;
  game = load();
  draw();
});
draw();
