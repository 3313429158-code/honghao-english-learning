import {action,select,station,figure,colors as C,line,text,dot,plot,table} from "./ui.js";
import {drawMeter} from "./electric.js?v=3";
import {answerChoice,closeTo,numberInput,feedback,addResult,recordRows} from "./practice-tools.js";

export function contactFault(parent) {
  const p=station(parent,"指针摆动与接触不良","保持滑片位置不变，连续观察同一故障的两只电表。判断是主电路还是电压表支路接触不良。");
  const meters=[figure("电流表间歇示数",345,172),figure("电压表间歇示数",345,172)];
  const variant=select("待观察电路",[["one","电路甲"],["two","电路乙"]],"one",reset);
  const problem=answerChoice("故障位于",[["main","主电路的变阻器滑片"],["meter","电压表支路"],["open","定值电阻永久断路"]]);
  const records=table(["观察次序","I / A","U / V"]);
  const log=recordRows(records);
  let moment=0;
  p.controls.append(variant.wrap,problem.wrap);
  p.box.append(...meters.map(m=>m.wrap),records.wrap);
  p.tools.append(action("观察下一时刻",()=>{
    moment=(moment+1)%3;observe();
  }));
  feedback(p,"判断接触不良",()=>{
    if(log.size<2)return "先观察至少两个时刻，再根据变化判断。";
    const main=variant.input.value==="one";
    return problem.input.value===(main?"main":"meter")
      ?main?"正确。两只表一起变化，说明待测支路的电流也变了。":"正确。电流稳定而 V 表独自摆动，先检查 V 表支路。"
      :"比较 I 是否同时改变。永久断路不会随着观察时刻反复通断。";
  });
  p.finish();reset();
  function reset(){moment=0;problem.input.value="";log.clear();p.status.textContent="";observe();}
  function observe(){
    const main=variant.input.value==="one";
    const a=main?[.24,0,.18][moment]:.24;
    const v=main?[2.4,0,1.8][moment]:[2.4,0,2.4][moment];
    drawMeter(meters[0],"A",a,.6);drawMeter(meters[1],"V",v,3);
    log.add(moment,[moment+1,a.toFixed(2),v.toFixed(1)]);
  }
}

