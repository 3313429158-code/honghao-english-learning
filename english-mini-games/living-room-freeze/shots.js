"use strict";

const people = {
  nora: {name:"Nora", cn:"诺拉", top:"#c67562", skin:"#f5bd89", hair:"#59403c", shape:"child"},
  leo: {name:"Leo", cn:"利奥", top:"#498781", skin:"#b87650", hair:"#332a23", shape:"child"},
  dad: {name:"Dad", cn:"爸爸", top:"#627d9b", skin:"#eab184", hair:"#4f352a", shape:"adult"},
  mum: {name:"Mum", cn:"妈妈", top:"#be7851", skin:"#f5c49b", hair:"#6d4740", shape:"adult"},
  gran: {name:"Grandma", cn:"奶奶", top:"#778c69", skin:"#d99972", hair:"#b4aeab", shape:"adult"},
  pop: {name:"Grandpa", cn:"爷爷", top:"#ae7357", skin:"#e9ad7c", hair:"#a6a0a0", shape:"adult"},
  may: {name:"Aunt May", cn:"梅姨", top:"#a6738f", skin:"#c1845e", hair:"#302b2a", shape:"adult"},
  ben: {name:"Ben", cn:"本", top:"#9b894c", skin:"#e5a87f", hair:"#3b3029", shape:"child"}
};

const actions = {
  puzzle:["nora","putting together a puzzle","put together a puzzle","拼拼图","puzzle"],
  blocks:["leo","building a block tower","build a block tower","搭积木塔","tower"],
  color:["dad","colouring a picture","colour a picture","给画涂色","pencil"],
  ribbon:["mum","wrapping a present","wrap a present","包礼物","gift"],
  cards:["gran","sorting the cards","sort the cards","整理卡片","card"],
  buttons:["pop","sewing on a button","sew on a button","缝纽扣","button"],
  toys:["may","putting away the toys","put away the toys","收玩具","train"],
  paper:["ben","folding a paper plane","fold a paper plane","折纸飞机","paper"],
  roll:["nora","rolling out the dough","roll out the dough","擀面团","dough"],
  mix:["leo","stirring the batter","stir the batter","搅拌面糊","bowl"],
  rinse:["dad","rinsing a cup","rinse a cup","冲洗杯子","cup"],
  slice:["mum","slicing a cucumber","slice a cucumber","切黄瓜","cucumber"],
  set:["gran","setting out the plates","set out the plates","摆盘子","plate"],
  pour:["pop","pouring the juice","pour the juice","倒果汁","jug"],
  wash:["may","washing the strawberries","wash the strawberries","洗草莓","berry"],
  stack:["ben","stacking the bowls","stack the bowls","叠放碗","bowl"],
  seeds:["nora","planting the seeds","plant the seeds","种种子","plant"],
  sweep:["leo","sweeping the floor","sweep the floor","扫地","broom"],
  chalk:["dad","drawing with chalk","draw with chalk","用粉笔画画","pencil"],
  pots:["mum","moving a flowerpot","move a flowerpot","搬花盆","plant"],
  leaves:["gran","checking the leaves","check the leaves","查看叶子","leaf"],
  water:["pop","watering the herbs","water the herbs","给香草浇水","water"],
  soil:["may","scooping up the soil","scoop up the soil","舀土","soil"],
  clips:["ben","clipping the socks to the line","clip the socks to the line","把袜子夹到晾衣绳上","clip"],
  scarves:["nora","folding a scarf","fold a scarf","折围巾","cloth"],
  tie:["leo","tying his shoelaces","tie his shoelaces","系鞋带","shoe"],
  keys:["dad","looking for his keys","look for his keys","找钥匙","key"],
  boots:["mum","wiping the boots","wipe the boots","擦靴子","boot"],
  note:["gran","writing a note","write a note","写便条","card"],
  coats:["pop","hanging up a coat","hang up a coat","挂外套","coat"],
  snacks:["may","packing the snacks","pack the snacks","把零食装好","bag"],
  backpack:["ben","checking his backpack","check his backpack","检查背包","bag"],
  jacket:["nora","buttoning her jacket","button her jacket","扣外套纽扣","button"]
};

const performers = Object.fromEntries(Object.entries(actions).map(([id,[person,doing,base,cnAction,prop]]) =>
  [id,{...people[person],doing,base,cnAction,prop}]
));

