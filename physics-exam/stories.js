import {node,action,select,range,numberField,station,figure,colors as C,line,text,dot,arrow,table} from "./ui.js";


export function optics(parent,id){
  if(id===9){reflection(parent);return;}
  if(id===10){mirror(parent);return;}
  lens(parent);
}
function reflection(parent){
  const p=station(parent,"光的反射作图","在图上选法线点和反射光线上一点，再核对三线的位置与角度。也可在下方填写反射角作图。");
  const f=figure("入射光及待补的法线与反射光",740,318);
  const incidence=select("入射角",[[20,"20°"],[35,"35°"],[55,"55°"]],35,reset);
  const drawWhat=select("选择要画的线",[["normal","法线"],["ray","反射光"]],"normal",()=>{});
  const sign=numberField("我填写的反射角 / °",0,89,1,"");
  const fold=action("折右侧纸板",()=>{
    folded=!folded;fold.textContent=folded?"展开纸板":"折右侧纸板";draw();
    p.status.textContent=folded?"右侧纸板离开原平面。观察板上光迹。":"纸板已展开。";
  });
  p.controls.append(incidence.wrap,drawWhat.wrap,sign.wrap);
  p.box.append(f.wrap);
  const O=[370,245];
  let normal=null,ray=null,folded=false,checked=false,reverse=false;
  f.canvas.dataset.interactive="";
  f.canvas.addEventListener("click",e=>{
    const pt=f.point(e);
    if(pt[1]>O[1]-12){p.status.textContent="请点击反射平面上位于镜面上方的一点。";return;}
    if(drawWhat.input.value==="normal")normal=pt;
    else ray=pt;
    checked=false;draw();
  });
  p.tools.append(action("用填写的角度补图",()=>{
    if(!Number.isFinite(sign.input.valueAsNumber)){p.status.textContent="请先填入你判断的反射角。";return;}
    const theta=sign.input.valueAsNumber*Math.PI/180;
    normal=[O[0],67];ray=[O[0]+185*Math.sin(theta),O[1]-185*Math.cos(theta)];
    checked=false;draw();
  }),action("核对光路",verify,"primary"),fold,action("沿原反射光路反向照射",()=>{
    if(!checked){p.status.textContent="先补好原来的光路并核对。";return;}
    reverse=!reverse;folded=false;draw();p.status.textContent="新入射光沿原反射路径返回，观察新的反射方向。";
  }),action("清除作图",reset));
  p.finish();reset();
  function reset(){
    normal=null;ray=null;checked=false;reverse=false;folded=false;sign.input.value="";
    fold.textContent="折右侧纸板";p.status.textContent="";draw();
  }
  function verify(){
    if(!normal||!ray){p.status.textContent="法线与反射光要都画出。";return;}
    const r=Math.atan2(ray[0]-O[0],O[1]-ray[1])*180/Math.PI;
    if(Math.abs(Math.atan2(normal[0]-O[0],O[1]-normal[1])*180/Math.PI)>5){p.status.textContent="请修正法线。它应经过入射点并垂直镜面。";return;}
    if(Math.abs(r-Number(incidence.input.value))>5){p.status.textContent="反射线的位置还需调整。先从法线量角，再检查是否在入射光的另一侧。";return;}
    checked=true;draw();p.status.textContent="光路正确。反射角等于入射角，方向从入射点指向反射线。";
  }
  function draw(){
    f.clear();const c=f.picture;
    c.fillStyle="#244151";c.fillRect(90,27,560,218);
    if(folded){c.fillStyle="#3c555e";c.fillRect(371,27,279,218);}
    line(c,67,245,671,245,C.white,4);
    text(c,"平面镜",368,281);
    const a=Number(incidence.input.value)*Math.PI/180;
    const entry=[O[0]-207*Math.sin(a),O[1]-207*Math.cos(a)];
    const correct=[O[0]+207*Math.sin(a),O[1]-207*Math.cos(a)];
    arrow(c,...(reverse?correct:entry),...O,C.gold,3);
    dot(c,...O,5,C.gold);
    if(normal)line(c,...O,normal[0],normal[1],C.muted,2,[6,5]);
    if(ray&&!folded&&!reverse)arrow(c,...O,...(checked?correct:ray),C.cyan,3);
    if(reverse)arrow(c,...O,...entry,C.cyan,3);
    text(c,reverse?"反向照射":folded?"右侧纸板已折离":"先补法线，再作反射光",370,307,C.muted,16);
  }
}

