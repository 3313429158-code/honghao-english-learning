"use strict";

const stations = [
  { id:'words', title:'拾词花园', kind:'看图找词', english:'Lantern Grove', art:'grove', x:21, y:32 },
  { id:'train', title:'拼句列车', kind:'排车厢', english:'Cloud Railway', art:'rail', x:77, y:28 },
  { id:'grammar', title:'晶体语法台', kind:'语法接线', english:'Crystal Circuits', art:'circuit', x:20, y:73 },
  { id:'talk', title:'贝壳电台', kind:'对话接力', english:'Shell Radio', art:'radio', x:80, y:73 },
  { id:'write', title:'故事画册', kind:'看图写作', english:'Storybook House', art:'journal', x:50, y:52 },
];

const words = [
  ['lantern','灯笼','A light you can carry in the dark.'],
  ['shell','贝壳','A hard cover you might find on the beach.'],
  ['key','钥匙','Use it to open a lock.'],
  ['map','地图','It shows roads and helps you find the way.'],
  ['bridge','桥','You can cross a river on it.'],
  ['cloud','云','It floats high in the sky and may bring rain.'],
  ['compass','指南针','It has a needle that can help you find north.'],
  ['feather','羽毛','It is light and comes from a bird.'],
  ['seed','种子','Put it in soil. It can grow into a plant.'],
  ['telescope','望远镜','Use it to look closely at the moon.'],
  ['notebook','笔记本','You can write your ideas on its pages.'],
  ['star','星星','It can shine in the night sky.'],
];

const trains = [
  ['我在桥下找到一盏灯笼。',['I','found','a lantern','under','the bridge.'],'过去发生的事使用 found，地点 under the bridge 放在句尾。'],
  ['云朵看起来像小船。',['The clouds','look','like','small boats.'],'look like 表示“看起来像”。'],
  ['你能给我看一下地图吗？',['Can','you','show','me','the map?'],'Can 放在主语 you 前面。show me the map 表示“把地图给我看”。'],
  ['我们正在找丢失的钥匙。',['We','are looking for','the lost key.'],'are looking for 表示现在正在寻找。'],
  ['列车没有在那一站停下。',['The train','did not stop','at','that station.'],'did not 后面的 stop 用原形。'],
  ['这把钥匙比我的小。',['This key','is','smaller','than','mine.'],'smaller than 用来比较大小。mine 指 my key。'],
  ['盒子里有三个贝壳。',['There are','three shells','in','the box.'],'three shells 是复数，所以句子用 There are。'],
  ['如果下雨，我们会在屋檐下等。',['If it rains,','we','will wait','under the roof.'],'If it rains 给出条件，we will wait 说明在这个条件下会做什么。'],
  ['请把笔记本放在指南针旁边。',['Please','put','the notebook','next to','the compass.'],'指令用 Please put 开头。next to 表示“紧挨着”。'],
  ['我朋友给了我一根羽毛。',['My friend','gave','me','a feather.'],'gave 后接收到东西的人 me，再接物品 a feather。'],
  ['我很累，因为我走了很远。',['I','was tired','because','I walked','a long way.'],'because 用来说明感到累的原因。'],
  ['你是什么时候找到地图的？',['When','did','you','find','the map?'],'过去时的特殊疑问句用 When did you…，find 保持原形。'],
];

