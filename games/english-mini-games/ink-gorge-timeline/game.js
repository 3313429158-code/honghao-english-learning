export const beats=[1,2,3,4,5,6];
const longActs=[
  ['crossing the bridge','过桥'],['following the river path','沿河走'],['checking the rope','检查绳索'],
  ['folding the map','折地图'],['packing the scrolls','装卷轴'],['walking up the stairs','上石阶'],
  ['tying the boat to a post','系船'],['sketching the waterfall','画瀑布']
];
const sparks=[
  ['a bird called','鸟叫'],['a pebble fell','落石'],['the wind blew a leaf away','风吹走叶子'],
  ['a fish jumped','鱼跃出水'],['a friend waved','同伴挥手'],['a splash broke the silence','响起水花声'],
  ['one drop hit the map','雨滴落在地图上'],['a moth landed nearby','飞蛾落下']
];
const people=['Lin','Nora','Tao','Ada','Finn','Mei','Jo','Ren'];
const cases=[
  [0,0,0,2,4],[0,1,1,2,5],[0,2,2,3,5],[0,3,3,1,4],
  [1,4,4,3,5],[2,5,5,1,4],[1,6,6,2,4],[2,7,7,2,4],
  [3,2,3,2,4],[4,1,6,2,4],[5,0,4,3,5],[3,4,0,2,5],
  [4,3,7,3,5],[5,7,1,1,4],[1,0,5,3,5],[2,6,2,2,5]
];
const cap=text=>text[0].toUpperCase()+text.slice(1);
const rules=[
  {say:(name,act,event)=>'While '+name+' was '+act+', '+event+'.',when:(p,a,b)=>p>a&&p<b,
    answer:'while 引出的动作正在持续，事件落在动作段内部。'},
  {say:(name,act,event)=>cap(event)+' before '+name+' started '+act+'.',when:(p,a)=>p<a,
    answer:'before 表示在动作开始之前，事件要落在起点左边。'},
  {say:(name,act,event)=>cap(event)+' after '+name+' finished '+act+'.',when:(p,_a,b)=>p>b,
    answer:'after 表示在动作结束之后，事件要落在终点右边。'},
  {say:(name,act,event)=>name+' was '+act+' when '+event+'.',when:(p,a,b)=>p>a&&p<b,
    answer:'was doing ... when ... 表示某件事发生时，前面的动作正在进行。'},
  {say:(name,act,event)=>cap(event)+' just as '+name+' started '+act+'.',when:(p,a)=>p===a,
    answer:'just as ... started 表示就在动作开始那一刻，事件和起点同拍。'},
  {say:(name,act,event)=>cap(event)+' just as '+name+' finished '+act+'.',when:(p,_a,b)=>p===b,
    answer:'just as ... finished 表示就在动作结束那一刻，事件和终点同拍。'}
];
const numbers=['zero','one','two','three','four','five','six'];
export default {
  no:53,mode:'inktime',title:'墨峡时间轴',style:'水墨武侠',
  skill:'英语时间从句 · 比较持续动作和瞬间事件',
  help:'先读英文分镜，点出持续动作的起点和终点。再把瞬间事件放到一拍上。合乎英文关系的位置都算对。',
  pairs:cases,
  make([type,action,event,first,last],variant,id){
    const [act,actText]=longActs[(action+variant*3)%longActs.length];
    const [spark,sparkText]=sparks[(event+variant*5)%sparks.length];
    const name=people[(id+variant)%people.length];
    const windows=type===1?[[2,4],[3,5],[4,6]]:type===2?[[1,3],[1,4],[2,5]]:[[1,4],[2,5],[3,6]];
    const [start,end]=variant===0?[first,last]:windows[(id+variant)%windows.length];
    const rule=rules[type];
    const speech=name+' started '+act+' on beat '+numbers[start]+' and finished on beat '+numbers[end]+'. '+rule.say(name,act,spark);
    const allowed=beats.filter(p=>rule.when(p,start,end));
    return {start,end,allowed,actText,sparkText,speech,why:rule.answer,
      prompt:[['zh-CN',variant?'新情境回练 · 标出动作和事件':'英文分镜 · 标出动作和事件'],['en',speech]],
      hint:'先找 started 和 finished 标出动作起止。'+rule.answer,
      explain:'动作从第 '+start+' 拍到第 '+end+' 拍。'+rule.answer};
  }
};
