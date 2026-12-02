const shelves=[
  {name:"前缀台",title:"给词开个新头",guide:"先想句子缺什么含义。re- 常表示“再一次”，un- 常表示“不”或“解除”，mis- 常表示“弄错”。"},
  {name:"后缀台",title:"让词尾改变用途",guide:"-er 可以指做事的人，-able 常表示“能够……的”，-ly 常说明动作怎么做。"},
  {name:"词根台",title:"先找对原来的词",guide:"先根据情境找出最基本的动作或特点，再想词头或词尾应该怎样变。"},
  {name:"双轮台",title:"词头和词尾一起转",guide:"先选词根，再检查前缀是否改对词义、后缀是否能放进这个句子。右侧样张会展示需要的拼写变化。"}
];

const atlas=[
  [
    ["The draft is full of mistakes. I'll change it and ___ it from the beginning.","草稿有很多错误。我会把它改一改，从头重新写。",["re","write",""],[["un","mis"],[],[]],"re- 表示再来一次。rewrite 是重写。"],
    ["The last page was hard to understand. I'll ___ that page before I answer.","最后一页我没读懂。我会再读一遍再作答。",["re","read",""],[["mis","pre"],[],[]],"reread 是再读一遍。misread 是读错。"],
    ["The toolbox is locked. Use this key to ___ it so we can get the hammer.","工具箱锁着。用钥匙打开它，我们才能拿到锤子。",["un","lock",""],[["re","mis"],[],[]],"un- 可以表示解除动作。unlock 是开锁。"],
    ["The pencils are inside a zipped case. Please ___ the case.","笔在拉好拉链的笔袋里。请把拉链拉开。",["un","zip",""],[["re","pre"],[],[]],"unzip 是拉开拉链。zip up 是把拉链拉上。"],
    ["The oven is still cold. Please ___ it before we put the bread in.","烤箱还是冷的。请在放入面包之前预热。",["pre","heat",""],[["re","over"],[],[]],"pre- 指提前，preheat 是预先加热。"],
    ["The parcel leaves only after we pay. We must ___ before it can be sent.","包裹寄出前必须先付款。",["pre","pay",""],[["re","over"],[],[]],"prepay 是提前付款。overpay 是付多了。"],
    ["It's noisy at the pool. I don't want to ___ the coach and swim in the wrong lane.","泳池很吵。我不想听错教练的话，游到错误的泳道。",["mis","hear",""],[["re","pre"],[],[]],"mis- 表示做错。mishear 是听错。"],
    ["The print is tiny. I might ___ the room number and go to the wrong door.","字印得太小。我可能看错房间号，走错门。",["mis","read",""],[["re","pre"],[],[]],"misread 是读错。reread 是再读一次。"],
    ["Take the noodles out soon. If you leave them in the pot too long, you'll ___ them.","快把面条捞出来。煮太久就会煮过头。",["over","cook",""],[["pre","re"],[],[]],"overcook 指煮得过久。over- 有“过度”的意思。"],
    ["Stop pouring at the line. Don't ___ the bottle, or water will spill.","倒到刻度线就停。装太满会溢出。",["over","fill",""],[["un","re"],[],[]],"overfill 是装得太满，refill 是再次装满。"],
    ["The glass jars are clean. We can ___ them instead of throwing them away.","玻璃罐洗干净了，可以重复使用。",["re","use",""],[["mis","over"],[],[]],"reuse 是再次使用。misuse 是误用。"],
    ["The storm knocked down our little wall. We'll ___ it with the same bricks.","暴风雨把矮墙吹倒了。我们会用原来的砖重建。",["re","build",""],[["mis","pre"],[],[]],"rebuild 表示坏了以后重新建。"],
    ["I think the red design is better. Leo thinks the green one is better. We ___ about the colour.","我喜欢红色方案，Leo喜欢绿色方案。我们在颜色上意见不同。",["dis","agree",""],[["re","un"],[],[]],"disagree 是意见不同。它可以接 about，再说分歧是什么。"],
    ["The two parts are still joined by a wire. First, ___ the wire to separate them.","两个部件还用线连着。先断开这根线，把它们分开。",["dis","connect",""],[["re","mis"],[],[]],"disconnect 是断开连接。reconnect 是再次连上。"],
    ["One team got all the new balls and the other team got none. That was ___.","一队拿到了所有新球，另一队一个也没拿到。这不公平。",["un","fair",""],[["mis","pre"],[],[]],"fair 表示公平；unfair 表示不公平。"],
    ["The ice is thin and keeps cracking. It is ___ to walk across it.","冰很薄，一直在裂开。从上面走过去不安全。",["un","safe",""],[["pre","over"],[],[]],"unsafe 表示不安全。这里用形容词说明走过去的风险。"]
  ],
  [
    ["Mina paints signs and pictures for the festival. She is a ___.","Mina 给节日画招牌和图画。她是一名画家。",["","paint","er"],[[],[],["ful","ing"]],"paint + -er 表示从事绘画的人。"],
    ["Theo reads a new book every week. He is an avid ___.","Theo 每周读一本新书。他是个热爱读书的人。",["","read","er"],[[],[],["able","ing"]],"reader 表示读书的人。avid reader 是很爱读书的人。"],
    ["Your map showed me a shortcut. It was really ___.","你的地图给我指了一条近路，真的很有帮助。",["","help","ful"],[[],[],["less","er"]],"-ful 在 helpful 中表示“有……的”。helpful 是有帮助的。"],
    ["The cup is hot and made of glass. Be ___ when you pick it up.","杯子又烫又是玻璃的。拿起来时要小心。",["","care","ful"],[[],[],["less","er"]],"careful 是小心的。careless 是粗心的。"],
    ["The shelter took in a ___ cat that had nowhere to live.","收容所收留了一只没有家的猫。",["","home","less"],[[],[],["ful","ly"]],"-less 可以表示没有。homeless 指没有家。"],
    ["Even with all those dogs barking, the little duck stayed calm. It looked ___.","即使很多狗在叫，小鸭也很镇定。它看起来毫不害怕。",["","fear","less"],[[],[],["ful","er"]],"fearless 是无畏的；fearful 可以表示害怕的。"],
    ["This bag can go in the washing machine. It is ___.","这个包可以放进洗衣机。它是可水洗的。",["","wash","able"],[[],[],["er","ing"]],"washable 表示可以洗的。"],
    ["We used bigger letters so that the sign would be ___ from the gate.","我们用大字，这样在大门口也能读清招牌。",["","read","able"],[[],[],["er","ing"]],"readable 表示容易读清、可读的。"],
    ["The path is slippery. Please walk ___.","小路很滑。请慢慢走。",["","slow","ly"],[[],[],["ness","er"]],"slowly 修饰 walk，告诉我们怎么走。"],
    ["The baby is asleep. Close the door ___.","宝宝睡了。请轻轻地关门。",["","quiet","ly"],[[],[],["ness","er"]],"quietly 修饰 close，强调关门时别发出太大的声音。"],
    ["A stranger helped us carry the boxes. We thanked her for her ___.","一位陌生人帮我们搬了箱子。我们感谢她的善意。",["","kind","ness"],[[],[],["ly","er"]],"kindness 是名词，指善意。kindly 常描述一个动作是友善地做的。"],
    ["I like the ___ of this pillow. It's so soft.","我喜欢这个枕头柔软的感觉。",["","soft","ness"],[[],[],["ly","er"]],"-ness 把 soft 变成名词 softness，指柔软。"],
    ["Finding the lost dog brought us great ___.","找到走丢的狗给我们带来了很大的快乐。",["","happy","ness"],[[],[],["ly","ful"]],"happy 加 -ness 变 happiness。这里把辅音字母后的 y 改成 i。"],
    ["The wet blanket felt hard to lift because of its ___.","湿毯子因为很沉，几乎抬不起来。",["","heavy","ness"],[[],[],["ly","er"]],"heavy 加 -ness 变 heaviness。这里把辅音字母后的 y 改成 i。"],
    ["Please wait. I am ___ my name on the back of the badge.","请等一下，我正在徽章背面写名字。",["","write","ing"],[[],[],["er","able"]],"write 加 -ing 时去掉末尾的 e，变 writing。"],
    ["Don't move the clay yet. I'm ___ a small bowl with it.","先别挪黏土。我正用它做一个小碗。",["","make","ing"],[[],[],["er","able"]],"make 加 -ing 时去掉末尾的 e，变 making。"]
  ],
  [
    ["We got to the hotel and took our clothes out of the suitcase. It was time to ___.","我们到了旅馆，要把衣物从行李箱拿出来。",["un","pack",""],[["re","mis"],["wrap","fold"],[]],"unpack 是取出行李中的东西。unwrap 是拆掉包裹纸。"],
    ["Please ___ the parcel. I'd like to see what's under the gift paper.","请拆掉包装纸。我想看看纸下面是什么礼物。",["un","wrap",""],[["re","mis"],["pack","fold"],[]],"unwrap 是拆去外包装。unpack 常用于打开行李或箱子取东西。"],
    ["My bottle is empty again. Can I ___ it at the tap?","瓶子又空了，可以在水龙头那里重新装满吗？",["re","fill",""],[["over","un"],["load","heat"],[]],"refill 是把用空的容器再次装满。"],
    ["The battery has no power left. Plug it in to ___ it.","电池没电了。插上电源给它重新充电。",["re","charge",""],[["over","un"],["fill","heat"],[]],"recharge 是重新充电。"],
    ["At the market we met a ___ who grows the carrots and potatoes she sells.","我们在市场遇到一位农民，她卖的是自己种的胡萝卜和土豆。",["","farm","er"],[[],["teach","paint"],["ing","able"]],"farmer 是务农、种植作物或饲养动物的人。"],
    ["Our science ___ showed us how to use the microscope.","我们的科学老师教我们怎么用显微镜。",["","teach","er"],[[],["paint","farm"],["ing","able"]],"teacher 是教别人的人。"],
    ["I left my ticket on the bus because I wasn't paying attention. That was ___ of me.","我没留神，把票落在公交车上了。是我粗心了。",["","care","less"],[[],["fear","hope"],["ful","ly"]],"careless 是粗心的。"],
    ["The boat sank and we had no way to fix it that day. The situation looked ___.","船沉了，我们当天也没办法修好。情况看不到希望。",["","hope","less"],[[],["care","fear"],["ful","ly"]],"hopeless 指没有希望的。"],
    ["The room divider has wheels. We can push it from room to room. It is ___.","隔断下面有轮子，可以从这个房间推到另一个房间。它是可移动的。",["","move","able"],[[],["read","wash"],["er","ing"]],"move + -able 组成 movable，表示可以移动的。这里去掉末尾的 e。"],
    ["The water is clean and safe to drink straight from the tap. It is ___.","这里的水很干净，接出来就可以喝。",["","drink","able"],[[],["wash","read"],["er","ing"]],"drinkable 指可以饮用的。"],
    ["If I forget to set the alarm, I may ___ and miss the early bus.","我忘记设闹钟就可能睡过头，错过早班车。",["over","sleep",""],[["re","pre"],["water","cook"],[]],"oversleep 是睡过头。"],
    ["The soil is already soaked. Don't ___ the plant.","土已经湿透了。别给这棵植物浇太多水。",["over","water",""],[["re","pre"],["sleep","cook"],[]],"overwater 是浇水过多。"],
    ["The camera records every ___ of the little bird's wings.","相机记录小鸟翅膀的每一个动作。",["","move","ment"],[[],["agree","pay"],["ing","able"]],"movement 是名词，指动作或运动。"],
    ["Both clubs signed a written ___ to share the room on Fridays.","两个社团签了书面协议，周五共用这个房间。",["","agree","ment"],[[],["move","pay"],["ing","able"]],"agreement 是协议或一致意见。"],
    ["Speak ___ so the people in the library can keep reading.","说话轻一些，让图书馆里的人继续读书。",["","soft","ly"],[[],["safe","quiet"],["ness","er"]],"softly 和 quietly 都可形容轻声说话。图书馆情境两种说法都成立。",[["","quiet","ly"]]],
    ["The keeper stopped the traffic so the animals could cross the road ___.","饲养员确保所有动物安全过马路。",["","safe","ly"],[[],["quiet","soft"],["ness","er"]],"safely 说明过马路时安全。"]
  ],
  [
    ["I asked for directions, but the sign made me even more confused. It was ___.","我在找路，标志却让我更糊涂了，没起到帮助作用。",["un","help","ful"],[["re","mis"],[],["less","er"]],"un- 表示不，-ful 让 help 变成形容词。unhelpful 是没能提供帮助的。"],
    ["She let everyone join except her new neighbour. Her ___ made the neighbour feel sad.","她让所有人参加，却单单不让新邻居参加。这份不友善让邻居伤心。",["un","kind","ness"],[["re","dis"],[],["ly","er"]],"unkindness 指不友善，能放在 her 后面作名词。"],
    ["The blue paint peeled off, so we ___ the bench yesterday. The new coat is green.","原来蓝漆掉了，昨天我们重新给长椅刷了漆。",["re","paint","ed"],[["mis","un"],[],["er","ing"]],"repainted 包含重刷的意思和过去式 -ed。"],
    ["The jug was empty, so Grandad ___ it before lunch.","水壶空了，爷爷午饭前又把它装满了。",["re","fill","ed"],[["un","mis"],[],["er","ing"]],"refilled 指过去又装满了。"],
    ["This chair makes my back hurt. It is ___.","这把椅子坐得我背疼，坐着不舒服。",["un","comfort","able"],[["mis","re"],[],["er","ing"]],"uncomfortable 描述感到不舒服。"],
    ["We wash these boxes and use them again every week. They're ___.","我们每周洗干净盒子再用。它们可以反复使用。",["re","use","able"],[["un","mis"],[],["er","ing"]],"reuse 去掉末尾不发音的 e，再加 -able，组成 reusable。"],
    ["The plan split the class into two groups with different opinions. Everyone heard the ___.","这项计划让全班分成了意见不同的两组。大家都听到了这场分歧。",["dis","agree","ment"],[["un","re"],[],["ing","able"]],"disagreement 是名词，指意见不一致。"],
    ["I thought you said Monday, but you actually said Sunday. It was a ___.","我以为你说的是周一，其实你说的是周日。这是个误会。",["mis","understand","ing"],[["un","re"],[],["er","able"]],"misunderstanding 是误会。加 -ing 可以组成这里所需的名词。"],
    ["Dad left the rice on the stove too long. He ___ it.","爸爸让米饭在炉子上待太久了，煮过头了。",["over","cook","ed"],[["un","pre"],[],["er","ing"]],"overcooked 说明已经煮过头。"],
    ["The bottle spilled because I ___ it yesterday.","瓶子里的水洒出来，是因为我昨天装得太满了。",["over","fill","ed"],[["un","re"],[],["er","ing"]],"overfilled 说明过去装得太满。"],
    ["The door was locked. Grandpa ___ it so the visitors could come in.","门锁着。爷爷把门解锁，让访客进来。",["un","lock","ed"],[["mis","re"],[],["er","ing"]],"unlocked 是过去把锁打开了。"],
    ["I couldn't take the parcel paper off, so I ___ the string first.","包装纸取不下来，我先解开绳子。",["un","tie","ed"],[["re","mis"],[],["er","ing"]],"tie 的末尾已经有 e，过去式只加 d。untied 是解开了。"],
    ["The old nest fell down. The birds are ___ it in a stronger spot.","旧鸟巢掉下来了。鸟儿正在换个牢固的地方重建。",["re","build","ing"],[["mis","un"],[],["er","ed"]],"rebuilding 表示正在重新建。"],
    ["I finished this story last month. I'm ___ it now to look for clues I missed.","上个月读完这篇故事，现在再读一次，找漏掉的线索。",["re","read","ing"],[["mis","un"],[],["er","ed"]],"rereading 是正在重读。"],
    ["The treasure looked like an ordinary stone. I could hardly believe what I saw. It was ___.","宝藏看着像普通石头。我简直不敢相信眼前的景象。",["un","believe","able"],[["re","mis"],["read","move"],["ing","er"]],"believe 去掉末尾 e，再加 -able。unbelievable 是令人难以相信的。"],
    ["I'll always remember our first night under the stars. It was ___.","我会永远记得第一次在星空下过夜。它令人难忘。",["un","forget","able"],[["re","mis"],["read","move"],["ing","er"]],"forget 在这里先双写 t，再加 -able。unforgettable 是难忘的。"]
  ]
];

