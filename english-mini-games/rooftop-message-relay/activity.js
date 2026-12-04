import {node as h,button,english as en} from '../forward-32-41-runtime/player.js';

const labels=['说话的人','动作','地点和时间'];
const getValue=(t,d,i)=>d.picks[i]===null?null:t.options[i][d.picks[i]];
const paper=(title,text,extra='')=>h('div',{class:'message-paper '+extra},h('p',{},title),h('strong',{lang:'en'},text));
export default {
  action:'送出口信',
  initial:()=>({picks:[null,null,null]}),
  ready:(_t,d)=>d.picks.every(value=>value!==null),
  correct:(t,d)=>t.answer.every((word,i)=>word===getValue(t,d,i)),
  incomplete:'三个窗口都需要调好，确认预览是完整的英文口信。',
  feedback:(t,d)=>t.explanation[t.answer.findIndex((word,i)=>word!==getValue(t,d,i))],
  draw(t,d,ctx){
    const tuned=t.options.map((values,i)=>{
      const selected=d.picks[i];
      const prev=()=>ctx.change(s=>{s.picks[i]=s.picks[i]===null?values.length-1:(s.picks[i]+values.length-1)%values.length;});
      const next=()=>ctx.change(s=>{s.picks[i]=s.picks[i]===null?0:(s.picks[i]+1)%values.length;});
      return h('div',{class:'tuning-row'},
        h('span',{class:'tuning-label'},labels[i]),
        h('div',{class:'dial','aria-label':labels[i]},
          button('‹',prev,{'aria-label':labels[i]+' 上一项','data-focus':'left'+i}),
          h('div',{class:'dial-value','aria-live':'polite'},selected===null?'转一下拨轮':en(values[selected])),
          button('›',next,{'aria-label':labels[i]+' 下一项','data-focus':'right'+i})
        ));
    });
    const preview=t.lead+t.answer.map((_,i)=>getValue(t,d,i)||'…').join(' ')+'.';
    return h('div',{class:'relay-console'},
      paper('花园里录下的原话',t.original),
      h('section',{class:'relay-dials'},h('h2',{},'调三个窗口'),tuned),
      paper(ctx.locked?'已送达的英文口信':'转述预览',preview,ctx.locked?'delivered':'drafted'));
  }
};
