"use strict";

const storeKey = 'dream-island-story-86-v1';
const $ = id=>document.getElementById(id);
const total = Object.values(limits).reduce((sum,count)=>sum+count,0);
const practice = ['words','train','grammar','talk'];
const allSpots = stations.map(station=>station.id);

function newRound(mode) {
  const work = { words:{pick:null}, train:{cars:[]}, grammar:{values:[null,null,null],wire:0,wrong:[]}, talk:{turn:0,pick:null} };
  return { ...work[mode],done:false,missed:false,message:'',tone:'' };
}

function newDeck(mode) {
  return { index:0,retry:false,solved:{},errors:{},work:newRound(mode) };
}

function restore() {
  const empty={decks:Object.fromEntries(practice.map(mode=>[mode,newDeck(mode)])),
    writing:{selected:0,active:0,drafts:prompts.map(()=>['','','']),published:{}}};
  try {
    const data=JSON.parse(localStorage.getItem(storeKey));
    if (data?.writing?.drafts?.length===prompts.length && practice.every(mode=>data.decks?.[mode]?.work &&
      Number.isInteger(data.decks[mode].index) && data.decks[mode].index>=0 && data.decks[mode].index<limits[mode])) return data;
  } catch {
    // Continue with a clean session when storage cannot be read.
  }
  return empty;
}

let state=restore();
let exampleOpen=false;
let speech;
let postcardText='';
const atlas=new Image();
atlas.src='assets/objects.webp';
atlas.addEventListener('load',drawVisibleObjects);

function save() {
  try { localStorage.setItem(storeKey,JSON.stringify(state)); }
  catch { /* The current tab can keep working without persistent storage. */ }
}

function mode() {
  const name=location.hash.slice(1);
  return allSpots.includes(name)?name:'map';
}

function completed(name) {
  return Object.keys(name==='write'?state.writing.published:state.decks[name].solved).length;
}

function updateProgress() {
  $('progress').textContent=allSpots.reduce((sum,name)=>sum+completed(name),0)+' / '+total;
}

function deck() { return state.decks[mode()]; }

function esc(value) {
  return String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
}

function art(scene,cls='scene-art') {
  return '<img class="'+cls+'" src="assets/'+scene+'.webp" alt="">';
}

function cue(text,tone='') {
  const box=$('message');
  if (!box) return;
  box.textContent=text;
  box.dataset.tone=tone;
}

function speaker(label='▶ 朗读') {
  return '<button class="listen" type="button" data-action="speak">'+label+'</button>';
}

function mapView() {
  const cards=stations.map(station=>'<a class="landmark" href="#'+station.id+'" style="--x:'+station.x+'%;--y:'+station.y+'%"><strong>'+
    station.title+'</strong><small>'+station.kind+' · '+completed(station.id)+' / '+limits[station.id]+'</small></a>').join('');
  const mobile=stations.map(station=>'<a href="#'+station.id+'">'+art(station.art)+
    '<strong>'+station.title+'</strong><small>'+station.kind+' · '+completed(station.id)+' / '+limits[station.id]+'</small></a>').join('');
  return '<section class="map">'+art('map','map-art')+'<div class="map-shade"></div><header class="map-title"><h1>浮光梦岛</h1>'+
    '<p>在五座岛上玩英语，最后写下你的梦岛故事。</p></header>'+cards+'</section><nav class="map-mobile" aria-label="五座岛">'+mobile+'</nav>';
}

function modeBar(name) {
  const active=state.decks[name];
  const pending=active?Object.keys(active.errors).length:0;
  return '<nav class="mode-bar" aria-label="当前岛屿"><a class="back" href="#">‹ 返回梦岛</a>'+
    (pending?'<button class="secondary study" data-action="retry">'+(active.retry?'回到主练':'错题回练 '+pending)+'</button>':'')+
    '<span class="counter">'+(active?(active.retry?'回练 · ':'')+(active.index+1)+' / '+limits[name]:completed('write')+' / '+limits.write+' 篇')+
    '</span></nav>';
}

function feedbackHtml(active,initial) {
  return '<p class="feedback" id="message" role="status" data-tone="'+active.work.tone+'">'+esc(active.work.message||initial)+'</p>';
}

