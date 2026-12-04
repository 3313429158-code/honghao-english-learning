export const parts = {
  wheel: ["wheel", "wheels", "车轮"],
  sail: ["sail", "sails", "船帆"],
  wing: ["wing", "wings", "机翼"],
  tile: ["tile", "tiles", "拼片"],
  button: ["button", "buttons", "纽扣"],
  handle: ["handle", "handles", "把手"],
  flag: ["flag", "flags", "小旗"],
  tag: ["tag", "tags", "挂牌"],
};

export const qualities = {
  original: "原色", blue: "蓝色", red: "红色", yellow: "黄色",
  green: "绿色", purple: "紫色", orange: "橙色",
  round: "圆形", square: "方形", small: "小号", large: "大号",
};

const pairs = [
  ["blue", "red"], ["green", "yellow"], ["purple", "orange"],
  ["red", "green"], ["yellow", "blue"], ["orange", "purple"],
];
const numbers = ["zero", "one", "two", "three"];

// [original quantity, box quantity, matching shelf quantity (0 means return originals), scenes]
const sets = [
  [1, 1, 0, [
    ["wheel", "玩具小卡车", "The wheel from the toy truck has a scratch, but it still turns."],
    ["sail", "木头小帆船", "The sail from the model boat is wrinkled, but it still fits."],
    ["handle", "老师的标本箱", "The handle from the display case is a little dirty. It still works."],
  ]],
  [1, 1, 1, [
    ["wing", "纸飞机展", "The plane came in with a bent wing.", "blue"],
    ["button", "玩偶雨衣", "The doll's raincoat has a cracked button.", "yellow"],
    ["tag", "窗边花盆", "The plant pot has a faded tag.", "purple"],
  ]],
  [1, 1, 0, [
    ["tile", "拼图展板", "The tile from the puzzle is dusty and needs a wipe."],
    ["flag", "纸板城堡", "The old castle flag dropped out of its slot."],
    ["button", "毛衣展架", "The button from the tiny sweater has just been cleaned."],
  ]],
  [1, 1, 1, [
    ["flag", "模型邮局", "The mailbox model came in with a torn flag.", "red"],
    ["wheel", "纸板校车", "The model school bus has a cracked wheel.", "blue"],
    ["sail", "瓶中小船", "The boat in the bottle needs a fresh sail.", "green"],
  ]],
  [1, 1, 1, [
    ["tag", "展品档案", "The museum exhibit needs a label that will fit the frame.", "round"],
    ["handle", "袖珍抽屉", "The toy chest needs a handle that a larger hand can hold.", "large"],
    ["tile", "纸浆相框", "A new tile is needed for a square gap on the frame.", "square"],
  ]],
  [1, 1, 0, [
    ["wing", "燕子风筝", "The wing has our club stamp on it. The stamp must stay."],
    ["tag", "猫咪旅行牌", "The old tag has the treasurer's name written on it."],
    ["wheel", "木头小货轮", "We added a new rim to the original wheel. It fits again."],
  ]],

  [2, 2, 0, [
    ["wheel", "双轮手推车", "Both wheels from this cart still roll easily."],
    ["wing", "双翼模型", "The two wings have been painted by the model's owner."],
    ["handle", "手提书箱", "The two handles have already been tightened."],
  ]],
  [2, 2, 2, [
    ["button", "迷你礼服", "Two buttons came off the toy jacket.", "purple"],
    ["sail", "双桅小船", "The toy ship had two plain sails.", "orange"],
    ["flag", "运动会模型", "The finish stand came with two flags.", "yellow"],
  ]],
  [3, 3, 0, [
    ["tile", "花坛拼贴", "The three original tiles have tiny flowers drawn by hand."],
    ["tag", "展柜编号牌", "The three old tags already have the right names."],
    ["flag", "操场彩旗", "Three flags came down in the wind. All three are still good."],
  ]],
  [2, 2, 2, [
    ["wheel", "古董小车", "The model cart came with two broken wheels.", "orange"],
    ["handle", "教室木架", "A little shelf with two worn handles came to the desk.", "green"],
    ["tile", "海浪拼图", "There are two empty square spaces in the beach puzzle.", "square"],
  ]],
  [2, 2, 0, [
    ["sail", "早市帆船", "The two striped sails are handmade. The owner wants the same fabric."],
    ["button", "木偶大衣", "The two old buttons have tiny stars on them."],
    ["tag", "植物观察牌", "Both tags have dates that we still need."],
  ]],
  [3, 3, 3, [
    ["flag", "城堡庆典", "The paper castle uses three flags for the parade.", "blue"],
    ["button", "木偶礼帽", "The costume uses three buttons for the next show.", "round"],
    ["tile", "秘密地图底板", "The new map has space for three little pieces.", "small"],
  ]],

  [2, 1, 1, [
    ["sail", "单桅改造", "Two sails came in, but the new model has just one mast.", "red"],
    ["wheel", "修好的玩具车", "Two old wheels came in. Only one of the new ones is needed.", "green"],
    ["tag", "新开花坛", "We have two tags from last year. This bed needs just one new label.", "orange"],
  ]],
  [1, 2, 2, [
    ["button", "木偶双排扣", "The jacket used to have one button. The new jacket has two holes.", "blue"],
    ["wing", "飞机双翼升级", "There was one wing in the first version. The new plane needs a pair.", "purple"],
    ["flag", "学校校运会", "The model had one flag. The two ends of the new stand both need a flag.", "green"],
  ]],
  [2, 1, 1, [
    ["handle", "窄抽屉", "We took off two handles. The new drawer has room for only one.", "small"],
    ["tile", "屋顶修补", "Two tiles came loose, but one has already been put back.", "purple"],
    ["button", "零钱袋", "There are two old buttons in the tray. The purse uses one big button.", "large"],
  ]],
  [1, 3, 3, [
    ["flag", "三座小塔", "Before the parade, the castle needs a flag on each of its three towers.", "orange"],
    ["wheel", "迷你三轮车", "Only one wheel came in. The new tricycle needs three wheels.", "red"],
    ["tile", "拼贴小火车", "The train picture used one tile. The new picture has three spaces.", "yellow"],
  ]],
  [3, 2, 2, [
    ["tag", "双语展架", "Three old tags came in. The new stand has space for just two tags.", "round"],
    ["handle", "布偶道具箱", "We found three worn handles. The rebuilt box needs two.", "purple"],
    ["wheel", "手推玩具车", "The first design had three wheels. The new cart is a two-wheel design.", "blue"],
  ]],
  [1, 2, 2, [
    ["sail", "帐篷船舞台", "The prop used one sail last time. The next scene uses two.", "yellow"],
    ["button", "大衣袖口", "One old cuff button is here. Two cuffs need a new button each.", "green"],
    ["wing", "滑翔机套装", "The display had one wing visible. The new model needs both sides.", "orange"],
  ]],

  [3, 3, 0, [
    ["tag", "图书市集", "The three tags are faded, but the prices are still correct."],
    ["wheel", "模型车比赛", "All three wheels have hand-painted dots that must stay."],
    ["button", "校剧服装", "The three buttons are special gifts from the cast."],
  ]],
  [2, 1, 2, [
    ["button", "雨靴扣", "One new button is enough for the boot. There are two suitable spares.", "orange"],
    ["handle", "小木门", "The customer needs a single green handle, chosen from the identical spares.", "green"],
    ["tag", "一株薄荷", "Choose just one suitable tag for a single herb pot.", "square"],
  ]],
  [1, 2, 3, [
    ["tile", "水波拼画", "The artist needs exactly two tiles for the next strip. The shelf can supply three.", "blue"],
    ["flag", "两艘模型船", "Only two of the three suitable flags are needed today.", "red"],
    ["wing", "展览小飞机", "Leave a spare wing on the shelf for the next model. Pack just a pair.", "yellow"],
  ]],
  [3, 1, 3, [
    ["wheel", "轮胎尺寸样品", "The club wants a single wheel as a size sample. The shelf has three of that size.", "large"],
    ["sail", "新颜色试样", "Pick a single sail for a color test. The other two of that color stay here.", "green"],
    ["tag", "班级展示墙", "The teacher wants only one sample from a group of three identical tags.", "round"],
  ]],
  [2, 2, 3, [
    ["wheel", "手工作品对展", "The two display pieces both need wheels. Leave one suitable spare here.", "purple"],
    ["button", "礼服样衣", "The show needs a pair of matching buttons. Leave a third on the shelf.", "round"],
    ["tile", "海龟拼画", "Send only two matching tiles to finish the picture. One matching spare stays.", "green"],
  ]],
  [1, 1, 0, [
    ["handle", "博物馆抽屉", "The handle carries the owner's initials. The replacement shelf is for a different job."],
    ["wing", "旧校徽飞机", "The old wing has our school badge. The club wants that same piece back."],
    ["sail", "纪念帆船", "The owner drew a flower on the sail and wants that drawing returned."],
  ]],
];

