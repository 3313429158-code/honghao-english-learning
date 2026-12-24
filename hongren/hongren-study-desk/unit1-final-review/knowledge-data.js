/* Unit 1. Source: uploaded 沪教版六年级上册, printed P1–12 and P78.
   Classroom examples are authored examples unless labelled 课文原句. */
const CORE = [
["meet the neighbours","认识邻居","动词词组","P2 A","交友与生活","meet → met；neighbour 是英式拼写，复数 neighbours。P78 中文印作“结识朋友”，此处按英文词义译“认识邻居”。","I met my neighbours yesterday.","我昨天认识了邻居。","u1-w01"],
["make new friends","结交新朋友","动词词组","P2 A","交友与生活","make → made；make friends with sb. 和某人交朋友，不用 make friend with。","I want to make new friends.","我想结交新朋友。","u1-w02"],
["go ice skating","去滑冰","动词词组","P2 A","冬季活动","go → went；ice skating 是滑冰；skiing 是滑雪。","We went ice skating yesterday.","我们昨天去滑冰了。","u1-w03"],
["throw snowballs","扔雪球","动词词组","P2 A/B","冬季活动","throw → threw；throw snowballs at each other 互相扔雪球。P78 中文印作“推雪球”，按英语词义应为“扔雪球”。","We threw snowballs at each other.","我们互相扔雪球。","u1-w04"],
["ago","以前","副词","P3 C","时间","时间长度 + ago，以现在为参照往前推；later 从某个时间点往后推。","We moved to Shanghai one month ago.","我们一个月前搬到了上海。","u1-w05"],
["postcard","明信片","名词","P3–5","交友与生活","复数 postcards；可以寄给朋友，用 write/send a postcard to sb.。","I write a postcard to my friend.","我给朋友写一张明信片。","u1-w06"],
["lonely","孤独的","形容词","P3 D；P4；P6 A","感受","feel lonely 感到孤独；alone 表独自一人，不一定孤独。","I feel lonely.","我感到孤独。","u1-w07"],
["miss","想念","动词","P4","感受","miss sb. 想念某人；过去式 missed。miss 也可表示错过，本课含义是想念。","I miss you so much!","我非常想念你！","u1-w08"],
["PS","附言","明信片用语","P4","交友与生活","署名之后补写的话，用 PS；Dear 在开头，Love 在结尾。","PS: Ningning and Yuanyuan from the band invited me to Happy Valley this weekend.","附言：乐队的宁宁和圆圆邀请我这个周末去欢乐谷。","u1-w09"],
["homeless","无家可归的","形容词","P3 D；P5；P6 A","公益","home + -less；homeless animals 无家可归的动物，不能与 lonely 混用。","We help homeless animals.","我们帮助无家可归的动物。","u1-w10"],
["ski","滑雪","动词","P9 B","冬季活动","ski → skied；go skiing；skate → skated 是滑冰。","I can ski in winter.","我冬天会滑雪。","u1-w11"],
["raise money","筹款","动词词组","P5","公益","raise money for + 受益对象；raise → raised；spend money 花钱，save money 存钱/省钱。","We raise money for homeless animals.","我们为无家可归的动物筹钱。","u1-w12"],
["I'm so excited!","我太激动了！","常用表达","P4","感受","excited 描述人的兴奋感；so 表程度。exciting 是令人兴奋的，作为辨析学习。","I'm so excited!","我太激动了！","u1-w13"]
];
const EXTRA = [
["move","搬家；移动","动词","P2–5、P7","交友与生活","move → moved；move to 地点；move from A to B。","We moved here to Shenzhen yesterday.","昨天我们搬到了深圳这里。","u1-w14"],
["invite","邀请","动词","P4","交友与生活","invite → invited；invite sb. to + 地点；invite sb. to do sth.。","My friends invited me to Happy Valley.","朋友邀请我去欢乐谷。","u1-w15"],
["concert","音乐会","名词","P5","学校活动","a concert；in a concert 在音乐会上演奏（课文搭配）。","We will play in a concert.","我们将在音乐会上演奏。","u1-w16"],
["join","加入","动词","P4","学校活动","join → joined；join a team/band 成为成员。","I joined the school band last week.","我上周加入了学校乐队。","u1-w17"],
["band","乐队","名词","P4","学校活动","school band 学校乐队；注意 band 不是 bank（银行）。","She is in the school band.","她在学校乐队里。","u1-w18"],
["sweater","毛衣","名词","P4","天气与衣物","a sweater；coat 是外套；wear 表穿着，put on 表穿上。","I don't need to wear a coat or a sweater.","我不需要穿外套或毛衣。","u1-w19"],
["volleyball","排球","名词","P4","学校活动","play volleyball 不加 the；the volleyball team 排球队。","I like playing volleyball.","我喜欢打排球。","u1-w20"],
["holiday","假期","名词","P5","时间","the holiday；on holiday 度假；can't wait for the holiday。","I can't wait for the holiday so I can meet you!","我迫不及待等到假期，这样就能见到你了！","u1-w21"],
["sleepy","困倦的","形容词","P7 D","感受","feel sleepy 感到困倦；sleep 是睡觉，sleepy 是形容词。","I feel sleepy.","我觉得困。","u1-w22"],
["neighbour","邻居","名词","P2 A/B；P8","交友与生活","next door 隔壁；neighbours 是复数。","He is my neighbour.","他是我的邻居。","u1-w26"],
["coat","外套","名词","P4","天气与衣物","a coat；wear a coat 穿着外套。","It is cold. I need to wear a coat.","天气冷，我需要穿外套。","u1-s05"],
["job","工作","名词","P4、P10","学校活动","new jobs 新工作；job 可数名词，注意 a job/jobs。","My parents have new jobs here.","我父母在这里有了新工作。","u1-s02"],
["warm / cold","暖和的 / 寒冷的","形容词","P4","天气与衣物","warm → warmer；cold → colder；much warmer 暖和得多。","It's much warmer in Shenzhen!","深圳暖和多了！","u1-g11"],
["photo","照片","名词","P4","交友与生活","a photo；复数 photos；look at your photo。","It makes me so happy when I look at your photo.","当我看你的照片时，这让我非常开心。","u1-s07"],
["quite","相当；颇","副词","P4","感受","quite busy 相当忙；quite 放在形容词前。","I'm quite busy.","我相当忙。","u1-s10"],
["team","队伍","名词","P4","学校活动","join a team 加入队伍；the volleyball team 排球队。","I joined the volleyball team.","我加入了排球队。","u1-p13"],
["nap","小睡","名词","P7 D","感受","take a nap 小睡一会儿；take → took。","I like to take a nap under it.","我喜欢在它下面小睡一会儿。","u1-p20"],
["beach","沙滩","名词","P9 B","天气与衣物","on the beach 在沙滩上；at the beach 也能表示在海滩这个地点。","We play on the beach.","我们在沙滩上玩。","u1-p21"],
["mountain","山","名词","P9 B","冬季活动","climb mountains 爬山；climb to the top of the mountain 爬到山顶。","I can climb mountains.","我可以爬山。","u1-p22"],
["museum / library / park","博物馆 / 图书馆 / 公园","名词","P9 B","交友与生活","museum → museums；library → libraries；park → parks。","I can go to museums, libraries and parks.","我可以去博物馆、图书馆和公园。","u1-p23"],
["reason","原因","名词","P10；P12","拓展阅读","reason for + 名词/动名词；result 是结果。","What is the reason for moving?","搬家的原因是什么？","u1-w23"],
["service","服务","名词","P11–12","拓展阅读","better services 更好的服务，比如 hospitals and schools。","People move for better services.","人们为了更好的服务而搬家。","u1-w24"],
["space","空间","名词","P11","拓展阅读","space 表空间时常不可数；lots of space / more space。","There's lots of space to play football here.","这里有很大的空间踢足球。","u1-w25"],
["business","企业；商业","名词","P10","拓展阅读","课文 businesses 是复数，表示企业；more businesses 更多企业。","Cities often have more businesses.","城市通常有更多企业。",""],
["flat","公寓","名词","P11","拓展阅读","flat 是英式英语，表示一套公寓；a flat。","They sold their flat.","他们卖掉了公寓。","u1-g20"],
["sell / buy","卖 / 买","动词","P11","拓展阅读","sell → sold；buy → bought；两个都是不规则过去式。","They sold their flat and bought a house.","他们卖了公寓并买了一栋房子。","u1-g20"],
["change","变化；改变","名词/动词","P11","拓展阅读","life changes 生活变化；make a change in one's life 改变生活。","People may move to make a change in their lives.","人们可能搬家来改变生活。",""]
];
// Flag only verified exact quoted sentences; the rest remain obvious teacher examples.
const WORD_QUOTES = new Set(["We moved to Shanghai one month ago.","I feel lonely.","I miss you so much!","PS: Ningning and Yuanyuan from the band invited me to Happy Valley this weekend.","I'm so excited!","We moved here to Shenzhen yesterday.","I don't need to wear a coat or a sweater.","I can't wait for the holiday so I can meet you!","My parents have new jobs here.","It's much warmer in Shenzhen!","It makes me so happy when I look at your photo.","I like to take a nap under it.","People move for better services.","There's lots of space to play football here."]);
const PHRASES = [
["move to a new place","搬到一个新地方","P2","交友与搬家","move to + 目的地；move here/there 不再加 to。","We moved to Shenzhen.","u1-p01"],
["move from A to B","从 A 搬到 B","P4/P8 语境运用","交友与搬家","from 起点；to 终点。P8 的原文顺序是 moved to China from the USA。","We moved from Shenyang to Shenzhen.","u1-p01"],
["meet the neighbours","认识邻居","P2","交友与搬家","meet → met；neighbour 是邻居，classmate 是同班同学。","I met my new neighbours.","u1-w01"],
["make new friends / make friends with","结交新朋友 / 和……交朋友","P2；后者为搭配拓展","交友与搬家","make friends 使用复数；with + 人。","I want to make friends with you.","u1-w02"],
["get up early","早起","P2","冬季与日常","get up＝起床；get on/off＝上/下车；get → got。","I got up early yesterday.","u1-p02"],
["make a snowman","堆雪人","P2","冬季与日常","make → made；snowman 复数 snowmen。","We made a snowman.","u1-p03"],
["throw snowballs at each other","互相扔雪球","P2 B（填空练习）","冬季与日常","throw→threw；at 朝目标扔，to 扔给对方接，each other 彼此。","We threw snowballs at each other.","u1-p05"],
["play together","一起玩","P2","冬季与日常","together 是方式，each other 是彼此；help each other 互相帮助。","We played together.","u1-p04"],
["go ice skating / go skiing","去滑冰 / 去滑雪","P2；P9 语境运用","冬季与日常","go + 运动 -ing；过去式 went ice skating / went skiing。","We went ice skating yesterday.","u1-w03"],
["one month ago","一个月以前","P3","时间顺序","一段时间 + ago；现在向前数。later 从某一时间点往后数。","We moved to Shanghai one month ago.","u1-p06"],
["before that","在那之前","P3","时间顺序","that 指前文事件；before 在前，after 在后。","Before that, we lived in Beijing.","u1-p07"],
["for the first time","第一次","P3","时间顺序","固定用 for；at first 表起初，意义不同。","Yesterday, I went to my new school for the first time.","u1-p08"],
["stay in touch with","和……保持联系","P3 E","交友与搬家","stay/keep in touch with sb.；write to sb. 给某人写信。","I stay in touch with my friends.","u1-p09"],
["look at / look for / look after","看 / 寻找 / 照顾","P4（look at）；后两项辨析拓展","交友与搬家","眼睛看用 at；想找到用 for；照顾人或动物用 after。","I look at your photo.","u1-p10"],
["feel lonely","感到孤独","P4","情绪与表达","feel + 形容词；lonely 是感觉，alone 是独处状态。","I feel lonely.","u1-p11"],
["need to wear","需要穿","P4","情绪与表达","need to + 动词原形；don't/doesn't need to 不需要。","I don't need to wear a coat or a sweater.","u1-p12"],
["join the school band / volleyball team","加入学校乐队 / 排球队","P4","学校与公益","join + 队伍组织；take part in + 活动（拓展）。","I joined the school band last week.","u1-p13"],
["invite sb. to ...","邀请某人去……","P4","学校与公益","invite + 人 + to 地点；invite sb. to do sth. 邀请某人做某事（拓展）。","My friends invited me to Happy Valley.","u1-p15"],
["play in a concert","在音乐会上演奏","P5","学校与公益","play in a concert 为课文用法；日常英语 play at a concert 也自然。listen to music 中固定搭配 listen to。","We are going to play in a concert.","u1-p16"],
["raise money for","为……筹款","P5","学校与公益","for + 受益对象；to + 动词原形可表目的，如 use money to buy food。","We raise money for homeless animals.","u1-p17"],
["homeless animals / find homes for animals","无家可归的动物 / 为动物找家","P5；后者为语境拓展","学校与公益","home + less；for 表给谁。look for 是寻找。","We want to find homes for homeless animals.","u1-p18"],
["can't wait for / can't wait to do","迫不及待等…… / 做……","P5；后者为搭配拓展","情绪与表达","for + 名词；to + 动词原形。","I can't wait for the holiday.","u1-p19"],
["take a nap","小睡一会儿","P7","冬季与日常","take/have a nap 均可；before class 课前。","I like to take a nap under it.","u1-p20"],
["play on the beach","在沙滩上玩","P9","冬季与日常","on 强调在表面；in the sea 在海里；at the beach 是合理的地点表达。","We play on the beach.","u1-p21"],
["climb mountains","爬山","P9","冬季与日常","climb to the top 上到山顶；climb down 向下爬。","I can climb mountains.","u1-p22"],
["enjoy winter sports","享受冬季运动","P9","冬季与日常","enjoy + 名词或动词 -ing：enjoy going ice skating。","I enjoy winter sports.","u1-p23"],
["such as","例如","P11","拓展阅读","后接举例内容；不同于 because of（因为）或 instead of（代替）。","I like sports such as skiing and ice skating.","u1-p24"],
["lots of","许多","P11","拓展阅读","既可修饰复数，也可修饰不可数名词；lots of space。","There's lots of space to play football here.","u1-p25"],
["learn about / learn from","了解…… / 向……学习","P11；后者辨析拓展","拓展阅读","about + 内容；from + 来源。","I learn about Shenzhen from my teacher.","u1-p26"],
["be closer to","离……更近","P11","拓展阅读","close to 表离……近；closer to 更近；to 后接对象。","People may move to be closer to better services.",""],
["want to move to","想搬到……","P9","交友与搬家","want to + 原形；move to + 地点。","I want to move to Harbin.","u1-g22"],
["for a better life","为了更好的生活","P11","拓展阅读","for 表目的或原因，better 是 good 的比较级。","People move for a better life.",""]
];
const CONTRASTS = [
["起点与终点","from","Shenyang","to","Shenzhen","from 旧地方 → to 新地方；课文 P8 出现 move to China from the USA。","u1-p01"],
["扔向还是扔给","at","想击中","to","让对方接住","throw at 强调瞄准；throw to 强调传给。根据意图判断，而不是见 throw 就选 at。","u1-p05"],
["时间参照","ago","今天往前","later","从过去某时往后","one month ago＝一个月前；two days later＝两天后（参照前文时间）。","u1-p06"],
["人还是动作","for","the holiday","to","meet you","can't wait for + 名词；can't wait to + 原形；raise money for + 人/动物；use money to buy food。","u1-p19"],
["三个 look 词组","at","看","for","寻找","look after 表照顾。先翻译实际动作，再决定介词。","u1-p10"],
["地点与方向","on","the beach","in","the sea","on 表表面，in 表内部，into 表进入。at the beach 也正确；具体语境决定。","u1-p21"],
["了解与学习来源","about","Shenzhen","from","my teacher","learn about 了解内容；learn from 向某人学习。","u1-p26"],
["成员与活动","join","a team","take part in","a match","加入组织成为成员用 join；参加某个活动可用 take part in 或 join in。","u1-p13"]
];
const VERBS = [
["move","moved","搬家","P2–4/P7","直接加 d"],["join","joined","加入","P4/P7","加 ed"],["live","lived","居住","P3/P10","加 d"],["play","played","玩；演奏","P2/P6","加 ed"],["invite","invited","邀请","P4","加 d"],["clean","cleaned","打扫","P7 E","加 ed"],["study","studied","学习","P11 (study)","辅音+y → ied"],["help","helped","帮助","P6 (helped)","加 ed"],
["go","went","去","P2–3/P7","不规则"],["get","got","获得；get up 起床","P2","不规则"],["make","made","做；制作","P2","不规则"],["meet","met","认识；见到","P2","不规则"],["throw","threw","扔","P2","不规则"],["feel","felt","感到","P6","不规则"],["find","found","找到","P10","不规则"],["sell","sold","卖","P11","不规则"],["buy","bought","买","P11","不规则"],["come","came","来","P11","不规则"],["be","was / were","是；状态","P4/P11","不规则"],["have","had","有","课文 have P4；过去式拓展","不规则"],["know","knew","知道","常用复习拓展","不规则"],["learn","learnt / learned","学习","P8 (learnt)","两种过去式均可"]
];
const GRAMMAR = [
{title:"一般过去时",source:"P7 Learn · 本单元核心语法",lead:"过去发生的动作或状态，用过去时。先找时间，再判断动词。",examples:[["Mike moved to Shenzhen yesterday.","迈克昨天搬到了深圳。","yesterday → moved；课本 P7 Learn"],["I joined the school band last week.","我上周加入了学校乐队。","last week → joined；课本 P7 Learn"]],rules:["常见标志：yesterday、last week、last year、two years ago；before that 需结合前文判断。","规则变化：move→moved，join→joined，clean→cleaned；study→studied（辅音字母+y）。","不规则变化：go→went、make→made、throw→threw、meet→met；不要写 maked 或 throwed。"],diagram:"过去：last year / yesterday ← 现在：now → 将来：tomorrow",questions:["u1-g01","u1-g03","u1-g04"],verb:true},
{title:"过去时的肯定、否定、疑问",source:"P7 过去时基础；句型变换为考试复习拓展",lead:"实义动词过去时一旦出现 did 或 didn't，后面的动词用原形。",examples:[["I joined the school band last week.","我上周加入了学校乐队。","肯定句：主语 + 动词过去式"],["I didn't join the school band last week.","我上周没有加入学校乐队。","否定句：主语 + didn't + 原形"],["Did you join the school band last week?","你上周加入学校乐队了吗？","疑问：Did + 主语 + 原形？ Yes, I did. / No, I didn't."]],rules:["did/didn't 已表示过去，join 不可以再改为 joined。","be 动词的否定、疑问不用 did：She wasn't lonely. / Was she lonely?（拓展）"],diagram:"joined → didn't join → Did ... join?",questions:["u1-g08","u1-g09"]},
{title:"be 动词与 There be",source:"P4、P10–11 原句；一般规则复习",lead:"看时间和主语单复数。There be 先找紧随 be 的名词。",examples:[["It was cold in Shenyang.","沈阳当时很冷。","It 单数 + was；课文 P4"],["It's much warmer in Shenzhen!","深圳暖和多了！","It's = It is；课文 P4"],["There's lots of space to play football here.","这里有很大的空间踢足球。","space 不可数，there is；课文 P11"]],rules:["现在：I am；he/she/it is；you/we/they are。","过去：I/he/she/it was；you/we/they were。","There is + 单数/不可数（space, water）；There are + 复数（jobs, pupils）。"],diagram:"现在 is / are → 过去 was / were",questions:["u1-g06","u1-g07","u1-p25"]},
{title:"现在、过去、将来辨析",source:"P2–5、P7、P9",lead:"先找每个分句自己的时间，不要把整句话的动词都变成过去式。",examples:[["Last year we lived in Shenyang. Now we live in Shenzhen.","去年住沈阳，现在住深圳。","复习例句：过去 lived；现在 live"],["On Saturday, Ningning, Yuanyuan and I are going to play in a concert and raise money for homeless animals.","星期六，宁宁、圆圆和我准备在音乐会上演奏，并为无家可归的动物筹钱。","课文 P5：be going to + 原形"]],rules:["usually/often 表习惯，第三人称单数动词加 s/es；last week 表过去。","be going to + 动词原形，表示计划；主语决定 am/is/are。","同一句话中有 today/now 与 yesterday，分别看两个动作的时间。"],diagram:"often wears ↔ yesterday wore ↔ tomorrow is going to wear",questions:["u1-g10","u1-g15","u1-g19"]},
{title:"动词固定用法",source:"P4、P5、P7、P9；搭配辨析拓展",lead:"看动词前面的词：can 直接接动词原形，need/want 后要有 to。",examples:[["I don't need to wear a coat or a sweater.","我不需要穿外套或毛衣。","need to + 原形；课文 P4"],["I feel so happy that I can help them.","我很高兴能帮助它们。","can + help；课文 P5"],["I want to move to Harbin.","我想搬到哈尔滨。","want to move；课本 P9 B"]],rules:["need/want/like to + 原形；need 的三单 needs，否定 doesn't need to。","can + 原形，不加 to、不加 s。","enjoy + 名词或 -ing（课本 enjoy winter sports P9；enjoy going 为复习拓展）。","invite sb. to + 地点或 to do；can't wait for + 名词 / to do。"],diagram:"can help | need to wear | enjoy going",questions:["u1-g14","u1-g16","u1-g22","u1-p23"]},
{title:"比较级与程度",source:"P4 课文应用",lead:"比较两个地方时，warm → warmer；much 加强比较级。",examples:[["It was cold in Shenyang.","沈阳当时很冷。","cold 原级；课文 P4"],["It's much warmer in Shenzhen!","深圳暖和多了！","warm → warmer，much 强调差距；课文 P4"],["Shenyang is colder than Shenzhen.","沈阳比深圳冷。","教学例句：交换比较对象，反转冷热。"]],rules:["warm → warmer、cold → colder；than 引出比较对象。","much + 比较级；very 通常修饰原级。不能写 more warmer 或 very warmer。","本单元只理解课文中的较级；系统比较级学习留给后续单元。"],diagram:"Shenyang cold → Shenzhen warmer",questions:["u1-g11","u1-s04"]},
{title:"五大基本句型回顾",source:"P4–5 课文句子结构（结合已学五大句型）",lead:"先找谁和做什么，再判断动作对象、状态描述；时间和地点通常是修饰信息。",examples:[["We moved here to Shenzhen yesterday.","昨天我们搬到了深圳这里。","We 主语 / moved 谓语；主谓 SV"],["I feel lonely.","我感到孤独。","I 主语 / feel 系动词 / lonely 表语；主系表 SVC"],["I miss you so much!","我非常想念你！","I 主语 / miss 谓语 / you 宾语；主谓宾 SVO"],["It makes me so happy when I look at your photo.","当我看你的照片时，这让我非常开心。","It 主语 / makes 谓语 / me 宾语 / so happy 宾补；SVOC"],["He gives her a postcard.","他给她一张明信片。","教学例句：He 主语 / gives 谓语 / her 间宾 / a postcard 直宾；SVOO"]],rules:["表语描述主语的状态：I feel lonely；宾补描述宾语的状态：It makes me happy。","直接宾语是物或内容，间接宾语常为人（双宾语是已学语法回顾，不是本课原句）。","先删去 yesterday/here/so much 等状语，找句子主干。"],diagram:"主语 S → 谓语 V → 宾语 O → 宾补 C （按实际句型判断）",questions:["u1-s01","u1-s03","u1-s07","u1-g13"]},
{title:"连接词与否定范围",source:"P4–5、P7、P9",lead:"先理解前后两句关系，不靠语感盲选。",examples:[["I joined the school band and the volleyball team last week, so I'm quite busy.","我上周加入两个团队，所以很忙。","so 引出结果；课文 P4"],["I run to the park because my favourite tree is there.","我跑去公园，因为我最喜欢的树在那里。","because 引原因；课本 P7 D"],["It makes me so happy when I look at your photo.","当我看你的照片时，这让我很开心。","when 表时间；课文 P4"],["I don't need to wear a coat or a sweater.","两件衣服都不需要穿。","否定范围内 or 并列；课文 P4"]],rules:["原因 → so → 结果；结果 → because → 原因。不要在同一层因果中同时用 because 和 so。","when 当……时；after 在……之后；and 并列；but 转折。","否定句中 or 可表示两项都不需要；不是所有否定句都禁止 and。"],diagram:"原因 cause → so → 结果 result | 结果 because 原因",questions:["u1-g17","u1-g18","u1-g21","u1-s10"]}
];
const SENTENCES = [
["We moved here to Shenzhen yesterday.","昨天我们搬到了深圳这里。","P4","SV","We|主语;moved|谓语;here to Shenzhen|地点状语;yesterday|时间状语","We moved.","move→moved；yesterday 表过去。地点和时间不是宾语。","u1-s01","moved / Shenzhen / yesterday"],
["My parents have new jobs here.","我父母在这里有了新工作。","P4","SVO","My parents|主语;have|谓语;new jobs|宾语;here|地点状语","My parents have new jobs.","have 是实义动词，jobs 是可数名词复数。说明搬家的原因。","u1-s02","parents / new jobs"],
["It was cold in Shenyang.","沈阳当时很冷。","P4","主系表","It|主语;was|系动词;cold|表语;in Shenyang|地点状语","It was cold.","It 表天气；was 是 is 的过去式，cold 描述天气。","u1-s03","cold / Shenyang"],
["It's much warmer in Shenzhen!","深圳暖和多了！","P4","主系表","It|主语;'s|系动词;much warmer|表语;in Shenzhen|地点状语","It's much warmer.","It's＝It is；warmer 是比较级，much 表“得多”。","u1-s04","much warmer / Shenzhen"],
["I don't need to wear a coat or a sweater.","我不需要穿外套或毛衣。","P4","SVO（不定式作宾语）","I|主语;don't need|谓语;to wear a coat or a sweater|宾语","I don't need to wear them.","don't need to + 动词原形；or 在本句表示两项均不需要。","u1-s05","don't need / coat / sweater"],
["I feel lonely.","我感到孤独。","P4","主系表","I|主语;feel|系动词;lonely|表语","I feel lonely.","feel 后用形容词 lonely 描述 I 的状态。","u1-s06","feel / lonely"],
["It makes me so happy when I look at your photo.","当我看你的照片时，这让我非常开心。","P4","SVOC","It|主语;makes|谓语;me|宾语;so happy|宾补;when I look at your photo|时间状语从句","It makes me happy. → It makes me so happy.","happy 描述 me；when 后 I 是主语、look at your photo 是动作部分。","u1-s07","makes / happy / when / photo"],
["I miss you so much!","我非常想念你！","P4","SVO","I|主语;miss|谓语;you|宾语;so much|程度状语","I miss you.","so much 修饰想念程度，不是宾语。","u1-s08","miss / so much"],
["School has started and it's going OK.","学校已经开学了，情况还不错。","P4","两个分句","School|主语;has started|谓语;and|连接词;it's going OK|第二分句","School has started.","has started 表已经开学；it's going OK 表目前情况不错。现在完成时仅理解，不要求掌握。","u1-s09","School / started / OK"],
["I joined the school band and the volleyball team last week, so I'm quite busy.","上周我加入了学校乐队和排球队，所以我很忙。","P4","SVO + 主系表","I|主语;joined|谓语;the school band and the volleyball team|并列宾语;last week|时间状语;so|连接词;I'm quite busy|结果分句","I joined the school band. → I joined the school band and the volleyball team.","joined 用过去式；so 前为原因，I'm quite busy 是现在的结果。","u1-s10","joined / band / volleyball team / busy"],
["Ningning and Yuanyuan from the band invited me to Happy Valley this weekend.","乐队的宁宁和圆圆邀请我这个周末去欢乐谷。","P4","SVO＋地点补充","Ningning and Yuanyuan from the band|完整主语;invited|谓语;me|宾语;to Happy Valley|邀请去的地点;this weekend|时间状语","Ningning and Yuanyuan invited me.","from the band 修饰两个人；invite sb. to + 地点。","u1-s11","Ningning / Yuanyuan / invited / Happy Valley"],
["I'm so excited!","我太激动了！","P4","主系表","I|主语;'m|系动词;so excited|表语","I'm excited.","I'm＝I am；so 修饰 excited。","u1-s12","so excited"],
["On Saturday, Ningning, Yuanyuan and I are going to play in a concert and raise money for homeless animals.","星期六，宁宁、圆圆和我准备在音乐会上演奏，并为无家可归的动物筹钱。","P5","主语＋两个并列动作","On Saturday|时间状语;Ningning, Yuanyuan and I|主语;are going to play|谓语一;in a concert|地点/活动;and|连接词;raise|谓语二;money|宾语;for homeless animals|受益对象","We are going to play in a concert. → We are going to play in a concert and raise money.","are going to 同时支配 play 和 raise，两个动词均用原形；On Saturday 不是主语。","u1-s13","Saturday / concert / raise money / homeless animals"],
["I feel so happy that I can help them.","我很高兴能帮助它们。","P5","主系表＋从句","I|主语;feel|系动词;so happy|表语;that I can help them|补充开心的内容","I feel happy.","can + help；them 指前文 homeless animals。","u1-s14","happy / help / them"],
["I can't wait for the holiday so I can meet you!","我迫不及待等假期到来，这样我就能见到你了！","P5","两个分句","I|主语;can't wait|谓语;for the holiday|等待对象;so|连接词;I can meet you|目的/结果分句","I can't wait for the holiday.","can't wait for + 名词；so I can meet you 说明为什么盼望假期，you 指 Feifei。","u1-s15","holiday / meet you"]
];
const POSTCARDS = [
{date:"28th January",page:"P4",label:"初到深圳",mood:"lonely",from:"Shenzhen",to:"Shenyang",nodes:[["搬家原因","父母在深圳有新工作。","moved / new jobs",[0,1]],["天气不同","沈阳冷，深圳暖和得多，不需要外套或毛衣。","cold / much warmer / coat / sweater",[2,3,4]],["想念朋友","刚搬家感到孤独；看到 Feifei 照片又很开心。","lonely / photo / miss",[5,6,7]]]},
{date:"22nd February",page:"P4",label:"适应学校",mood:"busy · excited",from:"Shenzhen",to:"Shenyang",nodes:[["学校生活","已经开学，情况还不错。加入乐队、排球队，因此很忙。","school / band / volleyball / busy",[8,9]],["PS 附言","乐队的宁宁和圆圆邀请她这个周末去欢乐谷，她很激动。","invite / Happy Valley / excited",[10,11]]]},
{date:"20th March",page:"P5",label:"快乐的新生活",mood:"happy",from:"Shenzhen",to:"Shenyang",nodes:[["周六的计划","三人将参加音乐会，为无家可归的动物筹款。","concert / raise money / homeless animals",[12,13]],["盼望假期","她盼望假期，因为可以见到 Feifei。","holiday / meet you",[14]]]}
];
const EXTEND = [
["Jobs","工作","P10","城市的企业多，工作机会更多。例子：父母在成都找到新工作，孩子搬家、进入新学校。","Last year, my parents found new jobs in Chengdu, so we moved here.","found / new jobs / Chengdu", "u1-g01"],
["Services","更好的服务与更多空间","P11","靠近医院、学校等更好的服务；也可能为了更多空间。例子：三岁时父母卖了伦敦的公寓，买了城外的房子。","When I was three, my parents sold our flat in London and bought a house outside the city.","services / hospitals / schools / more space","u1-g20"],
["Life changes","生活变化","P11","搬家改变生活、了解别的国家。例子：五岁时一家人搬到中国，父母来学习中文。","My family moved to China when I was five.","learn about another country / change","u1-p26"]
];