function mirror(parent){
  const p=station(parent,"平板玻璃成像与白纸标点","在玻璃板后移动替代蜡烛找到重合位置，记录白纸上的物点与像点，再用光屏检验。");
  const fig=figure("平板玻璃两侧的蜡烛、白纸和白屏",740,315);
  const glass=select("镜面器材",[["glass","薄玻璃板"],["mirror","不透光平面镜"]],"glass",draw);
  const object=range("物到镜面的距离",5,25,1,12,draw," cm");
  const target=range("替代蜡烛到镜面的距离",5,25,1,20,draw," cm");
  const height=select("原蜡烛高度",[[5,"5 cm"],[8,"8 cm"],[11,"11 cm"]],8,draw);
  const size=select("替代蜡烛高度",[[5,"5 cm"],[8,"8 cm"],[11,"11 cm"]],8,draw);
  const screen=action("撤掉替代物，放置白屏",()=>{
    whiteScreen=!whiteScreen;
    screen.textContent=whiteScreen?"撤下白屏，还原替代物":"撤掉替代物，放置白屏";
    draw();
    p.status.textContent=whiteScreen?"请观察放在像的位置时，白屏能否接到清晰的烛焰。":"继续移动替代蜡烛，找重合位置。";
  });
  const thick=select("玻璃板状态",[["thin","较薄、垂直"],["thick","玻璃偏厚"],["lean","玻璃板未竖直"]],"thin",draw);
  p.controls.append(glass.wrap,object.wrap,target.wrap,height.wrap,size.wrap,thick.wrap);
  const log=table(["物点到镜面 / cm","像点到镜面 / cm","像的高度 / cm","连接方向"]);
  p.box.append(fig.wrap,log.wrap);
  p.tools.append(action("在白纸上标记物点和像点",record,"primary"),screen);
  p.finish();
  let whiteScreen=false,rows=[],marked=null;
  draw();
  function record(){
    if(whiteScreen){p.status.textContent="先撤下白屏，用替代蜡烛找到像点。";return;}
    if(glass.input.value!=="glass"){p.status.textContent="不透光镜面挡住了镜后的替代蜡烛。换薄玻璃板，再做重合比较。";return;}
    if(thick.input.value!=="thin"){p.status.textContent=thick.input.value==="thick"?"玻璃较厚时前后两表面都可能反射。先换较薄玻璃板。":"玻璃板倾斜会让像的位置发生偏离。先把板竖直。";return;}
    if(object.input.value!==target.input.value||height.input.value!==size.input.value){
      p.status.textContent="还没有完全重合。检查两边的距离，也比较蜡烛的高度。";return;
    }
    const row=[object.input.value,target.input.value,height.input.value,"连线垂直镜面"];
    if(!rows.some(x=>x.join()===row.join()))rows.push(row);
    marked=Number(object.input.value);log.set(rows);draw();
    p.status.textContent="已标记一组物点、像点。再改物距或蜡烛大小对照，然后放白屏验像。";
  }
  function draw(){
    fig.clear();const c=fig.picture;
    c.fillStyle="#e8e9de";c.fillRect(67,221,604,56);
    const O=370,x=O-10*object.input.valueAsNumber,v=O+10*target.input.valueAsNumber,virtual=O+10*object.input.valueAsNumber;
    const slant=thick.input.value==="lean"?-42:0;
    line(c,O,243,O+slant,49,glass.input.value==="glass"?C.cyan:"#d2d9df",thick.input.value==="thick"?12:5);
    text(c,glass.input.selectedOptions[0].text,368,42,C.cyan,16);
    const candle=(x,h,color,ghost=false)=>{
      const top=222-8*h;
      if(ghost){line(c,x,222,x,top,color,9,[5,5]);dot(c,x,top-8,5,color);}
      else{c.fillStyle=color;c.fillRect(x-8,top,16,222-top);dot(c,x,top-8,6,C.gold);}
    };
    candle(x,Number(height.input.value),C.gold);
    if(whiteScreen){c.fillStyle="#fffefa";c.fillRect(v-12,90,24,133);text(c,"白屏",v,66,C.white,15);}
    else{
      if(glass.input.value==="glass")candle(v,Number(size.input.value),C.cyan);
      candle(virtual+(slant?-18:0),Number(height.input.value),C.coral,true);
      if(thick.input.value==="thick")candle(virtual+10,Number(height.input.value),"#ad91c1",true);
    }
    if(marked!==null){const a=O-10*marked,b=O+10*marked;line(c,a,247,b,247,"#386474",2,[5,4]);dot(c,a,247,5,C.ink);dot(c,b,247,5,C.ink);text(c,"O",370,267,C.ink,15);}
    text(c,"烛光在玻璃板前反射；虚像位置用虚线表示",370,304,C.muted,15);
  }
}

