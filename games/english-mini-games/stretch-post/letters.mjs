export const districts = ['包裹窗口', '动作快递', '街角指路', '加急回信'];

// Each pair has two different situations. The second letter tests the same contrast.
const letters = [
  ['heavy / light', '重量', '搬运的费力程度', [
    ['It took two workers to lift the heavy box. This box is easy to carry because it is ____.', 'light', 'large soft full', '重箱子要两个人抬，这只箱子很容易搬，因为它很____。'],
    ['This bag is light enough for a child. The bag full of books is much ____.', 'heavier', 'softer larger cleaner', '这个袋子轻得孩子都能提。装满书的袋子要____得多。'],
  ]],
  ['full / empty', '装满或装空', '里面还剩多少东西', [
    ['The first postbag was full. I took all the letters out, so now it is ____.', 'empty', 'heavy closed wide', '第一个邮袋原来是满的。我把所有信都拿出来了，所以现在它是____的。'],
    ['The bowl was empty until we poured in the soup. Now it is ____.', 'full', 'cold dry clean', '倒进汤以前碗是空的。现在它是____的。'],
  ]],
  ['hard / soft', '软硬', '摸上去的感觉', [
    ['The floor was too hard for our cat. I gave her a ____ pillow to sleep on.', 'soft', 'thin round warm', '地板太硬了。我给猫一只____的枕头睡觉。'],
    ['The chair has a soft cushion, but the stone bench feels ____ when I sit on it.', 'hard', 'flat warm smooth', '椅子的坐垫很软，但石凳坐起来很____。'],
  ]],
  ['wet / dry', '干湿', '水分有没有消失', [
    ['My socks got wet in the rain. I hung them by the heater until they were ____.', 'dry', 'cool dirty clean', '袜子被雨淋湿。我把袜子挂在暖气旁，直到它们变____。'],
    ['The ground was dry before the storm. After an hour of rain, it was ____.', 'wet', 'dusty warm frozen', '暴雨前地面是干的。下了一小时雨后，地面变____了。'],
  ]],
  ['deep / shallow', '深浅', '水到身体哪里', [
    ['The water is deep in the middle, but near the edge it only comes up to my ankles. It is ____ there.', 'shallow', 'warm clear still', '中间的水很深，岸边的水只到脚踝。那里的水很____。'],
    ['This end of the pool is shallow. At the other end, I cannot touch the bottom because it is too ____.', 'deep', 'wide cold dark', '泳池这一端很浅。另一端太____，我的脚够不到池底。'],
  ]],
  ['smooth / rough', '光滑或粗糙', '摸起来有没有凹凸', [
    ['The glass feels smooth. The old brick has little bumps all over it, so it feels ____.', 'rough', 'cool flat soft', '玻璃摸起来很光滑。旧砖全是小凸起，所以摸起来很____。'],
    ['The wood felt rough before I sanded it. Now my fingers can slide over it because it is ____.', 'smooth', 'warm sticky heavy', '木头打磨前很粗糙。现在手指能轻松滑过表面，因为木头变____了。'],
  ]],
  ['push / pull', '推拉', '物体是朝自己来，还是离自己远去', [
    ['I can push the empty cart away, but I need to ____ it toward me to load the bags.', 'pull', 'lift hold drop', '我能把空手推车推开，但装袋前要先把车往自己这边____。'],
    ['Pull the drawer toward you to open it. To close it, ____ it back into the desk.', 'push', 'lift turn carry', '把抽屉朝自己这边拉开。关上时把它____回桌子里。'],
  ]],
  ['give / take', '给予或拿走', '同一样东西从谁手中到谁手中', [
    ['You can take one sticker from the sheet. Please ____ it to the child next to you.', 'give', 'keep hold bring', '你可以从贴纸纸张上取一张。请把它____旁边的孩子。'],
    ['I will give you the ticket. Please ____ it from my hand.', 'take', 'send keep pass', '我把票给你。请从我手中____它。'],
  ]],
  ['lend / borrow', '借出或借入', '谁暂时把东西给别人，谁暂时拿来用', [
    ['Mia can lend me a pen. I can ____ it from her until class is over.', 'borrow', 'save keep buy', '米娅可以借一支笔给我。我可以从她那儿____，用到下课。'],
    ['Ben wants to borrow my ruler. I can ____ it to him for one lesson.', 'lend', 'sell keep trade', '本想借用我的尺子。我可以____给他一堂课。'],
  ]],
  ['arrive / leave', '到达或离开', '人是刚来，还是要走', [
    ['The guests will arrive at two. When the party is over, they will ____ and go home.', 'leave', 'wait stay rest', '客人两点到。聚会结束后他们会____，然后回家。'],
    ['Our train will leave this station at four and ____ at the next station at half past four.', 'arrive', 'wait turn start', '火车四点离开本站，四点半____下一站。'],
  ]],
  ['hide / show', '藏起或展示', '别人能不能看见东西', [
    ['We need to hide the cake while Leo is out. When he comes back, we can ____ it to him.', 'show', 'save keep smell', '里奥出门时我们得把蛋糕藏起来。他回来时，我们就能____给他看。'],
    ['You can show Dad the photo tomorrow. For now, ____ it in a drawer so he cannot see it.', 'hide', 'print move hold', '明天你可以把照片展示给爸爸。现在先把它____在抽屉里，别让爸爸看到。'],
  ]],
  ['drop / pick up', '放落或捡起', '东西是掉下去，还是从地面拿起来', [
    ['Be careful not to drop the keys. If they fall on the floor, ____ the keys before you go.', 'pick up', '', '小心别把钥匙掉了。如果掉到地上，走之前记得____钥匙。', ['put away', 'look at', 'step over']],
    ['Please pick up the paper cups. Carry them carefully so you do not ____ them again.', 'drop', 'fold stack count', '请把纸杯捡起来。小心拿着，别再让它们____了。'],
  ]],
  ['above / below', '上下方位', '谁的位置比另一件东西低或高', [
    ['The red shelf is above the blue shelf. The blue shelf is ____ the red one.', 'below', 'beside behind inside', '红色搁板在蓝色搁板上方。蓝色搁板在红色搁板的____。'],
    ['The mailbox is below the window. The window is ____ the mailbox.', 'above', 'behind beside inside', '邮箱在窗户下方。窗户在邮箱的____。'],
  ]],
  ['inside / outside', '内外', '有没有越过门或容器边界', [
    ['Leo waited inside the shop. When he walked through the front door into the street, he was ____ the shop.', 'outside', 'above under behind', '里奥在商店里面等。走出前门来到街上时，他在商店____。'],
    ['We left our boots outside the tent. When it began to rain, we moved them ____ the tent to keep them dry.', 'inside', 'beside behind above', '我们把靴子放在帐篷外。下雨时，为了不淋湿，我们把靴子挪到帐篷____。'],
  ]],
  ['front / back', '前后', '两端分别是哪一端', [
    ['The driver sits at the front of the bus. The last row of seats is at the ____.', 'back', 'door side top', '司机坐在公交车前部。最后一排座位在车的____。'],
    ['The dog waited at the back of the line. When everyone else had gone, it reached the ____.', 'front', 'side corner middle', '狗在队伍最后等。其他人都走完后，它到了队伍最____面。'],
  ]],
  ['near / far from', '远近', '距离是几步，还是远到要坐车', [
    ['Our school is near home, only five minutes away. The airport is ____ home. It takes an hour to get there.', 'far from', '', '学校离家很近，只要五分钟。机场离家很____，要一小时才能到。', ['behind', 'next to', 'beside']],
    ['My old school was far from home. My new school is ____ my house, so I can walk there in two minutes.', 'near', 'behind above outside', '旧学校离家很远。新学校离家很____，走两分钟就到了。'],
  ]],
  ['early / late', '早晚', '实际时间和约定时间相比', [
    ['The bus usually comes at eight. At seven fifty it is early, but at eight ten it is ____.', 'late', 'ready busy full', '公交车通常八点来。七点五十来是早到，八点十分来是____到。'],
    ['We were late yesterday and missed the start. Today we got there ten minutes ____ and had time to find seats.', 'early', 'late soon ago', '昨天我们来晚了，错过了开场。今天我们____到了十分钟，有时间找座位。'],
  ]],
  ['before / after', '先后', '同两件事调换顺序后的时间关系', [
    ['We eat dinner before the film. So the film starts ____ dinner.', 'after', 'during before without', '我们在电影开始前吃晚饭。也就是说，电影在晚饭____开始。'],
    ['The band plays after the school talk. So the school talk is ____ the music.', 'before', 'during after without', '乐队在学校讲话之后演奏。也就是说，学校讲话在音乐____。'],
  ]],
  ['safe / dangerous', '安全或危险', '有没有可能受伤', [
    ['It is safe to swim in the pool. Swimming in the river during a storm is ____.', 'dangerous', 'crowded boring quiet', '在泳池里游泳很安全。暴风雨时在河里游泳很____。'],
    ['The bridge was dangerous when the boards were broken. It is ____ to cross now that they have been fixed.', 'safe', 'hard cold quiet', '木板坏了时这座桥很危险。修好以后过桥就____了。'],
  ]],
  ['noisy / quiet', '声音大小', '周围的声音是否变小', [
    ['The room was noisy while everyone was talking. It became ____ when the teacher started the story.', 'quiet', 'empty bright warm', '大家说话时房间很吵。老师开始讲故事后，房间变得____。'],
    ['The street is quiet early in the morning. It gets ____ when the market opens and people start to shout.', 'noisy', 'empty dark sleepy', '街上一大早很安静。市场开门、人们开始吆喝后，它就变得____。'],
  ]],
  ['carefully / carelessly', '做事是否小心', '有没有检查、留意或避免错误', [
    ['I packed the plates carelessly last time, and one broke. This time I will wrap each plate ____.', 'carefully', 'quickly quietly easily', '上次我打包盘子时很粗心，碎了一个。这次我会____包好每一个盘子。'],
    ['You checked every name carefully. I wrote the names ____ and got two of them wrong.', 'carelessly', 'slowly quietly neatly', '你仔细核对了每一个名字。我写得很____，写错了两个。'],
  ]],
  ['accept / refuse', '接受或拒绝', '当别人提出邀请或递来东西时，回答是同意还是拒绝', [
    ['I wanted to accept the invitation, but I already had plans. I had to ____ it.', 'refuse', 'send read share', '我本想接受邀请，但已经有安排了。我只好____。'],
    ['I had to refuse the first offer. The second one worked well for me, so I chose to ____ it.', 'accept', 'check repeat forget', '我不得不拒绝第一个提议。第二个提议适合我，所以我决定____。'],
  ]],
  ['remember / forget', '记得或忘记', '有没有把事情记在心上', [
    ['A note on the door helps me remember my lunch. Without it, I often ____ to take my lunch with me.', 'forget', 'try stop want', '门上的便条提醒我带午饭。没有它，我常常____带午饭。'],
    ['I forgot the password yesterday. I wrote it down so I can ____ it today.', 'remember', 'change share guess', '昨天我忘了密码。我把它写下来，好让自己今天能____它。'],
  ]],
  ['include / leave out', '加入或漏掉', '最后成品里有没有那一项', [
    ['I left out the date in the first email. Please ____ the date in the new one.', 'include', 'check read change', '我在第一封邮件里漏写了日期。请在新邮件里____日期。'],
    ['Please include the name in your report, but ____ the phone number. It is private.', 'leave out', '', '请在报告中写上名字，但要____电话号码，因为那是隐私。', ['write down', 'read out', 'look up']],
  ]],
];

export const jobs = letters.map(([pair, topic, cue, forms], id) => ({
  id, pair, topic, cue, district: Math.floor(id / 6),
  forms: forms.map(([prompt, answer, distractors, translation, alternatives], variant) => {
    const options = [answer, ...distractors.split(' ').filter(Boolean), ...(alternatives || [])];
    const offset = (id * 3 + Math.floor(id / 2) + Math.floor(id / 7) + variant * 2) % 4;
    return {prompt, answer, translation, options: offset ? [...options.slice(-offset), ...options.slice(0, -offset)] : options};
  }),
}));
