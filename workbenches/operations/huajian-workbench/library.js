'use strict';

const categories = ['数学资料', '英语资料', '互动游戏', '教学课件', '其他'];
const workStages = {
  material: {label:'上架素材', options:['待核实','待制作','制作中','部分完成','需更新','已完成','无需制作'], done:['已完成','无需制作']},
  xhs: {label:'小红书', options:['待核实','未发布','已排期','已发布','不发布'], done:['已发布','不发布']},
  fish: {label:'闲鱼', options:['待核实','未发布','已排期','已上架','不发布'], done:['已上架','不发布']},
  disk: {label:'百度网盘', options:['待核实','待上传','暂缓上传','已上传','无需上传'], done:['已上传','无需上传']}
};
const channels = {xhs:'小红书', fish:'闲鱼'};
const postedStatuses = {xhs:'已发布',fish:'已上架'};
const libraryFilters = {series:'', date:'', stage:'', value:'', layout:'table'};
const cleanLink = value => Boolean(value && safeLink(value));
const channelKey = name => name === '闲鱼' ? 'fish' : 'xhs';
const productionDate = product => /^\d{4}-\d{2}-\d{2}$/.test(product.madeOn) ? product.madeOn : '';

function progressOf(product, stage, plans = state.plans) {
  const current = product.progress?.[stage];
  const recorded = workStages[stage].options.includes(current) ? current : '';
  if (stage === 'material' || stage === 'disk') return recorded || '待核实';
  if (recorded && !['待核实','未发布'].includes(recorded)) return recorded;
  const related = plans.filter(plan => plan.productId === product.id && plan.platform === channels[stage]);
  if (!recorded && related.some(plan => plan.status === '已发布')) return postedStatuses[stage];
  return related.some(plan => plan.status !== '已发布') ? '已排期' : recorded || '待核实';
}

function progressStyle(stage, value) {
  if (value.startsWith('无需') || value === '不发布' || value === '待核实') return 'neutral';
  if (workStages[stage].done.includes(value)) return 'done';
  if (value === '已排期' || value === '制作中') return 'active';
  return 'waiting';
}

function libraryRows() {
  const words = search.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return state.products.filter(product => {
    const text = [product.title, product.number, product.series, product.tags, product.notes, product.category].join(' ').toLowerCase();
    if (!words.every(word => text.includes(word))) return false;
    if (category && product.category !== category) return false;
    if (productStatus && product.status !== productStatus) return false;
    if (libraryFilters.series && product.series !== libraryFilters.series) return false;
    if (libraryFilters.date && (productionDate(product) || 'unknown') !== libraryFilters.date) return false;
    const {stage, value} = libraryFilters;
    if (!stage || !value || value === 'all') return true;
    const status = progressOf(product, stage);
    return value === 'open' ? !workStages[stage].done.includes(status) : status === value;
  });
}

function workLinks(links) {
  if (!Array.isArray(links)) return '';
  return links.filter(entry => entry && cleanLink(entry.url)).map(entry =>
    `<a class="btn" href="${esc(entry.url)}" target="_blank" rel="noopener noreferrer">${esc(entry.label || '打开链接')}</a>`).join('');
}

function ledgerControl(product, stage) {
  const {label, options: values} = workStages[stage];
  const value = progressOf(product, stage);
  return `<select class="progress-select ${progressStyle(stage, value)}" data-stage="${stage}" data-product="${product.id}"
    aria-label="${esc(product.title)} · ${label}">${options(values, value)}</select>`;
}

function recordTitle(product) {
  return `<button class="record-title" data-action="edit-product" data-id="${product.id}">${esc(product.title)}</button>
    <small class="record-meta">${esc([product.series, product.number ? '第 ' + product.number + ' 份' : '', product.status].filter(Boolean).join(' · '))}</small>`;
}

function recordActions(product) {
  return `<div class="record-actions">
    ${cleanLink(product.link) ? `<a class="text-btn" href="${esc(product.link)}" target="_blank" rel="noopener noreferrer" aria-label="打开 ${esc(product.title)} 成品">成品</a>` : ''}
    ${cleanLink(product.delivery) ? `<button class="text-btn" data-action="copy-record-delivery" data-id="${product.id}">复制发货</button>` : ''}
    <button class="text-btn" data-action="edit-product" data-id="${product.id}" aria-label="编辑 ${esc(product.title)} 资料">详情</button>
  </div>`;
}

