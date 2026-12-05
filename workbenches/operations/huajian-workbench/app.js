'use strict';
const KEY='huajian-workspace-v1';
const shapes={home:'<path d="m3 10 9-7 9 7v10H15v-7H9v7H3z"/>',folder:'<path d="M3 7V3h7l3 3h8v15H3zM3 10h18"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 11h18m-13 4h2m4 0h2"/>',chart:'<path d="M4 3v18h17M8 16v-5m5 5V7m5 9V4"/>',plus:'<path d="M12 5v14M5 12h14"/>',search:'<circle cx="10" cy="10" r="6"/><path d="m15 15 5 5"/>',download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>',upload:'<path d="M12 16V4m-5 5 5-5 5 5M4 17v4h16v-4"/>',edit:'<path d="m15 4 5 5M4 20l5-1L21 7a2 2 0 0 0-5-5L4 14z"/>',close:'<path d="m6 6 12 12M6 18 18 6"/>',check:'<path d="m5 12 4 4 10-10"/>',eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12"/><circle cx="12" cy="12" r="3"/>',bag:'<path d="M4 7h16l1 14H3zM8 8V6a4 4 0 0 1 8 0v2"/>',heart:'<path d="M20 4c-4-3-8 2-8 2S8 1 4 4s-1 8 8 16c9-8 12-13 8-16z"/>',left:'<path d="m14 5-7 7 7 7"/>',right:'<path d="m9 5 7 7-7 7"/>',copy:'<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V3H3v13h5"/>',file:'<path d="M5 3h9l5 5v13H5zM14 3v6h5M8 13h8m-8 4h6"/>'};
const I=n=>`<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${shapes[n]||shapes.file}</svg>`;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const today=()=>new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Shanghai',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
const offset=(n,base=today())=>{const d=new Date(base+'T12:00:00');d.setDate(d.getDate()+n);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};
const id=()=>crypto.randomUUID(),money=n=>'¥'+Number(n||0).toLocaleString('zh-CN',{maximumFractionDigits:2}),num=n=>Number(n||0).toLocaleString('zh-CN');
const titles={home:'工作总览',library:'资料库',schedule:'发布排期',metrics:'数据记录'};
let state,view=Object.hasOwn(titles,location.hash.slice(1))?location.hash.slice(1):'library',search='',category='',productStatus='',platformFilter='',planStatus='',metricFrom='',metricTo='',month=today().slice(0,7),mode=innerWidth<560?'list':'month',editing=null,pending=[],removed=new Set();
function seed(base=today()){const products=[['六上数学 · 圆的应用题','数学资料','已完成',1,'北师大,六上,图解专题'],['英语单词泡泡消','互动游戏','已完成',9.9,'导入词表,听音配对'],['五上英语 · 作文训练','英语资料','已完成',1,'人教版,写作练习'],['宪法日 · 请叫我的名字','教学课件','制作中',5.9,'班会,可编辑'],['单词密库 · 开箱挑战','互动游戏','已完成',9.9,'字母滚轮,宝石奖励'],['六上英语 · 词义匹配','英语资料','制作中',1,'期末复习,题型专项']].map((p,i)=>({id:'p'+i,title:p[0],category:p[1],status:p[2],price:p[3],tags:p[4],notes:'示例资料，用于体验操作。请替换为你的实际内容。',link:'',delivery:'',copy:'',files:[],created:base}));const plans=[['p0',-6,'10:00','小红书','已发布','用图解讲清圆的应用题'],['p1',-4,'12:30','小红书','已发布','把背单词变成一场泡泡挑战'],['p2',-2,'19:00','闲鱼','已发布','五上英语作文训练资料'],['p4',0,'18:30','小红书','待发布','单词密库：转动字母，打开宝藏'],['p0',1,'12:00','闲鱼','待发布','六上数学圆的应用题专题'],['p3',2,'20:00','小红书','待制作','宪法日班会：请叫我的名字'],['p5',3,'12:30','闲鱼','待制作','六上英语期末词义匹配练习']].map((p,i)=>({id:'s'+i,productId:p[0],date:offset(p[1],base),time:p[2],platform:p[3],status:p[4],title:p[5],copy:'这是示例文案，可以编辑成你的标题、正文与标签。'}));const metrics=Array.from({length:7},(_,i)=>({id:'m'+i,planId:'s'+Math.min(2,Math.floor(i/2)),date:offset(i-6,base),views:[120,184,153,276,241,358,416][i],likes:[8,13,11,21,17,26,31][i],saves:[6,9,8,16,14,19,24][i],inquiries:[1,2,0,3,2,4,5][i],orders:[0,1,0,1,1,2,1][i],revenue:[0,1,0,9.9,1,10.9,9.9][i]}));return{version:1,demo:true,products,plans,metrics}}
function valid(s){if(!s||s.version!==1||!['products','plans','metrics'].every(k=>Array.isArray(s[k])&&s[k].length<=10000))return false;const all=[...s.products,...s.plans,...s.metrics];if(all.some(r=>!r||typeof r.id!=='string'||!/^[A-Za-z0-9_-]{1,100}$/.test(r.id))||new Set(all.map(r=>r.id)).size!==all.length)return false;if(s.products.some(p=>['title','category','status','tags','notes','link','delivery','copy'].some(k=>typeof p[k]!=='string')||!Number.isFinite(p.price)||p.price<0||!Array.isArray(p.files)||p.files.some(f=>!f||typeof f.id!=='string'||!/^[A-Za-z0-9_-]{1,100}$/.test(f.id)||typeof f.name!=='string')))return false;if(s.plans.some(p=>!s.products.some(r=>r.id===p.productId)||typeof p.title!=='string'||typeof p.copy!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(p.date)||!/^\d{2}:\d{2}$/.test(p.time)||!['小红书','闲鱼'].includes(p.platform)||!['待制作','待发布','已发布'].includes(p.status)))return false;return !s.metrics.some(r=>!s.plans.some(p=>p.id===r.planId)||!/^\d{4}-\d{2}-\d{2}$/.test(r.date)||['views','likes','saves','inquiries','orders','revenue'].some(k=>!Number.isFinite(r[k])||r[k]<0))}
try{const raw=localStorage.getItem(KEY);state=raw?JSON.parse(raw):seed();if(!valid(state))throw Error()}catch{state=seed()}
function toast(t){const el=document.querySelector('#toast');el.textContent=t;el.classList.add('show');clearTimeout(window.toastTimer);window.toastTimer=setTimeout(()=>el.classList.remove('show'),3300)}
function commit(next){try{next.updated=new Date().toISOString();localStorage.setItem(KEY,JSON.stringify(next));state=next;return true}catch{toast('保存失败，浏览器空间不足；请先导出备份。');return false}}
const productBy=pid=>state.products.find(p=>p.id===pid),planBy=sid=>state.plans.find(p=>p.id===sid),total=(key,rows=state.metrics)=>rows.reduce((a,r)=>a+r[key],0);
const badge=s=>`<span class="badge ${['已完成','已发布'].includes(s)?'green':['待制作','制作中'].includes(s)?'orange':''}">${esc(s)}</span>`;
const platform=s=>`<span class="platform ${s==='闲鱼'?'fish':''}">${esc(s)}</span>`;
const empty=(t,sub,a='',label='')=>`<div class="empty">${I('folder')}<h3>${t}</h3><p>${sub}</p>${a?`<button class="btn primary" data-action="${a}">${I('plus')}${label}</button>`:''}</div>`;
function heading(t,sub,a,label){return `<div class="page-heading"><div><h1>${t}</h1><p class="subtitle">${sub}</p></div>${a?`<button class="btn primary" data-action="${a}">${I('plus')}${label}</button>`:''}</div>${state.demo?'<div class="demo-banner"><span>当前为示例内容与示例数据，可自由试用。</span><button class="btn" data-action="start">清空示例，开始使用</button></div>':''}`}
function render(){document.querySelector('#app').innerHTML=`<aside class="sidebar"><div class="brand"><div class="brandmark">✿</div><div><strong>花笺</strong><small>内容运营工作台</small></div></div><p class="navlabel">我的工作空间</p><nav class="nav" aria-label="主导航">${Object.entries(titles).map(([v,t])=>`<button data-nav="${v}" class="${view===v?'active':''}" ${view===v?'aria-current="page"':''}>${I({home:'home',library:'folder',schedule:'calendar',metrics:'chart'}[v])}<span>${t}</span></button>`).join('')}</nav><div class="profile"><div class="avatar">方</div><div>我的创作空间<small>资料与游戏工作室</small></div></div></aside><main class="main"><header class="topbar"><div class="breadcrumb">创作空间 / <b>${titles[view]}</b></div><div class="top-right"><span class="date">${today().replaceAll('-','.')} ${['星期日','星期一','星期二','星期三','星期四','星期五','星期六'][new Date(today()+'T12:00:00').getDay()]}</span><button class="btn" data-action="backup">${I('download')}备份与导入</button></div></header><div class="content">${{home,library,schedule,metrics}[view]()}<div class="storage-note"><span>进度和新上传的附件保存在当前浏览器</span><span>可在「备份与导入」中迁移到另一台设备</span></div></div></main>`}
function kpi(label,value,sub,icon){return `<div class="kpi"><div class="kpi-label">${I(icon)}${label}</div><div class="number">${value}</div><small>${sub}</small></div>`}
function chart(rows){const vals=Array.from({length:7},(_,i)=>total('views',rows.filter(r=>r.date===offset(i-6)))),max=Math.max(10,...vals),pts=vals.map((v,i)=>[48+i*65,155-v/max*120]),path=pts.map((p,i)=>`${i?'L':'M'}${p[0]},${p[1]}`).join(' ');return `<div class="chart-wrap"><svg class="chart" viewBox="0 0 465 195" role="img" aria-label="近七天每日浏览量：${vals.join('、')}"><defs><linearGradient id="pinkFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e66ba0" stop-opacity=".23"/><stop offset="1" stop-color="#e66ba0" stop-opacity=".01"/></linearGradient></defs>${[0,.5,1].map(v=>`<line x1="48" x2="445" y1="${155-v*120}" y2="${155-v*120}" stroke="#f1e4ec" stroke-dasharray="3 4"/><text x="37" y="${159-v*120}" text-anchor="end">${Math.round(max*v)}</text>`).join('')}<path d="${path} L438,155 L48,155Z" fill="url(#pinkFill)"/><path d="${path}" fill="none" stroke="#dc4a88" stroke-width="2.5" stroke-linejoin="round"/>${pts.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="white" stroke="#dc4a88" stroke-width="2"><title>${offset(i-6)}：${vals[i]} 次浏览</title></circle><text x="${p[0]}" y="180" text-anchor="middle">${offset(i-6).slice(5).replace('-','/')}</text>`).join('')}</svg></div>`}
function home(){const upcoming=state.plans.filter(p=>p.status!=='已发布').sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)).slice(0,4),week=state.metrics.filter(r=>r.date>=offset(-6)&&r.date<=today());return `${heading('工作总览','查看发布排期、资料状态和已录入的经营数据。','product','新建资料')}<div class="kpis">${kpi('资料总数',num(state.products.length),`${state.products.filter(p=>p.status==='已完成').length} 份已完成`,'folder')}${kpi('待发布内容',num(state.plans.filter(p=>p.status!=='已发布').length),`${state.plans.filter(p=>p.date===today()&&p.status!=='已发布').length} 条安排在今天`,'calendar')}${kpi('近 7 天浏览',num(total('views',week)),'按每日新增数据汇总','eye')}${kpi('近 7 天收入',money(total('revenue',week)),`${total('orders',week)} 笔成交订单`,'bag')}</div><div class="dashboard-grid"><section class="panel"><div class="panel-head"><h2>${I('chart')}近 7 天内容表现</h2><span class="legend">浏览量</span></div>${chart(week)}<p class="chart-caption">${state.demo?'示例趋势':'每日新增浏览量'} · ${offset(-6).slice(5).replace('-','/')} — ${today().slice(5).replace('-','/')}</p></section><section class="panel"><div class="panel-head"><h2>${I('calendar')}接下来的发布</h2><button class="text-btn" data-nav="schedule">查看全部</button></div><div class="task-list">${upcoming.map(p=>`<div class="task"><button class="task-date" data-action="edit-plan" data-id="${p.id}" aria-label="编辑排期 ${esc(p.title)}"><small>${p.date.slice(5,7)}月</small>${p.date.slice(8)}</button><div class="task-text"><b>${esc(p.title)}</b><small>${p.platform} · ${p.time}${p.date<today()?' · 已逾期':''}</small></div>${badge(p.status)}</div>`).join('')||empty('没有待发布内容','把下一份好内容安排起来。','plan','新增排期')}</div></section><section class="panel"><div class="panel-head"><h2>${I('heart')}资料表现</h2><button class="text-btn" data-nav="metrics">查看数据</button></div>${ranking()}</section><section class="panel"><div class="panel-head"><h2>${I('folder')}创作进度</h2><button class="text-btn" data-nav="library">整理资料</button></div><div class="task-list">${state.products.slice(0,4).map(p=>`<div class="task"><div class="task-date">${I('file')}</div><div class="task-text"><b>${esc(p.title)}</b><small>${esc(p.category)} · ${money(p.price)}</small></div>${badge(p.status)}</div>`).join('')||empty('资料库还是空的','先放入一份你想发布的资料。','product','新建资料')}</div></section></div>`}
function ranking(){const ranked=state.products.map(p=>({...p,rows:state.metrics.filter(r=>planBy(r.planId)?.productId===p.id)})).filter(p=>p.rows.length).sort((a,b)=>total('views',b.rows)-total('views',a.rows)).slice(0,4);return ranked.length?`<div class="table-wrap"><table><thead><tr><th>资料名称</th><th>浏览</th><th>收藏</th><th>成交</th></tr></thead><tbody>${ranked.map((p,i)=>`<tr><td><span class="table-title"><span class="rank">${i+1}</span>${esc(p.title)}</span></td><td>${num(total('views',p.rows))}</td><td>${num(total('saves',p.rows))}</td><td>${num(total('orders',p.rows))}</td></tr>`).join('')}</tbody></table></div>`:empty('还没有表现数据','发布后记录每日新增数据，就能查看资料表现。')}
function filteredPlans(){return state.plans.filter(p=>(!platformFilter||p.platform===platformFilter)&&(!planStatus||p.status===planStatus))}
function schedule(){return `${heading('发布排期','想好什么时候发，让每一份内容都有安排。','plan','新增排期')}<div class="toolbar"><div class="segmented"><button data-action="list" class="${mode==='list'?'active':''}">列表</button><button data-action="month" class="${mode==='month'?'active':''}">月历</button></div><select id="platform" aria-label="筛选发布平台"><option value="">全部平台</option>${options(['小红书','闲鱼'],platformFilter)}</select><select id="plan-status" aria-label="筛选发布状态"><option value="">全部状态</option>${options(['待制作','待发布','已发布'],planStatus)}</select></div><section class="panel"><div class="schedule-header"><div class="actions"><button class="icon-btn" data-action="prev" aria-label="上个月">${I('left')}</button><span class="month-title">${month.slice(0,4)} 年 ${Number(month.slice(5))} 月</span><button class="icon-btn" data-action="next" aria-label="下个月">${I('right')}</button></div><button class="btn" data-action="today">本月</button></div>${mode==='month'?calendar():planList()}</section>`}
function calendar(){const first=month+'-01',start=(new Date(first+'T12:00:00').getDay()+6)%7,last=new Date(Number(month.slice(0,4)),Number(month.slice(5)),0).getDate(),count=Math.ceil((start+last)/7)*7;return `<div class="calendar"><div class="calendar-grid">${['一','二','三','四','五','六','日'].map(d=>`<div class="day-header">周${d}</div>`).join('')}${Array.from({length:count},(_,i)=>{const date=offset(i-start,first);return `<div class="day-cell ${date.startsWith(month)?'':'other'} ${date===today()?'today':''}"><button class="day-num" data-action="plan-date" data-date="${date}" aria-label="${date} 新增排期">${Number(date.slice(8))}</button>${filteredPlans().filter(p=>p.date===date).sort((a,b)=>a.time.localeCompare(b.time)).map(p=>`<button class="cal-event ${p.platform==='闲鱼'?'fish':''}" data-action="edit-plan" data-id="${p.id}" title="${esc(p.title)}"><span>${esc(p.title)}</span><small>${p.time} · ${p.platform} · ${p.status}</small></button>`).join('')}</div>`}).join('')}</div></div>`}
function planList(){return `<div class="schedule-list">${filteredPlans().filter(p=>p.date.startsWith(month)).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time)).map(p=>`<article class="list-event"><button class="task-date" data-action="edit-plan" data-id="${p.id}" aria-label="编辑 ${esc(p.title)}"><small>${p.date.slice(5,7)}月</small>${p.date.slice(8)}</button><div class="event-info"><h3>${esc(p.title)}</h3><p>${platform(p.platform)} ${p.time} · ${esc(productBy(p.productId)?.title)}${p.date<today()&&p.status!=='已发布'?' · 已逾期':''}</p></div>${badge(p.status)}<div class="actions"><button class="btn" data-action="edit-plan" data-id="${p.id}">编辑</button>${p.status==='已发布'?`<button class="btn soft" data-action="metric-plan" data-id="${p.id}">记录数据</button>`:`<button class="btn soft" data-action="publish" data-id="${p.id}">${I('check')}标记已发布</button>`}</div></article>`).join('')||empty('这个月还没有匹配的排期','新增排期，或切换月份与筛选条件。','plan','新增排期')}</div>`}
function metricRows(){return state.metrics.filter(r=>(!metricFrom||r.date>=metricFrom)&&(!metricTo||r.date<=metricTo)&&(!platformFilter||planBy(r.planId)?.platform===platformFilter)).sort((a,b)=>b.date.localeCompare(a.date))}
function metrics(){const rows=metricRows();return `${heading('数据记录','记下每天的新增表现，找到值得继续做的内容。','metric','记录数据')}<div class="toolbar metrics-toolbar"><select id="platform" aria-label="数据平台筛选"><option value="">全部平台</option>${options(['小红书','闲鱼'],platformFilter)}</select><input id="metric-from" type="date" value="${metricFrom}" aria-label="开始日期"><span>至</span><input id="metric-to" type="date" value="${metricTo}" aria-label="结束日期"><button class="btn" data-action="reset-filters">重置</button></div><div class="metrics-summary">${[['views','浏览量'],['saves','收藏数'],['inquiries','咨询数'],['orders','成交数'],['revenue','成交收入']].map(([k,t])=>`<div class="metric-box"><span>${t}</span><b>${k==='revenue'?money(total(k,rows)):num(total(k,rows))}</b></div>`).join('')}</div><p class="hint">填写「当日新增」数据，避免把累计值重复相加。同一内容、同一日期只保留一条记录，可随时修改。数据由你手动录入。</p><section class="panel"><div class="panel-head"><h2>${I('chart')}每日记录 <span class="pill">${rows.length} 条</span></h2><button class="text-btn" data-action="csv">导出 CSV</button></div>${rows.length?`<div class="table-wrap"><table><thead><tr><th>记录日期</th><th>发布内容</th><th>平台</th><th>浏览</th><th>点赞</th><th>收藏</th><th>咨询</th><th>成交</th><th>收入</th><th>操作</th></tr></thead><tbody>${rows.map(r=>`<tr><td>${r.date}</td><td><span class="table-title">${esc(planBy(r.planId)?.title)}</span></td><td>${platform(planBy(r.planId)?.platform)}</td>${['views','likes','saves','inquiries','orders'].map(k=>`<td>${num(r[k])}</td>`).join('')}<td>${money(r.revenue)}</td><td><button class="icon-btn" data-action="edit-metric" data-id="${r.id}" aria-label="编辑 ${r.date} ${esc(planBy(r.planId)?.title)} 的数据">${I('edit')}</button></td></tr>`).join('')}</tbody></table></div>`:empty('还没有记录数据','先把排期标记为已发布，再录入它的每日表现。','metric','记录数据')}</section>`}
function options(items,current){return items.map(x=>`<option value="${esc(x)}" ${x===current?'selected':''}>${esc(x)}</option>`).join('')}
function field(label,name,value='',type='text',extra='',full=false){return `<label class="field ${full?'full':''}">${label}<input name="${name}" type="${type}" value="${esc(value)}" ${extra}></label>`}
function textarea(label,name,value,extra=''){return `<label class="field full">${label}<textarea name="${name}" ${extra}>${esc(value)}</textarea></label>`}
function showDialog(title,body,footer,form=''){const el=document.querySelector('#editor');el.innerHTML=`${form?`<form id="${form}">`:''}<div class="dialog-head"><h2>${title}</h2><button type="button" class="icon-btn" data-action="close" aria-label="关闭">${I('close')}</button></div><div class="form-body">${body}</div><div class="dialog-footer">${footer}</div>${form?'</form>':''}`;el.showModal()}
const saveFooter=remove=>`${remove?'<button type="button" class="btn danger delete" data-action="delete">删除</button>':''}<button type="button" class="btn" data-action="close">取消</button><button type="submit" class="btn primary">保存</button>`;
function closeEditor(){document.querySelector('#editor').close();editing=null}
function safeLink(v){if(!v)return true;try{return ['http:','https:'].includes(new URL(v).protocol)}catch{return false}}
function fileList(files){return files.filter(f=>!removed.has(f.id)).map(f=>`<div class="file-item">${I('file')}<span>${esc(f.name)}</span><button type="button" class="text-btn" data-action="download-file" data-id="${f.id}">下载</button><button type="button" class="icon-btn" data-action="remove-file" data-id="${f.id}" aria-label="移除 ${esc(f.name)}">${I('close')}</button></div>`).join('')+pending.map((f,i)=>`<div class="file-item">${I('file')}<span>${esc(f.name)} · 待保存</span><button type="button" class="icon-btn" data-action="remove-pending" data-index="${i}" aria-label="移除 ${esc(f.name)}">${I('close')}</button></div>`).join('')}
function fileRender(){document.querySelector('#file-list').innerHTML=fileList(productBy(editing.id)?.files||[])}
let dbPromise;function db(){return dbPromise??=new Promise((resolve,reject)=>{const r=indexedDB.open('huajian-attachments',1);r.onupgradeneeded=()=>r.result.createObjectStore('files');r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error)})}
async function fileDB(method,key,value){const d=await db();return new Promise((resolve,reject)=>{const tx=d.transaction('files',method==='get'?'readonly':'readwrite'),s=tx.objectStore('files'),q=method==='put'?s.put(value,key):s[method](key);let result;q.onsuccess=()=>result=q.result;tx.oncomplete=()=>resolve(result);tx.onerror=()=>reject(tx.error);tx.onabort=()=>reject(tx.error||Error('附件存储失败'))})}
function metricEditor(mid,sid){const existing=state.metrics.find(r=>r.id===mid),published=state.plans.filter(p=>p.status==='已发布');if(existing&&!published.some(p=>p.id===existing.planId))published.push(planBy(existing.planId));if(!published.length){view='schedule';mode='list';render();toast('请先把一条排期标记为「已发布」。');return}const m=existing||{planId:sid||published[0].id,date:today(),views:0,likes:0,saves:0,inquiries:0,orders:0,revenue:0};editing={type:'metric',id:mid};showDialog(mid?'编辑每日数据':'记录每日数据',`<div class="form-grid"><label class="field full">关联发布内容 *<select name="planId" required>${published.map(p=>`<option value="${p.id}" ${p.id===m.planId?'selected':''}>${esc(p.platform+' · '+p.title)}</option>`).join('')}</select></label>${field('记录日期 *','date',m.date,'date',`required max="${today()}"`)}<div class="notice">填写这一天的新增数据，不填写累计值。</div>${[['views','新增浏览'],['likes','新增点赞'],['saves','新增收藏'],['inquiries','新增咨询'],['orders','新增成交'],['revenue','新增收入（元）']].map(([k,t])=>field(t,k,m[k],'number',`required min="0" max="999999999" step="${k==='revenue'?'.01':'1'}"`)).join('')}</div>`,saveFooter(!!mid),'metric-form');document.querySelector('#metric-form').onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target)),duplicate=state.metrics.find(r=>r.planId===f.planId&&r.date===f.date&&r.id!==mid);if(duplicate){closeEditor();metricEditor(duplicate.id);toast('当天已有记录，已打开原记录供你修改。');return}const r={...f,id:mid||id()};for(const k of ['views','likes','saves','inquiries','orders','revenue'])r[k]=Number(f[k]);const next=structuredClone(state);if(mid)next.metrics[next.metrics.findIndex(x=>x.id===mid)]=r;else next.metrics.push(r);if(commit(next)){closeEditor();render();toast('每日数据已保存。')}}}
function confirmAction(title,text,fn,label='确认删除'){const el=document.querySelector('#confirm');el.innerHTML=`<div class="dialog-head"><h2>${title}</h2></div><p class="confirm-text">${text}</p><div class="dialog-footer"><button class="btn" id="cancel-confirm">取消</button><button class="btn primary" id="yes-confirm">${label}</button></div>`;el.showModal();document.querySelector('#cancel-confirm').onclick=()=>el.close();document.querySelector('#yes-confirm').onclick=async()=>{el.close();await fn()}}
function deleteCurrent(){const e={...editing};confirmAction('确认删除',e.type==='product'?'删除资料时，关联的附件、排期和数据也会删除。建议先导出备份。':e.type==='plan'?'删除这条排期时，关联的数据记录也会删除。':'删除这条每日数据记录？',async()=>{const next=structuredClone(state);let files=[];if(e.type==='product'){files=productBy(e.id).files;const plans=next.plans.filter(p=>p.productId===e.id).map(p=>p.id);next.products=next.products.filter(p=>p.id!==e.id);next.plans=next.plans.filter(p=>p.productId!==e.id);next.metrics=next.metrics.filter(r=>!plans.includes(r.planId))}else if(e.type==='plan'){next.plans=next.plans.filter(p=>p.id!==e.id);next.metrics=next.metrics.filter(r=>r.planId!==e.id)}else next.metrics=next.metrics.filter(r=>r.id!==e.id);if(commit(next)){for(const f of files)await fileDB('delete',f.id).catch(()=>{});closeEditor();render();toast('已删除。')}})}
function download(blob,name){const url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),10000)}
async function downloadFile(fid){try{const blob=await fileDB('get',fid);if(!blob)return toast('找不到附件，请从原浏览器导出完整备份后导入。');download(blob,state.products.flatMap(p=>p.files).find(f=>f.id===fid)?.name||'附件')}catch{toast('读取附件失败，请重试。')}}
async function copyText(text,message='文案已复制。'){try{await navigator.clipboard.writeText(text);toast(message)}catch{toast('复制失败，请选中文本手动复制。')}}
function backupDialog(){showDialog('备份与导入',`<div class="notice">内容与附件保存在当前浏览器，不会自动跨设备同步。定期导出备份，可在另一台设备导入继续使用。</div><div style="margin:22px 0"><b>完整备份</b><p class="hint" style="margin:8px 0 13px">包含资料、排期、每日数据和附件。导入会替换当前所有内容。</p><div class="actions"><button class="btn primary" data-action="export">${I('download')}导出完整备份</button><button class="btn" data-action="import">${I('upload')}导入备份</button></div></div><div class="footer-date">当前：${state.products.length} 份资料 · ${state.plans.length} 条排期 · ${state.metrics.length} 条数据</div>`,`<button class="btn" data-action="close">关闭</button>`)}
const blobToData=blob=>new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(blob)});
async function exportBackup(btn){btn.disabled=true;const label=btn.innerHTML;btn.textContent='正在整理附件…';try{const snapshot=structuredClone(state),attachments=[];for(const f of snapshot.products.flatMap(p=>p.files)){const blob=await fileDB('get',f.id);if(!blob)throw Error('附件「'+f.name+'」缺失，请从原浏览器备份。');attachments.push({...f,data:await blobToData(blob)})}download(new Blob([JSON.stringify({...snapshot,attachments})],{type:'application/json'}),'花笺-完整备份-'+today()+'.json');toast('备份已导出，请妥善保存。')}catch(e){toast(e.message||'备份失败，请重试。')}finally{btn.disabled=false;btn.innerHTML=label}}
async function importBackup(file){if(!file)return;if(file.size>200*1024*1024)return toast('暂不支持超过 200 MB 的备份。');try{const incoming=JSON.parse(await file.text());if(!valid(incoming))throw Error('这不是有效的花笺备份，或数据不完整。');const attachments=incoming.attachments||[];if(!Array.isArray(attachments)||attachments.some(a=>typeof a?.id!=='string'||typeof a.data!=='string'||!/^data:[^,]*;base64,/.test(a.data)))throw Error('附件数据格式不正确。');if(incoming.products.flatMap(p=>p.files).some(f=>!attachments.some(a=>a.id===f.id)))throw Error('备份缺少附件，无法完整恢复。');confirmAction('导入备份',`将用备份中的 ${incoming.products.length} 份资料、${incoming.plans.length} 条排期、${incoming.metrics.length} 条数据替换当前内容。请先确认当前内容已备份。`,async()=>{const added=[];try{const map=new Map();for(const a of attachments){const fid=id();map.set(a.id,fid);const base64=a.data.slice(a.data.indexOf(',')+1),bytes=Uint8Array.from(atob(base64),c=>c.charCodeAt(0));await fileDB('put',fid,new Blob([bytes],{type:a.type||'application/octet-stream'}));added.push(fid)}const next=structuredClone(incoming);for(const p of next.products)for(const f of p.files)f.id=map.get(f.id);delete next.attachments;if(!commit(applyCatalogUpdates(next))){for(const fid of added)await fileDB('delete',fid);return}closeEditor();render();toast('备份已导入，资料和附件已恢复。')}catch{for(const fid of added)await fileDB('delete',fid).catch(()=>{});toast('导入失败，原有内容已保留。')}},'确认替换并导入')}catch(e){toast(e.message||'无法读取备份文件。')}}
function csvExport(){const rows=[['记录日期','发布标题','平台','新增浏览','新增点赞','新增收藏','新增咨询','新增成交','新增收入'],...metricRows().map(r=>[r.date,planBy(r.planId)?.title,planBy(r.planId)?.platform,r.views,r.likes,r.saves,r.inquiries,r.orders,r.revenue])];download(new Blob(['\ufeff'+rows.map(row=>row.map(v=>{let s=String(v??'');if(/^[\s]*[=+@-]/.test(s)||/^[\t\r]/.test(s))s="'"+s;return '"'+s.replaceAll('"','""')+'"'}).join(',')).join('\r\n')],{type:'text/csv;charset=utf-8'}),'花笺-数据记录-'+today()+'.csv');toast('数据表已导出。')}

function planEditor(sid,pid,date,channel='xhs') {
  if (!state.products.length) {
    goTo('library');
    toast('先新建一份资料，再安排发布。');
    productEditor();
    return;
  }
  const productId = pid || state.products[0].id;
  const draft = draftFor(productBy(productId),channel);
  const p = planBy(sid) || {
    productId,date:date || today(),time:'18:00',platform:channels[channel],status:'待发布',
    title:draft.title,copy:draft.body,tags:draft.tags,postUrl:''
  };
  editing = {type:'plan',id:sid};
  showDialog(sid ? '编辑发布排期' : '新增发布排期',`<div class="form-grid">
    <label class="field full">关联资料 *<select name="productId" required>
    ${state.products.map(pr => `<option value="${pr.id}" ${pr.id === p.productId ? 'selected' : ''}>${esc([pr.series,pr.title].filter(Boolean).join(' · '))}</option>`).join('')}
    </select></label>
    ${field('发布标题 *','title',p.title,'text','required maxlength="150"',true)}
    <label class="field">发布平台<select name="platform">${options(Object.values(channels),p.platform)}</select></label>
    <label class="field">发布状态<select name="status">${options(['待制作','待发布','已发布'],p.status)}</select></label>
    ${field('计划日期 *','date',p.date,'date','required')}${field('计划时间 *','time',p.time,'time','required')}
    ${field('发布链接','postUrl',p.postUrl,'url','placeholder="发布后填写笔记或商品链接"',true)}
    ${textarea('发布正文','copy',p.copy,'maxlength="15000"')}
    ${field('标签','tags',p.tags,'text','maxlength="500"',true)}
    <div class="actions field full">
      <button type="button" class="btn soft" data-action="copy-plan">${I('copy')}复制文案</button>
      ${workLinks([{label:'打开发布链接',url:p.postUrl}])}
    </div>
  </div>`,saveFooter(Boolean(sid)),'plan-form');
  const form = document.querySelector('#plan-form');
  let previous = {title:p.title,body:p.copy,tags:p.tags || ''};
  const refreshDraft = () => {
    if (sid) return;
    const fresh = draftFor(productBy(form.elements.productId.value),channelKey(form.elements.platform.value));
    for (const [name,key] of [['title','title'],['copy','body'],['tags','tags']]) {
      if (form.elements[name].value === previous[key]) form.elements[name].value = fresh[key];
    }
    previous = fresh;
  };
  form.elements.productId.onchange = refreshDraft;
  form.elements.platform.onchange = refreshDraft;
  form.onsubmit = event => {
    event.preventDefault();
    const values = productFormData(form);
    if (!values.title) {toast('请填写发布标题。');return;}
    if (!safeLink(values.postUrl)) {toast('发布链接请使用 http:// 或 https:// 开头。');return;}
    const plan = {...values,id:sid || id()};
    if (savePlan(plan)) {
      month = values.date.slice(0,7);
      closeEditor();
      render();
      toast('发布记录已保存。');
    }
  };
}

function savePlan(plan) {
  if (!productBy(plan.productId)) {toast('找不到关联资料。');return false;}
  const previous = planBy(plan.id);
  const plans = previous ? state.plans.map(item => item.id === plan.id ? plan : item) : [...state.plans,plan];
  const stage = channelKey(plan.platform);
  const products = state.products.map(product => {
    if (product.id !== plan.productId || plan.status !== '已发布') return product;
    const posted = saveManualProgress(product,{...product.progress,[stage]:postedStatuses[stage]},[stage]);
    return {...posted,postLinks:plan.postUrl ? {...product.postLinks,[stage]:plan.postUrl} : product.postLinks};
  });
  return commit({...state,plans,products});
}

function goTo(target) {
  view = target;
  history.replaceState(null,'','#'+target);
  render();
  window.scrollTo({top:0});
}

document.addEventListener('click',async event => {
  const nav = event.target.closest('[data-nav]');
  if (nav) {
    goTo(nav.dataset.nav);
    return;
  }
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const {action,id:recordId,stage,tab,layout,channel,date,index} = button.dataset;
  switch (action) {
    case 'product': productEditor(); break;
    case 'edit-product': productEditor(recordId); break;
    case 'product-tab': selectProductTab(tab); break;
    case 'paste-products': pasteProducts(); break;
    case 'work-queue': useLedgerQueue(stage); break;
    case 'recorded-xhs': clearLibraryFilters(); useLedgerQueue('xhs','已发布'); break;
    case 'clear-library': clearLibraryFilters(); render(); break;
    case 'ledger-layout': libraryFilters.layout = layout; render(); break;
    case 'copy-channel': {
      const form = document.querySelector('#product-form');
      copyParts(...['title','body','tags'].map(part => form.elements[channel+'_'+part].value));
      break;
    }
    case 'copy-record-delivery': copyParts(deliveryText(productBy(recordId))); break;
    case 'copy-delivery': {
      const form = document.querySelector('#product-form');
      const text = deliveryText(productFormData(form));
      if (text) copyParts(text);
      else toast('先填入有效的网盘发货链接。');
      break;
    }
    case 'schedule-channel': {
      const form = document.querySelector('#product-form');
      const dirty = [...form.elements].some(input => !input.disabled
        && (input instanceof HTMLSelectElement
          ? input.value !== [...input.options].find(option => option.defaultSelected)?.value
          : (input instanceof HTMLInputElement || input instanceof HTMLTextAreaElement) && input.type !== 'file' && input.value !== input.defaultValue));
      if (dirty || pending.length || removed.size) {toast('请先保存修改，再安排发布。');break;}
      closeEditor();
      planEditor(null,recordId,null,channel);
      break;
    }
    case 'plan': planEditor(); break;
    case 'edit-plan': planEditor(recordId); break;
    case 'plan-product': planEditor(null,recordId); break;
    case 'plan-date': planEditor(null,null,date); break;
    case 'metric': metricEditor(); break;
    case 'edit-metric': metricEditor(recordId); break;
    case 'metric-plan': metricEditor(null,recordId); break;
    case 'close': closeEditor(); break;
    case 'delete': deleteCurrent(); break;
    case 'publish': {
      const plan = planBy(recordId);
      if (plan && savePlan({...plan,status:'已发布'})) {
        render();
        toast('已标记为已发布，可以记录数据了。');
      }
      break;
    }
    case 'list':
    case 'month': mode = action; render(); break;
    case 'prev':
    case 'next': {
      const dt = new Date(month+'-01T12:00:00');
      dt.setMonth(dt.getMonth()+(action === 'next' ? 1 : -1));
      month = `${dt.getFullYear()}-${String(dt.getMonth()+1).padStart(2,'0')}`;
      render();
      break;
    }
    case 'today': month = today().slice(0,7); render(); break;
    case 'reset-filters': metricFrom = ''; metricTo = ''; platformFilter = ''; render(); break;
    case 'copy-plan': {
      const form = document.querySelector('#plan-form');
      copyParts(form.elements.title.value,form.elements.copy.value,form.elements.tags.value);
      break;
    }
    case 'download-file': await downloadFile(recordId); break;
    case 'remove-file': removed.add(recordId); fileRender(); break;
    case 'remove-pending': pending.splice(Number(index),1); fileRender(); break;
    case 'backup': backupDialog(); break;
    case 'export': await exportBackup(button); break;
    case 'import': {
      const file = document.querySelector('#import-file');
      file.value = '';
      file.click();
      break;
    }
    case 'csv': csvExport(); break;
  }
});

document.addEventListener('input',event => {
  if (event.target.id !== 'search' || event.isComposing) return;
  const cursor = [event.target.selectionStart,event.target.selectionEnd];
  search = event.target.value;
  render();
  const input = document.querySelector('#search');
  input.focus({preventScroll:true});
  input.setSelectionRange(...cursor);
});
document.addEventListener('compositionend',event => {
  if (event.target.id === 'search') event.target.dispatchEvent(new Event('input',{bubbles:true}));
});
document.addEventListener('change',event => {
  const target = event.target;
  if (target.matches('.progress-select')) {setProgress(target);return;}
  switch (target.id) {
    case 'category': category = target.value; break;
    case 'product-status': productStatus = target.value; break;
    case 'ledger-series': libraryFilters.series = target.value; break;
    case 'ledger-date': libraryFilters.date = target.value; break;
    case 'ledger-progress': libraryFilters.value = target.value; break;
    case 'platform': platformFilter = target.value; break;
    case 'plan-status': planStatus = target.value; break;
    case 'metric-from': metricFrom = target.value; break;
    case 'metric-to': metricTo = target.value; break;
    case 'import-file': importBackup(target.files[0]); return;
    default: return;
  }
  if (metricFrom && metricTo && metricFrom > metricTo) {
    metricFrom = '';
    metricTo = '';
    toast('开始日期不能晚于结束日期。');
  }
  render();
});
window.addEventListener('storage',event => {
  if (event.key !== KEY) return;
  try {
    const incoming = JSON.parse(event.newValue);
    if (valid(incoming)) {state = incoming;render();}
  } catch {}
});
loadHistoricalMaterials();
libraryFilters.layout = innerWidth <= 760 ? 'cards' : 'table';
render();
