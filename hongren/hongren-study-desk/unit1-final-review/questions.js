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
// 2026-12-24: contextual questions; every item tests a real lexical or grammatical contrast.
// Retain the original question and its variant if the student already attempted either,
// so the historical answer index, scoring and notes cannot change retroactively.
const legacyQuestions = questions.slice();
const revised = [];
function upgrade(key,rows) {
  rows.forEach(([prompt,opts,vprompt,vopts,why,variantWhy],i)=>{
    for (const isVariant of [false,true]){
      const id='u1-'+key+pad(i+1)+(isVariant?'-v':'');
      const base=legacyQuestions.find(x=>x.id===id);
      if(!base)throw Error('Missing source '+id);
      const options=(isVariant?vopts:opts).split('|'),answer=options[0];
      // Independent, stable shuffle, rather than a repeating answer-position pattern.
      let seed=[...id].reduce((a,c)=>Math.imul(a^c.charCodeAt(0),16777619)>>>0,2166136261);
      for(let j=options.length-1;j>0;j--){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let k=Math.floor((seed/4294967296)*(j+1));[options[j],options[k]]=[options[k],options[j]]}
      revised.push({...base,prompt:isVariant?vprompt:prompt,choices:options,answer:options.indexOf(answer),why:isVariant?(variantWhy||why):why});
    }
  });
}
upgrade('w',[
['We moved into our new flat yesterday. Mum wanted to introduce herself to the people who live next door, so we went downstairs to ___.','meet our neighbours|visit our relatives|join our classmates|invite our teachers','The family next door knocked on our door. Dad opened it and said hello. We were happy to meet our new ___.','neighbours|relatives|classmates|teammates','neighbour 指邻居（住在附近的人）；relative 是亲戚，classmate 是同学。'],
['I knew nobody at my new school. After I joined the school band, I began to ___.','make new friends|meet old friends|miss my old friends|stay in touch with old friends','Ben was new to the class. He talked to other pupils every day because he wanted to ___.','make friends with them|keep in touch with his old friends|look after them|wait for his old friends','make new friends 表示结交新朋友，不能只看到 friends 就选。'],
['The lake was frozen. We put on our skates and decided to ___.','go ice skating|go skiing|play ice hockey|go swimming','Which activity needs skates and a frozen lake, but does not need skis or a hockey stick?','go ice skating|go skiing|play ice hockey|go sledding','滑冰用 skates；滑雪用 skis；冰球用球杆。'],
['After making small balls out of snow, the children began to ___ at each other.','throw snowballs|make snowmen|push their sleds|roll snowballs along the ground','Which sentence describes a snowball fight?','They threw snowballs at each other.|They rolled snowballs into a snowman.|They threw snowballs into a basket.|They made snowballs for a snowman.','throw snowballs at each other 是朝彼此扔雪球；make a snowman 是堆雪人。'],
['Today is Thursday. I left Shenyang on Monday, three days ___.','ago|later|from now|after today','Jane arrived in Shenzhen two weeks ___. She is still living here now.','ago|later|after|from now','时间长度 + ago，以现在为参照表示以前。','two weeks ago 表示从现在往前两周；later/after 需要另外的时间参照。'],
['I wrote a short message on the back of a picture of Shenzhen and sent it by post without an envelope. It was a ___.','postcard|letter|poster|notice','Which would you send to a friend to show a picture of your holiday destination and write a short message?','a postcard|a poster|a school notice|a shopping list','postcard 是可邮寄的明信片，通常一面为图、另一面可写留言。'],
['The new school was full of children, but I did not know anyone yet. I felt ___.','lonely|sleepy|excited|proud','Although Lily was not alone in the classroom, she had nobody she could really talk to. She felt ___.','lonely|tired|nervous about a test|pleased with her marks','lonely 表示心理上孤独，alone 表示独自一人，二者并不相同。'],
['I still ___ my old classmates, so I look at our photos and write to them.','miss|meet|invite|join','Which sentence says that you wish your old friend were still here?','I miss my old friend.|I meet my old friend.|I invite my old friend.|I join my old friend.','miss 可表示想念；meet 是见面，invite 是邀请，join 是加入。'],
['At the end of a postcard, after signing her name, Rongrong added another short message. Which heading should she use?','PS|Dear|To|From','Which part of a postcard introduces an extra message after the writer’s name?','PS|the greeting|the date|the address','PS 是附言，通常在正文和署名之后。'],
['These dogs have no place to live, so volunteers are trying to find homes for them. They are ___.','homeless|lonely|careless|helpless','The concert will raise money for dogs and cats that do not have a home. Which phrase fits?','homeless animals|lonely animals|wild animals|sleepy animals','homeless 指没有住所，不等于孤独 lonely 或野生 wild。'],
['In Harbin, we used long boards on our feet to go down a snowy hill. We learned to ___.','ski|skate|climb|slide on ice','Which word completes the sentence? We took our skis and went up the snowy mountain to ___.','ski|skate|hike|swim','ski 滑雪，skate 滑冰；注意所用装备和运动场地。'],
['The band sold tickets to get money to help animals. The concert helped them ___.','raise money|spend money|save money on tickets|borrow money','The pupils sold handmade postcards so they could buy food for homeless dogs. They wanted to ___ for the dogs.','raise money|borrow money|spend less money|return money','raise money 是通过活动筹集资金；spend 花费、borrow 借入、save 储蓄。'],
['My classmates invited me to Happy Valley. I had always wanted to visit it and couldn’t wait to go. I said, “___”','I’m so excited!|I’m so lonely!|I’m so sleepy!|I’m so worried!','I finally heard that I could meet my best friend during the holiday. How did I probably feel?','excited|lonely|sleepy|disappointed','excited 表示兴奋、期待；结合好消息及 couldn’t wait 判断。'],
['Dad got a job in another city, so our whole family decided to ___ there.','move|visit|travel|return for a holiday','They sold their old flat and bought a new home in Shenzhen. Which word describes what they did?','moved|visited|stayed for a weekend|travelled for a holiday','move 表示迁居；visit/travel 不表示在那里定居。'],
['I wanted Lily to come to my birthday party, so I decided to ___ her.','invite|introduce|join|meet','Ningning asked me to go to Happy Valley with her. She ___ me to go there.','invited|told about|joined|visited','invite sb. to a place / to do sth. 邀请某人去某地或做某事。'],
['The school band performed music on a stage for an audience. They were playing in a ___.','concert|sports match|school meeting|class discussion','Tickets were sold for an evening of live music. What were the tickets for?','a concert|a volleyball match|a school trip|an ice-skating lesson','concert 是音乐会，强调音乐表演。'],
['Tom loves playing volleyball and wants to become a member of the school team. He plans to ___ it.','join|watch|visit|leave','After Ella became a member of the band, she could practise with them every week. Ella ___ the band.','joined|watched|invited|visited','join 表示成为某组织、团队的成员。'],
['Rongrong plays music with Ningning and Yuanyuan at school. They all belong to the school ___.','band|volleyball team|choir of singers|sports club','A group of students play different musical instruments together at school. They are in a ___.','band|team of athletes|reading group|dance group','band 乐队；结合 play musical instruments 判断，而不是仅靠 school。'],
['It is cold today. I have a coat, but I want to put a warm knitted top under it. I need a ___.','sweater|scarf|glove|hat','Which item covers the upper body and can be worn underneath a coat?','a sweater|a scarf|a pair of gloves|a cap','sweater 毛衣；scarf 围巾，glove 手套，hat 帽子。'],
['At school, we hit the ball over a net with our hands and must not let it touch the ground. We play ___.','volleyball|basketball|football|badminton','Which sport uses a net and a ball that players hit with their hands, rather than a racket?','volleyball|badminton|tennis|table tennis','volleyball 排球；用手把球击过网，区别于球拍类运动。'],
['School will finish for several weeks in January. I can visit my old friends during the ___.','holiday|lesson|concert|school meeting','When pupils have a planned break from school for several days, they are on ___.','holiday|a school day|a lesson|a school meeting','holiday 假期；联系是否正常上课判断。'],
['I got up at five this morning and could hardly keep my eyes open after lunch. I felt ___.','sleepy|lonely|excited|bored','Which adjective best describes someone who wants to take a nap?','sleepy|lonely|busy|worried','sleepy 困倦的；不是 bored（无聊）或 lonely（孤独）。'],
['“Why did you move to Shenzhen?” “My parents found new jobs.” Their jobs were the ___ for the move.','reason|result|service|plan','The school asked why he was absent. He gave a ___ for his absence.','reason|result|service|place','reason 是原因，result 是结果；reason for + 名词。'],
['The town has hospitals, schools and buses. These are useful public ___.','services|activities|spaces|reasons','The local library provides a free service. What does service mean here?','something provided to help people|a place with no room|a sports competition|a reason to move','service 表示服务；结合公共设施和便利判断。'],
['The flat is too small for a volleyball practice area. There is not enough ___.','space|service|reason|equipment','The new park has a large open area where children can run. There is plenty of ___ to play.','space|time before school|service|money','space 此处表示空间或场地，不可数。'],
['Mr Li lives in the flat next to ours. We often say hello to him. He is our ___.','neighbour|classmate|relative|teammate','Which person is your neighbour even if you are not related and do not go to the same school?','Someone who lives next door.|Someone in your class.|Someone in your family.|Someone on your sports team.','neighbour 指住在附近的人，不要求是亲戚或同学。']
]);
upgrade('p',[
['My parents got new jobs in Shenzhen, so we moved ___ Shenyang ___ Shenzhen.','from; to|to; from|in; to|from; in','Jane moved ___ her old town ___ a larger city last year.','from; to|to; from|at; to|from; at','move from A to B 表示从 A 搬到 B；先看出发地，再看目的地。'],
['Yesterday I ___ at six, ___ my coat and left home before seven.','got up; put on|got on; put on|got up; wore on|got off; put in','I usually ___ early, but yesterday I slept until nine.','get up|get on|get off|get out of school','get up 起床；get on/off 上下交通工具；put on 穿上。'],
['It snowed all night. In the morning we ___ a snowman and ___ snowballs at each other.','made; threw|threw; made|made; played|played; threw','Which pair of phrases is correct?','make a snowman; throw snowballs|build snowballs; throw a snowman|play a snowman; make at snowballs|throw a snowman; do snowballs','make a snowman 与 throw snowballs 是固定搭配，过去式 made / threw。'],
['My classmates and I often study ___ after school. We help ___ when a question is difficult.','together; each other|each other; together|alone; together|together; alone','We finished the project ___. None of us did it alone.','together|each other|on our own|one by one','together 修饰动作；each other 作宾语，表示彼此。'],
['The children smiled ___ each other and then threw snowballs ___ each other.','at; at|to; to|with; for|at; to','Tom threw a snowball ___ Ben to hit him, but Ben threw the keys ___ Tom so he could catch them.','at; to|to; at|at; at|to; to','throw sth. at sb. 朝某人扔；throw sth. to sb. 扔给某人接住；smile at sb. 朝某人微笑。'],
['I arrived on 1 December. Today is 24 December. I arrived here ___ three weeks ___.','about; ago|about; later|for; ago|since; later','They moved to Shenzhen two months ___, and they still live here.','ago|later|after|before next month','时间长度 + ago 表示距现在多久以前；later 是从某个时间向后。'],
['I joined the school band last Friday. ___, I had never played in a group.','Before that|After that|From then on|At the same time','I moved to Shenzhen last year. ___, Shenyang was my home.','Before that|Since then|After that|From then on','before that 指前面已经提到的事件发生之前。'],
['I had never been to Happy Valley. Last Saturday I went there ___ the first time.','for|at|in|on','Which sentence is correct?','I visited Shenzhen for the first time.|I visited Shenzhen at the first time.|I visited Shenzhen on the first time.|I visited Shenzhen in the first time.','for the first time 第一次；at first 则表示起初。'],
['I write postcards ___ my old classmates to stay in touch ___ them.','to; with|with; to|for; at|to; to','Although they moved to different cities, they still keep in touch ___ each other.','with|to|for|from','write to sb. 给某人写信；stay/keep in touch with sb. 与某人保持联系。'],
['I cannot find my postcard, so I’m looking ___ it. When I find it, I’ll look ___ the photo again.','for; at|at; for|after; at|for; after','My parents are away. I need to look ___ my little brother, not just look ___ him.','after; at|at; after|for; at|after; for','look for 寻找、look at 看、look after 照顾。'],
['She sat alone, but she did not feel ___ because she enjoyed reading by herself.','lonely|alone at home|sleepy from staying up late|excited about the concert','Which sentence correctly expresses “虽然他独自一人，他并不孤独”？','He is alone, but he doesn’t feel lonely.|He feels alone, so he must be lonely.|He is lonely, but he doesn’t stay alone.|He is alone, so he always feels lonely.','alone 是独自一人；lonely 是感到孤独。feel lonely 是常用搭配。'],
['It is much warmer in Shenzhen. I don’t need ___ a thick coat, but I need ___ an umbrella today.','to wear; to take|wear; taking|wearing; to take|to put; take','My sister needs ___ a sweater because it is cold, but she doesn’t need ___ two coats.','to wear; to wear|wears; wear|wear; wearing|wearing; wears','need (not) to + 动词原形；否定用 don’t/doesn’t need to。'],
['I wanted to become a member of the school band, so I decided to ___ the band, not just go to its concerts.','join|join in|take part in|attend','She hopes to become a member of the school volleyball team. She wants to ___ the team.','join|join in|take part in|watch','join + 组织/团队；join in / take part in + 活动。'],
['I joined the volleyball team last week. Today I will ___ the volleyball match with my teammates.','take part in|join the team of|join to|attend to','Which sentence is correct?','She joined the team and took part in a match.|She joined in the team and joined to a match.|She joined to the team and took part a match.|She took part in the team as a member and joined to the match.','加入团队用 join；参加比赛等活动用 take part in / join in。'],
['My new friends invited me ___ Happy Valley and invited my sister ___ with us.','to; to go|at; go|to; going|for; to go','Mum invited our neighbours ___ dinner with us next Sunday.','to have|have|having|to having','invite sb. to + 地点；invite sb. to do sth. 邀请某人做某事。'],
['The band will play ___ a concert on Saturday, and the pupils will listen ___ the music.','in; to|to; in|in; at|at; for','We played ___ a school concert and listened ___ another band afterwards.','in; to|to; at|on; in|in; for','课文搭配 play in a concert；listen to music / a band。'],
['We’re raising money ___ homeless animals, and we will use the money ___ buy food for them.','for; to|to; for|for; for|with; to','The children sold postcards to raise money ___ the animal centre.','for|to|with|from within','raise money for sb./sth. 为某人或某事筹款；use money to do sth. 用钱做某事。'],
['The money will go to a centre that finds homes ___ homeless animals.','for|from|at|with','Volunteers are looking ___ new homes ___ homeless cats.','for; for|at; for|for; from|after; with','find/look for homes for animals；第一个 for 属于 look for，第二个表示“为”。'],
['I can’t wait ___ the holiday, and I can’t wait ___ my old friends.','for; to meet|to; meeting|for; meet|to; for meeting','We can’t wait ___ Saturday because we can’t wait ___ in the concert.','for; to play|to; play|for; playing|at; to play','can’t wait for + 名词；can’t wait to + 动词原形。'],
['After lunch I felt sleepy, so I wanted to ___ a short nap ___ going back to class.','take; before|make; before|do; after|have; because','He took a nap before the concert. What did he do?','He slept for a short time.|He stayed up until late.|He took a long trip.|He played music for a while.','take/have a nap 小睡一会儿；before + 名词或动名词。'],
['They played volleyball ___ the beach and later swam ___ the sea.','on; in|in; on|at; on|to; at','We spent the morning ___ the beach, building a sandcastle, and then went ___ the water for a swim.','on; into|in; on|to; at|on; over','on the beach 在沙滩上；in the sea 在海里；go into the water 进入水中。'],
['We decided to ___ the mountain on foot instead of taking a cable car.','climb|climb down from|ski down|swim across','Which phrase means “步行登上山顶”？','climb to the top of the mountain|climb down the mountain|walk around the mountain|ski down the mountain','climb mountains 爬山；注意 to the top 与 down 的方向。'],
['Harbin offers winter sports ___ skiing and ice skating. Visitors can enjoy ___ in the snow.','such as; playing|as; to play|such as; to play|because of; play','We enjoy ___ winter sports when we visit Harbin.','doing|to do|do|did','such as 举例；enjoy + doing。'],
['The town has many public services, ___ schools and hospitals.','such as|because of|instead of|as soon as','I enjoy outdoor activities ___ climbing mountains and ice skating.','such as|because of|instead of|in order to','such as 表示列举同类事物；其余分别表示原因、替代、目的。'],
['There ___ lots of space to play, and there ___ lots of children in the park.','is; are|are; is|are; are|is; is','There ___ lots of water here, but there ___ few trees.','is; are|are; is|is; is|are; are','lots of 可修饰可数或不可数名词；there be 由后面名词单复数决定。'],
['We read about Shenzhen to learn ___ the city; we also learned ___ our new neighbours by asking them questions.','about; from|from; about|to; with|about; to','Which means “从同学身上学习，并了解他们的家乡”？','learn from classmates and learn about their hometowns|learn about classmates and learn from their hometowns|learn to classmates and learn about their hometowns|learn with classmates and learn to their hometowns','learn about 了解某事；learn from 向某人学习。']
]);
upgrade('g',[
['Last year my parents ___ new jobs in Shenzhen, so we ___ there.','found; moved|find; move|found; move|find; moved','My family ___ in Shenyang two years ago, but we ___ in Shenzhen now.','lived; live|live; lived|lived; lived|live; live','结合时间判断整句：last year / ago → 过去；now → 现在。'],
['Every winter we ___ ice skating in Shenyang. Last winter we ___ skiing there too.','go; went|went; go|go; go|went; went','On Sundays I usually ___ to the park, but last Sunday I ___ to the beach.','go; went|went; go|goes; went|go; go','一般现在时 I/we + go；一般过去时 go → went。'],
['We ___ a snowman first and then ___ snowballs at each other. It was great fun.','made; threw|made; throw|make; threw|maked; throwed','Yesterday the children ___ up early and ___ a snowman in the park.','got; made|get; make|got; make|getted; maked','不规则过去式：make → made；throw → threw；get → got。'],
['I ___ my neighbours for the first time yesterday. Before that, I ___ nobody in the building.','met; knew|meet; know|met; know|meeted; knew','When we first ___ our new classmates, we ___ a little shy.','met; felt|meet; feel|met; feel|meeted; feeled','meet → met；know → knew；feel → felt。'],
['Last week she ___ the band and ___ her first music lesson there.','joined; had|joins; had|joined; has|join; have','I ___ to Shenzhen last month and ___ our neighbours yesterday.','moved; met|move; meet|moved; meet|moved; meeted','规则动词 join → joined、move → moved；have → had、meet → met。'],
['The weather ___ very cold when we lived in Shenyang, but it ___ much warmer here now.','was; is|were; is|is; was|was; are','There ___ a small park near my old house, but there ___ a big park near my new house now.','was; is|were; are|is; was|was; are','单数主语过去用 was、现在用 is；根据时间变化判断。'],
['There ___ two new students in our class last week. Both of them ___ from Shenyang.','were; were|was; was|were; was|are; was','My new classmates ___ very friendly yesterday, but I ___ too shy to talk much.','were; was|was; were|were; were|are; am','复数主语过去用 were，单数 I/he/she/it 用 was；there be 根据后面名词判断。'],
['Which sentence is correct?','I didn’t go ice skating, but I made a snowman.|I didn’t went ice skating, but I made a snowman.|I didn’t go ice skating, but I make a snowman yesterday.|I not went ice skating, but I made a snowman.','Ben didn’t ___ his old friends last week, but he ___ them a postcard.','meet; sent|met; sent|meet; send|met; send','didn’t 后接原形；but 后另一个过去的肯定动作使用过去式。'],
['— ___ you ___ the volleyball team last week? — Yes, I ___.','Did; join; did|Did; joined; did|Do; join; do|Were; join; were','— ___ your sister ___ to Shenzhen last month? — No, she ___.','Did; move; didn’t|Did; moved; didn’t|Does; move; doesn’t|Was; move; wasn’t','Did + 主语 + 动词原形；简答 Yes, ... did / No, ... didn’t。'],
['My sister usually ___ a coat in winter in Shenyang, but she ___ a T-shirt yesterday in Shenzhen.','wears; wore|wear; wore|wore; wears|wears; wear','He usually ___ his old friends every week now, but last month he only ___ them once.','calls; called|call; called|called; calls|calls; call','一般现在时 he/she + 动词三单；一般过去时不随主语变化。'],
['Shenyang was much colder than Shenzhen yesterday. Which means the same thing?','Shenzhen was much warmer than Shenyang.|Shenzhen was as cold as Shenyang.|Shenzhen was much colder than Shenyang.|Shenyang was warmer than Shenzhen.','Which sentence is correct?','It is much warmer here than there.|It is very warmer here than there.|It is much warm here than there.|It is more warmer here than there.','much + 比较级；than 连接比较对象；比较对象互换时 colder 变 warmer。'],
['Rongrong looks ___ when she reads the postcard, and she smiles ___.','happy; happily|happily; happy|happy; happy|happily; happily','She felt ___ after meeting her new classmates, and she spoke to them ___.','excited; excitedly|excitedly; excited|excited; exciting|exciting; excitedly','look/feel 是系动词，后接形容词；smile/speak 是动作，副词修饰动作。'],
['The news made ___ very ___, because they could go home for the holiday.','them; happy|they; happy|them; happily|their; happiness','Which has the same structure as “The photo makes me happy.”?','The concert made her excited.|She felt very happy.|She played the piano.|He gave her a postcard.','make + 宾语（宾格）+ 形容词（宾补）；区别主系表、主谓宾、双宾语。'],
['It is warm here, so Tom ___ to wear a coat today.','doesn’t need|don’t need|doesn’t needs|didn’t needs','Which is correct?','She needs to wear a sweater.|She need to wear a sweater.|She needs wear a sweater.|She doesn’t needs to wear a sweater.','need to do；主语第三人称单数用 needs；doesn’t 后恢复 need。'],
['Next Saturday the children ___ play in a concert, but last Saturday they ___ volleyball.','are going to; played|are going to; play|were going to; play|are; played','Last Friday she ___ music with the band. Tomorrow she ___ in another concert.','played; is going to play|plays; is going to play|played; is going to played|was playing; going to play','过去时间用过去式；未来计划用 be going to + 动词原形。'],
['My friends helped me when I first moved here. Now I can ___ other new students, too.','help|helps|helped|to help','Which sentence is grammatically correct?','She can play volleyball, but she can’t ski.|She can plays volleyball, but she can’t skis.|She can to play volleyball, but she can’t ski.|She can playing volleyball, but she can’t skiing.','can 后直接接动词原形，不加 -s 或 to。'],
['I felt lonely ___ I knew nobody, ___ I joined the school band to make friends.','because; so|so; because|because; because|but; because','It was cold in Shenyang, ___ I wore a coat. I didn’t need one in Shenzhen ___ it was warmer.','so; because|because; so|but; so|so; but','because 引原因，so 引结果；先判断前后分句逻辑。'],
['I don’t need to wear a coat or a sweater. What does it mean?','I don’t need either of them.|I need both of them.|I need a coat but not a sweater.|I need a sweater but not a coat.','I can play volleyball and basketball, but I can’t ski ___ skate.','or|and then|so|because','否定句中 or 表示两项都否定；读懂否定范围。'],
['Before we moved to Shenzhen, we ___ in Shenyang. Now we ___ near a beach.','lived; live|live; lived|lived; lived|live; living','Lily ___ at her grandparents’ home last winter, but she ___ with her parents now.','lived; lives|lives; lived|lived; live|live; lives','before/last winter 表示过去；live → lived；she + lives。'],
['They ___ their old flat and ___ a new one last year.','sold; bought|sell; buy|selled; bought|sold; buyed','My parents ___ a new sofa after they ___ their old one.','bought; sold|buyed; sold|bought; selled|buy; sell','sell → sold；buy → bought，都是不规则过去式。'],
['___ I look at your photo, I feel happy; I miss you ___ we live far apart now.','When; because|Because; when|So; because|When; so','I felt lonely ___ I first moved here, but I felt better ___ I made new friends.','when; after|so; because|after; before|because of; so','when 表示当……时；because 表示原因；after 表示在……之后。'],
['I want ___ more about the city, and my new friend wants ___ me around it.','to learn; to show|learn; show|learning; showing|to learn; showing','She wanted ___ the school band, so she went to ask the music teacher.','to join|join|joined|joining','want/wanted to do；主语变化不影响 to 后动词原形。']
]);
upgrade('s',[
['课文原句：We moved here to Shenzhen yesterday. 句子的主干是哪一部分？','We moved.|We moved here to Shenzhen.|Shenzhen yesterday.|We yesterday.','“My family moved to a new flat last month.” 哪个成分是时间状语？','last month|to a new flat|My family|moved','主语 We，谓语 moved；here to Shenzhen 是地点，yesterday 是时间。','主干 My family moved；to a new flat 是地点，last month 是时间。'],
['课文原句：My parents have new jobs here. Which question does this sentence answer in the postcard?','Why did the family move to Shenzhen?|When did the family move to Shenzhen?|Who did she meet at school?|What was the weather like in Shenzhen?','“My parents have new jobs here.” 句中 new jobs 的成分是什么？','宾语|表语|宾语补足语|地点状语','父母在这里有新工作，说明搬到深圳的原因；new jobs 是 have 的宾语。'],
['课文原句：It was cold in Shenyang. 哪一句和它属于同一种基本句型？','I feel lonely.|I miss you.|We moved here yesterday.|It makes me happy.','“The weather was warm yesterday.” 哪个是表语？','warm|weather|was|yesterday','It + was + cold 主系表；I feel lonely 也是主系表。','weather 是主语，was 是系动词，warm 是表语，yesterday 是时间状语。'],
["课文原句：It's much warmer in Shenzhen! 根据原文，哪句话意思正确？",'Shenzhen is warmer than Shenyang.|Shenyang is warmer than Shenzhen.|Shenzhen is very warm, but the two cities are equally warm.|Shenzhen was colder than Shenyang.','If Shenzhen is much warmer than Shenyang, which is true?','Shenyang is much colder than Shenzhen.|Shenyang is much warmer than Shenzhen.|Shenzhen and Shenyang are equally cold.|Shenzhen is less warm than Shenyang.','much warmer 描述两地温度差异，不只是“很暖和”。'],
["课文原句：I don't need to wear a coat or a sweater. 为什么用 or，而不是 and？",'否定范围包含两种衣服：两种都不需要穿。|只不需要穿外套，毛衣仍然必须穿。|说明需要两件中任选一件。|连接两个表示原因的句子。','Which sentence has the same meaning? “She doesn’t need to buy a coat or a sweater.”','She doesn’t need either item.|She needs both items.|She only needs a sweater.|She only needs a coat.','否定句中 or 连接并列对象，表达两者都不需要。'],
['课文原句：I feel lonely. 下列哪项正确，且表达与原句相同的句型？','I feel happy.（主系表）|I miss you.（主系表）|I feel happy.（主谓宾）|I joined the band.（主系表）','“The children look excited.” 中 excited 的作用是？','表语，说明主语的状态。|宾语，表示动作的对象。|宾补，说明宾语的状态。|状语，表示动作的方式。','feel/look + 形容词，说明主语的状态，属于主系表结构。'],
['课文原句：It makes me so happy when I look at your photo. 哪项分析正确？','It 是主语，makes 是谓语，me 是宾语，so happy 是宾补。|It 是主语，makes 是系动词，me 是表语。|me 是主语，so happy 是宾语。|your photo 是主句的宾语，happy 是时间状语。','“The concert made the children excited.” 哪个词组是宾补？','excited|the children|made|The concert','主句 It makes me so happy 是主谓宾宾补结构；when 引时间状语从句。','The concert 主语；made 谓语；the children 宾语；excited 宾补。'],
['课文原句：I miss you so much! Which sentence shows the same meaning without changing the subject or object?','I miss you a lot!|You miss me a lot!|I see you very often!|I am very happy to meet you!','“I miss my old friends so much.” 哪个词组是宾语？','my old friends|so much|I miss|miss','so much 修饰 miss 的程度，相当于 a lot。','my old friends 是 miss 的对象，宾语；so much 是程度状语。'],
["课文原句：School has started and it's going OK. Which cannot be concluded from this sentence alone?",'She is the best student in the school.|School has already started.|Things at school are going all right.|She describes the situation at school.','Which is the most accurate meaning of “School has started and it’s going OK.”?','学校已经开学，情况还不错。|学校下周开学，一定会很好。|学校已经开学，她的成绩一定是第一。|学校还没开学，她很不开心。','原句只说明已开学和情况不错，没有说明成绩排名。'],
["课文原句：I joined the school band and the volleyball team last week, so I'm quite busy. 哪个改写保留原句因果关系？","I'm quite busy because I joined both the school band and the volleyball team.|I joined both groups because I was quite busy.|I joined the band instead of the volleyball team.|I was too busy to join either group.",'“She made new friends, so she felt happier.” Choose the sentence with the same meaning.','She felt happier because she made new friends.|She made new friends because she felt happier.|She felt happier, but she didn’t make any friends.|She didn’t feel happier after making new friends.','A, so B = B because A；注意原因与结果不能颠倒。'],
['课文原句：Ningning and Yuanyuan from the band invited me to Happy Valley this weekend. 完整主语是？','Ningning and Yuanyuan from the band|Ningning and Yuanyuan from the band invited me|the band|me','“Two girls from the school band invited me to Happy Valley.” from the school band 修饰谁？','Two girls|me|Happy Valley|invited','from the band 修饰两个人，完整主语包括这个修饰短语；invited 是谓语。'],
["课文原句：I'm so excited! 结合前一句，Rongrong 为什么这样说？",'Her new friends invited her to Happy Valley.|She just got off the train from Shenyang.|She had no friends at school.|She planned to leave the school band.','A friend says, “I’m so excited!” after receiving an invitation. Which response best fits?','I hope you have a great time!|I’m sorry you feel lonely.|You should take a nap right now.|Are you still waiting for your first invitation?','excited 与前面的欢乐谷邀请有关，理解句子间联系。','收到邀请很兴奋，合适回应是祝对方玩得开心。'],
['课文原句：On Saturday, Ningning, Yuanyuan and I are going to play in a concert and raise money for homeless animals. 哪项分析正确？','On Saturday 是时间，三个人是主语，两个动作由 and 连接。|On Saturday 是主语，三个人是宾语。|homeless animals 是 concert 的表语。|raise money 是过去发生的动作。','“They are going to play in a concert and raise money.” Which two actions are planned?','play in a concert; raise money|play; concert|are going; money|concert; animals','句首时间状语；be going to 表计划；and 并列 play in a concert 与 raise money。'],
['课文原句：I feel so happy that I can help them. 结合上文，them 指的是谁？','the homeless animals|the school band members|her parents|her old friends in Shenyang','“We raised money for homeless dogs. I’m happy that I can help them.” them 指什么？','the homeless dogs|the people who raised money|the money|the school band','代词 them 指向前文复数对象 homeless animals；结合上文而非孤立猜测。'],
["课文原句：I can't wait for the holiday so I can meet you! Which inference is supported?",'She hopes to see her old friend during the holiday.|She cannot attend school before the holiday.|She plans to move back to Shenyang permanently.|She no longer wants to meet her friend.','“I can’t wait for the holiday so I can visit Grandma.” Why is the writer looking forward to the holiday?','To visit Grandma.|Because Grandma has moved away forever.|To start school.|Because the writer does not want to meet Grandma.','can’t wait for 表迫不及待；so 后说明期待假期的目的。']
]);
upgrade('r',[
['Choose the best answer for blank (1). Pay attention to the action and the time.','moved|moves|visited|moving','Before moving, Mei’s family lived in Beijing. Last year they ___ to Shenzhen because her father got a job there.','moved|move|visited|moving','搬去一个城市用 move to；last year 用过去式。'],
['Choose the best answer for blank (2). Think about where Lily lived before the move.','lived|lives|moved to Shanghai|is living','Lily lives in Shenzhen now. Before that, she ___ in Shenyang for six years.','lived|lives|moved to Shenzhen|visits','Before that 指过去搬家前；live in 表示居住。'],
['Choose the best answer for blank (3). Read both sides of “but now”.','makes|made|misses|meet','At first I felt lonely, but now my sister ___ new friends at school and I often play with them too.','makes|made|misses|make','at first 与 now 对比；make friends 结交朋友；she/my sister 用 makes。'],
['Choose the best answer for blank (4). What does drawing help Lily do?','express|expresses|change into|hide from','Drawing can ___ my feelings when I cannot find the right words.','express|expresses|look for|listen to','express feelings 表达感情；can 后用原形。'],
['Choose the best answer for blank (5). Which word matches Lily’s hobby?','artist|art|athlete|artists','She loves painting and hopes to be a famous ___ who creates beautiful pictures.','artist|art|athlete|artists','a famous + 单数职业名词；painting 对应 artist。'],
['My family ________ to Xiamen two years ago because of my father’s new job.（好卷原题）','moved|moves|will move','My aunt got a new job in Xiamen three months ago; her whole family ___ there and they live there now.','moved|moves|will move|visit','two years ago 表示过去；move to 搬到某处。'],
['Why did Alice probably miss her old neighbours at first?','She had left the people she knew and was getting used to a new place.|She had already made many friends at her new school.|She wanted Lucy to leave the volleyball team.|She forgot to write postcards before she left.','Which detail shows that Alice had lived somewhere else before September?','She missed her old neighbours after moving.|Her school was close to a park.|She played volleyball after class.|She helped homeless dogs on Saturday.','首句说明她搬到新城市后想念旧邻居，推断她还在适应新环境。','首句的 moved to a new city 和 old neighbours 是依据。'],
['Which sequence matches the passage?','Move to a new city → meet Lucy → join the team → help dogs.|Meet Lucy → move to a new city → help dogs → join the team.|Move to a new city → join the team → meet Lucy → help dogs.|Help dogs → meet Lucy → move to a new city → join the team.','How long after meeting Lucy did Alice join the volleyball team?','About a week.|On the same day.|About a month.|A year later.','阅读时间线：搬家→第一天认识 Lucy→一周后加入球队→周六帮助狗。','第三、四句：first day 遇见 Lucy，a week later 加入队伍。'],
['Which statement about the Saturday activity is supported by the passage?','The girls helped dogs that had no homes at a pet centre.|The girls played in a concert to raise money for dogs.|Alice bought a dog and took it home.|Lucy joined the school team at the pet centre.','Which of the following is NOT stated in the passage?','How much money the girls collected.|Where the girls went on Saturday.|Which animals they helped.|When they went to the pet centre.','原文只说去 pet centre 并帮助 homeless dogs，没有提筹款或领养。'],
['What does the word “still” in the last sentence suggest?','Although she has new friends, she continues to contact her old friends.|She stopped contacting her old friends after meeting Lucy.|She only writes to Lucy now.|She has never moved to a different city.','What can we infer from the last sentence?','Alice values her old friendships even though she has made new friends.|Alice no longer likes her old friends.|Alice writes to her old friends because she has no new friends.|Alice plans to leave Shenzhen next month.','but ... still 表示虽然有了新朋友，仍保持与老朋友的联系。'],
['Which title best fits the WHOLE passage?','New City, New Friends, Old Friendships|How to Play Volleyball Well|A Saturday at the Pet Centre|Writing Postcards for the First Time','What is the main change described in the passage?','Alice went from missing familiar people to enjoying life with new friends while keeping in touch with old ones.|Alice stopped playing volleyball and started helping dogs full-time.|Alice lost all her old friends when she moved.|Alice moved back to her old city after joining the team.','主旨覆盖整篇：搬家、适应新校园、结交朋友、保持联系，而不是某项活动。']
]);
// V3 review: check all 100 base items and 100 variants for a unique best answer.
// Keep historical question text for already scored items; new attempts use audited text.
const v2ById=Object.fromEntries(revised.map(q=>[q.id,{...q,choices:[...q.choices]}]));
const auditChanges=new Set();
function refine(short,patch) {
  const id='u1-'+short,q=revised.find(x=>x.id===id);
  if(!q)throw Error('Unknown audit question: '+id);
  if(patch.replace){
    for(const [old,next] of Object.entries(patch.replace)){
      if(!q.choices.includes(old))throw Error('Option not found '+id+': '+old);
      q.choices=q.choices.map(c=>c===old?next:c);
    }
  }
  for(const [k,v] of Object.entries(patch))if(k!=='replace')q[k]=v;
  auditChanges.add(id);
}
// Vocabulary: context must make the intended meaning explicit.
refine('w01',{prompt:'We moved into a new flat yesterday. Mum wanted to say hello to the people who live next door and whom we had never met before. We went downstairs to ___.'});
refine('w01-v',{prompt:'The family who live in the flat next door came to introduce themselves. We had never met them before. Which word describes the people who live next door?',replace:{neighbours:'neighbours'},why:'neighbours 是住在附近的人；题中 the flat next door（隔壁的公寓）是决定性线索。'});
refine('w02',{prompt:'I knew nobody at my new school. After I joined the school band, I got to know several classmates well and we became close. I began to ___.',why:'make new friends 表示结交新朋友；became close 说明建立了新的友谊，而不是与旧朋友联系。'});
refine('w02-v',{prompt:'Ben was new to the class. He talked to the other pupils every day because he wanted them to become his friends. He wanted to ___.',why:'make friends with sb. 表示和某人交朋友；become his friends 直接说明目的。'});
refine('w03',{prompt:'The lake was frozen. We put on skates and glided across the ice for fun. We had no skis, hockey stick or puck. We decided to ___.',why:'go ice skating 是去滑冰。skates 与在冰上滑行是线索；没有冰球杆或冰球，所以不是 play ice hockey。'});
refine('w03-v',{prompt:'Some children are gliding around an ice rink on skates. They have no hockey sticks and are not using skis. What are they doing?',replace:{'go ice skating':'ice skating','go skiing':'skiing','play ice hockey':'playing ice hockey','go sledding':'sledding'},why:'ice skating 指滑冰；ice rink（溜冰场）和 skates 是线索。ice skating 也可以在室内进行，不一定需要结冰的湖。'});
refine('w05-v',{prompt:'It is exactly two weeks since Jane arrived in Shenzhen. She arrived two weeks ___.',why:'以现在为参照往前推两周，使用 two weeks ago；later 表从特定时间往后，from now 表从现在往后。'});
refine('w07',{prompt:'The new school was full of children, but I did not know anyone yet and wished I had a friend to talk to. I felt ___.'});
refine('w07-v',{why:'although 表示虽然。她身边有人，却没有可倾诉的人，所以感到 lonely，而不一定是 alone。'});
refine('w08',{prompt:'My old classmates live far away, and I cannot see them now. I wish they were here. I still ___ them, so I look at our photos and write to them.',why:'wish they were here 表明想念。miss sb. 是想念某人；meet sb. 表示见面、invite sb. 表示邀请。'});
refine('w08-v',{why:'I miss my old friend. 表示我想念老朋友；meet 表示见到，invite 表示邀请，join 表示加入。'});
refine('w14',{prompt:'Dad got a job in another city. Our whole family sold our old flat, bought a new home there and decided to live there permanently. We decided to ___ there.',why:'move 表示搬家、迁居；sold our old flat、bought a new home、live there permanently 都说明不是短期访问。'});
refine('w18',{prompt:'Rongrong, Ningning and Yuanyuan practise playing musical instruments together at school. They all belong to the school ___.',why:'play musical instruments 是演奏乐器；band 是乐队，choir 是合唱团，sports club 是体育社团。'});
refine('w18-v',{why:'play different musical instruments together 表示一起演奏乐器，因此是 band（乐队）。'});
refine('w19-v',{prompt:'Which knitted item has sleeves, covers the torso and can be worn under a coat?',why:'sweater 是有袖子的针织上衣，穿在身上；scarf 围脖子，gloves 戴手上，cap 戴头上。'});
refine('w21',{prompt:'School will be closed for several weeks in January. I can visit my old friends during the ___.',why:'school will be closed for several weeks 说明学校放假，during the holiday 表示假期期间。'});
refine('w24',{prompt:'Hospitals provide medical care, schools provide education and buses provide transport. These are examples of public ___.',why:'医疗、教育和公交是为公众提供的 services（服务）；spaces 指空间，activities 指活动。'});
refine('w25',{prompt:'We have a net and a ball, but the flat is too small for volleyball practice. There is not enough ___ to move around.',why:'too small、to move around 说明空间不足；设备已经具备，不能选 equipment。'});
refine('w26-v',{why:'neighbour 的定义是居住在附近的人，next door 是直接线索；同班、亲属或队友关系都不是 neighbour 的定义。'});
// Phrases and prepositions: clarify direction, intent, time or meaning; avoid falsely banning valid alternatives.
refine('p01-v',{prompt:'Jane used to live in a small town. She left it and now lives in a larger city. Last year she moved ___ her old town ___ the larger city.',why:'from 后接出发地 her old town；to 后接目的地 the larger city。不可根据两个地名直接猜方向。'});
refine('p02',{why:'got up 是起床；put on my coat 是穿上外套的动作。got on/off 表上车/下车，wear 表穿着状态，不与 on 连用。'});
refine('p02-v',{prompt:'I usually ___ early in the morning and brush my teeth straight away, but yesterday I stayed in bed until nine.',why:'起床后刷牙、昨天一直待在床上说明在考 get up（起床），不是 get on/off（上下车）。'});
refine('p03-v',{why:'make a snowman 是堆雪人；throw snowballs 是扔雪球。两个固定搭配均正确才可选。'});
refine('p04-v',{prompt:'We worked on one shared project as a group, not separately. We finished the project ___.',why:'as a group / not separately 说明一起完成，用 together；each other 是彼此，不能直接作 finished 的方式状语。'});
refine('p05',{prompt:'The children smiled ___ each other. Then they had a snowball fight and threw snowballs ___ each other, trying to hit one another.',why:'smile at sb. 朝某人微笑；throw sth. at sb. 朝某人扔、意在击中；throw sth. to sb. 扔给某人接住。第二空的 trying to hit one another 明确排除 to。'});
refine('p05-v',{why:'to hit him 表示想击中 Ben，用 throw ... at；so he could catch them 表示让 Tom 接住，用 throw ... to。两空意图不同。'});
refine('p06-v',{prompt:'Exactly two months have passed since they moved to Shenzhen. They moved here two months ___, and they still live here.',why:'从现在往前推 two months，故用 ago；later 必须从另一个已知时间向后推。'});
refine('p07-v',{why:'I moved to Shenzhen last year 是转折时间点；原先的家在 Shenyang，用 Before that（在那之前）。'});
refine('p08-v',{why:'for the first time 是固定搭配，意为第一次。at first 表示起初，不是 at the first time。'});
refine('p09',{why:'write a postcard to sb. 给某人写明信片；stay in touch with sb. 与某人保持联系。两个 to/with 分属不同搭配。'});
refine('p09-v',{why:'keep in touch with sb. = stay in touch with sb. 与某人保持联系，with 后接联系对象。'});
refine('p10-v',{why:'父母不在，需要照顾弟弟（look after），不是仅仅看着弟弟（look at）。look for 是寻找。'});
refine('p11',{prompt:'She was alone but enjoyed reading by herself. She did not feel the sadness of having no company. Which adjective names that specific feeling of sadness?',replace:{'alone at home':'alone','sleepy from staying up late':'sleepy','excited about the concert':'bored'},why:'lonely 指因缺少陪伴而感到孤独；alone 是客观上的独处状态，不一定 lonely。sleepy 是困倦，bored 是无聊。'});
refine('p11-v',{why:'alone 客观上一个人；lonely 主观上孤独。原中文是否定后者，不是前者。'});
refine('p12',{prompt:'It is much warmer in Shenzhen, but rain is expected today. I don’t need ___ a thick coat, but I need ___ an umbrella.',why:'实义动词 need 后接 to + 动词原形。天气暖不需要穿厚衣服；有雨则需要带伞。don’t need to wear 与 need to take 均符合语法。'});
refine('p12-v',{why:'need(s) to do sth. 表示需要做某事；doesn’t need to do sth. 表示不需要做某事。两空都要 to wear。'});
refine('p13',{why:'become a member of the band 明确考 join + 组织。join in / take part in 通常接活动，attend 表出席。'});
refine('p13-v',{why:'become a member 表成为成员，故 join the team。watch 是观看比赛而非成为队员。'});
refine('p14-v',{why:'join the team（加入团队）；take part in a match（参加比赛）。介词 in 必须保留。'});
refine('p15-v',{why:'invite sb. to do sth.（邀请某人做某事），这里 to have dinner = 一起吃饭；invite 后不能直接接 have/ having。'});
refine('p16',{prompt:'As a member of the school band, I will take part as a performer and play ___ a concert on Saturday. My parents will listen ___ the music.',replace:{'at; for':'on; for'},why:'课文使用 play in a concert 表示参加音乐会演奏；listen to music 是固定搭配。现实英语中 play at a concert 也可表示在音乐会上演奏，本题不把它当成错误用法。'});
refine('p16-v',{replace:{'on; in':'for; in'},why:'play in a school concert 表示参加学校音乐会演奏；listen to another band 表示聆听另一支乐队。play at a concert 在合适语境也可成立，但此题不设 at 为竞争答案。'});
refine('p17-v',{why:'raise money for + 受益者或筹款对象；the animal centre 是受帮助的机构。for 不表示筹款来源，此处 from 不合适。'});
refine('p18-v',{why:'look for = 寻找；homes for homeless cats = 为无家可归的猫找家。两个 for 用法不同。'});
refine('p19',{why:'can’t wait for + 名词（the holiday）；can’t wait to + 动词原形（meet）。前后结构不能互换。'});
refine('p19-v',{why:'Saturday 是名词，用 can’t wait for Saturday；play 是动词，用 can’t wait to play。'});
refine('p20',{why:'take a nap / have a nap 都是小睡；before going back to class 表示回教室前。have a nap 本身正确，但该选项的 because 后直接接 going 不符合本句逻辑和结构。'});
refine('p20-v',{why:'take a nap 表示短时间睡一觉，没有“睡很久”或“熬夜”的意思。'});
refine('p21',{prompt:'They played volleyball ___ the beach, with their feet on the sand, and later swam ___ the sea.',replace:{'at; on':'to; on'},why:'on the beach 强调在沙滩表面，in the sea 指在水里游泳。at the beach 表示在海滩这一地点，在其他语境也可以使用，本题不把 at the beach 设为干扰项。'});
refine('p21-v',{prompt:'We spent the morning ___ the beach, building a sandcastle on the sand, and then went ___ the water for a swim.',why:'建沙堡是在沙滩上，用 on；go into the water 强调进入水中的动作。at the beach 也可表示地点，但选项中不与 on 竞争。'});
refine('p22',{prompt:'Starting at the foot of the mountain, we decided to walk up to the top instead of taking a cable car. We decided to ___ the mountain.',why:'从山脚到山顶明确表示向上登山，climb the mountain；climb down 指下山，与方向相反。'});
refine('p22-v',{why:'climb to the top of the mountain 表登上山顶；down、around 分别表示向下、绕行。'});
refine('p23-v',{why:'enjoy doing sth. 表示喜欢做某事；enjoy 后接动名词 doing，不接 to do。'});
refine('p24',{prompt:'The town has many public services. Schools and hospitals are listed as examples. The town has services ___ schools and hospitals.',why:'schools and hospitals 是 services 的例子，故用 such as；instead of 表替代而非举例，because of 表原因。'});
refine('p24-v',{prompt:'Climbing mountains and ice skating are two examples of the outdoor activities I enjoy. I enjoy outdoor activities ___ climbing mountains and ice skating.',why:'两个活动是例子，故用 such as；instead of 则表示不做这些活动、改做其他活动。'});
refine('p25-v',{why:'water 是不可数名词，there is；trees 是复数名词，there are；lots of 可修饰不可数名词。'});
refine('p26',{prompt:'We wanted to know facts about Shenzhen, so we read books to learn ___ the city. Our experienced neighbours taught us how to travel around it; we learned ___ them.',why:'learn about 后接想了解的事物（the city）；learn from 后接教给我们知识的来源（them = neighbours）。'});
refine('p26-v',{why:'from classmates 表学习来源；about their hometowns 表学习的内容。learn from sb. 与 learn about sth. 不能互换。'});
// Grammar: explicit temporal/semantic cues, natural sentences and separate variant explanations.
refine('g01-v',{why:'two years ago 给出过去时间，live → lived；now 表现有居住状态，we + live。'});
refine('g02',{prompt:'We still live in Shenyang. These days, we usually ___ ice skating every winter. Last winter we ___ skiing there too.',why:'these days / usually 说明现在的习惯，we + go；last winter 是明确的过去，go → went。'});
refine('g02-v',{prompt:'These days I usually ___ to the park on Sundays, but last Sunday I ___ to the beach.',why:'these days / usually 用一般现在时 go；last Sunday 用过去式 went。'});
refine('g03-v',{why:'yesterday 说明两个动作都发生在过去；get → got，make → made，不规则过去式不能加 -ed。'});
refine('g04-v',{prompt:'Last week, when we first ___ our new classmates, we ___ a little shy.',why:'last week 表示过去；meet → met，feel → felt，不能用两者的现在时。'});
refine('g05-v',{why:'last month 与 yesterday 都是过去时间；move → moved（规则），meet → met（不规则）。'});
refine('g06-v',{prompt:'When I was younger, there ___ a small park near my old house, but there ___ a big park near my new house now.',why:'when I was younger 表过去；now 表现在；a small / big park 是单数，所以分别用 was、is。'});
refine('g07',{why:'there be 由后面的 two new students 决定复数，last week 用 were；both of them 是复数，描述当时的情况用 were（were from Shenyang）。'});
refine('g07-v',{why:'yesterday 是过去时间；my new classmates 是复数，用 were；I 用 was。'});
refine('g08-v',{why:'didn’t 已表示过去，后接原形 meet；but 后独立的过去肯定动作使用 sent（send → sent）。'});
refine('g09-v',{why:'last month 使用 Did + 主语 + move，过去时的否定简答是 No, she didn’t。'});
refine('g10',{prompt:'My sister usually ___ a coat when she visits Shenyang in winter, but she ___ a T-shirt yesterday in Shenzhen.',why:'usually 表示现在的习惯，she + wears；yesterday 发生在过去，wear → wore。'});
refine('g10-v',{why:'every week now 表目前的习惯，he + calls；last month 是过去，call → called。'});
refine('g11-v',{why:'much 可以修饰比较级 warmer；very 通常修饰原级 warm；不需要重复加 more。than 连接比较对象。'});
refine('g12-v',{prompt:'She was delighted to meet her new classmates. She felt ___ and spoke to them ___ about the coming holiday.',why:'felt 后用形容词 excited（感到兴奋的）；spoke 是动作，用副词 excitedly 修饰。exciting 通常描述令人兴奋的人或事。'});
refine('g13',{why:'make + 宾语（宾格 them）+ 形容词 happy 作宾补，说明他们的状态；they 是主格，happily 是副词。'});
refine('g13-v',{why:'The concert made her excited 是主谓宾宾补；She felt very happy 是主系表；She played the piano 是主谓宾；He gave her a postcard 是主谓双宾语。'});
refine('g14-v',{why:'she 为第三人称单数，肯定句用 needs；need to do 必须保留 to。doesn’t 后才还原 need。'});
refine('g15-v',{why:'last Friday 是过去，play → played；tomorrow 是计划中的将来，is going to play，to 后用动词原形。'});
refine('g16-v',{why:'can 和 can’t 后均直接接动词原形 play / ski，不加 to、不加 -s 或 -ing。'});
refine('g17',{prompt:'I knew nobody in my new city. This made me feel lonely, and my solution was to join the school band. I felt lonely ___ I knew nobody, ___ I joined the school band to make friends.',why:'无人认识是感到孤独的原因，because 引原因；加入乐队是因此采取的行动，so 引结果。'});
refine('g17-v',{why:'寒冷导致穿外套，用 so；深圳更暖解释为何不用外套，用 because。注意逻辑方向，不只看词的位置。'});
refine('g18',{why:'这里 or 连接两个并列的衣物，否定范围为两种都不需要。注意不能概括成所有否定句都绝对不能使用 and。'});
refine('g18-v',{prompt:'I can do neither of those winter sports: I can’t ski ___ skate.',replace:{'and then':'and so'},why:'neither 明确两种都不会；I can’t ski or skate = I can’t ski and I can’t skate。and 并非在所有否定句里都错误，但会改变否定范围。'});
refine('g19-v',{why:'last winter 用 lived；now 描述现在，Lily 是第三人称单数，用 lives。'});
refine('g20-v',{prompt:'Last month, my parents ___ a new sofa after they ___ their old one.',why:'last month 明确整件事发生在过去；buy → bought，sell → sold。加 -ed 的 buyed/selled 都不是正确过去式。'});
refine('g21',{prompt:'选出与中文含义一致的连接词：当我看你的照片时，我感到很开心；我想念你，因为我们现在住得很远。 ___ I look at your photo, I feel happy; I miss you ___ we live far apart now.',why:'when 表示“当……时”，修饰 feel happy；because 表示“因为”，引出想念的原因。题干中文明确两个从句功能。'});
refine('g21-v',{prompt:'On my first day I felt lonely. That changed only after I made new friends. I felt lonely ___ I first moved here, but I felt better ___ I made new friends.',why:'when 表示刚搬来时；after 表示交到新朋友之后，前文 only after 明确时间先后，不能选 before。'});
refine('g22-v',{why:'wanted to + 动词原形；wanted 是过去式，但 to 后仍用 join。'});
// Text comprehension: give required context, retain textbook wording verbatim.
refine('s01',{prompt:'课文原句：We moved here to Shenzhen yesterday. 如果只保留主语和谓语，句子主干是哪一部分？',why:'We 是主语，moved 是不及物动词作谓语，here to Shenzhen 和 yesterday 分别补充地点与时间；本题按小学五大句型的主谓主干分析。'});
refine('s02',{prompt:'课文原句：We moved here to Shenzhen yesterday. My parents have new jobs here. Which question does the second sentence answer in the postcard?',why:'第一句说搬到深圳，第二句说明父母在当地有新工作，回答为什么搬家（Why...?）。new jobs 是 have 的宾语。'});
refine('s02-v',{why:'My parents 是主语，have 是谓语，new jobs 是 have 的对象，即宾语；here 是地点状语。'});
refine('s04',{prompt:"课文原句：It was cold in Shenyang. It's much warmer in Shenzhen! 根据这两句，哪句话意思正确？",why:'前句讲沈阳寒冷，后句用 much warmer 比较深圳更暖和，因此 Shenzhen is warmer than Shenyang。'});
refine('s04-v',{why:'比较关系可以反过来表达：深圳比沈阳暖和得多 = 沈阳比深圳冷得多。不能交换地名而不交换 warmer/colder。'});
refine('s05',{prompt:"课文原句：I don't need to wear a coat or a sweater. 这里的 or 与 don't need 表达的意思是什么？",why:'在这个具体否定句中，a coat or a sweater 都在 don’t need 的否定范围内，说明两种都不需要。and 并非在所有否定句中都不能用，但本句用 or 最清楚。'});
refine('s05-v',{why:'either item 在否定句里表示两者中的任何一个都不需要；与 doesn’t need ... or ... 含义相同。'});
refine('s06',{prompt:'课文原句：I feel lonely. 下列哪一句与原句属于相同的基本句型，而且括号中的句型判断正确？'});
refine('s06-v',{why:'The children 是主语，look 是系动词，excited 描述主语的状态，作表语。没有动作宾语。'});
refine('s09',{prompt:"课文原句：School has started and it's going OK. Which statement about school is NOT supported by these words?",replace:{'She is the best student in the school.':'The writer is the best student in the school.','She describes the situation at school.':'The writer says how things at school are going.'},why:'has started 表示已经开学，going OK 表示情况还不错；原句没有说明成绩，更没有说是全校第一。'});
refine('s09-v',{why:'has started 是已经开始；going OK 意为事情进展尚可，既不表示还没开学，也不代表成绩第一。'});
refine('s10',{replace:{"I'm quite busy because I joined both the school band and the volleyball team.":"I'm quite busy because I joined both the school band and the volleyball team last week."},why:'原句 A（加入两个团体）so B（很忙）；改写为 B because A，保留 last week 和原因结果方向。'});
refine('s10-v',{why:'原句是交朋友（原因）→更快乐（结果），改用 because 时结果放前面，原因放后面，不能倒置。'});
refine('s11-v',{why:'from the school band 紧跟 Two girls，修饰两个女孩；不是修饰 me 或 Happy Valley。'});
refine('s12',{prompt:"课文原句：Ningning and Yuanyuan from the band invited me to Happy Valley this weekend. I'm so excited! 结合上下文，Rongrong 为什么这样说？",why:'前句明确说宁宁、圆圆邀请她周末去欢乐谷，后句 excited 表达对这个邀请的兴奋和期待。'});
refine('s13-v',{why:'be going to 后接两个并列动作 play in a concert（演奏）和 raise money（筹款），and 连接两个动词短语。'});
refine('s14',{prompt:'课文原句：On Saturday, Ningning, Yuanyuan and I are going to play in a concert and raise money for homeless animals. I feel so happy that I can help them. them 指的是谁？',why:'前句末尾 homeless animals 是筹款的帮助对象；后句 help them 指帮助这些无家可归的动物，而非同伴。'});
refine('s14-v',{why:'前句 for homeless dogs 指为流浪狗筹款；help them 中 them 指这些狗，是复数且符合语义。'});
refine('s15-v',{why:'so I can visit Grandma 表作者期待假期的目的：去看奶奶/外婆。can’t wait for 表迫不及待等待。'});
// Good-volume items: leave the source passage and original single-choice item unchanged;
// revise only original practice variants and provide answer-specific explanations.
refine('r01-v',{why:'last year 表过去；Mei’s family 原先住在 Beijing、后来搬到 Shenzhen。move to 表迁居，过去式 moved。'});
refine('r02',{why:'Before that 表搬家之前，过去居住在 Shenyang：live in + 地点，过去式 lived。'});
refine('r02-v',{why:'now 表现在住深圳；Before that 和 for six years 表过去一段居住时间，live → lived。'});
refine('r03-v',{prompt:'My sister felt lonely at first, but now she ___ new friends at school and often plays with them.',why:'but now 与 at first 对比；make new friends 表结交新人，she 是第三人称单数，make → makes。'});
refine('r04',{why:'Lily 喜欢绘画，因为绘画可以表达情感。express feelings 是固定搭配；can 后接原形 express。'});
refine('r04-v',{replace:{'listen to':'expressed'},why:'when I cannot find the right words 提示用绘画表达感情：express feelings。can 后只能用动词原形 express，不能用 expresses/expressed。'});
refine('r05-v',{why:'who creates beautiful pictures 明确说明职业是画家，a famous 后接单数职业名词 artist；art 是艺术，不是人。'});
refine('r06-v',{why:'three months ago 表过去；整家人因新工作搬迁并且现在仍居住那里，用 moved。'});
// The following passage is our original practice text, not a textbook/Good-volume quotation.
const auditedReadingText='When Alice moved to a new city last September, she missed her old neighbours. Her new school was close to a park. On her first day at school, a girl named Lucy invited her to play volleyball after class. Alice joined the school team a week later. The following Saturday, the two girls went to a pet centre and helped homeless dogs. Now Alice has many new friends, but she still writes postcards to her old friends every month.';
for(const q of revised.filter(q=>q.key==='r'&&Number(q.id.slice(4,6))>=7))refine(q.id.slice(3),{passage:auditedReadingText});
refine('r07-v',{why:'第一句 moved to a new city last September 和 missed her old neighbours 表明去年九月搬来之前住在别处。'});
refine('r08',{why:'时间线由 first day at school → a week later → the following Saturday 明确给出；先搬家，再认识 Lucy，接着加入球队，最后两人帮助狗。'});
refine('r08-v',{why:'第三句说开学第一天认识 Lucy；第四句 a week later 说明约一周后加入球队。'});
refine('r09',{why:'第五句 the following Saturday, the two girls ... helped homeless dogs 明确给出时间、地点及活动，没有提音乐会、筹款或领养。'});
refine('r09-v',{why:'第五句给出什么时候（the following Saturday）、地点（a pet centre）、帮助对象（homeless dogs）；没有交代筹到多少钱，甚至未说筹款。'});
refine('r10-v',{why:'but she still writes postcards to her old friends every month 表示虽然交了新朋友，却仍珍惜旧友情。不能推断她将搬走或不喜欢旧朋友。'});
refine('r11-v',{why:'首句初到新地方时想念邻居，后文加入球队、帮助动物，末句有新朋友仍给旧友写明信片。综合这些信息才能得到主旨。'});