function dateGroups(products) {
  const groups = new Map();
  for (const product of products) {
    const date = productionDate(product);
    if (!groups.has(date)) groups.set(date,[]);
    groups.get(date).push(product);
  }
  return [...groups].sort(([a],[b]) => b.localeCompare(a));
}

function dateLabel(date) {
  if (!date) return '日期待补';
  const [year,month,day] = date.split('-');
  return `${year} 年 ${Number(month)} 月 ${Number(day)} 日`;
}

function groupTitle(date,count) {
  const label = date ? `<time datetime="${date}">${dateLabel(date)}</time>` : dateLabel(date);
  return `<span class="ledger-date">${label}</span><span class="ledger-date-count">${count} 份</span>`;
}

function ledgerTable(groups) {
  return `<div class="panel ledger"><div class="table-wrap"><table>
    <thead><tr><th scope="col">资料</th>${Object.values(workStages).map(item => `<th scope="col">${item.label}</th>`).join('')}<th scope="col">操作</th></tr></thead>
    ${groups.map(([date,products]) => `<tbody><tr class="ledger-date-row"><th scope="rowgroup" colspan="6">${groupTitle(date,products.length)}</th></tr>
    ${products.map(product => `<tr><th scope="row">${recordTitle(product)}</th>
    ${Object.keys(workStages).map(stage => `<td>${ledgerControl(product, stage)}</td>`).join('')}<td>${recordActions(product)}</td></tr>`).join('')}</tbody>`).join('')}
    </table></div></div>`;
}

function ledgerCards(groups) {
  return groups.map(([date,products]) => `<section class="ledger-day"><h2>${groupTitle(date,products.length)}</h2>
    <div class="product-grid ledger-cards">${products.map(product => `<article class="panel ledger-card">
    <div>${recordTitle(product)}</div><div class="card-stages">
    ${Object.entries(workStages).map(([stage,item]) => `<div class="card-stage"><span>${item.label}</span>${ledgerControl(product, stage)}</div>`).join('')}
    </div>${recordActions(product)}</article>`).join('')}</div></section>`).join('');
}

