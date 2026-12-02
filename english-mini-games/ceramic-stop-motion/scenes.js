const chapters=[
  {name:"走位",title:"把小龙带进镜头",guide:"to the left 指舞台左边，to the right 指舞台右边。每按一次走位键，拍下一步。"},
  {name:"快慢",title:"慢慢演，快快演",guide:"slow / slowly 要把步速拨到慢走，quick / quickly 要拨到快走。换步速的动作不占镜头。"},
  {name:"转身",title:"看看小龙朝哪边",guide:"forward 是朝着小龙面向的方向，backward 是朝相反方向退。Turn around 会把朝向反过来。"},
  {name:"公演",title:"拍完一段小表演",guide:"to the blue tile 表示走到蓝色地砖为止。wait for two beats 就按两次「等一拍」。"}
];
const colored = {
  green:{slot:1,en:"green",cn:"青"},
  yellow:{slot:3,en:"yellow",cn:"黄"},
  blue:{slot:5,en:"blue",cn:"蓝"}
};
const actionNames={left:"左移",right:"右移",jump:"跳跃",turn:"转身",wait:"等一拍",bow:"鞠躬"};
const paceNames={slow:"慢",normal:"常",quick:"快"};
const scenes=[
  [
    [[2,"right",[["right",2],["jump",1]]],[4,"left",[["left",2],["jump",1]]]],
    [[3,"left",[["left",2],["right",1]]],[3,"right",[["right",2],["left",1]]]],
    [[1,"right",[["jump",2],["right",3]]],[5,"left",[["jump",2],["left",3]]]],
    [[0,"right",[["right",3],["wait",1],["right",1]]],[6,"left",[["left",3],["wait",1],["left",1]]]],
    [[5,"left",[["left",1],["jump",2],["left",2]]],[1,"right",[["right",1],["jump",2],["right",2]]]],
    [[2,"right",[["right",3],["left",2],["jump",1]]],[4,"left",[["left",3],["right",2],["jump",1]]]],
    [[3,"right",[["right",1],["wait",2],["left",3]]],[3,"left",[["left",1],["wait",2],["right",3]]]],
    [[1,"right",[["right",2],["jump",1],["right",2],["bow",1]]],[5,"left",[["left",2],["jump",1],["left",2],["bow",1]]]]
  ],
  [
    [[2,"right",[["right",2,"slow"],["right",1,"quick"]]], [4,"left",[["left",2,"slow"],["left",1,"quick"]]]],
    [[4,"left",[["left",2,"quick"],["jump",1],["left",1,"slow"]]], [2,"right",[["right",2,"quick"],["jump",1],["right",1,"slow"]]]],
    [[1,"right",[["right",3,"slow"],["left",2,"quick"]]], [5,"left",[["left",3,"slow"],["right",2,"quick"]]]],
    [[3,"right",[["right",2,"quick"],["wait",1],["left",1,"slow"]]], [3,"left",[["left",2,"quick"],["wait",1],["right",1,"slow"]]]],
    [[0,"right",[["right",1,"slow"],["right",2,"quick"],["right",1,"slow"]]], [6,"left",[["left",1,"slow"],["left",2,"quick"],["left",1,"slow"]]]],
    [[3,"left",[["left",1,"slow"],["jump",2],["right",3,"quick"]]], [3,"right",[["right",1,"slow"],["jump",2],["left",3,"quick"]]]],
    [[1,"right",[["right",3,"quick"],["wait",2],["right",1,"slow"]]], [5,"left",[["left",3,"quick"],["wait",2],["left",1,"slow"]]]],
    [[5,"left",[["left",2,"slow"],["left",2,"quick"],["bow",1]]], [1,"right",[["right",2,"slow"],["right",2,"quick"],["bow",1]]]]
  ],
  [
    [[2,"right",[["forward",2],["turn",1],["forward",1]]],[4,"left",[["forward",2],["turn",1],["forward",1]]]],
    [[3,"left",[["backward",2],["turn",1],["backward",1]]],[3,"right",[["backward",2],["turn",1],["backward",1]]]],
    [[3,"right",[["turn",1],["forward",2],["jump",1]]],[3,"left",[["turn",1],["forward",2],["jump",1]]]],
    [[1,"left",[["backward",3],["wait",1],["forward",1]]],[5,"right",[["backward",3],["wait",1],["forward",1]]]],
    [[2,"right",[["forward",2,"slow"],["turn",1],["forward",2,"quick"]]], [4,"left",[["forward",2,"slow"],["turn",1],["forward",2,"quick"]]]],
    [[4,"right",[["turn",1],["backward",1],["forward",3]]],[2,"left",[["turn",1],["backward",1],["forward",3]]]],
    [[3,"left",[["forward",1],["turn",1],["backward",1],["bow",1]]],[3,"right",[["forward",1],["turn",1],["backward",1],["bow",1]]]],
    [[2,"right",[["forward",3],["turn",1],["forward",1],["turn",1],["jump",2]]],[4,"left",[["forward",3],["turn",1],["forward",1],["turn",1],["jump",2]]]]
  ],
  [
    [[0,"right",[["tile","green"],["bow",1],["tile","blue"],["jump",2]]],[6,"left",[["tile","blue"],["bow",1],["tile","green"],["jump",2]]]],
    [[1,"right",[["tile","yellow","slow"],["wait",2],["tile","blue","quick"]]], [5,"left",[["tile","yellow","slow"],["wait",2],["tile","green","quick"]]]],
    [[0,"right",[["tile","blue","quick"],["turn",1],["tile","yellow","slow"],["bow",1]]], [6,"left",[["tile","green","quick"],["turn",1],["tile","yellow","slow"],["bow",1]]]],
    [[6,"right",[["tile","yellow"],["turn",1],["backward",2],["wait",1]]],[0,"left",[["tile","yellow"],["turn",1],["backward",2],["wait",1]]]],
    [[1,"right",[["jump",1],["tile","blue"],["turn",1],["forward",2],["bow",1]]],[5,"left",[["jump",1],["tile","green"],["turn",1],["forward",2],["bow",1]]]],
    [[2,"left",[["turn",1],["tile","blue","slow"],["wait",1],["backward",2,"quick"]]], [4,"right",[["turn",1],["tile","green","slow"],["wait",1],["backward",2,"quick"]]]],
    [[2,"right",[["tile","yellow","quick"],["jump",2],["tile","green","slow"],["bow",1]]], [4,"left",[["tile","yellow","quick"],["jump",2],["tile","blue","slow"],["bow",1]]]],
    [[0,"right",[["tile","green","slow"],["bow",1],["tile","yellow","quick"],["turn",1],["backward",2],["jump",1]]],
      [6,"left",[["tile","blue","slow"],["bow",1],["tile","yellow","quick"],["turn",1],["backward",2],["jump",1]]]]
  ]
];
const movement=new Set(["left","right","forward","backward","tile"]);
const word=n=>["zero","one","two","three","four","five","six"][n];
const opposite=dir=>dir==="left"?"right":"left";

