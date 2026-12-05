const regions=[
  {name:"元音泉",title:"换一个元音字母",guide:"先保留原词的辅音，再看哪个元音字母换掉后，能得到线索里的词。gym 里的 y 也发元音。"},
  {name:"初音坡",title:"看看单词开头",guide:"这一站只改第一个字母。先读线索，再试着换掉开头的音。"},
  {name:"尾音湾",title:"改一下单词结尾",guide:"这一站保留前面的部分，只换最后一个字母。"},
  {name:"交错沙丘",title:"每一步都找新位置",guide:"这一站每一步可能改不同的位置。先想出目标词，再把它和脚下的词逐个字母比较。"}
];

const routes=[
  [
    ["cat cot cut","hat hot hut"],
    ["pin pen pan","sit set sat"],
    ["pet pot pat","tap tip top"],
    ["bag beg big","bug bag bog"],
    ["cap cup cop","fan fin fun"],
    ["bed bad bud","bat bet but"],
    ["ban bun bin","gum gem gym"],
    ["boat boot bout","meet meat moat"]
  ],
  [
    ["map cap tap","sun fun run"],
    ["bat cat rat","dog log fog"],
    ["pig wig dig","hop top mop"],
    ["fan pan van","lake cake rake"],
    ["light night right","boat coat goat"],
    ["gate late mate","fine line mine"],
    ["bell sell tell","sing ring king"],
    ["book cook look","feet meet beet"]
  ],
  [
    ["ram rag rat","fan fat far"],
    ["bed bet beg","cap can cat"],
    ["pin pit pig","map mat mad"],
    ["sip sit six","rug rub run"],
    ["card cart carp","loaf loan load"],
    ["bark barn bare","dark dart dare"],
    ["bean bear beat","pain pair paid"],
    ["seal seat seam","meal meat mean"]
  ],
  [
    ["cat cot dot dog","sun fun fan fin"],
    ["pet pen pin pig","pot hot hut cut"],
    ["rain rail tail tall","boat coat coal goal"],
    ["sand send sent tent","gold cold cord word"],
    ["game name same save","book look lock lack"],
    ["bell belt bent best","milk silk sill will"],
    ["lake late date dare","seed reed read road"],
    ["cake cane lane late","stone stove shove shore"]
  ]
];

