const properties = [
  {id:'color',labels:['blue','red'],ask:'Is it red?',verb:'is'},
  {id:'handle',labels:['straight handle','curved handle'],ask:'Does it have a curved handle?',verb:'does'},
  {id:'size',labels:['small','large'],ask:'Is it large?',verb:'is'},
  {id:'tag',labels:['no tag','yellow tag'],ask:'Does it have a yellow tag?',verb:'does'}
];
const descriptors=[
  ['桥边失物台',0,1,2,0],['老屋檐',0,2,3,1],['石板码头',1,3,0,2],['早市巷口',2,3,1,3],
  ['车站长凳',0,3,1,2],['邮局门廊',1,2,3,3],['公园南门',0,1,2,1],['画房入口',2,3,0,0],
  ['书铺窗边',1,3,2,0],['红砖车棚',0,2,1,3],['戏台后台',0,3,2,0],['新桥出入口',1,2,0,1],
  ['茶摊拱廊',1,3,0,1],['钟楼雨棚',0,1,3,3],['雨后月台',0,3,1,0],['长巷末站',2,3,0,2]
];
function rotate(items,shift){
  return items.slice(shift).concat(items.slice(0,shift));
}
export function reply(question,yes) {
  if(question.verb==='does')return yes?'Yes, it does.':"No, it doesn't.";
  return yes?'Yes, it is.':"No, it isn't.";
}
export function matching(task,asked){
  return task.umbrellas.map((_,i)=>i).filter(i=>asked.every(q=>task.umbrellas[i][q]===task.umbrellas[task.target][q]));
}

export default {
  no:48,mode:'umbrella',title:'雨巷找伞处',style:'极简线描',
  skill:'英语一般疑问句 · 提问、听答、排除',
  help:'先看四把伞有哪些差别。问失主最多两句英文，根据 Yes 或 No 划掉不符合的伞，留下唯一一把再归还。',
  pairs:descriptors,
  make(entry,variant,id){
    const [place,first,second,extra,goal]=entry;
    const a=(first+variant)%4,b=(second+variant)%4,c=(extra+variant)%4;
    const spared=[0,1,2,3].find(q=>q!==a&&q!==b&&q!==c);
    const comb=[
      [0,0],[0,1],[1,0],[1,1]
    ];
    const all=comb.map(([x,y],i)=>{
      const item=[0,0,0,0];
      item[a]=x;
      item[b]=y;
      item[c]=id<4 ? variant%2 : id<9 ? Number(i===(id+variant)%4) : x;
      item[spared]=id<6 ? 0 : id<12 ? y : x^y;
      return item;
    });
    const goalIndex=(goal+variant*3)%4;
    const shift=(id*3+variant)%4;
    const umbrellas=rotate(all,shift);
    const target=umbrellas.indexOf(all[goalIndex]);
    const questions=properties;
    const feature=properties.map(({labels},q)=>labels[umbrellas[target][q]]);
    const stage=id<4?'看出哪一问能排除更多':id<10?'避免问重复的特征':'两句都要有用';
    return {
      place,umbrellas,target,questions,
      prompt:[['zh-CN',(variant?'回练 · ':'')+place+' · '+stage],['en','“I left my umbrella here. Can you find it? You may ask me up to two questions.”']],
      speech:'I left my umbrella here. Can you find it? You may ask me up to two questions.',
      hint:'先比较哪项特征能分开较多的候选伞。问颜色和大小用 Is it…?，问把手和挂牌用 Does it have…?。No 也能用来排除。',
      explain:'这把伞与问到的线索完全相符。第 '+(target+1)+' 把伞：'+feature.join(' · ')+'。'
    };
  }
};
