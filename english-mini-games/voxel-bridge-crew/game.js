"use strict";

const $ = id=>document.getElementById(id);
const keyOf = (district,job)=>district+"-"+job;
const storageKey = "voxel-bridge-crew-83-v1";
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const fallback = "从小车旁边的水面开始，一格一格铺到右岸。";
const arrows = { ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0] };

function restore() {
  const fresh={view:{district:0,job:0,review:false},main:{},practice:{},settled:{}};
  try {
    const saved=JSON.parse(localStorage.getItem(storageKey));
    const {district,job}=saved.view;
    if(Number.isInteger(district)&&districts[district]&&Number.isInteger(job)&&job>=0&&job<jobCount
      &&saved.main&&saved.practice&&saved.settled)return saved;
  } catch {
    // The game runs in this tab when storage is disabled or empty.
  }
  return fresh;
}

let state=restore();
let animating=false, frame=0, animationId=0, hintOpen=false, speaking;
let selectedIndex=0, selectedScene=-1;
const grid=[];
const ctx=$("cart").getContext("2d");
const reduced = ()=>motion.matches;

function save() {
  try { localStorage.setItem(storageKey,JSON.stringify(state)); }
  catch { /* Keep the current session playable. */ }
}

function activeKey() { return keyOf(state.view.district,state.view.job); }

function freshRecord(round=0) {
  return { route:[],solved:false,missed:false,usedHint:false,round };
}

function current() {
  const bank=state.view.review?state.practice:state.main;
  return bank[activeKey()]??=freshRecord();
}

function mission() {
  const {district,job,review}=state.view;
  return makeMission(district,job,review?current().round+1:0);
}

function pending() {
  return Object.entries(state.main).filter(([key,item])=>
    item.solved&&(item.missed||item.usedHint)&&!state.settled[key]).map(([key])=>key).sort();
}

function message(text,tone="") {
  $("status").textContent=text;
  $("status").dataset.tone=tone;
}

