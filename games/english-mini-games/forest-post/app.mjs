import {WORDS, PHRASES, CLUES, byId, newRound, current, markHelp, select, deliver, next, validSave} from './core.mjs?v=polish-1';
import {parseWordList, customDeck, preparePicture, WORD_SAMPLE} from './import.mjs';

const $ = selector => document.querySelector(selector);
const baseKey = 'miaosang-forest-post-v1';
const stampDialog = $('#albumDialog');
const importDialog = $('#importDialog');
const routeButtons = [...document.querySelectorAll('[data-route]')];
let storageOk = true;
let customList = read('custom-list');
let route = read('route') ?? 'words';
if (!['words', 'phrases', 'clues', 'custom'].includes(route) || (route === 'custom' && !customList)) route = 'words';
let deck = deckFor(route);
let state = loadRound();
let sound = read('sound') ?? state.sound;
let meaningOpen = false;
let lastEarned = false;
let audioContext;
let animations = [];
let draftPictures = {};
let pendingPictures = 0;
let importSession = 0;

function read(key) {
  try {
    return JSON.parse(localStorage.getItem(key ? baseKey + ':' + key : baseKey));
  } catch {
    return null;
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key ? baseKey + ':' + key : baseKey, JSON.stringify(value));
    return true;
  } catch {
    storageOk = false;
    return false;
  }
}

function deckFor(mode) {
  if (mode === 'phrases') return PHRASES;
  if (mode === 'clues') return CLUES;
  if (mode === 'custom') return customDeck(customList.words, customList.pictures);
  return WORDS;
}

function roundKey() {
  if (route === 'words') return '';
  if (route === 'custom') return 'custom-round';
  if (route === 'clues') return 'clues-round';
  return 'phrases';
}

function loadRound() {
  const saved = read(roundKey());
  if ((route !== 'custom' || saved?.revision === customList.revision) && validSave(saved, deck)) return saved;
  return newRound([], read('sound') ?? read('')?.sound ?? true, Math.random, deck);
}

function save() {
  state.sound = sound;
  if (route === 'custom') state.revision = customList.revision;
  write(roundKey(), state);
}

function switchRoute(mode, force = false) {
  if (!force && route === mode) return;
  if (!force) save();
  window.speechSynthesis?.cancel();
  route = mode;
  deck = deckFor(route);
  state = loadRound();
  meaningOpen = false;
  lastEarned = false;
  write('route', route);
  save();
  render();
}

function stopMotion() {
  animations.forEach(animation => animation.cancel());
  animations = [];
}

function message(text, type = '') {
  const element = $('#feedback');
  element.textContent = text;
  element.className = 'feedback ' + type;
}

function playTone(kind) {
  if (!sound) return;
  try {
    audioContext ??= new (window.AudioContext || window.webkitAudioContext)();
    audioContext.resume().catch(() => {});
    const notes = {wrong: [250, 210], send: [523, 659, 784], pick: [587, 740]};
    notes[kind].forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const time = audioContext.currentTime + index * .09;
      oscillator.frequency.value = frequency;
      gain.gain.setValueAtTime(0, time);
      gain.gain.linearRampToValueAtTime(.045, time + .015);
      gain.gain.exponentialRampToValueAtTime(.001, time + .22);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(time);
      oscillator.stop(time + .24);
    });
  } catch {}
}

function speak(word, rate = .82) {
  function voiceMessage(text) {
    if (stampDialog.open) $('#albumAudioStatus').textContent = text;
    else message(text);
  }
  if (!('speechSynthesis' in window)) {
    voiceMessage('这个设备暂不支持朗读，可以继续看英文清单。');
    return;
  }
  const voices = speechSynthesis.getVoices();
  const voice = voices.find(item => /^en-US/i.test(item.lang)) || voices.find(item => /^en/i.test(item.lang));
  if (!voice) {
    voiceMessage('暂未找到英语语音，可以读词继续。');
    return;
  }
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(word);
  utterance.voice = voice;
  utterance.lang = voice.lang;
  utterance.rate = rate;
  utterance.onerror = event => {
    if (!['interrupted', 'canceled'].includes(event.error)) voiceMessage('朗读未能播放，请稍后再试。');
  };
  speechSynthesis.speak(utterance);
}

