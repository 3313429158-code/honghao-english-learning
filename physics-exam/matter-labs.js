import {node,action,select,range,station,figure,colors as C,line,text,dot,plot,table} from "./ui.js";
import {answerChoice,closeTo,numberInput,feedback,addResult,recordRows} from "./practice-tools.js";

export function balanceWorkflow(parent,id) {
  const liquid=id===18;
  const p=station(parent,liquid?"牛奶密度测量":"托盘天平独立称量",
    liquid?"自行决定三次操作顺序。把同一份牛奶的质量和体积配对。":"校准天平，用砝码和游码组合配平，再比较砝码正常、磨损和沾污。");
  const scene=figure(liquid?"牛奶测量中的天平与量筒":"带游码标尺的托盘天平",740,252);
  const level=select("放置台面",[["tilted","倾斜台面"],["level","水平台面"]],"tilted",draw);
  const nut=range("平衡螺母位置",0,10,1,4,draw);
  const rider=range("游码读数",0,5,.2,2,draw," g");
  const pan=select("待测物放置",[["right","右盘"],["left","左盘"]],"right",draw);
  const weights=select("右盘砝码 / g",liquid?[0,50,95,100,120,135,145]:[0,40,65,70,75],0,draw);
  const condition=select("砝码状态",[["normal","正常"],["worn","磨损"],["oil","沾污"]],"normal",draw);
  const task=select("当前操作",[["","请选择"],["before","称杯和原有牛奶"],["volume","倒出部分并读量筒"],["after","称杯和剩余牛奶"],["fixed","测满刻度定容杯"]],"",changeTask);
  const mass=numberInput(liquid?"本步数值 / g 或 mL":"本次质量 / g",0,190);
  const result=numberInput("牛奶密度 / kg/m³",0,2000);
  const grid=table(["已完成步骤","读数"]);
  const log=recordRows(grid);
  let calibrated=false,phase=0,which="";
  p.controls.append(level.wrap,nut.wrap,rider.wrap,pan.wrap,weights.wrap,liquid?task.wrap:condition.wrap);
  p.box.append(scene.wrap,grid.wrap);
  addResult(p,mass);
  p.tools.append(action("校准空载天平",()=>{
    if(level.input.value!=="level"||rider.input.valueAsNumber!==0||weights.input.value!=="0"||nut.input.valueAsNumber!==6){
      p.status.textContent="校准还未通过，检查台面、游码零位、空盘和指针。";return;
    }
    calibrated=true;p.status.textContent="空载校准通过。请选择砝码并移动游码。";draw(false);
  }));
  feedback(p,"记录本步读数",()=>{
    if(liquid&&which==="fixed"){
      if(!closeTo(mass,51.5))return "先从图中读已去皮定容杯里的液体质量。定容杯体积为 50.0 mL。";
      log.add("fixed",["定容杯液体质量","51.5 g / 50.0 mL"]);return "已记录，密度由净质量除以定容体积。";
    }
    if(!calibrated||level.input.value!=="level"||nut.input.valueAsNumber!==6)return "先完成空载调平。开始称量后若改动平衡螺母，须重新校准。";
    if(liquid&&which!==["before","volume","after"][phase])return "这一步会改变容器里的牛奶。检查三项操作的顺序，避免把倒前和倒后混在一起。";
    if(!(liquid&&which==="volume")&&pan.input.value!=="left")return "常规称量时，待测物放左盘，砝码放右盘。";
    const target=reading();
    if(!(liquid&&which==="volume")&&Math.abs(Number(weights.input.value)+rider.input.valueAsNumber-target)>.015){
      return "横梁还未平衡。用砝码逼近，再移动游码。";
    }
    if(!closeTo(mass,target))return "读出对应刻度。天平示数等于标称砝码质量加游码读数。";
    if(liquid){
      const label=["倒前总质量","量筒体积","倒后总质量"][phase++];
      log.add(which,[label,target+(which==="volume"?" mL":" g")]);
      return phase===3?"三项读数齐全，可以用两次质量之差求密度。":"已记录。选择下一项操作。";
    }
    log.add(condition.input.value,[condition.input.selectedOptions[0].text,target+" g"]);
    return "称量通过。用同一物体切换砝码状态，对比标称质量造成的偏差。";
  });
  if(liquid){
    addResult(p,result);
    feedback(p,"核对牛奶密度",()=>{
      if(phase!==3)return "请先完成倒前、体积和倒后测量。";
      return closeTo(result,1030,1)?"正确。倒入量筒的净质量 41.2 g，体积 40 mL，密度 1030 kg/m³。":"先求两次质量的差，并将 g/cm³ 换成 kg/m³。";
    });
  }
  p.tools.append(action("重做称量",()=>{
    calibrated=false;phase=0;which="";task.input.value="";level.input.value="tilted";pan.input.value="right";
    weights.input.value="0";condition.input.value="normal";rider.update(2);nut.update(4);log.clear();result.input.value="";draw();
  }));
  p.finish();draw();
  function changeTask() {
    which=task.input.value;draw();
  }
  function reading(){
    if(liquid)return which==="before"?138.4:which==="volume"?40:which==="after"?97.2:0;
    return {normal:72.4,worn:72.8,oil:72}[condition.input.value];
  }
  function draw(clear=true){
    scene.clear();const c=scene.picture;
    const target=reading();
    if(liquid&&["volume","fixed"].includes(which)){
      liquidScale(scene,which==="fixed"?50:40,60);
      if(which==="fixed")text(c,"定容杯校零后：51.5 g",174,192,C.gold,18);
    }else{
      const loaded=calibrated&&(!liquid||which==="before"||which==="after");
      const delta=(loaded?Number(weights.input.value)+rider.input.valueAsNumber-target:0)
        +(nut.input.valueAsNumber-6)*2+rider.input.valueAsNumber*(loaded?0:1);
      c.save();c.translate(369,109);c.rotate(Math.max(-.12,Math.min(.12,delta*.018)));
      line(c,-207,0,207,0,C.white,5);
      for(const x of [-167,167]){line(c,x,0,x,51,C.white,1);line(c,x-60,51,x+60,51,C.cyan,5);}
      c.restore();
      line(c,369,109,369,202,C.gold,4);
      if(loaded){
        text(c,liquid?"杯和牛奶":"待测物",pan.input.value==="left"?202:536,101);
        text(c,weights.input.value+" g",535,138,C.gold);
      }
      for(let i=0;i<=25;i++)line(c,244+i*10,206,244+i*10,i%5===0?219:213,C.white,1);
      for(let i=0;i<=5;i++)text(c,i,244+i*50,238,C.muted,14);
      dot(c,244+rider.input.valueAsNumber*50,202,5,C.gold);
      text(c,"游码 / g",546,227,C.white,15);
    }
    if(clear){mass.input.value="";p.status.textContent="";}
  }
}

