const colors = [
  ["teal", "青色"], ["orange", "橙色"], ["purple", "紫色"],
  ["blue", "蓝色"], ["red", "红色"], ["yellow", "黄色"],
];
const stamps = [
  ["star", "星形"], ["circle", "圆形"], ["diamond", "菱形"],
  ["heart", "心形"], ["moon", "月牙"], ["stripe", "条纹"],
];

export const traits = Object.fromEntries([
  ...colors.map(([id, cn]) => [id, {id, cn, group:"color", clause:"which are " + id, detail:"are " + id}]),
  ...stamps.map(([id, cn]) => [id, {id, cn, group:"stamp", clause:"which have " + id + " stamps", detail:"have " + id + " stamps"}]),
]);

// Each row has the same learning point in three different mailing contexts.
const sets = [
  ["all",  "color", 3, 1, [["灯塔书签","bookmarks","the lighthouse desk"],["花房种子签","seed labels","the greenhouse"],["岛上展览卡","display cards","the island gallery"]]],
  ["some", "color", 4, 2, [["纸鸢小展","kites","the kite stand"],["香草挂牌","plant tags","the herb stall"],["船模号牌","boat tags","the boat shed"]]],
  ["all",  "stamp", 4, 2, [["图书馆借阅卡","library cards","the front desk"],["合唱团座位牌","seat cards","the music room"],["公园路线牌","route cards","the park kiosk"]]],
  ["some", "color", 3, 1, [["松鼠邮包","parcels","the pine cabin"],["彩灯装饰纸","ornaments","the festival tent"],["冰场储物签","locker tags","the skate desk"]]],
  ["some", "stamp", 4, 2, [["校剧节目卡","program cards","the stage door"],["山羊铃铛牌","bell tags","the barn"],["纸船比赛牌","race cards","the river booth"]]],
  ["all",  "color", 3, 2, [["松林礼盒","gift boxes","the forest shop"],["纸偶戏票","tickets","the ticket desk"],["纽扣样品卡","sample cards","the sewing room"]]],

  ["some", "stamp", 5, 2, [["山坡指示牌","signs","the hill station"],["陶杯垫","coasters","the tea room"],["校园名签","name tags","the greeting table"]]],
  ["all",  "color", 4, 3, [["屋顶花牌","garden labels","the roof garden"],["蓝鲸拼图片","puzzle pieces","the whale exhibit"],["风车票根","stubs","the windmill museum"]]],
  ["some", "color", 5, 3, [["海岛小旗","flags","the harbor office"],["雨天小卡片","note cards","the reading corner"],["科学角标本牌","specimen labels","the science table"]]],
  ["some", "stamp", 4, 1, [["秋日明信片","postcards","the post office"],["运动场通行牌","passes","the sports desk"],["树屋访客牌","visitor badges","the tree house"]]],
  ["all",  "stamp", 5, 2, [["河湾比赛牌","team badges","the river stage"],["纸盒抽屉标签","drawer labels","the craft cupboard"],["沙滩小徽章","badges","the beach club"]]],
  ["all",  "color", 4, 2, [["花园图册封面","book covers","the garden library"],["月台礼包","gift bags","the platform kiosk"],["图画借用卡","loan cards","the art room"]]],

  ["all",  "stamp", 4, 3, [["码头货签","cargo tags","the dock office"],["纸雕作品牌","art labels","the display wall"],["乐谱分组签","music tags","the rehearsal hall"]]],
  ["some", "color", 5, 2, [["屋顶地图","maps","the school office"],["晨练号码牌","number cards","the gym"],["社区活动夹","folders","the community room"]]],
  ["all",  "color", 5, 4, [["星星征集卡","entry cards","the art fair"],["木偶修理单","repair slips","the toy workshop"],["潮汐观察牌","field cards","the tide station"]]],
  ["some", "stamp", 3, 2, [["小船篮标签","basket tags","the boat club"],["公交线路卡","route cards","the bus office"],["纸板建筑牌","building cards","the model town"]]],
  ["some", "color", 4, 1, [["风筝尾旗","pennants","the kite field"],["礼堂衣架牌","coat tags","the cloakroom"],["时间胶囊盒","boxes","the history corner"]]],
  ["all",  "stamp", 5, 3, [["山顶合影票","photo slips","the viewing deck"],["班级故事卡","story cards","the classroom"],["第六站指路牌","signs","the sixth stop"]]],

  ["some", "stamp", 5, 4, [["旧剧院海报","posters","the theater hall"],["风铃礼品券","gift cards","the bell shop"],["海边观察袋","sample bags","the beach lab"]]],
  ["all",  "color", 5, 1, [["企鹅展台夹","folders","the penguin exhibit"],["纸叶书签","bookmarks","the leaf display"],["秋游合影卡","photo cards","the trip desk"]]],
  ["some", "color", 5, 2, [["桥边补给牌","supply tags","the bridge shelter"],["营地任务卡","task cards","the camp office"],["画树比赛卡","entry cards","the drawing table"]]],
  ["all",  "stamp", 4, 1, [["圆顶帐篷票","tickets","the dome entrance"],["纸偶森林牌","set cards","the puppet theater"],["鸟道观察卡","field cards","the bird hide"]]],
  ["some", "stamp", 4, 3, [["书架检查牌","shelf tags","the book room"],["纸城广场券","tokens","the town square"],["玩具零件标签","parts labels","the repair shelf"]]],
  ["all",  "color", 5, 3, [["岛屿回邮卡","reply cards","the island postbox"],["机器人胸牌","badges","the robot room"],["纸船最后一站","parcels","the harbor hut"]]],
];

