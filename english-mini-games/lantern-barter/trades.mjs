export const chapters=['街口试换','巷里接力','两条路都通','灯会长单'];
export const goods = {
  bell:'小铃铛', ribbon:'丝带', fan:'折扇', lantern:'花灯',
  basket:'篮子', jar:'陶罐', scarf:'围巾', comb:'木梳',
  cup:'小杯子', button:'木扣', kite:'风筝', shell:'贝壳',
};
export const boothNames=['灯架摊','木作摊','陶器摊','绣布摊','香囊摊'];
const english = names => names.map(name=>'a '+name).join(' or ');
const chinese = names => names.map(name=>goods[name]).join('或');
const phrase = (kind,take,give,extra) => {
  const item='a '+give, ask=english(take), inChinese=chinese(take), out=goods[give];
  const lines=[
    [`I'll trade ${item} for ${ask}.`,`我拿${out}换${inChinese}。`, 'trade A for B · 拿 A 换 B'],
    [`Can you bring me ${ask}? I can give you ${item} in return.`,`你能带${inChinese}给我吗？我回给你${out}。`, 'bring me 是对方要的，in return 后面是对方给的'],
    [`I have ${item} to spare. You can have it if you give me ${ask}.`,`我有多余的${out}。你给我${inChinese}，就能拿走它。`, 'if you give me 后面是交换条件'],
    [`I don't need a ${extra}. I'm looking for ${ask}. I'll give you ${item} for it.`,`我不需要${goods[extra]}，我在找${inChinese}。我会拿${out}来换。`, "don't need 后面的物品要排除，looking for 后面才是想要的"],
    [`You can have my ${give} in exchange for ${ask}.`,`拿${inChinese}来，就能换走我的${out}。`, 'in exchange for 后面是你要拿去换的物品'],
    [`I'm looking for ${ask}. Would you take ${item} for it?`,`我在找${inChinese}。你肯拿它换我的${out}吗？`, 'looking for 后面是摊主想要的物品'],
    [`I won't part with my ${give} unless you bring me ${ask}.`,`除非你带来${inChinese}，不然我不会给你我的${out}。`, "unless 后面是让摊主愿意给出的条件"],
    [`I'll swap my ${give} for ${ask}. Just one is enough.`,`我用自己的${out}换${inChinese}，拿其中一件就够了。`, 'swap A for B · 用 A 换 B，one is enough 表示只需一件'],
  ];
  const [en,zh,tip]=lines[kind];
  return {en,zh,tip};
};

// Each exchange has one outgoing item. Integers point into a mission's item list.
const layouts = [
  [[[0],1],[[1],4],[[0],5]],
  [[[1],4],[[0],5],[[0],1]],
  [[[0],1],[[1],4],[[5],6]],
  [[[5],6],[[1],4],[[0],1]],
  [[[0],1],[[0],5],[[1],4],[[5],6]],
  [[[1],4],[[0],1],[[0],5],[[5],6]],
  [[[0],1],[[1],2],[[2],4],[[0],5]],
  [[[1],2],[[0],5],[[2],4],[[0],1]],
  [[[0],1],[[1],2],[[2],4],[[1],5]],
  [[[1],5],[[0],1],[[2],4],[[1],2]],
  [[[0],1],[[1],2],[[2],4],[[0],5],[[5],6]],
  [[[5],6],[[0],5],[[1],2],[[0],1],[[2],4]],
  [[[0],1],[[0],5],[[1,5],2],[[2],4]],
  [[[0],5],[[2],4],[[0],1],[[1,5],2]],
  [[[0],1],[[0],5],[[1,5],2],[[2],4],[[1],6]],
  [[[2],4],[[1,5],2],[[0],5],[[0],1],[[5],6]],
  [[[0],1],[[0],5],[[1,5],2],[[2],4],[[2],6]],
  [[[0],5],[[2],6],[[2],4],[[0],1],[[1,5],2]],
  [[[0],1],[[1],2],[[2],3],[[3],4],[[1],5]],
  [[[1],5],[[2],3],[[0],1],[[3],4],[[1],2]],
  [[[0],1],[[1,5],2],[[2],3],[[3],4],[[1],5]],
  [[[1],5],[[1,5],2],[[0],1],[[3],4],[[2],3]],
  [[[0],1],[[1],2],[[2],3],[[3],4],[[0],5]],
  [[[3],4],[[0],5],[[1],2],[[0],1],[[2],3]],
];

