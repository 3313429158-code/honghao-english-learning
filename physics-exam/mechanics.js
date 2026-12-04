import {node,action,select,range,numberField,station,figure,colors as C,line,text,dot,arrow,plot,table} from "./ui.js";

export function pressure(parent){
  const p=station(parent,"液体压强传感器","A、B 起初同深但膜面方向不同。切换横轴后，比较各曲线及液面变化造成的深度变化。");
  const vessel=figure("透明水槽内三个不同方向和深度的传感器",740,296);
  const chart=figure("三个压强传感器相对于时间或深度的曲线",740,322);
  const log=table(["液体","液面高度 / cm","探头","深度 / cm","p / Pa"]);
  const levels=[["800","较轻液体 800 kg/m³"],["1000","水 1000 kg/m³"],["1200","盐水 1200 kg/m³"]];
  const liquid=select("液体",levels,"1000",update);
  const level=range("液面自底部起",18,36,1,24,update," cm");
  const spot=range("B 探头距底",8,22,1,14,update," cm");
  const axis=select("横轴",[["time","等速加液 · 时间"],["depth","探头深度"]],"time",update);
  let probeOK=false,zeroed=false,marks=[];
  p.controls.append(liquid.wrap,level.wrap,spot.wrap,axis.wrap);
  p.box.append(vessel.wrap,chart.wrap,log.wrap);
  p.tools.append(action("检查连接是否漏气",()=>{
    probeOK=true;p.status.textContent="轻按橡皮膜，示数有变化。检查通过。";
  }),action("探头离开液体时归零",()=>{
    if(!probeOK){p.status.textContent="先检查装置气密性。";return;}
    zeroed=true;p.status.textContent="已在探头离开液体时归零，可读相对大气压的压强。";update();
  }),action("记录当前三处数据",()=>{
    if(!zeroed){p.status.textContent="记录前先检查连接并归零。";return;}
    const depth=depths();
    depth.forEach((h,i)=>{
      const row=[liquid.input.selectedOptions[0].text,level.input.value,["A","B","C"][i],h,pa(h)];
      if(!marks.some(entry=>entry.every((v,j)=>v===row[j])))marks.push(row);
    });
    log.set(marks);
    p.status.textContent="已记录 "+marks.length+" 条。对比后写出你控制的条件和读数证据。";
  },"primary"),action("清空记录",()=>{marks=[];log.set(marks);p.status.textContent="";}));
  p.finish();update();

  function heights(){return [14,spot.input.valueAsNumber,6];}
  function depths(){return heights().map(h=>Math.max(0,level.input.valueAsNumber-h));}
  function pa(h){return Number(liquid.input.value)*10*h/100;}
  function update(){
    const depth=depths(),height=heights(),levelY=250-5*level.input.valueAsNumber;
    const c=vessel.picture;
    vessel.clear();
    c.fillStyle="#206783";c.fillRect(99,levelY,324,250-levelY);
    line(c,98,50,98,251,C.white,2);line(c,98,251,425,251,C.white,2);line(c,425,50,425,251,C.white,2);
    line(c,99,levelY,424,levelY,C.cyan,3);
    text(c,"液面",109,levelY-7,C.cyan,15,"left");
    const dots=[C.gold,C.cyan,C.coral];
    height.forEach((y,i)=>{
      const x=171+i*78,py=250-y*5;
      dot(c,x,py,9,dots[i]);text(c,["A","B","C"][i],x+17,py+5,dots[i],17,"left");
      const tilt=i===0?-Math.PI/2:i===1?0:Math.PI/2;
      arrow(c,x,y===0?249:py,x+Math.cos(tilt)*19,py+Math.sin(tilt)*19,dots[i],2.5);
      line(c,431+i*23,levelY,431+i*23,py,dots[i],1.5,[3,3]);
      text(c,["A","B","C"][i]+" 深度 "+depth[i]+" cm",536,112+i*39,dots[i],17,"left");
      text(c,zeroed?pa(depth[i])+" Pa":"未归零",689,112+i*39,dots[i],15,"right");
    });
    text(c,"深度从液面向下量",536,246,C.white,16,"left");
    if(axis.input.value==="time"){
      const series=height.map((sensor,i)=>({
        color:dots[i],label:["A","B","C"][i],
        points:Array.from({length:13},(_,t)=>[t,pa(Math.max(0,3*t-sensor))])
      }));
      if(height[0]===height[1]){
        series[0].label="A、B 重合";
        series.splice(1,1);
      }
      plot(chart,{xmax:12,ymax:4000,xstep:2,ystep:1000,xLabel:"加液时间 / s",yLabel:"p / Pa"},series);
    }else{
      const depths=[0,8,16,24,32];
      plot(chart,{xmax:32,ymax:4000,xstep:8,ystep:1000,xLabel:"深度 h / cm",yLabel:"p / Pa"},
        [[800,"较轻液体",C.gold],[1000,"水",C.cyan],[1200,"盐水",C.coral]].map(([rho,label,color])=>({color,label,points:depths.map(h=>[h,rho*h/10])})));
    }
  }
}

