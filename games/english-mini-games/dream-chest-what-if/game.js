const groups = [
  [
    ['the gate were open','Mei could enter the town','城门关着','城门开着','桥栏拆了','留在城外','进城','登上屋顶'],
    ['the bridge were dry','Jo could take the shortcut','桥面湿滑','桥面干燥','天色已黑','走远路','抄近路','等渡船'],
    ['the path were wider','the cart could pass','小路太窄','小路宽一些','小路更陡','小车卡在入口','小车通过','小车停在集市'],
    ['the water were clear','Tao could see the fish','水是浑的','水是清的','水面结冰','看不清鱼','能看见鱼','能看见山顶'],
    ['the room were warmer','Nia would take off her coat','屋里很冷','屋里暖和一点','屋里更暗','穿着外套','脱掉外套','换一双鞋'],
    ['the boat were larger','all the baskets could fit','船太小','船大一些','船速更慢','一部分篮子留在岸上','所有篮子装上船','所有篮子装上马车']
  ],
  [
    ['Lin had the key','she could unlock the chest','林没有钥匙','林有钥匙','林有一把刷子','木匣锁着','能打开木匣','能打翻木匣'],
    ['Bo had a longer rope','he could reach the lower ledge','绳子太短','有一条较长的绳子','绳子更细','够不到较低的平台','够到较低的平台','爬到最上层'],
    ['the inn had a spare room','the travellers could stay there','客栈没有空房','客栈有空房','客栈少了一扇门','旅人住在别处','旅人能住在客栈','旅人回到码头'],
    ['Mei had enough paper','she would draw another map','纸不够','纸够用','墨水更淡','不再画地图','再画一张地图','画一把雨伞'],
    ['Jo had a basket','she could carry all the apples','没有篮子','有篮子','有一块布','只能带走部分苹果','能拿走所有苹果','给苹果上色'],
    ['the stall had more bowls','the cook could serve all six guests','碗不够','多一些碗','多一只勺子','还有客人在等','能给六位客人都上菜','只能给两位客人上菜']
  ],
  [
    ['Nia knew the way','she could lead the group','妮娅不认识路','妮娅认识路','妮娅知道谁拿了伞','请别人带路','妮娅带队','妮娅给队伍拍照'],
    ['Tao knew the shopkeeper’s name','he could write it on the tag','陶不知道摊主姓名','陶知道摊主姓名','陶知道摊位颜色','姓名栏空着','在吊牌上写姓名','在吊牌上画一条鱼'],
    ['Mei knew the password','she could open the door','梅不知道口令','梅知道口令','梅知道几点出发','门没打开','能打开门','能打开窗'],
    ['Bo knew how to weave','he could mend the basket','波不会编织','波会编织','波会骑马','篮子没修好','能修好篮子','能修好石桥'],
    ['the guide knew where the map was','she could fetch it','向导不知道地图在哪','向导知道地图在哪','向导知道天快下雨','地图还没拿来','能取来地图','能找到空篮子'],
    ['Lin knew which boat to use','she could start the journey','林不知道该坐哪艘船','林知道该坐哪艘船','林知道船票的颜色','还没出发','能启程','能写完信']
  ],
  [
    ['it didn’t rain','Mia would walk through the market','天气预报有雨','不下雨','起了大雾','米娅打算在屋檐下等','米娅穿过市集','米娅沿着河游泳'],
    ['the river didn’t rise overnight','we could cross at dawn','预报河水夜里会上涨','夜里河水不上涨','河水变浑了','清晨预计无法过河','清晨能过河','中午能翻山'],
    ['the floor didn’t creak','Ben could walk past quietly','地板吱呀响','地板不吱呀响','地板新刷了漆','走路有响声','能轻声走过','能喊得更响'],
    ['the wheel didn’t wobble','the cart could roll smoothly','车轮摇晃','车轮不摇晃','车轮变了颜色','小车抖动','小车能平稳滚动','小车能飞起来'],
    ['the inn didn’t close early','we would have dinner there','客栈提前打烊','客栈不提前打烊','客栈换了招牌','去别处吃晚饭','在客栈吃晚饭','在客栈买鞋'],
    ['the ice didn’t melt','the carvings would keep their shape','冰会融化','冰不融化','天空变阴','冰雕变形','冰雕保持原形','冰雕变成木头']
  ]
];
const order=[[0,0],[1,0],[2,0],[3,0],[1,3],[0,3],[2,3],[3,3],[2,1],[0,1],[3,1],[1,1],[3,4],[2,4],[1,4],[0,4]];
const forms=['were','had','knew','didn’t'];
const rotate=(items,n)=>items.slice(n).concat(items.slice(0,n));
const articles=['梦匣一 · 景物的样子','梦匣二 · 手边的东西','梦匣三 · 知道与不知','梦匣四 · 假设某事不发生'];
export default {
  no:55,mode:'whatif',title:'梦匣假设剧场',style:'素描怪诞志怪',
  skill:'英语假设句 · If… 与 would / could',
  help:'先看现实，再切到梦境。按照英文假设改一个条件，选出这个条件下的结果，再封存这一幕。',
  pairs:order,
  make([group,index],variant,id){
    const [condition,result,real,newCondition,foreign,realResult,newResult,foreignResult]=groups[group][(index+variant*2)%groups[group].length];
    const conditions=rotate([real,newCondition,foreign],(id+variant)%3);
    const outcomes=rotate([realResult,newResult,foreignResult],(id+variant+1)%3);
    const speech='If '+condition+', '+result+'.';
    return {real,realResult,conditions,outcomes,condition:conditions.indexOf(newCondition),outcome:outcomes.indexOf(newResult),
      prompt:[['zh-CN',articles[group]+(variant?' · 换情境回练':'')],['en',speech]],speech,
      hint:'逗号前的 If 部分说改变哪个条件。逗号后的 would 或 could 部分说改变后会怎样。这里的 '+forms[group]+' 用于假设。',
      explain:'梦境：'+newCondition+' → '+newResult+'。原句：'+speech};
  }
};
