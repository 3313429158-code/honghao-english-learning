const levels = [
  {name:"试晒台", title:"先晒一层", columns:3, rows:2, guide:"盖住该留白的格子，再曝光一次。"},
  {name:"花窗台", title:"晒出图案", columns:3, rows:3, guide:"先圈出说明里说的行、列和边框，再决定盖住哪几格。"},
  {name:"双层晒台", title:"叠出两种蓝", columns:3, rows:3, guide:"先遮住要留白的格子。第一次曝光后，再把需要停在浅蓝的格子盖住。"},
  {name:"委托室", title:"按要求洗印", columns:4, rows:3, guide:"先看数量和范围。客户只规定数量的位置，可以自己安排。"}
];
const hues = [
  {en:"paper white",cn:"纸白"},
  {en:"pale blue",cn:"浅蓝"},
  {en:"deep blue",cn:"深蓝"}
];

const positions = {
  all:["all windows","所有格子",()=>true],
  top:["the top row","最上面一行",(x,y)=>y===0],
  bottom:["the bottom row","最下面一行",(x,y,w,h)=>y===h-1],
  left:["the left column","最左边一列",x=>x===0],
  right:["the right column","最右边一列",(x,y,w)=>x===w-1],
  midcol:["the middle column","中间一列",x=>x===1],
  midrow:["the middle row","中间一行",(x,y)=>y===1],
  tl:["the top-left window","左上角一格",(x,y)=>x===0&&y===0],
  tr:["the top-right window","右上角一格",(x,y,w)=>x===w-1&&y===0],
  bl:["the bottom-left window","左下角一格",(x,y,w,h)=>x===0&&y===h-1],
  br:["the bottom-right window","右下角一格",(x,y,w,h)=>x===w-1&&y===h-1],
  corners:["the four corners","四个角",(x,y,w,h)=>(x===0||x===w-1)&&(y===0||y===h-1)],
  outer:["all windows along the outer edge","外边缘的所有格子",(x,y,w,h)=>x===0||y===0||x===w-1||y===h-1],
  inner:["the windows inside the border","边框以内的格子",(x,y,w,h)=>x>0&&y>0&&x<w-1&&y<h-1],
  centre:["the centre window","正中心一格",(x,y)=>x===1&&y===1],
  rising:["the diagonal from bottom left to top right","从左下到右上的斜线",(x,y,w)=>x+y===w-1],
  falling:["the diagonal from top left to bottom right","从左上到右下的斜线",(x,y)=>x===y],
  cross:["the centre and the four windows next to it","中心及与它共边的四格",(x,y)=>x===1||y===1]
};
const exact = [
  [
    [[["tl",0]],1],[[["br",0]],1],
    [[["top",1]],0],[[["bottom",1]],0],
    [[["left",1]],0],[[["right",1]],0],
    [[["midcol",0]],1],[[["midcol",1]],0],
    [[["tr",0],["bl",0]],1],[[["tl",0],["br",0]],1],
    [[["corners",1]],0],[[["corners",0]],1],
    [[["top",0]],1],[[["bottom",0]],1],
    [[["tl",1],["br",1]],0],[[["tr",1],["bl",1]],0]
  ],
  [
    [[["outer",0]],1],[[["centre",0]],1],
    [[["corners",1],["centre",1]],0],[[["corners",0],["centre",0]],1],
    [[["cross",1]],0],[[["cross",0]],1],
    [[["falling",1]],0],[[["rising",1]],0],
    [[["midrow",1],["tl",1]],0],[[["midrow",1],["br",1]],0],
    [[["midcol",0],["tl",0]],1],[[["midcol",0],["br",0]],1],
    [[["top",0],["br",0]],1],[[["bottom",0],["tl",0]],1],
    [[["falling",0]],1],[[["rising",0]],1]
  ],
  [
    [[["corners",0],["centre",2]],1],[[["corners",2],["centre",0]],1],
    [[["outer",1]],2],[[["outer",2]],1],
    [[["top",2],["bottom",0]],1],[[["top",0],["bottom",2]],1],
    [[["rising",2],["br",2]],1],[[["falling",2]],1],
    [[["corners",0],["midcol",2]],1],[[["corners",0],["midrow",2]],1],
    [[["left",2],["right",1]],0],[[["right",2],["left",1]],0],
    [[["midcol",0],["tl",2]],1],[[["midrow",0],["br",2]],1],
    [[["cross",2]],1],[[["cross",1]],2]
  ]
];