export function thermal(parent,id){
  if(id===42||id===43){cooling(parent,id);return;}
  if(id===7){phase(parent);return;}
  const p=station(parent,"水沸腾手描图","调好温度计，按半分钟取样。读出示数后在坐标纸上点出数据，再判断哪一段是平台。");
  const vessel=figure("烧杯和温度计",740,303),chart=figure("手工描点的水温与时间坐标纸",740,304);
  const pressure=select("气压",[["100","标准大气压"],["99","略低气压（示例一）"],["98","略低于标准大气压（示例）"]],"100",reset);
  const power=select("加热功率",[["2","较低"],["4","较高"]],"2",reset);
  const start=select("初始水温",[86,88,90,92,94].map(t=>[t,t+" ℃"]),90,reset);
  const mass=select("水量",[80,100,150,200].map(m=>[m,m+" g"]),100,reset);
  const probe=range("玻璃泡位置",0,10,1,1,render," 格");
  const sample=numberField("读温度计 / ℃",85,105,1,"");
  const pointT=numberField("描点时间 / min",0,7,.5,""),pointC=numberField("描点温度 / ℃",85,105,1,"");
  const light=action("观察下一次读数",tick,"primary");
  const record=action("记录温度",capture),add=action("添加坐标点",()=>mark(pointT.input.valueAsNumber,pointC.input.valueAsNumber));
  const log=table(["时间 / min","我读出的温度 / ℃"]);
  p.controls.append(pressure.wrap,power.wrap,start.wrap,mass.wrap,probe.wrap);
  const inputArea=node("div","controls");inputArea.append(sample.wrap,record);
  const pointInputs=node("div","controls");pointInputs.append(pointT.wrap,pointC.wrap,add);
  p.box.append(vessel.wrap,inputArea,log.wrap,chart.wrap,pointInputs);
  p.tools.append(light,action("重新实验",reset));
  chart.canvas.dataset.interactive="";
  chart.canvas.addEventListener("click",event=>{
    const [x,y]=chart.point(event);const [t,temp]=axes.at(x,y);
    mark(Math.round(t*2)/2,Math.round(temp));
  });
  p.finish();
  let minute=0,rows=[],points=[],axes,lastMinute;
  let readAt=false;
  reset();

  function risePerMinute(){return 100*Number(power.input.value)/Number(mass.input.value);}
  function temperature(){return Math.min(Number(pressure.input.value),Number(start.input.value)+minute*risePerMinute());}
  function actual(){return Math.round(temperature());}
  function reset(){
    lastMinute=Math.max(7,Math.ceil((Number(pressure.input.value)-Number(start.input.value))/risePerMinute())+2);
    pointT.input.max=lastMinute;
    minute=0;rows=[];points=[];readAt=false;
    sample.input.value="";pointT.input.value="";pointC.input.value="";
    log.set([]);p.status.textContent="先调整玻璃泡，使其浸没在水中并不碰杯底。";
    render();
  }
  function tick(){
    if(!goodProbe()){p.status.textContent="先让玻璃泡完全浸没，同时避开杯底。";return;}
    if(!readAt){p.status.textContent="先记录当前时刻 "+minute+" min 的示数。";return;}
    if(minute>=lastMinute){p.status.textContent="已取样到 "+lastMinute+" min。比较平台上连续的读数，补齐坐标点。";return;}
    minute+=.5;readAt=false;sample.input.value="";render();
    p.status.textContent="当前时间 "+minute+" min。";
  }
  function waterSurface(){return 166-(Number(mass.input.value)-80);}
  function bulbBottom(){return 118+probe.input.valueAsNumber*15;}
  function goodProbe(){return bulbBottom()-11>=waterSurface()&&bulbBottom()+11<265;}
  function capture(){
    if(!goodProbe()){p.status.textContent="玻璃泡的位置有问题，先调整装置。";return;}
    if(sample.input.valueAsNumber!==actual()){
      p.status.textContent="检查零点、分度值与液柱顶端的位置。";return;
    }
    if(!readAt)rows.push([minute,actual()]);
    readAt=true;log.set(rows);
    p.status.textContent="已记录 "+minute+" min 的水温。到坐标纸上手动描点，再继续取样。";
  }
  function mark(t,temp){
    if(!rows.some(([time,value])=>time===t&&value===temp)){
      p.status.textContent="描点须与一条已记录数据相同。检查横轴时间和纵轴温度。";return;
    }
    if(!points.some(([time])=>time===t))points.push([t,temp]);
    points.sort((a,b)=>a[0]-b[0]);render();
    p.status.textContent="已描 "+points.length+" 个点。观察升温段和平台段。";
  }
  function render(){
    vessel.clear();const c=vessel.picture;
    const waterY=waterSurface();
    c.fillStyle="#266786";c.fillRect(102,waterY,261,265-waterY);
    line(c,101,30,101,265,C.white,2);line(c,101,265,365,265,C.white,2);line(c,365,265,365,30,C.white,2);line(c,102,waterY,363,waterY,C.cyan,3);
    const bottom=bulbBottom();
    line(c,230,43,230,bottom,C.white,8);dot(c,230,bottom,11,C.coral);
    const boiling=temperature()===Number(pressure.input.value);
    for(let j=0;j<(boiling?17:5);j++){
      const x=118+(j*79)%234,span=245-waterY,y=245-(j*31+minute*34)%span;
      const rise=(245-y)/span;
      if(!boiling&&rise>.72)continue;
      c.beginPath();c.arc(x,y,boiling?2+rise*7:6-rise*7,0,Math.PI*2);c.strokeStyle=C.muted;c.stroke();
    }
    c.fillStyle="#d87d3d";c.fillRect(143,272,178,9);
    text(c,"计时 "+minute+" min",231,56,C.gold,20);
    const Y=t=>265-(t-85)*10.5;
    line(c,539,52,539,268,"#e2e8cf",15);
    if(goodProbe()){
      line(c,539,264,539,Y(actual()),C.coral,5);dot(c,539,267,10,C.coral);
    }
    for(let i=85;i<=105;i++){
      line(c,559,Y(i),i%5===0?581:570,Y(i),C.white,1.5);
      if(i%5===0)text(c,i,608,Y(i)+6,C.white,16);
    }
    text(c,"℃",644,51,C.muted,16);
    axes=plot(chart,{xmax:lastMinute,ymin:85,ymax:105,xstep:lastMinute>10?2:1,ystep:5,xLabel:"时间 / min",yLabel:"温度 / ℃"},[{points,color:C.gold}]);
  }
}