function library() {
  const rows = libraryRows();
  const groups = dateGroups(rows);
  const series = [...new Set(state.products.map(product => product.series).filter(Boolean))];
  const dates = dateGroups(state.products).map(([date]) => date);
  const counts = Object.fromEntries(Object.entries(workStages).map(([stage, item]) => [
    stage, state.products.filter(product => !item.done.includes(progressOf(product, stage))).length
  ]));
  const xhsRecorded = state.products.filter(product => progressOf(product,'xhs') === '已发布').length;
  const {stage, value, layout} = libraryFilters;
  return `${heading('资料库','按制作日期查看每份资料的上架与网盘进度。','product','新建资料')}
    <div class="ledger-queues" aria-label="待处理资料">
      <button class="ledger-queue ${!stage ? 'selected' : ''}" data-action="work-queue" aria-pressed="${!stage}"><span>全部资料</span><strong>${state.products.length}</strong></button>
      ${Object.entries({material:'素材待跟进',xhs:'小红书待跟进',fish:'闲鱼待跟进',disk:'网盘待跟进'}).map(([key,label]) =>
        `<button class="ledger-queue ${stage === key && value === 'open' ? 'selected' : ''}" data-action="work-queue" data-stage="${key}" aria-pressed="${stage === key && value === 'open'}"><span>${label}</span><strong>${counts[key]}</strong></button>`).join('')}
    </div>
    <div class="toolbar ledger-toolbar">
      <div class="search">${I('search')}<input id="search" value="${esc(search)}" placeholder="按标题、编号或系列搜索" aria-label="搜索资料"></div>
      <select id="ledger-date" aria-label="筛选制作日期"><option value="">全部日期</option>
        ${dates.map(date => `<option value="${date || 'unknown'}" ${(date || 'unknown') === libraryFilters.date ? 'selected' : ''}>${dateLabel(date)}</option>`).join('')}
      </select>
      <select id="ledger-series" aria-label="筛选系列"><option value="">全部系列</option>${options(series, libraryFilters.series)}</select>
      <select id="category" aria-label="筛选分类"><option value="">全部分类</option>${options(categories,category)}</select>
      <select id="product-status" aria-label="筛选制作状态"><option value="">全部制作状态</option>${options(['计划中','制作中','已完成'],productStatus)}</select>
      <span class="pill" aria-live="polite">${rows.length} 份</span>
    </div>
    <div class="ledger-controls">
      <div class="actions">
        <button class="btn ${stage === 'xhs' && value === '已发布' ? 'soft' : ''}" data-action="recorded-xhs" aria-pressed="${stage === 'xhs' && value === '已发布'}">小红书已登记 ${xhsRecorded} 份资料</button>
        ${stage ? `<select id="ledger-progress" aria-label="筛选${workStages[stage].label}进度"><option value="open" ${value === 'open' ? 'selected' : ''}>全部待跟进</option><option value="all" ${value === 'all' ? 'selected' : ''}>全部进度</option>${options(workStages[stage].options,value)}</select>` : ''}
        ${search || category || productStatus || libraryFilters.series || libraryFilters.date || stage ? '<button class="btn" data-action="clear-library">清除筛选</button>' : ''}
      </div>
      <div class="actions">
        <button class="btn" data-action="paste-products">${I('upload')}批量录入</button>
        <div class="segmented ledger-switch" aria-label="资料显示方式">
          ${[['table','表格'],['cards','卡片']].map(([key,label]) =>
            `<button class="${layout === key ? 'active' : ''}" data-action="ledger-layout" data-layout="${key}" aria-pressed="${layout === key}">${label}</button>`).join('')}
        </div>
      </div>
    </div>
    ${rows.length ? (layout === 'table' ? ledgerTable(groups) : ledgerCards(groups))
    : empty(state.products.length ? '没有匹配的资料' : '资料库还没有记录',state.products.length ? '调整关键词或筛选条件。' : '新建一份资料，或一次粘贴多个资料名称。','product','新建资料')}`;
}

function useLedgerQueue(stage = '', value = stage ? 'open' : '') {
  libraryFilters.stage = stage;
  libraryFilters.value = value;
  view = 'library';
  render();
}

function setProgress(input) {
  const {product: pid, stage} = input.dataset;
  const p = productBy(pid);
  if (!p || !workStages[stage]?.options.includes(input.value)) return;
  const previous = progressOf(p, stage);
  const values = {...p.progress,[stage]:input.value};
  const updated = saveManualProgress(p, values, [stage]);
  const products = state.products.map(item => item.id === pid ? updated : item);
  if (!commit({...state, products})) {
    input.value = previous;
    return;
  }
  render();
  document.querySelector(`[data-product="${pid}"][data-stage="${stage}"]`)?.focus({preventScroll:true});
  toast('进度已保存。');
}

function saveManualProgress(product, progress, changed) {
  const synced = {...product.catalogProgress};
  const updates = new Set(changed);
  if (updates.has('material') && progress.material === '已完成') {
    for (const [key,status] of Object.entries(postedStatuses)) {
      if (updates.has(key) || progress[key] === '不发布') continue;
      if (progress[key] !== status) {
        progress[key] = status;
        updates.add(key);
      }
    }
  }
  for (const stage of updates) delete synced[stage];
  return {...product,progress,catalogProgress:synced};
}

function defaultProduct(overrides = {}) {
  return {title:'', category:'数学资料', status:'制作中', price:1, tags:'', notes:'', link:'', delivery:'', copy:'', files:[],
    number:'', series:'', madeOn:'', materialUrl:'', pickup:'', diskPath:'', ...overrides};
}

function deliveryText(product) {
  if (!cleanLink(product.delivery)) return '';
  return [`您好，您购买的《${product.title}》资料链接如下：`, product.delivery,
    product.pickup ? `提取码：${product.pickup}` : ''].filter(Boolean).join('\n');
}

function draftFor(product, key) {
  const draft = product.drafts?.[key] || {};
  return {title:draft.title || product.title, body:draft.body || product.copy || '', tags:draft.tags || ''};
}

