"use strict";

const performers = {
  nora: {name:"Nora", cn:"诺拉", doing:"folding the towels", base:"fold the towels", cnAction:"叠毛巾", prop:"towel", top:"#c67562", skin:"#f5bd89", hair:"#59403c", shape:"child"},
  leo: {name:"Leo", cn:"利奥", doing:"drawing a picture", base:"draw a picture", cnAction:"画画", prop:"paper", top:"#498781", skin:"#b87650", hair:"#332a23", shape:"child"},
  dad: {name:"Dad", cn:"爸爸", doing:"sorting the books", base:"sort the books", cnAction:"整理书本", prop:"books", top:"#627d9b", skin:"#eab184", hair:"#4f352a", shape:"adult"},
  mum: {name:"Mum", cn:"妈妈", doing:"setting the table", base:"set the table", cnAction:"摆餐具", prop:"plate", top:"#be7851", skin:"#f5c49b", hair:"#6d4740", shape:"adult"},
  gran: {name:"Grandma", cn:"奶奶", doing:"reading a book", base:"read a book", cnAction:"读书", prop:"book", top:"#778c69", skin:"#d99972", hair:"#b4aeab", shape:"adult"},
  pop: {name:"Grandpa", cn:"爷爷", doing:"watering the plant", base:"water the plant", cnAction:"给植物浇水", prop:"water", top:"#ae7357", skin:"#e9ad7c", hair:"#a6a0a0", shape:"adult"},
  may: {name:"Aunt May", cn:"梅姨", doing:"making a sandwich", base:"make a sandwich", cnAction:"做三明治", prop:"sandwich", top:"#a6738f", skin:"#c1845e", hair:"#302b2a", shape:"adult"},
  ben: {name:"Ben", cn:"本", doing:"packing his bag", base:"pack his bag", cnAction:"收拾书包", prop:"bag", top:"#9b894c", skin:"#e5a87f", hair:"#3b3029", shape:"child"}
};

const events = {
  bell:["The doorbell rang","门铃响了","bell"],
  phone:["The phone rang","电话响了","phone"],
  lamp:["The lamp came on","台灯亮了","lamp"],
  timer:["The kitchen timer went off","厨房计时器响了","clock"],
  toast:["The toast popped up","吐司弹起来了","toast"],
  vase:["A flower fell out of the vase","一朵花从花瓶里掉了出来","flower"],
  clock:["The clock struck six","时钟敲响六点","clock"],
  door:["The door opened","门开了","door"],
  fan:["The fan switched on","风扇打开了","fan"],
  mug:["A mug tipped over","一只杯子倒了","mug"]
};

const episodes = [
  {title:"客厅里的插曲", topic:"while · 动作正在进行", pairs:[
    ["nora 2 4 leo 5 7 bell whileA","gran 5 7 ben 2 4 mug whileA"],
    ["dad 5 8 mum 2 4 lamp whileB","pop 1 3 may 5 7 timer whileB"],
    ["gran 3 5 dad 6 8 phone whileA","nora 5 7 leo 1 3 toast whileA"],
    ["leo 1 3 may 4 7 toast whileB","mum 5 8 nora 2 3 vase whileB"],
    ["pop 6 8 ben 2 5 door whileA","dad 2 3 gran 5 8 lamp whileA"],
    ["may 2 6 nora 5 8 fan whileB","ben 4 6 pop 2 4 bell whileB"],
    ["mum 4 6 pop 2 5 vase whileA","leo 2 4 may 4 6 door whileA"],
    ["ben 1 4 gran 6 8 clock whileB","may 6 7 dad 3 5 mug whileB"]
  ]},
  {title:"刚好那一格", topic:"just as · 动作刚开始", pairs:[
    ["leo 3 6 nora 6 8 phone startA","may 5 8 ben 2 4 lamp startA"],
    ["mum 2 5 ben 6 8 bell startB","dad 5 8 gran 3 7 clock startB"],
    ["pop 5 7 gran 2 5 fan startA","nora 4 6 leo 2 5 mug startA"],
    ["may 3 7 dad 5 8 timer startB","gran 1 4 pop 6 8 door startB"],
    ["dad 2 6 leo 4 7 vase startA","ben 6 8 mum 1 4 phone startA"],
    ["nora 3 5 may 4 8 door startB","pop 4 6 dad 2 7 phone startB"],
    ["ben 4 8 mum 2 6 lamp startA","gran 3 6 may 6 8 fan startA"],
    ["gran 2 5 pop 5 8 toast startB","leo 5 7 nora 4 6 bell startB"]
  ]},
  {title:"谁先谁后", topic:"before / after · 开始前与结束后", pairs:[
    ["nora 4 6 mum 1 4 timer beforeA","dad 6 8 ben 2 6 vase beforeA"],
    ["leo 2 6 gran 3 5 fan afterB","mum 2 6 may 4 8 door afterB"],
    ["dad 2 5 may 5 7 toast beforeB","ben 6 8 nora 3 7 mug beforeB"],
    ["pop 1 5 gran 3 8 bell afterA","may 3 7 leo 2 8 lamp afterA"],
    ["ben 5 7 pop 2 6 phone beforeA","nora 3 7 mum 2 5 clock beforeA"],
    ["may 2 4 dad 3 6 lamp afterB","pop 4 8 gran 2 5 toast afterB"],
    ["mum 1 4 leo 4 7 mug beforeB","gran 4 7 dad 2 6 phone beforeB"],
    ["gran 2 6 nora 3 8 clock afterA","ben 1 4 may 4 7 timer afterA"]
  ]},
  {title:"合拍大结局", topic:"同时满足两条时间线索", pairs:[
    ["nora 2 6 leo 4 8 bell both","may 4 7 ben 2 5 phone both"],
    ["dad 4 8 mum 2 5 phone whileA-afterB","pop 3 7 gran 2 4 lamp whileA-afterB"],
    ["gran 5 8 pop 2 7 lamp whileB-beforeA","nora 6 8 may 3 7 toast whileB-beforeA"],
    ["may 2 5 ben 5 8 clock both","dad 3 7 leo 5 8 door both"],
    ["mum 4 8 gran 2 7 toast whileA-afterB","ben 5 8 nora 2 6 mug whileA-afterB"],
    ["leo 4 7 dad 1 6 mug whileB-beforeA","gran 5 7 pop 2 7 vase whileB-beforeA"],
    ["ben 2 7 may 4 6 door both","mum 3 6 dad 5 8 timer both"],
    ["pop 3 6 nora 2 4 fan whileA-afterB","leo 4 8 gran 3 6 clock whileA-afterB"]
  ]}
];

