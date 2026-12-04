import {node as h,button,choices,english as en} from '../forward-32-41-runtime/player.js';

const words=['who','which','where'];
const step=(title,...content)=>h('section',{class:'plaster'},h('h2',{},title),...content);
const command=(text,key,index,selected,action)=>button(en(text),action,{
  class:'patch','aria-pressed':selected?'true':'false','data-focus':key+index
});

export default {
  action:'装裱题签',
  initial:()=>({edge:null,remove:null,word:null}),
  ready:(_t,d)=>[d.edge,d.remove,d.word].every(i=>i!==null),
  correct:(t,d)=>d.edge===t.edge && d.remove===t.remove && words[d.word]===t.connector,
  incomplete:'先选补接位置、刮去一块重复文字，再选一个关系词。',
  feedback:(t,d)=>{
    if(d.edge!==t.edge) return '再读残句开头或地点线索。它具体补充了主句中的哪一处？';
    if(d.remove!==t.remove) return '找对补接位置了。读一遍接好的句子，看看哪里重复，原来的动作要保留。';
    return '检查接口：who 接人，which 接物，where 说明地点。';
  },
  draw(t,d,ctx) {
    const bits=t.tokens.filter((_t,i)=>i!==d.remove).join(' ');
    const fragment=words[d.word] || '…';
    const segment=i=> t.names[i]+(d.edge===i ? ', '+fragment+' '+bits+(i===0?',':'') : '');
    return h('div',{class:'restoration'},
      step('① 找补接的位置',
        h('div',{class:'strip',lang:'en'},t.frame[0],...t.names.flatMap((name,i)=>[
          command(name,'edge',i,d.edge===i,()=>ctx.change(s=>{s.edge=i;})),t.frame[i+1]
        ]))),
      step('② 刮掉残句里重复的部分',
        h('div',{class:'fragments'},t.tokens.map((text,i)=>command(text,'chip',i,d.remove===i,()=>ctx.change(s=>{
          s.remove=s.remove===i?null:i;
        }))))),
      step('③ 选关系词，把残句榫接进去',
        choices(words,d.word,i=>ctx.change(s=>{s.word=i;}),'关系词')),
      h('div',{class:'mounted'},h('p',{class:'label'},ctx.locked?'已装裱题签':'装裱预览'),
        h('p',{lang:'en'},ctx.locked?t.explain:t.frame[0]+segment(0)+t.frame[1]+segment(1)+t.frame[2]))
    );
  }
};
