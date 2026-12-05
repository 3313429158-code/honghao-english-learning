"use strict";

const storageKey='tense-portal-85-v1';
const $=id=>document.getElementById(id);
const narrow=window.matchMedia('(max-width: 740px)');

function restore() {
  const empty={current:{level:0,index:0,review:false},main:{},variants:{},cleared:{}};
  try {
    const parsed=JSON.parse(localStorage.getItem(storageKey)),at=parsed?.current;
    if(at && Number.isInteger(at.level) && Number.isInteger(at.index) && lessons[at.level]?.[at.index] &&
      parsed.main && parsed.variants && parsed.cleared)return parsed;
  } catch {
    // The game is playable even when storage is unavailable.
  }
  return empty;
}

let state=restore();
let hintVisible=false;
const preloads=moments.map(({id})=>{
  const image=new Image();
  image.src='assets/'+id+'.webp';
  return image;
});

function persist() {
  try{localStorage.setItem(storageKey,JSON.stringify(state));}
  catch{ /* Keep the current tab usable without browser storage. */ }
}

function keyFor(level,index){return level+'-'+index;}
function keyNow(){return keyFor(state.current.level,state.current.index);}

function currentMission(){
  const {level,index,review}=state.current;
  return mission(level,index,review?(state.variants[keyNow()]?.round??0)+1:0);
}

function fresh(job,round=0) {
  return {point:job.source,step:0,drafts:job.targets.map(()=>''),accepted:job.targets.map(()=>null),
    issue:null,hadMistake:false,usedHint:false,done:false,round};
}

function attempt(job) {
  const bank=state.current.review?state.variants:state.main;
  return bank[keyNow()]??=fresh(job);
}

function pending(){
  return Object.entries(state.main).filter(([id,record])=>
    (record.hadMistake||record.usedHint)&&!state.cleared[id]).map(([id])=>id)
    .sort((a,b)=>a.localeCompare(b,'en',{numeric:true}));
}

function countProgress(){
  $('progress').textContent=Object.values(state.main).filter(record=>record.done).length+' / '+count;
  const remaining=pending().length;
  $('pending').textContent=remaining;
  $('review').hidden=!remaining||state.current.review;
}

const tickButtons=moments.map((time,index)=>{
  const button=document.createElement('button');
  button.type='button';
  button.className='stop';
  const english=document.createElement('span');
  english.lang='en';
  english.textContent=time.english;
  const chinese=document.createElement('span');
  chinese.textContent=time.chinese;
  const adverb=document.createElement('small');
  adverb.lang='en';
  adverb.textContent=time.example;
  button.append(english,chinese,adverb);
  button.addEventListener('click',()=>moveDial(index));
  $('stops').append(button);
  return button;
});

function scene(job,record){
  const time=moments[record.point], verified=Boolean(record.accepted[record.step]);
  const panel=$('chamber');
  panel.dataset.point=time.id;
  panel.dataset.solved=verified?'yes':'no';
  $('scene-name').textContent=job.item.name;
  $('phase-en').textContent=time.english;
  $('phase-cn').textContent=time.title;
  $('signal-text').textContent=verified?'已接通':'待接通';
  const src=job.illustrated?preloads[record.point].src:'assets/chamber.webp';
  if($('chamber-art').getAttribute('src')!==src)$('chamber-art').src=src;
  $('dial').value=record.point;
  $('dial').disabled=verified;
  $('dial').setAttribute('aria-valuetext',time.english+' · '+time.chinese);
  tickButtons.forEach((button,i)=>{
    button.disabled=verified;
    button.setAttribute('aria-pressed',String(i===record.point));
  });
}

function moveDial(point) {
  const job=currentMission(),record=attempt(job);
  if(!moments[point]||record.accepted[record.step])return;
  if(record.point!==point&&record.issue==='time')record.issue=null;
  record.point=point;
  scene(job,record);
  showFeedback(job,record);
  persist();
}

function renderStamps(job,record){
  $('stamps').hidden=!job.full;
  if(!job.full)return;
  $('stamps').replaceChildren(...job.targets.map((time,i)=>{
    const label=document.createElement('span');
    label.className='stamp';
    label.lang='en';
    label.dataset.ok=String(Boolean(record.accepted[i]));
    if(i===record.step)label.setAttribute('aria-current','step');
    label.textContent=(record.accepted[i]?'✓ ':'')+moments[time].english;
    return label;
  }));
}

