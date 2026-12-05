import {node as h,button} from '../forward-32-41-runtime/player.js';

function slot(copy,value,kind){
  return h('div',{class:'dream-slot '+kind},h('small',{},copy),h('strong',{},value));
}
const group=(title,options,choice,onPick,key)=>h('section',{class:'dream-choices'},h('h2',{},title),
  h('div',{class:'dream-buttons',role:'group','aria-label':title},options.map((option,i)=>
    button(option,()=>onPick(i),{class:'dream-button','aria-pressed':choice===i?'true':'false','data-focus':key+i}))));
export default {
  action:'封存梦境',
  initial:()=>({inDream:false,condition:null,outcome:null}),
  ready:(_t,d)=>d.inDream&&d.condition!==null&&d.outcome!==null,
  correct:(t,d)=>d.inDream&&d.condition===t.condition&&d.outcome===t.outcome,
  incomplete:'先切到梦境，再各选一个条件和结果。',
  feedback:(t,d)=>d.condition!==t.condition?'再读逗号前的 If 部分。找出英文希望改变的条件。':'条件选对了。再读逗号后面 would 或 could 引出的结果。',
  draw(t,d,ctx){
    const scene=h('div',{class:'dream-scene','data-dream':d.inDream?'true':'false','data-sealed':ctx.locked?'true':'false'},
      h('div',{class:'dream-top'},h('h2',{},d.inDream?'梦境试演':'现实档案'),
        button(d.inDream?'切回现实':'切到梦境',()=>ctx.change(s=>{s.inDream=!s.inDream;}),{
          class:'dream-switch','aria-pressed':d.inDream?'true':'false','data-focus':'switch'
        })),
      h('div',{class:'dream-story'},
        slot('条件',d.inDream?t.conditions[d.condition]||'待改变':t.real,'dream-from'),
        h('span',{class:'dream-arrow','aria-hidden':'true'},'→'),
        slot('结果',d.inDream?t.outcomes[d.outcome]||'待演出':t.realResult,'dream-to')));
    return h('div',{class:'dream-room'},scene,
      d.inDream?[
        group('① 改变条件',t.conditions,d.condition,i=>ctx.change(s=>{s.condition=i;}),'condition'),
        group('② 演出结果',t.outcomes,d.outcome,i=>ctx.change(s=>{s.outcome=i;}),'outcome')
      ]:h('p',{class:'dream-start'},'读完现实档案后，切到梦境试演。'));
  }
};
