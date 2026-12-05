import {node} from "./ui.js";
import {button, slider, control, journal, summary, nav, readout} from "./lab-bench-ui.js?v=1";
import {force, cm, gravityModel, cartModel, cardModel, frictionModel, pressureModel} from "./force-models.js?v=1";
import {gravityScene, cartFallback, cardScene, frictionScene, pressureScene} from "./force-apparatus.js?v=1";

const labs = {
  21: {
    title:"探究重力的大小跟质量的关系",
    file:"physics-gravity-mass.html",
    question:"钩码总质量变成两倍，测得的重力也会变成两倍吗？",
    steps:"先挂上 1 个 50 g 钩码，读指针并记录。再只增加 1 个相同钩码，等指针稳定后记第二组。",
    caption:"测力计已调零，量程 0–3 N，每小格 0.1 N。量程内可挂 0–5 个同样的钩码。模型取 g = 10 N/kg。",
    columns:["钩码个数","总质量","测力计示数","重力 ÷ 质量"],
    prompt:"比较两组。总质量、重力各增加了多少？把重力除以质量，两组的比值一样吗？",
    hint:"同一地点，物体受到的重力与质量成正比。图中的每个点来自一组记录；若再挂第 3 个钩码，可以先预测测力计示数，再验证。",
    setup:setupGravity,
  },
  22: {
    title:"用小车和斜面探究阻力对运动的影响",
    file:"physics-cart-resistance.html",
    question:"同一辆小车从同一高度静止释放，水平面越光滑，小车会滑得更远吗？",
    steps:"从 10 cm 高处把车放开，让它在毛巾上停稳并记录。保持释放高度不变，换成木板再做一次。也可以加做棉布。",
    caption:"用车头对准斜面底端的 0 刻线作为水平滑行的起点。距离为模型读数，动画按比例慢放。",
    columns:["水平面","释放高度","释放方式","水平滑行距离"],
    prompt:"挑出释放高度相同、只换水平面的两组。哪次滑得更远？这说明哪次水平面的阻力更小？",
    hint:"同一辆车从同一斜面的同一高度滑下，进入水平面时速度相同。阻力越小，减速越慢，滑得越远。把释放高度也改了，就要重新找同一高度的记录来比。",
    defaults:{material:"0",height:"10"},
    fields:[
      {key:"material",label:"更换水平面",options:{"0":"毛巾","1":"棉布","2":"木板"}},
      {key:"height",label:"抬放小车 · 释放高度",options:{"10":"10 cm","15":"15 cm"}},
    ],
    model:(s,t)=>cartModel({material:Number(s.material),height:Number(s.height)},t),
    duration:m=>m.duration,
    action:"从静止释放小车",
    again:"再释放一次",
    pending:"把小车放到选定高度，再从静止释放。",
    wait:"等小车停稳后再记录，读数从斜面底端算起。",
    columnsLive:["水平面","释放高度","水平刻度"],
    values:(m,phase)=>[m.surfaceName,cm(m.height),phase==="ready"?"待释放":m.t<m.slopePart?"车头还在斜面":cm(m.traveled)],
    status:m=>"停车位置在 "+cm(m.distance)+"，可以记录。",
    row:m=>[m.surfaceName,cm(m.height),"由静止释放",cm(m.distance)],
    draw:cartFallback,
    cart3D:true,
  },
  23: {
    title:"探究二力平衡的条件",
    file:"physics-two-force-balance.html",
    question:"两个力一样大、方向相反，错开作用线后卡片还能保持静止吗？",
    steps:"让 A、B 两点各受 1 N，方向相反且作用线重合。释放后记录。只把 B 点的作用线上移，再释放比较。",
    caption:"俯视卡片。A 点始终向左受力，B 点可切换方向和挂点。箭头表示释放时的两个力，动画展示卡片的初始运动。",
    columns:["A 点拉力","B 点拉力","两力方向","作用线","释放后"],
    defaults:{left:"1",right:"1",direction:"right",offset:"same"},
    fields:[
      {key:"left",label:"A 点拉力",options:{"1":"1 N","2":"2 N","3":"3 N"}},
      {key:"right",label:"B 点拉力",options:{"1":"1 N","2":"2 N","3":"3 N"}},
      {key:"direction",label:"B 点拉力方向",options:{right:"向右",left:"向左"}},
      {key:"offset",label:"移动 B 点作用线",options:{same:"与 A 点重合",high:"上移 · 与 A 点错开"}},
    ],
    prompt:"比较两组。两个拉力的大小、方向是否改变？卡片从保持静止变成什么？还可以各只改一次大小或方向来检验。",
    hint:"同一个物体上，两个力大小相等、方向相反、作用在同一直线上时才平衡。错开作用线时，合力仍可以为零，但这对力会让卡片转动。",
    model:(s,t)=>cardModel({...s,left:Number(s.left),right:Number(s.right)},t),
    duration:()=>760,
    action:"释放卡片",
    again:"放回并重新释放",
    pending:"选好两个拉力，再松开卡片。",
    wait:"看完释放后的运动再记录。",
    columnsLive:["A 点","B 点","作用线","释放后"],
    values:(m,phase)=>[force(m.left)+" 向左",force(m.right)+(m.pullRight?" 向右":" 向左"),m.lines,phase==="observed"?m.outcome:"待观察"],
    status:m=>"释放后卡片"+m.outcome+"，可以记录。",
    row:m=>[force(m.left),force(m.right),m.relation,m.lines,m.outcome],
    draw:cardScene,
  },
  24: {
    title:"探究影响滑动摩擦力大小的因素",
    file:"physics-sliding-friction.html",
    question:"用同一块木块，怎样分别比较压力和接触面粗糙程度对滑动摩擦力的影响？",
    steps:"在木板上匀速拉木块，记下示数。先只加砝码，再匀速拉并记录。接着保留砝码，只把木板换成粗布，再测一次。",
    caption:"测力计已调零，量程 0–5 N，每小格 0.2 N。读数取正在滑动的一段，忽略启动瞬间。模型固定木块底面。",
    columns:["接触面","压力","拉动方式","测力计示数","可由示数读出的摩擦力"],
    defaults:{surface:"wood",load:"bare",motion:"steady"},
    fields:[
      {key:"surface",label:"更换接触面",options:{wood:"木板",cloth:"粗布"}},
      {key:"load",label:"调木块对接触面的压力",options:{bare:"木块 4 N",added:"再加 4 N 砝码"}},
      {key:"motion",label:"拉动方式",options:{steady:"匀速",accelerate:"加速（对照）"}},
    ],
    prompt:"找两组接触面相同的匀速记录，比较加砝码前后；再找两组压力相同的匀速记录，比较木板和粗布。",
    hint:"匀速时，水平方向的拉力与滑动摩擦力大小相等。相同接触面，压力增大，滑动摩擦力增大；同样的压力，接触面更粗糙，滑动摩擦力通常更大。加速时，拉力比滑动摩擦力大。",
    model:(s,t)=>frictionModel(s,t),
    duration:()=>1200,
    action:"沿水平方向拉木块",
    again:"放回起点再拉",
    pending:"选好条件再开始拉。第一次选匀速。",
    wait:"等滑动阶段的读数定格，再记录。",
    columnsLive:["压力","运动","测力计示数","摩擦力读值"],
    values:(m,phase)=>[force(m.normal),m.motionName,phase==="ready"?"待拉动":force(m.pull),
      phase!=="observed"?"待测":m.accelerated?"示数不可直接换算":force(m.friction)],
    status:m=>m.accelerated?"读数已定格。加速时，示数是拉力，不能直接当作摩擦力。":"匀速段读数已定格，可以记录。",
    row:m=>[m.surfaceName,force(m.normal),m.motionName,force(m.pull),m.accelerated?"不可直接读出":force(m.friction)],
    draw:(m,phase)=>frictionScene(m,phase!=="ready"),
  },
  25: {
    title:"探究压力的作用效果",
    file:"physics-pressure-effect.html",
    question:"压同一块海绵，增大压力和减小受力面积，各会让压痕怎样变化？",
    steps:"先用 4 N、宽面压海绵并记录。宽面不变，加到 8 N 再记一组。接着保持 8 N，把压块翻到窄面，再测一次。",
    caption:"虚线标出海绵未下陷的高度，从 0 刻线平视到压块底面。凹陷深度为模拟读数，用来比较压力的作用效果。",
    columns:["压力","朝下的面","受力面积","凹陷深度"],
    defaults:{weight:"4",face:"wide"},
    fields:[
      {key:"weight",label:"加减压块上的砝码",options:{"4":"压块 4 N","8":"压块加砝码 8 N"}},
      {key:"face",label:"翻转压块",options:{wide:"宽面朝下 · 8 cm²",narrow:"窄面朝下 · 4 cm²"}},
    ],
    prompt:"用两组只改压力的记录说一次，再用两组只改面积的记录说一次。每一次都说清保持了什么，凹陷变了多少。",
    hint:"受力面积相同时，压力越大，压痕越深；压力相同时，受力面积越小，压痕越深。比较时一次只改一个条件。",
    model:(s,t)=>pressureModel({...s,weight:Number(s.weight)},t),
    duration:()=>840,
    action:"轻放到海绵上",
    again:"抬起并重新轻放",
    pending:"先选砝码和朝下的一面，再轻轻放手。",
    wait:"等海绵的凹陷稳定以后再记录。",
    columnsLive:["压力","受力面积","凹陷深度"],
    values:(m,phase)=>[force(m.weight),m.area+" cm²",phase==="ready"?"待轻放":mm(m.indent)],
    status:m=>"海绵下陷 "+mm(m.depth)+"，可以记录。",
    row:m=>[force(m.weight),m.wide?"宽面":"窄面",m.area+" cm²",mm(m.depth)],
    draw:pressureScene,
  },
};

