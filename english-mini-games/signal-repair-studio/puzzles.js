"use strict";

const stations = [
  { name:'辅音接入舱', english:'Consonant Hangar', asset:'receiver', focus:'sh / ch / th / wh / ph', alt:'青柠色接收天线、钴蓝圆台和有方向感的错位拼贴。' },
  { name:'元音轨道站', english:'Vowel Rail', asset:'rail', focus:'ea / ee / ai / ay / oa / ow', alt:'冷青轨道通向轨道站深处，沿线有蓝紫色矩形切片。' },
  { name:'双片中继塔', english:'Twin Relay Tower', asset:'relay', focus:'两处缺口 · 前后字母片', alt:'洋红色中继塔高出紫色城市，信号切片沿屋顶斜向延伸。' },
  { name:'同音广播室', english:'Soundalike Booth', asset:'broadcast', focus:'hear / here · right / write', alt:'深紫夜空下的广播室，冷青信号弧线绕着屋顶接收器。' },
];

const orders = [
  [
    [['_ip','The _ sailed across the sea.',['sh'],'在海上航行的是轮船。'],['_ell','I found a _ on the beach.',['sh'],'在海滩上捡到一个贝壳。']],
    [['_air','Please sit on the _.',['ch'],'可以坐在椅子上。'],['_eese','I put some _ in my sandwich.',['ch'],'三明治里放的是奶酪。']],
    [['_ree','I have two red pens and one blue pen. That makes _ pens.',['th'],'两支红笔加一支蓝笔，一共三支。'],['_in','The paper is very _. I can almost see through it.',['th'],'纸几乎能透过去，说明它很薄。']],
    [['_ale','The _ swam to the surface to breathe.',['wh'],'会上浮换气的大动物是鲸。'],['_eel','One _ on my bicycle is broken.',['wh'],'自行车坏掉的是一个车轮。']],
    [['_one','I use my _ to call Grandma.',['ph'],'用手机给奶奶打电话。'],['_oto','Here is a _ of my dog.',['ph'],'这是我家小狗的一张照片。']],
    [['fi_','A _ can breathe under water.',['sh'],'能在水下呼吸的是鱼。'],['bru_','I need a _ to paint this picture.',['sh'],'画画要用画笔。']],
    [['lun_','We eat _ at school at noon.',['ch'],'中午在学校吃的是午饭。'],['ben_','We sat on a _ in the park.',['ch'],'公园里坐的是长椅。']],
    [['_oe','I cannot find my left _.',['sh'],'找不到左脚的那只鞋。'],['_op','The _ sells notebooks and pencils.',['sh'],'售卖笔记本和铅笔的是商店。']],
    [['_umb','She gave me a _ up.',['th'],'给了我一个大拇指，表示赞同。'],['tee_','I brush my _ before bed.',['th'],'睡前刷的是牙。']],
    [['_ite','Fresh snow is _.',['wh'],'新下的雪是白色。'],['_isper','Please _ so you do not wake the baby.',['wh'],'为了不吵醒宝宝，要轻声说。']],
    [['dol_in','The _ jumped out of the water.',['ph'],'从水里跳出来的是海豚。'],['ele_ant','An _ has a long trunk.',['ph'],'长鼻子的动物是大象。']],
    [['_ild','A _ is playing with a toy train.',['ch'],'正在玩玩具火车的是一个孩子。'],['pea_','This _ is sweet and has a stone inside.',['ch'],'里面有果核的甜水果是桃子。']],
  ],
  [
    [['b_t','A little _ floated across the pond.',['oa'],'漂在水面上的是小船。'],['c_t','Put on your _ before you go outside.',['oa'],'出门前穿上外套。']],
    [['r_n','Take an umbrella. It might _ soon.',['ai'],'拿伞是因为可能会下雨。'],['tr_n','We took the _ to the next town.',['ai'],'乘火车去下一个镇。']],
    [['l_f','A yellow _ fell from the tree.',['ea'],'从树上落下的是树叶。'],['p_ch','I ate a juicy _ after dinner.',['ea'],'晚饭后吃了多汁的桃子。']],
    [['s_d','Put one _ in the pot and water it.',['ee'],'放进花盆后浇水的是种子。'],['gr_n','Most leaves look _ in spring.',['ee'],'春天大多数叶子是绿色。']],
    [['d_','Saturday is my favourite _ of the week.',['ay'],'周六是一周里最喜欢的一天。'],['pl_','Let us _ a game after school.',['ay'],'放学后一起玩游戏。']],
    [['sn_','We made a snowman from fresh _.',['ow'],'用新下的雪堆雪人。'],['gr_','These plants need sunlight to _.',['ow'],'这些植物需要阳光才能生长。']],
    [['m_n','The _ looks round tonight.',['oo'],'今晚看到圆圆的月亮。'],['sp_n','Use a _ to stir the soup.',['oo'],'用勺子搅汤。']],
    [['cl_d','A dark _ covered the sun.',['ou'],'遮住太阳的是一片乌云。'],['h_se','They live in a small _ with a garden.',['ou'],'他们住在带花园的小房子里。']],
    [['r_d','Look both ways before you cross the _.',['oa'],'过马路前要看左右。'],['g_t','The _ climbed up a rock on the farm.',['oa'],'农场里爬上岩石的是山羊。']],
    [['t_l','The dog wagged its _.',['ai'],'狗摇的是尾巴。'],['p_nt','We will _ the door blue.',['ai'],'要把门刷成蓝色。']],
    [['b_ch','We built a sandcastle on the _.',['ea'],'在沙滩上堆沙堡。'],['r_d','I _ a story every night before bed.',['ea'],'这里是每天都读故事，不是过去某次读过。']],
    [['f_d','Please _ the cat before you leave.',['ee'],'离开前要喂猫。'],['f_t','My _ are wet because I stepped in a puddle.',['ee'],'踩进水坑，两只脚湿了。']],
  ],
  [
    [['_ee_','The _ ate grass on the hill.',['sh','p'],'山上吃草的是绵羊。留意开头和末尾。'],['_ee_','Please hand me a _ of paper.',['sh','t'],'a sheet of paper 是一张纸。']],
    [['_ee_','There is some _ on the pizza.',['ch','se'],'披萨上放的是奶酪。'],['_ur_','A bell rang from the old _.',['ch','ch'],'钟声从老教堂传来，开头和末尾都要修。']],
    [['b_a_','A bird sat on a _ of the tree.',['r','nch'],'小鸟停在一根树枝上。'],['_en_','The two friends sat on a park _.',['b','ch'],'两个人坐在公园长椅上。']],
    [['_ai_','A long _ stopped at the station.',['tr','n'],'停在车站的是火车。'],['_ai_','The _ made puddles on the road.',['r','n'],'路上的水洼是雨造成的。']],
    [['_oa_','Milo hung his _ on a hook.',['c','t'],'挂在钩子上的是外套。'],['_oa_','The _ had a little sail.',['b','t'],'带着一张小帆的是船。']],
    [['_oo_','I used a _ to eat my soup.',['sp','n'],'喝汤用的是勺子。'],['_oo_','We watched the _ rise at night.',['m','n'],'晚上看升起的月亮。']],
    [['_oa_','A piece of wood can _ on water.',['fl','t'],'木头可以漂在水上。'],['_ea_','I had a strange _ while I was asleep.',['dr','m'],'睡着时做了一个奇怪的梦。']],
    [['_i_','I wore a clean _ to school.',['sh','rt'],'穿去学校的是一件干净的衬衫。'],['_or_','A mouse has _ legs compared with a horse.',['sh','t'],'跟马比，老鼠的腿很短。']],
    [['_a_','A bright _ shines in the night sky.',['st','r'],'挂在夜空中发光的是星星。'],['_a_','The teacher drew a _ to show the results.',['ch','rt'],'老师画图表展示结果。']],
    [['_a_','We are in the same _ at school.',['cl','ss'],'在学校里是同班同学。'],['_a_','We sat on the _ to have a picnic.',['gr','ss'],'野餐时坐在草地上。']],
    [['p_a_','The small _ needs water and light.',['l','nt'],'需要水和光的是小植物。'],['_a_','The cat is as _ as the night sky.',['bl','ck'],'像夜空一样黑。']],
    [['_ee_','The traffic light turned _.',['gr','n'],'这里是交通信号灯变绿。'],['_i_','This book has many pages. It is very _.',['th','ck'],'书页很多，说明它很厚。']],
  ],
  [
    [['hear','here'],['Can you _ the bell?','Come _ and look at this.'],['I could _ birds outside.','Put your bag _ by my chair.'],'hear 是听见，here 是这里。'],
    [['right','write'],['Turn _ at the corner.','_ your name at the top.'],['Is this the _ answer?','I will _ a note to Dad.'],'right 可表示右边或正确，write 是写。'],
    [['flower','flour'],['A yellow _ grew by the gate.','We need _ to make bread.'],['The bee landed on a _.','Stir the eggs and _ together.'],'flower 是花，flour 是面粉。'],
    [['sea','see'],['Fish swim in the _.','I can _ the lighthouse.'],['The boat went out to _.','Can you _ the bird on the roof?'],'sea 是海，see 是看见。'],
    [['knight','night'],['The _ wore a helmet.','Stars shine at _.'],['A brave _ lived in the story.','It was late at _.'],'knight 是骑士，night 是夜晚。'],
    [['sun','son'],['The _ warmed our faces.','Her _ is ten years old.'],['Do not look straight at the _.','The man and his _ rode their bikes.'],'sun 是太阳，son 是儿子。'],
    [['blue','blew'],['I wore a _ scarf.','The wind _ the leaf away.'],['The water looks _.','Dad _ out the candle.'],'blue 是蓝色，blew 是 blow 的过去式。'],
    [['one','won'],['I have _ ticket.','Our team _ the game.'],['Take _ apple, please.','She _ a prize at the school fair.'],'one 是一，won 是 win 的过去式。'],
    [['pair','pear'],['I found a _ of socks.','She ate a _ at lunch.'],['I need a new _ of gloves.','A ripe _ grew on the tree.'],'pair 是一对，pear 是梨。'],
    [['week','weak'],['We start school next _.','The baby bird was too _ to fly.'],['There are seven days in a _.','I felt _ after being ill.'],'week 是一周，weak 是虚弱的。'],
    [['no','know'],['There is _ milk left.','Do you _ the answer?'],['The room has _ windows.','I _ how to swim.'],'no 表示没有，know 是知道。'],
    [['buy','by'],['We need to _ some apples.','Sit _ the window, please.'],['I saved money to _ a kite.','The cup is _ the sink.'],'buy 是买，by 在这里表示在旁边。'],
  ],
];

