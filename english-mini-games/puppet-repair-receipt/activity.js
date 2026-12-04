import {node as h,button} from '../forward-32-41-runtime/player.js';
import {jobs} from './game.js';

const normalize=text=>text.trim().toLowerCase().replace(/[.!?。！？]+$/,'').trim().replace(/\s+/g,' ');
const station=(title,...content)=>h('section',{class:'repair-station'},h('h2',{},title),content);
const answerOf=(task,receipt)=>{
  const text=normalize(receipt);
  const article=task.plural?/^(?:the |these |those )/:/^(?:the |this |that )/;
  return article.test(text) ? text.replace(article,'') : '';
};
const strip=(item,label,active,click,key,mark)=>button([
  h('span',{class:'work-mark','aria-hidden':'true'},mark),
  h('strong',{},item),h('small',{},label)
],click,{class:'bench-piece','aria-pressed':active?'true':'false','data-focus':key});

export default {
  action:'交付木偶',
  initial:()=>({part:null,tool:null,receipt:''}),
  ready:(_t,d)=>d.part!==null&&d.tool!==null&&d.receipt.trim().length>0,
  correct:(t,d)=>d.part===t.partIndex&&d.tool===t.jobIndex&&answerOf(t,d.receipt)===t.word+' '+t.was+' '+jobs[t.jobIndex].done,
  incomplete:'先选好零件和工具，再写完英文回执。',
  feedback:(t,d)=>{
    if(d.part!==t.partIndex)return '先核对工单里的零件名称，在工作台点对应部件。';
    if(d.tool!==t.jobIndex)return '零件找对了。再读工单里的动作，选能完成这个动作的工具。';
    const receipt=answerOf(t,d.receipt);
    if(!receipt.startsWith(t.word+' '))return '用 The 加工单里的零件名称写回执开头。';
    if(!receipt.startsWith(t.word+' '+t.was+' '))return '零件找对了。再看它是一个还是多个，分别用 was 或 were。';
    return '零件和 was / were 都对。再检查后面是不是工单动词的过去分词。';
  },
  draw(t,d,ctx){
    const input=h('textarea',{id:'repair-receipt','data-focus':'receipt',lang:'en',rows:'2',maxlength:'140',
      placeholder:'The …',autocomplete:'off',spellcheck:'false',
      oninput:event=>ctx.change(s=>{s.receipt=event.target.value;},false)});
    input.value=d.receipt;
    return h('div',{class:'repair-room'},
      station('① 找待修的零件',
        h('div',{class:'work-board','data-repaired':ctx.locked?'true':'false',role:'group','aria-label':t.board},
          t.parts.map(([word,translation],i)=>strip(translation,h('span',{lang:'en'},word),d.part===i,
            ()=>ctx.change(s=>{s.part=i;}),'part'+i,i===0?'◉':i===1?'◈':'▧')))),
      station('② 选合适的工具',
        h('div',{class:'tool-board',role:'group','aria-label':'修理工具'},
          jobs.map((job,i)=>strip(job.tool,job.label,d.tool===i,()=>ctx.change(s=>{s.tool=i;}),'tool'+i,job.mark)))),
      station('③ 写英文回执',
        h('p',{class:'receipt-help'},'写一句已经完成的事。使用「零件 ＋ was / were ＋ 过去分词」。'),
        h('label',{for:'repair-receipt',class:'visually-hidden'},'英文修理回执'),
        input,
        ctx.locked?h('p',{class:'sealed'},'✓ 已修好 · 回执已盖章'):null)
    );
  }
};
