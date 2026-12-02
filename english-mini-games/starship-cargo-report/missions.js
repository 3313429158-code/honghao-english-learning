const supplies = {
  helmet: {one:"helmet", many:"helmets", cn:"头盔", article:"a"},
  battery: {one:"battery", many:"batteries", cn:"电池", article:"a"},
  tank: {one:"air tank", many:"air tanks", cn:"气瓶", article:"an"},
  robot: {one:"robot", many:"robots", cn:"机器人", article:"a"},
  torch: {one:"flashlight", many:"flashlights", cn:"手电筒", article:"a"},
  case: {one:"toolbox", many:"toolboxes", cn:"工具箱", article:"a"},
  wrench: {one:"wrench", many:"wrenches", cn:"扳手", article:"a"},
  mask: {one:"oxygen mask", many:"oxygen masks", cn:"氧气面罩", article:"an"}
};

// A star marks a bay that needs an English report. Unmarked bays supply visual context.
const sectors = [
  {name:"登舰检查", lesson:"单件 · There is", lead:"扫描目标货位。写一句英文，报告物品和数量。", pairs:[
    ["helmet:1* case:2 battery:3", "torch:2 tank:1* mask:3"],
    ["torch:4 tank:1* robot:2", "battery:1* case:3 helmet:2"],
    ["case:2 robot:3 mask:1*", "helmet:2 wrench:1* tank:4"],
    ["wrench:1* helmet:3 torch:2", "robot:1* mask:4 case:3"],
    ["tank:2 case:1* battery:3", "wrench:2 torch:1* helmet:4"],
    ["mask:2 robot:3 torch:1*", "case:2 tank:4 helmet:1*"],
    ["robot:1* helmet:4 wrench:2", "case:1* torch:3 battery:4"],
    ["mask:3 battery:1* tank:2", "tank:2 case:3 mask:1*"],
    ["case:4 wrench:2 helmet:1*", "robot:5 battery:2 tank:1*"]
  ]},
  {name:"补给盘点", lesson:"多件 · There are", lead:"数清目标货位中的物品，报告准确数量。数字可以写成英文。", pairs:[
    ["helmet:2* tank:1 case:4", "tank:3* case:2 wrench:1"],
    ["torch:1 battery:3* wrench:5", "case:1 battery:4* torch:2"],
    ["robot:1 tank:4 mask:2*", "robot:4 torch:1 wrench:3*"],
    ["wrench:4* torch:2 helmet:1", "helmet:5* battery:1 mask:2"],
    ["tank:3 case:5* battery:1", "battery:2 case:3* tank:1"],
    ["mask:4 robot:1 torch:3*", "tank:5 mask:3 robot:2*"],
    ["robot:4* helmet:5 wrench:1", "robot:5* tank:2 torch:3"],
    ["mask:1 tank:3* battery:2", "wrench:2* tank:1 case:3"],
    ["case:2 wrench:3 battery:5*", "mask:4 case:1 torch:5*"]
  ]},
  {name:"缺货排查", lesson:"空仓 · no / not any", lead:"检查目标货位。写一句完整英文，报告有没有这类物品。", pairs:[
    ["tank:0* case:2 wrench:1", "helmet:0* battery:4 mask:2"],
    ["torch:2 battery:0* tank:3", "mask:1 battery:0* robot:4"],
    ["robot:1 wrench:4 helmet:0*", "helmet:5 torch:3 tank:0*"],
    ["mask:0* torch:2 robot:0", "wrench:0* case:1 tank:3"],
    ["tank:3 case:0* battery:1", "battery:0 case:2 helmet:0*"],
    ["mask:1 robot:3 torch:0*", "tank:4 robot:0* mask:2"],
    ["robot:0* helmet:0 wrench:3", "torch:0* case:1 battery:4"],
    ["case:4 wrench:0* battery:2", "wrench:4 mask:0* robot:2"],
    ["helmet:0 battery:1 case:0*", "helmet:3 case:0* robot:1"]
  ]},
  {name:"发航清单", lesson:"混合 · 两条报告", lead:"每个目标货位写一句。先看数量，再决定用 is、are 还是否定式。", pairs:[
    ["helmet:1* tank:3* case:4", "wrench:2* case:1* robot:4"],
    ["torch:2 battery:4* robot:0*", "tank:1 helmet:0* torch:3*"],
    ["mask:0* battery:2 case:1*", "battery:1* mask:3 robot:0*"],
    ["wrench:2* torch:4* helmet:1", "mask:3* helmet:5* case:1"],
    ["tank:3 case:4* battery:1*", "battery:2 torch:1* robot:4*"],
    ["mask:1* robot:3 torch:0*", "tank:0* case:2 helmet:1*"],
    ["robot:1* helmet:0* wrench:2", "case:0* tank:1* battery:4"],
    ["mask:5* battery:0* tank:4", "wrench:0* torch:2* robot:1"],
    ["case:1* wrench:2 battery:5*", "robot:3* mask:4 tank:1*"]
  ]}
];

