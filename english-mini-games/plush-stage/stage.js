import {acts, cues, props, scenes, formatLine, oppositeCue, stageProps} from './scripts.js';

const el = id => document.getElementById(id);
const standButtons = [...document.querySelectorAll('.stand')];
const storageKey = 'plush-stage-v1';
const sides = {left: '左侧', right: '右侧'};
const otherSide = side => side === 'left' ? 'right' : 'left';
const blankDraft = (id, replay = false) => ({
  id, place: null, target: null, phase: 'arrange', startSide: null, word: null, replay
});
let progress = readProgress();
let draft = progress.draft;
let reviewItems = [];
let reviewIndex = 0;
let reviewing = false;
let arrangement = [];
let actorTimer = 0;
let audio = null;
let summaryCallback = null;
const chapterButtons = [];
const wordButtons = [];
const wings = [];

function readProgress() {
  const fresh = {passed: [], review: [], draft: blankDraft(0)};
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    if (!saved) return fresh;
    const identifiers = values => Array.isArray(values)
      ? [...new Set(values.filter(id => Number.isInteger(id) && Boolean(scenes[id])))] : [];
    fresh.passed = identifiers(saved.passed);
    fresh.review = identifiers(saved.review);
    const previous = saved.draft;
    if (!Number.isInteger(previous?.id) || !scenes[previous.id]) return fresh;
    const scene = scenes[previous.id];
    const current = blankDraft(previous.id, previous.replay === true);
    current.place = Object.hasOwn(sides, previous.place) ? previous.place : null;
    current.target = Number.isInteger(previous.target) && previous.target >= 0 && previous.target <= 3 ? previous.target : null;
    const hasPlacement = current.place && current.target !== null;
    if (previous.phase === 'turn' && scene.switchSide && hasPlacement && Object.hasOwn(sides, previous.startSide)) {
      current.phase = 'turn';
      current.startSide = previous.startSide;
      current.word = Object.hasOwn(cues, previous.word) ? previous.word : null;
    }
    if (previous.phase === 'done' && hasPlacement && fresh.passed.includes(previous.id)) {
      current.phase = 'done';
      current.word = scene.switchSide ? oppositeCue(scene.cue) : null;
    }
    fresh.draft = current;
  } catch { /* Use a new local session. */ }
  return fresh;
}

function persist() {
  try { localStorage.setItem(storageKey, JSON.stringify(progress)); } catch { /* Play can continue without device storage. */ }
  el('total').textContent = `${progress.passed.length} / ${scenes.length}`;
  el('reviewCount').textContent = progress.review.length;
  chapterButtons.forEach((button, index) => {
    const count = progress.passed.filter(id => scenes[id].act === index).length;
    button.lastElementChild.textContent = `${count} / ${acts[index].scenes.length} 已演完`;
  });
}

function buildNodes() {
  for (const [index, act] of acts.entries()) {
    const button = document.createElement('button');
    button.className = 'chapter';
    button.type = 'button';
    button.append(act.name, document.createElement('span'));
    button.dataset.act = index;
    button.addEventListener('click', () => openAct(index));
    el('chapters').append(button);
    chapterButtons.push(button);
  }
  for (const word of Object.keys(cues)) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'card';
    button.lang = 'en';
    button.dataset.word = word;
    button.textContent = word;
    button.addEventListener('click', () => {
      if (draft.phase !== 'turn') return;
      draft.word = word;
      commitChanges();
    });
    el('cards').append(button);
    wordButtons.push(button);
  }
  for (const side of Object.keys(sides)) {
    const node = document.createElement('div');
    node.className = 'wing';
    const label = document.createElement('span');
    label.className = 'distance';
    node.append(label);
    el('shelf').append(node);
    wings.push({node, label, side});
  }
}

function renderProps() {
  arrangement = stageProps(scenes[draft.id], reviewing);
  for (const {node, label, side} of wings) {
    const racks = arrangement.flatMap((spot, index) => {
      if (spot.side !== side) return [];
      const prop = props[spot.kind];
      const rack = document.createElement('button');
      rack.className = 'rack';
      rack.type = 'button';
      rack.dataset.slot = index;
      rack.dataset.count = spot.count;
      rack.setAttribute('aria-label', `${sides[side]}的 ${spot.count} ${prop.unit}${prop.zh}`);
      rack.addEventListener('click', () => {
        if (draft.phase !== 'arrange') return;
        draft.target = index;
        commitChanges();
      });
      for (let i = 0; i < spot.count; i += 1) {
        const figure = new Image();
        figure.src = `${spot.kind}.webp`;
        figure.alt = '';
        figure.draggable = false;
        rack.append(figure);
      }
      return [rack];
    });
    node.replaceChildren(label, ...racks);
  }
}

