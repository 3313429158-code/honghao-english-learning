import {node} from "./ui.js";
import {button, slider, control, journal, summary, nav, readout} from "./lab-bench-ui.js?v=1";
import {liquidPressure, atmosphere, buoyancyTest, archimedes, floatSink, positionForDepth, depthForPosition, probeScale,
  clamp, force, cm, kpa, volume, decimal, blockWeight, emptyCupWeight} from "./fluid-models.js?v=1";
import {manometerScene, syringeScene, buoyancyScene, overflowScene, floatScene} from "./fluid-apparatus.js?v=1";

const labs={
  26:{
    title:"探究液体内部的压强",file:"physics-liquid-pressure.html",
    question:"同一种液体中，探头放得越深，U 形管的两边液面会怎样变？",
    steps:"用水，膜面朝上，先把探头放到 4 cm 深并记录。只把探头再下移到 8 cm，记第二组。之后用相同深度换盐水，或转动膜面。",
    caption:"深度从液面量到膜片中心。U 形管内为红色指示水，两边液面的高度差反映膜片受到的液体压强。模型取 g = 10 N/kg。",
    columns:["液体","膜片中心深度","膜面朝向","U 形管液面高差","探头处液体压强"],
    prompt:"找出同一液体、同一膜面朝向的两组。探头加深时，高度差怎样变？再找同一深度的记录，比较换液体或只转膜面的结果。",
    hint:"同种液体越深，液体压强越大，U 形管高差越大。同一深度，密度大的液体压强更大。同种液体同一深度，向各方向的压强相等。",
    setup:setupPressure,
  },
  27:{
    title:"用注射器估测大气压",file:"physics-air-pressure.html",
    question:"用同一支注射器，堵住管口后为什么更难拉动活塞？",
    steps:"把 5 mL 注射器的活塞推至零线，开口拉一次并记录。把活塞推回零线，再堵住管口重测。最后可换 10 mL 注射器，比较密封时的结果。",
    caption:"无针注射器，水平拉动活塞。测力计量程 0–25 N，每小格 1 N。理想模型忽略活塞摩擦和残余空气。",
    columns:["管口","有刻度容积","有刻度长度","活塞面积","起动拉力","估测大气压"],
    prompt:"同一支注射器，敞开和堵住时哪次需要更大的拉力？换大注射器时，活塞面积和拉力怎样变？两次密封测得的 F/S 是否接近？",
    hint:"开口时，活塞内外大气压接近相等。排气并封口后，外界大气压阻碍活塞外移。用 S = V ÷ L 求活塞面积，再用 p = F ÷ S 估测大气压。",
    setup:setupAtmosphere,
  },
  28:{
    title:"探究浮力大小与哪些因素有关",file:"physics-buoyancy-factors.html",
    question:"把同一个金属块放得更低，浮力一定会继续增大吗？",
    steps:"用水，让物块先半浸入（排开 50 cm³），再完全浸没，各记录一次。完全浸没后继续下放，比较浮力还变不变。最后也可以同位置换成盐水。",
    caption:"金属块重 3.00 N，总体积 100 cm³。测力计每格 0.2 N，数值可从模型精读。液面变化忽略不计，物块不接触槽底。",
    columns:["液体","物块位置","排开体积","空气中重力","测力计示数","浮力"],
    prompt:"先用两组排开体积不同的记录，说明浮力怎样变。再比较刚浸没与继续下移，排开体积和浮力有变化吗？",
    hint:"浮力等于物块重力减去浸入后的测力计示数。在同种液体里，排开体积越大，浮力越大。完全浸没后，继续下移并不增加排开体积。排开体积相同，液体密度越大，浮力越大。",
    setup:setupBuoyancy,
  },
  29:{
    title:"验证阿基米德原理",file:"physics-archimedes.html",
    question:"物块少掉的示重，等于接液杯多出来的重量吗？",
    steps:"先看空气中物块和空杯的读数。让同一物块在水中浸入 50 cm³，等水流完再记录。保持液体不变，改为浸入 100 cm³ 重做。",
    caption:"每次开始时，溢水杯液面恰好在溢水口，接液杯为空且全部接住溢液。模型取 g = 10 N/kg。",
    columns:["液体","排开体积","物块在空气中","物块浸入示数","空杯重量","接液后杯重","浮力","排开液体的重力"],
    prompt:"每组都算两个差值。物块的空气中读数减去浸入示数，接液后杯重减去空杯重。两个差值在两组里各是多少？",
    hint:"浸入液体的物体受到的浮力，等于它排开液体所受的重力。浸入体积增加时，两边的差值可以同时变大，仍然相等。",
    setup:setupOverflow,
  },
  30:{
    title:"探究物体的浮沉条件",file:"physics-float-sink.html",
    question:"体积相同、都从水下松手，为什么三个盒子会有不同的浮沉结果？",
    steps:"盒子体积保持 100 cm³，每次都从完全浸没处松手。把质量依次设为 60 g、100 g、140 g，各记录一组。",
    caption:"箭头显示当前的力。盒子漂浮后，有一部分露出水面，排开体积减小。沉底时，盒子搁在透水支架上，还受到向上的支持力。",
    columns:["盒子质量","总体积","松手时浮力","重力","刚松手","最终状态"],
    prompt:"三组刚松手时的浮力相同吗？分别比较浮力和重力，说出盒子为什么上浮、悬浮或下沉。漂浮稳定后，两支力箭头又有什么变化？",
    hint:"松手时，浮力大于重力会上浮，相等会悬浮，小于重力会下沉。稳定漂浮时，露出水面的部分使排开体积减小，浮力减小到等于重力。",
    setup:setupFloat,
  },
};