function resultButton(active,actionText,action,disabled=false) {
  const next=active.retry?'继续回练':active.index===limits[mode()]-1?'返回梦岛':'下一关';
  return active.work.done?'<button class="primary" data-action="next">'+next+' →</button>'
    : '<button class="primary" data-action="'+action+'" '+(disabled?'disabled':'')+'>'+actionText+'</button>';
}

function wordChoices(active) {
  const indexes=words.map((_,i)=>i).filter(i=>i!==active.index);
  const picked=shuffled(indexes,281+active.index*33+(active.retry?121:0)).slice(0,3);
  return shuffled([active.index,...picked],109+active.index*12+(active.retry?23:0));
}

function sceneForWords(active) {
  const [word,meaning,clue]=words[active.index];
  const clueMode=active.index%2===1;
  const title=active.work.done?word:clueMode?'读线索，找物品':word;
  const body=active.work.done?meaning:clueMode?clue:'点一下对应的物品。';
  const cards=wordChoices(active).map(id=>{
    const picked=active.work.pick===id;
    return '<button class="item-card'+(picked?(active.work.done?' good':' wrong'):'')+'" data-action="word" data-value="'+id+
      '" aria-label="'+words[id][1]+'" '+(active.work.done?'disabled':'')+'><canvas data-object="'+id+'" width="200" height="200" aria-hidden="true"></canvas></button>';
  }).join('');
  return '<section class="scene vocab">'+art('grove')+'<div class="word-prompt"><h1 lang="'+(title===word?'en':'zh')+'">'+title+'</h1><p lang="'+
    (clueMode&&!active.work.done?'en':'zh')+'">'+body+'</p><div class="native-bar">'+speaker(clueMode&&!active.work.done?'▶ 听线索':'▶ 听单词')+
    '</div></div><div class="object-line">'+cards+'</div><div class="vocab-result">'+feedbackHtml(active,'从四件物品中挑一件。')+
    (active.work.done?resultButton(active):'')+'</div></section>';
}

function drawVisibleObjects() {
  if(!atlas.complete || !atlas.naturalWidth)return;
  document.querySelectorAll('[data-object]').forEach(canvas=>{
    const n=Number(canvas.dataset.object);
    const size=atlas.naturalWidth/4,ctx=canvas.getContext('2d');
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(atlas,n%4*size,Math.floor(n/4)*size,size,size,0,0,canvas.width,canvas.height);
  });
}

function trainView(active) {
  const [meaning,parts]=trains[active.index], parked=active.work.cars;
  const route=parked.map((id,index)=>'<button class="car" lang="en" data-action="unhook" data-value="'+id+'" data-parked="'+index+
    '" '+(!active.work.done?'draggable="true"':'disabled')+' aria-label="取下 '+esc(parts[id])+'">'+esc(parts[id])+'</button>').join('');
  const order=shuffled(parts.map((_,i)=>i),593+active.index*21+(active.retry?72:0));
  const yard=order.map(id=>'<button type="button" class="phrase-chip" lang="en" data-action="car" data-value="'+id+'" '+(!active.work.done&&!parked.includes(id)?
    'draggable="true"':'disabled')+'>'+esc(parts[id])+'</button>').join('');
  return '<section class="scene train-hero">'+art('rail')+'<div><h1>拼句列车</h1><p>把车厢挂到轨道上，拼出这句话。</p><p class="note">'+meaning+'</p></div></section>'+
    '<section class="train-board"><div aria-label="当前列车" id="track" class="train-track'+(active.work.done?' departing':'')+'"><span class="engine">车头</span>'+route+'</div>'+
    '<div class="train-yard" aria-label="候选车厢">'+yard+'</div><p class="note">点车厢上车，再点一次可取下。也可以拖动调整顺序。</p>'+
    '<div class="check-row">'+feedbackHtml(active,'先选开头，再按顺序挂车厢。')+(active.work.done?speaker('▶ 听完整句'):'')+
    resultButton(active,'发车','train-check',parked.length!==parts.length)+'</div></section>';
}

