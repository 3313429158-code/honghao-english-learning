import {experiments} from "./manifest.js?v=3";
import {node,action,save,recall} from "./ui.js";
import {questions,measurements} from "./questions.js?v=3";
import {electric,house} from "./electric.js?v=4";
import {pressure,thermal,lever,density,force} from "./mechanics.js?v=4";
import {optics,sound,pinhole,flow,reading,magnetic} from "./stories.js?v=6";
import {timing,resistanceMotion,equilibrium,frictionCases,rampEfficiency,streamSlope} from "./motion-labs.js?v=4";
import {balanceWorkflow,densityAlternatives,differentialPressure,buoyantPairs,overflow,hydrometer,heatCompare,boilingReview} from "./matter-labs.js";
import {contactFault,rheostatChoice,resistanceRange,circuitPlot,singleMeter,resistorRecords} from "./circuit-labs.js";
import {variableModels} from "./variable-models.js?v=4";
import {compareVariables} from "./variables.js?v=4";
import {fitExperiment,fullscreenControl} from "./projection.js?v=9";

const units = {
  electric:["电学接线与排故","自己连导线、选量程、判滑片方向，再用两表读数找故障。",61,electric],
  pressure:["液体压强与传感器","调液面、密度和探头位置，比较同深重合的曲线。",26,pressure],
  thermal:["沸腾、熔化与蓄冷","读温度计、手描温度曲线，再比较热交换数据。",8,thermal],
  lever:["杠杆调平与力臂","先空载调平，再挂钩码或用斜拉的测力计找平衡。",37,lever],
  density:["天平、排水与误差","实际读数，分段排水并判断带水、砝码磨损的后果。",19,density],
  optics:["成像、反射与作图","独立调光具座、标记镜后像点，或在图上画反射光。",14,optics],
  force:["运动、控制变量与浮力","比较运动记录、发现不公平的对照，再用数据写结论。",24,force],
  machines:["斜面机械效率","换坡度和表面，读拉力，分别计算有用功和总功。",41,rampEfficiency],
  house:["家庭电路图","在模拟图上处理三孔插座、地线和串联开关。",72,house],
  reading:["仪表读数","练非零起点、负温、机械电能表和分段时间。",1,reading],
  magnetic:["磁场方向与感应","用磁针判方向，比较切割和沿磁感线运动。",81,magnetic],
  sound:["声音的特性与波形","调频率、振幅和波形，听声音并数波形的变化。",92,sound],
  pinhole:["光的直线传播与小孔成像","改变物距、屏距和孔径，看不同位置的光线如何落到屏上。",93,pinhole],
  flow:["流体压强与流速","用透明管比较宽、窄段的流速和测压管水柱。",94,flow],
};
const primary = {22:resistanceMotion,23:equilibrium,29:overflow,31:hydrometer,42:heatCompare};
const extra = {
  3:[timing],8:[boilingReview],16:[balanceWorkflow],18:[balanceWorkflow],19:[densityAlternatives],24:[frictionCases],
  26:[differentialPressure],28:[buoyantPairs],29:[force],42:[thermal],60:[rheostatChoice,contactFault],
  61:[circuitPlot,contactFault],62:[resistanceRange],63:[singleMeter,resistorRecords],
  64:[rheostatChoice],68:[rheostatChoice],94:[streamSlope],
};
const priority = [3,8,16,18,19,22,23,24,26,28,29,31,41,42,60,61,62,63,64,68,94];
const expandedPractice = new Set([8,14,51,54,55,57,58,94]);
const root=document.querySelector("#root");
const params=new URLSearchParams(location.search);
const byPath=new Map(Object.entries(experiments).filter(([,e])=>e[1]).map(([n,e])=>[e[1],Number(n)]));
const formatId=id=>String(id).padStart(2,"0");
const url=(id,mode)=>"?id="+id+"&mode="+mode;
function link(label,href,style="btn"){const a=node("a",style,label);a.href=href;return a;}
function title(eyebrow,heading,description){
  const h=node("header","lead");
  h.append(node("p","overline",eyebrow),node("h1","",heading));
  if(description)h.append(node("p","description",description));
  root.append(h);
  return h;
}
function overview(){
  document.title="深圳中考物理实验 · 专项训练";
  title("2022—2026 深圳题型对照","中考实验专项","按考点选实验。先独立操作，提交后再看证据和结论。");
  const next=node("details","panel"),quick=node("div","open-list");
  next.append(node("summary","","模拟卷重点练习（"+priority.length+" 项）"),quick);
  priority.forEach(id=>quick.append(link(formatId(id)+"　"+(id===41?"斜面机械效率（变式）":experiments[id][0]),url(id,"practice"),"")));
  root.append(next);
  const variables=node("details","panel"),variableLinks=node("div","open-list");
  variables.id="variable-experiments";
  variables.open=params.get("view")==="variables";
  const variableIds=[...Object.keys(variableModels).map(Number),...expandedPractice].sort((a,b)=>a-b);
  variables.append(node("summary","","调变量（"+variableIds.length+" 项）"),variableLinks);
  variableIds.forEach(id=>variableLinks.append(link(formatId(id)+"　"+experiments[id][0],url(id,variableModels[id]?"variables":"practice"),"")));
  root.append(variables);
  const grid=node("div","unit-grid");
  for(const [key,[name,description,id]] of Object.entries(units)){
    const card=node("article","unit-card");
    const ids=Object.keys(experiments).filter(n=>experiments[n][3]===key);
    const done=ids.filter(n=>recall("result/"+n,null)?.score>0).length;
    card.append(node("h2","",name),node("p","",description),
      node("p","caption",done ? "已练 "+done+" / "+ids.length+" 项" : "关联 "+ids.length+" 项实验"),
      link("开始练习",url(id,"practice")));
    grid.append(card);
  }
  root.append(grid);
}
function referencePrompt(id,parent,offered){
  const p=node("section","panel");
  const note=node("textarea","summary-note");note.rows=3;note.placeholder="我保持……不变，改变……。记录显示……，所以……。";
  note.setAttribute("aria-label","我的实验总结");
  note.value=recall("note/"+id,"");
  note.addEventListener("input",()=>save("note/"+id,note.value));
  const list=node("ul"),status=node("p","notice");
  const rubric=offered||["说清保持不变的量与改变的量。","引用实际观察或至少两组可比较的记录。","写出规律，标明它成立的条件。"];
  rubric.forEach(value=>list.append(node("li","",value)));
  list.hidden=true;
  status.setAttribute("role","status");
  const show=action("写好后对照",()=>{
    if(!note.value.trim()){
      status.textContent="先写下你的条件、证据和结论。";
      note.focus();return;
    }
    status.textContent="请用下面三条检查自己的答案。";
    list.hidden=false;
    show.setAttribute("aria-expanded","true");
  });
  show.setAttribute("aria-expanded","false");
  p.append(node("h2","","我的实验总结"),note,show,status,list);parent.append(p);
}
function taskBank(id,key,parent){
  const task=measurements[id]||questions[key];
  if(!task)return;
  const p=node("section","panel");
  p.id="exam-answers";
  const form=node("form","quiz-list");
  const result=node("p","notice");result.setAttribute("role","status");
  const widgets=[];
  p.append(node("h2","","独立作答"),node("p","description",task.context),form);
  task.items.forEach((item,i)=>{
    const field=node("fieldset","quiz-item");
    field.append(node("legend","",item.kind+" · "+(i+1)),node("p","",item.prompt));
    if(item.table)field.append(item.table());
    const group="question-"+i;
    if(item.choices){
      item.choices.forEach((choice,j)=>{
        const label=node("label","choice"),input=node("input");
        Object.assign(input,{type:"radio",name:group,value:j,required:true});
        label.append(input,node("span","",choice));field.append(label);
      });
    }else{
      const label=node("label","field",item.unit?"答案 / "+item.unit:"填写数值");
      const input=node("input");
      Object.assign(input,{type:"number",inputMode:"decimal",step:"any",name:group,required:true});
      label.append(input);field.append(label);
    }
    const feedback=node("p","feedback");feedback.hidden=true;
    field.append(feedback);form.append(field);widgets.push({field,feedback});
  });
  const tools=node("div","actions"),submit=node("button","btn primary","提交并看反馈");
  submit.type="submit";
  const redo=action("错题重练",()=>{
    widgets.forEach(({field,feedback})=>{
      const correct=field.dataset.grade==="correct";
      field.hidden=correct;
      if(!correct){
        delete field.dataset.grade;feedback.hidden=true;
        field.querySelectorAll("input").forEach(input=>{if(input.type==="radio")input.checked=false;else input.value="";});
      }
    });
    result.textContent="保留了已答对题目，请重新回答显示出来的错题。";
    redo.hidden=true;
  });
  redo.hidden=true;
  const reset=action("全部重做",()=>{
    form.reset();
    for(const {field,feedback} of widgets){delete field.dataset.grade;field.hidden=false;feedback.hidden=true;}
    result.textContent="";redo.hidden=true;
  });
  tools.append(submit,redo,reset);form.append(tools,result);
  form.addEventListener("submit",event=>{
    event.preventDefault();
    const data=new FormData(form);
    let score=0;
    const missed=[];
    task.items.forEach((item,i)=>{
      const {field,feedback}=widgets[i];
      const answer=data.get("question-"+i);
      const correct=answer!==null&&answer!==""&&(item.choices ? Number(answer)===item.answer : Math.abs(Number(answer)-item.answer)<=(item.tolerance??.001));
      field.hidden=false;
      field.dataset.grade=correct?"correct":"wrong";
      feedback.hidden=false;
      feedback.className="feedback "+(correct?"ok":"miss");
      feedback.textContent=(correct?"答对了。":"再检查。")+item.why;
      if(correct)score++;
      else missed.push(i+1);
    });
    result.textContent=score+" / "+task.items.length+" 题正确。"+(missed.length?"待重练第 "+missed.join("、")+" 题。":"已完成这一组。");
    redo.hidden=!missed.length;
    save("result/"+id,{score,total:task.items.length,missed});
  });
  parent.append(p);
  referencePrompt(id,parent,task.rubric);
}
function guided(id, file){
  const frame=node("iframe","projection-frame");
  frame.title=experiments[id][0]+" · 课本实验";
  frame.setAttribute("scrolling","no");
  const demoRevision={49:"lab49-textbook",51:"lab51-slider"}[id];
  frame.src="../"+file+(demoRevision?"?v="+demoRevision:"");
  frame.addEventListener("load",()=>{
    const doc=frame.contentDocument;
    if(!doc)return;
    const header=doc.querySelector("main small");
    if(header){
      if(/实验\s*\d+/.test(header.textContent))header.textContent=header.textContent.replace(/实验\s*\d+/,"实验 "+formatId(id));
      else header.textContent="实验 "+formatId(id)+"　·　"+header.textContent.trim();
    }
    for(const a of doc.querySelectorAll("a[href]")){
      const name=new URL(a.href).pathname.split("/").at(-1);
      const next=byPath.get(name);
      if(!next)continue;
      const label=a.textContent;
      a.textContent=label.replace(/(实验\s*)\d+/,(_,prefix)=>prefix+formatId(next)).replace(/^\d+(?=\s)/,formatId(next));
      a.href=new URL(url(next,"demo"),location.href).href;
      a.target="_top";
    }
    fitExperiment(frame,doc,id);
  });
  root.append(frame);
}
async function lesson(id,mode){
  const [name,file,section,key]=experiments[id];
  const unit=units[key];
  const model=variableModels[id];
  const comparing=mode==="variables"&&model;
  const practice=!comparing&&(mode==="practice"||!file);
  document.title=name+" · 物理实验室";
  if(id===14&&(practice||mode==="classroom")){
    const stylesheet=node("link");
    stylesheet.rel="stylesheet";stylesheet.href="lens.css?v=7";document.head.append(stylesheet);
    const {renderLensLesson}=await import("./lens-lesson.js?v=7");
    renderLensLesson(root,practice);
    if(practice)taskBank(id,key,root);
    return;
  }
  const projecting=file&&!practice&&!comparing;
  const heading=title("实验 "+formatId(id)+" · 课本 "+section,name,practice&&unit?unit[1]:"");
  if(file&&(unit||model||projecting)){
    const nav=node("nav","tabs");
    nav.setAttribute("aria-label","实验方式");
    const demo=link("课本演示",url(id,"demo"));
    if(unit||model)nav.append(demo);
    if(!practice&&!comparing)demo.setAttribute("aria-current","page");
    if(unit){
      const exam=link(id===41?"斜面效率变式":expandedPractice.has(id)?"独立练习 · 调变量":"独立练习",url(id,"practice"));
      if(practice)exam.setAttribute("aria-current","page");
      nav.append(exam);
    }
    if(model){
      const variables=link("调变量",url(id,"variables"));
      if(comparing)variables.setAttribute("aria-current","page");
      nav.append(variables);
    }
    if(projecting){
      document.body.classList.add("projection-page");
      const controls=node("div","projection-header");
      heading.before(controls);
      nav.append(fullscreenControl());
      controls.append(heading,nav);
    }else{
      root.append(nav);
    }
  }
  if(comparing){
    compareVariables(root,id,model);
    referencePrompt(id,root);
    return;
  }
  if(practice&&unit){
    const supplements=extra[id]||[];
    if(supplements.length){
      const jumps=node("nav","tabs");
      jumps.setAttribute("aria-label","练习导航");
      jumps.append(link("跳到模拟卷变式","#mock-practice"),
        link("跳到独立作答","#exam-answers"));
      root.append(jumps);
    }
    (primary[id]||unit[3])(root,id);
    if(supplements.length){
      const group=node("div","supplemental");
      group.id="mock-practice";
      supplements.forEach(render=>render(group,id));
      root.append(group);
    }
    taskBank(id,key,root);
  }else if(file)guided(id,file);
  if(unit){
    const related=node("details","panel"),group=node("div","open-list");
    related.append(node("summary","","同专项实验"),group);
    Object.entries(experiments).filter(([n,e])=>Number(n)!==id&&e[3]===key).forEach(([n,e])=>group.append(link(formatId(n)+"　"+e[0],url(n,"practice"),"")));
    if(group.childElementCount)root.append(related);
  }
}
const id=Number(params.get("id"));
if([59,60,61,62].includes(id)&&(!params.get("mode")||params.get("mode")==="demo")){
  location.replace(new URL("../../physics-practice/#experiment-"+id,location.href));
}else if(experiments[id])lesson(id,params.get("mode"));
else overview();

