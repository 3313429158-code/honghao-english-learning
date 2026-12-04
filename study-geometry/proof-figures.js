const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

function classicFigure(d,aux=false,showMarks=true){
 if(!d)return '<p>请在草稿纸上按题意画图。</p>';
 const W=560,H=390,P=48,pts=d.points||{},all=Object.values(pts).map(v=>[v[0],v[1]]);
 for(const c of d.circles||[]){const o=typeof c.center==='string'?pts[c.center]:c.center;all.push([o[0]-c.r,o[1]-(c.semi?0:c.r)],[o[0]+c.r,o[1]+c.r])}
 const xs=all.map(v=>v[0]),ys=all.map(v=>v[1]);let minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
 const scale=Math.min((W-2*P)/(maxX-minX||1),(H-2*P)/(maxY-minY||1));
 const X=x=>(W-(maxX-minX)*scale)/2+(x-minX)*scale,Y=y=>(H-(maxY-minY)*scale)/2+(maxY-y)*scale;
 const xy=k=>{let p=typeof k==='string'?pts[k]:k;return [X(p[0]),Y(p[1])]};
 const line=(a,b,cls='geo-line')=>{let A=xy(a),B=xy(b);return `<line x1="${A[0]}" y1="${A[1]}" x2="${B[0]}" y2="${B[1]}" class="${cls}"/>`};
 let body='';
 for(const poly of d.fill||[]){if(poly.aux&&!aux)continue;body+=`<polygon points="${poly.points.map(k=>xy(k).join(',')).join(' ')}" fill="${poly.color||'#d9e9ff'}" opacity=".65"/>`}
 for(const c of d.circles||[]){let o=xy(c.center),r=c.r*scale;if(c.semi)body+=`<path d="M${o[0]-r},${o[1]} A${r},${r} 0 0 1 ${o[0]+r},${o[1]}" class="geo-line"/>`;else body+=`<circle cx="${o[0]}" cy="${o[1]}" r="${r}" class="${c.aux?'aux':'geo-line'}"/>`}
 for(const edge of d.edges||[])body+=line(edge[0],edge[1]);
 if(aux)for(const edge of d.aux||[])body+=line(edge[0],edge[1],'aux');
 for(const edge of d.accent||[])body+=line(edge[0],edge[1],'geo-accent');
 for(const c of d.compass||[]){const center=pts[c.center],p=(angle)=>[center[0]+c.r*Math.cos(angle*Math.PI/180),center[1]+c.r*Math.sin(angle*Math.PI/180)],a=xy(p(c.angle-12)),b=xy(p(c.angle+12));body+=`<path d="M${a[0]},${a[1]} A${scale*c.r},${scale*c.r} 0 0 0 ${b[0]},${b[1]}" class="aux"/>`;}
 if(showMarks){
  for(const ra of d.right||[]){if(ra.aux&&!aux)continue;let a=xy(ra.p[0]),v=xy(ra.p[1]),b=xy(ra.p[2]),da=[a[0]-v[0],a[1]-v[1]],db=[b[0]-v[0],b[1]-v[1]],la=Math.hypot(...da),lb=Math.hypot(...db),n=13;da=da.map(x=>x/la*n);db=db.map(x=>x/lb*n);body+=`<path d="M${v[0]+da[0]},${v[1]+da[1]} L${v[0]+da[0]+db[0]},${v[1]+da[1]+db[1]} L${v[0]+db[0]},${v[1]+db[1]}" class="mark"/>`}
  for(const mark of d.angles||[]){let a=xy(mark.p[0]),v=xy(mark.p[1]),b=xy(mark.p[2]),start=Math.atan2(a[1]-v[1],a[0]-v[0]),end=Math.atan2(b[1]-v[1],b[0]-v[0]),delta=((end-start+Math.PI*3)%(Math.PI*2))-Math.PI,r=mark.r||24;let x1=v[0]+r*Math.cos(start),y1=v[1]+r*Math.sin(start),x2=v[0]+r*Math.cos(start+delta),y2=v[1]+r*Math.sin(start+delta);body+=`<path d="M${x1},${y1} A${r},${r} 0 0 ${delta>=0?1:0} ${x2},${y2}" class="mark"/>`}
  for(const e of d.equal||[]){let a=xy(e[0]),b=xy(e[1]),dx=b[0]-a[0],dy=b[1]-a[1],len=Math.hypot(dx,dy),n=e[2]||1;for(let j=0;j<n;j++){let offset=(j-(n-1)/2)*5,mx=(a[0]+b[0])/2+dx/len*offset,my=(a[1]+b[1])/2+dy/len*offset;body+=`<line x1="${mx-dy/len*5}" y1="${my+dx/len*5}" x2="${mx+dy/len*5}" y2="${my-dx/len*5}" class="mark"/>`}}
 }
 for(const [name,p] of Object.entries(pts)){if(p[4]==='aux'&&!aux)continue;let a=xy(name);body+=`<circle cx="${a[0]}" cy="${a[1]}" r="2.8" class="point"/><text x="${a[0]+(p[2]??9)}" y="${a[1]+(p[3]??-10)}">${esc(name)}</text>`}
 for(const l of d.labels||[]){if(l.aux&&!aux)continue;let a=xy(l.at);body+=`<text x="${a[0]+(l.dx||0)}" y="${a[1]+(l.dy||0)}" style="font-size:18px;fill:${l.color||'#50637b'}">${esc(l.text)}</text>`}
 return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(d.alt||'题目几何示意图，点与条件见题干')}">${body}</svg>`
}

