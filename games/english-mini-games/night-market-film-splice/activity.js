import {node as h,button,english as en} from '../forward-32-41-runtime/player.js';
import {cuts} from './game.js';

function frame(title,data){
  return h('section',{class:'film-frame','data-motion':data?.motion||'still'},
    h('span',{class:'frame-caption'},title),
    h('div',{class:'screen-actor','aria-hidden':'true'},h('span',{class:'screen-face'},'•ᴗ•'),
      h('span',{class:'screen-prop'},data?.icon||'…')),
    h('p',{lang:data?'en':'zh-CN'},data?.english||'待接下一帧'));
}
function step(title,content){
  return h('section',{class:'splice-step'},h('h2',{},title),content);
}

export default {
  action:'交片检查',
  initial:()=>({cut:null,after:null,playing:false}),
  ready:(_t,d)=>d.cut!==null&&d.after!==null,
  correct:(t,d)=>d.cut===t.cut&&d.after===t.after,
  incomplete:'先选转场，再接下一帧。',
  feedback:(t,d)=>d.cut!==t.cut
    ?'先核对分镜里动词后面是 doing 还是 to do。'+t.hint
    :'转场选对了。下一帧要和英文分镜交代的具体动作一致。',
  draw(t,d,ctx){
    const next=t.available.find(item=>item.id===d.after);
    const columns=h('div',{class:'film-strip','data-playing':d.playing?'true':'false'},frame('原动作',t.first),
      h('div',{class:'splice-arrow'},d.cut===null?'→':cuts[d.cut].sketch),frame('下一帧',next));
    const kind=h('div',{class:'splice-choices',role:'group','aria-label':'转场方式'},cuts.map((item,i)=>
      button([h('b',{'aria-hidden':'true'},item.sketch),h('span',{},item.label)],()=>ctx.change(s=>{s.cut=i;s.playing=false;}),
        {class:'cut-chip','aria-pressed':d.cut===i?'true':'false','data-focus':'cut'+i})));
    const options=h('div',{class:'splice-choices',role:'group','aria-label':'下一帧'},t.available.map((item,i)=>
      button([h('b',{'aria-hidden':'true'},item.icon),en(item.english)],()=>ctx.change(s=>{s.after=item.id;s.playing=false;}),
        {class:'cut-chip','aria-pressed':d.after===item.id?'true':'false','data-focus':'frame'+i})));
    return h('div',{class:'splice-room'},
      h('div',{class:'splice-preview'},columns,h('div',{class:'preview-tail'},
        h('p',{class:'cut-status'},ctx.locked?'剪辑通过':d.cut===null?'先确定原动作怎样转场。':cuts[d.cut].status),
        button('放映预览',()=>ctx.change(s=>{s.playing=true;}),{class:'reel-play','data-focus':'preview',disabled:d.cut===null||d.after===null}))),
      step('① 选转场方式',kind),step('② 接上下一个镜头',options));
  }
};
