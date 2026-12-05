import {node,action,select,range,numberField,station,figure,colors as C,line,text,dot,table} from "./ui.js";

const ends={
  "+" :[98,53,"电源正"], "-":[662,53,"电源负"],
  S1:[166,108,"开关 ①"], S2:[242,108,"开关 ②"],
  A1:[307,108,"A 表 +"], A2:[387,108,"A 表 −"],
  R1:[438,108,"待测件 ①"], R2:[526,108,"待测件 ②"],
  L:[579,219,"变阻器左端"], H:[697,219,"变阻器右端"], W:[638,173,"滑片"],
  V1:[430,253,"V 表 +"], V2:[536,253,"V 表 −"],
};
const endpoint=(a,b)=>[a,b].sort().join(":");
const required=fixed=>[["+","S1"],["S2","A1"],["A2","R1"],["R2",fixed],["W","-"],["V1","R1"],["V2","R2"]].map(x=>endpoint(...x));
const faultNames=["待测件断路","待测件被短接","主回路其他处断路","变阻器阻值较大，主回路仍导通"];
const faultEvidence=[
  "A 表为零，V 表跨在断处并接近电源电压。可换上同规格完好元件检查。",
  "A 表有示数，待测件两端几乎为零。电流经旁路，待测件不工作。",
  "A 表和待测件两端的 V 表都为零。先检查开关、导线和其他串联位置。",
  "A 表有很小的偏转，V 表也偏小。电路导通，改变变阻器接入阻值后再验证。",
];
const amp=(e,r)=>2*e/(Math.sqrt((5+r)**2+80*e)+5+r);

export function drawMeter(fig,type,amount,maximum) {
  const {picture:c,width:w,height:h}=fig;
  const short=type==="A"?0.6:3;
  const long=short*5,cx=w/2,cy=h-35,r=Math.min(w*.38,h-72);
  fig.clear();
  c.fillStyle="#edf2e8";c.fillRect(14,12,w-28,h-23);
  const position=i=>Math.PI*(.99+1.02*i/30);
  for(let i=0;i<=30;i++){
    const a=position(i);
    const x=Math.cos(a),y=Math.sin(a),mark=i%5===0;
    line(c,cx+r*x,cy+r*y,cx+(r-(mark?10:5))*x,cy+(r-(mark?10:5))*y,C.ink,1);
    if(i%10===0){
      text(c,Number((long*i/30).toFixed(1)),cx+(r+15)*x,cy+(r+15)*y+4,"#214252",12);
      text(c,Number((short*i/30).toFixed(1)),cx+(r-22)*x,cy+(r-22)*y+4,"#214252",12);
    }
  }
  const p=position(30*Math.max(-.08,Math.min(1.05,amount/maximum)));
  line(c,cx,cy,cx+(r-4)*Math.cos(p),cy+(r-4)*Math.sin(p),"#9b3336",2.6);
  dot(c,cx,cy,4,"#344755");
  text(c,type+" 表 · 0–"+maximum+" "+type,cx,cy+23,"#213a47",15);
}

function drawDevice(c,key,shape,x,y) {
  if(shape==="rect"){
    c.fillStyle="#264c64";c.fillRect(x-31,y-23,62,46);
  }else{
    dot(c,x,y,23,"#264c64");
  }
  text(c,key,x,y+6,C.white,17);
}

