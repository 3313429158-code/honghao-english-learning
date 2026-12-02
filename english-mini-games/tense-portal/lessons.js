"use strict";

const moments = [
  { id:'past', english:'Past', chinese:'过去', example:'yesterday', title:'过去回放' },
  { id:'now', english:'Now', chinese:'现在', example:'right now', title:'正在发生' },
  { id:'future', english:'Future', chinese:'将来', example:'tomorrow', title:'未来预演' },
];

const levels = [
  { title:'按指令改写', detail:'直接给出新时刻，改句子里的动词部分。' },
  { title:'看情境判断', detail:'读英文线索，先判断时间，再改写动词。' },
  { title:'同一件事说三遍', detail:'沿同一条时间线，从过去讲到将来，写三个完整句子。' },
];

function event(name,subject,be,base,past,doing,object,goal,context='') {
  return { name,subject,be,base,past,doing,object,goal,context };
}

const lessons = [
  [
    event('足球训练','She','is','play','played','playing','football',1),
    event('给老师写便条','We','are','write','wrote','writing','a note to our teacher',0),
    event('去图书馆','I','am','go','went','going','to the library',2),
    event('准备午餐','Tom','is','make','made','making','lunch',1),
    event('在操场跑步','They','are','run','ran','running','around the playground',0),
    event('给小狗洗澡','Mia','is','wash','washed','washing','the dog',2),
    event('读睡前故事','He','is','read','read','reading','a story',1),
    event('画一张海报','We','are','draw','drew','drawing','a poster',0),
    event('收拾书包','I','am','pack','packed','packing','my schoolbag',2),
    event('游过泳池','They','are','swim','swam','swimming','across the pool',1),
    event('在门口等朋友','She','is','wait','waited','waiting','for her friend',0),
    event('拿相机拍照','The boy','is','take','took','taking','a photo',2),
  ],
  [
    event('修理自行车','Dad','is','fix','fixed','fixing','the bike',0,'This is a photo from last Saturday. The repair in the photo is over.'),
    event('在教室练歌','The pupils','are','sing','sang','singing','a song',1,'Listen outside the classroom. The music practice is happening as you watch.'),
    event('到湖边露营','We','are','camp','camped','camping','near the lake',2,'The bags are ready. The camping trip is on next week’s calendar.'),
    event('在湖边捡石头','They','are','pick','picked','picking','up stones',0,'There are stones in their bags from the school trip. That trip ended yesterday.'),
    event('在车站等车','I','am','stand','stood','standing','by the station',1,'This is a live call. You can see me next to the station sign on the screen.'),
    event('寄出生日卡','She','is','send','sent','sending','a birthday card',2,'The card is still in her drawer. She plans to post it after school tomorrow.'),
    event('为班级队伍赢得比赛','Our team','is','win','won','winning','the match',0,'The match is over. The scoreboard in last night’s video shows the final result.'),
    event('在厨房煮汤','Leo','is','cook','cooked','cooking','soup',1,'There is steam above the pot. Watch the live camera. The soup is on the stove.'),
    event('去市场买水果','I','am','buy','bought','buying','fruit',2,'The market opens tomorrow. Buying fruit is on my list for then.'),
    event('从树上摘苹果','Mia','is','pick','picked','picking','an apple',0,'I am looking at a page of her old holiday diary. The trip happened last autumn.'),
    event('给树苗浇水','The children','are','water','watered','watering','the young trees',1,'Look through the gate. Water is falling from the children’s cans onto the soil.'),
    event('把书还回图书馆','He','is','return','returned','returning','the library books',2,'The books are still on his desk. He plans to take them back when the library opens tomorrow.'),
  ],
  [
    event('做一个生日蛋糕','Mia','is','bake','baked','baking','a birthday cake',0),
    event('坐火车去海边','We','are','ride','rode','riding','the train to the beach',0),
    event('在公园放风筝','They','are','fly','flew','flying','a kite in the park',0),
    event('在窗边种花','I','am','plant','planted','planting','flowers by the window',0),
    event('在门上贴通知','She','is','put','put','putting','a notice on the door',0),
    event('为全班选择一本书','The teacher','is','choose','chose','choosing','a book for the class',0),
    event('躺在草地上看云','The children','are','lie','lay','lying','on the grass',0),
    event('把钥匙带到车站','You','are','bring','brought','bringing','the key to the station',0),
    event('给家里打电话','He','is','call','called','calling','home',0),
    event('往本子里记录发现','We','are','keep','kept','keeping','notes in our notebooks',0),
    event('把灯放到桌子上','I','am','set','set','setting','the lamp on the table',0),
    event('写一封给朋友的信','The girl','is','write','wrote','writing','a letter to her friend',0),
  ],
];

