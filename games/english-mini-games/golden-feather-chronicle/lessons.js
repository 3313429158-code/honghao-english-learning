export const sections = [
  { title: "一般现在时", ids: [0, 2, 12, 13, 14, 15, 16, 17] },
  { title: "一般过去时", ids: [1, 3, 18, 19, 20, 21, 22, 23] },
  { title: "现在时否定", ids: [4, 5, 24, 25, 26, 27, 28, 29] },
  { title: "过去时否定", ids: [6, 7, 30, 31, 32, 33, 34, 35] },
  { title: "Do / Does 问句", ids: [8, 9, 36, 37, 38, 39, 40, 41] },
  { title: "Did 问句", ids: [10, 11, 42, 43, 44, 45, 46, 47] },
  { title: "综合挑战", ids: [48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59] },
  { title:"时间侦探", ids:[60,61,62,63,64,65,66,67,68,69,70,71] }
];
export const questionCount = sections.reduce((sum, section) => sum + section.ids.length, 0);
export const sectionFor = id => sections.findIndex(section => section.ids.includes(id));
export const ornaments = ["朱羽", "蓝羽", "翠羽", "金羽"];
export const verbs = {
  fly: ["fly", "flies", "flew", "飞"], light: ["light", "lights", "lit", "点亮"],
  sing: ["sing", "sings", "sang", "唱"], find: ["find", "finds", "found", "找到"],
  land: ["land", "lands", "landed", "落下"], open: ["open", "opens", "opened", "打开"],
  ring: ["ring", "rings", "rang", "敲响"], grow: ["grow", "grows", "grew", "长出"],
  lead: ["lead", "leads", "led", "带领"], bring: ["bring", "brings", "brought", "带来"],
  carry: ["carry", "carries", "carried", "携带"], see: ["see", "sees", "saw", "看见"],
  take: ["take", "takes", "took", "拿走"], make: ["make", "makes", "made", "制作"],
  cross: ["cross", "crosses", "crossed", "穿过"],
  wash: ["wash", "washes", "washed"], feed: ["feed", "feeds", "fed"], go: ["go", "goes", "went"],
  walk: ["walk", "walks", "walked"], teach: ["teach", "teaches", "taught"], play: ["play", "plays", "played"],
  write: ["write", "writes", "wrote"], eat: ["eat", "eats", "ate"], give: ["give", "gives", "gave"],
  watch: ["watch", "watches", "watched"], water: ["water", "waters", "watered"], hear: ["hear", "hears", "heard"],
  finish: ["finish", "finishes", "finished"], paint: ["paint", "paints", "painted"], have: ["have", "has", "had"],
  catch: ["catch", "catches", "caught"], visit: ["visit", "visits", "visited"], send: ["send", "sends", "sent"],
  brush: ["brush", "brushes", "brushed"], help: ["help", "helps", "helped"], pack: ["pack", "packs", "packed"],
  ride: ["ride", "rides", "rode"], build: ["build", "builds", "built"],
  come: ["come", "comes", "came"], wear: ["wear", "wears", "wore"], close: ["close", "closes", "closed"],
  get: ["get", "gets", "got"], buy: ["buy", "buys", "bought"], meet: ["meet", "meets", "met"],
  leave: ["leave", "leaves", "left"]
};