const lengthPerStation = 12;
const banks = [
  ['sh','ch','th','wh','ph'],
  ['ea','ee','ai','ay','oa','ow','oo','ou'],
  [
    ['sh','ch','th','tr','br','gr','cl','bl','st','sp','dr','pl','fl','c','b','r','m','l','g','t','s'],
    ['p','t','n','m','rt','nt','ck','ss','ch','nch','se','d','k','sh'],
  ],
];

function shuffleSeed(values,seed) {
  const options = [...values];
  let cursor = (seed + 42931) >>> 0;
  for (let i = options.length - 1; i > 0; i--) {
    cursor = (Math.imul(cursor,1664525) + 1013904223) >>> 0;
    const j = (cursor >>> 8) % (i + 1);
    [options[i],options[j]] = [options[j],options[i]];
  }
  return options;
}

function optionsFor(correct,bank,seed) {
  const near = bank.filter(word=>word !== correct && word.length === correct.length);
  const pool = near.length >= 3 ? near : bank.filter(word=>word !== correct);
  const selected = shuffleSeed(pool,seed).slice(0,3);
  return shuffleSeed([correct,...selected],seed * 17 + 131);
}

function textWithSlots(chunks,letters) {
  return chunks.reduce((text,chunk,i)=>text + (i ? letters[i - 1] : '') + chunk,'');
}