const count = lessons.reduce((sum,group)=>sum+group.length,0);
const timeWords = [
  ['yesterday','last night','last Saturday','last week','yesterday afternoon'],
  ['now','right now','at the moment'],
  ['tomorrow','next week','tomorrow morning','tomorrow afternoon'],
];

function phrases(item,point) {
  if(point===0)return [item.past];
  if(point===1)return [item.be+' '+item.doing];
  return ['will '+item.base,item.be+' going to '+item.base];
}

function sentence(item,point) {
  return item.subject+' '+phrases(item,point)[0]+' '+item.object+'.';
}

function mission(level,index,version=0) {
  const group=lessons[level];
  const offset=level===0?3:level===1?3:5;
  const sourceIndex=(index+version*offset)%group.length;
  const item=group[sourceIndex];
  return { level,index,item,source:level===2?1:(item.goal+(sourceIndex%2?1:2))%3,
    targets:level===2?[0,1,2]:[item.goal],full:level===2,
    illustrated:level===0&&sourceIndex===0 };
}

function clean(value) {
  return value.toLowerCase().replace(/[’‘]/g,"'").replace(/\bi'm\b/g,'i am')
    .replace(/\b(she|he|it|mia|tom|leo|dad)'s\b/g,'$1 is')
    .replace(/\b(you|we|they)'re\b/g,'$1 are')
    .replace(/\b(i|you|we|they|he|she|it|mia|tom|leo|dad)'ll\b/g,'$1 will')
    .replace(/[,!?\.]+/g,' ').trim().replace(/\s+/g,' ');
}

function withoutTime(value,point) {
  for(const adverb of [...timeWords[point]].sort((a,b)=>b.length-a.length)){
    if(value.startsWith(adverb+' '))return value.slice(adverb.length+1);
    if(value.endsWith(' '+adverb))return value.slice(0,-adverb.length-1);
  }
  return value;
}

function matches(raw,item,point,full) {
  const input=withoutTime(clean(raw),point);
  const expected=phrases(item,point);
  return expected.some(phrase=>{
    const whole=clean(item.subject+' '+phrase+' '+item.object);
    return input===whole||(!full&&input===clean(phrase));
  });
}

function ruleFor(item,point) {
  if(point===0)return '这件事已经发生，用过去式 '+item.past+'。';
  if(point===1)return '主语是 '+item.subject+'，要用 '+item.be+'，再加 '+item.doing+' 表示正在做。';
  return '这件事还没发生。will 后面用原形 '+item.base+'，也可以用 '+item.be+' going to '+item.base+'。';
}

function diagnose(raw,item,point,full) {
  const input=clean(raw);
  if(full&&matches(raw,item,point,false))return '动词写对了。再加上主语和后面的内容，写成一个完整句子。';
  const another=moments.findIndex((_,time)=>time!==point&&matches(raw,item,time,full));
  if(another>=0)return '你写的是'+moments[another].chinese+'的说法。看看现在要到的时刻，再改动词。';
  if(point===1&&input.includes(item.doing)&&!(/\b(am|is|are)\b/.test(input)))return '已经写出 -ing 形式了。现在进行时前面还需要 am、is 或 are。';
  if(point===1&&/\b(am|is|are)\b/.test(input)&&!input.includes(' '+item.be+' ')&&!input.startsWith(item.be+' '))return '再核对主语 '+item.subject+' 要和哪个 be 动词配在一起。';
  if(point===2&&(/\bwill\b|going to/.test(input)))return '方向对了。再检查 will 或 going to 后面是不是动词原形，以及句意是否完整。';
  if(full)return '对照原句，保留谁在做什么，把动词改成这个时刻的形式。';
  if(point===0)return '这个时刻的动作已经发生。把动词改成过去式再试一次。';
  if(point===1)return '试试用合适的 be 动词加 -ing 形式。';
  return '试试用 will 加动词原形。';
}

function verifiedSentence(raw,item,point) {
  const input=withoutTime(clean(raw),point);
  const choice=phrases(item,point).find(phrase=>input===clean(phrase)||input===clean(item.subject+' '+phrase+' '+item.object));
  return item.subject+' '+choice+' '+item.object+'.';
}