function lens(parent){
  const p=station(parent,"凸透镜独立操作台","先用平行光找到焦点，再切换发光物体。调整三器材同高，移动光屏，自己判读清晰像。");
  const fig=figure("光具座上的发光物、凸透镜、屏幕与刻度",760,338);
  const stage=select("任务阶段",[["focus","平行光找焦距"],["image","物距与成像"]],"focus",draw);
  const u=range("物距 u",4,30,.5,17,draw," cm");
  const screen=range("屏到透镜",4,38,.5,19,draw," cm");
  const size=range("发光物大小",2,6,1,4,draw," 格");
  const height=range("发光物中心高度",0,10,.5,5,draw," cm");
  const heightScreen=range("光屏中心高度",0,10,.5,3,draw," cm");
  const predictor=select("我的预测",[["","请选择"],["small","倒立缩小实像"],["equal","倒立等大实像"],["large","倒立放大实像"],["parallel","出射光平行，有限处无像"],["virtual","正立放大虚像"]],"",()=>{});
  const focal=select("更换凸透镜",[[8,"透镜 A"],[10,"透镜 B"],[12,"透镜 C"]],10,resetFocal);
  let unlocked=false,showGuide=false,removed=false,rows=[];
  const lamp=action("移走光屏观察",()=>{
    removed=!removed;lamp.textContent=removed?"放回光屏":"移走光屏观察";draw();
  });
  const axes=action("核对后显示参考光路",()=>{
    if(!unlocked){p.status.textContent="先找到焦点并记录焦距。";return;}
    showGuide=!showGuide;draw();
  });
  const records=table(["f / cm","u / cm","v / cm","观察与判断"]);
  p.controls.append(focal.wrap,stage.wrap,u.wrap,screen.wrap,size.wrap,height.wrap,heightScreen.wrap,predictor.wrap);
  p.box.append(fig.wrap,records.wrap);
  p.tools.append(action("记录本次观察",record,"primary"),lamp,axes);
  p.finish();draw();
  function resetFocal(){
    unlocked=false;showGuide=false;removed=false;
    lamp.textContent="移走光屏观察";
    stage.input.value="focus";predictor.input.value="";
    p.status.textContent="已更换透镜，先移动光屏重新测定焦距。";
    draw();
  }
  function result(){
    const distance=u.input.valueAsNumber,originalF=Number(focal.input.value);
    if(distance===originalF)return {kind:"parallel",distance,v:Infinity,m:0,title:"有限处无像"};
    const v=originalF*distance/(distance-originalF),m=-v/distance;
    const kind=v<0?"virtual":Math.abs(m)===1?"equal":Math.abs(m)>1?"large":"small";
    return {kind,distance,v,m,title:{"virtual":"正立放大虚像","equal":"倒立等大实像","large":"倒立放大实像","small":"倒立缩小实像"}[kind]};
  }
  function record(){
    const fMode=stage.input.value==="focus",originalF=Number(focal.input.value);
    if(fMode){
      if(removed||Math.abs(screen.input.valueAsNumber-originalF)>.55){
        p.status.textContent="移动光屏，找平行光会聚的最小光斑，再记录焦距。";return;
      }
      unlocked=true;stage.input.value="image";draw();
      p.status.textContent="焦点观察完成，记录 f＝"+originalF+" cm。现在选择物距并先作预测。";return;
    }
    if(!unlocked){p.status.textContent="先用平行光确定焦距。";return;}
    if(height.input.valueAsNumber!==5||heightScreen.input.valueAsNumber!==5){
      p.status.textContent="发光物、镜心和光屏中心高度还未对齐。";return;
    }
    if(!predictor.input.value){p.status.textContent="先填你预计的像的性质。";return;}
    const {kind,distance,v,title}=result();
    if(kind!==predictor.input.value){
      p.status.textContent="预测与观察不符。用已测焦距比较物距，再检查屏与透镜的位置。";return;
    }
    if(v>0&&Number.isFinite(v)&&(removed||Math.abs(v-screen.input.valueAsNumber)>1)){
      if(v>38){p.status.textContent="这一档像距超出光具座，稍增物距再观察这一类实像。";return;}
      p.status.textContent="继续移动白屏，让像达到清晰，再记录屏离透镜的距离。";return;
    }
    if(kind==="virtual"&&!removed){p.status.textContent="先检验屏上无法承接，再撤屏从镜的另一侧观察。";return;}
    const row=[originalF,distance,Number.isFinite(v)?+Math.abs(v).toFixed(1):"—",title];
    if(!rows.some(x=>x[0]===originalF&&x[1]===distance))rows.push(row);
    records.set(rows);predictor.input.value="";
    p.status.textContent="记录完成。当前透镜已观察 "+new Set(rows.filter(r=>r[0]===originalF).map(r=>r[3])).size+" / 5 种物距情形。";
  }
  function objectArrow(c,x,y,size,color){
    arrow(c,x,y,x,y-size,color,Math.abs(size)>20?4:2);
    text(c,"F",x+12,y-size*.65,color,16,"left");
  }
  function draw(){
    const fMode=stage.input.value==="focus",originalF=Number(focal.input.value);
    const objectSize=size.input.valueAsNumber*10;
    u.wrap.hidden=fMode;size.wrap.hidden=fMode;predictor.wrap.hidden=fMode;height.wrap.hidden=fMode;heightScreen.wrap.hidden=fMode;
    fig.clear();const c=fig.picture,X=361,base=183,unit=8;
    const {v,m,distance,kind}=result();
    const sx=X+screen.input.valueAsNumber*unit;
    const hx=base+(5-height.input.valueAsNumber)*11;
    const sy=base+(5-heightScreen.input.valueAsNumber)*11;
    line(c,31,base,729,base,C.muted,1,[7,5]);
    line(c,34,302,724,302,C.muted,2);
    for(let i=-40;i<=40;i+=5){
      const x=X+i*unit;
      line(c,x,302,x,291,C.white,1);
      text(c,i===0?"O":Math.abs(i),x,328,C.muted,14);
    }
    c.beginPath();c.ellipse(X,base,13,72,0,0,Math.PI*2);c.fillStyle="#5cbacb88";c.fill();c.strokeStyle=C.cyan;c.stroke();
    line(c,X,253,X,302,C.muted,2);
    if(!removed){c.fillStyle="#dae0d6";c.fillRect(sx-7,sy-65,14,130);line(c,sx,sy+65,sx,302,C.muted,2);text(c,"白屏",sx,90,C.white,15);}
    if(fMode){
      for(const y of [-49,-24,24,49]){
        arrow(c,84,base+y,X,base+y,C.gold);
        const end=base+y*(1-(sx-X)/(originalF*unit));
        if(!removed)line(c,X,base+y,sx,end,C.gold,2);
        if(!removed)dot(c,sx,end,2.8,C.gold);
      }
      if(!removed&&Math.abs(screen.input.valueAsNumber-originalF)<.6)dot(c,sx,base,5,C.gold);
      text(c,"平行光源",85,101,C.gold,16);
      return;
    }
    const ox=X-distance*unit;
    objectArrow(c,ox,hx,objectSize,C.gold);
    line(c,ox,hx,ox,302,C.muted,2);
    if(unlocked&&showGuide){
      for(const mult of [-2,-1,1,2]){
        dot(c,X+mult*unit*originalF,base,4,C.cyan);
        text(c,Math.abs(mult)===1?"F":"2F",X+mult*unit*originalF,base+22,C.cyan,15);
      }
      const top=hx-objectSize;
      line(c,ox,top,X,top,C.gold,1.6);
      const imageX=Number.isFinite(v)?X+v*unit:727,imageY=Number.isFinite(v)?base+(top-base)*m:base;
      line(c,X,top,X+2*unit*originalF,2*base-top,C.gold,1.6);
      if(v>0&&Number.isFinite(v)&&imageX<=729)line(c,ox,top,imageX,imageY,C.cyan,1.6);
      if(v<0){line(c,X,top,imageX,imageY,C.cyan,1.3,[6,5]);line(c,ox,top,X,base,C.cyan,1.6);}
    }
    if(kind==="virtual"&&removed&&unlocked){
      const ix=X+v*unit;
      if(ix>28)objectArrow(c,ix,base,Math.min(83,m*objectSize),C.coral);
      else text(c,"虚像在物体侧，模拟像距超出当前光具座",360,54,C.coral,16);
    }
    if(v>0&&Number.isFinite(v)&&!removed){
      const delta=Math.abs(screen.input.valueAsNumber-v),iy=base+(hx-base)*m;
      const aligned=Math.abs(iy-sy)<30;
      if(delta<2.5&&aligned){
        c.save();if(delta>1)c.globalAlpha=.35;
        objectArrow(c,sx,iy,Math.max(-78,Math.min(78,objectSize*m)),"#263d49");
        c.restore();
      }
    }
  }
}