export function rheostatChoice(parent,id) {
  const lamp=id===64||id===68;
  const p=station(parent,lamp?"灯泡额定状态与变阻器选择":"按规格选择滑动变阻器",
    lamp?"灯泡的工作电流从同一组 I–U 数据中读取。先算串联部分需要的阻值，再检查铭牌电流。":
      "同时检查达到目标工作点时需要的接入阻值和允许电流。每次换一个规格，作出判断后记录。");
  const source=select("方案电源电压 / V",[[6,"6 V"],[4.5,"4.5 V"],[3,"3 V"]],6,draw);
  const goal=select("目标灯泡电压 / V",[[2.5,"2.5 V"],[3.8,"3.8 V"]],id===68?3.8:2.5,draw);
  const spec=select("变阻器铭牌",[["4,.6","4 Ω、0.6 A"],["20,.25","20 Ω、0.25 A"],["20,.6","20 Ω、0.6 A"],["40,.6","40 Ω、0.6 A"]],"4,.6",draw);
  const answer=answerChoice("该规格能否完成目标",[
    ["yes","可以"],["ohm","接入阻值范围不够"],["amp","允许电流不够"],["supply","电源电压达不到目标"],
  ]);
  const response=numberInput("所需接入阻值 / Ω",0,100);
  const meters=table(["元件工作电压 / V","该点工作电流 / A"]);
  const history=table(["电源 / V","工作点 / V","器材","结论"]);
  const chart=figure("灯泡灯丝非线性 I–U 曲线",740,256);
  const log=recordRows(history);
  p.controls.append(source.wrap);
  if(lamp)p.controls.append(goal.wrap);
  p.controls.append(spec.wrap);
  if(lamp)p.box.append(chart.wrap);
  p.box.append(meters.wrap,history.wrap);
  addResult(p,response,answer);
  feedback(p,"核对器材选择",()=>{
    const [volts,i]=point(),s=Number(source.input.value);
    const resistance=(s-volts)/i,[max,amps]=spec.input.value.split(",").map(Number);
    const key=s<volts?"supply":resistance>max?"ohm":i>amps?"amp":"yes";
    if(resistance>=0&&!closeTo(response,resistance,.11))return "串联时电流相同，变阻器的分压是电源电压减目标电压。";
    if(answer.input.value!==key)return "分别比较电源、变阻器的阻值范围，以及铭牌允许电流。";
    log.add([s,volts,spec.input.value].join(),[s,volts,spec.input.selectedOptions[0].text,answer.input.selectedOptions[0].text]);
    return key==="supply"?"判断正确。串联调节无法让元件电压超过供电电压。":"核对通过，需要约 "+resistance.toFixed(2)+" Ω，通过电流 "+i+" A。";
  });
  p.finish();draw();
  function point(){
    if(!lamp)return [2.5,.25];
    const v=Number(goal.input.value);
    return [v,v===2.5?.25:.33];
  }
  function draw(){
    meters.set([point()]);
    if(lamp)plot(chart,{xmax:4,ymax:.4,xstep:1,ystep:.1,xLabel:"U / V",yLabel:"I / A"},[
      {points:[[0,0],[.7,.1],[1.8,.2],[2.5,.25],[3.3,.3],[3.8,.33]],color:C.gold,label:"灯丝"},
      {points:[point()],color:C.cyan,label:"本轮工作点"},
    ]);
    response.input.value="";answer.input.value="";p.status.textContent="";
    response.input.disabled=Number(source.input.value)<point()[0];
  }
}

export function resistanceRange(parent) {
  const p=station(parent,"恒压实验的可测范围","换电源、目标电压或变阻器。同一目标下，用串联分压计算每个定值电阻需要多大的接入阻值。");
  const supply=select("供电电压 / V",[4.5,6],6,draw);
  const target=select("定值电阻目标电压 / V",[2,3,4],3,draw);
  const maximum=select("变阻器最大阻值 / Ω",[10,20,40],20,draw);
  const r=select("待比较定值电阻 / Ω",[5,10,20,30],30,draw);
  const data=table(["电源 / V","目标 / V","最大调节 / Ω","定值电阻 / Ω"]);
  const need=numberInput("恢复恒压所需变阻器阻值 / Ω",0,100);
  const can=answerChoice("能否调回目标电压",[["yes","能"],["no","不能"]]);
  const product=numberInput("此目标点 I×R 的数值 / V",0,10);
  const history=table(["电源 / V","目标 / V","R / Ω","所需 / Ω","可行"]);
  const log=recordRows(history);
  p.controls.append(supply.wrap,target.wrap,maximum.wrap,r.wrap);
  p.box.append(data.wrap,history.wrap);addResult(p,need,can,product);
  feedback(p,"核对恒压方案",()=>{
    const U=Number(target.input.value),R=Number(r.input.value),E=Number(supply.input.value),max=Number(maximum.input.value);
    const sliderR=(E-U)*R/U,possible=sliderR<=max;
    if(!closeTo(need,sliderR,.06)||can.input.value!==(possible?"yes":"no")||!closeTo(product,U)){
      return "先算目标 I＝U/R，再用变阻器应承担的分压除以 I。I–R 图上以这一点画矩形，面积的数值是目标 U。";
    }
    log.add([E,U,R,max].join(),[E,U,R,sliderR.toFixed(2),possible?"可行":"超出范围"]);
    return possible?"计算正确。换一只定值电阻后，还要观察电压表并把读数调回目标。":"计算正确。即便移到最大接入阻值，这组器材也达不到目标。";
  });
  p.finish();draw();
  function draw(){
    data.set([[supply.input.value,target.input.value,maximum.input.value,r.input.value]]);
    need.input.value="";can.input.value="";product.input.value="";p.status.textContent="";
  }
}

