/* Textbook diagrams. Coordinates use the original 780 × 306 classroom stage. */
(() => {
  const ink = '#eaf5f6', dim = '#a5bcc8', cyan = '#76dce0', coral = '#ffa791', gold = '#ffd582', navy = '#223947';
  const defs = `<defs>
    <linearGradient id="lab-bg" x2="0" y2="1"><stop stop-color="#132c40"/><stop offset="1" stop-color="#091a29"/></linearGradient>
    <linearGradient id="lab-steel"><stop stop-color="#6b8291"/><stop offset=".27" stop-color="#dbe5e6"/><stop offset=".55" stop-color="#a8bec8"/><stop offset=".85" stop-color="#e3ecec"/><stop offset="1" stop-color="#60798b"/></linearGradient>
    <linearGradient id="lab-brass"><stop stop-color="#75563a"/><stop offset=".32" stop-color="#deb77c"/><stop offset=".71" stop-color="#ad7842"/><stop offset="1" stop-color="#f0c88a"/></linearGradient>
    <linearGradient id="lab-glass" x2="1" y2="1"><stop stop-color="#80b8c9" stop-opacity=".35"/><stop offset=".32" stop-color="#2d536c" stop-opacity=".25"/><stop offset=".85" stop-color="#6293a7" stop-opacity=".13"/><stop offset="1" stop-color="#c1e0e4" stop-opacity=".52"/></linearGradient>
    <linearGradient id="lab-water" x2="0" y2="1"><stop stop-color="#4ec9e0" stop-opacity=".61"/><stop offset="1" stop-color="#225c84" stop-opacity=".81"/></linearGradient>
    <linearGradient id="lab-brine" x2="0" y2="1"><stop stop-color="#7bd9d3" stop-opacity=".62"/><stop offset="1" stop-color="#236f84" stop-opacity=".85"/></linearGradient>
    <radialGradient id="lab-lamp"><stop stop-color="#fff2c3" stop-opacity=".95"/><stop offset=".45" stop-color="#f4b854" stop-opacity=".44"/><stop offset="1" stop-color="#f4b854" stop-opacity="0"/></radialGradient>
    <pattern id="lab-grid" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#496d7e" stroke-opacity=".23"/></pattern>
  </defs>`;
  const steel='url(#lab-steel)', brass='url(#lab-brass)', glass='url(#lab-glass)';
  const R=(x,y,w,h,fill,rx=0,stroke='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}"/>`;
  const P=(d,stroke,w=1,fill='none',dash='')=>`<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${dash?' stroke-dasharray="'+dash+'"':''}/>`;
  const L=(x,y,a,b,stroke,w=1,dash='')=>P(`M${x} ${y}L${a} ${b}`,stroke,w,'none',dash);
  const C=(x,y,r,fill,stroke='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke="${stroke}"/>`;
  const E=(x,y,rx,ry,fill,stroke='none')=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="${stroke}"/>`;
  const T=(x,y,text,fill=ink,size=13,align='start',weight=600)=>`<text x="${x}" y="${y}" text-anchor="${align}" fill="${fill}" font-size="${size}" font-weight="${weight}">${text}</text>`;
  const G=(transform,parts)=>`<g transform="${transform}">${parts}</g>`;
  function arrow(x,y,a,b,color,w=2) {
    const angle=Math.atan2(b-y,a-x), dx=7*Math.cos(angle),dy=7*Math.sin(angle);
    return L(x,y,a,b,color,w)+P(`M${a-dx+dy*.48} ${b-dy-dx*.48}L${a} ${b}L${a-dx-dy*.48} ${b-dy+dx*.48}`,color,w);
  }
  const background=defs+R(0,0,780,308,'url(#lab-bg)')+R(18,12,744,284,'url(#lab-grid)',11)+L(22,286,758,286,'#294555');
  const panel=(x,y,w,h)=>R(x,y,w,h,'#10283a',11,'#375468');
  const ticks=(count,draw)=>Array.from({length:count},(_,i)=>draw(i)).join('');
  function springPath(x,top,bottom,radius=11,coils=11){
    let d=`M${x} ${top}`;
    for(let i=1;i<=coils*2;i++) {
      const y=top+(bottom-top)*i/(coils*2);
      d+=`L${x+(i===coils*2?0:i%2?-radius:radius)} ${y}`;
    }
    return d;
  }

  function scaleBody(cx,force,offset,compact=false){
    const pointer=78+(force+offset)*15, end=78+force*15, hook=204+force*15;
    const axis=cx-27, major=cx+13;
    let inner=E(cx,24,10,12,'#23394b','#c9dde0')+E(cx,24,6,8,'#0e2537');
    inner+=R(cx-73,33,146,168,steel,18,'#9eb3bd')+R(cx-66,39,132,155,'#173246',13);
    inner+=R(cx-52,49,46,140,glass,10,'#749aab')+R(cx+3,49,53,140,'#e7ede0',7);
    inner+=L(axis,54,axis,62,'#dee6e4',2)+L(axis,end,axis,hook-5,'#b7cdd0',2);
    const d=springPath(axis,63,end,12);
    inner+=P(d,'#061622',5)+P(d,'#b3cbd2',2.7)+P(d,'#f0eded',.7);
    inner+=ticks(26,i=>{
      const y=78+i*3;
      return L(major,y,major+(i%5===0?13:7),y,'#304855',i%5===0?1.4:.8)+
        (i%5===0?T(cx+42,y+3,i/5,navy,10,'middle'):'');
    });
    inner+=T(cx+42,65,'N',navy,11,'middle')+L(axis+5,pointer,major+7,pointer,'#a63730',2.6)+
      P(`M${major+9} ${pointer}l-6 -3v6Z`,'none',1,'#a63730');
    inner+=P(`M${axis} ${hook-10}v6q0 12 8 9q6 -2 3 -8`,'#cfdbde',2.5);
    const notes=compact?'':T(cx-50,221,'可视弹簧',dim,11)+L(cx-38,207,cx-38,195,'#789da9',1);
    return {svg:inner+notes,hook,axis};
  }

  function spring({force,offset}){
    const model=scaleBody(256,force,offset);
    const index=Math.round((force+offset)*5),lo=Math.max(0,Math.min(19,index-3));
    const top=85,step=22,needle=top+(index-lo)*step;
    let out=background+T(47,59,'弹簧测力计剖面',ink,19)+T(48,80,'从弹簧看指针为什么会移动',dim,12);
    out+=model.svg;
    if(force)out+=arrow(model.axis,model.hook+7,model.axis,Math.min(302,model.hook+33),gold);
    out+=panel(418,25,309,258)+T(439,51,'刻度放大',ink,19)+T(702,51,'每小格 0.2 N',cyan,12,'end');
    out+=R(472,67,188,180,'#e7ede0',8)+L(529,82,529,231,'#526b75',1.3);
    out+=ticks(7,i=>{
      const mark=lo+i,y=top+i*step;
      return L(529,y,529+(mark%5===0?31:17),y,navy,mark%5===0?1.9:1)+
        (mark%5===0?T(596,y+5,mark/5,navy,15,'middle'):'');
    });
    const markY=Math.max(70,needle);
    out+=L(482,markY,547,markY,'#b0453a',4)+T(632,89,'N',navy,12,'middle');
    return out;
  }

  function gravity({count,records}){
    const model=scaleBody(248,count*.5,0,true);
    let out=background+model.svg+T(44,69,'50 g 钩码',ink,18)+T(44,93,`共 ${count} 个 · ${count*50} g`,cyan,14);
    out+=ticks(count,i=>{
      const y=model.hook+7+i*8,x=model.axis+4;
      return R(x-13,y,26,7,brass,2,'#f3c895')+L(x-10,y+2,x+10,y+2,'#f9deb1',.65);
    });
    out+=panel(405,22,333,258)+T(426,48,'重力与质量',ink,18)+T(462,69,'G / N',dim,11);
    const ox=464,oy=232,sx=47,sy=28;
    out+=ticks(6,i=>L(ox,oy-i*sy,708,oy-i*sy,'#4c6d78',.65)+
      L(ox+i*sx,oy-5*sy,ox+i*sx,oy,'#3b596b',.65)+T(452,oy-i*sy+4,(i*.5).toFixed(1),dim,10,'end')+
      T(ox+i*sx,252,(i*.05).toFixed(2),dim,10,'middle'));
    out+=arrow(ox,oy,717,oy,ink,1.2)+arrow(ox,oy,ox,78,ink,1.2)+T(712,269,'m / kg',dim,11,'end');
    const sorted=[...records].sort((a,b)=>a-b);
    if(sorted.length>1){
      const last=sorted.at(-1);
      out+=L(ox,oy,ox+last*sx,oy-last*sy,gold,1.5);
    }
    for(const i of sorted)out+=C(ox+i*sx,oy-i*sy,4,cyan,ink);
    return out;
  }

  function hydrostatic({depth,density,direction,t}){
    const level=103, center=218, y=level+depth*13*t, zero=153, difference=depth*density/1000*7.2*t;
    const low=zero+difference/2,high=zero-difference/2;
    const fluid=density===1000?'url(#lab-water)':'url(#lab-brine)';
    let out=background+T(66,41,'液体与探头',ink,18)+T(500,41,'U 形管差压计',ink,18);
    out+=R(85,66,276,199,glass,13,'#89adbc')+P('M89 103H357V250Q357 261 344 261H102Q89 261 89 250Z','none',1,fluid);
    out+=E(223,104,134,6,'#6bd0dc','#b9e4e4')+L(97,111,97,237,'#b2e7eb',1.3)+L(349,114,349,247,'#84d4db',1);
    out+=T(101,253,density===1000?'水':'盐水',ink,12);
    out+=P(`M${center} ${y}V64Q${center} 53 236 53H433Q458 53 458 73V84`,'#0d2030',10);
    out+=P(`M${center} ${y}V64Q${center} 53 236 53H433Q458 53 458 73V84`,steel,6);
    out+=G(`translate(${center} ${y}) rotate(${direction})`,
      R(-23,-9,46,19,steel,8,'#b5c1c1')+L(-17,-9,17,-9,gold,3.3)+R(-7,7,14,8,'#7da1ad',2));
    if(t>.05)out+=L(296,level,296,y,cyan,1,'3 3')+L(290,level,302,level,cyan)+L(290,y,302,y,cyan)+T(307,(level+y)/2+4,'h',cyan,12);
    out+=panel(422,66,306,211);
    const pipe='M458 83V216Q458 245 487 245H542Q569 245 569 215V82';
    out+=P(pipe,'#aac4ce',24)+P(pipe,'#38556b',20)+P(pipe,'#173746',14);
    out+=P(`M458 ${low}V216Q458 245 487 245H542Q569 245 569 215V${high}`,'#dd786f',13);
    out+=L(453,low,463,low,'#ffe5d9',2)+L(564,high,574,high,'#ffe5d9',2)+
      L(458,low,626,low,gold,1,'4 4')+L(569,high,626,high,gold,1,'4 4');
    out+=ticks(13,i=>{
      const mark=6-i,y0=zero+(i-6)*7.2;
      return L(631,y0,631+(mark%2===0?12:6),y0,ink)+
        (mark%2===0?T(655,y0+3,mark,dim,10,'middle'):'');
    });
    if(difference>2)out+=L(605,high,605,low,gold,1.8)+L(601,high,610,high,gold)+L(601,low,610,low,gold)+T(608,low+16,'Δh',gold,12);
    return out+T(691,111,'cm',dim,11,'middle')+L(428,zero,713,zero,'#a6cbd1',.7,'3 6')+T(715,zero+4,'0',dim,10,'end');
  }

  function atmosphere({size,sealed,force,t}){
    const cy=147,h=size===10?67:48,x=213+22*t;
    let out=background+T(73,60,`${size} mL 注射器`,ink,20)+T(73,80,sealed?'排气后已封住管口':'管口敞开',sealed?gold:cyan,13);
    out+=E(294,192,170,12,'#081827')+R(164,cy-7,30,14,glass,3,'#b0d0da')+R(190,cy-h/2,210,h,glass,7,'#b1d0d9');
    out+=L(198,cy-h/2+5,390,cy-h/2+5,'#b0ccd0',1.2)+L(203,cy+h/2-4,393,cy+h/2-4,'#6e9eaa',1.2);
    if(sealed){
      out+=R(153,cy-13,14,26,brass,3)+L(156,cy-8,165,cy-8,'#fee0a4');
    }else{
      out+=arrow(120,cy-16,159,cy-4,cyan,1.2)+arrow(120,cy+15,159,cy+4,cyan,1.2);
    }
    out+=R(x,cy-h/2+3,12,h-6,steel,2)+L(x+1,cy-h/2+5,x+1,cy+h/2-5,'#18384b',3);
    out+=R(x+12,cy-5,219,10,steel,4)+R(x+199,cy-23,15,46,steel,4)+L(x+215,cy,504,cy,cyan,1.5);
    out+=ticks(11,i=>{
      const tickX=207+i*17.8,y0=cy-h/2;
      return L(tickX,y0+3,tickX,y0+(i%2===0?15:10),'#e9f6f5',1.3)+
        (i===0||i===10?T(tickX,y0-8,i===0?'0':size,dim,10,'middle'):'');
    });
    out+=L(208,211,386,211,gold)+L(208,205,208,217,gold)+L(386,205,386,217,gold)+T(297,233,'全刻度长度 5.0 cm',gold,13,'middle');
    out+=panel(501,90,177,113)+T(518,114,'测力计',ink,14)+R(520,125,139,40,'#dce9d6',5)+
      T(644,151,(force*t).toFixed(1)+' N','#25413a',22,'end',750);
    if(t)out+=arrow(677,cy,730,cy,gold);
    return out;
  }

  function wireCompass({direction,strength,t}){
    const x=298,y=155,r=93;
    let out=background+T(55,52,'导线与磁针',ink,18)+T(55,74,'俯视',dim,12);
    out+=E(x,y+11,100,98,'#071725')+C(x,y,r+6,brass,'#f5d6a1')+C(x,y,r,steel)+C(x,y,r-8,'#e5ede2','#627d8a');
    out+=ticks(36,i=>{
      const angle=i*Math.PI/18,outer=r-11,inner=outer-(i%9===0?10:i%3===0?7:4);
      return L(x+Math.sin(angle)*inner,y+Math.cos(angle)*inner,x+Math.sin(angle)*outer,y+Math.cos(angle)*outer,navy,i%9===0?1.6:.7);
    });
    out+=T(x,y-r+36,'北',navy,13,'middle')+T(x+66,y+4,'东',navy,12,'middle')+
      T(x,y+r-27,'南',navy,12,'middle')+T(x-66,y+4,'西',navy,12,'middle');
    out+=L(x,y-55,x,y+55,'#788b90',.85,'3 4');
    const angle=-direction*Math.atan(strength*.65)*180/Math.PI*t;
    out+=G(`translate(${x} ${y}) rotate(${angle})`,P('M0 -57L9 0L0 7L-9 0Z','#913d3e',.8,'#d76055')+
      P('M0 57L9 0L0 -7L-9 0Z','#496c89',.8,'#6c98b3')+T(0,-34,'N','#fff8f3',10,'middle'))+C(x,y,4,brass,navy);
    out+=L(x,35,x,270,'#3b2520',6)+L(x,35,x,270,'#b88259',3)+L(x-1,36,x-1,270,'#f4d197',.8);
    if(direction&&t)out+=arrow(x,direction>0?76:234,x,direction>0?35:270,gold,2.5);
    out+=panel(487,62,239,174)+T(510,92,'导线正下方',ink,15)+T(510,117,'磁针所受磁场示意',dim,11);
    out+=arrow(603,203,603,140,cyan,2.5)+T(596,138,'地磁场',cyan,11,'end');
    if(direction&&t){
      const fx=603-direction*(30+strength*12)*t;
      out+=arrow(603,203,fx,203,gold,2.4)+T(fx,225,'导线磁场',gold,10,'middle')+
        L(603,203,fx,140,coral,2,'4 4');
    }
    return out;
  }

  function switchBlade(x,y,closed,color){
    return C(x,y,4,steel)+C(x+31,y,4,steel)+L(x,y,x+30,closed?y:y-14,color,3.2);
  }
  function relay({on,supply,t}){
    const travel=on?t:0,closed=travel>.98, lit=closed&&supply;
    const control=on?cyan:'#8ba8b6', load=lit?gold:'#8ba8b6', end=100+19*travel, tip=101+23*travel;
    let out=background+panel(39,37,326,225)+panel(421,37,319,225);
    out+=T(56,61,'低压控制回路',cyan,17)+T(442,61,'工作回路',gold,17);
    out+=L(88,119,88,160,control,3)+L(88,185,88,223,control,3)+P('M88 119H239V130',control,3)+
      P('M239 188V223H161M130 223H88',control,3)+switchBlade(130,223,on,control);
    out+=L(74,160,102,160,control,3)+L(80,185,96,185,control,3)+T(109,178,'电源',dim,11)+T(125,246,'控制开关',dim,11);
    out+=R(199,131,82,63,'#263c4a',9,'#94b1b7')+R(228,119,22,82,steel,4);
    out+=ticks(8,i=>E(239,139+i*6,42,7,'none',on?'#e8bd81':'#bb8c63'));
    out+=T(286,175,'线圈',dim,11);
    out+=L(168,100,292,end,'#172b38',12)+L(168,98,292,end-2,steel,7)+C(168,100,7,brass)+T(191,86,'可动衔铁',ink,11);
    out+=L(292,end,449,tip,'#d5cbb0',2.6,'5 4')+T(371,88,'绝缘连杆',dim,10,'middle');
    out+=L(449,124,479,tip,load,3)+C(449,124,4,steel)+C(480,124,4,steel)+L(480,124,557,124,load,3);
    out+=P('M603 124H653V166M653 184V222H599M568 222H449V124',load,3)+
      switchBlade(568,222,supply,load)+L(636,166,670,166,load,3)+L(644,184,662,184,load,3)+T(676,180,'电源',dim,11);
    if(lit)out+=C(580,124,58,'url(#lab-lamp)');
    out+=C(580,124,23,lit?'#f6d58b':'#3c5261',lit?gold:'#9eb9c4')+
      P('M569 114L591 134M591 114L569 134',lit?'#8b5727':dim,1.6)+T(580,166,'指示灯',dim,11,'middle')+
      T(489,103,'常开触点',dim,11)+T(568,246,'工作电源开关',dim,11);
    return out;
  }

  Object.defineProperty(window,'labApparatus',{value:Object.freeze({spring,gravity,hydrostatic,atmosphere,wireCompass,relay})});
})();