function liquidScale(fig,amount,max) {
  const c=fig.picture,y=v=>217-v*160/max;
  c.fillStyle="#2f8190";c.fillRect(289,y(amount),110,217-y(amount));
  line(c,288,45,288,217,C.white,2);line(c,288,217,400,217,C.white,2);line(c,400,217,400,45,C.white,2);
  for(let v=0;v<=max;v+=2){
    line(c,400,y(v),v%10===0?372:385,y(v),C.white,1);
    if(v%10===0)text(c,v,429,y(v)+4,C.white,14);
  }
  text(c,"mL",438,49);
}

export function densityAlternatives(parent) {
  const p=station(parent,"没有量筒与易溶样品","先根据任务选择操作，再判断测得的排开体积。可切换到容器预装水量不足的情形。");
  const task=select("待测物及器材",[["cup","石块、溢水杯和天平"],["sand","冰糖、刻度容器和干燥细粒"],["balance","合金、烧杯和天平"]],"cup",draw);
  const condition=select("对照条件",[["normal","按规定操作"],["bad","有一项操作失误"]],"normal",draw);
  const grid=table(["读数一","读数二","操作条件"]);
  const value=numberInput("由这组数据得到的体积 / cm³",0,100);
  const decision=answerChoice("据此求出的密度",[
    ["accurate","在给定误差范围内可靠"],["high","偏大"],["low","偏小"],["unknown","条件不足，方向未知"],
  ]);
  p.controls.append(task.wrap,condition.wrap);
  p.box.append(grid.wrap);
  addResult(p,value,decision);
  feedback(p,"核对替代测量",()=>{
    const [row,v,key,lesson]=data();
    if(!closeTo(value,v)||decision.input.value!==key)return "先用第二个读数减第一个。判断读出的排开体积与真实体积的关系。";
    return "作答正确。"+lesson;
  });
  p.finish();draw();
  function data(){
    const mode=task.input.value,bad=condition.input.value==="bad";
    if(mode==="cup")return [["空接水杯 18 g",bad?"杯和溢出的水 40 g":"杯和溢出的水 44 g",bad?"初始液面低于溢水口":"初始水面齐溢水口，石块全浸没"],bad?22:26,bad?"high":"accurate",
      bad?"溢出的水少于实际排开量，体积偏小。":"取水密度为 1.0 g/cm³，用溢水质量换算体积。"];
    if(mode==="sand")return [["均匀振实的细粒 30 mL",bad?"冰糖和细粒 54 mL":"冰糖和细粒 50 mL",bad?"第二次细粒没振实":"两次细粒振实程度相同"],bad?24:20,bad?"low":"accurate",
      bad?"因细粒间隙增大，体积差偏大。":"冰糖易溶于水，用两次细粒体积差估测。"];
    return [["杯和水 150 g",bad?"半浸入后天平 155 g":"完全浸入后天平 160 g",bad?"合金由外部悬挂，只浸入一部分":"合金由外部悬挂，完全浸没且不触杯"],bad?5:10,bad?"high":"accurate",
      "天平增量对应水对合金的浮力。每增加 1 g，对应约 1 cm³ 排水体积。"];
  }
  function draw(){
    grid.set([data()[0]]);
    p.status.textContent="";value.input.value="";decision.input.value="";
  }
}

