import {node as h,button} from "../forward-32-41-runtime/player.js";

const rendered=new WeakMap();
const formField=part=>typeof part!=="string";
const normalize=word=>word.trim().toLowerCase();
const fits=(field,entry)=>[field.value,...field.also].includes(normalize(entry??""));

export default {
  action:"冲印合照",
  initial:task=>({count:1,answers:task.caption.filter(formField).map(()=>"")}),
  ready:(_task,draft)=>draft.answers.every(text=>text.trim().length>0),
  incomplete:"英文图注还有空格。填完后再冲印合照。",
  correct:(task,draft)=>draft.count===task.n&&task.caption.filter(formField).every((part,i)=>fits(part,draft.answers[i])),
  feedback(task,draft) {
    if(draft.count!==task.n)return "镜头里是 "+draft.count+" 个主角。回到拍摄单，看看要 two 还是 three。";
    const part=task.caption.filter(formField).find((field,i)=>!fits(field,draft.answers[i]));
    return "检查「"+part.label+"」。"+part.hint;
  },
  draw(task,draft,ctx) {
    const previous=rendered.get(draft);
    rendered.set(draft,draft.count);
    const added=previous!==undefined&&previous<draft.count&&!ctx.locked;
    const photos=Array.from({length:draft.count},(_,i)=>
      h("div",{class:"model-card","data-new":added&&i===draft.count-1?"true":"false","aria-hidden":"true"},
        h("span",{class:"model-icon"},task.toy.mark),
        task.prop?h("span",{class:"prop-icon"},task.prop.mark):null
      )
    );
    const countControls=h("div",{class:"photo-controls"},
      button("请进一个",()=>ctx.change(d=>{d.count++;}),{id:"add-subject",class:"primary",disabled:draft.count>=4,"data-focus":"add-subject"}),
      button("请出一个",()=>ctx.change(d=>{d.count--;}),{id:"remove-subject",disabled:draft.count<=1,"data-focus":"remove-subject"})
    );
    const board=h("section",{class:"photo-frame","aria-label":"合照预览"},
      h("div",{class:"photo-info"},
        h("span",{},task.far?"后排底片":"前排底片"),
        h("strong",{"aria-live":"polite"},"镜头里 "+draft.count+" 个主角")
      ),
      h("div",{class:"model-row","data-row":task.far?"far":"near","data-count":draft.count},photos),
      countControls
    );
    let index=0;
    const fields=task.caption.map(part=>{
      if(!formField(part))return h("span",{class:part==="."?"caption-dot":"caption-fixed",lang:"en"},part);
      const slot=index++;
      return h("label",{class:"caption-slot"},
        h("span",{class:"slot-label"},part.label),
        h("input",{
          type:"text",lang:"en","data-entry":slot,value:draft.answers[slot],
          inputmode:"text",autocomplete:"off",autocapitalize:"off",spellcheck:"false",maxlength:"18",
          "data-focus":"entry-"+slot,
          oninput:event=>ctx.change(d=>{d.answers[slot]=event.target.value;},false)
        })
      );
    });
    const edit=h("section",{class:"caption-board","aria-label":"填写合照图注"},
      h("h2",{},"合照图注"),h("div",{class:"caption-line"},fields)
    );
    return h("div",{class:"photo-booth"},board,edit,
      ctx.locked?h("p",{class:"printed"},"合照已冲印"):null);
  }
};
