import {node,action,select,range,save,recall} from "./ui.js?v=4";
import {createLensScene,lensResult} from "./lens-scene.js?v=5";

const cm=value=>Number(value.toFixed(1))+" cm";
const presets=[30,20,15];
const recordKey="lens-observations";
const choices=[
  ["","先记录你的猜想"],["small","倒立缩小实像"],["equal","倒立等大实像"],
  ["large","倒立放大实像"],["parallel","出射光平行，有限处无像"],["virtual","正立放大虚像"],
];
const steps=["先猜一猜","找清晰的像","比较记录","焦点以内"];
const prompts=[
  "物体向透镜靠近，光屏往哪边移？",
  "移动光屏，把字母 F 调到最清晰。",
  "物距变小后，像距和像的大小怎么变？",
  "物体移到焦点以内，光屏还能接到清晰像吗？",
];
const guideLabels=["显示第一条光线","显示过光心的光线","再看一个发光点","收起参考光路"];
const stateDefaults={f:10,u:30,screen:23,objectHeight:5,screenHeight:5,size:4,pattern:"F",off:false,phase:"question",rays:0};

function link(label,mode){
  const a=node("a","lens-button",label);a.href="?id=14&mode="+mode;
  return a;
}
function navigation(practice){
  const nav=node("nav","lens-switch");nav.setAttribute("aria-label","课件模式");
  const classLink=link("课堂投屏","demo"),exercise=link("学生操作","practice");
  (practice?exercise:classLink).setAttribute("aria-current","page");
  nav.append(classLink,exercise);
  return nav;
}
function header(practice){
  const top=node("header","lens-header"),title=node("div");
  title.append(node("p","lens-id","实验 14　/　八年级上册"),node("h1","","凸透镜成像的规律"));
  top.append(title,navigation(practice));
  return top;
}
function button(label,click,primary=false){
  return action(label,click,"lens-button"+(primary?" lens-primary":""));
}
function valuePair(title,value){
  const item=node("div","lens-value");
  item.append(node("span","",title),node("strong","",value));return item;
}
function makeValues(state,includeScreen=true){
  const rack=node("div","lens-values");
  rack.append(valuePair("焦距 f",cm(state.f)),valuePair("物距 u",cm(state.u)));
  if(includeScreen)rack.append(valuePair("镜屏距",state.off?"已撤屏":cm(state.screen)));
  return rack;
}
function hint(){
  const el=node("p","lens-status");el.setAttribute("role","status");return el;
}
function readRecords(){return recall(recordKey,[]);}
function getRecord(f,u){return readRecords().find(row=>row.f===f&&row.u===u);}
function addRecord(row){
  const rows=readRecords(),previous=rows.findIndex(item=>item.f===row.f&&item.u===row.u);
  if(previous<0)rows.push(row);else rows[previous]=row;
  save(recordKey,rows);
}
function labeledTable(rows,showPrediction=false){
  const frame=node("div","lens-table-wrap"),grid=node("table","lens-table");
  const head=node("tr");
  const columns=["焦距 f","物距 u","像距 v","实际观察"];
  if(showPrediction)columns.push("我的预测");
  columns.forEach(x=>head.append(node("th","",x)));
  const thead=node("thead");thead.append(head);
  const body=node("tbody");
  rows.forEach(r=>{
    const row=node("tr"),values=[cm(r.f),cm(r.u),r.v===null?"—":cm(r.v),r.label];
    if(showPrediction)values.push(choices.find(([id])=>id===r.guess)?.[1]||"—");
    values.forEach((value,i)=>row.append(node("td","",i===4&&!r.guess?"—":value)));body.append(row);
  });
  grid.append(thead,body);frame.append(grid);
  return frame;
}
function observe(state,guess=""){
  const {f,u,screen,off,objectHeight,screenHeight}=state;
  const result=lensResult(f,u);
  if(!off&&(objectHeight!==5||screenHeight!==5))return {error:"先对齐发光体中心、镜心与光屏中心，再记一组。"};
  if(result.v>0&&Number.isFinite(result.v)){
    if(result.v>38)return {error:"清晰像超出了当前光具座。稍增物距，或点「显示参考光路」查看出射方向。"};
    if(off||Math.abs(screen-result.v)>.65)return {error:"沿导轨移动光屏，等图案清晰后再记录。"};
  }
  if(result.kind==="virtual"&&!off)return {error:"先试着用光屏接像，再撤屏沿透镜观察。"};
  return {row:{f,u,v:result.kind==="parallel"?null:result.kind==="virtual"?Math.abs(result.v):screen,
    kind:result.kind,label:result.label,m:Math.abs(result.m),guess}};
}
function dragScreen(scene,input,state,apply){
  let active=null;
  scene.canvas.addEventListener("pointerdown",event=>{
    if(input.disabled||state.off||!event.isPrimary)return;
    const rect=scene.canvas.getBoundingClientRect(),screenX=(580+11.8*state.screen)/1160;
    const position=(event.clientX-rect.left)/rect.width;
    if(Math.abs(position-screenX)>.105)return;
    active={pointer:event.pointerId,x:event.clientX,distance:state.screen,scale:1160/(11.8*rect.width)};
    scene.canvas.setPointerCapture(event.pointerId);
  });
  scene.canvas.addEventListener("pointermove",event=>{
    if(!active||active.pointer!==event.pointerId)return;
    const raw=active.distance+(event.clientX-active.x)*active.scale;
    apply(Math.max(4,Math.min(38,Math.round(raw*2)/2)));
  });
  const cleanup=event=>{if(active?.pointer===event.pointerId)active=null;};
  ["pointerup","pointercancel","lostpointercapture"].forEach(event=>scene.canvas.addEventListener(event,cleanup));
}