const events = {
  piece:["A puzzle piece slid off the table","一块拼图从桌上滑了下去","puzzle"],
  button:["A button rolled under the sofa","一颗纽扣滚到了沙发底下","button"],
  tower:["A tower of blocks tipped over","积木塔倒了","tower"],
  train:["The toy train stopped at the bridge","玩具火车在桥边停下了","train"],
  boxcat:["The cat climbed into a cardboard box","小猫钻进了纸箱","cat"],
  basketsock:["The dog pulled a sock out of the basket","小狗从篮子里叼出一只袜子","dog"],
  planerug:["A paper plane landed on the rug","纸飞机落在了地毯上","paper"],
  boatslide:["A paper boat slid across the table","一只纸船从桌面滑了过去","boat"],
  ballbasket:["A ball bounced into the toy basket","一个球弹进了玩具篮","ball"],
  carseat:["A toy car rolled under a chair","一辆玩具车滑到了椅子底下","car"],
  crayon:["A crayon snapped in half","一支蜡笔断成了两截","pencil"],
  marker:["A felt-tip pen left a dot on the table","彩笔在桌上留了个小点","pencil"],
  sticker:["A sticker stuck to Ben's sleeve","一张贴纸粘在了本的袖子上","card"],
  ribbonslip:["A ribbon slipped off the gift box","一条丝带从礼物盒上滑落了","gift"],
  spintop:["The spinning top slid off the table","陀螺从桌上滑落了","top"],
  coin:["A coin dropped behind the sofa","一枚硬币掉到了沙发后面","coin"],
  spoon:["A spoon clinked against the bowl","勺子碰到碗，叮了一声","bowl"],
  jam:["A dab of jam landed on the counter","一小点果酱落在了台面上","jar"],
  batter:["A drop of batter splashed onto a plate","一滴面糊溅到了盘子上","plate"],
  berry:["A strawberry landed in the mixing bowl","一颗草莓落进了搅拌碗","berry"],
  lid:["The lid popped off the jar","罐子的盖子弹开了","jar"],
  juice:["The orange juicer stopped","榨汁机停了","juice"],
  sinkbubble:["A bubble burst in the sink","洗碗池里有个泡泡破了","bubble"],
  cuprims:["Water reached the rim of the cup","水刚好漫到了杯沿","cup"],
  flour:["A puff of flour rose from the bag","面粉袋里腾起一小团面粉","flour"],
  dough:["Some dough stuck to Nora's fingers","一点面团粘在诺拉手上了","dough"],
  pancake:["The first pancake flipped over","第一张煎饼翻了个面","plate"],
  tea:["A tea bag sank in the cup","茶包沉到了杯子里","cup"],
  toastchip:["A corner of the toast broke off","吐司掉下来一小角","toast"],
  cheeseknife:["A slice of cheese stuck to the knife","一片奶酪粘在了刀上","cheese"],
  lemon:["A lemon rolled under the table","一个柠檬滚到了桌下","lemon"],
  biscuit:["A biscuit broke in half","一块饼干掰成了两半","biscuit"],
  butterfly:["A butterfly landed on the railing","一只蝴蝶落在了栏杆上","butterfly"],
  ladybird:["A ladybird climbed onto a leaf","一只瓢虫爬上了一片叶子","bug"],
  dryleaf:["A dry leaf dropped into the watering can","一片枯叶掉进了浇水壶","dryleaf"],
  seedpack:["A breeze scattered three seed packets","一阵风吹散了三包种子","card"],
  raindrop:["A raindrop landed on a flowerpot","一滴雨落在了花盆上","drop"],
  snail:["A snail appeared on the rim of the pot","一只蜗牛出现在花盆边上","snail"],
  birdseed:["A bird pecked at a seed","一只小鸟啄了一下种子","bird"],
  bee:["A bee flew out of a flower","一只蜜蜂从花里飞了出来","bee"],
  clothespin:["A clothespin snapped shut","一个晾衣夹啪地合上了","clip"],
  gardenglove:["A garden glove slipped off the ledge","一只园艺手套从台沿上滑下来了","glove"],
  leafdrop:["A drop of water fell from a leaf","一滴水从叶子上落了下来","drop"],
  soapbubble:["A soap bubble popped by the railing","栏杆边的一个肥皂泡破了","bubble"],
  planttag:["A plant label fell out of the soil","一块植物标签从土里掉了出来","plant"],
  pebble:["A pebble clicked against a pot","一颗小石子碰了花盆一下","plant"],
  windchime:["The wind chime gave a single note","风铃响了一声","chime"],
  feather:["A small feather floated onto the bench","一根小羽毛飘落在长凳上","leaf"],
  bus:["A bus pulled up outside","一辆公交车停在了外面","bus"],
  board:["A skateboard slid off the bench","一块滑板从长凳上滑了下来","board"],
  birthday:["A birthday card slipped out of the shopping bag","一张生日卡从购物袋里滑了出来","card"],
  dogmat:["A dog sat down on the doormat","一只小狗坐在了门垫上","dog"],
  umbrella:["An umbrella sprang open","一把雨伞突然撑开了","umbrella"],
  zip:["A zipper caught on a scarf","拉链卡住了围巾","bag"],
  keyhole:["A key slipped through a hole in the bag","一把钥匙从包上的破洞滑了出来","key"],
  buckle:["A shoe buckle clicked into place","鞋扣咔哒一声扣上了","shoe"],
  ticket:["A ticket slid out of a pocket","一张车票从口袋里滑了出来","card"],
  lace:["A shoelace came undone","一根鞋带松开了","shoe"],
  hat:["A hat landed on the coat rack","一顶帽子落在了衣帽架上","hat"],
  smallbox:["A small box slid off the bench","一个小盒子从长凳上滑了下去","gift"],
  scarf:["A scarf fell out of a coat sleeve","一条围巾从外套袖子里掉了出来","cloth"],
  bottle:["A water bottle rolled onto the mat","一个水瓶滚到了门垫上","cup"],
  lift:["The lift arrived at our floor","电梯到我们这一层了","lift"],
  catdash:["The cat darted past the shoes","小猫从鞋子旁一下跑了过去","cat"]
};

