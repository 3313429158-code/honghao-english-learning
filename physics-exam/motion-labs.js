import {action,select,range,station,figure,colors as C,line,text,dot,arrow,plot,table} from "./ui.js";
import {answerChoice,closeTo,numberInput,feedback,addResult,recordRows} from "./practice-tools.js";

export function timing(parent) {
  const p=station(parent,"计时误差与步长估测","先保持同一路程，再改变启动或停止秒表的时刻。用测到的时间判断平均速度的偏差。");
  const scene=figure("小车 A、B、C 测点与秒表启停时刻",740,230);
  const start=select("开始计时",[[0,"恰好经过 A"],[.5,"过 A 后 0.5 s"],[-.5,"提前 0.5 s"]],0,draw);
  const stop=select("停止计时",[[0,"恰好到 C"],[.5,"过 C 后补按"],["missing","漏按"]],0,draw);
  const estimate=numberInput("平均速度 / m/s",0,10);
  const verdict=answerChoice("与正确读数相比",[["large","偏大"],["small","偏小"],["same","相同"],["missing","缺计时数据"]]);
  p.controls.append(start.wrap,stop.wrap);
  p.box.append(scene.wrap);
  addResult(p,estimate,verdict);
  feedback(p,"核对计时",()=>{
    const t=duration();
    if(t===null)return verdict.input.value==="missing"?"判断正确。没有有效终点时刻，无法用这次读数计算。":"漏按停止时需要重新测量。";
    const key=t<4?"large":t>4?"small":"same";
    if(!closeTo(estimate,1.2/t,.006)||verdict.input.value!==key)return "先用停止时刻减开始时刻。以同一段 1.20 m 路程计算。";
    return "核对通过。实际用时 4.0 s，本次记录 "+t.toFixed(1)+" s；路程固定，速度随记录时间反向变化。";
  });
  p.finish();
  draw();
  function duration(){return stop.input.value==="missing"?null:4+Number(stop.input.value)-Number(start.input.value);}
  function draw(){
    scene.clear();
    const c=scene.picture;
    line(c,85,70,645,146,C.white,4);
    [[100,73,"A · 0 cm"],[365,109,"B · 60 cm"],[633,145,"C · 120 cm"]].forEach(([x,y,label])=>{
      dot(c,x,y,5,C.gold);text(c,label,x,y-22);
    });
    const t=duration();
    const begin=Number(start.input.value).toFixed(1);
    const end=t===null?"未记录":(4+Number(stop.input.value)).toFixed(1)+" s";
    text(c,"开始 "+begin+" s　｜　停止 "+end,370,207,C.cyan);
    estimate.input.disabled=t===null;
    verdict.input.value="";estimate.input.value="";p.status.textContent="";
  }
  const walk=station(parent,"用步长估测路程","同一段 12.0 m 走了 20 步。估出步长后，用记录的步数算操场一圈的长度。");
  const steps=select("这一圈步数",[580,600,650],600,()=>{distance.input.value="";walk.status.textContent="";});
  const stride=numberInput("平均步长 / m",.1,2),distance=numberInput("这一圈约 / m",0,2000);
  walk.controls.append(steps.wrap,stride.wrap,distance.wrap);
  feedback(walk,"核对步行估测",()=>closeTo(stride,.6)&&closeTo(distance,Number(steps.input.value)*.6)
    ?"正确。步长 0.60 m；实际步幅有变化，所以结果是估测值。":"用校准路段长度除以步数，再乘这一圈的步数。");
  walk.finish();
}

