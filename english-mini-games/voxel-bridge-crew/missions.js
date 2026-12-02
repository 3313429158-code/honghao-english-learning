"use strict";

const districts = [
  { name:"柳岸河谷", art:"willow", skill:"方向与步数", color:"#2e775c", jobs:[
    [2,[[5,0]]],[1,[[2,1],[3,0]]],[3,[[1,-1],[4,0]]],[1,[[3,2],[2,0]]],
    [3,[[2,-2],[3,0]]],[0,[[4,1],[1,0]]],[4,[[1,-2],[4,0]]],[2,[[3,-2],[2,0]]],
  ] },
  { name:"杏树水道", art:"orchard", skill:"读懂动作顺序", color:"#a25e29", jobs:[
    [1,[[1,1],[4,0]]],[3,[[2,-1],[3,0]]],[0,[[3,1],[2,0]]],[4,[[2,-2],[3,0]]],
    [1,[[1,1],[2,-1],[2,0]]],[3,[[2,-1],[1,2],[2,0]]],
    [2,[[1,-2],[2,1],[2,0]]],[2,[[1,2],[3,-1],[1,0]]],
  ] },
  { name:"紫晶溪谷", art:"quartz", skill:"读地标找转弯处", color:"#69408e", jobs:[
    [0,[[2,1],[3,0]]],[4,[[3,-2],[2,0]]],[1,[[1,2],[4,0]]],[3,[[4,-2],[1,0]]],
    [2,[[1,-1],[2,1],[2,0]]],[1,[[2,2],[2,-1],[1,0]]],
    [3,[[1,-2],[3,1],[1,0]]],[2,[[2,1],[1,-2],[2,0]]],
  ] },
  { name:"灯塔码头", art:"harbor", skill:"带条件的施工指令", color:"#255397", jobs:[
    [1,[[2,1],[3,0]]],[3,[[3,-2],[2,0]]],[1,[[1,2],[4,0]]],[4,[[4,-2],[1,0]]],
    [2,[[2,-1],[2,1],[1,0]]],[1,[[1,2],[2,-1],[2,0]]],
    [3,[[2,-2],[1,1],[2,0]]],[2,[[1,2],[3,-2],[1,0]]],
  ] },
];
const landmarks = [
  { en:"blue buoy", zh:"蓝色浮标", art:"blue" },
  { en:"orange buoy", zh:"橙色浮标", art:"orange" },
  { en:"purple buoy", zh:"紫色浮标", art:"purple" },
];
const numbers = ["zero","one","two","three","four","five"];
const jobCount = districts[0].jobs.length;
const totalJobs = districts.length * jobCount;
const width = 5;
const height = 5;

function spaces(n) {
  return numbers[n] + (n === 1 ? " space" : " spaces");
}

function direction(amount) {
  return amount > 0 ? "down" : "up";
}

function translateTurn(amount) {
  return "向" + (amount > 0 ? "下" : "上") + "搭 " + Math.abs(amount) + " 格";
}

function makeMission(district,index,variant=0) {
  const [row, plan] = districts[district].jobs[index];
  const arrivalRow = row + plan.reduce((sum,[,turn])=>sum+turn,0);
  const mirror = variant % 2 === 1;
  const offset = variant && plan.length === 1 ? (variant % 2 ? 1 : -1) : 0;
  const start = (mirror ? height - 1 - row : row) + offset;
  const finish = (mirror ? height - 1 - arrivalRow : arrivalRow) + offset;
  const legs = plan.map(([across,turn])=>[across,mirror ? -turn : turn]);
  if (variant && legs.length > 1) {
    // Change the first landmark column while keeping the same bend pattern.
    const delta = legs[0][0] < 4 && legs[1][0] > 1 ? 1 : legs[0][0] > 1 ? -1 : 0;
    legs[0][0]+=delta;
    legs[1][0]-=delta;
  }
  const path = [], marks = [], zones = [];
  let x=-1,y=start;
  legs.forEach(([across,turn],i)=>{
    const buoy=(index+i+variant)%landmarks.length;
    const startIndex=path.length;
    for(let j=0;j<across;j++)path.push([++x,y]);
    zones.push({from:startIndex,to:path.length,phrase:district>=2&&turn?landmarks[buoy].en:"right"});
    if(turn) {
      if(district>=2) marks.push({x,y,buoy});
      const turningIndex=path.length;
      for(let j=0;j<Math.abs(turn);j++){y+=Math.sign(turn);path.push([x,y]);}
      zones.push({from:turningIndex,to:path.length,phrase:direction(turn)});
    }
  });
  if(district>=2) {
    const distractor=(index+variant+legs.length-1)%landmarks.length;
    const spots=[[3,2],[2,0],[1,4],[3,0],[1,1],[0,4],[4,1]];
    const spare=spots.find(([a,b])=>!path.some(([x,y])=>x===a&&y===b)&&b!==start);
    if(spare)marks.push({x:spare[0],y:spare[1],buoy:distractor});
  }
  const turnText = (turn)=>"go "+direction(turn)+" "+spaces(Math.abs(turn));
  const sentence = (s)=>s[0].toUpperCase()+s.slice(1)+".";
  const end = "Keep building right to the far bank.";
  const [first,turn1] = legs[0];
  const hint = legs.map(([across,turn],i)=>{
    const target=marks[i]&&turn ? landmarks[marks[i].buoy].zh : null;
    const horizontal=target ? "向右搭到"+target : "向右搭 "+across+" 格";
    return turn ? horizontal+"，再"+translateTurn(turn) : horizontal+"，接到码头";
  }).join("；")+"。";
  let text;
  if(district===0) {
    text = !turn1 ? (variant ? "Build five spaces to the right to reach the far bank." : "Build straight across. Move five spaces to the right.")
      : variant ? "Move "+spaces(first)+" right. "+sentence(turnText(turn1))+" "+end
      : "Build "+spaces(first)+" to the right. Then "+turnText(turn1)+". "+end;
  } else if(district===1) {
    const more=legs.slice(1,-1).map(([across,turn])=>"Go right "+spaces(across)+", then "+turnText(turn)+".").join(" ");
    text = index%2===variant%2
      ? "First, go right "+spaces(first)+". Next, "+turnText(turn1)+"."
      : "Before you "+turnText(turn1)+", build "+spaces(first)+" to the right.";
    text += (more?" "+more:"")+" Finally, build right to the far bank.";
  } else if(district===2) {
    text=legs.slice(0,-1).map(([,turn],i)=>{
      const buoy=landmarks[marks[i].buoy].en;
      return variant ? "Build right until you reach the "+buoy+". "+sentence(turnText(turn))
        : "Go right to the "+buoy+", then "+turnText(turn)+".";
    }).join(" ")+" "+end;
  } else {
    const clauses=legs.slice(0,-1).map(([,turn],i)=>{
      const buoy=landmarks[marks[i].buoy].en;
      return (index+i+variant)%2 ? "After you reach the "+buoy+", "+turnText(turn)+"."
        : "Do not turn "+direction(turn)+" until you reach the "+buoy+". There, "+turnText(turn)+".";
    });
    text="Build to the right. "+clauses.join(" Continue to the right. ")+" "+end;
  }
  return { start,finish,path,text,hint,marks,zones };
}

function sameCell([a,b],[x,y]) { return a===x&&b===y; }