function grammarView(active) {
  const level=circuits[active.index];
  const rows=level.lines.map(([line,target,tip],i)=>{
    const [before,after]=line.split('_'),selected=active.work.values[i],wrong=active.work.wrong.includes(i);
    return '<div class="line-row'+(wrong?' wrong':active.work.done?' valid':selected?' linked':'')+'"><span class="line-dot" aria-hidden="true"></span>'+
      '<div class="line-text" lang="en">'+esc(before)+'<button class="wire-socket" type="button" data-action="wire" data-value="'+i+
      '" aria-label="第 '+(i+1)+' 条线路，'+(selected||'空格')+'" aria-pressed="'+String(!active.work.done&&active.work.wire===i)+'" '+
      (active.work.done?'disabled':'')+'>'+(selected||'____')+'</button>'+esc(after)+(active.work.done?'<p class="note" lang="zh">'+esc(tip)+'</p>':'')+'</div></div>';
  }).join('');
  const choices=shuffled(level.choices,443*active.index+(active.retry?99:0)).map(word=>'<button class="phrase-chip" lang="en" data-action="plug" data-value="'+
    word+'" '+(active.work.done?'disabled':'draggable="true"')+'>'+word+'</button>').join('');
  return '<section class="scene circuit-hero">'+art('circuit')+'<div><h1>'+level.title+'</h1><p>把合适的词接进三条线路。</p></div></section>'+
    '<section class="circuit-board"><div>'+rows+'</div><div class="circuit-tray">'+choices+'</div><div class="check-row">'+
    feedbackHtml(active,'点一句里的空格，再给它接上合适的词。')+resultButton(active,'接通信号','grammar-check',active.work.values.some(value=>!value))+
    '</div></section>';
}

function talkView(active) {
  const call=calls[active.index];
  const bubbles=call.turns.map(([line,answers],i)=>{
    if(i>active.work.turn)return '';
    const me=active.work.done||i<active.work.turn?'<div class="bubble me"><strong>我的回话</strong><span lang="en">'+esc(answers[0])+'</span></div>':'';
    return '<div class="bubble"><strong>岛上来电</strong><span lang="en">'+esc(line)+'</span></div>'+me;
  }).join('');
  const turn=call.turns[Math.min(active.work.turn,call.turns.length-1)];
  const choiceIndexes=shuffled([0,1,2],84+active.index*49+active.work.turn*3+(active.retry?22:0));
  const choices=choiceIndexes.map(i=>'<button class="call-choice" lang="en" data-action="reply" data-value="'+i+'">'+esc(turn[1][i])+'</button>').join('');
  return '<section class="scene radio">'+art('radio')+'<h1>贝壳电台 · '+call.name+'</h1><div class="bubbles" aria-label="对话记录">'+bubbles+'</div>'+
    '<div class="controls"><div class="native-bar">'+speaker(active.work.done?'▶ 听完整对话':'▶ 听对方说')+
    (!active.work.done?'<span class="stats">第 '+(active.work.turn+1)+' / '+call.turns.length+' 轮</span>':'')+'</div>'+
    (!active.work.done?'<div class="call-bank">'+choices+'</div>':'')+'<div class="check-row">'+feedbackHtml(active,'选一句适合接下来的回话。')+
    (active.work.done?resultButton(active):'')+'</div></div></section>';
}

function writeView() {
  const data=state.writing, theme=prompts[data.selected];
  const topics=prompts.map((item,i)=>'<button class="topic" data-action="topic" data-value="'+i+'" aria-current="'+String(data.selected===i)+'">'+
    item.title+(data.published[i]?' ✓':'')+'</button>').join('');
  const beats=theme.beats.map((beat,i)=>'<section class="beat"><img src="assets/'+beat.art+'.webp" alt=""><h3><label for="beat-'+i+'">'+
    beat.title+'</label></h3><p>'+beat.question+'</p><button type="button" class="secondary" data-action="starter" data-value="'+i+'">用这个开头</button>'+
    '<textarea id="beat-'+i+'" data-beat="'+i+'" maxlength="1400" placeholder="'+esc(beat.start)+'…"></textarea></section>').join('');
  return '<section class="scene write-hero">'+art('journal')+'<div><h1>我的故事画册</h1><p>看图想开头、经过和结尾，写一篇自己的英文短故事。</p></div></section>'+
    '<nav class="topic-list" aria-label="作文主题">'+topics+'</nav><section class="story-sheet"><h2 lang="en">'+theme.english+'</h2><div class="scaffolds">'+
    '<strong class="stats">可用词组</strong>'+theme.bank.map(word=>'<button class="secondary" lang="en" data-action="phrase" data-value="'+esc(word)+'">'+
    esc(word)+'</button>').join('')+'</div><div class="beats">'+beats+'</div><div class="write-actions"><button class="primary" data-action="postcard">生成故事页</button>'+
    '<button class="secondary" data-action="example" aria-expanded="'+exampleOpen+'" aria-controls="sample">'+(exampleOpen?'收起范文':'展开范文')+
    '</button><p class="feedback" id="message" role="status">草稿自动保存。</p></div>'+
    '<div id="sample" class="example" lang="en" '+(exampleOpen?'':'hidden')+'>'+theme.example.map(para=>'<p>'+esc(para)+'</p>').join('')+'</div></section>';
}