export function differentialPressure(parent) {
  const p=station(parent,"同一 U 形管的双探头","猜测哪侧液面高，再放入两个探头。改变液体与深度，找出两边压强相等时的条件。");
  const scene=figure("双探头 U 形管液面差",740,265);
  const list=[[1000,"水"],[1250,"盐水（模型）"]];
  const left=select("左容器液体",list,1000,reset),right=select("右容器液体",list,1250,reset);
  const a=range("左探头深度",4,20,1,10,reset," cm"),b=range("右探头深度",4,20,1,8,reset," cm");
  const shape=select("右容器形状",[["straight","直壁"],["open","外张"]],"straight",reset);
  const prediction=answerChoice("预计 U 形管液面",[["left","左侧高"],["right","右侧高"],["equal","两侧齐平"]]);
  const grid=table(["左压强 / Pa","右压强 / Pa","右压强减左压强 / Pa","观察"]);
  const log=recordRows(grid);
  p.controls.append(left.wrap,a.wrap,right.wrap,b.wrap,shape.wrap,prediction.wrap);
  p.box.append(scene.wrap,grid.wrap);
  feedback(p,"放入探头并检查",()=>{
    if(!prediction.input.value)return "请先预测液面。";
    const L=Number(left.input.value)*a.input.valueAsNumber/10,R=Number(right.input.value)*b.input.valueAsNumber/10;
    const direction=L===R?"equal":L>R?"right":"left";
    const outcome={left:"左侧高",right:"右侧高",equal:"两侧齐平"}[direction];
    draw(L-R);
    log.add([L,R,shape.input.value].join(),[L,R,R-L,outcome]);
    return (prediction.input.value===direction?"预测正确。":"观察为"+outcome+"。")+"气体在压强较高的一侧将液面压低。仅改变容器形状且深度不变时，再测作对照。";
  });
  p.finish();reset();
  function reset(){p.status.textContent="";prediction.input.value="";draw(null);}
  function draw(diff){
    scene.clear();const c=scene.picture;
    const heights=[a.input.valueAsNumber,b.input.valueAsNumber];
    [70,495].forEach((x,i)=>{
      const out=i===1&&shape.input.value==="open"?25:0;
      c.beginPath();c.moveTo(x-out,75);c.lineTo(x,203);c.lineTo(x+164,203);c.lineTo(x+164+out,75);
      c.closePath();c.fillStyle="#286984";c.fill();
      line(c,x-out,75,x+164+out,75,C.cyan,2);
      const y=75+heights[i]*5;
      dot(c,x+84,y,6,C.gold);line(c,x+84,48,x+84,y,C.white,1.5);
      text(c,heights[i]+" cm",x+40,y+7,C.white,16);
    });
    const move=diff===null?0:Math.max(-70,Math.min(70,diff*.06));
    line(c,308,53,308,215,C.muted,7);line(c,420,53,420,215,C.muted,7);line(c,308,215,420,215,C.muted,7);
    line(c,308,132+move,308,215,C.coral,5);line(c,420,132-move,420,215,C.coral,5);line(c,308,215,420,215,C.coral,5);
    text(c,diff===null?"未测量":"U 形管液面差",363,250);
  }
}

