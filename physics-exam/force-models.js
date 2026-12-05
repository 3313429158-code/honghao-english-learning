export const force = value => (Math.round(value*100)/100).toFixed(1) + " N";
export const cm = value => Number(value.toFixed(1)) + " cm";
const cap = (value, low, high) => Math.max(low, Math.min(high, value));

export function gravityModel({count}) {
  return {count,mass:count*.05,weight:count*.5,g:10};
}

export const cartSurfaces = [
  {name:"毛巾",baseDistance:16,tint:"#b28176"},
  {name:"棉布",baseDistance:32,tint:"#88aaa7"},
  {name:"木板",baseDistance:64,tint:"#bd905b"},
];

export function cartModel({height,material}, t) {
  const surface=cartSurfaces[material];
  const distance=surface.baseDistance*height/10;
  const entrySpeed=58*Math.sqrt(height/10);
  const rampLength=height*Math.hypot(1,.55)/.55;
  const rampDuration=2*rampLength/entrySpeed;
  const slideDuration=2*distance/entrySpeed;
  const duration=(rampDuration+slideDuration)*1000;
  const slopePart=rampDuration/(rampDuration+slideDuration);
  const alongRamp=cap(t/slopePart,0,1);
  const alongTrack=cap((t-slopePart)/(1-slopePart),0,1);
  return {t,height,material,surface,surfaceName:surface.name,distance,slopePart,duration,
    rampShare:alongRamp**2, traveled:distance*(2*alongTrack-alongTrack**2)};
}

export function cardModel({left,right,direction,offset},t) {
  const pullRight=direction==="right";
  const horizontal=(pullRight?right:-right)-left;
  const moment=(offset==="high" ? (pullRight?right:-right) : 0);
  const moved=horizontal!==0, turned=moment!==0;
  const relation=pullRight?"相反":"相同";
  const lines=offset==="high"?"错开":"重合";
  const outcome=moved&&turned?"移动并转动":turned?"转动":moved?(horizontal<0?"向左移动":"向右移动"):"保持静止";
  return {left,right,pullRight,raised:offset==="high",horizontal,relation,lines,outcome,
    shift:cap(horizontal*22,-116,116)*t*t, angle:moment*18*t*t};
}

const surfaces = {wood:{name:"木板",mu:.2}, cloth:{name:"粗布",mu:.4}};
export function frictionModel({surface,load,motion}, t) {
  const top=load==="added";
  const normal=top?8:4;
  const friction=surfaces[surface].mu*normal;
  const accelerated=motion==="accelerate";
  const pull=friction+(accelerated?normal/10:0);
  return {surface,surfaceName:surfaces[surface].name,top,normal,friction,pull,accelerated,
    motionName:accelerated?"加速":"匀速",distanceShare:accelerated?t*t:t};
}

export function pressureModel({weight,face},t) {
  const area=face==="wide"?8:4;
  const wide=face==="wide";
  const depth=weight/area*6;
  const contact=.28;
  const gap=52*(1-cap(t/contact,0,1));
  const compression=cap((t-contact)/(1-contact),0,1);
  const indent=depth*(1-(1-compression)**3);
  return {wide,weight,area,depth,gap,indent};
}
