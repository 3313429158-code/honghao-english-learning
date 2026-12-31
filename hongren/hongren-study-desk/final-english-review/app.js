'use strict';
const {questions:Q,groups:G}=window.FINAL_ENGLISH;
const TIPS=window.FINAL_ENGLISH_TIPS||{};
const $=id=>document.getElementById(id), R=window.HongrenRewards;
const byId=Object.fromEntries(Q.map(q=>[q.id,q]));
const cats=['语音辨析','看图首字母','看图写单词','英文释义选词','词形填空','单项选择','图文匹配','图文判断','补全对话','选词变形填空','完形填空','阅读选择','阅读判断','任务型阅读·思维导图','语法与语境专项','句型与连词成句','书面表达'];
const descriptions=['辨认划线字母的读音','图义 + 首字母 + 完整拼写','根据图片写单词或词组','理解英文定义，选择对应单词','时态、比较级、最高级','介词、语法与语境','理解整句后匹配图片','核对图片细节与句子','根据上下句推断','词义 + 词形双重判断','上下文、搭配与时态','原文定位、推断、主旨','警惕 only、否定及偷换词','信息提取、配图与开放问答','介词、连词、there be 等薄弱点','主干、语序、句型转换','信息齐全、句子通顺'];
const papers=['期末综合评价（一）','期末综合评价（二）','期末综合评价（三）','期末综合素养培优（一）','期末综合素养培优（二）','期末综合素养培优（三）'];
const paperQuestions=p=>cats.flatMap(c=>Q.filter(q=>q.cat===c&&q.source.includes(p)));
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=s=>esc(s).replace(/&lt;u&gt;/g,'<u>').replace(/&lt;\/u&gt;/g,'</u>');
const plain=s=>String(s??'').replace(/<\/?u>/g,'');
function norm(s){return plain(s).normalize('NFKC').trim().toLowerCase().replace(/[’‘]/g,"'").replace(/[.!?。！？]+$/g,'').replace(/[,，]/g,' ').replace(/\s+/g,' ').trim()}
function wordset(s){return Array.from(new Set(norm(s).split(/[\s,，、;；/。！？.!?]+/).filter(Boolean))).sort().join(' ')}
function isCorrect(q,answer){return q.answers.some(a=>q.answerMode==='wordset'?wordset(a)===wordset(answer):norm(a)===norm(answer))}
const state=()=>{try{return R.get()}catch{return {points:0,finalEnglishScores:{}}}};
const ledger=()=>state().finalEnglishScores||{};
const storageKey='hongren.final.english.20261231';
let saved={};try{saved=JSON.parse(localStorage.getItem(storageKey)||'{}')||{}}catch{}
let drafts=saved.drafts||{}, corrected=saved.corrected||{}, muted=!!saved.muted, teacher=false;
let list=[],pos=0,mode='all',label='',selected='',result=null,busy=false,session={};
function save(){try{localStorage.setItem(storageKey,JSON.stringify({drafts,corrected,muted}))}catch{}}
function show(id){['home','tips','run','result'].forEach(x=>$(x).classList.toggle('hidden',x!==id));window.scrollTo(0,0)}
function refresh(){const st=state();$('balance').textContent='灵兽园 · '+st.points+' 分';const l=ledger(),items=Q.filter(q=>l[q.id]),right=items.filter(q=>l[q.id].correct).length,wrong=items.length-right,done=items.length;
 $('stats').innerHTML=[['完成度',done+'/'+Q.length],['首答正确',right],['错题',wrong],['已订正',Object.keys(corrected).filter(k=>corrected[k]&&byId[k]).length]].map(([a,b])=>'<div class="stat"><strong>'+b+'</strong><small>'+a+'</small></div>').join('');
 $('catalog').innerHTML=cats.map((c,i)=>{let a=Q.filter(q=>q.cat===c),n=a.filter(q=>l[q.id]).length;return '<button class="cat'+(i<3?' focus-'+i:'')+'" data-cat="'+esc(c)+'">'+(i<3?'<span class="cat-icon" aria-hidden="true">'+['Aa','m_','win'][i]+'</span>':'')+'<div class="cathead"><b>'+esc(c)+'</b><span>'+n+'/'+a.length+'</span></div><div class="progress"><i style="width:'+Math.round(n/a.length*100)+'%"></i></div><small>'+descriptions[i]+'</small></button>'}).join('');
 document.querySelectorAll('[data-cat]').forEach(b=>b.onclick=()=>{const c=b.dataset.cat,a=Q.filter(q=>q.cat===c);TIPS[c]?openTips(a,c,'cat',[c]):start(a,c,'cat')});
 $('papers').innerHTML=papers.map((p,i)=>{const a=paperQuestions(p),n=a.filter(q=>l[q.id]).length;return '<button class="cat" data-paper="'+i+'"><div class="cathead"><b>'+esc(p)+'</b><span>'+n+'/'+a.length+'</span></div><div class="progress"><i style="width:'+Math.round(n/a.length*100)+'%"></i></div><small>原卷笔试 · p'+(41+i*2)+'–'+(42+i*2)+'</small></button>'}).join('');
 document.querySelectorAll('[data-paper]').forEach(b=>b.onclick=()=>{const p=papers[Number(b.dataset.paper)];start(paperQuestions(p),p,'paper')});
 $('sound').textContent=muted?'音效关':'音效开';
 $('teacher').textContent=teacher?'退出教师模式':'教师模式';
}
function start(arr,name,m){if(!arr.length){alert('暂时没有待练题目。');return}list=arr;mode=m;label=name;session={};pos=0;if(m!=='wrong'){const n=arr.findIndex(q=>!ledger()[q.id]);if(n>=0)pos=n}show('run');render()}
const firstThree=()=>cats.slice(0,3).flatMap(c=>Q.filter(q=>q.cat===c).sort((a,b)=>Number(b.source.startsWith('好卷'))-Number(a.source.startsWith('好卷'))));
const lessonIds=["final26-313", "final26-328", "final26-338", "final26-364", "final26-403", "final26-396", "final26-342", "final26-356", "final26-375", "final26-384", "final26-385", "final26-451", "final26-318", "final26-320", "final26-323", "final26-334", "final26-336", "final26-360", "final26-379", "final26-382", "final26-391", "final26-394", "final26-395", "final26-399", "final26-343", "final26-347", "final26-351", "final26-352", "final26-353", "final26-369", "final26-373", "final26-387", "final26-427", "final26-435", "final26-437", "final26-438"];
function tonight(){return lessonIds.map(id=>byId[id]).filter(Boolean)}

