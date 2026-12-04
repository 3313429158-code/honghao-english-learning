import {node as h,button,english as en} from "../forward-32-41-runtime/player.js";

const filmMime="application/x-only-film";
const frameName=i=>i===0?"A":"B";

export default {
  action:"提交字幕",
  initial:task=>({placements:task.clips.map(()=>null)}),
  ready:(_task,draft)=>draft.placements.every(Boolean),
  incomplete:"每条字幕都要贴一张 ONLY 字片，再提交放映。",
  correct:(task,draft)=>task.clips.every((clip,i)=>clip.focus===draft.placements[i]),
  feedback(task,draft){
    const i=task.clips.findIndex((clip,j)=>clip.focus!==draft.placements[j]);
    return (task.clips.length>1?frameName(i)+" 帧需要重剪。":"这条字幕需要重剪。")+task.clips[i].hint;
  },
  draw(task,draft,ctx) {
    function set(i,role){
      ctx.change(data=>{data.placements[i]=role;});
    }
    const reels=task.clips.map((clip,i)=>{
      const current=draft.placements[i];
      const preview=clip.sentence(current);
      const parts=clip.chunks.map(([role,phrase])=>{
        if(!clip.choices.includes(role))return h("span",{class:"film-fixed",lang:"en"},phrase);
        const picked=current===role;
        return button([
          h("span",{class:"film-clip",lang:"en","aria-hidden":"true"},picked?"ONLY":"+"),
          en(phrase)
        ],()=>set(i,role),{
          class:"film-slot","aria-pressed":picked?"true":"false",
          "aria-label":phrase+(picked?"，已贴 ONLY":"，贴 ONLY"),
          "data-focus":`slot-${i}-${role}`,"data-role":role,
          ondragover(event) {
            if(!ctx.locked&&event.dataTransfer.types.includes(filmMime))event.preventDefault();
          },
          ondrop(event){
            if(ctx.locked||event.dataTransfer.getData(filmMime)!==String(i))return;
            event.preventDefault();
            set(i,role);
          }
        });
      });
      const token=h("span",{
        class:"only-token",lang:"en",draggable:ctx.locked?"false":"true",
        title:"把 ONLY 拖到词组上，也可直接点词组",
        "data-token":i,
        ondragstart(event){
          if(ctx.locked)return;
          event.dataTransfer.setData(filmMime,String(i));
          event.dataTransfer.effectAllowed="move";
        }
      },"ONLY");
      const clear=button("取下字片",()=>set(i,null),{class:"clear-clip",disabled:!current,"data-focus":`clear-${i}`});
      return h("section",{class:"reel","aria-label":`字幕 ${frameName(i)}`},
        h("div",{class:"reel-top"},h("strong",{},task.clips.length>1?frameName(i)+" 帧":"字幕胶片"),token,clear),
        h("div",{class:"filmstrip",role:"group","aria-label":"选择 ONLY 的贴片位置"},parts),
        h("p",{class:"projection",lang:"en","aria-live":"polite"},preview)
      );
    });
    return h("div",{class:"projection-desk"},reels,
      ctx.locked?h("p",{class:"on-air","aria-hidden":"true"},"字幕已放映"):null);
  }
};
