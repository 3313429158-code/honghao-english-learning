"use strict";

const storageKey = 'hidden-english-house-84-v1';
const $ = id=>document.getElementById(id);
const mobile = window.matchMedia('(max-width: 620px)');
let hintOpen = false;
let speaking;

function restore() {
  const clean = { current:{room:0,index:0,review:false},main:{},variants:{},cleared:{} };
  try {
    const data = JSON.parse(localStorage.getItem(storageKey));
    const view = data?.current;
    if (view && Number.isInteger(view.room) && rooms[view.room] &&
        Number.isInteger(view.index) && view.index>=0 && view.index<perRoom &&
        data.main && data.variants && data.cleared) return data;
  } catch {
    // Continue in the current tab if browser storage is unavailable.
  }
  return clean;
}

let state = restore();
const spriteImages = ['home-props','room-props'].map(name=>{
  const image = new Image();
  image.addEventListener('load',paintObjects);
  image.src = 'assets/'+name+'.webp';
  return image;
});

function save() {
  try { localStorage.setItem(storageKey,JSON.stringify(state)); }
  catch { /* Playing in this tab does not require persistent storage. */ }
}

function keyFor(room,index){ return room+'-'+index; }
function activeKey(){ return keyFor(state.current.room,state.current.index); }

function job() {
  const {room,index,review} = state.current;
  return order(room,index,review?(state.variants[activeKey()]?.round??0)+1:0);
}

function blank(round=0) {
  return { open:null,seen:[],found:[],wrong:null,missed:false,usedHint:false,done:false,round };
}

function record() {
  const bank = state.current.review?state.variants:state.main;
  return bank[activeKey()]??=blank();
}

function pending() {
  return Object.entries(state.main).filter(([key,item])=>
    (item.missed||item.usedHint)&&!state.cleared[key]).map(([key])=>key)
    .sort((a,b)=>a.localeCompare(b,'en',{numeric:true}));
}

function updateCounts() {
  const done = Object.values(state.main).filter(item=>item.done).length;
  const todo = pending().length;
  $('total').textContent = done+' / '+totalMissions;
  $('pending').textContent = todo;
  $('review').hidden = !todo||state.current.review;
}

function objectCanvas(id,size=150) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  canvas.dataset.object = id;
  canvas.setAttribute('aria-hidden','true');
  return canvas;
}

function paintObjects() {
  document.querySelectorAll('[data-object]').forEach(canvas=>{
    const id=Number(canvas.dataset.object);
    const image=spriteImages[Math.floor(id/12)], n=id%12;
    if(!image?.complete||!image.naturalWidth)return;
    const side=image.naturalWidth/4;
    const ctx=canvas.getContext('2d');
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.drawImage(image,n%4*side,Math.floor(n/4)*side,side,side,0,0,canvas.width,canvas.height);
  });
}

function paintDoors(room,item) {
  const nodes=rooms[room].doors.map((door,index)=>{
    const button=document.createElement('button');
    button.type='button';
    button.className='door';
    button.style.setProperty('--x',door.x+'%');
    button.style.setProperty('--y',door.y+'%');
    button.dataset.index=index;
    button.dataset.visited=item.seen.includes(index)?'yes':'no';
    button.setAttribute('aria-expanded',String(item.open===index));
    button.setAttribute('aria-controls','drawer');
    button.disabled=item.done;
    const pin=document.createElement('span');
    pin.className='pin';
    pin.setAttribute('aria-hidden','true');
    button.append(pin,door.name);
    button.addEventListener('click',()=>inspect(index));
    return button;
  });
  $('hotspots').replaceChildren(...nodes);
}

