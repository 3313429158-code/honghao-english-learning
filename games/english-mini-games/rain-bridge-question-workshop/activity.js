import {node as h,button,english as en} from '../forward-32-41-runtime/player.js';

const words=(t,d,key)=>key==='verb'?t.verbs[d.form]:t[key];
const validOrder=(t,d)=>d.rail.length===t.answer.length && t.answer.every((id,i)=>d.rail[i]===id);
const ready=(t,d)=>d.rail.length>0 && (d.bin.length>0 || t.initial.some((tile,i)=>d.rail[i]!==tile) || d.form>0);
function shift(state,amount){
  const old=state.rail.indexOf(state.selected);
  const next=old+amount;
  if(old<0||next<0||next>=state.rail.length)return;
  [state.rail[old],state.rail[next]]=[state.rail[next],state.rail[old]];
}
const section=(title,children)=>h('section',{class:'bridge-step'},h('h2',{},title),children);
export default {
  action:'按下问路键',
  initial:t=>({rail:t.initial.slice(),bin:[],selected:null,form:0}),
  ready,
  correct:(t,d)=>validOrder(t,d)&&(!t.verbs.length||t.verb===t.verbs[d.form]),
  incomplete:'先把里面的问句改成陈述语序，再按问路键。',
  feedback:(t,d)=>{
    if(t.remove&&d.rail.includes('aux'))return t.aux+' 是直接问句里的助动词。改写后把它放进回收盒。';
    if(!validOrder(t,d))return '问词后面先放主语。检查回收盒，把需要保留的词也放回去。';
    return '语序对了。原问句用的是 '+t.aux+'，改写时记得把实义动词变成对应的形式。';
  },
  draw(t,d,ctx){
    const selected=d.rail.indexOf(d.selected);
    const pieces=h('div',{class:'rail-pieces',role:'group','aria-label':'可移动的英文词块'},
      h('span',{class:'fixed-wh',lang:'en'},t.wh),
      ...d.rail.map(key=>button(en(words(t,d,key)),()=>ctx.change(s=>{s.selected=s.selected===key?null:key;}),{
        class:'rail-chip','aria-pressed':d.selected===key?'true':'false','data-focus':'tile-'+key
      })));
    const tools=h('div',{class:'rail-tools'},
      button('← 左移',()=>ctx.change(s=>shift(s,-1)),{'data-focus':'left',disabled:selected<1}),
      button('右移 →',()=>ctx.change(s=>shift(s,1)),{'data-focus':'right',disabled:selected<0||selected>=d.rail.length-1}),
      button('放进回收盒',()=>ctx.change(s=>{
        if(!s.selected)return;
        s.bin.push(s.selected);
        s.rail=s.rail.filter(key=>key!==s.selected);
        s.selected=null;
      }),{'data-focus':'recycle',disabled:selected<0}));
    const bin=h('div',{class:'rail-bin'},h('p',{},'回收盒 · 点词块可以放回'),
      d.bin.length?d.bin.map(key=>button(en(words(t,d,key)),()=>ctx.change(s=>{
        s.bin=s.bin.filter(id=>id!==key);
        s.rail.push(key);
        s.selected=key;
      }),{class:'rail-chip','data-focus':'return-'+key})):h('span',{},'空'));
    const forms=t.verbs.length>1?section('② 需要时改动词形式',h('div',{class:'rail-pieces',role:'group','aria-label':'实义动词形式'},
      t.verbs.map((value,i)=>button(en(value),()=>ctx.change(s=>{s.form=i;}),{
        class:'rail-chip','aria-pressed':d.form===i?'true':'false','data-focus':'form'+i})))):null;
    const preview=h('div',{class:'bridge-preview','data-played':ctx.locked?'true':'false'},
      h('p',{},ctx.locked?'问路成功':'整句预览'),
      h('strong',{lang:'en'},[t.prefix,t.wh,...d.rail.map(key=>words(t,d,key))].join(' ')+'?'));
    return h('div',{class:'bridge-workshop'},section('① 排在问词后面的词块',[pieces,tools,bin]),forms,preview);
  }
};
