'use strict';

const $ = id => document.getElementById(id);
const storageKey = 'glass-light-studio:v1';
const sets = [...document.querySelectorAll('[data-set]')];
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const board = $('board');
const canvas = $('beam');
const dialog = $('levels');
const context = canvas.getContext('2d');
const pattern = [0, 2, 5, 3, 1, 4, 1, 0, 2, 5, 2, 4, 3, 1, 0, 1, 5, 2, 0, 4, 3, 0, 4, 5, 2];
const fresh = () => ({index: 0, won: [], mirrors: {}, complete: false});
let state = {set: 0, books: [fresh(), fresh()]};
let level;
let book;
let cells;
let projection;
let animation;
let lit = 1;

function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch {}
}

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if ([0, 1].includes(saved?.set) && saved.books?.length === sets.length) {
    state = {
      set: saved.set,
      books: saved.books.map(entry => {
        if (!entry || !Number.isInteger(entry.index) || !Glass.lesson[entry.index]) return fresh();
        const won = Array.isArray(entry.won) ? [...new Set(entry.won.filter(i => Number.isInteger(i) && Glass.lesson[i]))] : [];
        const mirrors = Object.fromEntries(Object.entries(entry.mirrors ?? {}).filter(([index, side]) => (
          /^(0|[1-9]\d*)$/.test(index) && Number(index) < Glass.size ** 2 && (side === '/' || side === '\\')
        )));
        return {index: entry.index, won, mirrors, complete: entry.complete === true && won.includes(entry.index)};
      })
    };
  }
} catch {}

function cellLabel(index) {
  return `第 ${Math.floor(index / Glass.size) + 1} 行第 ${index % Glass.size + 1} 列`;
}

function portLabel([r, c]) {
  if (r === -1) return `上方第 ${c + 1} 列`;
  if (r === Glass.size) return `下方第 ${c + 1} 列`;
  if (c === -1) return `左侧第 ${r + 1} 行`;
  return `右侧第 ${r + 1} 行`;
}

function placePort(element, [r, c]) {
  element.style.top = `${r === -1 ? -3.5 : r === Glass.size ? 103.5 : (r + .5) * 20}%`;
  element.style.left = `${c === -1 ? -3.5 : c === Glass.size ? 103.5 : (c + .5) * 20}%`;
}

function orderedList(element, strings) {
  element.replaceChildren(...strings.map(string => {
    const li = document.createElement('li');
    li.textContent = string;
    return li;
  }));
}

function hideFeedback() {
  $('feedback').hidden = true;
}

function report(text, tone) {
  const feedback = $('feedback');
  feedback.dataset.tone = tone;
  feedback.textContent = text;
  feedback.hidden = false;
}

function draw() {
  if (!context) return;
  const area = canvas.getBoundingClientRect();
  if (!area.width) return;
  const grid = board.getBoundingClientRect();
  const ratio = Math.min(devicePixelRatio || 1, 2);
  const width = Math.round(area.width * ratio);
  const height = Math.round(area.height * ratio);
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  context.clearRect(0, 0, area.width, area.height);
  if (!projection) return;
  const relative = (r, c) => [
    grid.left - area.left + grid.width * (c < 0 ? -.035 : c >= Glass.size ? 1.035 : (c + .5) / Glass.size),
    grid.top - area.top + grid.height * (r < 0 ? -.035 : r >= Glass.size ? 1.035 : (r + .5) / Glass.size)
  ];
  const path = projection.points.map(([r, c]) => relative(r, c));
  const length = lit * (path.length - 1);
  context.beginPath();
  context.moveTo(...path[0]);
  for (let index = 1; index < path.length; index++) {
    const t = Math.min(1, length - index + 1);
    if (t <= 0) break;
    const [x, y] = path[index - 1];
    const [nextX, nextY] = path[index];
    context.lineTo(x + t * (nextX - x), y + t * (nextY - y));
  }
  context.lineJoin = 'round';
  context.lineCap = 'round';
  context.strokeStyle = 'rgba(255, 156, 31, .32)';
  context.lineWidth = 13;
  context.shadowColor = '#ffcc75';
  context.shadowBlur = 17;
  context.stroke();
  context.shadowBlur = 0;
  context.strokeStyle = '#ffcc73';
  context.lineWidth = 6;
  context.stroke();
  context.strokeStyle = '#fff9df';
  context.lineWidth = 2.5;
  context.stroke();
}

