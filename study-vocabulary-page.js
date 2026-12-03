// Merge this browser's passage annotations with the existing account vocabulary.
(() => {
  const $ = selector => document.querySelector(selector);
  const label = (tag, value) => {
    const node = document.createElement(tag);
    node.textContent = value;
    return node;
  };
  let filter = 'all';
  let remote = [];
  let remoteUser = '';
  let cloudMessage = '';
  let loading = false;
  let refreshPending = false;
  const account = () => window.HonghaoCloud?.getUser()?.id || '';

  function courseUrl(file) {
    if (location.hostname !== 'htmlpreview.github.io') return file;
    const original = decodeURIComponent(location.search.slice(1));
    return location.origin + location.pathname + '?' + original.replace(/\/[^/]+(?:\?.*)?$/, '/' + file);
  }
  const fromPassage = location.hash.match(/^#weekend-([abc])$/i)?.[1].toUpperCase();
  $('#back-to-grammar').href = courseUrl('honghao-study-desk.html?v=20261203-wordbook#english-weekend-' + (fromPassage || 'A').toLowerCase());
  if (fromPassage) $('#back-to-grammar').textContent = '← 回到 ' + fromPassage + ' 篇';
  $('#back-to-courses').href = courseUrl('index.html');

  function sourceGroups(source) {
    const groups = new Map();
    let label = '';
    for (const line of String(source || '').split('\n').filter(Boolean)) {
      if (!label || /^周末语法填空 [ABC] · /.test(line)) {
        label = line;
        if (!groups.has(label)) groups.set(label, new Set());
      } else groups.get(label).add(line);
    }
    return groups;
  }

  function mergeEntry(local, cloud) {
    const sources = sourceGroups(cloud?.source);
    const meanings = new Set((cloud?.meaning || '').split(' / ').filter(Boolean));
    const parts = new Set((cloud?.part_of_speech || '').split(' / ').filter(Boolean));
    for (const context of local.contexts) {
      if (!sources.has(context.source)) sources.set(context.source, new Set());
      sources.get(context.source).add(context.sentence);
      meanings.add(context.meaning);
      if (context.part_of_speech) parts.add(context.part_of_speech);
    }
    return {
      ...local, meaning:[...meanings].join(' / '), part_of_speech:[...parts].join(' / '),
      source:[...sources].flatMap(([source, sentences]) => [source, ...sentences]).join('\n'),
      last_seen:[cloud?.last_seen || '', local.last_seen].sort().at(-1), status:cloud?.status || 'unknown'
    };
  }

  function rowsForDisplay() {
    const rows = new Map((account() === remoteUser ? remote : []).map(item => [classroomWordbook.normalize(item.word), item]));
    for (const item of classroomWordbook.list()) rows.set(item.word, mergeEntry(item, rows.get(item.word)));
    return [...rows.values()].sort((a,b) => (b.last_seen || '').localeCompare(a.last_seen || ''));
  }

  function appendSource(cell, item) {
    const sources = sourceGroups(item.source);
    cell.append(label('span', [...sources.keys()].map(source => source.replace(/^day(\d+)/i, 'Day $1')).join('、') || '—'));
    const examples = new Map();
    for (const [source, sentences] of sources) {
      for (const sentence of sentences) examples.set(sentence, source);
    }
    if (!examples.size) return;
    const detail = document.createElement('details');
    detail.className = 'examples';
    detail.append(label('summary', examples.size === 1 ? '查看原句' : '查看 ' + examples.size + ' 条原句'));
    for (const [sentence, source] of examples) {
      const paragraph = document.createElement('p');
      if (sources.size > 1) paragraph.append(label('small', source));
      const text = document.createElement('span');
      text.lang = 'en';
      for (const token of sentence.split(/([A-Za-z]+(?:['’-][A-Za-z]+)*)/g)) {
        text.append(classroomWordbook.normalize(token) === item.word ? label('mark', token) : token);
      }
      paragraph.append(text);
      detail.append(paragraph);
    }
    cell.append(detail);
  }

  function render() {
    const vocabulary = rowsForDisplay();
    const rows = filter === 'all' ? vocabulary : vocabulary.filter(item => item.status === filter);
    $('#summary').textContent = '共 ' + vocabulary.length + ' 个生词，当前显示 ' + rows.length + ' 个';
    $('#cloud-note').textContent = cloudMessage || '周末作业里点过的词和原句保存在本机。登录后打开生词本，会把新词同步到当前账号。';
    $('#wordRows').replaceChildren();
    $('#empty').hidden = rows.length > 0;
    $('#wordTable').hidden = !rows.length;
    if (!rows.length) $('#empty').textContent = vocabulary.length ? '这个分类暂时没有单词。' : '还没有生词。点语法填空原文中的英文单词，即可在这里复习。';
    for (const item of rows) {
      const tr = document.createElement('tr');
      const word = document.createElement('td');
      const headword = label('strong', item.display || item.word);
      headword.lang = 'en';
      word.append(headword);
      const status = document.createElement('td');
      const badge = label('span', item.status === 'uncertain' ? '有点模糊' : '不认识');
      badge.className = 'status ' + (item.status === 'uncertain' ? 'uncertain' : 'unknown');
      status.append(badge);
      const source = document.createElement('td');
      appendSource(source, item);
      tr.append(word, label('td', item.part_of_speech || '—'), label('td', item.meaning || '—'), status, source,
        label('td', item.last_seen ? new Date(item.last_seen).toLocaleString('zh-CN', {hour12:false}) : '—'));
      $('#wordRows').append(tr);
    }
  }

  async function refreshCloud() {
    const api = window.HonghaoCloud;
    if (!api) return;
    if (loading) { refreshPending = true; return; }
    loading = true;
    try {
      await api.ready;
      const user = account();
      if (user !== remoteUser) { remote = []; remoteUser = user; }
      if (!user) { cloudMessage = ''; return; }
      const cloudWords = await api.listVocabulary();
      if (user !== account()) return;
      remote = cloudWords;
      const existing = new Map(remote.map(item => [classroomWordbook.normalize(item.word), item]));
      render();
      for (const item of classroomWordbook.list()) {
        if (user !== account()) return;
        const prior = existing.get(item.word);
        // Earlier courses own their cloud records. Their original status and source stay intact.
        if (prior && !/^周末语法填空 [ABC] · /.test(prior.source || '')) continue;
        const next = mergeEntry(item, prior);
        if (prior && prior.source === next.source && prior.meaning === next.meaning && prior.part_of_speech === next.part_of_speech) continue;
        if (await api.trackWord(next.word, next.status, next.source, next.meaning, next.part_of_speech)) {
          existing.set(next.word, next);
        }
      }
      if (user !== account()) return;
      remote = [...existing.values()];
      cloudMessage = '已连接当前账号。新收录的课堂生词已同步，本机保留各次点词的原句。';
    } catch {
      cloudMessage = '云端暂时未能同步。本机已收录的生词和原句仍可查看。';
    } finally {
      loading = false;
      render();
      if (refreshPending) { refreshPending = false; refreshCloud(); }
    }
  }

  for (const button of document.querySelectorAll('[data-filter]')) {
    button.onclick = () => {
      filter = button.dataset.filter;
      for (const other of document.querySelectorAll('[data-filter]')) {
        other.classList.toggle('active', other === button);
        other.setAttribute('aria-pressed', String(other === button));
      }
      render();
    };
  }
  window.addEventListener('storage', e => {
    if (classroomWordbook.isStorageKey(e.key)) { render(); refreshCloud(); }
  });
  document.addEventListener('honghao:cloud-synced', refreshCloud);
  function onCloudReady() {
    const badge = document.querySelector('#cloudSignedIn');
    if (badge) new MutationObserver(() => { if (account() !== remoteUser) { render(); refreshCloud(); } })
      .observe(badge, {attributes:true, attributeFilter:['hidden']});
    refreshCloud();
  }
  render();
  if (window.HonghaoCloud) window.HonghaoCloud.ready.then(onCloudReady);
  else document.addEventListener('honghao:cloud-ready', onCloudReady, {once:true});
  window.addEventListener('pageshow', e => { if (e.persisted) { render(); refreshCloud(); } });
})();
