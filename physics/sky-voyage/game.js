const app=document.querySelector('#app'),box=document.querySelector('#box')
const shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
const uniq=a=>[...new Set(a)],sum=a=>a.reduce((p,c)=>p+c,0)
const icons={
star:'<path fill="#ffce37" stroke="#d98910" stroke-width="1.7" d="M16 2 20.7 11 30 12.7 23.4 20 24.8 29 16 24.6 7.2 29 8.6 20 2 12.7 11.3 11Z"/><path fill="#fff5bc" d="m16 6 1 7-9 2 5-2Z"/>',
logo:'<circle cx="16" cy="16" r="14" fill="#116ea9" stroke="#f9b234" stroke-width="2.5"/><circle cx="16" cy="16" r="11" stroke="#fff"/><path fill="#ffbd27" d="M16 4 19 13 28 16 19 19 16 28 13 19 4 16 13 13Z"/><path fill="#fff" d="M25 6 19 19 7 26 13 13Z"/><path fill="#ff694d" d="M25 6 19 19 13 13Z"/><circle cx="16" cy="16" r="2" fill="#124475"/>',
book:'<path fill="#177fbd" d="M2 6Q9 4 16 8Q23 4 30 6V27Q22 25 16 29Q10 25 2 27Z"/><path fill="#fff5c4" stroke="#216692" d="M4 3Q11 2 16 6Q21 2 28 3V23Q22 22 16 26Q10 22 4 23ZM16 6V25"/><path stroke="#d29650" stroke-width="2" d="M7 9 13 10M7 14 13 15M19 10 25 9M19 15 25 14"/>',
chart:'<rect x="3" y="15" width="7" height="14" rx="2" fill="#24bfb5"/><rect x="13" y="4" width="7" height="25" rx="2" fill="#2684db"/><rect x="23" y="10" width="7" height="19" rx="2" fill="#ffac22"/>',
off:'<path fill="#25678f" d="M2 12H8L16 5V27L8 20H2Z"/><path stroke="#25678f" stroke-width="3" d="m21 12 8 8m0-8-8 8"/>',
on:'<path fill="#25678f" d="M2 12H8L16 5V27L8 20H2Z"/><path stroke="#25678f" stroke-width="3" d="M21 11Q26 16 21 21M25 6Q34 16 25 26"/>',
bolt:'<path fill="#ffcb2a" stroke="#f28c10" stroke-width="1.8" d="M16 2 4 19H14L10 30 28 11H18L23 2Z"/>',
puzzle:'<path fill="#37bfa9" stroke="#087f80" stroke-width="1.5" d="M4 8H12C8-1 24-1 20 8H27V15C18 11 18 26 27 22V29H19C23 20 8 20 12 29H4V22C13 26 13 11 4 15Z"/>',
monster:'<path fill="#b191ff" stroke="#6346ac" stroke-width="1.6" d="M6 10 3 2 12 7Q16 5 20 7L29 2 26 10Q36 28 16 29Q-4 28 6 10Z"/><circle cx="11" cy="15" r="4" fill="white"/><circle cx="21" cy="15" r="4" fill="white"/><path stroke="#332866" stroke-linecap="round" stroke-width="3" d="M12 15v1m8-1v1m-7 7q3-3 6 0"/>',
close:'<path stroke="#204766" stroke-width="3" d="m7 7 18 18M25 7 7 25"/>',
map:'<path fill="#55ceac" stroke="#167c78" stroke-width="1.8" d="M2 6 11 3 21 7 30 4V26L21 29 11 25 2 28ZM11 3V25M21 7V29"/><path stroke="#fff" stroke-width="2.5" stroke-dasharray="3 2" d="M5 19Q12 8 17 17T27 11"/>',
play:'<path fill="#643709" d="M7 6Q7 2 11 4L28 14Q31 16 28 18L11 28Q7 30 7 26Z"/>'}
function ic(i,cls=''){return '<svg aria-hidden="true" viewBox="0 0 32 32" fill="none" class="ico '+cls+'">'+icons[i]+'</svg>'}
const stars=(n,size='mini')=>'<span class="st">'+[1,2,3].map(i=>ic('star',size+(i>n?' off':''))).join('')+'</span>'
let db={stars:{},wrong:{},stat:{},sound:false,best:0,last:0,guide:0},local=true
try{Object.assign(db,JSON.parse(localStorage.getItem('phySky1')))}catch{local=false}
function save(){try{localStorage.setItem('phySky1',JSON.stringify(db))}catch{local=false}}
let zone=db.last,game,timer,audio
function sound(good=true){if(!db.sound)return;try{audio??=new AudioContext();audio.resume();let a=audio.createOscillator(),v=audio.createGain(),t=audio.currentTime;a.connect(v);v.connect(audio.destination);a.frequency.setValueAtTime(good?740:220,t);a.frequency.exponentialRampToValueAtTime(good?1060:130,t+.12);v.gain.setValueAtTime(.05,t);v.gain.exponentialRampToValueAtTime(.001,t+.18);a.start();a.stop(t+.2)}catch{}}
function show(html){clearInterval(timer);box.close();app.innerHTML=html;window.scrollTo(0,0)}
function dialog(title,html){box.innerHTML='<div class="row between"><h2>'+title+'</h2><button class="round" aria-label="关闭" onclick="box.close()">'+ic('close')+'</button></div>'+html;box.showModal();box.scrollTop=0}
box.onclick=e=>{if(e.target===box){let r=box.getBoundingClientRect();if(e.clientX<r.x||e.clientX>r.right||e.clientY<r.y||e.clientY>r.bottom)box.close()}}
const earned=z=>sum(levels.map((_,l)=>db.stars[z+'-'+l]||0)),total=()=>sum(islands.map((_,i)=>earned(i))),mistakes=()=>Object.keys(db.wrong)
const pos=i=>[0,50,100,100,50,0][i]+'% '+(i<3?'0%':'100%')
function home(){
show(`<div class="world"><header><div class="brand">${ic('logo','big')}<div><h1>物理奇航</h1><small>九年级 · 热学与电学</small></div></div><div class="nav"><button title="公式图鉴" aria-label="公式图鉴" onclick="book()">${ic('book')}公式图鉴</button><button title="学习记录" aria-label="学习记录" onclick="stats()">${ic('chart')}学习记录</button></div><div class="tool"><span class="pill">${ic('star')}${total()} / 126</span><button aria-label="切换音效" class="round" onclick="db.sound=!db.sound;save();sound();home()">${ic(db.sound?'on':'off')}</button></div></header>
<div class="atlas"><div class="map">${islands.map((name,i)=>`<button style="--x:${[16.6,49.6,83.6,83.6,49.6,16.6][i]}%;--y:${i<3?1:49}%;--pos:${pos(i)}" class="isle ${zone===i?'current':''}" onclick="select(${i})"><span class="plaque"><b>${i+1}</b>${name}</span><span class="count">${ic('star','mini')}${earned(i)} / 21</span></button>`).join('')}</div>
${[[11,7],[41,-5],[75,1],[40,54],[9,36]].map(([x,y])=>`<i class="halo" style="--x:${x}%;--y:${y}%"></i>`).join('')}
${Array.from({length:38},(_,i)=>`<i class="spark" style="--x:${(i*37+2)%98}%;--y:${(i*47+5)%96}%;--d:-${i*.37}s"></i>`).join('')}</div>
<footer><div class="row">${[['bolt','闪电挑战','60 秒限时答题','speed()'],['puzzle','公式拼装','拼出完整等式','puzzle()'],['monster','错题怪兽','待消灭 '+mistakes().length+' 只','wrong()']].map(([i,n,s,f])=>`<button class="quick row" onclick="${f}">${ic(i)}<span>${n}<small>${s}</small></span></button>`).join('')}</div><button class="btn play gold" onclick="select(zone)">${ic('play')}${total()?'继续闯关':'开始闯关'}</button></footer></div>`)
}
function page(title,h,back='home()',label='地图'){show(`<div class="page"><div class="bar"><button class="row" onclick="${back}">${ic('map','mini')}${label}</button><h2>${title}</h2><button onclick="book()" class="row">${ic('book','mini')}图鉴</button></div><div class="panel">${h}</div></div>`)}
function select(z){
zone=db.last=z;save()
page('选择关卡',`<div class="poster" style="--pos:${[0,50,100,100,50,0][z]}% ${z<3?17:77}%"><h2>${islands[z]}</h2><p>${desc[z]}</p><div class="row">${ic('star')}${earned(z)} / 21</div></div><div class="row between wrap" style="margin-bottom:18px"><b>任选一关出发</b><div class="row">${['引导练习','独立作答'].map((t,i)=>`<button class="${db.guide===i?'active':'quiet'}" onclick="db.guide=${i};select(zone)">${t}</button>`).join('')}</div></div>${z===3?meterLink():''}<button class="row tour" onclick="tour()">${ic("logo")}情景连练 <small>读条件、选公式、算结果</small></button><div class="modes">${levels.map((l,i)=>`<button class="mode" onclick="start(${i})"><b>${i+1}</b><span>${l}<small style="display:block">${i===6?chains[z][0]:['认符号和名称','区分物理量和单位','圈出题干线索','选出直接可用的公式','换一个未知量','换算后再代入'][i]}</small></span>${stars(db.stars[z+'-'+i]||0)}</button>`).join('')}</div><p class="tip">${db.guide?'独立作答不标关键词。综合题先独立求出最终结果，再逐步核对。':'引导练习会标出已知数值，综合题逐步记录结果。'} 正确率达到 60%、80%、100% 各得一颗星，保留最高成绩。</p>`)
}
function book(tab=0){dialog('公式图鉴',`<div class="row wrap end">${['字母与单位','热学','电路','电功与电热'].map((s,i)=>`<button class="${tab===i?'blue':'quiet'}" onclick="book(${i})">${s}</button>`).join('')}</div>`+(tab===3?meterLink():'')+(tab===0?`<table class="book"><tr><th>符号</th><th>物理量</th><th>常用单位</th></tr>${units.map(([s,n,u,c])=>`<tr><td><b>${s}</b></td><td>${n}</td><td>${u} · ${c}</td></tr>`).join('')}</table><p>W = Pt 中，左边 W 是电功。1000 W 中，右边 W 是瓦特。热学的 Δt 是温差，电学的 t 是时间。燃气按体积计的热值单位为 J/m³。</p>`:rules.map(([f,w],i)=>(tab===1?i<5:tab===2?i>=5&&i<16:i>=16)?`<div class="entry"><b>${f}</b><p>${w}</p></div>`:'').join('')))}
function stats(){dialog('学习记录',`<p class="tip">${local?'进度仅保存在当前浏览器。':'当前浏览器无法保存，关闭后进度会丢失。'} 闪电挑战最高答对 ${db.best} 题。</p><table class="book"><tr><th>岛屿</th><th>闯关答对 / 已答</th><th>星星</th></tr>${islands.map((s,i)=>{let a=levels.map((l,j)=>db.stat[i+'-'+j]||[0,0]);return `<tr><td>${s}</td><td>${sum(a.map(x=>x[0]))} / ${sum(a.map(x=>x[1]))}</td><td>${earned(i)} / 21</td></tr>`}).join('')}</table>${location.protocol==="file:"?"":'<button class="quiet" style="margin-bottom:20px" onclick="offline(this)">下载离线版</button>'}<h3>各项正确率</h3>${levels.map((l,j)=>{let a=islands.map((s,i)=>db.stat[i+'-'+j]||[0,0]),n=sum(a.map(x=>x[1])),p=n?Math.round(sum(a.map(x=>x[0]))*100/n):0;return `<div class="row between">${l}<b>${n?p+'%':'未练习'}</b></div><div class="track"><i style="width:${p}%"></i></div>`}).join('')}<button class="blue" onclick="wrong()">复习错题 · ${mistakes().length}</button>`)}
function make(id,q,a,b,why,extra={}){return {id,q,a,opts:[a,...b],why,...extra}}
function bank(z,l){
if(l<2)return scope[z].map(i=>{let [s,n,u,c,w]=units[i],rev=l===0&&Math.random()<.45,key=l?2:rev?0:1,a=units[i][key],others=shuffle(uniq(units.map(v=>v[key])).filter(x=>x!==a)).slice(0,3)
return make(l+'u'+i,l?'这个物理量的'+(i===5?'单位情况':'常用单位')+'是？':rev?'通常用哪个字母表示？':'在'+(i<=5||i===12?'热学':'电学')+'中表示什么？',a,others,n+'用 '+s+' 表示，'+u+'（'+c+'）。'+w,{symbol:l||rev?n:s,topic:n})})
if(l===2||l===3||l===7)return scenes.filter(x=>z===5||z===x.z).map(x=>{let [a,r,b]=rules[x.r],ex={sid:x.id,scene:x.s,name:x.name,z:x.z,topic:l===2?x.name:a,calc:x.calc}
if(l===7){let [target,answer,...others]=links[x.id].slice(-5);return make('r'+x.id,'求 '+target+'，哪一项的数值和单位都正确？',answer,others,a+'，'+x.calc+'。',{...ex,calc:null})}
return l===2?make('s'+x.id,x.q,x.a,[x.b,x.c,x.d],x.why+'。',{...ex,next:a+'。'+r}):make('f'+x.id,'根据题目所给条件，哪个公式可以直接用？',a,b.split('|'),r,ex)})
if(l<6)return (l===4?change:conv).map(([eq,k,a,b,w],i)=>make(l+'v'+i,l===4?'把 '+k+' 单独放在左边，右边是什么？':eq+' 等于多少 '+k+'？',a,b.split('|'),w+(l===4?' '+k+' = '+a+'。':'，所以 '+eq+' = '+a+' '+k+'。'),{symbol:l===4?eq:'',topic:eq})).filter((x,i)=>z===5||Math.floor(i/4)===z)
let [name,scene,steps]=chains[z];return steps.map(([q,a,b,c,d,w],i)=>make('c'+z+'-'+i,q,a,[b,c,d],w,{scene,name,z,topic:name}))
}
function tour(){
let list=scenes.filter(x=>zone===5||x.z===zone)
dialog('情景连练','<p class="tip">选一个场景连续答三题，最后核对数值和单位。</p><div class="choices">'+list.map(x=>'<button onclick="trip('+x.id+')">'+x.name+'</button>').join('')+'</div>')}
function trip(id){run([2,3,7].map(l=>bank(5,l)[id]),'情景连练',-1,'trip')}
function connect(x){
if(x.sid==null)return ''
let a=links[x.sid]
return '<div class="notes">'+[...a.slice(0,-5),'求 '+a.at(-5)].map((v,i)=>'<span class="note" style="animation-delay:'+i*.14+'s">'+v+'</span>').join('')+'</div>'}
function start(l){let a=bank(zone,l)
if(l!==6)a=shuffle(a).slice(0,8)
else if(db.guide){let last=a.pop();a.unshift({...last,q:'先独立完成整道题，选出最终结果。',defer:true})}
run(a,levels[l],l)}
function run(a,title,l=-1,type='normal'){game={a,title,l,type,i:0,score:0,log:[],locked:false};render()}
function visual(x){
let z=x.name==='电热水壶'?5:x.z,stage=''
const meter=`<path d="M35 94A65 65 0 0 1 165 94Z" fill="#fffbea" stroke="#16517b" stroke-width="5"/>${Array.from({length:11},(_,i)=>`<path d="M100 35v${i%5?6:11}" stroke="#235071" stroke-width="2.5" transform="rotate(${i*16-80} 100 94)"/>`).join('')}<path d="M100 94V45" stroke="#fa5836" stroke-width="4"><animateTransform attributeName="transform" type="rotate" values="-48 100 94;32 100 94;29 100 94;29 100 94;-48 100 94" dur="5s" repeatCount="indefinite"/></path><circle cx="100" cy="94" r="7" fill="#175175"/>`
if(z===0||z===5){
let fuel=/酒精炉|燃气灶|木炭烤炉/.test(x.name),cool=/放凉|暖气/.test(x.name)
stage=`<ellipse cx="99" cy="119" rx="69" ry="7" fill="#a6d6e8"/>${fuel?'<path fill="#ff8739" d="M58 104Q35 75 70 44Q65 76 82 53Q102 23 90 7Q131 18 130 67L146 47Q165 101 121 110Z"/><path class="pulse" fill="#ffec78" d="M86 109Q60 91 99 53Q96 85 115 73Q141 98 109 111Z"/><rect x="40" y="108" width="120" height="12" rx="6" fill="#735342"/>':`<path d="M129 47Q184 41 165 78Q159 87 137 89" fill="none" stroke="#195075" stroke-width="10"/><path d="M63 40H130L144 99Q145 112 130 112H59Q46 111 47 97L57 63 34 42H53Z" fill="#fff" stroke="#216282" stroke-width="4"/><path d="M59 68Q78 62 96 68T131 68L139 99Q140 107 128 107H63Q51 107 52 99Z" fill="#53caeb"/>${[65,79,92,102,118].map((cx,i)=>`<circle cx="${cx}" cy="96" r="3" fill="#fff"><animate attributeName="cy" values="96;71" dur="1.8s" begin="-${i*.4}s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;.8;0" dur="1.8s" begin="-${i*.4}s" repeatCount="indefinite"/></circle>`).join('')}<path d="M61 36H130M88 29H102" stroke="#195075" stroke-width="8" stroke-linecap="round"/><path d="M54 115H137" stroke="${cool?'#387db0':'#ff753b'}" stroke-width="10" stroke-linecap="round"/><g class="steam" stroke="#fff" stroke-width="5" fill="none"><path d="M36 36Q26 28 35 21T35 8M47 31Q41 25 50 17"/></g>`}
<rect x="9" y="17" width="12" height="85" rx="6" fill="white" stroke="#28769e" stroke-width="3"/><circle cx="15" cy="103" r="10" fill="#ff6547" stroke="#fff" stroke-width="3"/><path d="M15 103V30" stroke="#ff6547" stroke-width="6" stroke-linecap="round" pathLength="100" stroke-dasharray="100"><animate attributeName="stroke-dashoffset" values="${cool?'0;70;70':'70;0;0'}" dur="5s" repeatCount="indefinite"/></path>`
}else if(z===1){
let par=x.scene.includes('并联'),path=par?'M94 110H20V20H180V110H106 M20 66H180':'M94 110H20V44H180V110H106'
stage=`<path d="${path}" fill="none" stroke="#25587c" stroke-width="5"/><path class="wire" d="${path}" fill="none" stroke="#ffda4d" stroke-width="4"/><path d="M94 92V128M106 100V120" stroke="#165071" stroke-width="5"/>${(par?[[100,20],[100,66]]:[[61,44],[139,44]]).map(([a,b])=>`<g transform="translate(${a} ${b})"><rect x="-23" y="-12" width="46" height="24" fill="#fff4bc" stroke="#16486c" stroke-width="4"/><rect class="pulse" x="-19" y="-9" width="38" height="18" fill="#ffbf33"/></g>`).join('')}`
}else if(z===2)stage=meter
else if(z===3)stage=`<rect x="33" y="8" width="134" height="114" rx="14" fill="#1c557d"/><rect x="39" y="13" width="122" height="97" rx="12" fill="#fff"/><rect x="49" y="24" width="102" height="44" rx="6" fill="#c7e6ce"/><text x="100" y="52" fill="#165676" font-size="21" text-anchor="middle" font-weight="800">kW·h</text><circle cx="65" cy="88" r="9" fill="#fc4d35"><animate attributeName="opacity" values="1;.1;.1;1" dur="1.3s" repeatCount="indefinite"/></circle><path stroke="#296585" stroke-width="4" d="M90 86h50M90 94h30"/>`
else stage=`<rect x="13" y="40" width="174" height="75" rx="16" fill="#18476a"/><rect x="21" y="47" width="158" height="60" rx="10" fill="#662f40"/>${[42,95,145].map(i=>`<path class="steam" d="M${i} 37q-9-7 0-14t0-14" fill="none" stroke="#fc8d53" stroke-width="5"/>`).join('')}<path class="pulse" stroke="#ffae47" stroke-linejoin="round" stroke-width="7" fill="none" d="M26 77h11l9-19 13 38 14-38 13 38 14-38 13 38 14-38 13 38 13-38 10 19h10"/>`
return `<svg class="visual" aria-hidden="true" viewBox="0 0 200 132">${stage}</svg>`
}
const current=()=>game.a[game.i]
function meterFor(x){
  if(x.name==='电能表闪灯')return 3200
  if(x.name==='查电能表'||x.topic==='0.5 kW·h')return 3000
}
function render(){
let g=game,x=current(),speed=g.type==='speed',normal=g.type==='normal'||g.type==='trip',chain=g.l===6
g.locked=false;g.order=shuffle(x.opts)
let guide=!db.guide&&normal,notes=chain&&guide?g.log.map(({x},i)=>'<span class="note">'+(i+1)+' · '+x.a+'</span>').join(''):''
page(normal?islands[zone]+' · '+g.title:g.title,`<div class="row between"><b class="badge">${speed?'<span id="time">60</span> 秒':(chain?'步骤 ':'第 ')+(g.i+1)+' / '+g.a.length}</b><b id="score">答对 ${g.score} 题</b></div><div class="track"><i id="fill" style="width:${speed?100:g.i/g.a.length*100}%"></i></div>
${x.scene?`<div class="scene">${visual(x)}<div><strong>${x.name}</strong>${guide?x.scene.replace(/\d+(?:\.\d+)?(?:×10⁷)?\s*(?:kW·h|kW|kJ|kg|mA|Ω|℃|m³|J\/\(kg·℃\)|J\/kg|J\/m³|J|W|V|A|s|min|h|g)?/g,v=>'<mark>'+v+'</mark>'):x.scene}</div></div>`:''}
${!speed && guide && meterFor(x)?meterLink(meterFor(x),true):''}
${notes?'<div class="notes">'+notes+'</div>':''}
${x.symbol?'<div class="symbol" style="font-size:'+(x.symbol.length>3?'29':'52')+'px">'+x.symbol+'</div>':''}
<h2 class="question">${x.q}</h2><div class="opts ${g.order.some(v=>v.length>8)?'long':''}">${g.order.map((v,i)=>`<button class="opt" onclick="pick(${i})"><b>${'ABCD'[i]}</b><span>${v}</span></button>`).join('')}</div><div id="result" aria-live="polite"></div>
<div class="foot" id="foot"><small>${speed?'答题后自动切换':normal?(guide?'引导练习':'独立作答'):'连续答对 3 次消灭怪兽'}</small>${speed?'<button onclick="finish()">结束挑战</button>':guide?'<button class="quiet" onclick="hint()">想一想</button>':''}</div>`,normal?'select(zone)':'home()',normal?'选关':'地图')
if(speed){document.querySelector('.bar button:last-child').remove();timer=setInterval(tick,150);tick()}
}
function hint(){let x=current();let clue=game.type==='trip'?['先读单位，再看它描述的是哪个量。','把条件写成字母，再看问题要找哪个量。','先检查单位，再代入刚才选出的公式。'][game.i]:['注意字母的大小写。换个方向，想想它在哪个公式里出现。','先分清描述的是能量，还是能量变化的快慢。','先读最后一句，找出所求。再把数字和它后面的单位一起读。','先找等号左边要写什么。右边的每个量，题目都直接给了吗？','想让某个量单独留下，就在等式两边做相同的运算。','从大单位变到小单位，数值要变大。先写出两个单位之间的进率。','把已经算出的结果写下来，看看哪个量还缺条件。'][game.l]
document.querySelector('#foot').innerHTML='<p class="badge">'+clue+'</p>'}
function track(x,ok){
if(!ok)db.wrong[x.id]={x:db.wrong[x.id]?.x||x,n:0}
else if(db.wrong[x.id]&&++db.wrong[x.id].n>=3)delete db.wrong[x.id]
save()}
function diagnose(x,v){
if(x.sid===24&&x.id.startsWith('r')&&v.startsWith('3000'))return '你把 3 min 直接代进去了。先换成 180 s，再用瓦特乘秒，结果写焦耳。'
if(x.id==='c5-0'&&v==='86 ℃')return '86 ℃ 是末温，题目问的是升高了多少，要减掉起点的 20 ℃。'
if(x.id==='s24')return '看 W 的位置。放在 1000 后面是单位，放在 W = Pt 左边才是物理量符号。'
if(x.id.startsWith('1u')||x.id.startsWith('0u')){
let u=units.find(r=>r.slice(0,2).includes(v))
if(x.id.startsWith('1u'))return v==='J'?'J 衡量能量。电功和热量可以用它，功率用 W。':v==='W'?'W 作为单位时表示瓦特，衡量做功快慢。':v==='无单位'?'效率这样由同类量相除得到的比值可以没有单位。':v+' 可以用来表示'+(units.find(r=>r[2]===v)?.[1]||'其他物理量')+'的单位。'
if(u)return '你选的对应 '+u[1]+'（'+u[0]+'），注意符号与单位的区别。'
}
if(x.id.startsWith('r')||x.id.startsWith('c')){
let n=parseFloat(v)
if(Number.isFinite(n)&&n===parseFloat(x.a))return '数值已经算对了！再看所求物理量，结果应该写 '+x.a.replace(/^[0-9.]+/,'')+'。'
if(v.endsWith(' W')&&x.a.endsWith(' J'))return '瓦特描述每秒消耗多少能量，热量或电能用焦耳。'
if(v.endsWith(' J')&&x.a.endsWith(' W'))return '焦耳表示能量，求功率还要看每秒做多少功。'
if(parseFloat(v)>100&&v.includes('%'))return '有用能量不会大于总输入，检查分子和分母是否颠倒。'
}
if(x.id.startsWith('f')){
let alt=rules.find(r=>r[0]===v)
if(alt)return '你选的式子适用条件不同。'+alt[1]
if([16,17,18,19,27].includes(scenes[x.sid].r))return '检查等号两边单位能否对上。V × A 得到 W，W × s 得到 J。'
if(x.z===1)return '先分清是串联的一条通路，还是并联的多条支路，再辨认总量和分量。'
if(x.z===0)return '比热容 c 描述物体升降温，热值 q 描述燃料完全燃烧，先分清题目问的是哪个过程。'
}
if(x.id.startsWith('4v'))return '把所选的式子代回原式，看看能否约回原来的等式。'
if(x.id.startsWith('5v'))return '先写进率，再看从大单位换成小单位时数值有没有变大。'
return ''
}
function pick(i){
let g=game,x=current();if(g.locked)return
if(g.type==='speed'&&Date.now()>=g.until)return finish()
g.locked=true;let v=g.order[i],ok=v===x.a
g.score+=+ok;g.log.push({x,ok,v})
if(g.l>=0||g.type==='trip'&&g.i<2){let k=zone+'-'+(g.type==='trip'?g.i+2:g.l),a=db.stat[k]??=[0,0];a[0]+=+ok;a[1]++}
track(x,ok);sound(ok);document.querySelector('#score').textContent='答对 '+g.score+' 题'
document.querySelectorAll('.opt').forEach((b,j)=>{b.disabled=true;if(g.order[j]===x.a)b.classList.add('ok');else if(i===j)b.classList.add('no')})
if(g.type==='speed'){setTimeout(()=>{if(game===g&&document.querySelector('#time'))next()},360);return}
let extra=g.type==='trip'?'':x.next?'<details><summary>再看该用哪个公式</summary>'+x.next+'<p>'+x.calc+'</p></details>':x.calc?'<p><b>代入</b>　'+x.calc+'</p>':''
if(g.l===6&&(x.defer||(!db.guide&&g.i===g.a.length-1))&&chains[zone][3]){let p=chains[zone][3];extra=`<div class="energy"><i style="width:${p}%"></i></div><div class="row between"><b>有用能量 ${p}%</b><b>损耗 ${+(100-p).toFixed(1)}%</b></div>`}
if(x.id.startsWith('4v'))extra='<div class="notes"><span class="note">'+x.symbol+'</span><span class="note" style="animation-delay:.4s">'+x.q.split(' ')[1]+' = '+x.a+'</span></div>'
if(x.id.startsWith('1u')||x.id.startsWith('0u')){let [sym,n,u,c]=units[+x.id.slice(2)];extra='<div class="notes">'+[n,'符号 '+sym,'单位 '+u,c].map((v,i)=>'<span class="note" style="animation-delay:'+i*.15+'s">'+v+'</span>').join('')+'</div>'}
if(!ok&&diagnose(x,v))extra='<p>'+diagnose(x,v)+'</p>'+extra
let monster=g.type==='review'?'<p>'+ (db.wrong[x.id]?'怪兽剩余挑战次数 '+(3-db.wrong[x.id].n):'已消灭这只怪兽！')+'</p>':''
document.querySelector('#result').innerHTML=`<div class="feedback ${ok?'':'bad'}"><h3>${ok?'答对了':'再看一遍'} · ${x.a}</h3>${g.type==='trip'&&g.i===0?'':connect(x)}<p>${x.why}</p>${extra}${monster}</div>`
document.querySelector('#fill').style.width=(g.i+1)*100/g.a.length+'%'
if(meterFor(x)&&!document.querySelector('.meter-mini'))document.querySelector('#result').insertAdjacentHTML('beforeend',meterLink(meterFor(x),true))
let f=document.querySelector('#foot');f.innerHTML=`<small>${ok?'本题已掌握':'已加入错题怪兽'}</small><button class="blue" onclick="next()">${g.i===g.a.length-1?'查看战绩':g.l===6?'下一步':'下一题'}</button>`
f.scrollIntoView({block:'nearest',behavior:'smooth'})
}
function next(){if(++game.i===game.a.length)finish();else render()}
function confetti(){
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return
for(let i=0;i<48;i++){let b=document.createElement('i');b.className='pop';b.style.cssText=`top:24%;left:50%;--dx:${Math.random()*90-45}vw;--dy:${Math.random()*80-15}vh;background:${['#0bc8b5','#ffc538','#fa8275','#28aafb'][i%4]}`;app.append(b);setTimeout(()=>b.remove(),1100)}}
function finish(){
let {l,score,log,title,type}=game,n=log.length,rate=score/n,s=[.6,.8,1].filter(x=>rate>=x).length,k=zone+'-'+l
if(l>=0)db.stars[k]=Math.max(db.stars[k]||0,s)
if(type==='speed')db.best=Math.max(db.best,score)
save()
let retry=type==='trip'?'tour()':type==='speed'?'speed()':l>=0?'start('+l+')':type==='puzzle'?'puzzle()':'wrong()'
page(title,`<div class="center">${l>=0?stars(s,'big'):ic(type==='speed'?'bolt':type==='review'?'monster':type==='trip'?'logo':'puzzle','big')}<h2>${l>=0?(s?'闯关成功':'再试一次'):'本轮结束'}</h2><p>答对 ${score} / ${n} 题${type==='speed'?'　最高纪录 '+db.best+' 题':''}</p><div class="row mid wrap end"><button onclick="${retry}">${type==='review'?'错题怪兽':type==='trip'?'选择情景':'再来一次'}</button>${l>=0?`<button class="blue" onclick="${l<6?'start('+(l+1)+')':zone<5?'select('+(zone+1)+')':'home()'}">${l<6?'下一关':zone<5?'下一座岛':'返回地图'}</button>`:''}</div></div><h3 class="end">本轮回顾</h3>${log.map(({x,v,ok})=>`<details><summary>${ok?'✓':'×'}　${x.name||x.symbol||''} ${x.q}</summary><p>${x.scene||''}</p><p>你的答案　${v}</p><p>正确答案　${x.a}</p><p>${x.why} ${x.calc||''}</p></details>`).join('')}`,l>=0||type==='trip'?'select(zone)':'home()',l>=0||type==='trip'?'选关':'地图')
if(score&&rate>=.6)confetti()
}
function speed(){dialog('60 秒闪电挑战','<p class="txt end">从热学和电学中混合抽题，答完自动切换。结束后可以逐题看解析，答错的题会变成错题怪兽。</p><button class="gold end" onclick="fast()">开始计时</button>')}
function fast(){let a=shuffle([0,1,2,3,4,5].flatMap(l=>bank(5,l)));game={a,title:'闪电挑战',l:-1,type:'speed',i:0,score:0,log:[],until:Date.now()+60000};render()}
function tick(){let t=game.until-Date.now();if(t<=0)return finish();document.querySelector('#time').textContent=Math.ceil(t/1000);document.querySelector('#fill').style.width=t/600+'%'}
function wrong(){dialog('错题怪兽',`<div class="center end">${ic('monster','big flying')}<p>${mistakes().length?'每道错题连续答对 3 次，怪兽就会消失。':'这里还没有怪兽。答错的题会自动出现在这里。'}</p>${mistakes().length?'<button class="blue end" onclick="review()">开始复习</button>':'<button class="blue end" onclick="select(zone)">去闯关</button>'}</div>`+Object.values(db.wrong).map(({x,n})=>`<div class="entry row between"><b>${x.topic} · ${x.q}</b><span style="white-space:nowrap">${n} / 3</span></div>`).join(''))}
function review(){let a=shuffle(mistakes()).slice(0,8).map(k=>{let y=db.wrong[k],x=y.x;if(y.n&&x.sid!=null&&x.id[0]!=='s'){let variants=bank(5,x.id[0]==='r'?7:3).filter(v=>v.sid!==x.sid&&scenes[v.sid].r===scenes[x.sid].r);if(variants.length)return {...shuffle(variants)[0],id:k}}return x});run(a,'错题怪兽',-1,'review')}
function puzzle(){game={title:'公式拼装',i:0,l:-1,a:shuffle(puzzles),type:'puzzle',score:0,log:[]};assemble()}
function assemble(){
let g=game,[q,k,a]=current();g.tokens=shuffle([...a.split(' '),a.includes('÷')?'×':'÷',...shuffle(['I','U','P','W','R','t','m','q','I²'].filter(v=>!a.split(' ').includes(v)&&k!==v&&!(['P','W'].includes(k)&&['I²','R','W','P','t'].includes(v)))).slice(0,3)]);g.selected=[]
page('公式拼装',`<div class="center"><b class="badge">${g.i+1} / ${g.a.length}</b><h2 class="end">拼出${q}的公式</h2><p class="tip">按顺序点选符号，点击已选符号可以撤回。</p><div class="slots">${k} = <span id="slot"></span></div><div class="choices" id="tokens"></div><div id="check"><button class="blue" onclick="check()">检查公式</button></div></div>`);tokens()}
function tokens(){let g=game;document.querySelector('#check button').disabled=!g.selected.length;document.querySelector('#slot').innerHTML=g.selected.map((v,i)=>`<button onclick="game.selected.splice(${i},1);tokens()">${g.tokens[v]}</button>`).join('')||'？';document.querySelector('#tokens').innerHTML=g.tokens.map((v,i)=>`<button ${g.selected.includes(i)?'disabled':''} onclick="game.selected.push(${i});tokens()">${v}</button>`).join('')}
function check(){
let g=game,[q,k,a]=current(),v=g.selected.map(i=>g.tokens[i]).join(' '),norm=s=>s.split(' × ').sort().join(' × ');if(!v)return
let ok=norm(v)===norm(a);sound(ok);g.score+=+ok;let x={q:'拼出'+q+'的公式',a:k+' = '+a,why:a.includes('÷')?'除法中注意分子与分母的位置。':'相乘的各项可以交换顺序。'};g.log.push({x,v:k+' = '+v,ok})
document.querySelectorAll('#slot button,#tokens button').forEach(b=>b.disabled=true)
document.querySelector('#check').innerHTML=`<div class="feedback ${ok?'':'bad'}"><h3>${ok?'拼对了':'再看一遍'} · ${x.a}</h3>${x.why}</div><button class="blue end" onclick="++game.i===game.a.length?finish():assemble()">${g.i===g.a.length-1?'查看战绩':'下一题'}</button>`
}
home()
function enterMeter(){
  if(location.hash==='#meter'&&!document.querySelector('#meter-lab')){
    select(3)
    openMeter()
  }
}
window.addEventListener('hashchange',enterMeter)
enterMeter()
async function offline(btn){
btn.disabled=true;btn.textContent='正在打包…'
try{
let [css,bank,meter,js,img]=await Promise.all(['style.css?v=imp1','data.js','meter.js?v=imp1','game.js?v=imp1','sky.webp'].map(async f=>{let r=await fetch(f);if(!r.ok)throw Error();return f==='sky.webp'?r.blob():r.text()}))
let pic=await new Promise((resolve,reject)=>{let reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=reject;reader.readAsDataURL(img)})
let html='<!DOCTYPE html><html lang="zh-CN"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>物理奇航 · 离线版</title><style>'+css.replaceAll('sky.webp',()=>pic)+'</style><body><main id="app"></main><dialog id="box"></dialog><script>'+bank+'\n'+meter+'\n'+js+'<\/script></body></html>'
let link=document.createElement('a');link.href=URL.createObjectURL(new Blob([html],{type:'text/html;charset=utf-8'}));link.download='物理奇航_九年级热学与电学.html';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),5000);btn.textContent='再次下载离线版'
}catch{btn.textContent='下载失败，点此重试'}btn.disabled=false
}