export function resistanceMotion(parent) {
  const p=station(parent,"等时位置与阻力对照","改变水平表面。每隔 0.5 s 留下一个点，再用速度图解释哪块表面让小车停得更早。");
  const materials={towel:["毛巾",.8],cloth:["棉布",.5],wood:["木板",.25],ideal:["理想无阻力",0]};
  const surface=select("水平表面",Object.entries(materials).map(([key,[label]])=>[key,label]),"towel",draw);
  const release=select("释放高度",[[10,"10 cm"],[18,"18 cm"]],10,draw);
  const display=figure("同时间隔车位标点和速度随时间图",740,300);
  const grid=table(["表面","释放高度 / cm","第 0、0.5、1、1.5、2 s 位置 / m"]);
  const log=recordRows(grid);
  const reason=answerChoice("三种表面公平对照的办法",[
    ["same","同车从同一斜面的相同高度静止释放"],["change","每换表面就换释放高度"],["slope","在斜面上分别铺各种材料"],
  ]);
  p.controls.append(surface.wrap,release.wrap);
  p.box.append(display.wrap,grid.wrap);
  addResult(p,reason);
  p.tools.append(action("记录本轮等时位置",()=>{
    const [name]=materials[surface.input.value];
    log.add(surface.input.value+release.input.value,[name,release.input.value,positions().map(x=>x.toFixed(2)).join("、")]);
  }));
  feedback(p,"核对控制条件",()=>reason.input.value==="same"
    ?"正确。进入水平段时的初速度相同；无阻力且无其他水平力的理想情形，速度保持。":"每次进入水平段时需要有相同的初速度。");
  p.finish();
  draw();
  function speed(){return release.input.value==="10"?1:1.35;}
  function positions(){
    const [,a]=materials[surface.input.value];
    const v=speed();
    return [0,.5,1,1.5,2].map(t=>{
      const active=a?Math.min(t,v/a):t;
      return v*active-a*active**2/2;
    });
  }
  function draw(){
    const [name,a]=materials[surface.input.value],v=speed(),c=display.picture;
    plot(display,{xmax:6,ymax:1.5,xstep:1,ystep:.5,xLabel:"t / s",yLabel:"v / (m/s)"},[
      {points:Array.from({length:25},(_,i)=>[i/4,Math.max(0,v-a*i/4)]),color:C.cyan,label:name},
    ]);
    line(c,90,289,640,289,C.muted,1);
    positions().forEach((x,i)=>dot(c,95+x*196,289-i*1.5,3.5,C.gold));
    p.status.textContent="";
  }
}

export function equilibrium(parent) {
  const p=station(parent,"二力平衡的反例","比较木块、小车和轻卡片。先预测松手后的现象，再用记录说明可以检验哪些条件。");
  const apparatus=select("实验对象",[["wood","木块放在桌面"],["cart","小车放在轨道"],["card","悬挂轻卡片"]],"wood",reset);
  const caseSelect=select("拉力设置",[["unequal","同一直线的 3 N 与 4 N"],["equal","同一直线的两个 3 N"],["turn","转过一定角度后松开"],["cut","沿中间剪开轻卡片"]],"unequal",reset);
  const prediction=answerChoice("松手后的现象",[
    ["still","保持原状"],["right","向右运动"],["spin","发生转动"],["separate","两部分分开"],
  ]);
  const scene=figure("左右拉力与受力物体",740,222);
  p.controls.append(apparatus.wrap,caseSelect.wrap,prediction.wrap);
  p.box.append(scene.wrap);
  feedback(p,"放手并核对",()=>{
    if(!prediction.input.value)return "请先预测。";
    const mode=caseSelect.input.value,device=apparatus.input.value;
    const result=mode==="turn"?"spin":mode==="cut"?"separate":mode==="equal"||device==="wood"?"still":"right";
    const label=prediction.input.options[["still","right","spin","separate"].indexOf(result)+1].text;
    const notes={turn:"两力作用线不同，即使大小一样也能产生转动。",cut:"两力不再作用在同一个物体上。",
      equal:"作用于同一物体的两个力等大反向且共线。",unequal:device==="wood"?"静摩擦力可以抵消拉力差，静止不能证明两侧拉力相等。":"本场景忽略小车滚动或悬挂装置的微小阻力。"};
    draw(result);
    return (prediction.input.value===result?"预测正确。":"观察结果为"+label+"。")+notes[mode];
  });
  p.finish();
  reset();
  function reset(){
    const isCard=apparatus.input.value==="card";
    for(const option of caseSelect.input.options)option.disabled=["cut","turn"].includes(option.value)&&!isCard;
    if(!isCard&&["cut","turn"].includes(caseSelect.input.value))caseSelect.input.value="unequal";
    prediction.input.value="";p.status.textContent="";draw();
  }
  function draw(result){
    scene.clear();const c=scene.picture;
    const mid=result==="right"?410:370,bent=caseSelect.input.value==="turn";
    line(c,105,164,637,164,C.muted,2);
    c.save();c.translate(mid,113);
    if(bent&&!result)c.rotate(.2);
    c.fillStyle=C.cyan;c.fillRect(-66,-27,132,49);
    if(result==="separate"){c.fillStyle=C.ink;c.fillRect(-7,-28,14,53);}
    c.restore();
    arrow(c,mid-70,113,124,113,C.gold,3);
    arrow(c,mid+70,113,620,113,C.coral,3);
    text(c,"3 N",161,91,C.gold);
    text(c,caseSelect.input.value==="unequal"?"4 N":"3 N",579,91,C.coral);
    text(c,apparatus.input.selectedOptions[0].text,370,201);
  }
}