function drawCart() {
  const point=(x,y,z)=>[48+(x-y)*4.6,101+(x+y)*2.1-z*4.7];
  function face(vertices,color) {
    ctx.beginPath();
    for(const [i,v] of vertices.entries()){
      const [x,y]=point(...v);
      if(i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
    }
    ctx.closePath();
    ctx.fillStyle=color;
    ctx.fill();
  }
  function block(x,y,z,w,d,h,top,left,right) {
    const X=x+w,Y=y+d,Z=z+h;
    face([[x,Y,z],[X,Y,z],[X,Y,Z],[x,Y,Z]],left);
    face([[X,y,z],[X,Y,z],[X,Y,Z],[X,y,Z]],right);
    face([[x,y,Z],[X,y,Z],[X,Y,Z],[x,Y,Z]],top);
  }
  ctx.save();
  ctx.translate(0,-31);
  block(0,0,1,13,7,3,"#ffd86b","#c97529","#a95320");
  block(3,7,0,2.5,1.5,3,"#365857","#1c383b","#112930");
  block(10,7,0,2.5,1.5,3,"#365857","#1c383b","#112930");
  block(4,7.25,1,0.7,1.26,1.2,"#c6e8cc","#638579","#739287");
  block(11,7.25,1,0.7,1.26,1.2,"#c6e8cc","#638579","#739287");
  block(5,.55,4,4.5,5.9,4.8,"#b7e7c0","#2a7e6e","#245b63");
  block(6,6.45,5.8,2.5,.1,1.7,"#e2f9e8","#a0e7ec","#65adb0");
  block(9.49,1.37,5.7,.1,4,1.85,"#e2f9e8","#a0e7ec","#65adb0");
  block(4.65,.1,8.7,5.35,6.8,1.35,"#f6f7d9","#c5dcba","#9bb598");
  block(.7,1,4,3.4,4.9,3.2,"#ffe19e","#d4a052","#ba792f");
  block(2.0,1,7.15,1,4.9,.2,"#efb85c","#e7bd77","#bd873e");
  block(13,.55,2.4,.55,1.7,1.3,"#ffedb6","#ece4b7","#fdf0b2");
  block(13,4.75,2.4,.55,1.7,1.3,"#ffedb6","#ece4b7","#fdf0b2");
  ctx.restore();
}
drawCart();

function buildBoard() {
  for(let y=0;y<height;y++){
    for(let x=0;x<width;x++){
      const button=document.createElement("button");
      button.type="button";
      button.className="tile";
      button.dataset.x=x;
      button.dataset.y=y;
      button.addEventListener("click",()=>place(x,y));
      button.addEventListener("keydown",event=>{
        const offset=arrows[event.key];
        if(!offset)return;
        event.preventDefault();
        const nx=x+offset[0],ny=y+offset[1];
        if(nx<0||nx>=width||ny<0||ny>=height)return;
        selectTile(ny*width+nx).focus({preventScroll:true});
      });
      button.addEventListener("focus",()=>selectTile(y*width+x));
      const plank=document.createElement("span");
      plank.className="plank";
      plank.setAttribute("aria-hidden","true");
      const buoy=document.createElement("span");
      buoy.className="buoy";
      buoy.setAttribute("aria-hidden","true");
      button.append(plank,buoy);
      grid.push({button,buoy,plank,x,y});
      $("tiles").append(button);
    }
  }
}

function selectTile(index) {
  grid[selectedIndex].button.tabIndex=-1;
  selectedIndex=index;
  grid[index].button.tabIndex=0;
  return grid[index].button;
}

function cssCell(element,x,y) {
  element.style.setProperty("--x",(x+.5)*100/width+"%");
  element.style.setProperty("--y",(y+.5)*100/height+"%");
}

function cartAt([x,y]) { cssCell($("cart"),x,y); }

function dockAt(element,x,y) { cssCell(element,x,y); }

function renderBoard(task,item) {
  dockAt($("dock-start"),-1,task.start);
  dockAt($("dock-end"),width,task.finish);
  const steps=new Map(item.route.map(([x,y],i)=>[y*width+x,i]));
  const markers=new Map(task.marks.map(({x,y,buoy})=>[y*width+x,landmarks[buoy]]));
  for(const [i,{button,buoy,plank,x,y}] of grid.entries()){
    const marker=markers.get(i), step=steps.get(i);
    const laid=step!==undefined;
    button.classList.toggle("laid",laid);
    button.classList.toggle("tail",laid&&step===item.route.length-1&&!item.solved);
    button.classList.toggle("start-tile",x===0&&y===task.start&&!item.route.length);
    button.setAttribute("aria-disabled",String(animating||item.solved));
    button.setAttribute("aria-label","第 "+(y+1)+" 行第 "+(x+1)+" 格"+(marker?"，"+marker.zh:"")+(laid?"，木板 "+(step+1):""));
    buoy.dataset.color=marker?.art??"";
    buoy.hidden=!marker;
    const prev=laid&&(item.route[step-1]??[-1,task.start]);
    const atDock=x===width-1&&y===task.finish;
    const next=laid&&(item.route[step+1]??(atDock?[width,task.finish]:null));
    const connected=(px,py)=>Boolean((prev&&prev[0]===px&&prev[1]===py)||(next&&next[0]===px&&next[1]===py));
    plank.classList.toggle("west",connected(x-1,y));
    plank.classList.toggle("east",connected(x+1,y));
    plank.classList.toggle("north",connected(x,y-1));
    plank.classList.toggle("south",connected(x,y+1));
    plank.hidden=!laid;
  }
}

function render() {
  const {district,job,review}=state.view;
  const area=districts[district],task=mission(),item=current();
  $("place").textContent=area.name+" · "+area.skill;
  $("permit-title").textContent=review?"回练施工单":"施工单 "+(job+1)+" / "+jobCount;
  $("instruction").textContent=task.text;
  $("translation").textContent=task.hint;
  $("translation").hidden=!hintOpen;
  $("hint").setAttribute("aria-expanded",String(hintOpen));
  $("hint").textContent=hintOpen?"收起中文":"中文";
  $("planks").textContent=item.route.length+" / "+task.path.length;
  $("undo").disabled=animating||item.solved||!item.route.length;
  $("clear").disabled=animating||item.solved||!item.route.length;
  $("trial").disabled=animating||!item.route.length;
  $("trial").hidden=item.solved;
  $("trial").firstChild.textContent=animating?"试车中 ":"试车 ";
  $("next").firstChild.textContent=review?"完成回练 ":district===districts.length-1&&job===jobCount-1?"看工地地图 ":"下一张 ";
  $("next").hidden=!item.solved;
  $("progress").textContent=Object.values(state.main).filter(r=>r.solved).length+" / "+totalJobs;
  $("review-count").textContent=pending().length;
  $("review").hidden=review||!pending().length;
  if(selectedScene!==district){
    selectedScene=district;
    $("landscape").src="assets/"+area.art+".webp";
    $("scenery").style.setProperty("--land",area.color);
    $("scenery").dataset.place=area.art;
  }
  renderBoard(task,item);
  save();
}

function place(x,y) {
  const task=mission(),item=current();
  if(animating||item.solved)return;
  if(item.route.some(cell=>sameCell(cell,[x,y]))) {
    return message("这里已经铺过了。点「撤一块」可以退回上一步。","notice");
  }
  const [lastX,lastY]=item.route.at(-1)??[-1,task.start];
  if(Math.abs(x-lastX)+Math.abs(y-lastY)!==1) {
    return message(item.route.length?"从最后一块木板旁边接着铺，一次只能走一格。":"先铺小车正前方那一格。","notice");
  }
  if(item.route.length===task.path.length) {
    return message("木板用完了。试车看看，或撤一块调整路线。","notice");
  }
  item.route.push([x,y]);
  cartAt([-1,task.start]);
  message(item.route.length===task.path.length?"木板铺好了，点「试车」。":"沿着英文指令接着铺。");
  render();
}

function clearRoute(all) {
  const item=current();
  if(animating||item.solved)return;
  if(all)item.route=[];
  else item.route.pop();
  cartAt([-1,mission().start]);
  message(item.route.length?"从最后一块木板接着铺。":fallback);
  render();
}

function stopMotion() {
  animationId++;
  if(frame)cancelAnimationFrame(frame);
  frame=0;
  animating=false;
}

function drive(points,onArrival) {
  if(reduced()||points.length<2) {
    cartAt(points.at(-1));
    onArrival();
    return;
  }
  const ticket=++animationId, startTime=performance.now(), perTile=210;
  function tick(now) {
    if(ticket!==animationId)return;
    const position=(now-startTime)/perTile;
    const next=Math.min(Math.floor(position)+1,points.length-1);
    if(position>=points.length-1) {
      cartAt(points.at(-1));
      frame=0;
      onArrival();
      return;
    }
    const [x,y]=points[next-1], [targetX,targetY]=points[next];
    const part=position-(next-1);
    cartAt([x+(targetX-x)*part,y+(targetY-y)*part]);
    frame=requestAnimationFrame(tick);
  }
  frame=requestAnimationFrame(tick);
}

function tryBridge() {
  const item=current(),task=mission();
  if(animating||item.solved||!item.route.length)return;
  const mismatch=item.route.findIndex((cell,i)=>!sameCell(cell,task.path[i]));
  const success=mismatch<0&&item.route.length===task.path.length;
  const travel=[[-1,task.start],...item.route.slice(0,mismatch<0?item.route.length:mismatch)];
  if(success)travel.push([width,task.finish]);
  cartAt(travel[0]);
  if(!success)item.missed=true;
  animating=true;
  message("试车中。");
  render();
  drive(travel,()=>{
    animating=false;
    if(success) {
      item.solved=true;
      if(state.view.review&&!item.missed&&!item.usedHint)state.settled[activeKey()]=true;
      message(state.view.review&&state.settled[activeKey()]?"顺利到岸！这张施工单已移出回练。":"顺利到岸！桥梁验收通过。","success");
    } else if(mismatch>=0) {
      const zone=task.zones.find(({from,to})=>mismatch>=from&&mismatch<to);
      message("小车停在第 "+(mismatch+1)+" 块前。再读一遍关于 "+zone.phrase+" 的指令，撤回改一改。","notice");
    } else {
      message("桥还没接到对岸。小车停在最后一块，接着铺吧。","notice");
    }
    render();
    if(success)$("next").focus({preventScroll:true});
  });
}

function jump(district,job,review=false) {
  stopMotion();
  stopSpeech();
  hintOpen=false;
  $("audio-note").hidden=true;
  state.view={district,job,review};
  if($("map").open)$("map").close();
  prepare();
  window.scrollTo(0,0);
}

function prepare() {
  const task=mission(),item=current();
  selectTile(task.start*width);
  cartAt(item.solved?[width,task.finish]:[-1,task.start]);
  message(item.solved?"顺利到岸！桥梁验收通过。":item.route.length?"沿着英文指令接着铺。":fallback,item.solved?"success":"");
  render();
}

function goDistrict(district) {
  const next=districts[district].jobs.findIndex((_,i)=>!state.main[keyOf(district,i)]?.solved);
  jump(district,next<0?jobCount-1:next);
}

function openMap() {
  $("map-list").replaceChildren(...districts.map((district,index)=>{
    const button=document.createElement("button");
    button.className="map-choice";
    button.type="button";
    const img=document.createElement("img");
    img.src="assets/"+district.art+".webp";
    img.alt="";
    const label=document.createElement("strong");
    label.textContent=district.name;
    const progress=document.createElement("small");
    const done=district.jobs.filter((_,i)=>state.main[keyOf(index,i)]?.solved).length;
    progress.textContent=district.skill+" · "+done+" / "+jobCount;
    button.append(img,label,progress);
    button.addEventListener("click",()=>goDistrict(index));
    return button;
  }));
  $("map").showModal();
}

function enterPractice(key) {
  const [district,job]=key.split("-").map(Number);
  const before=state.practice[key];
  if(before?.solved)state.practice[key]=freshRecord(before.round+1);
  jump(district,job,true);
}

function startReview() {
  const target=pending()[0];
  if(!target)return;
  state.resume={...state.view};
  enterPractice(target);
}

function nextJob() {
  if(!current().solved)return;
  const {district,job,review}=state.view;
  if(review) {
    const next=pending().find(key=>key!==activeKey());
    if(next)enterPractice(next);
    else {
      const resume=state.resume??{district,job};
      delete state.resume;
      jump(resume.district,resume.job);
    }
  } else if(job+1<jobCount)jump(district,job+1);
  else if(district+1<districts.length)goDistrict(district+1);
  else openMap();
}

function stopSpeech() {
  if(speaking) {
    speaking=undefined;
    speechSynthesis.cancel();
  }
}

function audioUnavailable() {
  $("audio-note").textContent="这台设备暂时无法朗读，可以看屏幕上的英文继续搭桥。";
  $("audio-note").hidden=false;
}

function read(rate) {
  if(!window.speechSynthesis||!window.SpeechSynthesisUtterance)return audioUnavailable();
  stopSpeech();
  $("audio-note").hidden=true;
  const utterance=new SpeechSynthesisUtterance(mission().text);
  const voices=speechSynthesis.getVoices();
  const english=voices.find(v=>v.lang.toLowerCase()==="en-us")??voices.find(v=>v.lang.toLowerCase().startsWith("en"));
  if(english)utterance.voice=english;
  utterance.lang=english?.lang??"en-US";
  utterance.rate=rate;
  speaking=utterance;
  utterance.onend=()=>{if(speaking===utterance)speaking=undefined;};
  utterance.onerror=()=>{
    if(speaking===utterance){speaking=undefined;audioUnavailable();}
  };
  speechSynthesis.speak(utterance);
}

$("map-button").addEventListener("click",openMap);
$("review").addEventListener("click",startReview);
$("undo").addEventListener("click",()=>clearRoute(false));
$("clear").addEventListener("click",()=>clearRoute(true));
$("trial").addEventListener("click",tryBridge);
$("next").addEventListener("click",nextJob);
$("read").addEventListener("click",()=>read(.88));
$("slow").addEventListener("click",()=>read(.68));
$("hint").addEventListener("click",()=>{
  hintOpen=!hintOpen;
  if(hintOpen&&!current().solved)current().usedHint=true;
  render();
});

buildBoard();
prepare();
