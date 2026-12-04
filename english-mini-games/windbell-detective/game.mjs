import { caseCount, missionFor, places } from './cases.mjs?v=polish-1';

const $ = id => document.getElementById(id);
const storageKey = 'miaosang-windbell-detective-1';
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const pinLayer = $('pins');
const report = $('report');
const feedback = $('feedback');
let speechRequest;
let peerAnimation;
let state = load();

function freshCase() {
  return { seen: [], selected: null, evidence:[], assisted: false, wrong: false, solved: false };
}

function freshGame() {
  return {
    ...freshCase(),
    queue: Array.from({ length: caseCount }, (_, id) => ({ id, attempt: 0 })),
    mastered: [],
  };
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey));
    const validId = id => Number.isInteger(id) && id >= 0 && id < caseCount;
    const validPlace = index => Number.isInteger(index) && index >= 0 && index < places.length;
    if (saved && saved.queue.every(item => validId(item.id) &&
      Number.isSafeInteger(item.attempt) && item.attempt >= 0) &&
      saved.mastered.every(validId) && saved.seen.every(validPlace) &&
      (saved.selected === null || saved.seen.includes(saved.selected)) &&
      ['assisted', 'wrong', 'solved'].every(key => typeof saved[key] === 'boolean') &&
      (!saved.solved || (saved.queue.length && saved.selected !== null))){
        saved.evidence=Array.isArray(saved.evidence)?saved.evidence.filter(i=>Number.isInteger(i)&&i>=0&&i<=2):[];
        for(let id=6;id<caseCount;id++){
          if(!saved.mastered.includes(id)&&!saved.queue.some(item=>item.id===id))saved.queue.push({id,attempt:0});
        }
        return saved;
      }
  } catch {}
  return freshGame();
}

function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch {}
}

function activeMission() {
  const entry = state.queue[0];
  return entry ? missionFor(entry.id, entry.attempt) : null;
}

function showStatus(message = '', tone = '') {
  feedback.textContent = message;
  feedback.dataset.tone = tone;
}

function showReport(selected) {
  report.replaceChildren();
  if (!selected) {
    report.textContent = '点地图上的店铺，读店主说的话。两条线索都对得上，就能结案。';
    return;
  }
  const name = document.createElement('p');
  name.className = 'place-name';
  name.textContent = selected.name + ' · 店主说';
  const note=activeMission();
  const testimony=selected.lines.map((line,index)=>{
    const control=document.createElement(note?.evening?'button':'p');
    control.lang='en';control.textContent=line.text;
    if(note?.evening){
      control.type='button';control.className='evidence';control.disabled=state.solved;
      control.setAttribute('aria-pressed',String(state.evidence.includes(index)));
      control.onclick=()=>{
        if(state.evidence.includes(index))state.evidence=state.evidence.filter(i=>i!==index);
        else if(state.evidence.length<2)state.evidence.push(index);
        else{showStatus('先取下一个证词夹，再换一条。');return}
        control.setAttribute('aria-pressed',String(state.evidence.includes(index)));save();
      };
    }
    return control;
  });
  report.append(name, ...testimony);
}

function render() {
  const mission = activeMission();
  const selected = mission?.reports[state.selected];
  $('eveningScene').hidden=!mission?.evening;
  $('case-title').textContent = mission?.name ?? '小镇失物已归还';
  $('progress').textContent = `独立结案 ${state.mastered.length} / ${caseCount}`;
  $('request').textContent = mission?.prompt ?? 'All cases solved!';
  $('assist').hidden = !mission;
  $('hint').disabled = state.solved;
  $('visited').textContent = mission ? `已查 ${state.seen.length} / ${places.length} 家` : '';
  $('submit').hidden = !mission || state.solved;
  $('submit').disabled = state.seen.length < 2;
  $('submit').textContent = selected ? '确认是' + selected.name : '确认这家';
  $('next').hidden = !mission || !state.solved;
  $('next').textContent = state.queue.length === 1 ? '查看结案结果' : '下一件委托';
  $('restart').hidden = Boolean(mission);
  $('seal').hidden = !state.solved;
  pins.forEach((pin, index) => {
    pin.setAttribute('aria-pressed', String(index === state.selected));
    pin.toggleAttribute('data-seen', state.seen.includes(index));
    pin.disabled = !mission || state.solved;
  });
  if (mission) showReport(selected);
  else report.textContent = '所有委托都办好了，风铃镇的店主们谢谢你！';

  if (state.solved) {
    showStatus(state.assisted || state.wrong
      ? '找对了！稍后会换一组线索，请你独立查一次。'
      : '两条线索都对上了！这件失物找回来了。', 'right');
  } else if (mission && state.seen.length >= 2) {
    showStatus(mission.evening?'夹出与委托有关的两句证词，再结案。':'回看委托，确认店主说的两个细节都对得上。');
  } else if (mission && selected) {
    showStatus('再查一家店，比较两位店主的说法。');
  } else {
    showStatus();
  }
}

