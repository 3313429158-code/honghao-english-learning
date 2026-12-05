import {node} from "./ui.js";
import {button, slider, control, journal, summary, nav, readout} from "./lab-bench-ui.js?v=1";
import {balanceModel, solidModel, saltModel, stoneModel, springModel, weightPieces,
  grams, ml, density, newtons, setting} from "./measurement-models.js?v=1";
import {balanceFallback, drawSolid, drawSalt, drawStone, drawSpring} from "./measurement-apparatus.js?v=1";

const labs = {
  16: {
    title: "用托盘天平测量物体的质量",
    file: "physics-balance.html",
    noteKey: "hh-lab-note-balance",
    question: "砝码保持不动，移动游码能把天平调回平衡吗？",
    steps: "空盘、游码在 0 时，先转平衡螺母。调平后放物体 A，选 35 g 砝码并记录；再只移动游码，平衡后记一组。",
    caption: "左盘放物体，右盘加砝码。分度盘的指针看是否居中，游码标尺从左边缘读数，每小格 0.2 g。",
    columns: ["物体", "右盘砝码", "游码", "空盘调平", "指针与横梁", "测得质量"],
    prompt: "选同一个物体、砝码相同的两组。游码移了多少？指针怎么变？平衡时物体质量由哪两部分相加？",
    hint: "右盘砝码偏轻时左盘低。把游码向右移，右侧力矩增大。指针回到中央时，用右盘砝码总质量加游码示数求物体质量。放上物体后，平衡螺母保持原位。",
    build: setupBalance,
  },
  17: {
    title: "探究物质的质量与体积的关系",
    file: "physics-mass-volume.html",
    noteKey: "hh-lab-note-mass-volume",
    question: "同一种材料，体积变成两倍，质量也会变成两倍吗？",
    steps: "先称 5 cm³ 的铝块并记录。只把体积改为 10 cm³，再把新样品放上秤、记录。",
    caption: "样品是实心块，体积已知。记录后，右图才会画上这一组的测量点。",
    columns: ["材料", "体积", "秤上质量", "质量 ÷ 体积"],
    prompt: "用两组同种材料的数据，说出体积和质量各变了几倍。它们的质量除以体积，结果一样吗？",
    hint: "同种均匀材料的质量与体积成正比，图上的测量点沿着同一条直线。换成铁块时，保持体积相同再称，可以比较哪种材料同体积更重。",
    build: setupSolid,
  },
  18: {
    title: "测量盐水的密度",
    file: "physics-salt-density.html",
    noteKey: "hh-lab-note-salt-density",
    question: "同一杯盐水，倒出的量变了，算出的密度会变吗？",
    steps: "先称烧杯和盐水的总质量，再倒出 20 mL，放回烧杯称剩余总质量。记录后用同种盐水重做一次，只把倒出量改成 40 mL。",
    caption: "秤上显示的是烧杯和杯中盐水的总质量。量筒每小格 2 mL，平视弯月面的最低点。",
    columns: ["盐水", "倒前总质量", "倒后总质量", "倒出体积", "倒出质量", "密度"],
    prompt: "选同种盐水、倒出体积不同的两组。哪两个量一起变大？倒出的质量除以体积，结果有没有变？",
    hint: "倒出质量等于倒前总质量减去倒后总质量。用这个质量除以量筒里倒出的体积。同种盐水的组成和温度相同时，取多取少，密度相同。",
    build: setupSalt,
  },
  19: {
    title: "测量小石块的密度",
    file: "physics-stone-density.html",
    question: "同一块石头换一个初始水位，完全浸没后排开水的体积会变吗？",
    steps: "把量筒设为 30 mL，先称石块 A，再一点点把它放入水中。完全浸没后记录。复位后只把初始水位换成 40 mL，重复一次。",
    caption: "用细线悬挂。完全浸没后，量筒增加的体积就是石块体积。模型忽略细线体积、吸水和气泡。",
    columns: ["石块", "质量", "初始水量", "浸没后读数", "排开体积", "密度"],
    prompt: "选同一石块、初始水位不同的两组。分别用末读数减初读数，比较排开的体积，再比较密度。",
    hint: "完全浸没后，石块排开水的体积等于石块自身的体积。初始水位和末水位可以不同，但同一石块的水位差一样。只浸进去一部分时，水位差只对应已经浸进去的部分。",
    build: setupStone,
  },
  20: {
    title: "用弹簧测力计测量力",
    file: "physics-spring-force.html",
    question: "校零以后，拉力变为两倍，指针走的小格数和弹簧伸长量也会变成两倍吗？",
    steps: "挂钩空载时调节旋钮，让红指针对准 0 并确认。然后向下拉挂钩，分别让指针停在 1.0 N 和 2.0 N，各记录一次。",
    caption: "量程 0–5 N，每小格 0.2 N。沿弹簧轴线拉，等指针稳定后平视读数。模型在弹性限度内。",
    columns: ["空载校零", "指针走过小格", "测力计示数", "弹簧伸长量"],
    prompt: "选两次不同的拉力。力变为两倍时，格数和伸长量各怎样变？如果空载指针不在 0，为什么先校零？",
    hint: "空载时先把指针对准 0，读数可从零线开始数。在弹性限度内，弹簧伸长量与拉力成正比。每格 0.2 N，走 5 小格是 1.0 N。",
    build: setupSpring,
  },
};

