export const colors = [
  {id:'red',en:'red',cn:'朱红'},{id:'indigo',en:'indigo',cn:'靛蓝'},
  {id:'gold',en:'gold',cn:'姜黄'},{id:'green',en:'green',cn:'石绿'}
];

const markets = [
  [['Tea','茶摊'],['Kite','风筝摊'],['Toy','玩具摊'],['Drum','鼓摊'],['Fan','扇子摊'],['Snack','点心摊']],
  [['Rice','米摊'],['Book','书摊'],['Hat','帽子摊'],['Fruit','水果摊'],['Flower','花摊'],['Lantern','灯笼摊']],
  [['Soup','汤摊'],['Wool','毛线摊'],['Pear','梨子摊'],['Puppet','木偶摊'],['Seed','种子摊'],['Bun','包子摊']]
];
const all = 'Give every stall a flag.';
const flagPhrase = color => (color === 'indigo' ? 'an ' : 'a ') + color + ' flag';
const flagCount = (flags,color)=>flags.filter(flag=>flag===color).length;
const allFlags = flags=>flags.every(Boolean);
const only = (flags,...palette)=>flags.every(flag=>!flag||palette.includes(flag));
const rule=(english,hint,passes)=>({english,hint,passes});
const named=name=>'the '+name.toLowerCase()+' stall';
const numeral={1:'one',2:'two',3:'three',4:'four'};
const allRule = () => rule(all,'每个摊位都得挂旗，检查有没有空摊位。',allFlags);
const exact=(color,n)=>rule('Use exactly '+numeral[n]+' '+color+' '+(n===1?'flag.':'flags.'),
  'exactly '+numeral[n]+' 是恰好 '+n+' 面。检查 '+color+' 旗的数量。',flags=>flagCount(flags,color)===n);
const least=(color,n)=>rule('Use at least '+numeral[n]+' '+color+' '+(n===1?'flag.':'flags.'),
  'at least '+numeral[n]+' 是至少 '+n+' 面。检查 '+color+' 旗的数量。',flags=>flagCount(flags,color)>=n);
const most=(color,n)=>rule('Use at most '+numeral[n]+' '+color+' '+(n===1?'flag.':'flags.'),
  'at most '+numeral[n]+' 是至多 '+n+' 面。检查 '+color+' 旗的数量。',flags=>flagCount(flags,color)<=n);
const onlyRule=(a,b)=>rule('The only colors you may use are '+a+' and '+b+'.',
  'only 限定可用的颜色。检查有没有挂其他颜色。',flags=>only(flags,a,b));
const no=color=>rule('Use no '+color+' flags.','no '+color+' flags 表示一面 '+color+' 旗也不能挂。',flags=>flagCount(flags,color)===0);
const leave=(names,index)=>rule('Give every stall except '+named(names[index])+' a flag. Leave that stall without a flag.',
  'except 把 '+names[index]+' 摊排除在外。这个摊位留空，其他摊位都挂旗。',flags=>flags.every((flag,i)=>i===index?!flag:Boolean(flag)));
const fixed=(names,index,color)=>rule('Give '+named(names[index])+' '+flagPhrase(color)+'.',
  '核对摊名和颜色。'+names[index]+' 摊需要 '+color+' 旗。',flags=>flags[index]===color);
const mustDiffer=(names,i,j)=>rule('The flags at '+named(names[i])+' and '+named(names[j])+' must be different colors.',
  'different colors 表示这两个摊位的旗色要不同。',flags=>Boolean(flags[i]&&flags[j]&&flags[i]!==flags[j]));
const either=(names,i,j,color)=>rule('Give '+flagPhrase(color)+' to either '+named(names[i])+' or '+named(names[j])+', but not both.',
  'either…or… but not both 表示点名的两个摊位中，恰好一个挂这种旗。',flags=>(flags[i]===color)!==(flags[j]===color));

const cases=[
 ({a,b})=>[allRule(),exact(a,2),onlyRule(a,b)],
 ({a,b})=>[allRule(),exact(a,3),onlyRule(a,b)],
 ({a,b})=>[allRule(),least(a,2),onlyRule(a,b)],
 ({a,b})=>[allRule(),most(a,2),onlyRule(a,b)],
 ({a,c})=>[allRule(),least(a,2),no(c)],
 ({a,b,c})=>[allRule(),least(a,2),most(b,1),no(c)],
 ({a,b,c})=>[allRule(),exact(a,2),exact(b,2),no(c)],
 ({a,b,names,i})=>[allRule(),fixed(names,i,b),exact(a,2),onlyRule(a,b)],
 ({a,b,names,i})=>[leave(names,i),exact(a,2),onlyRule(a,b)],
 ({a,b,names,i})=>[leave(names,i),most(a,2),least(b,2),onlyRule(a,b)],
 ({a,b,names,i,j})=>[leave(names,i),fixed(names,j,a),exact(a,3),onlyRule(a,b)],
 ({a,b,names,i,j})=>[allRule(),mustDiffer(names,i,j),exact(a,3),onlyRule(a,b)],
 ({a,b,names,i,j})=>[allRule(),either(names,i,j,a),exact(a,2),onlyRule(a,b)],
 ({a,c,names,i,j})=>[allRule(),either(names,i,j,a),exact(a,2),no(c)],
 ({a,b,c,names,i,j})=>[allRule(),fixed(names,i,c),mustDiffer(names,i,j),least(a,2),most(b,2)],
 ({a,b,names,i,j,k})=>[leave(names,k),either(names,i,j,a),exact(a,2),onlyRule(a,b)]
];

export default {
  no:47,mode:'pennant',title:'庙会挂旗令',style:'民俗装饰漫画',
  skill:'英语数量限定词 · 读告示布置六个摊位',
  help:'先选旗色，再点摊位挂旗。同一种旗色可以用多次。可以改颜色或收起旗子。满足告示上的每条条件，就能开场。',
  pairs:cases,
  make(build,variant,id){
    const stalls=markets[variant];
    const names=stalls.map(([en])=>en);
    const rotate=(id+variant)%colors.length;
    const [a,b,c]=[0,1,2].map(offset=>colors[(rotate+offset)%colors.length].id);
    const i=(id+variant)%names.length;
    const j=(i+2)%names.length;
    const k=(i+4)%names.length;
    const rules=build({a,b,c,names,i,j,k});
    return {
      stalls,rules,prompt:[['zh-CN',variant?'换一条街，重新读告示':id<4?'开场挂旗':id<11?'细看数量':'巡查指定摊位'],...rules.map(item=>['en',item.english])],
      speech:rules.map(item=>item.english).join(' '),
      hint:'旗色 red 红、indigo 靛蓝、gold 金黄、green 绿。every 每一个，exactly 恰好，at least 至少，at most 至多，except 除外。',
      explain:'所有告示条件均已满足，庙会开场！'
    };
  }
};
