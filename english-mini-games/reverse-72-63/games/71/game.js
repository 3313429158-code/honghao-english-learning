import {mount,done,retry,swap} from '../../play.js';

const limbs=['left arm','right arm','left leg','right leg'];
const names=['左臂','右臂','左腿','右腿'];
const actions=[['Lower','Raise'],['Lower','Raise'],['Straighten','Bend'],['Straighten','Bend']];
const poses = [
  [[0,1]], [[1,1]], [[2,1]], [[3,1]], [[0,0]], [[1,0]], [[2,0]], [[3,0]],
  [[0,1],[3,1]], [[1,1],[2,1]], [[0,0],[2,1]], [[1,0],[3,1]], [[0,1],[2,0]], [[1,1],[3,0]], [[0,0],[3,0]], [[1,0],[2,0]],
  [[0,1],[1,0],[2,1]], [[0,0],[1,1],[3,1]], [[0,1],[2,0],[3,1]], [[1,1],[2,1],[3,0]],
  [[0,0],[1,1],[2,0],[3,1]], [[0,1],[1,0],[2,1],[3,0]], [[0,1],[1,1],[2,0],[3,1]], [[0,0],[1,0],[2,1],[3,1]]
];
function make(cues, index, opposite = false) {
  const requests = cues.map(([limb,up]) => [opposite ? limb ^ 1 : limb, opposite ? 1 - up : up]);
  const starting = Array.from({length:4},(_,i)=>(index+i)%2);
  const goal = [...starting];
  requests.forEach(([limb,value])=>{starting[limb]=1-value;goal[limb]=value;});
  return {
    prompt:requests.map(([limb,value])=>actions[limb][value]+' your '+limbs[limb]+'.').join(' ')+' Keep the other limbs still.',
    hint:requests.map(([limb,value])=>(limb<2?['放下','抬起']:['伸直','弯曲'])[value]+names[limb]).join('，')+'。',
    chapter:index<8?'单根线':index<16?'双拍练习':'合演前排练', starting, goal, requests
  };
}
const turn = (i,raised) => bodyParts[i].angle * (raised ? (i < 2 ? 3.45 : 1) : .36);
const bodyParts = [
  {left:'54%',top:'37%',angle:42}, {left:'39%',top:'37%',angle:-42},
  {left:'51%',top:'58%',angle:-31},{left:'43%',top:'58%',angle:31}
];
mount({
  id:'71',title:'雪街提线剧场',style:'捷克木偶童话',skin:'wood',
  action:'拉线让木偶在雪夜登台。',check:'开始表演',reset:true,
  help:'舞台上的木偶面向你。它的左手在你右边。点一下横排提线，改变那条手臂或腿的姿势。',
  finish:'The puppet show is over. Take a bow!',
  rounds:poses.map((cue,n)=>make(cue,n)),review:poses.map((cue,n)=>make(cue,n,true)),
  start:task => [...task.starting],
  render(_t,m,solved) {
    return `<div class="puppet-stage${solved?' dancing':''}" role="img" aria-label="${m.map((value,i)=>names[i]+' '+actions[i][value]).join('，')}">
      <div class="puppet-rail"></div><div class="puppet-head"></div><div class="puppet-coat"></div>
      ${bodyParts.map((part,i)=>`<i class="joint ${i<2?'arm':'leg'}" data-bent="${i>=2&&!!m[i]}" style="left:${part.left};top:${part.top};--turn:${turn(i,m[i])}deg"></i>`).join('')}
    </div><div class="strings">${m.map((value,i)=>`<button data-act="${i}" aria-label="${names[i]}，当前状态 ${actions[i][value]}" aria-pressed="${!!value}"><span>${names[i]}</span><strong>${actions[i][value]}</strong></button>`).join('')}</div>`;
  },
  move:(_t,m,i)=>swap(m,Number(i),1-m[i]),
  connect(area,state){
    area.addEventListener('click',event=>{
      const id=event.target.closest('[data-act]')?.dataset.act;
      if(id===undefined||state.locked||matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const i=Number(id);
      const next=state.model[i];
      area.querySelectorAll('.joint')[i]?.animate([
        {transform:'rotate('+turn(i,1-next)+'deg)'},
        {transform:'rotate('+turn(i,next)+'deg)'}
      ],{duration:245,easing:'cubic-bezier(.17,.7,.28,1)'});
    });
  },
  judge(t,m){
    const wrong=t.goal.findIndex((value,i)=>value!==m[i]);
    if(wrong===-1) return done('木偶演对了每一个动作。');
    return retry(t.requests.some(([i])=>i===wrong) ? '再核对 '+limbs[wrong]+' 需要做哪个动作。':'Keep still 表示这条肢体要留在开场的位置。');
  }
});
