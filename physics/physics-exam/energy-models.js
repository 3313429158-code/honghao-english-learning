const limit=value=>Math.max(0,Math.min(1,value));
export const number=(value,precision=2)=>Number(value.toFixed(precision));
export const reading=(value,unit,precision=2)=>number(value,precision)+" "+unit;
export const densityUnit="g/cm³";
export const densityNumber=value=>value.toFixed(2);

export const fluidSamples={
  low:{rho:.8,name:"标准液 0.80"},
  mid:{rho:1,name:"标准液 1.00"},
  high:{rho:1.2,name:"标准液 1.20"},
  unknown:{rho:1,name:"待测液 A"},
};
export const hasCalibration=marks=>["low","mid","high"].every(key=>marks.has(key));

export function hydrometer({sample},progress,marks){
  const target=fluidSamples[sample];
  const immersion=12/target.rho;
  const match=[...marks.entries()].find(([,length])=>Math.abs(length-immersion)<=.05);
  const readingDensity=sample==="unknown"?match&&hasCalibration(marks)?fluidSamples[match[0]].rho:null:target.rho;
  const displacement=(progress===1?0:26*(1-progress)**2*Math.cos(progress*Math.PI*2));
  return {sample,name:target.name,immersion,readingDensity,displacement,progress,marks};
}

export function lift({weight,height,time},progress){
  const traveled=height*progress;
  const elapsed=time*progress;
  const work=weight*traveled;
  return {weight,height,time,traveled,elapsed,work,power:weight*height/time,progress};
}

export function kinetic({mass,height},progress){
  const ratio=mass/(mass+100);
  const distance=Math.round(ratio**2*height*2);
  const speed=Math.sqrt(100/7*height/100);
  const slide=limit((progress-.55)/.45);
  return {mass,height,distance,speed,t:progress,traveled:distance*(2*slide-slide**2),roll:limit(progress/.55)};
}

export function potential({mass,height},progress){
  const fallTime=Math.sqrt(2*(height/100)/10);
  const sandDeceleration=(6-mass*.01)/(mass/1000);
  const slowTime=10*fallTime/sandDeceleration;
  const elapsed=progress*(fallTime+slowTime);
  const falling=limit(elapsed/fallTime);
  const penetration=limit((elapsed-fallTime)/slowTime);
  const depth=height*mass/(600-mass);
  return {mass,height,depth,pressed:progress===1?depth:depth*(2*penetration-penetration**2),
    gap:height*(1-falling**2),duration:(fallTime+slowTime)*5000};
}
