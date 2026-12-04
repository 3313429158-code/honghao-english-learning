import {node as h,button,english as en} from '../forward-32-41-runtime/player.js';
import {phrase} from './game.js';

const step=(title,children)=>h('section',{class:'basket-step'},h('h2',{},title),children);
function miniature(item){
  const a=item.active;
  return h('span',{class:'ware '+item.noun,'data-color':a.color||'natural',
    'data-shape':a.shape||'default','data-size':a.size||'medium','data-material':a.material||'plain',
    'data-age':a.age||'new','aria-hidden':'true'},h('i',{}));
}
export default {
  action:'挂上篮签',
  initial:()=>({item:null,beads:[]}),
  ready:(t,d)=>d.item!==null&&d.beads.length===t.order.length,
  correct:(t,d)=>d.item===t.target&&t.order.every((w,i)=>d.beads[i]===w),
  incomplete:'先选一件器物，再把全部描述词串上标签。',
  feedback:(t,d)=>d.item!==t.target?'货架上有一项特征不符。把器物卡和英文清单逐项对照。'
    :t.hint+' 点击标签上的词可以取下来重串。',
  draw(t,d,ctx){
    const chosen=t.items[d.item];
    const descriptor=d.beads.join(' ');
    const rack=h('div',{class:'ware-rack',role:'group','aria-label':'候选器物'},t.items.map((item,i)=>button([
      h('span',{class:'ware-number'},'第 '+(i+1)+' 件'),miniature(item),h('b',{},item.cn),
      h('span',{class:'ware-traits',lang:'en'},t.cardFields.map(key=>item.active[key]).join(' · '))
    ],()=>ctx.change(s=>{s.item=i;}),{class:'ware-slot','data-focus':'item'+i,'aria-pressed':d.item===i?'true':'false'})));
    const beads=h('div',{class:'bead-tray',role:'group','aria-label':'描述词'},t.words.map((word,i)=>button(en(word),
      ()=>ctx.change(s=>{if(!s.beads.includes(word))s.beads.push(word);}),
      {class:'bead','data-focus':'word'+i,disabled:d.beads.includes(word)})));
    const ribbon=h('div',{class:'tag-cord','aria-label':'篮签上的描述词'},d.beads.length?d.beads.map((word,i)=>button(en(word),
      ()=>ctx.change(s=>{s.beads.splice(i,1);}),{class:'bead threaded','aria-label':'取下 '+word,'data-focus':'unthread'+i}))
      :h('span',{class:'cord-empty'},'点击上面的词，就会串到这里。'));
    const label=h('div',{class:'basket-label','data-finished':ctx.locked?'true':'false'},
      h('p',{},ctx.locked?'已挂牌':chosen?'标签预览 · 第 '+(d.item+1)+' 件':'标签预览'),
      h('strong',{lang:'en'},descriptor?phrase(d.beads,t.shelf.word):'… '+t.shelf.word));
    return h('div',{class:'basket-room'},step('① 按清单挑器物',rack),step('② 把描述词串上去',[beads,ribbon]),label);
  }
};