export function buoyantPairs(parent) {
  const p=station(parent,"同体积、不同密度的对照","把两块物体都浸没在同一种液体中。用空气中与水中两次测力求浮力，再比较。");
  const pair=select("一组物体",[["volume","体积相同，各 100 cm³"],["mass","质量相同，体积不同"]],"volume",draw);
  const medium=select("液体",[[1,"水"],[1.2,"盐水"]],1,draw);
  const grid=table(["物体","体积 / cm³","空气中示数 / N","浸没时示数 / N"]);
  const fa=numberInput("甲所受浮力 / N",0,5),fb=numberInput("乙所受浮力 / N",0,5);
  const reason=answerChoice("对照结论",[
    ["equal","完全浸没且体积相同，浮力相同"],["volume","体积较大的乙排液更多，浮力较大"],
  ]);
  p.controls.append(pair.wrap,medium.wrap);
  p.box.append(grid.wrap);addResult(p,fa,fb,reason);
  feedback(p,"核对浮力证据",()=>{
    const [[,v1],[,v2]]=data(),rho=Number(medium.input.value);
    if(!closeTo(fa,rho*v1/100)||!closeTo(fb,rho*v2/100)||reason.input.value!==(v1===v2?"equal":"volume"))return "两次测力的差是浮力。完全浸没时，排液体积等于物体体积。";
    return "计算正确。在同种液体中，比较的是排液体积。等质量的两块物体可能体积不同。";
  });
  p.finish();draw();
  function data(){
    const same=pair.input.value==="volume";
    const rho=Number(medium.input.value);
    return same?[["甲",100,2,(2-rho).toFixed(2)],["乙",100,3,(3-rho).toFixed(2)]]
      :[["甲",50,2,(2-rho*.5).toFixed(2)],["乙",100,2,(2-rho).toFixed(2)]];
  }
  function draw(){grid.set(data());fa.input.value="";fb.input.value="";reason.input.value="";p.status.textContent="";}
}

export function overflow(parent) {
  const p=station(parent,"溢水杯与四次测力","用物重和液中拉力算浮力，用接水杯前后重力差算排液重。先观察装置，再找出三组记录中哪一组异常。");
  const scene=figure("溢水杯、接水杯和物体",740,265);
  const setup=select("溢水杯情形",[["lift","悬挂物块全浸没"],["float","小桶自由漂浮"],["miss","一部分溢出的水未接到"],["bottom","悬挂物块触底"]],"lift",draw);
  const dataGrid=table(["物体重 / N","液中外拉力 / N","空接水杯重 / N","接水后总重 / N"]);
  const floating=numberInput("由前两数之差得到 / N",0,5),displaced=numberInput("接到的水重 / N",0,5);
  const errors=table(["记录","物重 / N","液中示数 / N","空杯 / N","杯和水 / N"]);
  errors.set([["甲",3,2.2,.4,1.2],["乙",1,0,.4,1.2],["丙",2,1.4,.4,1]]);
  const anomalous=answerChoice("找出异常记录",[["a","甲"],["b","乙"],["c","丙"]]);
  p.controls.append(setup.wrap);
  p.box.append(scene.wrap,dataGrid.wrap);
  addResult(p,floating,displaced);
  p.box.append(errors.wrap);
  addResult(p,anomalous);
  feedback(p,"核对两组证据",()=>{
    const [G,F,empty,full]=data(),cur=setup.input.value;
    if(!closeTo(floating,G-F)||!closeTo(displaced,full-empty)||anomalous.input.value!=="b")return "分别做两次减法，再检查甲、乙、丙中哪一行的两个差不一致。";
    const note={lift:"悬空浸没时两条证据相等。",float:"自由漂浮时没有外拉力，浮力等于重力。",
      miss:"漏收使接到的水重小于实际排液重。",bottom:"触底有支持力，物重减拉力包含支持力，不能当成浮力。"}[cur];
    return "核对通过。"+note+" 异常是乙，两个差分别为 1.0 N 和 0.8 N。";
  });
  p.finish();draw();
  function data(){
    return {lift:[3,2.2,.4,1.2],float:[1,0,.4,1.4],miss:[3,2.2,.4,1],bottom:[3,1.8,.4,1.2]}[setup.input.value];
  }
  function draw(){
    scene.clear();const c=scene.picture,mode=setup.input.value;
    c.fillStyle="#2d7184";c.fillRect(110,136,285,91);
    line(c,109,97,109,228,C.white);line(c,109,228,396,228,C.white);line(c,396,228,396,134,C.white);
    line(c,397,135,508,168,C.cyan,3);
    line(c,508,166,508,226,C.white);line(c,508,226,644,226,C.white);line(c,644,226,644,167,C.white);
    const y=mode==="float"?118:mode==="bottom"?201:166;
    if(mode!=="float")line(c,249,27,249,y,C.muted,2);
    c.fillStyle=C.gold;c.fillRect(222,y,55,26);
    if(mode==="miss")text(c,"有水洒出",546,150,C.coral);
    text(c,setup.input.selectedOptions[0].text,255,250);
    text(c,"接水杯",574,250);
    dataGrid.set([data()]);
    floating.input.value="";displaced.input.value="";p.status.textContent="";
  }
}