function feedback(text, kind = '') {
  el('feedback').textContent = text;
  el('feedback').dataset.kind = kind;
}

function renderLine() {
  const scene = scenes[draft.id];
  const word = draft.phase === 'turn' ? draft.word
    : draft.phase === 'done' && scene.switchSide ? oppositeCue(scene.cue) : scene.cue;
  const line = formatLine(scene, reviewing, word);
  const clue = document.createElement(word ? 'mark' : 'span');
  clue.textContent = line.display ?? '___';
  if (!word) {
    clue.className = 'blank';
    clue.setAttribute('aria-label', '待填的指示词');
  }
  el('line').replaceChildren(line.prefix, clue, line.suffix);
}

function paint() {
  const target = arrangement[draft.target];
  const onTurn = draft.phase === 'turn';
  const finished = draft.phase === 'done';
  const movedAcross = Boolean(onTurn && draft.place !== draft.startSide);
  const actor = el('actor');
  actor.dataset.side = draft.place ?? '';
  const actorPosition = draft.place === 'left' ? 1 : draft.place === 'right' ? 3 : 2;
  actor.dataset.facing = draft.target !== null && draft.target < actorPosition ? 'left' : 'right';
  for (const {node, label, side} of wings) {
    const near = side === draft.place;
    node.dataset.zone = near ? 'near' : 'far';
    label.hidden = !draft.place;
    label.textContent = near ? '手边' : '另一侧';
    for (const rack of node.querySelectorAll('.rack')) {
      rack.setAttribute('aria-pressed', String(Number(rack.dataset.slot) === draft.target));
      rack.disabled = onTurn || finished;
    }
  }
  standButtons.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.side === draft.place));
    button.disabled = finished;
  });
  const location = draft.place ? `小熊猫站在${sides[draft.place]}。` : '小熊猫在等你安排站位。';
  if (target) {
    const prop = props[target.kind];
    const distance = !draft.place ? '' : target.side === draft.place ? '，在它手边' : '，在舞台另一侧';
    el('stageStatus').textContent = `${location} 指着 ${target.count} ${prop.unit}${prop.zh}${distance}。`;
  } else {
    el('stageStatus').textContent = `${location} 还没选道具。`;
  }
  el('instruction').textContent = finished ? (scenes[draft.id].switchSide ? '换位后的台词' : '本场台词')
    : onTurn ? `刚才用的是 ${scenes[draft.id].cue}。让小熊猫换边，再补台词。` : '点一个站位，再点台词说的道具。';
  el('cards').hidden = !onTurn;
  wordButtons.forEach(button => {
    button.disabled = !movedAcross;
    button.setAttribute('aria-pressed', String(button.dataset.word === draft.word));
  });
  el('doneSeal').hidden = !finished;
  el('check').hidden = finished;
  el('check').textContent = onTurn ? '试演换位台词' : '试演这句';
  el('next').hidden = !finished;
  renderLine();
}

function stopAudio() {
  if (!audio) return;
  audio = null;
  window.speechSynthesis?.cancel();
}

function hideHint() {
  el('hintContent').hidden = true;
  el('hint').setAttribute('aria-expanded', 'false');
}

function readLine() {
  const status = el('audioStatus');
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
    status.textContent = '这个浏览器暂时无法朗读，可以直接看剧本。';
    return;
  }
  if (draft.phase === 'turn' && !draft.word) {
    status.textContent = '补一个词，再听完整台词。';
    return;
  }
  stopAudio();
  status.textContent = '';
  const utterance = new SpeechSynthesisUtterance(el('line').textContent);
  utterance.lang = 'en-US';
  utterance.rate = .82;
  utterance.onend = () => { if (audio === utterance) audio = null; };
  utterance.onerror = () => {
    if (audio !== utterance) return;
    status.textContent = '当前设备的英文朗读暂时不可用。';
    audio = null;
  };
  audio = utterance;
  try { speechSynthesis.speak(utterance); } catch { utterance.onerror(); }
}