// Final pass: remove leftover explanations that refer to the sibling question's context.
refine('w10',{why:'no place to live（没有住所）和 find homes（寻找住所）指 homeless。lonely 表孤独，careless 表粗心，helpless 表无助。'});
refine('w13-v',{why:'终于得知假期可以见到最好的朋友，这是期待已久的好消息，所以最符合的感受是 excited（兴奋的）。'});
refine('p01',{prompt:'We used to live in Shenyang. My parents got new jobs in Shenzhen, so we left our old home and moved ___ Shenyang ___ Shenzhen.',why:'used to live in Shenyang 表原居住地；new jobs in Shenzhen 表搬往目的地。move from A to B，from 接出发地、to 接目的地。'});
refine('p18',{why:'find homes for homeless animals = 为无家可归的动物寻找住所。for 接受益对象；这里不是 look for，因此题中只有一个 for。'});
refine('g01',{why:'last year 是整个过去事件的时间标志；find → found（不规则过去式），move → moved（以 e 结尾直接加 d）。'});
refine('g03',{why:'It was great fun 提示事情已经发生；make → made，throw → threw，两个过去式都是不规则变化。'});
refine('g04',{why:'yesterday 与 Before that 均指过去；meet → met，know → knew。'});
refine('g05',{why:'last week 明确过去时间；join → joined（规则），have → had（不规则）。'});
refine('g19',{why:'Before we moved 指搬到深圳之前，live → lived；now 表现在，主语 we 用原形 live。'});
refine('r03',{why:'at first 与 but now 对比；make new friends 是结交新朋友。当前主语 she，用第三人称单数 makes。'});
refine('s15',{prompt:"课文 Rongrong 写给 Feifei 的明信片：I can't wait for the holiday so I can meet you! Which inference is supported?",why:'Rongrong 写给老朋友 Feifei；can’t wait for 表迫不及待，so I can meet you 说明期待假期是为了见朋友。'});
// Preserve already-scored historical questions while keeping future attempts on the reviewed bank.
const scored=(()=>{try{return window.HongrenRewards?.get()?.unit1ReviewScores||{}}catch{return {}}})();
const legacyOrigins=(()=>{
  const storageKey='hongren.unit1-review.v2.legacy-origins';
  const snapshot=()=>[...new Set(Object.keys(scored).map(id=>id.replace(/-v$/,'')))];
  try{
    const raw=window.localStorage.getItem(storageKey);
    if(raw!==null){const saved=JSON.parse(raw);if(Array.isArray(saved))return new Set(saved);}
    const saved=snapshot();window.localStorage.setItem(storageKey,JSON.stringify(saved));return new Set(saved);
  }catch{return new Set(snapshot())}
})();
const historicalV3Ids=(()=>{
  const storageKey='hongren.unit1-review.v3.historical-ids';
  const snapshot=()=>Object.keys(scored);
  try {
    const raw=window.localStorage.getItem(storageKey);
    if(raw!==null){const saved=JSON.parse(raw);if(Array.isArray(saved))return new Set(saved);}
    const saved=snapshot();window.localStorage.setItem(storageKey,JSON.stringify(saved));return new Set(saved);
  }catch{return new Set(snapshot())}
})();
const upgradedById=Object.fromEntries(revised.map(q=>[q.id,q]));
for(let i=0;i<questions.length;i++){
 const old=questions[i],id=old.id;
 // The original or v2 answer index is only meaningful against the question actually answered.
 if(historicalV3Ids.has(id)&&Object.hasOwn(scored,id)){
   const historical=legacyOrigins.has(old.origin)?old:v2ById[id];
   questions[i]={...historical,historyNotice:auditChanges.has(id)||legacyOrigins.has(old.origin)?'本题为已作答的历史版本，原评分保留；本轮已审核新版题目。':''};
 }else questions[i]=upgradedById[id]||old;
}
stations[0].description='语境选词 · 易混词辨析';
stations[1].description='词组搭配 · 介词辨析';
stations[2].description='时态对比 · 综合语法';
stations[3].description='句子主干 · 课文理解';
stations[4].description='好卷实战 · 语篇推理';