const meanings={
  prefixes:{re:"再一次、重新",un:"不、解除",mis:"做错",pre:"预先",over:"过度",dis:"否定、分开"},
  suffixes:{er:"做事的人",ful:"有……的",less:"没有……的",able:"能够……的",ly:"说明动作方式",ness:"把形容词变成名词",ing:"动作进行或形成名词",ed:"很多动词的过去式",ment:"组成表示结果或行为的名词"}
};
function spell([prefix,root,suffix]){
  let core=root;
  if(!suffix)return prefix+core;
  if(/[^aeiou]y$/.test(core)&&["ness","ly","er","ed"].includes(suffix))
    core=core.slice(0,-1)+"i";
  if(core==="forget"&&["able","ing"].includes(suffix))core+="t";
  if(suffix==="ing"&&core.endsWith("ie"))core=core.slice(0,-2)+"y";
  else if(core.endsWith("e")&&["ing","able","er","ed"].includes(suffix)&&!(suffix==="ing"&&core.endsWith("ee")))
    core=core.slice(0,-1);
  return prefix+core+suffix;
}
function shuffle(items,seed){
  const list=[...items];
  for(let i=list.length-1;i>0;i--){
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    const slot=Math.floor(seed/4294967296*(i+1));
    [list[i],list[slot]]=[list[slot],list[i]];
  }
  return list;
}
function commission(id,variant=false){
  const chapter=Math.floor(id/8), index=id%8;
  const [sentence,translation,answer,options,reason,alternates=[]]=atlas[chapter][index*2+(variant?1:0)];
  const banks=answer.map((value,i)=>shuffle([value,...options[i]],51619+id*7429+i*10453+(variant?23419:0)));
  const accepted=[answer,...alternates];
  const start=[0,0,0];
  if(accepted.some(path=>path.every((piece,i)=>banks[i][start[i]]===piece))){
    const movable=banks.findIndex((bank,i)=>bank.some(piece=>accepted.every(path=>path[i]!==piece)));
    start[movable]=banks[movable].findIndex(piece=>accepted.every(path=>path[movable]!==piece));
  }
  return {chapter,index,sentence,translation,answer,banks,start,accepted,reason};
}
