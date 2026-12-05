import {node} from "./ui.js";
import {button, control, journal, summary, nav, readout} from "./lab-bench-ui.js?v=1";
import {reading, densityNumber, densityUnit, fluidSamples, hasCalibration, hydrometer, lift, kinetic, potential}
  from "./energy-models.js?v=1";
import {densityScene, liftScene, kineticScene, potentialScene} from "./energy-apparatus.js?v=1";

const density=value=>densityNumber(value)+" "+densityUnit;
const heightOptions={"1":"1 m","2":"2 m","3":"3 m"};
const massOptions={"100":"100 g","200":"200 g"};
const massField={key:"mass",label:"换同尺寸、不同质量的球",options:massOptions};
const heightField={key:"height",label:"设释放高度",options:{"12":"12 cm","24":"24 cm"}};
const completed=phase=>phase==="observed";
const whenDone=(phase,value)=>completed(phase)?value:"—";

const labs={
  31:{
    title:"给简易密度计标刻度",file:"physics-hydrometer.html",
    question:"同一支密度计在密度更大的液体里，会浸得更深还是更浅？",
    steps:"从 0.80、1.00、1.20 三种标准液依次标线。每次轻放密度计，等它漂稳，点「记录当前实验」把液面高度标到管壁上。三条线标好后换待测液 A。",
    caption:"长度从管底量起，管内配重让它竖直漂浮。金色线固定在管壁上，密度计升降时会一起移动。模型假定有效横截面积恒定。",
    columns:["样品","浸入长度","记录的密度","记录结果"],
    prompt:"找两种标准液的记录。液体更密时，浸入长度怎样变？待测液 A 的液面对准哪一条线？",
    hint:"同一支密度计漂稳时，浮力和自重相等。液体越密，排开较小体积就能提供相同的浮力，因此浸入更浅。密度较大的刻线靠近管底。",
    defaults:{sample:"low"},
    fields:[{key:"sample",label:"更换样品",options:Object.fromEntries(Object.entries(fluidSamples).map(([id,liquid])=>
      [id,id==="unknown"?liquid.name:liquid.name+" "+densityUnit]))}],
    action:"轻放密度计",
    again:"提起再轻放",
    pending:"选好液体，让密度计自由漂稳。",
    wait:"等密度计漂稳后再标线或读数。",
    duration:()=>1050,
    model:hydrometer,
    draw:densityScene,
    ready:(state,marks)=>state.sample!=="unknown"||hasCalibration(marks)?"":"先分别用三种标准液标线，还差 "+(3-marks.size)+" 条。",
    status:m=>m.sample==="unknown"?"平视液面，读出它对应的已标刻线。":"漂稳了。点「记录当前实验」在管壁标出这一条线。",
    live:["样品","浸入长度","管壁密度读数","已标刻线"],
    values:(m,phase)=>[m.name,whenDone(phase,reading(m.immersion,"cm")),
      completed(phase)&&m.sample==="unknown"&&m.readingDensity!==null?density(m.readingDensity):"—",m.marks.size+" / 3"],
    record:m=>[m.name,reading(m.immersion,"cm"),m.readingDensity===null?"—":density(m.readingDensity),
      m.sample==="unknown"?"用刻线读数":"在管壁标线"],
  },
  32:{
    title:"测量提升物体所做的功",file:"physics-lifting-work.html",
    question:"提升同一个重物，升高到两倍高度时，拉力做的功也会变成两倍吗？",
    steps:"先选 10 N 的重物，从零刻度匀速升高 1 m 并记录。再只把高度改成 2 m 重做。也可保持 2 m，换 20 N 的重物。",
    caption:"从重物底面读竖直刻度。弹簧测力计每格 1 N，量程 0–25 N。模型按匀速段计算，绳和滑轮为理想器材。",
    columns:["重物","竖直拉力","底面上升高度","拉力做的功"],
    prompt:"用两组数据说明拉力和高度各变了什么。比较两组 F × h，算出的功相差多少？",
    hint:"在这个实验中，拉力竖直向上，物体也向上移动，拉力做的功 W = F × h。拉力相同，提升高度越大，做功越多。",
    defaults:{weight:"10",height:"1"},
    fields:[{key:"weight",label:"更换重物",options:{"10":"10 N","20":"20 N"}},{key:"height",label:"调目标提升高度",options:heightOptions}],
    action:"从零刻度匀速提升",
    again:"回到零刻度，再提升",
    pending:"让重物底面对准零线，再启动提升。",
    wait:"等重物到达目标刻线后再记。",
    duration:m=>m.time*1000,
    model:(s,t)=>lift({weight:Number(s.weight),height:Number(s.height),time:Number(s.height)*.8},t),
    draw:(m,phase)=>liftScene(m,phase,false),
    status:m=>"已升高 "+reading(m.traveled,"m")+"，请记录拉力和高度。",
    live:["竖直拉力","底面上升高度","拉力做功"],
    values:(m,phase)=>[phase==="ready"?"待启动":reading(m.weight,"N"),reading(m.traveled,"m"),whenDone(phase,reading(m.work,"J"))],
    record:m=>[reading(m.weight,"N"),reading(m.weight,"N"),reading(m.traveled,"m"),reading(m.work,"J")],
  },
  33:{
    title:"比较提升物体的功率",file:"physics-lifting-power.html",
    question:"同一个重物升到同一高度，较快的一次做功更多，还是功率更大？",
    steps:"选 12 N 的重物，先用快档提升 2 m 并记录。保留重物和高度，只换成慢档再做。",
    caption:"秒表从提升开始计时，到达 2 m 即停止。重物从同一零刻线出发，拉力在提升时保持不变。",
    columns:["重物","提升高度","拉力做的功","速度档位","提升用时","平均功率"],
    prompt:"比较快档和慢档。两次做的功一样吗？分别用做功量除以秒表读数，哪次功率更大？",
    hint:"平均功率 P = W ÷ t。在做功相同的两组中，用时越短，功率越大。12 N 重物升高 2 m，快档和慢档都做了 24 J 的功。",
    defaults:{weight:"12",speed:"fast"},
    fields:[{key:"weight",label:"更换重物",options:{"12":"12 N","24":"24 N"}},
      {key:"speed",label:"切换提升速度",options:{fast:"快档",slow:"慢档"}}],
    action:"启动提升并计时",
    again:"复位重物并再测一次",
    pending:"高度固定为 2 m。选好档位后再按启动。",
    wait:"等重物到达 2 m，秒表停下后再记。",
    duration:m=>m.time*1000,
    model:(s,t)=>({...lift({weight:Number(s.weight),height:2,time:s.speed==="fast"?2:4},t),
      speedName:s.speed==="fast"?"快档":"慢档"}),
    draw:(m,phase)=>liftScene(m,phase,true),
    status:m=>"秒表定格在 "+reading(m.elapsed,"s")+"，可以记录。",
    live:["竖直拉力","上升高度","秒表","平均功率"],
    values:(m,phase)=>[phase==="ready"?"待启动":reading(m.weight,"N"),reading(m.traveled,"m"),m.elapsed.toFixed(2)+" s",whenDone(phase,reading(m.power,"W"))],
    record:m=>[reading(m.weight,"N"),reading(m.traveled,"m"),reading(m.work,"J"),m.speedName,reading(m.elapsed,"s"),reading(m.power,"W")],
  },
  34:{
    title:"探究动能大小与哪些因素有关",file:"physics-kinetic-energy.html",
    question:"同一个小球从更高处滚下，撞到木块后会把它推得更远吗？",
    steps:"用 100 g 小球，先从 12 cm、再从 24 cm 高处静止释放。每次记录木块右边缘的位移。比较质量的影响时，固定高度、再换 200 g 同尺寸小球。",
    caption:"木块右边缘每次从 0 刻线出发，刻尺每小格 1 cm。木块、水平面和小球形状保持相同，用木块位移比较小球撞击时的动能大小。",
    columns:["小球质量","释放高度","碰撞前速度（模型）","木块位移"],
    prompt:"先用同一小球的两组比较速度，再用同一高度的两组比较质量。哪一组把木块推得更远？",
    hint:"质量相同时，小球速度越大，动能越大；速度相同时，小球质量越大，动能越大。木块位移用来比较撞击产生的效果。",
    defaults:{mass:"100",height:"12"},
    fields:[massField,heightField],
    action:"从静止释放小球",
    again:"木块回到零点，再释放",
    pending:"木块已放回起点。选好小球和高度后再释放。",
    wait:"等木块停稳后，从零点量到木块右边缘。",
    duration:m=>1350*Math.sqrt(m.height/12),
    model:(s,t)=>kinetic({mass:Number(s.mass),height:Number(s.height)},t),
    draw:kineticScene,
    solid:"kinetic",
    status:m=>"木块停稳，右边缘移了 "+reading(m.distance,"cm")+"。",
    live:["小球质量","释放高度","碰撞前速度","木块位移"],
    values:(m,phase)=>[reading(m.mass,"g"),reading(m.height,"cm"),whenDone(phase,reading(m.speed,"m/s")),
      phase==="ready"?"待释放":reading(m.traveled,"cm",1)],
    record:m=>[reading(m.mass,"g"),reading(m.height,"cm"),reading(m.speed,"m/s"),reading(m.distance,"cm")],
  },
  35:{
    title:"探究重力势能大小与哪些因素有关",file:"physics-gravitational-energy.html",
    question:"用同一个重锤，释放高度增加后，木桩会打进沙里多少？",
    steps:"先用 100 g 重锤，从桩顶上方 10 cm 落下并记录。保持重锤不变，再从 20 cm 落下。也可保持同一高度，换 200 g 重锤。",
    caption:"每次将木桩和沙层恢复到原位。虚线是木桩初始顶面，指针随木桩一同下移。下陷深度是模型读数，用于比较。",
    columns:["重锤质量","桩顶以上释放高度","木桩下陷深度"],
    prompt:"找两组只改高度的记录，再找两组只改质量的记录。各次木桩下陷如何变化？哪些条件前后保持相同？",
    hint:"以同一位置为参照，物体质量相同时位置越高，重力势能越大；位置相同时质量越大，重力势能越大。同一沙层和木桩上，下陷深度可以反映撞击的效果。",
    defaults:{mass:"100",height:"10"},
    fields:[{key:"mass",label:"换同尺寸重锤",options:massOptions},
      {key:"height",label:"调重锤到桩顶的高度",options:{"10":"10 cm","20":"20 cm"}}],
    action:"松手释放重锤",
    again:"恢复沙层和木桩，再释放",
    pending:"木桩对准零线。选好重锤和高度后再释放。",
    wait:"等木桩停稳，再读指针低于零线多少。",
    duration:m=>m.duration,
    model:(s,t)=>potential({mass:Number(s.mass),height:Number(s.height)},t),
    draw:potentialScene,
    status:m=>"木桩停稳，下陷 "+reading(m.depth,"cm")+"，现在可以记录。",
    live:["重锤质量","释放高度","木桩下陷"],
    values:(m,phase)=>[reading(m.mass,"g"),reading(m.height,"cm"),phase==="ready"?"待释放":reading(m.pressed,"cm",1)],
    record:m=>[reading(m.mass,"g"),reading(m.height,"cm"),reading(m.depth,"cm")],
  },
};