export function electric(parent,id) {
  if([51,54,55,57,58].includes(id)){network(parent,id);return;}
  const variable=id===62;
  const lamp=id===50||id===64||id===68;
  const source=variable||id===68?6:3;
  const exercise=station(parent,"实物接线台","点两个接线柱接一根导线。在下方可删除错线。确认线路后选择量程，把滑片移到接入阻值最大的位置再试触。");
  const {box,controls,tools,status}=exercise;
  const [wireList,meters]=[node("div","wires"),node("div","meters")];
  let state=null;
  const board=figure("物理电路接线板",760,325);
  board.wrap.classList.add("board");
  const variant=select("任务",[["build","从空板接线"],["repair","修正预设错线"],["fault","根据两表查隐藏故障"]],"build",reset);
  const aScale=select("A 表量程",[[3,"0–3 A"],[.6,"0–0.6 A"]],3,paint);
  const vScale=select("V 表量程",[[15,"0–15 V"],[3,"0–3 V"]],15,paint);
  const slider=range("滑片位置",0,30,.5,15,changeResistance," 格");
  const resistor=select("待测定值电阻",[5,10,15],"10",changeResistance);
  const choices=select("排故判断",[["","请选择"],...faultNames.map((text,i)=>[i,text])],"",()=>{});
  controls.append(variant.wrap,aScale.wrap,vScale.wrap,slider.wrap);
  if(variable)controls.append(resistor.wrap);
  const wiring=new Map();
  Object.entries(ends).forEach(([key,[x,y,label]])=>{
    const button=action(label,()=>connect(key));
    button.textContent=key;
    button.className="terminal";
    button.setAttribute("aria-label",label);
    button.setAttribute("aria-pressed","false");
    button.style.left=x/760*100+"%";button.style.top=y/325*100+"%";
    board.wrap.append(button);wiring.set(key,button);
  });
  const aDial=figure("电流表双刻度指针",350,182),vDial=figure("电压表双刻度指针",350,182);
  meters.append(aDial.wrap,vDial.wrap);
  const steps=table(variable?["R / Ω","U / V","I / A","RI / V"]:["接入变阻器 / Ω","U / V","I / A",lamp?(id===68?"P / W":"灯丝 R / Ω"):"R / Ω"]);
  box.append(board.wrap,wireList,meters,steps.wrap);
  const check=action("核对接线",confirm);
  const close=action("试触合闸",toggle,"primary");
  const meterA=numberField("我读到的 I / A",0,3,.001,""),meterV=numberField("我读到的 U / V",0,15,.01,"");
  const faultTools=node("div","controls");
  const exchange=action("换上同规格完好元件",()=>{
    if(state.closed){status.textContent="先断开开关，再更换待测元件。";return;}
    if(state.faultFixed){status.textContent="当前这一例已完成，换一例后再做替换检验。";return;}
    state.swapped=!state.swapped;
    exchange.textContent=state.swapped?"换回原待测元件":"换上同规格完好元件";
    status.textContent=state.swapped?"已换上同规格完好元件。保持接线，重新试触，比较双表读数。":"已换回原元件，可再次对照。";
    paint();
  });
  faultTools.append(choices.wrap,action("检验故障判断",diagnose),exchange,action("换一例",()=>{
    state.caseIndex=(state.caseIndex+1)%4;state.closed=false;state.faultFixed=false;state.swapped=false;state.records=[];
    exchange.textContent="换上同规格完好元件";
    choices.input.value="";steps.set([]);status.textContent="新故障已经设置，检查线路后重新试触。";paint();
  }));
  const readings=node("div","controls");
  readings.append(meterA.wrap,meterV.wrap,action("记录我读到的两表示数",capture));
  box.append(readings,faultTools);
  const curve=figure("以学生记录的数据绘制电流图像",720,286);
  if(id===61)box.append(curve.wrap);
  tools.append(check,close,action("复位",()=>reset(variant.input.value)));
  exercise.finish();
  reset("build");

  function reset(mode){
    const fixed=mode==="repair"?"H":"L";
    const wires=mode==="build"?new Set():new Set(required(fixed));
    if(mode==="repair"){wires.delete(endpoint("V2","R2"));wires.add(endpoint("V2","W"));}
    state={mode,one:null,wires,verified:false,fixed,closed:false,caseIndex:0,faultFixed:false,swapped:false,records:[]};
    slider.update(fixed==="L"?30:0);
    aScale.input.value="3";vScale.input.value="15";
    choices.input.value="";exchange.textContent="换上同规格完好元件";
    meterA.input.value="";meterV.input.value="";
    faultTools.hidden=mode!=="fault";
    steps.set([]);
    status.textContent=mode==="repair"?"有一根线接错。先删错线，再接到正确的接线柱。":"";
    renderWires();paint();
  }
  function resistance(){
    const s=slider.input.valueAsNumber;
    return state.fixed==="L"?s:30-s;
  }
  function readingsNow(){
    const r=resistance(),component=variable?Number(resistor.input.value):10;
    const activeFault=state.mode==="fault"&&!state.faultFixed&&!(state.swapped&&state.caseIndex===0)?state.caseIndex:-1;
    if(!state.closed)return {a:0,v:0,r,component,activeFault};
    if(activeFault===0)return {a:0,v:source,r,component,activeFault};
    if(activeFault===1)return {a:source/(r+1),v:0,r,component,activeFault};
    if(activeFault===2)return {a:0,v:0,r,component,activeFault};
    const a=lamp?amp(source,r):source/(r+component);
    const v=lamp?5*a+20*a*a:component*a;
    return {a,v,r,component,activeFault};
  }
  function connect(key){
    if(state.closed){status.textContent="先断开开关再改线。";return;}
    if(state.one===key)state.one=null;
    else if(state.one===null)state.one=key;
    else{
      state.wires.add(endpoint(state.one,key));state.one=null;state.verified=false;
    }
    renderWires();paint();
  }
  function renderWires(){
    wireList.replaceChildren();
    for(const k of state.wires){
      const [a,b]=k.split(":");
      wireList.append(action(ends[a][2]+" · "+ends[b][2]+" ×",()=>{
        if(state.closed){status.textContent="先断开开关再改线。";return;}
        state.wires.delete(k);state.verified=false;renderWires();paint();
      },"small wire"));
    }
  }
  function confirm(){
    const expected=["L","H"].find(fixed=>{
      const goal=required(fixed);return state.wires.size===goal.length&&goal.every(k=>state.wires.has(k));
    });
    state.verified=Boolean(expected);
    if(expected)state.fixed=expected;
    status.textContent=expected?"接线通过。当前接入的是"+ends[expected][2]+"与滑片。":"接线未通过。检查电流表是否串入，电压表是否跨接待测件两端，以及变阻器是否接了一个固定端和滑片。";
    paint();return state.verified;
  }
  function toggle(){
    if(state.closed){
      state.closed=false;status.textContent="开关已断开。";
    }else{
      if(!state.verified&&!confirm())return;
      if(resistance()<29.99){status.textContent="先移动滑片，使接入电阻最大，再试触。";return;}
      state.closed=true;status.textContent="试触完成。观察两表，必要时断开开关后选择合适的量程。";
    }
    paint();
  }
  function changeResistance(){
    meterA.input.value="";meterV.input.value="";
    paint();
  }
  function diagnose(){
    if(!state.closed||state.faultFixed){
      status.textContent="先按流程试触，再根据两表示数判断。";return;
    }
    if(choices.input.value===""){
      status.textContent="请选择一个故障或工作状态。";return;
    }
    if(Number(choices.input.value)!==state.caseIndex){
      status.textContent="这个判断与两表读数不符。先区分电流为零和电流很小，再看电压表。";return;
    }
    status.textContent="判断正确。"+faultEvidence[state.caseIndex];
    state.closed=false;
    state.faultFixed=true;
    paint();
  }
  function capture(){
    if(!state.closed){status.textContent="请先通过接线检查并合闸。";return;}
    const {a,v,r,component,activeFault}=readingsNow();
    if(activeFault>=0){status.textContent="排故时请先判断状态，再测正常工作的元件。";return;}
    if(a>Number(aScale.input.value)||v>Number(vScale.input.value)){status.textContent="有仪表超量程，请先断开开关换档。";return;}
    if(variable&&Math.abs(v-3)>.06){status.textContent="换定值电阻后应先把它两端的电压调回 3.0 V。";return;}
    const recordA=meterA.input.valueAsNumber,recordV=meterV.input.valueAsNumber;
    const aTolerance=Number(aScale.input.value)/60+.002;
    const vTolerance=Number(vScale.input.value)/60+.015;
    if(!Number.isFinite(recordA)||!Number.isFinite(recordV)||Math.abs(recordA-a)>aTolerance||Math.abs(recordV-v)>vTolerance){
      status.textContent="检查两个数值。先按接入量程找对应刻度，再读指针，允许半个小格的读数差。";return;
    }
    if(recordA<=0){status.textContent="要计算阻值，应换合适的量程，读出可分辨的非零电流。";return;}
    const condition=variable?component:r;
    if(state.records.some(row=>row[0]===condition)){
      status.textContent="这一条件已记录。"+(variable?"换另一个定值电阻继续。":"改滑片位置再读一组。");return;
    }
    const result=variable?recordA*condition:id===68?recordV*recordA:recordV/recordA;
    state.records.push([condition,recordV,recordA,Number(result.toFixed(3))]);
    steps.set(state.records);
    status.textContent="已记录 "+state.records.length+" 组。"+(state.records.length>=2?"用表中的读数支持你的结论。":"再改一个条件，记录下一组。");
    if(id===68&&Math.abs(v-3.8)<.07)status.textContent+=" 这是接近 3.8 V 额定电压的一组。";
    paint();
  }
  function paint(){
    if(!state)return;
    board.clear();const c=board.picture;
    const {a,v,r,activeFault}=readingsNow();
    wireList.querySelectorAll("button").forEach(btn=>btn.disabled=state.closed);
    resistor.input.disabled=state.closed;
    aScale.input.disabled=state.closed;vScale.input.disabled=state.closed;
    close.textContent=state.closed?"断开开关":"试触合闸";
    for(const [key,button] of wiring)button.setAttribute("aria-pressed",String(key===state.one));
    for(const k of state.wires){
      const [a,b]=k.split(":");const [x1,y1]=ends[a],[x2,y2]=ends[b];
      const dy=Math.min(35,Math.abs(x1-x2)*.09+7);
      c.beginPath();c.strokeStyle="#77c9bd";c.lineWidth=3;c.moveTo(x1,y1);
      c.bezierCurveTo(x1,y1+dy,x2,y2+dy,x2,y2);c.stroke();
    }
    line(c,98,53,349,53,C.muted);line(c,411,53,662,53,C.muted);
    line(c,349,34,349,72,C.gold,2);line(c,365,42,365,64,C.white,2);
    line(c,385,34,385,72,C.gold,2);line(c,411,42,411,64,C.white,2);
    line(c,365,53,385,53,C.white,2);
    text(c,source+" V 电源",380,24,C.gold,16);
    line(c,166,108,242,state.closed?108:88,C.gold,3);text(c,"开关",206,75);
    line(c,307,108,387,108,C.white,2);drawDevice(c,"A","circle",347,108);
    line(c,438,108,526,108,C.white,2);
    if(lamp&&state.closed&&a>0&&activeFault!==1){
      const glow=c.createRadialGradient(482,108,2,482,108,42);
      glow.addColorStop(0,"rgba(255,210,118,.8)");glow.addColorStop(1,"rgba(255,210,118,0)");
      dot(c,482,108,42,glow);
    }
    drawDevice(c,lamp?"灯":"R","rect",482,108);
    text(c,lamp?(id===68?"3.8 V 小灯泡":"小灯泡"):(variable?resistor.input.value:"10")+" Ω",482,154,C.muted,15);
    line(c,430,253,536,253,C.white,2);drawDevice(c,"V","circle",483,253);
    c.fillStyle="#3c5367";c.fillRect(579,212,118,14);
    line(c,579,219,697,219,C.white,1.5);
    const sx=579+118*slider.input.valueAsNumber/30;
    if(state.verified)line(c,state.fixed==="L"?579:697,219,sx,219,C.gold,6);
    line(c,638,173,sx,195,C.white,2);line(c,sx,195,sx,218,C.gold,2);
    text(c,"变阻器",638,263,C.muted,15);
    text(c,"点击接线柱连线",537,302,C.muted,15,"right");
    text(c,state.closed?"通电":"断开",34,302,state.closed?C.gold:C.muted,18,"left");
    drawMeter(aDial,"A",a,Number(aScale.input.value));
    drawMeter(vDial,"V",v,Number(vScale.input.value));
    if(state.closed&&(a>Number(aScale.input.value)||v>Number(vScale.input.value)))status.textContent="仪表超量程。先断开开关再换档。";
    if(id===61){
      const points=state.records.map(row=>[row[1],row[2]]).sort((left,right)=>left[0]-right[0]);
      plotPreview(points);
    }
  }
  function plotPreview(points){
    const {picture:c,width:w,height:h}=curve;
    curve.clear();
    line(c,66,h-51,w-42,h-51,C.white,2);
    line(c,66,h-51,66,35,C.white,2);
    text(c,"I / A",40,26);text(c,"U / V",w-38,h-17);
    for(let x=0;x<=3;x++){
      const px=66+(w-112)*x/3;
      line(c,px,h-51,px,35,C.grid,1);text(c,x,px,h-27,C.muted,14);
    }
    for(let y=0;y<=3;y++){
      const py=h-51-(h-88)*y/3;
      line(c,66,py,w-46,py,C.grid,1);text(c,(y/10).toFixed(1),43,py+5,C.muted,14);
    }
    points.forEach(([u,a])=>dot(c,66+(w-112)*u/3,h-51-(h-88)*a/.3,4,C.gold));
  }
}

