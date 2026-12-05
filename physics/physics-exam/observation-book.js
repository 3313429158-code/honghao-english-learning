(() => {
  const number = Number(document.currentScript.dataset.lab);
  const byId = id => document.getElementById(id);
  const value = id => Number(byId(id).value);
  const selected = id => byId(id).selectedOptions[0].textContent;
  const result = (head, values) => ({head, values});
  const navigation = document.createElement('nav');
  navigation.className='book-links';
  for(const [label,path] of [['上一项',document.currentScript.dataset.prev],['实验目录','physics-catalog.html'],['下一项',document.currentScript.dataset.next]]){
    if(!path)continue;const link=document.createElement('a');link.href=path;link.textContent=label;if(label==='实验目录')link.target='_top';navigation.append(link)
  }
  const generic = typeof lab !== 'undefined' && typeof lab.row === 'function';
  const main = document.querySelector('main');
  main.append(navigation);
  const review = byId('labReview') || byId('review') || byId('summary');
  const book = document.createElement('section');
  book.className = 'observation-book';
  book.innerHTML = '<header><h2>实验数据记录</h2><button type="button" class="capture">记录当前实验</button></header><p class="compare-task"></p><p class="book-status" role="status"></p><div class="book-scroll"><table><thead></thead><tbody></tbody></table></div>';
  const first = main.querySelector('section');
  (number===14 ? main.querySelector('.reading') : first).after(book);
  if(review)book.after(review);
  const instruction=book.querySelector('.compare-task'), status=book.querySelector('.book-status');
  instruction.textContent=document.currentScript.dataset.task;
  const key='hh-observations-1-'+location.pathname.split('/').pop();
  let history=[];
  try { const stored=JSON.parse(localStorage.getItem(key));if(Array.isArray(stored))history=stored.filter(r=>r&&Array.isArray(r.values)&&Array.isArray(r.head)); } catch {}
  const timingMethod = number===3 && byId('timingMode');
  if(timingMethod){
    for(const row of history){
      if(row.head.length===5){row.head.push('计时方式');row.values.push('旧记录未注明')}
    }
  }
  const extraColumns=typeof observationExtras==='function'?observationExtras(true):null;
  if(extraColumns){
    for(const row of history){
      if(!row.head.includes(extraColumns[0])){
        row.head.push(...extraColumns);row.values.push(...extraColumns.map(()=> '旧记录未注明'))
      }
    }
  }
  function persist(){
    try {localStorage.setItem(key,JSON.stringify(history));return true} catch {status.textContent='当前浏览器未能保存，记录仍在本页。';return false}
  }
  function render(head){
    const thead=book.querySelector('thead'),tbody=book.querySelector('tbody');
    thead.replaceChildren();tbody.replaceChildren();
    if(!head)return;
    const tr=thead.insertRow();
    for(const h of ['组次',...head,'我的观察']){const th=document.createElement('th');th.scope='col';th.textContent=h;tr.append(th)}
    history.forEach((r,i)=>{
      const row=tbody.insertRow();
      for(const v of [i+1,...r.values])row.insertCell().textContent=v;
      const note=document.createElement('textarea');note.rows=2;note.value=r.note||'';note.placeholder='我看到……';note.setAttribute('aria-label','第 '+(i+1)+' 组观察');
      note.oninput=()=>{r.note=note.value;persist()};row.insertCell().append(note)
    })
  }
  function capture(){
    const observation=generic?readModel():readInstrument();
    if(typeof observation==='string'){status.textContent=observation;return}
    const head=[...observation.head],values=[...observation.values];
    if(extraColumns){head.push(...extraColumns);values.push(...observationExtras(false))}
    history.push({head:[...head],values:[...values],note:''});render(head);
    if(persist())status.textContent='已记录第 '+history.length+' 组。';
    if(generic && phase!=='done'){
      if(!samples.some(r=>JSON.stringify(r)===JSON.stringify(observation.values)))samples.push([...observation.values]);
      const next=lab.pending(samples);
      if(!next){keysLocked(true);finish('对照已完成。请用两组记录说明你观察到的变化。')}
      else {prepare();status.textContent+=' '+next}
    }
  }
  function readModel(){
    if(!observed)return '先操作器材，等现象稳定后再记录。';
    if(number===31&&idx()===3&&samples.filter(r=>r[0]!=='待测液 A').length<3)return '先分别记录三种标准液，再测未知液。';
    return result(lab.head,lab.row())
  }
  function readInstrument(){
    switch(number){
      case 1:{
        const left=(250-x)/50;
        if(left<0)return '木条的左端超出刻度尺，先向左移尺。';
        if(left+size/50>10)return '木条右端超出刻度尺，向右移尺再读。';
        return result(['左端 / cm','右端 / cm','长度 / cm'],[left.toFixed(2),(left+size/50).toFixed(2),(size/50).toFixed(2)])
      }
      case 2:return ['read','done'].includes(state)?result(['小盘 / 整分','大盘 / s','总时间 / s'],[Math.floor(ticks/300),((ticks%300)/5).toFixed(1),(ticks/5).toFixed(1)]):'先开始计时，再按停止，让两根指针定格。';
      case 3:{
        if(!(mid>0&&total>mid))return '先释放小车，在 B、C 两点分别记时。';
        const head=['坡角 / °','AB / s','BC / s','全程 / s','全程平均速度 / (m/s)'];
        const values=[value('angle'),...times().map(n=>n.toFixed(2)),(.60/total).toFixed(2)];
        if(timingMethod){head.push('计时方式');values.push(selected('timingMode'))}
        return result(head,values)
      }
      case 6:return stable&&!issue()&&Math.abs(eye-topY())<=5?result(['水样','温度 / ℃'],[selected('sample'),temp]):'先将玻璃泡完全浸入水中，等液柱稳定，再把眼睛移到液柱顶端的高度。';
      case 8:return state==='run'?'等这个模拟分钟结束再读表。':result(['时刻 / min','温度 / ℃','热源'],[minute,temp.toFixed(1),minute===0?'初温':mode==='on'?'加热':'已撤去']);
      case 9:return result(['入射角 / °','纸板','反射光在纸板上','反射角 / °'],[value('angle'),byId('fold').checked?'折起':'展平',byId('fold').checked?'不可见':'可见',byId('fold').checked?'无法在板上读出':value('angle')]);
      case 10:if(typeof screenInPlace==='function'&&screenInPlace())return result(['物距 / cm','镜后蜡烛距镜 / cm','重合'],[value('u'),'已移开','—']);return result(['物距 / cm','镜后蜡烛距镜 / cm','重合'],[value('u'),value('v'),value('u')===value('v')?'是':'否']);
      case 14:{const {u,d}=optics();return result(['焦距 / cm','物距 / cm','镜屏距离 / cm','屏上或透镜中所见'],[s.f,u,off?'已撤屏':d,byId('msg').textContent])}
      case 16:{const w=value('weights'),r=value('rider');return phase>0&&Math.abs(w+r-unknown[trial])<.001?result(['砝码 / g','游码 / g','物体质量 / g'],[w,r,(w+r).toFixed(1)]):'先空载调平，再增减砝码和移动游码，使横梁平衡。'}
      case 17:return loaded?result(['材料','体积 / cm³','质量 / g'],[selected('mat'),value('vol'),(value('vol')*value('mat')).toFixed(1)]):'把选好的样品放上电子秤。';
      case 18:return phase>=2?result(['倒前 / g','倒后 / g','倒出体积 / mL','密度 / (g/cm³)'],[first.toFixed(1),(42+(100-amount)*value('sample')).toFixed(1),amount,value('sample').toFixed(2)]):'先称初始总质量，再把一部分盐水倒进量筒，把烧杯放回秤上。';
      case 19:return ['immerse','calc','done'].includes(phase)&&value('depth')>=65?result(['石块','质量 / g','初始 / mL','浸没后 / mL','密度 / (g/cm³)'],[byId('stone').value,m,v0,v0+stoneV,(m/stoneV).toFixed(2)]):'先称量并读初始水位，再把石块完全浸没。';
      case 20:return phase==='setup'?'先将空载指针对准零刻线，并检查零点。':result(['偏移小格数','每格 / N','拉力 / N'],[value('pull'),0.2,(value('pull')*.2).toFixed(1)]);
      case 21:{const n=value('count');return result(['钩码数','质量 / kg','重力 / N'],[n,(n*.05).toFixed(2),(n*.5).toFixed(1)])}
      case 23:{const row=byId('rows').lastElementChild;if(!row||!lastRelease)return '先释放卡片，观察它怎样运动。';return result(['左 / N','右 / N','两力方向','作用线','释放结果'],Array.from(row.cells,c=>c.textContent))}
      case 24:{const {rough,pressure,f}=readout();return phase==='measure'?result(['接触面','压力 / N','匀速拉力 / N'],[rough?'粗布':'木板',pressure,f.toFixed(1)]):'先匀速拉动木块，等待指针定格。'}
      case 50:return result(['开关','负极接头','灯泡','电流 / A'],[closed?'闭合':'断开',joined?'接好':'拔出',closed&&joined?'亮':'灭',closed&&joined?'0.20':'0.00']);
    }
  }
  let lastRelease=false;
  if(number===23){
    byId('act').addEventListener('click',()=>{lastRelease=!!byId('rows').lastElementChild});
    byId('tools').addEventListener('change',()=>{lastRelease=false})
  }
  book.querySelector('.capture').onclick=capture;
  render(history[0]?.head || (generic?lab.head:null));
  if(!history.length)status.textContent='操作完成后点“记录当前实验”，读数会自动填入表格。';
  if(generic){
    const original=byId('act').onclick;
    byId('act').onclick=function(e){if(observed&&phase!=='done'&&!manual.checked){capture();return}return original.call(this,e)};
    const manual=document.createElement('input');manual.type='checkbox';
    const label=document.createElement('label');label.className='manual-reading';label.append(manual,' 自己填读数');book.querySelector('header').append(label);
    const refresh=()=>{book.classList.toggle('manual',manual.checked);byId('entry').style.display=manual.checked?'':'none';
      if(observed&&phase!=='done'&&!manual.checked)byId('act').textContent='记录当前实验';
      else if(manual.checked&&observed&&phase!=='done')byId('act').textContent='核对读数'};
    manual.onchange=refresh;
    new MutationObserver(refresh).observe(byId('entry'),{attributes:true,attributeFilter:['hidden']});
    refresh()
  }
  const canvas=first.querySelector('svg,canvas');
  if(canvas && number!==14 && number!==50){
    const frame=document.createElement('div');frame.className='instrument-frame magnified';
    const zoom=document.createElement('button');zoom.type='button';zoom.textContent='放大器材';zoom.setAttribute('aria-pressed','false');book.querySelector('header').append(zoom);
    zoom.onclick=()=>{const on=!frame.isConnected;if(on){canvas.before(frame);frame.append(canvas)}else{frame.replaceWith(canvas)}zoom.setAttribute('aria-pressed',String(on));zoom.textContent=on?'恢复大小':'放大器材'}
  }
})();