// Technique pages are short, interactive, and entirely separate from the score ledger.
let guideQueue=[],guidePos=0,guideTarget=null,guideStage=0,guideRules={},guideChoices={};
const stageNames=['怎么做','记规律','试试看'];
const chapterEmblems=['<span>ai</span>','<span>m_</span>','win'];
const ruleNames={
 '语音辨析':['六组核心音','开音节与闭音节','元音组合','辅音组合','-s / -es','-ed'],
 '看图首字母':['动词','名词单复数','形容词和副词','常见变形'],
 '看图写单词':['高频变形','词性辨别']
};
// Answer choices extend the original examples as low-stakes demonstrations.
const warmupOptions={
 'final26-313':['A. rain','B. wait','C. said'],
 'final26-328':['A. today','B. joy'],
 'final26-403':['T（相同）','F（不同）'],
 'final26-396':['dear, near, hear, clear, ear','dear, wear, near, hear, ear','wear, near, hear, clear, ear'],
 'final26-320':['miss','missed','misses'],
 'final26-323':['meet','met','meets'],
 'final26-336':['paintbrush','paintbrushes','paintbrushs'],
 'final26-212':['Luck','Lucky','Luckily'],
 'final26-373':['win','won','wins'],
 'final26-343':['warming up','warmed up','warm up'],
 'final26-439':['simple machine','simple machines','simply machines'],
 'final26-469':['light','lighter','lightest']
};
const emphasize=s=>esc(s).replace(/(\/[^\/\s]+\/)/g,'<mark>$1</mark>');
function openTips(arr,name,m,scope){
 guideQueue=scope.filter(c=>TIPS[c]);guidePos=0;guideStage=0;guideRules={};guideChoices={};guideTarget=arr?{arr,name,m}:null;
 if(!guideQueue.length){if(guideTarget)start(arr,name,m);return}
 show('tips');renderTips();
}
function chooseRule(n){guideRules[guideQueue[guidePos]]=n;renderTips(false)}
function chooseWarmup(i,j){
 const v=TIPS[guideQueue[guidePos]].examples[i];
 if(!v||guideChoices[v.id]!==undefined)return;
 const options=warmupOptions[v.id]||[v.answer];
 if(j<0||j>=options.length)return;
 guideChoices[v.id]=j;renderTips(false);
 // Restore keyboard focus to the next useful control without scrolling the page.
 const next=$('tip-next');if(next&&typeof next.focus==='function'&&typeof document.activeElement!=='undefined'&&document.activeElement===document.body)next.focus({preventScroll:true});
}
function renderTips(scroll=true){
 const cat=guideQueue[guidePos],t=TIPS[cat],chapter=cats.indexOf(cat);
 $('tips').setAttribute?.('data-chapter',String(chapter));
 $('tip-progress').textContent=(guidePos+1)+' / '+guideQueue.length;
 $('tip-track-fill').style.width=((guidePos*3+guideStage+1)/(guideQueue.length*3)*100)+'%';
 $('tip-nav').innerHTML=guideQueue.map((c,i)=>'<span class="tip-chip '+(i===guidePos?'current':i<guidePos?'read':'')+'" '+(i===guidePos?'aria-current="step"':'')+'><span class="chapter-num">'+(i<guidePos?'✓':i+1)+'</span>'+esc(c)+'</span>').join('');
 const title='<div class="lesson-hero"><div><h1>'+esc(t.title)+'</h1><p>'+esc(t.lead)+'</p></div><div class="lesson-emblem" aria-hidden="true">'+chapterEmblems[chapter]+'</div></div>';
 const tabs='<div class="lesson-tabs" role="group" aria-label="技巧学习环节">'+stageNames.map((name,i)=>'<button class="lesson-tab '+(guideStage===i?'active':'')+'" data-stage="'+i+'" aria-pressed="'+(guideStage===i)+'">'+(i+1)+'. '+name+'</button>').join('')+'</div>';
 const note='<div class="lesson-note"><b>记住</b><span>'+esc(t.reminder)+'</span></div>';
 let body='';
 if(guideStage===0){
  body='<div class="stage-heading"><h2>做题时，按这个顺序来</h2><small>'+t.steps.length+' 个步骤</small></div><div class="step-cards '+(t.steps.length===3?'three':'')+'">'+t.steps.map(([a,b],i)=>'<article class="step-card"><span class="step-num">'+(i+1)+'</span><div><h3>'+esc(a)+'</h3><p>'+esc(b)+'</p></div></article>').join('')+'</div>'+note;
 }else if(guideStage===1){
  const n=guideRules[cat]||0,v=t.tables[n],labels=ruleNames[cat]||t.tables.map(x=>x.title);
  body='<div class="stage-heading"><h2>把规律分组记</h2><small>点击切换知识卡片</small></div><div class="rule-tabs" role="group" aria-label="知识点分组">'+t.tables.map((x,i)=>'<button class="rule-tab '+(i===n?'active':'')+'" data-rule="'+i+'" aria-pressed="'+(i===n)+'">'+esc(labels[i])+(cat==='语音辨析'&&i>0?' · 拓展':'')+'</button>').join('')+'</div><div class="rule-title"><h3>'+esc(v.title)+'</h3><span>'+v.rows.length+' 张知识卡</span></div>'+(v.note?'<p class="rule-note">'+esc(v.note)+'</p>':'')+'<div class="rule-grid">'+v.rows.map(row=>'<article class="rule-card '+(cat==='语音辨析'?'phonics':'')+'"><h4>'+emphasize(row[0])+'</h4><div class="rule-main"><span class="rule-label">'+esc(v.headers[1])+'</span>'+emphasize(row[1])+'</div><div class="rule-extra"><b>'+esc(v.headers[2])+'</b>'+emphasize(row[2])+'</div></article>').join('')+'</div>'+note;
 }else{
  const answered=t.examples.filter(v=>guideChoices[v.id]!==undefined).length;
  body='<div class="stage-heading"><h2>用刚学的技巧试一试</h2><small>'+answered+' / '+t.examples.length+' 已尝试 · 不计分</small></div><div class="challenge-grid">'+t.examples.map((v,i)=>{
   const q=byId[v.id],img=v.image&&q?.image?'<img class="challenge-image" src="'+q.image+'" alt="例题配图">':'';
   const options=warmupOptions[v.id]||[v.answer],pick=guideChoices[v.id],done=pick!==undefined,correct=done&&options[pick]===v.answer;
   const promptGuide=cat==='语音辨析'?['找出划线部分读音不同的一项','找出与题干划线部分读音相同的一项','判断三个划线部分读音是否相同','选出与 year 字母组合和读音相同的一组'][i]:'选出空格中正确的词形';
   const feedback=done?'<div class="challenge-feedback '+(correct?'':'try')+'" role="status"><strong>'+(correct?'✓ 答对了！':'再看一下关键线索')+' · '+esc(v.name)+'</strong><p>答案：<b>'+fmt(v.answer)+'</b></p><p>'+esc(v.why)+'</p></div>':'';
   const wide=options.some(o=>o.length>30);
   return '<article class="challenge-card"><div class="challenge-meta"><span class="challenge-number">'+(i+1)+'</span><span>'+esc(q?.source||'课堂例题')+'</span></div><div class="challenge-instruction">'+esc(promptGuide)+'</div><p class="challenge-prompt">'+fmt(v.prompt)+'</p>'+img+'<div class="challenge-options '+(wide?'wide':'')+'">'+options.map((o,j)=>'<button class="challenge-choice '+(done?(o===v.answer?'correct':j===pick?'incorrect':''):'')+'" data-warmup="'+i+'" data-choice="'+j+'" '+(done?'disabled':'')+'>'+fmt(o)+'</button>').join('')+'</div>'+feedback+'</article>';
  }).join('')+'</div>'+note;
 }
 $('tip-body').innerHTML=title+tabs+body;
 document.querySelectorAll('[data-stage]').forEach(b=>b.onclick=()=>{guideStage=Number(b.dataset.stage);renderTips()});
 document.querySelectorAll('[data-rule]').forEach(b=>b.onclick=()=>chooseRule(Number(b.dataset.rule)));
 document.querySelectorAll('[data-warmup]').forEach(b=>b.onclick=()=>chooseWarmup(Number(b.dataset.warmup),Number(b.dataset.choice)));
 $('tip-prev').disabled=guidePos===0&&guideStage===0;
 $('tip-next').textContent=guideStage===0?'下一步：记规律 →':guideStage===1?'下一步：试试看 →':guidePos<guideQueue.length-1?'下一种题型 →':guideTarget?'开始正式练习 →':'技巧已回顾，返回首页';
 if(scroll)window.scrollTo(0,0);
}
$('tip-next').onclick=()=>{
 if(guideStage<2){guideStage++;renderTips();return}
 if(guidePos<guideQueue.length-1){guidePos++;guideStage=0;renderTips();return}
 if(guideTarget){const t=guideTarget;guideTarget=null;start(t.arr,t.name,t.m)}
 else {show('home');refresh()}
};
$('tip-prev').onclick=()=>{if(guideStage>0){guideStage--;renderTips()}else if(guidePos>0){guidePos--;guideStage=2;renderTips()}};
$('tip-back').onclick=()=>{guideTarget=null;show('home');refresh()};
$('tipsonly').onclick=()=>openTips(null,'','',cats.slice(0,3));
$('tonight').onclick=()=>openTips(tonight(),'今晚专项 · 前三题型','tonight',cats.slice(0,3));
$('hero-start').onclick=$('tonight').onclick;
$('focusall').onclick=()=>openTips(firstThree(),'前三题型 · 全部练习','focus',cats.slice(0,3));
$('all').onclick=()=>openTips(cats.flatMap(c=>Q.filter(q=>q.cat===c)),'全题型练习','all',cats.slice(0,3));
$('wrong').onclick=()=>start(Q.filter(q=>ledger()[q.id]&&!ledger()[q.id].correct&&!corrected[q.id]),'错题再挑战','wrong');
$('back').onclick=()=>{show('home');refresh()};
$('sound').onclick=()=>{muted=!muted;save();refresh()};
$('teacher').onclick=()=>{teacher=!teacher;refresh();if(!$('run').classList.contains('hidden'))render(true)};
let audioCtx;
function sound(ok){if(muted)return;try{const C=window.AudioContext||window.webkitAudioContext;if(!C)return;audioCtx ||= new C();audioCtx.resume();const a=audioCtx.createOscillator(),v=audioCtx.createGain();a.type='sine';a.frequency.setValueAtTime(ok?620:260,audioCtx.currentTime);a.frequency.setValueAtTime(ok?820:200,audioCtx.currentTime+.095);v.gain.setValueAtTime(.075,audioCtx.currentTime);v.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+.24);a.connect(v);v.connect(audioCtx.destination);a.start();a.stop(audioCtx.currentTime+.25)}catch{}}
function render(keep=false){const q=list[pos];if(!q){finish();return}if(!keep){selected='';result=mode==='wrong'?null:(ledger()[q.id]||null);if(result)selected=result.answer||'';else if(q.kind==='manual')selected=drafts[q.id]||'';busy=false}
 $('routename').textContent=label;$('position').textContent=(pos+1)+' / '+list.length;$('runprogress').style.width=((pos+1)/list.length*100)+'%';
 const group=q.group&&G[q.group];$('workspace').classList.toggle('solo',!group||!(group.passage||group.image||group.bank));$('reading').classList.toggle('hidden',!group||!(group.passage||group.image||group.bank));
 if(group){$('reading').innerHTML='<h2>'+esc(group.title)+'</h2><span class="source">'+esc(group.source)+'</span>'+(group.bank?'<div class="bank">'+group.bank.map(w=>'<span>'+esc(w)+'</span>').join('')+'</div>':'')+(group.passage?'<div class="passage">'+esc(group.passage)+'</div>':'')+(group.image?'<img class="qimg" src="'+group.image+'" alt="原卷配图选项">':'');}
 let instruction=q.instruction|| (q.cat==='语音辨析'?(q.options?.includes('True')?'判断划线部分的发音是否相同。':'选出划线部分发音不同的一项。'):q.cat==='看图首字母'?'结合图片、首字母和上下文，输入完整单词或词组。':q.cat==='看图写单词'?'根据图片和句子，输入完整单词或词组。':q.cat==='图文判断'?'观察图片，判断句子描述是否相符。':q.cat==='英文释义选词'?'理解英文释义后，在词库中选择对应单词。':q.kind==='manual'?'用英文回答，教师确认正确后计分。':q.kind==='input'?'输入完整答案（不需要填写空格符号）。':q.cat.includes('阅读')||q.cat==='完形填空'?'先通读原文，在文中找到依据再答题。':'先读完整句子，再选择答案。');
 if(mode==='tonight'&&q.kind==='manual'&&q.cat==='书面表达')instruction='课堂可先列英文提纲，课后完成正文；未完成的提纲不计分。';
 let html='<span class="source">'+esc(q.cat)+' · '+esc(q.source)+'</span><h2>'+fmt(q.prompt)+'</h2><p class="instruction">'+instruction+'</p>';
 if(q.image)html+='<img class="qimg" src="'+q.image+'" alt="原卷题目图片">';
 if(q.options){html+='<div class="options">'+q.options.map((o,i)=>{const cl=result?(q.answers.includes(o)?' good':selected===o?' bad':''):selected===o?' selected':'';return '<button class="option'+cl+'" data-option="'+i+'" '+(result?'disabled':'')+'><span class="letter">'+String.fromCharCode(65+i)+'</span><span>'+fmt(o==='True'?(q.cat==='语音辨析'?'T · 相同':'T · 正确'):o==='False'?(q.cat==='语音辨析'?'F · 不同':'F · 错误'):o)+'</span></button>'}).join('')+'</div>'}
 else if(q.kind==='manual'){html+='<textarea class="answerbox" id="answer" maxlength="5000" placeholder="在这里写英文答案…" '+(result?'readonly':'')+'>'+esc(selected)+'</textarea><div id="wordcount" class="wordcount"></div><p class="teacherNote">开放题需要教师确认；保存草稿不会加扣分。</p>'}
 else html+='<input class="answerbox" id="answer" autocomplete="off" autocapitalize="off" spellcheck="false" maxlength="300" placeholder="输入英文答案" value="'+esc(selected)+'" '+(result?'readonly':'')+'>';
 if(result){html+='<div class="feedback '+(result.correct?'':'bad')+'"><b>'+(result.correct?'✓ 正确':'还需要订正')+' · '+(mode==='wrong'?'本次订正不计分':(result.delta>=0?'+':'')+result.delta+' 分')+'</b><p>参考答案：'+q.answers.map(fmt).join(' / ')+'</p><p>'+esc(q.tip)+'</p></div>';}
 else if(teacher){html+='<details class="teacherNote"><summary>教师查看答案与解析</summary><p>'+q.answers.map(fmt).join(' / ')+'</p><p>'+esc(q.tip)+'</p></details>'}
 if(!result&&q.kind==='manual'&&teacher){html+='<div class="actions"><button class="primary" id="manualRight">教师确认正确 +2</button><button id="manualWrong">教师确认需订正 −5</button></div>'}
 html+='<div class="actions"><button id="prev" '+(pos===0?'disabled':'')+'>上一题</button>'+(result?'<button class="primary" id="next">'+(pos===list.length-1?'完成本轮':'下一题 →')+'</button>':q.kind==='manual'?'<button id="draft">保存草稿 / 跳过</button>':'<button class="primary" id="submit" '+(!selected?'disabled':'')+'>提交答案</button><button id="skip">稍后做 →</button>')+'</div>';
 $('question').innerHTML=html;
 if(q.options)document.querySelectorAll('[data-option]').forEach(b=>b.onclick=()=>{selected=q.options[Number(b.dataset.option)];document.querySelectorAll('[data-option]').forEach(x=>x.classList.toggle('selected',x===b));$('submit').disabled=false});
 if($('answer')){$('answer').addEventListener('input',e=>{selected=e.target.value;if(q.kind==='manual'){drafts[q.id]=selected;save();wordCount()}else $('submit').disabled=!selected.trim()});if(q.kind==='manual')wordCount();else $('answer').addEventListener('keydown',e=>{if(e.key==='Enter'&&selected.trim()&&!result)submit()})}
 $('prev').onclick=()=>go(-1);
 if($('next'))$('next').onclick=()=>go(1);
 if($('skip'))$('skip').onclick=()=>go(1);
 if($('submit'))$('submit').onclick=()=>submit();
 if($('draft'))$('draft').onclick=()=>{drafts[q.id]=selected;save();go(1)};
 if($('manualRight'))$('manualRight').onclick=()=>submit(true);
 if($('manualWrong'))$('manualWrong').onclick=()=>submit(false);
}
function wordCount(){if($('wordcount'))$('wordcount').textContent='已输入 '+(selected.trim().split(/\s+/).filter(Boolean).length)+' 个词'}
function go(step){pos+=step;if(pos>=list.length){finish();return}pos=Math.max(0,pos);render();if(innerWidth<801)$('workspace').scrollIntoView({block:'start'});}
async function submit(manual){if(busy||result||!selected.trim())return;busy=true;const q=list[pos];const correct=q.kind==='manual'?manual===true:isCorrect(q,selected);try{
 if(mode==='wrong'){result={answer:selected,correct,delta:0};if(correct){corrected[q.id]=true;save()}}
 else {if(!R?.recordFinalEnglishAnswer)throw Error('积分接口未加载，请刷新网页。');const receipt=await R.recordFinalEnglishAnswer(q.id,selected,correct);result=receipt||ledger()[q.id];if(!result)throw Error('积分记录未写入，请重试。');selected=result.answer}
 session[q.id]=result;sound(result.correct);refresh();render(true);
 }catch(e){alert('本题未提交：'+e.message)}finally{busy=false}}