function commitChanges() {
  stopAudio();
  el('audioStatus').textContent = '';
  paint();
  persist();
  if (draft.phase === 'turn') {
    feedback(draft.place === draft.startSide ? '请点另一边的站位。'
      : draft.word ? '可以试演换位台词了。' : '距离变了。用一张卡补好台词。');
  } else {
    feedback(draft.target !== null && draft.place ? '看看远近和件数，再试演。' : '站位和道具各选一个。');
  }
}

function move(side) {
  if (draft.phase === 'done' || draft.place === side) return;
  if (draft.phase === 'turn') draft.word = null;
  draft.place = side;
  clearTimeout(actorTimer);
  const actor = el('actor');
  actor.dataset.moving = 'true';
  actorTimer = setTimeout(() => { delete actor.dataset.moving; }, 360);
  commitChanges();
}

function addReview() {
  if (!progress.review.includes(draft.id)) progress.review.push(draft.id);
  if (reviewing) draft.usedHelp = true;
  persist();
}

function showHint() {
  if (!el('hintContent').hidden) {
    hideHint();
    return;
  }
  if (draft.phase !== 'done') addReview();
  const scene = scenes[draft.id];
  const word = draft.phase === 'turn' || (draft.phase === 'done' && scene.switchSide) ? oppositeCue(scene.cue) : scene.cue;
  el('hintContent').textContent = `${word} 指${cues[word].meaning}道具。台词里的道具是${props[scene.kind].zh}。`;
  el('hintContent').hidden = false;
  el('hint').setAttribute('aria-expanded', 'true');
}

function reject(text) {
  addReview();
  feedback(text, 'error');
}

function perform() {
  const scene = scenes[draft.id];
  if (draft.phase === 'done') return;
  if (draft.phase === 'turn') {
    if (draft.place === draft.startSide || !draft.word) {
      feedback(draft.place === draft.startSide ? '先点另一边的站位，让小熊猫走过去。' : '再选一张词卡补出台词。', 'error');
      return;
    }
    const word = oppositeCue(scene.cue);
    if (draft.word !== word) {
      const choice = cues[draft.word];
      const expected = cues[word];
      reject(choice.plural !== expected.plural ? `道具件数没变。再看看 ${draft.word} 用于一件还是多件。`
        : `${draft.word} 指${choice.meaning}道具，再看看换位后的距离。`);
      return;
    }
    finish(scene);
    return;
  }

  const spot = arrangement[draft.target];
  if (!draft.place || !spot) {
    feedback('先点一个站位，再选一格道具。', 'error');
    return;
  }
  if (spot.kind !== scene.kind) {
    reject(`你指向的是${props[spot.kind].zh}。再读一读台词，看看小熊猫说的是什么道具。`);
    return;
  }
  const clue = cues[scene.cue];
  if ((spot.count > 1) !== clue.plural) {
    reject(`道具种类对了，这格有 ${spot.count} 件。再看看 ${scene.cue} 指一件还是多件。`);
    return;
  }
  if ((draft.place === spot.side) !== clue.near) {
    reject(`道具选对了。${scene.cue} 指${clue.meaning}道具，试试换个站位。`);
    return;
  }
  if (scene.switchSide) {
    draft.phase = 'turn';
    draft.startSide = draft.place;
    hideHint();
    commitChanges();
    feedback(`第一遍演对了。让小熊猫换边，再说一次。`, 'success');
    return;
  }
  finish(scene);
}

function finish(scene) {
  draft.phase = 'done';
  if (!reviewing && !progress.passed.includes(scene.id)) progress.passed.push(scene.id);
  if (reviewing && !draft.usedHelp) progress.review = progress.review.filter(id => id !== scene.id);
  hideHint();
  paint();
  persist();
  const word = scene.switchSide ? oppositeCue(scene.cue) : scene.cue;
  feedback(scene.switchSide
    ? `两次都演对了！${scene.cue} 换成了 ${word}。`
    : `演对了！${word} 指${cues[word].meaning}道具。`, 'success');
  el('next').focus({preventScroll: true});
}