export function frictionCases(parent) {
  const p=station(parent,"固定测力计拉垫板","在物块相对地面静止、相对垫板滑动的条件下读拉力。对照直接拉物块时的测力曲线。");
  const method=select("测量方案",[["pull","直接拉物块"],["mat","固定测力计，拉垫板"]],"pull",draw);
  const c=figure("拉力随时间变化的曲线",740,275);
  const force=numberInput("滑动摩擦力 / N",0,8);
  const why=answerChoice("这一方案的读数条件",[
    ["pull","物块在水平面上匀速滑动"],["mat","物块对地静止且垫板与它相对滑动"],["peak","取刚启动时的峰值"],
  ]);
  p.controls.append(method.wrap);
  p.box.append(c.wrap);
  addResult(p,force,why);
  feedback(p,"核对拉力曲线",()=>{
    if(!closeTo(force,2.4)||why.input.value!==method.input.value)return "先找 2–5 s 的稳定段，并检查相对地面与相对垫板的状态。";
    return method.input.value==="mat"?"正确。物块对地静止时水平方向平衡，垫板不必匀速，但不能停下或反向。":"正确。稳定的匀速滑动段读 2.4 N；启动峰值是另一种状态。";
  });
  p.finish();draw();
  function draw(){
    const points=method.input.value==="mat"?[[0,0],[.8,0],[1,2.4],[2,2.4],[3,2.4],[4,2.4],[5,2.4]]:
      [[0,0],[.5,1.3],[1,3.4],[1.5,2.6],[2,2.4],[3,2.4],[4,2.4],[5,2.4]];
    plot(c,{xmax:5,ymax:4,xstep:1,ystep:1,xLabel:"t / s",yLabel:"F / N"},[{points,color:C.gold}]);
    force.input.value="";why.input.value="";p.status.textContent="";
  }
  const compare=station(parent,"筛选防滑实验数据","先从地垫数据选出等压力对照，再判断潮湿程度的影响。");
  const grid=table(["记录","表面","压力 / N","匀速拉力 / N"]);
  grid.set([[1,"A 面",6,2.4],[2,"B 面",8,2.8],[3,"B 面",6,2.1],[4,"A 面",8,3.2]]);
  const selected=answerChoice("与第 1 组比较",[["2","第 2 组"],["3","第 3 组"],["4","第 4 组"]]);
  const wet=table(["喷水次数",0,2,4,6,8]);
  wet.set([["拉力 / N",2.4,2.7,2.8,2.3,1.9]]);
  const trend=answerChoice("随喷水次数增加",[["up","一直变大"],["down","一直变小"],["peak","先升高后降低"]]);
  compare.box.append(grid.wrap,wet.wrap);addResult(compare,selected,trend);
  feedback(compare,"检查数据筛选",()=>selected.input.value==="3"&&trend.input.value==="peak"
    ?"两项正确。等压力时才能比较两面，喷水实验中的示数先增后降。":"找压力仍为 6 N 的另一面，并按顺序比较潮湿实验中的五个数。");
  compare.finish();
}

