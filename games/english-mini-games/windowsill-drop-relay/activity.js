import {node as h,button,english as en} from "../forward-32-41-runtime/player.js";

const capacity=6;
const rendered=new WeakMap();

function levels(task,draft) {
  const values=[...task.initial];
  draft.pours.forEach(i=>values[i]++);
  return values;
}

function meetsLine(task,level,left,{key}) {
  const [a,b,c]=task.layout;
  switch (key) {
    case 3: return left===task.reserve;
    case 4: return level[a]===level[b]&&(task.end[a]!==task.end[c]||level[b]===level[c]);
    case 5: return level[b]-level[c]===task.end[b]-task.end[c];
    case 6: return level[a]-level[b]===task.end[a]-task.end[b];
    default: {
      const i=task.layout[key];
      return level[i]===task.end[i];
    }
  }
}

const cupMarks = (classes,value,total) => h("div",{class:classes,"aria-hidden":"true"},
  Array.from({length:total},(_,i)=>h("i",{"data-filled":i<value?"true":"false"})));
const potDrawing = (plant,i) => h("span",{class:"plant","data-shape":i,"data-plant":plant.en,"aria-hidden":"true"},
  h("i",{class:"plant-stem"}),h("i",{class:"plant-leaf leaf-one"}),
  h("i",{class:"plant-leaf leaf-two"}),h("i",{class:"plant-leaf leaf-three"}),h("i",{class:"plant-base"}));
const potName = (plant) => plant.en.charAt(0).toUpperCase()+plant.en.slice(1)+" pot";

export default {
  action:"核对浇水单",
  initial:()=>({selected:null,pours:[]}),
  ready:(_task,draft)=>draft.pours.length>0,
  incomplete:"先点一盆苗，再按「倒一杯」。分完后核对浇水单。",
  correct(task,draft) {
    const level=levels(task,draft);
    return task.end.every((n,i)=>n===level[i])&&task.jug-draft.pours.length===task.reserve;
  },
  feedback(task,draft) {
    const level=levels(task,draft);
    const left=task.jug-draft.pours.length;
    const index=task.lines.findIndex(line=>!meetsLine(task,level,left,line));
    if(index<0) return "部分水量还需要调整。看清哪一盆是参照，再核对各盆与壶里的杯数。";
    return "先看第 "+(index+1)+" 条英文。"+task.lines[index].hint;
  },
  draw(task,draft,ctx) {
    const level=levels(task,draft);
    const chosen=draft.selected;
    const lastCount=rendered.get(draft);
    const n=draft.pours.length;
    rendered.set(draft,n);
    const left=task.jug-n;
    const canPour=chosen!==null&&left>0&&level[chosen]<capacity;
    const splash=lastCount!==undefined&&lastCount<n&&!ctx.locked?draft.pours.at(-1):-1;
    const state=chosen===null?"先点选一盆苗":left===0?"水壶已空，可以撤回调整":
      level[chosen]===capacity?task.pots[chosen].cn+"已到六杯":("水壶对准了"+task.pots[chosen].cn);
    const pots=h("div",{class:"pot-row",role:"group","aria-label":"选浇水的花盆"},task.pots.map((pot,i)=>
      button([
        h("span",{class:"pot-icon"},potDrawing(pot,i),splash===i?h("span",{class:"falling-drop","aria-hidden":"true"}):null),
        h("strong",{},pot.cn),en(potName(pot)),
        cupMarks("cup-marks soil-level",level[i],capacity),
        h("span",{class:"soil-readout"},level[i]+" 杯"),
        h("small",{},"原有 "+task.initial[i]+" 杯")
      ],()=>ctx.change(d=>{d.selected=i;}),{
        class:"pot","data-focus":"pot-"+i,"data-level":level[i],
        "aria-pressed":chosen===i?"true":"false",
        "aria-label":pot.cn+"盆，现有 "+level[i]+" 杯，原有 "+task.initial[i]+" 杯"
      })
    ));
    const jug=h("div",{class:"jug"},h("div",{class:"jug-caption"},
      h("span",{},"共 "+task.jug+" 杯"),h("strong",{"aria-live":"polite"},"壶里剩 "+left+" 杯")
    ),cupMarks("cup-marks jug-level",left,task.jug));
    const controls=h("div",{class:"pour-controls"},
      button("倒一杯",()=>ctx.change(d=>{d.pours.push(chosen);}),{class:"primary",id:"pour","data-focus":"pour",disabled:!canPour}),
      button("撤回上一杯",()=>ctx.change(d=>{d.selected=d.pours.pop();}),{id:"undo","data-focus":"undo",disabled:n===0})
    );
    return h("div",{class:"watering-board"},
      jug,pots,controls,h("p",{class:"pour-state","aria-live":"polite"},ctx.locked?"三盆苗浇好了":state)
    );
  }
};
