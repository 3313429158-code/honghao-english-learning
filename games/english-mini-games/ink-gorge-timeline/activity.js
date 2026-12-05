import {node as h,button} from '../forward-32-41-runtime/player.js';
import {beats} from './game.js';

const style=position=>'--beat:'+position;
const step=(title,copy,body)=>h('section',{class:'axis-step'},h('h2',{},title),h('p',{},copy),body);
export default {
  action:'检查时间轴',
  initial:()=>({edges:[],spark:null,playing:false}),
  ready:(_t,d)=>d.edges.length===2&&d.spark!==null,
  correct:(t,d)=>d.edges[0]===t.start&&d.edges[1]===t.end&&t.allowed.includes(d.spark),
  incomplete:'先选动作的两端，再标事件那一拍。',
  feedback:(t,d)=>d.edges[0]!==t.start||d.edges[1]!==t.end
    ?'先找英文里 started 和 finished 后面的拍数，再调整动作段。'
    :'动作段对了。'+t.why+'再移动事件墨点。',
  draw(t,d,ctx){
    const range=d.edges.length===2?d.edges:null;
    const bar=range?h('span',{class:'action-bar',style:'--start:'+range[0]+';--end:'+range[1],'aria-hidden':'true'}):null;
    const spot=d.spark!==null?h('span',{class:'moment-dot',style:style(d.spark),'aria-hidden':'true'}):null;
    const labels=beats.map(n=>h('span',{},n));
    const legend=h('div',{class:'ink-legend'},h('span',{},'━ '+t.actText),h('span',{},'● '+t.sparkText));
    const chart=h('div',{class:'ink-chart','data-playing':d.playing?'true':'false'},h('div',{class:'beat-labels','aria-hidden':'true'},labels),
      h('div',{class:'ink-lane'},bar),h('div',{class:'ink-lane moment-lane'},spot),h('span',{class:'playhead','aria-hidden':'true'}));
    const endpoints=h('div',{class:'beat-picks',role:'group','aria-label':'动作起止'},beats.map(n=>{
      const tagged=d.edges.includes(n);
      return button(String(n),()=>ctx.change(s=>{
        if(s.edges.includes(n))s.edges=s.edges.filter(edge=>edge!==n);
        else if(s.edges.length===2)s.edges=[n];
        else s.edges=s.edges.concat(n).sort((a,b)=>a-b);
        s.playing=false;
      }),{class:'beat-pick','aria-label':'动作端点第 '+n+' 拍','aria-pressed':tagged?'true':'false','data-focus':'edge'+n});
    }));
    const moments=h('div',{class:'beat-picks',role:'group','aria-label':'事件位置'},beats.map(n=>button(String(n),
      ()=>ctx.change(s=>{s.spark=n;s.playing=false;}),
      {class:'beat-pick','aria-label':'事件第 '+n+' 拍','aria-pressed':d.spark===n?'true':'false','data-focus':'moment'+n})));
    const preview=h('section',{class:'axis-preview'},legend,chart,h('div',{class:'axis-tail'},
      h('p',{},ctx.locked?'时间关系已核实':(range?'动作 '+range.join('–')+' 拍':'动作待标')+' · '+(d.spark?'事件第 '+d.spark+' 拍':'事件待标')),
      button('播放分镜',()=>ctx.change(s=>{s.playing=true;}),{class:'ink-play','data-focus':'play',disabled:!range||d.spark===null})));
    return h('div',{class:'ink-timeline'},preview,step('① 画出动作段','点起点和终点。再点亮起的数字可以取消。',endpoints),
      step('② 标记瞬间事件','选事件发生在哪一拍。',moments));
  }
};