// A definition and a short classroom-friendly gloss for each stepping-stone word.
const words={
  cat:["This pet purrs and has whiskers.","猫"],
  cot:["A small folding bed that you can sleep on at camp.","行军床、折叠小床"],
  cut:["Use scissors to do this to a piece of paper.","剪开、切开"],
  hat:["Something you wear on your head, sometimes to keep off the sun.","帽子"],
  hot:["The opposite of cold. Don't touch the pot while it is this.","烫的、热的"],
  hut:["A very small, simple house or shelter.","小屋"],
  pin:["A small pointed piece of metal that can hold fabric in place.","别针、大头针"],
  pen:["You write with this. It uses ink.","钢笔、笔"],
  pan:["A wide, shallow piece of cookware with a handle.","平底锅"],
  sit:["Rest your body on a chair instead of standing.","坐下"],
  set:["Put something down in a place, as in “___ the cup on the table.”","放置"],
  sat:["The past form of sit. Yesterday I ___ by the window.","坐下了（sit 的过去式）"],
  pet:["An animal you keep at home and care for.","宠物"],
  pot:["A deep container for cooking soup or growing a plant.","锅、盆"],
  pat:["Touch gently with your open hand, perhaps to comfort a dog.","轻拍"],
  tap:["Touch something lightly and quickly with a finger.","轻点"],
  tip:["The pointed end of a pencil.","尖端"],
  top:["The highest part of something, such as a mountain.","顶端"],
  bag:["A soft container used to carry things, often with handles.","袋子"],
  beg:["Ask very strongly for something you really want.","恳求"],
  big:["The opposite of small. An elephant is a ___ animal.","大的"],
  bug:["A small insect, such as a beetle.","小虫"],
  bog:["An area of very wet, soft ground that you can sink into.","沼泽"],
  cap:["A soft hat with a part that sticks out over your eyes.","鸭舌帽"],
  cup:["A small container that you drink from.","杯子"],
  cop:["An informal word for a police officer.","警察（口语）"],
  fan:["A machine that moves air to help you feel cooler.","风扇"],
  fin:["A flat part of a fish that helps it swim.","鱼鳍"],
  fun:["Something enjoyable. We had lots of ___ at the park.","乐趣"],
  bed:["A piece of furniture where you sleep at night.","床"],
  bad:["The opposite of good.","坏的、不好的"],
  bud:["A part of a plant that has not opened into a flower or leaf yet.","花苞、芽"],
  bat:["A small animal with wings that often flies at night.","蝙蝠"],
  bet:["A guess you feel sure about: “I ___ it will rain today.”","打赌、敢说"],
  but:["A word that joins two ideas that contrast: “It is cold, ___ it is sunny.”","但是"],
  ban:["An official rule that says something is not allowed.","禁令"],
  bun:["A small, round type of bread.","小圆面包"],
  bin:["A container for things you throw away.","垃圾桶"],
  gum:["A sweet soft thing you chew but usually do not swallow.","口香糖"],
  gem:["A beautiful stone used in jewellery.","宝石"],
  gym:["A room or building where people exercise.","体育馆、健身房"],
  boat:["A small vehicle that travels on water.","船"],
  boot:["A shoe that covers your ankle and sometimes part of your leg.","靴子"],
  bout:["A short spell of something, as in “a ___ of hiccups.”","一阵、一回"],
  meet:["Come together with someone. Let's ___ at the library at four.","见面"],
  meat:["Food from an animal, such as chicken or beef.","肉"],
  moat:["A deep ditch, often filled with water, around a castle.","护城河"],
  map:["A drawing that shows where places are.","地图"],
  sun:["The star that gives Earth daylight.","太阳"],
  run:["Move faster than a walk, with quick steps.","跑"],
  rat:["An animal that looks like a large mouse, often with a long thin tail.","大老鼠"],
  dog:["This animal barks and often wags its tail.","狗"],
  log:["A large piece of a cut tree trunk. You can sit on it by a campfire.","原木"],
  fog:["A thick cloud close to the ground that makes it hard to see.","雾"],
  pig:["A farm animal that often oinks and has a snout.","猪"],
  wig:["False hair that a person can wear on their head.","假发"],
  dig:["Use a shovel to make a hole in the ground.","挖"],
  hop:["Make a small jump, often on one foot.","单脚跳、小跳"],
  mop:["A tool with a long handle and a soft end for washing floors.","拖把"],
  van:["A vehicle like a tall car, used to carry people or boxes.","厢式车"],
  lake:["A large area of water with land all around it.","湖"],
  cake:["A sweet food that is often baked for a birthday.","蛋糕"],
  rake:["A garden tool with teeth for gathering leaves.","耙子"],
  light:["Something that lets you see in the dark, like a lamp.","光、灯"],
  night:["The part of the day when it is dark and most people sleep.","夜晚"],
  right:["The opposite of left when you give directions.","右边"],
  coat:["Clothing you wear over your other clothes when it is cold.","外套"],
  goat:["A farm animal with horns that likes to climb on rocks.","山羊"],
  gate:["A part of a fence that can open to let you in.","栅栏门"],
  late:["After the usual or planned time. You missed the start because you were ___.","迟到的、晚的"],
  mate:["An informal British word for a friend: “He's my old school ___.”","伙伴、朋友（英式口语）"],
  fine:["Well or all right. “Are you OK?” “I'm ___.”","好的、没事的"],
  line:["A row of people waiting, or a long thin mark you draw.","队列、线"],
  mine:["A word meaning “belongs to me”: “That red pen is ___.”","我的（名词性物主代词）"],
  bell:["This rings when you shake it or press a button at the door.","铃、钟"],
  sell:["Give something to someone in exchange for money.","卖"],
  tell:["Say something to someone. Please ___ me your name.","告诉"],
  sing:["Use your voice to make music.","唱歌"],
  ring:["A small circle that you can wear on a finger.","戒指"],
  king:["A man who rules a kingdom.","国王"],
  book:["Pages joined together that contain a story or information.","书"],
  cook:["Make food ready to eat, usually by heating it.","烹饪"],
  look:["Turn your eyes toward something to see it.","看"],
  feet:["The plural of foot. Shoes go on these.","脚（foot 的复数）"],
  beet:["A root vegetable, often round and dark red.","甜菜根"],
  ram:["A male sheep, often with curved horns.","公羊"],
  rag:["An old piece of cloth used for cleaning.","抹布"],
  fat:["The oily part around some meat, or an oily cooking ingredient.","脂肪、油脂"],
  far:["A long way away. Is the library ___ from here?","远的"],
  can:["A metal container for a drink or for food such as beans.","金属罐"],
  pit:["A deep hole in the ground.","坑"],
  mat:["A small piece of material you can put by the door to wipe your shoes.","垫子"],
  mad:["An informal word for very angry, especially in American English.","生气的（美式口语）"],
  sip:["Drink just a little at a time.","小口喝"],
  six:["The number after five.","六"],
  rug:["A small carpet that covers part of a floor.","小地毯"],
  rub:["Move your hand back and forth over a surface.","揉、擦"],
  card:["A small piece of thick paper. You might send one on a birthday.","卡片"],
  cart:["A small vehicle on wheels used for moving things.","手推车"],
  carp:["A freshwater fish often found in ponds.","鲤鱼"],
  loaf:["A whole piece of bread that can be cut into slices.","一条面包"],
  loan:["Money that someone lets you borrow and later pay back.","贷款、借款"],
  load:["An amount of things being carried, as in “a truck with a heavy ___.”","载货量、负载"],
  bark:["The rough outer covering of a tree.","树皮"],
  barn:["A farm building used for keeping animals or storing hay.","谷仓、牲口棚"],
  bare:["With nothing covering it. The tree had ___ branches in winter.","光秃秃的、裸露的"],
  dark:["With very little light. It was too ___ to read.","黑暗的"],
  dart:["A small pointed object thrown at a round board in a game.","飞镖"],
  dare:["Have enough courage to do something: “Do you ___ to go in?”","敢于"],
  bean:["A seed you can eat, such as a kidney bean.","豆子"],
  bear:["A large furry animal. A polar one can live in the Arctic.","熊"],
  beat:["The regular pulse you can clap to in music.","节拍"],
  pain:["An unpleasant feeling when something hurts.","疼痛"],
  pair:["Two things that belong together, such as two socks.","一双、一对"],
  paid:["The past form of pay. I ___ for the bread yesterday.","付了钱（pay 的过去式）"],
  seal:["A sea animal with flippers that often rests on rocks.","海豹"],
  seat:["Something you can sit on, especially a place in a bus or theatre.","座位"],
  seam:["The line where two pieces of cloth are sewn together.","接缝"],
  meal:["Food eaten at one time, such as breakfast or dinner.","一餐"],
  mean:["Express an idea. What does this word ___?","意思是、表示"],
  dot:["A very small round mark, like the one above the letter i.","圆点"],
  rain:["Water that falls from clouds.","雨"],
  rail:["A long piece of metal that train wheels run on.","铁轨"],
  tail:["The part at the back of an animal that a dog can wag.","尾巴"],
  tall:["The opposite of short when talking about height.","高的"],
  coal:["A dark rock that people can burn for heat.","煤"],
  goal:["Something you are trying to achieve, such as reading five books.","目标"],
  sand:["Many tiny grains found on a beach or in a desert.","沙子"],
  send:["Arrange for something to go to another place or person, like a letter.","发送、寄送"],
  sent:["The past form of send. I ___ her a postcard on Monday.","寄出了（send 的过去式）"],
  tent:["A cloth shelter that people sleep in when camping.","帐篷"],
  gold:["A precious yellow metal used to make some medals.","金子"],
  cold:["With a low temperature. It is the opposite of hot.","冷的"],
  cord:["A piece of thick string used for tying things.","细绳"],
  word:["A single unit of language, like hello or tree.","单词"],
  game:["An activity you play for fun, often with rules.","游戏"],
  name:["The word or words people use to call you.","名字"],
  same:["Exactly alike. We are wearing the ___ shoes.","相同的"],
  save:["Keep something for later: “Please ___ me a piece of cake.”","留着、保存"],
  lock:["A device that keeps a door closed until you use a key.","锁"],
  lack:["Not have enough of something. These plants ___ water.","缺少"],
  belt:["A long narrow strip worn around your waist.","腰带"],
  bent:["Not straight. The wire had been pushed out of shape.","弯曲的"],
  best:["Better than all the others. It is the highest form of good.","最好的"],
  milk:["A white liquid you can drink, often from cows.","牛奶"],
  silk:["A soft, smooth cloth made from threads produced by silkworms.","丝绸"],
  sill:["The flat ledge at the bottom of a window.","窗台"],
  will:["A word that often shows a future action: “I ___ call tomorrow.”","将会"],
  date:["A particular day of the month, such as 5 May.","日期"],
  seed:["A tiny part of a plant that can grow into a new plant.","种子"],
  reed:["A tall plant with a hollow stem that often grows near water.","芦苇"],
  read:["Look at written words and understand what they say.","阅读"],
  road:["A long hard surface that cars and buses travel along.","道路"],
  cane:["A stick that some people use to help them walk.","手杖"],
  lane:["One strip of a road that vehicles travel along in a line.","车道"],
  stone:["A small hard piece of rock.","石头"],
  stove:["A kitchen appliance used for heating or cooking food.","炉灶"],
  shove:["Push someone or something roughly, using force.","猛推"],
  shore:["The land along the edge of a sea or lake.","岸边"]
};