function finish(){refresh();const rec=mode==='wrong'?session:ledger(),attempts=list.filter(q=>rec[q.id]),right=attempts.filter(q=>rec[q.id].correct).length;const wrong=attempts.filter(q=>!rec[q.id].correct);show('result');$('result').innerHTML='<div class="hero"><div><div class="eyebrow">本轮完成</div><h1>'+esc(label)+'</h1><p>已作答 '+attempts.length+' / '+list.length+' · 正确 '+right+' · 需订正 '+wrong.length+'</p></div></div><div class="actions"><button class="primary" id="homeagain">返回题型首页</button><button id="retry">重练本轮错题</button><a href="../spirit-garden/" style="padding:12px">前往灵兽园 ↗</a></div><div class="sectiontop"><h2>本轮题型诊断</h2></div><div class="resultlist">'+cats.filter(c=>list.some(q=>q.cat===c)).map(c=>{let a=list.filter(q=>q.cat===c),n=a.filter(q=>rec[q.id]),r=n.filter(q=>rec[q.id].correct).length;return '<div class="resultline"><div><b>'+esc(c)+'</b><small>已答 '+n.length+'/'+a.length+' · 正确 '+r+'</small></div><b>'+(n.length?Math.round(r/n.length*100)+'%':'未完成')+'</b></div>'}).join('')+'</div>'; $('homeagain').onclick=()=>{show('home');refresh()};$('retry').onclick=()=>start(wrong,'本轮错题','wrong')}
window.addEventListener(R?.event||'hongren-rewards-change',refresh);
refresh();