const numberWords = ["zero","one","two","three","four","five"];

function loadCargo(spec) {
  return spec.split(" ").map((token, i) => {
    const [id, count] = token.split(":");
    return {id, count: Number(count[0]), target: count.endsWith("*"), bay: "ABC"[i]};
  });
}

function modelReport(cargo) {
  const item = supplies[cargo.id];
  if (cargo.count === 0) return "There are no " + item.many + ".";
  if (cargo.count === 1) return "There is " + item.article + " " + item.one + ".";
  return "There are " + numberWords[cargo.count] + " " + item.many + ".";
}

function readReport(raw, cargo) {
  const item = supplies[cargo.id];
  const value = raw.normalize("NFKC").toLowerCase()
    .replace(/[‘’]/g, "'").replace(/\s+/g, " ").trim()
    .replace(/[.。]$/, "")
    .replace(/^there's\b/, "there is").replace(/^there're\b/, "there are")
    .replace(/\bisn't\b/g, "is not").replace(/\baren't\b/g, "are not")
    .trim();
  if (!value) return "请先写一句完整的英文报告。";
  const location = / (?:here|on board|in (?:(?:the|this) )?(?:cargo bay|bay) ([abc])|in (?:the|this) (?:bay|cargo bay|cargo hold|hold|ship|starship))$/;
  const matchedBay = location.exec(value)?.[1]?.toUpperCase();
  if (matchedBay && matchedBay !== cargo.bay) return "你写的货位字母与这条报告的目标货位不同。";
  const sentence = /^there (is|are) (.+)$/.exec(value.replace(location, ""));
  if (!sentence) return "用 There is 或 There are 开头，再写数量和物品。";
  const [, verb, nounPhrase] = sentence;
  const isNegative = /^(?:no\b|not\b|zero\b|0\b)/.test(nounPhrase);
  if (!nounPhrase.endsWith(" " + item.one) && !nounPhrase.endsWith(" " + item.many)) {
    return "核对货位上的英文物品名。需要时留意名词的复数拼法。";
  }
  if (cargo.count === 0) {
    if (!isNegative) return "这个货位是空的。用 no 或 not 表示没有。";
    const singular = ["no " + item.one, "not " + item.article + " " + item.one, "not one " + item.one];
    const plural = ["no " + item.many, "not any " + item.many, "zero " + item.many, "0 " + item.many];
    if (verb === "is" && singular.includes(nounPhrase) || verb === "are" && plural.includes(nounPhrase)) return "";
    return "用 is 时把物品写成单数。用 are 时，用复数和 no、not any 或 zero。";
  }
  if (isNegative) return "这个货位有货。试着用肯定句报告实际数量。";
  if (cargo.count === 1) {
    if (verb !== "is") return "这里只看到一件物品。单件用 There is。";
    if (["one " + item.one, "1 " + item.one, item.article + " " + item.one].includes(nounPhrase)) return "";
    return "单件写 one，或选 a / an，物品名保持单数。";
  }
  if (verb !== "are") return "这里看到不止一件。多件用 There are。";
  const parts = [numberWords[cargo.count], String(cargo.count)];
  const quantities = parts.flatMap(q => [q, "a total of " + q]);
  if (quantities.some(q => nounPhrase === q + " " + item.many)) return "";
  if (quantities.some(q => nounPhrase === q + " " + item.one)) {
    return "你数对了。两件或更多时，把物品名写成复数。";
  }
  return "再看一眼货位。请写出图中准确的件数。";
}