function network(parent,id){
  const p=station(parent,"串、并联分点测量","调电源电压和两只电阻的阻值。选择测量位置，比较整个电路和两个电阻的读数。");
  const fig=figure("串并联电路测点",735,278);
  const log=table(["连法","电源 / V","R₁ / Ω","R₂ / Ω","测点","I / A","U / V"]);
  const records=[];
  const layout=select("连法",[["s","串联"],["p","并联"]],[55,58].includes(id)?"p":"s",update);
  const point=select("测点",[["all","干路或总电压"],["one","R₁"],["two","R₂"]],"all",update);
  const supply=select("电源电压 / V",[1.5,3,4.5,6],3,update);
  const firstResistor=select("R₁ / Ω",[5,10,15,20],10,update);
  const secondResistor=select("R₂ / Ω",[5,10,15,20,30],20,update);
  p.controls.append(layout.wrap,point.wrap,supply.wrap,firstResistor.wrap,secondResistor.wrap);
  p.box.append(fig.wrap,log.wrap);
  p.tools.append(action("记录测量",()=>{
    const row=draw();
    if(!records.some(item=>JSON.stringify(item)===JSON.stringify(row)))records.push(row);
    log.set(records);p.status.textContent="已记录 "+records.length+" 组。比较相同接法的三个测点。";
  },"primary"));
  p.finish();update();
  function update(){draw();}
  function draw(){
    const v=Number(supply.input.value),r1=Number(firstResistor.input.value),r2=Number(secondResistor.input.value),series=layout.input.value==="s";
    const i=v/(r1+r2),first=series?i:v/r1,second=series?i:v/r2;
    const currents=[series?i:first+second,first,second];
    const volts=[v,series?i*r1:v,series?i*r2:v];
    const k=["all","one","two"].indexOf(point.input.value);
    fig.clear();const c=fig.picture;
    drawDevice(c,v+" V","rect",368,45);
    line(c,336,45,117,45,C.white);line(c,400,45,617,45,C.white);
    line(c,117,45,117,220,C.white);line(c,617,45,617,220,C.white);
    line(c,117,220,617,220,k===0?C.gold:C.white,2.7);
    if(series){
      drawDevice(c,"R₁","rect",265,220);drawDevice(c,"R₂","rect",472,220);
      if(k)dot(c,k===1?265:472,253,5,C.gold);
    }else{
      line(c,117,131,617,131,k===1?C.gold:C.white,3);
      if(k===2)line(c,117,220,617,220,C.gold,3);
      drawDevice(c,"R₁","rect",368,131);drawDevice(c,"R₂","rect",368,220);
    }
    text(c,"电流 "+currents[k].toFixed(3)+" A",188,87,C.cyan,17,"left");
    text(c,"电压 "+volts[k].toFixed(2)+" V",548,87,C.gold,17,"right");
    return [series?"串联":"并联",v,r1,r2,["整体","R₁","R₂"][k],currents[k].toFixed(3),volts[k].toFixed(2)];
  }
}

