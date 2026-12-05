import {node as h,button,english as en} from "../forward-32-41-runtime/player.js";
import {testVisitor,resultLabels} from "./game.js";

function pin({label,bit,index,draft,ctx,tag}){
  const opened=Boolean(draft.pass[index]&bit);
  return button([
    h("i",{class:"hole-icon","aria-hidden":"true"}),
    h("span",{class:"hole-text"},label),
    h("small",{class:"hole-status"},opened?"已打通":"未打通")
  ],()=>ctx.change(d=>{d.pass[index]^=bit; d.scanned=null;}),{
    class:"hole","aria-pressed":opened?"true":"false",
    "aria-label":tag.zh+" "+label,
    "data-focus":`hole-${index}-${bit}`,
    "data-hole":`${index}-${bit}`
  });
}

export default {
  action:"核对入场牌",
  initial:task=>({pass:task.tags.map(()=>0),visitor:0,scanned:null}),
  ready:(_task,draft)=>draft.pass.every(value=>value!==0)&&draft.scanned!==null,
  incomplete:"每件物品至少打通一个孔，然后用一张访客卡试一下。",
  correct:(task,draft)=>task.tags.every((tag,i)=>draft.pass[i]===tag.correct),
  feedback(task,draft){
    const i=task.tags.findIndex((tag,index)=>draft.pass[index]!==tag.correct);
    return `再读第 ${i+1} 条：${task.tags[i].meaning}`;
  },
  draw(task,draft,ctx) {
    const rows=task.tags.map((tag,index)=>h("div",{class:"pass-row"},
      h("div",{class:"item-label"},h("strong",{},tag.zh),en(tag.en)),
      pin({label:"没带",bit:1,index,draft,ctx,tag}),
      pin({label:"带了",bit:2,index,draft,ctx,tag})
    ));
    const visitor=task.testCards[draft.visitor];
    const luggage=task.tags.filter((_tag,i)=>Boolean(visitor.flag&(1<<i)));
    const changeVisitor=button("换一张卡",()=>ctx.change(d=>{
      d.visitor=(d.visitor+1)%task.testCards.length;
      d.scanned=null;
    }),{class:"visitor-next","data-focus":"visitor","data-visitor":""});
    const scan=button("试刷木牌",()=>ctx.change(d=>{d.scanned=testVisitor(d.pass,visitor.flag);}),{
      class:"primary","data-focus":"scan","data-scan":"",
      disabled:draft.pass.some(value=>value===0)
    });
    const preview=h("section",{class:"reader","aria-label":"访客试刷"},
      h("div",{class:"reader-head"},h("strong",{},visitor.label),changeVisitor),
      h("p",{class:"luggage"},luggage.length?luggage.map(item=>h("span",{class:"luggage-chip",lang:"en"},item.en)):"这几样物品都没带"),
      h("div",{class:"scan-row"},scan,h("p",{class:"scan-result","aria-live":"polite","data-result":draft.scanned===null?"idle":String(draft.scanned)},
        draft.scanned===null?"查看这张卡会不会获准进入":resultLabels[draft.scanned]))
    );
    return h("div",{class:"wood-desk"},
      h("div",{class:"hall-label"},h("strong",{},task.hall.name),en(task.hall.english)),
      h("div",{class:"wood-plate","aria-label":"入场牌打孔板"},rows),
      preview,
      ctx.locked?h("p",{class:"wood-stamp"},"入场牌已验收"):null
    );
  }
};
