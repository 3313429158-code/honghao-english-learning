const acts=[
  ['stir the soup','stirring the soup','◉','stir'],
  ['chop the carrots','chopping the carrots','◆','chop'],
  ['wash the bowls','washing the bowls','◒','wash'],
  ['pack the noodles','packing the noodles','▣','pack'],
  ['wipe the counter','wiping the counter','▱','wipe'],
  ['count the coins','counting the coins','●','count'],
  ['write an order','writing an order','▤','write'],
  ['stack the plates','stacking the plates','▰','stack'],
  ['answer the phone','answering the phone','▥','phone'],
  ['catch the lid','catching the lid','◔','catch'],
  ['close the gate','closing the gate','▥','gate'],
  ['carry the basket','carrying the basket','▧','carry']
];
const orders=[
  [0,0,9,2],[1,1,8,3],[0,2,10,5],[1,0,9,6],
  [2,3,8,2],[3,4,7,5],[2,5,10,4],[3,6,11,7],
  [0,7,8,3],[3,2,4,1],[1,6,10,5],[2,1,9,0],
  [3,3,11,2],[2,4,8,6],[1,5,9,7],[0,6,10,1]
];
const grammar=[
  {form:a=>'stopped '+a[1],require:a=>null,zh:'stop doing：让正在做的动作停止。'},
  {form:(_a,b)=>'stopped to '+b[0],require:(_a,b)=>b,zh:'stop to do：暂停手头的事，去做另一件事。'},
  {form:a=>'went on '+a[1],require:a=>a,zh:'go on doing：继续刚才的同一个动作。'},
  {form:(_a,b)=>'went on to '+b[0],require:(_a,b)=>b,zh:'go on to do：接下来做另一件事。'}
];
export const cuts=[
  {label:'让原动作停下',sketch:'■',status:'原动作停下'},
  {label:'暂停，转去做别的',sketch:'⏸',status:'暂停后改做别的'},
  {label:'继续同一个动作',sketch:'▶',status:'原动作继续'},
  {label:'接着做下一件事',sketch:'➜',status:'转到下一件事'}
];
const names=['Mia','Ben','Lily','Leo','Nina','Owen','Ruby','Tom'];
const silent={id:'none',english:'No further action is shown.',icon:'—',motion:'still'};
function clip(index){
  const act=acts[index];
  return {id:index,english:act[1],icon:act[2],motion:act[3]};
}
export default {
  no:50,mode:'splice',title:'夜市动作剪辑台',style:'夸张喜剧手绘',
  skill:'英语动词搭配 · 给夜市短片剪转场',
  help:'读英文分镜，选原动作怎么接，再挑下一帧。可以先放映预览，改好后再交片。',
  pairs:orders,
  make(entry,variant,id){
    const [type,oldAction,newAction,other]=entry;
    const shift=variant*3;
    const oldIndex=(oldAction+shift)%8;
    let newIndex=(newAction+shift)%acts.length;
    if(newIndex===oldIndex)newIndex=(newIndex+1)%acts.length;
    let otherIndex=(other+shift)%acts.length;
    while(otherIndex===oldIndex||otherIndex===newIndex)otherIndex=(otherIndex+1)%acts.length;
    const a=acts[oldIndex], b=acts[newIndex], form=grammar[type];
    const person=(id+variant)%names.length;
    const name=names[person];
    const pronoun=person%2===0?'She':'He';
    const spoken=name+' was '+a[1]+'. '+pronoun+' '+form.form(a,b)+'.';
    const frames=[clip(oldIndex),clip(newIndex),clip(otherIndex),silent];
    const spin=(id+variant)%frames.length;
    const available=frames.slice(spin).concat(frames.slice(0,spin));
    const need=form.require(a,b);
    const after=need===null?'none':need===a?oldIndex:newIndex;
    return {name,first:clip(oldIndex),available,cut:type,after,speech:spoken,
      prompt:[['zh-CN',variant?'夜市短片 · 新分镜回练':id<4?'第一幕 · stop':'夜市分镜 · 看清动作转场'],['en',spoken]],
      hint:form.zh+' 英文只交代了哪个动作，就给哪个动作安排镜头。',
      explain:form.zh+(after==='none'?'原文只说明原动作停下，后一帧留空。':'后一帧是 '+acts[after][1]+'。') };
  }
};