function toolbar(side) {
  const controls = node("div", "measurement-controls");
  side.append(controls);
  return controls;
}

function statusAt(side) {
  const status = node("p", "measurement-message");
  status.setAttribute("role", "status");
  side.append(status);
  return status;
}

function setupBalance({side, scene}) {
  const state = {nuts: 0, calibrated: false, sample: "", pieces: weightPieces.map(()=>false), rider: 0};
  const controls = toolbar(side);
  const nut = slider("转动平衡螺母", {min:-5, max:5, step:1, unit:" 档"}, value => {state.nuts=value;draw();});
  const rider = slider("移动游码", {min:0, max:5, step:.2, unit:" g"}, value => {state.rider=value;draw();});
  const confirm = button("确认空载调平", () => {
    if (Math.abs(balanceModel(state).imbalance) > .001) {
      status.textContent = "指针还没有对准中央。看它偏向哪边，再转一点平衡螺母。";
      return;
    }
    state.calibrated=true;
    state.sample="A";
    draw();
  });
  const sample = control({label:"放到左盘",options:{A:"物体 A", B:"物体 B", C:"物体 C"}},
    () => state.sample || "A", value => {state.sample=value;draw();});
  const weights = node("fieldset", "measurement-weights");
  weights.append(node("legend", "", "逐枚取放右盘砝码"));
  const toggles = weightPieces.map((value, i) => {
    const key = button(value + " g" + (i===1?" A":i===2?" B":""), () => {
      state.pieces[i]=!state.pieces[i];
      draw();
    });
    weights.append(key);
    return key;
  });
  const reset = button("卸下物体和砝码，复位", () => {
    Object.assign(state,{nuts:0, calibrated:false, sample:"", pieces:weightPieces.map(()=>false), rider:0});
    draw();
  });
  controls.append(nut.field, confirm, sample.field, weights, rider.field, reset);
  const reads = readout(side), status = statusAt(side);
  const stage = document.createElementNS("http://www.w3.org/2000/svg","svg");
  stage.setAttribute("viewBox", "0 0 780 306");
  stage.setAttribute("role", "img");
  stage.setAttribute("aria-label", "托盘天平、平衡螺母、砝码、分度盘和游码标尺");
  scene.append(stage);
  let render3D = null;
  let row;
  draw();
  import("./solid-lab.js?v=5").then(() => {
    render3D = window.solidLab.mount(stage, "balance", () => {
      render3D = null;
      draw();
    });
    draw();
  }).catch(() => { /* The illustrated scene remains available. */ });

  function draw() {
    const model=balanceModel(state);
    const fullMass = model.mass===null?"—":grams(model.mass);
    nut.update(state.nuts,5,state.calibrated);
    confirm.hidden=state.calibrated;
    reset.hidden=!state.calibrated;
    sample.update();
    sample.field.hidden=weights.hidden=rider.field.hidden=!state.calibrated;
    rider.update(state.rider);
    toggles.forEach((key,i)=>key.setAttribute("aria-pressed",String(state.pieces[i])));
    if (render3D) render3D({nut:model.nuts, load:model.load, weights:model.weights, slider:model.rider,
      weighing:model.weighing, difference:model.imbalance});
    else stage.innerHTML=balanceFallback(model,state.sample);
    reads(["指针与横梁","右盘砝码","游码","测得质量"],[model.position,setting(model.load," g"),grams(model.rider),fullMass]);
    status.textContent=state.calibrated?"根据指针的方向调整砝码或游码。":"看分度盘，先把指针对到中央。";
    row=[state.sample?"物体 "+state.sample:"空盘",setting(model.load," g"),grams(model.rider),
      state.calibrated?"已调平":"待确认",model.position,fullMass];
  }
  return {record:() => state.calibrated?row:"先确认空载调平，再放物体和砝码。"};
}