export const chapters = ["认识两种从句", "核对哪些要发出", "看清全组的共同点", "混合分拣"];
export const mainCount = sets.length;
export const reviewIds = sets.flatMap((_, index) => [index * 3 + 1, index * 3 + 2]);

function mix(items, seed) {
  const list = [...items];
  let state = seed >>> 0;
  for (let index = list.length - 1; index > 0; index -= 1) {
    state = (Math.imul(1664525,state) + 1013904223) >>> 0;
    const next = state % (index + 1);
    [list[index],list[next]] = [list[next],list[index]];
  }
  return list;
}

function noteFor(scope, variant, noun, destination, trait) {
  if (scope === "all") {
    return [
      "Send all the " + noun + " to " + destination + ". Add a detail about the whole batch as a side note.",
      "All the " + noun + " go to " + destination + ". Mention something they all share as extra information.",
      "Send the whole batch of " + noun + " to " + destination + ". Include a side note that is true of every item.",
    ][variant];
  }
  return [
    "Send only the " + noun + " that " + trait.detail + " to " + destination + ". Leave the others here.",
    "Only the " + noun + " that " + trait.detail + " should go to " + destination + ". Keep the rest waiting.",
    "Find the " + noun + " that " + trait.detail + ". Send just that group to " + destination + ".",
  ][variant];
}

export function taskFor(id) {
  const group = Math.floor(id / 3);
  const variant = id % 3;
  const [scope, sharedGroup, size, quota, scenes] = sets[group];
  const [title,noun,destination] = scenes[variant];
  const bothGroups = sharedGroup === "color" ? [colors,stamps] : [stamps,colors];
  const shared = traits[bothGroups[0][(group + variant * 2) % 6][0]];
  const lead = (2 * group + variant + 1) % 6;
  const split = traits[bothGroups[1][lead][0]];
  const other = traits[bothGroups[1][(lead + 2 + variant) % 6][0]];
  const selected = new Set(mix(Array.from({length:size},(_,number) => number),id * 17 + 83).slice(0,quota));
  const pieces = Array.from({length:size},(_,index) => {
    const extra = selected.has(index) ? split : other;
    return {index,color:(sharedGroup === "color" ? shared : extra).id,stamp:(sharedGroup === "stamp" ? shared : extra).id};
  });
  const goal = scope === "all" ? shared : split;
  return {
    id,scope,title,noun,destination,pieces,goal,quota,
    options:mix([shared,split,other],id * 499 + 31),
    note:noteFor(scope,variant,noun,destination,goal),
    chapter:Math.floor(group / 6),
  };
}

export function matches(piece, trait) {
  return piece[trait.group] === trait.id;
}

export function inspect(task, trait, left, right) {
  if (left !== right) {
    return {error:left ? "现在只有前逗号。后逗号也要加上，或者去掉前逗号。" : "现在只有后逗号。前逗号也要加上，或者去掉后逗号。"};
  }

  const described = task.pieces.filter(piece => matches(piece,trait)).map(piece => piece.index);
  const unseen = task.pieces.filter(piece => !described.includes(piece.index)).map(piece => piece.index);
  const sent = left ? task.pieces.map(piece => piece.index) : described;
  const waiting = left ? [] : unseen;
  if (left && unseen.length) {
    return {sent,waiting,untrue:unseen,error:"一对逗号把描述补充给全组，但有 " + unseen.length + " 件不符合。看传送带上标出的纸板件，再核对工单。"};
  }
  if (left !== (task.scope === "all")) {
    return {sent,waiting,untrue:[],error:task.scope === "all"
      ? (sent.length === task.pieces.length
        ? "这一条也送出了全组，但把描述写成了筛选条件。工单要求对全组补充说明，用一对逗号夹住它。"
        : "不加逗号时只发出了 " + sent.length + " 件。要送全组，请找每件都符合的描述，并加一对逗号。")
      : "这条句子发出了全组。工单只要其中一类，选准特征，再去掉两侧逗号。"};
  }
  if (trait.id !== task.goal.id) {
    return {sent,waiting,untrue:[],error:"已按你选的描述分拣。请对照工单里的颜色或印章，看看拿到的是不是指定的那组。"};
  }
  return {sent,waiting,untrue:[],error:""};
}