export function pinhole(parent){
  const p=station(parent,"小孔成像","移动物体或白屏，观察孔前后两条代表性光线。小孔直径改变时，比较像的明暗与清晰程度。");
  const f=figure("点光线通过小孔后在白屏形成倒像",740,313);
  const u=range("物到小孔",12,30,1,18,draw," cm");
  const v=range("白屏到小孔",8,30,1,16,draw," cm");
  const diameter=range("小孔直径",.5,4,.5,1,draw," mm");
  let rays=true;
  const toggle=action("隐藏光路",()=>{rays=!rays;toggle.textContent=rays?"隐藏光路":"显示光路";draw();});
  p.controls.append(u.wrap,v.wrap,diameter.wrap);
  p.box.append(f.wrap);
  p.tools.append(toggle,action("观察屏上像",()=>{
    p.status.textContent="当前白屏上的像倒立，模拟像高 "+(5*v.input.valueAsNumber/u.input.valueAsNumber).toFixed(1)+" cm。比较移动白屏前后的记录。";
  },"primary"));
  p.finish();draw();
  function draw(){
    const a=u.input.valueAsNumber,b=v.input.valueAsNumber,d=diameter.input.valueAsNumber;
    f.clear();const c=f.picture,px=362,py=158,x1=px-a*8,x2=px+b*8,h=42,h2=h*b/a;
    line(c,53,py,685,py,C.muted,1,[6,5]);
    line(c,px,37,px,py-d*2.2,C.white,8);line(c,px,py+d*2.2,px,280,C.white,8);
    c.fillStyle="#f1ecdc";c.fillRect(x2-9,py-108,18,216);
    arrow(c,x1,py+h,x1,py-h,C.gold,4);
    if(rays){
      arrow(c,x1,py-h,px,py,C.cyan,2);
      arrow(c,px,py,x2,py+h2,C.cyan,2);
      arrow(c,x1,py+h,px,py,C.coral,2);
      arrow(c,px,py,x2,py-h2,C.coral,2);
    }
    c.save();c.globalAlpha=.45+d*.13;c.filter="blur("+Math.max(0,d-1)*.85+"px)";
    arrow(c,x2,py-h2,x2,py+h2,"#10283c",4);c.restore();
    text(c,"发光物",x1,42,C.gold,17);text(c,"不透明板",px,26);text(c,"白屏",x2,41);
  }
}