function phase(parent){
  const p=station(parent,"晶体熔化与凝固平台","在同一气压下切换正向加热和反向冷却。用滑块选择时刻，比较平台区间的温度、物态和热量转移。");
  const mode=select("过程",[["m","纯冰逐渐熔化"],["f","纯水逐渐凝固"]],"m",draw);
  const t=range("观察时刻",0,12,1,0,draw," min");
  p.controls.append(mode.wrap,t.wrap);
  const fig=figure("晶体熔化和凝固的温度曲线",740,330);
  p.box.append(fig.wrap);
  p.finish();draw();
  function draw(){
    const path=[[0,-8],[3,0],[8,0],[12,8]].map(([x,y])=>[x,mode.input.value==="m"?y:-y]);
    const now=t.input.valueAsNumber;
    const f=now<=3?-8+8*now/3:now<=8?0:2*(now-8);
    plot(fig,{xmax:12,ymin:-10,ymax:10,xstep:2,ystep:5,xLabel:"时间 / min",yLabel:"温度 / ℃"},[
      {points:path,color:C.cyan,label:mode.input.value==="m"?"加热":"冷却"},
      {points:[[now,mode.input.value==="m"?f:-f]],color:C.gold,label:"当前取样"},
    ]);
    p.status.textContent=now>=3&&now<=8?"当前在平台区。结合加热或冷却方向，解释温度为何可以保持不变。":"当前在升温或降温段。移动到平台区再比较。";
  }
}
function cooling(parent,id){
  const p=station(parent,"蓄冷剂对照与热传递","在相同质量水、相同冰袋初温的条件下看两杯温度曲线。用游标比较降温速率和低于目标温度的时间。");
  const t=range("比较时刻",0,6,.5,0,draw," h");
  const target=select("配送限温",[[6,"6℃"],[8,"8℃"],[10,"10℃"]],8,draw);
  p.controls.append(t.wrap,target.wrap);
  const fig=figure("两杯水的冷却曲线和配送限温",740,335);
  const data=table(["时刻 / h","甲杯水 / ℃","乙杯水 / ℃","当前限温 / ℃"]);
  p.box.append(fig.wrap,data.wrap);
  p.finish();draw();
  function draw(){
    const a=[[0,22],[.5,11],[1,7],[2,5],[3,6],[4,10],[5,14],[6,17]];
    const b=[[0,22],[.5,15],[1,10],[2,6],[3,5],[4,5],[5,6],[6,7]];
    const cross=Number(target.input.value),now=t.input.valueAsNumber;
    const interp=series=>{
      if(now===6)return series.at(-1)[1];
      const right=series.findIndex(([x])=>x>now),[x1,y1]=series[right-1],[x2,y2]=series[right];
      return Number((y1+(y2-y1)*(now-x1)/(x2-x1)).toFixed(1));
    };
    const aT=interp(a),bT=interp(b);
    plot(fig,{xmax:6,ymax:25,xstep:1,ystep:5,xLabel:"时间 / h",yLabel:"水温 / ℃"},[
      {points:a,color:C.coral,label:"甲杯"},
      {points:b,color:C.cyan,label:"乙杯"},
      {points:[[0,cross],[6,cross]],color:C.gold,label:"温度上限"},
      {points:[[now,aT],[now,bT]],connect:false,color:C.white},
    ]);
    data.set([[now,aT,bT,cross]]);
    p.status.textContent=id===43?"同一液体中升温时分子热运动更剧烈。这里继续区分分子运动快慢和物体间实际热传递方向。":"沿上限线看两条曲线何时低于要求。快降温和能保持更久，要分别说明。";
  }
}