function fixed(key,tone,indices){
  const [name,cn]=positions[key];
  const goal=hues[tone];
  return {text:(tone===0?"Keep ":"Make ")+name+" "+goal.en+".",
    zh:(tone===0?"保留":"把")+cn+(tone===0?"为":"晒成")+goal.cn+"。",
    test:values=>indices.every(i=>values[i]===tone)};
}

function design(index,variant=false){
  const chapter=Math.floor(index/8), number=index%8;
  const {columns,rows}=levels[chapter];
  const layout=Array.from({length:columns*rows},(_,i)=>i);
  const section=key=>layout.filter(i=>positions[key][2](i%columns,Math.floor(i/columns),columns,rows));
  const instructions=[];
  let solution=null;
  if(chapter<3){
    const [spec,rest]=exact[chapter][number*2+(variant?1:0)];
    const assigned=new Set();
    solution=layout.map(()=>null);
    for(const [key,tone] of spec){
      const cells=section(key);
      cells.forEach(i=>{solution[i]=tone;assigned.add(i);});
      instructions.push(fixed(key,tone,cells));
    }
    const remaining=layout.filter(i=>!assigned.has(i));
    remaining.forEach(i=>{solution[i]=rest;});
    instructions.push({
      text:(rest===0?"Leave ":"Make ")+"all other windows "+hues[rest].en+".",
      zh:"其余格子"+(rest===0?"留作":"晒成")+hues[rest].cn+"。",
      test:values=>remaining.every(i=>values[i]===rest)
    });
  }else{
    const variantIndex=number*2+(variant?1:0);
    const rules=[
      [["num","outer",2,3],["is","inner",0],["none",1]],
      [["num","outer",2,4],["is","inner",0],["none",1]],
      [["each","row",1,1],["none",2]],
      [["each","row",1,2],["none",2]],
      [["each","column",2,1],["none",1]],
      [["each","column",1,1],["none",2]],
      [["is","corners",0],["num","all",2,3],["num","all",1,2]],
      [["is","corners",0],["num","all",2,2],["num","all",1,3]],
      [["num","top",2,2],["num","bottom",1,2],["is","midrow",0],["num","all",0,8]],
      [["num","top",1,2],["num","bottom",2,2],["is","midrow",0],["num","all",0,8]],
      [["is","left",2],["is","right",0],["num","all",1,4],["num","all",2,3]],
      [["is","right",2],["is","left",0],["num","all",1,4],["num","all",2,3]],
      [["num","inner",2,1],["num","inner",1,1],["num","outer",1,2],["num","outer",0,8]],
      [["num","inner",2,1],["num","inner",0,1],["num","outer",1,3],["num","outer",0,7]],
      [["each","row",2,1],["each","row",1,1],["num","all",0,6]],
      [["each","column",2,1],["each","column",1,1],["num","all",0,4]]
    ][variantIndex];
    for(const [operation,key,tone,n] of rules){
      if(operation==="is"){
        instructions.push(fixed(key,tone,section(key)));
      }else if(operation==="none"){
        instructions.push({text:"Use no "+hues[key].en+".",zh:"成品里不要有"+hues[key].cn+"。",test:v=>v.every(x=>x!==key)});
      }else if(operation==="each"){
        const size=key==="row"?rows:columns;
        const groups=Array.from({length:size},(_,j)=>layout.filter(i=>(key==="row"?Math.floor(i/columns):i%columns)===j));
        instructions.push({
          text:"Each "+key+" must have exactly "+spell(n)+" "+hues[tone].en+" window"+(n===1?"":"s")+".",
          zh:"每"+(key==="row"?"行":"列")+"恰好有 "+n+" 格"+hues[tone].cn+"。",
          test:values=>groups.every(group=>group.filter(i=>values[i]===tone).length===n)
        });
      }else{
        const range=key==="all"?"":key==="outer"?" along the outer edge":key==="inner"?" inside the border":" in "+positions[key][0];
        instructions.push({
          text:"Make exactly "+spell(n)+" window"+(n===1?"":"s")+range+" "+hues[tone].en+".",
          zh:(key==="all"?"整张纸上":"在"+positions[key][1]+"里")+"恰好有 "+n+" 格"+hues[tone].cn+"。",
          test:values=>section(key).filter(i=>values[i]===tone).length===n
        });
      }
    }
  }
  return {index,chapter,number,columns,rows,instructions,solution};
}

function spell(n){return ["zero","one","two","three","four","five","six","seven","eight"][n];}