function detail(job,record){
  const target=job.targets[record.step];
  if(job.full)return '把同一件事说三遍。现在拨到 '+moments[target].english+'（'+moments[target].chinese+'），写一句完整英文。';
  if(job.level===1)return '读下面的英文情境，先判断这件事在哪个时刻，再改动词。';
  return '把时间拨到 '+moments[target].english+'（'+moments[target].chinese+'），再改下面的动词部分。';
}

function feedback(text,tone=''){
  $('feedback').textContent=text;
  $('feedback').dataset.tone=tone;
}

function showFeedback(job,record){
  const target=job.targets[record.step],draft=record.drafts[record.step];
  if(record.accepted[record.step]){
    const tail=state.current.review&&record.done
      ? record.hadMistake||record.usedHint?' 这项还留在回练里。':' 独立完成，已从回练移出。'
      :'';
    feedback((record.done&&job.full?'三个时刻都接通了。 ':'')+ruleFor(job.item,target)+tail,'good');
  } else if(record.issue==='time'){
    const correction=job.level===1?'再读情境，找出动作已经结束、正在发生，还是还没开始。'
      :'先把时间拨到 '+moments[target].english+'，再核对句子。';
    feedback('传送门现在停在'+moments[record.point].chinese+'。'+correction,'wrong');
  } else if(record.issue==='grammar'){
    feedback(diagnose(draft,job.item,target,job.full),'wrong');
  } else {
    feedback(job.full?'写完整句子。可以加上和所选时刻一致的时间词。':'先拨时间，再改空格里的动词。');
  }
  $('answer').setAttribute('aria-invalid',String(record.issue==='grammar'));
}

function hintFor(job,record){
  const target=job.targets[record.step];
  $('hint-card').textContent=moments[target].english+'（'+moments[target].chinese+'）。'+ruleFor(job.item,target);
  $('hint-card').hidden=!hintVisible;
  $('hint').setAttribute('aria-expanded',String(hintVisible));
  $('hint').textContent=hintVisible?'收起提示':'提示';
}

function paintEditor(job,record){
  const {level,index,review}=state.current;
  const verified=record.accepted[record.step];
  $('mission-title').textContent=review?'同类改写回练':levels[level].title;
  $('counter').textContent=review?'回练':(index+1)+' / '+lessons[level].length;
  $('instruction').textContent=detail(job,record);
  $('context').hidden=!job.item.context;
  $('context').textContent=job.item.context;
  $('source-label').textContent=record.step?'上一版':'原句';
  $('source').textContent=record.step?record.accepted[record.step-1]:sentence(job.item,job.source);
  $('subject').hidden=job.full;
  $('object').hidden=job.full;
  $('response').classList.toggle('has-object',!job.full);
  $('subject').textContent=job.item.subject;
  $('object').textContent=job.item.object+'.';
  $('answer').value=record.drafts[record.step];
  $('answer').readOnly=Boolean(verified);
  $('answer').placeholder=job.full?'在这里写完整英文句子':'改写动词';
  $('answer').setAttribute('aria-label',job.full?'写完整英文句子':'改写动词部分');
  $('check').hidden=Boolean(verified);
  $('check').disabled=!record.drafts[record.step].trim();
  $('next').hidden=!verified;
  const next=!record.done?'继续校准':review?'完成回练':index+1===lessons[level].length?'查看任务册':'下一次跳跃';
  $('next').firstChild.textContent=next+' ';
  $('verified').hidden=!verified;
  $('verified-en').textContent=verified??'';
  renderStamps(job,record);
  hintFor(job,record);
  showFeedback(job,record);
}

function render(){
  const job=currentMission(),record=attempt(job);
  $('chamber').classList.remove('opening');
  scene(job,record);
  paintEditor(job,record);
  countProgress();
  persist();
}

