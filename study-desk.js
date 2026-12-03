/* Additive v1 extensions. Learning records remain in honghao-study-desk.v1. */
'use strict';
const idPattern = /^[a-zA-Z0-9_-]{1,80}$/;
const safeURL = value => { try { const u=new URL(value); return ['https:','http:'].includes(u.protocol) && !u.username && !u.password; } catch { return false; } };
const intPage = value => Number.isInteger(value) && value>=1 && value<=10000;
function validBook(b) {
  return b && idPattern.test(b.id) && hasSubject(b.subject) && textField(b.title,200) && b.title.trim()
    && textField(b.grade,30) && b.grade.trim() && textField(b.term,30) && textField(b.edition,100)
    && ['pdf','link'].includes(b.kind) && (b.kind==='pdf' ? /^[a-f0-9]{64}$/.test(b.fileKey) : safeURL(b.url))
    && intPage(b.page) && intPage(b.totalPages) && b.page<=b.totalPages && textField(b.updated,30) && Number.isFinite(Date.parse(b.updated))
    && Array.isArray(b.bookmarks) && b.bookmarks.length<=1000 && b.bookmarks.every(p=>intPage(p)&&p<=b.totalPages)
    && Array.isArray(b.toc) && b.toc.length<=2000 && b.toc.every(t=>t && idPattern.test(t.id) && textField(t.title,200) && t.title.trim() && intPage(t.page) && t.page<=b.totalPages && textField(t.keywords,500));
}
const validLibrary = data => Array.isArray(data) && data.length<=500 && data.every(validBook) && new Set(data.map(b=>b.id)).size===data.length;
const validDrafts = data => data && !Array.isArray(data) && typeof data==='object' && Object.entries(data).every(([k,v])=>idPattern.test(k)&&textField(v,2500));
function mergeLibrary(current,incoming) {
  const map=new Map(current.map(b=>[b.id,b]));
  for (const b of incoming) if (!map.has(b.id)||Date.parse(b.updated)>Date.parse(map.get(b.id).updated)) map.set(b.id,b);
  return [...map.values()];
}
let library=[], drafts={};
try {
  const data=JSON.parse(storedData || '{}');
  if (data.library!==undefined && !validLibrary(data.library)) throw new Error('书架元数据校验失败');
  if (data.drafts!==undefined && !validDrafts(data.drafts)) throw new Error('作答草稿校验失败');
  library=data.library || []; drafts=data.drafts || {};
} catch (e) { initialError=initialError || '书架或草稿记录无法读取，请先导出原始记录，再导入有效备份。'; }
const newId = prefix => prefix+crypto.randomUUID().replaceAll('-','');
let manifest=null, bankError='', bankBusy=false;
const bankFilter={subject:preferences.defaultSubject,topic:'',query:''};
const shelfFilter={subject:'all',grade:'all',query:''};
let readerContext=null, readerBook=null, readerEpoch=0, readerZoom=1, activePDF=null, activePDFKey='', pdfTask=null;
let bookEditId='', draftTimer;
const pdfCache=new Map();
const reader=document.createElement('dialog'); reader.id='textbook-reader';reader.setAttribute('aria-label','课本阅读与知识点查找');document.body.append(reader);
const bookEditor=document.createElement('dialog');bookEditor.id='book-editor';bookEditor.setAttribute('aria-label','教材资料');document.body.append(bookEditor);

