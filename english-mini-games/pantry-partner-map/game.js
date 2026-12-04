const people=[
  ['Mia','米娅','she'],['Ben','本','he'],['Ruby','露比','she'],['Leo','利奥','he'],
  ['Nina','妮娜','she'],['Tom','汤姆','he'],['Lily','莉莉','she'],['Owen','欧文','he']
];
const acts=[
  ['made tea for','泡茶'],['wrote a note for','写便笺'],['took care of','照顾'],
  ['took a photo of','拍照'],['made lunch for','做午餐'],['brought a cup for','拿杯子'],
  ['drew a picture of','画像'],['chose a badge for','选名牌'],['found a seat for','找座位'],
  ['saved a biscuit for','留饼干'],['bought a snack for','买点心'],['packed a lunch for','打包午餐']
];
const jobs=[
  [0,0,1,3,0],[1,2,3,5,1],[0,4,5,7,4],[1,6,7,1,7],
  [2,2,5,0,8],[3,1,0,7,0],[2,7,4,2,6],[3,4,3,0,1],
  [0,1,6,3,3],[1,3,0,7,5],[2,5,2,6,10],[3,6,7,1,4],
  [0,0,3,4,9],[1,2,7,5,11],[2,4,1,2,0],[3,7,6,3,8]
];
const unit=['互相帮忙','各做各的','给自己帮个忙','给另一个人帮忙'];
const hints=[
  'each other 表示相互。两个人都要发出一条线，分别指向另一个人。',
  'themselves 表示他们自己。每个人分别发出一条指回自己的线。',
  'himself 和 herself 指主语本人。起点和终点是同一个人。',
  'him 或 her 指前一句里刚提到的人。先认准第二句的主语，再找接收者。'
];
const groupObjects = {'a note':'notes','a photo':'photos','a cup':'cups','a picture':'pictures',
  'a badge':'badges','a seat':'seats','a biscuit':'biscuits','a snack':'snacks','a lunch':'lunches'};
function family(type,work,a,b){
  const groupWork=work.replace(/a (?:note|photo|cup|picture|badge|seat|biscuit|snack|lunch)\b/,word=>groupObjects[word]);
  const subject=a[0],other=b[0],female=a[2]==='she',friend=b[2]==='she';
  if(type<2)return subject+' and '+other+' '+groupWork+' '+(type===0?'each other.':'themselves.');
  if(type===2)return subject+' '+work+' '+(female?'herself.':'himself.');
  return other+' arrived early. '+subject+' '+work+' '+(friend?'her.':'him.');
}
export default {
  no:51,mode:'partner',title:'午休互助线',style:'笔刷线条日常',
  skill:'英语代词 · each other 和反身代词',
  help:'先读故事。在线板上点一个起点，再点一个终点。如果动作指向自己，就把线连回同一个人。连完所有动作再交图。',
  pairs:jobs,
  make([type,ai,bi,ci,job],variant,id){
    const move=variant*3;
    const [a,b,c]=[ai,bi,ci].map(index=>people[(index+move)%people.length]);
    const act=acts[(job+variant*5)%acts.length];
    const base=[a,b,c];
    const spin=(id+variant)%3;
    const roster=base.slice(spin).concat(base.slice(0,spin));
    const from=roster.indexOf(a), other=roster.indexOf(b);
    const answer=type===0?[[from,other],[other,from]]:type===1?[[from,from],[other,other]]:type===2?[[from,from]]:[[from,other]];
    const speak=family(type,act[0],a,b);
    return {type,roster,answer,speech:speak,act:act[1],
      prompt:[['zh-CN',(variant?'换情境回练 · ':'')+'只连「'+act[1]+'」这项动作。'],['en',speak]],
      hint:hints[type],
      explain:unit[type]+'。图里的动作方向和英文故事一致。'};
  }
};
