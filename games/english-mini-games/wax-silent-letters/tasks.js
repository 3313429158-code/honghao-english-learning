const patterns = {
  kn: {cut: "k", cue: "听开头：先出来的是 /n/。", why: "kn 在这些词的开头读 /n/，k 不单独发音。"},
  wr: {cut: "w", cue: "听开头：先出来的是 /r/。", why: "wr 在这些词的开头读 /r/，w 不单独发音。"},
  mb: {cut: "b", cue: "听到 /m/ 以后，词尾还有 /b/ 吗？", why: "这些词末尾的 mb 读 /m/，b 不单独发音。"},
  t:  {cut: "t", cue: "听中间的 /s/ 后面，有没有听到 /t/？", why: "这个词里的 t 靠近 s，跟读时听不到单独的 /t/。"},
  gh: {cut: "gh", cue: "听 i 附近的长音 /aɪ/，找它后面连在一起的两格。", why: "这组词的 igh 整体读 /aɪ/，gh 没有独立的辅音。要标出 g 和 h 两格。"},
  gn: {cut: "g", cue: "听词尾的 /n/ 前面：有没有 /g/？", why: "这个词末尾的 gn 读 /n/，g 不单独发音。"},
  w:  {cut: "w", cue: "慢慢跟读：在拼写中找一个没有读出 /w/ 的字母。", why: "这个词里的 w 不读 /w/，但拼写要保留。"},
  h:  {cut: "h", cue: "听开头：先听到的是元音，还是 /h/？", why: "这个词从元音开始，开头的 h 不发音。"},
  s:  {cut: "s", cue: "听 /aɪ/ 附近：有没有清楚的 /s/？", why: "这个词里的 s 没有读出 /s/，拼写要保留。"},
};

// Every row has a main word and two new context and vocabulary variants.
const sets = [
  ["kn", ["knot","绳结","Tie a knot at the end of the string."], ["knob","旋钮","Turn the knob to open the box."], ["knit","编织","I can knit a scarf for winter."]],
  ["wr", ["wrap","包裹","Wrap the gift in blue paper."], ["wrist","手腕","She wears a watch on her wrist."], ["wrench","扳手","I need a wrench for this bolt."]],
  ["mb", ["lamb","小羊","The lamb follows its mother."], ["thumb","拇指","Press the clay with your thumb."], ["comb","梳子","I left my comb by the mirror."]],
  ["kn", ["knee","膝盖","He has a small mark on his knee."], ["knife","小刀","Use a butter knife to spread the jam."], ["kneel","跪下","We kneel beside the garden bed."]],
  ["wr", ["write","写","Write your name on the back of the card."], ["wrong","错误的","I picked the wrong bag."], ["wreck","残骸","We saw the wreck of an old ship."]],
  ["mb", ["climb","攀爬","We climb the wide steps to the tower."], ["crumb","面包屑","A tiny crumb fell onto the plate."], ["limb","大树枝","A bird landed on a low limb of the tree."]],

  ["t",  ["listen","听","Listen to the birds in the garden."], ["fasten","扣紧","Fasten the strap on your helmet."], ["glisten","闪光","The wet stones glisten in the sun."]],
  ["gh", ["light","灯光","The light came from a tiny window."], ["night","夜晚","We could see the moon at night."], ["right","右边","The red box is on the right."]],
  ["mb", ["numb","麻木的","My fingers went numb in the cold."], ["tomb","坟墓","We saw a picture of an ancient tomb."], ["bomb","炸弹","An old bomb was part of the museum display."]],
  ["t",  ["castle","城堡","The old castle stands above the town."], ["whistle","吹口哨","My sister can whistle a tune."], ["nestle","舒适地依偎","The chicks nestle under their mother."]],
  ["gh", ["high","高的","The kite flew high above the field."], ["sigh","叹气","She let out a sigh of relief."], ["thigh","大腿","The shorts reach halfway down my thigh."]],
  ["kn", ["knock","敲","Knock on the door before you go in."], ["know","知道","Do you know the name of this street?"], ["knuckle","指关节","Tap on the desk with one knuckle."]],

  ["wr", ["wrote","写了","Lily wrote a note for her brother."], ["written","写好的","Read the written instructions first."], ["wring","拧干","Wring the water out of the towel."]],
  ["gh", ["bright","明亮的","A bright star appeared above the barn."], ["sight","看见的景象","The sea was a welcome sight."], ["flight","航班","Our flight leaves in the morning."]],
  ["t",  ["soften","变软","Wait for the butter to soften."], ["moisten","弄湿","Moisten the soil before you plant the seeds."], ["rustle","沙沙作响","Dry leaves rustle under our feet."]],
  ["mb", ["plumb","垂直的","Check that the new post is plumb."], ["succumb","受不住","Some plants succumb to a hard frost."], ["womb","子宫","The baby grows in the womb before birth."]],
  ["kn", ["known","已知的","Use the known length to check the scale."], ["knelt","跪下了","She knelt down to tie her shoelace."], ["knapsack","背包","He carried lunch in his knapsack."]],
  ["t",  ["bustle","忙碌喧闹","I like the bustle of the morning market."], ["hustle","赶紧行动","We need to hustle to catch the bus."], ["bristle","竖起毛发","Cats may bristle when they are frightened."]],

  ["wr", ["wrinkle","皱褶","There is a wrinkle in the tablecloth."], ["wriggle","扭动","The worm starts to wriggle."], ["wrung","拧过","She wrung the cloth out over the sink."]],
  ["gh", ["tight","紧的","The lid is too tight for me to open."], ["slight","轻微的","There was a slight change in the color."], ["fight","打架","The two dogs started to fight."]],
  ["gn", ["sign","标牌","Read the sign beside the path."], ["design","设计","Can you design a cover for this book?"], ["assign","分配","We can assign one job to each team."]],
  ["w",  ["answer","回答","Please answer the first question."], ["sword","剑","The wooden sword is part of the costume."], ["two","二","Two ducks are swimming in the pond."]],
  ["h",  ["hour","小时","We waited for an hour at the station."], ["honest","诚实的","Thank you for giving me an honest answer."], ["honor","荣誉","It was an honor to meet the artist."]],
  ["s",  ["island","岛","We took a boat to the island."], ["isle","小岛","The small isle was covered with trees."], ["aisle","过道","Please keep the aisle clear."]],
];

export const chapters = ["开板练习", "留意词中和词尾", "换词辨音", "混合刮印"];
export const mainCount = sets.length;
export const reviewIds = sets.flatMap((_, index) => [index * 3 + 1, index * 3 + 2]);

export function taskFor(id) {
  const base = Math.floor(id / 3);
  const [key, ...words] = sets[base];
  const [word, meaning, sentence] = words[id % 3];
  const pattern = patterns[key];
  const start = word.indexOf(pattern.cut);
  const skipped = [...pattern.cut].map((_, offset) => start + offset);
  return {id, word, meaning, sentence, pattern, skipped, chapter: Math.floor(base / 6)};
}
