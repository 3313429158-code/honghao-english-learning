const badge=(one,many,mark,also=[])=>({one,many,mark,also});
const child=badge("child","children","🧒"), woman=badge("woman","women","👩"),
  man=badge("man","men","👨"), girl=badge("girl","girls","👧"), boy=badge("boy","boys","👦"),
  person=badge("person","people","🧑",["persons"]), mouse=badge("mouse","mice","🐭"),
  goose=badge("goose","geese","🪿"), tooth=badge("tooth","teeth","🦷"),
  foot=badge("foot","feet","🦶"), fox=badge("fox","foxes","🦊"),
  sheep=badge("sheep","sheep","🐑"), fish=badge("fish","fish","🐟"),
  deer=badge("deer","deer","🦌"), moose=badge("moose","moose","🫎"),
  salmon=badge("salmon","salmon","🐟"), aircraft=badge("aircraft","aircraft","✈️");
const box=badge("box","boxes","📦"), watch=badge("watch","watches","⌚"),
  brush=badge("brush","brushes","🖌️"), dish=badge("dish","dishes","🍽️"),
  peach=badge("peach","peaches","🍑"), cherry=badge("cherry","cherries","🍒"),
  puppy=badge("puppy","puppies","🐶"), story=badge("story","stories","📚"),
  baby=badge("baby","babies","👶"), daisy=badge("daisy","daisies","🌼"),
  tomato=badge("tomato","tomatoes","🍅"), potato=badge("potato","potatoes","🥔"),
  hero=badge("hero","heroes","🦸"), photo=badge("photo","photos","📷"),
  piano=badge("piano","pianos","🎹"), radio=badge("radio","radios","📻"),
  kite=badge("kite","kites","🪁"), scarf=badge("scarf","scarves","🧣",["scarfs"]),
  balloon=badge("balloon","balloons","🎈"), leaf=badge("leaf","leaves","🍃"),
  cap=badge("cap","caps","🧢"), flower=badge("flower","flowers","🌷"),
  key=badge("key","keys","🔑"), cup=badge("cup","cups","☕");
const words={2:"two",3:"three"};
const field=(label,value,hint,also=[])=>({label,value,hint,also});
const noun=(label,toy)=>field(label,toy.many,toy.one+" → "+toy.many+"。保留原图注指的物品，把它写成合照里的复数形式。",toy.also);
const pointing=far=>field("指示词",far?"those":"these",far?"远处有多个，用 those。":"近处有多个，用 these。");
const countField=n=>field("英文数量",words[n],"拍摄单要求 "+words[n]+"。用英文写数量。");
const activeBe=()=>field("be 动词","are","合照里有不止一个，be 动词用 are。");
const makeArticle=s=>/^[aeiou]/.test(s)?"an":"a";

const cases=[
  {title:"第一卷 · 这一个变成这些",kind:"things",rows:[
    [box,brush,dish],[watch,peach,fox],[cherry,puppy,story],[baby,daisy,box],[tomato,potato,hero],[photo,piano,radio]
  ]},
  {title:"第二卷 · 人和动物的特殊复数",kind:"models",rows:[
    [child,woman,man],[woman,child,mouse],[man,goose,woman],[mouse,man,goose],[goose,person,child],[person,foot,tooth]
  ]},
  {title:"第三卷 · 数量变了，单词还能一样",kind:"unchanged",rows:[
    [sheep,deer,fish],[deer,fish,moose],[fish,moose,aircraft],[moose,aircraft,salmon],[aircraft,salmon,sheep],[salmon,sheep,deer]
  ]},
  {title:"第四卷 · 每个主角都带一个道具",kind:"props",rows:[
    [[child,kite],[girl,box],[woman,scarf]],
    [[woman,scarf],[man,key],[person,leaf]],
    [[man,watch],[child,cap],[boy,balloon]],
    [[boy,balloon],[woman,flower],[child,kite]],
    [[girl,box],[boy,cup],[woman,scarf]],
    [[person,leaf],[child,kite],[man,key]]
  ]}
];

export default {
  no:99,
  mode:"plural-photo",
  title:"倍拍相馆",
  style:"搪瓷玩具微缩",
  skill:"照拍摄单复制主角 · 写出复数图注",
  help:"先按英文拍摄单把主角叫进镜头，再填写照片下的空格。少拍或多拍都可以调整。",
  pairs:cases.flatMap(chapter=>chapter.rows.map(row=>({chapter,row}))),
  make({chapter,row},variant,id) {
    const n=(id+variant)%2===0?2:3;
    const far=(Math.floor(id/2)+variant)%2===1;
    const [toy,prop]=chapter.kind==="props"?row[variant]:[row[variant],null];
    const demo=far?"That":"This";
    let original,caption;
    switch(chapter.kind){
      case "things":
        original=demo+" is one "+toy.one+".";
        caption=[pointing(far),activeBe(),countField(n),noun("物品",toy),"."];
        break;
      case "models":
        original=demo+" "+toy.one+" is on the model stage.";
        caption=[pointing(far),noun("主角",toy),activeBe(),"on the model stage."];
        break;
      case "unchanged": {
        const locations=["in the photo","on the photo card","on the studio display"];
        const location=locations[variant];
        original="There is one "+toy.one+" "+location+".";
        caption=["There",activeBe(),countField(n),noun("主角",toy),location+"."];
        break;
      }
      case "props":
        original=demo+" "+toy.one+" has "+makeArticle(prop.one)+" "+prop.one+".";
        caption=[pointing(far),noun("主角",toy),field("动词","have","主角不止一个，用 have。"),noun("道具",prop),"."];
        break;
    }
    const order=prop
      ? "Show "+words[n]+" copies of this model in the group photo. Each one should hold the same kind of prop."
      : "Show "+words[n]+" copies of this model in the group photo.";
    const fix=chapter.kind==="unchanged"
      ?"有些名词在相同种类的物品增加时拼写不变。数量不止一个时，There is 要变成 There are。"
      :chapter.kind==="props"
        ?"近处多个用 these，远处多个用 those。have 前面的主角和后面的道具都要按合照调整。"
        :"近处多个用 these，远处多个用 those。再检查名词复数和 be 动词。";
    const explain=caption.map(x=>typeof x==="string"?x:x.value).join(" ").replace(/\s+\./g,".");
    return {toy,prop,n,far,caption,prompt:[["zh-CN",variant?"换一组底片，重新拍":chapter.title],
      ["zh-CN","原照片图注"],["en",original],["zh-CN","新拍摄单"],["en",order]],
      hint:fix, explain:explain.charAt(0).toUpperCase()+explain.slice(1)};
  }
};
