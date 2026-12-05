import {action,node,range,select,station,table} from "./ui.js?v=4";
import {variableScene} from "./variable-scenes.js?v=4";

const number=new Intl.NumberFormat("zh-CN",{maximumFractionDigits:5,useGrouping:false});
function display(value){
  if(typeof value==="number")return value!==0&&Math.abs(value)<.00001?value.toExponential(2):number.format(value);
  if(value?.rgb)return "RGB（"+value.rgb.join("、")+"）";
  return value;
}

export function compareVariables(parent,id,{hint,inputs,labels,measure}){
  const p=station(parent,"变量对照",hint+" 先记甲组，再只改变一个条件，记乙组。");
  const live=node("dl","variable-outputs");
  const outputs=labels.map(label=>{
    const pair=node("div"),value=node("dd");
    pair.append(node("dt","",label),value);live.append(pair);
    return value;
  });
  const contrast=table(["实验条件与结果","甲组","乙组"]);
  const snapshots=[null,null];
  const feedback=p.status;
  const controls=inputs.map(field=>field.values
    ?select(field.name,field.values,field.start,update)
    :range(field.name,field.min,field.max,field.step,field.start,update,field.unit?" "+field.unit:""));
  p.controls.append(...controls.map(control=>control.wrap));
  const visual=variableScene(id);
  if(visual)p.box.append(visual.wrap);
  p.box.append(node("h3","","当前结果"),live);
  p.tools.append(action("记为甲组",()=>record(0),"primary"),action("记为乙组",()=>record(1)),
    action("恢复初始设置",()=>{
      controls.forEach(({input,update},i)=>{
        if(update)update(inputs[i].start);
        else input.value=inputs[i].start;
      });
      update();
    }),action("清除记录",()=>{
      snapshots.fill(null);updateTable();
    }));
  p.finish();
  p.box.append(node("h3","","两组记录"),contrast.wrap,feedback);
  update();updateTable();

  function current(){
    const settings=controls.map(({input})=>Number(input.value));
    return {settings,results:measure(settings)};
  }
  function update(){
    const {settings,results}=current();
    visual?.draw(settings,results);
    results.forEach((result,i)=>{
      const out=outputs[i];
      out.textContent=display(result);
      if(result?.rgb){
        const swatch=node("span","variable-swatch");
        swatch.style.backgroundColor="rgb("+result.rgb.join(",")+")";
        swatch.setAttribute("aria-hidden","true");out.prepend(swatch);
      }
    });
  }
  function record(group){
    snapshots[group]=current();updateTable();
  }
  function updateTable(){
    contrast.set([
      ...inputs.map((field,i)=>[field.name,...snapshots.map(snapshot=>{
        if(!snapshot)return "—";
        const value=snapshot.settings[i];
        return field.values?.find(([key])=>Number(key)===value)?.[1]??[display(value),field.unit].filter(Boolean).join(" ");
      })]),
      ...labels.map((label,i)=>[label,...snapshots.map(snapshot=>snapshot?display(snapshot.results[i]):"—")]),
    ]);
    const [a,b]=snapshots;
    if(!a||!b){feedback.textContent=a?"甲组已记录。调节条件后记录乙组。":b?"乙组已记录。再设置并记录甲组。":"等你记录两组实验。";return;}
    const changed=inputs.filter((_,i)=>a.settings[i]!==b.settings[i]).map(field=>field.name);
    if(!changed.length)feedback.textContent="两组条件相同。改变一个条件后重新记录。";
    else if(changed.length===1)feedback.textContent="两组只改变了「"+changed[0]+"」。比较上表的实验结果。";
    else feedback.textContent="两组同时改变了 "+changed.length+" 项（"+changed.join("、")+"）。试着让两组只差一个条件。";
  }
}