export function lever(parent,id){
  const p=station(parent,"杠杆空载调平与力臂","开始时横杆空载倾斜并已静止。先用调零螺母使杆水平，再挂钩码或改用斜拉的测力计。");
  const fig=figure("带平衡螺母、重垂线和拉力方向的杠杆",740,340);
  const rows=table(["左力 / N","左力臂 / cm","右力 / N","右力臂 / cm","左矩 / N·cm","右矩 / N·cm"]);
  const mode=select("状态",[["empty","空载调平"],["weights","挂钩码"],["pull","右侧斜拉"]],"empty",changeMode);
  const nut=range("调零螺母",0,10,1,2,render," 格");
  const weight=range("左侧钩码",1,4,1,2,render," N");
  const left=range("左作用点",5,25,5,15,render," cm");
  const right=range("右作用点",5,25,5,20,render," cm");
  const load=range("右侧拉力/钩码",1,8,.5,3,render," N");
  const tilt=select("拉力与杆成角",[[30,"30°"],[45,"45°"],[60,"60°"],[90,"90°"]],30,render);
  let plumb=false,helper=false,zeroed=false,entries=[];
  const ground=action("放重垂线",()=>{
    plumb=!plumb;ground.textContent=plumb?"收起重垂线":"放重垂线";render();
  });
  const distance=action("画垂直力臂",()=>{
    helper=!helper;distance.textContent=helper?"隐藏力臂":"画垂直力臂";render();
  });
  p.controls.append(mode.wrap,nut.wrap,weight.wrap,left.wrap,right.wrap,load.wrap,tilt.wrap);
  p.box.append(fig.wrap,rows.wrap);
  p.tools.append(ground,distance,action("核对并记录",verify,"primary"));
  p.finish();
  if(id===38)p.box.prepend(node("p","chip","杆秤迁移"));
  changeMode();
  function changeMode(){
    const empty=mode.input.value==="empty";
    nut.wrap.hidden=!empty;[weight,left,right,load].forEach(field=>field.wrap.hidden=empty);
    tilt.wrap.hidden=mode.input.value!=="pull";
    if(empty)zeroed=false;
    p.status.textContent=empty?"先观察倾斜静止，再调螺母判断何时水平。":"可以改变钩码数量或挂点。记录前先完成空载调平。";
    render();
  }
  function values(){
    const theta=mode.input.value==="pull"?Number(tilt.input.value):90;
    const lf=weight.input.valueAsNumber,ld=left.input.valueAsNumber,rf=load.input.valueAsNumber,rd=right.input.valueAsNumber;
    return {theta,lf,ld,rf,rd,rightArm:rd*Math.sin(theta*Math.PI/180)};
  }
  function verify(){
    if(mode.input.value==="empty"){
      if(nut.input.valueAsNumber===6){
        zeroed=true;p.status.textContent="空载水平调整完成，可以切换到挂钩码或斜拉。";
      }else p.status.textContent="杠杆虽然静止，还没有水平。放下重垂线并继续调螺母。";
      return;
    }
    if(!zeroed){p.status.textContent="先返回空载调平，核对通过后再记录。";return;}
    const {lf,ld,rf,rightArm}=values(),a=lf*ld,b=rf*rightArm;
    if(Math.abs(a-b)>1){p.status.textContent="当前两侧力矩不平衡。看杆偏向哪边，再移动作用点或调整作用力。";return;}
    const row=[lf,ld,rf,+rightArm.toFixed(1),a,+b.toFixed(1)];
    if(!entries.some(r=>r.every((v,j)=>v===row[j])))entries.push(row);
    rows.set(entries);p.status.textContent="已记录 "+entries.length+" 组。比较两侧力与垂直力臂的乘积。";
  }
  function render(){
    fig.clear();const c=fig.picture;
    const O=[370,135],empty=mode.input.value==="empty",{theta,lf,ld,rf,rd,rightArm}=values();
    const torque=rf*rightArm-lf*ld;
    const angle=empty?(nut.input.valueAsNumber-6)*-.035:(Math.abs(torque)<=1?0:Math.sign(torque)*Math.min(.25,Math.abs(torque)*.012));
    const length=249,point=u=>[O[0]+u*Math.cos(angle),O[1]+u*Math.sin(angle)];
    line(c,...point(-length),...point(length),C.muted,13);
    const x=point(-215+nut.input.valueAsNumber*12);
    if(empty)dot(c,x[0],x[1],13,C.gold);
    for(let j=-5;j<=5;j++){
      const [x,y]=point(j*40);dot(c,x,y,4,C.ink);
      if(j)text(c,Math.abs(j)*5,x,y-12,C.white,14);
    }
    dot(c,...O,8,C.gold);
    line(c,370,146,334,219,C.muted,4);line(c,370,146,406,219,C.muted,4);
    line(c,319,219,421,219,C.muted,4);text(c,"O",370,113);
    if(plumb){
      line(c,370,30,370,305,C.cyan,2,[4,4]);
      dot(c,370,305,7,C.cyan);text(c,"重垂线",390,298,C.cyan,16,"left");
    }
    if(empty){text(c,"空载静止",370,278,C.white,18);return;}
    const l=point(-ld*8),r=point(rd*8);
    arrow(c,...l,l[0],l[1]+60,C.gold,3);
    text(c,lf+" N",l[0]-13,l[1]+82,C.gold,16);
    const thetaDraw=mode.input.value==="pull"?angle+theta*Math.PI/180:Math.PI/2;
    const ux=Math.cos(thetaDraw),uy=Math.sin(thetaDraw);
    arrow(c,...r,r[0]+ux*81,r[1]+uy*81,C.coral,3);
    text(c,rf+" N",r[0]+ux*93,r[1]+uy*93+12,C.coral,16);
    if(helper){
      const u=(O[0]-r[0])*ux+(O[1]-r[1])*uy;
      const foot=[r[0]+u*ux,r[1]+u*uy];
      line(c,r[0]-ux*190,r[1]-uy*190,r[0]+ux*88,r[1]+uy*88,C.muted,1,[5,5]);
      line(c,...O,...foot,C.cyan,3,[5,4]);dot(c,...foot,4,C.cyan);
      text(c,"支点到拉力作用线的垂距",482,304,C.cyan,16);
    }
  }
}

