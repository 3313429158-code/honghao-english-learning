export const sections = ["写下见闻", "练习否定", "向金鸟提问"];
export const ornaments = ["朱羽", "蓝羽", "翠羽", "金羽"];
export const verbs = {
  fly: ["fly", "flies", "flew", "飞"], light: ["light", "lights", "lit", "点亮"],
  sing: ["sing", "sings", "sang", "唱"], find: ["find", "finds", "found", "找到"],
  land: ["land", "lands", "landed", "落下"], open: ["open", "opens", "opened", "打开"],
  ring: ["ring", "rings", "rang", "敲响"], grow: ["grow", "grows", "grew", "长出"],
  lead: ["lead", "leads", "led", "带领"], bring: ["bring", "brings", "brought", "带来"],
  carry: ["carry", "carries", "carried", "携带"], see: ["see", "sees", "saw", "看见"],
  take: ["take", "takes", "took", "拿走"], make: ["make", "makes", "made", "制作"],
  cross: ["cross", "crosses", "crossed", "穿过"]
};

// Each row records the subject, time phrase, and action independently of the choices.
const chapters = [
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
const pluralSubjects = new Set(["the twins", "the young birds", "the birds", "the keepers"]);
const pastTime = /^(last|yesterday)\b/i;
const shuffled = (words, seed) => {
  const copy = [...words];
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const at = seed % (i + 1);
    [copy[i], copy[at]] = [copy[at], copy[i]];
  }
  return copy;
};

export function lesson(id, variant = 0) {
  const [time, subject, action, object, meaning, motif] = chapters[id][variant ? (variant - 1) % 2 + 1 : 0];
  const forms = verbs[action].slice(0, 3);
  const tense = pastTime.test(time) ? "past" : "regular";
  const plural = pluralSubjects.has(subject);
  const aux = tense === "past" ? "did" : plural ? "do" : "does";
  let parts, keys, choices, rules;
  const timeRule = tense === "past" ? "时间词说明事情发生在过去。" : "时间词说明这是平时反复发生的事。";
  const subjectRule = plural ? "动作的主语是复数。" : "动作的主语是第三人称单数。";
  if (id < 4) {
    parts = [time + ", " + subject + " ", " " + object + "."];
    keys = [forms[tense === "past" ? 2 : plural ? 0 : 1]];
    choices = [forms];
    rules = [timeRule + (tense === "regular" ? subjectRule : "")];
  } else if (id < 8) {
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
    meaning, motif, rules, time, subject, action
  };
}
export function sentence(question, answers) {
  return question.parts.map((part, i) => part + (i < answers.length ? answers[i] : "")).join("");
}
