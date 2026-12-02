const colors = {
  mint:{en:"mint green", ink:"#a5e6c0"},
  pink:{en:"pink", ink:"#f6a9bb"},
  blue:{en:"blue", ink:"#99cdff"},
  yellow:{en:"yellow", ink:"#f8dc89"},
  white:{en:"white", ink:"#f9f3db"},
  purple:{en:"purple", ink:"#cbabf2"}
};
const shapes = {
  circle:"a circle", triangle:"a triangle", square:"a square",
  diamond:"a diamond", shield:"a shield", hexagon:"a hexagon"
};
const marks = {
  one:{tail:"one dot", tag:"one dot"},
  two:{tail:"exactly two dots", tag:"two dots"},
  three:{tail:"exactly three dots", tag:"three dots"},
  star:{tail:"a star", tag:"a star"},
  stripe:{tail:"a stripe", tag:"a stripe"},
  blank:{tail:"no mark", tag:"no mark"}
};

const chapters = [
  {name:"徽章柜", title:"给徽章写便条", focus:"is + 颜色、形状", groups:["color","shape"], cap:2},
  {name:"图案画廊", title:"把图案也写进去", focus:"has + 数量、图案", groups:["color","shape","mark"], cap:3},
  {name:"方格广场", title:"把位置讲清楚", focus:"in、above、below 和位置短语", groups:["color","shape","mark","row","column","near"], cap:3, required:"location"},
  {name:"月光邮局", title:"用否定句排除干扰", focus:"is not、has no", groups:["color","shape","mark","exclude"], cap:3, required:"negative"}
];
const subjects = ["给校庆准备的新徽章","帽子上掉下来的徽章","戏剧社的入场徽章","画室收来的风铃徽章",
  "图书交换会的纪念徽章","天文小队的夜行徽章","乐队演出要用的徽章","花车巡游的最后一枚徽章"];

const groupInfo = {
  color:{name:"颜色", help:"It is + 颜色词。比如 It is yellow. 表示它是黄色的。"},
  shape:{name:"形状", help:"It is + a/an + 形状。比如 It is a triangle. 表示它是个三角形。"},
  mark:{name:"图案", help:"It has + 图案。exactly two dots 表示正好有两个圆点。"},
  row:{name:"第几排", help:"top row 是上面一排，bottom row 是下面一排。"},
  column:{name:"第几列", help:"left column、middle column、right column 分别是左、中、右三列。"},
  near:{name:"相邻位置", help:"directly above / below 表示正上方 / 正下方。directly to the left / right of 表示紧邻左边 / 右边。"},
  exclude:{name:"否定", help:"It is not + 颜色或形状，It has no star 表示没有星星图案。可以用这种写法排除干扰。"}
};

const gridPatterns = [
  [[0,0,0],[0,1,0],[0,2,0],[1,0,0],[1,1,0],[1,2,0]],
  [[0,0,0],[0,1,0],[1,0,1],[1,1,0],[2,0,0],[2,1,1]],
  [[0,0,0],[0,1,1],[1,0,0],[1,1,0],[2,1,1],[2,0,1]],
  [[0,0,0],[0,1,1],[0,2,0],[1,0,0],[1,2,1],[2,1,0]]
];
const detailPatterns = [
  [[0,0,0],[0,0,1],[0,1,1],[1,0,0],[1,1,0],[2,2,2]],
  [[0,0,0],[0,1,0],[1,0,0],[0,1,1],[1,1,2],[2,0,2]],
  [[0,0,0],[0,0,2],[0,1,1],[1,0,1],[2,0,0],[2,1,2]],
  [[0,0,0],[0,0,1],[1,0,0],[0,1,0],[1,1,0],[1,1,1]],
  [[0,0,0],[0,0,1],[0,1,0],[1,0,0],[2,1,2],[1,2,1]],
  [[0,0,0],[0,1,0],[1,0,0],[0,0,2],[1,2,1],[0,2,2]]
];
const locationPatterns = [
  [[0,0,0],[0,0,0],[0,1,1],[1,0,1],[1,1,2],[1,0,0]],
  [[0,0,0],[0,0,0],[0,0,0],[0,1,1],[1,0,1],[1,1,1]],
  [[0,0,0],[0,0,0],[0,1,0],[0,1,1],[1,0,1],[0,0,1]],
  [[0,0,0],[0,1,0],[0,0,0],[0,1,1],[1,1,0],[1,0,1]]
];