export function sound(parent){
  const p=station(parent,"声音波形观察台","用同一时间窗看完整波的数量。改变频率听音调，保持频率不变时再改变振幅。");
  const fig=figure("同一时间窗内两条声音波形",740,325);
  const frequency=range("波形乙的频率",100,500,50,300,draw," Hz");
  const loudness=range("波形乙的振幅",1,8,1,5,draw," 格");
  const tone=select("波形乙音色",[["sine","正弦"],["triangle","三角波"],["square","方波"]],"sine",draw);
  let audio;
  p.controls.append(frequency.wrap,loudness.wrap,tone.wrap);
  p.box.append(fig.wrap);
  p.tools.append(action("听甲",()=>listen(200,.075,"sine")),action("听乙",()=>listen(frequency.input.valueAsNumber,loudness.input.valueAsNumber*.018,tone.input.value),"primary"));
  p.finish();draw();
  async function listen(freq,volume,type){
    try{
      audio ||= new (window.AudioContext||window.webkitAudioContext)();
      await audio.resume();
      const oscillation=audio.createOscillator(),gain=audio.createGain(),time=audio.currentTime;
      oscillation.type=type;oscillation.frequency.value=freq;gain.gain.setValueAtTime(0,time);
      gain.gain.linearRampToValueAtTime(volume,time+.03);
      gain.gain.linearRampToValueAtTime(0,time+.62);
      oscillation.connect(gain).connect(audio.destination);oscillation.start();oscillation.stop(time+.65);
    }catch{p.status.textContent="这台设备暂时不能播放示音，可以继续观察图上的波形。";}
  }
  function draw(){
    fig.clear();const c=fig.picture;
    const wave=(freq,amplitude,base,type,color)=>{
      line(c,72,base,695,base,C.muted,1,[5,5]);c.beginPath();
      for(let i=0;i<=620;i++){
        const phase=i/620*.02*freq*2*Math.PI,s=Math.sin(phase);
        const y=type==="triangle"?2/Math.PI*Math.asin(s):type==="square"?Math.sign(s):s;
        if(i)c.lineTo(72+i,base-y*amplitude);
        else c.moveTo(72,base-y*amplitude);
      }
      c.strokeStyle=color;c.lineWidth=2.6;c.stroke();
    };
    wave(200,32,93,"sine",C.gold);
    wave(frequency.input.valueAsNumber,loudness.input.valueAsNumber*8,227,tone.input.value,C.cyan);
    text(c,"甲",36,99,C.gold,18);text(c,"乙",36,233,C.cyan,18);
    for(let i=0;i<=20;i+=5){
      const x=72+31*i;line(c,x,274,x,282,C.white,1.2);text(c,i,x,302,C.white,14);
    }
    text(c,"时间 / ms",695,318,C.muted,13,"right");
  }
}

