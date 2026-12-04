const sendRows=[
  [["gave","a pencil"],["gave","a badge"],["gave","a sticker"]],
  [["sent","a postcard"],["sent","a letter"],["sent","an email"]],
  [["showed","a photo"],["showed","a map"],["showed","a drawing"]],
  [["lent","a ruler"],["lent","a book"],["lent","an umbrella"]],
  [["passed","the salt"],["passed","a ticket"],["passed","the menu"]],
  [["read","a story"],["read","a poem"],["read","a note"]]
];
const makeRows=[
  [["made","a card"],["made","a lantern"],["made","a kite"]],
  [["bought","a scarf"],["bought","a bell"],["bought","a notebook"]],
  [["cooked","some noodles"],["cooked","some rice"],["cooked","a meal"]],
  [["baked","a bun"],["baked","a pie"],["baked","a cake"]],
  [["drew","a dragon"],["drew","a cat"],["drew","a flower"]],
  [["built","a bench"],["built","a toy boat"],["built","a dollhouse"]]
];
const mixedRows=[
  {kind:"to",rows:[["handed","a parcel"],["handed","an envelope"],["handed","a box"]]},
  {kind:"for",rows:[["knitted","a hat"],["knitted","a scarf"],["knitted","a pair of gloves"]]},
  {kind:"for",rows:[["ordered","a sandwich"],["ordered","a bowl of soup"],["ordered","a cup of tea"]]},
  {kind:"to",rows:[["told","a joke"],["told","a story"],["told","a secret"]]},
  {kind:"to",rows:[["offered","a seat"],["offered","some water"],["offered","a ride"]]},
  {kind:"for",rows:[["picked","a flower"],["picked","some berries"],["picked","a pear"]]}
];
const reverseRows=[
  {kind:"for",rows:[["made","a mask"],["made","a paper bird"],["made","a sign"]]},
  {kind:"to",rows:[["mailed","a postcard"],["mailed","a photo"],["mailed","a card"]]},
  {kind:"for",rows:[["bought","a pencil case"],["bought","a small plant"],["bought","a sketchbook"]]},
  {kind:"to",rows:[["showed","a model"],["showed","a comic"],["showed","a picture"]]},
  {kind:"to",rows:[["served","some soup"],["served","some juice"],["served","some tea"]]},
  {kind:"for",rows:[["drew","a rainbow"],["drew","a star"],["drew","a boat"]]}
];
const units=[
  {title:"第一批 · 把东西递给某人",reverse:false,entries:sendRows.map(rows=>({kind:"to",rows}))},
  {title:"第二批 · 为某人做点什么",reverse:false,entries:makeRows.map(rows=>({kind:"for",rows}))},
  {title:"第三批 · 自己判断 to 还是 for",reverse:false,entries:mixedRows},
  {title:"第四批 · 换回人名在前",reverse:true,entries:reverseRows}
];
const subjects=["Mia","Leo","Nora","Kai","Amy","Ben","Eva","Sam","Rui"];
const people=["Nina","Alex","Mei","Omar","Zoe","Ivy","Noah","Lena","Aria"];

export function buildSentence(task,first,bridge) {
  const left=first==="thing"?task.thing:task.person;
  const right=first==="thing"?task.person:task.thing;
  return [task.head,left,bridge==="none"?"":bridge,right].filter(Boolean).join(" ")+".";
}

export default {
  no:103,
  mode:"gift-swap",
  title:"礼物换位铺",
  style:"压花纸铜镶边",
  skill:"双宾语换位 · 用 to 或 for 保留原来的意思",
  help:"先读原句和改写任务。两张卡的位置可以互换，中间可以插入 to、for，或留空。",
  pairs:units.flatMap(unit=>unit.entries.map(entry=>({unit,entry}))),
  make({unit,entry},variant,id){
    const [verb,thing]=entry.rows[variant];
    const subject=subjects[(id+variant*2)%subjects.length];
    const person=people[(id*2+variant)%people.length];
    const kind=entry.kind;
    const reverse=unit.reverse;
    const core={head:subject+" "+verb,thing,person};
    const source=buildSentence(core,reverse?"thing":"person",reverse?kind:"none");
    const targetFirst=reverse?"person":"thing";
    const targetBridge=reverse?"none":kind;
    const initialFirst=(id+variant*2)%3===0?"thing":"person";
    const initialBridge=reverse?kind:"none";
    const directions=reverse?"让收件人紧跟动词，物品放在后面。":"让物品紧跟动词，再用连接词引出收件人。";
    const linkHint=kind==="to"
      ?`原句中的 ${verb} 是把物品或消息送到某人那里。物品放在前面时，用 to 引出收件人。`
      :`原句中的 ${verb} 是为某人做、买或准备东西。物品放在前面时，用 for 引出受益的人。`;
    return {
      ...core,kind,source,targetFirst,targetBridge,initialFirst,initialBridge,
      prompt:[["zh-CN",variant?"换一张礼物单 · 保留原句的意思":unit.title],["zh-CN","原句"],["en",source],["zh-CN",directions]],
      speech:source,
      hint:reverse?"收件人紧跟动词、物品放在后面时，中间不需要 to 或 for。":"先辨认哪张是物品，哪张是人。给到某人通常用 to，为某人准备通常用 for。",
      linkHint,
      explain:buildSentence(core,targetFirst,targetBridge)+" 意思和原句一致。"
    };
  }
};