// Each row records the subject, time phrase, and action independently of the choices.
const original = [
  [
    ["Every morning", "the golden bird", "fly", "over the river", "每天早上，金鸟飞过河面。", 7],
    ["Every winter", "the blue bird", "carry", "twigs to its nest", "每年冬天，蓝鸟都把细树枝带回巢。", 7],
    ["On Sundays", "the keeper", "ring", "the little bell", "每逢星期日，守卷人会敲响小铃。", 4]
  ], [
    ["Last night", "the keeper", "light", "a lantern by the gate", "昨晚，守卷人在门边点亮了一盏灯。", 5],
    ["Yesterday", "the golden bird", "bring", "a silver leaf", "昨天，金鸟带来了一片银色叶子。", 7],
    ["Yesterday morning", "the keeper", "take", "a letter to the bridge", "昨天早上，守卷人把一封信带到桥边。", 8]
  ], [
    ["Every evening", "the twins", "sing", "under the willow tree", "每天傍晚，双胞胎在柳树下唱歌。", 6],
    ["Every spring", "the young birds", "grow", "new feathers", "每年春天，幼鸟都会长出新羽毛。", 1],
    ["Every weekend", "the keepers", "open", "the old boxes", "每个周末，守卷人们会打开老箱子。", 8]
  ], [
    ["Yesterday", "the keeper", "find", "a red feather near the river", "昨天，守卷人在河边发现了一根红色羽毛。", 0],
    ["Last night", "the twins", "see", "the golden bird on the bridge", "昨晚，双胞胎看见金鸟在桥上。", 6],
    ["Yesterday morning", "the blue bird", "fly", "above the garden", "昨天早上，蓝鸟飞过花园上空。", 1]
  ], [
    ["Every morning", "the birds", "land", "near the gate", "每天早上，鸟儿们不会落在门边。", 7],
    ["On rainy days", "the twins", "cross", "the bridge", "下雨天，双胞胎不过桥。", 7],
    ["Every winter", "the young birds", "sing", "by the river", "每年冬天，幼鸟们不在河边唱歌。", 6]
  ], [
    ["Every night", "the golden bird", "fly", "over the hill", "每天晚上，金鸟不飞过那座小山。", 6],
    ["Every winter", "the keeper", "open", "the small gate", "每年冬天，守卷人都不打开那扇小门。", 8],
    ["On Sundays", "the blue bird", "carry", "leaves to the nest", "每逢星期日，蓝鸟不把叶子带回巢。", 7]
  ], [
    ["Yesterday", "the keeper", "open", "the old box", "昨天，守卷人没有打开那个老箱子。", 8],
    ["Last night", "the blue bird", "bring", "a leaf to the window", "昨晚，蓝鸟没有给窗边带来叶子。", 7],
    ["Yesterday morning", "the keeper", "ring", "the gold bell", "昨天早上，守卷人没有敲响金铃。", 4]
  ], [
    ["Last night", "the birds", "sing", "under the moon", "昨晚，鸟儿们没有在月下唱歌。", 6],
    ["Yesterday", "the twins", "find", "the missing feather", "昨天，双胞胎没有找到那根丢失的羽毛。", 0],
    ["Yesterday morning", "the keepers", "light", "the two lanterns", "昨天早上，守卷人们没有点亮那两盏灯。", 5]
  ], [
    ["every evening", "the keeper", "ring", "a bell", "守卷人每天傍晚都会敲铃吗？", 4],
    ["every morning", "the golden bird", "fly", "over the bridge", "金鸟每天早上都会飞过桥吗？", 0],
    ["every winter", "the keeper", "make", "a new lantern", "守卷人每年冬天都会制作一盏新灯吗？", 5]
  ], [
    ["every year", "the young birds", "grow", "new golden feathers", "幼鸟们每年都会长出新的金羽毛吗？", 3],
    ["every week", "the twins", "carry", "letters to the garden", "双胞胎每周都会把信送到花园吗？", 8],
    ["every evening", "the keepers", "light", "the lanterns", "守卷人们每天傍晚都会点亮灯笼吗？", 5]
  ], [
    ["last night", "the golden bird", "lead", "the keeper to the river", "昨晚，金鸟带守卷人去了河边吗？", 6],
    ["yesterday", "the keeper", "find", "a feather by the gate", "昨天，守卷人在门边找到羽毛了吗？", 2],
    ["yesterday morning", "the bird", "take", "a leaf back to its nest", "昨天早上，这只鸟把一片叶子带回巢了吗？", 7]
  ], [
    ["yesterday", "the twins", "bring", "the letter", "双胞胎昨天带来那封信了吗？", 8],
    ["last night", "the young birds", "sing", "near the river", "昨晚，幼鸟们在河边唱歌了吗？", 6],
    ["yesterday morning", "the keepers", "open", "the garden gate", "昨天早上，守卷人们打开花园门了吗？", 4]
  ]
];
// IDs 0–11 belong to the first edition. New IDs extend the original journal.
const extra = [
  ["say", "Every Friday", "Amy", "wash", "her paintbrushes after art class", "每周五，美术课后艾米都会洗画笔。", 7],
  ["say", "Every morning", "the children", "feed", "the fish before school", "每天早上，孩子们上学前都会喂鱼。", 7],
  ["say", "Every Sunday", "the keeper", "go", "to the market by boat", "每周日，守卷人都坐船去集市。", 6],
  ["say", "On school days", "Amy and Max", "walk", "to the library after lunch", "上学的日子里，艾米和马克斯午饭后都走去图书馆。", 8],
  ["say", "Every afternoon", "the lantern maker", "teach", "a class by the river", "每天下午，灯笼匠都在河边教一堂课。", 5],
  ["say", "On Saturdays", "Max", "play", "chess with his grandfather", "每周六，马克斯都和爷爷下国际象棋。", 4],

  ["say", "Yesterday", "Amy", "write", "a letter to her pen friend", "昨天，艾米给笔友写了一封信。", 8],
  ["say", "Last Saturday", "the twins", "eat", "rice cakes at the market", "上周六，双胞胎在集市上吃了米糕。", 7],
  ["say", "Two days ago", "Max", "go", "to the library with Amy", "两天前，马克斯和艾米去了图书馆。", 8],
  ["say", "Yesterday afternoon", "the children", "make", "a paper lantern", "昨天下午，孩子们做了一盏纸灯笼。", 5],
  ["say", "Last week", "the keeper", "give", "the golden bird a small gift", "上周，守卷人给了金鸟一件小礼物。", 3],
  ["say", "Last Sunday", "Amy and Max", "walk", "along the river", "上周日，艾米和马克斯沿着河边散步。", 7],

  ["no", "On rainy days", "Amy", "walk", "to school", "雨天，艾米不走路上学。", 7],
  ["no", "On school days", "the children", "watch", "TV before breakfast", "上学的日子里，孩子们早饭前不看电视。", 6],
  ["no", "On Mondays", "Max", "carry", "his football to school", "每周一，马克斯不把足球带到学校。", 4],
  ["no", "Every winter", "the young birds", "cross", "the river", "每年冬天，幼鸟们不过河。", 2],
  ["no", "Every morning", "the keeper", "open", "the back gate before seven", "每天早上，守卷人七点前不开后门。", 8],
  ["no", "On weekends", "Amy and Max", "eat", "lunch at school", "周末，艾米和马克斯不在学校吃午饭。", 5],

  ["no", "Yesterday afternoon", "Amy", "water", "the flowers in the school garden", "昨天下午，艾米没有给校园花园里的花浇水。", 7],
  ["no", "Last night", "the children", "hear", "the little bell", "昨晚，孩子们没有听见那只小铃。", 4],
  ["no", "Yesterday", "Max", "bring", "his camera to school", "昨天，马克斯没有把相机带到学校。", 8],
  ["no", "Last Sunday", "the twins", "go", "to the market", "上周日，双胞胎没有去集市。", 7],
  ["no", "Two days ago", "the keeper", "find", "the missing key", "两天前，守卷人没有找到那把丢失的钥匙。", 8],
  ["no", "Last Friday", "Amy and Max", "finish", "the model boat", "上周五，艾米和马克斯没有做完那艘船模。", 2],

  ["ask", "every morning", "Amy", "feed", "the fish", "艾米每天早上都喂鱼吗？", 7],
  ["ask", "every Friday", "the children", "play", "basketball after school", "孩子们每周五放学后都打篮球吗？", 4],
  ["ask", "every winter", "the blue bird", "carry", "twigs to its nest", "蓝鸟每年冬天都把细树枝带回巢吗？", 1],
  ["ask", "on weekends", "Amy and Max", "go", "to the park", "周末，艾米和马克斯会去公园吗？", 7],
  ["ask", "every spring", "the lantern maker", "teach", "a class in the village", "灯笼匠每年春天都在村里教一堂课吗？", 5],
  ["ask", "every evening", "the twins", "make", "tea for their grandfather", "双胞胎每天傍晚都给爷爷泡茶吗？", 6],

  ["ask", "yesterday afternoon", "Max", "take", "the bus home", "昨天下午，马克斯坐公交车回家了吗？", 8],
  ["ask", "last Sunday", "the children", "see", "the golden bird", "上周日，孩子们看见金鸟了吗？", 3],
  ["ask", "yesterday morning", "Amy", "give", "Max a pencil", "昨天早上，艾米给马克斯铅笔了吗？", 7],
  ["ask", "two days ago", "the keepers", "paint", "the little boat", "两天前，守卷人们给那条小船刷漆了吗？", 2],
  ["ask", "last night", "the golden bird", "hear", "the wind in the trees", "昨晚，金鸟听见了树林里的风声吗？", 6],
  ["ask", "last Monday", "Amy and Max", "write", "their names on the letter", "上周一，艾米和马克斯把名字写在信上了吗？", 8],

  ["say", "Every morning", "Max", "have", "eggs for breakfast", "每天早上，马克斯早餐都吃鸡蛋。", 7],
  ["ask", "yesterday", "the twins", "catch", "the last bus home", "昨天，双胞胎赶上回家的末班公交车了吗？", 8],
  ["no", "On rainy days", "the golden bird", "fly", "over the river", "下雨天，金鸟不飞过河面。", 0],
  ["say", "Last Friday", "the children", "take", "their paintings home", "上周五，孩子们把自己的画带回了家。", 8],
  ["ask", "every Sunday", "Amy and Max", "visit", "their grandparents", "艾米和马克斯每周日都去看望祖父母吗？", 6],
  ["no", "Yesterday", "the keeper", "light", "the lantern by the bridge", "昨天，守卷人没有点亮桥边那盏灯。", 5],
  ["say", "Every autumn", "the young birds", "grow", "new feathers", "每年秋天，幼鸟们都会长出新的羽毛。", 2],
  ["ask", "every evening", "Max", "watch", "the birds from his window", "马克斯每天傍晚都在窗边看鸟吗？", 1],
  ["no", "Last week", "Amy and Max", "make", "any paper lanterns", "上周，艾米和马克斯没有制作纸灯笼。", 5],
  ["say", "Last night", "the golden bird", "see", "a light across the river", "昨晚，金鸟看见了河对岸的一束光。", 5],
  ["no", "On school days", "the children", "have", "dinner at school", "上学的日子里，孩子们不在学校吃晚饭。", 7],
  ["ask", "last night", "the keeper", "send", "a letter to the village", "昨晚，守卷人给村里寄了一封信吗？", 8]
];