function shuffle(array, seed) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (Math.imul(seed,1664525)+1013904223) >>> 0;
    const index = Math.floor(seed/4294967296 * (i+1));
    [copy[i],copy[index]] = [copy[index],copy[i]];
  }
  return copy;
}

function makeBoard(id, variation = false) {
  const chapter = Math.floor(id/8);
  const level = id%8;
  const seed = 1187 + id*19051 + (variation ? 51783 : 0);
  const from = chapter === 0 || chapter === 3 ? gridPatterns : chapter === 1 ? detailPatterns : locationPatterns;
  const selectedPattern = from[(level+(variation ? 1 : 0))%from.length];
  const pigments = shuffle(Object.keys(colors),seed);
  const forms = shuffle(Object.keys(shapes),seed+317);
  const details = shuffle(Object.keys(marks),seed+751);
  const pieces = shuffle(selectedPattern.map(([a,b,c], i) => ({
    id:i,color:pigments[a],shape:forms[b],mark:chapter === 0 ? "blank" : details[c]
  })),seed+26391).map((p,i) => ({...p,row:Math.floor(i/3),column:i%3,index:i}));
  const target = pieces.find(p => p.id === 0);
  const rules = chapters[chapter];
  let groups = rules.groups;
  if (chapter === 2 && level > 1) {
    const twins = pieces.filter(p=>p.id!==0&&p.color===target.color&&p.shape===target.shape&&p.mark===target.mark);
    const axes = level%2===0 ? ["row","column"] : ["column","row"];
    const axis = axes.find(name=>twins.every(p=>p[name]!==target[name]));
    if(axis) groups = groups.filter(group=>group!==(axis==="row"?"column":"row"));
  }
  const board = {
    id, level, chapter, target, pieces, groups,
    cap:chapter === 3 ? (level < 4 ? 2 : 3) : rules.cap, required:rules.required,
    subject: subjects[(level + chapter*3 + (variation ? 3 : 0))%subjects.length]
  };
  board.options = makeOptions(board);
  return board;
}

function makeOptions(board) {
  const {pieces,groups} = board;
  const all = [];
  const seen = field => [...new Set(pieces.map(p => p[field]))];
  const add = (group, id, prefix, tail, test, tag = null) => {
    if (!groups.includes(group)) return;
    all.push({group,id,prefix,tail,test,tag});
  };
  seen("color").forEach(color => {
    add("color","color-"+color,"It is",colors[color].en,p=>p.color===color);
    add("exclude","not-color-"+color,"It is not",colors[color].en,p=>p.color!==color,"negative");
  });
  seen("shape").forEach(shape => {
    add("shape","shape-"+shape,"It is",shapes[shape],p=>p.shape===shape);
    add("exclude","not-shape-"+shape,"It is not",shapes[shape],p=>p.shape!==shape,"negative");
  });
  seen("mark").forEach(mark => {
    add("mark","mark-"+mark,"It has",marks[mark].tail,p=>p.mark===mark,mark==="blank" ? "negative" : null);
  });
  if (seen("mark").includes("star")) add("exclude","no-star","It has","no star",p=>p.mark!=="star","negative");
  if (seen("mark").includes("stripe")) add("exclude","no-stripe","It has","no stripe",p=>p.mark!=="stripe","negative");
  ["top","bottom"].forEach((value,i)=>add("row","row-"+i,"It is","in the "+value+" row",p=>p.row===i,"location"));
  ["left","middle","right"].forEach((value,i)=>add("column","column-"+i,"It is","in the "+value+" column",p=>p.column===i,"location"));
  const neighbor = [
    ["directly above",p=>p.row===0 ? pieces[p.index+3] : null],
    ["directly below",p=>p.row===1 ? pieces[p.index-3] : null],
    ["directly to the left of",p=>p.column<2 ? pieces[p.index+1] : null],
    ["directly to the right of",p=>p.column>0 ? pieces[p.index-1] : null]
  ];
  neighbor.forEach(([phrase,get],i) => {
    seen("mark").filter(k=>k!=="blank").forEach(mark=>{
      if (pieces.filter(p=>get(p)?.mark===mark).length < 2) return;
      add("near","near-"+i+"-"+mark,"It is",phrase+" a badge with "+marks[mark].tag,p=>get(p)?.mark===mark,"location");
    });
  });
  return all;
}
