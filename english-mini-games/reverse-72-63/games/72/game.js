import {mount, done, retry} from '../../play.js';

const objects = {
  rower: {x:31, y:30, zh:'船夫', en:'the woman with the oar'},
  boy: {x:89, y:27, zh:'挥手的男孩', en:'the boy on the steps'},
  apples: {x:52, y:71, zh:'前面一篮苹果', en:'the front basket of apples'},
  bridge: {x:48, y:32, zh:'远处的拱桥', en:'the stone bridge'},
  lantern: {x:78, y:11, zh:'岸边的灯', en:'the lantern'},
  sunset: {x:44, y:17, zh:'落日', en:'the setting sun'},
  oar: {x:11, y:74, zh:'木船桨', en:'the wooden oar'},
  steps: {x:88, y:58, zh:'靠岸的台阶', en:'the stone steps'}
};

const sizes = [
  {w:31, h:40, name:'小画框', label:'small'},
  {w:48, h:55, name:'中画框', label:'medium'},
  {w:66, h:74, name:'大画框', label:'large'}
];
const assignments = [
  [['bridge'], ['boy'], 0], [['apples'], ['oar'], 0], [['boy'], ['rower'], 0], [['lantern'], ['apples'], 0],
  [['rower'], ['boy','steps'], 0], [['oar'], ['apples','boy'], 0], [['sunset'], ['apples'], 0], [['steps'], ['rower','bridge'], 0],
  [['bridge','sunset'], ['boy'], 0], [['boy','lantern'], ['bridge'], 0], [['boy','steps'], ['apples'], 0], [['oar','apples'], ['rower'], 1],
  [['rower','bridge'], ['sunset'], 1], [['apples','steps'], ['lantern'], 1], [['sunset','lantern'], ['rower'], 1], [['rower','oar'], ['apples'], 1],
  [['bridge','sunset','lantern'], ['boy'], 1], [['rower','bridge','apples'], ['sunset'], 1], [['boy','steps','lantern'], ['bridge','apples'], 1],
  [['rower','bridge','oar'], ['boy','steps'], 1], [['sunset','rower','apples'], ['lantern'], 2], [['lantern','boy','steps'], ['oar','rower'], 2],
  [['apples','steps','bridge'], ['rower','sunset'], 2], [['sunset','bridge','apples'], ['oar','boy'], 2]
];
const variants = [
  [['sunset'],['boy'],0], [['oar'],['apples'],0], [['lantern'],['rower'],0], [['bridge'],['apples'],0],
  [['apples'],['boy','steps'],0], [['steps'],['apples','sunset'],0], [['bridge'],['oar'],0], [['boy'],['rower','bridge'],0],
  [['boy','lantern'],['sunset'],0], [['boy','steps'],['bridge'],0], [['bridge','sunset'],['apples'],0], [['rower','oar'],['apples'],1],
  [['sunset','lantern'],['boy'],1], [['rower','bridge'],['lantern'],1], [['apples','steps'],['boy'],1], [['oar','apples'],['bridge'],1],
  [['rower','bridge','apples'],['lantern'],1], [['bridge','sunset','lantern'],['rower'],1], [['rower','bridge','oar'],['sunset','steps'],1],
  [['boy','steps','lantern'],['apples','rower'],1], [['sunset','bridge','steps'],['rower'],2], [['rower','apples','bridge'],['boy','lantern'],2],
  [['boy','steps','apples'],['lantern','sunset'],2], [['bridge','lantern','steps'],['rower','oar'],2]
];
const list = (entries) => new Intl.ListFormat('en', {type:'conjunction'}).format(entries.map(key => objects[key].en));
function make([keep, drop, size], n) {
  const prompt = n < 8
    ? 'Keep ' + list(keep) + ' in the frame. Leave out ' + list(drop) + '.'
    : 'Use a ' + sizes[size].label + ' frame. Include ' + list(keep) + ', but leave out ' + list(drop) + '.';
  return {
    keep, drop, size, sized:n>=8, prompt,
    chapter: n < 8 ? '留与不留' : n < 16 ? '取景尺寸' : '展厅委托',
    hint: '画框内要有' + keep.map(k=>objects[k].zh).join('、') + '。画框外要留' +
      drop.map(k=>objects[k].zh).join('、') + '。' + (n >= 8 ? '用' + sizes[size].name + '。' : '')
  };
}
const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
function position(model,x,y) {
  const {w,h}=sizes[model.size];
  return {...model,x:clamp(x,w/2,100-w/2),y:clamp(y,h/2,100-h/2)};
}
function includes(model, key) {
  const {w,h}=sizes[model.size];
  const {x,y}=objects[key];
  return Math.abs(x-model.x) <= w / 2 && Math.abs(y-model.y) <= h / 2;
}
function paint(scene, model) {
  const box = scene.querySelector('.viewfinder');
  const {w,h}=sizes[model.size];
  Object.assign(box.style,{width:w+'%',height:h+'%',left:model.x+'%',top:model.y+'%'});
}
function judge(task, model) {
  if (!model.touched) return {ok:false,incomplete:true,text:'先在画上点一下，或者用箭头移动取景框。'};
  if (task.sized && model.size !== task.size) return retry('看一下委托开头的尺寸要求。');
  const missing = task.keep.find(item=>!includes(model,item));
  if (missing) return retry('画框里还少了 ' + objects[missing].en + '。把它的小标点带进框内。');
  const extra = task.drop.find(item=>includes(model,item));
  if (extra) return retry('画框里拍进了 ' + objects[extra].en + '。Leave out 表示画框外。');
  return done('取景完成。该留下的地点和物品都在框里了。');
}
mount({
  id:'72', title:'暮河画框', style:'欧洲油画动画', skin:'oil', soloArt:true,
  action:'给河边画廊裁一幅画。', check:'收进画框', reset:true,
  help:'点画面移动画框，或按方向键微调。小圆点是各物件的中心。读完委托再决定哪些点要进框。',
  finish:'The gallery is ready!',
  rounds:assignments.map(make), review:variants.map(make),
  start:()=>({x:50,y:50,size:0,touched:false}),
  render(_task,m,solved) {
    const {w,h}=sizes[m.size];
    return `<div class="canvas-frame${solved?' framed':''}" tabindex="0" aria-label="油画取景区，可点击取景或用方向键移动">
      <div class="viewfinder" style="left:${m.x}%;top:${m.y}%;width:${w}%;height:${h}%"></div>
      ${Object.values(objects).map(o=>`<i aria-hidden="true" class="frame-pin" style="left:${o.x}%;top:${o.y}%"></i>`).join('')}
      </div><div class="frame-controls"><div class="buttons" aria-label="取景尺寸">${sizes.map((s,i)=>`<button data-act="s${i}" aria-pressed="${i===m.size}">${s.name}</button>`).join('')}</div>
      <div class="buttons" aria-label="微调">${['←','↑','↓','→'].map((icon,i)=>`<button class="nudge" data-act="n${i}" aria-label="${['左移','上移','下移','右移'][i]}">${icon}</button>`).join('')}</div></div>`;
  },
  move(_task,m,id) {
    const step = Number(id[1]);
    if (id[0] === 's') return position({...m,size:step,touched:true},m.x,m.y);
    const [x,y]=[[-3,0],[0,-3],[0,3],[3,0]][step];
    return position({...m,touched:true},m.x+x,m.y+y);
  },
  connect(area, state) {
    let drag;
    function move(event, scene) {
      const rect = scene.getBoundingClientRect();
      const model = position({...state.model,touched:true},(event.clientX-rect.left)*100/rect.width,(event.clientY-rect.top)*100/rect.height);
      paint(scene, model);
      state.set(model,false);
    }
    area.addEventListener('pointerdown', event => {
      const scene = event.target.closest('.canvas-frame');
      if (!scene || state.locked || (event.pointerType === 'mouse' && event.button !== 0)) return;
      drag = {id:event.pointerId, session:state.session};
      scene.setPointerCapture(event.pointerId);
      move(event,scene);
    });
    area.addEventListener('pointermove', event => {
      const scene = event.target.closest('.canvas-frame');
      if (scene && !state.locked && drag?.id === event.pointerId && drag.session === state.session) move(event,scene);
    });
    ['pointerup','pointercancel','lostpointercapture'].forEach(type=>area.addEventListener(type,()=>{drag=null;}));
    area.addEventListener('keydown', event => {
      const offsets = {ArrowLeft:[-2,0],ArrowRight:[2,0],ArrowUp:[0,-2],ArrowDown:[0,2]};
      const scene = event.target.closest('.canvas-frame');
      if (!scene || state.locked || !offsets[event.key]) return;
      event.preventDefault();
      const [x,y] = offsets[event.key];
      const updated = position({...state.model,touched:true},state.model.x+x,state.model.y+y);
      paint(scene, updated);
      state.set(updated, false);
    });
  },
  judge
});