// Fresh review scenes retain both the grammar target and the subject structure.
const reviews = [
  ["say", "Every evening", "Amy", "brush", "her teeth before bed", "每天晚上，艾米都在睡前刷牙。", 6],
  ["say", "Every morning", "the keeper", "water", "the flowers by the window", "每天早上，守卷人都给窗边的花浇水。", 7],
  ["say", "Every Saturday", "the children", "help", "at the village library", "每周六，孩子们都会去村里的图书馆帮忙。", 8],
  ["say", "On school days", "the twins", "pack", "their bags before breakfast", "上学的日子里，双胞胎都会在早饭前收拾书包。", 8],
  ["say", "Last night", "Amy", "catch", "the last bus", "昨晚，艾米赶上了末班公交车。", 6],
  ["say", "Yesterday", "Max", "leave", "the little box next to the door", "昨天，马克斯把小箱子留在了门边。", 8],
  ["say", "Last weekend", "the twins", "ride", "their bikes to the park", "上周末，双胞胎骑自行车去了公园。", 7],
  ["say", "Yesterday afternoon", "the children", "build", "a model bridge", "昨天下午，孩子们搭了一座桥的模型。", 4],
  ["no", "On Tuesdays", "Max", "have", "a music lesson", "每周二，马克斯都没有音乐课。", 4],
  ["no", "Every morning", "the blue bird", "come", "to the garden before sunrise", "每天早上，蓝鸟不会在日出前来花园。", 1],
  ["no", "On Thursdays", "the children", "wear", "their sports shoes to school", "每周四，孩子们不穿运动鞋上学。", 7],
  ["no", "Every winter", "the keepers", "close", "the lantern shop", "每年冬天，守卷人们都不会关闭灯笼店。", 5],
  ["no", "Last night", "the keeper", "send", "the letter", "昨晚，守卷人没有寄出那封信。", 8],
  ["no", "Yesterday", "Max", "get", "a book from the library", "昨天，马克斯没有从图书馆拿到书。", 8],
  ["no", "Last Saturday", "the twins", "buy", "any rice cakes", "上周六，双胞胎没有买米糕。", 7],
  ["no", "Yesterday afternoon", "the children", "find", "the little blue boat", "昨天下午，孩子们没有找到那艘蓝色小船。", 2],
  ["ask", "every morning", "Max", "go", "to school by bike", "马克斯每天早上都骑自行车上学吗？", 7],
  ["ask", "on Fridays", "the keeper", "wear", "a blue scarf", "每周五，守卷人会戴一条蓝围巾吗？", 1],
  ["ask", "every Saturday", "the children", "visit", "the old park", "孩子们每周六都去老公园吗？", 7],
  ["ask", "on Sundays", "the twins", "help", "at the fruit stall", "每周日，双胞胎都在水果摊帮忙吗？", 7],
  ["ask", "yesterday", "the blue bird", "bring", "a red ribbon to the nest", "昨天，蓝鸟把一条红丝带带回巢了吗？", 0],
  ["ask", "last night", "Amy", "meet", "Max by the river", "昨晚，艾米在河边见到马克斯了吗？", 6],
  ["ask", "last Monday", "the children", "have", "lunch in the school garden", "上周一，孩子们在校园花园里吃了午饭吗？", 7],
  ["ask", "yesterday morning", "Amy and Max", "leave", "their bags at the gate", "昨天早上，艾米和马克斯把书包留在门边了吗？", 8]
];