function shuffle(items,seed){
  const copy=[...items];
  for(let i=copy.length-1;i>0;i--){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const j=Math.floor(seed/4294967296*(i+1));
    [copy[i],copy[j]]=[copy[j],copy[i]];
  }
  return copy;
}

function trail(id,review=false){
  const zone=Math.floor(id/8),number=id%8;
  const chain=routes[zone][number][review?1:0].split(" ");
  return {zone,number,chain};
}

function clueFor(chain,step,id,review){
  const source=chain[step],answer=chain[step+1];
  const at=[...source].findIndex((letter,i)=>letter!==answer[i]);
  const preferred=Object.keys(words).flatMap(word=>{
    if(word===source||word===answer||word.length!==source.length)return [];
    const edits=[...source].flatMap((letter,i)=>letter===word[i]?[]:[i]);
    return edits.length===1?[word[edits[0]]]:[];
  });
  const pool=[...new Set([...preferred,...source,..."aineorstulcbdgkmwyph"].filter(letter=>letter!==answer[at]))];
  const seed=45677+id*11731+step*8893+(review?78163:0);
  const extra=shuffle(pool,seed).slice(0,5);
  const letters=shuffle([answer[at],...extra],seed+113);
  const [clue,gloss]=words[answer];
  return {source,answer,at,letters,clue,gloss};
}