export function flow(parent){
  const p=station(parent,"同高管道的流速与压强","分别调流量、两段截面或液体密度。观察两支测压管，比较液柱高度差和压强差。");
  const fig=figure("宽窄管道、流线和开放式测压管",740,340);
  const flowInput=range("体积流量",0,6,.5,3,update," L/s");
  const neck=select("窄段面积",[[20,"20 cm²"],[30,"30 cm²"],[45,"45 cm²"]],30,update);
  const tube=select("宽段面积",[50,60,80,100].map(a=>[a,a+" cm²"]),60,update);
  const liquid=select("液体密度 / kg/m³",[[800,"油 800"],[1000,"水 1000"],[1200,"盐水 1200"]],1000,update);
  const logs=table(["流量 / L/s","宽段面积 / cm²","窄段面积 / cm²","液体密度 / kg/m³","宽段流速 / m/s","窄段流速 / m/s","宽段液柱 / cm","窄段液柱 / cm","压强差 / Pa"]);
  let shown=[],animation=0;
  const reduce=matchMedia("(prefers-reduced-motion: reduce)");
  p.controls.append(flowInput.wrap,tube.wrap,neck.wrap,liquid.wrap);p.box.append(fig.wrap,logs.wrap);
  p.tools.append(action("读取两个测压管",()=>{
    const {q,a1,a2,rho,wide,narrow,h1,h2,delta}=values();
    const row=[q,a1,a2,rho,...[wide,narrow,h1,h2,delta].map(x=>Number(x.toFixed(2)))];
    if(!shown.some(r=>r.join()===row.join()))shown.push(row);
    logs.set(shown);p.status.textContent="已记录。把流量设为零做一组静止对照，或只换液体比较压强差。";
  },"primary"));
  p.finish();update();
  function values(){
    const q=flowInput.input.valueAsNumber,a1=Number(tube.input.value),a2=Number(neck.input.value),rho=Number(liquid.input.value);
    const wide=q*10/a1,narrow=q*10/a2;
    const h1=55-wide**2*100/(2*9.8),h2=55-narrow**2*100/(2*9.8);
    return {q,a1,a2,rho,wide,narrow,h1,h2,delta:rho*9.8*(h1-h2)/100};
  }
  function update(){
    cancelAnimationFrame(animation);
    if(reduce.matches||flowInput.input.valueAsNumber===0)draw(0);
    else{
      function tick(t){draw(t);if(fig.wrap.isConnected)animation=requestAnimationFrame(tick);}
      animation=requestAnimationFrame(tick);
    }
  }
  function draw(now){
    const {q,a1,a2,wide,narrow,h1,h2}=values();
    const c=fig.picture;fig.clear();
    const thin=13+a2/3,thick=13+a1/3,center=248;
    c.beginPath();c.moveTo(65,center-thick);c.lineTo(281,center-thick);c.lineTo(342,center-thin);
    c.lineTo(655,center-thin);c.lineTo(655,center+thin);c.lineTo(342,center+thin);
    c.lineTo(281,center+thick);c.lineTo(65,center+thick);c.closePath();
    c.strokeStyle=C.white;c.lineWidth=2.5;c.fillStyle="#226c88";c.fill();c.stroke();
    for(const [x,h,label] of [[181,h1,"宽段"],[501,h2,"窄段"]]){
      line(c,x-11,62,x-11,center,C.white,2);
      line(c,x+11,62,x+11,center,C.white,2);
      c.fillStyle="#5ab9d3";c.fillRect(x-10,center-h*3,20,h*3);
      line(c,x-11,center-h*3,x+11,center-h*3,C.cyan,2);
      text(c,label+"测压管",x,44,C.white,18);
    }
    if(q>0){
      for(const [x0,w,s] of [[75,200,wide],[347,300,narrow]]){
        for(let i=0;i<5;i++){
          const x=x0+(i*w/5+now*s*.065)%w;
          arrow(c,x-10,center,x+8,center,C.gold,2);
        }
      }
    }
    text(c,"宽段面积 "+a1+" cm²",176,318,C.muted,15);text(c,"窄段面积 "+a2+" cm²",493,318,C.muted,15);
  }
}