extra.push(
  ["say","Every Friday","the keeper","pack","lunch for the hikers","每周五，守卷人为徒步者准备午餐。",1],
  ["say","Yesterday","Amy","write","a note to the gardener","昨天，艾米给园丁写了一张便条。",4],
  ["say","On Sundays","the twins","go","to the bird garden","每周日，双胞胎都去鸟园。",7],
  ["say","Last weekend","the children","make","paper lanterns","上周末，孩子们做了纸灯笼。",2],
  ["no","Every night","Max","leave","the gate open","每天晚上，马克斯都不会让门开着。",6],
  ["no","Yesterday afternoon","the keeper","take","a basket to the market","昨天下午，守卷人没带篮子去市场。",3],
  ["no","On Mondays","the young birds","fly","over the river","每周一，小鸟们都不会飞过河。",4],
  ["no","Last Sunday","the children","ride","their bikes to the lake","上周日，孩子们没骑车去湖边。",8],
  ["ask","every morning","Amy","feed","the birds","艾米每天早晨都喂鸟吗？",5],
  ["ask","on Saturdays","the keepers","open","the west gate","守卷人每周六都打开西门吗？",8],
  ["ask","last night","Max","hear","the night bell","马克斯昨晚听见夜钟了吗？",6],
  ["ask","yesterday","Amy and Max","see","the silver boat","昨天艾米和马克斯看见银色小船了吗？",1]
);
const pluralSubjects = new Set(["the twins", "the young birds", "the birds", "the keepers", "the children", "Amy and Max"]);
const pastTime = /^(last|yesterday)\b|\bago$/i;
const shuffled = (words, seed) => {
  const copy = [...words];
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const at = seed % (i + 1);
    [copy[i], copy[at]] = [copy[at], copy[i]];
  }
  return copy;
};