// V4: difficulty comes from the Unit 1 target, not unknown words in the stem.
// Retain the answer position to preserve stable IDs. Each row is one original + one variant.
const v3Bank=Object.fromEntries(questions.map(q=>[q.id,{...q,choices:[...q.choices]}]));
const sixGradeBank={};
function level(key, rows){
 rows.forEach(([p,o,vp,vo,why,vwhy,support,variantSupport],i)=>{
  for(const v of [false,true]){
   const id='u1-'+key+pad(i+1)+(v?'-v':'');
   const source=upgradedById[id];
   const raw=(v?vo:o).split('|');
   if(!source||raw.length!==source.choices.length)throw Error('Level item shape '+id);
   const correct=raw.shift(),choices=Array.from({length:source.choices.length},(_,pos)=>pos===source.answer?correct:raw.shift());
   const {historyNotice,...base}=source;
   sixGradeBank[id]={...base,prompt:v?vp:p,choices,why:v?(vwhy||why):why,support:v?(variantSupport||''):(support||'')};
  }
 });
}
level('w',[
['We moved to a new home. Mum said hello to the people next door. We went to ___.','meet our neighbours|meet our teachers|visit our old friends|join a team','The people next door came to our flat. They are our new ___.','neighbours|teachers|classmates|friends from school','next door 指隔壁；住在隔壁或附近的人是 neighbour（邻居）。','next door 的人是 neighbours；不一定和你同班或是老师。'],
['I was new at school. I knew nobody. I wanted to ___.','make new friends|meet my old friends|miss my friends|go home','Ben is new in our class. He wants us to be his friends. He wants to ___.','make friends with us|look after us|write to his old friends|play alone','make new friends 结交新朋友；knew nobody 表示之前谁也不认识。','make friends with sb. 与某人交朋友；be his friends 明确说明目的。'],
['It is winter. The children are on the ice. They want to ___.','go ice skating|go skiing|go swimming|play volleyball','We put on our ice skates and played on the ice. Which activity did we do?','go ice skating|go skiing|go swimming|play football','ice skating 是滑冰；skiing 是滑雪，swimming 是游泳。','ice skates 是冰鞋；在冰上穿冰鞋活动是 go ice skating。','','ice skates：冰鞋'],
['We made small snowballs. Then we began to ___ at each other.','throw snowballs|make a snowman|go ice skating|play volleyball','We had fun in the snow. We threw small balls of snow at each other. What did we do?','We threw snowballs.|We made a snowman.|We went skiing.|We played volleyball.','throw snowballs at each other 表示互相扔雪球；snowman 是雪人。'],
['Today is Friday. I got here on Wednesday, two days ___.','ago|later|after today|from now','It is one month since I moved here. I moved here one month ___.','ago|later|from now|next month','从现在往前数，用时间长度 + ago；later 表示从某个时间往后。'],
['It has a picture. You write a message and an address on it. It is a ___.','postcard|book|schoolbag|sweater','I want to send a short message and a picture of Shenzhen to my old friend. I can send her a ___.','postcard|snowball|volleyball|sweater','postcard 是明信片，有图片、留言和地址。','明信片用来寄送图片和简短留言。','address：地址'],
['I have no friends at my new school. I feel ___.','lonely|excited|happy|sleepy','I am the only one at home. I wish I had a friend to talk to. I feel ___.','lonely|busy|excited|happy','lonely 表示觉得孤单。没有朋友、希望有人说话是线索。'],
['My old friends are in Shenyang. I want to see them again. I ___ them very much.','miss|meet|invite|join','I cannot see my grandma now. I often think of her. I ___ her.','miss|meet|join|invite','miss 在这里表示想念；meet 见到，invite 邀请，join 加入。'],
['明信片已经署名，后面还有一句忘了写的话。应该在这句话前加什么？','PS|Dear|To|Love','明信片署名之后用于补充说明的是哪一部分？','PS|Dear|the date|the address','PS 是附言，写在署名之后；Dear 是开头的称呼。'],
['These dogs have no home. We want to find homes for them. They are ___ animals.','homeless|lonely|sleepy|happy','The cats have no home. What word describes them?','homeless|lonely|tired|excited','homeless 表没有住所；lonely 表孤独，不一定没有家。'],
['We put on skis and went down a snowy hill. We learned to ___.','ski|skate|swim|climb','We use skis to go down the mountain in winter. We can ___.','ski|skate|play volleyball|swim','ski 是滑雪，skate 是滑冰；skis 是滑雪板。','','skis：滑雪板','skis：滑雪板'],
['We sold postcards to get money for homeless animals. We wanted to ___.','raise money|spend money|save money|buy postcards','Our band will play in a concert to get money for homeless dogs. We will ___.','raise money|spend money|save money|buy tickets','raise money 是筹钱；spend 是花钱，save 是省钱或存钱。'],
['My friends invited me to Happy Valley. I can’t wait to go! I’m so ___.','excited|lonely|sleepy|sad','My best friend will visit me tomorrow. I can’t wait! How do I feel?','excited|lonely|sleepy|sad','can’t wait 表示迫不及待，说明对好消息感到 excited（兴奋）。'],
['Dad has a new job in Shenzhen. We will live in a new home there. We will ___.','move there|visit a park|go ice skating|play in a concert','We left our old home and started living in a new home. We ___.','moved|went swimming|went shopping|played together','move 表示搬家，题中强调不再住原来的家。'],
['My birthday is on Saturday. I want Lily to come to my party. I will ___ her.','invite|miss|join|look for','Ningning asked me to go to Happy Valley with her. She ___ me to go there.','invited|missed|met|joined','invite sb. to + 地点或 to do sth.：邀请某人。'],
['The school band will play music on Saturday. Many people will come to listen. They will play in a ___.','concert|volleyball match|sports day|class','We went to listen to the school band play music last night. We went to a ___.','concert|football match|swimming lesson|PE lesson','concert 是音乐会；band 演奏、听音乐是线索。'],
['Tom wants to be a new member of the volleyball team. He will ___ the team.','join|watch|visit|leave','Ella loves music. She wants to be in the school band. She wants to ___ it.','join|watch|look for|leave','join + 团队或组织，表示加入、成为成员。','','member：成员'],
['Rongrong, Ningning and Yuanyuan play music together at school. They are in the school ___.','band|volleyball team|football team|swimming team','These pupils play music together. One plays the piano and one plays the guitar. They are in a ___.','band|sports team|reading group|football team','band 是乐队；几个人一起演奏音乐是判断线索。','piano 和 guitar 都是乐器，一起演奏属于乐队。','','guitar：吉他'],
['It is cold. I need something warm to wear under my coat. It has long sleeves. It is a ___.','sweater|scarf|hat|glove','Which can you wear under a coat to keep your upper body warm?','a sweater|a scarf|a hat|a pair of gloves','sweater 毛衣；scarf 围巾，hat 帽子，gloves 手套。','','sleeves：袖子','upper body：上半身'],
['We hit a ball over a net with our hands, not with a racket. We play ___.','volleyball|basketball|football|badminton','We play a sport with a big ball and a net. We hit the ball with our hands. What sport is it?','volleyball|badminton|tennis|football','volleyball 是排球，用手击球过网；badminton/tennis 使用球拍。','','net：球网；racket：球拍','net：球网'],
['We do not go to school for two weeks in winter. We can take a trip in the ___.','holiday|lesson|concert|class','School is closed for several days. We have time to visit our friends. We are on ___.','holiday|a school day|a lesson|a concert','holiday 假期；不用上学、有时间旅行或探望朋友是线索。'],
['I got up at five. Now I want to take a nap. I feel ___.','sleepy|lonely|excited|happy','Jim wants to sleep after lunch. He feels ___.','sleepy|hungry|lonely|excited','sleepy 是困倦的；take a nap 是小睡一会儿。'],
['“Why did you move?” “My mum has a new job.” Her new job is the ___ for the move.','reason|result|holiday|plan','“Why were you late?” “I got up late.” This is my ___ for being late.','reason|result|job|plan','reason for + 名词/动名词表示……的原因；result 是结果。'],
['The town has buses, schools and hospitals. People can use these public ___.','services|games|sports|holidays','A library helps people read and borrow books. It gives people a ___.','service|holiday|concert|game','service 服务；公交、学校、医院都给人们提供服务。','','public：公共的','borrow：借入'],
['My room is very small. There is not enough ___ to play in it.','space|water|food|music','The park is big. There is lots of ___ for children to run and play.','space|food|money|water','space 表示空间；small/big 和运动所需地方是判断线索。'],
['Mr Li lives next door. He is our ___.','neighbour|classmate|teammate|teacher','Who is a neighbour?','Someone who lives next door.|Someone in your class.|Someone on your team.|Someone who teaches you.','neighbour 邻居，指住在附近的人。']
]);
level('p',[
['We lived in Shenyang before. Now we live in Shenzhen. We moved ___ Shenyang ___ Shenzhen.','from; to|to; from|in; to|from; in','Ben lived in Beijing before. Now he lives in Shanghai. He moved ___ Beijing ___ Shanghai.','from; to|to; from|in; to|from; at','move from A to B，从A搬到B，先判断原住地与目的地。'],
['Yesterday I ___ at six, ___ my coat and went to school.','got up; put on|got on; put on|got up; wore on|got off; put in','I usually ___ at six, but yesterday I stayed in bed until nine.','get up|get on|get off|get to school','get up 起床，put on 穿上。get on/off 是上下交通工具。','stayed in bed 到九点还在床上，说明这里是 get up（起床）。'],
['It snowed yesterday. We ___ a snowman and ___ snowballs at each other.','made; threw|threw; made|made; played|played; threw','Which two phrases are right?','make a snowman; throw snowballs|throw a snowman; play snowballs|make snowman; throw at snowballs|play a snowman; make at snowballs','make a snowman、throw snowballs；昨天发生，用 made、threw。','固定搭配 make a snowman（堆雪人）、throw snowballs（扔雪球）。'],
['We often study ___. We help ___ with our homework.','together; each other|each other; together|alone; together|together; alone','We did our homework as a group. We worked ___.','together|each other|alone|one by one','together 一起（修饰动作）；each other 互相（作 help 的宾语）。','as a group 表示作为一个小组，所以是 together。','','as a group：作为一个小组'],
['The children smiled ___ each other. Then they threw snowballs ___ each other to hit their friends.','at; at|to; to|with; for|at; to','Tom threw a ball ___ Ben to hit him. Ben threw the ball ___ Tom to let him catch it.','at; to|to; at|at; at|to; to','smile at 朝……微笑；throw at 朝……扔、想击中；throw to 扔给……接住。'],
['We moved here on Monday. Two days ___, on Wednesday, we met our neighbours. Today is Friday. We moved here four days ___.','later; ago|ago; ago|ago; later|later; later','Today is Saturday. We moved here on Thursday, two days ___.','ago|later|from now|next week','从 Monday 往后两天用 later；从今天 Friday 往前四天用 ago。','今天周六，周四是两天前，所以 two days ago。'],
['We live in Shenzhen now. ___, we lived in Shenyang.','Before that|After that|From now on|Next time','I joined the band yesterday. ___, I was not in the band.','Before that|After that|From then on|Tomorrow','before that 表在那之前；after that 表在那之后。'],
['I went to my new school ___ the first time yesterday.','for|at|in|on','Choose the right phrase: I visited Happy Valley ___.','for the first time|at the first time|on the first time|in the first time','for the first time 是固定搭配，意为第一次。at first 表起初。'],
['I write postcards ___ my old friends to stay in touch ___ them.','to; with|with; to|for; at|to; to','We live in different cities. We keep in touch ___ each other.','with|to|for|from','write to sb. 给某人写信；stay/keep in touch with sb. 与某人保持联系。'],
['I lost my photo and looked ___ it. I found it! Now I’m looking ___ it.','for; at|at; for|after; at|for; after','Mum is not at home. I need to look ___ my little sister, not just look ___ her.','after; at|at; after|for; at|after; for','look for 寻找、look at 看、look after 照顾。'],
['I am alone at home, but I’m happy reading. I don’t feel ___（孤独的）.','lonely|alone|sleepy|bored','哪一句表示“他虽然一个人，但不觉得孤独”？','He is alone, but he doesn’t feel lonely.|He is lonely, but he is not alone.|He is alone and feels lonely.|He feels lonely every day.','alone 是一个人；lonely 是感到孤独。一个人并不一定孤独。'],
['It is warm, so I don’t need ___ a coat. It is raining, so I need ___ an umbrella.','to wear; to take|wear; taking|wearing; to take|to wear; take','My sister needs ___ a sweater, but she doesn’t need ___ two coats.','to wear; to wear|wears; wear|wear; wearing|wearing; wears','need (not) to + 动词原形；don’t/doesn’t need to 表示不需要。'],
['I want to be in the school band. I want to ___ the band.','join|join in|take part in|watch','She wants to be a member of the volleyball team. She wants to ___ the team.','join|join in|take part in|watch','join + 团队/组织；join in、take part in 通常接活动。'],
['I joined the volleyball team last week. I will ___ a match today.','take part in|join to|take part at|look after','选择语法正确的一句。','She joined the team and took part in a match.|She joined in the team and took part a match.|She joined to the team and took part in a match.|She joined the team and took part at a match.','join the team 加入团队；take part in a match 参加比赛。'],
['My friends invited me ___ Happy Valley and invited my sister ___ with us.','to; to go|at; go|to; going|for; to go','Mum invited our neighbours ___ dinner with us.','to have|have|having|to having','invite sb. to + 地点；invite sb. to do sth. 邀请某人做某事。'],
['We will play ___ a concert on Saturday. My parents will listen ___ the music.','in; to|to; in|in; at|on; for','We played ___ a school concert. Then we listened ___ another band.','in; to|to; at|for; in|in; for','课文搭配 play in a concert 参加音乐会表演；listen to music 听音乐。现实中 play at a concert 也可以，不作为错误项。'],
['We raise money ___ homeless animals. We use the money ___ buy food for them.','for; to|to; for|for; for|with; to','We played in a concert to raise money ___ homeless dogs.','for|to|with|at','raise money for + 帮助对象；use money to do sth. 用钱做某事。','for 后接筹款的受益对象，这里是 homeless dogs。'],
['We want to find new homes ___ homeless animals.','for|from|at|with','We are looking ___ homes ___ homeless cats.','for; for|at; for|for; from|after; with','find a home for an animal 为动物找一个家。','look for 寻找；homes for cats 为猫准备的家。'],
['I can’t wait ___ the holiday. I can’t wait ___ my friends.','for; to meet|to; meeting|for; meet|to; for meeting','We can’t wait ___ Saturday. We can’t wait ___ in the concert.','for; to play|to; play|for; playing|at; to play','can’t wait for + 名词；can’t wait to + 动词原形。'],
['I am sleepy after lunch. I want to ___ a nap ___ class.','take; before|make; before|do; after|take; because','I took a nap before class. What did I do?','I slept for a short time.|I played volleyball.|I did my homework.|I went to school.','take a nap 小睡一会儿（have a nap 也可）；before class 上课前。'],
['They played volleyball ___ the beach and swam ___ the sea.','on; in|in; on|to; on|to; at','We played ___ the beach. Then we went ___ the water to swim.','on; into|in; on|to; at|on; over','on the beach 在沙滩上；in the sea 在海里。at the beach 也能表示地点，但本题没有设置它。','go into the water 表示进入水中，是一个动作。'],
['We walked from the foot to the top of the mountain. We ___ the mountain.','climbed|climbed down|skied down|swam across','Which phrase means “走到山顶”？','climb to the top of the mountain|climb down the mountain|walk around the mountain|ski down the mountain','climb mountains 爬山。from the foot to the top 明确向上。','','foot of the mountain：山脚',''],
['Skiing and ice skating are two sports we like. We enjoy ___ winter sports, ___ skiing and ice skating.','doing; such as|to do; such as|do; because of|doing; instead of','We enjoy ___ ice skating in winter.','going|to go|go|went','enjoy + 动名词；such as 举例，后面列举冬季运动。','enjoy + doing，go ice skating 变为 going ice skating。'],
['I like winter sports. Skiing and ice skating are two examples. I like sports ___ skiing and ice skating.','such as|because of|instead of|so','Schools and hospitals are examples of public services. We need services ___ schools and hospitals.','such as|because of|instead of|before','such as 用来列举例子；because of 表原因，instead of 表替代。','','examples：例子','examples：例子'],
['There ___ lots of space in the park. There ___ lots of children there.','is; are|are; is|are; are|is; is','There ___ lots of water here, but there ___ few trees.','is; are|are; is|is; is|are; are','lots of 可修饰可数或不可数名词；there be 随后接名词的单复数变化。'],
['I read books to learn ___ Shenzhen. My teacher teaches me English, so I learn ___ her.','about; from|from; about|to; with|about; to','“向老师学习，并了解深圳”是哪一项？','learn from the teacher and learn about Shenzhen|learn about the teacher and learn from Shenzhen|learn to the teacher and learn about Shenzhen|learn from the teacher and learn to Shenzhen','learn about 了解某事；learn from 向某人学习。']
]);
level('g',[
['Last year Dad ___ a new job here, so we ___ to Shenzhen.','found; moved|find; move|found; move|find; moved','Two years ago we ___ in Shenyang. Now we ___ in Shenzhen.','lived; live|live; lived|lived; lived|live; live','last year / ago 表过去：find→found，move→moved；now 表现在。','two years ago 用 lived；now 用 live，we 后接原形。'],
['Now I usually ___ ice skating in winter. Last Sunday I ___ skiing.','go; went|went; go|go; go|went; went','Now I usually ___ to the park on Sundays. Last Sunday I ___ to the beach.','go; went|went; go|goes; went|go; go','usually 表习惯，I + go；last Sunday 表过去，go→went。'],
['Yesterday we ___ a snowman and ___ snowballs.','made; threw|made; throw|make; threw|maked; throwed','Yesterday I ___ up early and ___ a snowman.','got; made|get; make|got; make|getted; maked','yesterday 表过去；make→made，throw→threw。','get→got，make→made，都是不规则过去式。'],
['I ___ my new neighbours yesterday. Before that, I ___ nobody here.','met; knew|meet; know|met; know|meeted; knew','Last week we ___ some new friends. We ___ very happy.','met; felt|meet; feel|met; feel|meeted; feeled','过去式 meet→met，know→knew。','last week 表过去，meet→met，feel→felt。'],
['Last week she ___ the school band and ___ a music lesson.','joined; had|joins; had|joined; has|join; have','I ___ here last month and ___ my new neighbours yesterday.','moved; met|move; meet|moved; meet|moved; meeted','last week 用 joined、had（have 的过去式）。','last month、yesterday 均为过去，move→moved，meet→met。'],
['It ___ cold in Shenyang last winter. It ___ warm here now.','was; is|were; is|is; was|was; are','There ___ a small park near my old home last year. There ___ a big park near my home now.','was; is|were; are|is; was|was; are','单数 it / a park：过去用 was，现在用 is。'],
['Yesterday there ___ two new pupils in our class. They ___ very happy.','were; were|was; was|were; was|are; was','My friends ___ happy yesterday, but I ___ tired.','were; was|was; were|were; were|are; am','两名学生和 they 都是复数，过去用 were。','yesterday 表过去；my friends 是复数，用 were；I 用 was。'],
['Choose the right sentence about yesterday.','I didn’t go ice skating, but I made a snowman.|I didn’t went ice skating, but I made a snowman.|I didn’t go ice skating, but I make a snowman yesterday.|I not went ice skating, but I made a snowman.','Ben didn’t ___ his friends yesterday, but he ___ them a postcard.','meet; sent|met; sent|meet; send|met; send','didn’t + 动词原形；过去肯定句用动词过去式。','didn’t 后用 meet；另一个过去肯定动作 send→sent。'],
['— ___ you ___ the team last week? — Yes, I ___.','Did; join; did|Did; joined; did|Do; join; do|Were; join; were','— ___ Lily ___ to Shenzhen last month? — No, she ___.','Did; move; didn’t|Did; moved; didn’t|Does; move; doesn’t|Was; move; wasn’t','Did + 主语 + 动词原形；回答 Yes, ... did / No, ... didn’t。'],
['My sister usually ___ a coat in winter. Yesterday she ___ a sweater.','wears; wore|wear; wore|wore; wears|wears; wear','He usually ___ his friends on Fridays. Yesterday he ___ them again.','calls; called|call; called|called; calls|calls; call','一般现在时 she/he 后用动词三单；yesterday 用过去式。wear→wore。','usually + he calls；yesterday 用 called。'],
['Shenyang was much colder than Shenzhen. 哪句意思相同？','Shenzhen was much warmer than Shenyang.|Shenyang was much warmer than Shenzhen.|Shenzhen was as cold as Shenyang.|Shenzhen was much colder than Shenyang.','选择语法正确的一句。','It is much warmer here than there.|It is very warmer here than there.|It is much warm here than there.|It is more warmer here than there.','两地交换，colder 变 warmer；much + 比较级，than 连接比较对象。','much + 比较级 warmer；very 修饰原级 warm，不能用 more warmer。'],
['She looks ___ when she reads my postcard. She smiles ___.','happy; happily|happily; happy|happy; happy|happily; happily','She feels ___ when she meets her old friends. She talks to them ___.','excited; excitedly|excitedly; excited|excited; exciting|exciting; excitedly','look/feel 是系动词，接形容词；smile/talk 是动作，用副词修饰。','excited 描述人的感受，excitedly 修饰 talks。'],
['The good news made ___ very ___.','them; happy|they; happy|them; happily|their; happiness','哪一句和 “The photo makes me happy.” 的基本句型相同？','The news makes her happy.|She feels happy.|She plays volleyball.|He gives her a postcard.','make + 宾格代词 + 形容词（宾补），happy 描述 them 的状态。','主谓宾宾补结构：The news / makes / her / happy；其他句分别是主系表、主谓宾、双宾语。'],
['It is warm today. Tom ___ to wear a coat.','doesn’t need|don’t need|doesn’t needs|didn’t needs','选择语法正确的一句。','She needs to wear a sweater.|She need to wear a sweater.|She needs wear a sweater.|She doesn’t needs to wear a sweater.','need to do；doesn’t 后恢复 need，she/Tom 肯定句用 needs。'],
['Next Saturday we ___ play in a concert. Last Saturday we ___ volleyball.','are going to; played|are going to; play|were going to; play|are; played','Last Friday she ___ music. Tomorrow she ___ in a concert.','played; is going to play|plays; is going to play|played; is going to played|was playing; going to play','last Saturday/Friday 用过去式；next Saturday / tomorrow 用 be going to + 原形。'],
['I can ___ my new friends with their homework.','help|helps|helped|to help','选择语法正确的一句。','She can play volleyball, but she can’t ski.|She can plays volleyball, but she can’t skis.|She can to play volleyball, but she can’t ski.|She can playing volleyball, but she can’t skiing.','can / can’t 后接动词原形。'],
['我因为没有朋友而孤独，所以我加入了乐队：I felt lonely ___ I had no friends, ___ I joined the band.','because; so|so; because|because; because|but; because','沈阳很冷，所以我穿外套；深圳更暖和，所以在那里不需要：It was cold in Shenyang, ___ I wore a coat. I didn’t need one in Shenzhen ___ it was warmer.','so; because|because; so|but; so|so; but','because 引原因，so 引结果；先理解两个分句关系。'],
['I don’t need to wear a coat or a sweater. What does it mean?','I don’t need a coat and I don’t need a sweater.|I need a coat and a sweater.|I need a coat but not a sweater.|I need a sweater but not a coat.','我滑雪和滑冰都不会：I can’t ski ___ skate.','or|and so|so|because','本句 or 连接两个都被否定的对象；不是所有否定句都禁止 and。'],
['Last year we ___ in Shenyang. Now we ___ in Shenzhen.','lived; live|live; lived|lived; lived|live; living','Last winter Lily ___ with her grandma. Now she ___ with her parents.','lived; lives|lives; lived|lived; live|live; lives','last year/last winter 表过去；now 表现在；Lily 是三单，live→lives。'],
['Last year they ___ their old flat and ___ a new one.','sold; bought|sell; buy|selled; bought|sold; buyed','Last week Dad ___ a new bike after he ___ his old one.','bought; sold|buyed; sold|bought; selled|buy; sell','sell→sold；buy→bought；last year/last week 是过去时间。'],
['选择符合中文的连接词：“当我看你的照片时，我感到开心；我想你，因为我们住得很远。” ___ I look at your photo, I feel happy. I miss you ___ we live far away.','When; because|Because; when|So; because|When; so','“刚来时很孤独，交到朋友之后才好起来”：I felt lonely ___ I first came here, but I felt better ___ I made new friends.','when; after|so; because|after; before|because of; so','when 当……时；because 因为；after 在……之后。结合中文情境判断。'],
['I want ___ about Shenzhen, and my friend wants ___ me around the city.','to learn; to show|learn; show|learning; showing|to learn; showing','She wanted ___ the school band last week.','to join|join|joined|joining','want/wanted to + 动词原形；过去式 wanted 不改变 to 后原形。']
]);
level('s',[
['课文原句：We moved here to Shenzhen yesterday. 只留下主语和谓语，应该是？','We moved.|We moved here to Shenzhen.|Shenzhen yesterday.|We yesterday.','My family moved to a new home last month. 哪个词组表示时间？','last month|to a new home|My family|moved','We 主语，moved 谓语；here to Shenzhen 是地点，yesterday 是时间。','last month 是时间状语；to a new home 是地点。'],
['We moved here to Shenzhen yesterday. My parents have new jobs here. 课文中搬家的原因是什么？','My parents have new jobs here.|School has started.|It was cold in Shenyang.|I feel lonely.','My parents have new jobs here. new jobs 在句中是什么成分？','宾语|表语|宾语补足语|地点状语','第二句解释搬家原因：父母在深圳有新工作。','My parents 主语，have 谓语，new jobs 是宾语，here 是地点。'],
['It was cold in Shenyang. 下列哪个句子与它属于同一种基本句型？','I feel lonely.|I miss you.|We moved yesterday.|It makes me happy.','It is warm in Shenzhen. 其中 warm 是什么成分？','表语|宾语|宾语补足语|时间状语','It + was + cold 是主系表；I + feel + lonely 也是主系表。','warm 描述主语 It 的天气状态，作表语。'],
["It was cold in Shenyang. It's much warmer in Shenzhen! 根据原文，哪项正确？",'Shenzhen is warmer than Shenyang.|Shenyang is warmer than Shenzhen.|Shenyang is as warm as Shenzhen.|Shenzhen is colder than Shenyang.','Shenzhen is much warmer than Shenyang. 哪一句意思相同？','Shenyang is much colder than Shenzhen.|Shenyang is much warmer than Shenzhen.|Shenyang is as warm as Shenzhen.|Shenzhen is colder than Shenyang.','much warmer 表暖和得多，深圳比沈阳暖和；反过来就是沈阳比深圳冷。'],
["I don't need to wear a coat or a sweater. 这句话的意思是？",'两件都不需要穿。|只需要穿外套。|只需要穿毛衣。|两件都必须穿。','She doesn’t need to buy a coat or a sweater. 哪项正确？','She doesn’t need either of them.|She needs both of them.|She only needs a coat.|She only needs a sweater.','don’t need ... or ... 的否定范围包括两件衣服。'],
['I feel lonely. 下列哪个句型分析正确？','I feel happy.（主系表）|I miss you.（主系表）|I feel happy.（主谓宾）|I joined the band.（主系表）','The children look excited. excited 的作用是什么？','表语，说明主语的状态。|宾语，表示动作对象。|宾补，说明宾语状态。|状语，表示动作方式。','feel/look + 形容词是主系表，形容词说明主语状态。'],
['It makes me so happy when I look at your photo. 哪项主句分析正确？','It 主语 / makes 谓语 / me 宾语 / so happy 宾补|It 主语 / makes 系动词 / me 表语|me 主语 / so happy 宾语|your photo 主语 / happy 谓语','The news makes me happy. 哪个词是宾补？','happy|me|makes|news','It makes me so happy 的主干是主谓宾宾补，so happy 说明 me 的状态。','The news 主语，makes 谓语，me 宾语，happy 是宾补。'],
['I miss you so much! 哪句意思相同？','I miss you a lot!|You miss me a lot!|I see you every day!|I invite you to my home!','I miss my old friends so much. 其中宾语是什么？','my old friends|so much|I miss|miss','so much 修饰 miss 的程度，相当于 a lot。','my old friends 是 miss 的对象，作宾语。'],
["School has started and it's going OK. 根据原句，哪一项没有提到？",'Rongrong 的成绩是全校第一。|学校已经开学。|目前学校情况不错。|Rongrong 在说明学校的情况。','School has started and it’s going OK. 哪个中文意思正确？','学校已经开学，情况还不错。|下周才开学。|学校已经开学，她是第一名。|学校还没开学。','原句仅说明已经开学以及情况尚可，没有说明成绩。'],
["I joined the school band and the volleyball team last week, so I'm quite busy. 哪句因果关系相同？","I'm quite busy because I joined both the school band and the volleyball team last week.|I joined both groups because I was busy.|I joined only the school band.|I was too busy to join either group.",'She made new friends, so she felt happy. 哪句意思相同？','She felt happy because she made new friends.|She made new friends because she felt happy.|She felt happy, but she had no friends.|She made new friends, but she felt lonely.','A so B = B because A。加入两个团队是原因，忙是结果。','交到新朋友是原因，感到开心是结果，because 引原因。'],
['Ningning and Yuanyuan from the band invited me to Happy Valley this weekend. 完整主语是哪一部分？','Ningning and Yuanyuan from the band|Ningning and Yuanyuan invited me|the band|me','Two girls from the band invited me to Happy Valley. from the band 修饰谁？','Two girls|me|Happy Valley|invited','from the band 修饰两个女孩，整体是主语；invited 是谓语。'],
["Ningning and Yuanyuan from the band invited me to Happy Valley this weekend. I'm so excited! 她为什么兴奋？",'朋友邀请她去欢乐谷。|她还没认识新朋友。|她准备离开学校。|她准备搬回沈阳。','My friend says, “I’m so excited! I’m going to Happy Valley.” 我怎样回复最合适？','Have a good time!|I’m sorry you are lonely.|Take a nap now.|I miss my old school.','前句的欢乐谷邀请是兴奋的原因；对方要去游玩，可祝玩得开心。'],
['On Saturday, Ningning, Yuanyuan and I are going to play in a concert and raise money for homeless animals. 句中哪项分析正确？','On Saturday 是时间；三个人是主语；and 连接两个动作。|On Saturday 是主语；三个人是宾语。|homeless animals 是表语。|两个动作都发生在过去。','They are going to play in a concert and raise money. 计划做哪两件事？','play in a concert; raise money|play volleyball; raise money|play in a concert; buy a coat|join the school band; play volleyball','be going to 表计划；and 连接 play in a concert 和 raise money。'],
['On Saturday, Ningning, Yuanyuan and I are going to play in a concert and raise money for homeless animals. I feel so happy that I can help them. them 指谁？','homeless animals|school band members|my parents|my old friends','We raised money for homeless dogs. I am happy that I can help them. them 指谁？','homeless dogs|my friends|money|the school band','them 指前面筹款帮助的对象，homeless animals / dogs。'],
["I can't wait for the holiday so I can meet you! 为什么 Rongrong 盼望假期？",'她想见 Feifei。|她不想再见 Feifei。|她要搬回沈阳。|她想要加入排球队。','I can’t wait for the holiday so I can visit Grandma. Why does the writer want the holiday?','To visit Grandma.|To start school.|To join the band.|To go skiing.','can’t wait for 表迫不及待；so 后说明目的——见朋友或探望奶奶。']
]);
level('r',[
['根据短文，选出第(1)空最合适的一项。','moved|moves|visited|moving','Last year my family ___ to Shenzhen. We live here now.','moved|move|visited|moving','last year 表过去；move to 搬到某地，过去式 moved。'],
['根据短文，选出第(2)空最合适的一项。','lived|lives|live|living','Now Lily lives in Shenzhen. Before that, she ___ in Shenyang.','lived|lives|live|visits','Before that 表在那之前；live in 居住在某处，过去式 lived。'],
['根据短文，选出第(3)空最合适的一项。','makes|made|misses|make','My sister felt lonely at first. Now she ___ new friends at school.','makes|made|misses|make','now 表现在；make friends 交朋友，she 后接三单 makes。'],
['根据短文，选出第(4)空最合适的一项。','express|expresses|expressed|expressing','Drawing can ___ my feelings.','express|expresses|expressed|expressing','can 后接原形；express feelings 表达感受。','can 后接动词原形 express。','','feelings：感受'],
['根据短文，选出第(5)空最合适的一项。','artist|art|singer|artists','She likes painting. She wants to be an ___ and draw many pictures.','artist|art|singer|artists','a famous 后接单数职业名词；painting 是绘画，与 artist（画家）相符。','an 后接单数名词 artist；她喜欢画画，与画家职业相符。'],
['My family ________ to Xiamen two years ago because of my father’s new job.（好卷原题）','moved|moves|will move','My aunt got a new job in Xiamen last month. Her family ___ there and now live there.','moved|moves|will move|visit','two years ago / last month 都表示过去，用 moved。'],
['Why did Alice feel lonely at first?','She missed her old friends and knew nobody at the new school.|She did not like sports.|She could not write postcards.|She did not want to go to school.','Which sentence tells us that Alice lived in another city before?','She moved to a new city last September.|She played volleyball.|She went to the park.|She helped dogs.','第一二句说搬到新城市、不认识新学校的人、想念旧朋友。','第一句的 moved to a new city 明确表示搬到另一个城市。'],
['根据短文选出正确的事件顺序。','搬家 → 认识 Lucy → 加入球队 → 帮助动物|认识 Lucy → 搬家 → 帮助动物 → 加入球队|搬家 → 加入球队 → 认识 Lucy → 帮助动物|帮助动物 → 认识 Lucy → 搬家 → 加入球队','When did Alice join the volleyball team?','A week after she met Lucy.|On the first day she met Lucy.|A month later.|Last year before moving.','按 first day、a week later、the next Saturday 找出事件的先后顺序。','Lucy 在第一天邀请她，一周后（a week later）她加入排球队。'],
['What did Alice and Lucy do on Saturday?','They helped homeless dogs.|They played in a concert.|They bought a dog.|They went ice skating.','Which is NOT in the story?（文章没有提到哪项？）','How much money the girls raised.|When they helped dogs.|Which animals they helped.|Who helped the dogs.','短文说两人帮助无家可归的狗，没有说买狗、筹款或音乐会。','原文提到谁、何时、帮助什么动物，没有提到筹款金额。'],
['Alice has many new friends, but she still writes postcards to her old friends. What does “still” mean here?','仍然|从来不|很少|已经不再','What do we know from the last sentence?','Alice has new friends and keeps in touch with old friends.|Alice has no new friends.|Alice does not miss her old friends.|Alice wants to leave the new school.','but ... still 表虽然有了新朋友，仍旧给老朋友写明信片。'],
['Which is the best title?','A new city and new friends|How to play volleyball|A concert for dogs|A winter holiday','What does the story mainly tell us?','Alice made new friends after moving and still wrote to her old friends.|Alice stopped playing volleyball.|Alice moved back to her old city.|Alice had no friends in the new city.','文章讲搬家后逐渐交到新朋友，同时仍联系旧友；其他选项只包含小细节或与原文不符。']
]);
const shortReading='Alice moved to a new city last September. At first, she felt lonely. She knew nobody at her new school and missed her old friends. On her first day at school, Lucy invited her to play volleyball. A week later, Alice joined the school team. The next Saturday, Alice and Lucy went to help homeless dogs. Now Alice has many new friends, but she still writes postcards to her old friends every month.';
for(const q of Object.values(sixGradeBank)){
 if(q.key==='r'&&Number(q.id.slice(4,6))>=7)q.passage=shortReading;
 if(q.key==='r'&&!q.variant&&Number(q.id.slice(4,6))<=5){
  // Keep the supplied Good-volume passage verbatim; clarify surrounding non-target vocabulary only.
  q.support='hard-working：勤奋的；after class：课后；painting：绘画；feelings：感受；famous：著名的；grow up：长大；people in need：需要帮助的人。';
 }
 if(q.key==='r'&&q.variant&&Number(q.id.slice(4,6))<7)q.passage='';
}
// A v4 record keeps its own text and options after a refresh. Earlier records are never re-scored.
const historicalV4Ids=(()=>{
 const storageKey='hongren.unit1-review.v4.historical-ids';
 const snapshot=()=>Object.keys(scored);
 try{const raw=window.localStorage.getItem(storageKey);if(raw!==null){const saved=JSON.parse(raw);if(Array.isArray(saved))return new Set(saved);}
 const saved=snapshot();window.localStorage.setItem(storageKey,JSON.stringify(saved));return new Set(saved);
 }catch{return new Set(snapshot())}
})();
for(let i=0;i<questions.length;i++){
 const current=questions[i],id=current.id;
 if(historicalV4Ids.has(id)&&Object.hasOwn(scored,id)){
   questions[i]={...v3Bank[id],historyNotice:'历史已作答题保留原记录及积分；未作答题和新变式已按六年级词汇难度调整。'};
 }else questions[i]=sixGradeBank[id]||current;
}

