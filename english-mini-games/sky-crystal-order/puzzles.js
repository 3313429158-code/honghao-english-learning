const chapters = [
  {name:"晨雾台", topic:"轻重与高矮", size:3, color:"#dbad6a"},
  {name:"回声坡", topic:"串起多条比较", size:4, color:"#72aa9b"},
  {name:"薄暮台", topic:"否定与数量", size:4, color:"#9b8bc8"},
  {name:"悬石廊", topic:"相邻与间隔", size:5, color:"#d89383"},
  {name:"云顶风塔", topic:"综合推理", size:5, color:"#a58ac4"}
];
const gems = {
  amber:{name:"Amber", cn:"琥珀", color:"#eda73f", light:"#ffe2a0", dark:"#9e5927", mid:"#ffcc72"},
  mint:{name:"Mint", cn:"薄荷", color:"#69d3ad", light:"#d0ffe1", dark:"#288078", mid:"#97ebc5"},
  lilac:{name:"Lilac", cn:"丁香", color:"#a484e9", light:"#e7d8ff", dark:"#664897", mid:"#c3aafa"},
  coral:{name:"Coral", cn:"珊瑚", color:"#ed8066", light:"#ffd5bd", dark:"#ad473f", mid:"#ffa58b"},
  pearl:{name:"Pearl", cn:"珍珠", color:"#c5bedd", light:"#ffffff", dark:"#817eae", mid:"#ebe1fd"},
  sky:{name:"Sky", cn:"天空", color:"#5db7e9", light:"#c2ecff", dark:"#356fa7", mid:"#90dacf"},
  jade:{name:"Jade", cn:"翡翠", color:"#429b64", light:"#bae69d", dark:"#24563c", mid:"#72be75"},
  rose:{name:"Rose", cn:"玫瑰", color:"#e883b0", light:"#ffc2de", dark:"#a33d70", mid:"#f496c3"}
};
const measures = [
  {goal:"从轻到重", low:"lighter", high:"heavier", base:"heavy", min:"lightest", max:"heaviest", lowCN:"更轻", highCN:"更重"},
  {goal:"从矮到高", low:"shorter", high:"taller", base:"tall", min:"shortest", max:"tallest", lowCN:"更矮", highCN:"更高"},
  {goal:"从暗到亮", low:"dimmer", high:"brighter", base:"bright", min:"dimmest", max:"brightest", lowCN:"更暗", highCN:"更亮"},
  {goal:"从安静到响亮", low:"quieter", high:"louder", base:"loud", min:"quietest", max:"loudest", lowCN:"更安静", highCN:"更响"},
  {goal:"从冷到暖", low:"colder", high:"warmer", base:"warm", min:"coldest", max:"warmest", lowCN:"更冷", highCN:"更暖"},
  {goal:"从小到大", low:"smaller", high:"larger", base:"large", min:"smallest", max:"largest", lowCN:"更小", highCN:"更大"},
  {goal:"从新到旧", low:"newer", high:"older", base:"old", min:"newest", max:"oldest", lowCN:"更新", highCN:"更旧"}
];

const patterns = [
  [
    [["low",0,1],["low",1,2]],
    [["high",2,1],["high",1,0]],
    [["low",0,1],["high",2,1]],
    [["low",1,2],["min",0]],
    [["high",1,0],["max",2]],
    [["max",2],["min",0]],
    [["low",1,2],["high",1,0]],
    [["min",0],["high",2,1]]
  ],
  [
    [["low",0,1],["low",1,2],["low",2,3]],
    [["high",3,2],["low",1,2],["high",1,0]],
    [["min",0],["low",1,2],["max",3]],
    [["bothHigh",3,1,2],["low",1,2],["low",0,1]],
    [["bothLow",0,1,2],["high",2,1],["max",3]],
    [["between",1,0,2],["low",0,2],["max",3]],
    [["between",2,1,3],["high",3,1],["min",0]],
    [["low",1,2],["min",0],["high",3,2]]
  ],
  [
    [["notAs",0,1],["notAs",1,2],["max",3]],
    [["notAs",1,2],["min",0],["high",3,2]],
    [["notEnd",1],["between",1,0,2],["min",0],["high",3,2]],
    [["notAs",2,3],["low",1,2],["low",0,1]],
    [["min",0],["onlyHigh",2,1],["notAs",1,2]],
    [["onlyLow",1,1],["high",3,2],["min",0]],
    [["onlyHigh",1,2],["notAs",2,3],["min",0]],
    [["onlyLow",2,2],["notAs",0,1],["max",3]]
  ],
  [
    [["min",0],["after",1,0],["after",2,1],["low",3,4]],
    [["max",4],["before",3,4],["before",2,3],["low",0,1]],
    [["min",0],["gap",0,3,2],["after",2,1],["high",4,3]],
    [["max",4],["gap",1,4,2],["before",2,3],["low",0,1]],
    [["after",1,0],["after",3,2],["low",1,2],["max",4]],
    [["before",1,2],["gap",0,3,2],["min",0],["high",4,3]],
    [["low",0,1],["adjacent",1,2],["before",3,4],["low",2,3],["low",1,2]],
    [["min",0],["adjacent",2,3],["gap",1,4,2],["max",4],["low",2,3]]
  ],
  [
    [["onlyLow",2,2],["bothHigh",2,0,1],["high",4,3],["notAs",0,1]],
    [["onlyHigh",1,3],["min",0],["before",2,3],["max",4]],
    [["gap",0,4,3],["low",0,4],["between",2,1,3],["low",1,3]],
    [["min",0],["onlyLow",2,2],["low",2,3],["bothHigh",4,2,3]],
    [["adjacent",0,1],["gap",1,4,2],["notAs",0,1],["max",4],["after",3,2]],
    [["max",4],["notAs",0,1],["between",1,0,2],["before",2,3]],
    [["before",1,2],["onlyHigh",2,2],["low",0,1],["low",3,4]],
    [["onlyHigh",3,1],["after",2,1],["gap",0,3,2],["notAs",1,2]]
  ]
];