function render() {
  const name=mode(),place=stations.find(station=>station.id===name);
  const views={words:sceneForWords,train:trainView,grammar:grammarView,talk:talkView,write:writeView};
  $('app').innerHTML=place?modeBar(name)+views[name](state.decks[name]):mapView();
  if(name==='write')state.writing.drafts[state.writing.selected].forEach((text,i)=>{ $('beat-'+i).value=text; });
  updateProgress();
  drawVisibleObjects();
}

function mistake(active,message) {
  active.work.missed=true;
  active.errors[active.index]=true;
  active.work.message=message;
  active.work.tone='wrong';
}

function complete(active,message) {
  if(active.work.done)return;
  active.work.done=true;
  if(active.retry){ if(!active.work.missed)delete active.errors[active.index]; }
  else active.solved[active.index]=true;
  active.work.message=message;
  active.work.tone='good';
}

function replaceRound(active,index,retry) {
  active.index=index;
  active.retry=retry;
  active.work=newRound(mode());
}

function firstUnfinished(active) {
  return Array.from({length:limits[mode()]},(_,i)=>i).find(index=>!active.solved[index])??0;
}

function reviewOrder(active) {
  return Object.keys(active.errors).map(Number).sort((a,b)=>a-b);
}

function returnToMain(active) {
  const saved=active.resume;
  if(saved){
    active.index=saved.index;
    active.work=saved.work;
    active.retry=false;
    delete active.resume;
  } else replaceRound(active,firstUnfinished(active),false);
}

function retry(active) {
  if(active.retry)returnToMain(active);
  else {
    const target=reviewOrder(active)[0];
    if(target!==undefined){
      active.resume={index:active.index,work:active.work};
      replaceRound(active,target,true);
    }
  }
}

function nextRound(active) {
  if(!active.work.done)return;
  if(active.retry){
    const target=reviewOrder(active).find(index=>index!==active.index);
    if(target===undefined)returnToMain(active);
    else replaceRound(active,target,true);
  } else if(active.index+1<limits[mode()]){
    replaceRound(active,active.index+1,false);
  } else {
    location.hash='';
  }
}

function clearCue(active) {
  active.work.tone='';
  active.work.message='';
}

function addCar(active,index,target) {
  if(active.work.done || !trains[active.index][1][index])return;
  const cars=active.work.cars;
  if(target===undefined&&cars.includes(index))return;
  if(target===index)return;
  if(cars.includes(index))cars.splice(cars.indexOf(index),1);
  const position=target===undefined?cars.length:cars.indexOf(target);
  cars.splice(position<0?cars.length:position,0,index);
  clearCue(active);
}

function plug(active,word,index=active.work.wire) {
  if(active.work.done||!circuits[active.index].choices.includes(word)||index<0||index>=3)return;
  active.work.values[index]=word;
  active.work.wrong=active.work.wrong.filter(i=>i!==index);
  const open=active.work.values.findIndex(value=>!value);
  active.work.wire=open<0?index:open;
  clearCue(active);
}

function insertText(text,index) {
  const field=$('beat-'+index);
  const data=state.writing;
  data.active=index;
  const start=field.selectionStart,end=field.selectionEnd;
  const gap=start>0&&!/\s/.test(field.value[start-1])?' ':'';
  field.setRangeText(gap+text+' ',start,end,'end');
  data.drafts[data.selected][index]=field.value;
  save();
  field.focus();
  cue('草稿自动保存。');
}

