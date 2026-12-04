const shelves=[
  {word:'basket',cn:'竹篮',shapes:['round','oval'],materials:['bamboo','wicker']},
  {word:'bowl',cn:'碗',shapes:['round','square'],materials:['clay','wooden']},
  {word:'box',cn:'盒子',shapes:['square','rectangular'],materials:['wooden','metal']},
  {word:'tray',cn:'托盘',shapes:['oval','rectangular'],materials:['wooden','bamboo']}
];
const groups={
  size:{en:'Size',cn:'大小',values:['small','large']},
  age:{en:'Age',cn:'新旧',values:['old','new']},
  shape:{en:'Shape',cn:'形状'},
  color:{en:'Colour',cn:'颜色',values:['red','green','yellow','blue']},
  material:{en:'Material',cn:'材质'}
};
const cases=[
  [1,['size','shape','color'],[0,0,0]],[0,['size','color'],[1,1]],[2,['shape','color','material'],[1,2,1]],[3,['size','material'],[0,1]],
  [0,['size','shape','material'],[0,1,0]],[1,['shape','color'],[1,3]],[2,['size','color','material'],[1,0,0]],[3,['size','shape','color'],[0,0,3]],
  [0,['age','color','material'],[0,0,1]],[1,['size','age','color'],[1,1,1]],[2,['size','age','material'],[0,0,1]],[3,['age','color'],[1,2]],
  [2,['age','color','material'],[1,3,0]],[3,['size','age','color'],[0,1,1]],[0,['size','color','material'],[1,3,0]],[1,['age','color','material'],[0,2,0]]
];
const loop=(array,start)=>array.slice(start).concat(array.slice(0,start));
const shifted=(list,index,span)=>(index+span)%list.length;
export const phrase=(words,noun)=>{
  const article=words[0]&&/^[aeiou]/.test(words[0])?'an':'a';
  return [article,...words,noun].join(' ');
};
export default {
  no:54,mode:'basket',title:'秋溪篮签铺',style:'乡野国画',
  skill:'英语形容词顺序 · 看特征、挑器物、串篮签',
  help:'英文清单里的特征是分开列的。先从货架选对器物，再按自然的英文顺序把词串起来。',
  pairs:cases,
  make([shelfIndex,fields,raw],variant,id){
    const shelf=shelves[(shelfIndex+variant)%shelves.length];
    const options=key=>key==='shape'?shelf.shapes:key==='material'?shelf.materials:groups[key].values;
    const values=Object.fromEntries(fields.map((key,i)=>[key,options(key)[shifted(options(key),raw[i],variant)]]));
    const order=fields.map(key=>values[key]);
    const first=(id+variant)%fields.length;
    const second=(first+1)%fields.length;
    const altered=i=>{
      const key=fields[i];
      const choices=options(key);
      return {...values,[key]:choices[shifted(choices,choices.indexOf(values[key]),1)]};
    };
    const items=loop([values,altered(first),altered(second)],(id+variant)%3).map(active=>({active,noun:shelf.word,cn:shelf.cn}));
    const cardFields=loop(fields.slice().reverse(),(id+variant)%fields.length);
    if(cardFields.every((key,i)=>key===fields[i]))cardFields.push(cardFields.shift());
    const traits=cardFields.map(key=>groups[key].en+': '+values[key]);
    const words=loop(order.slice().reverse(),(id+variant)%order.length);
    if(words.join(' ')===order.join(' '))words.push(words.shift());
    const keyOrder=fields.map(key=>groups[key].cn).join(' → ');
    return {shelf,items,target:items.findIndex(item=>item.active===values),order,words,cardFields,
      prompt:[['zh-CN',variant?'换货架回练':'英文器物清单'],['en','Item: '+shelf.word],['en',traits.join(' · ')]],
      speech:'Item: '+shelf.word+'. '+traits.join('. ')+'.',
      hint:'先读清单的每一项，再串词。这里的常用顺序是 '+keyOrder+' → 名词。',
      explain:'这张篮签写作 '+phrase(order,shelf.word)+'。顺序：'+keyOrder+' → 名词。'};
  }
};