export function reading(parent,id){
  const type={1:"ruler",2:"watch",3:"speed",6:"temperature",20:"force",66:"energy"}[id]||"ruler";
  const tab={
    ruler:["刻度尺非零起点","读两端刻度，再用末读数减初读数。",["起点 / cm","终点 / cm"],[[2.30,6.65],[1.40,5.15],[3.50,7.85]]],
    watch:["秒表大小盘","先读累计分钟，再读大盘秒数。",["总时间 / s"],[[140.8],[65.4],[187.2]]],
    speed:["刻度与计时分段","读 A、B、C 所在的刻度和秒表。用末时刻减初时刻得到某一段的时间。",["A–B 路程 / cm","B–C 用时 / s"],[[40,1],[24,2],[75,3]]],
    temperature:["温度计零上与零下","根据相邻数字和小格数判断分度值。",["温度 / ℃"],[[-6],[14],[-4]]],
    force:["弹簧测力计","先确认量程和分度值，从零刻线读指针。",["拉力 / N"],[[2.6],[7],[3.8]]],
    energy:["机械电能表","表窗末位有色，是小数第一位。",["累计读数 / kW·h"],[[324.6],[325.1],[62.8]]],
  }[type];
  const p=station(parent,tab[0],tab[1]);
  const fig=figure("当前仪表及刻度",740,321);
  let sample=0;
  const input=tab[2].map(name=>numberField(name,-100,10000,"any",""));
  p.controls.append(...input.map(x=>x.wrap));
  p.box.append(fig.wrap);
  p.tools.append(action("换一个读数",()=>{
    sample=(sample+1)%3;input.forEach(x=>{x.input.value="";});
    p.status.textContent="";draw();
  }),action("核对读数",()=>{
    const correct=tab[3][sample].every((v,i)=>Math.abs(v-input[i].input.valueAsNumber)<.001);
    if(!correct){p.status.textContent="读数还需检查。看清分度值和起始位置再提交。";return;}
    const [a,b]=tab[3][sample];
    p.status.textContent=type==="ruler"?"两端读对了，物体长 "+(b-a).toFixed(2)+" cm。":"读数正确。";
  },"primary"));
  p.finish();draw();
  function draw(){
    const c=fig.picture;
    const [a,b]=tab[3][sample];fig.clear();
    if(type==="ruler"){
      const X=i=>83+72*i;
      c.fillStyle="#eeeada";c.fillRect(82,159,580,87);
      for(let i=0;i<=80;i++){
        const x=X(i/10);
        line(c,x,159,x,171+(i%10===0?17:i%5===0?8:0),C.ink,1);
        if(i%10===0)text(c,i/10,x,216,C.ink,17);
      }
      line(c,X(a),126,X(b),126,C.gold,17);
      line(c,X(a),126,X(a),160,C.gold,1,[4,3]);
      line(c,X(b),126,X(b),160,C.gold,1,[4,3]);
      text(c,"cm",625,234,C.ink,16);
    }else if(type==="temperature"||type==="force"){
      const therm=type==="temperature",min=therm?-20:0,max=therm?20:sample===1?10:5;
      const step=therm?(sample===2?1:2):sample===1?.5:.2,Y=v=>271-(v-min)/(max-min)*216;
      line(c,354,55,354,271,C.white,12);
      for(let v=min;v<=max+.0001;v+=step){
        const major=therm?Math.abs(v%10)<.0001:Math.abs(v-Math.round(v))<.0001;
        line(c,377,Y(v),major?409:394,Y(v),C.white,1.5);
        if(major)text(c,v.toFixed(0),432,Y(v)+6,C.white,17);
      }
      if(therm){line(c,354,271,354,Y(a),C.coral,6);dot(c,354,273,11,C.coral);}
      else arrow(c,322,Y(a),367,Y(a),C.gold,3);
      text(c,therm?"℃":"N",483,57,C.muted,18);
    }else if(type==="energy"){
      const digits=Math.round(a*10).toString().padStart(5,"0");
      for(let i=0;i<5;i++){
        c.fillStyle=i===4?"#9f3637":"#edf5ea";c.fillRect(174+i*80,103,70,90);
        text(c,digits[i],209+i*80,168,i===4?C.white:C.ink,56);
      }
      text(c,"kW·h",510,237,C.white,22);
    }else if(type==="speed"){
      const start=[8,14,5][sample],middle=start+a,end=middle+a;
      const seconds=[2,2.4,4][sample];
      line(c,110,118,630,118,C.white,4);
      [[145,"A",start,0],[362,"B",middle,seconds],[587,"C",end,seconds+b]].forEach(([x,name,cm,s])=>{
        dot(c,x,118,7,C.gold);
        text(c,name,x,81,C.gold,22);
        text(c,cm+" cm",x,161,C.white,20);
        text(c,s.toFixed(1)+" s",x,207,C.cyan,20);
      });
    }else{
      const cx=360,cy=167,second=a%60,minute=Math.floor(a/60);
      dot(c,cx,cy,133,"#eeefe5");
      for(let i=0;i<300;i++){
        const a=i*Math.PI/150,r=i%25===0?105:i%5===0?110:114;
        line(c,cx+119*Math.sin(a),cy-119*Math.cos(a),cx+r*Math.sin(a),cy-r*Math.cos(a),C.ink,i%5===0?1.4:.7);
        if(i%25===0)text(c,i/5,cx+89*Math.sin(a),cy-89*Math.cos(a)+5,C.ink,13);
      }
      const theta=second*Math.PI/30,angle=(minute+second/60)*Math.PI/5;
      dot(c,cx,cy-48,29,"#ceddd3");
      for(let i=0;i<10;i++){
        const aa=i*Math.PI/5;
        text(c,i,cx+22*Math.sin(aa),cy-48-22*Math.cos(aa)+4,C.ink,8);
      }
      arrow(c,cx,cy-48,cx+18*Math.sin(angle),cy-48-18*Math.cos(angle),C.ink,1.3);
      arrow(c,cx,cy,cx+104*Math.sin(theta),cy-104*Math.cos(theta),"#b83d40",2.3);
      dot(c,cx,cy,4,C.ink);
    }
  }
}