export function renderLensLesson(parent,practice){
  document.body.classList.add("lens-page");
  parent.append(header(practice));
  if(practice)student(parent);
  else classroom(parent);
}

function classroom(parent){
  const state={...stateDefaults};
  const scene=createLensScene(),status=hint();
  const shell=node("section","lens-workspace");
  const lessonNav=node("nav","lens-steps");
  lessonNav.setAttribute("aria-label","课堂步骤");
  const actions=steps.map((name,i)=>{
    const key=button(name,()=>move(i));
    key.prepend(node("span","lens-step-number",String(i+1)));
    lessonNav.append(key);
    return key;
  });
  const full=button("全屏投影",async()=>{
    if(document.fullscreenElement)await document.exitFullscreen();
    else if(shell.requestFullscreen){
      try{await shell.requestFullscreen();}catch{toggleExpanded();}
    }else toggleExpanded();
  });
  function toggleExpanded(){
    const expanded=shell.classList.toggle("lens-expanded");
    full.textContent=expanded?"退出全屏":"全屏投影";
  }
  document.addEventListener("fullscreenchange",()=>{
    full.textContent=document.fullscreenElement?"退出全屏":"全屏投影";
  });
  document.addEventListener("keydown",event=>{
    if(event.key==="Escape"&&shell.classList.contains("lens-expanded"))toggleExpanded();
  });
  const top=node("div","lens-toolbar");top.append(lessonNav,full);
  const prompt=node("h2","lens-prompt");
  const board=node("div","lens-board");
  const sidebar=node("aside","lens-side");
  const canvasHeader=node("div","lens-scene-top"),sceneLabel=node("strong","","光具座"),sceneFlags=node("span","","模型示意");
  canvasHeader.append(sceneLabel,sceneFlags);scene.view.prepend(canvasHeader);
  const summary=node("section","lens-compare");
  const next=button("下一步",()=>move(step+1),true),prev=button("上一步",()=>move(step-1));
  const reset=button("复位器材",resetBench);
  const bottom=node("div","lens-bottom");bottom.append(status,reset,prev,next);
  shell.append(top,prompt,board,summary,bottom);
  board.append(scene.view,sidebar);parent.append(shell);

  const notes=node("details","lens-notes");
  const scripts=[
    "建议用时约 6 分钟。先问学生光屏该往哪边移，让两位同学说出不同猜想。",
    "同一透镜焦距固定 10 cm。依次设 30、20、15 cm，每一组都让学生指挥怎样移屏、看到什么样的清晰像。",
    "请学生指出哪两个数据一起变了。三组都成实像，观察到物距逐步减小、像距逐步增大、像逐步变大。",
    "把物体放到焦点以内，先移动光屏，再撤屏观察。追问学生从哪一侧看到虚像。",
  ];
  const noteText=node("p");
  notes.append(node("summary","","教师提词"),noteText);parent.append(notes);
  const bench=range("屏到透镜",4,38,.5,state.screen,value=>setScreen(value)," cm");
  const adjust=action("记录本次观察",record,"lens-button lens-primary");
  const guide=button(guideLabels[0],()=>{
    state.rays=(state.rays+1)%4;draw(true);renderGuide();
  });
  const remove=button("撤屏看虚像",()=>{
    state.off=!state.off;remove.textContent=state.off?"放回光屏":"撤屏看虚像";
    bench.input.disabled=state.off;
    status.textContent=state.off?"沿透镜看，反向延长线在物体一侧相交。":"移动光屏，观察是否出现清晰的像。";
    renderSidebar();remove.focus();draw(true);
  });
  let step=0,revealed=false;
  move(0);
  dragScreen(scene,bench.input,state,value=>{bench.update(value);setScreen(value);});

  function move(index){
    step=Math.max(0,Math.min(3,index));
    revealed=false;
    state.rays=0;state.off=false;bench.input.disabled=false;
    status.textContent="";
    if(step===0){Object.assign(state,stateDefaults);bench.update(state.screen);}
    if(step===1){state.phase="observe";state.u=presets.includes(state.u)?state.u:30;}
    if(step===3){state.phase="observe";state.u=9;state.screen=22;bench.update(state.screen);remove.textContent="撤屏看虚像";}
    actions.forEach((item,i)=>{
      if(i===step)item.setAttribute("aria-current","step");else item.removeAttribute("aria-current");
    });
    prompt.textContent=prompts[step];noteText.textContent=scripts[step];
    prev.disabled=step===0;next.hidden=step===3;reset.hidden=step!==1&&step!==3;
    next.textContent=["开始演示","比较三组数据","看焦点以内"][step]||"";
    board.hidden=step===2;summary.hidden=step!==2;
    if(step===2)renderSummary();else renderSidebar();
    draw();
  }
  function setScreen(value){
    state.screen=value;status.textContent="";draw();updateValues();
  }
  function draw(animate=false){
    sceneFlags.textContent=state.off?"撤屏观察":"模型示意";
    scene.set(state,{animate});
  }
  function updateValues(){
    sidebar.querySelector(".lens-values")?.replaceWith(makeValues(state,step!==0));
  }
  function renderGuide(){guide.textContent=guideLabels[state.rays];}
  function renderSidebar(){
    sidebar.replaceChildren();
    bench.input.disabled=step===0||state.off;
    renderGuide();
    if(step===0){
      sidebar.append(node("h3","","先请学生说理由"),node("p","lens-side-copy","把物体一点点移近。光屏要向透镜靠近，还是远离？"));
      const list=node("ul","lens-predictions");
      ["光屏向近处移","光屏向远处移","光屏可以不动"].forEach(x=>list.append(node("li","",x)));
      sidebar.append(list,makeValues(state,false));
      return;
    }
    if(step===1){
      sidebar.append(node("h3","","本组物距"));
      const group=node("div","lens-presets");
      presets.forEach(u=>{
        const preset=button(u+" cm",()=>{
          state.u=u;state.rays=0;status.textContent="";
          group.querySelectorAll("button").forEach(item=>item.setAttribute("aria-pressed",String(item===preset)));
          updateValues();renderGuide();draw();
        });
        preset.setAttribute("aria-pressed",String(u===state.u));group.append(preset);
      });
      const count=presets.filter(u=>getRecord(10,u)).length;
      sidebar.append(group,makeValues(state),bench.wrap,adjust,guide,node("p","lens-side-copy","已记录 "+count+" / 3 组"));
    }else{
      sidebar.append(node("h3","","先用光屏检验"),makeValues(state),bench.wrap,remove);
      if(state.off)sidebar.append(node("p","lens-side-copy","正立、放大的虚像在物体一侧。虚线表示反向延长线。"));
    }
  }
  function record(){
    const {error,row}=observe(state);
    if(error){status.textContent=error;return;}
    addRecord(row);
    status.textContent="已记录："+row.label+"，像距 "+cm(row.v)+"。";
    renderSidebar();adjust.focus();
  }
  function resetBench(){
    state.screen=23;state.rays=0;state.off=false;bench.update(state.screen);move(step);
    status.textContent="器材已复位，本课记录已保留。";
  }
  function renderSummary(){
    const head=node("div","lens-compare-head");
    head.append(node("h3","","同一片透镜 · 焦距 10 cm"));
    const compare=node("div","lens-compare-grid");
    const rows=presets.map(u=>getRecord(10,u));
    presets.forEach((u,i)=>{
      const row=rows[i],card=node("article","lens-evidence");
      card.append(node("h4","","物距 "+cm(u)));
      if(row){
        const pict=node("div","lens-image-pair");
        const source=node("span","lens-letter","F");source.setAttribute("aria-label","物");
        const image=node("span","lens-letter lens-invert","F");
        image.style.setProperty("--magnification",String(row.m));
        image.setAttribute("aria-label","倒立的像");
        pict.append(source,node("span","lens-image-divider"),image);
        card.append(pict,valuePair("像距",cm(row.v)),node("p","",row.label));
      }else{
        const recover=button("去记录这组",()=>{state.u=u;move(1);});
        card.append(node("div","lens-missing","等你找到清晰像"),recover);
      }
      compare.append(card);
    });
    const conclusion=button(revealed?"收起结论":"揭晓规律",()=>{revealed=!revealed;renderSummary();},true);
    conclusion.disabled=!rows.every(Boolean);
    conclusion.setAttribute("aria-expanded",String(revealed&&rows.every(Boolean)));
    head.append(conclusion);
    summary.replaceChildren(head,compare);
    if(revealed&&rows.every(Boolean)){
      const takeaway=node("p","lens-takeaway","当物体在焦点外、逐渐靠近透镜时，清晰的实像离透镜更远，像也更大。");
      takeaway.setAttribute("role","status");summary.append(takeaway);
    }
    if(rows.some(Boolean)){
      const clear=button("清空课堂三组记录",()=>{
        if(!confirm("清空这三组课堂记录？"))return;
        save(recordKey,readRecords().filter(row=>row.f!==10||!presets.includes(row.u)));revealed=false;renderSummary();
      });
      clear.classList.add("lens-quiet");
      summary.append(clear);
    }
  }
}