function setBeam(result, animate = false) {
  cancelAnimationFrame(animation);
  projection = result;
  lit = !animate || reducedMotion.matches ? 1 : 0;
  draw();
  if (lit === 1) return;
  const start = performance.now();
  function frame(now) {
    lit = Math.min(1, (now - start) / 490);
    draw();
    if (lit < 1) animation = requestAnimationFrame(frame);
  }
  animation = requestAnimationFrame(frame);
}

function displayMirrors() {
  const count = Object.keys(book.mirrors).length;
  $('mirror-count').textContent = `${count} / ${level.clues.length}`;
  $('clear').disabled = count === 0 || book.complete;
  $('shoot').hidden = book.complete;
  $('next-row').hidden = !book.complete;
  board.dataset.lit = String(book.complete);
  $('exit').classList.toggle('glowing', book.complete);
  cells.forEach((cell, index) => {
    if (cell.tagName !== 'BUTTON') return;
    const side = book.mirrors[index];
    cell.classList.toggle('has-mirror', !!side);
    cell.classList.toggle('falling', side === '\\');
    cell.setAttribute('aria-label', `${cellLabel(index)}${side ? `，镜片 ${side === '/' ? '右上斜' : '右下斜'}` : '，空格'}`);
    cell.setAttribute('aria-pressed', String(!!side));
    cell.disabled = book.complete;
  });
}

function placeMirror(index) {
  if (book.complete) return;
  const existing = book.mirrors[index];
  if (!existing && Object.keys(book.mirrors).length >= level.clues.length) {
    report(`本关只有 ${level.clues.length} 面镜片。把原来的镜片点到空白，再换一格。`, 'adjust');
    return;
  }
  if (existing === '\\') delete book.mirrors[index];
  else book.mirrors[index] = existing ? '\\' : '/';
  hideFeedback();
  if (projection) setBeam(Glass.trace(level, book.mirrors));
  displayMirrors();
  save();
}

function makeCells() {
  const landmarks = new Map(level.landmarks.map(object => [object.index, object]));
  return pattern.map((color, index) => {
    const landmark = landmarks.get(index);
    const element = document.createElement(landmark ? 'div' : 'button');
    element.className = `pane glass-${(color + state.set * 2) % 6}`;
    if (landmark) {
      element.classList.add('landmark');
      element.title = `${landmark.word} · ${landmark.cn}`;
      const icon = document.createElement('span');
      icon.className = 'object-icon';
      icon.setAttribute('aria-hidden', 'true');
      icon.textContent = landmark.icon;
      const word = document.createElement('span');
      word.className = 'object-word';
      word.lang = 'en';
      word.textContent = landmark.word;
      element.append(icon, word);
    } else {
      element.type = 'button';
      element.dataset.cell = index;
      element.addEventListener('click', () => placeMirror(index));
      const face = document.createElement('span');
      face.className = 'mirror';
      face.setAttribute('aria-hidden', 'true');
      element.append(face);
    }
    return element;
  });
}

function completionMessage() {
  if (book.won.length === Glass.lesson.length) return '整套彩窗都点亮了！可以换一套新布局，也可以选关重练。';
  return '光照到了出口！镜片的位置和方向都对了。';
}

function showLevel() {
  speechSynthesisSafe()?.cancel();
  book = state.books[state.set];
  level = Glass.makeLevel(book.index, state.set);
  $('level-number').textContent = `第 ${book.index + 1} / ${Glass.lesson.length} 关`;
  $('level-title').textContent = Glass.headings[level.clues.length - 1];
  $('next').textContent = book.index === Glass.lesson.length - 1 ? '返回选关' : '下一关 ›';
  $('hint').open = false;
  const instructions = ['Put a mirror', 'Put another mirror', 'Put the last mirror'];
  orderedList($('clues'), level.clues.map((clue, i) => `${instructions[i]} ${clue.english}.`));
  orderedList($('translations'), level.clues.map(clue => clue.chinese));
  sets.forEach((tab, index) => tab.setAttribute('aria-pressed', String(index === state.set)));
  board.setAttribute('aria-label', `五行五列彩窗。入光口在${portLabel(level.entry)}，出光口在${portLabel(level.exit)}。`);
  const valid = Object.keys(book.mirrors).every(index => !level.landmarks.some(object => object.index === Number(index)));
  if (!valid || Object.keys(book.mirrors).length > level.clues.length) book.mirrors = {};
  if (book.complete && !Glass.trace(level, book.mirrors).reachesExit) book.complete = false;
  cells = makeCells();
  board.replaceChildren(...cells);
  placePort($('source'), level.entry);
  placePort($('exit'), level.exit);
  hideFeedback();
  if (book.complete) report(completionMessage(), 'success');
  setBeam(book.complete ? Glass.trace(level, book.mirrors) : null);
  displayMirrors();
  updateProgress();
  save();
}

