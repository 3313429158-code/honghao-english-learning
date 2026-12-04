import {node as h,button,english as en} from '../forward-32-41-runtime/player.js';
import {matching,reply} from './game.js';

const maxQuestions=2;
const tracking=item=>h('bdi',{class:'umbrella-shape','data-color':item[0]?'red':'blue',
  'data-size':item[2]?'large':'small','data-handle':item[1]?'curved':'straight','data-tag':item[3]?'yes':'no','aria-hidden':'true'},
  h('span',{class:'canopy'}),h('span',{class:'stem'}),h('span',{class:'grip'}),item[3]?h('span',{class:'tag'}):null);
const displayNo=i=>i+1;
function readAnswer(text){
  if(!('speechSynthesis' in window))return;
  window.speechSynthesis.cancel();
  const utterance=new SpeechSynthesisUtterance(text);
  utterance.lang='en-GB';
  utterance.rate=.9;
  window.speechSynthesis.speak(utterance);
}

export default {
  action:'归还雨伞',
  initial:()=>({asked:[],excluded:[]}),
  ready:(_t,d)=>d.asked.length>0&&d.excluded.length===3,
  correct:(t,d)=>{
    const candidates=matching(t,d.asked);
    return candidates.length===1 && !d.excluded.includes(candidates[0]) && d.excluded.length===3;
  },
  incomplete:'至少问一句英文，再划掉三把，留下一把要归还的雨伞。',
  feedback:(t,d)=>{
    const candidates=matching(t,d.asked);
    const still=d.excluded.find(i=>candidates.includes(i));
    if(candidates.length>1)return '目前的问答仍有 '+candidates.length+' 把符合。'+(d.asked.length<maxQuestions?'再问一句能区分它们的问题。':'这两句都用完了，点「清空操作」可从头提问。');
    if(still!==undefined)return '第 '+displayNo(still)+' 把符合你问到的线索。重新对照 Yes 或 No，把符合的那把留在伞架上。';
    return '回看问答记录，再把符合线索的一把留下。';
  },
  draw(t,d,ctx){
    const station=h('section',{class:'umbrella-station'},
      h('div',{class:'question-top'},h('h2',{},'① 问失主'),h('span',{},'已问 '+d.asked.length+' / '+maxQuestions+' 句')),
      h('div',{class:'question-bank',role:'group','aria-label':'可以问的问题'},t.questions.map((question,i)=>{
        const asked=d.asked.includes(i);
        return button(en(question.ask),()=>ctx.change(s=>{if(s.asked.length<maxQuestions&&!s.asked.includes(i))s.asked.push(i);}),
          {class:'ask-question','data-focus':'ask'+i,disabled:asked||d.asked.length>=maxQuestions});
      })),
      h('ol',{class:'witness-log','aria-label':'问答记录'},d.asked.map(q=>{
        const answer=reply(t.questions[q],Boolean(t.umbrellas[t.target][q]));
        return h('li',{},h('span',{},en(t.questions[q].ask),h('strong',{lang:'en'},answer)),
          'speechSynthesis' in window?button('听回答',()=>readAnswer(answer),{class:'hear-answer','data-focus':'hear'+q}):null);
      })),
      d.asked.length===0?h('p',{class:'lost-help'},'失主的回答会记在这里。'):null);
    const rack=h('section',{class:'umbrella-station'},
      h('div',{class:'question-top'},h('h2',{},'② 排除不符的伞'),h('span',{},'剩 '+(4-d.excluded.length)+' 把')),
      h('div',{class:'umbrella-rack',role:'group','aria-label':'候选雨伞'},t.umbrellas.map((item,i)=>{
        const excluded=d.excluded.includes(i);
        const description=t.questions.map((question,q)=>question.labels[item[q]]);
        return button([h('span',{class:'umbrella-number'},'第 '+displayNo(i)+' 把'),tracking(item),
          h('span',{class:'umbrella-words',lang:'en'},description.join(' · ')),
          h('span',{class:'umbrella-status'},excluded?'已排除':'留在伞架')],
          ()=>ctx.change(s=>{
            if(s.excluded.includes(i))s.excluded=s.excluded.filter(x=>x!==i);
            else s.excluded.push(i);
          }),{class:'umbrella-card','data-focus':'umbrella'+i,'aria-pressed':excluded?'true':'false',
            disabled:d.asked.length===0||(!excluded&&d.excluded.length===3)});
      })),
      h('p',{class:'lost-help'},ctx.locked?'雨伞已归还。':'点伞可排除，再点一次可恢复。'));
    return h('div',{class:'counter-room'},station,rack);
  }
};
