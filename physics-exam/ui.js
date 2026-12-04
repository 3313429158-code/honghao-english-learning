export const colors = {white:"#e8f5fb", muted:"#a8c6d1", cyan:"#66d7e3", gold:"#ffd27f", coral:"#f09987", mint:"#aadca4", grid:"#3b576c", ink:"#10283c"};

export function node(tag, className = "", text = "") {
  const el = document.createElement(tag);
  if (className) el.className = className;
  if (text) el.textContent = text;
  return el;
}
export function action(text, click, variant = "") {
  const button = node("button", "btn " + variant, text);
  button.type = "button";
  button.addEventListener("click", click);
  return button;
}
export function select(label, values, selected, change) {
  const wrap = node("label","field",label);
  const input = node("select");
  input.setAttribute("aria-label",label);
  for (const value of values) {
    const [id,text] = Array.isArray(value) ? value : [value,value];
    input.append(new Option(text,id,false,String(id) === String(selected)));
  }
  input.addEventListener("change",() => change(input.value));
  wrap.append(input);
  return {wrap,input};
}
export function range(label,min,max,step,value,change,unit = "") {
  const wrap = node("label","field");
  const caption = node("span","",label+" ");
  const output = node("output","",value+unit);
  caption.append(output);
  const input = node("input");
  Object.assign(input,{type:"range",min,max,step,value});
  input.setAttribute("aria-label",label);
  input.addEventListener("input",() => {
    output.textContent = input.value+unit;
    change(input.valueAsNumber);
  });
  wrap.append(caption,input);
  return {wrap,input,update(next){input.value=next;output.textContent=input.value+unit;}};
}
export function numberField(label, min, max, step, value) {
  const wrap = node("label","field",label);
  const input = node("input");
  Object.assign(input,{type:"number",inputMode:"decimal",min,max,step,value});
  wrap.append(input);
  return {wrap,input};
}
export function station(parent,title,instruction) {
  const box = node("section","panel");
  const controls = node("div","controls"), tools = node("div","actions"), status=node("p","notice");
  status.setAttribute("role","status");
  box.append(node("h2","",title),node("p","description",instruction),controls);
  parent.append(box);
  return {box,controls,tools,status,finish(){box.append(tools,status);}};
}
export function figure(label,width = 760,height = 325) {
  const wrap=node("div","scene");
  const canvas=node("canvas");
  canvas.width=width*2; canvas.height=height*2;
  canvas.setAttribute("aria-label",label);
  wrap.append(canvas);
  const picture=canvas.getContext("2d");
  picture.scale(2,2);
  return {wrap,canvas,picture,width,height,
    clear(){picture.clearRect(0,0,width,height);},
    point(event){const rect=canvas.getBoundingClientRect();return [(event.clientX-rect.left)*width/rect.width,(event.clientY-rect.top)*height/rect.height];}
  };
}
export function line(c,x1,y1,x2,y2,tint=colors.white,width=2,dash=[]) {
  c.beginPath();c.strokeStyle=tint;c.lineWidth=width;c.setLineDash(dash);
  c.moveTo(x1,y1);c.lineTo(x2,y2);c.stroke();c.setLineDash([]);
}
export function text(c,value,x,y,tint=colors.white,size=17,align="center") {
  c.font=size+"px sans-serif";c.fillStyle=tint;c.textAlign=align;c.fillText(value,x,y);
}
export function dot(c,x,y,r,tint=colors.cyan) {
  c.fillStyle=tint;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();
}
export function arrow(c,x1,y1,x2,y2,tint=colors.gold,width=2) {
  const a=Math.atan2(y2-y1,x2-x1),size=9;
  line(c,x1,y1,x2,y2,tint,width);
  line(c,x2,y2,x2-size*Math.cos(a-.46),y2-size*Math.sin(a-.46),tint,width);
  line(c,x2,y2,x2-size*Math.cos(a+.46),y2-size*Math.sin(a+.46),tint,width);
}
export function plot(fig,settings,lines) {
  const {picture:c,width:w,height:h}=fig;
  const {xmax,ymax,ymin=0,xstep=1,ystep=10,xLabel,yLabel}=settings;
  const x0=66,y0=h-55,x1=w-52,y1=42;
  const X=x=>x0+(x1-x0)*x/xmax, Y=y=>y0-(y0-y1)*(y-ymin)/(ymax-ymin);
  fig.clear();
  text(c,yLabel,x0-34,26,colors.white,15,"left");
  text(c,xLabel,x1+34,y0+43,colors.white,15,"right");
  for(let x=0;x<=xmax+1e-6;x+=xstep){
    line(c,X(x),y0,X(x),y1,colors.grid,1);
    text(c,Number(x.toFixed(2)),X(x),y0+21,colors.muted,14);
  }
  for(let y=ymin;y<=ymax+1e-6;y+=ystep){
    line(c,x0,Y(y),x1,Y(y),colors.grid,1);
    text(c,Number(y.toFixed(2)),x0-9,Y(y)+5,colors.muted,14,"right");
  }
  arrow(c,x0,y0,x1+13,y0,colors.white,1.5);
  arrow(c,x0,y0,x0,y1-10,colors.white,1.5);
  lines.forEach(({points,color,label,connect=true,dots=true},i)=>{
    for(let j=0;j<points.length;j++){
      const [x,y]=points[j];
      if(connect&&j){
        const [px,py]=points[j-1];
        line(c,X(px),Y(py),X(x),Y(y),color,2.7);
      }
      if(dots)dot(c,X(x),Y(y),3.5,color);
    }
    if(label){
      const offset=150+(i%3)*173;
      dot(c,offset,20,4,color);
      text(c,label,offset+10,25,color,14,"left");
    }
  });
  return {X,Y,at:(x,y)=>[(x-x0)*xmax/(x1-x0),ymin+(y0-y)*(ymax-ymin)/(y0-y1)]};
}
export function table(headers) {
  const wrap=node("div","tablebox"),element=node("table"),head=node("thead"),body=node("tbody"),row=node("tr");
  headers.forEach(title=>row.append(node("th","",title)));
  head.append(row);element.append(head,body);wrap.append(element);
  return {wrap,set(rows){body.replaceChildren(...rows.map(values=>{
    const tr=node("tr");values.forEach(value=>tr.append(node("td","",String(value))));return tr;
  }));}};
}
export function save(key,value) {
  try {localStorage.setItem("physics-exam-v2/"+key,JSON.stringify(value));} catch {}
}
export function recall(key,fallback) {
  try {return JSON.parse(localStorage.getItem("physics-exam-v2/"+key))??fallback;} catch {return fallback;}
}