function picture(src) {
  const image = document.createElement('img');
  image.src = src;
  image.alt = '';
  image.draggable = false;
  return image;
}

function textElement(tag, text, className = '') {
  const element = document.createElement(tag);
  element.textContent = text;
  element.className = className;
  return element;
}

function englishFor(question){
 const word=byId(question.id,deck);
 return word.clues ? word.clues[question.alternate?1:0] : word.word;
}

function render() {
  document.body.dataset.route=route;
  stopMotion();
  routeButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.route === route)));
  $('#editWordsBtn').hidden = route !== 'custom';
  $('#stampCount').textContent = state.album.length;
  const mastered = state.mastered.length;
  $('#masteryLabel').textContent = `独立掌握 ${mastered} / ${deck.length}`;
  $('.progress-track').setAttribute('aria-valuemax', deck.length);
  $('.progress-track').setAttribute('aria-valuenow', mastered);
  $('#progressFill').style.width = mastered / deck.length * 100 + '%';
  $('#soundToggle').checked = sound;
  const finished = state.phase === 'finished';
  $('.task-area').hidden = finished;
  $('.workbench').classList.toggle('finished', finished);
  if (finished) {
    renderFinish();
    return;
  }
  const question = current(state);
  const word = byId(question.id, deck);
  const textMode = question.mode === 'text';
  const packed = state.phase === 'packed';
  const sent = state.phase === 'delivered';
  const review = state.queue.slice(0, state.index).some(item => item.id === question.id);
  $('#taskLabel').textContent = `第 ${state.deliveries + (sent ? 0 : 1)} 封 · ${review ? '回练' : textMode ? '词义信' : '图片信'}`;
  const spoken=englishFor(question);
  $('#targetWord').textContent = spoken;
  $('#requestText').textContent = route === 'words' ? `Please send me ${word.article}…`
    : route === 'phrases' ? 'Please send me…' : route==='clues'?'读线索，找收件人要的物品':'读一读这封英文清单';
  const speaker = $('#speakWord');
  speaker.classList.toggle('long', spoken.length > 11);
  speaker.classList.toggle('extra-long', spoken.length > 28);
  speaker.setAttribute('aria-label', '朗读 ' + spoken);
  $('#meaning').hidden = !meaningOpen;
  $('#meaning').textContent = word.tip ? word.zh + ' · ' + word.tip : word.zh;
  $('#hintBtn').textContent = meaningOpen ? '收起词义' : route==='clues'?'查看物品提示':'看看词义';
  $('#hintBtn').disabled = state.phase !== 'choose';
  renderChoices(question, textMode);
  renderParcel(word, packed, sent);
  $('#instruction').textContent = sent ? '清单上的内容已送达'
    : packed ? '选对了，盖章寄出去吧' : textMode ? '读英文清单，选出对应的中文词义' : '读英文清单，选出对应的图片';
  $('#stepTag').textContent = sent ? '已送达' : packed ? '待投递' : textMode ? '选词义' : '找图片';
  $('#parcelTitle').textContent = sent ? '投递成功！' : packed ? '邮包准备好啦' : '邮包还空着呢';
  $('#parcelDescription').textContent = sent
    ? (question.wrong || question.assisted ? '这个词稍后会再来。' : '你读懂了这封英文清单。')
    : packed ? '盖上森林邮戳，让心意出发。' : '选对就能装进邮包。';
  $('#deliverBtn').disabled = state.phase === 'choose';
  $('#deliverBtn').textContent = sent ? (state.index === state.queue.length - 1 ? '完成旅程' : '下一封信') : '盖章投递 ✉';
  if (sent) {
    const status = question.assisted || question.wrong ? '寄到了！稍后换个位置，再独立认一认。'
      : lastEarned ? '收到一枚新邮票！' : '寄到了！';
    message(status, 'success');
  } else if (packed) {
    message('找对啦！', 'success');
  } else {
    message(storageOk ? ' ' : '浏览器未允许保存，关闭后进度可能无法保留。');
  }
}