function weekendFigure(g,aux,focus=null){const pts=g.points,all=Object.values(pts),xs=all.map(p=>p[0]),ys=all.map(p=>p[1]);let minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);const scale=Math.min(390/(maxX-minX||1),260/(maxY-minY||1));const W=(maxX-minX)*scale+110,H=(maxY-minY)*scale+110;const xy=k=>{let p=typeof k==='string'?pts[k]:k;return [55+(p[0]-minX)*scale,50+(maxY-p[1])*scale]};const auxPoints=new Set(g.aux.flatMap(e=>Array.isArray(e)?e:e.split('')).filter(k=>!g.edges.some(e=>e.includes(k))));const colors=['#b54643','#356b96','#77613b'];let body='';
for(let [j,poly] of (focus?.polygons||[]).entries()){const ps=poly.split('').map(k=>xy(k).join(',')).join(' ');body+=`<polygon points="${ps}" fill="${colors[j%3]}" fill-opacity=".10" stroke="${colors[j%3]}" stroke-width="2.8"/>`}
function line(e,isAux,color=null,width=null){const [a,b]=Array.isArray(e)?e:e.split('');let p=xy(a),q=xy(b);return `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${color||(isAux?'#ad4945':focus?'#98aaa1':'#263d33')}" stroke-width="${width||(isAux?2.1:focus?1.4:2.25)}" ${isAux?'stroke-dasharray="7 5"':''}/>`}
body+=g.edges.map(e=>line(e,false)).join('');if(aux)body+=g.aux.map(e=>line(e,true)).join('');
for(let [j,poly] of (focus?.polygons||[]).entries()){const ps=poly.split('').map(k=>xy(k).join(',')).join(' ');body+=`<polygon points="${ps}" fill="none" stroke="${colors[j%3]}" stroke-width="2.9"/>`}
for(let [j,e] of (focus?.segments||[]).entries())body+=line(e,false,colors[j%3],3.3);
for(const r of g.right||[]){let [a,o,b]=r.split('');if(!aux&&(auxPoints.has(a)||auxPoints.has(o)||auxPoints.has(b)))continue;let A=xy(a),O=xy(o),B=xy(b),unit=P=>{let dx=P[0]-O[0],dy=P[1]-O[1],d=Math.hypot(dx,dy);return [dx/d*11,dy/d*11]};let u=unit(A),v=unit(B);body+=`<path d="M${O[0]+u[0]},${O[1]+u[1]} l${v[0]},${v[1]} l${-u[0]},${-u[1]}" fill="none" stroke="#718779" stroke-width="1.3"/>`}
const angleMarks=[...(g.alwaysAngles||[]),...(focus?.angles||[])];for(let [j,m] of angleMarks.entries()){let [a,o,b]=m.points.split('');if(!aux&&(auxPoints.has(a)||auxPoints.has(o)||auxPoints.has(b)))continue;const A=xy(a),O=xy(o),B=xy(b),start=Math.atan2(A[1]-O[1],A[0]-O[0]);let delta=Math.atan2(B[1]-O[1],B[0]-O[0])-start;while(delta>Math.PI)delta-=2*Math.PI;while(delta< -Math.PI)delta+=2*Math.PI;const r=m.radius||28,end=start+delta,mid=start+delta/2,c=colors[j%3],x1=O[0]+r*Math.cos(start),y1=O[1]+r*Math.sin(start),x2=O[0]+r*Math.cos(end),y2=O[1]+r*Math.sin(end),tx=O[0]+(r+17)*Math.cos(mid),ty=O[1]+(r+17)*Math.sin(mid)+5;body+=`<path d="M${x1},${y1} A${r},${r} 0 0 ${delta>0?1:0} ${x2},${y2}" fill="none" stroke="${c}" stroke-width="2"/><text x="${tx}" y="${ty}" text-anchor="middle" font-size="17" fill="${c}" paint-order="stroke" stroke="#fbfdfb" stroke-width="4">${esc(m.label)}</text>`}
for(let [k,p] of Object.entries(pts)){if(!aux&&auxPoints.has(k))continue;let [x,y]=xy(k),d=(g.offsets||{})[k]||[p[0]===minX?-13:p[0]===maxX?14:8,p[1]===minY?21:-13];body+=`<circle cx="${x}" cy="${y}" r="2.6" fill="${auxPoints.has(k)?'#ad4945':'#263d33'}"/><text x="${x+d[0]}" y="${y+d[1]}" text-anchor="middle" fill="${auxPoints.has(k)?'#ad4945':'#1b2d23'}" font-family="Georgia,Times New Roman,serif" font-size="20" font-style="italic" paint-order="stroke" stroke="#fbfdfb" stroke-width="4">${k}</text>`}
return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(focus?.caption||g.title)}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`}

export function renderProofFigure(figure, auxiliary) {
  return figure.kind === 'weekend'
    ? weekendFigure({...figure.data, aux: figure.data.aux || []}, auxiliary, figure.focus)
    : classicFigure(figure.data, auxiliary);
}
