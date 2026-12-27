/* The illustrations share a 1672 × 941 stage. All distances below use stage coordinates. */
(()=>{
const stage=$('.board'),canvas=$('#world'),ctx=canvas.getContext('2d'),fox=new Image(),guide=$('#guide'),motion=$('#motion');
const tau=Math.PI*2,{cos,sin,hypot}=Math;
fox.src='fox.webp';
let nightMix=night?1:0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches;
try{let m=localStorage.getItem(key+'-motion');if(m)paused=m==='off'}catch{}
function resize(){
 const r=Math.max(.65,Math.min(1.24,canvas.clientWidth*devicePixelRatio/1672));canvas.width=Math.round(1672*r);canvas.height=Math.round(941*r);ctx.setTransform(r,0,0,r,0,0);ctx.lineJoin=ctx.lineCap='round';ctx.imageSmoothingQuality='high';dirty=true
}
let dirty=true;new ResizeObserver(resize).observe(stage);resize();fox.onload=()=>dirty=true;
const tr=(x,y)=>ctx.translate(x,y),st=(color,w)=>{ctx.strokeStyle=color;ctx.lineWidth=w;ctx.stroke()},fill=c=>{ctx.fillStyle=c;ctx.fill()};
function dot(x,y,r,c,ry=r,border,w){ctx.beginPath();ctx.ellipse(x,y,r,ry,0,0,tau);if(c)fill(c);if(border)st(border,w)}
function shape(d,c,b,w){let p=new Path2D(d);if(c){ctx.fillStyle=c;ctx.fill(p)}if(b){ctx.strokeStyle=b;ctx.lineWidth=w;ctx.stroke(p)}}
function seg(x,y,u,v,c,w){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);st(c,w)}
function fade(x,y,u,v,...cs){let g=ctx.createLinearGradient(x,y,u,v);cs.forEach((c,i)=>g.addColorStop(i/(cs.length-1),c));return g}
function glow(x,y,r,opacity=1,c='#ffe376'){
 if(opacity<=0)return;ctx.save();ctx.globalAlpha*=opacity;const gr=ctx.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,c);gr.addColorStop(.3,c+'88');gr.addColorStop(1,c+'00');dot(x,y,r,gr);ctx.restore()
}
function glint(x,y,r,op){
 if(op<=0)return;ctx.save();tr(x,y);ctx.globalAlpha*=op;ctx.scale(r,r);shape('M0 -1 Q.06 -.08 .77 0 Q.06 .08 0 1 Q-.06 .08 -.77 0 Q-.06 -.08 0 -1','#fffdd2');ctx.restore()
}
function wheel(t){
 ctx.save();
 // Leave the entrance building in front of the machinery.
 ctx.clip(new Path2D('M0 110 H257 V392 H230 L200 366 L167 354 L151 360 L120 384 L120 425 H0 Z'));
 tr(128,287);ctx.transform(.948,-.055,0,1,0,0);
 let brass=fade(0,-106,0,115,'#fff29f','#fea721','#bc5205','#ffe571','#ae4404'),angle=t*.168-.12;
 for(let u of [-1,1]){let x=u*56-4;seg(-4,0,x,121,'#652d19',14);seg(-4,0,x,121,brass,10);seg(-7,0,x-3,121,'#ffe7a5',2.3)}
 shape('M-79 119H-41L-37 129H-83Z',brass,'#803b12',2);
 for(let d of [-10,0]){
 ctx.save();tr(d,d*.12);dot(0,0,97,null,97,d?'#83450e':'#77350f',8);dot(0,0,97,null,97,brass,5.5);dot(0,0,87,null,87,d?'#bd610e':'#ffba28',2.8);
 for(let i=0;i<10;i++){let a=angle+tau*i/10,x=cos(a)*97,y=sin(a)*97;
 seg(0,0,x,y,d?'#ab5e1e':'#783318',d?2.1:5);if(!d){seg(0,-1,x,y-1,brass,3.5);seg(cos(a+.4)*22,sin(a+.4)*22,x,y,'#dc851b',1.6);seg(x-11,y,x,y,'#93531a',4)}
 }ctx.restore()
 }
 for(let i=0;i<50;i++){let a=angle+tau*i/50;let x=cos(a)*97,y=sin(a)*97;dot(x,y,1.9,'#fff2a6');if(i%2===0)glow(x,y,8,nightMix*(.72+.24*sin(4*t+i)))}
 for(let i=0;i<10;i++){
 let a=angle+tau*i/10,x=cos(a)*97,y=sin(a)*97;
 ctx.save();tr(x,y);ctx.rotate(.038*sin(t*2.8+i*3));let hue=['#156aa8','#d7571e','#00897f','#bb3764','#344698'][i%5];
 dot(0,0,4,'#fff5b4',4,'#af5c0a',2);seg(0,3,0,12,'#754821',3.8);
 shape('M-13 13 L-11 32 Q0 39 11 32 L13 13 Z',nightMix>.45?'#ffcc56':'#fff3c1','#8c4110',2);
 shape('M-11 15 L-10 24 L9 24 L10 15 Z',nightMix>.5?'#ffeb87':'#21476d');seg(-1,14,-1,26,'#ffc651',2.5);
 shape('M-14 14 Q-13 8 0 7 Q12 8 14 14 Z M-12 25 H12 L10 33 Q0 37 -10 33 Z',hue,'#ed9222',1.7);seg(-10,12,6,11,'#ffffffad',1.5);dot(0,29,2.8,'#ffcf50');
 glow(0,20,19,nightMix*.55);ctx.restore()
 }
 dot(0,0,24,brass,24,'#813411',3);dot(0,0,18,'#ffe188',18,'#fffc9e',2);
 ctx.save();ctx.rotate(angle);for(let k=0;k<6;k++){ctx.rotate(tau/6);dot(0,-10,3.2,'#ce670f',6)}ctx.restore();dot(0,0,5,'#ff9f22');glow(0,0,35,nightMix*.55);ctx.restore()
}
function mill(t){
 ctx.save();tr(344-7*nightMix,111);ctx.transform(.91,.075,0,1,0,0);ctx.rotate(.63+t*.78+.1*sin(t*.61));
 for(let i=0;i<4;i++){
 ctx.rotate(Math.PI/2);
 let fabric=fade(-20,-92,6,-32,'#fffef2','#ffedbf','#ffce78');
 shape('M-3 -26 L-26 -32 L-30 -96 L-1 -100 Z',fabric,'#8c4117',4);
 shape('M-24 -34 L-28 -94 L-2 -98',null,'#ffbc54',2.5);
 for(let j=0;j<5;j++)seg(-26-j,-36-12*j,-1,-34-13*j,'#b16c2b',1.8);
 seg(-13,-31,-15,-97,'#c9944c',1.6);seg(0,0,0,-103,'#713516',7);seg(-1,0,-1,-102,'#f29d32',3.3);dot(0,-101,3.1,'#ffe298');
 }
 dot(0,0,14,'#a44e11',14,'#68351c',2);dot(-1,-1,10,'#ffc344',10,'#fff0ac',2);dot(-1,-1,5,'#914c26');ctx.restore()
}
function ship(t){
 ctx.save();tr(1522+46*cos(t*.18),61+9*sin(t*.8));ctx.rotate(.037*cos(t*.68));ctx.scale(.9,.9);
 let sail=fade(0,-34,0,35,'#fff9d6','#ffe8a1','#dfa244','#733114'),red=fade(0,-35,0,34,'#ff9b56','#de512e','#862517');
 for(let x of [-24,20])seg(x,22,x*.68,48,'#6e361b',2);
 shape('M-26 37H23L16 50Q-18 57 -26 37',sail,'#683f27',2);shape('M-18 41H14L11 47H-14Z','#094b71');seg(-3,41,-3,48,'#e8a737',2);
 shape('M43 0L76 -28L72 2L80 24L40 13Z',red,'#ffc552',2);
 dot(0,0,64,sail,32,'#9a581d',1.4);ctx.save();ctx.beginPath();ctx.ellipse(0,0,64,32,0,0,tau);ctx.clip();
 for(let x=-51;x<64;x+=34){ctx.save();tr(x,0);shape('M-16 -35 Q17 0 -16 35 H-1 Q32 0 -1 -35 Z',red,'#ffce73',1);ctx.restore()}
 for(let i=-1;i<2;i++)shape('M-63 0 Q0 '+(i*31)+' 64 0',null,'#fff0c470',1.4);ctx.restore();dot(-63,0,5,'#bd7016',7);glow(-6,44,21,.78*nightMix);ctx.restore()
}
function falls(x,y,h,w,dx,t){
 ctx.save();tr(x,y);
 for(let j=0;j<42;j++){
 let a=(j*.618034)%1,p=(t*(.86+.25*a)+j*.349)%1,q=p*p,l=q*h;
 let xx=(a-.5)*w*(.81+q*.36)+dx*(1-(1-p)**4)+sin(p*7+j)*2;
 ctx.globalAlpha=.85*(1-q)*Math.min(1,p*6);
 seg(xx,l,xx+dx*.13*(1-p)**3,l+1+17*p,j%3?'#edfdff':'#4fc6ff',1+j%3*.6)
 }
 ctx.globalAlpha=1;for(let k=0;k<16;k++){let p=(t*1.33+.13*k)%1;ctx.globalAlpha=.73*(1-p);dot((sin(k*7)*(.47+p*.36))*w+dx,h*.85-19*p+25*p*p,1+k%3,'#efffff')}
 ctx.restore()
}
function atmosphere(t){
 falls(536,537,144,33,-13,t);falls(1036,543,146,30,15,t+.3);falls(1566,460,92,32,4,t+.58);
 for(let i=0;i<3;i++){let [x,y]=[[671,374],[769,299],[949,371]][i];glow(x,y,42+sin(t*2.3+i)*10,.67);glint(x-7,y-10,9+4*sin(t*2+i),.96)}
 for(let i=0;i<42;i++){let k=t*(.7+i%5*.13)+i*3.7;let x=792+cos(i*33)*236+sin(k)*14,y=401+130*sin(i*2.55)+cos(k)*18;glint(x,y,2+i%5,(.52+.46*sin(k*2))*(.63+.35*nightMix))}
 for(let i=0;i<16;i++){let k=(i*.356+t*.41)%1;ctx.save();ctx.globalAlpha=sin(k*Math.PI)*.76;dot(1317+sin(i*2.41)*25+3*cos(t+i),190-50*k,1+i%3,null,1+i%3,'#ffefff',1);ctx.restore()}
 ctx.save();tr(1562,228);let a=t*.62;ctx.rotate(-.065+.16*sin(a));let grad=fade(0,0,144,0,'#fff8bcdb','#ffe49400');ctx.globalAlpha=.18+.7*nightMix;shape('M0 -5L166 -38V36L0 6Z',grad);glow(0,0,38,.8);ctx.restore()
 for(let j=0;j<12;j++){let p=(t*.46+j*.214)%1;ctx.save();ctx.globalAlpha=sin(p*Math.PI)*.3;dot(264-16*p+sin(j+t)*6,96-p*68,5+p*10,'#fff9e9');ctx.restore()}
 for(let i=0;i<11;i++){let a=(i*.131+t*.25)%1;glint(303+sin(i*2.43)*64+12*a,924-161*a,3+i%4,sin(a*Math.PI))}
}
// Every stop has a path to the plaza. Shared path segments are traversed just once.
const routes=[
 [[608,511],[562,457],[546,405],[525,355],[473,339],[433,317],[406,289],[389,248]],
 [[608,511],[510,500],[468,498],[425,480],[391,450],[348,437],[294,428],[242,430],[179,433]],
 [[608,511],[562,457],[546,405],[525,355],[466,338],[429,304],[427,257],[483,246],[556,234],[608,222],[631,183]],
 [[994,515],[1033,452],[1054,392],[1059,345],[1111,351],[1162,340],[1190,312],[1195,269],[1141,246],[1075,239],[1022,228],[1000,187]],
 [[994,515],[1033,452],[1054,392],[1059,345],[1111,351],[1162,340],[1215,315],[1249,279],[1262,262]],
 [[994,515],[1085,500],[1145,505],[1198,526],[1282,535],[1360,512],[1402,455],[1448,431],[1488,395]],
 [[994,515],[1085,500],[1145,505],[1198,526],[1264,529]],
 [[807,580],[814,617],[851,660],[903,691],[985,719],[1040,731],[1122,723],[1188,716],[1241,751],[1323,784]],
 [[807,580],[781,613],[745,662],[688,694],[616,712],[553,721],[491,706],[436,695],[383,716],[336,756]],
 [],[[807,580],[793,647],[785,702],[808,753],[818,800],[805,871]]
];
const hub=[792,530],dims=[.57,.71,.53,.52,.59,.67,.78,.92,.92,.83,1.09],paths=routes.map((path,n)=>[hub,...path].map(([x,y],j)=>[x,y,.83+(dims[n]-.83)*(j/(path.length||1))]));
const same=(p,q)=>p[0]===q[0]&&p[1]===q[1],dist=(p,q)=>hypot(p[0]-q[0],p[1]-q[1]);
let deadline=0,trail=paths[10].slice(),pos=trail.at(-1).slice(),goal=10,route=[],arrival=0,going=false,foot=0,dir=1,row=0,wait=0,after=0,speed=0,walk=0,idle=0;
const baseText='点一座岛，小狐狸就会沿桥跑过去。',nameOf=n=>n===9?'知识树':areas[n][0];
function setHud(){
 motion.textContent=paused?'播放动画':'暂停动画';motion.setAttribute('aria-pressed',String(paused));stage.classList.toggle('still',paused);
 guide.textContent=paused?'已暂停动画，点建筑可直接进入。':done.size===9?'九座岛都亮了！去知识树试试反过来比。':baseText;
}
setHud();
function stopLabels(){stage.classList.remove('travel');$('.pin.to')?.classList.remove('to')}
function stand(){
 document.querySelectorAll('.pin.here').forEach(b=>b.classList.remove('here'));
 $('.pin[data-i="'+goal+'"]')?.classList.add('here');
}
function land(){
 going=false;arrival=0;pos=paths[goal].at(-1).slice();trail=paths[goal].slice();route=[];row=0;dir=pos[0]>920?-1:1;idle=0;stopLabels();stand();setHud();openArea(goal);dirty=true
}
function travel(i){
 if(dlg.open)dlg.close();
 if(paused||going&&goal===i||!going&&goal===i){goal=i;land();return}
 stopLabels();goal=i;const target=paths[i];let k=0;
 // trail holds the route from the tree to the current position, even midway across a bridge.
 while(k+1<trail.length&&k+1<target.length&&same(trail[k+1],target[k+1]))k++;
 if(going&&route.length&&!same(pos,trail.at(-1))){
  const ahead=route[0];
  if(ahead.prefix.length<trail.length){trail=trail.slice(0,-1);k=Math.min(k,trail.length-1)}
  else if(target[trail.length]&&same(ahead.p,target[trail.length])){trail=ahead.prefix;k=trail.length-1}
 }
 route=[];
 if(trail.length-1>k||!same(pos,trail[k])){for(let j=trail.length-1;j>=k;j--)if(!same(pos,trail[j]))route.push({p:trail[j],prefix:trail.slice(0,j+1)})}
 for(let j=k+1;j<target.length;j++)route.push({p:target[j],prefix:target.slice(0,j+1)});
 const total=route.reduce((s,pt,j)=>s+dist(j?route[j-1].p:pos,pt.p),0);
 if(total<2){land();return}
 speed=Math.max(280,Math.sqrt(total)*19,total/2.05);deadline=performance.now()+1000*(total/speed+1.12);going=true;arrival=0;after=0;walk=0;wait=0;
 stage.classList.add('travel');$('.pin[data-i="'+i+'"]')?.classList.add('to');guide.textContent='正在前往'+nameOf(i)+'，再点一次可直接进入。'
}
function advance(dt){
 if(!going){idle+=Math.min(dt,.14);return}
 if(arrival>0){arrival-=dt;if(arrival<=0)land();return}
 walk+=dt;let budget=speed*dt*Math.min(1,.32+walk*6);
 while(budget>0&&route.length){
 let {p,prefix}=route[0],d=dist(pos,p),dx=p[0]-pos[0],dy=p[1]-pos[1];
 if(d>.001){
 if(Math.abs(dx)>.13*d)dir=Math.sign(dx);
 row=dy/d<-.64?3:dy/d<-.11?2:dy/d>.76?4:1;
 let delta=Math.min(d,budget);pos=pos.map((v,n)=>v+(p[n]-v)*delta/d);budget-=delta;foot+=delta/Math.max(95,148*pos[2]);
 if(delta<d)break
 }
 pos=p.slice();trail=prefix;route.shift();
 }
 if(!route.length){arrival=.66;dir=pos[0]>920?-1:1;row=0;idle=0;guide.textContent='到了！这里是'+nameOf(goal)+'。'}
}
function character(t){
 if(!fox.naturalWidth)return;
 let [x,y,s]=pos,moving=going&&!arrival;
 const phase=(idle-2.5)%6.4;const stroll=!going&&!paused&&idle>2.5&&phase<Math.PI/1.45;
 let offset=stroll?(goal===10?48:goal===9?65:28)*Math.sin(phase*1.45)**2:0;
 if(stroll){let forward=sin(phase*2.9);offset*=goal===10?-1:pos[0]<760?1:-1;
 if(Math.abs(forward)>.36){moving=true;dir=Math.sign(offset*forward);row=1;foot=idle*.72}else{row=0;dir=pos[0]>920?-1:1}
 }else if(!going)row=0;
 x+=offset;
 const jump=arrival?Math.sin((1-arrival/.66)*Math.PI)*20*s:0;
 if(going){let a=paths[goal].at(-1);ctx.save();tr(a[0],a[1]);glow(0,0,52,.78);dot(0,0,33+4*sin(t*8),null,10,'#fff6bb',3);ctx.restore()}
 if(moving&&going){for(let j=1;j<=6;j++){let a=(t*3+j*.18)%1;glint(x-dir*(40+52*a)*s,y-(10+25*a)*s,(4+j%3)*s,1-a)}}
 let size=169*s;if(goal===10&&!going)size=181;
 ctx.save();tr(x,y);
 for(let i=0;i<6;i++)dot(1,0,size*(.12+.023*i),'#3017261d',size*(.024+.008*i));
 tr(0,-jump);ctx.scale(dir,1);
 let frame=moving?Math.floor((foot%1)*16):Math.floor((t*.43%1)*16);
 
 ctx.drawImage(fox,frame*224,row*224,224,224,-size*.5,-size*.873,size,size);
 ctx.restore();
 if(arrival){let f=1-arrival/.66;for(let j=0;j<10;j++){let a=tau*j/10;glint(x+cos(a)*(20+62*f)*s,y+(-53+sin(a)*(25+70*f))*s,11*s,1-f)}}
}
let time=0,last=0;
function render(ts){
 if(document.hidden){last=ts;return}
 if(!dirty&&ts-last<(dlg.open?80:1000/48))return;
 let dt=last?Math.min(.8,(ts-last)/1000):0;last=ts;
 if(paused&&!dirty&&nightMix===Number(night))return;
 if(!paused){time+=Math.min(dt,.14);if(!dlg.open){if(going&&performance.now()>=deadline)land();else advance(dt)}}
 dirty=false;nightMix=paused?+night:Math.min(1,Math.max(0,nightMix+(night?1:-1)*dt*1.6));
 ctx.clearRect(0,0,1672,941);ship(time);wheel(time);mill(time);atmosphere(time);character(time)
}
function loop(ts){render(ts);requestAnimationFrame(loop)}
requestAnimationFrame(loop);
motion.onclick=()=>{paused=!paused;try{localStorage.setItem(key+'-motion',paused?'off':'on')}catch{}dirty=true;setHud();if(going&&paused)land()};
$('#time').addEventListener('click',()=>dirty=true);
window.visitIsland=travel;new MutationObserver(stand).observe($('.pinlayer'),{childList:true});stand();
$('#directory').onclick=()=>travel(9);
dlg.addEventListener('close',()=>{idle=0;setHud();stand()});
})();