function oldCalibration(file){
  try{
    const entries=JSON.parse(localStorage.getItem("hh-observations-1-"+file));
    return Array.isArray(entries)?entries.map(row=>row?.values).filter(Array.isArray):[];
  }catch{
    return [];
  }
}
function calibration(rows){
  const marks=new Map();
  for(const [name,length] of rows){
    const id=Object.keys(fluidSamples).find(key=>key!=="unknown"&&fluidSamples[key].name===name);
    if(!id)continue;
    const measured=Number.parseFloat(length);
    if(Number.isFinite(measured)&&Math.abs(measured-12/fluidSamples[id].rho)<.05)marks.set(id,measured);
  }
  return marks;
}

function station({scene,side,lab}){
  const state={...lab.defaults};
  const savedCalibration=lab.ready?oldCalibration(lab.file):[];
  let marks=calibration(savedCalibration),phase="ready",time=0,lastPhase,readingsKey,solidRender;
  const fields=node("div","measurement-controls energy-controls");
  const inputs=lab.fields.map(spec=>control(spec,()=>state[spec.key],value=>{
    state[spec.key]=value;phase="ready";time=0;refresh();
  }));
  inputs.forEach(input=>fields.append(input.field));
  const launch=button(lab.action,play);
  const status=node("p","energy-status");
  status.setAttribute("role","status");
  fields.append(launch,status);
  side.append(fields);
  const update=readout(side);
  const fallback=node("div");
  scene.append(fallback);
  if(lab.solid){
    const art=document.createElementNS("http://www.w3.org/2000/svg","svg");
    art.setAttribute("viewBox","0 0 780 306");
    art.setAttribute("role","img");
    art.setAttribute("aria-label","三维小球、斜面、木块和水平位移尺");
    art.hidden=true;
    scene.append(art);
    import("./solid-lab.js?v=5").then(()=>{
      art.hidden=false;
      solidRender=window.solidLab.mount(art,lab.solid,()=>{
        solidRender=null;
        art.hidden=true;
        refresh();
      });
      art.hidden=!solidRender;
      refresh();
    }).catch(()=>{art.hidden=true;});
  }
  refresh();

  function play(){
    const reason=lab.ready?.(state,marks);
    if(reason){status.textContent=reason;return;}
    phase="running";
    time=0;
    refresh();
    const start=performance.now();
    const duration=matchMedia("(prefers-reduced-motion: reduce)").matches?0:lab.duration(lab.model(state,time,marks));
    let last=-Infinity;
    function tick(now){
      time=duration?Math.max(0,Math.min(1,(now-start)/duration)):1;
      if(time===1)phase="observed";
      if(time===1||now-last>=28){refresh();last=now;}
      if(time<1)requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function refresh(){
    const m=lab.model(state,time,marks);
    if(phase!==lastPhase||phase==="ready"){
      const running=phase==="running";
      inputs.forEach(input=>{
        input.update();
        input.field.querySelector("select").disabled=running;
      });
      launch.disabled=running;
      launch.textContent=phase==="observed"?lab.again:lab.action;
      status.textContent=phase==="observed"?lab.status(m):running?lab.wait:lab.ready?.(state,marks)||lab.pending;
      lastPhase=phase;
    }
    fallback.hidden=Boolean(solidRender);
    if(solidRender)solidRender(m);
    else fallback.innerHTML=lab.draw(m,phase);
    const values=lab.values(m,phase),key=values.join("|");
    if(readingsKey!==key){update(lab.live,values);readingsKey=key;}
  }

  return {record(){
    if(phase!=="observed")return lab.ready?.(state,marks)||lab.wait;
    return lab.record(lab.model(state,1,marks));
  },onChange:lab.ready?rows=>{
    marks=calibration([...savedCalibration,...rows.map(item=>item.values)]);
    refresh();
  }:undefined};
}

const parent=document.querySelector("#energy-lab");
const id=Number(document.body.dataset.energyLab), lab=labs[id];
const bench=node("section","optical-bench measurement-bench energy-bench");
const visual=node("figure","optical-view"),scene=node("div","measurement-scene"),side=node("div","bench-side");
visual.append(scene,node("figcaption","",lab.caption));side.append(node("p","",lab.steps));
bench.append(visual,side);
parent.append(node("small","","实验 "+id+"　·　宏浩的物理实验室"),
  node("h1","",lab.title),node("p","",lab.question),bench);
const experiment=station({scene,side,lab});
journal(parent,id,lab,experiment.record,{namespace:"energy-bench",onChange:experiment.onChange});
summary(parent,lab);
nav(parent,id,id===31?[["独立练习","physics-exam/?id=31&mode=practice"]]:[]);
