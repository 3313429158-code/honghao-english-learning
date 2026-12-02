const groups=[
  {name:"身边家人",title:"从身边的家人开始",guide:"每次都从线轴当前所在的人出发。mother 是妈妈，brother 是兄弟，sister 是姐妹。"},
  {name:"祖辈小径",title:"往上一代找一找",guide:"读到 my mother's mother，先找妈妈，再找妈妈的妈妈，也就是外婆。"},
  {name:"表亲支线",title:"顺着家谱找到亲属",guide:"aunt、uncle、cousin、niece 和 nephew 可以沿着父母、兄弟姐妹和孩子的关系推出来。"},
  {name:"换位故事",title:"谁在说 I？",guide:"换人说 I 时，my 指新说话的人。从上一段的终点继续穿下一段线。"}
];
const rows=[
  ["gm","gf","pm","pf"],
  ["aunt","mom","dad","uncle"],
  ["cousinL","daughter","son","cousinR"]
];
const profile={
  gm:["f",[],"gf"], gf:["m",[],"gm"], pm:["f",[],"pf"], pf:["m",[],"pm"],
  aunt:["f",["gm","gf"]],mom:["f",["gm","gf"],"dad"],dad:["m",["pm","pf"],"mom"],uncle:["m",["pm","pf"]],
  cousinL:["f",["aunt"]],daughter:["f",["mom","dad"]],son:["m",["mom","dad"]],cousinR:["m",["uncle"]]
};
const names=[
  ["Ada","Hugh","Iris","Leon","Faye","Maya","Noah","Owen","Ava","Tia","Ben","Kai"],
  ["Ruth","Finn","Nina","Jack","Cora","Lily","Adam","Luke","Mia","Zoe","Leo","Max"],
  ["June","Theo","Rosa","Hank","Dora","Nora","Evan","Paul","Ivy","Ella","Liam","Hugo"],
  ["Edna","Carl","Wren","Troy","Lena","Vera","Eric","Joel","Luna","Rita","Ryan","Jude"]
];
const chinese={
  mother:"妈妈",father:"爸爸",sister:"姐妹",brother:"兄弟",daughter:"女儿",son:"儿子",wife:"妻子",husband:"丈夫",
  grandmother:"祖母或外祖母",grandfather:"祖父或外祖父",aunt:"姑姑、姨妈等",uncle:"叔伯、舅舅等",cousin:"堂表兄弟姐妹",
  niece:"侄女或外甥女",nephew:"侄子或外甥",grandson:"孙子或外孙",granddaughter:"孙女或外孙女"
};
const pairs=[
 [
  [["son","mother daughter"],["daughter","father son"]],
  [["cousinL","mother sister"],["cousinR","father brother"]],
  [["mom","son sister"],["dad","daughter brother"]],
  [["daughter","brother father"],["son","sister mother"]],
  [["dad","wife son"],["mom","husband daughter"]],
  [["aunt","sister husband"],["uncle","brother wife"]],
  [["son","father wife"],["daughter","mother husband"]],
  [["aunt","daughter mother sister"],["uncle","son father brother"]]
 ],
 [
  [["son","mother mother"],["daughter","father father"]],
  [["daughter","father mother"],["son","mother father"]],
  [["cousinL","mother father wife"],["cousinR","father mother husband"]],
  [["son","father brother father"],["daughter","mother sister mother"]],
  [["mom","father wife"],["dad","mother husband"]],
  [["cousinL","mother sister mother"],["cousinR","father brother father"]],
  [["daughter","mother mother husband"],["son","father father wife"]],
  [["son","sister mother father"],["daughter","brother father mother"]]
 ],
 [
  [["son","mother sister daughter"],["daughter","father brother son"]],
  [["cousinL","mother sister son"],["cousinR","father brother daughter"]],
  [["uncle","brother daughter"],["aunt","sister son"]],
  [["mom","sister daughter"],["dad","brother son"]],
  [["aunt","sister daughter brother"],["uncle","brother son sister"]],
  [["son","father brother son"],["daughter","mother sister daughter"]],
  [["cousinL","mother sister daughter"],["cousinR","father brother son"]],
  [["daughter","brother mother sister"],["son","sister father brother"]]
 ],
 [
  [["gm","daughter:aunt daughter mother sister"],["pf","son:uncle son father brother"]],
  [["son","mother sister father wife"],["daughter","father brother mother husband"]],
  [["pm","son:dad wife sister daughter"],["gf","daughter:mom husband brother son"]],
  [["cousinR","father brother wife daughter"],["cousinL","mother sister husband son"]],
  [["mom","daughter brother father mother"],["dad","son sister mother father"]],
  [["aunt","sister husband father wife"],["uncle","brother wife mother husband"]],
  [["pf","son:dad daughter mother sister daughter"],["gm","daughter:mom son father brother son"]],
  [["son","father father wife son:uncle son"],["daughter","mother mother husband daughter:aunt daughter"]]
 ]
];

