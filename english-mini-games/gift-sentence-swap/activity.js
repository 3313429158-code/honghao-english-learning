import {node as h,button,english as en} from "../forward-32-41-runtime/player.js";
import {buildSentence} from "./game.js";

const seen=new WeakMap();
const other=first=>first==="person"?"thing":"person";
function orderCard(task,kind) {
  return h("div",{class:"phrase-card","data-kind":kind},
    h("span",{class:"phrase-pin","aria-hidden":"true"}),
    en(kind==="thing"?task.thing:task.person)
  );
}

export default {
  action:"验收改写",
  initial:task=>({first:task.initialFirst,bridge:task.initialBridge}),
  ready:()=>true,
  correct:(task,draft)=>draft.first===task.targetFirst&&draft.bridge===task.targetBridge,
  feedback(task,draft) {
    if(draft.first!==task.targetFirst){
      return task.targetFirst==="thing"
        ? "读改写任务的第一步：先移动物品卡，让物品紧跟动词。"
        : "读改写任务的第一步：先移动人名卡，让收件人紧跟动词。";
    }
    if(task.targetBridge==="none")return "卡片顺序对了。收件人紧跟动词时，后面的物品可以直接接上，中间选「留空」。";
    return "卡片顺序对了。"+task.linkHint;
  },
  draw(task,draft,ctx) {
    const motion=seen.has(draft)&&seen.get(draft)!==draft.first&&!ctx.locked;
    seen.set(draft,draft.first);
    const track=h("div",{class:"swap-track","data-moving":motion?"true":"false","aria-label":"当前卡片顺序"},
      orderCard(task,draft.first),
      h("span",{class:"link-slot",lang:"en","data-link-slot":""},draft.bridge==="none"?"—":draft.bridge),
      orderCard(task,other(draft.first))
    );
    const turn=button("交换两张卡",()=>ctx.change(d=>{d.first=other(d.first);}),{
      class:"primary swap-button","data-swap":"","data-focus":"swap"
    });
    const bridge=h("fieldset",{class:"connector"},
      h("legend",{},"中间的连接词"),
      h("div",{class:"bridge-choices"},
        ...[["none","留空"],["to","to"],["for","for"]].map(([key,value])=>button(key==="none"?value:en(value),
          ()=>ctx.change(d=>{d.bridge=key;}),{
            class:"bridge-choice","aria-pressed":draft.bridge===key?"true":"false",
            "data-bridge":key,"data-focus":"bridge-"+key
          }))
      )
    );
    return h("div",{class:"swap-desk"},
      h("div",{class:"swap-machine"},h("div",{class:"machine-start"},en(task.head)),track,
        h("div",{class:"swap-handles"},turn)
      ),
      bridge,
      h("div",{class:"receipt"},h("span",{},"改写预览"),h("p",{lang:"en","aria-live":"polite","data-preview":""},buildSentence(task,draft.first,draft.bridge))),
      ctx.locked?h("p",{class:"receipt-stamp"},"礼物单已通过验收"):null
    );
  }
};