function copyParts(...parts) {
  const text = parts.filter(part => typeof part === 'string' && part.trim()).join('\n\n');
  if (text) void copyText(text,'已复制到剪贴板。');
  else toast('这里还没有可复制的内容。');
}

function editorProgress(product, stage) {
  const {label, options: values} = workStages[stage];
  const value = progressOf(product,stage);
  return `<label class="field">${label}状态<select name="progress_${stage}">${options(values,value)}</select></label>`;
}

function productEditor(pid) {
  const product = productBy(pid);
  if (pid && !product) return;
  const p = defaultProduct(product || {madeOn:today()});
  editing = {type:'product',id:pid};
  pending = [];
  removed = new Set();
  const series = [...new Set(state.products.map(item => item.series).filter(Boolean))];
  const material = workLinks(p.materialLinks);
  const source = workLinks([{label:'打开成品',url:p.link}, ...safeEntries(p.sources)]);
  showDialog(pid ? '编辑资料' : '新建资料', `
    <div class="product-tabs" aria-label="资料详情">
      ${[['info','资料信息'],['publish','上架与发布'],['delivery','网盘与发货']].map(([tab,label]) =>
        `<button class="btn ${tab === 'info' ? 'soft' : ''}" type="button" data-action="product-tab" data-tab="${tab}" aria-pressed="${tab === 'info'}">${label}</button>`).join('')}
    </div>
    <div data-panel="info" class="form-grid">
      ${field('资料名称 *','title',p.title,'text','required maxlength="100"',true)}
      ${field('所属系列','series',p.series,'text','maxlength="100" list="series-list"')}
      <datalist id="series-list">${series.map(name => `<option value="${esc(name)}"></option>`).join('')}</datalist>
      ${field('系列编号','number',p.number,'text','maxlength="30" placeholder="如 01"')}
      <label class="field">分类<select name="category">${options(categories,p.category)}</select></label>
      <label class="field">制作状态<select name="status">${options(['计划中','制作中','已完成'],p.status)}</select></label>
      ${field('制作日期','madeOn',p.madeOn,'date')}
      ${field('售价（元）','price',p.price,'number','min="0" step="0.01" required')}
      ${field('标签','tags',p.tags,'text','maxlength="200" placeholder="用逗号分隔"')}
      ${field('成品 / 试玩链接','link',p.link,'url','placeholder="https://…"',true)}
      ${source ? `<div class="actions field full">${source}</div>` : ''}
      ${textarea('内部备注','notes',p.notes,'maxlength="3000"')}
      <div class="field full"><label for="attachments">PDF、配图和其他附件</label>
        <input type="file" id="attachments" multiple><small>单个文件最多 15 MB，保存在当前浏览器。</small>
        <div class="file-list" id="file-list">${fileList(p.files)}</div>
      </div>
    </div>
    <div data-panel="publish" class="form-grid" hidden>
      ${editorProgress(p,'material')}
      ${field('上架素材包链接','materialUrl',p.materialUrl,'url','placeholder="https://…"')}
      <p class="hint field full">两平台素材齐备时，选「已完成」可同步登记发布状态；只做了一边时，选择「部分完成」，并更新对应平台。</p>
      ${material || cleanLink(p.materialUrl) ? `<div class="actions field full">${workLinks([{label:'打开我的素材包',url:p.materialUrl}])}${material}</div>` : ''}
      ${Object.entries(channels).map(([key,label]) => channelEditor(p,key,label)).join('')}
      ${p.copy ? textarea('原通用发布文案','copy',p.copy,'maxlength="10000"') : ''}
    </div>
    <div data-panel="delivery" class="form-grid" hidden>
      ${editorProgress(p,'disk')}
      ${field('网盘文件夹 / 路径','diskPath',p.diskPath,'text','maxlength="300" placeholder="如：教学资料 / 五上数学"')}
      ${field('百度网盘发货链接','delivery',p.delivery,'url','placeholder="https://…"',true)}
      ${field('提取码','pickup',p.pickup,'text','maxlength="40"')}
      <div class="field">
        <div class="actions">
          ${workLinks([{label:'打开网盘',url:p.delivery}])}
          <button type="button" class="btn soft" data-action="copy-delivery">${I('copy')}复制发货话术</button>
        </div>
      </div>
    </div>
  `,saveFooter(Boolean(pid)),'product-form');
  const form = document.querySelector('#product-form');
  form.onsubmit = saveProduct;
  form.addEventListener('invalid', event => {
    const panel = event.target.closest('[data-panel]');
    if (panel) selectProductTab(panel.dataset.panel);
  },true);
  document.querySelector('#attachments').onchange = event => {
    pending.push(...event.target.files);
    event.target.value = '';
    fileRender();
  };
}

