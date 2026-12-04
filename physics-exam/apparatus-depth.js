(() => {
  'use strict';

  const lab = window.solidLab;
  if (!lab) return;
  const { width, height, floor, sin, cos } = lab.dimensions;
  const { steel, aluminum, iron, rubber, brass, gold, oak, blue, cream, glass, water, copper, faceAxis } = lab.parts;
  const material = lab.material;
  const railAxis = [[0, -1, 0], [1, 0, 0], [0, 0, 1]];
  const axis = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
  const bright = material(224, 233, 224, .36);
  const porcelain = material(232, 226, 206, .2);
  const resistorBody = material(195, 155, 106, .33);
  const familyIds = {
    scales: [1,2,3,66,67],
    sound: [4,5,84,85],
    thermal: [6,7,8,42,43,44,46,69,70],
    optics: [9,10,11,12,13,15,86],
    liquid: [17,18,19,26,27,28,30,31],
    weight: [20,21,23,24,25,32,33,35,36,38,40,41],
    electrostatic: [47,48,49],
    circuit: [50,51,52,53,54,55,56,57,58,59,61,62,63,64,65,68,71,72,78],
    magnetic: [73,74,75,76,79,81],
    energy: [83,87,88,89,90,91]
  };
  const families = Object.fromEntries(Object.entries(familyIds).flatMap(([family, ids]) => ids.map(id => [id,family])));
  const palette = {
    steel, water, brass, wood: oak, metal: aluminum, face: cream, rim: steel, paint: cream, rubber,
    cylinderWater: water,
    'lab-steel': steel,
    'lab-brass': brass,
    'lab-fluid': water,
    'lab-water': water,
    'lab-glass': glass,
    'lab-red': material(199,92,74,.4),
    'lab-wood': oak,
    'lab-dark': iron,
    'lab-lamp': gold,
  };

  function attribute(el, name) {
    return Number(el.getAttribute(name)) || 0;
  }

  function tint(value) {
    if (!value) return null;
    const gradient = /^url\(["']?#([^)"']+)/.exec(value);
    if (gradient) return palette[gradient[1]] || material(126,157,168,.55);
    if (value === 'white') return bright;
    const m = /^#([\da-f]{3}|[\da-f]{6})([\da-f]{2})?$/i.exec(value);
    if (!m || m[2] && parseInt(m[2],16) < 100) return null;
    const hex = m[1].length === 3 ? [...m[1]].map(x => x+x).join('') : m[1];
    const rgb = [0,2,4].map(p => parseInt(hex.slice(p,p+2),16));
    const high = Math.max(...rgb), low = Math.min(...rgb);
    if (high - low > 65 && rgb[1] >= 116 && rgb[2] > rgb[0]+22) return material(...rgb,.27);
    return material(...rgb,high-low < 37 ? .54 : .19);
  }

  function fillType(value, mat) {
    if (/water|fluid/i.test(value) || mat?.[4]===5) return 'fluid';
    if (/glass/i.test(value) || mat?.[4]===4) return 'glass';
    if (/brass|wood/i.test(value)) return 'solid';
    if (/steel/i.test(value)) return 'metal';
    return '';
  }

  function axes(matrix) {
    const angle = Math.atan2(-matrix.b,matrix.a);
    const c = Math.cos(angle), s = Math.sin(angle);
    return [[c,s,0],[-s,c,0],[0,0,1]];
  }

  function coordinates(stage) {
    const { x, y, width: w, height: h } = stage.viewBox.baseVal;
    const sx = width / w, sy = height / h;
    return {
      sx, sy,
      place(px, py, z = 0) { return [(px - x)*sx-width/2,(floor-(py-y)*sy+sin*z)/cos,z]; }
    };
  }

  function point(matrix,x,y) {
    return [matrix.a*x+matrix.c*y+matrix.e,matrix.b*x+matrix.d*y+matrix.f];
  }

  function localBounds(el, transform) {
    const local = el.getBBox();
    const center = point(transform, local.x+local.width/2, local.y+local.height/2);
    return {
      center,
      width:local.width*Math.hypot(transform.a,transform.b),
      height:local.height*Math.hypot(transform.c,transform.d),
    };
  }

  function boxOnPlane(bench, map, center, w, h, depth, mat, basis = axis, front = 5) {
    bench.box(map.place(...center,front-depth/2),[w*map.sx,h*map.sy/cos,depth],mat,basis);
  }

  function bodyForRect(bench, map, shape, mat, context, transform, family, paint) {
    const { center, width:w, height:h } = shape;
    const familyWithRail = ['scales','weight','sound','magnetic'].includes(family);
    const [nx, ny] = center;
    const basis = axes(transform);
    const depth = Math.max(4, Math.min(35, (w+h)*.17));
    const type = fillType(paint,mat);
    if (type === 'fluid') {
      if (w>20 && h>6) {
        boxOnPlane(bench,map,center,w,h,39,mat,basis,10);
        boxOnPlane(bench,map,[nx,ny-h/2+.8],w,1.6,37,material(105,201,205,.3,5),basis,10);
        for(const side of [-1,1]){
          const x=nx+side*(w/2+3);
          bench.rod(map.place(x,ny+h/2,-20),map.place(x,ny-h/2-6,-20),2.4,aluminum);
        }
      } else boxOnPlane(bench,map,center,w,h,8,mat,basis,7);
      return;
    }
    if (type === 'glass') {
      boxOnPlane(bench,map,center,w,h,8,mat,basis,9);
      return;
    }
    const isPaper = mat[0]>.76 && mat[1]>.76 && Math.abs(mat[0]-mat[2])<.21;
    const lowRail = w>160 && h<=20 && ny>context.y+context.height*.58;
    const narrowPole = h>47 && w<=19 && type!=='solid' && !isPaper;
    const weightBlock = family==='weight' && (type==='solid'||/c29a69|b79c7a|a57f4a/i.test(paint)) && h>=23 && w<80;
    const circuitPanel = ['circuit','magnetic','energy'].includes(family) && w>=54 && h>=26 && isPaper;
    if (weightBlock) {
      bench.disk(map.place(nx,ny,-2),w*map.sx,h*map.sy/cos,mat);
      bench.disk(map.place(nx,ny-h/2-3,-2),w*.46*map.sx,5,brass);
      return;
    }
    if (narrowPole){
      bench.rod(map.place(nx,ny-h/2,5),map.place(nx,ny+h/2,5),Math.max(4,w*map.sx),mat);
      return;
    }
    if (circuitPanel) {
      boxOnPlane(bench,map,[nx,ny+1],w+13,h+11,30,iron,basis,2);
      boxOnPlane(bench,map,center,w,h,7,mat,basis,7);
      for (const side of [-1,1]) {
        bench.disk(map.place(nx+w*.38*side,ny+h/2+6,2),9,6,side<0?rubber:brass,faceAxis);
      }
      return;
    }
    if (lowRail) {
      boxOnPlane(bench,map,center,w,h+1,46,mat,basis,8);
      boxOnPlane(bench,map,[nx,ny+h/2+.5],w+1,2,49,iron,basis,9);
      if(familyWithRail) for(const k of [-.38,.38]) {
        boxOnPlane(bench,map,[nx+k*w,ny+h/2+4],25,8,30,rubber,basis,4);
      }
      return;
    }
    if (isPaper && family==='optics' && h>w*1.45){
      boxOnPlane(bench,map,center,w,h,7,mat,basis,6);
      boxOnPlane(bench,map,[nx,ny+h/2+1],w+9,6,30,iron,basis,6);
      return;
    }
    boxOnPlane(bench,map,center,w,h,depth,mat,basis);
    if(w>48&&h>21&&type==='metal') {
      boxOnPlane(bench,map,[nx,ny-h/2+1],Math.max(12,w-4),2,depth,aluminum,basis,5.2);
    }
  }

  function bodyForRound(bench,map,shape,mat,family,paint) {
    const {center:[x,y],width:w,height:h}=shape;
    const d=Math.min(w*map.sx,h*map.sy/cos);
    const type=fillType(paint,mat);
    if (family==='scales'&&w>90&&h>90) {
      bench.disk(map.place(x,y,-11),d+12,31,iron,faceAxis);
      bench.disk(map.place(x,y,4),d,13,mat,faceAxis);
      bench.ring(map.place(x,y,13),d+7,22,steel,faceAxis);
      return;
    }
    if(family==='optics' && (h>w*1.6 || type==='glass')){
      bench.renderer.mesh('sphere',map.place(x,y,1),[w*map.sx,h*map.sy/cos,27],glass);
      bench.renderer.mesh('torus',map.place(x,y,-1),[w*map.sx+4,18,h*map.sy/cos+3],steel,faceAxis);
      return;
    }
    if(family==='circuit' && d>=17 && type!=='metal') {
      bench.disk(map.place(x,y,-2),d+10,17,iron,faceAxis);
      bench.ball(map.place(x,y,8),d,mat);
      return;
    }
    if ((family==='magnetic' || family==='circuit' || family==='weight') && type==='metal') {
      bench.disk(map.place(x,y,-5),d+6,23,iron,faceAxis);
      bench.disk(map.place(x,y,5),d,9,mat,faceAxis);
      return;
    }
    if (Math.max(w,h)/Math.min(w,h)>1.2) {
      bench.renderer.mesh('sphere',map.place(x,y,5),[w*map.sx,h*map.sy/cos,Math.min(35,w*map.sx)],mat);
      return;
    }
    bench.ball(map.place(x,y,5),d,mat);
  }

  function capsule(bench, map, endpoints, strokeWidth, mat, protocol = '') {
    if (endpoints.length < 2) return;
    const points = endpoints.map(([x,y])=>map.place(x,y,protocol==='bench'?-8:3));
    const size = Math.max(2, strokeWidth*Math.min(map.sx,map.sy)*1.5);
    bench.tether(points,size,mat);
    if (protocol==='circuit') for(const endpoint of [points[0],points.at(-1)]) {
      bench.ball(endpoint,size+.9,mat);
    }
  }

  function renderSvg(bench,stage,id) {
    const family = families[id];
    const view = stage.viewBox.baseVal, m0 = stage.getScreenCTM();
    if(!view.width||!view.height||!m0)return 0;
    const converter=coordinates(stage), invert=m0.inverse();
    const familyUsesWire = ['circuit','magnetic','electrostatic','sound','energy'].includes(family);
    const cand = stage.querySelectorAll('rect,circle,ellipse,line,path,polygon,polyline');
    const entries=[], materials = new Map();
    const painted = value => {
      if (!materials.has(value)) materials.set(value,tint(value));
      return materials.get(value);
    };
    for(const el of cand) {
      if(el.closest('defs,clipPath,mask,pattern,marker')||el.closest('[hidden]')) continue;
      if(el.dataset.solidExclude==='true')continue;
      const ctm=el.getScreenCTM(), style=el.getAttribute('style')||'';
      if(!ctm||Number(el.getAttribute('opacity')??1)<.35||/display:\s*none/.test(style))continue;
      const transform=invert.multiply(ctm);
      const tag=el.localName;
      const fill=el.getAttribute('fill')||el.parentElement?.getAttribute('fill')||'';
      const stroke=el.getAttribute('stroke')||el.parentElement?.getAttribute('stroke')||'';
      const wStroke=attribute(el,'stroke-width')||attribute(el.parentElement,'stroke-width')||1;
      const mark=el.dataset.solidRole || '';
      const data={el,tag,transform,fill,stroke,wStroke};
      if ((tag==='polygon'&&id===12&&el.points.length===3) || (tag==='path'&&id===5&&fill.includes('8fdbe6'))) {
        const shape=localBounds(el,transform);
        entries.push({...data,kind:tag==='polygon'?'prism':'dome',shape,mat:glass,order:2});
        continue;
      }
      if(tag==='path'&&/water|fluid/i.test(fill)&&/^url/.test(fill)){
        entries.push({...data,kind:'solidFill',shape:localBounds(el,transform),mat:water,order:2});
        continue;
      }
      if(id===3&&el.closest('#car')&&tag==='path'&&/paint|475f70/.test(fill)){
        entries.push({...data,kind:'solidFill',shape:localBounds(el,transform),mat:painted(fill),order:0});
        continue;
      }
      if(tag==='rect'||tag==='circle'||tag==='ellipse'){
        let mat=painted(fill);
        if(!mat) {
          if((tag==='circle'||tag==='ellipse')&&wStroke>=2&&fill==='none') mat=painted(stroke);
          if(!mat)continue;
        }
        const shape=localBounds(el,transform), {width:w,height:h}=shape;
        if(tag==='rect'){
          if(w>view.width*.91 && h>view.height*.7) continue;
          if(Math.min(w,h)<3.2||Math.max(w,h)<10||w*h<64)continue;
          if(/^#(?:11263|132a3|11293|172c3|0e233|132b3)/i.test(fill)&&w>65&&h>52) continue;
        } else if (Math.max(w,h)<10 || Math.min(w,h)<3 || Math.max(w,h)>view.width*.77) continue;
        entries.push({...data,kind:'body',shape,mat,order:mat[4]===4||mat[4]===5?2:0});
        continue;
      }
      const mat=painted(stroke);
      if(!mat || wStroke < (mark?1.8:3) || el.hasAttribute('stroke-dasharray')&&el.getAttribute('stroke-dasharray')!=='' || el.hasAttribute('marker-end')) continue;
      if (tag==='line') {
        let p=[point(transform,attribute(el,'x1'),attribute(el,'y1')),point(transform,attribute(el,'x2'),attribute(el,'y2'))];
        const length=Math.hypot(p[1][0]-p[0][0],p[1][1]-p[0][1]);
        if(length<13||length>view.width*.96)continue;
        const neutral=Math.abs(mat[0]-mat[2])<.28;
        if(!mark&&!((familyUsesWire&&neutral)||(family==='weight'&&neutral&&(wStroke>=4||length<=155))||(wStroke>=5&&neutral&&family!=='optics'))) continue;
        entries.push({...data,kind:'wire',mat,points:p,order:1});
      } else if ((tag==='path'||tag==='polyline'||tag==='polygon')&&(mark || (familyUsesWire && wStroke>=3 && fill==='none'&&!/(?:axis|trace|ray|plot|grid|wave)/i.test(el.id)))) {
        const length=el.getTotalLength();
        if(length<18||length>view.width*1.7)continue;
        const n=Math.max(4,Math.min(Math.ceil(length/7),36));
        const p=Array.from({length:n+1},(_,i)=>{
          const item=el.getPointAtLength(length*i/n);
          return point(transform,item.x,item.y);
        });
        entries.push({...data,kind:'wire',mat,points:p,order:1});
      }
    }
    for(const entry of entries.sort((a,b)=>a.order-b.order)) {
      const {el,tag,kind,shape,mat,transform,fill,points,wStroke}=entry;
      if (kind==='wire') capsule(bench,converter,points,wStroke,mat,family==='circuit'?'circuit':'');
      else if(kind==='prism'||kind==='dome'){
        const {center:[x,y],width:w,height:h}=shape;
        bench.renderer.mesh(kind,converter.place(x,y,kind==='prism'?-14:0),[w*converter.sx,h*converter.sy/cos,kind==='prism'?57:65],glass);
        if(kind==='prism'){
          for(const offset of [-1,1])bench.rod(converter.place(x-w/2,y+h/2,offset*27),converter.place(x+w/2,y+h/2,offset*27),2,aluminum);
          bench.rod(converter.place(x,y-h/2,-27),converter.place(x,y-h/2,27),1.9,steel);
        }
      }
      else if(tag==='rect'||kind==='solidFill')bodyForRect(bench,converter,shape,mat,view,transform,family,fill);
      else bodyForRound(bench,converter,shape,mat,family,fill);
      if(kind!=='dome'&&kind!=='prism'&&!el.hasAttribute('data-depth-rendered'))el.setAttribute('data-depth-rendered','');
    }

    if (family==='circuit') {
      // Identify the long and short plates of a battery symbol, then model the
      // holder at the same terminals without removing the circuit notation.
      const lines = Array.from(stage.querySelectorAll('line[stroke-width]')).filter(el => {
        return !el.closest('defs') && Math.abs(attribute(el,'x1')-attribute(el,'x2'))<.2 &&
          attribute(el,'stroke-width')>=2.8 && Math.abs(attribute(el,'y2')-attribute(el,'y1'))>=11;
      });
      for(const long of lines) {
        const height=Math.abs(attribute(long,'y2')-attribute(long,'y1'));
        if(height<23||height>55)continue;
        const x=attribute(long,'x1'),y=(attribute(long,'y1')+attribute(long,'y2'))/2;
        const short=lines.find(el=>{
          const dx=attribute(el,'x1')-x,h=Math.abs(attribute(el,'y2')-attribute(el,'y1'));
          const dy=(attribute(el,'y1')+attribute(el,'y2'))/2-y;
          return dx>=9&&dx<=24&&Math.abs(dy)<3&&h<height*.79;
        });
        if(!short)continue;
        const cx=(x+attribute(short,'x1'))/2;
        boxOnPlane(bench,converter,[cx,y],43,36,28,iron,axis,-8);
        bench.rod(converter.place(cx-13,y-8,-5),converter.place(cx+13,y-8,-5),8,brass);
        bench.rod(converter.place(cx-13,y+8,-5),converter.place(cx+13,y+8,-5),8,copper);
      }
    }
    if(id===83){
      const x=view.x+view.width*.20, y=view.y+view.height*.85;
      boxOnPlane(bench,converter,[x,y],100,26,41,iron,axis,6);
      boxOnPlane(bench,converter,[x-14,y],47,13,9,cream,axis,9);
      for(const offset of [-1,1])bench.disk(converter.place(x+offset*37,y,10),10,4,brass,faceAxis);
      bench.rod(converter.place(x-50,y-11,-8),converter.place(x-77,y-48,-8),5,aluminum);
      bench.ball(converter.place(x-77,y-48,-8),6,steel);
    }

    // A base plate gives optical and electrical apparatus a consistent floor plane,
    // without covering labels or the data plotted on the original SVG.
    if (entries.length>1 && ['circuit','magnetic','thermal','liquid','electrostatic','optics','weight','energy'].includes(family)) {
      const [x,y]=[view.x+view.width/2,view.y+view.height*.914];
      const runners=entries.filter(p=>p.shape&&p.shape.center[1]>view.y+view.height*.82&&p.shape.width>view.width*.37);
      if (!runners.length) {
        bench.shade(converter.place(x,y-7,-12),width*.83,58);
        boxOnPlane(bench,converter,[x,y],view.width*.91,6,47,material(47,78,87,.16),axis,-16);
      }
    }
    return entries.length;
  }

  function findStage(doc) {
    const candidates = Array.from(doc.querySelectorAll('main svg[viewBox],section svg[viewBox]'));
    return candidates.sort((a,b)=>b.getBoundingClientRect().width*b.getBoundingClientRect().height-a.getBoundingClientRect().width*a.getBoundingClientRect().height)[0];
  }

  function render(id, stage = findStage(document)) {
    if (!families[id] || !stage || stage.dataset.depthActive || !stage.viewBox.baseVal.width) return false;
    const doc = stage.ownerDocument, view = doc.defaultView;
    const style = doc.createElement('style');
    style.textContent = '[data-depth-active] [data-depth-rendered]{opacity:0!important}';
    doc.head.append(style);
    let frame = 0, watcher;
    const update = lab.mount(stage, 'depth-'+id, () => {
      delete stage.dataset.depthActive;
      watcher?.disconnect();
      if (frame) view.cancelAnimationFrame(frame);
      style.remove();
    }, {
      aspect: stage.viewBox.baseVal.width/stage.viewBox.baseVal.height,
      draw(bench){
        const rendered = renderSvg(bench,stage,id);
        if(rendered){
          stage.dataset.depthActive='true';
          stage.dataset.modelParts=String(rendered);
        } else {
          delete stage.dataset.depthActive;
          delete stage.dataset.modelParts;
        }
      },
    });
    if(!update) { style.remove();return false; }
    const draw = () => {
      if (frame) return;
      frame = view.requestAnimationFrame(() => { frame=0;update(true); });
    };
    watcher = new view.MutationObserver(draw);
    watcher.observe(stage,{childList:true,attributes:true,attributeFilter:['transform','fill','stroke','x','x1','x2','y','y1','y2','height','width','cx','cy','r','rx','ry','d','opacity','points','viewBox'],subtree:true});
    update(true);
    return true;
  }

  window.PhysicsDepth = { render };
})();
