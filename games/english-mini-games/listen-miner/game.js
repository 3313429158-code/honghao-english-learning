'use strict';
const $=id=>document.getElementById(id);
const DEFAULT=[['apple','苹果'],['banana','香蕉'],['cat','猫'],['dog','狗'],['book','书'],['chair','椅子'],['bread','面包'],['water','水'],['flower','花'],['school','学校'],['monkey','猴子'],['river','河流'],['pencil','铅笔'],['milk','牛奶'],['orange','橙子'],['bird','鸟']];
const KEYS={words:'listen-miner-words-v1',review:'listen-miner-review-v1',gems:'listen-miner-gems-v1'};
const COLORS=[['#73dcc8','#2e8e94','#b7ffee'],['#b4a3f4','#6658ac','#e0d5ff'],['#efc16d','#ab793e','#ffe6a5'],['#ea9fae','#a95d80','#ffd9e5'],['#78cce3','#3a7fb2','#c5f5ff'],['#91dba2','#447f70','#d0ffd3']];
const POSITIONS=[{x:190,y:313},{x:480,y:327},{x:767,y:310},{x:210,y:500},{x:487,y:508},{x:770,y:490}];
let storageOK=true;
function load(key,fallback){try{const raw=localStorage.getItem(key);return raw===null?fallback:JSON.parse(raw);}catch{storageOK=false;return fallback;}}
function save(key,value){try{localStorage.setItem(key,JSON.stringify(value));}catch{storageOK=false;}storageNote();}
function storageNote(){$('storageNote').textContent=storageOK?'':'浏览器暂时无法保存，当前仍能玩；关闭后记录可能丢失。';}
function validRow(r){return Array.isArray(r)&&r.length===2&&typeof r[0]==='string'&&typeof r[1]==='string'&&r[0].length<=28&&/^[a-z]+(?:['-][a-z]+)*(?: [a-z]+(?:['-][a-z]+)*){0,2}$/i.test(r[0])&&r[1].trim().length>0&&r[1].length<=12&&!/[\r\n<>]/.test(r[1]);}
function uniqueRows(rows){const ens=new Set(),zhs=new Set();return rows.every(r=>{const en=r[0].toLowerCase(),zh=r[1].trim();if(ens.has(en)||zhs.has(zh))return false;ens.add(en);zhs.add(zh);return true;});}
function idOf(row){return JSON.stringify([row[0].toLowerCase(),row[1]]);}
let saved=load(KEYS.words,null);
let deck=Array.isArray(saved)&&saved.length>=6&&saved.length<=100&&saved.every(validRow)&&uniqueRows(saved)?saved.map(r=>[...r]):DEFAULT.map(r=>[...r]);
let review=load(KEYS.review,[]);review=Array.isArray(review)?review.filter(r=>r&&validRow(r.row)&&Number.isFinite(r.misses)&&r.misses>=0).slice(0,500):[];
let gems=load(KEYS.gems,0);gems=Number.isSafeInteger(gems)&&gems>=0&&gems<1e8?gems:0;
let nextOffset=0;
let round=[],acquired=[],options=[],index=0,phase='intro',epoch=0,attempts=0,assisted=false,errors=0,isReview=false,fx=true,ctx=null;
let orderMode=false,pairHelped=false,pairChoices=[];
let speechSerial=0,readingMode=false,rigPoint={x:480,y:160};
const canSpeak='speechSynthesis' in window&&'SpeechSynthesisUtterance' in window;
const builtinAudio=new Set(DEFAULT.map(r=>r[0]));
const hasBuiltin=word=>builtinAudio.has(word.toLowerCase());
const audioPlayer=new Audio();audioPlayer.preload='auto';
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
function updateTotals(){$('gemTotal').textContent=gems;$('reviewBtn').textContent='错词回练 · '+review.length;}
function stopSpeech(){speechSerial++;audioPlayer.onended=null;audioPlayer.onerror=null;audioPlayer.pause();try{audioPlayer.currentTime=0;}catch{}if(canSpeak)window.speechSynthesis.cancel();$('listenBtn').classList.remove('playing');}
function fallbackReading(message){readingMode=true;if(phase==='listen'){assisted=true;if(orderMode)pairHelped=true;markReview('音频未播放，使用了文字线索');}$('modeLabel').textContent='看词挖宝';$('missionTitle').textContent='看英文，点中文矿石';$('missionDescription').textContent='英文在下面，找到对应的中文意思。';$('feedback').textContent='当前按看词找意思练习，可以慢慢看。';$('answerWord').hidden=false;$('answerWord').textContent=round[index][0];$('speechStatus').textContent=message;$('listenBtn').disabled=true;$('slowBtn').disabled=true;$('showWordBtn').disabled=true;}
function speak(word,allowFallback=true,rate=1,onDone){
 if(hasBuiltin(word)){
  stopSpeech();const serial=speechSerial,turn=epoch;let failed=false;
  const fail=()=>{if(failed||serial!==speechSerial||turn!==epoch)return;failed=true;$('listenBtn').classList.remove('playing');if(allowFallback&&phase==='listen')fallbackReading('音频暂未播放，先看英文找意思；重新开始后可再试。');else $('speechStatus').textContent='音频暂未播放，请点“再听一遍”重试。';};
  audioPlayer.playbackRate=rate;audioPlayer.preservesPitch=true;audioPlayer.volume=1;audioPlayer.src='audio/en-'+word.toLowerCase()+'.mp3?v=real-2';audioPlayer.onended=()=>{if(serial===speechSerial){$('listenBtn').classList.remove('playing');onDone?.();}};audioPlayer.onerror=fail;
  try{const p=audioPlayer.play();if(p&&p.then)p.then(()=>{if(serial===speechSerial)$('listenBtn').classList.add('playing');}).catch(fail);}catch{fail();}return;
 }
 if(!canSpeak){if(allowFallback)fallbackReading('当前浏览器不支持朗读，已切换为看词找意思。');return;}
 stopSpeech();const serial=speechSerial,turn=epoch;
 const u=new SpeechSynthesisUtterance(word);u.lang='en-US';u.rate=.85*rate;const voices=window.speechSynthesis.getVoices();u.voice=voices.find(v=>/^en-US$/i.test(v.lang))||voices.find(v=>/^en[-_]/i.test(v.lang))||null;
 u.onstart=()=>{if(serial===speechSerial)$('listenBtn').classList.add('playing');};u.onend=()=>{if(serial===speechSerial){$('listenBtn').classList.remove('playing');onDone?.();}};
 u.onerror=e=>{if(serial!==speechSerial||turn!==epoch||['interrupted','canceled'].includes(e.error))return;$('listenBtn').classList.remove('playing');if(allowFallback&&phase==='listen')fallbackReading('朗读暂未播放，先看英文找意思；也可以检查设备音量后重新开始。');else $('speechStatus').textContent='朗读暂未播放，请检查设备音量或稍后再试。';};
 try{window.speechSynthesis.speak(u);}catch{if(allowFallback)fallbackReading('朗读暂不可用，已切换为看词找意思。');}
}
function tone(ok=true){if(!fx)return;try{ctx=ctx||new(window.AudioContext||window.webkitAudioContext)();ctx.resume();[0,.11,.23].forEach((dt,i)=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=(ok?[587,740,880]:[293,246,220])[i];g.gain.setValueAtTime(.0001,ctx.currentTime+dt);g.gain.exponentialRampToValueAtTime(.075,ctx.currentTime+dt+.02);g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+dt+.19);o.connect(g).connect(ctx.destination);o.start(ctx.currentTime+dt);o.stop(ctx.currentTime+dt+.2);});}catch{}}
function crystalSVG(n){const [body,shade,light]=COLORS[n%COLORS.length];return `<svg viewBox="0 0 200 140" aria-hidden="true"><ellipse cx="100" cy="121" rx="83" ry="12" fill="#07152c" opacity=".5"/><path d="M19 53L56 17 130 20 178 63 153 116 44 122 13 83Z" fill="${body}" stroke="${light}" stroke-width="3"/><path d="M19 53L71 50 56 17M71 50L130 20 139 64 178 63M71 50L52 96 44 122M52 96L139 64 153 116M139 64L130 20" fill="none" stroke="${light}" stroke-opacity=".6" stroke-width="2"/><path d="M13 83L44 122 52 96 19 53ZM52 96L153 116 178 63 139 64Z" fill="${shade}" opacity=".58"/><path d="M56 17L71 50 130 20Z" fill="${light}" opacity=".4"/><path d="M38 53l11-10m8-8 5-4" stroke="#fffdf1" stroke-width="5" stroke-linecap="round" opacity=".7"/></svg>`;}
function setRig(x,y){rigPoint={x,y};const d=`M480 95L${x} ${y}`;$('rope').setAttribute('d',d);$('ropeShadow').setAttribute('d',d);$('claw').setAttribute('transform',`translate(${x} ${y})`);}
function poolFor(target){const all=[target,...deck,...DEFAULT,...review.map(r=>r.row)];const ens=new Set(),zhs=new Set(),out=[];for(const row of all){const en=row[0].toLowerCase();if(ens.has(en)||zhs.has(row[1]))continue;ens.add(en);zhs.add(row[1]);out.push(row);}return out;}
function makeOptions(target){const distractors=shuffle(poolFor(target).filter(r=>idOf(r)!==idOf(target))).slice(0,5);return shuffle([target,...distractors]);}
function renderOptions(){
 $('minerals').replaceChildren();options.forEach((row,i)=>{const b=document.createElement('button'),p=POSITIONS[i];b.className='mineral';b.style.setProperty('--x',p.x/960*100+'%');b.style.setProperty('--y',p.y/650*100+'%');b.style.setProperty('--glow',COLORS[i][0]+'99');b.innerHTML=crystalSVG(i);const label=document.createElement('span');label.className='mineral-label';label.textContent=row[1];if(row[1].length>6)label.style.fontSize='14px';b.append(label);b.setAttribute('aria-label','抓取'+row[1]+'矿石');b.disabled=phase!=='listen';b.onclick=()=>grab(i);$('minerals').append(b);});
}
function renderProgress(){
 $('progressLabel').textContent=phase==='intro'?'准备出发':`第 ${index+1} / ${round.length} 词`;
 $('progressTrack').replaceChildren();round.forEach((_,i)=>{const el=document.createElement('i');if(i<acquired.length)el.className='filled';$('progressTrack').append(el);});
 $('bagCount').textContent=acquired.length+' / '+round.length;$('bagItems').replaceChildren();round.forEach((_,i)=>{const b=document.createElement('div');b.className='bag-slot';if(acquired[i]){b.classList.add('found');const en=document.createElement('div');en.textContent=acquired[i].row[0];const zh=document.createElement('span');zh.textContent=acquired[i].row[1];en.append(zh);b.append(en);}else{b.textContent='◇';b.setAttribute('aria-label','待收集');}$('bagItems').append(b);});updateTotals();
}
function setControls(){
 const listening=phase==='listen',correct=phase==='correct';
 $('listenBtn').disabled=phase==='intro'||readingMode;$('slowBtn').disabled=phase==='intro'||readingMode;
 $('showWordBtn').disabled=!listening||readingMode;$('hintBtn').disabled=!listening;
 $('nextBtn').disabled=phase==='grabbing'||phase==='listen';
 $('nextBtn').textContent=phase==='intro'?'开始挖宝':correct?(index+1===round.length?'查看收获':'下一块矿石'):phase==='grabbing'?'钩爪出发中':'等你抓对这一块';
 [...$('minerals').children].forEach(b=>b.disabled=!listening);
}
function markReview(reason,wrong=false){const word=round[index];let r=review.find(r=>idOf(r.row)===idOf(word));if(!r){if(review.length>=500)review.shift();r={row:[...word],misses:0,reason};review.push(r);}if(wrong)r.misses++;r.reason=reason;save(KEYS.review,review);updateTotals();}
function markMastered(){if(attempts||assisted)return;review=review.filter(r=>idOf(r.row)!==idOf(round[index]));save(KEYS.review,review);updateTotals();}
function prepareQuestion(playAudio=true){
 epoch++;stopSpeech();readingMode=!canSpeak&&!hasBuiltin(round[index][0]);phase='listen';attempts=0;assisted=false;options=makeOptions(round[index]);
 if(orderMode){
  if(index%2===0){
   pairHelped=false;
   const targets=round.slice(index,index+2);
   pairChoices=shuffle([...targets,...options.filter(row=>!targets.some(t=>idOf(t)===idOf(row))).slice(0,4)]);
  }
  options=pairChoices;
  assisted=pairHelped;
 }
 $('cargo').hidden=true;$('cargo').replaceChildren();$('mineToast').className='mine-toast';setRig(480,160);
 $('modeLabel').textContent=isReview?'错词回练':'听词挖宝';$('missionTitle').textContent=orderMode?`先听两个词，抓第 ${1+index%2} 个`:'听到了哪个英文？';
 $('missionDescription').textContent=orderMode?'按来电顺序找矿石。要听回原顺序，可以再点一次播放。':'找到对应的中文矿石，点一下就能抓。';$('answerWord').hidden=true;$('answerWord').textContent='';$('speechStatus').textContent='';$('feedback').textContent='没听清可以重听，不用着急。';
 $('showWordBtn').textContent='显示英文';$('hintBtn').textContent='中文提示';$('startShade').hidden=true;
 renderOptions();renderProgress();setControls();if(readingMode)fallbackReading('现在按看词找意思练习，英语朗读取决于设备支持。');else if(playAudio)playCall();
}
function playCall(rate=1){
 if(orderMode&&phase==='listen'){
  const pair=round.slice(index-index%2,index-index%2+2),turn=epoch;
  speak(pair[0][0],true,rate,()=>{
   const finished=speechSerial;
   if(pair[1])setTimeout(()=>{if(turn===epoch&&speechSerial===finished&&phase==='listen')speak(pair[1][0],true,rate)},300);
  });
 }else speak(round[index][0],phase==='listen',rate);
}
function selectMine(relay){
 orderMode=relay;document.body.dataset.mine=relay?'violet':'classic';
 $('caveName').textContent=relay?'✦ 紫晶矿脉':'✦ 星光矿洞';
 $('mineSingle').setAttribute('aria-pressed',String(!relay));
 $('minePair').setAttribute('aria-pressed',String(relay));
 startRound(relay?shuffle([...DEFAULT]):deck);
}
function startRound(rows=deck,mode=false,playAudio=true){
 if(mode){
  orderMode=false;document.body.dataset.mine='classic';
  $('caveName').textContent='✦ 星光矿洞';
  $('mineSingle').setAttribute('aria-pressed','true');$('minePair').setAttribute('aria-pressed','false');
 }

 epoch++;stopSpeech();if(rows===deck&&!mode){const count=Math.min(8,deck.length);round=Array.from({length:count},(_,i)=>[...deck[(nextOffset+i)%deck.length]]);nextOffset=(nextOffset+count)%deck.length;}else{round=rows.slice(0,orderMode?16:8).map(r=>[...r]);}index=0;acquired=[];errors=0;isReview=mode;readingMode=false;$('finishDialog').close();$('reviewDialog').close();prepareQuestion(playAudio);
}
function waitTween(from,to,duration,turn,cargo=false){
 const start=performance.now();duration=reduced()?100:duration;
 return new Promise(resolve=>{function frame(now){if(turn!==epoch){resolve(false);return;}const t=Math.min(1,(now-start)/duration),e=1-Math.pow(1-t,3),x=from.x+(to.x-from.x)*e,y=from.y+(to.y-from.y)*e;setRig(x,y);if(cargo){$('cargo').style.left=x/960*100+'%';$('cargo').style.top=(y+20)/650*100+'%';}if(t<1)requestAnimationFrame(frame);else resolve(true);}requestAnimationFrame(frame);});
}
async function grab(i){
 if(phase!=='listen')return;phase='grabbing';stopSpeech();setControls();const turn=epoch,p=POSITIONS[i],selected=options[i],word=round[index],correct=idOf(selected)===idOf(word),b=$('minerals').children[i];$('feedback').textContent='钩爪出发，看看抓到了什么……';
 const target={x:p.x,y:p.y-66};if(!await waitTween(rigPoint,target,480,turn))return;
 b.classList.add('used');$('cargo').innerHTML=crystalSVG(i);const lab=document.createElement('span');lab.className='cargo-label';lab.textContent=selected[1];$('cargo').append(lab);$('cargo').hidden=false;
 if(!await waitTween(target,{x:480,y:139},640,turn,true))return;
 $('cargo').hidden=true;
 if(correct){
  phase='correct';gems+=5;save(KEYS.gems,gems);markMastered();acquired.push({row:[...word],independent:attempts===0&&!assisted,assisted,misses:attempts});tone(true);$('mineToast').textContent='抓对啦！+5 宝石';$('mineToast').className='mine-toast show';
  $('missionTitle').textContent='这块宝石归你啦！';$('missionDescription').textContent='听一遍，再把这个词记住。';$('answerWord').hidden=false;$('answerWord').textContent=word[0]+' · '+word[1];$('feedback').textContent=assisted?'这次借助了提示，已经留下，下轮再独立试试。':attempts?'这次找对啦！这个词先留着，下轮再听一遍。':'独立抓对！单词已经装进收集袋。';
  b.classList.remove('used');b.classList.add('correct');renderProgress();setControls();
  if(orderMode&&index%2===0&&index+1<round.length){
   ++index;prepareQuestion(false);
   $('feedback').textContent='第一个抓对了。想想刚才第二个是什么，再抓一次。';
   return;
  }
  if(!readingMode&&!document.querySelector('dialog[open]'))setTimeout(()=>{if(turn===epoch&&phase==='correct'&&!document.querySelector('dialog[open]'))speak(word[0],false);},fx?520:0);
 }else{
  phase='listen';attempts++;errors++;markReview('抓错过，需要再听',true);b.classList.remove('used');b.classList.add('mistake');tone(false);$('missionTitle').textContent='这块先放回去';$('feedback').textContent=`这块是 ${selected[0]}（${selected[1]}）。再听目标词，选另一块试试。`;$('mineToast').textContent='再听一次，慢慢找';$('mineToast').className='mine-toast show';setControls();
 }
}
function finish(){
 stopSpeech();const independent=acquired.filter(r=>r.independent).length,help=acquired.filter(r=>r.assisted).length;
 $('roundSummary').textContent=`收集 ${acquired.length} 个单词，获得 ${acquired.length*5} 颗宝石。独立抓对 ${independent} 个，本轮抓错 ${errors} 次，${help} 个词用过提示。`;
 $('finishWords').replaceChildren();acquired.forEach(a=>{const span=document.createElement('span');span.textContent=a.row[0]+' · '+a.row[1];$('finishWords').append(span);});$('finishReview').hidden=review.length===0;$('finishDialog').showModal();
}
$('mineSingle').onclick=()=>selectMine(false);$('minePair').onclick=()=>selectMine(true);
$('startBtn').onclick=()=>startRound();$('nextBtn').onclick=()=>{if(phase==='intro'){startRound();return;}if(phase!=='correct')return;if(index+1===round.length){finish();return;}index++;prepareQuestion();};
$('listenBtn').onclick=()=>{if(phase==='intro'||readingMode)return;$('speechStatus').textContent='';playCall();};
$('slowBtn').onclick=()=>{if(phase==='intro'||readingMode)return;$('speechStatus').textContent='慢速播放 · 0.8倍';playCall(.8);};
$('showWordBtn').onclick=()=>{if(phase!=='listen')return;assisted=true;if(orderMode)pairHelped=true;markReview('显示过英文');$('answerWord').hidden=false;$('answerWord').textContent=round[index][0];$('showWordBtn').textContent='英文已显示';$('feedback').textContent='这次看英文找中文，下轮再只听声音试试。';};
$('hintBtn').onclick=()=>{if(phase!=='listen')return;assisted=true;if(orderMode)pairHelped=true;markReview('看过中文提示');$('feedback').textContent='目标的中文意思是“'+round[index][1]+'”。找找对应的矿石。';$('hintBtn').textContent='提示已给出';};
$('soundBtn').onclick=()=>{fx=!fx;$('soundBtn').textContent='音效 '+(fx?'开':'关');$('soundBtn').setAttribute('aria-pressed',String(fx));if(!fx&&ctx)ctx.suspend();};
$('restartBtn').onclick=()=>startRound(round,isReview);$('playAgain').onclick=()=>startRound(orderMode?shuffle([...DEFAULT]):deck);$('stayMine').onclick=()=>$('finishDialog').close();
function openReview(){stopSpeech();$('reviewList').replaceChildren();if(!review.length){const p=document.createElement('p');p.className='empty-review';p.textContent='还没有待回练的词，继续挖宝吧！';$('reviewList').append(p);}review.forEach(r=>{const row=document.createElement('div');row.className='review-row';const left=document.createElement('div'),en=document.createElement('strong'),zh=document.createElement('small'),right=document.createElement('span');en.textContent=r.row[0];zh.textContent=r.row[1];right.textContent=r.reason;left.append(en,zh);row.append(left,right);$('reviewList').append(row);});$('startReview').disabled=!review.length;$('reviewDialog').showModal();}
function startReview(){if(!review.length)return;startRound(review.map(r=>r.row),true);}
$('reviewBtn').onclick=openReview;$('closeReview').onclick=()=>$('reviewDialog').close();$('startReview').onclick=startReview;$('finishReview').onclick=startReview;
$('wordsBtn').onclick=()=>{stopSpeech();$('wordInput').value=deck.map(r=>r.join(' | ')).join('\n');$('importStatus').textContent='';$('wordsDialog').showModal();};$('closeWords').onclick=()=>$('wordsDialog').close();
$('applyWords').onclick=()=>{
 const lines=$('wordInput').value.split('\n'),out=[];for(let i=0;i<lines.length;i++){if(!lines[i].trim())continue;const parts=lines[i].split('|').map(s=>s.trim());if(parts.length!==2||!validRow(parts)){$('importStatus').textContent=`第 ${i+1} 行格式不合适：英文最多3个词、28字符，中文最多12字；中间用 | 分开。`;return;}out.push(parts);}
 if(out.length<6||out.length>100){$('importStatus').textContent='请填至少6组、最多100组单词。';return;}if(!uniqueRows(out)){$('importStatus').textContent='英文或中文意思有重复，请每个词保留一组，方便分辨矿石。';return;}
 deck=out;nextOffset=0;save(KEYS.words,deck);$('wordsDialog').close();startRound();
};$('resetWords').onclick=()=>{deck=DEFAULT.map(r=>[...r]);nextOffset=0;save(KEYS.words,deck);$('wordsDialog').close();startRound();};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopSpeech();});
// Start with a complete, visible mine. Audio begins only after a user starts.
round=deck.slice(0,8).map(r=>[...r]);options=makeOptions(round[0]);renderOptions();renderProgress();setControls();storageNote();
