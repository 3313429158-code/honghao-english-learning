const people=[
  ['traveller','travellers','旅人'],['shopkeeper','shopkeepers','摊主'],['driver','drivers','车夫'],
  ['guard','guards','守门人'],['guest','guests','客人'],['painter','painters','画师'],
  ['child','children','孩子'],['woman','women','女士'],['man','men','男士'],['person','people','人']
];
const bags=[
  ['bag','bags','布包','◈'],['basket','baskets','竹篮','▥'],['scarf','scarves','围巾','≈'],
  ['box','boxes','木盒','▣'],['book','books','书','▤'],['umbrella','umbrellas','纸伞','◒'],
  ['bundle','bundles','包袱','◇'],['hat','hats','帽子','◠']
];
const cases=[
  [0,1,0,1],[1,1,1,2],[2,1,2,2],[3,1,3,1],
  [0,2,4,1],[1,2,5,2],[4,3,6,1],[5,2,7,1],
  [6,2,0,1],[7,2,1,2],[8,3,2,1],[9,2,3,2],
  [6,1,4,2],[2,2,5,1],[7,3,6,1],[5,1,7,2]
];
const numbers=['no','one','two','three'];
const ownerKind=(plural,word)=>!plural ? 0 : word.endsWith('s') ? 1 : 2;
const caps=text=>text.charAt(0).toUpperCase()+text.slice(1);
const clauses=[
  (owner,obj)=>caps(owner)+' left '+obj+' here. Please make a luggage tag.',
  (owner,obj)=>'The luggage clerk found '+obj+'. '+caps(owner)+' '+(owner.startsWith('one ')?'is':'are')+' the owner'+(owner.startsWith('one ')?'':'s')+'.',
  (owner,obj)=>'Please label '+obj+'. '+caps(owner)+' '+(owner.startsWith('one ')?'owns':'own')+' '+(obj.startsWith('one ')?'it':'them')+'.'
];
const explanations=[
  '物主是单数名词，在词尾加 ’s。',
  '物主是以 s 结尾的复数名词，词尾只加撇号。',
  '物主是不以 s 结尾的复数名词，词尾加 ’s。'
];
const makeOwner=(entry,count)=>{
  const plural=count>1;
  return {base:entry[plural?1:0],count,cn:entry[2]};
};
const swap=(array,index)=>array.slice(index).concat(array.slice(0,index));

export default {
  no:52,mode:'luggage',title:'古城行李挂牌处',style:'古风市井手绘',
  skill:'英语名词所有格 · 找物主、盖撇号',
  help:'先读英文认领条，选物主。再按顺序盖撇号和 s，看看木牌上写了什么。盖错可以把那一枚擦掉。',
  pairs:cases,
  make([who,count,object,quantity],variant,id){
    const ownerGroup=who<6?(who+variant*2)%6:6+(who-6+variant)%4;
    const owner=people[ownerGroup];
    const target=makeOwner(owner,count);
    const item=bags[(object+variant*3)%bags.length];
    const possessions=1+((quantity-1+variant)%2);
    const noun=item[possessions===1?0:1];
    const suffix=ownerKind(count>1,target.base)===1?"'":"'s";
    const alternate=makeOwner(owner,count===1?2:1);
    const another=makeOwner(people[(ownerGroup+3)%people.length],count);
    const claims=swap([target,alternate,another],(id+variant)%3);
    const speech=clauses[variant](numbers[count]+' '+target.base,numbers[possessions]+' '+noun);
    return {claims,claim:claims.indexOf(target),kind:ownerKind(count>1,target.base),suffix,noun,
      item:{count:possessions,cn:item[2],icon:item[3]},speech,
      prompt:[['zh-CN',variant?'换认领条回练':'英文认领条'],['en',speech]],
      hint:'先看物主有几位。单数和不以 s 结尾的复数加 ’s；已经以 s 结尾的复数只加撇号。',
      explain:'挂签成功：the '+target.base+suffix.replace("'",'’')+' '+noun+'。'+explanations[ownerKind(count>1,target.base)]};
  }
};