function check(){
  const job=currentMission(),record=attempt(job);
  if(record.accepted[record.step]||!record.drafts[record.step].trim())return;
  const text=record.drafts[record.step],target=job.targets[record.step];
  if(record.point!==target){
    record.issue='time';
    record.hadMistake=true;
    $('dial').focus({preventScroll:!narrow.matches});
  } else if(!matches(text,job.item,target,job.full)){
    record.issue='grammar';
    record.hadMistake=true;
    $('answer').focus({preventScroll:true});
  } else {
    record.issue=null;
    record.accepted[record.step]=verifiedSentence(text,job.item,target);
    record.done=record.step===job.targets.length-1;
    if(state.current.review&&record.done&&!record.hadMistake&&!record.usedHint)state.cleared[keyNow()]=true;
  }
  paintEditor(job,record);
  scene(job,record);
  if(record.accepted[record.step]){
    $('chamber').classList.add('opening');
    $('next').focus({preventScroll:true});
  }
  countProgress();
  persist();
}

function go(level,index,review=false){
  hintVisible=false;
  state.current={level,index,review};
  render();
}

function selectLevel(level){
  const first=lessons[level].findIndex((_,index)=>!state.main[keyFor(level,index)]?.done);
  $('library').close();
  go(level,first===-1?lessons[level].length-1:first);
  window.scrollTo(0,0);
}

function reviewAt(id){
  const [level,index]=id.split('-').map(Number);
  const old=state.variants[id];
  if(old?.done&&!state.cleared[id])state.variants[id]=fresh(mission(level,index,old.round+2),old.round+1);
  go(level,index,true);
}

function startReview(){
  const next=pending()[0];
  if(!next)return;
  if(!state.current.review)state.returnTo={...state.current};
  if($('library').open)$('library').close();
  reviewAt(next);
  window.scrollTo(0,0);
}

function advance(){
  const job=currentMission(),record=attempt(job);
  if(!record.accepted[record.step])return;
  if(!record.done){
    record.step++;
    hintVisible=false;
    render();
    $('dial').focus({preventScroll:!narrow.matches});
    return;
  }
  const {level,index,review}=state.current;
  if(review){
    const other=pending().find(id=>id!==keyNow());
    if(other){
      reviewAt(other);
    } else {
      const previous=state.returnTo??{level,index};
      delete state.returnTo;
      go(previous.level,previous.index);
    }
    window.scrollTo(0,0);
  } else if(index+1<lessons[level].length){
    go(level,index+1);
    window.scrollTo(0,0);
  } else openLibrary();
}

function openLibrary(){
  const solved=Object.entries(state.main).filter(([,record])=>record.done);
  const solo=solved.filter(([,record])=>!record.hadMistake&&!record.usedHint).length;
  const left=pending().length;
  $('library-summary').textContent='已接通 '+solved.length+' 项，独立完成 '+solo+' 项，待回练 '+left+' 项。';
  $('level-select').replaceChildren(...levels.map((level,index)=>{
    const button=document.createElement('button');
    button.className='level';
    button.type='button';
    const title=document.createElement('strong');
    title.textContent=level.title;
    const score=document.createElement('span');
    score.textContent=solved.filter(([id])=>id.startsWith(index+'-')).length+' / '+lessons[index].length;
    const detail=document.createElement('small');
    detail.textContent=level.detail;
    button.append(title,score,detail);
    button.addEventListener('click',()=>selectLevel(index));
    return button;
  }));
  $('library-review').disabled=!left||state.current.review;
  $('library').showModal();
}

$('dial').addEventListener('input',event=>moveDial(Number(event.target.value)));
$('answer').addEventListener('input',event=>{
  const job=currentMission(),record=attempt(job);
  if(record.accepted[record.step])return;
  record.drafts[record.step]=event.target.value;
  if(record.issue==='grammar')record.issue=null;
  $('check').disabled=!event.target.value.trim();
  showFeedback(job,record);
  persist();
});
$('console').addEventListener('submit',event=>{event.preventDefault();check();});
$('next').addEventListener('click',advance);
$('hint').addEventListener('click',()=>{
  const job=currentMission(),record=attempt(job);
  hintVisible=!hintVisible;
  if(hintVisible&&!record.accepted[record.step])record.usedHint=true;
  countProgress();
  hintFor(job,record);
  persist();
});
$('review').addEventListener('click',startReview);
$('library-review').addEventListener('click',startReview);
$('library-button').addEventListener('click',openLibrary);
window.addEventListener('storage',event=>{
  if(event.key!==storageKey)return;
  state=restore();
  hintVisible=false;
  render();
});
render();
