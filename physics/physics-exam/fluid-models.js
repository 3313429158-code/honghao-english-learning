export const clamp=(value,low,high)=>Math.max(low,Math.min(high,value));
const g=10;
const chosen=(code,salt=1200)=>code==="salt"?{name:"盐水",rho:salt}:{name:"水",rho:1000};
export const decimal=(value,places=2)=>Number(value.toFixed(places));
export const force=value=>value.toFixed(2)+" N";
export const cm=value=>decimal(value)+" cm";
export const volume=value=>decimal(value,1)+" cm³";
export const kpa=value=>decimal(value)+" kPa";

export const probeScale=9.4;
export function liquidPressure({depth,liquid,face}) {
  const fluid=chosen(liquid,1250);
  const pressure=fluid.rho*g*depth/100;
  const delta=pressure/(1000*g)*100;
  const angle={up:0,right:90,down:180}[face];
  return {depth,fluid,face,angle,pressure,delta,
    faceName:{up:"向上",right:"向右",down:"向下"}[face]};
}

export function atmosphere({size,sealed},time) {
  const length=5,area=size/length;
  const atmosphericKpa=100;
  const startForce=sealed?atmosphericKpa*area/10:0;
  // Keep the scale reading at the onset of motion.
  const forceShare=Math.min(1,time/.55);
  const travelShare=clamp((time-.55)/.45,0,1);
  return {size,sealed,length,area,startForce,indicated:startForce*forceShare,travel:travelShare,
    pressure:sealed?startForce*10/area:null};
}

export const blockWeight=3;
export const emptyCupWeight=.4;
export const cuboidSurface=158;
export const cuboidHeight=69;
const waterSpace=21;
export function positionForDepth(depth) {
  if(depth<=20)return depth*waterSpace/20;
  return waterSpace+cuboidHeight*clamp((depth-20)/80,0,1)+Math.max(0,depth-100)*.53;
}

export function depthForPosition(position) {
  const y=clamp(position,0,positionForDepth(150));
  const bottom=waterSpace+cuboidHeight;
  const depth=y<=waterSpace?y/waterSpace*20:y<=bottom?20+(y-waterSpace)/cuboidHeight*80:100+(y-bottom)/.53;
  return Math.round(depth/5)*5;
}
export function buoyancyTest({liquid,depth}) {
  const fluid=chosen(liquid);
  const descent=positionForDepth(depth);
  const submerged=clamp((descent-waterSpace)/cuboidHeight,0,1);
  const displaced=decimal(100*submerged,4);
  const buoyancy=fluid.rho*g*displaced/1e6;
  return {fluid,depth,displaced,buoyancy,tension:blockWeight-buoyancy,
    blockTop:cuboidSurface-cuboidHeight-waterSpace+descent,
    label:descent<=waterSpace?"尚未浸入":depth<100?"部分浸入":depth===100?"刚好完全浸没":"浸没后继续下放"};
}

export function archimedes({liquid,depth},time) {
  const fluid=chosen(liquid);
  // The 3D scene starts with the bottom of the block 13 scene units above the liquid.
  const penetration=(time*(13+48*depth/100)-13)/48;
  const submersion=clamp(penetration,0,1);
  const displaced=100*submersion;
  const buoyancy=fluid.rho*g*displaced/1e6;
  return {t:time,volume:depth,density:fluid.rho,fluid,penetration,submersion,displaced,buoyancy,
    tension:blockWeight-buoyancy,cup:emptyCupWeight+buoyancy};
}

export const floatGeometry={surface:132,bottom:280,height:58,start:169};
export function floatSink({mass},time) {
  const {surface,bottom,height,start}=floatGeometry;
  const gravity=mass*g/1000, initialBuoyancy=1;
  const tendency=gravity<initialBuoyancy?"上浮":gravity>initialBuoyancy?"下沉":"悬浮";
  const final=tendency==="上浮"?"漂浮":tendency==="下沉"?"沉底":"悬浮";
  const target=tendency==="上浮"?surface-height*(1-gravity/initialBuoyancy):
    tendency==="下沉"?bottom-height:start;
  const progress=tendency==="下沉"?time**2:1-(1-time)**3;
  const y=start+(target-start)*progress;
  const immersed=clamp((y+height-surface)/height,0,1);
  const buoyancy=initialBuoyancy*immersed;
  const support=time===1&&final==="沉底"?gravity-buoyancy:0;
  return {mass,gravity,initialBuoyancy,tendency,final,y,immersed,buoyancy,support};
}