function renderChoices(question, textMode) {
  const grid = $('#objects');
  grid.classList.toggle('text-options', textMode);
  grid.replaceChildren();
  question.choices.forEach((id, index) => {
    const word = byId(id, deck);
    const button = document.createElement('button');
    button.className = 'object-card';
    button.disabled = state.phase !== 'choose';
    button.classList.toggle('chosen', button.disabled && id === question.id);
    if (!textMode) button.setAttribute('aria-label', `选择第 ${index + 1} 张图片`);
    button.dataset.id = id;
    const marker = textElement('span', String.fromCharCode(65 + index), 'choice-mark');
    marker.setAttribute('aria-hidden', 'true');
    button.append(textMode ? textElement('span', word.zh) : picture(word.image), marker);
    button.onclick = () => choose(id, button);
    grid.append(button);
  });
}

function renderParcel(word, packed, sent) {
  const parcel = $('#parcel');
  const item = $('#packedItem');
  item.replaceChildren();
  if (packed || sent) {
    const contents = word.image ? picture(word.image) : textElement('span', '✉', 'packed-icon');
    contents.setAttribute('aria-hidden', 'true');
    item.append(contents);
  }
  parcel.classList.toggle('full', packed || sent);
  parcel.classList.toggle('sent', sent);
  parcel.setAttribute('aria-label', sent ? '已投递的邮包' : packed ? '已装好的邮包' : '空邮包');
}

function renderFinish() {
  $('#objects').replaceChildren();
  $('#instruction').textContent = '投递完成';
  $('#stepTag').textContent = '';
  renderParcel(null, false, false);
  $('#parcelTitle').textContent = '今天也辛苦啦，小邮差';
  $('#parcelDescription').textContent = `已独立答对 ${state.mastered.length} 项。`;
  const deliverButton = $('#deliverBtn');
  deliverButton.disabled = false;
  deliverButton.textContent = '翻开邮票册';
  message('可以打开邮票册复习，或重新出发。', 'success');
  $('#finishSummary').textContent = `你完成了 ${state.deliveries} 次投递，${state.mastered.length} 项都已独立答对。本组已收集 ${state.album.length} 枚邮票。`;
}

function fly(src, rect, to, className) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const image = picture(src);
  image.className = className;
  image.style.cssText = `left:${rect.left}px;top:${rect.top}px;width:${rect.width}px;height:${rect.height}px;`;
  document.body.append(image);
  const dx = to.left + to.width / 2 - rect.left - rect.width / 2;
  const dy = to.top + to.height / 2 - rect.top - rect.height / 2;
  const animation = image.animate([
    {transform: 'translate(0,0) rotate(0deg)', opacity: 1},
    {transform: `translate(${dx * .5}px,${dy * .5 - 80}px) rotate(-12deg) scale(.72)`, opacity: 1},
    {transform: `translate(${dx}px,${dy}px) rotate(9deg) scale(.28)`, opacity: 0},
  ], {duration: className === 'flying-mail' ? 1000 : 580, easing: 'cubic-bezier(.25,.6,.25,1)'});
  animations.push(animation);
  animation.finished.then(() => image.remove(), () => image.remove());
}

function choose(id, button) {
  const question = current(state);
  const rect = button.firstElementChild.getBoundingClientRect();
  const result = select(state, id);
  if (result === 'ignored') return;
  save();
  if (result === 'wrong') {
    button.classList.remove('shake');
    void button.offsetWidth;
    button.classList.add('shake');
    playTone('wrong');
    const target = byId(question.id, deck);
    const other = byId(id, deck);
    message(target.group && target.group === other.group
      ? '物品找对了。再读读前面的描述，看看颜色、形状或状态。'
      : '这项和清单不符。再读一遍英文，也可以点「看看词义」。', 'error');
    return;
  }
  render();
  const source = question.mode === 'text' ? 'assets/letter.webp' : byId(id, deck).image;
  fly(source, rect, $('#parcel').getBoundingClientRect(), 'flying-item');
  playTone('pick');
  $('#deliverBtn').focus({preventScroll: true});
}

