import {node as h,button,english as en} from "../forward-32-41-runtime/player.js";
import {simulate,resultLabels} from "./game.js";

const previousRun=new WeakMap();
const limit=6;
function position(task,draft){
  if(draft.trial==="jam")return 32;
  if(draft.trial==="short")return 50+28*draft.power/task.need;
  if(draft.trial==="delivered")return 84;
  return 11;
}
function unitControls({caption,value,kind,ctx}) {
  const step=amount=>ctx.change(d=>{
    d[kind]=Math.max(0,Math.min(limit,d[kind]+amount));
    d.trial=null;
  });
  function adjust(mark,amount,disabled){
    const action=amount>0?"增加":"减少";
    return button(mark,()=>step(amount),{
      class:"step-knob",disabled,
      "data-focus":`step-${kind}-${amount}`,
      "data-step":`${kind}-${amount}`,
      "aria-label":action+caption
    });
  }
  return h("section",{class:"setting","aria-label":caption},
    h("p",{class:"setting-label"},caption),
    h("div",{class:"stepper"},adjust("−",-1,value===0),
      h("strong",{"data-value":kind,"aria-live":"polite"},String(value)),
      adjust("+",1,value===limit))
  );
}
function meter(label,value) {
  return h("div",{class:"yard-meter"},h("span",{},label),h("strong",{},value+" 格"));
}
function drawStage(task,draft,animated){
  return h("div",{class:"rail-stage","aria-label":"雪港轨道试跑图","data-result":draft.trial??"parked"},
    h("span",{class:"snow-dots","aria-hidden":"true"}),
    h("div",{class:"track","aria-hidden":"true"}),
    h("span",{class:"start-marker"},"起点"),
    h("i",{class:"loading-mark","style":`--level:${46+task.shelf*8}px`,"aria-hidden":"true"}),
    h("div",{class:"arch","style":`--opening:${task.gate*8+18}px`,"aria-hidden":"true"}),
    h("span",{class:"arch-marker"},"拱门"),
    h("div",{class:"dock","aria-hidden":"true"}),
    h("span",{class:"dock-marker"},"码头"),
    h("div",{class:"toy-cart","data-moving":animated?"true":"false","data-cart-x":Math.round(position(task,draft)),
      "style":`--cart-x:${position(task,draft)}%`,"aria-hidden":"true"},
      h("div",{class:"crate-stack"},Array.from({length:draft.height},()=>h("i",{class:"crate"}))),
      h("div",{class:"cart-base"}),h("i",{class:"wheel left-wheel"}),h("i",{class:"wheel right-wheel"})
    )
  );
}

export default {
  action:"核对工单",
  initial:()=>({height:1,power:1,trial:null,runs:0}),
  ready:(_task,draft)=>draft.trial!==null,
  incomplete:"先按当前设置试跑一次，再核对工单。",
  correct:(task,draft)=>task.rules.every(rule=>rule.test(draft))&&draft.trial===task.intended,
  feedback(task,draft){
    const index=task.rules.findIndex(rule=>!rule.test(draft));
    return index>=0?`再读第 ${index+1} 条：${task.rules[index].hint}`:"试跑结果和工单要求不一样，再检查一次发车条件。";
  },
  draw(task,draft,ctx) {
    const animated=Boolean(draft.trial)&&previousRun.has(draft)&&previousRun.get(draft)!==draft.runs&&!ctx.locked;
    previousRun.set(draft,draft.runs);
    const stage=drawStage(task,draft,animated);
    const settings=h("div",{class:"settings"},
      unitControls({caption:"货箱高度",value:draft.height,kind:"height",ctx}),
      unitControls({caption:"电量",value:draft.power,kind:"power",ctx})
    );
    const trial=button("试跑",()=>ctx.change(d=>{
      d.runs++;
      d.trial=simulate(task,d);
    }),{class:"primary trial-button","data-trial":"","data-focus":"trial"});
    return h("div",{class:"yard-desk"},
      h("div",{class:"yard-head"},h("strong",{},task.map.name),en(task.map.title)),
      h("div",{class:"yard-meters"},
        meter("拱门净空",task.gate),meter("装货标线",task.shelf),meter("到站所需电量",task.need)
      ),
      stage,settings,
      h("div",{class:"trial-actions"},trial,
        h("p",{class:"trial-note",role:"status","aria-live":"polite"},draft.trial?resultLabels[draft.trial]:"调整好后试跑。")
      )
    );
  }
};