function inspect(index) {
  if (state.solved || !activeMission()) return;
  if(state.selected!==index)state.evidence=[];
  state.selected = index;
  if (!state.seen.includes(index)) state.seen.push(index);
  save();
  render();
  peerAnimation?.cancel();
  if (!motion.matches) {
    peerAnimation = document.querySelector('.detective').animate(
      [{ transform: 'none' }, { transform: 'translateX(7px) rotate(4deg)', offset: 0.5 }, { transform: 'none' }],
      { duration: 300, easing: 'ease-out' },
    );
  }
  if (matchMedia('(max-width: 840px)').matches && report.getBoundingClientRect().bottom > innerHeight) {
    report.scrollIntoView({ block: 'nearest', behavior: motion.matches ? 'instant' : 'smooth' });
  }
}

function submit() {
  const mission = activeMission();
  if (!mission || state.solved || state.seen.length < 2 || state.selected === null) return;
  const { name, misses, lines } = mission.reports[state.selected];
  if(mission.evening&&state.evidence.length!==2){
    showStatus('先点两条证词，把和委托有关的句子夹出来。');return;
  }
  if(mission.evening&&state.evidence.some(i=>!lines[i].relevant)){
    state.wrong=true;save();showStatus('有一条只说了店里的日常。再找能核对失物的两句。','wrong');return;
  }
  if (misses.length) {
    state.wrong = true;
    save();
    showStatus(`${name}的线索对不上。再核对${misses.join('、')}。`, 'wrong');
    return;
  }

  const entry = state.queue[0];
  state.solved = true;
  if (state.assisted || state.wrong) {
    state.queue.push({ id: entry.id, attempt: entry.attempt + 1 });
  } else if (!state.mastered.includes(entry.id)) {
    state.mastered.push(entry.id);
  }
  save();
  render();
  $('next').focus();
}

function stopSpeech() {
  speechRequest = null;
  window.speechSynthesis?.cancel();
}

function listen(rate) {
  if (!activeMission()) return;
  stopSpeech();
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
    showStatus('这台设备的浏览器无法朗读，你可以直接读委托。');
    return;
  }
  const speech = new SpeechSynthesisUtterance(activeMission().prompt);
  speech.lang = 'en-US';
  speech.rate = rate;
  const voices = speechSynthesis.getVoices();
  speech.voice = voices.find(voice => voice.lang === 'en-US') ??
    voices.find(voice => voice.lang.toLowerCase().startsWith('en')) ?? null;
  speech.onerror = () => {
    if (speechRequest === speech) showStatus('朗读暂时不可用，你可以直接读委托。');
  };
  speechRequest = speech;
  speechSynthesis.speak(speech);
}

function changeCase(restart = false) {
  stopSpeech();
  peerAnimation?.cancel();
  state = restart ? freshGame() : { queue: state.queue.slice(1), mastered: state.mastered, ...freshCase() };
  $('translation').hidden = true;
  $('hint').textContent = '看中文';
  $('hint').setAttribute('aria-expanded', 'false');
  save();
  render();
  $('case-title').focus();
}

const pins = places.map((place, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'pin';
  button.dataset.place = place.id;
  button.textContent = place.name;
  button.addEventListener('click', () => inspect(index));
  pinLayer.append(button);
  return button;
});
$('submit').addEventListener('click', submit);
$('next').addEventListener('click', () => {
  if (state.solved) changeCase();
});
$('restart').addEventListener('click', () => changeCase(true));
$('listen').addEventListener('click', () => listen(0.9));
$('slow').addEventListener('click', () => listen(0.72));
$('hint').addEventListener('click', () => {
  const open = $('translation').hidden;
  $('translation').hidden = !open;
  $('hint').textContent = open ? '收起中文' : '看中文';
  $('hint').setAttribute('aria-expanded', String(open));
  if (open) {
    $('translation').textContent = activeMission().zh;
    state.assisted = true;
    save();
  }
});
render();