function paintDrawer(room,current,item,animate=false) {
  const drawer=$('drawer');
  drawer.hidden=item.open===null;
  drawer.classList.toggle('reveal',animate);
  if(item.open===null)return;
  $('drawer-name').textContent=rooms[room].doors[item.open].name+'里';
  const stillHere=current.slots[item.open].filter(id=>!item.found.includes(id));
  const cards=stillHere.map(id=>{
    const button=document.createElement('button');
    button.type='button';
    button.className='item';
    button.classList.toggle('wrong',item.wrong===id);
    button.setAttribute('aria-label',objects[id][1]);
    button.dataset.id=id;
    button.disabled=item.done;
    button.append(objectCanvas(id));
    button.addEventListener('click',()=>collect(id));
    return button;
  });
  $('object-tray').replaceChildren(...cards);
  $('empty').hidden=cards.length>0;
}

function paintBasket(current,item) {
  $('found-count').textContent=item.found.length+' / '+current.targets.length;
  $('finds').replaceChildren(...item.found.map(id=>{
    const token=document.createElement('span');
    token.className='find';
    token.lang='en';
    token.append(objectCanvas(id,80),objects[id][0]);
    return token;
  }));
  const {room,index,review}=state.current;
  const next=review?'完成回练':index<perRoom-1?'下一张寻物单':room<rooms.length-1?'去下一间房':'查看房间记录';
  $('advance').firstChild.textContent=next+' ';
  $('advance').hidden=!item.done;
  message(item);
}

function message(item) {
  const box=$('feedback');
  box.dataset.tone=item.wrong!==null?'wrong':item.found.length?'good':'';
  if(item.done) {
    const names=item.found.map(id=>objects[id][0]).join(' · ');
    const note=state.current.review&&!item.missed&&!item.usedHint?' 已从回练移出。':'';
    box.textContent='寻物单完成。'+names+' 已放进篮子。'+note;
  } else if(item.wrong!==null) {
    const [name,meaning]=objects[item.wrong];
    box.textContent='这是 '+name+'（'+meaning+'）。再对照寻物单看看。';
  } else if(item.found.length) {
    box.textContent='已经找到 '+objects[item.found.at(-1)][0]+'。再找寻物单上的另一件。';
  } else if(item.open!==null) {
    box.textContent='看看打开的地方，有你要找的东西吗？';
  } else {
    box.textContent='先点房间里的柜门、抽屉或收纳盒。';
  }
}

function paintHint(current) {
  $('hint-card').textContent=current.hint;
  $('hint-card').hidden=!hintOpen;
  $('hint').setAttribute('aria-expanded',String(hintOpen));
  $('hint').textContent=hintOpen?'收起提示':'词义提示';
}

function render(animate=false) {
  const {room,index,review}=state.current, current=job(), item=record();
  const key=rooms[room];
  $('room-state').textContent=key.name+(review?' · 换位置回练':' · 第 '+(index+1)+' / '+perRoom+' 张');
  $('kind').textContent=current.kind;
  $('clue').textContent=current.text;
  const src='assets/'+key.art+'.webp';
  if($('scene').getAttribute('src')!==src)$('scene').src=src;
  $('scene').alt=key.name+'的微缩房间';
  paintDoors(room,item);
  paintDrawer(room,current,item,animate);
  paintBasket(current,item);
  paintHint(current);
  paintObjects();
  updateCounts();
  save();
}

function inspect(index) {
  const item=record();
  if(item.done)return;
  item.open=item.open===index?null:index;
  if(item.open!==null&&!item.seen.includes(index))item.seen.push(index);
  item.wrong=null;
  render(item.open!==null);
  if(item.open!==null&&mobile.matches)$('drawer').scrollIntoView({block:'nearest'});
  if(item.open!==null&&!mobile.matches)$('object-tray').querySelector('button')?.focus({preventScroll:true});
  if(item.open===null)$('hotspots').querySelector('[data-index="'+index+'"]')?.focus({preventScroll:true});
}

function collect(id) {
  const item=record(),current=job();
  if(item.done||item.open===null||item.found.includes(id)||!current.slots[item.open].includes(id))return;
  if(!current.targets.includes(id)) {
    item.wrong=id;
    item.missed=true;
  } else {
    item.wrong=null;
    item.found.push(id);
    item.done=item.found.length===current.targets.length;
    if(state.current.review&&item.done&&!item.missed&&!item.usedHint)state.cleared[activeKey()]=true;
  }
  render();
  if(item.done)$('advance').focus({preventScroll:true});
  else if(item.wrong!==null)$('object-tray').querySelector('[data-id="'+id+'"]')?.focus({preventScroll:true});
}

