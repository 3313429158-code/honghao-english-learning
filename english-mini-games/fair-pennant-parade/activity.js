import {node as h,button,english as en} from '../forward-32-41-runtime/player.js';
import {colors} from './game.js';

const flag=(color,label)=>h('span',{
  class:'little-flag','data-color':color||'empty','aria-hidden':'true'
},label);
const supplies=[...colors,{id:'remove',en:'',cn:'收旗'}];

export default {
  action:'检查旗阵',
  initial:()=>({selected:null,flags:Array(6).fill(null)}),
  ready:(_t,d)=>d.flags.some(Boolean),
  correct:(t,d)=>t.rules.every(item=>item.passes(d.flags)),
  incomplete:'先选一种旗色，再给至少一个摊位挂旗。',
  feedback:(t,d)=>{
    const missed=t.rules.map((item,i)=>({item,index:i+1})).filter(({item})=>!item.passes(d.flags));
    return '还有 '+missed.length+' 条没满足。先看第 '+missed[0].index+' 条。'+missed[0].item.hint;
  },
  draw(t,d,ctx){
    const palette=h('div',{class:'pennant-palette',role:'group','aria-label':'旗色工具'},supplies.map(({id,cn,en:english},i)=>button([
      flag(id),h('strong',{},cn),english?en(english):null
    ],()=>ctx.change(s=>{s.selected=i;}),{'class':'supplier','data-focus':'supply'+i,'aria-pressed':d.selected===i?'true':'false'})));
    const stalls=h('div',{class:'fair-stalls',role:'group','aria-label':'庙会摊位'},t.stalls.map(([name,cn],i)=>{
      const color=colors.find(item=>item.id===d.flags[i]);
      return button([
        h('span',{class:'flagpole'},flag(color?.id,color?.cn.slice(-1))),h('strong',{},cn),en(name+' stall')
      ],()=>ctx.change(s=>{
        const choice=supplies[s.selected]?.id;
        if(choice)s.flags[i]=choice==='remove'?null:choice;
      }),{class:'market-stall','data-focus':'stall'+i,'aria-label':cn+'，'+(color?color.cn+'旗':'无旗'),disabled:d.selected===null});
    }));
    const counts=h('div',{class:'pennant-counts'},colors.map(color=>
      h('span',{},flag(color.id),color.cn+' '+d.flags.filter(value=>value===color.id).length)));
    return h('div',{class:'fair-board'},
      h('h2',{},'旗色工具'),palette,
      h('h2',{},'庙会摊位'),stalls,
      counts,
      ctx.locked?h('p',{class:'opening'},'旗阵就位 · 庙会开场'):null);
  }
};