function makeJob(station,index,version = 0) {
  if (station === 4) return makeBulletin(index,version);
  const offset = version > 1 ? (version - 1) * (station === 3 ? 7 : 5) : 0;
  const item = orders[station][(index + offset) % lengthPerStation];
  const seed = station * 395 + index * 37 + version * 137;
  if (station === 3) {
    const [pair,original,review,hint] = item;
    const first = version % 2 ? 1 : 0;
    const selected = version ? review : original;
    return { homophone:true, hint, targets:[pair[first],pair[1-first]],
      lines:[selected[first],selected[1-first]], options:pair.map((_,i)=>shuffleSeed(pair,seed + i * 13)) };
  }
  const [pattern,line,targets,hint] = item[version ? 1 : 0];
  const chunks = pattern.split('_');
  const word = textWithSlots(chunks,targets);
  return { homophone:false, hint, chunks, line, targets, word,
    options:targets.map((finger,index)=>optionsFor(finger,station === 2 ? banks[2][index] : banks[station],seed + index * 23)) };
}

function brokenSlots(job,answer) {
  return job.targets.flatMap((target,index)=>target === answer[index] ? [] : [index]);
}

stations.push({
  name:'手打广播台', english:'Type the Bulletin', asset:'broadcast',
  focus:'拼写同音词 · 两句对照', alt:'广播站在深紫夜色中发出青色信号。',
});