function safeEntries(entries) {
  return Array.isArray(entries) ? entries.filter(entry => entry && cleanLink(entry.url)) : [];
}

function channelEditor(product,key,label) {
  const draft = product.drafts?.[key] || {};
  return `<section class="channel-editor field full"><h3>${label}</h3><div class="form-grid">
    ${editorProgress(product,key)}
    ${field(key === 'xhs' ? '笔记链接' : '商品链接',key+'_url',product.postLinks?.[key],'url','placeholder="https://…"')}
    ${field('标题',key+'_title',draft.title,'text','maxlength="150"',true)}
    ${textarea('正文',key+'_body',draft.body,'maxlength="15000"')}
    ${field('标签',key+'_tags',draft.tags,'text','maxlength="500" placeholder="#标签"',true)}
    <div class="field full actions">
      ${workLinks([{label:key === 'xhs' ? '打开笔记' : '打开商品',url:product.postLinks?.[key]}])}
      <button type="button" class="btn soft" data-action="copy-channel" data-channel="${key}">${I('copy')}复制${label}文案</button>
      ${product.id ? `<button type="button" class="btn" data-action="schedule-channel" data-id="${product.id}" data-channel="${key}">安排${label}发布</button>` : ''}
    </div>
  </div></section>`;
}

function selectProductTab(tab) {
  const form = document.querySelector('#product-form');
  form.querySelectorAll('[data-tab]').forEach(button => {
    button.classList.toggle('soft',button.dataset.tab === tab);
    button.setAttribute('aria-pressed',String(button.dataset.tab === tab));
  });
  form.querySelectorAll('[data-panel]').forEach(panel => {panel.hidden = panel.dataset.panel !== tab;});
}

function productFormData(form) {
  const data = Object.fromEntries(new FormData(form));
  return Object.fromEntries(Object.entries(data).map(([key,value]) => [key,value.trim()]));
}

function productWithFields(old, values, files) {
  const p = defaultProduct(old);
  for (const key of ['title','category','status','tags','notes','link','delivery','copy','number','series','madeOn','materialUrl','pickup','diskPath']) {
    if (key in values) p[key] = values[key];
  }
  p.id = p.id || id();
  p.created = p.created || today();
  p.price = Number(values.price);
  p.files = files;
  const progress = {...old?.progress};
  const changed = [];
  for (const stage of Object.keys(workStages)) {
    const value = values['progress_'+stage];
    if (!workStages[stage].options.includes(value)) continue;
    if (!old || value !== progressOf(old,stage)) {
      progress[stage] = value;
      if (old || value !== '待核实') changed.push(stage);
    }
  }
  p.drafts = Object.fromEntries(Object.keys(channels).map(key => [
    key, {title:values[key+'_title'],body:values[key+'_body'],tags:values[key+'_tags']}
  ]));
  p.postLinks = Object.fromEntries(Object.keys(channels).map(key => [key,values[key+'_url']]));
  return saveManualProgress(p,progress,changed);
}

