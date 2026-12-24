'use strict';
const stations = [
  {key:'w',title:'整理行李',icon:'🧳',minutes:5,goal:13,description:'认词义 · 识别拼写',place:'沈阳 · 家'},
  {key:'p',title:'认识新朋友',icon:'⛸️',minutes:8,goal:12,description:'固定搭配 · 介词辨析',place:'沈阳 · 冬日公园'},
  {key:'g',title:'时光列车',icon:'🚂',minutes:10,goal:12,description:'一般过去时 · 动词形式',place:'旅途'},
  {key:'s',title:'寄出明信片',icon:'💌',minutes:10,goal:8,description:'课文原句 · 句型与理解',place:'深圳 · 邮局'},
  {key:'r',title:'深圳新生活',icon:'🏙️',minutes:12,goal:5,description:'好卷实战 · 语境与阅读',place:'深圳 · 新校园'}
];
const vocabulary = [
['meet the neighbours','认识邻居','P2','结识老师','拜访亲戚','帮助陌生人','visit relatives','meet the teachers','help strangers'],
['make new friends','结交新朋友','P2','邀请老朋友','照顾新同学','见到邻居','invite old friends','look after new classmates','meet the neighbours'],
['go ice skating','去滑冰','P2','去滑雪','去游泳','去爬山','go skiing','go swimming','go climbing'],
['throw snowballs','扔雪球','P2','堆雪人','推雪橇','滑冰','make a snowman','push a sled','go ice skating'],
['ago','以前','P3','之后','正在','明天','later','now','tomorrow'],
['postcard','明信片','P3–4','海报','邀请函','邮局','poster','invitation','post office'],
['lonely','孤独的','P3–4','困倦的','激动的','忙碌的','sleepy','excited','busy'],
['miss','想念','P4','搬家','邀请','加入','move','invite','join'],
['PS','附言','P4','邮政编码','地址','日期','postcode','address','date'],
['homeless','无家可归的','P3、P5','热心的','有用的','害怕的','kind','helpful','afraid'],
['ski','滑雪','P9','滑冰','攀爬','游泳','skate','climb','swim'],
['raise money','筹款','P5','花钱','数钱','买东西','spend money','count money','buy things'],
["I'm so excited!",'我太激动了！','P4','我很困。','我很孤独。','我很忙。',"I'm so sleepy.","I'm so lonely.","I'm very busy."],
['move','搬家；移动','P4','遇到','看见','错过','meet','see','miss'],
['invite','邀请','P4','到达','想念','解释','arrive','miss','explain'],
['concert','音乐会','P5','博物馆','操场','游泳池','museum','playground','swimming pool'],
['join','加入','P4','离开','参观','找到','leave','visit','find'],
['band','乐队','P4','银行','学校','球场','bank','school','court'],
['sweater','毛衣','P4','大衣','围巾','手套','coat','scarf','gloves'],
['volleyball','排球','P4','篮球','足球','羽毛球','basketball','football','badminton'],
['holiday','假期','P5','工作','课程','原因','job','lesson','reason'],
['sleepy','困倦的','P7','孤独的','忙碌的','安静的','lonely','busy','quiet'],
['reason','原因','P10','结果','服务','空间','result','service','space'],
['service','服务','P11','原因','工作','比赛','reason','job','game'],
['space','空间','P11','地方','服务','时间','place','service','time'],
['neighbour','邻居','P2','同伴','游客','老师','partner','visitor','teacher']
];
const phrases = [
['move to a new place','搬到一个新地方','P2','We moved ___ a new city last year.','to|in|on|for','move to + 地点；表示搬到哪里。','My uncle moved ___ Beijing.','to|at|by|for'],
['get up early','早起','P2','I usually get ___ early.','up|on|off|out','get up 表示起床，early 表示早。','She got ___ at six yesterday.','up|into|over|for'],
['make a snowman','堆雪人','P2','After the snow, we ___ a snowman.','made|threw|played|went','堆雪人用 make a snowman；过去式是 made。','Let’s ___ a snowman together.','make|throw|take|join'],
['play together','一起玩','P2','The children played ___.','together|ago|lonely|homeless','together 表示一起。','My friends and I often study ___.','together|before|alone|ago'],
['at each other','朝着彼此','P2','They threw snowballs ___ each other.','at|on|for|from','throw sth. at sb. 表示朝某人扔东西。','The two children smiled ___ each other.','at|from|in|by'],
['one month ago','一个月以前','P3','We arrived here one month ___.','ago|later|now|next','时间长度 + ago 表示多久以前。','They moved here two years ___.','ago|now|next|soon'],
['before that','在那之前','P3','We live in Shenzhen now. ___ that, we lived in Shenyang.','Before|After|Since|At','before that 表示在那之前。','He joined the band last week. ___ that, he had no music lessons.','Before|After|For|On'],
['for the first time','第一次','P3','Yesterday I visited the museum ___ the first time.','for|at|on|with','for the first time 为固定搭配。','She went skiing ___ the first time.','for|to|by|from'],
['stay in touch with','与……保持联系','P3','I stay in touch ___ my old friends.','with|for|at|from','stay in touch with sb. 与某人保持联系。','How do you stay in touch ___ your classmates?','with|on|by|to'],
['look at','看','P4','I often look ___ my friend’s photo.','at|for|after|up','look at 看；look for 寻找；look after 照顾。','Look ___ the picture and answer the question.','at|after|for|out'],
['feel lonely','感到孤独','P4','He has no friends here. He feels ___.','lonely|excited|sleepy|hungry','结合语境：没有朋友，所以感到孤独；feel 后跟形容词。','After moving, she missed her friends and felt ___.','lonely|busy|excited|warm'],
['need to wear','需要穿','P4','It is cold. You need ___ a coat.','to wear|wear|wearing|wore','need to do sth. 需要做某事。','You need ___ warm clothes in winter.','to wear|wore|wears|wearing'],
['join the school band','加入学校乐队','P4','She likes music, so she decided to ___ the school band.','join|play|throw|raise','join + 组织或团队，表示加入。','He joined the school ___ because he likes playing music.','band|postcard|concert|snowman'],
['join the volleyball team','加入排球队','P4','I want to join the volleyball ___.','team|money|concert|postcard','volleyball team 排球队。','My friend plays basketball. He wants to join the basketball ___.','team|photo|holiday|job'],
['invite sb. to...','邀请某人去……','P4','My friends invited me ___ Happy Valley.','to|at|in|with','invite sb. to + 地点。','She invited us ___ her birthday party.','to|by|from|on'],
['play in a concert','在音乐会上演奏','P5','The school band will play ___ a concert.','in|to|at the end|from','play in a concert 是课文中的搭配。','They are going to play ___ a concert on Saturday.','in|with|for the first|from'],
['raise money for','为……筹款','P5','They will raise money ___ homeless animals.','for|to|in|at','raise money for + 受帮助的人或事。','We raised money ___ children in need.','for|at|on|from'],
['homeless animals','无家可归的动物','P5','The cats have no home. They are ___ animals.','homeless|sleepy|heavy|lonely','homeless = without a home，没有住所。','Volunteers are looking for homes for ___ dogs.','homeless|warm|excited|quiet'],
["can't wait for",'迫不及待地等待……','P5',"I can't wait ___ the holiday.",'for|at|in|of',"can't wait for + 名词；can't wait to + 动词原形。","I can't wait ___ the school trip.",'for|of|in|by'],
['take a nap','小睡一会儿','P7','I am sleepy. I want to ___ a nap.','take|make|throw|join','take a nap = 小睡一会儿。','After lunch, he took a short ___.','nap|team|concert|friend'],
['play on the beach','在沙滩上玩','P9','In summer we play ___ the beach.','on|in|to|from','on the beach 表示在沙滩上。','They played volleyball ___ the beach.','on|from|into|for'],
['climb mountains','爬山','P9','My favourite outdoor activity is to ___ mountains.','climb|throw|join|raise','climb mountains 爬山。','We went to the hills to ___ up the mountain.','climb|draw|invite|raise'],
['enjoy winter sports','享受冬季运动','P9','In Harbin we can enjoy ___ sports.','winter|summer|spring|autumn','题目是哈尔滨的冬季运动，winter sports。','Skiing and ice skating are ___ sports.','winter|water|summer|indoor'],
['such as','例如','P11','There are many services, ___ hospitals and schools.','such as|because of|ago|before that','such as 用来举例。','I like winter sports, ___ skiing and ice skating.','such as|instead of|before|ago'],
['lots of','许多','P11','There is ___ space to play football.','lots of|a few|many|a number of','space 是不可数名词，lots of 可以修饰不可数名词。','There is ___ clean water here.','lots of|a few|many|several'],
['learn about','了解','P11','They want to learn ___ another country.','about|at|on|from that','learn about + 事物，表示了解。','We read books to learn ___ different places.','about|in|on|to']
];
const grammar = [
['一般过去时 · 时间词','P7','My family ___ to Shenzhen yesterday.','moved|move|moves|will move','yesterday 表示昨天，一般过去时用 moved。','They ___ to a new house last year.','moved|move|moving|moves'],
['一般过去时 · 不规则变化','P2、P7','Yesterday, I ___ ice skating with my friends.','went|go|goes|going','go 的过去式是 went。','Last Sunday, we ___ to the park.','went|go|going|goes'],
['一般过去时 · 不规则变化','P2','I ___ a snowman this morning. It melted before lunch.','made|make|makes|making','make 的过去式是 made。melted 和 before lunch 表明动作已结束。','We ___ a model plane yesterday.','made|make|makes|making'],
['一般过去时 · 不规则变化','P2','We ___ our new neighbours last week.','met|meet|meets|meeting','meet 的过去式是 met。','She ___ her new teacher yesterday.','met|meet|meets|meeting'],
['一般过去时 · 规则变化','P4、P7','She ___ the volleyball team two weeks ago.','joined|join|joins|joining','two weeks ago 提示过去；join + ed。','He ___ the school band last month.','joined|join|joining|joins'],
['过去式 be 动词','P4','It ___ very cold in Shenyang yesterday.','was|is|were|be','主语 it，过去的 be 动词用 was。','The weather ___ warm last weekend.','was|were|is|be'],
['过去式 be 动词','拓展 · P7','My friends ___ at the park yesterday.','were|was|are|is','主语 friends 是复数，过去的 be 动词用 were。','We ___ happy at the concert last night.','were|was|are|be'],
['过去时否定 · did not','拓展 · P7','I didn’t ___ my homework yesterday.','finish|finished|finishing|finishes','didn’t 已表示过去，后面接动词原形。','She didn’t ___ to school yesterday.','go|went|going|goes'],
['过去时疑问 · did','拓展 · P7','Did you ___ your neighbours yesterday?','meet|met|meets|meeting','Did + 主语 + 动词原形。','Did they ___ to Shanghai last year?','move|moved|moving|moves'],
['现在与过去对比','P4、P7','Last year, I lived in Beijing. Now I ___ in Shenzhen.','live|lived|living|will live','last year 是过去，now 是现在；一般现在时 I + live。','She visited us last week. She ___ near our school now.','lives|lived|live|living'],
['比较级 · much warmer','P4','It is much ___ in Shenzhen than in Shenyang in winter.','warmer|warm|warmest|more warm','much 修饰比较级；warm → warmer。','Today is much ___ than yesterday.','colder|cold|coldest|more cold'],
['feel + 形容词','P4–5','Rongrong feels ___ when she has no friends nearby.','lonely|loneliness|lonelier than|lonelily','feel 是系动词，后接形容词 lonely。','When I help animals, I feel ___.','happy|happily|happiness|happier than'],
['make + 宾语 + 形容词','P4','The photo makes me ___.','happy|happily|happiness|to happy','make + sb. + 形容词，表示使某人处于某种状态。','The good news made her ___.','excited|excitedly|excitement|to excited'],
['need to + 动词原形','P4','You need ___ warm clothes.','to wear|wearing|wore|wears','need to do sth.。','It is raining. He needs ___ an umbrella.','to take|takes|taking|took'],
['一般将来时','P5','We are going to ___ in a concert this Saturday.','play|played|playing|plays','be going to 后用动词原形。','She is going to ___ a friend tomorrow.','visit|visited|visits|visiting'],
['情态动词','P5','I feel happy because I can ___ them.','help|helps|helping|helped','can 后用动词原形。','They can ___ new friends at school.','make|made|makes|making'],
['因为与所以','P4、P7','My parents have new jobs, ___ we moved here.','so|because|but|or','前面是原因，后面是结果，用 so。','I like winter ___ I can go skiing.','because|so|but|or'],
['否定并列','P4','I don’t need a coat ___ a sweater in warm weather.','or|and|so|because','否定句中并列可用 or，表示两者都不需要。','There aren’t any pens ___ pencils in my bag.','or|because|so|when'],
['过去式 · live','P3','Before that, we ___ in Beijing.','lived|live|lives|living','live 以 e 结尾，过去式直接加 d。','I ___ with my grandparents two years ago.','lived|live|living|lives'],
['过去式 · buy/sell','P11','They sold their flat and ___ a new house last year.','bought|buy|buyed|buys','buy → bought，sell → sold。','My dad ___ a new coat yesterday.','bought|buyed|buy|buys'],
['when + 时间从句','P4、P7','___ I look at the photo, I feel happy.','When|So|Or|Then','when 引导时间状语从句，表示当……的时候。','___ I got home, I called my friend.','When|So|Or|For'],
['want to + 动词原形','P9','I want to ___ to Harbin.','move|moved|moving|moves','want to do sth.，to 后接动词原形。','They want to ___ about another country.','learn|learned|learning|learns']
];
const originals = [
['We moved here to Shenzhen yesterday.','昨天我们搬到了深圳这里。','P4','We / moved / here to Shenzhen / yesterday.','主语＋谓语，后接地点与时间状语。'],
['My parents have new jobs here.','我父母在这里有了新工作。','P4','My parents / have / new jobs / here.','主语＋谓语＋宾语＋地点状语。'],
['It was cold in Shenyang.','沈阳当时很冷。','P4','It / was / cold / in Shenyang.','主语＋系动词＋表语＋地点状语。'],
["It's much warmer in Shenzhen!",'深圳暖和多了！','P4',"It / is / much warmer / in Shenzhen.",'主语＋系动词＋表语；much 修饰比较级。'],
["I don't need to wear a coat or a sweater.",'我不需要穿外套或毛衣。','P4',"I / don't need / to wear a coat or a sweater.",'need to do；否定句用 or。'],
['I feel lonely.','我感到孤独。','P4','I / feel / lonely.','主语＋系动词＋表语。'],
['It makes me so happy when I look at your photo.','当我看你的照片时，这让我非常开心。','P4','It / makes / me / so happy / when I look at your photo.','主语＋谓语＋宾语＋宾语补足语＋时间状语从句。'],
['I miss you so much!','我非常想念你！','P4','I / miss / you / so much!','主语＋谓语＋宾语＋程度状语。'],
["School has started and it's going OK.",'学校已经开学了，一切还不错。','P4',"School has started / and / it's going OK.",'and 连接两个分句；本句有现在完成时和进行时，仅理解。'],
["I joined the school band and the volleyball team last week, so I'm quite busy.",'上周我加入了学校乐队和排球队，所以我很忙。','P4',"I joined the school band and the volleyball team last week / so / I'm quite busy.",'so 连接原因与结果；joined 是过去式。'],
['Ningning and Yuanyuan from the band invited me to Happy Valley this weekend.','乐队的宁宁和圆圆邀请我这个周末去欢乐谷。','P4','Ningning and Yuanyuan from the band / invited / me / to Happy Valley / this weekend.','invite sb. to + 地点。'],
["I'm so excited!",'我太激动了！','P4',"I / am / so excited!",'主语＋系动词＋表语。'],
['On Saturday, Ningning, Yuanyuan and I are going to play in a concert and raise money for homeless animals.','星期六，宁宁、圆圆和我将在音乐会上演奏，为无家可归的动物筹款。','P5','On Saturday / Ningning, Yuanyuan and I / are going to / play in a concert and raise money for homeless animals.','时间＋主语＋将来时；and 并列两个动作。'],
['I feel so happy that I can help them.','我很高兴能帮助它们。','P5','I / feel / so happy / that I can help them.','feel + 形容词；can + 动词原形。'],
["I can't wait for the holiday so I can meet you!",'我迫不及待地等假期到来，这样就能见到你了！','P5',"I can't wait for the holiday / so I can meet you!",'can’t wait for + 名词；so 表示结果或目的。']
];
const sentenceQuestions=[
[0,'We ___ here to Shenzhen yesterday.','moved|move|moves|moving','原句讲昨天搬家，moved 是 move 的过去式。','Last week, they ___ here to Guangzhou.','moved|move|moves|moving'],
[1,'My parents have new ___ here.','jobs|job|homes|friends','这里解释搬家的原因：父母找到了新工作，jobs 是复数。','My mother has a new ___ in Shenzhen.','job|jobs|friends|works'],
[2,'It ___ cold in Shenyang.','was|were|are|be','原句用 was 描述之前的沈阳天气。','It ___ snowy there last winter.','was|were|are|be'],
[3,"It's much ___ in Shenzhen!",'warmer|warm|warmest|more warm','much + 比较级，表示暖和得多。','This room is much ___ than that one.','warmer|warm|warmest|more warm'],
[4,"I don't need to wear a coat ___ a sweater.",'or|and|so|because','否定句并列使用 or。','I don’t need to buy a hat ___ a scarf.','or|because|so|when'],
[5,'Which is the correct sentence structure of “I feel lonely.”?','主语＋系动词＋表语|主语＋谓语＋宾语|主语＋谓语＋双宾语|主语＋谓语＋宾语＋宾补','feel 是系动词，lonely 描述主语的状态。','“She feels excited.” 属于哪种基本句型？','主语＋系动词＋表语|主语＋谓语＋宾语|主语＋谓语＋双宾语|主语＋谓语＋宾补'],
[6,'In “It makes me so happy when I look at your photo.”, what does “so happy” describe?','me 的状态|It 的动作|photo 的颜色|when 的时间','makes 后的 me 是宾语；so happy 是宾补，说明 me 的状态。','In “The news makes her excited.”, what does “excited” describe?','her 的状态|the news 的颜色|makes 的时间|news 的数量'],
[7,'Which sentence means “我非常想念你！”?','I miss you so much!|I meet you so much!|I move to you so much!|I feel you so much!','miss 在这里表示想念。','Which sentence means “我想念我的老朋友。”?','I miss my old friends.|I meet my old friends.|I invite my old friends.|I join my old friends.'],
[8,"School has started and it's going OK. 这句话主要说明什么？",'学校已经开学了，情况还不错|学校还没开学|学校下周才开学|她不喜欢学校','has started 说明已经开始；going OK 说明情况不错。','“School has started.” 这里表示什么？','开学已经发生|还没开学|一定是明天开学|学校正在搬家'],
[9,"I joined the school band and the volleyball team last week, ___ I'm quite busy.",'so|because|or|when','前句是原因，后句是结果。','I joined two clubs, ___ I am very busy.','so|or|but|when'],
[10,'Ningning and Yuanyuan from the band invited me ___ Happy Valley this weekend.','to|in|with|on','invite sb. to 地点。','My neighbours invited us ___ the park.','to|in|on|with'],
[11,"Which is the correct sentence order?", "I'm so excited!|I'm excited so!|I so am excited!|So I excited am!",'主语 + am + so + excited。','Choose the correct sentence.','She is so excited!|She so is excited!|Is so she excited!|She excited is so!'],
[12,'What are the children going to do on Saturday?','Play in a concert and raise money.|Move back to Shenyang.|Throw snowballs at each other.|Buy new coats.','P5 的原句同时提到了 play in a concert 和 raise money。','Who will the money help in the postcard?','Homeless animals.|The school teachers.|The new neighbours.|The volleyball team.'],
[13,'I feel so happy that I can ___ them.','help|helps|helped|helping','情态动词 can 后用原形。','She feels happy that she can ___ her friend.','help|helps|helping|helped'],
[14,"I can't wait ___ the holiday so I can meet you!",'for|at|with|of','can’t wait for + 名词。','I can’t wait ___ the concert.','for|at|with|of']
];
const clozeText=`Lily is a lovely and hard-working girl. She (1) ______ to Shanghai with her family last year. Before that, she (2) ______ in Shenyang. She felt lonely at first, but now she (3) ______ many new friends here. They often study and do sport together after class. She likes painting very much. Because she thinks drawing can (4) ______ her feelings. She wants to be a famous (5) ______ when she grows up. She often helps homeless animals and people in need. Everyone likes her very much.`;
const readingText=`When Alice moved to a new city last September, she missed her old neighbours. Her new school was close to a park. On her first day, a girl named Lucy invited her to play volleyball after class. Alice joined the school team a week later. On Saturday, they went to a pet centre and helped homeless dogs. Now Alice has many new friends, but she still writes postcards to her old friends every month.`;
const reading = [
['《好卷》原题 · 第13页 七·1','My family ________ to Xiamen two years ago because of my father’s new job.','moved|moves|will move','two years ago 是一般过去时线索，move → moved。','My aunt ___ to Xiamen three months ago.','moved|moves|will move','',''],
['《好卷》选词变形 · 第14页 十·1','Choose the correct form for blank (1).','moved|move|moves|moving','last year 表示过去，move to + 地点，过去式 moved。','My family ___ to Shanghai last year.','moved|move|moves|moving',clozeText,'原卷为选词并变形，网页改为四选一。'],
['《好卷》选词变形 · 第14页 十·2','Choose the correct form for blank (2).','lived|live|lives|living','Before that 表示搬家之前，live → lived。','Before moving here, she ___ in Beijing.','lived|live|lives|living',clozeText,'原卷为选词并变形，网页改为四选一。'],
['《好卷》选词变形 · 第14页 十·3','Choose the correct form for blank (3).','makes|made|make|making','at first 与 now 对比；一般现在时 she 后用 makes。','He ___ new friends at school now.','makes|made|make|making',clozeText,'原卷为选词并变形，网页改为四选一。'],
['《好卷》选词变形 · 第14页 十·4','Choose the correct form for blank (4).','express|expresses|expressed|expressing','can 后面用动词原形；express feelings 表达情感。','Art can ___ us express our feelings.','help|helps|helped|helping',clozeText,'原卷为选词并变形，网页改为四选一。'],
['《好卷》选词变形 · 第14页 十·5','Choose the correct form for blank (5).','artist|art|artists|arts','a famous 后需要职业名词单数 artist。','She wants to be an ___ when she grows up.','artist|art|artists|arts',clozeText,'原卷为选词并变形，网页改为四选一。'],
['原创阅读变式 · U1主题','Why did Alice miss her old neighbours?','She moved to a new city.|She went skiing.|She lost her postcard.|She joined the team.','原文第一句说她搬到新城市后想念旧邻居。','When did Alice move to the new city?','Last September.|Last Saturday.|Last July.|Yesterday.',readingText,'原创巩固'],
['原创阅读变式 · U1主题','What did Lucy invite Alice to do?','Play volleyball.|Go ice skating.|Write postcards.|Visit a museum.','原文第三句：invited her to play volleyball after class。','When did Lucy invite Alice to play volleyball?','On Alice’s first day.|A month later.|On Sunday.|Last winter.',readingText,'原创巩固'],
['原创阅读变式 · U1主题','How did Alice help animals?','She helped homeless dogs.|She raised money at a concert.|She bought a cat.|She drew pictures of animals.','原文第五句：went to a pet centre and helped homeless dogs。','Where did the girls go on Saturday?','A pet centre.|A beach.|A library.|A museum.',readingText,'原创巩固'],
['原创阅读变式 · U1主题','How does Alice keep in touch with her old friends?','She writes postcards.|She visits them every day.|She calls them every hour.|She sends them snowballs.','原文末句说明每个月写明信片给老朋友。','How often does Alice write postcards?','Every month.|Every day.|Every week.|Every year.',readingText,'原创巩固'],
['原创阅读变式 · U1主题','What is the main idea of the passage?','Alice gets used to life in a new city.|Alice learns to ski.|Alice wants to leave her new school.|Alice visits her grandparents.','文章从刚搬家想念邻居，到交朋友并适应新生活。','How did Alice’s feelings change?','She missed old friends at first but made new friends later.|She never made any friends.|She forgot her old friends.|She disliked her new school forever.',readingText,'原创巩固']
];
reading.splice(5,0,reading.shift());
const questions=[];
const pad=n=>String(n).padStart(2,'0');
function pair(key,n,q,options,why,page,vq,voptions,extra={}){
  const id='u1-'+key+pad(n), opts=typeof options==='string'?options.split('|'):options, vopts=typeof voptions==='string'?voptions.split('|'):voptions;
  const make=(id,prompt,opts,variant)=>{const answer=opts[0],rotation=(n*3+key.charCodeAt(0)+(variant?1:0))%opts.length;const choices=opts.slice(rotation).concat(opts.slice(0,rotation)); return {id,key,prompt,choices,answer:choices.indexOf(answer),why,page,variant,origin:id.replace(/-v$/,''),...extra};};
  questions.push(make(id,q,opts,false),make(id+'-v',vq,vopts,true));
}
vocabulary.forEach(([en,zh,page,...d],i)=>pair('w',i+1,'Choose the meaning: '+en,[zh,...d.slice(0,3)],en+' = '+zh+'。回到课本中找这个词或词组。',page,'选出正确的英文：'+zh,[en,...d.slice(3)],{tag:i<13?'P78 课后词表':'课内补充'}));
phrases.forEach(([en,zh,page,q,a,why,vq,va],i)=>pair('p',i+1,q,a,why,page,vq,va,{tag:en+' · '+zh}));
grammar.forEach(([name,page,q,a,why,vq,va],i)=>pair('g',i+1,q,a,why,page,vq,va,{tag:name}));
sentenceQuestions.forEach(([index,q,a,why,vq,va],i)=>{const [original,translation,page,structure,analysis]=originals[index];pair('s',i+1,q,a,why,page,vq,va,{tag:'课文原句训练',original,translation,structure,analysis})});
reading.forEach(([page,q,a,why,vq,va,passage,note],i)=>pair('r',i+1,q,a,why,page,vq,va,{tag:note||'《好卷》前三单元综合 A 卷',passage}));
const byId=Object.fromEntries(questions.map(q=>[q.id,q]));