export const chapters = ["一件原件或备件", "一组原件或备件", "换件时核对数量", "从同组里只取一部分"];
export const mainCount = sets.length;
export const reviewIds = sets.flatMap((_, group) => [group * 3 + 1, group * 3 + 2]);

function contrast(quality) {
  if (quality === "round") return "square";
  if (quality === "square") return "round";
  if (quality === "small") return "large";
  if (quality === "large") return "small";
  return pairs.find(pair => pair.includes(quality)).find(other => other !== quality);
}

export function taskFor(id) {
  const group = Math.floor(id / 3);
  const [originalCount, boxCount, matchingCount, scenes] = sets[group];
  const [part, title, intro, specified] = scenes[id % 3];
  const [single, plural] = parts[part];
  const quality = specified ?? pairs[group % pairs.length][id % 2];
  const targetSlot = matchingCount ? (id % 2) + 1 : 0;
  const exactItem = originalCount === 1 ? "the exact original " + single : "all the original " + plural;
  const replacement = numbers[boxCount] + " " + quality + " replacement " + (boxCount === 1 ? single : plural);
  const note = matchingCount ? "Pack " + replacement + "." : "Pack " + exactItem + ".";
  const bins = [{quality:"original", count:originalCount}];
  for (let slot = 1; slot <= 2; slot += 1) {
    const matches = slot === (id % 2) + 1;
    bins.push({
      quality: matches ? quality : contrast(quality),
      count: matchingCount || (matches ? originalCount : Math.max(1, originalCount - 1)),
    });
  }
  const target = {slot:targetSlot,count:boxCount};
  const answer = !matchingCount ? originalCount === 1 ? "it" : "them"
    : boxCount < matchingCount ? (boxCount === 1 ? (quality === "orange" ? "an" : "a") : numbers[boxCount]) + " " + quality + " " + (boxCount === 1 ? "one" : "ones")
    : "the " + quality + " " + (boxCount === 1 ? "one" : "ones");
  return {id, part, title, intro, note, bins, target, answer, chapter:Math.floor(group / 6)};
}