const ids=rows.flat();
const children=id=>ids.filter(x=>profile[x][1].includes(id));
const siblings=id=>ids.filter(x=>x!==id&&profile[id][1].length&&profile[x][1].some(parent=>profile[id][1].includes(parent)));
function connections(id){
  return [...profile[id][1],...children(id),...siblings(id),...(profile[id][2]?[profile[id][2]]:[])];
}
function direct(id,relation){
  const sex={mother:"f",father:"m",sister:"f",brother:"m",daughter:"f",son:"m",wife:"f",husband:"m"}[relation];
  const targets=relation==="mother"||relation==="father"?profile[id][1]:
    relation==="sister"||relation==="brother"?siblings(id):
    relation==="daughter"||relation==="son"?children(id):
    profile[id][2]?[profile[id][2]]:[];
  return targets.filter(x=>profile[x][0]===sex);
}
function labelKinship(from,to){
  for(const role of ["mother","father","sister","brother","daughter","son","wife","husband"])if(direct(from,role).includes(to))return role;
  const parents=profile[from][1];
  const gender=profile[to][0];
  if(parents.flatMap(id=>profile[id][1]).includes(to))return gender==="f"?"grandmother":"grandfather";
  if(children(from).flatMap(children).includes(to))return gender==="f"?"granddaughter":"grandson";
  const parentSiblings=parents.flatMap(siblings);
  if(parentSiblings.includes(to))return gender==="f"?"aunt":"uncle";
  if(parentSiblings.flatMap(children).includes(to))return "cousin";
  if(siblings(from).flatMap(children).includes(to))return gender==="f"?"niece":"nephew";
  return "";
}
function mission(id,variant=false){
  const group=Math.floor(id/8),index=id%8;
  const [start,trail]=pairs[group][index][variant?1:0];
  const field=names[(group+(variant?1:0))%names.length];
  const roster=Object.fromEntries(ids.map((key,i)=>[key,field[i]]));
  const path=[start];
  const steps=trail.split(" ").map(mark=>{
    const [relation,explicit]=mark.split(":");
    const options=direct(path.at(-1),relation);
    const to=explicit??options[0];
    path.push(to);
    return {relation,explicit,to};
  });
  const checkpoints=group===3?[0,2]:[0];
  const clues=checkpoints.map((from,j)=>{
    const part=steps.slice(from,checkpoints[j+1]??steps.length);
    const relation=part.map(step=>step.relation+(step.explicit?" "+roster[step.explicit]:"")).join("'s ");
    return {speaker:roster[path[from]],text:"I'm "+roster[path[from]]+". Find my "+relation+".",
      zh:"从我（"+roster[path[from]]+"）出发，依次找"+part.map(step=>chinese[step.relation]+(step.explicit?" "+roster[step.explicit]:"")).join(" → ")+"。",
      from};
  });
  return {group,index,roster,path,steps,clues};
}