async function saveProduct(event) {
  event.preventDefault();
  const form = event.target;
  const values = productFormData(form);
  if (!values.title) {
    selectProductTab('info');
    form.elements.title.focus();
    toast('请填写资料名称。');
    return;
  }
  const urlField = ['link','delivery','materialUrl','xhs_url','fish_url'].find(key => !safeLink(values[key]));
  if (urlField) {
    selectProductTab(form.elements[urlField].closest('[data-panel]').dataset.panel);
    form.elements[urlField].focus();
    toast('链接请使用 http:// 或 https:// 开头。');
    return;
  }

  const oldId = editing.id;
  const staged = [...pending];
  const removedIds = new Set(removed);
  if (staged.some(file => file.size > 15 * 1024 * 1024)) {
    selectProductTab('info');
    toast('单个附件不能超过 15 MB，请先移除过大的文件。');
    return;
  }
  const uploaded = [];
  const buttons = [...form.querySelectorAll('button')];
  buttons.forEach(button => {button.disabled = true;});
  const preventClose = event => event.preventDefault();
  document.querySelector('#editor').addEventListener('cancel',preventClose);
  try {
    for (const file of staged) {
      const fid = id();
      await fileDB('put',fid,file);
      uploaded.push({id:fid,name:file.name,type:file.type,size:file.size});
    }
    const old = productBy(oldId);
    if (oldId && !old) throw Error('这条资料已从另一窗口删除。');
    const kept = (old?.files || []).filter(file => !removedIds.has(file.id));
    const product = productWithFields(old,values,[...kept,...uploaded]);
    const products = oldId ? state.products.map(item => item.id === oldId ? product : item) : [product,...state.products];
    if (!commit({...state,products})) {
      for (const file of uploaded) await fileDB('delete',file.id).catch(() => {});
      return;
    }
    for (const fid of removedIds) await fileDB('delete',fid).catch(() => {});
    closeEditor();
    render();
    toast('资料已保存。');
  } catch (error) {
    for (const file of uploaded) await fileDB('delete',file.id).catch(() => {});
    toast(error.message || '保存失败，请重试。');
  } finally {
    buttons.forEach(button => {button.disabled = false;});
    document.querySelector('#editor').removeEventListener('cancel',preventClose);
  }
}

function pasteProducts() {
  showDialog('批量录入资料', `<div class="form-grid">
    ${field('系列','series',libraryFilters.series,'text','maxlength="100"')}
    <label class="field">分类<select name="category">${options(categories,category || '数学资料')}</select></label>
    ${field('制作日期','madeOn',/^\d{4}-\d{2}-\d{2}$/.test(libraryFilters.date) ? libraryFilters.date : today(),'date')}
    ${textarea('资料名称','names','','required rows="8" placeholder="每行填一个标题"')}
  </div><p class="hint">批量添加为「已完成」，四项进度可在资料库继续补录。同系列的同名资料只保留一份。</p>`,saveFooter(false),'paste-form');
  document.querySelector('#paste-form').onsubmit = event => {
    event.preventDefault();
    const values = productFormData(event.target);
    const titles = values.names.split(/\r?\n/).map(title => title.trim()).filter(Boolean);
    if (!titles.length || titles.length > 300 || titles.some(title => title.length > 100)) {
      toast('一次录入 1–300 个标题，每个标题最多 100 字。');
      return;
    }
    const taken = new Set(state.products.filter(product => (product.series || '') === values.series).map(product => product.title));
    const products = [];
    for (const title of titles) {
      if (taken.has(title)) continue;
      taken.add(title);
      products.push(defaultProduct({title,series:values.series,category:values.category,madeOn:values.madeOn,id:id(),created:today(),status:'已完成'}));
    }
    if (!products.length) {toast('这些资料已经在库中。');return;}
    if (commit({...state,products:[...products,...state.products]})) {
      closeEditor();
      clearLibraryFilters();
      libraryFilters.series = values.series;
      render();
      toast(`已添加 ${products.length} 份，跳过 ${titles.length - products.length} 份同名资料。`);
    }
  };
}

function clearLibraryFilters() {
  search = '';
  category = '';
  productStatus = '';
  Object.assign(libraryFilters,{series:'',date:'',stage:'',value:''});
}

function applyCatalogUpdates(snapshot) {
  const addDates = !snapshot.productionDatesAdded;
  const addProgress = (snapshot.catalogProgressVersion || 0) < catalogProgressVersion;
  if (!addDates && !addProgress) return snapshot;
  const catalogKey = ({series,number,title}) => JSON.stringify([series,number,title]);
  const bySource = new Map(historicalMaterials.map(product => [product.link,product]));
  const byTitle = new Map(historicalMaterials.map(product => [catalogKey(product),product]));
  const products = snapshot.products.map(product => {
    const original = bySource.get(product.link) || byTitle.get(catalogKey(product));
    if (!original) return product;
    const dated = addDates && !Object.hasOwn(product,'madeOn') ? {...product,madeOn:original.madeOn} : product;
    return addProgress ? applyRecordedProgress(dated,original) : dated;
  });
  return {
    ...snapshot,products,productionDatesAdded:true,
    catalogProgressVersion:addProgress ? catalogProgressVersion : snapshot.catalogProgressVersion
  };
}