export function circuitPlot(parent) {
  const p=station(parent,"筛选两组数据并手描 I–U","从汇总数据中选一组固定电阻的读数。点击表格下方的坐标纸，或手输坐标，补全各点。");
  const raw={a:[[.5,.1],[1,.2],[1.5,.3],[2,.4]],b:[[.5,.05],[1,.10],[1.5,.15],[2,.20]]};
  const group=select("选做小组",[["a","甲组"],["b","乙组"]],"a",reset);
  const reason=answerChoice("若所有电流读数恒多出 0.02 A",[["zero","先检查电流表零点"],["short","定值电阻完全短路"],["rule","反比关系"]]);
  const data=table(["小组","U / V","I / A"]);
  data.set([0,1,2,3].flatMap(i=>[["甲",...raw.a[i]],["乙",...raw.b[i]]]));
  const x=numberInput("电压坐标 / V",0,2.5),y=numberInput("电流坐标 / A",0,.5);
  const chart=figure("学生手描的电流、电压坐标轴",740,285);
  const R=numberInput("本组电阻 / Ω",0,30);
  let points=[],axes;
  p.controls.append(group.wrap);
  p.box.append(data.wrap,chart.wrap);
  addResult(p,x,y,R,reason);
  chart.canvas.dataset.interactive="";
  chart.canvas.addEventListener("click",event=>{
    const [u,i]=axes.at(...chart.point(event));
    mark(Math.round(u*2)/2,Math.round(i*20)/20);
  });
  p.tools.append(action("加入 I–U 坐标点",()=>mark(x.input.valueAsNumber,y.input.valueAsNumber)));
  feedback(p,"核对图像与电阻",()=>{
    if(points.length!==4)return "请先标出所选小组的四个读数点。";
    if(!closeTo(R,group.input.value==="a"?5:10)||reason.input.value!=="zero")return "用任意已核对的 U/I 求电阻，检查与其他点是否一致。";
    return "核对正确。原来的 I–U 点与原点共线；固定偏移时先排查系统误差。";
  });
  p.finish();reset();
  function mark(u,i){
    if(!raw[group.input.value].some(point=>Math.abs(point[0]-u)<.001&&Math.abs(point[1]-i)<.001)){
      p.status.textContent="该点不在选定小组的表中。再看单位及横纵轴。";return;
    }
    if(!points.some(point=>point[0]===u))points.push([u,i]);
    points.sort((a,b)=>a[0]-b[0]);draw();
    p.status.textContent="已描 "+points.length+" / 4 个点。";
  }
  function draw(){
    axes=plot(chart,{xmax:2.5,ymax:.5,xstep:.5,ystep:.1,xLabel:"U / V",yLabel:"I / A"},[{points,color:C.gold,connect:points.length===4}]);
  }
  function reset(){points=[];draw();x.input.value="";y.input.value="";R.input.value="";reason.input.value="";p.status.textContent="";}
}