function loadScene(focus = true) {
  stopAudio();
  clearTimeout(actorTimer);
  delete el('actor').dataset.moving;
  el('audioStatus').textContent = '';
  hideHint();
  const scene = scenes[draft.id];
  el('actName').textContent = reviewing ? '换情境回练' : acts[scene.act].name;
  el('itemNumber').textContent = reviewing ? `${reviewIndex + 1} / ${reviewItems.length}` : `${scene.index + 1} / ${acts[scene.act].scenes.length}`;
  el('sceneTitle').textContent = reviewing ? '换一段台词' : scene.title;
  chapterButtons.forEach((button, index) => {
    if (!reviewing && scene.act === index) button.setAttribute('aria-current', 'step');
    else button.removeAttribute('aria-current');
  });
  renderProps();
  paint();
  const message = draft.phase === 'done' ? '这场已经演完。'
    : draft.phase === 'turn' ? '继续刚才的换位排演。' : '读剧本，选好站位和道具，再试演。';
  feedback(message, draft.phase === 'done' ? 'success' : '');
  persist();
  if (focus) el('sceneTitle').focus({preventScroll: false});
}

function enterScene(scene, replay = false) {
  reviewing = false;
  draft = progress.draft = blankDraft(scene.id, replay);
  loadScene();
}

function openAct(act) {
  const current = scenes[progress.draft.id];
  const group = scenes.filter(scene => scene.act === act);
  const pending = group.find(scene => !progress.passed.includes(scene.id));
  if (current.act === act && (progress.draft.phase !== 'done' || pending || (progress.draft.replay && current.index < 7))) {
    if (reviewing) {
      reviewing = false;
      draft = progress.draft;
      loadScene();
    }
    return;
  }
  enterScene(pending ?? group[0], !pending);
}

function startReview() {
  if (reviewing) return;
  if (!progress.review.length) {
    showSummary('暂无待回练的台词', '试演没对上，或用过提示的题会放在这里。');
    return;
  }
  reviewing = true;
  reviewItems = [...progress.review];
  reviewIndex = 0;
  draft = blankDraft(reviewItems[0]);
  loadScene();
}

function goNext() {
  if (draft.phase !== 'done') return;
  const current = scenes[draft.id];
  if (reviewing) {
    reviewIndex += 1;
    if (reviewIndex < reviewItems.length) {
      draft = blankDraft(reviewItems[reviewIndex]);
      loadScene();
    } else {
      reviewing = false;
      draft = progress.draft;
      loadScene();
      showSummary('这轮回练已结束', progress.review.length
        ? `还有 ${progress.review.length} 段台词待独立完成，随时可以再来排演。`
        : '待回练的台词都已独立完成。');
    }
    return;
  }
  const group = scenes.filter(scene => scene.act === current.act);
  const pending = draft.replay ? group[current.index + 1]
    : group.find(scene => scene.index > current.index && !progress.passed.includes(scene.id))
      ?? group.find(scene => !progress.passed.includes(scene.id));
  if (pending) {
    enterScene(pending, draft.replay);
    return;
  }
  const next = scenes.find(scene => !progress.passed.includes(scene.id));
  if (next) {
    showSummary('这一幕演完了', `${acts[current.act].name}的 8 场台词都排好了。`, '继续下一幕', () => enterScene(next));
  } else {
    showSummary('今晚演出圆满结束', '32 场台词都演过了。还想再练，可以从上方挑一幕重新排演。',
      progress.review.length ? '换情境回练' : '', startReview);
  }
}

function showSummary(title, message, label = '', callback = null) {
  el('summaryTitle').textContent = title;
  el('summaryText').textContent = message;
  el('summaryAction').textContent = label;
  el('summaryAction').hidden = !label;
  summaryCallback = callback;
  el('summary').showModal();
}

buildNodes();
standButtons.forEach(button => button.addEventListener('click', () => move(button.dataset.side)));
el('hint').addEventListener('click', showHint);
el('speak').addEventListener('click', readLine);
el('check').addEventListener('click', perform);
el('next').addEventListener('click', goNext);
el('review').addEventListener('click', startReview);
el('summaryClose').addEventListener('click', () => el('summary').close());
el('summaryAction').addEventListener('click', () => {
  el('summary').close();
  summaryCallback?.();
});
loadScene(false);