function applyRecordedProgress(product, original) {
  const progress = {...product.progress};
  const synced = {...product.catalogProgress};
  for (const [stage,value] of Object.entries(original.progress)) {
    if (value === '待核实') continue;
    const current = progress[stage];
    if (!current || current === '待核实' || current === synced[stage]) {
      progress[stage] = value;
      synced[stage] = value;
    }
  }
  const materialLinks = safeEntries(product.materialLinks);
  const existingLinks = new Set(materialLinks.map(entry => entry.url));
  materialLinks.push(...safeEntries(original.materialLinks).filter(entry => !existingLinks.has(entry.url)));
  const drafts = {...product.drafts};
  for (const [key,draft] of Object.entries(original.drafts || {})) {
    if (!Object.values(drafts[key] || {}).some(Boolean)) drafts[key] = draft;
  }
  return {
    ...product,
    progress,
    catalogProgress:synced,
    drafts,
    materialLinks,
    sources:mergeWorkLinks(product.sources,original.sources,product.link),
    notes:product.notes.split('\n').filter(line =>
      line !== '12月1日列入百度网盘补传清单，请按当前网盘目录核对。'
      && line !== '11月30日的记录显示当时尚未发布。').join('\n').trim()
  };
}

function mergeWorkLinks(current, supplied, primary) {
  const links = safeEntries(current);
  const seen = new Set([primary,...links.map(entry => entry.url)]);
  for (const entry of safeEntries(supplied)) {
    if (seen.has(entry.url)) continue;
    seen.add(entry.url);
    links.push(entry);
  }
  return links;
}

function loadHistoricalMaterials() {
  if (state.catalogVersion >= catalogVersion) {
    const updated = applyCatalogUpdates(state);
    if (state !== updated && !commit(updated)) state = updated;
    return;
  }
  const next = structuredClone(state);
  if (next.demo) {
    // Remove untouched sample records and retain any real edits and their relationships.
    const date = next.products.find(product => /^p[0-5]$/.test(product.id))?.created;
    const samples = seed(date);
    const realRows = key => next[key].filter(item => {
      const sample = samples[key].find(row => row.id === item.id);
      return !sample || Object.keys(sample).some(field => JSON.stringify(item[field]) !== JSON.stringify(sample[field]))
        || Object.keys(item).some(field => !(field in sample));
    });
    const metrics = realRows('metrics');
    const keptPlanIds = new Set(metrics.map(row => row.planId).concat(realRows('plans').map(plan => plan.id)));
    const plans = next.plans.filter(plan => keptPlanIds.has(plan.id));
    const keptProductIds = new Set(plans.map(plan => plan.productId).concat(realRows('products').map(product => product.id)));
    next.products = next.products.filter(product => keptProductIds.has(product.id));
    next.plans = plans;
    next.metrics = metrics;
    next.demo = false;
  }
  const known = new Set(next.products.flatMap(p => [p.link,...safeEntries(p.sources).map(entry => entry.url)].filter(Boolean)));
  const previousVersion = next.catalogVersion || 0;
  for (const p of historicalMaterials) {
    if ((p.catalogAddedVersion || 1) <= previousVersion) continue;
    if (known.has(p.link) || next.products.some(item => item.title === p.title && item.series === p.series)) continue;
    known.add(p.link);
    const catalogProgress = Object.fromEntries(Object.entries(p.progress).filter(([,value]) => value !== '待核实'));
    next.products.push(defaultProduct({...p,catalogProgress,id:id(),created:today()}));
  }
  next.catalogVersion = catalogVersion;
  const updated = applyCatalogUpdates(next);
  if (!commit(updated)) {
    state = updated;
  }
}
