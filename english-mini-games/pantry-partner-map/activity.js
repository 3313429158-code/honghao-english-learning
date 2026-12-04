import {node as h,button,english as en} from '../forward-32-41-runtime/player.js';
const encode=(from,to)=>from*3+to;
const names=(t,i)=>t.roster[i][0];
const required=t=>t.answer.map(([from,to])=>encode(from,to));
const actorLabel=(person)=>[h('span',{class:'actor-avatar','aria-hidden':'true'},person[0].charAt(0)),en(person[0]),h('small',{},person[1])];
const has=(edges,value)=>edges.includes(value);
export default {
  action:'交付连线图',
  initial:()=>({from:null,edges:[]}),
  ready:(_t,d)=>d.edges.length>0,
  correct:(t,d)=>required(t).every(code=>has(d.edges,code))&&d.edges.length===t.answer.length,
  incomplete:'先点动作起点，再点动作对象，把线连好。',
  feedback:(t,d)=>{
    if(d.edges.length<t.answer.length)return '方向还没连完。看看故事中有几个人做了动作。'+t.hint;
    if(d.edges.length>t.answer.length)return '图里多连了一条。对照句子的主语和对象，删掉多余的线。';
    return t.hint;
  },
  draw(t,d,ctx){
    const start=h('div',{class:'map-column'},h('h2',{},'① 动作起点'),h('div',{class:'actor-grid',role:'group','aria-label':'选起点'},
      t.roster.map((person,i)=>button(actorLabel(person),()=>ctx.change(s=>{s.from=i;}),{
        class:'actor-card','data-focus':'from'+i,'aria-pressed':d.from===i?'true':'false'
      }))));
    const finish=h('div',{class:'map-column'},h('h2',{},'② 动作终点'),h('div',{class:'actor-grid',role:'group','aria-label':'选终点'},
      t.roster.map((person,i)=>button(actorLabel(person),()=>ctx.change(s=>{
        if(s.from===null)return;
        const value=encode(s.from,i);
        if(!has(s.edges,value))s.edges.push(value);
        s.from=null;
      }),{class:'actor-card','data-focus':'to'+i,disabled:d.from===null}))));
    const current=h('div',{class:'move-log'},
      h('h2',{},ctx.locked?'午休帮忙图 · 已完成':'已经连好的线'),
      d.edges.length?h('ul',{},d.edges.map(code=>{
        const from=Math.floor(code/3),to=code%3;
        const name=names(t,from)+' → '+names(t,to);
        return h('li',{'data-loop':from===to?'true':'false'},
          en(names(t,from)),h('i',{'aria-hidden':'true'},from===to?'↻':'→'),en(names(t,to)),
          button('删掉',()=>ctx.change(s=>{s.edges=s.edges.filter(edge=>edge!==code);}),{'aria-label':'删掉 '+name,'data-focus':'remove'+code}));
      })):h('p',{class:'move-empty'},'选择起点和终点，线会显示在这里。'));
    return h('div',{class:'partner-map'},h('div',{class:'people-map'},start,finish),current);
  }
};