const circuits = [
  { title:'给 is 和 are 接线', choices:['is','are','am'], lines:[
    ['There _ a lantern on the table.','is','a lantern 是单数，用 is。'],
    ['There _ two keys in the box.','are','two keys 是复数，用 are。'],
    ['I _ ready to go.','am','主语 I 配 am。'],
  ]},
  { title:'现在进行时', choices:['looking','looks','look'], lines:[
    ['We are _ for the map right now.','looking','are looking 表示正在做。'],
    ['That cloud _ like a rabbit.','looks','That cloud 是单数，常态描述用 looks。'],
    ['Please _ at the sky.','look','Please 开头的指令用动词原形。'],
  ]},
  { title:'切换到过去时', choices:['was','were','are'], lines:[
    ['The bridge _ empty yesterday.','was','单数 bridge 加 yesterday，用 was。'],
    ['The lights _ bright last night.','were','lights 是复数，last night 表示过去，用 were。'],
    ['The flowers _ open now.','are','flowers 是复数，now 表示现在。'],
  ]},
  { title:'物品放在哪里', choices:['under','between','above'], lines:[
    ['The boat is below the bridge. It is _ the bridge.','under','below 给出线索，船在桥下。'],
    ['The key is in the middle of two books. It is _ them.','between','在两本书之间，用 between。'],
    ['The clock hangs over the door. It is _ the door.','above','over the door 表明在门的上方。'],
  ]},
  { title:'形容物品有多大', choices:['small','smaller','smallest'], lines:[
    ['This key is _ than my key.','smaller','than 比较两把钥匙，用比较级。'],
    ['Of all three boxes, this is the _.','smallest','三者中最小用 the smallest。'],
    ['I have a _ notebook.','small','只描述大小，用原级。'],
  ]},
  { title:'给故事接上连词', choices:['because','but','so'], lines:[
    ['I took my coat _ the wind was cold.','because','穿外套的原因是风很冷。'],
    ['The shell was small, _ it was very heavy.','but','小却重，前后形成转折。'],
    ['The path was dark, _ I lit my lantern.','so','点灯是路太黑带来的结果。'],
  ]},
  { title:'谁的东西', choices:['my','your','ours'], lines:[
    ['This is _ bag. I put my name on it.','my','说话人用 I，包是“我的”。'],
    ['Milo, is this _ notebook?','your','直接问对方“你的笔记本吗”，用 your。'],
    ['This map belongs to both of us. It is _.','ours','It is ours 已代指“我们的地图”，后面无需加名词。'],
  ]},
  { title:'正在做、昨天做、常常做', choices:['found','finding','find'], lines:[
    ['Yesterday I _ a shell by the lake.','found','yesterday 提示过去时。'],
    ['We are _ more shells as we walk along the lake.','finding','are finding 表示行进中正在发现。'],
    ['Do you often _ shells here?','find','Do 引导一般疑问句，后面用动词原形。'],
  ]},
];

const calls = [
  { name:'找路', turns:[
    ['Excuse me, how can I get to the railway station?',['Go straight and turn left at the bridge.','The train was blue yesterday.','I have two tickets in my bag.'],'How can I get to…? 问怎么走，回答具体路线。'],
    ['Is it far from here?',['No, it is only a five-minute walk.','Yes, I have a blue map.','It starts at eight o’clock.'],'Is it far…? 问距离，走五分钟就到了，回答“不远”。'],
  ]},
  { name:'帮忙找钥匙', turns:[
    ['I lost my key. Can you help me look for it?',['Of course. Where did you last see it?','Yes, it is my favourite colour.','The key is made of metal.'],'对方请求帮忙找物，应答应帮忙并询问线索。'],
    ['I last saw it near the tree. Shall we look there first?',['Good idea. Let’s go to the tree.','No, I wrote it in my notebook.','Yes, this is a new compass.'],'Shall we…? 提议先去树旁找，可以用 Good idea. 接上。'],
  ]},
  { name:'邀请朋友', turns:[
    ['Would you like to see the stars with me tonight?',['Yes, I’d love to.','Yes, the book is on the table.','No, it is a telescope.'],'Would you like to…? 发出邀请，可以用 I’d love to. 接受。'],
    ['Great! What time shall we meet?',['Let’s meet at seven.','Let’s meet under the bridge.','There are seven stars.'],'What time…? 问时间，at seven 回答七点。'],
  ]},
  { name:'选交通方式', turns:[
    ['Do you want to walk or take the train?',['I’d rather take the train.','It is next to my bag.','I walked there yesterday.'],'对方给两个选项，I’d rather… 可以说明更想选哪个。'],
    ['Why do you prefer the train?',['Because it is faster.','It leaves from Platform Two.','The train is purple.'],'Why 问原因，用 Because 说明列车速度更快。'],
  ]},
  { name:'借望远镜', turns:[
    ['May I borrow your telescope for a minute?',['Sure. Just hold it carefully.','I am looking at the moon.','The moon is far away.'],'May I borrow…? 是借用请求，Sure 表示同意并提醒小心。'],
    ['Thanks! Where should I put it when I finish?',['Put it back on the shelf, please.','At half past five.','For about ten minutes.'],'Where 问放回哪个地方，on the shelf 是放到架子上。'],
  ]},
  { name:'改变计划', turns:[
    ['It is raining. Shall we still have our picnic outside?',['Let’s move it inside the library hall.','The picnic was last Sunday.','The basket is under my chair.'],'下雨时，对室外野餐提出一个可行的替代地点。'],
    ['Can you tell Mia about the new plan?',['Yes. I’ll send her a message.','Mia has a paper map.','It will stop raining soon.'],'对方托你通知 Mia，I’ll send her a message. 表示会发消息。'],
  ]},
];