export function magnetic(parent,id){
  const induction=id===81;
  const p=station(parent,induction?"感应电流的条件":"磁场方向测点",induction?
    "导体在磁场中运动时，分别改变回路通断、运动相对磁感线的方向和磁极方向。":
    "选择磁极方向与磁针的位置，在磁场中把小磁针的 N 端转到符合观察的方向。");
  const fig=figure("磁场、导体运动与磁针",740,311);
  const polarity=select("磁场方向",[["right","向右"],["left","向左"]],"right",draw);
  const motion=select("导体运动",[["none","静止"],["along","沿磁感线"],["up","向上切割"],["down","向下切割"]],"up",draw);
  const state=select("开关",[["on","闭合"],["off","断开"]],"on",draw);
  const spot=select("磁针位置",[["left","左极外侧"],["right","右极外侧"],["top","中点上方"]],"right",draw);
  const guess=select("N 端预测",[["","请选择"],["left","向左"],["right","向右"]],"",()=>{});
  const meter=figure("检流计左右偏转",350,185);
  p.controls.append(polarity.wrap,...(induction?[motion.wrap,state.wrap]:[spot.wrap,guess.wrap]));
  const log=table(induction?["磁场","导体运动","回路","指针"]:["磁场设定","测点","磁针 N 端"]);
  const rows=[];
  p.box.append(fig.wrap);
  if(induction)p.box.append(meter.wrap);
  p.box.append(log.wrap);
  p.tools.append(action("观察并记录",()=>{
    if(induction){
      const outcome=sense();
      rows.push([label(polarity),label(motion),label(state),outcome===0?"不偏转":outcome>0?"向右偏转":"向左偏转"]);
    }else{
      if(guess.input.value!==expectedDirection()){p.status.textContent="请再看磁极和当前位置。磁针 N 端沿该点磁场方向。";return;}
      rows.push([label(polarity),label(spot),expectedDirection()==="right"?"向右":"向左"]);
    }
    log.set(rows);p.status.textContent="已记录 "+rows.length+" 组。只改一个条件再对照。";draw();
  },"primary"));
  p.finish();draw();
  function label(field){return field.input.selectedOptions[0].text;}
  function sense(){
    if(state.input.value==="off"||["none","along"].includes(motion.input.value))return 0;
    return (motion.input.value==="up"?1:-1)*(polarity.input.value==="right"?1:-1);
  }
  function expectedDirection(){
    const poles=polarity.input.value==="right";
    return (spot.input.value==="top"?poles:!poles)?"right":"left";
  }
  function draw(){
    fig.clear();const c=fig.picture,right=polarity.input.value==="right";
    const block=(x,name,color)=>{
      c.fillStyle=color;c.fillRect(x-48,112,96,92);text(c,name,x,171,C.white,24);
    };
    block(induction?140:319,right?"N":"S",right?"#a74049":"#39769c");
    block(induction?600:419,right?"S":"N",right?"#39769c":"#a74049");
    if(induction){
      for(const y of [123,154,185])arrow(c,right?206:534,y,right?534:206,y,C.cyan,1.8);
      dot(c,370,154,15,C.gold);text(c,"导体截面",370,258,C.gold);
      if(motion.input.value!=="none"){
        const x=motion.input.value==="along"?(right?450:290):370;
        const y=motion.input.value==="up"?70:motion.input.value==="down"?236:154;
        arrow(c,370,154,x,y,C.gold,3);
      }
      const swing=sense();
      meter.canvas.setAttribute("aria-label","检流计"+(swing===0?"不偏转":swing>0?"右偏":"左偏"));
      const d=meter.picture;
      meter.clear();
      d.fillStyle="#e5efed";d.fillRect(12,14,326,157);
      for(let i=-5;i<=5;i++){
        const a=i*.14,px=175+77*Math.sin(a),py=143-77*Math.cos(a);
        line(d,px,py,175+84*Math.sin(a),143-84*Math.cos(a),C.ink,1.4);
      }
      text(d,"−                 0                 +",173,51,C.ink,16);
      arrow(d,175,143,175+77*Math.sin(swing*.62),143-77*Math.cos(swing*.62),"#a7393d",3);
      text(d,"灵敏电流计",175,164,C.ink,16);
    }else{
      const [x,y]={left:[177,159],right:[560,159],top:[369,56]}[spot.input.value];
      dot(c,x,y,27,"#edf1e9");
      const placed=rows.at(-1)?.[1]===label(spot)&&rows.at(-1)?.[0]===label(polarity);
      if(placed)arrow(c,x-(expectedDirection()==="right"?17:-17),y,x+(expectedDirection()==="right"?17:-17),y,"#ab383d",4);
      else text(c,"N ?",x,y+6,C.ink,16);
    }
  }
}