function updateProgress() {
  $('progress').textContent = `${book.won.length}/${Glass.lesson.length} 已亮`;
}

function shoot() {
  const result = Glass.trace(level, book.mirrors);
  setBeam(result, true);
  const count = Object.keys(book.mirrors).length;
  const misplaced = level.clues.findIndex(clue => !book.mirrors[clue.index]);
  if (count < level.clues.length) {
    report(`还差 ${level.clues.length - count} 面镜片。按英文指令找一找空格。`, 'adjust');
  } else if (misplaced >= 0) {
    report(`再读第 ${misplaced + 1} 条指令，看看它说的是哪一格。`, 'adjust');
  } else if (!result.reachesExit || result.hit.length !== count || result.hit.some((cell, index) => cell !== level.clues[index].index)) {
    const firstMiss = level.clues.findIndex((clue, index) => result.hit[index] !== clue.index);
    const flip = firstMiss === -1 ? count : Math.max(1, firstMiss);
    report(`镜片都找对了。沿着光路看一看，翻转第 ${flip} 面镜片试试。`, 'adjust');
  } else {
    book.complete = true;
    if (!book.won.includes(book.index)) book.won.push(book.index);
    displayMirrors();
    updateProgress();
    report(completionMessage(), 'success');
    $('next').focus({preventScroll: true});
    save();
  }
}

function selectLevel(index) {
  if (book.index !== index) Object.assign(book, {index, mirrors: {}, complete: false});
  showLevel();
}

function openLevels() {
  $('level-buttons').replaceChildren(...Glass.headings.map((heading, group) => {
    const section = document.createElement('section');
    const title = document.createElement('h3');
    title.textContent = heading;
    const buttons = document.createElement('div');
    buttons.className = 'choose-grid';
    for (let index = group * 8; index < (group + 1) * 8; index++) {
      const button = document.createElement('button');
      button.type = 'button';
      button.dataset.level = index;
      const completed = book.won.includes(index);
      button.textContent = `${index + 1}${completed ? ' ✓' : ''}`;
      button.setAttribute('aria-label', `第 ${index + 1} 关${completed ? '，已点亮' : ''}`);
      if (index === book.index) button.setAttribute('aria-current', 'step');
      button.addEventListener('click', () => { dialog.close(); selectLevel(index); });
      buttons.append(button);
    }
    section.append(title, buttons);
    return section;
  }));
  dialog.showModal();
}

function speechSynthesisSafe() {
  return typeof SpeechSynthesisUtterance === 'function' ? window.speechSynthesis : null;
}

$('speak').addEventListener('click', () => {
  const synth = speechSynthesisSafe();
  if (!synth) {
    report('当前浏览器无法朗读，可以继续看文字指令。', 'adjust');
    return;
  }
  synth.cancel();
  const reading = new SpeechSynthesisUtterance($('clues').innerText.replace(/\n/g, ' '));
  reading.lang = 'en-US';
  reading.rate = .84;
  reading.onerror = event => {
    if (!['canceled', 'interrupted'].includes(event.error)) report('当前设备暂时无法朗读，可以继续看文字指令。', 'adjust');
  };
  synth.speak(reading);
});

$('clear').addEventListener('click', () => {
  book.mirrors = {};
  hideFeedback();
  setBeam(null);
  displayMirrors();
  save();
});
$('retry').addEventListener('click', () => {
  book.mirrors = {};
  book.complete = false;
  showLevel();
  cells.find(cell => cell.tagName === 'BUTTON')?.focus({preventScroll: true});
});
$('next').addEventListener('click', () => {
  if (book.index + 1 === Glass.lesson.length) openLevels();
  else {
    selectLevel(book.index + 1);
    cells.find(cell => cell.tagName === 'BUTTON')?.focus({preventScroll: true});
  }
});
$('shoot').addEventListener('click', shoot);
$('open-levels').addEventListener('click', openLevels);
sets.forEach(tab => tab.addEventListener('click', () => {
  const nextSet = Number(tab.dataset.set);
  if (state.set === nextSet) return;
  state.set = nextSet;
  showLevel();
}));
new ResizeObserver(draw).observe(board);
showLevel();