const numbers = ["zero","one","two","three","four"];
const topics = [
  [0,1,5,2,0,1,2,5],
  [0,3,4,1,2,5,4,6],
  [2,0,4,1,6,5,3,4],
  [3,2,0,5,4,6,1,2],
  [5,4,2,0,1,3,6,2]
];

function shuffle(values, seed) {
  const copy = [...values];
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const target = Math.floor(seed / 4294967296 * (i + 1));
    [copy[i], copy[target]] = [copy[target], copy[i]];
  }
  return copy;
}

function express(rule, order, measure, variant) {
  const [type, ai, bi, ci] = rule;
  const x = order[ai];
  const y = order[bi];
  const z = order[ci];
  const A = gems[x].name, B = gems[y]?.name, C = gems[z]?.name;
  const {low,high,base,min,max,lowCN,highCN} = measure;
  const entry = (text, hint, test) => ({text,hint,test});
  switch (type) {
    case "low": return entry(variant ? A + " is " + low + " than " + B + "." : "The " + A + " crystal is " + low + " than the " + B + " crystal.",
      low + " 是「" + lowCN + "」，这颗应在另一颗左边。", p => p[x] < p[y]);
    case "high": return entry(A + " is " + high + " than " + B + ".",
      high + " 是「" + highCN + "」，这颗应在另一颗右边。", p => p[x] > p[y]);
    case "min": return entry(A + " is the " + min + " crystal.",
      "the " + min + " 指这一排里排最左边的那颗。", p => p[x] === 0);
    case "max": return entry(A + " is the " + max + " crystal.",
      "the " + max + " 指这一排里排最右边的那颗。", p => p[x] === order.length - 1);
    case "bothLow": return entry(A + " is " + low + " than both " + B + " and " + C + ".",
      "than both A and B 要同时和两颗比较。", p => p[x] < p[y] && p[x] < p[z]);
    case "bothHigh": return entry(A + " is " + high + " than both " + B + " and " + C + ".",
      "than both A and B 要同时和两颗比较。", p => p[x] > p[y] && p[x] > p[z]);
    case "between": return entry(A + " is somewhere between " + B + " and " + C + " in the row.",
      "somewhere between 表示夹在两颗之间，中间可以有别的晶石。", p => Math.min(p[y],p[z]) < p[x] && p[x] < Math.max(p[y],p[z]));
    case "notAs": return entry(A + " is not as " + base + " as " + B + ".",
      "A is not as " + base + " as B 表示 A 没有 B 那么" + highCN.slice(1) + "。", p => p[x] < p[y]);
    case "notEnd": return entry(A + " is neither first nor last.",
      "neither first nor last 表示既不能放在第一个位置，也不能放在最后。", p => p[x] > 0 && p[x] < order.length - 1);
    case "onlyHigh":
    case "onlyLow": {
      const plural = bi !== 1;
      const higher = type === "onlyHigh";
      const compare = higher ? high : low;
      const side = higher ? "右边" : "左边";
      return entry("Only " + numbers[bi] + " crystal" + (plural ? "s are " : " is ") + compare + " than " + A + ".",
        "Only 后的数字是确切数量，数一数它" + side + "有几颗。", p => (higher ? order.length - 1 - p[x] : p[x]) === bi);
    }
    case "after": return entry(A + " goes immediately after " + B + ".",
      "immediately after 表示紧跟在右边，中间不能有空位。", p => p[x] === p[y] + 1);
    case "before": return entry(A + " goes immediately before " + B + ".",
      "immediately before 表示紧挨着左边，中间不能有空位。", p => p[x] + 1 === p[y]);
    case "adjacent": return entry(A + " is next to " + B + ".",
      "next to 表示挨着。要结合其他线索看在左边还是右边。", p => Math.abs(p[x] - p[y]) === 1);
    case "gap": return entry("There " + (ci === 1 ? "is exactly one crystal" : "are exactly " + numbers[ci] + " crystals")
      + " between " + A + " and " + B + ".",
      "between 数的是两端中间夹着的晶石，不包括这两颗。", p => Math.abs(p[x] - p[y]) === ci + 1);
  }
}

function puzzle(id, variant = false) {
  const chapter = Math.floor(id / 8);
  const level = id % 8;
  const seed = 77653 + id * 4231 + (variant ? 28367 : 0);
  const measureIndex = (topics[chapter][level] + (variant ? 2 : 0)) % measures.length;
  const measure = measures[measureIndex];
  const order = shuffle(Object.keys(gems), seed).slice(0,chapters[chapter].size);
  let tray = shuffle(order, seed + 61);
  if (tray.every((value,index) => value === order[index])) tray = [...tray.slice(1),tray[0]];
  const rules = shuffle(patterns[chapter][level], seed + 880).map(rule => express(rule, order, measure, variant));
  return {id, chapter, level, measure, order, tray, rules};
}

function positions(arrangement) {
  return Object.fromEntries(arrangement.map((gem, index) => [gem,index]));
}