function poseAfter(pose,action){
  const {kind}=action;
  return {
    slot:pose.slot+(kind==="left"?-1:kind==="right"?1:0),
    face:kind==="turn"?opposite(pose.face):pose.face
  };
}

function describe(code,n,speed){
  if(code==="tile"){
    const color=colored[n];
    const adverb=speed==="slow"?" slowly":speed==="quick"?" quickly":"";
    return {text:"Walk"+adverb+" to the "+color.en+" tile.",zh:"走到"+color.cn+"色地砖"+(speed==="slow"?"，慢走":speed==="quick"?"，快走":"")+"。"};
  }
  if(movement.has(code)){
    const directions={left:"to the left",right:"to the right",forward:"forward",backward:"backward"};
    const chinese={left:"向左",right:"向右",forward:"向前",backward:"向后"};
    return {text:"Take "+word(n)+(speed==="slow"?" slow":speed==="quick"?" quick":"")+(n===1?" step ":" steps ")+directions[code]+".",
      zh:chinese[code]+(speed==="slow"?"慢":speed==="quick"?"快":"")+"走 "+n+" 步。"};
  }
  if(code==="jump")return {text:"Jump "+(n===2?"twice":"once")+" in place.",zh:"原地跳 "+n+" 次。"};
  if(code==="wait")return {text:"Wait for "+word(n)+" beat"+(n===1?"":"s")+".",zh:"停 "+n+" 拍。"};
  if(code==="turn")return {text:"Turn around.",zh:"转身，朝向相反的一边。"};
  return {text:"Take a bow.",zh:"鞠躬一次。"};
}

function mission(id,variant=false){
  const chapter=Math.floor(id/8);
  const index=id%8;
  const [slot,face,steps]=scenes[chapter][index][variant?1:0];
  let pose={slot,face};
  const tape=[];
  const notes=steps.map(([code,n,speed],line)=>{
    let kind=code;
    let count=n;
    if(code==="forward"||code==="backward")kind=code==="forward"?pose.face:opposite(pose.face);
    if(code==="tile"){
      const goal=colored[n].slot;
      kind=goal<pose.slot?"left":"right";
      count=Math.abs(goal-pose.slot);
    }
    for(let i=0;i<count;i++){
      const action={kind,speed:speed??null,line};
      tape.push(action);
      pose=poseAfter(pose,action);
    }
    return describe(code,n,speed);
  });
  return {chapter,index,start:{slot,face},notes,tape};
}

function mismatch(expected,actual){
  for(let i=0;i<Math.min(expected.length,actual.length);i++){
    const shot=expected[i];
    if(shot.kind!==actual[i].kind||(shot.speed&&shot.speed!==actual[i].speed)){
      return {line:shot.line,frame:i,kind:"different"};
    }
  }
  if(actual.length<expected.length)return {line:expected[actual.length].line,frame:actual.length,kind:"missing"};
  if(actual.length>expected.length)return {line:null,frame:expected.length,kind:"extra"};
  return null;
}
