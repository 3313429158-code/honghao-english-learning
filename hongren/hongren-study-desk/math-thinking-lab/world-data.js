const REGIONS=[
 {id:'detect',name:'信息侦探馆',sub:'识别条件与目标',icon:'🔎',land:'🏛️',pet:'寻踪狐',animal:'🦊',color:'#e7aa37',deep:'#9c5d0a',pale:'#fff0c3',skill:'审题与信息提取',method:'信息分类'},
 {id:'number',name:'数量关系研究所',sub:'用模型理解数量',icon:'⚖️',land:'⚗️',pet:'衡量狮',animal:'🦁',color:'#48b0a4',deep:'#176e68',pale:'#dbf8ee',skill:'数量关系',method:'方程思想'},
 {id:'geo',name:'图形探索岛',sub:'动手观察图形变化',icon:'📐',land:'🏝️',pet:'几何晶龟',animal:'🐢',color:'#8494eb',deep:'#4c54ac',pale:'#e7eaff',skill:'空间想象',method:'数形结合'},
 {id:'pattern',name:'规律发现森林',sub:'猜想、归纳与验证',icon:'🍃',land:'🌳',pet:'寻律龙',animal:'🐲',color:'#74b55d',deep:'#387c3c',pale:'#e6f6d5',skill:'规律归纳',method:'归纳推理'},
 {id:'reverse',name:'逆向思维迷宫',sub:'从结果倒推条件',icon:'🧩',land:'🏰',pet:'逆时兔',animal:'🐇',color:'#a18add',deep:'#6950af',pale:'#f0e5ff',skill:'逆向思考',method:'逆向思维'},
 {id:'logic',name:'逻辑推理城堡',sub:'有依据地推出结论',icon:'🗝️',land:'🗼',pet:'明理鸮',animal:'🦉',color:'#659ddc',deep:'#285b9c',pale:'#dfeeff',skill:'逻辑推理',method:'演绎推理'},
 {id:'life',name:'生活数学实验室',sub:'把真实问题变成数学',icon:'🛒',land:'🏘️',pet:'巧工熊',animal:'🐻',color:'#ed9675',deep:'#a64b31',pale:'#ffe9dd',skill:'实际建模',method:'最优化思维'},
 {id:'boss',name:'综合挑战竞技场',sub:'不提示方法，独立突破',icon:'🏆',land:'⛰️',pet:'星智龙',animal:'🐉',color:'#ebbd58',deep:'#976816',pale:'#fff3cc',skill:'知识迁移',method:'综合运用'}
];
const LEVELS=['直观理解','基础推理','多步思考','综合运用','挑战迁移'];
const Q=[];
function create(region,l,v,config){return {id:region.id+'-'+l+'-'+v,region:region.id,level:l,variant:v,method:region.method, ...config}}
function buildQuestion(r,l,v){
 const a=3+l+v,b=5+2*v+l,c=2+v, d=2+l;
 let o={},stem='',answer,options,explain,hints,kind='input',visual,reason;
 if(r.id==='detect'){
  const names=['书店','文具店','图书角'][v-1],price=a,qty=b,unit=c;
  const sets=[
   {stem:names+'里，每本练习册 '+price+' 元，买了 '+qty+' 本。一共有两个收银台。需要付多少钱？',opt:['每本 '+price+' 元','买了 '+qty+' 本','两个收银台','求付多少钱'],ans:[0,1],ex:price+' × '+qty+' = '+price*qty+' 元。收银台数量无关。'},
   {stem:'一本笔记本 '+a+' 元，比练习册贵 '+c+' 元。买 '+b+' 本练习册要多少钱？店内有 '+(b+1)+' 种笔。',opt:['笔记本 '+a+' 元','笔记本比练习册贵 '+c+' 元','买 '+b+' 本练习册','店内有 '+(b+1)+' 种笔'],ans:[0,1,2],ex:'先求练习册单价 '+a+' − '+c+'，再乘 '+b+'，共 '+(a-c)*b+' 元。'},
   {stem:'甲车每小时行 '+(a*10)+' 千米，乙车每小时行 '+(b*10)+' 千米，两车从同一点同时同向出发。'+c+' 小时后相距多远？道路有三个服务区。',opt:['甲车速度 '+a*10+' 千米/时','乙车速度 '+b*10+' 千米/时','同向同时且行驶 '+c+' 小时','3 个服务区'],ans:[0,1,2],ex:'同向距离差 = 速度差 × 时间 = '+Math.abs(a-b)*10*c+' 千米。'},
   {stem:'长方形花园长 '+(a+5)+' 米、宽 '+b+' 米。围绕花园一圈安装围栏，入口留 '+c+' 米不装。围栏每米 20 元。求需要安装多少米围栏？',opt:['长 '+(a+5)+' 米','宽 '+b+' 米','入口留 '+c+' 米','每米 20 元'],ans:[0,1,2],ex:'求长度不是价格，所以 20 元无关。长度 = 2×('+ (a+5)+'+'+b+')−'+c+' = '+(2*(a+5+b)-c)+' 米。'},
   {stem:'一家商店进货单价 '+(a*5)+' 元，标价 '+(a*8)+' 元，打八折售出 '+b+' 件。店里还有 20 件库存。求这批已售商品的总利润。',opt:['进货单价 '+a*5+' 元','标价 '+a*8+' 元及八折','已售 '+b+' 件','剩余 20 件库存'],ans:[0,1,2],ex:'实际售价 = 标价×0.8；总利润 = (实际售价−进价)×已售数量。库存无关。'}
  ];let s=sets[l-1];kind='multi';stem=s.stem;options=s.opt;answer=s.ans;explain=s.ex;hints=['先读最后一句，确定题目问的是什么。','只保留能帮助你直接计算目标的条件。','想一想：去掉某个条件，目标还能不能算出来？','需要 '+answer.length+' 条有效条件。','有效条件：'+answer.map(i=>options[i]).join('、')];reason='把每个条件和所求建立联系，不为题目中的每个数字都找一个算式。';
 }else if(r.id==='number'){
  let n=a+2,qty=l+2,extra=c+1,total=n*qty+extra;
  kind='balance';visual={qty,extra,total,min:0,max:Math.max(total,25)};answer=n;
  stem='天平左边有 '+qty+' 个相同的小箱子和 '+extra+' 个单位砝码，右边有 '+total+' 个单位砝码。每个小箱子的重量是多少？拖动滑块使天平平衡。';
  explain='设每个箱子重 x，'+qty+'x + '+extra+' = '+total+'。两边先减 '+extra+'，再除以 '+qty+'，x = '+n+'。';hints=['左右两边重量应该相等。','箱子的数量乘每箱重量，再加额外砝码。',qty+'x + '+extra+' = '+total,'先算 '+total+' − '+extra+'，再除以 '+qty,'每个箱子重 '+n];reason='等式两边同时减去同一个数，再除以同一个非零数。';
 }else if(r.id==='geo'){
  let w=4+v+l,h=3+v,tar=w*h; kind='geo';visual={height:h,max:w+7,start:3,target:tar}; answer=w;
  if(l===1){stem='绿色长方形的宽固定为 '+h+' 个单位。拖动滑块改变长，使面积等于 '+tar+' 平方单位。';explain='面积 = 长×宽，因此长 = '+tar+'÷'+h+' = '+w+'。';}
  else if(l===2){stem='长方形的宽固定 '+h+' 个单位，周长必须为 '+2*(w+h)+' 个单位。调整长。';explain='周长 = 2×(长+宽)，所以长 = '+2*(w+h)+'÷2−'+h+' = '+w+'。';}
  else if(l===3){stem='一块长方形原本长 '+(w-2)+'、宽 '+h+'。长度增加后，面积增加 '+2*h+'。调整到新长。';explain='增加的面积 = 增加的长×宽，因此增加 '+2*h+'÷'+h+'=2，新的长为 '+w+'。';}
  else if(l===4){stem='用长方形拼一个三角形：三角形的底等于长方形的长，高等于宽 '+h+'。三角形面积要为 '+tar/2+'，调整底长。';explain='三角形面积 = 底×高÷2，底 = '+tar/2+'×2÷'+h+' = '+w+'。';visual.triangle=true}
  else {stem='长方形原本宽 '+h+'，长未知。若把长增加 3，面积变为 '+(w+3)*h+'。请调整到原来的长。';explain='增加后的长 = '+(w+3)*h+'÷'+h+' = '+(w+3)+'，原长为 '+w+'。'}
  hints=['先观察宽不变时，长的变化会怎样影响面积和周长。','试着写出题目涉及的面积或周长公式。','把已知数代入，不要把面积当作长度。',explain.split('。')[0]+'。','目标长度为 '+w];reason='把文字条件转为图形上的长度、宽度，再使用对应公式。';
 }else if(r.id==='pattern'){
  let seq,goal;
  if(l===1){seq=[a,a+c,a+2*c,a+3*c];goal=a+4*c;explain='相邻两项都增加 '+c+'，下一项 = '+seq[3]+'+'+c+'。'}
  if(l===2){seq=[a,a*2,a*4,a*8];goal=a*16;explain='每一项是前一项的 2 倍，下一项 = '+seq[3]+'×2。'}
  if(l===3){seq=[a,a+1,a+4,a+9];goal=a+16;explain='先后增加 1、3、5，下次增加 7；下一项为 '+goal+'。'}
  if(l===4){seq=[a,a+b,a+b-c,a+2*b-c,a+2*b-2*c];goal=a+3*b-2*c;explain='交替加 '+b+'、减 '+c+'，下一步应加 '+b+'。'}
  if(l===5){seq=[a,a+c,a+c+b,a+c+b+b+c];goal=seq[3]+(2*b+c);explain='差依次为 '+c+'、'+b+'、'+(b+c)+'，后一差等于前两差之和，所以下一个差为 '+(2*b+c)+'。'}
  kind='pattern';visual={seq};answer=goal;stem='观察这些数字，写出按所示规律延续的下一个数。';hints=['比较相邻两项的变化。','是加减规律，还是倍数规律？','把每两个相邻数的差写下来。',explain,'下一个数是 '+goal];reason='先提出规律，再检查它能否解释所有已知项。本题按提示的预期规律作答。';
 }else if(r.id==='reverse'){
  const start=a+v, mult=l+1, add=b, sub=c;let ops=[{label:'× '+mult,fn:x=>x*mult},{label:'+ '+add,fn:x=>x+add},{label:'− '+sub,fn:x=>x-sub}].slice(0,l===1?1:l===2?2:3);
  const end=ops.reduce((x,o)=>o.fn(x),start);visual={ops:ops.map(x=>x.label),end};kind='reverse';stem='一个数经过下方机关依次运算后变成 '+end+'。请逆向推理，找出入口原数。';answer=start;
  explain='逆着机关的顺序，做相反的运算：'+ops.slice().reverse().map(o=>o.label.replace('×','÷').replace('+','±').replace('−','+').replace('±','−')).join('，')+'，得到 '+start+'。';hints=['从出口开始想。','最后一步的逆运算是什么？','逆序处理每个机关，乘除、加减相反。',explain,'入口原数为 '+start];reason='倒推时，运算顺序也要反过来。';
 }else if(r.id==='logic'){
  kind='order';let sequences=[
   ['设未知量 x','根据已知条件列等式','解方程求 x','代回题目检验'],
   ['明确三角形的底与高','写出三角形面积公式','代入底和高','检查面积单位'],
   ['确认题目中给出的平行关系','由平行线得到对应角相等','结合另一个相等角','判定两三角形相似'],
   ['确定商品原价','用折扣计算实际售价','用售价减去进价','计算利润率（利润÷进价）'],
   ['找出两组对边平行','判定四边形是平行四边形','验证一个内角为直角','判定为矩形']
  ];let variantWords=['请为解题过程排序。','将关键推理按依据出现的顺序排列。','把打乱的推理步骤拼回正确顺序。'];const otherSequences=[
 [['明确要求的总价','找出数量和单价','用单价乘数量求总价','检查货币单位'],['从题目确定未知的原数','把文字条件翻译成方程','求出方程的解','代回原条件检验']],
 [['确认矩形长与宽','将长度统一单位','将长与宽相乘','写出面积及平方单位'],['确定梯形的上底、下底与高','将上底与下底相加','用所得和乘高再除以 2','检查面积是否合理']],
 [['找两组对应的角','用已知平行关系推出第一组角相等','由公共角推出第二组角相等','根据两角相等判定相似'],['找出对应边和对应角','计算两组对应边的比值','验证夹角相等','判定三角形相似']],
 [['确定路程和速度','将各量的单位统一','用路程除以速度','判断所需时间'],['确认折后售价和进货价','用售价减进价得到每件利润','将单件利润乘销售数量','写出总利润及单位']],
 [['由对角线互相平分判定平行四边形','确认两条邻边相等','用邻边相等的平行四边形是菱形的判定','得出菱形结论'],['确认一组对边平行且相等','判定为平行四边形','验证对角线相等','判定为矩形']]
 ];options=v===1?sequences[l-1]:otherSequences[l-1][v-2];answer=[0,1,2,3];stem=variantWords[v-1];explain=options.join(' → ')+'。';hints=['先找起点：从已知条件或求解目标开始。','结论必须放在充分依据之后。','先找最确定的第一步，再看每一步依赖哪个条件。','第一步：'+options[0]+'；最后一步：'+options[3]+'。',explain];reason='确认每一个结论都有前面已经成立的依据。';
 }else if(r.id==='life'){
  kind='choice';let qty=a+2,price=4+v, base=qty*price,other=base+3;
  if(l===1){stem='你需要买 '+qty+' 支笔。A 店单价 '+price+' 元；B 店整包 '+qty+' 支共 '+other+' 元。选择更省钱的方案。';options=['A 店','B 店','一样便宜','无法比较'];answer=0;explain='A 店总价 '+base+' 元，B 店 '+other+' 元，所以 A 店省 '+(other-base)+' 元。';}
  if(l===2){let x=100+10*a;stem='同款商品原价 '+x+' 元，A 店八折，B 店直接减 '+(x*.2+5)+' 元，哪家便宜？';options=['A 店','B 店','一样便宜','条件不足'];answer=1;explain='A 店 '+x*.8+' 元，B 店 '+(x*.8-5)+' 元，B 店便宜 5 元。';}
  if(l===3){let x=qty+5;stem='游乐场卖两种票：A 方案每人 '+price+' 元；B 方案团体固定收费 '+(price*x)+' 元。'+x+' 人同行选哪种？';options=['A 方案','B 方案','价格相同','不能确定'];answer=2;explain='A 方案 '+x+'×'+price+' = '+price*x+' 元，B 方案同价。';}
  if(l===4){stem='进价 '+a*10+' 元、标价 '+a*15+' 元的商品打八折出售，售出 '+qty+' 件。总利润是多少元？';options=[String(a*2*qty),String(a*5*qty),String(a*12*qty),String(a*10*qty)];answer=0;explain='实际售价 = '+a*15+'×0.8 = '+a*12+'，每件利润 '+a*2+' 元，总利润 '+a*2*qty+' 元。';}
  if(l===5){let dist=(a+2)*12;stem='甲路线长 '+dist+' 千米，速度 12 千米/时；乙路线长 '+(dist-12)+' 千米，速度 10 千米/时。不考虑停留，哪条更快？';let ta=dist/12,tb=(dist-12)/10;options=['甲路线','乙路线','同样快','无法判断'];answer=ta<tb?0:ta>tb?1:2;explain='时间 = 路程÷速度。甲 '+ta+' 小时，乙 '+tb+' 小时，选择耗时更短的路线。';}
  hints=['题目要比较什么量？','统一单位和比较标准。','把两个方案或每件利润写成算式。',explain,'正确选项：'+options[answer]];reason='先明确目标，再把不同方案转化为同一个量进行比较。';
 }else {
  kind='input';
  if(l===1){stem='一个长方形长比宽多 '+c+' 米，周长是 '+(2*(2*a+c))+' 米。求面积。';answer=a*(a+c);explain='设宽为 x，2(x+x+'+c+')='+2*(2*a+c)+'，x='+a+'；长 '+(a+c)+'，面积 '+answer+'。';}
  if(l===2){stem='同一批书平均分给 '+b+' 人，每人 '+a+' 本；若改成 '+(b+1)+' 人，书不增加。总共有多少本书？';answer=a*b;explain='总量不随分组人数改变：'+a+'×'+b+' = '+answer+'。';}
  if(l===3){stem='小明购买 '+a+' 张成人票与 '+b+' 张学生票。成人票 '+(c*4)+' 元，学生票半价。他付出 '+(a*c*4+b*c*2+10)+' 元，应找回多少元？';answer=10;explain='成人 '+a+'×'+c*4+'，学生 '+b+'×'+c*2+'，合计 '+(a*c*4+b*c*2)+' 元，找回 10 元。';}
  if(l===4){let x=a, y=b;stem='长方形长 '+x+'、宽 '+y+'。如果长增加 2、宽减少 1，新的面积与原面积相差多少？（新面积减原面积）';answer=(x+2)*(y-1)-x*y;explain='新面积 ('+x+'+2)×('+y+'−1) − '+x+'×'+y+' = '+answer+'。';}
  if(l===5){stem='甲乙两人相向而行，两地相距 '+((a+b)*c)+' 千米，甲每小时 '+a+' 千米，乙每小时 '+b+' 千米。共同出发后几小时相遇？';answer=c;explain='相向而行每小时距离减少 '+a+'+'+b+' = '+(a+b)+' 千米，时间为 '+((a+b)*c)+'÷'+(a+b)+' = '+c+' 小时。';}
  hints=['先确定未知量。','观察已知条件之间的关系。','用图或式子表示，再求解。',explain,'结果为 '+answer];reason='检查每个条件是否被正确使用，并判断最后的答案是否合理。';
 }
 return create(r,l,v,{stem,answer,options,kind,visual,explain,hints,reason,title:LEVELS[l-1]+' · '+['基础情境','条件变式','迁移情境'][v-1]});
}
for(const r of REGIONS)for(let l=1;l<=5;l++)for(let v=1;v<=3;v++)Q.push(buildQuestion(r,l,v));
const BADGES=[];
const marks=['初识','探索','启明','巧思','精进','稳健','破局','闪耀','卓越','大师'];
const thresholds=[1,2,3,4,5,6,8,10,12,15];
for(const r of REGIONS)for(let i=0;i<10;i++)BADGES.push({id:'badge-'+r.id+'-'+i,name:r.pet+' · '+marks[i],icon:r.icon,color:r.color,tier:i,region:r.id,need:thresholds[i],description:'在'+r.name+'独立完成 '+thresholds[i]+' 道不同题目'});
const specials=[
 ['初次出发','🚩','completed',1],['勤学小队','📚','completed',5],['探险家','🧭','completed',10],['闪亮旅人','🌟','completed',20],['思维勇者','🛡️','completed',40],['远征大师','🏔️','completed',80],['全图通关','👑','completed',120],
 ['独立之星','💡','independent',1],['自主学者','🧠','independent',5],['思路达人','🔮','independent',15],['自主探索大师','🎓','independent',30],['独立思考王','💎','independent',60],
 ['勇敢纠错','🩹','corrected',1],['错题猎手','🎯','corrected',3],['耐心旅人','🪴','corrected',5],['成长奇迹','🦋','corrected',10],
 ['每日启航','☀️','days',1],['三日探索','🌙','days',3],['一周探索','🗓️','days',7],['月度探险','🪐','days',30]
];specials.forEach(([name,icon,metric,need],i)=>BADGES.push({id:'special-'+i,name,icon,metric,need,tier:i%10,color:['#f1bc61','#a4d6cc','#c2b2f4','#eea389'][i%4],description:({completed:'累计完成不同题目',independent:'无提示首答正确题目',corrected:'错题独立重练成功',days:'累计有学习记录的天数'})[metric]+' '+need}));