function getRow(id, variant) {
  if (id < original.length) {
    const mode = id < 4 ? "say" : id < 8 ? "no" : "ask";
    return [mode, ...original[id][variant ? (variant - 1) % 2 + 1 : 0]];
  }
  const base = extra[id - original.length];
  if (!variant) return base;
  const [mode, time, subject] = base;
  const matches = reviews.filter(item => item[0] === mode &&
    pastTime.test(item[1]) === pastTime.test(time) &&
    pluralSubjects.has(item[2]) === pluralSubjects.has(subject));
  return matches[(variant - 1) % matches.length];
}

export function lesson(id, variant = 0) {
  const [mode, time, subject, action, object, meaning, motif] = getRow(id, variant);
  const forms = verbs[action].slice(0, 3);
  const tense = pastTime.test(time) ? "past" : "regular";
  const plural = pluralSubjects.has(subject);
  const aux = tense === "past" ? "did" : plural ? "do" : "does";
  let parts, keys, choices, rules;
  const timeRule = tense === "past" ? "时间词说明事情发生在过去。" : "时间词说明这是平时反复发生的事。";
  const subjectRule = plural ? "动作的主语是复数。" : "动作的主语是第三人称单数。";
  if (mode === "say") {
    parts = [time + ", " + subject + " ", " " + object + "."];
    keys = [forms[tense === "past" ? 2 : plural ? 0 : 1]];
    choices = [forms];
    rules = [timeRule + (tense === "regular" ? subjectRule : "")];
  } else if (mode === "no") {
    parts = [time + ", " + subject + " ", " ", " " + object + "."];
    keys = [{ do: "don't", does: "doesn't", did: "didn't" }[aux], forms[0]];
    choices = [["don't", "doesn't", "didn't"], forms];
    rules = [timeRule + (tense === "regular" ? subjectRule : ""), "don't、doesn't、didn't 后面用动词原形。"];
  } else {
    parts = ["", " " + subject + " ", " " + object + " " + time + "?"];
    keys = [aux[0].toUpperCase() + aux.slice(1), forms[0]];
    choices = [["Do", "Does", "Did"], forms];
    rules = [timeRule + (tense === "regular" ? subjectRule : ""), "用 Do、Does、Did 提问时，后面的动作词用原形。"];
  }
  return {
    id, parts, keys, choices: choices.map((options, index) => shuffled(options, 121 + 31 * id + 47 * index + variant * 539)),
    meaning, motif, rules, time, subject, action,
    evidence:id>=60?shuffled([time,subject,object],id*77+variant*313):null
  };
}
export function sentence(question, answers) {
  return question.parts.map((part, i) => part + (i < answers.length ? answers[i] : "")).join("");
}
