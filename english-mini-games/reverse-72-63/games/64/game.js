import {mount,done,retry,waitFor} from '../../play.js';

const tools=[
 ['Wrench','扳手','tighten a loose nut'],
 ['Brush','刷子','brush away leaves'],
 ['Oil can','油壶','put a little oil on a dry axle'],
 ['Clamp','夹钳','hold a cracked part together']
];
const places=[['Gate','水闸'],['Wheel','水轮'],['Axle','轮轴'],['Chute','水槽']];
const reports=[
 ['A nut on the gate is loose. Tighten it.',0,0],['Leaves are stuck in the chute. Clear them away.',1,3],
 ['The axle is dry and squeaks when it turns. Lubricate it.',2,2],['A crack in the gate keeps getting wider. Hold the two edges together.',3,0],
 ['Clear away the leaves caught in the wheel.',1,1],['Tighten the loose nut on the wheel.',0,1],
 ['Hold the cracked chute together so it cannot split.',3,3],['A nut on the axle is loose. Tighten it before the wheel turns.',0,2],
 ['The stream cannot reach the wheel because wet leaves fill the chute.',1,3],['The axle turns, but it needs oil. The wheel itself is fine.',2,2],
 ['The gate rattles because its nut is loose. The chute is clear.',0,0],['The cracked part is the wheel, not the gate. Hold the crack together.',3,1],
 ['Tighten the loose nut on the gate, then clear the leaves from the chute.',0,0,1,3],
 ['Clear the leaves from the wheel before you put oil on the axle.',1,1,2,2],
 ['Hold the split chute together. After that, tighten the nut on the wheel.',3,3,0,1],
 ['First tighten the nut on the wheel. Next, brush the leaves off the gate.',0,1,1,0],
 ['The axle squeaks. Oil it before you repair the crack in the chute.',2,2,3,3],
 ['Brush the leaves off the gate first. Then tighten the nut on the axle.',1,0,0,2],
 ['After tightening the nut on the gate, oil the axle.',0,0,2,2],
 ['Before you fix the loose wheel nut, brush the wet leaves out of the chute.',1,3,0,1],
 ['Hold the cracked wheel together, then tighten the nut on the gate.',3,1,0,0],
 ['Once the leaves are clear of the wheel, tighten the nut on the axle.',1,1,0,2],
 ['Before you put oil on the axle, hold the cracked gate together.',3,0,2,2],
 ['Clear away the leaves in the chute. After that, hold the cracked wheel together.',1,3,3,1]
];
const variants=[
 ['A nut is loose on the wheel. Tighten the nut with a tool.',0,1],['Clear the leaves trapped against the gate.',1,0],
 ['The axle is still dry after lunch. Give it a little oil.',2,2],['The chute has split along one side. Keep it from splitting further.',3,3],
 ['After a windy night, the chute is full of old leaves.',1,3],['The nut on the gate is loose. The gate will shake until the nut is tight.',0,0],
 ['Keep the cracked wheel from coming apart.',3,1],['The gate is cracked. Hold its two edges in place.',3,0],
 ['Water reaches the wheel, but leaves keep it from turning. Brush the leaves off.',1,1],['Put oil on the axle so the wheel turns without that sound.',2,2],
 ['Tighten the nut on the axle. The wheel and gate are fine.',0,2],['The gate has a crack. The wheel does not need a tool today.',3,0],
 ['Tighten the wheel nut before you brush the leaves off the gate.',0,1,1,0],
 ['First clear the leaves from the chute. Then oil the axle.',1,3,2,2],
 ['Keep the cracked gate together before tightening the nut on the axle.',3,0,0,2],
 ['Tighten the nut on the gate, then brush the leaves out of the chute.',0,0,1,3],
 ['Oil the axle before you hold the cracked wheel together.',2,2,3,1],
 ['Once the leaves are off the wheel, tighten the nut on the gate.',1,1,0,0],
 ['Before you oil the axle, clear the leaves off the gate.',1,0,2,2],
 ['Hold the cracked chute in place. Then tighten the nut on the axle.',3,3,0,2],
 ['Tighten the nut on the wheel after you hold the cracked gate together.',3,0,0,1],
 ['Brush the leaves out of the chute before tightening the gate nut.',1,3,0,0],
 ['Take care of the cracked wheel before you oil the axle.',3,1,2,2],
 ['Brush away the leaves at the gate. After that, hold the cracked chute together.',1,0,3,3]
];
const build=([prompt,a,b,c,d],n)=>({
 prompt, plan:c===undefined?[[a,b]]:[[a,b],[c,d]], chapter:n<8?'认工具':n<12?'读故障手记':'按顺序维修',
 hint:tools[a][1]+' → '+places[b][1]+(c===undefined?'':'，然后 '+tools[c][1]+' → '+places[d][1])+'。'
});
const vacant=()=>({tool:null,log:[]});
function wheel(t,m,solved){
 const operated=m.log.map(([,i])=>i);
 return `<div class="water-rig${solved?' running':''}" aria-label="水车维修模型">
    <div class="river"></div><div class="wheel"></div><div class="chute"></div>
    ${places.map(([en,zh],i)=>`<button class="rig-part part${i}${operated.includes(i)?' worked':''}" data-act="p${i}" aria-label="${en}，${zh}">${en}</button>`).join('')}
    </div><div class="label">工具箱</div><div class="tiles repair-kit">${tools.map(([en,zh],i)=>`<button data-act="t${i}" title="${zh}" aria-pressed="${i===m.tool}">${en}</button>`).join('')}</div>
    <div class="repair-log">${m.log.length?m.log.map(([tool,part],i)=>`<button class="quiet" data-act="u${i}" aria-label="撤下第 ${i+1} 步">${i+1}　${tools[tool][0]} → ${places[part][0]}　×</button>`).join(''):'<span>选工具，再点水车零件。</span>'}
    <span>${m.log.length} / ${t.plan.length} 步</span></div>`;
}
mount({
 id:'64',title:'溪边水车医务室',style:'明亮少儿3D',skin:'mill',
 action:'找到故障，用工具把水车修到重新转起来。', check:'开闸试车',reset:true,
 help:'选工具，再点击模型上的零件。步骤按点下去的顺序写进维修单，点已写的那一步可撤回。交单后试开水闸。',
 finish:'The waterwheel can turn on its own again.',
 rounds:reports.map(build),review:variants.map(build),
 start:vacant,render:wheel,
 move(t,m,id){
  const i=Number(id[1]);
  if(id[0]==='t') return {...m,tool:m.tool===i?null:i};
  if(id[0]==='u') return {...m,log:m.log.filter((_,j)=>j!==i)};
  if(m.tool===null||m.log.length>=t.plan.length) return;
  return {tool:null,log:[...m.log,[m.tool,i]]};
 },
 judge(t,m){
  if(m.log.length<t.plan.length) return waitFor('先选工具，再点对应的零件，完成维修手记上的全部步骤。');
  const first=m.log.findIndex(([tool,part],i)=>t.plan[i][0]!==tool||t.plan[i][1]!==part);
  if(first<0) return done('试车成功。水轮转起来了。');
  const [tool,part]=m.log[first];
  const expected=t.plan[first];
  return retry('第 '+(first+1)+' 步需要调整。'+
    (tool!==expected[0]?'这个工具的作用是 '+tools[tool][2]+'。回读动词或顺序词。':
      places[part][0]+' 是'+places[part][1]+'。回读英文，看看要修的是哪一个零件。'));
 }
});