export function density(parent,id){
  const p=station(parent,"称量与排水台","把同一物体的质量和体积逐步记下来。遇到量筒带走水、砝码磨损或石块浮起时，先判断哪个读数会变。");
  const scene=figure("天平和量筒",760,326);
  const kind=select("测量任务",[["rod","分段排水量筒"],["spring","无量筒时用弹簧测力计"],["liquid","倒前倒后称量盐水"],["balance","托盘天平与砝码误差"],["float","浮物压入水中"]],id===16?"balance":id===18?"liquid":"rod",reset);
  const balanceNut=range("平衡螺母",0,10,1,2,draw);
  const wear=select("砝码",[["normal","标准砝码"],["worn","磨损砝码"]],"normal",draw);
  const rider=range("游码",0,5,.2,0,draw," g");
  const view=select("读液面视角",[["high","俯视"],["level","视线平齐"],["low","仰视"]],"level",draw);
  p.controls.append(kind.wrap,balanceNut.wrap,wear.wrap,rider.wrap,view.wrap);
  const readings=table(["步骤","读数与说明"]);
  const next=action("开始测量",step,"primary");
  const refill=action("补水至原液面",()=>{
    if(kind.input.value!=="rod"||phaseNo!==2){p.status.textContent="在取出第一段之后、放入第二段之前补水。";return;}
    water=40;refilled=true;draw();
    p.status.textContent="已补到原液面。现在放入第二段。";
  });
  const read=numberField("填本次质量或体积",0,130,.1,"");
  const input=node("div","controls");input.append(read.wrap,action("记录读数",record));
  p.box.append(scene.wrap,input,readings.wrap);
  p.tools.append(next,refill,action("复位",reset));
  p.finish();
  let phaseNo=0,water=40,refilled=false,records=[],recorded=new Set();
  reset();
  function reset(){
    phaseNo=0;water=40;refilled=false;records=[];recorded=new Set();
    balanceNut.update(kind.input.value==="balance"?2:6);
    read.input.value="";rider.update(0);
    const k=kind.input.value;
    balanceNut.wrap.hidden=k!=="balance";wear.wrap.hidden=k!=="balance";rider.wrap.hidden=k!=="balance";
    view.wrap.hidden=k==="spring"||k==="balance";
    refill.hidden=k!=="rod";
    p.status.textContent=k==="balance"?"先调空载天平，再用砝码和游码称质量。":"从第一步开始，读实际刻度，保留每一步读数。";
    readings.set([]);draw();
  }
  function step(){
    const k=kind.input.value;
    if(k==="balance"&&phaseNo===0&&balanceNut.input.valueAsNumber!==6){
      p.status.textContent="空载未平衡。指针靠近分度盘中央后才能称量。";return;
    }
    const last=k==="rod"?4:k==="spring"?2:k==="balance"?1:3;
    if(phaseNo===last){p.status.textContent="本轮实验已完成。检查记录或复位后重新测量。";return;}
    if((phaseNo>0||k==="rod")&&!(k==="rod"&&phaseNo===2&&refilled)&&!recorded.has(phaseNo)){
      p.status.textContent="先填入当前读数，再操作下一步。";return;
    }
    if(k==="rod"&&phaseNo===1)water=38;
    phaseNo++;
    read.input.value="";
    draw();
  }
  function data(){
    const k=kind.input.value;
    if(k==="rod")return [
      ["称全长物体","天平质量",6.9],["放入第一段","第一段浸入后液面",44],
      ["取出第一段，检查初始液面","取出后的液面",water],["放入第二段","第二段浸入后液面",water+2],
      ["从实测数据求密度","密度",1.15],
    ][phaseNo];
    if(k==="spring")return [
      ["准备空气中和水中两次测力","准备",0],["在空气中称重","空气中示数 / N",3],
      ["完全浸没并保持悬空","水中示数 / N",2],
    ][phaseNo];
    if(k==="liquid")return [["准备倒前倒后称量","准备",0],["称杯与盐水","倒前总质量 / g",102],["倒入量筒","量筒体积 / mL",20],["称剩余液体与杯","倒后总质量 / g",78]][phaseNo];
    if(k==="float")return [["选择易浮材料","准备",0],["读原液面","初始体积 / mL",40],["先单独浸没细针","针单独浸没 / mL",42],["让细针压住浮物并完全浸没","合计液面 / mL",54]][phaseNo];
    return [["调平空载天平","准备",0],["读砝码和游码之和","天平示数 / g",wear.input.value==="worn"?72.8:72.4]][phaseNo];
  }
  function record(){
    const [label,unit,target]=data(),k=kind.input.value;
    if(k==="balance"&&Math.abs(70+rider.input.valueAsNumber-target)>.05){p.status.textContent="移动游码，指针平衡后再读取质量。";return;}
    if(k!=="rod"&&phaseNo===0){p.status.textContent="先开始测量。";return;}
    if(((k==="rod"&&phaseNo>0&&phaseNo<4)||(k==="float"&&phaseNo>0)||(k==="liquid"&&phaseNo===2))&&view.input.value!=="level"){
      p.status.textContent="先把视线调整到与凹液面最低处相平。";return;
    }
    if(!Number.isFinite(read.input.valueAsNumber)||Math.abs(target-read.input.valueAsNumber)> (k==="rod"&&phaseNo===4?.005:.055)){
      p.status.textContent=k==="rod"&&phaseNo===4?"用两段各自的初读数与末读数相减，再相加。带出水后，第二段的初读数不能沿用第一段。":"请再检查当前仪器的刻度和单位。";return;
    }
    if(!recorded.has(phaseNo)){
      records.push([label,unit+" "+Number(target.toFixed(2))]);
      recorded.add(phaseNo);
      readings.set(records);
    }
    p.status.textContent=k==="rod"&&phaseNo===4?"已完成。写出两段排水体积，说明带走水后哪一个起点应该改变。":"读数已记录。";
  }
  function draw(){
    const c=scene.picture;scene.clear();const k=kind.input.value;
    const [,unit,target]=data();
    const showScale=k==="rod"?phaseNo===0:k==="balance"||k==="liquid"&&(phaseNo===1||phaseNo===3);
    const showSpring=k==="spring";
    next.textContent=({rod:["浸入第一段","取出第一段","浸入第二段","用两段数据求密度","测量完成"],spring:["在空气中称重","完全浸没石块","测量完成"],liquid:["称杯与盐水","倒入量筒","再称杯与剩余盐水","测量完成"],float:["读原液面","先浸入细针","细针压住浮物","测量完成"],balance:["开始称量","测量完成"]})[k][phaseNo];
    read.input.step=k==="rod"&&phaseNo===4?".01":".1";
    if(showScale){
      const a=k!=="balance"?0:phaseNo===0?(6-balanceNut.input.valueAsNumber)*.04:Math.max(-.2,Math.min(.2,(70+rider.input.valueAsNumber-target)*.06));
      c.save();c.translate(365,129);c.rotate(a);
      line(c,-226,0,226,0,C.white,5);
      for(const x of [-183,183]){line(c,x,0,x,64,C.white,2);line(c,x-64,64,x+64,64,C.cyan,7);}
      c.restore();
      line(c,365,141,365,247,C.white,7);line(c,292,249,438,249,C.white,5);
      if(phaseNo>0||k==="rod"){
        if(k==="balance"){
          text(c,"标称 50 g + 20 g",552,169,C.gold,22);
          for(let i=0;i<=25;i++)line(c,227+i*10,286,227+i*10,i%5===0?270:278,C.white,1.4);
          for(let i=0;i<=5;i++)text(c,i,227+i*50,308,C.muted,14);
          const rx=227+rider.input.valueAsNumber*50;
          c.fillStyle=C.gold;c.fillRect(rx,258,15,15);text(c,"游码读左边缘",561,291,C.muted,16);
          if(wear.input.value==="worn")text(c,"所用砝码有磨损",548,198,C.coral,16);
        }else text(c,target.toFixed(1)+" g",367,192,C.gold,30);
      }
      return;
    }
    if(showSpring){
      const n=phaseNo===0?0:target;
      line(c,242,56,242,256,C.white,2);
      for(let i=0;i<=25;i++){
        const y=57+i*7.5;line(c,243,y,i%5===0?278:260,y,C.muted,1);
        if(i%5===0)text(c,i/5,300,y+4,C.white,15);
      }
      arrow(c,191,57+n*37.5,240,57+n*37.5,C.gold,3);
      text(c,"N",322,56,C.muted,15);
      if(phaseNo===2){c.fillStyle="#266786";c.fillRect(417,175,175,100);}
      dot(c,506,phaseNo===2?220:144,25,C.coral);
      return;
    }
    const volume=k==="rod"?(phaseNo===0?40:phaseNo===4?water+2:target):(k==="float"?(phaseNo===0?40:target):(phaseNo===2?20:0));
    const Y=v=>248-v*3.1;
    c.fillStyle="#287c94";c.fillRect(302,Y(volume),146,248-Y(volume));
    line(c,301,35,301,250,C.white,2.5);line(c,301,250,449,250,C.white,2.5);line(c,449,250,449,35,C.white,2.5);
    c.beginPath();c.moveTo(302,Y(volume)-4);c.quadraticCurveTo(369,Y(volume)+4,448,Y(volume)-4);c.strokeStyle=C.cyan;c.lineWidth=2.3;c.stroke();
    for(let i=0;i<=60;i+=2){
      line(c,446,Y(i),i%10===0?420:431,Y(i),C.white,1.3);
      if(i%10===0)text(c,i,476,Y(i)+5,C.white,15);
    }
    text(c,"mL",485,39,C.muted,15);
    text(c,unit,180,92,C.gold,17);
    const shift=view.input.value==="high"?-18:view.input.value==="low"?18:0;
    dashSight(c,557,Y(volume)+shift,454,Y(volume));
    if(k==="rod"&&[1,3].includes(phaseNo)){line(c,354,75,354,Y(volume)+45,C.gold,12);}
  }
}
function dashSight(c,x,y,a,b){dot(c,x,y,6,C.gold);line(c,x,y,a,b,C.gold,1,[4,4]);}