export function hydrometer(parent) {
  const p=station(parent,"两种密度计标定","漂浮直管靠配重竖直，定容杯则用称重读密度。先用水标定，观察两种刻度的间隔。");
  const kind=select("密度计原理",[["float","直管漂浮"],["mass","50 mL 定容称重"]],"float",reset);
  const ballast=select("漂浮直管配重",[["loose","未配重"],["well","底部加适量砝码"]],"loose",reset);
  const fluid=select("放入液体",[["water","水（1.00 g/cm³）"],["x","待测液甲"],["y","待测液乙"]],"water",draw);
  const scene=figure("漂浮液面标记与定容称重",740,230);
  const grid=table(["液体","测量项","本次数据"]);
  const log=recordRows(grid);
  const reading=numberInput("密度 / g·cm⁻³",0,2);
  const pattern=answerChoice("同一仪器上相等的密度差",[["even","对应相等的刻线间距"],["uneven","对应不等的刻线间距"]]);
  let calibrated=false;
  p.controls.append(kind.wrap,ballast.wrap,fluid.wrap);
  p.box.append(scene.wrap,grid.wrap);
  addResult(p,reading,pattern);
  p.tools.append(action("用清水标 1.00",()=>{
    if(fluid.input.value!=="water"){p.status.textContent="请先切换至水。";return;}
    if(kind.input.value==="float"&&ballast.input.value!=="well"){p.status.textContent="直管侧倒了，先在底端加适量配重。";return;}
    calibrated=true;log.add(kind.input.value,["标准水",kind.input.value==="float"?"浸长":"净质量",kind.input.value==="float"?"12.0 cm":"50.0 g"]);
    p.status.textContent="标定完成，换待测液再读数。";draw(false);
  }));
  feedback(p,"核对待测液",()=>{
    if(!calibrated||fluid.input.value==="water")return "先用标准水标定，再选择待测液。";
    const rho=density(),key=kind.input.value==="float"?"uneven":"even";
    if(!closeTo(reading,rho,.015)||pattern.input.value!==key)return kind.input.value==="float"?"回想同一支直管浮力不变，浸入长度与密度成反比。":"由杯中净质量除以 50 mL；固定体积下质量随密度成正比。";
    log.add(kind.input.value+fluid.input.value,[fluid.input.selectedOptions[0].text,kind.input.value==="float"?"浸长":"净质量",measure()]);
    return "标定和测量通过。直管高密度区的刻度更密；固定体积称重的刻度可以等距。";
  });
  p.finish();reset();
  function density(){return {water:1,x:1.2,y:.8}[fluid.input.value];}
  function measure(){return kind.input.value==="float"?(12/density()).toFixed(1)+" cm":(50*density()).toFixed(1)+" g";}
  function reset(){calibrated=false;ballast.wrap.hidden=kind.input.value!=="float";reading.input.value="";pattern.input.value="";draw();}
  function draw(clear=true){
    scene.clear();const c=scene.picture;
    if(kind.input.value==="float"){
      c.fillStyle="#287c94";c.fillRect(94,130,308,72);
      line(c,93,94,93,202,C.white);line(c,93,202,402,202,C.white);line(c,402,202,402,94,C.white);
      if(ballast.input.value==="loose")line(c,188,129,343,133,C.gold,12);
      else {
        const y=130+(12/density())*3.6;
        line(c,241,y-82,241,y,C.gold,12);dot(c,241,y,8,C.coral);
        for(let i=0;i<=16;i+=2)line(c,248,y-i*3.6,259,y-i*3.6,C.muted,1);
      }
    }else{
      liquidScale(scene,50,60);
      text(c,"固定容积 50.0 mL",197,130);
    }
    const available=kind.input.value==="mass"||ballast.input.value==="well";
    text(c,available?measure():"直管未竖直",565,154,C.gold,22);
    if(clear){p.status.textContent="";reading.input.value="";pattern.input.value="";}
  }
}