const liquidList={water:"水",salt:"盐水"};
function choose(label,options,read,write){
  return control({label,options},read,write);
}
function tools(side){
  const box=node("div","measurement-controls fluid-controls");
  side.append(box);
  return box;
}
function statusAt(container){
  const status=node("p","fluid-status");
  status.setAttribute("role","status");
  container.append(status);
  return status;
}

function animate(duration,callback){
  const start=performance.now();
  if(matchMedia("(prefers-reduced-motion: reduce)").matches)duration=0;
  let last=-Infinity;
  function frame(now){
    const t=duration?clamp((now-start)/duration,0,1):1;
    if(t===1||now-last>=27){
      callback(t);
      last=now;
    }
    if(t<1)requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

function dragVertically(scene,handle,getPixelPosition,write){
  let drag;
  scene.addEventListener("pointerdown",event=>{
    if(!event.isPrimary||(event.pointerType==="mouse"&&event.button!==0)||!event.target.closest(handle))return;
    const svg=scene.querySelector("svg");
    drag={id:event.pointerId,start:event.clientY,position:getPixelPosition(),scale:350/svg.getBoundingClientRect().height};
    scene.setPointerCapture(event.pointerId);
  });
  scene.addEventListener("pointermove",event=>{
    if(drag?.id===event.pointerId)write(drag.position+(event.clientY-drag.start)*drag.scale);
  });
  for(const event of ["pointerup","pointercancel","lostpointercapture"]){
    scene.addEventListener(event,e=>{if(drag?.id===e.pointerId)drag=null;});
  }
}

function setupPressure({scene,side}){
  const state={depth:4,liquid:"water",face:"up"}, controls=tools(side);
  const change=(key,value)=>{state[key]=value;draw();};
  const depth=slider("上下移动探头 · 深度",{min:0,max:16,step:1,unit:" cm"},value=>change("depth",value));
  const liquid=choose("更换槽内液体",liquidList,()=>state.liquid,value=>change("liquid",value));
  const face=choose("转动探头膜面",{up:"向上",right:"向右",down:"向下"},()=>state.face,value=>change("face",value));
  controls.append(depth.field,liquid.field,face.field);
  const update=readout(side);
  dragVertically(scene,".probe-handle",()=>state.depth*probeScale,pixels=>change("depth",clamp(Math.round(pixels/probeScale),0,16)));
  draw();
  function draw(){
    const m=liquidPressure(state);
    depth.update(state.depth);liquid.update();face.update();
    scene.innerHTML=manometerScene(m);
    update(["液体","膜面中心深度","U 形管高差","液体压强"],[m.fluid.name,cm(m.depth),cm(m.delta),kpa(m.pressure/1000)]);
  }
  return {record(){
    const m=liquidPressure(state);
    return [m.fluid.name,cm(m.depth),m.faceName,cm(m.delta),kpa(m.pressure/1000)];
  }};
}

function setupAtmosphere({scene,side}){
  const state={size:5,sealed:false,phase:"unprepared",time:0}, controls=tools(side);
  const size=choose("换注射器规格",{"5":"5 mL","10":"10 mL"},()=>state.size,value=>{
    Object.assign(state,{size:Number(value),phase:"unprepared",sealed:false,time:0});
    draw();
  });
  const purge=button("把活塞推至零刻线",()=>{
    Object.assign(state,{phase:"zeroed",sealed:false,time:0});
    draw();
  });
  const seal=button("堵住管口",()=>{state.sealed=!state.sealed;draw();});
  const pull=button("缓慢向外拉活塞",()=>{
    state.phase="running";
    draw();
    animate(1000,t=>{
      state.time=t;
      if(t===1)state.phase="observed";
      draw();
    });
  });
  controls.append(size.field,purge,seal,pull);
  const status=statusAt(controls), update=readout(side);
  draw();
  function draw(){
    const m=atmosphere(state,state.time);
    const phase=state.phase,running=phase==="running",observed=phase==="observed";
    size.update();size.field.querySelector("select").disabled=running;
    purge.hidden=phase==="zeroed"||running;
    seal.hidden=pull.hidden=phase==="unprepared"||observed;
    seal.disabled=pull.disabled=running;
    seal.setAttribute("aria-pressed",String(state.sealed));
    seal.textContent=state.sealed?"取下堵帽，打开管口":"堵住管口";
    purge.textContent=observed?"把活塞推回零刻线":"把活塞推至零刻线";
    scene.innerHTML=syringeScene(m,phase==="unprepared");
    update(["管口","活塞面积","起动拉力","大气压估值"],[m.sealed?"密封":"敞开",decimal(m.area)+" cm²",
      running||observed?force(m.indicated):"待拉动",observed&&m.sealed?kpa(m.pressure):"—"]);
    const message={
      unprepared:"先排气，把活塞推到零刻线。",
      zeroed:"可以保持敞开做对照，也可以装上堵帽后再拉。",
      running:"观察活塞刚开始移动时的读数。",
      observed:"起动读数已定格，可以记录。换条件前请把活塞推回零刻线。",
    }[phase];
    if(status.textContent!==message)status.textContent=message;
  }
  return {record(){
    if(state.phase!=="observed")return "先从零刻线缓慢拉动活塞，等起动读数定格再记。";
    const m=atmosphere(state,1);
    return [m.sealed?"密封":"敞开",m.size+" mL",cm(m.length),decimal(m.area)+" cm²",force(m.startForce),
      m.sealed?kpa(m.pressure):"敞开对照"];
  }};
}

function setupBuoyancy({scene,side}){
  const state={liquid:"water",depth:60}, controls=tools(side);
  const move=value=>{state.depth=value;draw();};
  const depth=slider("下放金属块 · 导轨位置",{min:0,max:150,step:5,unit:""},move);
  const liquid=choose("更换槽内液体",liquidList,()=>state.liquid,value=>{state.liquid=value;draw();});
  controls.append(depth.field,liquid.field);
  const update=readout(side);
  dragVertically(scene,".block-handle",()=>positionForDepth(state.depth),pixels=>move(depthForPosition(pixels)));
  draw();
  function draw(){
    const m=buoyancyTest(state);
    depth.update(state.depth); liquid.update();
    depth.field.querySelector("output").textContent=m.label;
    scene.innerHTML=buoyancyScene(m);
    update(["物块位置","排开体积","测力计示数","浮力"],[m.label,volume(m.displaced),force(m.tension),force(m.buoyancy)]);
  }
  return {record(){
    const m=buoyancyTest(state);
    return [m.fluid.name,m.label,volume(m.displaced),force(blockWeight),force(m.tension),force(m.buoyancy)];
  }};
}

function setupOverflow({scene,side}){
  const state={liquid:"water",depth:50,phase:"ready",time:0}, controls=tools(side);
  const reset=(key,value)=>{Object.assign(state,{[key]:value,phase:"ready",time:0});draw();};
  const liquid=choose("更换溢水杯内液体",liquidList,()=>state.liquid,value=>reset("liquid",value));
  const depth=choose("选择金属块浸入体积",{"50":"50 cm³","100":"100 cm³"},()=>state.depth,value=>reset("depth",Number(value)));
  const lower=button("下放金属块并接液",()=>{
    state.phase="running";
    draw();
    animate(1250,t=>{
      state.time=t;
      if(t===1)state.phase="observed";
      draw();
    });
  });
  const refill=button("复位并重新装液",()=>reset("liquid",state.liquid));
  controls.append(liquid.field,depth.field,lower,refill);
  const status=statusAt(controls), update=readout(side);
  const fallback=node("div"), stage=document.createElementNS("http://www.w3.org/2000/svg","svg");
  stage.setAttribute("viewBox","0 0 780 306");
  stage.setAttribute("role","img");
  stage.setAttribute("aria-label","三维溢水杯、金属块、接液杯和两处读数");
  stage.hidden=true;
  scene.append(fallback,stage);
  let threeD=null;
  import("./solid-lab.js?v=5").then(()=>{
    stage.hidden=false;
    threeD=window.solidLab.mount(stage,"archimedes",()=>{threeD=null;stage.hidden=true;draw();});
    stage.hidden=!threeD;
    draw();
  }).catch(()=>{stage.hidden=true;});
  draw();
  function draw(){
    const m=archimedes(state,state.time);
    const running=state.phase==="running",complete=state.phase==="observed";
    liquid.update();depth.update();
    liquid.field.querySelector("select").disabled=depth.field.querySelector("select").disabled=running;
    lower.disabled=running;
    lower.hidden=complete;
    refill.hidden=!complete;
    fallback.hidden=Boolean(threeD);
    if(threeD)threeD(m);
    else fallback.innerHTML=overflowScene(m,running);
    update(["物块示数","接液杯重量","浮力","排开液体重力"],
      [force(m.tension),force(m.cup),complete?force(m.buoyancy):"待接液",complete?force(m.cup-emptyCupWeight):"待接液"]);
    const message=running?"等待溢出的液体流入接液杯。":complete?"水已流完。现在记录两边的读数和差值。":"溢水杯已装至溢口，接液杯待接液。先观察两边的初始示数。";
    if(status.textContent!==message)status.textContent=message;
  }
  return {record(){
    if(state.phase!=="observed")return "先下放物块，等溢出的液体全部流入右杯再记。";
    const m=archimedes(state,1);
    return [m.fluid.name,volume(m.displaced),force(blockWeight),force(m.tension),force(emptyCupWeight),
      force(m.cup),force(blockWeight-m.tension),force(m.cup-emptyCupWeight)];
  }};
}

function setupFloat({scene,side}){
  const state={mass:60,phase:"ready",time:0}, controls=tools(side);
  const reset=mass=>{Object.assign(state,{mass,phase:"ready",time:0});draw();};
  const mass=choose("调节盒子总质量",{"60":"60 g","100":"100 g","140":"140 g"},()=>state.mass,value=>reset(Number(value)));
  const release=button("松手观察",()=>{
    state.phase="running";
    draw();
    animate(1050,t=>{
      state.time=t;
      if(t===1)state.phase="observed";
      draw();
    });
  });
  const returnBox=button("放回水下原位",()=>reset(state.mass));
  controls.append(mass.field,release,returnBox);
  const status=statusAt(controls), update=readout(side);
  draw();
  function draw(){
    const m=floatSink(state,state.time), running=state.phase==="running",complete=state.phase==="observed";
    mass.update();
    mass.field.querySelector("select").disabled=running;
    release.disabled=running;
    release.hidden=complete;
    returnBox.hidden=!complete;
    scene.innerHTML=floatScene(m);
    update(["当前浮力","重力","排开体积","支持力","状态"],[force(m.buoyancy),force(m.gravity),volume(m.immersed*100),m.support?force(m.support):"—",
      complete?m.final:running?"刚松手 "+m.tendency:"完全浸没，待松手"]);
    const message=complete?"刚松手时"+m.tendency+"，最终"+m.final+"。现在可以记录。":
      running?"观察盒子移动以及两支力箭头的变化。":"先看完全浸没时的浮力和重力，再松手。";
    if(status.textContent!==message)status.textContent=message;
  }
  return {record(){
    if(state.phase!=="observed")return "先从完全浸没的位置松手，观察完整过程。";
    const m=floatSink(state,1);
    return [m.mass+" g","100 cm³",force(m.initialBuoyancy),force(m.gravity),m.tendency,m.final];
  }};
}

const parent=document.querySelector("#fluid-lab"),id=Number(document.body.dataset.fluidLab),lab=labs[id];
const bench=node("section","optical-bench measurement-bench fluid-bench");
const figure=node("figure","optical-view"),scene=node("div","measurement-scene"),side=node("div","bench-side");
figure.append(scene,node("figcaption","",lab.caption));side.append(node("p","",lab.steps));bench.append(figure,side);
parent.append(node("small","","实验 "+id+"　·　宏浩的物理实验室"),
  node("h1","",lab.title),node("p","",lab.question),bench);
const station=lab.setup({scene,side});
journal(parent,id,lab,station.record,{namespace:"fluid-bench"});
summary(parent,lab);
nav(parent,id,[26,28,29].includes(id)?[["独立练习","physics-exam/?id="+id+"&mode=practice"]]:[]);