function showPostcard() {
  const data=state.writing;
  const prompt=prompts[data.selected];
  const paragraphs=data.drafts[data.selected].map(p=>p.trim());
  const missing=paragraphs.findIndex((p,i)=>!p||p===prompt.beats[i].start);
  if(missing>=0){
    cue('第 '+(missing+1)+' 格还缺一小段。试着把想说的写完整。','wrong');
    $('beat-'+missing).focus();
    return;
  }
  data.published[data.selected]=true;
  save();
  postcardText=prompt.english+'\n\n'+paragraphs.join('\n\n');
  $('postcard-title').textContent=prompt.title;
  const title=document.createElement('h3');
  title.textContent=prompt.english;
  const items=paragraphs.map(text=>{
    const p=document.createElement('p');
    p.textContent=text;
    return p;
  });
  $('postcard-body').replaceChildren(title,...items);
  updateProgress();
  cue('故事页已经保存。','good');
  $('postcard').showModal();
}

function openLog() {
  const n=allSpots.reduce((sum,name)=>sum+completed(name),0);
  $('summary').textContent='已完成 '+n+' / '+total+' 项，点岛名可接着练。';
  const nodes=stations.map(station=>{
    const row=document.createElement('div');
    row.className='log-row';
    const a=document.createElement('a');
    a.href='#'+station.id;
    a.textContent=station.title;
    a.addEventListener('click',()=>$('log').close());
    const count=document.createElement('span');
    count.textContent=completed(station.id)+' / '+limits[station.id];
    row.append(a,count);
    return row;
  });
  $('log-rows').replaceChildren(...nodes);
  $('log').showModal();
}

function stopSpeech() {
  if(speech){
    speech=undefined;
    speechSynthesis.cancel();
  }
}

function speak() {
  const current=mode(),active=deck();
  if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return cue('这台设备暂时无法朗读，可以继续看屏幕。');
  stopSpeech();
  let phrase;
  if(current==='words')phrase=words[active.index][active.index%2===1&&!active.work.done?2:0];
  if(current==='train')phrase=trains[active.index][1].join(' ');
  if(current==='talk'){
    const call=calls[active.index];
    phrase=active.work.done?call.turns.map(([q,a])=>q+' '+a[0]).join(' '):call.turns[active.work.turn][0];
  }
  if(!phrase)return;
  const line=new SpeechSynthesisUtterance(phrase);
  const voice=speechSynthesis.getVoices().find(item=>item.lang.toLowerCase()==='en-us');
  line.lang='en-US';
  line.rate=.86;
  if(voice)line.voice=voice;
  speech=line;
  line.onend=()=>{if(speech===line)speech=undefined;};
  line.onerror=()=>{
    if(speech===line){speech=undefined;cue('这台设备暂时无法朗读，可以继续看屏幕。');}
  };
  speechSynthesis.speak(line);
}

const practiceActions={
  word(active,value){
    if(active.work.done)return;
    const index=Number(value);
    active.work.pick=index;
    if(index===active.index)complete(active,'找到了！'+words[index][0]+' 是'+words[index][1]+'。');
    else mistake(active,'刚才点的是'+words[index][1]+'。再看看英文线索。');
  },
  car(active,value){addCar(active,Number(value));},
  unhook(active,value){
    if(active.work.done)return;
    active.work.cars=active.work.cars.filter(id=>id!==Number(value));
    clearCue(active);
  },
  'train-check'(active){
    const [,parts,tip]=trains[active.index];
    if(active.work.done||parts.length!==active.work.cars.length)return;
    if(active.work.cars.every((id,i)=>id===i))complete(active,tip);
    else mistake(active,'再找一下主语和动词的位置，检查开头和句末。');
  },
  wire(active,value){
    if(!active.work.done)active.work.wire=Number(value);
  },
  plug(active,value){plug(active,value);},
  'grammar-check'(active){
    if(active.work.done||active.work.values.some(value=>!value))return;
    active.work.wrong=circuits[active.index].lines.flatMap(([,answer],i)=>active.work.values[i]===answer?[]:[i]);
    if(active.work.wrong.length)mistake(active,'第 '+active.work.wrong.map(i=>i+1).join('、')+' 条线路还要换词。回去看看句子里的线索。');
    else complete(active,'三条线路接通了！每句下面有理由。');
  },
  reply(active,value){
    if(active.work.done)return;
    const [,,tip]=calls[active.index].turns[active.work.turn];
    if(Number(value)!==0)mistake(active,'再听听对方在问什么。'+tip);
    else if(active.work.turn+1===calls[active.index].turns.length)complete(active,tip);
    else{
      active.work.turn++;
      active.work.message=tip;
      active.work.tone='good';
    }
  },
  retry,
  next:nextRound,
};