export function heatCompare(parent) {
  const p=station(parent,"相同功率的两杯液体","比较同样加热时间的温升。两台加热器实际功率均为 35 W，模型忽略散热。");
  const powerTime=select("两杯加热时间 / s",[60,120,180],120,draw);
  const massA=select("水的质量 / g",[100,200,300],200,draw),massB=select("待测液质量 / g",[100,200,300],200,draw);
  const graph=figure("水和待测液的升温曲线",740,275);
  const grid=table(["材料","初温 / ℃","末温 / ℃","加热时间 / s"]);
  const result=numberInput("待测液比热容 / J·(kg·℃)⁻¹",0,10000);
  p.controls.append(powerTime.wrap,massA.wrap,massB.wrap);
  p.box.append(graph.wrap,grid.wrap);addResult(p,result);
  feedback(p,"核对吸热能力",()=>{
    if(massA.input.value!==massB.input.value)return "先调成等质量。两者吸收热量相同时，才能直接拿温升比较吸热能力。";
    return closeTo(result,2100,30)?"正确。时间相同、实际功率相同，吸热相同。用待测液的质量与温升反算比热容。":"用 35 W × 加热时间得到热量，再除以待测液的质量和温升。";
  });
  p.finish();draw();
  function draw(){
    const t=Number(powerTime.input.value);
    const value=(time,mass,c)=>20+35*time/(Number(mass.input.value)/1000*c);
    const datasets=[[massA,4200,C.cyan,"水"],[massB,2100,C.gold,"待测液"]];
    plot(graph,{xmax:180,ymin:20,ymax:50,xstep:60,ystep:10,xLabel:"t / s",yLabel:"温度 / ℃"},
      datasets.map(([m,c,color,label])=>({color,label,points:[[0,20],[t,value(t,m,c)]]})));
    grid.set(datasets.map(([m,c,,label])=>[label,20,value(t,m,c).toFixed(2),t]));
    result.input.value="";p.status.textContent="";
  }
}

export function boilingReview(parent) {
  const p=station(parent,"气泡变化和自然冷却","看气泡上升的记录，再判断哪条曲线更符合这次水与环境的热传递。");
  const curve=figure("自然冷却的两条候选曲线",740,280);
  const bubble=table(["位置","杯底附近","水中","近液面"]);
  bubble.set([["记录甲的气泡直径 / mm",2,4,7],["记录乙的气泡直径 / mm",6,3,1]]);
  p.box.append(bubble.wrap,curve.wrap);
  plot(curve,{xmax:12,ymin:20,ymax:100,xstep:3,ystep:20,xLabel:"冷却时间 / min",yLabel:"温度 / ℃"},[
    {points:[[0,95],[3,68],[6,52],[9,44],[12,39]],color:C.cyan,label:"①"},
    {points:[[0,95],[3,91],[6,81],[9,61],[12,30]],color:C.gold,label:"②"},
  ]);
  const stage=answerChoice("哪条气泡记录对应正在沸腾",["甲","乙"]);
  const trend=answerChoice("在环境温度稳定时较合理的冷却曲线",["①","②"]);
  addResult(p,stage,trend);
  feedback(p,"核对气泡和冷却",()=>stage.input.value==="甲"&&trend.input.value==="①"
    ?"两项正确。沸腾时气泡上升变大；温差越小，其他条件相同时降温一般越慢。":"比较同一气泡的上升过程，再比较冷却曲线中相等时间内的温度下降量。");
  p.finish();
}
