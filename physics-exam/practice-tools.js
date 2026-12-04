import {node,action,select,numberField} from "./ui.js";

export function answerChoice(label,values,change=()=>{}) {
  return select(label,[["","请选择"],...values],"",change);
}

export function closeTo(input,target,tolerance=.015) {
  const number=input.input.valueAsNumber;
  return Number.isFinite(number)&&Math.abs(number-target)<=tolerance;
}

export function numberInput(label,min=0,max=1000,step="any") {
  return numberField(label,min,max,step,"");
}

export function feedback(panel,label,check) {
  const button=action(label,()=>{
    panel.status.textContent=check();
  },"primary");
  panel.tools.append(button);
  return button;
}

export function addResult(panel,...fields) {
  const group=node("div","controls");
  group.append(...fields.map(field=>field.wrap));
  panel.box.append(group);
  return group;
}

export function recordRows(grid) {
  const rows=[];
  return {
    add(key,values) {
      const at=rows.findIndex(row=>row.key===key);
      const row={key,values};
      if(at<0)rows.push(row);
      else rows[at]=row;
      grid.set(rows.map(row=>row.values));
    },
    clear() {rows.length=0;grid.set([]);},
    get size(){return rows.length;},
  };
}