const bulletinPairs = [
  [['brake','break'],['Press the _ to slow the bike.','Glass can _ if you drop it.'],['The car needs a new _.','Please take a short _ before the next class.'],'brake 和刹车有关，break 可以表示弄碎或休息。'],
  [['mail','male'],['We will _ the card tomorrow.','The zoo has one _ tiger.'],['I checked the _ after lunch.','A rooster is a _ chicken.'],'mail 指邮件或寄送，male 表示雄性的。'],
  [['plain','plane'],['I want _ yogurt with no fruit.','The _ landed at noon.'],['Write the reply on _ paper.','She folded a paper _.'],'plain 表示朴素、原味或无图案，plane 表示飞机。'],
  [['steal','steel'],['It is wrong to _ someone’s bag.','The bridge is made of _.'],['The fox tried to _ an egg.','The spoon is made from _.'],'steal 是偷，steel 是钢。'],
  [['paws','pause'],['The puppy has muddy _.','Let’s _ the video here.'],['The cat washed its _.','Please _ before you answer.'],'paws 是动物的爪，pause 表示暂停。'],
  [['scent','sent'],['The flowers have a sweet _.','We _ you a postcard.'],['The dog followed the fox’s _.','Mia _ the files yesterday.'],'scent 指气味，sent 是 send 的过去式。'],
  [['board','bored'],['Write the date on the _.','The children got _ in the long queue.'],['We used a wooden _ to cover the hole.','Leo felt _ with the same game every day.'],'board 指板子，bored 表示感到无聊。'],
  [['waist','waste'],['Tie the apron around your _.','Turn off the tap. Don’t _ water.'],['The belt goes around your _.','Reuse the bag so we make less _.'],'waist 是腰，waste 是浪费或废弃物。'],
  [['flour','flower'],['Add some _ to the bowl.','A pink _ grew by the gate.'],['The baker bought a bag of _.','She put a _ in the vase.'],'flour 是面粉，flower 是花。'],
  [['weather','whether'],['The _ will be sunny tomorrow.','I wonder _ the shop is open.'],['Bad _ delayed the match.','Check _ the door is locked.'],'weather 是天气，whether 引出“是否”。'],
  [['quite','quiet'],['That puzzle was _ difficult.','Please be _ in the library.'],['The chair is _ comfortable.','The room became _ when the music stopped.'],'quite 是“相当”，quiet 是“安静”。这一组是形近易混词。'],
  [['loose','lose'],['Your shoelace is _.','Don’t _ your ticket.'],['One of the screws is _.','Keep your place in line or you might _ it.'],'loose 表示松的，lose 表示丢失。这一组是形近易混词。'],
];

function makeBulletin(index,version) {
  const row = bulletinPairs[(index + Math.max(0,version - 1) * 5) % bulletinPairs.length];
  const [pair,main,review,hint] = row;
  const order = (index + version) % 2 ? [1,0] : [0,1];
  const targets = order.map(key => pair[key]);
  const lines = order.map(key => (version ? review : main)[key]);
  return { homophone:true, typing:true, targets, lines, hint, options:[[],[]] };
}