// V5 final teaching pass: prioritize classroom targets, retain simple language,
// preserve score history, and make every selected contrast match an actual context.
const v4Bank=Object.fromEntries(questions.map(q=>[q.id,{...q,choices:[...q.choices]}]));
const finalBank=Object.fromEntries(Object.entries(sixGradeBank).map(([id,q])=>[id,{...q,choices:[...q.choices]}]));
const finalChanges=new Set();
function polish(short,patch){
 const id='u1-'+short,q=finalBank[id];if(!q)throw Error('Unknown polish item '+id);
 if(patch.options){
  let raw=patch.options.split('|');if(raw.length!==q.choices.length)throw Error('Polish option count '+id);
  const right=raw.shift();q.choices=q.choices.map((_,i)=>i===q.answer?right:raw.shift());
 }
 for(const [k,v] of Object.entries(patch))if(k!=='options')q[k]=v;
 finalChanges.add(id);
}
// Vocabulary: short clues, plausible alternatives without unrelated advanced vocabulary.
polish('w01',{prompt:'We moved to a new flat. The people next door came to say hello. We went to ___.' ,options:'meet our neighbours|meet our classmates|visit our old friends|join the school band',why:'next door 是隔壁，住在附近的人是 neighbours，所以是 meet our neighbours。'});
polish('w02',{prompt:'I know nobody at my new school. I want to know more pupils and be their friends. I want to ___.',options:'make new friends|meet my old friends|stay in touch with my old friends|go home',why:'nobody 表示在新学校谁也不认识；classmates 是新同学，目标是结交新朋友。'});
polish('w03',{prompt:'It is winter. The children are on the ice. They want to ___.',options:'go ice skating|go skiing|go swimming|play volleyball',why:'on the ice 表示在冰面上；go ice skating 滑冰，go skiing 滑雪，go swimming 游泳。'});
polish('w03-v',{prompt:'My friends put on their ice skates. We played on the ice. What did we do?',options:'We went ice skating.|We went skiing.|We went swimming.|We played volleyball.',why:'ice skates 是冰鞋，on the ice 是在冰面上；过去式是 went ice skating。',support:'ice skates：冰鞋'});
polish('w04-v',{prompt:'We made a lot of snowballs. Then we threw them at each other. Which sentence is right?',options:'We threw snowballs.|We made a snowman.|We went skiing.|We played volleyball.',why:'them 指 snowballs；throw snowballs at each other 表互相扔雪球。'});
polish('w05-v',{prompt:'Today is June 1st. I moved here on May 1st. I moved here one month ___.',options:'ago|later|from now|next month',why:'以现在 June 1st 为参照，May 1st 是一个月前，one month ago。'});
polish('w06-v',{prompt:'I am in Shenzhen. I want to send my friend a card with a picture and a short message. I can send a ___.',options:'postcard|birthday gift|schoolbag|book',why:'card with a picture and a short message 指寄给朋友的明信片 postcard。'});
polish('w09-v',{prompt:'阅读这个明信片格式：Dear Feifei, … Love, Rongrong. Rongrong 署名后又补写了一句话。应使用什么标记？',options:'PS|Dear|To|Love',why:'PS 放在署名之后，表示附言；Dear 是称呼，Love 是结尾问候。'});
polish('w10-v',{prompt:'Some cats have no home. We will raise money to help them. What kind of cats are they?',options:'homeless cats|sleepy cats|happy cats|lonely cats',why:'no home 是关键，homeless 表示没有住所；lonely 表示感到孤单。'});
polish('w12',{prompt:'We sold postcards to get money from other people for homeless dogs. We wanted to ___.',options:'raise money|spend money|save money|buy postcards',why:'通过卖明信片从别人那里筹钱，即 raise money；spend 是花钱，save 是存钱或省钱。'});
polish('w12-v',{prompt:'People will buy tickets for our concert. The money will help homeless dogs. We want to ___.',options:'raise money|spend money on tickets|save money on tickets|buy tickets',why:'通过售票筹集资金帮助动物是 raise money，不是自己买票或省票钱。',support:'tickets：票'});
polish('w14',{prompt:'Dad has a new job in Shenzhen. We will leave our old home and live there. We will ___.',options:'move there|go there for a day|go there for a holiday|go back to our old home',why:'leave our old home and live there 表示迁居，不是短期游玩。'});
polish('w16-v',{prompt:'We went to school on Saturday to listen to the band. It played many songs for us. We went to a ___.',options:'concert|football match|swimming lesson|PE lesson',why:'听乐队演奏歌曲，参加的是 concert（音乐会）。'});
polish('w19-v',{prompt:'It is cold. I need warm clothes with long sleeves to wear under my coat. I need a ___.',options:'sweater|scarf|hat|glove',why:'long sleeves 是长袖，穿在外套里面的是 sweater（毛衣），其他是围巾、帽子、手套。',support:'sleeves：袖子'});
polish('w21-v',{prompt:'School is closed for seven days at the Spring Festival. We have no lessons. We are on ___.',options:'holiday|a school trip|a school day|a music lesson',why:'连续多天没有课程说明是 holiday（假期），并未说参加学校旅行。'});
polish('w22-v',{prompt:'Jim got up very early. Now he can’t keep his eyes open. He feels ___.',options:'sleepy|hungry|lonely|excited',why:'起得早、眼睛都快睁不开，说明 sleepy（困倦）；hungry 是饿。'});
polish('w24-v',{prompt:'School buses help children get to school. Which word best describes what the buses provide?',options:'service|holiday|game|concert',why:'校车为儿童提供出行服务，service 意为服务。',support:'provide：提供'});
polish('w25-v',{prompt:'The playground is big. Lots of children can run there at the same time. There is lots of ___.',options:'space|food|money|water',why:'big、run、at the same time 都说明有充足的 space（空间）。'});
// Phrase pairs: the distractors reflect common real errors, not random unrelated words.
polish('p02-v',{prompt:'I usually ___ at six and have breakfast at seven. Yesterday I stayed in bed until nine.',options:'get up|get on|get off|get to school',why:'stayed in bed 表示还在床上，考 get up 起床；get on/off 是上/下交通工具。'});
polish('p03-v',{prompt:'We played in the snow yesterday. We ___ a snowman and ___ snowballs.',options:'made; threw|make; throw|threw; made|made; throw',why:'yesterday 用过去式；堆雪人 make→made，扔雪球 throw→threw。'});
polish('p04',{prompt:'I study ___ with my classmates after school. We help ___ with homework.',options:'together; each other|each other; together|alone; together|together; alone',why:'together 作方式状语，表示一起；each other 是 help 的宾语，表示互相。'});
polish('p05',{prompt:'The children smiled ___ each other. Then they threw snowballs ___ each other to hit their friends.',options:'at; at|to; to|with; for|at; to',why:'smile at 朝……微笑；throw at 朝某人扔（想击中），throw to 扔给（想让对方接住）。题中 to hit their friends 明确是 at。'});
polish('p06',{prompt:'We moved here on Monday. Two days ___, on Wednesday, we met our neighbours. Today is Friday. We moved here four days ___.',options:'later; ago|ago; ago|ago; later|later; later',why:'周一向后两天到周三，two days later；今天周五向前四天到周一，four days ago。'});
polish('p07-v',{prompt:'I joined the school band yesterday. ___, I was not a member of the band.',options:'Before that|After that|From then on|Tomorrow',why:'昨天加入，加入前不是成员，Before that 表示在那之前。',support:'member：成员'});
polish('p08-v',{prompt:'It was my first visit to Happy Valley last Saturday. I went there ___.',options:'for the first time|at the first time|on the first time|in the first time',why:'for the first time 为第一次；at first 表示起初，不是“第一次”。'});
polish('p10',{prompt:'I lost my postcard yesterday and looked ___ it. I found it! Now I am looking ___ the picture on it.',options:'for; at|at; for|after; at|for; after',why:'lost 表丢了，look for 寻找；found it 已经找到，look at 看图片。look after 是照顾。'});
polish('p11',{prompt:'“我独自一人，但并不孤独。” I am ___ at home, but I don’t feel ___.',options:'alone; lonely|lonely; alone|alone; alone|lonely; lonely',why:'alone 说的是客观独处；lonely 说的是主观孤独。原句前肯定独处、后否定孤独。'});
polish('p14',{prompt:'I want to become a member of the volleyball team and play in a match. I want to ___ the team and ___ a match.',options:'join; take part in|take part in; join|join in; take part|take part; join in',why:'join + 团队，表示成为成员；take part in + 比赛/活动，表示参加。',support:'member：成员'});
polish('p14-v',{prompt:'I will ___ the school band and I will ___ a concert with it.',options:'join; play in|join in; play in|join; play to|take part in; play to',why:'join the school band 是加入乐队；play in a concert 是在音乐会上演奏。'});
polish('p16',{prompt:'Our school band will play ___ a concert. Mum and Dad will listen ___ the music.',options:'in; to|to; in|in; at|on; for',why:'play in a concert 是课文搭配；listen to music 是固定搭配。play at a concert 在实际英语中也可用，本题不把 at 作为竞争选项。'});
polish('p19-v',{prompt:'Saturday is our concert day. We can’t wait ___ Saturday, and we can’t wait ___ in the concert.',options:'for; to play|to; play|for; playing|at; to play',why:'Saturday 是名词，用 for；play 是动词，用 to play。'});
polish('p20',{prompt:'I am sleepy. Class starts in ten minutes. I want to ___ a nap ___ class.',options:'take; before|make; before|do; after|take; because',why:'take a nap 表小睡（have a nap 也可）；十分钟后上课，before class 指上课前。'});
polish('p21',{prompt:'They played volleyball ___ the beach and swam ___ the sea.',options:'on; in|in; on|to; on|to; at',why:'on the beach 强调在沙滩上；in the sea 表在海里。at the beach 也可表示地点，本题不设置它为错误选项。'});
polish('p23',{prompt:'We like two winter sports: skiing and ice skating. We enjoy ___ winter sports, ___ skiing and ice skating.',options:'doing; such as|to do; such as|do; because of|doing; instead of',why:'enjoy 后接动名词 doing；skiing 和 ice skating 是举例，用 such as。'});
polish('p25-v',{prompt:'There ___ lots of water in the lake, but there ___ only a few boats on it.',options:'is; are|are; is|is; is|are; are',why:'water 是不可数名词，用 there is；boats 是复数，用 there are。'});
polish('p26-v',{prompt:'I read about Shenzhen in my book. My new teacher tells me more about it. I learn ___ Shenzhen and learn ___ my teacher.',options:'about; from|from; about|to; with|about; to',why:'learn about Shenzhen 表了解深圳；learn from my teacher 表从老师那里学习。'});
// Grammar: test two known points together where useful; maintain explicit time clues.
polish('g01',{prompt:'Last year Dad ___ a new job in Shenzhen, so we ___ here.',options:'found; moved|find; move|found; move|find; moved',why:'last year 给出过去时标志，find→found，move→moved；so 后也是过去动作。'});
polish('g02',{prompt:'I usually ___ ice skating in winter, and last Sunday I ___ skiing.',options:'go; went|went; go|go; go|goes; went',why:'usually 表示现在的习惯，I + go；last Sunday 表过去，go→went。'});
polish('g03-v',{prompt:'Yesterday I ___ up early and ___ a snowman. It was fun.',options:'got; made|get; make|got; make|getted; maked',why:'yesterday 表过去；get→got，make→made，不能直接加 -ed。'});
polish('g06-v',{prompt:'There ___ a small park near my old home last year. There ___ two big parks near my home now.',options:'was; are|were; are|is; was|was; is',why:'last year + a small park 用 was；now + two big parks 用 are。'});
polish('g07',{prompt:'Yesterday there ___ two new pupils in our class. One of them ___ from Shenyang.',options:'were; was|was; was|were; were|are; is',why:'two new pupils 是复数，过去用 were；one of them 指其中一个人，过去用 was。'});
polish('g08',{prompt:'选择正确描述昨天发生的事情的句子。',options:'I didn’t go ice skating, but I made a snowman.|I didn’t went ice skating, but I made a snowman.|I didn’t go ice skating, but I make a snowman.|I not went ice skating, but I made a snowman.',why:'didn’t 后动词还原 go；但后面的肯定过去动作要用 made。'});
polish('g10',{prompt:'My sister usually ___ a coat in winter, but yesterday she ___ a sweater.',options:'wears; wore|wear; wore|wore; wears|wears; wear',why:'usually + she 要用 wears；yesterday 用 wear 的不规则过去式 wore。'});
polish('g12',{prompt:'Rongrong feels ___ when she reads the postcard. She smiles ___.',options:'happy; happily|happily; happy|happy; happy|happily; happily',why:'feel 是系动词，happy 作表语；smile 是动作，happily 是副词，修饰 smiles。'});
polish('g13',{prompt:'The photo makes ___ very ___.',options:'me; happy|I; happy|me; happily|my; happiness',why:'make + 宾格 + 形容词：me 是宾语，happy 是宾补，说明 me 的状态；I 是主格，happily 是副词。'});
polish('g14',{prompt:'It is warm today. Tom ___ to wear a coat, but he ___ to take an umbrella because it is raining.',options:'doesn’t need; needs|don’t need; need|doesn’t needs; needs|doesn’t need; need',why:'he/Tom 三单肯定句用 needs；否定句用 doesn’t + 原形 need。need to + 动词原形。'});
polish('g16',{prompt:'Lily can ___ volleyball. Her brother often ___ football after school.',options:'play; plays|plays; play|play; play|to play; plays',why:'can 后用动词原形 play；her brother 是第三人称单数，一般现在时用 plays。'});
polish('g16-v',{prompt:'My friend can ___ the piano. She usually ___ it after school.',options:'play; plays|plays; plays|play; play|playing; plays',why:'can 后接原形 play；usually + she 表习惯，动词用三单 plays。'});
polish('g17',{prompt:'I felt lonely ___ I knew nobody here, ___ I joined the band to make friends.',options:'because; so|so; because|because; because|but; because',why:'没有朋友是孤独的原因，所以用 because；加入乐队是因此采取的行动，用 so。'});
polish('g17-v',{prompt:'It was cold in Shenyang, ___ I wore a coat. I didn’t need one in Shenzhen ___ it was warmer.',options:'so; because|because; so|but; so|so; but',why:'寒冷是原因、穿外套是结果，用 so；深圳暖和解释为什么不需要外套，用 because。'});
polish('g19-v',{prompt:'Last winter Lily ___ with her grandma. These days she ___ with her parents.',options:'lived; lives|lives; lived|lived; live|live; lives',why:'Last winter 是过去 lived；these days 说明目前状态，she + lives。'});
polish('g22',{prompt:'I want ___ about Shenzhen. My friend wants ___ me around the city.',options:'to learn; to show|learn; show|learning; showing|to learn; showing',why:'want(s) to + 动词原形；主语 I 或 my friend 都不改变 to 后动词形式。',support:'show sb. around：带某人参观'});
// Sentence patterns: use the original, then require a clear comprehension or structure decision.
polish('s02',{prompt:'We moved here to Shenzhen yesterday. My parents have new jobs here. 从这两句看，搬家的原因是什么？',options:'My parents have new jobs here.|School has started.|It was cold in Shenyang.|I feel lonely.',why:'第一句是搬家，第二句给出原因：父母在深圳有新工作，而不是天气或学校。'});
polish('s03-v',{prompt:'It is warm in Shenzhen. 其中 warm 属于哪种句子成分？',options:'表语|宾语|宾语补足语|地点状语',why:'It 是主语，is 是系动词，warm 是表语；in Shenzhen 才是地点状语。'});
polish('s06',{prompt:'I feel lonely. 下列哪一句也属于主系表句型？',options:'The weather is cold.|I miss my old friends.|We moved here yesterday.|The photo makes me happy.',why:'I feel lonely 和 The weather is cold 都是主语+系动词+表语。其余分别是主谓宾、主谓（加状语）、主谓宾宾补。'});
polish('s08-v',{prompt:'I miss my old friends so much. 哪项句子成分分析正确？',options:'my old friends 是宾语，so much 是程度状语。|so much 是宾语。|my old friends 是主语。|miss 是表语。',why:'I 主语，miss 谓语，my old friends 是宾语，so much 表想念的程度。'});
polish('s11',{prompt:'Ningning and Yuanyuan from the band invited me to Happy Valley this weekend. 完整主语是哪一部分？',options:'Ningning and Yuanyuan from the band|Ningning and Yuanyuan invited me|the band|me',why:'from the band 修饰宁宁、圆圆，两个人连同修饰语构成完整主语。invited 是谓语。'});
polish('s13-v',{prompt:'They are going to play in a concert and raise money. are going to 后的两个计划动作是什么？',options:'play in a concert; raise money|play volleyball; raise money|play in a concert; buy a coat|join the band; play volleyball',why:'are going to 表示将来计划，后接动词原形；and 连接 play in a concert、raise money。'});
polish('s15',{prompt:"Rongrong 写给 Feifei 的明信片原句：I can't wait for the holiday so I can meet you! 她为什么盼望假期？",options:'她想见 Feifei。|她不想再见 Feifei。|她要搬回沈阳。|她想加入排球队。',why:'you 指收信人 Feifei；so I can meet you 说明期待假期是为了见到朋友。'});
// Good-volume original passage stays untouched. The original exercise's target words are retained.
polish('r02',{options:'lived|lives|live|living',why:'Before that 提醒先前居住地，用过去式 lived；live in + 城市。'});
polish('r04',{why:'can 后接动词原形；express feelings 表达感受。先判 can + 原形，再看 painting 的语境。'});
polish('r05',{options:'artist|art|artists|painting',why:'a famous 后接单数职业名词；artist 画家，art/painting 是艺术或绘画，artists 为复数。'});
polish('r05-v',{prompt:'She likes painting. She wants to be an ___ and draw pictures for her job.',options:'artist|art|artists|painting',why:'an 后接单数名词 artist（画家）；art、painting 是活动或事物，artists 是复数。'});
polish('r07-v',{prompt:'Which sentence shows Alice lived in another city before?',options:'Alice moved to a new city last September.|Alice played volleyball.|Alice helped dogs.|Alice wrote postcards.',why:'第一句 moved to a new city last September 是直接依据。'});
polish('r08-v',{prompt:'When did Alice join the team?',options:'A week after she met Lucy.|On her first day at school.|Before she moved.|A month after she met Lucy.',why:'先在 first day at school 认识 Lucy，a week later 加入排球队。'});
polish('r09-v',{prompt:'短文没有告诉我们哪项信息？',options:'How much money the girls raised.|When they helped dogs.|Which animals they helped.|Who helped the dogs.',why:'短文说 next Saturday、homeless dogs 和 Alice and Lucy，但没有说筹款，更未提金额。'});
polish('r10',{prompt:'Alice has many new friends, but she still writes postcards to her old friends. What does this tell us?',options:'She keeps in touch with her old friends.|She has no new friends.|She does not write to her old friends.|She wants to move again.',why:'but ... still 表示虽然认识新朋友，仍给老朋友写明信片、保持联系。'});
polish('r10-v',{prompt:'Now Alice has many new friends, but she still writes postcards to her old friends. “still” 在这里表示什么？',options:'仍然|从不|很少|不再',why:'but ... still 在此说明虽然有新朋友，仍然与旧朋友联系。'});
// Keep previously attempted IDs with their actual old question snapshots.
// The first time V5 loads, freeze classroom order for stations the learner has already started.
const historicalV5=(()=>{
 const storageKey='hongren.unit1-review.v5.historical-ids';
 const snapshot=()=>Object.keys(scored);
 try{const raw=window.localStorage.getItem(storageKey);if(raw!==null){const saved=JSON.parse(raw);if(Array.isArray(saved))return new Set(saved);}
 const saved=snapshot();window.localStorage.setItem(storageKey,JSON.stringify(saved));return new Set(saved);
 }catch{return new Set(snapshot())}
})();
for(let i=0;i<questions.length;i++){
 const q=questions[i],id=q.id;
 if(historicalV5.has(id)&&Object.hasOwn(scored,id))questions[i]={...v4Bank[id],historyNotice:'此前已作答，保留原题记录和积分。未做题使用本次优化版。'};
 else questions[i]=finalBank[id]||q;
}
const coreIds={
 w:[1,2,3,4,5,6,7,8,9,10,11,12,13],
 p:[1,5,6,8,9,10,12,13,15,16,17,19],
 g:[1,3,6,7,8,9,10,11,13,14,16,17],
 s:[1,3,4,5,7,10,13,14],
 r:[1,2,3,4,5]
};
const coreOrder=(()=>{
 const storageKey='hongren.unit1-review.v5.core-order';
 const build=()=>Object.fromEntries(stations.map(st=>{
   const alreadyStarted=Object.keys(scored).some(id=>id.startsWith('u1-'+st.key)&&!id.endsWith('-v'));
   // Preserve previous current/extra classification if a station was already attempted.
   const nums=alreadyStarted?Array.from({length:st.goal},(_,i)=>i+1):coreIds[st.key];
   return [st.key,nums.map(n=>'u1-'+st.key+pad(n))];
 }));
 try{const raw=window.localStorage.getItem(storageKey);if(raw!==null){const saved=JSON.parse(raw);if(stations.every(st=>Array.isArray(saved[st.key])&&saved[st.key].length===st.goal&&new Set(saved[st.key]).size===st.goal&&saved[st.key].every(id=>questions.some(q=>q.id===id&&q.key===st.key&&!q.variant))))return saved;}
 const value=build();window.localStorage.setItem(storageKey,JSON.stringify(value));return value;
 }catch{return build()}
})();

const byId=Object.fromEntries(questions.map(q=>[q.id,q]));