$('#deliverBtn').onclick = () => {
  if (state.phase === 'finished') {
    showAlbum();
    return;
  }
  if (state.phase === 'delivered') {
    next(state);
    meaningOpen = false;
    lastEarned = false;
    save();
    render();
    if (state.phase === 'finished') $('#finishDialog').showModal();
    else $('#speakWord').focus({preventScroll: false});
    return;
  }
  const rect = $('#parcel').getBoundingClientRect();
  const result = deliver(state, Math.random, deck);
  if (!result) return;
  lastEarned = result.earned;
  save();
  render();
  const game = $('.game').getBoundingClientRect();
  const mobile = innerWidth <= 700;
  const scale = mobile ? game.height / 1024 : Math.max(game.width / 1536, game.height / 1024);
  const artWidth = 1536 * scale, artHeight = 1024 * scale;
  fly('assets/letter.webp', rect, {
    left: game.left + (game.width - artWidth) * (mobile ? .43 : .5) + artWidth * .329 - 12,
    top: game.top + (game.height - artHeight) * (mobile ? .5 : .52) + artHeight * .525 - 12,
    width: 24, height: 24,
  }, 'flying-mail');
  playTone('send');
};

$('#hintBtn').onclick = () => {
  meaningOpen = !meaningOpen;
  if (meaningOpen) {
    markHelp(state);
    save();
  }
  $('#meaning').hidden = !meaningOpen;
  $('#hintBtn').textContent = meaningOpen ? '收起词义' : route==='clues'?'查看物品提示':'看看词义';
  if (meaningOpen) message('这个词稍后会再出现，再试一次独立作答。');
};
$('#speakWord').onclick = () => speak(englishFor(current(state)));
$('#slowBtn').onclick = () => speak(englishFor(current(state)), .6);

function showAlbum() {
  if (state.phase === 'choose' && state.album.includes(current(state).id)) {
    markHelp(state);
    save();
    message('邮票册里有本题词义，这封信稍后会再练。');
  }
  $('#albumAudioStatus').textContent = '';
  const grid = $('#stampGrid');
  grid.replaceChildren();
  for (const word of deck) {
    const collected = state.album.includes(word.id);
    const button = document.createElement('button');
    button.className = 'stamp ' + (collected ? 'collected' : 'locked');
    button.disabled = !collected;
    const art = word.image ? picture(word.image) : textElement('span', '✉', 'stamp-mark');
    art.setAttribute('aria-hidden', 'true');
    button.append(art, textElement('b', collected ? word.word : '待收集'),
      textElement('span', collected ? word.zh : '独立寄对后解锁'));
    button.onclick = () => speak(word.word);
    grid.append(button);
  }
  if (!stampDialog.open) stampDialog.showModal();
}

function restart() {
  window.speechSynthesis?.cancel();
  state = newRound(state.album, sound, Math.random, deck);
  meaningOpen = false;
  lastEarned = false;
  save();
  document.querySelectorAll('dialog[open]').forEach(dialog => dialog.close());
  render();
}

function importStatus(text, error = false) {
  $('#importStatus').textContent = text;
  $('#importStatus').classList.toggle('error', error);
}

function openImport() {
  importSession++;
  pendingPictures = 0;
  $('#saveWords').disabled = false;
  draftPictures = {...customList?.pictures};
  $('#wordText').value = customList?.text ?? '';
  $('#wordPreview').replaceChildren();
  importStatus('');
  if (customList) previewWords();
  importDialog.showModal();
}

function previewWords() {
  const list = $('#wordPreview');
  list.replaceChildren();
  try {
    const words = customDeck(parseWordList($('#wordText').value), draftPictures);
    const illustrated = words.filter(word => word.image).length;
    importStatus(`共 ${words.length} 项，${illustrated} 项有图，${words.length - illustrated} 项使用选义题。`);
    for (const word of words) list.append(previewRow(word));
  } catch (error) {
    importStatus(error.message, true);
  }
}

