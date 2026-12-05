import {node as h,button,choices} from '../forward-32-41-runtime/player.js';
import {sources} from './game.js';
import {play} from './audio.js';

const label=['轻声','响亮'];
const controls=(title,...children)=>h('section',{class:'studio-station'},h('h2',{},title),children);
let soundTimer;
function listen(tape){
  clearTimeout(soundTimer);
  const note=document.getElementById('sound-status');
  play(tape).then(ok=>{
    if(!note?.isConnected)return;
    note.textContent=ok?'正在试听':'此设备暂时无法播放，可继续用文字做题。';
    if(ok)soundTimer=setTimeout(()=>{if(note.isConnected)note.textContent='试听结束';},400+(tape.length-1)*620);
  });
}

export default {
  action:'提交音轨',
  initial:()=>({source:null,volume:null,slot:0,tape:[null,null]}),
  ready:(_t,d)=>d.tape.every(Boolean),
  correct:(t,d)=>t.tape.every(([source,volume],i)=>d.tape[i]?.[0]===source&&d.tape[i]?.[1]===volume),
  incomplete:'两格音轨都要录好。先选择道具和强弱，再点「录入选中的音轨」。',
  feedback:(t,d)=>{
    const i=t.tape.findIndex(([source],index)=>d.tape[index]?.[0]!==source);
    if(i>=0)return '第 '+(i+1)+' 格的道具需要换。先找英语声音词，再看 before 或 after 规定的顺序。';
    return '道具和顺序都对了。再核对每格应录 soft 还是 loud。';
  },
  draw(t,d,ctx){
    const ready=d.source!==null && d.volume!==null;
    const active=d.source===null?null:sources[d.source];
    return h('div',{class:'foley-studio'},
      controls('① 选道具和声音强弱',
        h('div',{class:'prop-table',role:'group','aria-label':'拟音道具'},sources.map((source,i)=>button([
          h('span',{class:'sound-symbol','aria-hidden':'true'},source.symbol),h('strong',{},source.label),
          h('small',{}, source.intro)
        ],()=>ctx.change(s=>{s.source=i;}),{'class':'sound-prop','data-focus':'prop'+i,'aria-pressed':d.source===i?'true':'false'}))),
        h('div',{class:'volume-control'},choices(label,d.volume,i=>ctx.change(s=>{s.volume=i;}),'强弱','zh-CN'),
          button('单独听听',()=>{if(ready)listen([[d.source,d.volume]]);},{disabled:!ready,'data-focus':'sample'}))),
      controls('② 录进两格音轨',
        h('div',{class:'tape-rack',role:'group','aria-label':'音轨'},d.tape.map((cue,i)=>button([
          h('strong',{},'第 '+(i+1)+' 格'),
          h('span',{},cue?sources[cue[0]].label+' · '+label[cue[1]]:'待录制')
        ],()=>ctx.change(s=>{s.slot=i;}),{'class':'tape-track','data-focus':'track'+i,'aria-pressed':d.slot===i?'true':'false'}))),
        h('div',{class:'record-actions'},
          button(active&&d.volume!==null?'录入第 '+(d.slot+1)+' 格':'录入选中的音轨',()=>ctx.change(s=>{
            s.tape[s.slot]=[s.source,s.volume];
            if(!s.tape[(s.slot+1)%2])s.slot=(s.slot+1)%2;
          }),{'class':'record','data-focus':'record',disabled:!ready}),
          button('试听整条音轨',()=>listen(d.tape.filter(Boolean)),{'data-focus':'play',disabled:!d.tape.every(Boolean)})),
        h('p',{id:'sound-status',role:'status',class:'sound-status'},ctx.locked?'音轨已完成。':'重录时先点音轨，再换道具或强弱。'))
    );
  }
};