function setupSolid({side, scene}) {
  const state={material:"aluminum",volume:5,onScale:false};
  let history=[];
  const change=(key,value)=>{state[key]=value;state.onScale=false;draw();};
  const controls=toolbar(side);
  const material=control({label:"选择材料",options:{aluminum:"铝块",iron:"铁块"}},()=>state.material,value=>change("material",value));
  const volume=slider("更换同种材料的样品 · 体积", {min:5,max:20,step:5,unit:" cm³"}, value=>change("volume",value));
  const place=button("把样品放上秤",()=>{state.onScale=!state.onScale;draw();});
  controls.append(material.field,volume.field,place);
  const reads=readout(side);
  draw();

  function draw() {
    const model=solidModel(state);
    material.update();
    volume.update(model.volume);
    place.textContent=model.onScale?"取下样品":"把样品放上秤";
    scene.innerHTML=drawSolid(model,history);
    reads(["材料","体积","秤上读数"],[model.name,setting(model.volume," cm³"),grams(model.mass)]);
  }
  return {
    record() {
      const model=solidModel(state);
      if(!model.onScale)return "先把选好的样品放到电子秤上。";
      return [model.name,setting(model.volume," cm³"),grams(model.mass),density(model.mass/model.volume)];
    },
    onChange(rows) {history=rows;draw();},
  };
}