const mm = number => Number(number.toFixed(1))+" mm";
const formatMass = number => number.toFixed(2)+" kg";

function setupGravity({scene,side}) {
  const state={count:1};
  const controls=node("div","measurement-controls");
  const amount=slider("增减相同钩码", {min:0,max:5,step:1,unit:" 个"}, value=>{
    state.count=value;draw();
  });
  const changes=node("div","channel-buttons");
  const less=button("取下 1 个",()=>{state.count--;draw();});
  const more=button("挂上 1 个",()=>{state.count++;draw();});
  changes.append(less,more);
  controls.append(amount.field,changes);
  side.append(controls);
  const update=readout(side);
  let rows=[];
  draw();
  function draw(){
    const m=gravityModel(state);
    amount.update(state.count);
    less.disabled=state.count===0;
    more.disabled=state.count===5;
    scene.innerHTML=gravityScene(m,rows);
    update(["钩码","总质量","测力计示数"],[m.count+" 个",formatMass(m.mass),force(m.weight)]);
  }
  return {record(){
    const m=gravityModel(state);
    return [m.count+" 个",formatMass(m.mass),force(m.weight),m.count?m.g.toFixed(1)+" N/kg":"—"];
  },onChange(history){rows=history;draw();}};
}

function setupTrial({scene,side,lab}) {
  const state={...lab.defaults};
  let phase="ready",time=0,render3D,renderedPhase,readingsKey;
  const controls=node("div","measurement-controls force-controls");
  const fields=lab.fields.map(spec=>control(spec,()=>state[spec.key],value=>{
    state[spec.key]=value;phase="ready";time=0;refresh();
  }));
  fields.forEach(({field})=>controls.append(field));
  const action=button(lab.action,play);
  const status=node("p","force-status");
  status.setAttribute("role","status");
  controls.append(action,status);
  side.append(controls);
  const update=readout(side);

  let stage;
  if(lab.cart3D){
    stage=document.createElementNS("http://www.w3.org/2000/svg","svg");
    stage.setAttribute("viewBox","0 0 780 306");
    stage.setAttribute("role","img");
    stage.setAttribute("aria-label","三维小车、斜面和有零刻线的水平轨道");
    stage.hidden=true;
    scene.append(stage);
    import("./solid-lab.js?v=5").then(()=>{
      stage.hidden=false;
      render3D=window.solidLab.mount(stage,"cart",()=>{
        stage.hidden=true;
        render3D=null;
        refresh();
      });
      stage.hidden=!render3D;
      refresh();
    }).catch(()=>{stage.hidden=true;});
  }
  const picture=node("div");
  scene.prepend(picture);
  refresh();

  function play(){
    phase="running";time=0;refresh();
    const start=performance.now();
    const measured=lab.model(state,0);
    const duration=matchMedia("(prefers-reduced-motion: reduce)").matches?0:lab.duration(measured);
    let lastFrame=-Infinity;
    function tick(now){
      time=duration?Math.min(1,(now-start)/duration):1;
      if(time===1)phase="observed";
      if(now-lastFrame>=28||time===1){
        refresh();
        lastFrame=now;
      }
      if(time<1)requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  function refresh(){
    const m=lab.model(state,time);
    if(phase!==renderedPhase||phase==="ready"){
      for(const input of fields){
        input.update();
        const widget=input.field.querySelector("select,input")||input.field;
        widget.disabled=phase==="running";
      }
      action.disabled=phase==="running";
      action.textContent=phase==="observed"?lab.again:lab.action;
      status.textContent=phase==="observed"?lab.status(m):phase==="running"?lab.wait:lab.pending;
      renderedPhase=phase;
    }
    picture.hidden=Boolean(render3D);
    if(render3D)render3D(m);
    else picture.innerHTML=lab.draw(m,phase);
    const values=lab.values(m,phase), key=values.join("|");
    if(key!==readingsKey){
      update(lab.columnsLive,values);
      readingsKey=key;
    }
  }

  return {record(){
    if(phase!=="observed")return lab.wait;
    return lab.row(lab.model(state,1));
  }};
}

const parent=document.querySelector("#force-lab");
const id=Number(document.body.dataset.forceLab), lab=labs[id];
const bench=node("section","optical-bench measurement-bench force-bench");
const figure=node("figure","optical-view"), scene=node("div","measurement-scene"), side=node("div","bench-side");
figure.append(scene,node("figcaption","",lab.caption));
side.append(node("p","",lab.steps));
bench.append(figure,side);
parent.append(node("small","","实验 "+id+"　·　宏浩的物理实验室"),
  node("h1","",lab.title),node("p","",lab.question),bench);
const station=(lab.setup||setupTrial)({scene,side,lab});
journal(parent,id,lab,station.record,{namespace:"force-bench",onChange:station.onChange});
summary(parent,lab);
nav(parent,id,[22,23,24].includes(id)?[["独立练习","physics-exam/?id="+id+"&mode=practice"]]:[]);