const episodes = [
  {title:"地毯上的小插曲", topic:"while · 动作正在进行", scene:"playroom", pairs:[
    ["puzzle 2 4 blocks 5 7 piece whileA","cards 5 7 toys 2 4 button whileA"],
    ["color 5 8 ribbon 2 4 tower whileB","paper 1 3 cards 5 7 train whileB"],
    ["toys 3 5 buttons 6 8 boxcat whileA","blocks 5 7 puzzle 1 3 basketsock whileA"],
    ["paper 1 3 puzzle 4 7 planerug whileB","ribbon 5 8 color 2 3 boatslide whileB"],
    ["toys 6 8 blocks 2 5 ballbasket whileA","cards 2 3 paper 5 8 carseat whileA"],
    ["color 2 6 buttons 5 8 crayon whileB","toys 4 6 puzzle 2 4 marker whileB"],
    ["cards 4 6 paper 2 5 sticker whileA","buttons 2 4 ribbon 4 6 ribbonslip whileA"],
    ["puzzle 1 4 color 6 8 spintop whileB","blocks 6 7 toys 3 5 coin whileB"]
  ]},
  {title:"厨房里的小意外", topic:"just as · 动作刚开始", scene:"kitchen", pairs:[
    ["mix 3 6 set 6 8 spoon startA","pour 5 8 rinse 2 4 jam startA"],
    ["slice 2 5 mix 6 8 batter startB","set 5 8 stack 3 7 berry startB"],
    ["pour 5 7 roll 2 5 lid startA","wash 4 6 stack 2 5 juice startA"],
    ["rinse 3 7 wash 5 8 sinkbubble startB","roll 1 4 pour 6 8 cuprims startB"],
    ["wash 2 6 set 4 7 flour startA","roll 6 8 slice 1 4 dough startA"],
    ["mix 3 5 rinse 4 8 pancake startB","stack 4 6 set 2 7 tea startB"],
    ["rinse 4 8 mix 2 6 toastchip startA","slice 3 6 wash 6 8 cheeseknife startA"],
    ["set 2 5 slice 5 8 lemon startB","pour 5 7 mix 4 6 biscuit startB"]
  ]},
  {title:"阳台上的小访客", topic:"before / after · 开始前与结束后", scene:"balcony", pairs:[
    ["seeds 4 6 sweep 1 4 butterfly beforeA","pots 6 8 soil 2 6 ladybird beforeA"],
    ["sweep 2 6 leaves 3 5 dryleaf afterB","clips 2 6 water 4 8 seedpack afterB"],
    ["leaves 2 5 soil 5 7 raindrop beforeB","chalk 6 8 water 3 7 snail beforeB"],
    ["water 1 5 chalk 3 8 birdseed afterA","soil 3 7 seeds 2 8 bee afterA"],
    ["clips 5 7 pots 2 6 clothespin beforeA","sweep 3 7 clips 2 5 gardenglove beforeA"],
    ["soil 2 4 chalk 3 6 leafdrop afterB","water 4 8 leaves 2 5 soapbubble afterB"],
    ["pots 1 4 chalk 4 7 planttag beforeB","leaves 4 7 sweep 2 6 pebble beforeB"],
    ["seeds 2 6 clips 3 8 windchime afterA","chalk 1 4 soil 4 7 feather afterA"]
  ]},
  {title:"出门前的三分钟", topic:"合拍 · 同时满足两条时间线索", scene:"entry", pairs:[
    ["tie 2 6 backpack 4 8 bus both","note 4 7 jacket 2 5 board both"],
    ["keys 4 8 boots 2 5 birthday whileA-afterB","scarves 3 7 backpack 2 4 dogmat whileA-afterB"],
    ["backpack 5 8 coats 2 7 umbrella whileB-beforeA","snacks 6 8 scarves 3 7 zip whileB-beforeA"],
    ["keys 2 5 note 5 8 keyhole both","boots 3 7 tie 5 8 buckle both"],
    ["snacks 4 8 coats 2 7 ticket whileA-afterB","backpack 5 8 keys 2 6 lace whileA-afterB"],
    ["coats 4 7 tie 1 6 hat whileB-beforeA","note 5 7 boots 2 7 smallbox whileB-beforeA"],
    ["scarves 2 7 boots 4 6 scarf both","jacket 3 6 snacks 5 8 bottle both"],
    ["note 3 6 keys 2 4 lift whileA-afterB","coats 4 8 backpack 3 6 catdash whileA-afterB"]
  ]}
];

