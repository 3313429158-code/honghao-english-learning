/* ~ marks an editable gap. An empty answer means the gap stays unprinted. */
const editions = [
  {
    title: "山桥见面", focus: "句末标点", lead: "读出说话的语气，给句末盖章。",
    rule: "直接提问用问号，平静陈述用句号。画外提示要求大声喊出时，用感叹号。",
    marks: [".", "?", "!"],
    pairs: [
      [["Where is the blue bike~","?","蓝色自行车在哪里？","Where 开头，这句在问地点。"],["Where is your sketchbook~","?","你的速写本在哪里？","Where 开头，这句在问地点。"]],
      [["The bridge is open today~",".","这座桥今天开放。","这句是在平静地说一件事。"],["The bakery opens at eight~",".","面包店八点开门。","这句在说明开门时间。"]],
      [["Can you see the red flag~","?","你能看见那面红旗吗？","Can you … 开头，这句在直接提问。"],["Can your sister ride a bike~","?","你妹妹会骑自行车吗？","Can … 开头，这句在问是否会骑车。"]],
      [["I can see a boat by the bridge~",".","我看见桥边有一艘船。","I can … 是陈述句，在说自己看到了什么。"],["We can take the path along the river~",".","我们可以走河边的小路。","We can … 是陈述句，在说可以做什么。"]],
      [["Watch out~","!","当心！","这是紧急提醒，台词要大声喊出。","紧急喊话"],["Stop right there~","!","就停在那里！","按画外提示，要大声喊出这句指令。","紧急喊话"]],
      [["Did you bring the map~","?","你带地图了吗？","Did you … 在询问已经发生的事。"],["Did Sam find the key~","?","萨姆找到钥匙了吗？","Did Sam … 是一个可以用 yes 或 no 回答的问题。"]],
      [["Mia waits outside the gate~",".","米娅在门外等。","这句在平静地说明米娅在哪里。"],["Leo leaves his backpack on the bench~",".","利奥把背包放在长椅上。","这句只是讲述利奥的动作。"]],
      [["What a great view~","!","景色真美啊！","What a … 在这里表达惊叹，按画外提示用感叹号。","惊喜地喊"],["What a huge kite~","!","好大的风筝啊！","这里是在惊叹风筝很大。","惊喜地喊"]],
      [["I wonder where the river goes~",".","我想知道这条河流向哪里。","I wonder … 在陈述一个想法。句中出现 where，整句仍是陈述句。"],["Tell me where the path ends~",".","告诉我这条路通到哪里。","Tell me … 是平静的请求，整句没有直接发问。"]],
      [["Which path goes to the park~","?","哪条路通往公园？","Which … 开头，这句在问哪一条。"],["Which bell is the loudest~","?","哪口钟最响？","Which … 开头，这句在问哪一口。"]]
    ]
  },
  {
    title: "河边速写", focus: "缩写撇号", lead: "把缩写里掉下来的撇号补回去。",
    rule: "撇号放在被省掉的字母的位置。do not → don’t，I am → I’m。",
    marks: ["’", ".", "?"],
    pairs: [
      [["I~m ready to go.","’","我准备好出发了。","I am → I’m。撇号在 I 和 m 之间。"],["I~m on the bridge now.","’","我现在在桥上。","I’m 来自 I am。"]],
      [["We do~n~t need an umbrella.",["","’"],"我们不需要雨伞。","do not → don’t。not 里的 o 被省掉了。"],["I do~n~t know that street.",["","’"],"我不知道那条街。","don’t 来自 do not。"]],
      [["You~re holding the wrong bag.","’","你拿错包了。","you are → you’re。撇号在 you 和 re 之间。"],["You~re early for the show.","’","你来看演出来早了。","you’re 来自 you are。"]],
      [["They are~n~t on the bus.",["","’"],"他们不在公交车上。","are not → aren’t。not 里的 o 被省掉了。"],["These shoes are~n~t mine.",["","’"],"这双鞋不是我的。","aren’t 来自 are not。"]],
      [["She~s waiting by the fountain.","’","她在喷泉边等。","she is → she’s。这里的 ’s 是 is 的缩写。"],["He~s drawing a map.","’","他正在画地图。","he’s drawing 展开是 he is drawing。"]],
      [["I ca~n~t open the gate.",["","’"],"我打不开大门。","cannot → can’t。撇号放在 n 和 t 之间。"],["We ca~n~t cross the river here.",["","’"],"我们不能从这里过河。","can’t 来自 cannot。"]],
      [["We~l~l meet after lunch.",["’",""],"我们午饭后碰面。","we will → we’ll。撇号在 we 和 ll 之间。"],["They~l~l bring the flags tomorrow.",["’",""],"他们明天会把旗子带过来。","they’ll 来自 they will。"]],
      [["I did~n~t drop the camera.",["","’"],"我没有把相机摔到地上。","did not → didn’t。撇号放在 n 和 t 之间。"],["She did~n~t see the sign.",["","’"],"她没看到告示牌。","didn’t 来自 did not。"]],
      [["Le~t~s take a picture.",["","’"],"我们来拍张照吧。","let us → let’s。撇号代替 us 中省掉的 u。"],["Le~t~s wait for the next boat.",["","’"],"我们等下一艘船吧。","let’s 来自 let us。"]],
      [["We wo~n~t be late.",["","’"],"我们不会迟到。","will not 的特殊缩写是 won’t。"],["The rain wo~n~t stop us.",["","’"],"下雨也拦不住我们。","won’t 是 will not 的缩写。"]]
    ]
  },
  {
    title: "失物招领", focus: "所属撇号", lead: "先数物主，再决定撇号靠哪一边。",
    rule: "单个物主通常加 ’s。以 s 结尾的复数物主只在 s 后加撇号。children 等不以 s 结尾的复数物主加 ’s。",
    marks: ["’", "."],
    pairs: [
      [["This is Mia~s blue bike.","’","这是米娅的蓝色自行车。","Mia 是人名，Mia’s 表示“米娅的”。"],["This is Leo~s notebook.","’","这是利奥的笔记本。","Leo’s 表示“利奥的”。"]],
      [["One player left a cap. It is the player~s~ cap.",["’",""],"一名队员落下了一顶帽子。那是这名队员的帽子。","one player 只有一名队员，所属是 player’s。"],["One painter left a brush. It is the painter~s~ brush.",["’",""],"一位画家落下了一支画笔。那是这位画家的画笔。","one painter 指一位画家，所以写 painter’s。"]],
      [["Two players left their caps. These are the player~s~ caps.",["","’"],"两名队员落下了各自的帽子。这些是他们的帽子。","two players 是以 s 结尾的复数，写 players’。"],["Three painters left their brushes. These are the painter~s~ brushes.",["","’"],"三位画家落下了各自的画笔。这些是他们的画笔。","three painters 的词尾已经有 s，撇号放在 s 后。"]],
      [["Only one girl brought a kite. It is the girl~s~ kite.",["’",""],"只有一个女孩带了风筝。那是她的风筝。","物主是一个女孩，所以写 girl’s。"],["One boy left his jacket. It is the boy~s~ jacket.",["’",""],"一个男孩落下了自己的外套。那是他的外套。","一个男孩是单数，写 boy’s。"]],
      [["Two girls shared a kite. It was the girl~s~ kite.",["","’"],"两个女孩共用一只风筝。那是她们的风筝。","虽然风筝只有一只，物主有两个，写 girls’。"],["Two friends share a desk. This is the friend~s~ desk.",["","’"],"两位朋友共用一张桌子。这是他们的桌子。","物主有两位，friends 已经以 s 结尾，写 friends’。"]],
      [["These are the children~s books.","’","这些是孩子们的书。","children 已经是复数，但结尾不是 s。写 children’s。"],["We found the children~s lunch boxes.","’","我们找到了孩子们的午餐盒。","children 的所属形式是 children’s。"]],
      [["We heard one bird. That was the bird~s~ song.",["’",""],"我们听见一只鸟在唱。那是这只鸟的歌声。","one bird 只有一只鸟，写 bird’s。"],["One cat lost its collar. It is the cat~s~ collar.",["’",""],"一只猫弄丢了项圈。那是这只猫的项圈。","猫只有一只，写 cat’s。"]],
      [["Both dogs have beds. These are the dog~s~ beds.",["","’"],"两只狗都有窝。这些是它们的窝。","both dogs 有两只狗。dogs 末尾已有 s，写 dogs’。"],["Both cats have toys. These are the cat~s~ toys.",["","’"],"两只猫都有玩具。这些是它们的玩具。","cats 是以 s 结尾的复数，写 cats’。"]],
      [["The men~s coats are on the hooks.","’","男士们的外套挂在衣钩上。","men 是 man 的复数，并不以 s 结尾。写 men’s。"],["The women~s bags are by the door.","’","女士们的包就在门边。","women 是 woman 的复数，写 women’s。"]],
      [["Two shopkeepers share a shelf. It is the shopkeeper~s~ shelf.",["","’"],"两位店主共用一个架子。那是他们的架子。","看物主 shopkeepers 的复数形式。写 shopkeepers’。"],["Three cousins share a camera. It is the cousin~s~ camera.",["","’"],"三个表亲共用一台相机。那是他们的相机。","看物主的数量。cousins 末尾已有 s，写 cousins’。"]]
    ]
  },
  {
    title: "市集采访", focus: "停顿逗号", lead: "给直接称呼、回答词和清单加上逗号。",
    rule: "直接叫对方名字时，用逗号隔开称呼。句首的 Yes / No 后常用逗号。列举三项时，前两项之间用逗号。",
    marks: [",", ".", "?"],
    pairs: [
      [["Mia~ can you hold my bag?",",","米娅，你能帮我拿一下包吗？","Mia 是在直接称呼对方，名字后用逗号。"],["Leo~ could you pass the pencil?",",","利奥，你能把铅笔递过来吗？","这里在叫 Leo，名字和后面的请求用逗号隔开。"]],
      [["Yes~ the market is open.",",","是的，市集开着。","Yes 单独应答，接着才补充信息。两部分用逗号隔开。"],["Yes~ this is my bike.",",","是的，这是我的自行车。","肯定回答 Yes 后接完整陈述，中间用逗号。"]],
      [["No~ I did not see it.",",","没有，我没看见它。","No 是应答词，后面用逗号再补充。"],["No~ the blue bag is not mine.",",","不是，蓝包不是我的。","No 和后面的补充说明之间用逗号。"]],
      [["We need paper~ pencils and glue.",",","我们需要纸、铅笔和胶水。","清单列了三项，paper 和 pencils 之间用逗号。"],["I packed bread~ fruit and cheese.",",","我装了面包、水果和奶酪。","三项清单中，bread 和 fruit 之间用逗号。"]],
      [["Thank you~ Sam.",",","谢谢你，萨姆。","Sam 是直接称呼，前面用逗号隔开。"],["Good morning~ Ms Lee.",",","早上好，李老师。","Ms Lee 是被问候的人，称呼前用逗号。"]],
      [["We saw boats~ buses and bikes.",",","我们看见了船、公交车和自行车。","boats、buses 和 bikes 分别是三项。"],["I drew a bridge~ a bench and a tree.",",","我画了一座桥、一张长椅和一棵树。","a bridge 和 a bench 是清单中单独的两项。"]],
      [["Yes~ Mia~ I found your bag.",[",",","],"是的，米娅，我找到你的包了。","Yes 后用逗号，夹在句中的称呼 Mia 两边都用逗号。"],["No~ Leo~ this is not the right gate.",[",",","],"不，利奥，这不是正确的大门。","第一个逗号隔开 No，第二个逗号隔开称呼 Leo 和后文。"]],
      [["Can you take a photo~ Leo?",",","你能拍张照吗，利奥？","Leo 是放在句末的直接称呼，前面用逗号。"],["Did you bring the map~ Mia?",",","你带地图了吗，米娅？","Mia 是被直接称呼的人，词前用逗号。"]],
      [["Sam~ get the camera~ the map and a pencil.",[",",","],"萨姆，去拿相机、地图和一支铅笔。","Sam 是称呼。camera、map 和 pencil 是清单里的三项。"],["Mia~ bring the paper~ the ruler and the glue.",[",",","],"米娅，把纸、尺子和胶水拿过来。","称呼 Mia 后用逗号，清单的前两项之间也用逗号。"]],
      [["No~ I left my coat~ my hat and my scarf at home.",[",",","],"没有，我把外套、帽子和围巾落在家里了。","No 后要停顿。coat、hat 和 scarf 各是单独一项。"],["Yes~ I put apples~ pears and grapes in the basket.",[",",","],"是的，我把苹果、梨和葡萄都放在篮子里了。","Yes 和补充说明之间用逗号，apples 和 pears 之间也用逗号。"]]
    ]
  },
  {
    title: "周末出刊", focus: "综合校对", lead: "一条台词可能需要几种标点。都补好，再送印。",
    rule: "先读完整句，判断句尾语气。再找缩写、物主、称呼或清单。相邻两个标记有时只需盖一个。",
    marks: [".", "?", "!", "’", ","],
    pairs: [
      [["Mia~ where~s your bike~",[",","’","?"],"米娅，你的自行车在哪里？","Mia 后是称呼逗号。where’s 是 where is 的缩写。整句直接问地点。"],["Leo~ what~s in your bag~",[",","’","?"],"利奥，你包里装了什么？","Leo 后是称呼逗号。what’s 是 what is 的缩写。句末用问号。"]],
      [["No~ I haven~t seen the key~",[",","’","."],"没有，我没见过那把钥匙。","No 后加逗号。haven’t 来自 have not。句末是平静陈述。"],["No~ we haven~t seen the boat~",[",","’","."],"没有，我们没见到那艘船。","No 后用逗号。have not 缩写为 haven’t。句末用句号。"]],
      [["Did you find Mia~s camera~",["’","?"],"你找到米娅的相机了吗？","Mia’s 表示相机属于米娅。Did you … 是问句。"],["Is this Leo~s sketchbook~",["’","?"],"这是利奥的速写本吗？","Leo’s 表示速写本属于利奥。Is this … 是问句。"]],
      [["The teams are here. Where are the team~s~ flags~",["","’","?"],"各支队伍都到场了。各队的旗子在哪里？","teams 是以 s 结尾的复数。写 teams’；Where are … 要加问号。"],["Both painters are here. Where are the painter~s~ bags~",["","’","?"],"两位画家都到了。他们的包在哪里？","the painters 有两位，撇号放 s 后。整句直接提问。"]],
      [["Watch out~ Leo~",[",","!"],"当心，利奥！","Leo 是称呼，前面需要逗号。紧急喊话用感叹号。","紧急喊话"],["Look behind you~ Mia~",[",","!"],"看你身后，米娅！","称呼 Mia 前用逗号。按画外提示，句末用感叹号。","紧急喊话"]],
      [["One player left early. This is the player~s~ bag~",["’","","."],"一名队员早走了。这是这名队员的包。","one player 是一名队员，写 player’s。第二句是平静陈述。"],["One rider left early. This is the rider~s~ cap~",["’","","."],"一名骑手早走了。这是这名骑手的帽子。","one rider 是一位骑手，写 rider’s。句末用句号。"]],
      [["Yes~ we found pencils~ rulers and pens~",[",",",","."],"是的，我们找到了铅笔、尺子和钢笔。","Yes 后加逗号。三项清单的前两项之间有逗号。整句是陈述句。"],["Yes~ I bought apples~ pears and bananas~",[",",",","."],"是的，我买了苹果、梨和香蕉。","Yes 后加逗号，apples 和 pears 之间加逗号，句末用句号。"]],
      [["You~re holding the children~s map~",["’","’","."],"你手里拿着孩子们的地图。","you’re 是 you are 的缩写，children’s 表示“孩子们的”。句末用句号。"],["You~re carrying the children~s bags~",["’","’","."],"你提着孩子们的包。","you’re 是缩写，children’s 表示所属。整句是陈述句。"]],
      [["Sam~ can~t you see the bus~",[",","’","?"],"萨姆，你看不见那辆公共汽车吗？","Sam 是称呼。can’t 来自 cannot。说话人直接提问。"],["Mia~ don~t you have the key~",[",","’","?"],"米娅，你没有钥匙吗？","Mia 是称呼。don’t 来自 do not。句末用问号。"]],
      [["Leo~ I wonder where Mia~s bike is~",[",","’","."],"利奥，我在想米娅的自行车在哪里。","Leo 是称呼，Mia’s 表示所属。I wonder … 陈述了一个想法，句末用句号。"],["Mia~ I wonder where Sam~s camera is~",[",","’","."],"米娅，我在想萨姆的相机在哪里。","Mia 是称呼，Sam’s 表示所属。I wonder … 整句是陈述句。"]]
    ]
  }
];