function setupSalt({side, scene}) {
  const state = {sample:"A",stage:"start",target:20,poured:0,initialMass:null};
  const controls = toolbar(side), buttons = node("div","measurement-actions");
  const choice = control({label:"选择盐水",options:{A:"盐水 A",B:"盐水 B"}},()=>state.sample,value=>{state.sample=value;draw();});
  const volume = slider("设定倒入量筒的体积", {min:2,max:80,step:2,unit:" mL"}, value=>{state.target=value;draw();});
  const weigh = button("称量并拿起烧杯",()=>{
    state.initialMass=saltModel(state).scale;
    state.stage="held";
    draw();
  });
  const pour = button("倒入量筒",()=>{
    state.stage="flow";
    const started=performance.now(), duration=matchMedia("(prefers-reduced-motion: reduce)").matches?0:640;
    draw();
    function frame(now) {
      const share=duration?Math.min(1,(now-started)/duration):1;
      state.poured=state.target*share;
      if(share===1)state.stage="poured";
      draw();
      if(share<1)requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  });
  const putBack = button("把烧杯放回秤上",()=>{state.stage="end";draw();});
  const reset = button("同种盐水重新测",()=>{
    Object.assign(state,{stage:"start",poured:0,initialMass:null});
    draw();
  });
  buttons.append(weigh,pour,putBack,reset);
  controls.append(choice.field,volume.field,buttons);
  const reads=readout(side), status=statusAt(side);
  draw();

  function draw() {
    const m=saltModel(state), stage=m.stage;
    choice.update();
    choice.field.hidden=stage!=="start";
    volume.field.hidden=stage==="start";
    volume.update(state.target,80,stage!=="held");
    weigh.hidden=stage!=="start";
    pour.hidden=stage!=="held";
    putBack.hidden=stage!=="poured";
    reset.hidden=stage!=="end";
    scene.innerHTML=drawSalt(m);
    reads(["电子秤","量筒","倒前总质量"],[grams(m.scale),ml(m.poured),m.initialMass===null?"—":grams(m.initialMass)]);
    status.textContent={
      start:"先称量装有全部盐水的烧杯。",held:"调好要倒入量筒的体积，再倒盐水。",flow:"正在倒入盐水。",
      poured:"读量筒后，把烧杯放回秤盘。",end:"称量完成。记录当前实验，再做另一组。",
    }[stage];
  }
  return {record(){
    const m=saltModel(state);
    if(!m.complete)return "先完成倒前称量、倒入量筒和倒后称量，再记录。";
    return ["盐水 "+m.sample,grams(m.initialMass),grams(m.scale),ml(m.poured),grams(m.difference),density(m.calculatedDensity)];
  }};
}

function setupStone({side, scene}) {
  const state = {sample:"A",water:30,stage:"start",depth:0,initialVolume:null,initialMass:null};
  const controls = toolbar(side);
  const sample = control({label:"选择石块",options:{A:"石块 A",B:"石块 B"}},()=>state.sample,value=>{state.sample=value;draw();});
  const water = slider("调整量筒初始水量", {min:20,max:50,step:5,unit:" mL"}, value=>{state.water=value;draw();});
  const depth = slider("下放石块 · 吊线位置", {min:0,max:100,step:1,unit:""}, value=>{state.depth=value;draw();});
  const lift = button("称量并提起石块",()=>{
    state.initialVolume=state.water;
    state.initialMass=stoneModel(state).mass;
    state.stage="weighed";
    draw();
  });
  const reset = button("取出石块，复位再测",()=>{
    Object.assign(state,{stage:"start",depth:0,initialVolume:null,initialMass:null});
    draw();
  });
  controls.append(sample.field,water.field,depth.field,lift,reset);
  const reads=readout(side), status=statusAt(side);
  draw();

  function draw() {
    const m=stoneModel(state), moved=state.stage==="weighed";
    sample.update();
    sample.field.hidden=water.field.hidden=lift.hidden=moved;
    water.update(state.water);
    depth.field.hidden=reset.hidden=!moved;
    depth.update(state.depth);
    scene.innerHTML=drawStone(m);
    const immersion=m.complete?"完全浸没":m.immersion>0?"部分浸没":"未入水";
    reads(["已称石块质量","量筒液面","石块状态"],[!moved?"—":grams(m.initialMass),ml(m.reading),moved?immersion:"在秤盘上"]);
    status.textContent=moved?(m.complete?"石块完全浸没，可以记录。":"边下放边看，水面怎样变化？"):"选好水量，称量干燥的石块。";
  }
  return {record(){
    const m=stoneModel(state);
    if(!m.complete)return "先称质量，再下放石块，等它完全浸没后记录。";
    return ["石块 "+m.sample,grams(m.initialMass),ml(m.initialVolume),ml(m.reading),ml(m.delta),density(m.calculatedDensity)];
  }};
}

function setupSpring({side, scene}) {
  const state={zero:0,checked:false,divisions:0};
  const controls=toolbar(side);
  const zero=slider("转动校零旋钮", {min:-2,max:2,step:1,unit:" 档"}, value=>{state.zero=value;draw();});
  function pull(value) {
    state.divisions=Math.max(0,Math.min(25,value));
    draw();
  }
  const hook=slider("沿轴线向下拉挂钩", {min:0,max:25,step:1,unit:" 小格"}, pull);
  const confirm=button("确认空载校零",()=>{
    if(springModel(state).level!==0){status.textContent="红指针还没有对准 0 刻线，再调一下旋钮。";return;}
    state.checked=true;
    draw();
  });
  const reset=button("放开挂钩并复位",()=>{Object.assign(state,{zero:0,checked:false,divisions:0});draw();});
  controls.append(zero.field,confirm,hook.field,reset);
  const reads=readout(side), status=statusAt(side);
  let drag;
  scene.addEventListener("pointerdown", event=>{
    if (!state.checked || !event.isPrimary || (event.pointerType==="mouse" && event.button!==0) ||
      !event.target.closest("[data-hook-hit]")) return;
    drag={id:event.pointerId,start:event.clientY,divisions:state.divisions,
      step:scene.querySelector("svg").getBoundingClientRect().height/340*3.15};
    scene.setPointerCapture(drag.id);
  });
  scene.addEventListener("pointermove", event=>{
    if(drag?.id===event.pointerId)pull(drag.divisions + Math.round((event.clientY-drag.start)/drag.step));
  });
  for(const type of ["pointerup","pointercancel","lostpointercapture"]){
    scene.addEventListener(type, event=>{if(drag?.id===event.pointerId)drag=null;});
  }
  draw();

  function draw() {
    const m=springModel(state);
    zero.update(state.zero,2,state.checked);
    confirm.hidden=state.checked;
    hook.field.hidden=reset.hidden=!state.checked;
    hook.update(state.divisions,25,!state.checked);
    scene.dataset.adjustable=String(state.checked);
    scene.innerHTML=drawSpring(m);
    reads(["当前指针","拉力","伸长量"],[newtons(m.reading),state.checked?newtons(m.force):"待校零",setting(m.extension," cm")]);
    status.textContent=state.checked?"可以拖动图中的挂钩，也可以用滑条调节。":"空载时让红色指针对准 0。";
  }
  return {record(){
    const m=springModel(state);
    if(!m.checked)return "先把空载指针对准 0，再确认校零。";
    return ["已校零",String(m.divisions),newtons(m.reading),setting(m.extension," cm")];
  }};
}

const parent=document.querySelector("#measurement-lab"), id=Number(document.body.dataset.measurementLab);
const lab=labs[id], bench=node("section","optical-bench measurement-bench");
const visual=node("figure","optical-view"), side=node("div","bench-side"), scene=node("div","measurement-scene");
visual.append(scene,node("figcaption","",lab.caption));
side.append(node("p","",lab.steps));
bench.append(visual,side);
parent.append(node("small","","实验 "+id+"　·　宏浩的物理实验室"),node("h1","",lab.title),node("p","",lab.question),bench);
const station=lab.build({side,scene});
journal(parent,id,lab,station.record,{namespace:"measurement-bench",onChange:station.onChange});
summary(parent,lab);
nav(parent,id,[16,18,19,20].includes(id)?[["独立练习","physics-exam/?id="+id+"&mode=practice"]]:[]);
