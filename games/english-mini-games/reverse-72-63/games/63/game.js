import {mount,done,retry,waitFor,content} from '../../play.js';
const tests=[
 {
   name:'电源线', situations:[[38,12,54],[42,47,47],[59,73,59],[55,41,32],[30,48,78],[51,72,72],[76,50,67],[20,82,23]],
   report:([power,spare,wind])=>`Main battery: ${power}%. Spare battery: ${spare}%. Wind: ${wind} km/h.`,
   first:([power],limit)=>[`Is the main battery below ${limit}%?`,power<limit,'below 是低于，刚好相等不算。'],
   onYes:([,spare],limit)=>[`Does the spare battery have at least ${limit}% power?`,spare>=limit,'at least 是至少，刚好达到也算。','Switch to the spare battery.','Charge the spare battery first.'],
   onNo:([,,wind],limit)=>[`Is the wind stronger than ${limit} km/h?`,wind>limit,'stronger than 是超过指定风速。','Close the aerial cover.','Keep the aerial cover open.']
 },
 {
   name:'冷却线',situations:[[40,0,8],[39,1,2],[45,1,4],[33,0,9],[55,0,6],[29,1,1],[44,1,7],[35,1,6]],
   report:([heat,fan,water])=>`Motor temperature: ${heat}°C. Main fan: ${fan?'on':'off'}. Cooling tank: ${water} litres.`,
   first:([heat],limit)=>[`Is the motor warmer than ${limit} degrees?`,heat>limit,'warmer than 要大于给出的温度。'],
   onYes:([,fan])=>['Is the main fan already on?',Boolean(fan),'already on 指风扇现在已经打开。','Try the second fan.','Turn on the main fan.'],
   onNo:([,,water],limit)=>[`Does the cooling tank hold fewer than ${Math.floor(limit/7)} litres?`,water<Math.floor(limit/7),'fewer than 表示少于指定的升数。','Refill the cooling tank.','Leave the tank as it is.']
 },
 {
   name:'中继灯',situations:[[0,1,26],[1,1,33],[0,0,18],[1,0,43],[1,1,30],[0,1,30],[0,0,57],[1,0,19]],
   report:([rain,cover,delay])=>`Rain: ${rain?'yes':'no'}. Aerial cover: ${cover?'closed':'open'}. Signal delay: ${delay} seconds.`,
   first:([rain,cover])=>['Is it raining while the aerial cover is open?',Boolean(rain&&!cover),'raining 和 cover is open 两项都要成立。'],
   onYes:([,,delay],limit)=>[`Did the last signal take ${limit} seconds or less?`,delay<=limit,'or less 包含刚好相等。','Close the cover and keep the signal.','Close the cover and send a shorter signal.'],
   onNo:([rain,cover])=>['Is it dry and is the aerial cover closed?',Boolean(!rain&&cover),'既要没有下雨，又要盖子关着。','Open the cover to check the aerial.','Leave the aerial cover as it is.']
 }
];
function build(spec,n,alt){
 const entry=spec.situations[n];
 const numbers=entry.map((value,index)=> alt&&value>1 ? Math.max(2,value+([2,-2,3][index])+(n%3-1)):value);
 const limit=spec.name==='电源线'?50+(alt?5:0):spec.name==='冷却线'?40-(alt?3:0):30+(alt?3:0);
 const defineLeaf=([question,answer,clue,yes,no])=>({question,answer,clue,leaves:[no,yes]});
 const [question,answer,clue]=spec.first(numbers,limit);
 const branch=[defineLeaf(spec.onNo(numbers,limit)),defineLeaf(spec.onYes(numbers,limit))];
 return {prompt:spec.report(numbers), chapter:spec.name, root:{question,answer,clue,branch},
   hint:'先答第一步，再答你走到的分支。'+clue};
}
const rounds=tests.flatMap(spec=>spec.situations.map((_,n)=>build(spec,n,false)));
const review=tests.flatMap(spec=>spec.situations.map((_,n)=>build(spec,n,true)));
function board(t,m,solved){
 const next=m.length ? t.root.branch[Number(m[0])] : t.root;
 const leaf = m.length===2 ? next.leaves[Number(m[1])] : null;
 return `<div class="relay-flow${solved?' online':''}" lang="en">
  ${m.length?`<div class="relay-history"><span>${content(t.root.question)}</span><button data-act="back:0" aria-label="修改第一步">${m[0]?'Yes':'No'}</button></div>`:''}
  ${m.length===2?`<div class="relay-history"><span>${content(next.question)}</span><button data-act="back:1" aria-label="修改第二步">${m[1]?'Yes':'No'}</button></div>`:''}
  <div class="relay-node"><span class="label">${leaf?'维修指令':'判断 '+(m.length+1)}</span>
   <strong>${content(leaf??next.question)}</strong>
   ${leaf?'':`<div class="tiles two"><button data-act="yes">Yes</button><button data-act="no">No</button></div>`}</div>
  </div>`;
}
mount({
 id:'63',title:'荒原维修电台',style:'末世工业科幻3D',skin:'relay',
 action:'读电台数据，逐步走到正确的维修决定。',check:'发出维修指令',reset:true,
 help:'上面是本次巡检的数据。每回答一个英文判断，就进入不同分支。点已选的 Yes 或 No 可以退回该步。',
 finish:'The relay station is back online.',
 rounds,review,start:()=>[],render:board,
 move(_t,m,id){return id.startsWith('back:') ? m.slice(0,Number(id.at(-1))) : [...m,id==='yes'];},
 judge(t,m){
  if(m.length!==2) return waitFor('沿流程完成两步判断，拿到一条维修指令再发出。');
  if(m[0]!==t.root.answer) return retry('第一步需要改。'+t.root.clue);
  const branch=t.root.branch[Number(m[0])];
  if(m[1]!==branch.answer) return retry('第二步需要改。'+branch.clue);
  return done('电台确认指令。'+branch.leaves[Number(m[1])]);
 }
});