const basicHome=renderHome;
renderHome=function(){return '<section class="quick-start" aria-label="快速开始"><a href="#books"><strong>查课本</strong><span>跨年级找知识点</span></a><a href="#bank"><strong>做题</strong><span>八科课堂题库</span></a><a href="#review"><strong>重练错题</strong><span>先做再看解析</span></a><a href="#plan"><strong>看复习计划</strong><span>今天与下次任务</span></a></section>'+basicHome();};
const basicBackup=renderBackup;
renderBackup=function(){return basicBackup()+'<section class="panel"><h2>课本与草稿也一起备份</h2><p>JSON 沿用版本 1，另含书架信息、目录、关联、书签、阅读页码和作答草稿。本机 PDF 文件保存在浏览器 IndexedDB，不打包进 JSON；换设备后重新导入同一 PDF 即可恢复阅读位置。</p><p class="muted">私有共享链接仍由原平台控制访问权限；请在老师和学生各自的浏览器中添加双方已有权限的链接。</p>'+action('下载当前原始保存数据','export-raw')+'</section>';};
function textMatch(text,query) { const norm=s=>String(s).toLowerCase().replace(/[\s的·，、]/g,'');return norm(text).includes(norm(query)); }
function textbookButton(q) { const b=library.find(b=>b.id===q.textbook?.bookId); return '<div class="textbook-action">'+action('查课本','lookup-book',q.id)+(b?'<span class="muted">'+esc(b.title)+' · 第'+q.textbook.page+'页</span>':'<span class="muted">可查章节，也可绑定到指定页</span>')+'</div>'; }
function sourceLink(q) {if(!q.sourceUrl || (!safeURL(q.sourceUrl)&&!/^[a-zA-Z0-9_./-]+$/.test(q.sourceUrl)))return '';return '<p class="muted">'+esc(q.source)+(q.originalNumber?' · 原编号 '+esc(q.originalNumber):'')+' · <a class="text-button" target="_blank" rel="noopener noreferrer" href="'+esc(new URL(q.sourceUrl,location.href).href)+'">查看原课堂与讲评</a></p>';}
function validFigure(g) {
  if (!g || !g.points || Array.isArray(g.points) || !Object.keys(g.points).length || Object.keys(g.points).length>60 || !Array.isArray(g.edges) || g.edges.length>100 || (g.aux!==undefined && (!Array.isArray(g.aux)||g.aux.length>100))) return false;
  if (!Object.entries(g.points).every(([k,p])=>/^[A-Za-z][A-Za-z0-9]{0,5}$/.test(k)&&Array.isArray(p)&&p.length===2&&p.every(v=>Number.isFinite(v)&&Math.abs(v)<1e7))) return false;
  return [...g.edges,...(g.aux||[])].every(e=>{const pair=Array.isArray(e)?e:String(e).split('');return pair.length===2&&pair.every(p=>Object.hasOwn(g.points,p));});
}
function renderFigures(q) {
  return (q.figures || []).filter(validFigure).map(g=>{
    const pts=Object.values(g.points),xs=pts.map(p=>p[0]),ys=pts.map(p=>p[1]);
    const loX=Math.min(...xs),loY=Math.min(...ys),maxY=Math.max(...ys);const scale=Math.min(450/(Math.max(...xs)-loX||1),290/(maxY-loY||1));
    const xy=k=>[55+(g.points[k][0]-loX)*scale,50+(maxY-g.points[k][1])*scale];
    const line=(e,aux)=>{const [a,b]=Array.isArray(e)?e:e.split(''),p=xy(a),r=xy(b);return '<line x1="'+p[0]+'" y1="'+p[1]+'" x2="'+r[0]+'" y2="'+r[1]+'" stroke="'+(aux?'#a13d36':'#204438')+'" stroke-width="2.3" '+(aux?'stroke-dasharray="7 5"':'')+'/>';};
    return '<figure class="study-figure"><svg role="img" aria-label="'+esc(g.title||'题目图形')+'" viewBox="0 0 '+((Math.max(...xs)-loX)*scale+115)+' '+((maxY-loY)*scale+110)+'">'+g.edges.map(e=>line(e,false)).join('')+(g.aux||[]).map(e=>line(e,true)).join('')+Object.keys(g.points).map(k=>{const p=xy(k);return '<circle cx="'+p[0]+'" cy="'+p[1]+'" r="3" fill="#204438"/><text x="'+(p[0]+9)+'" y="'+(p[1]-10)+'" fill="#192b22" font-size="18">'+esc(k)+'</text>';}).join('')+'</svg><figcaption>'+esc(g.title||'原题图')+' · 可双指放大</figcaption></figure>';
  }).join('');
}
function packQuestion(q,subject) {
  if (!q || q.subject!==subject || !idPattern.test(q.id) || !textField(q.originalNumber,80) || !q.originalNumber.trim()) throw new Error('题号或学科不符合要求');
  const now=new Date().toISOString();
  const n={...q,sample:false,note:'',photo:'',photoOnly:false,reason:reasons.includes(q.reason)?q.reason:'概念不熟',level:0,due:dayKey(),created:now,updated:now,history:[],masterySince:dayKey(),masteryLog:[],classroom:true};
  if (!validQuestion(n) || !n.answer.trim() || !n.explanation.trim() || !n.variant?.every(s=>s.trim())) throw new Error('题目缺少有效题干、答案、解析或完整变式');
  if (n.figures!==undefined && (!Array.isArray(n.figures)||n.figures.length>10||!n.figures.every(validFigure))) throw new Error('题图格式不正确');
  if (n.sourceUrl && !safeURL(n.sourceUrl) && !/^[a-zA-Z0-9_./-]+$/.test(n.sourceUrl)) throw new Error('来源链接格式不正确');
  delete n.textbook;
  return n;
}
function importStudyPack(data,subject) {
  if (!hasSubject(subject)||!data||data.app!=='honghao-study-bank'||data.version!==1||data.subject!==subject||!Array.isArray(data.questions)||data.questions.length>2000) throw new Error('请选择与当前学科相同的工作台题包');
  const normalized=data.questions.map(q=>packQuestion(q,subject)); // Complete validation before any write.
  const ids=new Set(questions.map(q=>q.id)); const added=[];let skipped=0;
  for (const q of normalized) {if(ids.has(q.id)){skipped++;continue;}ids.add(q.id);added.push(q);}
  if (added.length && !persist([...questions,...added])) throw new Error('没有保存导入结果，请处理页面提示后重试');
  return {added:added.length,skipped};
}
async function loadManifest() {
  try {const res=await fetch('study-data/manifest.json');if(!res.ok)throw new Error();manifest=await res.json();if(page==='bank')render();}
  catch {bankError='题包目录暂时未能加载，请重试或选择本地 JSON 题包。';if(page==='bank')render();}
}
async function onlineImport(subject) {
  if(bankBusy)return; bankBusy=true;render();
  try {const res=await fetch('study-data/'+subject+'.json');if(!res.ok)throw new Error('无法下载题包，请检查网络后重试');const result=importStudyPack(await res.json(),subject);notify('新增 '+result.added+' 题，跳过已收录 '+result.skipped+' 题。');}
  catch(e){notify(e.message,true);}finally{bankBusy=false;render();}
}
function renderBank() {
  const selected=bankFilter.subject;
  const all=questions.filter(q=>q.classroom && matchesSubject(q,selected));
  const topics=[...new Set(all.map(q=>q.topic))];
  const list=all.filter(q=>(!bankFilter.topic||q.topic===bankFilter.topic)&&textMatch([q.question,q.topic,q.source,q.originalNumber,...(q.keywords||[])].join(' '),bankFilter.query));
  return '<section class="panel">'+heading('把课堂题收进自己的复习库','layers')+'<p>课堂题统一从「待巩固」和空白作答记录开始；按固定题号去重。试用题与自录错题保留在原来的学科页面。</p>'
    +'<div class="pack-grid">'+Object.entries(subjectNames).map(([s,name])=>{const m=manifest?.find(m=>m.subject===s);return '<article class="pack-card"><h3>'+esc(name)+'</h3><p>'+ (m?m.count+' 道来源题':'正在读取清单')+' · 本机已收录 '+questions.filter(q=>q.classroom&&q.subject===s).length+'</p>'+(m?.count?action(bankBusy?'正在导入…':'在线导入'+name,'import-pack',s,'button primary'):'<strong class="muted">'+(m?'待补资料':'加载中')+'</strong>')+'<button type="button" class="text-button" data-action="choose-pack" data-value="'+s+'">导入本地题包</button>'+(m?.missing?.length?'<p class="muted">'+esc(m.missing.join('、'))+'</p>':'')+'</article>';}).join('')+'</div><input type="file" id="study-pack-file" accept=".json,application/json" hidden>'+(bankError?'<p role="alert">'+esc(bankError)+action('重试','reload-packs')+'</p>':'')+'</section>'
    +'<section class="panel">'+heading('按学科和知识点找题','search')+'<form id="bank-search" class="shelf-search"><label>学科<select name="subject">'+options(subjectChoices,selected)+'</select></label><label>知识点<select name="topic">'+options([['','全部知识点'],...topics.map(t=>[t,t])],bankFilter.topic)+'</select></label><label>题目搜索<input name="query" value="'+esc(bankFilter.query)+'" placeholder="知识点、题干、来源或原题号"></label><button class="button primary">查找题目</button></form><p class="muted">找到 '+list.length+' 题</p>'+(list.length?'<div class="bank-list">'+list.map(q=>'<article>'+subjectTag(q.subject)+'<span class="status-tag">'+(mastered(q)?'已掌握':'待巩固')+'</span><p class="muted">'+esc(q.topic)+' · 原编号 '+esc(q.originalNumber)+'</p>'+action(esc(q.question.slice(0,180))+(q.question.length>180?'…':''),'detail',q.id,'question-link')+'<div class="action-row">'+action('开始做题','single',q.id,'button primary')+action('查课本','lookup-book',q.id)+'</div></article>').join('')+'</div>':'<p class="empty">此范围暂无收录。先从上方按学科导入；缺少来源的专题保留「待补资料」。</p>')+'</section>';
}