function previewRow(word) {
  const row = document.createElement('li');
  const art = word.image ? picture(word.image) : textElement('span', '无图', 'preview-empty');
  const label = document.createElement('div');
  label.className = 'preview-label';
  const kind = draftPictures[word.id] ? '自传图片' : word.image ? '森林插画' : '中文选义';
  label.append(textElement('b', word.word), textElement('span', word.zh + ' · ' + kind));
  const tools = document.createElement('div');
  tools.className = 'preview-tools';
  const upload = textElement('label', word.image ? '换图' : '上传图片', 'file-action');
  const input = document.createElement('input');
  input.type = 'file';
  input.accept = 'image/png,image/jpeg,image/webp';
  input.setAttribute('aria-label', '为 ' + word.word + ' 上传图片');
  input.onchange = async () => {
    const file = input.files[0];
    if (!file) return;
    const session = importSession;
    pendingPictures++;
    $('#saveWords').disabled = true;
    try {
      const data = await preparePicture(file);
      if (session !== importSession) return;
      draftPictures[word.id] = data;
      previewWords();
    } catch (error) {
      if (session === importSession) importStatus(error.message || '没有读到图片，请换一张试试。', true);
    } finally {
      if (session === importSession) {
        pendingPictures--;
        $('#saveWords').disabled = pendingPictures > 0;
      }
    }
  };
  upload.append(input);
  tools.append(upload);
  if (draftPictures[word.id]) {
    const reset = textElement('button', '移除自传图');
    reset.onclick = () => {
      delete draftPictures[word.id];
      previewWords();
    };
    tools.append(reset);
  }
  row.append(art, label, tools);
  return row;
}

$('#previewWords').onclick = previewWords;
$('#wordExample').onclick = () => {
  $('#wordText').value = WORD_SAMPLE;
  previewWords();
};
$('#wordText').oninput = () => {
  $('#wordPreview').replaceChildren();
  importStatus('');
};
$('#wordFile').onchange = async event => {
  const file = event.target.files[0];
  if (!file) return;
  const session = importSession;
  try {
    if (file.size > 128 * 1024) throw new Error('词表文件太大，请使用最多 60 项的 CSV 或 TXT。');
    const text = await file.text();
    if (session !== importSession) return;
    $('#wordText').value = text;
    previewWords();
  } catch (error) {
    if (session === importSession) importStatus(error.message || '没能读取词表。', true);
  } finally {
    event.target.value = '';
  }
};
$('#saveWords').onclick = () => {
  try {
    const text = $('#wordText').value.trim();
    const words = parseWordList(text);
    const pictures = Object.fromEntries(words.filter(word => draftPictures[word.id])
      .map(word => [word.id, draftPictures[word.id]]));
    const changed = JSON.stringify(words) !== JSON.stringify(customList?.words)
      || JSON.stringify(pictures) !== JSON.stringify(customList?.pictures);
    const revision = changed ? Date.now() : customList.revision;
    const proposed = {text, words, pictures, revision};
    if (!write('custom-list', proposed)) {
      importStatus('浏览器无法保存词表。请检查存储权限，或减少上传的图片再试。', true);
      return;
    }
    if (route !== 'custom') save();
    if (changed && customList) {
      const previous = read('custom-round');
      const unchanged = new Set(words.filter(word => customList.words.some(old =>
        old.id === word.id && old.zh === word.zh)).map(word => word.id));
      const stamps = (previous?.album ?? []).filter(id => unchanged.has(id));
      const updatedDeck = customDeck(words, pictures);
      write('custom-round', {...newRound(stamps, sound, Math.random, updatedDeck), revision});
    }
    customList = proposed;
    importDialog.close();
    switchRoute('custom', true);
  } catch (error) {
    importStatus(error.message, true);
  }
};

routeButtons.forEach(button => {
  button.onclick = () => {
    const mode = button.dataset.route;
    if (mode === 'custom' && !customList) openImport();
    else switchRoute(mode);
  };
});
$('#editWordsBtn').onclick = openImport;
importDialog.addEventListener('close', () => { importSession++; });
$('#albumBtn').onclick = showAlbum;
$('#viewAlbum').onclick = () => {
  $('#finishDialog').close();
  showAlbum();
};
$('#settingsBtn').onclick = () => $('#settingsDialog').showModal();
$('#soundToggle').onchange = event => {
  sound = event.target.checked;
  write('sound', sound);
  save();
};
$('#restartBtn').onclick = () => $('#restartDialog').showModal();
$('#confirmRestart').onclick = restart;
$('#playAgain').onclick = restart;
document.querySelectorAll('[data-close]').forEach(button => {
  button.onclick = () => button.closest('dialog').close();
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) window.speechSynthesis?.cancel();
});
window.speechSynthesis?.getVoices();
save();
render();