function student(parent){
  const state={...stateDefaults,u:17,screen:19,screenHeight:3,phase:"focus"};
  const scene=createLensScene(),status=hint(),panel=node("section","lens-workspace lens-student");
  const prompt=node("h2","lens-prompt","移动光屏，找最小的光斑。");
  const main=node("div","lens-board"),controls=node("aside","lens-side");
  const tools=node("div","lens-tools");
  const saved=node("details","lens-records");
  const savedHeading=node("summary","","实验记录"),recordArea=node("div");
  const focal=select("更换凸透镜",[[8,"透镜 A"],[10,"透镜 B"],[12,"透镜 C"]],10,()=>{
    state.f=Number(focal.input.value);state.phase="focus";stage.input.value="focus";state.rays=0;state.off=false;
    measured=false;show(false,"已更换透镜，请重新测焦距。");
  });
  const stage=select("任务阶段",[["focus","平行光找焦距"],["image","物距与成像"]],"focus",()=>{
    state.phase=stage.input.value==="focus"?"focus":"practice";state.rays=0;state.off=false;show();
  });
  const distance=range("物距 u",4,30,.5,state.u,value=>{state.u=value;show();}," cm");
  const screen=range("屏到透镜",4,38,.5,state.screen,value=>{state.screen=value;show();}," cm");
  const size=range("发光物大小",2,6,1,4,value=>{state.size=value;show();}," 格");
  const objectHeight=range("发光物中心高度",0,10,.5,5,value=>{state.objectHeight=value;show();}," cm");
  const screenHeight=range("光屏中心高度",0,10,.5,3,value=>{state.screenHeight=value;show();}," cm");
  const pattern=select("发光图案",[["F","字母 F"],["arrow","箭头"],["tree","小松树"]],"F",value=>{state.pattern=value;show();});
  const guess=select("我的预测",choices,"",()=>{});
  const remove=button("移走光屏观察",()=>{state.off=!state.off;show(true);});
  const guide=button("显示参考光路",()=>{
    if(!measured){status.textContent="先找到焦点并记录焦距。";return;}
    state.rays=(state.rays+1)%4;show(true);
  });
  const record=button("记录本次观察",recordStudent,true);
  let measured=false;
  controls.append(focal.wrap,stage.wrap,screen.wrap,distance.wrap,guess.wrap);
  const settings=node("details","lens-settings");
  settings.append(node("summary","","器材微调"),pattern.wrap,size.wrap,objectHeight.wrap,screenHeight.wrap);
  controls.append(settings);
  tools.append(record,remove,guide);
  main.append(scene.view,controls);saved.append(savedHeading,recordArea);
  const bottom=node("div","lens-bottom");bottom.append(status,tools);
  panel.append(prompt,main,bottom,saved);parent.append(panel);
  show();renderRecords();
  dragScreen(scene,screen.input,state,value=>{screen.update(value);state.screen=value;show();});

  function renderRecords(){
    const rows=readRecords();
    savedHeading.textContent="实验记录（"+rows.length+" 组）";
    recordArea.replaceChildren(rows.length?labeledTable(rows,true):node("p","lens-side-copy","记录会保留在当前浏览器。"));
  }
  function recordStudent(){
    if(state.phase==="focus"){
      if(state.off||Math.abs(state.screen-state.f)>.5){status.textContent="移动光屏到平行光会聚的位置，再记录焦距。";return;}
      measured=true;stage.input.value="image";state.phase="practice";
      show(false,"焦点观察完成，测得 f＝"+cm(state.f)+"。请对齐发光体、镜心和光屏。");
      return;
    }
    if(!measured){status.textContent="先用平行光测出这片透镜的焦距。";return;}
    const {error,row}=observe(state,guess.input.value);
    if(error){status.textContent=error;return;}
    const kinds=new Set(readRecords().filter(r=>r.f===state.f).map(r=>r.kind));
    kinds.add(row.kind);addRecord(row);renderRecords();saved.open=true;
    const message=row.guess&&row.guess!==row.kind?"预测和观察不同。两项都已记录，可以对照再解释。":"实验现象已记录。";
    status.textContent=message+" 当前透镜已观察 "+kinds.size+" / 5 种物距情形。";
  }
  function show(animate=false,message=""){
    const focus=state.phase==="focus";
    prompt.textContent=focus?"移动光屏，找最小的光斑。":"改变物距，再移动光屏找清晰像。";
    [distance.wrap,guess.wrap,settings,guide,remove].forEach(el=>{el.hidden=focus;});
    guide.textContent=state.rays===0?"显示参考光路":guideLabels[state.rays];
    remove.textContent=state.off?"放回光屏":"移走光屏观察";
    screen.input.disabled=state.off;
    status.textContent=message;
    scene.set(state,{animate});
  }
}
