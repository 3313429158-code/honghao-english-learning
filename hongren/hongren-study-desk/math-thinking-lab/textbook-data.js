// 2026 秋北师大版（2024 审定）六上：九单元原创同步练习。
// 目录参考：21世纪教育网 https://zy.21cnjy.com/26426758；https://libremath.cn/textbook/edition/beishida/liushang/。
// 不是教材原题；未核对学生实际书页。所有数据由明确的数学模型计算。
const ORIGINAL_BANK=Q.slice();
const UNITS=[
 {id:'u1',name:'分数除法',icon:'🍕',color:'#4da999',sub:'倒数、分数除法、运算理解'},
 {id:'u2',name:'圆',icon:'🎡',color:'#7199dc',sub:'圆的认识、周长、面积'},
 {id:'u3',name:'用字母表示（二）',icon:'🔠',color:'#9b86d9',sub:'数量关系、表达式、探索规律'},
 {id:'u4',name:'分数的应用',icon:'📏',color:'#e4ae51',sub:'单位“1”、部分与整体'},
 {id:'u5',name:'比的认识',icon:'🧃',color:'#75b76d',sub:'比、比值、化简、按比分配'},
 {id:'u6',name:'确定位置',icon:'🧭',color:'#5bafc0',sub:'数对、方向与距离、路线'},
 {id:'u7',name:'百分数的认识与应用（一）',icon:'🛍️',color:'#e38a77',sub:'百分数互化、百分率、生活应用'},
 {id:'u8',name:'观察物体（二）',icon:'🧱',color:'#8bb7ec',sub:'投影、积木、从不同方向观察'},
 {id:'u9',name:'数据的表示和分析（三）',icon:'📊',color:'#b19ad3',sub:'数据整理、统计图、分析与决策'}
];
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a);
const fr=(a,b)=>{let g=gcd(a,b);a/=g;b/=g;return b===1?String(a):a+'/'+b};
const dec=x=>Number(x.toFixed(8));
const T=[];
const topics={};
function put(u,k,v,region,topic,stem,answer,explain,opts={}){
 let kind=opts.kind||'input',method=opts.method||rByData(region).method;
 let hints=opts.hints||['先找题目要求的量，并圈出已知条件。','试着用图形、算式或语言表示数量关系。','本题关键：'+topic,'跟着关系式一步步计算：'+explain,'预期答案：'+(kind==='choice'?opts.options[answer]:kind==='grid'?'第 '+answer[0]+' 列，第 '+answer[1]+' 行':kind==='multi'?answer.map(i=>opts.options[i]).join('、'):String(answer))];
 let x={id:u+'-'+k+'-'+v,unit:u,topic,region,level:Math.min(5,Math.ceil(k/2)),variant:v,title:topic+' · '+('变式 '+v),kind,stem,answer,explain,hints,method,reason:opts.reason||'先理解关系，再独立列式或操作，最后检查结果。',...opts};
 T.push(x);(topics[u]??=new Set()).add(topic);
}
function rByData(id){return REGIONS.find(r=>r.id===id)}
const input=(u,k,v,r,t,s,a,e,opt={})=>put(u,k,v,r,t,s,a,e,opt);
const choice=(u,k,v,r,t,s,options,a,e,opt={})=>put(u,k,v,r,t,s,a,e,{kind:'choice',options,...opt});
const fracSlider=(u,k,v,r,t,s,a,total,e,opt={})=>put(u,k,v,r,t,s,a,e,{kind:'fraction',method:'数形结合',visual:{total,max:total,start:0},...opt});
for(let v=1;v<=5;v++){
 let a=v+2,b=v+4,k=v+1,den=2*(v+3),n=v+3;
 // 1
 choice('u1',1,v,'number','倒数',''+a+'/'+b+' 的倒数是什么？',[fr(b,a),fr(a,b),fr(1,b),String(a+b)],0,'分子、分母交换，倒数是 '+fr(b,a)+'。两个数相乘等于1。');
 fracSlider('u1',2,v,'number','分数除以整数','把 '+k+'/'+den+' 米彩带平均分给 '+k+' 人。在完整的 1 米彩带模型中涂出每人所得的部分。',1,den,k+'/'+den+' ÷ '+k+' = 1/'+den+'。',{hints:['把一米看作单位“1”。','先把彩带总长度分成相等的 '+den+' 份。','已有 '+k+' 份，平均分给 '+k+' 人。','每人恰好得到一小份。','涂出 1 份。']});
 input('u1',3,v,'reverse','整数除以分数',''+a+' ÷ (1/'+b+') 等于多少？',a*b,'除以 1/'+b+' 等于乘 '+b+'，得到 '+a*b+'。');
 input('u1',4,v,'number','分数除以分数',''+a+'/'+b+' ÷ (1/'+b+') 等于多少？',a,'每一份是 1/'+b+'，一共有 '+a+' 份，因此商是 '+a+'。');
 choice('u1',5,v,'detect','运算意义','有 '+a+' 升果汁，每杯装 1/'+b+' 升。应使用哪个算式求能装多少杯？',[a+' ÷ (1/'+b+')',a+' × (1/'+b+')',b+' ÷ '+a,a+' − 1/'+b],0,'求'+a+'中有多少个 1/'+b+'，用包含除。',{reason:'区分平均分和求其中包含多少份。'});
 input('u1',6,v,'pattern','连续计算',''+a+' ÷ (1/'+b+') ÷ '+b+' = ？',a,'从左往右，先乘 '+b+'，再除以 '+b+'，相互抵消。');
 choice('u1',7,v,'logic','商的大小',''+a+' ÷ ('+a+'/'+b+') 的结果与 '+a+' 比较怎样？',['大于 '+a,'等于 '+a,'小于 '+a,'不能确定'],0,'正数除以小于1的正分数，商比被除数大。');
 input('u1',8,v,'life','分数除法应用',''+a+' 米绳子，每段 1/'+b+' 米。一共可剪成多少段（不计损耗）？',a*b,a+' ÷ (1/'+b+') = '+a*b+' 段。',{method:'建模'});
 input('u1',9,v,'reverse','反求被除数','一个数除以 '+a+' 后等于 '+b+'/'+a+'，原数是多少？',b,'逆向运算，用商 '+b+'/'+a+' 乘除数 '+a+'，得到 '+b+'。');
 input('u1',10,v,'boss','综合分数除法','将 '+(a*b)+' 升水先平均分给 '+a+' 组，每组再用容量 1/'+k+' 升的小瓶装。每组可装多少瓶？',b*k,'先求每组 '+a*b+'÷'+a+'='+b+' 升，再计算 '+b+'÷(1/'+k+')='+b*k+' 瓶。');
 // 2
 let rad=v+2,dia=rad*2;
 put('u2',1,v,'geo','圆的认识','拖动滑块，画出直径为 '+dia+' 厘米的圆。',rad,'直径是半径的2倍，'+dia+'÷2='+rad+' 厘米。',{kind:'circle',visual:{max:15,start:1,label:'半径（厘米）',pi:3.14}});
 input('u2',2,v,'number','半径与直径','一个圆的半径是 '+rad+' 厘米，直径是多少厘米？',dia,'d=2r='+dia+' 厘米。');
 put('u2',3,v,'geo','周长与半径','使用 π≈3.14，调整圆的半径，使周长为 '+dec(2*3.14*rad)+' 厘米。',rad,'r=C÷(2π)='+rad+' 厘米。',{kind:'circle',visual:{max:15,start:1,label:'半径（厘米）',pi:3.14}});
 input('u2',4,v,'life','圆周长','车轮直径为 '+dia+' 分米，滚动一周前进多少分米？（π取3.14）',dec(dia*3.14),'车轮滚动一圈的距离就是圆周长。'+dia+'×3.14='+dec(dia*3.14)+' 分米。');
 input('u2',5,v,'geo','圆面积','圆形花坛的半径为 '+rad+' 米，面积是多少平方米？（π取3.14）',dec(rad*rad*3.14),'S=πr²=3.14×'+rad+'×'+rad+'='+dec(rad*rad*3.14)+' 平方米。',{visual:{type:'circleStatic',radius:rad}});
 choice('u2',6,v,'pattern','面积变化','将一个半径为 '+rad+' 厘米的圆的半径扩大到原来的2倍，面积变为原来的几倍？',['4倍','2倍','8倍','不变'],0,'面积与半径的平方成对应关系，2×2=4倍。',{visual:{type:'circleCompare',radius:rad}});
 input('u2',7,v,'life','圆环面积','圆形步道外半径 '+(rad+2)+' 米，内半径 '+rad+' 米，步道面积是多少平方米？（π取3.14）',dec(((rad+2)**2-rad**2)*3.14),'大圆面积减小圆面积：3.14×('+((rad+2)**2)+'−'+rad**2+')='+dec(((rad+2)**2-rad**2)*3.14)+' 平方米。',{visual:{type:'ring',radius:rad,outer:rad+2}});
 input('u2',8,v,'geo','半圆周长','半圆半径 '+rad+' 厘米，求整个半圆边界的长度（弧加直径，π取3.14）。',dec(3.14*rad+2*rad),'半圆弧长度 πr，还需加直径2r。');
 choice('u2',9,v,'detect','周长还是面积','给半径为 '+rad+' 米的圆形池塘围一圈栏杆，要求栏杆长度，应计算什么？',['圆的周长','圆的面积','半径的平方','圆的直径'],0,'围边求边界长度，不求占地面积。');
 input('u2',10,v,'boss','组合圆面积','一块边长 '+dia+' 米的正方形中画一个直径等于边长的最大圆。正方形内、圆外的面积是多少？（π取3.14）',dec(dia**2-rad**2*3.14),'正方形面积-'+ '圆面积：'+dia+'²−3.14×'+rad+'²='+dec(dia**2-rad**2*3.14)+' 平方米。');
 // 3
 choice('u3',1,v,'number','文字转字母式','甲有 x 本书，乙比甲多 '+a+' 本。乙有多少本？',['x + '+a,'x − '+a,a+'x','x ÷ '+a],0,'已知较小量，求多的量，用加法。');
 choice('u3',2,v,'reverse','逆向数量关系','甲有 x 元，是乙的 '+k+' 倍。乙有多少元？',['x ÷ '+k,k+'x','x − '+k,'x + '+k],0,'已知几倍量求一倍量，用除法。');
 choice('u3',3,v,'number','列式表示总量','买 '+a+' 支单价 x 元的笔和一块 '+b+' 元的橡皮，总价是多少？',[a+'x + '+b,(a+b)+'x','x + '+(a+b),a+'x − '+b],0,'笔的费用是 '+a+'x，加橡皮费用 '+b+'。');
 input('u3',4,v,'number','代入求值','当 x='+a+' 时，'+k+'x+'+b+' 的值是多少？',k*a+b,'把 x 换成 '+a+'，先乘再加。');
 choice('u3',5,v,'pattern','用字母表示规律','图形第1层有 '+a+' 个方块，第2层有 '+(2*a)+' 个，第3层有 '+(3*a)+' 个。第 n 层有多少个？',[a+'n','n + '+a,'n − '+a,'n ÷ '+a],0,'每层序号乘固定份数 '+a+'。');
 input('u3',6,v,'pattern','日历规律','日历上同一列相邻两个日期相差7。若上方日期是 '+a+' 日，下方两个星期后的日期是几日？',a+14,'沿同一列向下两格，增加 7×2=14。');
 choice('u3',7,v,'geo','用字母表示周长','长方形的长为 x 米、宽为 '+a+' 米，周长的表达式是？',['2(x + '+a+')','x + '+a,a+'x','2x + '+a],0,'长方形有两条长、两条宽。');
 input('u3',8,v,'logic','相同变化量','一条数列按每次增加 '+a+' 的规律排列，第一项是 '+b+'。第 '+k+' 项是多少？',b+(k-1)*a,'第一项之后需要增加 '+(k-1)+' 次。');
 choice('u3',9,v,'detect','识别等量关系','有 '+a+' 箱水果，每箱 x 千克，另外还有 '+b+' 千克。总重为 '+(a*k+b)+' 千克。哪个等式符合题意？',[a+'x + '+b+' = '+(a*k+b),a+' + x = '+(a*k+b),a+'x − '+b+' = '+(a*k+b),b+'x + '+a+' = '+(a*k+b)],0,'箱数乘每箱重量，再加另外的重量。');
 input('u3',10,v,'boss','数量关系综合','已知 '+a+'x + '+b+' 表示购买费用，若 x='+k+' 元，总价是多少元？',a*k+b,'代入 x，计算 '+a+'×'+k+'+'+b+'。');
 // 4
 let whole=(v+2)*(v+4),num=v+1,fd=v+4,part=(v+2)*num;
 choice('u4',1,v,'detect','单位“1”','一架书架有 '+whole+' 本书，故事书占全部图书的 '+num+'/'+fd+'。这里的单位“1”是什么？',['全部图书','故事书','剩余图书','分数的分子'],0,'“占全部图书的”说明全部图书是比较的标准。');
 fracSlider('u4',2,v,'number','部分与整体','故事书占全部的 '+num+'/'+fd+'。在模型中涂出故事书占的份数。',num,fd,'把总量平均分成 '+fd+' 份，故事书占 '+num+' 份。');
 input('u4',3,v,'number','已知整体求部分','有 '+whole+' 本书，故事书占 '+num+'/'+fd+'。故事书有多少本？',part,whole+'×'+num+'/'+fd+'='+part+' 本。',{visual:{type:'bar',total:fd,fill:num,whole}});
 input('u4',4,v,'reverse','已知部分求整体','故事书有 '+part+' 本，占全部的 '+num+'/'+fd+'。一共有多少本书？',whole,part+'÷('+num+'/'+fd+')='+whole+' 本。',{visual:{type:'bar',total:fd,fill:num,partial:part}});
 input('u4',5,v,'number','求另一个部分','有 '+whole+' 本书，其中故事书占 '+num+'/'+fd+'，其余都是科普书。科普书有多少本？',whole-part,whole+'−'+part+'='+ (whole-part)+' 本。');
 input('u4',6,v,'reverse','剩余反推总量','一桶水用去 '+num+'/'+fd+' 后剩 '+(whole-part)+' 升，原来多少升？',whole,'剩下的比例为 '+(fd-num)+'/'+fd+'，'+(whole-part)+'÷('+ (fd-num)+'/'+fd+')='+whole+' 升。');
 input('u4',7,v,'life','多几分之几','甲有 '+fd*4+' 元，乙比甲多 '+num+'/'+fd+'。乙有多少元？',fd*4+num*4,'以甲为单位“1”：'+fd*4+'×(1+'+num+'/'+fd+')='+ (fd*4+num*4)+' 元。');
 input('u4',8,v,'life','少几分之几','甲有 '+fd*5+' 元，乙比甲少 '+num+'/'+fd+'。乙有多少元？',fd*5-num*5,'以甲为标准：'+fd*5+'×(1−'+num+'/'+fd+')。');
 choice('u4',9,v,'logic','正向与逆向判断','小华有 '+part+' 张邮票，是小明的 '+num+'/'+fd+'。求小明的邮票数，哪个算式正确？',[part+' ÷ ('+num+'/'+fd+')',part+' × '+num+'/'+fd,part+' + '+num+'/'+fd,part+' − '+num+'/'+fd],0,'已知对应部分和分率，求单位“1”，用除法。');
 input('u4',10,v,'boss','连续分率','学校有 '+whole*2+' 本书，先取出总数的 '+num+'/'+fd+'，再取出这部分的一半，第二次取出多少本？',part,'第一次取出 '+part*2+' 本，第二次是它的一半 '+part+' 本。');
 // 5
 let r1=v+1,r2=v+2,m=v+3;
 choice('u5',1,v,'detect','比的意义','果汁有 '+r1+' 杯，水有 '+r2+' 杯。果汁与水的比是什么？',[r1+':'+r2,r2+':'+r1,r1+':'+(r1+r2),r2+':'+(r1+r2)],0,'前项是果汁，后项是水，顺序不能颠倒。');
 choice('u5',2,v,'number','化简比','把 '+(r1*m)+':'+(r2*m)+' 化为最简整数比。',[r1+':'+r2,r2+':'+r1,(r1*m)+':'+(r2*m),r1+':'+(r2+1)],0,'比的前项和后项同时除以 '+m+'。连续整数互质。');
 choice('u5',3,v,'number','求比值',''+r1+':'+r2+' 的比值是什么？',[fr(r1,r2),fr(r2,r1),String(r1+r2),String(r2-r1)],0,'比值是前项除以后项的结果。');
 put('u5',4,v,'life','按比例调配','配制饮料，原液与水的比为 '+r1+':'+r2+'。现在原液是 '+r1*m+' 杯，调整水量，使配比正确。',r2*m,'原液是 '+r1+' 份，每份 '+m+' 杯；水 '+r2+' 份，共 '+r2*m+' 杯。',{kind:'ratio',visual:{fixed:r1*m,max:r2*m+8,start:0}});
 input('u5',5,v,'number','求总份数','把 '+(r1+r2)*m+' 张卡片按 '+r1+':'+r2+' 分成两组，每份相当于多少张？',m,'总份数 '+(r1+r2)+'，'+(r1+r2)*m+'÷'+(r1+r2)+'='+m+'。');
 input('u5',6,v,'number','按比分配','把 '+(r1+r2)*m+' 元按 '+r1+':'+r2+' 分给甲、乙，乙应得到多少元？',r2*m,'总份数 '+(r1+r2)+'，每份 '+m+' 元；乙有 '+r2+' 份。');
 input('u5',7,v,'reverse','由部分求总量','红球与蓝球的比为 '+r1+':'+r2+'，红球有 '+r1*m+' 个，红球与蓝球共有多少个？',(r1+r2)*m,'先求每份 '+m+'，再乘总份数 '+(r1+r2)+'。');
 choice('u5',8,v,'logic','比例判断','哪个比与 '+r1+':'+r2+' 能组成比例？',[(r1*m)+':'+(r2*m),r1+':'+(r2+2),r2+':'+r1,(r1+1)+':'+(r2+3)],0,'两个比的比值相等，能组成比例。');
 input('u5',9,v,'life','比例缩放','做 '+r1+' 个蛋糕需要 '+r1*m+' 克面粉，做 '+r2+' 个同样的蛋糕，需要多少克？',r2*m,'每个蛋糕 '+m+' 克面粉，乘 '+r2+'。');
 input('u5',10,v,'boss','比例综合','篮球与足球的数量比为 '+r1+':'+r2+'，足球比篮球多 '+m+' 个。足球有多少个？',r2*m,'相差 '+(r2-r1)+' 份，也就是 '+m+' 个；足球有 '+r2+' 份。');
 // 6 数对和方向距离
 let gx=v+1,gy=7-v;
 put('u6',1,v,'geo','数对定位','在方格地图中点出数对 ('+gx+','+gy+') 表示的位置。', [gx,gy], '数对先表示列，再表示行。',{kind:'grid',visual:{size:8}});
 put('u6',2,v,'geo','向东移动','从 ('+gx+','+gy+') 向东移动1格，点击终点。',[gx+1,gy],'向东列数加1，行数不变。',{kind:'grid',visual:{size:8,origin:[gx,gy]}});
 put('u6',3,v,'reverse','向西移动','从 ('+gx+','+gy+') 向西移动1格，点击终点。',[gx-1,gy],'向西列数减1，行数不变。',{kind:'grid',visual:{size:8,origin:[gx,gy]}});
 put('u6',4,v,'geo','两步路线','从 ('+gx+','+gy+') 先向东1格，再向北1格，到哪里？',[gx+1,gy+1],'先改变列数，再改变行数。',{kind:'grid',visual:{size:8,origin:[gx,gy]}});
 choice('u6',5,v,'detect','方向与距离','描述从学校前往距学校 '+a+'00 米的图书馆位置，除了距离，还必需知道什么？',['相对于学校的方向','图书馆的层数','学校面积','道路颜色'],0,'指定参照点、方向与距离，才能确定位置。');
 input('u6',6,v,'number','地图距离','地图上每格表示100米，从 ('+gx+','+gy+') 沿同一行向东 '+k+' 格，实际走多少米？',100*k,'每格100米，'+k+'×100='+100*k+' 米。');
 put('u6',7,v,'reverse','反推起点','一个点向北1格后到达 ('+gx+','+gy+')，原来的位置在哪里？',[gx,gy-1],'北移行数加1，所以倒推行数减1。',{kind:'grid',visual:{size:8,origin:[gx,gy]}});
 input('u6',8,v,'life','路线总距离','小队先向东 '+a+'00 米，再向南 '+b+'00 米，沿这条路线一共走多少米？',(a+b)*100,'路线总长度等于两段路程之和。');
 choice('u6',9,v,'logic','相对方向','灯塔在码头的正东 '+a+'00 米处，那么码头在灯塔的什么方向？',['正西','正东','正北','正南'],0,'观察点交换，方向相反，距离不变。');
 put('u6',10,v,'boss','组合路线','从 ('+gx+','+gy+') 向西1格、向南1格、再向东2格，点击最后位置。',[gx+1,gy-1],'列：'+gx+'-1+2='+(gx+1)+'；行：'+gy+'-1='+(gy-1)+'。',{kind:'grid',visual:{size:8,origin:[gx,gy]}});
 // 7
 let pct=10*v+15,base=200+100*v,pv=base*pct/100;
 put('u7',1,v,'number','百分数意义','在百格图上涂出 '+pct+'%，拖动滑块调整格数。',pct,'100格代表整体，'+pct+'% 就是 '+pct+' 格。',{kind:'percent',visual:{max:100,start:0}});
 choice('u7',2,v,'number','百分数与小数互化',''+pct+'% 化成小数是多少？',[String(pct/100),String(pct/10),String(pct),String(pct/1000)],0,'百分数分母是100，除以100得到小数。');
 choice('u7',3,v,'pattern','百分数与分数互化',''+pct+'% 化成最简分数是什么？',[fr(pct,100),fr(100,pct),fr(pct,10),fr(1,pct)],0,'写成 '+pct+'/100 后约分。');
 input('u7',4,v,'life','合格率','检测100件产品，其中 '+pct+' 件合格。合格率是百分之多少？（直接输入百分号前的数字）',pct,pct+'÷100×100%='+pct+'%。');
 input('u7',5,v,'number','求一个数的百分之几','书店有 '+base+' 本书，其中 '+pct+'% 是故事书。故事书有多少本？',pv,base+'×'+pct+'%='+pv+' 本。');
 input('u7',6,v,'reverse','由部分求整体','故事书有 '+pv+' 本，占全部的 '+pct+'%。共有多少本？',base,pv+'÷'+pct+'%='+base+' 本。');
 input('u7',7,v,'life','营养含量','一包 '+base+' 克食品中，某营养成分占 '+pct+'%。这一成分有多少克？',pv,base+'×'+pct+'%='+pv+' 克。');
 input('u7',8,v,'life','储蓄中的百分数','本金 '+base+' 元，假设一年利率 '+v+'%，按一年单利计算，利息是多少元？（数学练习，不考虑税费）',base*v/100,base+'×'+v+'%='+base*v/100+' 元。');
 choice('u7',9,v,'logic','百分率辨析','班里 '+base/10+' 人，其中有 '+base/10+' 人出勤，出勤率是多少？',['100%','0%','50%',(v*10+5)+'%'],0,'全部人数都出勤，出勤人数÷总人数=1，即100%。');
 input('u7',10,v,'boss','百分数综合应用','一箱质量 '+base+' 克的水果，已取走 '+pct+'%，还剩多少克？',base-pv,'剩余比例 1−'+pct+'%，计算 '+base+'−'+pv+'='+ (base-pv)+' 克。');
 // 8 投影与积木：使用高度矩阵，按方向看每列/行的最大高度
 let cols=[[1,2+v%2,1],[v%3+1,1,0],[0,2,1+v%2]];
 let heightSum=cols.flat().reduce((s,x)=>s+x,0);
 let front=cols.map((_,i)=>Math.max(...cols.map(row=>row[i]))),side=cols.map(row=>Math.max(...row));
 let tops=cols.flat().filter(x=>x>0).length;
 const arrText=ar=>ar.join('、');
 input('u8',1,v,'geo','数积木总数','观察立体积木阵列，一共用了多少个小正方体？',heightSum,'把每个位置的高度相加，共 '+heightSum+' 个。',{visual:{type:'cubes',heights:cols}});
 input('u8',2,v,'geo','上方视图','从上面观察这个积木阵列，可以看到多少个被占用的小方格？',tops,'从上面看只关注哪些位置有积木，不重复数高度。',{visual:{type:'cubes',heights:cols}});
 choice('u8',3,v,'geo','正面视图','从正面由左到右观察，各列可见的最高格数是什么？',[arrText(front),arrText(front.map(x=>x+1)),arrText(front.map(x=>x+2)),arrText(front.map(x=>0))],0,'从正面看每一列的最高高度。',{visual:{type:'cubes',heights:cols}});
 choice('u8',4,v,'geo','侧面视图','从右侧按图示的前排到后排顺序观察，各排最高格数是什么？',[arrText(side),arrText(side.map(x=>x+1)),arrText(side.map(x=>x+2)),arrText(side.map(x=>0))],0,'每一排沿左右方向叠在一起，取该排的最大高度。',{visual:{type:'cubes',heights:cols}});
 input('u8',5,v,'number','最高积木','观察这座积木阵列，最高一摞由几个小立方体组成？',Math.max(...cols.flat()),'找出所有高度中的最大值。',{visual:{type:'cubes',heights:cols}});
 input('u8',6,v,'reverse','补充积木','图中的每个正数高度位置都加一块积木，新增积木多少块？',tops,'每个被占用的位置加1块，因此新增 '+tops+' 块。',{visual:{type:'cubes',heights:cols}});
 put('u8',7,v,'geo','搭积木目标','现在有 '+a+' 块积木，全部竖直叠成一摞。用滑块搭出所需高度。',a,'所有积木在同一位置竖直叠放，高度就是积木数量。',{kind:'stack',visual:{max:12,start:0}});
 input('u8',8,v,'logic','从正面推最少数量','某立体图形从正面看，左右两列最高高度分别为 '+a+' 和 '+b+'。至少需要多少个小正方体？',a+b,'可以把两列各搭一摞，至少 '+a+'+'+b+' 块。');
 choice('u8',9,v,'detect','观察方向','把 '+a+' 个相同积木竖直叠成一摞，从正上方看到几个正方形？',['1个',a+'个',(a+1)+'个','0个'],0,'正上方只有最顶层可见，各层位置重合。');
 input('u8',10,v,'boss','积木变化','在图中的每一摞最上方移去一个积木（有积木的位置各移一个），还剩多少个？',heightSum-tops,'原来 '+heightSum+' 块，有 '+tops+' 摞，各移一个，剩 '+(heightSum-tops)+' 块。',{visual:{type:'cubes',heights:cols}});
 // 9 数据
 let data=[v+3,v+8,v+5,v+10],ds=data.reduce((s,x)=>s+x,0);
 const chart={type:'chart',labels:['周一','周二','周三','周四'],values:data};
 input('u9',1,v,'number','读统计图','图中记录四天读书数量，周二读了多少本？',data[1],'读取“周二”对应的柱形高度。',{visual:chart});
 input('u9',2,v,'number','数据总量','四天总共读了多少本书？',ds,'四个数量相加：'+data.join('+')+'='+ds+'。',{visual:chart});
 input('u9',3,v,'number','平均数','四天平均每天读多少本书？',ds/4,'总量 '+ds+' 除以4。',{visual:chart});
 choice('u9',4,v,'pattern','最大值','哪一天读书最多？',['周一','周二','周三','周四'],3,'最高的柱形对应周四。',{visual:chart});
 input('u9',5,v,'number','数据差值','周四比周一多读多少本？',data[3]-data[0],data[3]+'−'+data[0]+'='+ (data[3]-data[0])+' 本。',{visual:chart});
 choice('u9',6,v,'detect','统计图选择','如果记录 '+(v+3)+' 个月气温，想观察气温随月份变化的趋势，优先选哪种统计图？',['折线统计图','扇形统计图','百格图','线段图'],0,'折线图能直观呈现连续时间内的变化。');
 choice('u9',7,v,'logic','统计图选择','调查 '+(v+20)+' 人喜欢的运动类别，若想比较各类别的人数多少，优先选择哪种图？',['条形统计图','折线统计图','数轴','天平'],0,'条形图适合比较不同类别的数量。');
 input('u9',8,v,'life','扇形图占比','调查100人，喜欢游泳的有 '+pct+' 人。游泳人数占百分之多少？（输入百分号前数字）',pct,pct+'÷100×100%='+pct+'%。',{visual:{type:'pie',percent:pct}});
 put('u9',9,v,'pattern','构建数据图','图中周四的读书数量需要调整成 '+(data[3]+2)+' 本，请拖动滑块修正它。',data[3]+2,'根据新记录直接调整周四的数据。',{kind:'chartAdjust',visual:{type:'chart',labels:chart.labels,values:data,max:data[3]+5,start:data[3]}});
 input('u9',10,v,'boss','数据决策','计划四天读书共 '+(ds+5)+' 本，目前周一至周三已读 '+(ds-data[3])+' 本。周四应读多少本才能完成计划？',data[3]+5,'目标总数减去前三天总数：'+(ds+5)+'−'+(ds-data[3])+'='+ (data[3]+5)+'。',{visual:{type:'chart',labels:chart.labels.slice(0,3),values:data.slice(0,3)}});
}
// Optional life-math extension, deliberately labelled rather than claiming textbook chapter pages.
for(let v=1;v<=5;v++){
 const cost=60+20*v,mark=200+50*v,rate=10+5*v,actual=mark*(100-rate)/100;
 input('u7',11,v,'life','折扣与降价（拓展）','商品标价 '+mark+' 元，降价 '+rate+'% 后实际售价是多少元？',actual,mark+'×(1−'+rate+'%)='+actual+' 元。');
 input('u7',12,v,'life','进价售价利润（拓展）','一件商品进价 '+cost+' 元，售价 '+cost*1.25+' 元，利润率是百分之多少？（输入百分号前的数字）',25,'先求利润 '+cost*1.25+'−'+cost+'='+cost*.25+' 元，再用利润÷进价×100%=25%。');
 const salesBase=200+100*v; input('u7',13,v,'number','增长与减少（拓展）','商店上月卖出 '+salesBase+' 件商品，本月比上月增加 '+rate+'%。本月卖出多少件？',salesBase*(100+rate)/100,salesBase+'×(1+'+rate+'%)='+salesBase*(100+rate)/100+' 件。');
 input('u7',14,v,'reverse','反求原价（拓展）','某商品降价 '+rate+'% 后售价 '+actual+' 元，原价是多少元？',mark,'现价是原价的 '+(100-rate)+'%，用 '+actual+'÷'+(100-rate)+'%='+mark+' 元。');
}
Q.push(...T);
