import {node as h,button,english as en} from "../forward-32-41-runtime/player.js";

const badgeMime="application/x-sand-badge";
const zoneDefs=[{key:1,position:"left"},{key:3,position:"both"},{key:2,position:"right"},{key:0,position:"outside"}];

export default {
  action:"核对双圈图",
  initial:task=>({selected:null,placed:task.items.map(()=>null)}),
  ready:(_task,draft)=>draft.placed.every(v=>v!==null),
  incomplete:"还有徽章没分类。每一枚都放进去后再核对。",
  correct:(task,draft)=>task.items.every(item=>draft.placed[item.id]===item.zone),
  feedback(task,draft) {
    const item=task.items.find(item=>draft.placed[item.id]!==item.zone);
    const mask=item.zone^draft.placed[item.id];
    const readers=task.pair.filter((_,i)=>Boolean(mask&(1<<i))).join(" 和 ");
    return "再找一下 "+item.label+"。回读 "+readers+" 的卡片，确认这项是喜欢还是不喜欢。";
  },
  draw(task,draft,ctx) {
    const [left,right]=task.pair;
    const zoneLabels={1:["只有 "+left,"Only "+left],3:["两人都喜欢","Both"],2:["只有 "+right,"Only "+right],0:["两人都不喜欢","Neither"]};
    const chosen=task.items.find(item=>item.id===draft.selected);
    const move=(id,key)=>ctx.change(d=>{
      d.placed[id]=key;
      d.selected=null;
    });
    const chip=item=>button([
      h("span",{class:"badge-icon","aria-hidden":"true"},item.icon),en(item.label)
    ],()=>ctx.change(d=>{d.selected=d.selected===item.id?null:item.id;}),{
      class:"club-badge","aria-pressed":draft.selected===item.id?"true":"false",
      "data-focus":"badge-"+item.id,"data-badge":item.id,
      draggable:ctx.locked?"false":"true",
      ondragstart(event) {
        if(ctx.locked)return;
        event.dataTransfer.setData(badgeMime,String(item.id));
        event.dataTransfer.effectAllowed="move";
      }
    });
    const zone=({key,position})=>{
      const [cn,english]=zoneLabels[key];
      const chips=task.items.filter(item=>draft.placed[item.id]===key);
      const target=button([cn,en(english)],()=>move(chosen.id,key),{
        class:"zone-button",disabled:!chosen,"data-focus":"zone-"+key,"data-zone-button":key,
        "aria-label":cn+"，"+english
      });
      return h("section",{
        class:"sand-zone","data-zone":key,"data-position":position,"aria-label":cn,
        ondragover(event) {
          if(!ctx.locked&&event.dataTransfer.types.includes(badgeMime))event.preventDefault();
        },
        ondrop(event) {
          if(ctx.locked)return;
          const id=event.dataTransfer.getData(badgeMime);
          if(!task.items.some(item=>String(item.id)===id))return;
          event.preventDefault();
          move(Number(id),key);
        }
      },target,h("div",{class:"zone-chips"},chips.map(chip)));
    };
    const board=h("div",{class:"sand-paper","aria-label":"两个人的喜好双圈图"},
      h("div",{class:"circle-zones"},zoneDefs.slice(0,3).map(zone)),
      zone(zoneDefs[3])
    );
    const loose=task.items.filter(item=>draft.placed[item.id]===null);
    const shelf=h("div",{class:"badge-shelf"},
      h("div",{class:"shelf-head"},h("strong",{},"待分类徽章"),
        h("span",{},(task.items.length-loose.length)+" / "+task.items.length)),
      h("div",{class:"loose-badges"},loose.length?loose.map(chip):h("span",{class:"shelf-done"},"全部徽章都已放入")),
      h("div",{class:"shelf-status"},
        h("span",{"aria-live":"polite"},ctx.locked?"双圈图已完成":chosen?"已选："+chosen.label:"可点已放入的徽章重新选区"),
        chosen&&draft.placed[chosen.id]!==null
          ?button("放回待分类",()=>move(chosen.id,null),{"data-focus":"return-badge",class:"return-badge"})
          :null
      )
    );
    return h("div",{class:"sand-desk"},shelf,board);
  }
};