export function force(parent,id){
  const buoyant=[28,29,30].includes(id);
  const p=station(parent,buoyant?"沉浸物块与电子秤":"控制变量对照台",buoyant?
    "改变物块浸入的体积或深度，比较下表面压强、浮力和台秤示数。物块由外部支架悬挂，始终不接触容器。":
    "把两组设置做成可比对照，再用观察量支持推断。优先检查材料、压力和测量过程。");
  const fig=figure("可调装置与测量记录",740,305);
  let draw;
  if(buoyant){
    const depth=range("物块下表面距液面",0,32,1,0,()=>draw()," cm");
    const kind=select("液体",[[1000,"水"],[1200,"盐水"]],1000,()=>draw());
    const logs=table(["下表面深度","浸入长度","物体受到浮力","下表面表压","台秤示数"]);
    const data=[];
    p.controls.append(depth.wrap,kind.wrap);
    p.box.append(fig.wrap,logs.wrap);
    p.tools.append(action("记录读数",()=>{
      const row=draw();
      if(!data.some(r=>r.every((v,i)=>v===row[i])))data.push(row);
      logs.set(data);p.status.textContent="比较刚好浸没（12 cm）和再压深两条记录。";
    },"primary"));
    draw=()=>{
      const h=depth.input.valueAsNumber,rho=Number(kind.input.value);
      const immersed=Math.min(h,12);
      const f=rho*10*immersed*.000024;
      const pa=rho*10*h/100;
      const c=fig.picture;fig.clear();
      c.fillStyle="#25728c";c.fillRect(114,156,273,105);
      line(c,112,98,112,261,C.white,2);line(c,112,261,388,261,C.white,2);line(c,388,261,388,98,C.white,2);
      const y=156+3*h;line(c,246,40,246,y-36,C.white,2);
      c.fillStyle="#cfaa68";c.fillRect(222,y-36,48,36);line(c,222,y,271,y,C.coral,3);
      c.fillStyle="#e7ecdf";c.fillRect(95,265,315,30);
      text(c,Math.round(300+f*100)+" g",253,288,C.ink,19);
      text(c,"浸入 "+immersed+" cm",466,89,C.white,17,"left");
      text(c,"浮力 "+f.toFixed(2)+" N",466,132,C.gold,17,"left");
      text(c,"下表面表压 "+Math.round(pa)+" Pa",466,176,C.cyan,17,"left");
      return [h+" cm",immersed+" cm",f.toFixed(2)+" N",Math.round(pa)+" Pa",Math.round(300+f*100)+" g"];
    };
  }else{
    const friction=id===24;
    const materials=friction?[["cloth","粗布"],["wood","木板"]]:[["foam","海绵"],["sand","沙盘"]];
    const a=select("甲材料",materials,materials[0][0],()=>draw()),b=select("乙材料",materials,materials[1][0],()=>draw());
    const forceA=select("甲压力",[4,8],4,()=>draw()),forceB=select("乙压力",[4,8],4,()=>draw());
    const compare=select("只研究",friction?[["material","粗糙程度"],["force","压力"]]:[["area","受力面积"],["force","压力"]],friction?"material":"area",()=>draw());
    const area=select("乙压块底面",[["wide","同甲宽面"],["thin","窄面"]],"thin",()=>draw());
    const speed=select("拉动方式",[["bad","加速拉动"],["uniform","水平匀速"]],"bad",()=>draw());
    p.controls.append(a.wrap,b.wrap,forceA.wrap,forceB.wrap,compare.wrap,friction?speed.wrap:area.wrap);
    p.box.append(fig.wrap);
    p.tools.append(action("检查对照",()=>{
      const equal=a.input.value===b.input.value;
      const sameForce=forceA.input.value===forceB.input.value,wide=area.input.value==="wide";
      const controlled=friction?
        speed.input.value==="uniform"&&(compare.input.value==="material"?!equal&&sameForce:equal&&!sameForce):
        compare.input.value==="area"?equal&&sameForce&&!wide:equal&&!sameForce&&wide;
      p.status.textContent=controlled?"这两组只改变了研究量。观察甲乙读数或现象，用一组对照写结论。":"目前还不能得出结论。检查哪些条件同时变了，或拉动过程是否匀速。";
      draw();
    },"primary"));
    draw=()=>{
      const c=fig.picture;fig.clear();
      [[180,a,forceA,true],[545,b,forceB,false]].forEach(([x,material,f,first])=>{
        const load=Number(f.input.value);
        const soft=material.input.value==="foam"||material.input.value==="cloth";
        const width=first||area.input.value==="wide"?126:64;
        const level=friction?205:205+load*(soft?2:1)*(126/width);
        c.fillStyle=soft?"#527b8e":"#9c7655";c.fillRect(x-137,206,274,53);
        c.fillStyle="#e0ae64";c.fillRect(x-width/2,level-67,width,67);
        text(c,(first?"甲":"乙")+" · "+material.input.selectedOptions[0].text,x,91);
        text(c,load+" N",x,level-38,C.ink,18);
        if(friction){
          arrow(c,x+width/2,180,x+width/2+42,180,C.cyan,2.5);
          if(speed.input.value==="uniform")text(c,"拉力 "+(load*(soft?.5:.3)).toFixed(1)+" N",x,291,C.cyan,16);
        }else line(c,x-139,206,x+139,206,C.cyan,1,[3,4]);
      });
    };
  }
  p.finish();draw();
}