const prompts = [
  { title:'雾里的一盏灯', english:'A Lantern in the Mist',
    beats:[
      { art:'grove', title:'开头', question:'谁在什么地方发现了灯笼？', start:'One morning, I found a lantern' },
      { art:'rail', title:'经过', question:'雾来了，灯笼怎样帮上忙？', start:'When the mist came,' },
      { art:'journal', title:'结尾', question:'最后到了哪里？你有什么感受？', start:'At last, we' },
    ],
    bank:['under the tree','on the platform','light the way','take the train','feel happy','at last'],
    example:['One morning, I found a lantern under a tree on Dream Island. It was small, but it gave a warm light.','When the mist came, I could not see the station. I held up my lantern, and it lit the way to the train.','At last, we reached the station. I felt happy because the little lantern helped us find our way.'],
  },
  { title:'一张给朋友的地图', english:'A Map for a Friend',
    beats:[
      { art:'grove', title:'开头', question:'你的朋友遇到了什么困难？', start:'My friend could not' },
      { art:'circuit', title:'经过', question:'你在地图上画了什么？怎样帮他指路？', start:'I drew a map and' },
      { art:'radio', title:'结尾', question:'最后你们在哪里见面？', start:'In the end, we met' },
    ],
    bank:['look for','draw a map','cross the bridge','turn right','next to','in the end'],
    example:['My friend could not find the radio station, so he called me for help.','I drew a map and marked the bridge. I told him to cross the bridge and turn right at the tall tree.','In the end, we met at the station next to the lake. He thanked me, and we watched the sky together.'],
  },
  { title:'我的第一次梦岛旅行', english:'My First Trip to Dream Island',
    beats:[
      { art:'rail', title:'开头', question:'你怎么来到梦岛？你先看见了什么？', start:'I went to Dream Island by' },
      { art:'radio', title:'经过', question:'你做了哪些事？最喜欢哪一件？', start:'My favourite part was' },
      { art:'journal', title:'结尾', question:'你会把什么写进纪念册？为什么？', start:'I wrote about' },
    ],
    bank:['by train','look through','a tiny star','my favourite part','after that','because'],
    example:['I went to Dream Island by train. The train went straight through a cloud, and I saw a blue lake.','My favourite part was looking through a telescope. I could see a tiny star above the bridge.','After that, I wrote about the star in my notebook because I wanted to remember my first trip.'],
  },
];

const limits = { words:words.length, train:trains.length, grammar:circuits.length, talk:calls.length, write:prompts.length };

function shuffled(items,seed) {
  const list=[...items];
  let state = (seed + 19937) >>> 0;
  for(let i=list.length-1;i>0;i--){
    state=(Math.imul(state,1664525)+1013904223)>>>0;
    const j=(state>>>8)%(i+1);
    [list[i],list[j]]=[list[j],list[i]];
  }
  return list;
}