function makeShot(spec) {
  const [a,s1,e1,b,s2,e2,event,rule] = spec.split(" ");
  return {actors:[{id:a,start:+s1,end:+e1},{id:b,start:+s2,end:+e2}], event, rule};
}

function active(take, frame) {
  return take.start <= frame && frame <= take.end;
}

function accepts(shot, frame) {
  const [a,b] = shot.actors;
  switch (shot.rule) {
    case "whileA": return active(a,frame);
    case "whileB": return active(b,frame);
    case "startA": return frame === a.start;
    case "startB": return frame === b.start;
    case "beforeA": return frame < a.start;
    case "beforeB": return frame < b.start;
    case "afterA": return frame > a.end;
    case "afterB": return frame > b.end;
    case "both": return active(a,frame) && active(b,frame);
    case "whileA-afterB": return active(a,frame) && frame > b.end;
    case "whileB-beforeA": return active(b,frame) && frame < a.start;
  }
}

function scriptFor(shot) {
  const [a,b] = shot.actors.map(take => performers[take.id]);
  const [event,cnEvent] = events[shot.event];
  let suffix;
  let cnSuffix;
  switch (shot.rule) {
    case "whileA":
    case "whileB": {
      const person = shot.rule.endsWith("A") ? a : b;
      suffix = "while " + person.name + " was " + person.doing;
      cnSuffix = person.cn + "正在" + person.cnAction + "时";
      break;
    }
    case "startA":
    case "startB": {
      const person = shot.rule.endsWith("A") ? a : b;
      suffix = "just as " + person.name + " started to " + person.base;
      cnSuffix = person.cn + "刚开始" + person.cnAction + "时";
      break;
    }
    case "beforeA":
    case "beforeB": {
      const person = shot.rule.endsWith("A") ? a : b;
      suffix = "before " + person.name + " started to " + person.base;
      cnSuffix = "在" + person.cn + "开始" + person.cnAction + "之前";
      break;
    }
    case "afterA":
    case "afterB": {
      const person = shot.rule.endsWith("A") ? a : b;
      suffix = "after " + person.name + " finished " + person.doing;
      cnSuffix = "在" + person.cn + "结束" + person.cnAction + "之后";
      break;
    }
    case "both":
      suffix = "while " + a.name + " was " + a.doing + " and " + b.name + " was " + b.doing;
      cnSuffix = a.cn + "正在" + a.cnAction + "，" + b.cn + "也正在" + b.cnAction + "时";
      break;
    case "whileA-afterB":
      suffix = "while " + a.name + " was " + a.doing + ", after " + b.name + " finished " + b.doing;
      cnSuffix = a.cn + "仍在" + a.cnAction + "、而" + b.cn + "已经结束" + b.cnAction + "时";
      break;
    case "whileB-beforeA":
      suffix = "while " + b.name + " was " + b.doing + ", before " + a.name + " started to " + a.base;
      cnSuffix = b.cn + "正在" + b.cnAction + "、而" + a.cn + "还没开始" + a.cnAction + "时";
      break;
  }
  return [event + " " + suffix + ".", cnSuffix + "，" + cnEvent + "。"];
}