function saveLibrary(next) {const previous=library;library=next;if(!persist(questions)){library=previous;return false;}return true;}
function updateBook(id,fields) {return saveLibrary(library.map(b=>b.id===id?{...b,...fields,updated:new Date().toISOString()}:b));}
function findChapters(query,subject='all') {
  // Deliberately searches every grade, independent of the shelf grade filter.
  return library.filter(b=>matchesSubject(b,subject)).flatMap(b=>b.toc.filter(t=>textMatch([t.title,t.keywords,b.title,b.grade,b.edition].join(' '),query)).map(t=>({book:b,chapter:t})));
}
function chapterResults(query,subject='all') {
  const list=findChapters(query,subject);
  return '<div class="chapter-results">'+(list.length?list.map(({book:b,chapter:t})=>'<article><strong>'+esc(t.title)+'</strong><p>'+esc(b.title)+' · '+esc(b.grade)+' '+esc(b.term)+' · '+esc(b.edition)+' · 第 '+t.page+' 页</p><button type="button" class="button secondary" data-action="read-chapter" data-value="'+b.id+'" data-page-number="'+t.page+'">跳到章节</button></article>').join(''):'<p class="muted">未找到已编目的章节。可先导入教材或添加阅读链接，再在教材中补目录与知识点关键词。</p>')+'</div>';
}
function renderBooks() {
  const grades=[...new Set(['七年级','八年级','九年级',...library.map(b=>b.grade)])];
  const list=library.filter(b=>matchesSubject(b,shelfFilter.subject)&&(shelfFilter.grade==='all'||b.grade===shelfFilter.grade));
  return '<section class="panel">'+heading('电子课本书架','book')+'<p>本机 PDF 只保存在当前设备浏览器；教材链接可在新窗口阅读。老师和学生可分别添加双方有权限的共享链接。</p><div class="action-row">'+action('批量导入 PDF','add-pdfs','','button primary')+action('添加教材阅读链接','add-book')+'</div><input id="pdf-files" type="file" accept=".pdf,application/pdf" multiple hidden>'
    +'<form id="shelf-search" class="shelf-search"><label>学科<select name="subject">'+options(subjectChoices,shelfFilter.subject)+'</select></label><label>书架年级<select name="grade">'+options([['all','全部年级'],...grades.map(g=>[g,g])],shelfFilter.grade)+'</select></label><label>跨年级查知识点<input name="query" value="'+esc(shelfFilter.query)+'" placeholder="如：三角形中位线"></label><button class="button primary">搜索课本</button></form>'+(shelfFilter.query?'<h3>跨年级章节搜索</h3>'+chapterResults(shelfFilter.query,shelfFilter.subject):'')+'</section>'
    +grades.filter(g=>shelfFilter.grade==='all'||shelfFilter.grade===g).map(g=>'<section class="panel"><h2>'+esc(g)+'书架</h2><div class="book-grid">'+(list.filter(b=>b.grade===g).map(bookCard).join('')||'<p class="empty">待添加教材。可导入 PDF，或添加对应版本的阅读链接。</p>')+'</div></section>').join('')
    +'<section class="panel"><h2>官方教材入口</h2><p>人民教育出版社官网提供八科学科教材入口。具体版本、目录和页码请以正在使用的教材为准；未核实的单册不预填页码。</p><a class="button secondary" target="_blank" rel="noopener noreferrer" href="https://www.pep.com.cn/index.html">打开人教社官方教材入口</a><p class="muted">已核实入口：2026年12月3日。当前没有预置未经可读性确认的单册教材。</p></section>';
}
function bookCard(b) {return '<article class="book-card">'+subjectTag(b.subject)+'<h3>'+esc(b.title)+'</h3><p>'+esc(b.term)+' · '+esc(b.edition)+'</p><p class="muted">'+(b.kind==='pdf'?'本机 PDF':'阅读链接')+' · 上次第 '+b.page+' 页 · '+b.toc.length+' 个目录项</p><div class="action-row">'+action('继续阅读','read-book',b.id,'button primary')+action('编辑资料','edit-book',b.id)+'</div></article>';}
function openBookEditor(id='',pending=null) {
  const b=library.find(b=>b.id===id);bookEditId=id;
  const common=b||{title:pending?.name?.replace(/\.pdf$/i,'')||'',subject:'math',grade:'八年级',term:'下册',edition:'待确认版本',url:'',totalPages:1000,toc:[]};
  bookEditor.innerHTML='<div class="dialog-heading"><h2>'+ (b?'编辑教材信息':'添加教材阅读链接')+'</h2><button type="button" class="icon-button" data-action="close" aria-label="关闭">×</button></div><form id="book-form"><label>教材名称<input name="title" maxlength="200" required value="'+esc(common.title)+'"></label><div class="shelf-search"><label>学科<select name="subject">'+options(Object.entries(subjectNames),common.subject)+'</select></label><label>年级<input name="grade" list="shelf-grades" maxlength="30" required value="'+esc(common.grade)+'"><datalist id="shelf-grades"><option>七年级</option><option>八年级</option><option>九年级</option></datalist></label><label>册次<select name="term">'+options(['上册','下册','全一册','其他'].map(v=>[v,v]),common.term)+'</select></label></div><label>教材版本<input name="edition" maxlength="100" required value="'+esc(common.edition)+'" placeholder="如：人教版·2024修订"></label>'
    +(b?.kind==='pdf'?'<p class="muted">本机 PDF · 共 '+b.totalPages+' 页</p>':'<label>阅读或共享链接<input name="url" type="url" required value="'+esc(common.url)+'" placeholder="https://…"></label><label>可跳转的总页数<input name="totalPages" type="number" min="1" max="10000" required value="'+common.totalPages+'"></label><label>链接翻页方式<select name="pageMode">'+options([['fragment','PDF 链接：#page=页码'],['query','网页阅读器：?page=页码'],['none','外部平台自行翻页']],common.pageMode||'fragment')+'</select></label>')
    +'<label>手动目录（每行：章节标题 | 文件页码 | 知识点关键词）<textarea name="toc" rows="7" placeholder="三角形的中位线 | 12 | 中位线,中点,辅助线">'+esc(common.toc.map(t=>[t.title,t.page,t.keywords].join(' | ')).join('\n'))+'</textarea></label><p class="muted">页码使用 PDF 文件页码（含封面），不是书上印刷页码。扫描版可直接手动补目录；关键词参与跨年级搜索。</p><p id="book-error" role="alert" class="error"></p><button class="button primary">保存教材资料</button></form>';
  if(!bookEditor.open)bookEditor.showModal();
}
function parseTOC(text,total,previous=[]) {
  return text.split('\n').map(l=>l.trim()).filter(Boolean).map((l,i)=>{const [title,page,keywords='']=l.split(/[|｜]/).map(p=>p.trim());if(!title||!intPage(Number(page))||Number(page)>total||title.length>200||keywords.length>500)throw new Error('目录第 '+(i+1)+' 行无效：请写「标题 | 文件页码 | 关键词」');return {id:previous.find(t=>t.title===title&&t.page===Number(page))?.id||newId('c-'),title,page:Number(page),keywords};});
}
function saveBookForm(f) {
  try {const v=new FormData(f),b=library.find(b=>b.id===bookEditId);const total=b?.kind==='pdf'?b.totalPages:Number(v.get('totalPages'));
    const next={...(b||{id:newId('book-'),kind:'link',page:1,bookmarks:[]}),title:v.get('title').trim(),subject:v.get('subject'),grade:v.get('grade').trim(),term:v.get('term'),edition:v.get('edition').trim(),totalPages:total,toc:parseTOC(v.get('toc'),total,b?.toc),updated:new Date().toISOString()};
    if(next.kind==='link'){next.url=v.get('url').trim();next.pageMode=v.get('pageMode');}
    if(!validBook(next))throw new Error('请检查教材信息、页数、链接和目录格式。');
    if(saveLibrary(b?library.map(x=>x.id===b.id?next:x):[...library,next])){bookEditor.close();render();if(reader.open&&readerBook===next.id)showReaderBook(next.id,next.page);notify('教材资料已保存。');}
  }catch(e){f.querySelector('#book-error').textContent=e.message;}
}
let dbPromise;
function pdfDB() {return dbPromise ||= new Promise((resolve,reject)=>{const req=indexedDB.open('honghao-textbook-files.v1',1);req.onupgradeneeded=()=>req.result.createObjectStore('pdfs');req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(new Error('浏览器未允许保存 PDF，请检查存储权限'));});}
async function blobStore(action,id,value) {const db=await pdfDB();return new Promise((resolve,reject)=>{const tx=db.transaction('pdfs',action==='get'?'readonly':'readwrite');const req=action==='get'?tx.objectStore('pdfs').get(id):tx.objectStore('pdfs').put(value,id);let result;req.onsuccess=()=>{result=req.result;};tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error);});}
let pdfLibraryPromise;
async function pdfEngine() {return pdfLibraryPromise ||= (async()=>{
  const lib=await import('./study-assets/pdfjs5/build/pdf.min.mjs');
  const response=await fetch('./study-assets/pdfjs5/build/pdf.worker.min.mjs.gz');
  if(!response.ok)throw new Error('阅读组件下载失败，请刷新后重试。');
  const source=await new Response(response.body.pipeThrough(new DecompressionStream('gzip'))).text();
  lib.GlobalWorkerOptions.workerSrc=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
  return lib;
})().catch(e=>{pdfLibraryPromise=null;throw e;});}
let cmapIndexPromise;
const cmapBundles=new Map();
class StudyCMapReader {
  async fetch({name}) {
    const root=new URL('./study-assets/pdfjs5/cmap-bundles/',location.href);
    const index=await (cmapIndexPromise ||= fetch(new URL('index.json',root)).then(r=>{if(!r.ok)throw new Error('中文映射目录加载失败');return r.json();}).catch(e=>{cmapIndexPromise=null;throw e;}));
    if(!Object.hasOwn(index,name))throw new Error('缺少字符映射：'+name);
    const part=index[name];
    if(!cmapBundles.has(part))cmapBundles.set(part,fetch(new URL(part,root)).then(async r=>{if(!r.ok)throw new Error('中文映射加载失败');return new Response(r.body.pipeThrough(new DecompressionStream('gzip'))).json();}).catch(e=>{cmapBundles.delete(part);throw e;}));
    const data=await cmapBundles.get(part);
    return {cMapData:Uint8Array.from(atob(data[name]),c=>c.charCodeAt(0)),compressionType:1};
  }
}
async function documentFrom(bytes) {const lib=await pdfEngine();const asset=p=>new URL('./study-assets/pdfjs5/'+p,location.href).href;return lib.getDocument({data:bytes,CMapReaderFactory:StudyCMapReader,cMapPacked:true,useWorkerFetch:false,standardFontDataUrl:asset('standard_fonts/'),wasmUrl:asset('wasm/'),isEvalSupported:false,enableXfa:false}).promise;}
async function outlineTOC(pdf) {
  const items=[];
  async function visit(nodes) {for(const n of nodes||[]){let d=n.dest;if(typeof d==='string')d=await pdf.getDestination(d);if(Array.isArray(d)){const p=typeof d[0]==='number'?d[0]:await pdf.getPageIndex(d[0]);items.push({id:newId('c-'),title:String(n.title).slice(0,200),page:p+1,keywords:''});}await visit(n.items);}}
  try{await visit(await pdf.getOutline());}catch{} return items;
}
async function importPDFs(files) {
  const report=[];
  for(const file of files){let doc;
    try {
      if(file.size>100*1024*1024)throw new Error('超过单本 100 MB');
      const bytes=new Uint8Array(await file.arrayBuffer());if(new TextDecoder().decode(bytes.slice(0,1024)).indexOf('%PDF-')<0)throw new Error('文件不是有效 PDF');
      const digest=[...new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))].map(v=>v.toString(16).padStart(2,'0')).join('');
      const existing=library.find(b=>b.fileKey===digest);if(existing){await blobStore('put',digest,file);report.push(file.name+'：同一文件已存在，已恢复本机文件；保留目录与进度');continue;}
      doc=await documentFrom(bytes);const toc=await outlineTOC(doc);
      const b={id:'pdf-'+digest.slice(0,40),kind:'pdf',title:file.name.replace(/\.pdf$/i,'').slice(0,200),fileKey:digest,subject:shelfFilter.subject==='all'?'math':shelfFilter.subject,grade:shelfFilter.grade==='all'?'八年级':shelfFilter.grade,term:'下册',edition:'待确认版本',totalPages:doc.numPages,page:1,bookmarks:[],toc,updated:new Date().toISOString()};
      if(!validBook(b))throw new Error('教材页数或目录不受支持');
      await blobStore('put',digest,file);if(!saveLibrary([...library,b]))throw new Error('书架保存失败');report.push(file.name+'：已导入 '+b.totalPages+' 页');
    }catch(e){report.push(file.name+'：导入失败，'+(e.message||'文件无法读取'));}finally{if(doc)await doc.destroy();}
  }
  render();const result=document.querySelector('#pdf-import-report')||document.createElement('section');result.id='pdf-import-report';result.className='panel';result.setAttribute('role','status');result.innerHTML='<h2>PDF 导入结果</h2><p class="text-block">'+esc(report.join('\n'))+'</p><p>请用「编辑资料」确认各本的学科、年级、册次和版本。</p>';view.prepend(result);
}
function readerHeader(title) {return '<div class="dialog-heading"><h2>'+esc(title)+'</h2><button type="button" class="button secondary" data-action="return-question">'+(readerContext?'回原题':'关闭阅读')+'</button></div>';}
function lookupBook(qid) {
  const q=getQuestion(qid);if(!q)return;readerContext={qid,detail:detail.open};if(detail.open)detail.close();
  const bound=library.find(b=>b.id===q.textbook?.bookId);
  if(bound)showReaderBook(bound.id,q.textbook.page);else showBookSearch(q.topic);
}
function showBookSearch(query='') {
  readerEpoch++;pdfTask?.cancel();readerBook=null;
  reader.innerHTML=readerHeader('查课本 · 跨年级知识点')+'<form id="reader-search" class="shelf-search"><label>知识点<input name="query" value="'+esc(query)+'" placeholder="如：三角形中位线"></label><button class="button primary">搜索章节</button></form>'+chapterResults(query)+'<h3>选择一本教材，也可手动跳页绑定</h3><div class="book-grid">'+(library.map(b=>'<article class="book-card"><h3>'+esc(b.title)+'</h3><p>'+esc(b.grade+' '+b.term+' · '+b.edition)+'</p>'+action('打开教材','read-book',b.id)+'</article>').join('')||'<p class="muted">书架尚无教材。先回到原题，然后从首页进入「查课本」导入 PDF 或添加链接。</p>')+'</div>';
  if(!reader.open)reader.showModal();
}
function linkedQuestions(b,p) {
  const chapter=[...b.toc].sort((a,c)=>a.page-c.page).filter(t=>t.page<=p).at(-1);const end=b.toc.filter(t=>t.page>(chapter?.page||p)).sort((a,c)=>a.page-c.page)[0]?.page||b.totalPages+1;
  const list=questions.filter(q=>q.textbook?.bookId===b.id&&(chapter?q.textbook.page>=chapter.page&&q.textbook.page<end:q.textbook.page===p));
  return '<section class="reader-related"><h3>'+esc(chapter?.title||'当前页')+'关联学习</h3>'+(list.map(q=>'<article><p>'+subjectTag(q.subject)+' '+esc(q.topic)+' · '+(q.classroom?'讲评题':'自录题')+' · 错题记录 '+wrongCount(q)+' 次'+(q.note?' · 有笔记':'')+'</p>'+action(esc(q.question.slice(0,100)),'from-book-question',q.id,'question-link')+(q.note?'<p class="note-box text-block">'+esc(q.note)+'</p>':'')+'</article>').join('')||'<p class="muted">本章还没有关联题目。做题或看笔记时使用「查课本」，再绑定当前页。</p>')+'</section>';
}
function readingURL(b) {const u=new URL(b.url);if(b.pageMode==='query')u.searchParams.set('page',b.page);else if(b.pageMode!=='none')u.hash='page='+b.page;return u.href;}
async function showReaderBook(id,p) {
  let b=library.find(b=>b.id===id);if(!b)return;
  const pageNo=Math.min(b.totalPages,Math.max(1,Number(p)||b.page));const old=b.page;
  if(old!==pageNo&&!updateBook(id,{page:pageNo}))return;
  b=library.find(b=>b.id===id);readerBook=id;const epoch=++readerEpoch;pdfTask?.cancel();
  reader.innerHTML=readerHeader(b.title)+'<p class="muted">'+esc(b.grade+' '+b.term+' · '+b.edition)+' · '+(b.kind==='pdf'?'当前设备 PDF':'阅读链接')+'</p><div class="reader-controls"><button class="button secondary" data-action="turn-book" data-value="-1" '+(b.page===1?'disabled':'')+'>上一页</button><form id="reader-page"><label>文件页码 <input aria-label="文件页码" name="page" type="number" min="1" max="'+b.totalPages+'" value="'+b.page+'"></label><span> / '+b.totalPages+'</span><button class="button secondary">跳页</button></form><button class="button secondary" data-action="turn-book" data-value="1" '+(b.page===b.totalPages?'disabled':'')+'>下一页</button>'+action(b.bookmarks.includes(b.page)?'取消此页书签':'加书签','bookmark',id)+action('放大','zoom-book','1')+action('缩小','zoom-book','-1')+'</div>'
    +'<div class="action-row">'+action('搜索其他课本','reader-search-all')+action('补充目录 / 编辑资料','edit-book',id)+(readerContext?action('把此页绑定到原题','bind-book',id,'button primary'):'')+'</div><div class="reader-layout"><aside class="reader-toc"><h3>目录与书签</h3><label>章节<select id="reader-toc"><option value="">选择章节</option>'+b.toc.map(t=>'<option value="'+t.page+'">'+esc(t.title)+' · 第'+t.page+'页</option>').join('')+'</select></label>'+(!b.toc.length?'<p class="muted">暂无目录，可手动补充。</p>':'')+'<div class="bookmark-list">'+b.bookmarks.map(p=>'<button class="button secondary" data-action="bookmark-go" data-value="'+p+'">书签 · 第'+p+'页</button>').join('')+'</div></aside><section id="book-page" class="book-page" aria-live="polite">'+(b.kind==='pdf'?'<p>正在读取第 '+b.page+' 页…</p>':'<p>点击下方在原平台阅读；关闭外部窗口后，原题仍保留在这里。</p><a class="button primary" target="_blank" rel="noopener noreferrer" href="'+esc(readingURL(b))+'">打开教材第 '+b.page+' 页</a><p class="muted">若原平台不支持链接跳页，请在原平台手动翻页，再在上方记录页码。私有资料使用你在原平台的现有权限。</p>')+'</section></div>'+linkedQuestions(b,b.page);
  if(!reader.open)reader.showModal();
  if(b.kind!=='pdf')return;
  try {
    if(activePDFKey!==b.fileKey){const file=await blobStore('get',b.fileKey);if(!file)throw new Error('当前浏览器没有这本 PDF。请回书架重新导入同一文件，目录和阅读位置会保留。');const pdf=await documentFrom(new Uint8Array(await file.arrayBuffer()));if(epoch!==readerEpoch){await pdf.destroy();return;}if(activePDF)await activePDF.destroy();activePDF=pdf;activePDFKey=b.fileKey;}
    const pdf=activePDF;const pg=await pdf.getPage(b.page);if(epoch!==readerEpoch)return;
    const target=reader.querySelector('#book-page'),canvas=document.createElement('canvas');canvas.setAttribute('aria-label',b.title+' 第 '+b.page+' 页');canvas.setAttribute('role','img');target.replaceChildren(canvas);
    const natural=pg.getViewport({scale:1}),width=Math.max(240,target.clientWidth-24),scale=width/natural.width*readerZoom;const vp=pg.getViewport({scale}),ratio=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.floor(vp.width*ratio);canvas.height=Math.floor(vp.height*ratio);canvas.style.width=vp.width+'px';canvas.style.height=vp.height+'px';
    pdfTask=pg.render({canvasContext:canvas.getContext('2d'),viewport:vp,transform:ratio!==1?[ratio,0,0,ratio,0,0]:null});await pdfTask.promise;
    if(epoch===readerEpoch){const status=document.createElement('p');status.className='muted';status.textContent='第 '+b.page+' 页已显示，阅读位置已保存。';target.append(status);}
  } catch(e) {if(epoch===readerEpoch&&e.name!=='RenderingCancelledException')reader.querySelector('#book-page').innerHTML='<p role="alert">'+esc(e.message||'PDF 无法打开，请重新导入文件。')+'</p>';}
}
function returnToQuestion() {readerEpoch++;pdfTask?.cancel();reader.close();const context=readerContext;readerContext=null;render();if(context?.detail)openDetail(context.qid);}
reader.addEventListener('cancel',event=>{event.preventDefault();returnToQuestion();});
const handlersBase={...handlers};
Object.assign(handlers,{
  'export-raw':()=>exportFile(localStorage.getItem(key)||'{}','application/json','honghao-raw-'+dayKey()+'.json'),
  'import-pack':(_,s)=>onlineImport(s), 'reload-packs':()=>loadManifest(),
  'choose-pack':(_,s)=>{const input=document.querySelector('#study-pack-file');input.dataset.subject=s;input.click();},
  'lookup-book':(_,id)=>lookupBook(id),
  'add-pdfs':()=>document.querySelector('#pdf-files').click(),
  'add-book':()=>openBookEditor(), 'edit-book':(_,id)=>openBookEditor(id),
  'read-book':(_,id)=>{if(!reader.open)readerContext=null;readerZoom=1;showReaderBook(id);},
  'read-chapter':(button,id)=>{if(!reader.open)readerContext=null;readerZoom=1;showReaderBook(id,Number(button.dataset.pageNumber));},
  'return-question':returnToQuestion,
  'reader-search-all':()=>showBookSearch(),
  'turn-book':(_,delta)=>{const b=library.find(b=>b.id===readerBook);if(b)showReaderBook(b.id,b.page+Number(delta));},
  'bookmark-go':(_,p)=>showReaderBook(readerBook,Number(p)),
  bookmark:(_,id)=>{const b=library.find(b=>b.id===id),marks=b.bookmarks.includes(b.page)?b.bookmarks.filter(p=>p!==b.page):[...b.bookmarks,b.page].sort((a,c)=>a-c);if(updateBook(id,{bookmarks:marks}))showReaderBook(id,b.page);},
  'zoom-book':(_,dir)=>{readerZoom=Math.min(3,Math.max(.6,readerZoom+Number(dir)*.25));showReaderBook(readerBook);},
  'bind-book':(_,id)=>{const b=library.find(b=>b.id===id),q=getQuestion(readerContext?.qid);if(!b||!q)return;const chapter=[...b.toc].sort((a,c)=>a.page-c.page).filter(t=>t.page<=b.page).at(-1);if(updateQuestion(q.id,{textbook:{bookId:b.id,page:b.page,chapterId:chapter?.id||''}})){notify('已绑定到 '+b.title+' 第 '+b.page+' 页。');reader.querySelector('[data-action="bind-book"]').textContent='当前页已绑定';reader.querySelector('.reader-related').outerHTML=linkedQuestions(b,b.page);}},
  'from-book-question':(_,id)=>{readerEpoch++;pdfTask?.cancel();reader.close();readerContext=null;openDetail(id);}
});
document.addEventListener('submit',event=>{
  const f=event.target;
  if(f.id==='bank-search'){event.preventDefault();const v=new FormData(f);Object.assign(bankFilter,{subject:v.get('subject'),topic:v.get('topic'),query:v.get('query').trim()});render();}
  if(f.id==='shelf-search'){event.preventDefault();const v=new FormData(f);Object.assign(shelfFilter,{subject:v.get('subject'),grade:v.get('grade'),query:v.get('query').trim()});render();}
  if(f.id==='reader-search'){event.preventDefault();showBookSearch(f.elements.query.value.trim());}
  if(f.id==='reader-page'){event.preventDefault();const b=library.find(b=>b.id===readerBook),p=Number(f.elements.page.value);if(b&&intPage(p)&&p<=b.totalPages)showReaderBook(b.id,p);}
  if(f.id==='book-form'){event.preventDefault();saveBookForm(f);}
});
document.addEventListener('change',event=>{
  const t=event.target;
  if(t.id==='study-pack-file'&&t.files[0]){const file=t.files[0],subject=t.dataset.subject;t.value='';if(file.size>9*1024*1024){notify('请选择 9 MB 以内的题包。',true);return;}file.text().then(text=>{const r=importStudyPack(JSON.parse(text),subject);render();notify('新增 '+r.added+' 题，跳过已收录 '+r.skipped+' 题。');}).catch(e=>notify('导入失败：'+e.message,true));}
  if(t.id==='pdf-files'&&t.files.length){const files=[...t.files];t.value='';notify('正在保存教材，请稍候…');importPDFs(files).catch(e=>notify(e.message,true));}
  if(t.id==='reader-toc'&&t.value)showReaderBook(readerBook,Number(t.value));
  if(t.closest('#bank-search')&&t.name==='subject'){bankFilter.subject=t.value;bankFilter.topic='';render();}
});
document.addEventListener('input',event=>{
  if(event.target.id==='practice-answer'&&session&&!session.revealed){const qid=session.items[session.index],draftKey=(session.variant?'v-':'')+qid;drafts[draftKey]=event.target.value;clearTimeout(draftTimer);draftTimer=setTimeout(()=>persist(questions),250);}
});
window.addEventListener('pagehide',()=>{if(session)persist(questions);});
// Preserve current drafts synchronously before reading or exporting.
for(const name of ['lookup-book','export-json']){const previous=handlers[name];handlers[name]=(...args)=>{if(session){clearTimeout(draftTimer);if(!persist(questions))return;}return previous(...args);};}
route();
loadManifest();
