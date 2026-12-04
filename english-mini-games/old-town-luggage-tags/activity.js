import {node as h,button,english as en} from '../forward-32-41-runtime/player.js';
const markGlyph=token=>token==="'"?'’':token;
const suffixCopy=[
  '这里的一位物主需要加 ’s。先盖撇号，再盖 s。',
  '复数物主词已经以 s 结尾。盖一枚撇号就可以。',
  '这是不以 s 结尾的不规则复数，先盖撇号，再盖 s。'
];
function step(title,content){
  return h('section',{class:'tag-step'},h('h2',{},title),content);
}
export default {
  action:'挂签交货',
  initial:()=>({claim:null,marks:[]}),
  ready:(_t,d)=>d.claim!==null&&d.marks.length>0,
  correct:(t,d)=>d.claim===t.claim && d.marks.join('')===t.suffix,
  incomplete:'先选物主，再给木牌盖上所有格印章。',
  feedback:(t,d)=>d.claim!==t.claim?'先回头看认领条是谁的。行李件数和物主人数可以不同。':suffixCopy[t.kind],
  draw(t,d,ctx){
    const claim=t.claims[d.claim];
    const ownerName=claim?.base||'…';
    const marks=h('div',{class:'tag-stamps','aria-label':'已盖印章'},
      [0,1].map(i=>d.marks[i]
        ?button(markGlyph(d.marks[i]),()=>ctx.change(s=>{s.marks.splice(i,1);}),
          {class:'ink-stamp','aria-label':'擦掉第 '+(i+1)+' 枚 '+markGlyph(d.marks[i]),'data-focus':'erase'+i})
        :h('span',{class:'stamp-slot','aria-hidden':'true'},'＋')));
    const label=h('div',{class:'wood-tag',lang:'en'},h('span',{},'the '),h('b',{},ownerName),
      h('strong',{},d.marks.map(markGlyph).join('')),h('span',{},' '+t.noun));
    const set=h('div',{class:'parcel-board'},
      h('div',{class:'parcel-desk','data-delivered':ctx.locked?'true':'false'},
        h('div',{class:'luggage-icons','aria-hidden':'true'},Array.from({length:t.item.count},()=>h('span',{},t.item.icon))),
        h('div',{},h('p',{},t.item.count+' 件'+t.item.cn+(ctx.locked?' · 已领取':' · 待挂牌')),label)));
    const owners=h('div',{class:'claim-tickets',role:'group','aria-label':'认领者'},t.claims.map((item,i)=>button([
      h('b',{},item.count+' 位'+item.cn),en(item.base)
    ],()=>ctx.change(s=>{s.claim=i;}),{class:'claim-ticket','aria-pressed':d.claim===i?'true':'false','data-focus':'claim'+i})));
    const controls=h('div',{class:'stamp-table'},marks,h('div',{class:'tools-row'},["'",'s'].map((token,i)=>button(
      [h('b',{},markGlyph(token)),h('span',{},i?'盖 s':'盖撇号')],()=>ctx.change(s=>{
        if(s.marks.length<2)s.marks.push(token);
      }),{class:'tag-tool','data-focus':'stamp'+i,disabled:d.marks.length>=2||d.claim===null}))),
      h('p',{class:'eraser-tip'},'点已盖的印章可以擦掉。'));
    return h('div',{class:'luggage-desk'},set,step('① 找到物主',owners),step('② 盖好所有格词尾',controls));
  }
};