function go(room,index,review=false) {
  stopSpeech();
  hintOpen=false;
  $('audio-status').hidden=true;
  state.current={room,index,review};
  render();
}

function openRoom(room) {
  const start=Array.from({length:perRoom},(_,index)=>index).find(index=>!state.main[keyFor(room,index)]?.done);
  if($('room-dialog').open)$('room-dialog').close();
  go(room,start??perRoom-1);
  window.scrollTo(0,0);
}

function openRoomList() {
  $('room-list').replaceChildren(...rooms.map((room,index)=>{
    const button=document.createElement('button');
    button.type='button';
    button.className='room-choice';
    const image=document.createElement('img');
    image.src='assets/'+room.art+'.webp';
    image.alt='';
    const title=document.createElement('strong');
    title.textContent=room.name;
    const done=Object.entries(state.main).filter(([key,item])=>key.startsWith(index+'-')&&item.done).length;
    const count=document.createElement('small');
    count.textContent=done+' / '+perRoom+' 张寻物单';
    button.append(image,title,count);
    button.addEventListener('click',()=>openRoom(index));
    return button;
  }));
  $('room-dialog').showModal();
}

function reviewAt(key) {
  const [room,index]=key.split('-').map(Number);
  const prior=state.variants[key];
  if(prior?.done&&!state.cleared[key])state.variants[key]=blank(prior.round+1);
  go(room,index,true);
}

function startReview() {
  const first=pending()[0];
  if(!first)return;
  if(!state.current.review)state.returnTo={...state.current};
  reviewAt(first);
  window.scrollTo(0,0);
}

function advance() {
  if(!record().done)return;
  const {room,index,review}=state.current;
  if(review) {
    const next=pending().find(key=>key!==activeKey());
    if(next)reviewAt(next);
    else {
      const previous=state.returnTo??{room,index};
      delete state.returnTo;
      go(previous.room,previous.index);
    }
  } else if(index+1<perRoom)go(room,index+1);
  else if(room+1<rooms.length)openRoom(room+1);
  else {
    openRoomList();
    return;
  }
  window.scrollTo(0,0);
}

function stopSpeech() {
  if(speaking) {
    speaking=undefined;
    window.speechSynthesis.cancel();
  }
}

function audioUnavailable() {
  $('audio-status').textContent='这台设备暂时无法朗读，可以看屏幕上的英文继续找。';
  $('audio-status').hidden=false;
}

function listen() {
  if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return audioUnavailable();
  stopSpeech();
  $('audio-status').hidden=true;
  const utterance=new SpeechSynthesisUtterance(job().text);
  const voice=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase()==='en-us');
  utterance.lang='en-US';
  utterance.rate=.87;
  if(voice)utterance.voice=voice;
  speaking=utterance;
  utterance.onend=()=>{if(speaking===utterance)speaking=undefined;};
  utterance.onerror=()=>{
    if(speaking===utterance){speaking=undefined;audioUnavailable();}
  };
  speechSynthesis.speak(utterance);
}

$('close').addEventListener('click',()=>{
  const item=record(),at=item.open;
  item.open=null;
  item.wrong=null;
  render();
  $('hotspots').querySelector('[data-index="'+at+'"]')?.focus({preventScroll:true});
});
$('hint').addEventListener('click',()=>{
  const item=record();
  hintOpen=!hintOpen;
  if(hintOpen&&!item.done)item.usedHint=true;
  paintHint(job());
  updateCounts();
  save();
});
$('listen').addEventListener('click',listen);
$('review').addEventListener('click',startReview);
$('advance').addEventListener('click',advance);
$('rooms-button').addEventListener('click',openRoomList);
window.addEventListener('storage',event=>{
  if(event.key!==storageKey)return;
  stopSpeech();
  state=restore();
  hintOpen=false;
  $('audio-status').hidden=true;
  render();
});
render();