$('app').addEventListener('click',event=>{
  const button=event.target.closest('[data-action]');
  if(!button||button.disabled)return;
  const {action,value}=button.dataset;
  if(action==='speak'){speak();return;}
  if(action==='postcard'){showPostcard();return;}
  if(action==='phrase'){insertText(value,state.writing.active);return;}
  if(action==='starter'){
    const i=Number(value),field=$('beat-'+i);
    if(field.value.trim()){field.focus();cue('这一格已有内容，可以接着写。');}
    else insertText(prompts[state.writing.selected].beats[i].start,i);
    return;
  }
  const current=mode();
  if(action==='topic'){
    state.writing.selected=Number(value);
    state.writing.active=0;
    exampleOpen=false;
  } else if(action==='example'){
    exampleOpen=!exampleOpen;
  } else if(practiceActions[action]){
    const active=deck();
    practiceActions[action](active,value);
  } else return;
  save();
  render();
  if(event.detail===0){
    const target=Array.from($('app').querySelectorAll('[data-action]')).find(node=>
      node.dataset.action===action&&node.dataset.value===value&&!node.disabled);
    if(target)target.focus({preventScroll:true});
    else {
      const title=$('app').querySelector('h1');
      if(title){title.tabIndex=-1;title.focus({preventScroll:true});}
    }
  }
});

$('app').addEventListener('focusin',event=>{
  if(event.target.matches('[data-beat]'))state.writing.active=Number(event.target.dataset.beat);
});
$('app').addEventListener('input',event=>{
  if(!event.target.matches('[data-beat]'))return;
  const data=state.writing;
  data.drafts[data.selected][Number(event.target.dataset.beat)]=event.target.value;
  save();
  cue('草稿自动保存。');
});

$('app').addEventListener('dragstart',event=>{
  const chip=event.target.closest('[draggable="true"]');
  if(!chip)return;
  if(mode()==='train')event.dataTransfer.setData('text/plain','train:'+chip.dataset.value);
  if(mode()==='grammar')event.dataTransfer.setData('text/plain','grammar:'+chip.dataset.value);
});
$('app').addEventListener('dragover',event=>{
  const target=mode()==='train'?event.target.closest('#track'):mode()==='grammar'?event.target.closest('.wire-socket'):null;
  if(target&&!deck().work.done)event.preventDefault();
});
$('app').addEventListener('drop',event=>{
  const [kind,value]=event.dataTransfer.getData('text/plain').split(':');
  if(kind!==mode())return;
  if(kind==='train'&&event.target.closest('#track')){
    const to=event.target.closest('[data-parked]');
    addCar(deck(),Number(value),to?Number(to.dataset.value):undefined);
  } else if(kind==='grammar'&&event.target.closest('.wire-socket')){
    plug(deck(),value,Number(event.target.closest('.wire-socket').dataset.value));
  } else return;
  event.preventDefault();
  save();
  render();
});
$('log-button').addEventListener('click',openLog);
$('download').addEventListener('click',()=>{
  if(!postcardText)return;
  const url=URL.createObjectURL(new Blob([postcardText],{type:'text/plain;charset=utf-8'}));
  const a=document.createElement('a');
  a.href=url;
  a.download='my-dream-island-story.txt';
  a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
});
window.addEventListener('hashchange',()=>{
  stopSpeech();
  exampleOpen=false;
  render();
  window.scrollTo(0,0);
});
window.addEventListener('storage',event=>{
  if(event.key!==storeKey)return;
  state=restore();
  render();
});
render();