function makeShot(spec) {
  const [a,s1,e1,b,s2,e2,event,rule] = spec.split(" ");
  return {actors:[{id:a,start:+s1,end:+e1},{id:b,start:+s2,end:+e2}], event, rule};
}

function active(take, frame) {
  return take.start <= frame && frame <= take.end;
}

function accepts(shot, frame) {
  const [a,b] = shot.actors;
  switch (shot.rule) {
    case "whileA": return active(a,frame);
    case "whileB": return active(b,frame);
    case "startA": return frame === a.start;
    case "startB": return frame === b.start;
    case "beforeA": return frame < a.start;
    case "beforeB": return frame < b.start;
    case "afterA": return frame > a.end;
    case "afterB": return frame > b.end;
    case "both": return active(a,frame) && active(b,frame);
    case "whileA-afterB": return active(a,frame) && frame > b.end;
    case "whileB-beforeA": return active(b,frame) && frame < a.start;
  }
}

function scriptFor(shot) {
  const [a,b] = shot.actors.map(take => performers[take.id]);
  const [event,cnEvent] = events[shot.event];
  let suffix;
  let cnSuffix;
  switch (shot.rule) {
    case "whileA":
    case "whileB": {
      const person = shot.rule.endsWith("A") ? a : b;
      suffix = "while " + person.name + " was " + person.doing;
      cnSuffix = person.cn + "正在" + person.cnAction + "时";
      break;
    }
    case "startA":
    case "startB": {
      const person = shot.rule.endsWith("A") ? a : b;
      suffix = "just as " + person.name + " started to " + person.base;
      cnSuffix = person.cn + "刚开始" + person.cnAction + "时";
      break;
    }
    case "beforeA":
    case "beforeB": {
      const person = shot.rule.endsWith("A") ? a : b;
      suffix = "before " + person.name + " started to " + person.base;
      cnSuffix = "在" + person.cn + "开始" + person.cnAction + "之前";
      break;
    }
    case "afterA":
    case "afterB": {
      const person = shot.rule.endsWith("A") ? a : b;
      suffix = "after " + person.name + " finished " + person.doing;
      cnSuffix = "在" + person.cn + "结束" + person.cnAction + "之后";
      break;
    }
    case "both":
      suffix = "while " + a.name + " was " + a.doing + " and " + b.name + " was " + b.doing;
      cnSuffix = a.cn + "正在" + a.cnAction + "，" + b.cn + "也正在" + b.cnAction + "时";
      break;
    case "whileA-afterB":
      suffix = "while " + a.name + " was " + a.doing + ", after " + b.name + " finished " + b.doing;
      cnSuffix = a.cn + "仍在" + a.cnAction + "、而" + b.cn + "已经结束" + b.cnAction + "时";
      break;
    case "whileB-beforeA":
      suffix = "while " + b.name + " was " + b.doing + ", before " + a.name + " started to " + a.base;
      cnSuffix = b.cn + "正在" + b.cnAction + "、而" + a.cn + "还没开始" + a.cnAction + "时";
      break;
  }
  return [event + " " + suffix + ".", cnSuffix + "，" + cnEvent + "。"];
}