export function singleMeter(parent) {
  const p=station(parent,"只用一只电表测未知电阻","电源固定 3.0 V。只用 V 表时，先后测串联中两个电阻两端的电压；只用 A 表时，比较已知支路电流和干路电流。");
  const kind=select("可用电表",[["v","只有电压表"],["a","只有电流表"]],"v",reset);
  const state=select("测量位置或开关",[],"",draw);
  const scene=figure("单表测电阻电路示意",740,244);
  const meter=figure("单只电表实际示数",345,175);
  const readings=table(["记录位置","示数"]);
  const log=recordRows(readings);
  const value=numberInput("本次电表示数 / V 或 A",0,5);
  const R=numberInput("未知电阻 / Ω",0,100);
  p.controls.append(kind.wrap,state.wrap);
  p.box.append(scene.wrap,meter.wrap,readings.wrap);addResult(p,value,R);
  p.tools.append(action("记录这次电表读数",()=>{
    if(!closeTo(value,current(),.025)){p.status.textContent="请按实际所选量程读指针。";return;}
    const label=state.input.selectedOptions[0].text;
    log.add(state.input.value,[label,current().toFixed(2)+(kind.input.value==="v"?" V":" A")]);
    p.status.textContent="已记录。换另一种测量位置或开关状态。";
  }));
  feedback(p,"核对未知电阻",()=>{
    if(log.size<2)return "请先完成两个状态的有效测量。";
    if(kind.input.value==="v"){
      return closeTo(R,20,.15)?"正确。串联同电流，Rₓ＝10 Ω × 2.0/1.0＝20 Ω。":"串联电流相同，未知电阻与参照电阻的比等于两端电压之比。";
    }
    return closeTo(R,15,.15)?"正确。未知支路 I＝0.50−0.30＝0.20 A，Rₓ＝3.0/0.20＝15 Ω。":"并联各支路电压相同。先用干路电流减已知支路电流。";
  });
  p.finish();reset();
  function current(){
    return kind.input.value==="v"?(state.input.value==="one"?1:2):(state.input.value==="one"?.30:.50);
  }
  function reset(){
    const volt=kind.input.value==="v";
    state.input.replaceChildren(new Option(volt?"跨 10 Ω 电阻":"只闭合已知支路","one"),
      new Option(volt?"跨未知电阻":"两支路都闭合","two"));
    log.clear();R.input.value="";p.status.textContent="";draw();
  }
  function draw(){
    scene.clear();
    const c=scene.picture,volt=kind.input.value==="v",first=state.input.value==="one";
    const component=(x,y,label)=>{
      c.fillStyle="#28465c";c.fillRect(x-44,y-15,88,30);text(c,label,x,y+5);
    };
    line(c,100,55,630,55,C.white,2);
    component(365,55,"3.0 V");
    line(c,100,55,100,183,C.white,2);line(c,630,55,630,183,C.white,2);
    line(c,100,183,630,183,C.white,2);
    if(volt){
      component(245,183,"10 Ω");component(490,183,"Rₓ");
      const center=first?245:490;
      line(c,center-58,183,center-58,125,C.gold,2);line(c,center+58,183,center+58,125,C.gold,2);
      line(c,center-58,125,center+58,125,C.gold,2);dot(c,center,125,17,C.ink);text(c,"V",center,131,C.gold);
    }else{
      line(c,100,119,630,119,C.white,2);component(345,119,"10 Ω");
      component(345,183,"Rₓ");
      if(first){line(c,448,183,494,183,C.ink,5);line(c,448,183,489,164,C.gold,2);}
      dot(c,630,88,16,C.ink);text(c,"A",630,94,C.gold);
    }
    drawMeter(meter,volt?"V":"A",current(),volt?3:.6);
    value.input.value="";
  }
}

export function resistorRecords(parent) {
  const p=station(parent,"把电流与电压配对","同一个定值电阻测了四次，正常时 R 基本相同。两列分别记在不同草稿上，只能按测次编号配对。");
  const data=table(["电压稿编号","U / V","电流稿编号","I / A"]);
  data.set([[1,1,3,.42],[2,2,1,.10],[3,3,4,.40],[4,4,2,.20]]);
  const bad=answerChoice("哪个测次应先复测",["1","2","3","4"]);
  const average=numberInput("有效组的电阻平均值 / Ω",0,200);
  p.box.append(data.wrap);
  addResult(p,bad,average);
  feedback(p,"核对配对与平均",()=>bad.input.value==="3"&&closeTo(average,10)
    ?"正确。按编号配对后第 3 次约 7.14 Ω，其他三次都是 10 Ω。先复测异常，再用有效记录取平均。":"先找同一个测次编号。分别算 U/I；异常组需要补测。");
  p.finish();
}