export function rampEfficiency(parent) {
  const p=station(parent,"测量斜面机械效率","把同一物块沿斜面匀速拉到顶端。读斜面长度、竖直高度和弹簧测力计，再算有用功与总功。");
  const angle=select("斜面档位",[15,20,25,30,35,40,45].map(a=>[a,a+"°"]),30,draw);
  const surface=select("斜面表面",[[.08,"很光滑"],[.14,"较光滑"],[.28,"较粗糙"],[.4,"很粗糙"]],.14,draw);
  const weight=range("物体重力",5,20,1,10,draw," N");
  const length=range("斜面长度",.6,2,.1,1,draw," m");
  const scene=figure("斜面、物块和拉力刻度",740,300);
  const power=numberInput("有用功 / J",0,60),total=numberInput("总功 / J",0,60),ratio=numberInput("机械效率 / %",0,100);
  const grid=table(["档位","表面","G / N","h / m","s / m","F / N","η / %"]);
  const log=recordRows(grid);
  p.controls.append(angle.wrap,surface.wrap,weight.wrap,length.wrap);
  p.box.append(scene.wrap,grid.wrap);
  addResult(p,power,total,ratio);
  feedback(p,"核对并记录效率",()=>{
    const {h,f,g,s}=data(),useful=g*h,input=f*s,percent=100*useful/input;
    if(!closeTo(power,useful,.051)||!closeTo(total,input,.051)||!closeTo(ratio,percent,.55))return "有用功是 G×h，总功是 F×s。按图上有效数字计算，再化百分数。";
    log.add([angle.input.value,surface.input.value,g,s].join("/"),[angle.input.value+"°",surface.input.selectedOptions[0].text,g,h,s,f,percent.toFixed(1)]);
    return "记录正确。研究坡度时保持表面、物重和斜面长度相同。也可以只换表面做另一组。";
  });
  p.finish();
  draw();
  function data(){
    const theta=Number(angle.input.value)*Math.PI/180;
    const g=weight.input.valueAsNumber,s=length.input.valueAsNumber;
    const h=Number((s*Math.sin(theta)).toFixed(2));
    const f=Number((g*(Math.sin(theta)+Number(surface.input.value)*Math.cos(theta))).toFixed(1));
    return {h,f,g,s,theta};
  }
  function draw(){
    const c=scene.picture,{h,f,g,s,theta}=data();
    scene.clear();const height=Math.sin(theta)*s*98,run=Math.cos(theta)*s*98;
    line(c,305,245,305+run,245,C.white,3);line(c,305+run,245,305+run,245-height,C.cyan,3);
    line(c,305,245,305+run,245-height,C.gold,5);
    c.save();
    c.translate(305+run*.55,245-height*.55);c.rotate(-theta);
    const block=14+g*.6;
    c.fillStyle=C.mint;c.fillRect(-block/2,-block,block,block);
    arrow(c,block/2,-block/2,block/2+27,-block/2,C.cyan,2);
    c.restore();
    text(c,"h = "+h.toFixed(2)+" m",323+run,249-height/2,C.cyan,16,"left");
    text(c,"s = "+s.toFixed(2)+" m",304+run/2,273);
    text(c,"物重 G = "+g+" N",170,158);
    const x=142,y=52;
    const maximum=f>10?20:10;
    line(c,x,y,x+375,y,C.muted,2);
    for(let i=0;i<=50;i++){
      line(c,x+i*7.5,y,x+i*7.5,y+(i%10===0?15:6),C.muted,1);
      if(i%10===0)text(c,i*maximum/50,x+i*7.5,y-7);
    }
    arrow(c,x+(f/maximum)*375,y+44,x+(f/maximum)*375,y+4,C.coral,2);
    text(c,"N",540,y+3);
    power.input.value="";total.input.value="";ratio.input.value="";p.status.textContent="";
  }
}

export function streamSlope(parent) {
  const p=station(parent,"坡度与流速","供水量和槽形固定。给示踪点计时测流速，再比较从开始供水起固定时窗内的收集量。");
  const slope=select("水槽倾角",[10,20,30,40],10,draw);
  const transfer=select("读取水量方式",[["direct","量筒直接收集"],["pour","先收进水桶再倒入量筒"]],"pour",draw);
  const scene=figure("可倾水槽和量筒",740,275);
  const readings=table(["倾角","示踪点 60 cm 用时 / s","10 s 读到的水量 / mL","收集方式"]);
  const log=recordRows(readings);
  const speed=numberInput("示踪点平均流速 / cm/s",0,110);
  const error=answerChoice("倒水有残留会让体积",[["small","读小"],["large","读大"],["equal","不变"]]);
  p.controls.append(slope.wrap,transfer.wrap);
  p.box.append(scene.wrap,readings.wrap);
  addResult(p,speed,error);
  feedback(p,"核对并记录坡度",()=>{
    const [time,volume]=state();
    if(!closeTo(speed,60/time,.55)||error.input.value!=="small")return "用示踪点走过的 60 cm 除以时间。倒水时，有一部分水留在水桶中。";
    log.add(slope.input.value+transfer.input.value,[slope.input.value+"°",time.toFixed(1),volume,transfer.input.selectedOptions[0].text]);
    return "记录成功。固定时窗的收集量受水到达时间影响；示踪点的路程与用时能直接算平均流速。";
  });
  p.finish();draw();
  function state(){
    const time={10:3,20:2.5,30:2,40:1.5}[slope.input.value];
    return [time,Math.round(80*(10-time)-(transfer.input.value==="pour"?25:0))];
  }
  function draw(){
    const c=scene.picture,[time,volume]=state(),height=Number(slope.input.value)*2;
    scene.clear();
    line(c,70,114-height,470,155,C.white,5);
    line(c,72,107-height,470,148,C.cyan,4);
    arrow(c,120,113-height,335,126,C.gold,3);
    line(c,477,159,477,192,C.cyan,2,[4,4]);
    text(c,"60 cm",242,164);text(c,"示踪用时 "+time.toFixed(1)+" s",255,212,C.gold);
    c.fillStyle="#2e7892";c.fillRect(516,205-volume/8,105,volume/8);
    line(c,515,81,515,205,C.white,2);line(c,515,205,622,205,C.white,2);line(c,622,205,622,81,C.white,2);
    text(c,"10 s 收集量 "+volume+" mL",569,238,C.cyan);
    speed.input.value="";error.input.value="";p.status.textContent="";
  }
}
