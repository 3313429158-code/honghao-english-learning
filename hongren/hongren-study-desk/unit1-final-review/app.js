'use strict';
const $=x=>document.querySelector(x), screen=$('#screen'), wallet=window.HongrenRewards;
const esc=v=>String(v??'').replace(/[&<>"']/g,x=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[x]));
const key='hongren.unit1-final-review.v1';
let local={notes:{},repaired:{},active:'w',mode:'main'};
try{local={...local,...JSON.parse(localStorage.getItem(key)||'{}')}}catch{}
let active=stations.some(s=>s.key===local.active)?local.active:'w',mode=local.mode==='all'?'all':'main',view='quiz',index=0,variant=null,reviewing=false,busy=false,temporary=null,retryMode=false;
const asset='hero.webp';
$('#heroArt').style.backgroundImage='url("'+asset+'")';
const stationPositions=['7%','23%','49%','73%','94%'];
function save(){try{local.active=active;local.mode=mode;localStorage.setItem(key,JSON.stringify(local));}catch(e){showAlert('无法保存本地学习笔记，请检查浏览器存储设置。')}}
function showAlert(message){const a=$('#syncAlert');a.classList.toggle('hidden',!message);a.textContent=message||''}
function state(){try{return wallet?.get()||{};}catch{return {}}}
function ledger(){return state().unit1ReviewScores||{}}
function baseItems(s){const list=questions.filter(q=>q.key===s&&!q.variant),first=coreOrder[s]||[];return [...first.map(id=>byId[id]).filter(Boolean),...list.filter(q=>!first.includes(q.id))]}
function required(s){const station=stations.find(x=>x.key===s);return baseItems(s).slice(0,station.goal)}
function items(){return mode==='main'?required(active):baseItems(active).slice(stations.find(x=>x.key===active).goal)}
function completed(q,l=ledger()){return Object.hasOwn(l,q.id)}
function progress(s,l=ledger()){return required(s).filter(q=>completed(q,l)).length}
function unresolved(l=ledger()){return questions.filter(q=>!q.variant&&l[q.id]&&!l[q.id].correct&&!l[q.id+'-v']?.correct&&!local.repaired[q.id])}
function totalWrong(l=ledger()){return questions.filter(q=>!q.variant&&l[q.id]&&!l[q.id].correct)}
function chrome(){
  const l=ledger(),s=state();
  $('#wallet').textContent='✦ '+(Number.isFinite(s.points)?s.points+' 积分':'积分未连接');
  $('#wrongCount').textContent=unresolved(l).length;
  const total=stations.reduce((a,s)=>a+progress(s.key,l),0),goal=stations.reduce((a,s)=>a+s.goal,0);
  $('#journeyCount').textContent=total+' / '+goal;$('#journeyBar').style.width=total/goal*100+'%';
  $('#route').innerHTML=stations.map((s,i)=>{
    const n=progress(s.key,l);return '<button class="station '+(active===s.key&&view==='quiz'?'current':'')+'" data-station="'+s.key+'"><div class="station-art"><div aria-hidden="true" style="position:absolute;inset:0;background-image:url('+asset+');background-size:500% auto;background-position:'+stationPositions[i]+' center"></div></div><h3>'+esc(s.title)+'</h3><p>'+esc(s.description)+'</p><div class="count"><span>'+s.minutes+' 分钟</span><span>'+n+'/'+s.goal+(n===s.goal?' ✓':'')+'</span></div><div class="progress"><span style="width:'+n/s.goal*100+'%"></span></div></button>';
  }).join('');
  $('#mainMode').classList.toggle('active',mode==='main');$('#allMode').classList.toggle('active',mode==='all');
  if(!wallet?.recordUnit1ReviewAnswer)showAlert('积分接口尚未加载。请刷新页面后再作答，以免未能同步。');
}
function firstUnanswered(list){let i=list.findIndex(q=>!completed(q));return i<0?0:i;}
function openStation(s,m=mode){active=s;mode=m;view='quiz';variant=null;reviewing=false;temporary=null;retryMode=false;index=firstUnanswered(items());save();render();$('#screen').scrollIntoView({block:'start',behavior:'smooth'});}
function answerText(q,choice){return q.choices[choice]??'未作答'}
function currentQuestion(){return variant?byId[variant]:items()[index]}
function completedSentence(q){
  let stem=q.prompt;
  const blankNo=Number(q.id.slice(4,6));
  if(q.key==='r'&&!q.variant&&blankNo>=1&&blankNo<=5&&q.passage){
    const mark='('+blankNo+')';
    const sentence=q.passage.split(/(?<=[.!?])\s+/).find(x=>x.includes(mark));
    if(sentence)stem=sentence.replace(new RegExp('\\('+blankNo+'\\)\\s*_{3,}'),'___');
  }
  const parts=stem.split(/_{3,}/),n=parts.length-1;
  if(n<1)return '';
  const values=q.choices[q.answer].split(';').map(x=>x.trim());
  if(values.length!==n)return '';
  const sentence=parts.map((part,i)=>esc(part)+(i<n?'<b class="filled">'+esc(values[i])+'</b>':'')).join('');
  return '<div class="rebuild"><b>完整句子：</b><p>'+sentence+'</p></div>';
}
function feedback(q,r){
  const correct=r.correct,actual=r.delta,answer=q.choices[q.answer],label=correct?'答对了！':'先看解析，再做变式';
  const analysis=q.why;
  const targetTab=({w:'words',p:'phrases',g:'grammar',s:'text',r:'text'})[q.key]||'words';
  const knowledgeLink='<a class="knowledge-backlink" href="knowledge.html?tab='+targetTab+'&amp;q='+encodeURIComponent(q.origin||q.id)+'">回顾对应知识点</a>';
  const historyNote=q.historyNotice?'<p class="subtle"><b>历史版本说明：</b>'+esc(q.historyNotice)+'</p>':'';
  const details=q.original&&!q.variant?'<div class="original"><b>课文原句 · '+esc(q.page)+'</b><p>'+esc(q.original)+'</p><p>'+esc(q.translation)+'</p><p><b>句子结构：</b>'+esc(q.structure)+'</p><p>'+esc(q.analysis)+'</p></div>':'';
  return '<div class="feedback '+(correct?'':'bad')+'" role="status"><h3><span>'+label+'</span><span>'+(actual>0?'+'+actual:actual<0?String(actual):'0')+' 积分</span></h3><p><b>正确答案：</b>'+esc(answer)+'</p>'+completedSentence(q)+'<p>'+esc(analysis)+'</p>'+historyNote+details+knowledgeLink+'</div>';
}
function renderQuiz(){
  const list=items(),l=ledger(),s=stations.find(x=>x.key===active);
  if(!list.length){screen.innerHTML='<div class="box empty">本站没有额外题目。<button class="secondary" data-action="main">回课堂必练</button></div>';return}
  if(!variant)index=Math.min(index,list.length-1);
  const q=currentQuestion(),record=l[q.id],r=temporary?.id===q.id?temporary.record:record;
  const allowRetry=Boolean(variant&&record&&!local.repaired[q.origin]&&retryMode);
  const done=list.filter(x=>completed(x,l)).length,correct=list.filter(x=>l[x.id]?.correct).length;
  const buttons=q.choices.map((opt,i)=>{
    const locked=Boolean(r&&!allowRetry),clazz=locked?(i===q.answer?'good':i===r.choice?'bad':'dim'):'';
    return '<button class="choice '+clazz+'" data-answer="'+i+'" '+(locked||busy?'disabled':'')+'><span>'+String.fromCharCode(65+i)+'</span><span>'+esc(opt)+'</span></button>'
  }).join('');
  const passage=q.passage&&(!q.variant||Number(q.id.slice(4,6))>=7)?'<div class="passage"><b>阅读原文</b><br>'+esc(q.passage)+'</div>':'';
  const support=q.support?'<div class="subtle" style="margin:10px 0;line-height:1.6"><b>词汇提示：</b>'+esc(q.support)+'</div>':'';
  const recent=variant?'错题变式 · '+q.origin:(mode==='main'?'课堂必练':'课后加练')+' · '+(index+1)+' / '+list.length;
  const actions=r&&!allowRetry?'<div class="footer-actions"><button class="secondary" data-action="'+(variant?'back':'prev')+'">'+(variant?'返回原题':'上一题')+'</button><div style="display:flex;gap:7px;flex-wrap:wrap">'+(!r.correct&&!q.variant?'<button class="primary" data-action="variant">做一道同类题 →</button>':!r.correct&&q.variant?'<button class="primary" data-action="retry">再次订正</button>':'')+'<button class="'+(!r.correct&&!q.variant?'secondary':'primary')+'" data-action="'+(variant?'back':'next')+'">'+(variant?'返回并继续':index===list.length-1?'查看本站总结':'下一题 →')+'</button></div></div>':'<div class="footer-actions"><button class="secondary" data-action="'+(variant?'back':'prev')+'">'+(variant?'返回原题':'上一题')+'</button><span class="subtle">'+(allowRetry?'变式再次订正不重复加扣分':'选择后立即判分，并同步灵兽园')+'</span><button class="secondary" data-action="next" '+(variant?'disabled':'')+'>暂跳过 →</button></div>';
  screen.innerHTML='<div class="quiz-layout"><article class="box '+(r?.correct?'confetti':'')+'"><div class="q-head"><small>'+esc(s.title)+' / '+esc(recent)+'</small><span class="source">'+esc(q.page)+'</span></div><div class="progress"><span style="width:'+done/list.length*100+'%"></span></div>'+support+passage+'<div class="prompt '+(q.prompt.length>125?'compact':'')+'">'+esc(q.prompt).replace(/_{3,}/g,'<span class="blank">___</span>')+'</div><div class="choices">'+buttons+'</div>'+(r&&!allowRetry?feedback(q,r):'')+actions+'</article><aside class="box side"><h3>'+esc(s.place)+'</h3><p>'+esc(s.description)+'</p><div class="big">'+done+' / '+list.length+'</div><div class="subtle">首次答对 '+correct+' 题</div><div class="tiles">'+list.map((item,i)=>'<button class="tile '+(l[item.id]?(l[item.id].correct?'done':'miss'):'')+' '+(!variant&&i===index?'active':'')+'" data-jump="'+i+'" aria-label="第'+(i+1)+'题">'+(i+1)+'</button>').join('')+'</div><button class="secondary" data-action="summary">本站总结</button><p>答错后自动收录错题。做完变式仍可回课本订正，不重复结算同一题。</p></aside></div>';
}
async function submit(choice){
  if(busy||view!=='quiz'||!wallet?.recordUnit1ReviewAnswer)return;
  const q=currentQuestion(),before=ledger()[q.id],correct=choice===q.answer;
  if(before&&!(q.variant&&!before.correct&&!local.repaired[q.origin]&&retryMode))return;
  busy=true;renderQuiz();
  try {
    if(before){temporary={id:q.id,record:{choice,correct,delta:0}};if(correct){local.repaired[q.origin]=true;save()}}
    else {const result=await wallet.recordUnit1ReviewAnswer(q.id,choice,correct);if(!result&&!ledger()[q.id])throw Error('积分记录未写入');if(q.variant&&correct){local.repaired[q.origin]=true;save()}}
    showAlert('');
  } catch (e){showAlert('本题暂未成功结算积分，请重试。'+(e?.message?'（'+e.message+'）':''));}
  finally{busy=false;retryMode=false;render();}
}
function renderSummary(){
  const l=ledger(),s=stations.find(x=>x.key===active),list=items(),done=list.filter(x=>l[x.id]),correct=done.filter(x=>l[x.id].correct),next=stations[stations.indexOf(s)+1];
  screen.innerHTML='<div class="box"><div class="eyebrow">'+esc(s.place)+'</div><h2>'+esc(s.title)+' · 本站总结</h2><p class="subtle">可回到未完成题，也可以先进入下一站。</p><div class="summary-grid"><div class="stat"><strong>'+done.length+'/'+list.length+'</strong><small>已完成</small></div><div class="stat"><strong>'+correct.length+'</strong><small>首次答对</small></div><div class="stat"><strong>'+(done.length?Math.round(correct.length/done.length*100):0)+'%</strong><small>首次正确率</small></div></div><div class="footer-actions"><button class="secondary" data-action="resume">继续本站</button><button class="secondary" data-action="wrongs">复练错题</button>'+(next?'<button class="primary" data-station="'+next.key+'">下一站 · '+next.title+' →</button>':'<button class="primary" data-action="journey">查看全程总结</button>')+'</div></div>';
}
function renderJourney(){
 const l=ledger(),list=stations.flatMap(s=>required(s.key)),done=list.filter(q=>l[q.id]),right=done.filter(q=>l[q.id].correct);
 screen.innerHTML='<div class="box"><div class="eyebrow">旅程总结</div><h2>'+ (done.length===list.length?'完成五站！':'继续探索新生活')+'</h2><div class="summary-grid"><div class="stat"><strong>'+done.length+'/'+list.length+'</strong><small>课堂完成</small></div><div class="stat"><strong>'+right.length+'</strong><small>首次答对</small></div><div class="stat"><strong>'+unresolved(l).length+'</strong><small>待订正</small></div></div><div class="footer-actions"><button data-action="wrongs" class="primary">查看错题本</button><button data-action="export" class="secondary">导出学习记录</button><a class="secondary" href="../spirit-garden/">去灵兽园 →</a></div></div>';
}
function renderWrongs(){
 const l=ledger(),list=totalWrong(l);
 screen.innerHTML='<div class="box"><div class="q-head"><div><div class="eyebrow">订正与巩固</div><h2>错题本</h2></div><button class="secondary" data-action="export">导出记录</button></div><p class="subtle">首次错题不会因订正消失。共 '+list.length+' 题，待订正 '+unresolved(l).length+' 题。</p><div class="wrong-list" style="margin-top:15px">'+(list.length?list.map(q=>{const r=l[q.id],solved=Boolean(l[q.id+'-v']?.correct||local.repaired[q.id]);return '<article class="wrong-item"><div class="row"><small>'+esc(stations.find(s=>s.key===q.key).title)+' · '+esc(q.page)+'</small><span class="status">'+(solved?'✓ 已完成变式':'待订正')+'</span></div><h3>'+esc(q.prompt)+'</h3><p class="bad-answer">你的答案：'+esc(answerText(q,r.choice))+'</p><p class="good-answer">正确答案：'+esc(answerText(q,q.answer))+'</p><p>'+esc(q.why)+'</p>'+(q.historyNotice?'<p class="subtle">'+esc(q.historyNotice)+'</p>':'')+(q.original?'<p><b>课文原句：</b>'+esc(q.original)+'</p>':'')+'<div class="row"><button class="secondary" data-variant="'+q.id+'-v">'+(solved?'查看变式':'变式回练')+'</button><small>翻书定位：'+esc(q.page)+'</small></div><div class="notes"><label for="note-'+q.id+'" class="subtle">订正笔记</label><textarea id="note-'+q.id+'" data-note="'+q.id+'" placeholder="写下错因或书上找到的搭配。">'+esc(local.notes[q.id]||'')+'</textarea></div></article>'}).join(''):'<div class="empty">目前没有错题。<br>完成关卡后，错题会自动显示在这里。</div>')+'</div><div class="footer-actions"><button class="primary" data-action="resume">继续复习 →</button></div></div>';
}
function renderStudy(){
 function table(head,rows){return '<table><thead><tr>'+head.map(x=>'<th>'+esc(x)+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(x=>'<td>'+esc(x)+'</td>').join('')+'</tr>').join('')+'</tbody></table>'}
 screen.innerHTML='<div class="box study-list"><div class="q-head"><div><div class="eyebrow">教材定位</div><h2>Unit 1 知识清单</h2></div><button class="secondary" data-action="resume">回到答题</button></div><details open><summary>课后词表 · 13项（P78）</summary><div class="content">'+table(['英文','中文','页码'],vocabulary.slice(0,13).map(x=>x.slice(0,3)))+'</div></details><details><summary>课内补充词汇 · 13项</summary><div class="content">'+table(['英文','中文','页码'],vocabulary.slice(13).map(x=>x.slice(0,3)))+'</div></details><details><summary>固定搭配 · 26项</summary><div class="content">'+table(['词组','中文','页码'],phrases.map(x=>x.slice(0,3)))+'</div></details><details><summary>一般过去时与课文句型</summary><div class="content"><p><b>时间标志：</b> yesterday, last week/year, two years ago</p><p><b>规则变化：</b> move → moved, live → lived, join → joined, play → played, invite → invited, study → studied</p><p><b>不规则变化：</b> go → went, make → made, meet → met, throw → threw, get → got, feel → felt, find → found, sell → sold, buy → bought</p><p><b>否定：</b> didn’t + 动词原形；<b>疑问：</b> Did + 主语 + 动词原形？</p><ul>'+grammar.filter((x,i)=>i>=10).map(x=>'<li><b>'+esc(x[0])+'：</b>'+esc(x[4])+'</li>').join('')+'</ul></div></details><details><summary>Postcards to a friend · 15句课文原句（P4–5）</summary><div class="content">'+originals.map((x,i)=>'<div class="sent"><b>'+ (i+1)+'. '+esc(x[0])+'</b><p>'+esc(x[1])+'</p><small>'+esc(x[3])+' · '+esc(x[4])+' · '+esc(x[2])+'</small></div>').join('')+'</div></details></div>';
}
function render(){chrome();if(view==='quiz')renderQuiz();else if(view==='summary')renderSummary();else if(view==='wrongs')renderWrongs();else if(view==='study')renderStudy();else renderJourney()}
function showVariant(id,fromWrong=false){const q=byId[id];if(!q)return;active=q.key;variant=id;reviewing=fromWrong;temporary=null;retryMode=false;view='quiz';render();$('#screen').scrollIntoView({block:'start',behavior:'smooth'})}
function goBack(){if(reviewing){view='wrongs';variant=null;reviewing=false;temporary=null;render();return}variant=null;temporary=null;retryMode=false;render()}
function act(name){if(busy)return;const list=items();switch(name){case'prev':index=Math.max(0,index-1);break;case'next':if(index<list.length-1)index++;else view='summary';break;case'variant':showVariant(currentQuestion().id+'-v');return;case'back':goBack();return;case'retry':retryMode=true;temporary=null;render();return;case'summary':view='summary';break;case'journey':view='journey';break;case'main':openStation(active,'main');return;case'wrongs':view='wrongs';break;case'resume':openStation(active,mode);return;case'export':exportRecords();return;}temporary=null;render();}
function exportRecords(){
 const l=ledger();const rows=questions.filter(q=>l[q.id]).map(q=>({题号:q.id,关卡:stations.find(s=>s.key===q.key).title,题目:q.prompt,学生答案:answerText(q,l[q.id].choice),正确答案:answerText(q,q.answer),首次正确:l[q.id].correct,积分变化:l[q.id].delta,错因解析:q.why,历史版本说明:q.historyNotice||'',页码:q.page,订正笔记:local.notes[q.origin]||'',日期:l[q.id].date,变式已正确:Boolean(l[q.origin+'-v']?.correct||local.repaired[q.origin])}));
 const blob=new Blob([JSON.stringify({课程:'宏仁 Unit 1 期末复习',导出时间:new Date().toISOString(),记录:rows},null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download='宏仁_Unit1复习记录.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
}
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||busy)return;if(b.dataset.station){openStation(b.dataset.station,'main');return}if(b.dataset.answer!==undefined){submit(Number(b.dataset.answer));return}if(b.dataset.jump!==undefined){index=Number(b.dataset.jump);variant=null;temporary=null;render();return}if(b.dataset.variant){showVariant(b.dataset.variant,true);return}if(b.dataset.action)act(b.dataset.action)});
$('#mainMode').onclick=()=>openStation(active,'main');$('#allMode').onclick=()=>openStation(active,'all');
$('#wrongBtn').onclick=()=>{view='wrongs';variant=null;temporary=null;render();screen.scrollIntoView({block:'start',behavior:'smooth'})};
$('#studyBtn').onclick=()=>{location.href='knowledge.html'};
screen.addEventListener('input',e=>{if(e.target.dataset.note){local.notes[e.target.dataset.note]=e.target.value;save()}});
if(wallet?.event)window.addEventListener(wallet.event,()=>{if(!busy)render();else chrome()});
document.addEventListener('keydown',e=>{if(view!=='quiz'||e.repeat||/INPUT|TEXTAREA|BUTTON|SELECT/.test(e.target.tagName))return;if(/^[1-4]$/.test(e.key)){const b=screen.querySelector('[data-answer="'+(Number(e.key)-1)+'"]');if(b&&!b.disabled){e.preventDefault();b.click()}}});
index=firstUnanswered(items());
const linkedId=new URLSearchParams(location.search).get('q');
if(linkedId&&byId[linkedId]&&!byId[linkedId].variant){
  const target=byId[linkedId];active=target.key;
  mode=required(active).some(q=>q.id===linkedId)?'main':'all';
  const i=items().findIndex(q=>q.id===linkedId);
  if(i>=0){index=i;save();}
}
render();
if(linkedId&&byId[linkedId])requestAnimationFrame(()=>screen.scrollIntoView({block:'start'}));