const cases = [
  ['开张的第一盏灯','button ribbon basket comb lantern fan cup'],
  ['风筝架的铃声','comb cup ribbon shell bell basket scarf'],
  ['绣坊的扇面','shell scarf jar bell fan button lantern'],
  ['烛台旁的贝壳','bell jar button scarf shell kite basket'],
  ['蓝棚下的围巾','ribbon basket cup comb scarf fan button'],
  ['补好木偶衣服','kite shell bell lantern button jar comb'],
  ['借个篮子装鲜花','cup comb ribbon lantern basket kite bell'],
  ['暖灯前的风筝','shell fan jar comb kite bell button'],
  ['小鹿的铃铛','button scarf cup jar bell ribbon lantern'],
  ['给戏台一把折扇','jar ribbon basket kite fan cup scarf'],
  ['雨过后的围巾','bell button shell comb scarf basket fan'],
  ['红棚里的小陶罐','fan kite comb button jar ribbon lantern'],
  ['舞队缺一条丝带','lantern bell cup basket ribbon shell kite'],
  ['陶匠要一把木梳','shell fan basket jar comb scarf button'],
  ['碧蓝的小杯子','button scarf bell fan cup kite ribbon'],
  ['挂在戏门前的花灯','comb shell fan ribbon lantern cup basket'],
  ['湖边摊主的贝壳','cup jar button comb shell lantern scarf'],
  ['缝衣匠的四孔木扣','kite basket bell shell button ribbon comb'],
  ['巡游领队的铃铛','fan comb ribbon scarf bell jar cup'],
  ['临行的风筝','ribbon jar cup shell kite fan basket'],
  ['留给织女的篮子','cup button scarf lantern basket bell shell'],
  ['花市门口的红纸灯','scarf bell comb jar lantern shell fan'],
  ['彩棚下的折扇','basket shell kite ribbon fan jar button'],
  ['庆典收市前的陶罐','lantern cup ribbon comb jar scarf bell'],
];

function makeBoard(id,variant) {
  const [title,words]=cases[id];
  const items=variant ? cases[(id+11)%cases.length][1].split(' ') : words.split(' ');
  const chapter=Math.floor(id/6);
  const choices=variant ? layouts[chapter*6+(id+3)%6] : layouts[id];
  const stations=choices.map(([needs,result],i)=>{
    const take=needs.map(index=>items[index]);
    const give=items[result];
    const extra=items.find(goods=>!take.includes(goods)&&goods!==give);
    const kind=take.length>1 ? ((id+i+Number(variant))%2===0?7:0) :
      (id+2*i+Number(variant)*3+chapter)%(chapter===0?3:7);
    return {id:i,name:boothNames[(i+id+Number(variant)*2)%boothNames.length],take,give,...phrase(kind,take,give,extra)};
  });
  return {title:variant?'换货回练 · '+goods[items[4]]:title,initial:items[0],target:items[4],stations};
}

export const contracts=cases.map((_,id)=>({
  id,chapter:Math.floor(id/6),
  boards:[makeBoard(id,false),makeBoard(id,true)],
}));

export function stillPossible(board,item,used) {
  if (item===board.target) return true;
  return board.stations.some(stall=>!used.includes(stall.id)&&stall.take.includes(item)
    &&stillPossible(board,stall.give,[...used,stall.id]));
}
