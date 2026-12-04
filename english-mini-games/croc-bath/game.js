'use strict';
const $ = id => document.getElementById(id);
const DEFAULT = [
 ['I like apples.', '我喜欢苹果'], ['This is my school bag.', '这是我的书包'],
 ['The cat is under the chair.', '猫在椅子下面'], ['She can play the piano.', '她会弹钢琴'],
 ['We go to school by bus.', '我们乘公交车去上学'], ['There are two books on the desk.', '桌子上有两本书'],
 ['What do you do on Sundays?', '你星期日做什么'], ['I would like some water.', '我想要一些水']
];
const EXTRA_HOME=[
 ['I get up at seven.', '我七点起床'], ['The towels are on the shelf.', '毛巾在架子上'], ['There is a duck in the bath.', '浴缸里有一只鸭子'], ['My sister reads every evening.', '我姐姐每天晚上读书']
];
const POOL=[
 ['Please close the gate.', '请关上大门'],['Put the ball in the basket.', '把球放进篮子里'],['Walk to the blue pool.', '走到蓝色泳池边'],['Do not run here.', '不要在这里跑'],['Can I have a towel?', '我可以拿一条毛巾吗'],['Could you help me?', '你能帮我吗'],['Wash your hands before lunch.', '午饭前洗手'],['I would like a small sandwich.', '我想要一个小三明治'],['Let us wait by the pool.', '我们在泳池边等吧'],['Please give me two cups.', '请给我两个杯子']
];
const SPRING=[
 ['Where are my shoes?', '我的鞋子在哪里'],['How many ducks can you see?', '你能看到几只鸭子'],['Is the water warm?', '水暖和吗'],['Why are you smiling?', '你为什么在笑'],['The little frog is jumping.', '小青蛙正在跳'],['We took a basket to the river.', '我们带了一个篮子去河边'],['Mia found her towel under the bench.', '米娅在长椅下找到了她的毛巾'],['They saw a rainbow after the rain.', '他们在雨后看见了一道彩虹'],['I am going to feed the ducks.', '我打算去喂鸭子'],['Would you like to join us?', '你愿意加入我们吗']
];
const ROOMS={home:[...DEFAULT,...EXTRA_HOME],pool:POOL,spring:SPRING};
const RETAKES = {
 'I like apples.':['I like pears.', '我喜欢梨'],
 'This is my school bag.':['This is my water bottle.', '这是我的水壶'],
 'The cat is under the chair.':['The ball is under the bench.', '球在长椅下面'],
 'She can play the piano.':['He can play the violin.', '他会拉小提琴'],
 'We go to school by bus.':['We go to the park by bike.', '我们骑自行车去公园'],
 'There are two books on the desk.':['There are three cups on the tray.', '托盘上有三个杯子'],
 'What do you do on Sundays?':['What do you do after school?', '你放学后做什么'],
 'I would like some water.':['I would like some juice.', '我想要一些果汁'],
 'I get up at seven.':['I go to bed at nine.', '我九点睡觉'],
 'The towels are on the shelf.':['The shoes are by the door.', '鞋子在门边'],
 'There is a duck in the bath.':['There is a frog in the pond.', '池塘里有一只青蛙'],
 'My sister reads every evening.':['My brother draws every morning.', '我哥哥每天早上画画'],
 'Please close the gate.':['Please open the window.', '请打开窗户'],
 'Put the ball in the basket.':['Put the towel on the bench.', '把毛巾放在长椅上'],
 'Walk to the blue pool.':['Walk to the red bridge.', '走到红桥边'],
 'Do not run here.':['Do not jump here.', '不要在这里跳'],
 'Can I have a towel?':['Can I have a map?', '我可以拿一张地图吗'],
 'Could you help me?':['Could you wait here?', '你能在这儿等吗'],
 'Wash your hands before lunch.':['Pack your bag before breakfast.', '早饭前收拾好你的包'],
 'I would like a small sandwich.':['I would like a warm bowl of soup.', '我想要一碗热汤'],
 'Let us wait by the pool.':['Let us meet by the river.', '我们到河边见吧'],
 'Please give me two cups.':['Please give me three apples.', '请给我三个苹果'],
 'Where are my shoes?':['Where are my gloves?', '我的手套在哪里'],
 'How many ducks can you see?':['How many boats can you see?', '你能看到几条船'],
 'Is the water warm?':['Is the soup hot?', '汤热吗'],
 'Why are you smiling?':['Why are you laughing?', '你为什么在大笑'],
 'The little frog is jumping.':['The little bird is singing.', '小鸟正在唱歌'],
 'We took a basket to the river.':['We took a kite to the park.', '我们带了一个风筝去公园'],
 'Mia found her towel under the bench.':['Tom found his ball under the table.', '汤姆在桌子下面找到了他的球'],
 'They saw a rainbow after the rain.':['They saw the moon after dinner.', '他们晚饭后看到了月亮'],
 'I am going to feed the ducks.':['I am going to water the flowers.', '我打算给花浇水'],
 'Would you like to join us?':['Would you like to play with me?', '你愿意和我一起玩吗']
};
const LESSON_KEY = 'croc-sentences-v1', REVIEW_KEY = 'croc-review-v2';
function sentenceCase(s) {
 s = s.trim().replace(/\s+/g, ' ').replace(/\bi\b/g, 'I');
 return s.charAt(0).toUpperCase() + s.slice(1);
}
function normalizeSentence(s) {
 s = sentenceCase(s);
 if (!/[.!?]$/.test(s)) s += /^(what|where|when|who|whose|which|why|how)\b|^(is|are|am|was|were|do|does|did|can|could|will|would|should|have|has)\s+(I|you|he|she|it|we|they|this|that|these|those|there|the|a|an|my|your|his|her|its|our|their)\b/i.test(s) ? '?' : '.';
 return s;
}
function wordsOf(s) { return s.replace(/[.!?]+$/, '').split(' '); }
function validRow(r) {
 return Array.isArray(r) && r.length === 2 && typeof r[0] === 'string' && typeof r[1] === 'string' && r[1].trim().length > 0 && r[1].length <= 100 && wordsOf(normalizeSentence(r[0])).length >= 2 && wordsOf(normalizeSentence(r[0])).length <= 12 && wordsOf(normalizeSentence(r[0])).every(w => /^[a-z]+(?:'[a-z]+)?$/i.test(w) && w.length <= 22);
}
function lessonKey(row) { return JSON.stringify([normalizeSentence(row[0]), row[1]]); }
let storageOK = true;
function readSaved(key) { try { return JSON.parse(localStorage.getItem(key)); } catch { storageOK = false; return null; } }
function saveLocal(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch { storageOK = false; } showStorageStatus(); }
function showStorageStatus() { $('storageNote').textContent = storageOK ? '' : '浏览器暂时无法保存记录，本次仍可练习；请在关闭页面前完成复习。'; }
let saved = readSaved(LESSON_KEY);
let lessons = Array.isArray(saved) && saved.length && saved.length <= 50 && saved.every(validRow) ? saved.map(([en, zh]) => [normalizeSentence(en), zh]) : DEFAULT.map(r => [...r]);
let review = readSaved(REVIEW_KEY);
review = Array.isArray(review) ? review.filter(r => r && validRow(r.row) && Number.isFinite(r.misses) && r.misses >= 0).slice(0,500) : [];
let room = ROOMS[readSaved('croc-room-v1')] ? readSaved('croc-room-v1') : saved&&JSON.stringify(lessons)!==JSON.stringify(DEFAULT)?'custom':'home';
function setRoom(value){
 room=value;$('roomPack').querySelector('[value="custom"]').hidden=room!=='custom';
 $('roomPack').value=room;document.body.dataset.room=room;
}
const listForRoom=()=>ROOMS[room]||lessons;
setRoom(room);
let round = listForRoom().map(r => [...r]), reviewMode = false, reviewSources = [], bathIndex=0;
let index = 0, chosen = [], tokens = [], order = [], phase = 'play', epoch = 0, water = 0, misses = 0, assisted = false, hinted = false, failedThisTurn = false;
let sound = true, speechOn = true, ctx;
const speechAvailable = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function stopSpeech() { if (speechAvailable) window.speechSynthesis.cancel(); }
function speak(text, slow = false) {
 if (!speechAvailable) { $('speechStatus').textContent = '当前浏览器暂不支持朗读，换用支持系统语音的浏览器即可听音。'; return; }
 stopSpeech();
 const u = new SpeechSynthesisUtterance(text);
 u.lang = 'en-US'; u.rate = slow ? 0.65 : 0.85;
 const voices = window.speechSynthesis.getVoices();
 const voice = voices.find(v => /^en-US$/i.test(v.lang)) || voices.find(v => /^en[-_]/i.test(v.lang));
 if (voice) u.voice = voice;
 const turn = epoch;
 u.onerror = e => { if (turn === epoch && !['interrupted','canceled'].includes(e.error)) $('speechStatus').textContent = '朗读暂未播放，请再点一次“听整句”，并检查设备音量。'; };
 try { $('speechStatus').textContent = ''; window.speechSynthesis.speak(u); } catch { $('speechStatus').textContent = '朗读暂未播放，请再点一次“听整句”。'; }
}
function tone(ok = true) {
 if (!sound) return;
 try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume();
 [0,.12,.24].forEach((t,i) => { const o = ctx.createOscillator(), g = ctx.createGain(); o.frequency.value = (ok ? [523,659,784] : [240,210,180])[i]; g.gain.setValueAtTime(.0001,ctx.currentTime+t); g.gain.exponentialRampToValueAtTime(.07,ctx.currentTime+t+.02); g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+t+.25); o.connect(g).connect(ctx.destination); o.start(ctx.currentTime+t); o.stop(ctx.currentTime+t+.3); });
 } catch {}
}
function splash() {
 if (!sound) return;
 try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); ctx.resume(); const n = ctx.createBuffer(1,ctx.sampleRate*1.4,ctx.sampleRate), d = n.getChannelData(0); for(let i=0;i<d.length;i++) d[i]=(Math.random()*2-1)*.08; const s=ctx.createBufferSource(), f=ctx.createBiquadFilter(), g=ctx.createGain(); f.type='lowpass'; f.frequency.value=1400; g.gain.setValueAtTime(.001,ctx.currentTime); g.gain.linearRampToValueAtTime(.25,ctx.currentTime+.25); g.gain.linearRampToValueAtTime(.001,ctx.currentTime+1.4); s.buffer=n; s.connect(f).connect(g).connect(ctx.destination); s.start(); } catch {}
}
const NOTES = new Map([
 ['I like apples.', {parts:['I｜谁','like｜做什么','apples｜喜欢什么'], rule:'先说“谁”，再说“做什么”，最后说“什么”：I ＋ like ＋ apples。apples 是复数，表示喜欢苹果这一类水果。'}],
 ['This is my school bag.', {parts:['This｜这','is｜是','my school bag｜我的书包'], rule:'介绍物品用 This is…（这是……）。my 要放在名词前面；school bag 作为“书包”一起理解。'}],
 ['The cat is under the chair.', {parts:['The cat｜谁','is｜在','under the chair｜什么位置'], rule:'先说 The cat，再接 is，最后说位置 under the chair（在椅子下面）。under 要放在 the chair 前，说明两者的位置关系。'}],
 ['She can play the piano.', {parts:['She｜谁','can｜能、会','play the piano｜弹钢琴'], rule:'说“某人会做什么”用“人 ＋ can ＋ 动词原形”。can 后面用 play，不加 s；“弹钢琴”是 play the piano。'}],
 ['We go to school by bus.', {parts:['We｜谁','go to school｜去上学','by bus｜乘公交车'], rule:'先说谁去哪里：We go to school；再补充出行方式 by bus。“乘公交车”说 by bus，中间不加 a 或 the。'}],
 ['There are two books on the desk.', {parts:['There are｜有','two books｜两本书','on the desk｜在桌上'], rule:'表示“某处有……”用 There be 句型。two books 是复数，所以用 are；先说有什么，再说地点 on the desk。'}],
 ['What do you do on Sundays?', {parts:['What｜什么','do you do｜你做','on Sundays｜每逢星期日'], rule:'问“你星期日做什么？”用 What ＋ do ＋ you ＋ do…。第一个 do 帮助提问，第二个 do 表示“做”。星期日前用 on，句末用问号。'}],
 ['I would like some water.', {parts:['I｜谁','would like｜想要','some water｜一些水'], rule:'“想要……”可以说 would like…。would 和 like 连在一起理解；water 是不可数名词，“一些水”是 some water。'}]
]);
function noteFor(row) {
 const known = NOTES.get(row[0]);
 return known || {parts:[], rule:'先对照中文找出谁或什么，再看是在陈述还是提问；把固定短语放在一起。句首大写，代词 I 大写，句末保留标点。自定义句子的具体语法可请老师结合课内句型讲解。'};
}
function showExplanation(kind) {
 const note = noteFor(round[index]);
 $('explanation').hidden = false;
 $('explainTitle').textContent = kind === 'wrong' ? '先想一想：这句话怎么组织？' : kind === 'success' ? '读一读，也弄懂这句话' : '先给你一点思路';
 $('grammarParts').replaceChildren();
 // Keep answer chunks hidden until success, so the first hint teaches a method.
 if (kind === 'success') note.parts.forEach(part => { const el = document.createElement('span'); el.textContent = part; $('grammarParts').append(el); });
 $('explainText').textContent = kind === 'success' ? note.rule : methodHint(round[index]);
 $('revealHint').hidden = kind === 'success';
}
function methodHint(row) {
 const specific = {
 'I like apples.':'先找“我”作主语，再找“喜欢”这个动作，最后接喜欢的东西。',
 'This is my school bag.':'先用“这是……”的句型开头；“我的书包”放在后面，my 要在名词前。',
 'The cat is under the chair.':'先说“猫”，再说“在”，最后补上“椅子下面”的位置短语。',
 'She can play the piano.':'先找“她”，再接“会”；表示“会”的词后面接动词原形，“弹钢琴”连在一起。',
 'We go to school by bus.':'先说“我们去上学”，再把“乘公交车”的方式补在后面。',
 'There are two books on the desk.':'这是“某处有……”的句型。两本书是复数，先想“有”要用哪一种形式，再补地点。',
 'What do you do on Sundays?':'这是问“做什么”的疑问句，疑问词放在最前面。两个 do 都要用，一个帮助提问，一个表示“做”。',
 'I would like some water.':'先找“我”；“想要”的两个词要连起来，再接“一些水”。'
 };
 return specific[row[0]] || noteFor(row).rule;
}
function updateReviewButton() { $('openReview').textContent = `错句复习（${review.length}）`; }
function remember(reason) {
 const row = reviewSources[index] || round[index], key = lessonKey(row);
 let entry = review.find(r => lessonKey(r.row) === key);
 if (!entry) { if (review.length >= 500) review.shift(); entry = {row:[...row],misses:0,reason}; review.push(entry); }
 if (reason === '排序有误') entry.misses++;
 entry.reason = reason;
 saveLocal(REVIEW_KEY,review); updateReviewButton();
}
function clearMastered() {
 if (assisted || failedThisTurn) return;
 review = review.filter(r => lessonKey(r.row) !== lessonKey(reviewSources[index] || round[index]));
 saveLocal(REVIEW_KEY,review); updateReviewButton();
}
function start() {
 epoch++; stopSpeech(); phase='play'; bathIndex=0; chosen=[]; assisted=false; hinted=false; failedThisTurn=false;
 tokens=wordsOf(round[index][0]); order=shuffle(tokens.map((_,i)=>i)); if(order.every((n,i)=>tokens[n]===tokens[i]))order.reverse();
 $('scene').className='scene'; $('sceneLabel').textContent='帮我接通洗澡水吧！'; $('croc').alt='等着洗澡的绿色小鳄鱼';
 $('level').textContent=`第 ${index+1} / ${round.length} 关`; $('bar').style.width=index/round.length*100+'%'; $('score').textContent=water+' 滴水';
 $('modeBadge').textContent=reviewMode?(reviewSources[index]?.[0]!==round[index][0]?'换情境排句 · 独立排对才算掌握':'错句复习 · 独立排对才算掌握'):'句子接水管 · 先排句，再听读'; $('prompt').textContent=round[index][1];
 $('feedback').textContent='点单词排句子，点已选单词可撤回。'; $('check').textContent='接通水管'; $('explanation').hidden=true; $('bathSteps').hidden=true;
 $('speechStatus').textContent=''; updateReviewButton(); render();
}
function render() {
 const locked=phase!=='play'; $('bank').style.display=phase==='bath'?'none':'flex'; $('slots').replaceChildren();
 tokens.forEach((_,i)=>{const b=document.createElement('button'); b.className='slot'+(chosen[i]===undefined?' empty':'')+(phase==='bath'?' correct':''); b.textContent=chosen[i]===undefined?String(i+1):tokens[chosen[i]]; b.setAttribute('aria-label',chosen[i]===undefined?`第 ${i+1} 个位置`:`撤回 ${tokens[chosen[i]]}，位置 ${i+1}`); b.disabled=locked||chosen[i]===undefined; b.onclick=()=>{chosen.splice(i,1);render();}; $('slots').append(b);});
 if(phase==='bath'){const end=document.createElement('span');end.className='ending';end.textContent=round[index][0].match(/[.!?]$/)?.[0]||'.';$('slots').append(end);}
 $('bank').replaceChildren(); order.forEach(n=>{const b=document.createElement('button');b.className='word'+(chosen.includes(n)?' used':'');b.textContent=tokens[n];b.disabled=locked||chosen.includes(n);b.onclick=()=>{chosen.push(n);if(speechOn)speak(tokens[n]);render();};$('bank').append(b);});
 for(const id of ['undo','hint','reset','revealHint'])$(id).disabled=locked;
 $('check').disabled=phase==='flow'||phase==='bath'&&bathIndex<3;
 [...$('bathSteps').children].forEach((button,i)=>{button.disabled=phase!=='bath'||i!==bathIndex;button.dataset.done=i<bathIndex});

}
function stage(name, label, active) { $('scene').classList.remove('scrubbing','rinsing','drying'); $('scene').classList.add(name); $('sceneLabel').textContent=label; [...$('bathSteps').children].forEach((el,i)=>el.classList.toggle('active',i===active)); }
function later(turn, delay, fn) {setTimeout(()=>{if(turn===epoch)fn();},delay);}
function finishRound() {
 $('summary').textContent=`完成 ${round.length} 个句子，送出 ${water} 滴水。本轮排序有误 ${misses} 次，待复习 ${review.length} 句。${review.length?'排错后改对的句子会留下，下一轮独立完成再移出。':'句子接好了，再跟读一遍吧！'}`;
 $('finishReview').hidden=!review.length; $('finish').showModal();
}
$('check').onclick=()=>{
 if(phase==='bath'){if(index+1===round.length)finishRound();else{index++;start();}return;}
 if(phase!=='play')return;
 if(chosen.length<tokens.length){$('feedback').textContent='还有空水管，把所有单词都放好再试试。';return;}
 if(chosen.some((n,i)=>tokens[n]!==tokens[i])){
  misses++;failedThisTurn=true;remember('排序有误');tone(false);$('feedback').textContent='红色水管的位置需要调整。先看下面的思路，再自己试一次。';showExplanation('wrong');
  [...$('slots').children].forEach((b,i)=>{if(tokens[chosen[i]]!==tokens[i]){b.classList.add('bad');b.setAttribute('aria-label',b.getAttribute('aria-label')+'，位置需要调整');}});return;
 }
 clearMastered();phase='flow';const turn=epoch;render();stopSpeech();tone();$('scene').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth',block:'start'});
 $('feedback').textContent='句子排对啦！水正在流向花洒……';$('sceneLabel').textContent='来水啦！';$('scene').classList.add('running');
 later(turn,matchMedia('(prefers-reduced-motion: reduce)').matches?100:880,()=>{
  phase='bath';$('feedback').textContent=round[index][0]+' · '+round[index][1];
  $('check').textContent='洗完再继续';showExplanation('success');$('bathSteps').hidden=false;
  $('sceneLabel').textContent='水管接好了，来帮我搓泡泡！';render();if(speechOn)speak(round[index][0]);
 });
};
$('bathSteps').addEventListener('click',e=>{
 const step=e.target.closest('[data-bath]');
 if(!step||phase!=='bath'||Number(step.dataset.bath)!==bathIndex)return;
 const stages=[['scrubbing','泡泡起来了，快冲干净！'],['rinsing','冲干净啦，拿毛巾擦一擦。'],['drying','清清爽爽，谢谢你！']];
 if(bathIndex===0){$('scene').classList.add('washing');splash()}
 stage(...stages[bathIndex],bathIndex);bathIndex++;
 if(bathIndex===3){
   water+=10;$('score').textContent=water+' 滴水';$('bar').style.width=(index+1)/round.length*100+'%';
   $('check').textContent=index+1===round.length?'完成这次洗澡':'继续下一句';tone();
 }
 render();
});
$('undo').onclick=()=>{chosen.pop();render();};$('reset').onclick=()=>{chosen=[];render();};
$('hint').onclick=()=>{hinted=true;showExplanation('hint');$('feedback').textContent='先按思路自己排；还不会时，再点“揭示下一个词”。';};
$('revealHint').onclick=()=>{
 if(phase!=='play')return;
 let i=0;while(i<chosen.length&&tokens[chosen[i]]===tokens[i])i++;
 if(i===tokens.length){$('feedback').textContent='已经排好了，试试接通水管吧！';return;}
 assisted=true;remember('揭示过答案');chosen=chosen.slice(0,i);const n=tokens.findIndex((t,j)=>t===tokens[i]&&!chosen.includes(j));chosen.push(n);$('feedback').textContent=`第 ${i+1} 个词是 ${tokens[i]}。这句已加入复习，下次试试独立排对。`;if(speechOn)speak(tokens[i]);render();
};
$('readSentence').onclick=()=>speak(round[index][0]);$('slowRead').onclick=()=>speak(round[index][0],true);
$('speechToggle').onclick=()=>{speechOn=!speechOn;$('speechToggle').textContent='选词朗读：'+(speechOn?'开':'关');$('speechToggle').setAttribute('aria-pressed',String(speechOn));if(!speechOn)stopSpeech();};
$('sound').onclick=()=>{sound=!sound;$('sound').textContent='音效：'+(sound?'开':'关');$('sound').setAttribute('aria-pressed',String(sound));if(!sound&&ctx)ctx.suspend();else tone();};
function restart(rows=listForRoom(),mode=false){
 reviewMode=mode;
 reviewSources=mode?rows:[];
 round=rows.map(r=>mode&&Object.hasOwn(RETAKES,r[0])?[...RETAKES[r[0]]]:[...r]);
 index=0;water=0;misses=0;start();
}
$('restart').onclick=()=>restart();$('again').onclick=()=>{$('finish').close();restart();};$('closeFinish').onclick=()=>$('finish').close();
const finishReview=document.createElement('button');finishReview.id='finishReview';finishReview.className='round';finishReview.textContent='再练错句';$('finish').append(finishReview);
function beginReview(){if(!review.length)return;$('reviewDialog').close();$('finish').close();restart(review.map(r=>r.row),true);}
finishReview.onclick=beginReview;$('startReview').onclick=beginReview;
$('openReview').onclick=()=>{
 stopSpeech();$('reviewList').replaceChildren();
 if(!review.length){const p=document.createElement('p');p.className='review-empty';p.textContent='暂时没有待复习的句子，继续接水管吧！';$('reviewList').append(p);}
 review.forEach(r=>{const item=document.createElement('div');item.className='review-item';const en=document.createElement('strong');en.textContent=r.row[0];const zh=document.createElement('div');zh.textContent=r.row[1];const info=document.createElement('small');info.textContent=`${r.reason||'需要再练'} · 排错 ${r.misses} 次`;item.append(en,zh,info);$('reviewList').append(item);});
 $('startReview').disabled=!review.length;$('reviewDialog').showModal();
};$('closeReview').onclick=()=>$('reviewDialog').close();
$('openImport').onclick=()=>{stopSpeech();$('input').value=lessons.map(r=>r.join(' | ')).join('\n');$('importStatus').textContent='';$('importDialog').showModal();};$('closeImport').onclick=()=>$('importDialog').close();
$('saveImport').onclick=()=>{
 const rows=$('input').value.trim().split('\n'),out=[];
 if(rows.length>50){$('importStatus').textContent='最多支持 50 句。';return;}
 for(let i=0;i<rows.length;i++){
  const parts=rows[i].split('|').map(s=>s.trim());const en=normalizeSentence(parts[0]||'');const row=[en,parts[1]];
  if(parts.length!==2||!validRow(row)){$('importStatus').textContent=`第 ${i+1} 行格式不合适：请用英文句子 | 中文，每句 2–12 个词，支持英文缩写及句末 . ? !。`;return;}
  out.push(row);
 }
 lessons=out;setRoom('custom');saveLocal('croc-room-v1',room);saveLocal(LESSON_KEY,out);$('importDialog').close();restart();
};
$('default').onclick=()=>{lessons=DEFAULT.map(r=>[...r]);setRoom('home');saveLocal('croc-room-v1',room);saveLocal(LESSON_KEY,lessons);$('importDialog').close();restart();};
// Dialog cancellation and backgrounding should stop speech without changing learning records.
for(const id of ['importDialog','reviewDialog','finish'])$(id).addEventListener('close',stopSpeech);
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopSpeech();});
for(let i=0;i<20;i++){const b=document.createElement('i'),size=15+Math.random()*30;Object.assign(b.style,{left:Math.random()*92+'%',bottom:Math.random()*30+'%',width:size+'px',height:size+'px',animationDelay:Math.random()*-2+'s'});$('foam').append(b);}
for(let i=0;i<12;i++){const b=document.createElement('i');b.style.left=(30+Math.random()*58)+'%';b.style.animationDelay=i*.25+'s';$('bubbles').append(b);}
if(!speechAvailable){for(const id of ['readSentence','slowRead','speechToggle'])$(id).disabled=true;}
$('roomPack').onchange=e=>{setRoom(e.target.value);saveLocal('croc-room-v1',room);restart()};
showStorageStatus();start();
