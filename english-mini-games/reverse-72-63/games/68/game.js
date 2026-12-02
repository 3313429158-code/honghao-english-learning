import {mount,done,retry,swap} from '../../play.js';

const side=['left','centre','right'];
const size=['small','medium-sized','large'];
const sideCN=['左边','正中','右边'];
const sizeCN=['小','中','大'];
const positions=[72,50,28];
const scaling=[.60,.85,1.15];
const objects=['a hare','an owl','a fir tree'];
const labels=['野兔','猫头鹰','冷杉树'];
const sequences = [
  [0,0,1],[0,1,0],[0,2,2],[1,2,1],[1,0,2],[1,1,0],[2,0,0],[2,1,2],
  [2,2,0],[0,0,2],[0,2,1],[1,0,1],[1,1,2],[2,1,0],[2,0,2],[0,1,2],
  [0,2,0],[0,1,1],[1,0,0],[1,2,2],[1,1,1],[2,0,1],[2,2,1],[2,2,2]
];
function project([object,place,scale],n,alt){
  object=(object+Number(alt))%3;
  place=(place+Number(alt))%3;
  scale=(scale+Number(alt)*2)%3;
  const move = n>=16 ? [0,1,2].find(i=>i!==place && i!==1) ?? 0 : null;
  const baseScale = n>=16 ? (scale===2 ? 1 : scale+1) : (n+1)%3;
  const shortName=objects[object].replace(/^an? /,'');
  const location=place===1?'in the centre':'on the '+side[place];
  const prompt = n<8
    ? 'Make a '+size[scale]+' '+shortName+' shadow '+location+' of the screen.'
    : n<16 ? 'Put the '+shortName+' on the screen. Its shadow should be '+size[scale]+' and '+location+'.'
    : 'Move the '+shortName+'’s shadow from the '+side[move]+' to the '+side[place]+'. Make it one size '+(scale>baseScale?'larger':'smaller')+' than it is now.';
  const start = n>=16 ? [object, 2-move, baseScale] : [(object+1)%3, (place+1)%3, baseScale];
  return {object,place,scale,prompt,start,chapter:n<8?'幕布位置':n<16?'大小与位置':'比较影子',hint:'目标是'+sizeCN[scale]+'号'+labels[object]+'影子，落在幕布'+sideCN[place]+'。试试把灯往反方向拨。'};
}
mount({
  id:'68',title:'月幕叠影师',style:'欧式剪影童话',skin:'silhouette',
  action:'把英文影戏单变成幕布上的剪影。',check:'开演',reset:true,
  help:'先选剪影板。灯往左拨，影子到右边。让剪影板靠近灯，影子会变大。',
  finish:'The last shadow leaves the stage.',
  rounds:sequences.map((seq,n)=>project(seq,n,false)),review:sequences.map((seq,n)=>project(seq,n,true)),
  start:t=>[...t.start],
  render(_t,m,solved){
    const [object,lamp,scale]=m;
    return `<div class="shadow-stage${solved?' shadow-show':''}" style="--spot:${positions[lamp]}%;--figure-size:${scaling[scale]}">
      <div class="shadow-screen"><i class="cutout cutout-${object}"></i></div><div class="shadow-ruler"><span>左</span><span>中</span><span>右</span></div></div>
      ${[['剪影板',labels],['拨动灯的位置',['左灯','中灯','右灯']],['移动剪影板',['离灯远','在中间','靠近灯']]].map(([field,options],i)=>`<div class="label">${field}</div><div class="tiles three">${options.map((name,j)=>`<button data-act="${i}${j}" aria-pressed="${m[i]===j}">${name}</button>`).join('')}</div>`).join('')}`;
  },
  move:(_t,m,id)=>swap(m,Number(id[0]),Number(id[1])),
  connect(area,state){
    area.addEventListener('click',event=>{
      const previousButton=event.target.closest('[data-act]');
      const id=previousButton?.dataset.act;
      if(!id||state.locked||matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const from=previousButton.parentElement?.querySelector('[aria-pressed=true]')?.dataset.act[1];
      if(from===undefined||from===id[1]) return;
      const figure=area.querySelector('.cutout');
      if(id[0]==='1'){
        figure.animate([{left:positions[from]+'%'},{left:positions[id[1]]+'%'}],{duration:245,easing:'ease-out'});
      } else if(id[0]==='2') {
        figure.animate([from,id[1]].map(i=>({transform:'translateX(-50%) scale('+scaling[i]+')'})),{duration:220});
      } else {
        figure.animate([{opacity:.45},{opacity:1}],{duration:190});
      }
    });
  },
  judge(t,m){
    if(m[0]!==t.object) return retry('影子角色需要换一张剪影板。');
    if(2-m[1]!==t.place) return retry('影子落点和英文方向不同。试试从另一边打光。');
    if(m[2]!==t.scale) return retry('对照画面和题目。影子太'+(m[2]>t.scale?'大':'小')+'了。');
    return done('幕布上的位置和大小都对了。');
  }
});
