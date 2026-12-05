import './solid-lab.js?v=4';

const lab = window.solidLab;
const { width: W, height: H, floor, sin, cos } = lab.dimensions;
const { steel, aluminum, iron, rubber, brass, gold, cream, glass, water, faceAxis } = lab.parts;
const tint = lab.material;
const luminous = tint(228,143,47,.33);
const liquid = tint(62,170,193,.32,5);
const baseSteel = tint(66,95,113,.43);
const railAxis = [[0,-1,0],[1,0,0],[0,0,1]];

function track(bench,width,height){
  const xy = (x,y,z=0) => [(x/width-.5)*W,(floor-y*H/height+sin*z)/cos,z];
  const box = (x,y,w,h,d,material,front=4) => bench.box(xy(x,y,front-d/2),[w*W/width,h*H/height/cos,d],material);
  const rod = (a,b,d,material,z=3) => bench.rod(xy(...a,z),xy(...b,z),d,material);
  return {box,xy,rod,sx:W/width,sy:H/height/cos};
}

function opticalRail(bench,map, y, width) {
  map.box(width/2,y,width*.92,14,52,baseSteel,4);
  map.box(width/2,y-7,width*.92,3.5,46,aluminum,6);
  for (const side of [-1,1]) {
    map.box(width*(.5+side*.38),y+10,width*.052,11,45,iron);
  }
}

function benchFoot(bench,map,x,y,bottom,mult=1) {
  map.box(x,bottom-3,65*mult,14*mult,43*mult,steel,8);
  map.rod([x,bottom-14],[x,y],8*mult,aluminum,0);
  bench.disk(map.xy(x,bottom-20,7),10*mult,7*mult,brass,faceAxis);
}

function lens(bench, map, {parts,sprScale}) {
  opticalRail(bench,map,447,1160);
  for(const [x,y,key] of parts){
    const s=sprScale;
    benchFoot(bench,map,x,y+41*s,430,s);
    if(key==='a'){
      map.box(x,y,101*s,126*s,28*s,iron,5);
      map.box(x,y,74*s,111*s,5*s,tint(133,78,31,.26),7);
      map.box(x,y+65*s,88*s,7*s,18*s,baseSteel,5);
      for(const j of [-1,1])bench.disk(map.xy(x+j*43*s,y-54*s,8),5*s,3*s,brass,faceAxis);
    } else if(key==='b'){
      const d=[48*s*map.sx,157*s*map.sy,31*s];
      bench.renderer.mesh('sphere',map.xy(x,y,3),d,glass);
      bench.renderer.mesh('torus',map.xy(x,y,5),[d[0]+5,21*s,d[1]+5],steel,faceAxis);
      map.rod([x,y+81*s],[x,y+100*s],9*s,iron,0);
    }else{
      map.box(x,y,135*s,155*s,15*s,iron,7);
      map.box(x,y,124*s,145*s,6*s,cream,9);
    }
  }
}

function pinhole(bench,map,{objectX,holeX,screenX,axis,diameter}) {
  const y=axis;
  opticalRail(bench,map,281,740);
  benchFoot(bench,map,objectX,y+51,273,.84);
  benchFoot(bench,map,holeX,225,273,.91);
  benchFoot(bench,map,screenX,y+65,273,.91);
  map.box(objectX,y+35,35,31,26,luminous,5);
  map.box(objectX,y-15,21,91,26,iron,3);
  const opening=diameter*2.2;
  map.box(holeX,(38+y-opening)/2,13,y-opening-38,39,baseSteel,8);
  map.box(holeX,(228+y+opening)/2,13,228-y-opening,39,baseSteel,8);
  bench.ring(map.xy(holeX,y,10),Math.max(7,opening*2.2),21,brass,faceAxis);
  map.box(screenX,y,21,223,54,iron,8);
  map.box(screenX,y,17,216,48,cream,10);
}

function flow(bench,map,{thin,thick,levels,fluidDensity}) {
  const {xy,box}=map;
  const y=248, watery=fluidDensity<900?tint(176,143,68,.29,5):liquid;
  opticalRail(bench,map,291,740);
  const welds = [[65,281,thick],[284,306,(thick*.7+thin*.3)],[307,342,(thick*.25+thin*.75)],[343,655,thin]];
  for(const [x1,x2,d] of welds){
    bench.disk(xy((x1+x2)/2,y,-4),d*2*map.sy,(x2-x1)*map.sx,watery,railAxis);
    bench.disk(xy((x1+x2)/2,y,0),d*2*map.sy+6,(x2-x1)*map.sx,glass,railAxis);
  }
  for(const [x,r] of [[65,thick],[281,thick],[342,thin],[652,thin]]) {
    bench.disk(xy(x,y,-5),r*2*map.sy+9,6,steel,railAxis);
  }
  for(const [x,h] of levels){
    const fillHeight=Math.max(0,h*3), top=y-fillHeight;
    bench.disk(xy(x,(62+y)/2,1),22*map.sx,(y-62)*map.sy,glass);
    if(fillHeight>0)bench.disk(xy(x,(top+y)/2,1),18.8*map.sx,fillHeight*map.sy,watery);
    bench.ring(xy(x,62,0),24*map.sx,17,aluminum);
    bench.ring(xy(x,y-6,0),25*map.sx,17,steel);
  }
  for(const x of [165,565])box(x,278,49,13,37,iron);
}

function speaker(bench,map,{movement}) {
  const {xy,box}=map;
  const w=250;
  opticalRail(bench,map,251,w);
  box(128,150,190,177,70,baseSteel,7);
  box(128,150,165,155,13,iron,10);
  bench.disk(xy(128,148,12),129,22,steel,faceAxis);
  bench.disk(xy(128,148,19),115,16,rubber,faceAxis);
  bench.disk(xy(128,148,23+movement),90,15,iron,faceAxis);
  bench.disk(xy(128,148,32+movement),47,15,baseSteel,faceAxis);
  bench.ball(xy(128,148,42+movement),23,steel);
  for(const [x,y] of [[64,85],[191,85],[64,214],[191,214]]){
    bench.disk(xy(x,y,13),9,4,aluminum,faceAxis);
  }
}

const shapes = { lens, pinhole, flow, speaker };

export function mountView(canvas, kind, width, height, fallback) {
  const wrapper = canvas.parentElement;
  const map = (bench) => track(bench,width,height);
  const draw = lab.mount(canvas,kind,() => {
    wrapper.classList.remove('uses-solid-view');
    fallback?.();
  },{
    aspect:width/height,
    draw(bench,state){shapes[kind](bench,map(bench),state);},
  });
  if(draw)wrapper.classList.add('uses-solid-view');
  return draw;
}