export function house(parent){
  const p=station(parent,"三孔插座接线图","选择三个孔和控制开关接到哪里。图中按面向插座正面判断左右。");
  const fig=figure("三孔插座和独立开关的模拟接线图",670,300);
  const labels=[["N","零线"],["L","火线"],["PE","保护地线"]];
  const left=select("左孔",labels,"L",draw);
  const right=select("右孔",labels,"N",draw);
  const top=select("上孔",labels,"PE",draw);
  const sw=select("开关串入",labels,"N",draw);
  p.controls.append(left.wrap,right.wrap,top.wrap,sw.wrap);
  p.box.append(fig.wrap);
  p.tools.append(action("检查接线",()=>{
    const correct=left.input.value==="N"&&right.input.value==="L"&&top.input.value==="PE"&&sw.input.value==="L";
    p.status.textContent=correct?"接线通过。右孔接火线，开关串在火线上；上孔直接接保护地线。":"请重新检查插座左右和保护地线，再判断开关应该切断哪一根。";
  },"primary"));
  p.finish();draw();
  function draw(){
    fig.clear();const c=fig.picture;
    const y={L:44,N:87,PE:130};const colors={L:C.coral,N:C.cyan,PE:C.mint};
    for(const [id,label] of labels){
      line(c,68,y[id],339,y[id],colors[id],3);
      text(c,label,63,y[id]+5,colors[id],15,"right");
    }
    c.fillStyle="#edf1ee";c.fillRect(405,148,178,130);
    const holes=[[453,235,left.input.value,"左孔"],[533,235,right.input.value,"右孔"],[494,177,top.input.value,"上孔"]];
    holes.forEach(([x,yy,kind,label],i)=>{
      const xt=290+i*22;
      line(c,xt,y[kind],xt,yy,colors[kind],2);
      line(c,xt,yy,x,yy,colors[kind],2);
      dot(c,x,yy,8,C.ink);text(c,label,x,yy+30,C.ink,15);
    });
    const sy=y[sw.input.value];
    line(c,172,sy,213,sy,C.ink,5);
    dot(c,172,sy,4,C.white);dot(c,213,sy,4,C.white);
    line(c,172,sy,211,sy-13,C.gold,3);
    text(c,"开关",192,sy-17,C.gold,14);
  }
}
